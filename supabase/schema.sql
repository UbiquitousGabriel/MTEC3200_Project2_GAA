-- HereToHelp database (Supabase / Postgres).
-- Paste this whole file into Supabase → SQL Editor → New query → Run. Safe to run once on a new project.
-- Fields are explained in DATABASE-SCHEMA.md.

-- ---------- Tables ----------

-- One row per person. Made automatically when someone signs up (see handle_new_user below).
-- Demo neighbors are rows with is_demo = true and no login.
create table public.profiles (
  id uuid primary key,
  name text not null,
  neighborhood text not null,
  is_demo boolean not null default false,
  demo_reply text,                      -- what a demo neighbor answers to your first message
  created_at timestamptz not null default now()
);

-- One row per request for help.
create table public.requests (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles (id) on delete cascade,
  title text not null check (char_length(title) between 5 and 80),
  details text not null default '' check (char_length(details) <= 500),
  category text not null check (category in ('Errands', 'Moving', 'Tech', 'Pets', 'Rides', 'Other')),
  when_needed text not null check (when_needed in ('Now', 'Today', 'This week')),
  area text not null,                   -- general area only, never an exact address
  lat double precision not null check (lat between -90 and 90),     -- pin on the map, blurred to about a block
  lng double precision not null check (lng between -180 and 180),
  status text not null default 'open' check (status in ('open', 'matched', 'done')),
  helper_id uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);

-- One chat per request and helper. Made by offer_help() below.
create table public.threads (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.requests (id) on delete cascade,
  asker_id uuid not null references public.profiles (id) on delete cascade,
  helper_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (request_id, helper_id)
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  thread_id uuid not null references public.threads (id) on delete cascade,
  from_id uuid not null references public.profiles (id) on delete cascade,
  text text not null check (char_length(text) between 1 and 1000),
  created_at timestamptz not null default now()
);

-- Bring a buddy: the trusted person each side told about the meet-up.
create table public.buddies (
  thread_id uuid not null references public.threads (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  primary key (thread_id, user_id)
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references public.profiles (id) on delete cascade,
  reported_user_id uuid not null references public.profiles (id) on delete cascade,
  request_id uuid references public.requests (id) on delete set null,
  reason text not null,
  created_at timestamptz not null default now()
);

-- Requests a person passed on in the Requests tab.
create table public.passes (
  user_id uuid not null references public.profiles (id) on delete cascade,
  request_id uuid not null references public.requests (id) on delete cascade,
  primary key (user_id, request_id)
);

-- People a person reported. Their requests and chats are hidden from that person.
create table public.blocks (
  user_id uuid not null references public.profiles (id) on delete cascade,
  blocked_id uuid not null references public.profiles (id) on delete cascade,
  primary key (user_id, blocked_id)
);

-- ---------- New accounts get a profile ----------

create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, name, neighborhood)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'name', ''), coalesce(new.raw_user_meta_data ->> 'neighborhood', ''));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ---------- Who can see and change what (row level security) ----------

-- Let signed-in people use the tables through the app's API. The policies below still decide which rows.
-- Signed-out visitors (anon) get no access at all.
grant usage on schema public to authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;

alter table public.profiles enable row level security;
alter table public.requests enable row level security;
alter table public.threads enable row level security;
alter table public.messages enable row level security;
alter table public.buddies enable row level security;
alter table public.reports enable row level security;
alter table public.passes enable row level security;
alter table public.blocks enable row level security;

-- Profiles: signed-in people can see names and neighborhoods; you can only edit your own.
create policy "profiles: read" on public.profiles for select to authenticated using (true);
create policy "profiles: edit own" on public.profiles for update to authenticated using (id = auth.uid());

-- Requests: everyone signed in can see them; you post and remove your own; asker or helper can mark done.
create policy "requests: read" on public.requests for select to authenticated using (true);
create policy "requests: post own" on public.requests for insert to authenticated with check (owner_id = auth.uid() and status = 'open' and helper_id is null);
create policy "requests: asker or helper updates" on public.requests for update to authenticated using (owner_id = auth.uid() or helper_id = auth.uid());
create policy "requests: remove own" on public.requests for delete to authenticated using (owner_id = auth.uid());

-- Chats: only the two people in them.
create policy "threads: read own" on public.threads for select to authenticated using (auth.uid() in (asker_id, helper_id));

create policy "messages: read in my chats" on public.messages for select to authenticated
  using (exists (select 1 from public.threads t where t.id = thread_id and auth.uid() in (t.asker_id, t.helper_id)));
create policy "messages: send in my chats" on public.messages for insert to authenticated
  with check (from_id = auth.uid() and exists (select 1 from public.threads t where t.id = thread_id and auth.uid() in (t.asker_id, t.helper_id)));

create policy "buddies: read in my chats" on public.buddies for select to authenticated
  using (exists (select 1 from public.threads t where t.id = thread_id and auth.uid() in (t.asker_id, t.helper_id)));
create policy "buddies: set my own" on public.buddies for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid() and exists (select 1 from public.threads t where t.id = thread_id and auth.uid() in (t.asker_id, t.helper_id)));

-- Reports, passes and blocks: private to the person who made them.
create policy "reports: make" on public.reports for insert to authenticated with check (reporter_id = auth.uid());
create policy "reports: read own" on public.reports for select to authenticated using (reporter_id = auth.uid());
create policy "passes: own" on public.passes for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "blocks: own" on public.blocks for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------- Actions that must happen together ----------

-- "I can help": checks the request is still open, opens a chat and marks the request matched, all at once,
-- so two helpers can't take the same request. Returns the chat id.
create function public.offer_help(p_request_id uuid) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  r public.requests;
  chat_id uuid;
begin
  if auth.uid() is null then raise exception 'Sign in to offer help.'; end if;
  select * into r from public.requests where id = p_request_id for update;
  if not found then raise exception 'That request was removed.'; end if;
  if r.owner_id = auth.uid() then raise exception 'This is your own request.'; end if;
  select id into chat_id from public.threads where request_id = p_request_id and helper_id = auth.uid();
  if chat_id is not null then return chat_id; end if;
  if r.status <> 'open' then raise exception 'Someone else is already helping with this one.'; end if;
  insert into public.threads (request_id, asker_id, helper_id) values (r.id, r.owner_id, auth.uid()) returning id into chat_id;
  update public.requests set status = 'matched', helper_id = auth.uid() where id = r.id;
  return chat_id;
end;
$$;

-- Demo neighbors answer your first message once, so a test chat feels real.
create function public.demo_reply(p_thread_id uuid) returns void
language plpgsql security definer set search_path = '' as $$
declare
  t public.threads;
  other uuid;
  reply text;
begin
  select * into t from public.threads where id = p_thread_id;
  if not found or auth.uid() is null or auth.uid() not in (t.asker_id, t.helper_id) then return; end if;
  other := case when t.asker_id = auth.uid() then t.helper_id else t.asker_id end;
  select demo_reply into reply from public.profiles where id = other and is_demo;
  if reply is null then return; end if;
  if exists (select 1 from public.messages where thread_id = t.id and from_id = other) then return; end if;
  insert into public.messages (thread_id, from_id, text) values (t.id, other, reply);
end;
$$;

revoke execute on function public.offer_help(uuid) from public, anon;
revoke execute on function public.demo_reply(uuid) from public, anon;
grant execute on function public.offer_help(uuid) to authenticated;
grant execute on function public.demo_reply(uuid) to authenticated;
