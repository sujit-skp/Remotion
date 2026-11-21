// Story 11 v2 — "Cybercrime Neon" palette (user, 2026-11-16). Dark #080B16 background, white headings, cyan highlights,
// cyan + purple neon borders, red + pink for scam alerts, green for money, #AAB4CC for secondary text.
// PAL keeps the core palette's KEYS so the v1 scene code runs unchanged; only the values are neon. Characters still use the
// core palette inside core/Toon + core/Host (their own colours), and get a light rim on the dark sets (lib/cast.tsx rimmed()).
export const NEON = {
  bg: "#080B16",
  bg2: "#0C1120",
  panel: "#10172B",
  panel2: "#172041",
  cyan: "#00E5FF",
  blue: "#246BFD",
  purple: "#A855F7",
  pink: "#FF2E88",
  red: "#FF3B3B",
  green: "#00FFA3",
  white: "#FFFFFF",
  text2: "#AAB4CC",
  line: "#DCE6FF",
} as const;

export const PAL = {
  ink: NEON.line, // outlines of props/cards + default text: light on dark
  cream: NEON.bg2,
  paper: NEON.panel, // card / chip / bubble fill
  navy: NEON.white, // titles
  blue: NEON.blue,
  sky: "#16305E",
  skyLight: "#122244",
  teal: NEON.cyan,
  sage: NEON.green,
  sageLight: "#0E2A2C",
  mustard: NEON.green,
  sand: "#141B33",
  orange: NEON.pink,
  coral: NEON.pink,
  plum: NEON.purple,
  lavender: "#1D1838",
  wood: "#1E2850",
  woodDark: "#2C3870",
  good: NEON.blue,
  bad: NEON.red,
} as const;

/** Text placed ON a neon-filled strip/chip (cyan, green, pink…) reads best in the near-black background colour. */
export const ON_NEON = NEON.bg;
