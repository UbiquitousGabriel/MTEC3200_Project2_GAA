# HereToHelp brand

![Brand board](brand-board.png)

The brand board above is the source. The code version of these rules is `src/constants/theme.ts`.

**Idea:** a friendly neighbor in your pocket. The logo is a map pin (nearby) with a heart (care), held by teal hands (support), with orange rays (the spark of a good deed).

## Color

| Token | Hex | Use |
|---|---|---|
| cream | `#FFF3E6` | App background |
| white | `#FFFFFF` | Cards |
| navy | `#1F2A3A` | Text, outlines, sticker shadows |
| slate | `#4A5260` | Secondary text |
| ember | `#E2531F` | Primary action, "Help" in the wordmark. White text on it only at 18 px bold or bigger |
| emberDark | `#B8400F` | Small orange text and links |
| teal / tealDark | `#0B8F83` / `#08776D` | Trust and safety, "you are here", my chat bubbles |
| sunshine | `#FFB347` | Highlights |
| coral | `#FF6B6B` | Hearts, "today", urgency |
| mint | `#C7E8E3` | Calm fills, area tags |
| peach | `#F9DCC0` | Section label pills |

## Type

| Role | Font |
|---|---|
| Headings | Baloo 2 ExtraBold |
| Buttons | Baloo 2 Bold |
| Body | Nunito Regular / Bold |
| Labels, spaced capitals | Nunito ExtraBold |
| Handwritten accent (one line per screen max) | Kalam Bold |

All are free Google Fonts, loaded with `@expo-google-fonts/*` in `src/app/_layout.tsx`.

## Shape and style

- **Sticker look:** a 3 px navy outline and a solid navy drop shadow on hero cards and main buttons (`sticker` in `theme.ts`).
- **Pills** for buttons, chips and tags; 24 px corners for cards; circles only for avatars, the Ask button and map pins.
- **Buddy** the mascot appears at moments of feeling: welcome, sign up, empty states, profile. Not as decoration on every screen.

## Voice

Warm, plain and short. Say "request," never "job." Errors say what went wrong and how to fix it.

## Assets

Made with the HereToHelp Asset Prompt Guide, then resized and compressed for the app (transparent PNGs). All are loaded through `images` and `categoryArt` in `src/components/ui.tsx`. Buddy's model sheet: `buddy-model-sheet.jpg`.

| File in `assets/brand/` | Where it's used |
|---|---|
| `icon.png`, `favicon.png` | App icon (white mark on ember), web tab icon |
| `adaptive-foreground.png` | Android icon, on an ember (`#DB4A14`) background |
| `splash-icon.png` | Splash screen, on cream |
| `logo-mark.png` | Welcome and Near You header |
| `logo-white.png` | For use on ember backgrounds |
| `scene-fistbump.jpg` | Welcome hero |
| `scene-brownstones.jpg` | Me banner |
| `buddy-wave.png` | Sign in |
| `buddy-phone.png` | Create account |
| `buddy-clipboard.png` | Ask for a hand, "request is gone" |
| `buddy-park.png` | Near You when there are no requests |
| `buddy-rest.png` | Requests when you've seen them all |
| `buddy-speech.png` | Messages when there are no chats, "chat is gone" |
| `buddy-cheer.png` | Me |
| `buddy-heart.png` | Spare pose (celebrations) |
| `cat-errands.png` (grocery bag), `cat-moving.png` (parcel), `cat-tech.png` (phone), `cat-pets.png` (leash), `cat-rides.png` (car), `cat-other.png` (heart in hand) | Category stickers on request cards and the Ask form. `cat-other` is also on Welcome |
| `icon-group.png`, `icon-handshake.png` | Welcome "How it works"; handshake on the Messages safety tip |
| `icon-pin.png`, `icon-chat.png`, `icon-checklist.png`, `icon-bell.png` | Spares for future screens |
