# Database schema: HereToHelp

**Where data lives:** on the phone, in AsyncStorage (Class 13: "Native app, one person's data → AsyncStorage, saved on the phone"). There is no online database.

**How it is saved:** all tables are saved together as one JSON value under the key `heretohelp:data:v1` (`src/lib/storage.ts`). Each "table" below is a list inside that value, and each "row" is one item in the list. The shapes are defined in `src/lib/types.ts`.

**When it is saved:** every time the user adds or changes something (sign up, post a request, I can help, send a message, add a buddy, report, mark done, pass). Every action goes through `commit()` in `src/lib/store.tsx`, which saves to AsyncStorage first and only then updates the screen. The data is loaded when the app opens, so it is still there after closing and reopening the app.

**First launch:** if nothing is saved yet, the app saves the sample data from `src/lib/sample-data.ts` (demo neighbors and their requests). After that, every screen reads the saved copy, not the sample file. **Me → Reset app** wipes the saved data and starts over with the sample data.

Types used below: **text**, **number**, **true/false**, **date** (stored as a number: milliseconds since 1970), **list**.

---

## Top level (`AppData`)

| Column | Type | Required | What it is for |
|---|---|---|---|
| version | number | yes | Format version. Always `1`. The app refuses data in an unknown format |
| users | list of User | yes | The users table |
| currentUserId | text | no | Id of the user signed in on this phone. Empty when signed out |
| requests | list of Request | yes | The requests table |
| threads | list of Thread | yes | The chats table |
| reports | list of Report | yes | The reports table |
| passed | list per user | yes | For each user id, the request ids they passed on |
| blocked | list per user | yes | For each user id, the user ids they reported (and so blocked) |

## users

| Column | Type | Required | What it is for |
|---|---|---|---|
| id | text | yes | Unique id, e.g. `user-…` (made by `newId()` in `src/lib/auth.ts`) |
| name | text | yes | First name shown to neighbors |
| email | text | yes | Used to sign in. Stored in lowercase. Never shown to other users |
| neighborhood | text | yes | Shown under the name, e.g. "Bed-Stuy" |
| passwordHash | text | yes | SHA-256 hash of email + password. The password itself is never saved. Empty for demo neighbors, so nobody can sign in as them |
| createdAt | date | yes | When the account was made |
| isDemo | true/false | no | `true` for sample neighbors |

## requests

| Column | Type | Required | What it is for |
|---|---|---|---|
| id | text | yes | Unique id, e.g. `req-…` |
| ownerId | text | yes | The user who asked (links to `users.id`) |
| title | text | yes | What they need, 5–80 characters |
| details | text | no | Anything a helper should know (the form allows up to 500 characters). Saved as empty text when left blank |
| category | text | yes | One of: Errands, Moving, Tech, Pets, Rides, Other |
| when | text | yes | One of: Now, Today, This week |
| area | text | yes | General area only, e.g. "Near Fulton St". Never an exact address. Defaults to the user's neighborhood |
| mapX | number | yes | Where the pin sits on the illustrated map, 0 to 1 across |
| mapY | number | yes | Where the pin sits on the illustrated map, 0 to 1 down |
| status | text | yes | `open` → `matched` (someone tapped I can help) → `done` |
| helperId | text | no | The user helping (links to `users.id`). Set when matched |
| createdAt | date | yes | When it was posted |

## threads (chats)

| Column | Type | Required | What it is for |
|---|---|---|---|
| id | text | yes | Unique id, e.g. `chat-…` |
| requestId | text | yes | The request this chat is about (links to `requests.id`) |
| askerId | text | yes | The person who asked (links to `users.id`) |
| helperId | text | yes | The person helping (links to `users.id`) |
| messages | list of Message | yes | The conversation, oldest first |
| buddies | list per user | yes | For each user id, the name of the trusted person they told about the meet-up |

### messages (inside each thread)

| Column | Type | Required | What it is for |
|---|---|---|---|
| id | text | yes | Unique id, e.g. `msg-…` |
| fromId | text | yes | Who sent it (links to `users.id`) |
| text | text | yes | The message, 1–1,000 characters |
| at | date | yes | When it was sent |

## reports

| Column | Type | Required | What it is for |
|---|---|---|---|
| id | text | yes | Unique id, e.g. `report-…` |
| reporterId | text | yes | Who made the report (links to `users.id`) |
| reportedUserId | text | yes | Who was reported (links to `users.id`) |
| requestId | text | no | The request it was about, if any |
| reason | text | yes | One of the reasons in `src/constants/report.ts` |
| at | date | yes | When it was reported |

## How the tables connect

```
users ──< requests        (requests.ownerId, requests.helperId)
requests ──< threads      (threads.requestId)
users ──< threads         (threads.askerId, threads.helperId)
threads ──< messages      (inside each thread)
users ──< reports         (reports.reporterId, reports.reportedUserId)
```

---

## Sample data (rows saved on first launch)

From `src/lib/sample-data.ts`. The names are made up; they are not research participants.

### users

| id | name | email | neighborhood | passwordHash | isDemo |
|---|---|---|---|---|---|
| demo-rosa | Rosa | demo-rosa@heretohelp.local | Bed-Stuy | (empty) | true |
| demo-dev | Dev | demo-dev@heretohelp.local | Bed-Stuy | (empty) | true |
| demo-sam | Sam | demo-sam@heretohelp.local | Clinton Hill | (empty) | true |
| demo-ana | Ana | demo-ana@heretohelp.local | Fort Greene | (empty) | true |
| demo-lou | Lou | demo-lou@heretohelp.local | Bed-Stuy | (empty) | true |

### requests

| id | ownerId | title | category | when | area | status | helperId |
|---|---|---|---|---|---|---|---|
| req-demo-1 | demo-rosa | Groceries up 4 flights | Errands | Today | Near Tompkins Ave | open | |
| req-demo-2 | demo-dev | Set up a new phone | Tech | This week | Near Nostrand Ave | open | |
| req-demo-3 | demo-sam | Move a couch to the curb | Moving | This week | Near Classon Ave | open | |
| req-demo-4 | demo-ana | Walk my dog this week | Pets | This week | Near Fort Greene Park | open | |
| req-demo-5 | demo-lou | Pick up a prescription | Errands | Today | Near Fulton St | open | |
| req-demo-6 | demo-dev | Return my library books | Errands | This week | Near Lewis Ave | done | demo-ana |

threads, reports, passed and blocked start empty. They fill up as the user uses the app.

---

## Review (Class 13 checklist)

- **One table for each item in the PRD's Data section?** Yes: users, requests, threads (with messages), reports, plus the passed and blocked lists.
- **Does each column match a field in the sample data?** Yes. The sample data uses the same `types.ts` shapes, so the app won't build if they don't match.
- **No columns for personal information such as phone numbers or addresses?** None. Requests store a general area, never an address, and the Ask form warns against typing one. Email is kept only for signing in on this phone and is never shown to other users.
