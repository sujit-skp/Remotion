// Colours for "The Three Little Pigs and the Big Sneezy Wolf" (story 7).
// A new world: Berry-Blossom Valley on a bright autumn day (sky blue, lime and teal hills, orange/red/gold/purple trees),
// not the violet Halloween night of stories 5–6. Helpers (ol, blend, ink, blink, TITLE_FONT) come from the Pumpkin theme.
export * from "../Pumpkin/theme";

export const G = {
  // the piglets
  pig: "#ffb0c6",
  pigShade: "#ff98b4",
  snout: "#ff86a8",
  nostril: "#c2456c",
  hoof: "#d9688a",
  // Pip: floppy straw hat, green striped T-shirt, red kazoo
  straw: "#ffd23f",
  strawDark: "#e8a91c",
  pipShirt: "#3ed17a",
  pipStripe: "#c8ffd8",
  kazoo: "#ff3b4f",
  // Puddles: blue spotty neckerchief, white T-shirt, orange shorts + braces, yellow rain boots
  bandana: "#2f8cff",
  pudShirt: "#ffffff",
  pudShorts: "#ff8a1f",
  boots: "#ffcf1f",
  mud: "#a86a3a",
  // Penny: red builder's helmet, yellow dungarees, blue-striped shirt, blue ruler
  helmet: "#ff3b3b",
  dungaree: "#ffc21a",
  pennyShirt: "#bfe4ff",
  pennyStripe: "#3f8cff",
  ruler: "#3f8cff",
  trowel: "#d8e0ee",
  // Mama Pig (memory cloud only)
  mamaDress: "#b77bff",
  apron: "#fff4e0",
  // Barnaby the baker wolf
  wolf: "#9fb0dc", // blue-grey fur (was lavender, read as a cat)
  wolfDark: "#6f82b8",
  wolfLight: "#fff6ea",
  wolfEar: "#ffd6e2",
  wolfNose: "#4a3f66",
  wolfNoseCold: "#ff5a82", // pink with the cold
  bakerApron: "#ffffff",
  scarfA: "#ff4f5e",
  scarfB: "#ffd23f",
  teacup: "#4fb3ff",
  hanky: "#ff9ad0",
  // Bumble the bee
  bee: "#ffd21f",
  beeStripe: "#3a2a5c",
  wing: "#d8f4ff",
  goggle: "#9a5a2c",
  lens: "#9ff0ff",
  // Scooter the squirrel
  squirrel: "#e2622a", // deeper rust: the woods are orange
  squirrelVest: "#22c4c4",
  squirrelLight: "#ffe2bf",
  glasses: "#3a2a5c",
  jam: "#9b3fd8",
  jamHi: "#d79bff",
  bucket: "#7fd0ff",
  // Tilly the turtle
  turtle: "#7ed957",
  shell: "#2fb36a",
  shellTile: "#ffd23f",
  scarfTilly: "#ff6fae",
  barrow: "#ff4f4f",
  // building stuff
  brick: "#ff5a4a",
  brickDark: "#e03f35",
  mortar: "#fff2e6",
  stick: "#b8763e",
  stickDark: "#8f5428",
  hay: "#ffd23f",
  hayDark: "#e8a91c",
  ribbon: "#ff6fae",
  oak: "#c4874e",
  keystone: "#ffcf2e",
  copper: "#ff9a4a",
  honey: "#ffb81c",
  feathers: ["#ff4f5e", "#ff9a1f", "#ffd21f"] as const,
  // the valley
  sun: "#ffe14a",
  cloud: "#ffffff",
  path: "#ffe2a8",
  pond: "#4fd2ff",
  clay: "#ff9a6a",
  clayDark: "#f07a4a",
  apple: "#ff3b4f",
  // the cottage inside
  wallIn: "#d4edff",
  wallInLow: "#ffd6a8",
  floorIn: "#d99a5c",
  rug: "#ff6f7d",
  chairA: "#3fa8ff",
  chairB: "#ffffff",
  fire: "#ff8a1f",
  fireHi: "#ffe14a",
  stoneIn: "#c9c3e6",
};

