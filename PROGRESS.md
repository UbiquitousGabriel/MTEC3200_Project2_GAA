# PROGRESS

Running log of code and design changes, newest first. The AI agent adds an entry after every code change (see `AGENTS.md`).

---

## 2026-12-16 — Fourth Research Journeys export: storyboard reviewer 2
- Added storyboard reviewer 2 (P-99B13CCB, outside my circle, marked on the form) to `docs/storyboard-feedback.md`. Storyboard feedback is now 2 of 2. No change made to the storyboard.
- `docs/synthesis.md`: one line from reviewer 2 added under later feedback. Interview counts unchanged.
- `docs/SUBMISSION-CHECKLIST.md`, `docs/app-feedback.md`, `README.md` updated. Fixed the README storyboard file name, which pointed to a pattern instead of the real file.
- No app code changed.

## 2026-12-16 — Third Research Journeys export: app feedback
- Added `docs/app-feedback.md`: wireframe review and walkthrough from P7 (inside) and A1 (new, outside, no interview). The walkthrough is feedback, not an interview.
- `docs/prototype-test.md`: Participant 3 (P7) recorded as **not completed**; they would not create the account the task needs. Not counted in the two completed tests.
- `docs/synthesis.md`: short section on the new trust feedback. Interview counts unchanged (9 interviews, 3 outside).
- `docs/SUBMISSION-CHECKLIST.md` and `README.md` updated to link the new file.
- No app code changed. No dates or commits backdated.

## 2026-12-16 — New Research Journeys responses

- Added interviews P6–P9 (P8 and P9 are outside my circle) and the first storyboard review (`docs/storyboard-feedback.md`, from P7).
- Updated `docs/synthesis.md`: 9 interviews, 3 outside my circle; new safety and family-first evidence.
- Excluded one empty test submission (all answers skipped, 33 seconds).

---

## 2026-12-16 — Final evidence pass

- Corrected participant classification: P1–P4 are classmates in this course, which the brief counts as inside the circle.
- Added P5 (`docs/P5_2026-12-16.md`), a non-classmate written interview. Updated `docs/synthesis.md`; the problem statement is now supported by P1–P5.
- Filled the known gaps honestly: the Round 1 test details are marked “not recorded”, T1 and T2 are scoped to what they actually did.
- Added Gabriel's own words to `docs/code-trace.md`, `reflection.md` and `docs/prompting-log.md`.
- Added `docs/defense-guide.md` and `docs/design/platform-decision.md` (a pointer).
- Rewrote `docs/SUBMISSION-CHECKLIST.md` as a status index.
- No code changed. Typecheck, lint and web export pass.

---

## 2026-12-15 — Research from the interview forms

