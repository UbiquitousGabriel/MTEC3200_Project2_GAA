# Code trace: "I can help"

**The action:** on the Requests tab, a helper taps the big heart button (**I can help**) on a neighbor's request card.

**Why this one:** it is the most important action in the app. It is the moment a helper and an asker get connected, and it is the middle of the core flow in `PRD.md`.

**Prompt used (Class 12, slide 15):**
> I want to understand what happens when a user taps "I can help" on the Requests screen. Trace the flow step by step. For each step, name the file and line number, and explain what happens in one sentence. Do not change any code.

---

## The AI's trace (file and line for each step)

Line numbers match the code as of the commit that added this file.

1. **`src/app/(tabs)/requests.tsx`, line 64.** The heart is an `IconButton` whose `onPress` is the `help` function, so a tap calls `help()`.
2. **`requests.tsx`, line 34.** `help()` stops right away if there is no card showing or if something is already loading, so a double tap can't do it twice.
3. **`requests.tsx`, lines 35–36.** It sets `busy` to `'help'` (the label under the buttons changes to "Opening a chat…") and clears any old error.
4. **`requests.tsx`, line 37.** It calls `offerHelp(current.id)`, an action from `useApp()` (line 15), and waits for the answer.
5. **`src/lib/store.tsx`, line 194.** `offerHelp` starts. It gets the signed-in user and the saved data.
6. **`store.tsx`, lines 198–203.** It checks, in order: the request still exists, it isn't the helper's own request, the helper doesn't already have a chat for it (if so, it returns that chat), and it is still open. Any failure returns `{ ok: false, error }` with a plain message.
7. **`store.tsx`, lines 204–211.** It builds a new chat (`Thread`): a new id, the request id, the asker, the helper, no messages yet, and no buddies.
8. **`store.tsx`, lines 212–216.** It calls `commit()` with a change that adds the chat to the list and marks the request `matched` with this helper's id.
9. **`store.tsx`, lines 97–101.** `commit()` makes the new copy of all the data.
10. **`store.tsx`, line 102 → `src/lib/storage.ts`, line 29.** `saveData()` turns the data into text with `JSON.stringify` and saves it with `AsyncStorage.setItem` under the key `heretohelp:data:v1`, on the phone.
11. **`store.tsx`, lines 103–105.** If saving fails, it returns the error "Couldn't save on this phone…" and nothing on screen changes.
12. **`store.tsx`, lines 106–108.** If saving worked, it updates the data in memory (`setData`), so every screen redraws with the request matched.
13. **`store.tsx`, line 217.** `offerHelp` returns `{ ok: true, value: <chat id> }`.
14. **`requests.tsx`, lines 38–39.** Back on the screen, `busy` is cleared. If the answer was an error, it shows in the red `ErrorBanner` and the function stops.
15. **`requests.tsx`, line 40.** If it worked, `router.push('/chat/<id>')` opens the chat screen.
16. **`src/app/chat/[id].tsx`, lines 16 and 26.** The chat screen reads the id from the address and finds that chat in the saved data, so it shows the request and an empty conversation, ready for the first message.

Because the request is now `matched`, it no longer appears on the map or in Requests for anyone else (`store.tsx`, `browsableRequests` and `mapRequests` only keep `open` requests).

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
