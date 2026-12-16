# Code defense guide: HereToHelp

A study sheet for the no-AI code defense. Checked against the code on 2026-12-16.

## The whole app in one breath
Expo (React Native) app with Expo Router. Every screen reads and changes data through `useApp()` in `src/lib/store.tsx`. The store talks to **Supabase**: Supabase Auth for accounts, a Postgres database for data, with Row Level Security (RLS) on every table. It also runs on the web and is deployed on Vercel.

## Files to know
| File | What it does |
|---|---|
| `src/app/` | One file per screen. `(tabs)/` holds the 5 tabs; `request/[id].tsx` and `chat/[id].tsx` are detail screens |
| `src/lib/store.tsx` | Every action (sign up, post, offer help, send message…). Each checks its input and returns `{ ok, error }` |
| `src/lib/database.ts` | `fetchAll()` reads all 8 tables and turns rows into app shapes |
| `src/lib/supabase.ts` | Creates the Supabase client from `.env.local` (URL + publishable key) |
| `supabase/schema.sql` | Tables, RLS rules, and database functions `offer_help()` and `demo_reply()` |
| `src/components/LiveMap.tsx` / `.web.tsx` | Leaflet map: WebView on phone, iframe on web |
| `src/lib/location.ts` | Gets your location and blurs it to about a block |

## Trace: tapping "I can help"
1. `requests.tsx` `help()` → sets busy, calls `offerHelp(id)`.
2. `store.tsx` `offerHelp` → `save()` → `supabase.rpc('offer_help', …)`.
3. In the database `offer_help()`: checks you're signed in, **locks the request row** (`for update`), returns your existing chat if you already offered, errors if it's no longer open, otherwise **creates the thread and marks the request `matched`**, then returns the chat id.
4. `save()` calls `refresh()` → `fetchAll()` → every screen redraws.
5. Screen goes to `/chat/<id>`.

Contrast **posting a request**: `askForHelp` → checks title/category/when → gets a blurred spot → `insert` into `requests` → refresh.

## Likely questions
- **What is RLS?** Rules inside the database that decide which rows each signed-in person can read or write. Everyone can read profiles and requests; only you can read your own chats, reports, passes and blocks.
- **Why is `offer_help` a database function?** So checking “still open”, creating the chat and marking it matched happen in one locked step; two helpers can't both grab it.
- **Where do passwords go?** Supabase Auth. They never touch my tables. A trigger (`handle_new_user`) copies name and neighborhood into `profiles`.
- **Is the key in the code safe?** It's the *publishable* key, meant to be public; RLS protects the data. Secrets live in `.env.local`, which isn't committed.
- **How do updates show up for the other person?** The app re-reads data every 5 seconds and after every change.
- **How are locations private?** Pins are blurred to about a block; requests only show a general area, never an address.
- **Empty / error states?** `EmptyState` and `ErrorBanner` in `src/components/ui.tsx` on every screen.
- **Demo neighbors?** `supabase/seed.sql` adds 5 demo profiles and requests; `demo_reply()` sends one automatic reply in a chat with them.

## Expo Go vs. the website
- `npx expo start` gives a LAN address (`exp://10.x…`). The phone has to reach the computer on the network. School wifi often blocks that.
- `npx expo start --tunnel` sends it through the internet, so the phone and computer don't need to share a network. The link only works while that terminal stays open.
- The Vercel site needs neither; it's the same code exported for the web.
