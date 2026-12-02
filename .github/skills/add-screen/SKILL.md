---
name: add-screen
description: Add a new screen to HereToHelp in the brand style, with loading, empty and error states. Use when a feature needs a new page or tab.
---

# Add a screen

1. **Pick the route.** Expo Router turns every file in `src/app/` into a screen.
   - A tab: `src/app/(tabs)/<name>.tsx`, plus a `<Tabs.Screen name="<name>" />` in `src/app/(tabs)/_layout.tsx` and an entry in the `tabs` map in `src/components/TabBar.tsx`.
   - A page you push to: `src/app/<name>.tsx`, or `src/app/<name>/[id].tsx` for one with an id. Add a `<Stack.Screen>` in `src/app/_layout.tsx`.
2. **Start from this shape:**

   ```tsx
   import { Screen, Title, EmptyState, ErrorBanner, images } from '@/components/ui';
   import { useApp } from '@/lib/store';

   export default function NewScreen() {
     const { data, currentUser } = useApp();
     if (!data || !currentUser) return null; // the tabs layout already redirects signed-out users
     return (
       <Screen>
         <Title>Screen title</Title>
         {/* content, or <EmptyState> when there's nothing to show */}
       </Screen>
     );
   }
   ```

3. **Use the shared pieces** in `src/components/ui.tsx`: `Button` (one `primary` per screen), `Field`, `Chip`, `Tag`, `Avatar`, `LabelPill`, `Card`, `EmptyState`, `ErrorBanner`. Colors and fonts come only from `src/constants/theme.ts`.
4. **Every action shows its result:** keep `error` in state, show it with `<ErrorBanner message={error} />`, and disable or show loading on the button while saving.
5. **Accessibility:** icon-only buttons need `label` (`IconButton`), tap targets at least 44 px, and images that are pure decoration get `accessibilityIgnoresInvertColors` and no label.
6. **Finish:** run `npx tsc --noEmit` and `npx expo lint`, try it in Expo Go, add the screen to the Screens table in `PRD.md`, update `docs/system-diagram.mmd` if needed, and add a `PROGRESS.md` entry.
