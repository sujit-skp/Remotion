import { loadFont } from "@remotion/google-fonts/Baloo2";

export const FONT = loadFont("normal", {
  weights: ["600", "800"],
  subsets: ["devanagari", "latin"],
}).fontFamily;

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
export const ramp = (t: number, a: number, b: number) =>
  clamp01((t - a) / (b - a));
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const ease = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
export const backOut = (x: number) => {
  const c1 = 1.9;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
// 0 → 1 with a springy overshoot, starting at `at`
export const pop = (t: number, at: number, dur = 0.4) =>
  t < at ? 0 : backOut(ramp(t, at, at + dur));
// Fade in over [a,b], out over [c,d]
export const window4 = (
  t: number,
  a: number,
  b: number,
  c: number,
  d: number,
) => ramp(t, a, b) * (1 - ramp(t, c, d));
// A bump 0 → 1 → 0 over [a,b]
export const bump = (t: number, a: number, b: number) =>
  Math.sin(Math.PI * ramp(t, a, b));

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

// ---------- V2: self-coloured outlines ----------
// Each shape is outlined in a deeper shade of its own fill instead of the dark brown OUT.
// Facial features (pupils, mouths, brows) and shapes with no fill keep OUT.
const GRADIENT_BASE: Record<string, string> = {
  "url(#mangoFill)": "#ffb52e",
  "url(#mangoGlow)": "#ffd84d",
  "url(#meadow)": "#6cc24a",
  "url(#hillA)": "#9fd873",
  "url(#bulb)": "#ffd23f",
  "url(#earth)": "#2f7fd8",
  "url(#aura)": "#ffe07a",
  "url(#kailash)": "#8894de",
  "url(#sunGlow)": "#ffd84d",
  "url(#sky)": "#aee0ff",
};

const inkCache = new Map<string, string>();

export const ink = (fill?: string): string => {
  if (!fill || fill === "none") return OUT;
  const hit = inkCache.get(fill);
  if (hit) return hit;
  const hex = GRADIENT_BASE[fill] ?? fill;
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex);
  if (!m) return OUT;
  const full = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1];
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  // RGB → HSL
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  let h = 0;
  let s = 0;
  if (d > 0) {
    s = d / (1 - Math.abs(2 * l - 1));
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  // Near-greys (whites of the eyes, tusks, clouds) get a warm tint instead of a cold grey
  if (s < 0.12) {
    h = 28;
    s = 0.3;
  }
  // Deeper and a little richer
  const l2 = l * 0.55;
  const s2 = Math.min(1, s * 1.12 + (s > 0 ? 0.05 : 0));
  const c = (1 - Math.abs(2 * l2 - 1)) * s2;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const mm = l2 - c / 2;
  const [r1, g1, b1] =
    h < 60
      ? [c, x, 0]
      : h < 120
        ? [x, c, 0]
        : h < 180
          ? [0, c, x]
          : h < 240
            ? [0, x, c]
            : h < 300
              ? [x, 0, c]
              : [c, 0, x];
  const to = (v: number) =>
    Math.round((v + mm) * 255)
      .toString(16)
      .padStart(2, "0");
  const out = `#${to(r1)}${to(g1)}${to(b1)}`;
  inkCache.set(fill, out);
  return out;
};
