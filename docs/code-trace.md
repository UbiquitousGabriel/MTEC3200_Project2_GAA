# Code trace: "I can help"

**The action:** on the Requests tab, a helper taps the big heart button (**I can help**) on a neighbor's request card.

**Why this one:** it is the most important action in the app. It is the moment a helper and an asker get connected, and it is the middle of the core flow in `PRD.md`.

**Prompt used (Class 12, slide 15):**
> I want to understand what happens when a user taps "I can help" on the Requests screen. Trace the flow step by step. For each step, name the file and line number, and explain what happens in one sentence. Do not change any code.

---

## The AI's trace (file and line for each step)

Line numbers match the code as of the live-map update (2026-12-08).

1. **`src/app/(tabs)/requests.tsx`, line 64.** The heart is an `IconButton` whose `onPress` is the `help` function, so a tap calls `help()`.
2. **`requests.tsx`, line 34.** `help()` stops right away if there is no card showing or if something is already loading, so a double tap can't do it twice.
3. **`requests.tsx`, lines 35–36.** It sets `busy` to `'help'` (the label under the buttons changes to "Opening a chat…") and clears any old error.
4. **`requests.tsx`, line 37.** It calls `offerHelp(current.id)`, an action from `useApp()` (line 15), and waits for the answer.
5. **`src/lib/store.tsx`, lines 254–256.** `offerHelp` starts and checks someone is signed in.
6. **`store.tsx`, lines 258–259.** Inside `save()`, it calls the database function `offer_help` on Supabase with the request id (`supabase.rpc`).
7. **`supabase/schema.sql`, lines 154–157.** On the database, `offer_help()` checks the person is signed in, locks the request row (`for update`) so two helpers can't grab it at the same moment, and checks it still exists and isn't the helper's own.
8. **`schema.sql`, lines 158–160.** If this helper already has a chat for it, it returns that chat. If the request isn't open any more, it stops with "Someone else is already helping with this one."
9. **`schema.sql`, lines 161–162.** It creates the chat (`threads` row) and marks the request `matched` with this helper's id, then returns the chat id. Both changes are now saved online.
10. **`store.tsx`, lines 143–146 (in `save()`).** If Supabase sent back an error, `friendly()` turns it into a plain message and `save()` returns it. If the internet is down, it returns "Couldn't reach HereToHelp…".
11. **`store.tsx`, line 148 → lines 82–86.** If it worked, `save()` calls `refresh()`, which runs `fetchAll()` in `src/lib/database.ts` to read the tables again and `setData(next)`, so every screen redraws with the request matched and the new chat.
12. **`store.tsx`, line 263.** `offerHelp` returns `{ ok: true, value: <chat id> }`.
13. **`requests.tsx`, lines 38–39.** Back on the screen, `busy` is cleared. If the answer was an error, it shows in the red `ErrorBanner` and the function stops.
14. **`requests.tsx`, line 40.** If it worked, `router.push('/chat/<id>')` opens the chat screen.
15. **`src/app/chat/[id].tsx`, lines 16 and 26.** The chat screen reads the id from the address and finds that chat in the loaded data, so it shows the request and an empty conversation, ready for the first message.

Because the request is now `matched`, it no longer appears on the map or in Requests for anyone (`store.tsx`, lines 361 and 368 only keep `open` requests). The asker sees the new chat in Messages the next time their app reloads, within 5 seconds.

---

## In my own words

_Written by Gabriel on 2026-12-16 (lightly copyedited). This is my explanation; the corrections below it are separate._

1. When a user offers help, the request goes from the app to Supabase.
2. Supabase checks permissions and whether the request is still available, then marks it as taken.
3. The answer comes back to the app, which creates a conversation between the two people.
4. The screen updates with the new information and takes the helper to the chat.

On the data: HereToHelp uses Supabase as its backend. Row Level Security controls which information each person is allowed to see or change, and the data lives in a PostgreSQL database. The map is drawn with Leaflet.

### Corrections after checking the code (not part of my answer)
- The chat is created **inside the database**, by the `offer_help()` function, in the same step that marks the request `matched`. The app doesn't create it afterward; it just receives the chat id and opens `/chat/<id>`.
- The request row is **locked** (`for update`) while this happens, so two helpers can't take it at the same moment.
- After saving, the app reloads all the tables (`refresh()` → `fetchAll()`), and it also checks for new data every 5 seconds.
- Leaflet draws the map on **both** platforms: inside a WebView on the phone (`LiveMap.tsx`) and an iframe on the web (`LiveMap.web.tsx`).

## Follow-up questions I asked

- None recorded.

## Questions I couldn't answer in class

> Answer these here (weekly assignment, item 3).

-
