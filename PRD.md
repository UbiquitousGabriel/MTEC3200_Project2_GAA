# PRD: HereToHelp

## Summary

HereToHelp is a phone app that connects people who need a hand with small everyday tasks to neighbors nearby who have free time to help. It is for anyone in a neighborhood: one account can both ask for help and offer it.

## Problem

**Problem statement:**

> **To fill in from `docs/synthesis.md`** once it is written from the real interview notes. It must be supported by 3 or more participants and name no solution.

Working version from `docs/mvp.md` (not yet backed by synthesis): people have more free time than they realize but struggle to find meaningful ways to spend it, while people in their own communities need help with everyday tasks. Asking a stranger feels awkward or unsafe, and offers of help go unnoticed, so needs go unmet even when help is close by.

**How might we:**

> **To fill in from `docs/synthesis.md`.** Working version: How might we help neighbors who have a little free time find people nearby who need a hand, and feel safe meeting them?

## Research

- **Participants:** [To fill in: number interviewed and a general description, from `docs/synthesis.md`. Codes only (P1, P2, …), no names.]
- **Key findings:**
  - [Finding 1, from `docs/synthesis.md`]
  - [Finding 2]
  - [Finding 3]
- **What surprised us:** [One finding that changed my assumptions, from `docs/synthesis.md`]

Supporting files: interviews, synthesis, journey map, and comparative analysis in `docs/`.

Prototype test (`docs/prototype-test.md`): the tester called the opening "I need help / I can help" choice a false choice, found the look ugly, didn't like the circles, and said it needed a lot more character. Those notes led to one **Get started** button on the welcome screen and the HereToHelp brand with the Buddy mascot (`docs/brand/`).

## Users

One account does both jobs, so there is one user type that plays two roles.

**Neighbor asking for help (asker)**

- **Who they are:** someone who needs a hand with something small and local, such as groceries up the stairs, setting up a phone, a dog walk or a pharmacy pickup.
- **Goal:** get that one task done by someone nearby they can trust.
- **Context:** at home or on their block, using their phone, often right when the task comes up.

**Neighbor offering help (helper)**

- **Who they are:** someone with a free hour who wants to do something useful in their neighborhood.
- **Goal:** find a person close by who needs a hand today and let them know they're coming.
- **Context:** out and about or at home, using their phone, with a short window of free time.

## Platform

- **Platform:** Native app (Expo / React Native), run in Expo Go.
- **Why:** from `docs/platform-decision.md`. The problem happens out in the neighborhood and on the go (someone stuck with groceries, a helper on the way home, two people planning a meet-up), so it belongs on the phone people already carry. Expo Go lets testers use their own phones without the App Store.

## Core flow

The one flow that must work from start to finish (the prototype test task: "You have a free hour this afternoon and want to use it to help someone in your neighborhood. Find a person close by who needs a hand today, and let them know you're on your way.").

1. Open the app and tap **Get started**, then create an account.
2. On **Near You** (map) or **Requests** (cards), pick a request for today.
3. Tap **I can help**. A chat with the person who asked opens.
4. Send a message. The request is matched and the chat is saved.

## Screens

One entry per screen, based on `docs/wireframes.jpg` (revised after the prototype test).

**Welcome**

- **User type:** new or signed-out neighbor
- **Purpose:** explain the app in one look and start sign-up
- **Elements:** park illustration, logo and name, tagline, three "How it works" steps, Get started button, Sign in link
- **Main action:** Get started
- **Leads to:** Create account (or Sign in)

**Create account**

- **User type:** new neighbor
- **Purpose:** make the one account used to ask and to help
- **Elements:** first name, email, neighborhood, password, error message, Create account button, Sign in link
- **Main action:** Create account
- **Leads to:** Near You

**Sign in**

- **User type:** returning neighbor
- **Purpose:** get back into an existing account
- **Elements:** email, password, error message, Sign in button, Create account link
- **Main action:** Sign in
- **Leads to:** Near You

**Near You (home)**

- **User type:** any signed-in neighbor
- **Purpose:** see who nearby needs a hand, by general area
- **Elements:** live street map (OpenStreetMap), heart pins blurred to about a block (teal for my own), "you are here" dot, preview card with name, title, time and area, Details and I can help buttons, tab bar
- **Main action:** I can help
- **Leads to:** Chat (or Request details)

**Requests**

- **User type:** helper
- **Purpose:** go through open requests one card at a time
- **Elements:** request card (category sticker, name, title, details, time, area), Pass, Show on map, I can help, empty state
- **Main action:** I can help
- **Leads to:** Chat

**Ask for a hand**

- **User type:** asker
- **Purpose:** post a request
- **Elements:** category chips with stickers, what you need, details, when, general area, privacy note, error message, Post request button
- **Main action:** Post request
- **Leads to:** Request details

**Request details**

- **User type:** both
- **Purpose:** see the full request and act on it
- **Elements:** request card; for a helper: I can help and Report; for the owner: Mark done and Remove
- **Main action:** I can help (helper) or Mark done (owner)
- **Leads to:** Chat, or back

**Messages**

- **User type:** both
- **Purpose:** list every chat about a request
- **Elements:** one row per chat (name, my role, request title, last message), empty state, safety tip
- **Main action:** open a chat
- **Leads to:** Chat

**Chat**

- **User type:** both
- **Purpose:** plan the meet-up safely
- **Elements:** request summary, messages, text box and Send, Bring a buddy panel, Report panel
- **Main action:** Send
- **Leads to:** stays on Chat

**Me (profile)**

