# MTEC3200_Project2_GAA
# HereToHelp

**Live app:** https://heretohelp.vercel.app (opens on any phone or computer; Supabase keeps the data)
**Expo Go screen recording:** recorded on an Android phone on 2026-12-16 (2 min 19 s; sign in, sign up, map, post, chat, buddy, report, profile). [`docs/expo-go-recording.mp4`](docs/expo-go-recording.mp4) (personal emails and one test title blurred). Screenshot: [`docs/expo-go-home.png`](docs/expo-go-home.png)
**Expo Go:** run it from this repo with `npx expo start --tunnel`. The tunnel link works only while that terminal is running (see How to run)
**Team:** Gabriel A. Aguilar (solo)

**Submission index and status:** [`docs/SUBMISSION-CHECKLIST.md`](docs/SUBMISSION-CHECKLIST.md) · **Reflection:** [`reflection.md`](reflection.md) · **Code defense guide:** [`docs/defense-guide.md`](docs/defense-guide.md)

A volunteering app that connects people who need a hand with everyday things to neighbors nearby who are willing to help.

<img src="assets/brand/logo-mark.png" width="80" alt="HereToHelp logo: a map pin with a heart, held by two hands">

## Team

- Gabriel A. Aguilar (solo)

## Problem

People have more free time than they realize, but often struggle to find meaningful ways to spend it. Meanwhile, people in their communities need help with small everyday tasks, and asking a stranger feels awkward or unsafe. Final problem statement and HMW: `docs/synthesis.md`.

## What it does

- **Create an account** (Supabase Auth) and sign in or out, from any phone or browser
- **Near You:** a live street map (OpenStreetMap, free and open source) with a heart pin for each open request, blurred to about a block
- **Requests:** one card at a time. Pass, or tap the heart to offer help
- **Ask for a hand:** post what you need, when, and the general area
- **Messages:** a chat opens with the person you're helping
- **Safety:** Bring a buddy (name someone you trust before you meet) and Report (also blocks)
- **Me:** your requests (mark done, remove), sign out

Data is saved online in Supabase, so everyone sees the same requests and chats, and it's all still there after closing the app. Every screen has empty and error states. Details: `PRD.md`; tables: `DATABASE-SCHEMA.md`.

## How to run

1. Install **Expo Go** on your phone (App Store or Google Play).
2. Install dependencies (first time only):
   ```bash
   npm install
   ```
   Then copy `.env.example` to `.env.local` and paste in the Supabase project URL and publishable key (Supabase → Connect). `.env.local` is never committed.
3. Start the app:
   ```bash
   npx expo start
   ```
   On campus wifi, or if your phone can't connect: `npx expo start --tunnel`
4. Scan the QR code with the iPhone Camera, or with Expo Go on Android.

On Windows you can also double-click `start-app.bat`, if you have it in this folder. It's a local helper and isn't committed.

**Testing tips**
- Five **demo neighbors** (`supabase/seed.sql`) keep the map from being empty. They reply once to your first message. Demo requests are shared, so run `seed.sql` again in the Supabase SQL Editor to reset them before a test.
- **Check it saves:** post a request or send a message, close the app completely, reopen it. It's still there.
- **Two people:** sign in on two phones (or a phone and a laptop). A request posted on one shows up on the other within a few seconds.

Checks: `npx tsc --noEmit` (types) and `npx expo lint` (lint).

### Share a link

- **Expo link (live while the server runs):** `npx expo start --tunnel` prints an `exp://` link. Paste it at the top of this README for the demo.
- **Expo link that stays up:** this needs a free Expo account. Run `npx eas-cli@latest update` and follow the prompts, then paste the update link here.
- **Demo video:** screen-record the core flow on your phone (sign up → find a request → I can help → send a message).

## Repo

```
README.md            this file
PRD.md               product requirements (from docs/PRD-template.md)
AGENTS.md            rules for AI coding agents (from docs/AGENTS-template.md)
DATABASE-SCHEMA.md   the Supabase tables, column by column
supabase/            schema.sql (tables and rules) and seed.sql (demo data)
vercel.json          how Vercel builds the web version
PROGRESS.md          running log of every change
reflection.md        final reflection (written by me)
.github/skills/      step-by-step skills for this repo
src/app/             screens (Expo Router)
src/components/      shared UI in the brand style
src/lib/             data: store, Supabase connection, database reads, types
src/constants/       brand tokens
assets/brand/        logo, Buddy mascot, category stickers, scenes, app icon
docs/                research, design and testing
```

## Docs

**Research**
- Stakeholder map: `docs/stakeholder_map.png`
- Interview script: `docs/interview_script.md`
- Recruiting message and consent: `docs/recruiting_script.md`
- Interview notes: `docs/P1_YYYY-MM-DD.md` … (template: `docs/interview_template.md`)
- Synthesis: `docs/synthesis.md`

**Design**
- MVP: `docs/mvp.md`
- Platform decision: `docs/platform-decision.md`
- Storyboard feedback: `docs/storyboard-feedback-P#.md` (template: `docs/storyboard-feedback-template.md`)
- Wireframes: `docs/wireframes.md`, `docs/wireframes/`, `docs/wireframe-slides.html`
- Brand: `docs/brand/`

**Testing**
- Paper prototype test: `docs/prototype-test.md`
- Usability tests: `docs/usability-test-P#.md` (template: `docs/usability-test-template.md`)

**Build**
- Context file templates: `docs/PRD-template.md`, `docs/AGENTS-template.md`
- Data: `DATABASE-SCHEMA.md` (Supabase), SQL in `supabase/`
- Code trace of "I can help": `docs/code-trace.md`
- System diagram: `docs/system-diagram.md`
- Prompting log: `docs/prompting-log.md`

## Privacy

Participants are referred to by code only (P1, P2, P3 …). No last names, phone numbers, emails, addresses, or face photos. The key linking codes to names is stored outside GitHub.
