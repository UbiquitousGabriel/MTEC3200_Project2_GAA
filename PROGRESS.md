# PROGRESS

Running log of code and design changes, newest first. The AI agent adds an entry after every code change (see `AGENTS.md`).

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
- Demo neighbors are seeded on first launch (`src/lib/seed.ts`) so the map isn't empty during testing.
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
