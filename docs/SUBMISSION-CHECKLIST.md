# Project 2 submission index and status

Every deliverable from the Project 2 brief and Classes 8–14, mapped to its evidence. Status checked **2026-12-16**.

✅ done · ⚠️ partly done (reason given) · ⛔ blocked: needs Gabriel or a real participant

## Research (20 pts)

| Deliverable | Evidence | Status |
|---|---|---|
| Stakeholder map, recruiting script, interview script | `docs/stakeholder_map.png`, `docs/recruiting_script.md`, `docs/interview_script.md` | ✅ |
| 5 initial interviews | `docs/P1_2026-12-15.md` … `docs/P4_2026-12-15.md`, `docs/P5_2026-12-16.md` | ⚠️ 5 on record, all written answers |
| Participants outside my circle | P1–P4 are classmates in this course, which the brief counts as **inside** the circle. P5 isn't a classmate, but the relationship is “prefer not to say” | ⚠️ **1 outside (P5, confirmed by Gabriel 2026-12-16).** The brief doesn't give a number; this repo's own target was 3 |
| Consent at the top of each file | P2, P4, P5: yes on the form. P1, P3: confirmed by Gabriel on 2026-12-16 | ✅ |
| Storyboard feedback, 2 participants | `docs/storyboard.png` exists; `docs/storyboard-feedback-template.md` is only a template | ⛔ no feedback collected yet |
| 2 tests of the working app | `docs/prototype-test.md` Round 3: T1 (bug-bash issues, classmate), T2 (= P4, classmate; tested posting only) | ⚠️ 2 on record, both classmates; T1's consent was confirmed on 2026-12-16; T1's task is not recorded |

## Problem definition (10 pts)

| Deliverable | Evidence | Status |
|---|---|---|
| Affinity wall | `docs/affinity-wall.png` (built from P1–P4; P5 is added in `synthesis.md`) | ✅ |
| Journey map | `docs/journey-map.png` (P2) | ✅ |
| Synthesis, problem statement, HMW | `docs/synthesis.md`, supported by P1–P5 | ✅ |
| Comparative analysis | `docs/comparative-analysis.md` | ✅ |

## Design (15 pts)

| Deliverable | Evidence | Status |
|---|---|---|
| Storyboard (6 panels) | `docs/storyboard.png` | ✅ (no revision until there's feedback) |
| MVP, platform decision | `docs/mvp.md`, `docs/platform-decision.md` (also linked from `docs/design/`) | ✅ |
| Wireframes, revised after testing | `docs/wireframes.jpg`, `docs/wireframes/`, `docs/brand/` | ✅ |
| Paper prototype test and change | `docs/prototype-test.md` Round 1 | ⚠️ the feedback and changes are recorded; date, tester code and source interview were never written down |

## Technical build (25 pts)

| Deliverable | Evidence | Status |
|---|---|---|
| All screens, stored data, schema | `src/app/`, `supabase/`, `DATABASE-SCHEMA.md` | ✅ |
| Empty, loading and error states | `src/components/ui.tsx`, every screen | ✅ |
| Bug bash, urgent and high issues closed | GitHub Issues #1 and #2 (closed) | ✅ |
| Live web app | https://heretohelp.vercel.app (returned 200 on 2026-12-16) | ✅ |
| Expo Go screenshot, screen recording, and data still there after a restart | `docs/expo-go-home.png`; recording made 2026-12-16 on an Android phone (kept out of the repo because it shows personal emails; link to be added) | ⚠️ recorded; link pending. Doesn't clearly show closing and reopening the app |

## Technical understanding (15 pts)

| Deliverable | Evidence | Status |
|---|---|---|
| System diagram | `docs/system-diagram.png` | ✅ |
| Code trace | `docs/code-trace.md`: line numbers checked 2026-12-16, plus Gabriel's own words and the corrections | ✅ |
| Defense prep | `docs/defense-guide.md` | ✅ |

## Process (10 pts)

| Deliverable | Evidence | Status |
|---|---|---|
| PRD, AGENTS, PROGRESS | root files | ✅ |
| Prompting log | `docs/prompting-log.md`, with an end-of-project “What I understood” section | ✅ (the per-row column wasn't filled at the time) |

## Presentation and reflection (5 pts)

| Deliverable | Evidence | Status |
|---|---|---|
| Reflection | `reflection.md` (root), Gabriel's words | ✅ |
| Slides | Claude slide deck “HereToHelp — Final presentation” (not in the repo) | ✅ updated with the interview counts and classification. Gabriel reports he has already presented; no recording of it is on file |

## Checks run on 2026-12-16
`npm run typecheck` ✅ · `npm run lint` ✅ · `npx expo export --platform web` ✅ · live site returns HTTP 200. Nothing was tested on a phone. The full sign-up → offer help → chat flow was run on a local web build with stand-in data, not in production.

## Privacy
Participant codes only. Raw survey exports and the code-to-name key stay outside GitHub. `.env.local` is never committed.
