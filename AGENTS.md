# AGENTS.md — HereToHelp

Instructions for any AI coding agent (Claude, Copilot, etc.) working in this repo.

## The project

HereToHelp is a volunteering app: people ask neighbors for a hand with small everyday tasks, and neighbors with free time offer to help. MTEC3200 Project 2, solo, by Gabriel A. Aguilar. Read `PRD.md` first, then `docs/system-diagram.md`.

## Project rules

1. **Spec before code.** Check the change against `PRD.md`. If it adds or changes a feature, update `PRD.md` in the same change.
2. **Update `PROGRESS.md` after every code change.** Add a dated entry: what changed, which files, how it was checked, and what's next.
3. **One source of truth for data.** All reads and writes go through `src/lib/store.tsx` (`useApp()`). Screens never call AsyncStorage directly. Every new action must:
   - validate its input and return `{ ok: false, error }` with a plain-language message when something is wrong,
   - change data only through `commit()`, which saves first and then updates state.
4. **Every screen handles empty and error states.** Use `EmptyState` and `ErrorBanner` from `src/components/ui.tsx`.
5. **Brand.** Use the tokens in `src/constants/theme.ts` and the components in `src/components/ui.tsx`. Don't hardcode new colors or fonts. Rules: `docs/brand/README.md`.
6. **Expo Go only.** Don't add packages with native code that Expo Go doesn't include. Pick versions from `node_modules/expo/bundledNativeModules.json`.
7. **Privacy.** Never put participant names or contact details in code, seed data or docs. Participants are P1, P2, … Never commit `.env` files or keys.
8. **Explainable code.** Gabriel defends this code without AI. Prefer simple, commented code over clever code, and keep the system diagram accurate when the structure changes (`docs/system-diagram.mmd`).
9. **Before calling a task done:** `npx tsc --noEmit` and `npx expo lint` both pass, and the change is tested in Expo Go.

## Project skills

`.github/skills/` has step-by-step skills for this repo:
- `add-screen` — add a new screen in the HereToHelp style
- `add-store-action` — add a new saved action to the store

---

## Expo guidance (from the Expo template)

This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
