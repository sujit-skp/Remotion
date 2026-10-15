// Colours and helpers for "Toby the Little Pumpkin Who Saved Halloween". Easing and timing helpers come from the Red Hen film.
export type { Pt } from "../RedHen/theme";
export { FPS, backOut, blink, bump, clamp01, colorMix, ease, easeIn, easeOut, hold, mix, pop, ramp, track, window4 } from "../RedHen/theme";
import { loadFont } from "@remotion/google-fonts/Baloo2";

export const TITLE_FONT = loadFont("normal", { weights: ["700", "800"], subsets: ["latin"] }).fontFamily;

export const P = {
  // pumpkins
  toby: "#ff9b2f",
  bella: "#ff7b1c",
  roundy: "#ffb52e",
  pear: "#ff8f3a",
  patchA: "#ff8a24",
  patchB: "#ffa23a",
  stem: "#7a9a3a",
  leaf: "#4cc35a",
  leafDark: "#2f9a45",
  vine: "#5fbf4a",
  glow: "#ffe25a",
  glowHi: "#fff6b8",
  glowCore: "#ffc21a",
  // faces
  eye: "#2a1a3a",
  eyeHi: "#ffffff",
  cheek: "#ff6f7d",
  mouth: "#6e1d36",
  tongue: "#ff5d7a",
  // Flicker the firefly
  fly: "#5a6ee8",
  flyHead: "#6f84ff",
  flyBulb: "#d8ff4a",
  flyWing: "#dff6ff",
  // the Mayor
  skin: "#f7c49b",
  hat: "#7b3fd0",
  hatBand: "#ff8a1f",
  coat: "#8f4fe0",
  coatDark: "#6d33b8",
  stache: "#ff8a1f",
  gold: "#ffcf2e",
  shoe: "#e8334a",
  trouser: "#3e4fb8",
  // Tickles the tree
  bark: "#a8673a",
  barkDark: "#7f4a26",
  treeLeafA: "#ff9a1f",
  treeLeafB: "#ffcb2b",
  treeLeafC: "#ff5f3a",
  // hedgehogs
  spine: "#8a5a3c",
  spineTip: "#c78b5c",
  hogFace: "#f3cfa2",
  nose: "#ff6f8f",
  // Goldie the star
  star: "#ffd21f",
  starDim: "#f3e7a6",
  // village + world
  roofA: "#e8475a",
  roofB: "#4a7de0",
  roofC: "#9b5be0",
  wallA: "#ffe9b8",
  wallB: "#b9f0e0",
  wallC: "#ffd0dc",
  wallD: "#cfe2ff",
  door: "#8a4f2c",
  window: "#ffe58a",
  wood: "#c4874e",
  woodDark: "#93603a",
  stone: "#c9c3e6",
  grass: "#8ed65a",
  grassDark: "#62b84a",
  path: "#f2c98a",
  water: "#54c8f0",
  bell: "#d8dcef",
  bellDark: "#a9aed0",
  rope: "#d9a35a",
  white: "#ffffff",
  ink: "#3a2147",
};

// Sky palettes: [top, middle, horizon]
export const SKY = {
  day: ["#4fb6ff", "#8fd3ff", "#ffe2b0"],
  afternoon: ["#5aa9ff", "#a7c8ff", "#ffc9a0"],
  dusk: ["#6b3fc9", "#c24fb0", "#ff9a5a"],
  night: ["#3a2a8f", "#5b3fb8", "#8a5cd6"],
  deep: ["#2c2580", "#463aa8", "#6f52c8"],
} as const;
export type SkyName = keyof typeof SKY;

// A deeper shade of a colour, for thin self-coloured outlines
export const ink = (hex: string, k = 0.68) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.round(v * k).toString(16).padStart(2, "0");
  return `#${c(n >> 16)}${c((n >> 8) & 255)}${c(n & 255)}`;
};
export const LW = 2.6;
// Thin outline in a deeper shade of the fill; near-white fills get a soft warm grey
export const ol = (fill: string, w = LW) => {
  const n = parseInt(fill.slice(1), 16);
  const lo = Math.min(n >> 16, (n >> 8) & 255, n & 255);
  return { stroke: lo > 215 ? "#c4b09e" : ink(fill), strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
};
// Blend two hex colours
export const blend = (a: string, b: string, u: number) => {
  const x = parseInt(a.slice(1), 16);
  const y = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((x >> s) & 255) * (1 - u) + ((y >> s) & 255) * u);
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, "0")).join("")}`;
};
