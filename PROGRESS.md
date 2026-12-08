# PROGRESS

Running log of code and design changes, newest first. The AI agent adds an entry after every code change (see `AGENTS.md`).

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
