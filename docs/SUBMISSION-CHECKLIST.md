# Project 2 submission checklist

Every deliverable from the Project 2 brief and the Class 8–14 assignments (Notion and Miro), with where it lives in this repo. Due at the start of the final class.

✅ done · ✍️ needs Gabriel (research, recordings or his own words, which can’t be made up) · ⚠️ partly done

## Research (20 pts)

| Deliverable | Class | File | Status |
|---|---|---|---|
| Stakeholder map | 8 | `docs/stakeholder_map.png` | ✅ |
| Recruiting script and consent statement | 8 | `docs/recruiting_script.md` | ✅ |
| Interview script | 8 | `docs/interview_script.md` | ✅ |
| **5 interviews, at least 3 outside my circle**, one file each, named by code and date, with "Consent given" and the date at the top | 8–9 | `docs/P1_YYYY-MM-DD.md` … `docs/P5_YYYY-MM-DD.md` (use `docs/interview_template.md`) | ✍️ none in the repo yet |
| Storyboard feedback from 2 participants | 10 | `docs/storyboard-feedback.md` (template: `docs/storyboard-feedback-template.md`) | ✍️ |
| Participant testing of the working app with 2 participants | 14 | `docs/prototype-test.md`, Round 3 | ✍️ section ready to fill |

## Problem definition (10 pts)

| Deliverable | Class | File | Status |
|---|---|---|---|
| Affinity wall (15+ notes, grouped, each group named as an “I” statement) | 9 | `docs/affinity-wall.png` | ✍️ |
| Journey map (one participant’s real story, lowest point marked) | 9 | `docs/journey-map.png` | ✍️ |
| Synthesis paragraph, problem statement (supported by 3+ participants, no solution named), HMW, surprises | 9 | `docs/synthesis.md` | ✍️ template ready |
| Comparative analysis: 3 products and one system diagram | 9 | `docs/comparative-analysis.md` | ⚠️ products and diagram done; the “doesn’t fit participants” column needs interview evidence |

## Design (15 pts)

| Deliverable | Class | File | Status |
|---|---|---|---|
| Storyboard (6 panels) | 10 | `docs/storyboard.png` | ✅ (revise after storyboard feedback) |
| MVP | 10 | `docs/mvp.md` | ✅ |
| Platform decision | 10 | `docs/platform-decision.md` | ✅ |
| Wireframes, revised after the prototype test | 11 | `docs/wireframes.jpg`, `docs/wireframes/` | ✅ |
| Paper prototype test, with a documented change | 11 | `docs/prototype-test.md`, Round 1 | ✅ (fill in the date, tester code and “based on” interview line) |

## Technical build (25 pts)

| Deliverable | Class | File | Status |
|---|---|---|---|
| App created in the repo root, README merged from the class template | 11 | `README.md`, `src/` | ✅ |
| Every screen built and linked | 12 | `src/app/` | ✅ |
| Stored data, not sample data, still there after a restart | 13 | Supabase (`supabase/`, `src/lib/`) | ✅ |
| Database schema | 13 | `DATABASE-SCHEMA.md` | ✅ |
| Empty, loading and error states on every screen | 14 | `src/components/ui.tsx`, every screen | ✅ |
| Bug bash: every urgent and high issue closed | 14 | GitHub Issues #1, #2; `docs/prototype-test.md`, Round 2 | ✅ |
| Live link at the top of the README | 11, brief | https://heretohelp.vercel.app | ✅ |
| Home screen screenshot in Expo Go | 11 | `docs/expo-go-home.png` | ✍️ |
| Screen recording of every screen in Expo Go, showing data saved after a restart; link at the top of the README | 12, 13, brief | README “Demo video” line | ✍️ |

## Technical understanding (15 pts)

| Deliverable | Class | File | Status |
|---|---|---|---|
| System diagram that matches the code | 10, 14 | `docs/system-diagram.png` (+ `.md`, `.mmd`) | ✅ updated for Supabase and the live map |
| Code trace of one action | 12 | `docs/code-trace.md` | ⚠️ AI trace done; “In my own words” and questions are Gabriel’s |
| Code defense without AI | 15 | in class | ✍️ practice with `docs/code-trace.md` |

## Process (10 pts)

| Deliverable | File | Status |
|---|---|---|
| PRD, AGENTS and PROGRESS | `PRD.md`, `AGENTS.md`, `PROGRESS.md` | ✅ |
| Context file templates | `docs/PRD-template.md`, `docs/AGENTS-template.md` | ✅ |
| Prompting log | `docs/prompting-log.md` | ✅ (keep adding) |
| Skills | `.github/skills/` | ✅ |
| Commits each week | Git history | ✅ |

## Presentation and reflection (5 pts)

| Deliverable | File | Status |
|---|---|---|
| Final presentation slides (6 slides: problem, research, participant, design decision, data flow, next steps; demo has no slide) | Claude slide deck “HereToHelp — Final presentation” | ⚠️ built; fill in the numbers, the quote and the finding from your interviews |
| Reflection: a problem and how you addressed it | `reflection.md` (the grading table says `docs/`; the repo structure in the brief shows the root) | ✍️ your own words |

## Privacy (applies to every file)

- Participants are P1, P2 … No last names, phone numbers, emails, home addresses or face photos.
- Keep the key that links codes to names outside GitHub.
- Never commit `.env.local` (it’s in `.gitignore`).
