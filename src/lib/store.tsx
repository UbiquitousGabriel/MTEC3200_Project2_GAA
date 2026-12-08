import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import { hashPassword, isValidEmail, newId } from './auth';
import { demoReplies } from './sample-data';
import { loadData, resetData, saveData } from './storage';
import type { AppData, Category, HelpRequest, Thread, User, When } from './types';

/**
 * The app's single source of truth.
 *
 * Flow for every change (input → process → store):
 *   1. a screen calls an action, e.g. createRequest(form)
 *   2. the action validates the input and builds the next AppData
 *   3. commit() saves it to AsyncStorage, then updates React state
 *   4. every screen reading useApp() re-renders with the new data
 * If saving fails, nothing changes on screen and the action returns an error.
 */

export type Result<T = undefined> = { ok: true; value: T } | { ok: false; error: string };
const ok = <T,>(value: T): Result<T> => ({ ok: true, value });
const fail = <T,>(error: string): Result<T> => ({ ok: false, error });

type Status = 'loading' | 'ready' | 'error';

type NewRequest = { title: string; details: string; category: Category | null; when: When | null; area: string };
type SignUpForm = { name: string; email: string; neighborhood: string; password: string };

type AppContextValue = {
  status: Status;
  loadError: string | null;
  data: AppData | null;
  currentUser: User | null;
  retryLoad: () => void;
  getUser: (id: string) => User | undefined;
  signUp: (form: SignUpForm) => Promise<Result>;
  signIn: (email: string, password: string) => Promise<Result>;
  signOut: () => Promise<Result>;
  createRequest: (form: NewRequest) => Promise<Result<string>>;
  passRequest: (requestId: string) => Promise<Result>;
  clearPassed: () => Promise<Result>;
  offerHelp: (requestId: string) => Promise<Result<string>>;
  sendMessage: (threadId: string, text: string) => Promise<Result>;
  setBuddy: (threadId: string, buddyName: string) => Promise<Result>;
  reportUser: (reportedUserId: string, reason: string, requestId?: string) => Promise<Result>;
  markDone: (requestId: string) => Promise<Result>;
  deleteRequest: (requestId: string) => Promise<Result>;
  resetApp: () => Promise<Result>;
};

const AppContext = createContext<AppContextValue | null>(null);

/** The signed-in user in a given snapshot of the data. */
function userOf(d: AppData | null): User | null {
  return d?.users.find((u) => u.id === d.currentUserId) ?? null;
}