- Added interviews `docs/P1_2026-12-15.md` … `P4` from classmates' written forms (P2–P4 outside my circle).
- Added `docs/affinity-wall.png`, `docs/journey-map.png` (P2's story) and filled `docs/synthesis.md`.
- Filled the participant column of `docs/comparative-analysis.md`.
- `docs/prototype-test.md` Round 3: T1 (Issues #1, #2) and T2.
- Added `docs/storyboard.png`.
- **Code change from testing (T2):** `src/app/request/[id].tsx` now says under “I can help” that it opens a private chat only the two of you can see.

---

## 2026-12-15 — Final submission pass (Class 14 and the Project 2 brief)

**What changed**
- Read every Project 2 assignment: the Notion pages and Miro decks for Classes 8–14, and the Project 2 brief.
- **Bug bash:** closed GitHub Issues #1 (tilted map hearts) and #2 (text box hidden by the keyboard). Both were fixed in `b075131`; each issue has a comment saying how.
- `docs/prototype-test.md` now has three rounds:
  - Round 1: the paper prototype test. Its two "To do" brand rows are marked done, because they led to the HereToHelp brand and Buddy.
  - Round 2: the bug bash, with priorities and fixes.
  - Round 3: participant testing of the working app, with an updated test task and a template for 2 participants.
- Added `docs/comparative-analysis.md`: three products and a system diagram, from the Class 9 template. The "doesn't fit participants" column waits for interview evidence.
- Added `docs/SUBMISSION-CHECKLIST.md`: every deliverable, its file, and whether it's done or needs Gabriel.
- README links the checklist and has a line for the Expo Go screen recording.

**No code changed.**

**Still needed from Gabriel** (research and recordings can't be made up):
- interview files P1–P5
- affinity wall, journey map and synthesis
- storyboard and storyboard feedback
- 2 participant tests
- an Expo Go screenshot and screen recording
- the code trace in his own words
- the reflection

---

## 2026-12-08 — Live map (free and open source)

**What changed**
- **Near You is now a real street map:** OpenStreetMap streets drawn with Leaflet, both free and open source with no API key or account.
  - `src/lib/map-html.ts`: the map page, with heart pins in the brand style and a "you are here" dot.
  - `src/components/LiveMap.tsx` shows it in a WebView on phones; `LiveMap.web.tsx` shows it in an iframe on the web.
  - Pin taps come back to the app and select the request in the card.
- Chose OpenStreetMap over Google Maps, which needs a Google Cloud billing account (class rule: no features that need a paid developer account). Gabriel asked for free and open source.
- **Real locations:** `src/lib/location.ts` (with `expo-location`).
  - Your position centers the map and is never saved.
  - A new request's pin goes where you are, or else at the area you typed (found with OpenStreetMap's free Nominatim search).
  - Pins are always blurred to about a block.
  - If neither works, the Ask form says so.
- **Database:** `requests.map_x` and `map_y` became `lat` and `lng` (`supabase/migrations/2026-12-08-live-map.sql`, already run on the live project; `schema.sql` and `seed.sql` updated). The demo requests now sit on real Bed-Stuy, Clinton Hill and Fort Greene streets.
- **New dependencies:** `react-native-webview` and `expo-location`, both included in Expo Go. Added the location permission text in `app.json`.
- Docs updated: `DATABASE-SCHEMA.md`, `PRD.md`, `AGENTS.md`, `README.md`, the system diagram and `docs/code-trace.md` (line numbers).

**How it was checked**
- typecheck and lint pass; the web build bundles.
- A Playwright check of the web build, with fake Supabase data and a fake location: all 6 pins and the "you are here" dot draw, tapping a pin selects it in the card, and posting a request saves a blurred spot about 200 m from the fake location.
- The live database shows real coordinates on all 6 requests.
- Gabriel to check the map on his phone in Expo Go and on the live link.

---

## 2026-12-08 — Fixes from Gabriel's first test of the live app

**What changed**
- **Map:** about half the pins sat under the request card at the bottom, so they couldn't be seen or tapped. Pins are now placed only in the visible strip between the header and the card, measured with `onLayout` (`src/app/(tabs)/near-you.tsx`).
- **Hearts on the pins were sideways:** each pin is a teardrop turned 45°, and the heart inside was turned another 45° the same way. It now turns back −45°, so it sits upright.
- **Text box hidden by the keyboard:**
  - In Expo Go, `KeyboardAvoidingView` now lifts the screen on Android as well as iPhone (`behavior="padding"` in `Screen` and Chat).
  - On the web link, `src/lib/fit-to-keyboard.ts` keeps the app as tall as the visible part of the screen when the phone keyboard opens. It's called from `src/app/_layout.tsx`.

**How it was checked:** typecheck and lint pass. A Playwright check of the web build with fake Supabase data shows all 6 pins above the card, with upright hearts, and tapping each pin shows it in the card. Gabriel to confirm the keyboard on his phone.

---

## 2026-12-08 — Live on Vercel, Supabase project set up

**What changed**
- Created the Supabase project **HereToHelp** (free plan) and ran `supabase/schema.sql` and `supabase/seed.sql` in its SQL Editor. Turned off "Confirm email" so new accounts can sign in right away.
- Added `grant` lines to `schema.sql` so signed-in users can reach the tables (the policies still decide which rows).
- Deployed to Vercel as **heretohelp** from the `main` branch, with `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_KEY` set in Vercel → Settings → Environment Variables. Live at https://heretohelp.vercel.app. Every push to `main` redeploys it.

**How it was checked**
- A database test in the SQL Editor ran as a pretend signed-in user, then rolled everything back. 13 of 13 checks passed:
  - sign-up trigger makes a profile
  - sees requests and profiles
  - posts a request
  - I can help opens a chat and matches the request
  - demo neighbor replies
  - buddy saves
  - helper marks done
  - can't help on own request
  - can't post as someone else
  - can't delete someone else's request
  - signed-out visitors can't read anything
- Afterwards the counts were back to 5 profiles, 6 requests, 0 chats and 0 accounts.
- On the live site, Welcome, Sign up and its error messages load with no console errors. The site reaches Supabase Auth, and sign-ups are on with email confirmation off.
- Not yet done by a person: signing up and using the app end to end on the live link and in Expo Go. Claude doesn't type passwords on live sites.

---

## 2026-12-08 — Shared data with Supabase, web version for Vercel

**What changed**
- **Accounts and data moved to Supabase**, so two people on different phones can ask and help each other.
  - `supabase/schema.sql`: tables (profiles, requests, threads, messages, buddies, reports, passes, blocks), row level security on every table, a trigger that makes a profile on sign-up, and `offer_help()` / `demo_reply()` database functions.
  - `supabase/seed.sql`: the demo neighbors and their requests (re-run it to reset them).
  - `src/lib/supabase.ts` (connection, URL and key from `.env.local`), `src/lib/database.ts` (reads the tables), and `src/lib/store.tsx` rewritten so each action saves to Supabase and then reloads; it also reloads every 5 seconds while signed in.
  - Sign up and sign in use Supabase Auth. Removed the on-phone password hashing (`auth.ts`, `expo-crypto`), `storage.ts` and `sample-data.ts`.
  - Removed **Reset app** from Me: it erased one phone's data, which no longer makes sense with a shared database.
- **New dependencies:** `@supabase/supabase-js` and `react-native-url-polyfill`. Both are plain JavaScript and work in Expo Go.
- **Web:** `vercel.json` builds the web version (`npx expo export --platform web`) so the app opens from a link.
- Docs updated: `DATABASE-SCHEMA.md`, `PRD.md` (Data, Technical requirements, Milestone 8, risks), `AGENTS.md`, `README.md`, `docs/code-trace.md` (new line numbers), system diagram, `docs/platform-decision.md`. Added `.env.example`.

**Note:** the Class 13 slides say to talk to the instructor before using Supabase in a native app. Gabriel to confirm with Prof. Dora.

**How it was checked:** typecheck and lint pass; web and Android exports build. Live checks are in the next entry.

---

## 2026-12-08 — New brand art, context files to the class templates, database schema, code trace

**What changed**
- **Brand art.** Replaced the low-resolution art cut from the brand board with the new asset set (`assets/brand/`, list in `docs/brand/README.md`):
  - new app icon, Android icon, splash and favicon (`app.json`)
  - new Buddy poses on Sign in, Create account and every empty state
  - the fist-bump scene on Welcome and the brownstones on Me
  - a sticker for each kind of help on request cards and the Ask form chips (`categoryArt` in `src/components/ui.tsx`; `Chip` takes an optional `image`)
  - sticker icons replace the round Ionicons on Welcome's "How it works"
- **Sample data.** Renamed `src/lib/seed.ts` to `src/lib/sample-data.ts` (the name the class uses) and added one finished request (`req-demo-6`, status `done`) next to the open ones. It is saved to AsyncStorage on first launch. After that, screens only read saved data.
- **Context files.** Added the class templates (`docs/PRD-template.md`, `docs/AGENTS-template.md`). Rewrote `PRD.md` and `AGENTS.md` section by section to match them, including screens, milestones and native-only rules. Research fields in the PRD wait for `docs/synthesis.md`.
- **Class 13.** Added `DATABASE-SCHEMA.md`: each table, column, type and whether it's required, the sample rows, and the review checklist.
- **Class 12.** Added `docs/code-trace.md`: the AI's step-by-step trace of "I can help" with file and line numbers, and space for Gabriel's own-words version and questions.
- Updated `README.md` and the system diagram for the rename.

**Files:** `app.json`, `assets/brand/*`, `src/components/ui.tsx`, `src/components/RequestCard.tsx`, `src/app/welcome.tsx`, `sign-in.tsx`, `sign-up.tsx`, `(tabs)/ask.tsx`, `(tabs)/near-you.tsx`, `(tabs)/requests.tsx`, `(tabs)/messages.tsx`, `chat/[id].tsx`, `src/lib/sample-data.ts`, `storage.ts`, `store.tsx`, `PRD.md`, `AGENTS.md`, `DATABASE-SCHEMA.md`, `README.md`, `docs/*`

**How it was checked:** typecheck and lint pass; Android, iOS and web exports build; the browser end-to-end test of the core flow passes. Saving after a restart is covered by the e2e reload step.

**Next (Gabriel):**
- write the code trace in your own words
- fill in synthesis, then the PRD Problem and Research sections
- screen-record every screen in Expo Go, including data still there after a restart

---

## 2026-12-01 — MVP build

**What changed**
- Replaced the Expo starter with the HereToHelp app. Every MVP must-have from `docs/mvp.md` is built:
  - accounts: sign up, sign in, sign out
  - asking for help
  - browsing and accepting requests (map and card list)
  - messaging
  - bring a buddy and report/block
- Data is saved on the phone with AsyncStorage: `src/lib/storage.ts`, with every change going through `src/lib/store.tsx`.
- Passwords are stored as SHA-256 hashes (`expo-crypto`).
- Demo neighbors are seeded on first launch (`src/lib/seed.ts`, renamed to `sample-data.ts` on 2026-12-08) so the map isn't empty during testing.
- Brand from `docs/brand/`:
  - tokens in `src/constants/theme.ts`
  - shared components in `src/components/`
  - Baloo 2, Nunito and Kalam fonts
  - Buddy mascot art cut from the brand board
- Prototype-test change carried into the app: the welcome screen has one action (**Get started**), with no "I need help / I can help" choice.
- Added an empty or error state to every screen (list in `PRD.md`).
- App name, icon and splash set to HereToHelp in `app.json`. Template screens, images and the reset script removed.
- Added ESLint (`eslint.config.js`, `eslint-config-expo`).
- Docs:
  - `PRD.md`
  - `AGENTS.md` project rules
  - `.github/skills/`
  - `docs/system-diagram.*`
  - `docs/platform-decision.md`
  - `docs/brand/`
  - templates for the research and testing files

**How it was checked**
- `npx tsc --noEmit`: no errors. `npx expo lint`: no errors.
- `npx expo export` builds for Android, iOS and web.
- Automated click-through of the web build at phone size (390×844). All 22 steps passed with no console errors:
  - sign-up validation and account creation
  - map pin select
  - Pass, then I can help → chat
  - send a message and get the demo reply
  - buddy and report validation
  - ask-form validation and posting a request
  - data still there after reload
  - sign out, and a wrong password rejected
  - a second account helping the first, seen from both sides
  - mark done
  - the empty state when nothing is left
- **Not yet checked on a real phone in Expo Go.** Do that next.

**Next**
- Run on a phone in Expo Go and fix anything that looks different from the web check.
- Prototype testing with 2 participants (`docs/usability-test-template.md`).
- Record the demo video and add the Expo link to the top of `README.md`.

---

## 2026-11-17 — App created

- Created the Expo app in the repo root (`npx create-expo-app@latest .`) and merged the README.
- Confirmed it starts with `npx expo start` and opens in Expo Go.
