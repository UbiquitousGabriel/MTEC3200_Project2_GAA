# Platform decision

**Decision: native app (Expo / React Native), demoed in Expo Go.**

## Why native

The brief says to choose the platform by where participants experience the problem. This problem happens **out in the neighborhood and on the go**:
- someone stuck at the bottom of the stairs with groceries
- a helper with a free hour on the way home
- two people coordinating a meet-up in real time

That points to the phone people already carry, not a computer or a fixed device.

> **Evidence from interviews (fill in):** _[quote or paraphrase from P# about where they were and what device they had when they needed or offered help]_
> _[a second participant's quote]_

| Need | Why a phone fits |
|---|---|
| Check who needs help nearby while out | Always with you |
| Quick yes/no on a request (pass / I can help) | Thumb-sized card and buttons |
| Chat to plan the meet-up | Messaging is already a phone habit |
| Safety (bring a buddy, report) | In the moment, where the meet-up happens |

## Options considered

| Option | Stack | Why not |
|---|---|---|
| Web | Next.js, Supabase, Vercel | Best for problems at a computer. Asking and offering help happens away from a desk. |
| ESP32 device | Arduino / PlatformIO | Best for a problem tied to one place or object. This problem moves around the neighborhood. |
| **Native (chosen)** | **Expo (React Native)** | **Runs on testers' own phones through Expo Go, with no App Store needed.** |

## What this means for the build

- Data was first saved **on the phone** with AsyncStorage. On 2026-12-08 it moved to **Supabase** (online), because askers and helpers are different people on different phones. AsyncStorage now only keeps the sign-in session.
- Only packages that Expo Go already includes. No App Store publishing (out of scope).
- Demo: Expo Go on a phone, plus a screen recording. `npx expo start --tunnel` when campus wifi blocks the connection.
- The same code also builds for the web and is deployed on Vercel, so the app opens from a link on any phone or laptop.