const SAVE_ERROR = "Couldn't save on this phone. Check your storage and try again.";

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData | null>(null);
  const [status, setStatus] = useState<Status>('loading');
  const [loadError, setLoadError] = useState<string | null>(null);
  // Always points at the newest data, so delayed work (demo replies) never uses stale state.
  const dataRef = useRef<AppData | null>(null);

  /** Reads saved data from the phone. State only changes once the read finishes. */
  const readSaved = useCallback(() => {
    let cancelled = false;
    loadData().then(
      (loaded) => {
        if (cancelled) return;
        dataRef.current = loaded;
        setData(loaded);
        setStatus('ready');
      },
      (e: unknown) => {
        if (cancelled) return;
        setLoadError(e instanceof Error ? e.message : String(e));
        setStatus('error');
      },
    );
    return () => {
      cancelled = true;
    };
  }, []);

  // Load once when the app opens.
  useEffect(() => readSaved(), [readSaved]);

  /** "Try again" on the error screen. */
  const load = useCallback(() => {
    setStatus('loading');
    readSaved();
  }, [readSaved]);

  /** Save first, then show. If the save fails, the screen keeps the old data. */
  const commit = useCallback(async (update: (d: AppData) => AppData): Promise<Result> => {
    const current = dataRef.current;
    if (!current) return fail('The app is still loading. Try again in a moment.');
    const next = update(current);
    try {
      await saveData(next);
    } catch {
      return fail(SAVE_ERROR);
    }
    dataRef.current = next;
    setData(next);
    return ok(undefined);
  }, []);

  const getUser = useCallback((id: string) => dataRef.current?.users.find((u) => u.id === id), []);

  // ---------- Accounts ----------

  const signUp = useCallback(async (form: SignUpForm): Promise<Result> => {
    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const neighborhood = form.neighborhood.trim();
    if (!name) return fail('Add your first name so neighbors know who you are.');
    if (!isValidEmail(email)) return fail('That email doesn’t look right. Check for typos.');
    if (!neighborhood) return fail('Add your neighborhood so we can show requests near you.');
    if (form.password.length < 6) return fail('Use a password with at least 6 characters.');
    if (dataRef.current?.users.some((u) => u.email === email)) {
      return fail('There’s already an account with that email on this phone. Try signing in.');
    }
    const user: User = {
      id: newId('user'),
      name,
      email,
      neighborhood,
      passwordHash: await hashPassword(email, form.password),
      createdAt: Date.now(),
    };
    return commit((d) => ({ ...d, users: [...d.users, user], currentUserId: user.id }));
  }, [commit]);

  const signIn = useCallback(async (emailInput: string, password: string): Promise<Result> => {
    const email = emailInput.trim().toLowerCase();
    if (!email || !password) return fail('Enter your email and password.');
    const user = dataRef.current?.users.find((u) => u.email === email && !u.isDemo);
    // Same message for "no account" and "wrong password", so it doesn't reveal which emails exist.
    if (!user || user.passwordHash !== (await hashPassword(email, password))) {
      return fail('That email and password don’t match an account on this phone.');
    }
    return commit((d) => ({ ...d, currentUserId: user.id }));
  }, [commit]);

  const signOut = useCallback(() => commit((d) => ({ ...d, currentUserId: null })), [commit]);

  // ---------- Requests ----------

  const createRequest = useCallback(async (form: NewRequest): Promise<Result<string>> => {
    const user = userOf(dataRef.current);
    if (!user) return fail('Sign in to ask for a hand.');
    const title = form.title.trim();
    if (!form.category) return fail('Pick what kind of help you need.');
    if (title.length < 5) return fail('Describe what you need in a few more words.');
    if (title.length > 80) return fail('Keep the title under 80 characters. Put the rest in details.');
    if (!form.when) return fail('Pick when you need help.');
    const request: HelpRequest = {
      id: newId('req'),
      ownerId: user.id,
      title,
      details: form.details.trim(),
      category: form.category,
      when: form.when,
      area: form.area.trim() || user.neighborhood,
      // A spot on the illustrated map, kept away from the edges.
      mapX: 0.15 + Math.random() * 0.7,
      mapY: 0.25 + Math.random() * 0.45,
      status: 'open',
      createdAt: Date.now(),
    };
    const saved = await commit((d) => ({ ...d, requests: [request, ...d.requests] }));
    return saved.ok ? ok(request.id) : fail(saved.error);
  }, [commit]);

  const passRequest = useCallback(async (requestId: string): Promise<Result> => {
    const user = userOf(dataRef.current);
    if (!user) return fail('Sign in first.');
    return commit((d) => ({
      ...d,
      passed: { ...d.passed, [user.id]: [...(d.passed[user.id] ?? []), requestId] },
    }));
  }, [commit]);

  const clearPassed = useCallback(async (): Promise<Result> => {
    const user = userOf(dataRef.current);
    if (!user) return fail('Sign in first.');
    return commit((d) => ({ ...d, passed: { ...d.passed, [user.id]: [] } }));
  }, [commit]);

  /** "I can help": matches the helper to the request and opens a chat. Returns the chat id. */
  const offerHelp = useCallback(async (requestId: string): Promise<Result<string>> => {
    const user = userOf(dataRef.current);
    const d = dataRef.current;
    if (!user || !d) return fail('Sign in to offer help.');
    const request = d.requests.find((r) => r.id === requestId);
    if (!request) return fail('That request was removed.');
    if (request.ownerId === user.id) return fail('This is your own request.');
    const existing = d.threads.find((t) => t.requestId === requestId && t.helperId === user.id);
    if (existing) return ok(existing.id);
    if (request.status !== 'open') return fail('Someone else is already helping with this one.');
    const thread: Thread = {
      id: newId('chat'),
      requestId,
      askerId: request.ownerId,
      helperId: user.id,
      messages: [],
      buddies: {},
    };
    const saved = await commit((cur) => ({
      ...cur,
      threads: [thread, ...cur.threads],
      requests: cur.requests.map((r) => (r.id === requestId ? { ...r, status: 'matched', helperId: user.id } : r)),
    }));
    return saved.ok ? ok(thread.id) : fail(saved.error);
  }, [commit]);

  // ---------- Messages, buddy, report ----------

  const sendMessage = useCallback(async (threadId: string, textInput: string): Promise<Result> => {
    const user = userOf(dataRef.current);
    const text = textInput.trim();
    if (!user) return fail('Sign in to send messages.');
    if (!text) return fail('Write a message first.');
    if (text.length > 1000) return fail('That message is too long. Keep it under 1,000 characters.');
    const thread = dataRef.current?.threads.find((t) => t.id === threadId);
    if (!thread) return fail('This chat was removed.');
    const message = { id: newId('msg'), fromId: user.id, text, at: Date.now() };
    const saved = await commit((d) => ({
      ...d,
      threads: d.threads.map((t) => (t.id === threadId ? { ...t, messages: [...t.messages, message] } : t)),
    }));
    if (!saved.ok) return saved;

    // Demo neighbors answer once, a moment later, so a test chat feels real.
    const otherId = thread.askerId === user.id ? thread.helperId : thread.askerId;
    const reply = demoReplies[otherId];
    const alreadyReplied = thread.messages.some((m) => m.fromId === otherId);
    if (reply && !alreadyReplied) {
      setTimeout(() => {
        commit((d) => ({
          ...d,
          threads: d.threads.map((t) =>
            t.id === threadId ? { ...t, messages: [...t.messages, { id: newId('msg'), fromId: otherId, text: reply, at: Date.now() }] } : t,
          ),
        }));
      }, 1500);
    }
    return saved;
  }, [commit]);

  const setBuddy = useCallback(async (threadId: string, buddyName: string): Promise<Result> => {
    const user = userOf(dataRef.current);
    if (!user) return fail('Sign in first.');
    const name = buddyName.trim();
    return commit((d) => ({
      ...d,
      threads: d.threads.map((t) => {
        if (t.id !== threadId) return t;
        const buddies = { ...t.buddies };
        if (name) buddies[user.id] = name;
        else delete buddies[user.id];
        return { ...t, buddies };
      }),
    }));
  }, [commit]);

  /** Reporting also blocks: their requests and chats disappear for you. */
  const reportUser = useCallback(async (reportedUserId: string, reason: string, requestId?: string): Promise<Result> => {
    const user = userOf(dataRef.current);
    if (!user) return fail('Sign in first.');
    if (!reason.trim()) return fail('Pick a reason so we can look into it.');
    return commit((d) => ({
      ...d,
      reports: [...d.reports, { id: newId('report'), reporterId: user.id, reportedUserId, requestId, reason: reason.trim(), at: Date.now() }],
      blocked: { ...d.blocked, [user.id]: Array.from(new Set([...(d.blocked[user.id] ?? []), reportedUserId])) },
    }));
  }, [commit]);

  // ---------- My requests ----------

  const markDone = useCallback(async (requestId: string): Promise<Result> => {
    const user = userOf(dataRef.current);
    const request = dataRef.current?.requests.find((r) => r.id === requestId);
    if (!user || !request) return fail('That request was removed.');
    if (request.ownerId !== user.id && request.helperId !== user.id) return fail('Only the asker or helper can mark this done.');
    return commit((d) => ({ ...d, requests: d.requests.map((r) => (r.id === requestId ? { ...r, status: 'done' } : r)) }));
  }, [commit]);

  const deleteRequest = useCallback(async (requestId: string): Promise<Result> => {
    const user = userOf(dataRef.current);
    const request = dataRef.current?.requests.find((r) => r.id === requestId);
    if (!user || !request) return fail('That request was already removed.');
    if (request.ownerId !== user.id) return fail('You can only remove your own requests.');
    return commit((d) => ({
      ...d,
      requests: d.requests.filter((r) => r.id !== requestId),
      threads: d.threads.filter((t) => t.requestId !== requestId),
    }));
  }, [commit]);

  const resetApp = useCallback(async (): Promise<Result> => {
    try {
      const fresh = await resetData();
      dataRef.current = fresh;
      setData(fresh);
      return ok(undefined);
    } catch {
      return fail(SAVE_ERROR);
    }
  }, []);

  const currentUser = data?.users.find((u) => u.id === data.currentUserId) ?? null;

  const value = useMemo<AppContextValue>(
    () => ({
      status, loadError, data, currentUser, retryLoad: load, getUser,
      signUp, signIn, signOut, createRequest, passRequest, clearPassed, offerHelp,
      sendMessage, setBuddy, reportUser, markDone, deleteRequest, resetApp,
    }),
    [status, loadError, data, currentUser, load, getUser, signUp, signIn, signOut, createRequest, passRequest,
      clearPassed, offerHelp, sendMessage, setBuddy, reportUser, markDone, deleteRequest, resetApp],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>.');
  return ctx;
}

