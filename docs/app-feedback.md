# App feedback: wireframe review, walkthrough and an unfinished test

These records come from the Research Journeys export of 2026-12-16 (the export marked "Update"). They are **feedback on the app and its wireframes, not interviews**, so they are not counted in the nine interviews in `synthesis.md`.

| Code | Relationship | Activities (UTC, 2026-12-16) |
|---|---|---|
| P7 (P-B56E993B) | immediate friend group or personal circle (**inside**). Same person as `docs/P7_2026-12-16.md` | Wireframe review (22:17) · Usability test (22:19, **not completed**) · Application walkthrough (22:30) |
| A1 (P-C01056AE) | "I don't know the researcher / Stranger" (**outside**). New person, no interview | Application walkthrough (22:26) |

Consent is "Yes" on the form for both. Summaries are de-identified. Quotes are short and in the participants' own words. No changes were made to the app.

---

## 1. Wireframe review (P7)

Wireframes: `docs/wireframes/`.

| Question | What they said (summary, short quotes) | Implication | Done? |
|---|---|---|---|
| w1 What is the app for? | "Matching folx who need help with folx who are willing to help" | Purpose reads clearly | Already matched |
| w2 Before signing in | Asked whether they'd be signing up for spam, who maintains the data, and what "here" means in the name | Trust and name clarity at sign-up | Not built |
| w3 Finding nearby help | A list sorted by distance feels safer than a map; they don't want a map showing where they are when they need help | Offer a list view; don't show the asker's own location | Not built |
| w4 Pass and Help | Pass = not interested or able to help; Help = wants to talk to the person asking | Understood | Already matched |
| w5 Asking safely | A ride request needs a "to" as well as a "from"; contact only through the app, anonymous otherwise | Ride requests need a destination; contact privacy | Not built |
| w6 Conversations | Conversations with unread replies are bordered and badged; understood | Understood | Already matched |
| w7 Meeting up | "Far too many unknowns to agree to a physical meet-up." | Meeting safety is a barrier, not just a detail | Not built |
| w8 Managing own requests | "I would never use an app like this to request help." | One strong view, taken seriously (see `synthesis.md`) | Noted |

---

## 2. Application walkthrough (P7 and A1)

Both answered the same twelve questions. The table shows answers that differ or matter.

| Question | P7 (inside) | A1 (outside) | Implication | Done? |
|---|---|---|---|---|
| a1 First action | Tapped "Ask for a hand" first; "Get Started" was far down the page | Said they could ask for help from people in their community | The first action isn't obvious | Not built |
| a2 Concerns at account setup | Help needed in a different location than the one entered; a unique first name could be a privacy concern | Anyone can join any neighborhood "just by writing it down" | Trust in how neighborhoods are claimed, and privacy of names | Not built |
| a3 Signing in | "looks clear" | "It feels very clear how to login" | Works | Already matched |
| a4 Finding someone nearby | Expects pins to show a radius around the request | Pins show where the person needing help might be | Check whether the screens explain that locations are blurred | Not built |
| a5 Empty state | "No one nearby has indicated they need help." Would close the app | "There are no requests currently." Would refresh | An empty map reads as a dead end | Not built |
| a6 Asking for help | Expected confirmation the request was posted, that it stays open until its time has passed, and how they'd hear about an offer. A1 skipped | Skipped | Confirmation and notification gaps, the same gap found in T2 | Not built |
| a7 Identifying a conversation | Skipped | Skipped | No data | n/a |
| a8 Helped, Asked, Chats | Read them as answered requests, their own requests, and conversations | Similar reading, but unsure whether "Asked" means current requests | Labels are close, but "Asked" and "Chats" aren't obvious | Not built |
| a9 Request details | Understood the test request as someone needing tech help today | Same reading | Understood | Already matched |
| a10 Coordinating with a test account | Didn't understand the question | Skipped | The question wording was unclear; this is about the test question, not the app | n/a |
| a11 Buddy function | "Not sure why the app needs to be involved... Could I not just say in the chat that I won't be coming alone?" | "Yes! That way the person I'm coming to help knows I won't be alone" | Split view: one sees the buddy feature as unnecessary, one as reassurance | Not built |
| a12 Report options | Read all five options; meanings are clear | Skipped | Understood | Already matched |

**Shared across both:** trust in how people and places are claimed (neighborhoods, names, locations), and the lack of a confirmation after posting a request.

---

## 3. Usability test: not completed (P7)

Test task (first question, from the usability form): "Imagine you have a free hour and want to lend a hand."

- **Task:** "Can't do that without creating an account. Won't do that."
- **Asking for help:** skipped, not reached.
- **Safe or unsafe:** "Feels very unsafe to make my needs publicly available to strangers."
- **Overall:** "Couldn't access the app."

**Status: not completed.** The participant stopped at account creation and said they would not create an account. This is **not counted** as one of the two completed tests in `prototype-test.md`. It is a finding: for at least one person, the account step blocks the task before they can try it.

---

## Changes

None made to the app. These are next steps only, and the project has concluded: confirmation after posting, a clearer first action, a list view alongside the map, and a destination field for rides.

## Counts after this export (HereToHelp)

- Interviews: **9** (unchanged). Outside my circle: **3** (P5, P8, P9).
- Wireframe and walkthrough feedback: **2 people** (P7, A1). Outside my circle: **1** (A1).
- Storyboard feedback: **2 of 2** (reviewer 2 added; see `storyboard-feedback.md`).
- Completed working-app tests: **2** (unchanged). Attempted, not completed: **1** (P7).
