// "The Last Drop" — colours and drawing helpers. Easing/timing helpers come from the Red Hen film.
import { ink } from "../GaneshRaceV2/theme";

export type { Pt } from "../RedHen/theme";
export { FONT, FPS, OUT, backOut, blink, bump, clamp01, colorMix, ease, easeIn, easeOut, hold, lerpPt, mix, pop, qbez, ramp, track, track2, window4 } from "../RedHen/theme";
export { ink };

// Thin self-coloured outline: a deeper shade of each fill (the channel's look since the Goose film).
// Spread it on every filled shape:  <path d=… fill={c} {...ol(c)} />
export const LW = 2.6;
const lineOf = (fill: string) => {
  const m = /^#([0-9a-f]{6})$/i.exec(fill);
  if (m) {
    const n = parseInt(m[1], 16);
    const lo = Math.min(n >> 16, (n >> 8) & 255, n & 255);
    if (lo > 215) return "#b8b0c8"; // near-white fills get a soft cool grey (a deeper white tips into lilac)
  }
  return ink(fill);
};
export const ol = (fill: string, w = LW) => ({ stroke: lineOf(fill), strokeWidth: w, strokeLinejoin: "round" as const });
export const FEAT = "#3a2232"; // facial feature lines (brows, closed mouths)

// The film's palette: bright, saturated, kid-friendly. Water is the star — clear aquas and blues everywhere.
export const P = {
  // water
  water: "#38b6ff",
  waterLight: "#9fe0ff",
  waterDeep: "#1f86e0",
  waterHi: "#e6f8ff",
  wally: "#3fb4ff",
  wallyLight: "#a8e4ff",
  wallyDeep: "#1e7fdc",
  // Sunnyville sky + sun
  sky: "#5ccbff",
  skyLight: "#bdeeff",
  sun: "#ffd93d",
  sunRay: "#ffe98a",
  grass: "#6fd36a",
  grassDark: "#4fb84f",
  dryGrass: "#d8c26a",
  // the family (warm light-brown skin, dark brown hair)
  skin: "#e9ad84",
  skinShade: "#d48f66",
  hair: "#4a2a1c",
  hairDark: "#2f1a12",
  cheek: "#ff8a7a",
  mouth: "#7a1f2b",
  tongue: "#ff6f86",
  // Max: orange tee with a blue stripe, navy shorts, red sneakers
  maxTee: "#ff8a1f",
  maxStripe: "#2d9cff",
  maxShorts: "#2f4fa8",
  maxShoe: "#ff3b4f",
  // Emma: purple pinafore over a yellow tee, pink sneakers, yellow bobbles
  emmaDress: "#a05cff",
  emmaTee: "#ffd23f",
  emmaShoe: "#ff6fb1",
  emmaBobble: "#ffe23f",
  // pyjamas
  maxPj: "#3d7bff",
  emmaPj: "#ff8fc7",
  // creatures
  drip: "#a35bdc",
  dripDark: "#7f3fb8",
  monster: "#58d36b",
  monsterDark: "#33a94b",
  duck: "#ffd52e",
  waste: "#7d6a9e",
  wasteDark: "#5a4a7a",
  tinyDrop: "#b47cff",
  // misc
  metal: "#c6d3e3",
  metalDark: "#8fa2ba",
  bucket: "#ff5a5a",
  white: "#ffffff",
  gold: "#ffd23f",
};
