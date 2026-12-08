# AGENTS.md

Instructions the AI follows for every task in this project.

## Project overview

HereToHelp is a phone app that connects people who need a hand with small everyday tasks to neighbors nearby who have free time to help. Full details are in `PRD.md`.

Read `PRD.md` before starting any task.

## Tech stack

**Native app**

- Expo (React Native), SDK 58, with Expo Router (screens live in `src/app/`)
- Runs in Expo Go
- No component library. Shared components are in `src/components/ui.tsx`, styled with the tokens in `src/constants/theme.ts`
- Data storage: Supabase (`@supabase/supabase-js`): an online database plus Supabase Auth for accounts. Tables are listed in `DATABASE-SCHEMA.md`; the SQL is in `supabase/`. AsyncStorage only keeps the sign-in session on the phone
- Also runs on the web (Expo for web), deployed on Vercel from the `main` branch
- Live map: OpenStreetMap + Leaflet (free, open source, no API key) in `src/components/LiveMap.tsx` (WebView) and `LiveMap.web.tsx` (iframe); the map page is `src/lib/map-html.ts`. Location: `expo-location` (`src/lib/location.ts`)
- Fonts: Baloo 2, Nunito and Kalam (`@expo-google-fonts`). Icons: Ionicons (`@expo/vector-icons`)

## Commands

- **Run the app:** copy `.env.example` to `.env.local` and fill in the Supabase URL and key, then `npx expo start` (scan the QR code with Expo Go). Use `npx expo start --tunnel` if the phone can't connect on campus wifi
- **Build:** `npx expo export --platform web` (what Vercel runs, see `vercel.json`). Typecheck with `npm run typecheck`, lint with `npm run lint`
- **Install a package:** `npx expo install <package>`

## Project structure

- `docs/`: research, design, and testing files. Do not edit
- `src/app/`: one file per screen. `(tabs)/` holds the five tab screens; `request/[id].tsx` and `chat/[id].tsx` are detail screens
- `src/components/`: shared building blocks (`ui.tsx`, `RequestCard.tsx`, `TabBar.tsx`)
- `src/lib/`: data. `types.ts` (shapes), `supabase.ts` (the connection), `database.ts` (reads the tables), `store.tsx` (every action that reads or changes data)
- `supabase/`: `schema.sql` (tables, security rules, database functions) and `seed.sql` (demo neighbors)
- `src/constants/`: brand tokens (`theme.ts`) and report reasons
- `assets/brand/`: logo, Buddy mascot, category stickers, icon and splash
- `.github/skills/`: step-by-step skills for this repo (`add-screen`, `add-store-action`)

## Working rules

- Work on one screen or feature at a time
- Stop after each step so I can test before you continue
- Explain every change in plain language, including which files changed and why
- Ask before adding a new dependency
- Do not change files unrelated to the current task
- Do not add features that are not in `PRD.md`
- Keep the code simple. Choose the clearest solution over the most advanced one
- Never put API keys or passwords in code. Use `.env.local`
- After every code change, add a dated entry to `PROGRESS.md` describing what changed
- All reads and writes go through `useApp()` in `src/lib/store.tsx`. Screens never call Supabase directly
- Any change to a table goes in `supabase/schema.sql` and `DATABASE-SCHEMA.md` in the same step, with row level security on
- Every new action checks its input and returns `{ ok: false, error }` with a plain-language message when something is wrong
- Every screen has an empty state and an error state (`EmptyState` and `ErrorBanner` in `src/components/ui.tsx`)
- Never put research participants' names or contact details in code, sample data or docs. Use P1, P2, …
- Before calling a task done, `npm run typecheck` and `npm run lint` both pass

## Platform rules

**Native app**

- Use only libraries that work in Expo Go
- Do not use custom native code or development builds
- Do not use features that require a paid developer account

## Code style

- Add short comments explaining what each section of code does
- Use clear, descriptive names for files, functions, and variables
- Use the colors, fonts and `sticker` style from `src/constants/theme.ts`. Don't hardcode new colors or fonts (brand rules: `docs/brand/README.md`)
- Brand art is loaded through `images` and `categoryArt` in `src/components/ui.tsx`
- Prefer simple code that Gabriel can explain without AI. Keep `docs/system-diagram.mmd` accurate when the structure changes

## Out of scope

- Payments or financial transactions
- Large-scale volunteering events
- AI recommendations
- Advanced social features