// Sky palettes: [top, middle, horizon]
export const GSKY = {
  day: ["#3fb4ff", "#8fd8ff", "#fff1c2"], // sunny autumn day
  breezy: ["#4aa8ff", "#a8d8ff", "#ffe2c9"], // the wind picks up (sec. 8–9): a touch paler, still bright
  evening: ["#5a6ff0", "#c08af0", "#ffb38a"], // sunset over Red Clay Hill
  night: ["#1f3fa8", "#3f63d8", "#7f8ff0"], // bedtime: deep but saturated blue, never dull
  morning: ["#5ac8ff", "#b0e6ff", "#ffe9b0"], // the next morning (bakery shed)
} as const;
export type GSkyName = keyof typeof GSKY;

// Ground colours per sky: near grass, far grass, far hills, path
export const GGROUND: Record<GSkyName, { grass: string; grassFar: string; hillA: string; hillB: string; hillC: string; path: string }> = {
  day: { grass: "#7ed957", grassFar: "#a6e66a", hillA: "#4fcf9a", hillB: "#9be36a", hillC: "#ffc96a", path: "#ffe2a8" },
  breezy: { grass: "#74d157", grassFar: "#9ee070", hillA: "#4ac79a", hillB: "#92dc6a", hillC: "#ffbf6a", path: "#ffdfa8" },
  evening: { grass: "#5fc86a", grassFar: "#7fd07a", hillA: "#7a6fe8", hillB: "#b27ae8", hillC: "#ff9a8a", path: "#ffd0b0" },
  night: { grass: "#2fae8f", grassFar: "#3cb8a0", hillA: "#3a62d0", hillB: "#5a82e8", hillC: "#7a7ae8", path: "#a8c0ff" },
  morning: { grass: "#82dc5a", grassFar: "#aee870", hillA: "#56d29a", hillB: "#a2e66a", hillC: "#ffd27a", path: "#ffe8b4" },
};

// ---- contrast pass (user, 2026-10-26: "characters are not visible") ----
// Backgrounds sit back: soft hazy blues/mints far away, fresh greens near, never big pink/orange/lavender areas behind
// the cast. Characters get a crisper self-coloured line (ol, overrides the Pumpkin one); backgrounds a softer one (olBg).
import { blend as mixHex, ink as deeper } from "../Pumpkin/theme";
// character outline: a darker shade of the fill, strong enough to read on any background (2026-10-27: 0.6 → 0.48, 3 → 3.4 px)
export const ol = (fill: string, w = 3.4) => {
  const n = parseInt(fill.slice(1), 16);
  const lo = Math.min(n >> 16, (n >> 8) & 255, n & 255);
  return { stroke: lo > 215 ? "#9c8670" : deeper(fill, 0.48), strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
};
export const olBg = (fill: string, w = 2) => ({ stroke: deeper(fill, 0.84), strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });
export const BG = {
  skyTop: "#55c2ff",
  skyMid: "#a6e0ff",
  skyLow: "#eaf9ff",
  haze: "#e4f5ff",
  farA: "#86c8f2", // far blue hills (2026-10-27: brighter, the user found the backdrop dull)
  farB: "#7fd9bd", // far mint hills
  midA: "#82d86a",
  midB: "#98e276",
  grass: "#6fcf5a",
  grassDark: "#5bbd4a",
  path: "#fff0c8",
  pathEdge: "#f2d79a",
  woodsBack: "#9cb8ff",
  woodsTrunkFar: "#7f96ee",
  woodsFloor: "#b2ea6e",
  sunPool: "#fff6c0",
};
// push a colour back into the distance (still bright, just lighter and cooler)
export const hazed = (col: string, k = 0.22) => mixHex(col, BG.haze, k);
