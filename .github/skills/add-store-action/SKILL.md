---
name: add-store-action
description: Add a new action that changes saved data in HereToHelp (input → process → store). Use when a screen needs to create, update or delete something.
---

# Add a store action

All data changes go through `src/lib/store.tsx`. Never call AsyncStorage from a screen.

1. **Types first.** If the action needs a new field or record, add it in `src/lib/types.ts`. If old saved data won't have the field, make it optional.
2. **Write the action** inside `AppProvider`:

   ```tsx
   const doThing = useCallback(async (input: string): Promise<Result> => {
     const user = userOf(dataRef.current);
     if (!user) return fail('Sign in first.');
     const value = input.trim();
     if (!value) return fail('Say what went wrong in plain words and how to fix it.');
     return commit((d) => ({ ...d /* the next data */ }));
   }, [commit]);
   ```

   - Validate first and return `fail('…')` with a message the user can act on.
   - Change data only inside `commit(update)`. `update` gets the current data and returns new data. Never mutate it.
   - `commit` saves to the phone first and only updates the screen if the save worked.
3. **Expose it:** add it to the `AppContextValue` type and to the `value` object (and its dependency list).
4. **Use it in a screen:** call it, then `if (!result.ok) setError(result.error)`.
5. **Finish:** typecheck and lint, test the success and the error path in Expo Go, update the data table in `PRD.md` and the diagram if needed, and log it in `PROGRESS.md`.