- **User type:** both
- **Purpose:** see my requests and the help I've given, and manage my account
- **Elements:** brownstone banner, avatar, name and neighborhood, counts (helped, asked, chats), my requests with status, Sign out
- **Main action:** Mark one of my requests done
- **Leads to:** Request details, or Welcome after signing out

## Features

**Must-have (MVP):**

- Account creation, sign in and sign out
- Create a request for help
- Browse requests (map and cards) and accept one with I can help
- Messaging between the asker and the helper
- Buddy system (name a trusted person for the meet-up) and reporting (a reason, which also blocks that person)

**Nice to have, but not MVP:**

- Swipe gestures and animations on the request cards (the Pass and heart buttons do the same job now)
- User ratings and achievements
- Notifications

**Out of scope:**

- Payments or financial transactions
- Large-scale volunteering events
- AI recommendations
- Advanced social features

## Data

What the app stores. Everything is saved online in Supabase, so everyone sees the same requests. Full field list in `DATABASE-SCHEMA.md`.

- **User (profile):** first name, neighborhood, created date, demo or not. Email and password are handled by Supabase Auth and never shown to others
- **Request:** who asked, title, details, category, when (now, today, this week), general area, map location (latitude and longitude, blurred to about a block), status (open, matched, done), helper
- **Chat (thread):** which request, the asker and the helper
- **Buddy:** for each chat, the trusted person each side told about the meet-up
- **Message:** who sent it, text, time
- **Report:** who reported, who was reported, which request, reason, time
- **Passed and blocked lists:** for each user, the requests they skipped and the people they blocked

## Technical requirements

- From the Project 2 brief for native apps: an Expo app that runs in Expo Go on a phone, with one flow that takes input, processes it, and saves and retrieves data.
- Shared data: Supabase (online Postgres database and Supabase Auth for accounts), because askers and helpers are different people on different phones. Tables and rules: `supabase/schema.sql`.
- The Supabase URL and public key live in `.env.local` (and in Vercel's environment variables), never in the code.
- The same code also runs as a website (Expo for web), deployed on Vercel, so anyone can open it from a link.
- Live map: free and open source, no API key. OpenStreetMap streets drawn with Leaflet, inside a WebView (`react-native-webview`) on phones and an iframe on the web. Location comes from `expo-location`; typed areas are found with OpenStreetMap's free Nominatim search.
- Only libraries that work in Expo Go (`@supabase/supabase-js`, `react-native-url-polyfill`, `react-native-webview` and `expo-location`).

## Success criteria

- A person outside the team completes the core flow without help
- Asking for help takes under a minute
- Data is still there after closing and reopening the app, and a request posted on one phone shows up on another
- Testers say the safety tools (general area only, bring a buddy, report) make them more comfortable meeting someone

## Milestones

**Milestone 1: Home screen**

- **What gets built:** Near You map with request pins from sample data, the preview card, and the tab bar
- **Done when:** the app opens in Expo Go to a map of the neighborhood with tappable pins

**Milestone 2: Welcome and accounts**

- **What gets built:** Welcome, Create account, Sign in, Sign out
- **Done when:** a new person can create an account, sign out and sign back in

**Milestone 3: Ask for a hand**

- **What gets built:** Ask form with validation, Request details
- **Done when:** a posted request appears on the map and in Requests

**Milestone 4: Browse and accept**

- **What gets built:** Requests card stack with Pass and I can help
- **Done when:** tapping I can help matches the request and opens a chat

**Milestone 5: Messaging**

- **What gets built:** Messages list and Chat
- **Done when:** the asker and helper can send messages that stay after a restart

**Milestone 6: Safety**

- **What gets built:** Bring a buddy and Report (with block) in Chat and Request details
- **Done when:** a reported person's requests and chats disappear for the person who reported them

**Milestone 7: Saved data**

- **What gets built:** every screen reads from and writes to stored data instead of sample data (first AsyncStorage on the phone); Me screen with Mark done
- **Done when:** after closing and reopening the app, accounts, requests and chats are all still there

**Milestone 8: Shared data and live link**

- **What gets built:** Supabase tables, rules and sample data (`supabase/`); accounts with Supabase Auth; the store reads and writes Supabase; a live web link on Vercel
- **Done when:** two people on two different phones can post a request, offer help and chat, and the app opens from one link

## Assumptions and risks

- **Riskiest assumption:** from `docs/mvp.md`: basic safety features make people comfortable meeting a stranger from the app.
- People are willing to help strangers with small tasks.
- People feel comfortable asking for help.
- A simple card system (pass / I can help) encourages people to take part.
- Helping others improves people's sense of connection and purpose.
- Risk: the app needs the internet. Without it, it shows "Couldn't reach HereToHelp" and nothing is saved.
- Risk: messages arrive by checking every 5 seconds, not instantly.
- Risk: demo requests are shared, so once one tester helps Rosa, nobody else sees her request. Run `supabase/seed.sql` again to reset them before a test.
- Risk: pins are real locations, so they are blurred to about a block, and your own live location is never saved. OpenStreetMap's free tile and search servers are for light use, which fits a class project but not a large launch.
- Risk: reports are stored and block the person, but nobody reviews them yet.

## Open questions

- Problem statement, HMW and research findings: to be filled in from `docs/synthesis.md` after the interviews are written up.
- Should demo neighbors stay in the build used for usability testing, or should testers start with an empty map?
- The Class 13 slides say to talk to the instructor before using Supabase in a native app. Confirm with Prof. Dora that shared data is OK.
- What should happen to a matched request if the helper never shows up?