// ---------- Read-only helpers the screens share ----------

/** Open requests the signed-in user can help with: not theirs, not passed, not from someone they blocked. */
export function browsableRequests(data: AppData, userId: string): HelpRequest[] {
  const passed = new Set(data.passed[userId] ?? []);
  const blocked = new Set(data.blocked[userId] ?? []);
  return data.requests
    .filter((r) => r.status === 'open' && r.ownerId !== userId && !passed.has(r.id) && !blocked.has(r.ownerId))
    .sort((a, b) => b.createdAt - a.createdAt);
}

/** Requests shown on the map: open ones not from blocked users (your own included). */
export function mapRequests(data: AppData, userId: string): HelpRequest[] {
  const blocked = new Set(data.blocked[userId] ?? []);
  return data.requests.filter((r) => r.status === 'open' && !blocked.has(r.ownerId));
}

/** Chats the user is part of, newest activity first, hiding blocked people. */
export function myThreads(data: AppData, userId: string): Thread[] {
  const blocked = new Set(data.blocked[userId] ?? []);
  const last = (t: Thread) => t.messages[t.messages.length - 1]?.at ?? 0;
  return data.threads
    .filter((t) => (t.askerId === userId || t.helperId === userId) && !blocked.has(t.askerId === userId ? t.helperId : t.askerId))
    .sort((a, b) => last(b) - last(a));
}

export function timeAgo(at: number, now = Date.now()): string {
  const mins = Math.max(0, Math.round((now - at) / 60000));
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return `${hrs} hr ago`;
  const days = Math.round(hrs / 24);
  return `${days} day${days === 1 ? '' : 's'} ago`;
}
