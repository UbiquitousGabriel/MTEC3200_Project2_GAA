# Code trace: "I can help"

**The action:** on the Requests tab, a helper taps the big heart button (**I can help**) on a neighbor's request card.

**Why this one:** it is the most important action in the app. It is the moment a helper and an asker get connected, and it is the middle of the core flow in `PRD.md`.

**Prompt used (Class 12, slide 15):**
> I want to understand what happens when a user taps "I can help" on the Requests screen. Trace the flow step by step. For each step, name the file and line number, and explain what happens in one sentence. Do not change any code.

---

## The AI's trace (file and line for each step)

Line numbers match the code as of the commit that added Supabase (2026-12-08).

1. **`src/app/(tabs)/requests.tsx`, line 64.** The heart is an `IconButton` whose `onPress` is the `help` function, so a tap calls `help()`.
2. **`requests.tsx`, line 34.** `help()` stops right away if there is no card showing or if something is already loading, so a double tap can't do it twice.
3. **`requests.tsx`, lines 35–36.** It sets `busy` to `'help'` (the label under the buttons changes to "Opening a chat…") and clears any old error.
4. **`requests.tsx`, line 37.** It calls `offerHelp(current.id)`, an action from `useApp()` (line 15), and waits for the answer.
5. **`src/lib/store.tsx`, lines 250–252.** `offerHelp` starts and checks someone is signed in.
6. **`store.tsx`, lines 254–255.** Inside `save()`, it calls the database function `offer_help` on Supabase with the request id (`supabase.rpc`).
7. **`supabase/schema.sql`, lines 149–152.** On the database, `offer_help()` checks the person is signed in, locks the request row (`for update`) so two helpers can't grab it at the same moment, and checks it still exists and isn't the helper's own.
8. **`schema.sql`, lines 153–155.** If this helper already has a chat for it, it returns that chat. If the request isn't open any more, it stops with "Someone else is already helping with this one."
9. **`schema.sql`, lines 156–157.** It creates the chat (`threads` row) and marks the request `matched` with this helper's id, then returns the chat id. Both changes are now saved online.
10. **`store.tsx`, lines 142–145 (in `save()`).** If Supabase sent back an error, `friendly()` turns it into a plain message and `save()` returns it. If the internet is down, it returns "Couldn't reach HereToHelp…".
11. **`store.tsx`, line 147 → lines 81–85.** If it worked, `save()` calls `refresh()`, which runs `fetchAll()` in `src/lib/database.ts` to read the tables again and `setData(next)`, so every screen redraws with the request matched and the new chat.
12. **`store.tsx`, line 259.** `offerHelp` returns `{ ok: true, value: <chat id> }`.
13. **`requests.tsx`, lines 38–39.** Back on the screen, `busy` is cleared. If the answer was an error, it shows in the red `ErrorBanner` and the function stops.
14. **`requests.tsx`, line 40.** If it worked, `router.push('/chat/<id>')` opens the chat screen.
15. **`src/app/chat/[id].tsx`, lines 16 and 26.** The chat screen reads the id from the address and finds that chat in the loaded data, so it shows the request and an empty conversation, ready for the first message.

Because the request is now `matched`, it no longer appears on the map or in Requests for anyone (`store.tsx`, lines 357 and 364 only keep `open` requests). The asker sees the new chat in Messages the next time their app reloads, within 5 seconds.

---

## In my own words

> **Gabriel: write this part yourself** (Class 12 Studio Activity, step 5). Open each file above, find each line, and explain the flow the way you'd say it to your group. Use your words, not the AI's.

1.
2.
3.
4.

## Follow-up questions I asked

> Write down any step you asked the AI to explain again, and what it said, e.g. "Explain step 9 in simpler terms."

-

## Questions I couldn't answer in class

> Answer these here (weekly assignment, item 3).

-
