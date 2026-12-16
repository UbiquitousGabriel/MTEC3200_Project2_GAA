# MTEC3200_Project2_GAA
# HereToHelp

**Live app:** https://heretohelp.vercel.app (opens on any phone or computer; Supabase keeps the data)
**Expo Go screen recording:** recorded on an Android phone on 2026-12-16 (2 min 19 s; sign in, sign up, map, post, chat, buddy, report, profile). [`docs/expo-go-recording.mp4`](docs/expo-go-recording.mp4) (personal emails and one test title blurred). Screenshot: [`docs/expo-go-home.png`](docs/expo-go-home.png)
**Expo Go:** run it from this repo with `npx expo start --tunnel`. The tunnel link works only while that terminal is running (see How to run)
**Team:** Gabriel A. Aguilar (solo)

**Submission index and status:** [`docs/SUBMISSION-CHECKLIST.md`](docs/SUBMISSION-CHECKLIST.md) · **Reflection:** [`reflection.md`](reflection.md) · **Code defense guide:** [`docs/defense-guide.md`](docs/defense-guide.md)

## For Prof. Dora: deliverables at a glance

| Deliverable (brief / rubric) | Where it is |
|---|---|
| **Live app** | [heretohelp.vercel.app](https://heretohelp.vercel.app) |
| **Expo Go screenshot and screen recording** | [Screenshot](docs/expo-go-home.png) · [Recording](docs/expo-go-recording.mp4) |
| **Research:** stakeholder map, recruiting and interview scripts | [Stakeholder map](docs/stakeholder_map.png) · [Recruiting script](docs/recruiting_script.md) · [Interview script](docs/interview_script.md) |
| **Research:** interviews, with consent (9; 3 outside my circle) | [P1](docs/P1_2026-12-15.md) · [P2](docs/P2_2026-12-15.md) · [P3](docs/P3_2026-12-15.md) · [P4](docs/P4_2026-12-15.md) · [P5](docs/P5_2026-12-16.md) · [P6](docs/P6_2026-12-16.md) · [P7](docs/P7_2026-12-16.md) · [P8](docs/P8_2026-12-16.md) · [P9](docs/P9_2026-12-16.md) |
| **Problem definition:** affinity wall, journey map, synthesis, problem statement, HMW | [Affinity wall](docs/affinity-wall.png) · [Journey map](docs/journey-map.png) · [Synthesis](docs/synthesis.md) · [Problem statement](docs/problem-statement.md) · [How Might We](docs/hmw.md) |
| **Comparative analysis** | [Comparative analysis](docs/comparative-analysis.md) |
| **Design:** storyboard and feedback, MVP, platform decision | [Storyboard](docs/storyboard.png) · [Storyboard feedback](docs/storyboard-feedback.md) · [MVP](docs/mvp.md) · [Platform decision](docs/platform-decision.md) |
| **Design:** wireframes and brand | [Wireframes](docs/wireframes.jpg) · [Wireframe slides](docs/wireframes/) · [Brand guide](docs/brand/) |
| **Testing:** paper prototype, bug bash, working-app tests and the changes made | [Prototype and usability tests](docs/prototype-test.md) · [App feedback](docs/app-feedback.md) · [Issues #1, #2 (closed)](https://github.com/UbiquitousGabriel/MTEC3200_Project2_GAA/issues?q=is%3Aissue) |
| **Build:** context files and data | [PRD](PRD.md) · [AGENTS](AGENTS.md) · [PROGRESS](PROGRESS.md) · [Database schema](DATABASE-SCHEMA.md) · [`supabase/`](supabase/) · [`src/`](src/) |
| **Technical understanding:** system diagram, code trace | [System diagram](docs/system-diagram.png) · [Code trace](docs/code-trace.md) · [Defense guide](docs/defense-guide.md) |
| **Process:** prompting log | [Prompting log](docs/prompting-log.md) |
| **Reflection** | [Reflection](reflection.md) |
| **Full status of every requirement** | [Submission checklist](docs/SUBMISSION-CHECKLIST.md) |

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
