# System diagram

![System diagram](system-diagram.png)

Source: `system-diagram.mmd` (Mermaid). If the code structure changes, edit that file and re-render it, so the diagram always matches the code.

## How the pieces fit

| Part | File(s) | Job |
|---|---|---|
| Screens | `src/app/**` | What the user sees. Expo Router turns every file into a screen. `(tabs)/` is the tab bar group. |
| Shared UI | `src/components/ui.tsx`, `TabBar.tsx`, `RequestCard.tsx` | Buttons, fields, tags, empty and error states in the brand style |
| Brand tokens | `src/constants/theme.ts` | Every color, font and radius |
| Store | `src/lib/store.tsx` | One `AppProvider` holds all data. Screens call its actions through `useApp()`. Each action checks its input, saves to Supabase, then reloads. |
| Database reads | `src/lib/database.ts` | `fetchAll()` reads every table the signed-in person may see and turns the rows into the shapes in `types.ts` |
| Connection | `src/lib/supabase.ts` | Connects to Supabase with the URL and key from `.env.local`; keeps the sign-in session in AsyncStorage |
| Database | `supabase/schema.sql` | Tables, row level security, `offer_help()`, `demo_reply()` and the new-account trigger |
| Sample data | `supabase/seed.sql` | Demo neighbors and their requests |
| Live map | `src/components/LiveMap.tsx`, `LiveMap.web.tsx`, `src/lib/map-html.ts` | OpenStreetMap streets drawn with Leaflet (free, open source, no key), in a WebView on phones and an iframe on the web |
| Location | `src/lib/location.ts` | Your position (never saved), blurring pins to about a block, finding typed areas with Nominatim |
| Types | `src/lib/types.ts` | The shape of users, requests, threads, reports |

## Trace one tap: "I can help"

The full step-by-step trace with line numbers is in `docs/code-trace.md`. In short:

1. **Input.** On `src/app/(tabs)/requests.tsx` the user taps the heart button. Its `onPress` calls `help()`, which calls `offerHelp(current.id)` from `useApp()`.
2. **Process.** `offerHelp` in `src/lib/store.tsx` calls the database function `offer_help()` through `save()`. In one step, Postgres checks the request still exists, isn't the user's own and is still open, then creates the chat and marks the request `matched`.
3. **Store.** The chat and the change to the request are now saved in Supabase, where the asker's phone can see them too.
4. **Output.** `save()` reloads everything with `fetchAll()`, `offerHelp` returns the chat id, and `help()` opens `/chat/<id>`.
5. **Error path.** If a check fails or the internet is down, the action returns `{ ok: false, error }` and the screen shows the message in an `ErrorBanner`.

**Retrieve.** When the app opens, `AppProvider` asks Supabase Auth whether someone is still signed in, then loads their data with `fetchAll()`. While signed in it reloads every 5 seconds. If it can't load, `DataGate` in `src/app/_layout.tsx` shows an error screen with "Try again".
