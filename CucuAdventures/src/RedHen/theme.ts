import { interpolateColors } from "remotion";
import { Pt, clamp01, ease, mix, ramp } from "../GaneshRace/theme";

export { FONT, FPS, OUT, backOut, blink, bump, clamp01, ease, easeOut, mix, pop, qbez, ramp, window4 } from "../GaneshRace/theme";
export type { Pt } from "../GaneshRace/theme";

export const K = {
  hen: "#ef4b3f",
  henDark: "#cc3029",
  henBelly: "#ffdcbc",
  comb: "#ff2d55",
  beak: "#ffc21a",
  beakDark: "#f0a000",
  leg: "#ffa62b",
  chick: "#ffd93b",
  chickBelly: "#fff0a0",
  pig: "#ffadbd",
  pigDark: "#f08aa0",
  snout: "#ff8fa6",
  denim: "#4a86e8",
  denimDark: "#3466c4",
  duck: "#fffdf5",
  duckShade: "#ece6d6",
  bill: "#ff9a1f",
  cat: "#ff9d3c",
  catDark: "#e07a1c",
  catBelly: "#ffe4c4",
  owl: "#9a6440",
  owlDark: "#74472a",
  owlBelly: "#e8cda0",
  owlFace: "#f6e4c0",
  scarf: "#3d8bfd",
  pinkBow: "#ff5c9a",
  wheat: "#f5c542",
  wheatDark: "#d99a1e",
  soil: "#8a5a35",
  soilDark: "#6b4226",
  wood: "#b97a45",
  woodDark: "#8b5a2b",
  barn: "#d63a35",
  barnDark: "#a92a26",
  bread: "#e9a03b",
  breadTop: "#c97a22",
  crumb: "#fff1cf",
  white: "#ffffff",
  cheek: "#ff8a80",
  tongue: "#c2334d",
  mouth: "#7a1f2b",
};

export const lerpPt = (a: Pt, b: Pt, u: number): Pt => [mix(a[0], b[0], u), mix(a[1], b[1], u)];
// Smooth 0→1 over [a,b], back to 0 over [c,d]
export const hold = (t: number, a: number, b: number, c: number, d: number) => ease(ramp(t, a, b)) * (1 - ease(ramp(t, c, d)));
export const easeIn = (t: number, a: number, b: number) => ease(ramp(t, a, b));
export const colorMix = (a: string, b: string, u: number) => interpolateColors(clamp01(u), [0, 1], [a, b]);
// Piecewise-linear track through [time, value] keys (eased between keys)
export const track = (t: number, keys: [number, number][]): number => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [ta, a] = keys[i];
    const [tb, b] = keys[i + 1];
    if (t <= tb) return tb - ta < 1e-3 ? b : mix(a, b, ease(ramp(t, ta, tb)));
  }
  return keys[keys.length - 1][1];
};
export const track2 = (t: number, keys: [number, Pt][]): Pt => [track(t, keys.map(([k, p]) => [k, p[0]])), track(t, keys.map(([k, p]) => [k, p[1]]))];
