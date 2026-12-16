# Prototype Test

This file has three rounds, in the order the class did them:
1. **Paper prototype test** (Class 11): wireframes, one classmate.
2. **Bug bash** (Class 14): classmates tried to break the working app; bugs filed as GitHub Issues.
3. **Participant testing** (Class 14, before Class 15): the working app with 2 participants.

---

# Round 1: Paper prototype test (Class 11)

> **What's on record:** the tester's feedback below (a false choice at the start, the design looked “ugly”, they disliked the circles, and it needed more character), recorded as paraphrases, not quotes. The changes it led to were made: one “Get started” button on the welcome screen, and the HereToHelp brand. See `docs/wireframes.jpg` for the revised wireframes and `docs/brand/` for the redesign. Anything else not written down at the time is marked “not recorded”.

**Prototype:** low-fidelity wireframes (`docs/wireframe-slides.html` / `docs/wireframes/`)
**Core flow tested:** a helper finds a nearby request, offers help, and contacts the person who asked
**Date:** not recorded (the test task was written 2026-11-17; see `docs/prompting-log.md`) · **Tester:** a classmate; code not recorded · **Facilitator:** Gabriel A. Aguilar

---

## Test task (read aloud to the tester)

> You have a free hour this afternoon and want to use it to help someone in your neighborhood. Find a person close by who needs a hand today, and let them know you're on your way.

**Based on:** not recorded. The task was written before the interviews were collected, so it isn't tied to one participant's story.

**Done when:** the tester has sent a message to the person they chose to help.

### Task checklist (from Prof. Dora's slide)
- [x] Short scenario that gives the tester a goal
- [ ] Based on a real situation from an interview (not met: the interviews came later)
- [x] Describes what to accomplish, not which buttons to press
- [x] Clear end point
- [x] Doesn't name a button, label, or screen (no "map," "swipe," "I can help," "chat," "send")

---

## Facilitator notes (don't show the tester)

**Expected path:**
1. Landing → Get started → Sign in
2. Map → tap a request circle marked "Today" → I can help
   _or_ Browse (swipe) → swipe right / Help on a request for today
3. Chat → type a message → Send ✅ end

**Before starting, say:**
"This is an early sketch of an app, not a finished product. I'm testing the design, not you. Please think out loud as you go. I won't be able to help, but you can stop at any time."

**During:** stay quiet, don't point, and allow silence. If they're stuck for over 60 seconds, ask: "What are you looking for?"

---

## Notes

### The task I gave
> You have a free hour this afternoon and want to use it to help someone in your neighborhood. Find a person close by who needs a hand today, and let them know you're on your way.

### Where they paused
-

### Where they tapped the wrong thing
-

### What they said out loud
_Paraphrased from the session — replace with their exact words if you wrote them down._
- The choice at the start ("I need help" / "I can help") felt like a **false choice**: both options led to the same place.
- They thought the design was **ugly**.
- They **didn't like the circles** as much as I do.
- They felt it **needs a lot more character**.

### Did they complete the task?
- [ ] Yes, without help
- [ ] Yes, with a hint (what hint: ___ )
- [ ] No (where they stopped: ___ )

**Path they took:**

### Changes I need to make
| What happened | Change to the design | Screen | Status |
|---|---|---|---|
| Tester called the "I need help" / "I can help" choice a false choice: both went to the same sign-up | Removed the two role buttons. Landing now has one action (Get started) and a short, non-clickable "How it works" list (ask, help, meet up safely). Everyone gets the same account and can both ask and help. | 1 · Landing | ✅ Done — `docs/wireframes/01-landing.png` |
| Tester found the look ugly and didn't connect with the circles | Dropped the circle-everything look. New visual direction: sticker-style cards with navy outlines on a warm cream background (`docs/brand/README.md`) | Visual design (all screens) | ✅ Done (Dec 2026) |
| Tester said it needs more character | Named the app **HereToHelp**, added the mascot **Buddy**, illustrated scenes, category stickers and warmer copy (`docs/brand/`, `assets/brand/`) | Visual design / brand | ✅ Done (Dec 2026) |

---

# Round 2: Bug bash (Class 14, Dec 8)

Classmates used the working app and tried to break it (empty input, long input, reload, back button, no data, second device, small screen). Each bug was filed as a GitHub Issue in this repo.

