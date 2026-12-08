# Database schema: HereToHelp

**Where data lives:** online, in a Supabase database (Class 13: "Native app, shared data → Supabase"). Everyone who uses the app sees the same requests, so a neighbor on one phone can help someone on another phone.

**How it is set up:** every table, rule and database function is in `supabase/schema.sql`. Paste it into Supabase → SQL Editor and run it once. The sample data is in `supabase/seed.sql`. Changes to an existing project are in `supabase/migrations/` (for example, `2026-12-08-live-map.sql` swapped the old map positions for real coordinates).

**How the app connects:** `src/lib/supabase.ts` connects with the project URL and public key from `.env.local` (never committed; see `.env.example`). `src/lib/database.ts` reads the tables. Every change goes through an action in `src/lib/store.tsx`, which saves to Supabase and then reloads. While someone is signed in, the app also reloads every 5 seconds, so new requests and messages from other people appear.

**Accounts:** Supabase Auth handles sign up and sign in. Passwords are never stored in these tables or seen by the app's own code. When someone signs up, a database trigger (`handle_new_user`) makes their row in `profiles`.

**Who can see what:** row level security is on for every table (rules at the bottom of `schema.sql`):
- Anyone signed in can see profiles (first name and neighborhood) and requests.
- Only the two people in a chat can see its messages and buddies.
- Your passes, blocks and reports are private to you.
- You can only post, change or remove your own things. "I can help" goes through the `offer_help()` function, so two helpers can't take the same request.

Types used below: **uuid** (a long unique id), **text**, **number** (real), **true/false** (boolean), **date** (timestamptz). Supabase makes **id** and **created_at** automatically.

---

## profiles

| Column | Type | Required | What it is for |
|---|---|---|---|
| id | uuid | yes | Same id as the person's Supabase Auth account. Fixed ids for demo neighbors |
| name | text | yes | First name shown to neighbors |
| neighborhood | text | yes | Shown under the name, e.g. "Bed-Stuy" |
| is_demo | true/false | yes | `true` for sample neighbors. Nobody can sign in as them |
| demo_reply | text | no | What a demo neighbor answers to your first message |
| created_at | date | yes | When the account was made |

Email lives only in Supabase Auth. The app shows you your own email and never loads anyone else's.

## requests

| Column | Type | Required | What it is for |
|---|---|---|---|
| id | uuid | yes | Made by Supabase |
| owner_id | uuid | yes | Who asked (links to `profiles.id`) |
| title | text | yes | What they need, 5–80 characters |
| details | text | yes | Anything a helper should know, up to 500 characters. Empty text when left blank |
| category | text | yes | One of: Errands, Moving, Tech, Pets, Rides, Other |
| when_needed | text | yes | One of: Now, Today, This week |
| area | text | yes | General area only, e.g. "Near Fulton St". Never an exact address. Defaults to the person's neighborhood |
| lat | number | yes | Latitude of the pin on the live map. Blurred to about a block (`blur()` in `src/lib/location.ts`), never an exact spot |
| lng | number | yes | Longitude of the pin on the live map, blurred the same way |
| status | text | yes | `open` → `matched` (someone tapped I can help) → `done` |
| helper_id | uuid | no | Who is helping (links to `profiles.id`). Set when matched |
| created_at | date | yes | When it was posted |

## threads (chats)

| Column | Type | Required | What it is for |
|---|---|---|---|
| id | uuid | yes | Made by Supabase |
| request_id | uuid | yes | The request this chat is about (links to `requests.id`). Removing the request removes the chat |
| asker_id | uuid | yes | The person who asked (links to `profiles.id`) |
| helper_id | uuid | yes | The person helping (links to `profiles.id`) |
| created_at | date | yes | When "I can help" was tapped |

One chat per request and helper (`unique (request_id, helper_id)`).

## messages

| Column | Type | Required | What it is for |
|---|---|---|---|
| id | uuid | yes | Made by Supabase |
| thread_id | uuid | yes | Which chat (links to `threads.id`) |
| from_id | uuid | yes | Who sent it (links to `profiles.id`) |
| text | text | yes | The message, 1–1,000 characters |
| created_at | date | yes | When it was sent |

