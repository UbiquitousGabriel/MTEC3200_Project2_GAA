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

## Notes for the code defense
- The data flow is in `docs/system-diagram.md`, including a step-by-step trace of "I can help."
- Things to be able to explain without AI:
  - why `commit()` saves before updating state
  - how passwords are hashed
  - why accounts only live on one phone
  - what the demo neighbors are
  - how Expo Router turns files into screens
