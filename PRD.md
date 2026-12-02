# PRD — HereToHelp

**A volunteering app that connects people who need a hand with everyday things to neighbors nearby who have time to help.**

Owner: Gabriel A. Aguilar (solo) · MTEC3200 Project 2 · Platform: native app (Expo / React Native, runs in Expo Go)

## Problem

_Source: `docs/mvp.md`. The final problem statement and How Might We questions live in `docs/synthesis.md` and must be backed by at least 3 participants._

People have more free time than they realize, but often struggle to find meaningful ways to spend it. Meanwhile, people in their communities need help with small everyday tasks. Asking a stranger feels awkward or unsafe, and offers of help go unnoticed, so needs go unmet even when help is close by.

## Who it's for

One account does both. Anyone can ask, and anyone can help.

- **Asker:** needs a hand with something small and local: groceries up the stairs, a new phone, a dog walk.
- **Helper:** has some free time and wants to do something useful nearby.

## MVP scope

| Must-have (from `docs/mvp.md`) | Status | Where |
|---|---|---|
| Account creation and login/logout | Built | `sign-up.tsx`, `sign-in.tsx`, Me → Sign out |
| Create requests for help | Built | `(tabs)/ask.tsx` |
| Browse and accept requests | Built | `(tabs)/requests.tsx` (pass / I can help), `(tabs)/near-you.tsx` (map) |
| Basic messaging between matched users | Built | `(tabs)/messages.tsx`, `chat/[id].tsx` |
| Buddy system and reporting | Built | Chat: Bring a buddy, Report. Request page: Report. Reporting also blocks. |

Nice-to-haves that made it in: the round, bubbly HereToHelp look and a card stack for browsing. A swipe gesture was left out; the Pass and heart buttons do the same thing.

Out of scope: payments, large volunteering events, AI recommendations, advanced social features, ratings, push notifications.

## Core flow (the one tested with participants)

> You have a free hour this afternoon and want to use it to help someone in your neighborhood. Find a person close by who needs a hand today, and let them know you're on your way.

1. Welcome → **Get started** → create an account
2. **Near You** map or **Requests** → pick a request
3. **I can help** → a chat with the person who asked opens
4. Send a message → **done**

## Screens

| Screen | File | Main action |
|---|---|---|
| Welcome | `src/app/welcome.tsx` | Get started |
| Create account | `src/app/sign-up.tsx` | Create account |
| Sign in | `src/app/sign-in.tsx` | Sign in |
| Near You (map) | `src/app/(tabs)/near-you.tsx` | Tap a pin → I can help |
| Requests | `src/app/(tabs)/requests.tsx` | Pass / I can help |
| Ask for a hand | `src/app/(tabs)/ask.tsx` | Post request |
| Messages | `src/app/(tabs)/messages.tsx` | Open a chat |
| Me | `src/app/(tabs)/me.tsx` | Mark done / remove my requests, sign out |
| Request details | `src/app/request/[id].tsx` | I can help, report, or manage my own |
| Chat | `src/app/chat/[id].tsx` | Send, bring a buddy, report |

## Technical requirement: input → process → store

- **Input:** forms (sign up, sign in, ask, chat, buddy, report reason) and buttons (pass, I can help, mark done).
- **Process:** every action in `src/lib/store.tsx` validates its input and builds the next state, e.g. `createRequest` checks the category, title length and time.
- **Store and retrieve:** all data is saved on the phone in AsyncStorage as one JSON value (`src/lib/storage.ts`). It is loaded when the app opens and survives closing the app.

See `docs/system-diagram.md` for the diagram and a traced tap.

## Data

| Record | Key fields |
|---|---|
| User | id, name, email, neighborhood, passwordHash, isDemo |
| HelpRequest | id, ownerId, title, details, category, when, area, mapX/mapY, status (open → matched → done), helperId |
| Thread | id, requestId, askerId, helperId, messages[], buddies{userId: name} |
| Report | reporterId, reportedUserId, requestId, reason |
| passed / blocked | per-user lists of skipped request ids and blocked user ids |

## Empty and error states

| Situation | What the user sees |
|---|---|
| Saved data can't be read | Full-screen "We couldn't open your data" with **Try again** |
| Saving fails | Red banner: "Couldn't save on this phone…"; nothing changes |
| Sign up: missing name, bad email, missing neighborhood, short password, email already used | A specific message under the form |
| Sign in: wrong email or password | One message that doesn't reveal which emails exist |
| Ask: no category, title too short or long, no time | A specific message under the form |
| Chat: empty message, buddy without a name, report without a reason | A specific message |
| No requests left to browse | Buddy empty state with **Show them again** and **Ask for a hand** |
| No messages yet | Buddy empty state with **Find someone to help** |
| No requests of my own | "You haven't asked for anything yet" + **Ask for a hand** |
| Request or chat was removed | "This request is gone" / "This chat is gone" |
| Someone else already helping | "Someone else is already helping with this one." |
| Reported person | Their requests and chats disappear; an open chat shows "This chat is closed." |

## Safety and privacy

- Requests show a **general area** only. The form warns against entering an exact address.
- Neighbors see first name and neighborhood, never email.
- Passwords are stored as a SHA-256 hash, never as plain text.
- **Bring a buddy** records a trusted person for each meet-up. **Report** records a reason and blocks the person for the reporter.

## Limits (be ready to explain these)

- **Accounts and data live on one phone.** There is no server, so two people on different phones can't see each other yet. To test the two-sided flow, make two accounts on the same phone (sign out, sign up as the second person).
- **Demo neighbors.** Five seeded neighbors (`src/lib/seed.ts`) fill the map for testing and reply once to your first message. Nobody can sign in as them.
- **The map is an illustration**, not GPS. Pins are placed in the general area on a drawn neighborhood.
- **Reports aren't reviewed by anyone** yet. They are stored and block the person for you.
- A real launch would need a backend (e.g. Supabase) for shared accounts, real-time chat, moderation and location.

## What success looks like in testing

- A participant outside the team can finish the core flow without help.
- Asking for help takes under a minute.
- Participants say the safety tools (area only, buddy, report) make them more comfortable meeting a stranger.