| Issue | What went wrong | Priority | Fix | Status |
|---|---|---|---|---|
| [#2 Text bar](https://github.com/UbiquitousGabriel/MTEC3200_Project2_GAA/issues/2) | The text box didn't move up when typing, so you couldn't see what you typed | **High** (a person gets stuck) | The screen now lifts above the keyboard in Expo Go on Android and iPhone, and on the web link (`src/lib/fit-to-keyboard.ts`). Commit `b075131` | ✅ Closed |
| [#1 Map Icon Tilted to Left](https://github.com/UbiquitousGabriel/MTEC3200_Project2_GAA/issues/1) | The heart on each map pin was sideways | Low (looks wrong, flow still works) | The heart now turns back against the pin's 45° tilt. Commit `b075131` | ✅ Closed |

Also found while fixing: about half the map pins sat under the request card and couldn't be tapped. Fixed in the same commit, and the map later became a live OpenStreetMap (`66a8098`).

No urgent or high issues are open.

---

# Round 3: Participant testing of the working app (Class 14)

> **Fill this in after testing with 2 participants before Class 15.** Practice tests with classmates don't count toward the 2. Record each person's own words. Use codes (P1, P2 …), never full names.

## Updated test task (matches the screens that were built)

> You have a free hour this afternoon and want to use it to help someone in your neighborhood. Make an account, find someone close by who needs a hand today, and let them know you’re on your way.

**Done when:** the participant has sent a message to the person they chose to help.

**Setup:** open https://heretohelp.vercel.app on the participant’s phone (or Expo Go with `npx expo start --tunnel`). Demo neighbors give the map sample requests. Run `supabase/seed.sql` again first, so every demo request is open.

**Say first:** “We are testing the app, not you. Please think out loud. I can’t help during the test.” Then read the task, hand over the phone, watch, and stay quiet. Stop when they finish or are stuck for one minute. Then ask: “What did you expect to happen?” and “What was confusing?” Any bug they hit becomes a new GitHub Issue.

## Participant 1

- **Code and date:** T1 · 2026-12-08
- **Who they are:** classmate in this course, so **inside my circle** · **Context:** these are the issues filed during the Class 14 bug bash, used as a test record. Whether this counts as a full participant test still needs confirming.
- **Consent given:** Yes, confirmed by Gabriel on 2026-12-16
- **Where they paused:** typing a message, because they couldn't see the text box
- **Where they tapped the wrong thing:** not recorded
- **What they said (from their GitHub issues):** “Text bar doesn't go up when typing. Cant see what you are typing.” · “The icon on the map is tilted to the left.”
- **Completed the task?** not recorded
- **“What would make you actually use this?”** “If I needed help.”
- **“What did you expect to happen?”** The text box would move up above the keyboard
- **“What was confusing?”** Not being able to see what they were typing; the tilted map pins looked broken

## Participant 2

- **Code and date:** T2 (same person as interview P4) · 2026-12-15
- **Who they are:** classmate in this course, so **inside my circle** (said they “barely know him”)
- **Task actually done:** make an account and post a request. They did not try the helper or chat part
- **Consent given:** Yes (typed on the form)
- **Where they paused:** after posting: “I paused for a second on the post confirmation screen trying to figure out where my request went until I refreshed the feed.”
- **Where they tapped the wrong thing:** none reported
- **What they said (their words):** “It went smoothly for the most part”
- **Completed the task?** Yes: “I completed the task and posted the request.”
- **“What was confusing?”** “it wasn't immediately obvious whether offering help meant replying publicly or sending a private message. Clarifying how communication happens after accepting a request would make it clearer.”
- **“What would make you actually use this?”** “clear safety verification badges or mutual contact indicators so you feel secure connecting with local neighbors for quick tasks.”

## The change I made, and why

| What I observed (who) | Change | Screen | Commit |
|---|---|---|---|
| T1 couldn't see the text box while typing (Issue #2) | The screen now lifts above the keyboard | Chat, Post a request | b075131 |
| T1 saw the map pins tilted (Issue #1) | Hearts turned upright | Map | b075131 |
| T2 couldn't tell if offering help was public or private | Under “I can help”: “This opens a private chat with [name]. Only the two of you can see it.” | Request details (`src/app/request/[id].tsx`) | this commit |

## Participant 3: attempted, not completed

- **Code and date:** P7 (P-B56E993B) · 2026-12-16
- **Who they are:** immediate friend group or personal circle (**inside**)
- **Task:** "Imagine you have a free hour and want to lend a hand." (wording from the usability form)
- **Completed the task?** **No.** They stopped at account creation: "Can't do that without creating an account. Won't do that."
- **What they said:** "Feels very unsafe to make my needs publicly available to strangers." · "Couldn't access the app."
- **Counted?** No. This is not one of the two completed tests. Details and the rest of their feedback are in `docs/app-feedback.md`.

**Next, from testing (not built yet):** show a clear “Your request is posted” message with where to find it (T2), and add verification badges for trust (T2; matches P2's and P4's interview answers about trust).
