# System diagram

![System diagram](system-diagram.png)

Source: `system-diagram.mmd` (Mermaid). If the code structure changes, edit that file and re-render it, so the diagram always matches the code.

## How the pieces fit

| Part | File(s) | Job |
|---|---|---|
| Screens | `src/app/**` | What the user sees. Expo Router turns every file into a screen. `(tabs)/` is the tab bar group. |
| Shared UI | `src/components/ui.tsx`, `TabBar.tsx`, `RequestCard.tsx` | Buttons, fields, tags, empty and error states in the brand style |
| Brand tokens | `src/constants/theme.ts` | Every color, font and radius |
| Store | `src/lib/store.tsx` | One `AppProvider` holds all data. Screens call its actions through `useApp()`. |
| Storage | `src/lib/storage.ts` | Reads and writes one JSON value in AsyncStorage |
| Auth | `src/lib/auth.ts` | Hashes passwords (SHA-256), checks emails, makes ids |
| Sample data | `src/lib/sample-data.ts` | Demo neighbors and their requests, saved on first launch |
| Types | `src/lib/types.ts` | The shape of users, requests, threads, reports |

## Trace one tap: "I can help"

This is the core flow, from the tap to the phone's storage and back.

1. **Input.** On `src/app/(tabs)/requests.tsx` the user taps the heart button. Its `onPress` calls `help()`.
2. `help()` calls `offerHelp(current.id)` from `useApp()`.
3. **Process.** In `src/lib/store.tsx`, `offerHelp`:
   - checks someone is signed in and the request still exists,
   - refuses if it's the user's own request or someone else is already helping,
   - returns the existing chat if this user already offered,
   - otherwise builds a new `Thread` (asker, helper, no messages yet) and marks the request `matched` with this `helperId`.
4. **Store.** `commit()` calls `saveData()` in `src/lib/storage.ts`, which writes the whole `AppData` as JSON with `AsyncStorage.setItem('heretohelp:data:v1', ...)`. Only after the save works does `commit()` call `setData()`.
5. **Output.** `offerHelp` returns `{ ok: true, value: threadId }`. `help()` runs `router.push('/chat/' + threadId)`, and `src/app/chat/[id].tsx` reads the thread from `useApp()` and shows it.
6. **Error path.** If any check fails or the save throws, the action returns `{ ok: false, error }`, nothing on screen changes, and the screen shows the message in an `ErrorBanner`.

**Retrieve.** When the app opens, `AppProvider` calls `loadData()`, which runs `AsyncStorage.getItem(...)`. If nothing is saved yet, it creates the demo data and saves it. If the saved data can't be read, `DataGate` in `src/app/_layout.tsx` shows an error screen with "Try again".
