# Prompting log

What I asked the AI (Claude), what came back, and what I changed. **The "What I understood" column is mine to fill in.** It's the part the code defense checks.

| Date | What I asked | What came back | What I changed or checked | What I understood |
|---|---|---|---|---|
| 2026-10-27 | Read the Class 8 Miro board and do what it asks | Stakeholder map, interview script, recruiting script and interview template in `docs/`, pushed to GitHub | Edit the map's guesses to match who I can reach | |
| 2026-11-17 | Make wireframes: circles, white/green/light blue, bubbly | A hi-fi canvas of 8 screens plus a style guide | Asked for the rough version instead | |
| 2026-11-17 | Give me the rough version, put it on GitHub | Low-fi grayscale wireframes, `docs/wireframes.jpg` | Asked for them as swipeable slides | |
| 2026-11-17 | Make it a slide, like swiping through (per the "Studio Activity: Wireframes" slide) | One frame per screen, gray boxes and plain text only, main actions hidden; `docs/wireframes/`, `docs/wireframe-slides.html`, `docs/wireframes.md` | | |
| 2026-11-17 | Make the test task | `docs/prototype-test.md` with the task and a notes template | Still need the "Based on" interview line | |
| 2026-11-17 | My tester's notes: false choice at the start, ugly, didn't like the circles, needs character | Logged in `docs/prototype-test.md`; welcome screen changed to one "Get started" action | | |
| 2026-11-17 | Here's my HereToHelp brand board: build the visual language and redo everything | Brand guide, 8 redesigned screens, asset prompt guide | Chose the name Buddy (suggested), fonts Baloo 2 / Nunito / Kalam | |
| 2026-11-17 | Create the app (Step 1 slide) | Expo app in the repo root, README merged, pushed | Ran it on my computer with `start-app.bat` | |
| 2026-12-01 | Finish this project, no blunders | The full MVP app (see `PROGRESS.md`), `PRD.md`, `AGENTS.md` rules, `.github/skills/`, system diagram with a traced tap, platform decision, templates for synthesis, storyboard feedback and usability tests | Must still do myself: interviews, synthesis, storyboard feedback, usability tests, phone check, demo video, Expo link, reflection | |
| 2026-12-08 | Make the app per the Notion and Miro rules (Classes 11–13), with my new asset pack | New icon, splash, Buddy poses and category stickers in the app; `PRD.md` and `AGENTS.md` rewritten to the class templates; `DATABASE-SCHEMA.md`; `docs/code-trace.md` | | |
| 2026-12-08 | Finalize it with Supabase and a link I can just open | Accounts and data moved to Supabase (`supabase/`), website on Vercel at heretohelp.vercel.app | Signed in to Supabase and Vercel myself; tested sign-up on the live link | |
| 2026-12-08 | Map doesn't work, text box doesn't move up, hearts are sideways (my bug-bash notes) | Pins moved out from under the card, hearts upright, screen lifts above the keyboard | Filed as GitHub Issues #1 and #2 | |
| 2026-12-08 | Make the map live, free and open source | Real street map with OpenStreetMap + Leaflet; pins blurred to about a block | | |
| 2026-12-08 | Make the final presentation slides, then an investor pitch deck | Two slide decks in the HereToHelp style, with blanks for research numbers and quotes | Must fill in the numbers and quotes from my interviews | |
| 2026-12-15 | Upload all files per the class Notion and every Miro assignment | Closed Issues #1 and #2; `docs/prototype-test.md` rounds 2 and 3; `docs/comparative-analysis.md`; `docs/SUBMISSION-CHECKLIST.md` | | |

## Notes for the code defense
- The data flow is in `docs/system-diagram.md`, including a step-by-step trace of "I can help."
- Things to be able to explain without AI:
  - how a tap reaches the database: screen → `useApp()` action in `src/lib/store.tsx` → `save()` → Supabase → reload (`docs/code-trace.md`)
  - what row level security does, and why `offer_help()` runs inside the database
  - how sign-up works (Supabase Auth; a trigger makes the profile) and why passwords never reach my tables
  - why the app checks for new data every 5 seconds
  - how the map gets its pins (`LiveMap` + `map-html.ts`) and why locations are blurred
  - what the demo neighbors are (`supabase/seed.sql`)
  - how Expo Router turns files into screens


## What I understood (written 2026-12-16)

_Gabriel's own summary, added after the project ended. It isn't tied to individual rows above, because I didn't fill that column at the time._

- My most valuable sessions were reviewing and verifying Claude's work, more than the prompting itself.
- I developed the visual style through prompt engineering with ChatGPT.
- Milestones: the style, getting Supabase and the database running, and the live map.
- My role: project manager, ideator and art director. Claude was the main software engineer and database manager.
- The hardest part for me was the Expo terminal and tunnel setup; I followed Claude's troubleshooting steps.
