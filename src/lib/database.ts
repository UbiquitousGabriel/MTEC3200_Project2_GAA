import { supabase } from './supabase';
import type { AppData, Category, HelpRequest, Thread, User, When } from './types';

/**
 * Reads everything the signed-in person is allowed to see from Supabase,
 * and turns the rows into the shapes in types.ts.
 * Row level security (supabase/schema.sql) decides what each person gets:
 * all profiles and requests, but only their own chats, reports, passes and blocks.
 */
export async function fetchAll(userId: string, email: string): Promise<AppData> {
  const [profiles, requests, threads, messages, buddies, reports, passes, blocks] = await Promise.all([
    supabase.from('profiles').select('id, name, neighborhood, is_demo, created_at'),
    supabase.from('requests').select('*'),
    supabase.from('threads').select('*'),
    supabase.from('messages').select('*').order('created_at'),
    supabase.from('buddies').select('*'),
    supabase.from('reports').select('*'),
    supabase.from('passes').select('request_id'),
    supabase.from('blocks').select('blocked_id'),
  ]);
  const failed = [profiles, requests, threads, messages, buddies, reports, passes, blocks].find((r) => r.error);
  if (failed?.error) throw new Error(failed.error.message);

  const time = (iso: string) => Date.parse(iso);

  const users: User[] = (profiles.data ?? []).map((p) => ({
    id: p.id,
    name: p.name,
    neighborhood: p.neighborhood,
    isDemo: p.is_demo,
    createdAt: time(p.created_at),
    // Other people's emails are never sent to the app. You only see your own.
    email: p.id === userId ? email : undefined,
  }));

  const helpRequests: HelpRequest[] = (requests.data ?? []).map((r) => ({
    id: r.id,
    ownerId: r.owner_id,
    title: r.title,
    details: r.details,
    category: r.category as Category,
    when: r.when_needed as When,
    area: r.area,
    mapX: r.map_x,
    mapY: r.map_y,
    status: r.status,
    helperId: r.helper_id ?? undefined,
    createdAt: time(r.created_at),
  }));

  const chats: Thread[] = (threads.data ?? []).map((t) => ({
    id: t.id,
    requestId: t.request_id,
    askerId: t.asker_id,
    helperId: t.helper_id,
    messages: (messages.data ?? [])
      .filter((m) => m.thread_id === t.id)
      .map((m) => ({ id: m.id, fromId: m.from_id, text: m.text, at: time(m.created_at) })),
    buddies: Object.fromEntries((buddies.data ?? []).filter((b) => b.thread_id === t.id).map((b) => [b.user_id, b.name])),
  }));

  return {
    users,
    currentUserId: userId,
    requests: helpRequests,
    threads: chats,
    reports: (reports.data ?? []).map((r) => ({
      id: r.id,
      reporterId: r.reporter_id,
      reportedUserId: r.reported_user_id,
      requestId: r.request_id ?? undefined,
      reason: r.reason,
      at: time(r.created_at),
    })),
    passed: { [userId]: (passes.data ?? []).map((p) => p.request_id) },
    blocked: { [userId]: (blocks.data ?? []).map((b) => b.blocked_id) },
  };
}

/** What the app holds when nobody is signed in. */
export const emptyData: AppData = { users: [], currentUserId: null, requests: [], threads: [], reports: [], passed: {}, blocked: {} };