## buddies

| Column | Type | Required | What it is for |
|---|---|---|---|
| thread_id | uuid | yes | Which chat (links to `threads.id`) |
| user_id | uuid | yes | Whose buddy it is (links to `profiles.id`) |
| name | text | yes | The trusted person they told about the meet-up, 1–60 characters |

## reports

| Column | Type | Required | What it is for |
|---|---|---|---|
| id | uuid | yes | Made by Supabase |
| reporter_id | uuid | yes | Who reported (links to `profiles.id`) |
| reported_user_id | uuid | yes | Who was reported (links to `profiles.id`) |
| request_id | uuid | no | The request it was about, if any |
| reason | text | yes | One of the reasons in `src/constants/report.ts` |
| created_at | date | yes | When it was reported |

## passes

| Column | Type | Required | What it is for |
|---|---|---|---|
| user_id | uuid | yes | Who passed (links to `profiles.id`) |
| request_id | uuid | yes | The request they skipped in the Requests tab |

## blocks

| Column | Type | Required | What it is for |
|---|---|---|---|
| user_id | uuid | yes | Who blocked (links to `profiles.id`) |
| blocked_id | uuid | yes | Who they reported. Their requests and chats are hidden from `user_id` |

## How the tables connect

```
profiles ──< requests       (requests.owner_id, requests.helper_id)
requests ──< threads        (threads.request_id)
profiles ──< threads        (threads.asker_id, threads.helper_id)
threads  ──< messages       (messages.thread_id)
threads  ──< buddies        (buddies.thread_id)
profiles ──< reports        (reports.reporter_id, reports.reported_user_id)
profiles ──< passes, blocks (user_id)
```

---

## Sample data (`supabase/seed.sql`)

The names are made up; they are not research participants. Run `seed.sql` again any time to put the demo requests back to how they started (for example, before a usability test).

### profiles

| id | name | neighborhood | is_demo |
|---|---|---|---|
| 00000000-0000-4000-8000-000000000001 | Rosa | Bed-Stuy | true |
| 00000000-0000-4000-8000-000000000002 | Dev | Bed-Stuy | true |
| 00000000-0000-4000-8000-000000000003 | Sam | Clinton Hill | true |
| 00000000-0000-4000-8000-000000000004 | Ana | Fort Greene | true |
| 00000000-0000-4000-8000-000000000005 | Lou | Bed-Stuy | true |

### requests

| owner | title | category | when_needed | area | lat, lng | status | helper |
|---|---|---|---|---|---|---|---|
| Rosa | Groceries up 4 flights | Errands | Today | Near Tompkins Ave | 40.6890, −73.9446 | open | |
| Dev | Set up a new phone | Tech | This week | Near Nostrand Ave | 40.6840, −73.9505 | open | |
| Sam | Move a couch to the curb | Moving | This week | Near Classon Ave | 40.6872, −73.9600 | open | |
| Ana | Walk my dog this week | Pets | This week | Near Fort Greene Park | 40.6913, −73.9745 | open | |
| Lou | Pick up a prescription | Errands | Today | Near Fulton St | 40.6805, −73.9490 | open | |
| Dev | Return my library books | Errands | This week | Near Lewis Ave | 40.6858, −73.9361 | done | Ana |

The other tables start empty and fill up as people use the app.

---

## Review (Class 13 checklist)

- **One table for each item in the PRD's Data section?** Yes: profiles (users), requests, threads (chats), messages, buddies, reports, passes and blocks.
- **Does each column match a field in the sample data?** Yes. `src/lib/database.ts` turns each row into the shapes in `src/lib/types.ts`, and the seed uses the same columns.
- **No columns for personal information such as phone numbers or addresses?** None. Requests store a general area and a pin blurred to about a block, never an address, and the Ask form warns against typing one. Your live location is used to place the pin and center the map, but it is never saved. Email stays in Supabase Auth and isn't shown to other people.
