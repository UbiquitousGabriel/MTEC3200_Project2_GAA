/**
 * HereToHelp design tokens.
 * Every color, font and radius in the app comes from here, so the brand
 * guide (docs/brand) and the code stay in sync.
 */

export const Colors = {
  cream: '#FFF3E6', // app background
  paper: '#FFFAF4', // input fill, quiet panels
  white: '#FFFFFF', // cards
  navy: '#1F2A3A', // text, outlines, sticker shadows
  slate: '#4A5260', // secondary text
  ember: '#E2531F', // primary action (white text only at 18px+ bold)
  emberDark: '#B8400F', // small orange text and links
  teal: '#0B8F83', // trust, safety, "you are here"
  tealDark: '#08776D', // teal buttons and my chat bubbles
  sunshine: '#FFB347', // highlights
  coral: '#FF6B6B', // hearts, "today", unread
  mint: '#C7E8E3', // calm fills, distance tags
  peach: '#F9DCC0', // section label pills
  line: '#E6D3BF', // input borders, dividers
  // Light tints for tags (text color, background)
  coralTint: '#FFD9D2',
  coralText: '#9E2F1E',
  mintText: '#075E57',
  sunTint: '#FFE3B8',
  sunText: '#7A4A00',
  map: '#EEF3E4',
  water: '#CFE8F5',
} as const;

/** Font family names, registered in src/app/_layout.tsx with useFonts. */
export const Fonts = {
  display: 'Baloo2_800ExtraBold', // headings
  button: 'Baloo2_700Bold', // buttons
  body: 'Nunito_400Regular',
  bodyBold: 'Nunito_700Bold',
  label: 'Nunito_800ExtraBold', // UI labels, spaced capitals
  hand: 'Kalam_700Bold', // handwritten accent, one line per screen max
} as const;

export const Radius = {
  pill: 999,
  card: 24,
  sheet: 32,
  input: 18,
} as const;

/**
 * The "sticker" look: navy outline plus a solid navy drop shadow.
 * boxShadow works the same on iOS, Android and web.
 */
export const sticker = {
  borderWidth: 3,
  borderColor: Colors.navy,
  boxShadow: `0px 5px 0px ${Colors.navy}`,
} as const;
