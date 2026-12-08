import type { Session } from '@supabase/supabase-js';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

import { isValidEmail } from './auth';
import { requestSpot } from './location';
import { emptyData, fetchAll } from './database';
import { isConfigured, supabase } from './supabase';
import type { AppData, Category, HelpRequest, Thread, User, When } from './types';

/**
 * The app's single source of truth.
 *
 * Flow for every change (input → process → store):
 *   1. a screen calls an action, e.g. createRequest(form)
 *   2. the action checks the input and returns a plain-language error if something is wrong
 *   3. it saves the change to Supabase (the online database)
 *   4. it reloads from Supabase, so every screen reading useApp() shows the new data
 * While someone is signed in, the app also reloads every few seconds, so new requests
 * and messages from other people show up without restarting.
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
};

const AppContext = createContext<AppContextValue | null>(null);

/** The signed-in user in a given snapshot of the data. */
function userOf(d: AppData | null): User | null {
  return d?.users.find((u) => u.id === d.currentUserId) ?? null;
}

const NETWORK_ERROR = 'Couldn’t reach HereToHelp. Check your internet and try again.';
const NOT_CONFIGURED = 'This copy of the app isn’t connected to the database yet. Add .env.local (see README.md).';
/** How often to check for new requests and messages while signed in. */
const REFRESH_MS = 5000;

