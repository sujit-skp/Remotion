import { loadFont } from "@remotion/google-fonts/Baloo2";

export const FONT = loadFont("normal", { weights: ["600", "800"], subsets: ["devanagari", "latin"] }).fontFamily;

export const FPS = 30;
export const DURATION = 30 * FPS;

// Outline colour shared by every character (soft brown instead of black keeps it friendly)
export const OUT = "#3b2417";

export const C = {
  ganeshSkin: "#f7a072",
  ganeshShade: "#e5845a",
  ganeshEar: "#ffc3a8",
  shivaSkin: "#74a4ee",
  shivaShade: "#5a88d6",
  parvatiSkin: "#f9c9a0",
  parvatiShade: "#eeb080",
  kartikSkin: "#f2b27c",
  gold: "#f7c948",
  goldDark: "#d99a1e",
  red: "#e8304f",
  redDark: "#b81f3b",
  yellow: "#ffd23f",
  hair: "#2b1b14",
  white: "#ffffff",
  pink: "#ff8fb3",
};

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const ramp = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
export const backOut = (x: number) => {
  const c1 = 1.9;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
// 0 → 1 with a springy overshoot, starting at `at`
export const pop = (t: number, at: number, dur = 0.4) => (t < at ? 0 : backOut(ramp(t, at, at + dur)));
// Fade in over [a,b], out over [c,d]
export const window4 = (t: number, a: number, b: number, c: number, d: number) => ramp(t, a, b) * (1 - ramp(t, c, d));
// A bump 0 → 1 → 0 over [a,b]
export const bump = (t: number, a: number, b: number) => Math.sin(Math.PI * ramp(t, a, b));

// Deterministic blink: returns 1 (open) → 0 (closed) for ~0.14 s every few seconds
export const blink = (t: number, seed: number) => {
  const period = 3.1 + (seed % 5) * 0.37;
  const ph = (t + seed * 0.71) % period;
  return ph < 0.14 ? Math.abs(Math.cos((ph / 0.14) * Math.PI)) : 1;
};

export type Pt = [number, number];
export const qbez = (a: Pt, b: Pt, c: Pt, u: number): Pt => [
  (1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * b[0] + u * u * c[0],
  (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * b[1] + u * u * c[1],
];