/** Turns Supabase's error text into something a neighbor can act on. */
function friendly(message: string): string {
  if (/invalid login credentials/i.test(message)) return 'That email and password don’t match an account.';
  if (/already registered|already exists/i.test(message)) return 'There’s already an account with that email. Try signing in.';
  if (/failed to fetch|network/i.test(message)) return NETWORK_ERROR;
  if (/violates|invalid input/i.test(message)) return 'Something in the form isn’t allowed. Check it and try again.';
  return message;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData | null>(null);
  const [status, setStatus] = useState<Status>('loading');
  const [loadError, setLoadError] = useState<string | null>(null);
  // Always point at the newest data and session, so delayed work (demo replies, refresh) never uses stale state.
  const dataRef = useRef<AppData | null>(null);
  const sessionRef = useRef<Session | null>(null);

  /** Loads everything for this session (or nothing, when signed out) and shows it. */
  const loadFor = useCallback(async (session: Session | null) => {
    sessionRef.current = session;
    const next = session ? await fetchAll(session.user.id, session.user.email ?? '') : emptyData;
    dataRef.current = next;
    setData(next);
  }, []);

  /** Reload in the background. If it fails, keep showing what we had. */
  const refresh = useCallback(async () => {
    try {
      await loadFor(sessionRef.current);
    } catch {
      // The next refresh, or the next action, will try again.
    }
  }, [loadFor]);

  /** When the app opens: find out if someone is still signed in, then load their data. */
  const start = useCallback(() => {
    let cancelled = false;
    const run = async () => {
      if (!isConfigured) throw new Error(NOT_CONFIGURED);
      const { data: auth, error } = await supabase.auth.getSession();
      if (error) throw error;
      await loadFor(auth.session);
    };
    run().then(
      () => {
        if (!cancelled) setStatus('ready');
      },
      (e: unknown) => {
        if (cancelled) return;
        const message = e instanceof Error ? e.message : String(e);
        setLoadError(message === NOT_CONFIGURED ? message : friendly(message));
        setStatus('error');
      },
    );
    return () => {
      cancelled = true;
    };
  }, [loadFor]);

  useEffect(() => start(), [start]);

  /** "Try again" on the error screen. */
  const retryLoad = useCallback(() => {
    setStatus('loading');
    start();
  }, [start]);

  // While signed in, check for new requests and messages every few seconds.
  const signedInId = data?.currentUserId ?? null;
  useEffect(() => {
    if (status !== 'ready' || !signedInId) return;
    const timer = setInterval(refresh, REFRESH_MS);
    return () => clearInterval(timer);
  }, [status, signedInId, refresh]);

  /** Runs one change on Supabase, then reloads so every screen shows it. */
  const save = useCallback(
    async (change: () => PromiseLike<{ error: { message: string } | null }>): Promise<Result> => {
      try {
        const { error } = await change();
        if (error) return fail(friendly(error.message));
      } catch {
        return fail(NETWORK_ERROR);
      }
      await refresh();
      return ok(undefined);
    },
    [refresh],
  );

  const getUser = useCallback((id: string) => dataRef.current?.users.find((u) => u.id === id), []);

  // ---------- Accounts (Supabase Auth) ----------

  const signUp = useCallback(async (form: SignUpForm): Promise<Result> => {
    const name = form.name.trim();
    const email = form.email.trim().toLowerCase();
    const neighborhood = form.neighborhood.trim();
    if (!name) return fail('Add your first name so neighbors know who you are.');
    if (!isValidEmail(email)) return fail('That email doesn’t look right. Check for typos.');
    if (!neighborhood) return fail('Add your neighborhood so we can show requests near you.');
    if (form.password.length < 6) return fail('Use a password with at least 6 characters.');
    try {
      // Name and neighborhood ride along; a database trigger copies them into the profiles table.
      const { data: res, error } = await supabase.auth.signUp({ email, password: form.password, options: { data: { name, neighborhood } } });
      if (error) return fail(friendly(error.message));
      if (!res.session) return fail('Almost there! Check your email to confirm your account, then sign in.');
      await loadFor(res.session);
      return ok(undefined);
    } catch {
      return fail(NETWORK_ERROR);
    }
  }, [loadFor]);

  const signIn = useCallback(async (emailInput: string, password: string): Promise<Result> => {
    const email = emailInput.trim().toLowerCase();
    if (!email || !password) return fail('Enter your email and password.');
    try {
      const { data: res, error } = await supabase.auth.signInWithPassword({ email, password });
      // Same message for "no account" and "wrong password", so it doesn't reveal which emails exist.
      if (error) return fail(friendly(error.message));
      await loadFor(res.session);
      return ok(undefined);
    } catch {
      return fail(NETWORK_ERROR);
    }
  }, [loadFor]);

  const signOut = useCallback(async (): Promise<Result> => {
    try {
      await supabase.auth.signOut();
    } catch {
      // Even offline, forget the session on this device.
    }
    await loadFor(null);
    return ok(undefined);
  }, [loadFor]);

  // ---------- Requests ----------

  const createRequest = useCallback(async (form: NewRequest): Promise<Result<string>> => {
    const user = userOf(dataRef.current);
    if (!user) return fail('Sign in to ask for a hand.');
    const title = form.title.trim();
    if (!form.category) return fail('Pick what kind of help you need.');
    if (title.length < 5) return fail('Describe what you need in a few more words.');
    if (title.length > 80) return fail('Keep the title under 80 characters. Put the rest in details.');
    if (!form.when) return fail('Pick when you need help.');
    const area = form.area.trim() || user.neighborhood;
    // Where the pin goes: your location if you allow it, otherwise the area you typed. Blurred to about a block.
    const spot = await requestSpot(area, user.neighborhood);
    if (!spot) return fail('We couldn’t find that area on the map. Allow location, or type a street or place in “General area”.');
    let newId = '';
    const saved = await save(async () => {
      const res = await supabase
        .from('requests')
        .insert({
          owner_id: user.id,
          title,
          details: form.details.trim(),
          category: form.category,
          when_needed: form.when,
          area,
          lat: spot.lat,
          lng: spot.lng,
        })
        .select('id')
        .single();
      newId = res.data?.id ?? '';
      return res;
    });
    return saved.ok ? ok(newId) : fail(saved.error);
  }, [save]);

  const passRequest = useCallback(async (requestId: string): Promise<Result> => {
    const user = userOf(dataRef.current);
    if (!user) return fail('Sign in first.');
    return save(() => supabase.from('passes').upsert({ user_id: user.id, request_id: requestId }, { ignoreDuplicates: true }));
  }, [save]);

  const clearPassed = useCallback(async (): Promise<Result> => {
    const user = userOf(dataRef.current);
    if (!user) return fail('Sign in first.');
    return save(() => supabase.from('passes').delete().eq('user_id', user.id));
  }, [save]);

  /**
   * "I can help": the database function offer_help() checks the request is still open,
   * opens a chat and marks the request matched in one step. Returns the chat id.
   */
  const offerHelp = useCallback(async (requestId: string): Promise<Result<string>> => {
    const user = userOf(dataRef.current);
    if (!user) return fail('Sign in to offer help.');
    let chatId = '';
    const saved = await save(async () => {
      const res = await supabase.rpc('offer_help', { p_request_id: requestId });
      chatId = (res.data as string | null) ?? '';
      return res;
    });
    return saved.ok ? ok(chatId) : fail(saved.error);
  }, [save]);

  // ---------- Messages, buddy, report ----------

  const sendMessage = useCallback(async (threadId: string, textInput: string): Promise<Result> => {
    const user = userOf(dataRef.current);
    const text = textInput.trim();
    if (!user) return fail('Sign in to send messages.');
    if (!text) return fail('Write a message first.');
    if (text.length > 1000) return fail('That message is too long. Keep it under 1,000 characters.');
    const thread = dataRef.current?.threads.find((t) => t.id === threadId);
    if (!thread) return fail('This chat was removed.');
    const saved = await save(() => supabase.from('messages').insert({ thread_id: threadId, from_id: user.id, text }));
    if (!saved.ok) return saved;

    // Demo neighbors answer once, a moment later, so a test chat feels real.
    const otherId = thread.askerId === user.id ? thread.helperId : thread.askerId;
    const other = getUser(otherId);
    if (other?.isDemo && !thread.messages.some((m) => m.fromId === otherId)) {
      setTimeout(() => {
        save(() => supabase.rpc('demo_reply', { p_thread_id: threadId }));
      }, 1500);
    }
    return saved;
  }, [save, getUser]);

  const setBuddy = useCallback(async (threadId: string, buddyName: string): Promise<Result> => {
    const user = userOf(dataRef.current);
    if (!user) return fail('Sign in first.');
    const name = buddyName.trim();
    if (name.length > 60) return fail('Keep your buddy’s name under 60 characters.');
    return save(() =>
      name
        ? supabase.from('buddies').upsert({ thread_id: threadId, user_id: user.id, name })
        : supabase.from('buddies').delete().eq('thread_id', threadId).eq('user_id', user.id),
    );
  }, [save]);

  /** Reporting also blocks: their requests and chats disappear for you. */
  const reportUser = useCallback(async (reportedUserId: string, reason: string, requestId?: string): Promise<Result> => {
    const user = userOf(dataRef.current);
    if (!user) return fail('Sign in first.');
    if (!reason.trim()) return fail('Pick a reason so we can look into it.');
    const reported = await save(() =>
      supabase.from('reports').insert({ reporter_id: user.id, reported_user_id: reportedUserId, request_id: requestId ?? null, reason: reason.trim() }),
    );
    if (!reported.ok) return reported;
    return save(() => supabase.from('blocks').upsert({ user_id: user.id, blocked_id: reportedUserId }, { ignoreDuplicates: true }));
  }, [save]);

  // ---------- My requests ----------

  const markDone = useCallback(async (requestId: string): Promise<Result> => {
    const user = userOf(dataRef.current);
    const request = dataRef.current?.requests.find((r) => r.id === requestId);
    if (!user || !request) return fail('That request was removed.');
    if (request.ownerId !== user.id && request.helperId !== user.id) return fail('Only the asker or helper can mark this done.');
    return save(() => supabase.from('requests').update({ status: 'done' }).eq('id', requestId));
  }, [save]);

  const deleteRequest = useCallback(async (requestId: string): Promise<Result> => {
    const user = userOf(dataRef.current);
    const request = dataRef.current?.requests.find((r) => r.id === requestId);
    if (!user || !request) return fail('That request was already removed.');
    if (request.ownerId !== user.id) return fail('You can only remove your own requests.');
    // Its chats are removed too (on delete cascade in schema.sql).
    return save(() => supabase.from('requests').delete().eq('id', requestId));
  }, [save]);

  const currentUser = userOf(data);

  const value = useMemo<AppContextValue>(
    () => ({
      status, loadError, data, currentUser, retryLoad, getUser,
      signUp, signIn, signOut, createRequest, passRequest, clearPassed, offerHelp,
      sendMessage, setBuddy, reportUser, markDone, deleteRequest,
    }),
    [status, loadError, data, currentUser, retryLoad, getUser, signUp, signIn, signOut, createRequest, passRequest,
      clearPassed, offerHelp, sendMessage, setBuddy, reportUser, markDone, deleteRequest],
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
