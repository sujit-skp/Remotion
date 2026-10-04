import React from "react";
import { loadFont } from "@remotion/google-fonts/Baloo2";
import { Easing, interpolate, interpolateColors, random } from "remotion";
import { LINES } from "./timeline";

// Shared helpers for the Meeku story. Scenes work in absolute seconds (t) so they line up with the voiceover.

export const FPS = 30;
export const KID_FONT = loadFont("normal", { weights: ["600", "800"], subsets: ["latin"] }).fontFamily;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const r = (t: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(t, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });
export const lin = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], clamp);
export const back = (t: number, a: number, b: number) => interpolate(t, [a, b], [0, 1], { ...clamp, easing: Easing.out(Easing.back(2.2)) });
export const mix = (p: number, a: string, b: string) => interpolateColors(p, [0, 1], [a, b]);

// Camera: keyframes of zoom s centred on world point (x, y)
export interface Key {
  readonly t: number;
  readonly s: number;
  readonly x: number;
  readonly y: number;
}
export const camAt = (keys: readonly Key[], t: number) => {
  const i = Math.max(0, keys.findIndex((k, j) => j < keys.length - 1 && t < keys[j + 1].t));
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const p = b.t > a.t ? r(t, a.t, b.t) : 1;
  return { s: a.s + (b.s - a.s) * p, x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p };
};
export const Cam: React.FC<{ readonly c: { s: number; x: number; y: number }; readonly children: React.ReactNode }> = ({ c, children }) => (
  <g transform={`translate(960 540) scale(${c.s}) translate(${-c.x} ${-c.y})`}>{children}</g>
);

// Blink: closed for ~0.12 s every few seconds, seeded per character
export const blinkAt = (t: number, seed: string) => {
  const period = 3.1 + random(seed) * 1.4;
  const ph = (t + random(`${seed}o`) * period) % period;
  return ph < 0.12 ? Math.abs(ph / 0.06 - 1) : 1;
};

// Mouth opening (0..1) while a speaker is on a word
export const talkAt = (t: number, speaker: string) => {
  for (const l of LINES) {
    if (l.speaker !== speaker || t < l.start || t > l.end) continue;
    for (const [a, b] of l.words) {
      if (t >= a && t <= b) return 0.35 + 0.65 * Math.abs(Math.sin((t - a) * 17));
    }
  }
  return 0;
};

// Walk cycle phase that only advances while moving
export const walkPhase = (t: number, a: number, b: number, speed = 9) => (Math.min(Math.max(t, a), b) - a) * speed;

export const Heart: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly o?: number; readonly fill?: string }> = ({
  x,
  y,
  s,
  o = 1,
  fill = "#ff5d8f",
}) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    opacity={o}
    fill={fill}
    stroke="#c2185b"
    strokeWidth={3}
    d="M0,12 C-30,-8 -22,-32 -8,-30 C-3,-29 0,-24 0,-20 C0,-24 3,-29 8,-30 C22,-32 30,-8 0,12 Z"
  />
);

// A little burst of hearts rising from (x, y), starting at t0
export const Hearts: React.FC<{ readonly t: number; readonly t0: number; readonly x: number; readonly y: number; readonly n?: number }> = ({
  t,
  t0,
  x,
  y,
  n = 4,
}) => {
  if (t < t0 || t > t0 + 2.2) return null;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const d = t - t0 - i * 0.18;
        if (d < 0) return null;
        const p = d / 1.8;
        const dx = (i % 2 ? 1 : -1) * (30 + i * 22) + Math.sin(d * 5 + i) * 10;
        return <Heart key={i} x={x + dx * Math.min(1, p * 2)} y={y - p * 190} s={(0.7 + 0.25 * (i % 3)) * back(d, 0, 0.3)} o={1 - lin(p, 0.6, 1)} />;
      })}
    </g>
  );
};

export const Cloud: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150,0 C-150,-40 -110,-55 -80,-40 C-70,-90 0,-100 20,-55 C40,-80 100,-70 100,-30 C140,-35 160,0 140,0 Z" fill="#ffffff" />
    <path d="M-150,0 L140,0 C130,10 -140,10 -150,0 Z" fill="#d9eef3" />
    <path d="M-120,-5 C-60,-14 60,-14 130,-5 L140,0 L-150,0 Z" fill="#e6f4f7" />
  </g>
);

// Screen-space rain streaks
export const Rain: React.FC<{ readonly t: number; readonly o: number }> = ({ t, o }) => {
  if (o <= 0) return null;
  return (
    <g opacity={o} stroke="#ffffff" strokeLinecap="round">
      {Array.from({ length: 130 }, (_, i) => {
        const sp = 1500 + random(`rs${i}`) * 700;
        const y = ((random(`ry${i}`) * 1300 + t * sp) % 1300) - 150;
        const x = random(`rx${i}`) * 2100 - 90 - y * 0.18;
        const len = 30 + random(`rl${i}`) * 40;
        return <line key={i} x1={x} y1={y} x2={x - len * 0.18} y2={y + len} strokeWidth={2 + random(`rw${i}`) * 1.5} opacity={0.35 + random(`ro${i}`) * 0.4} />;
      })}
    </g>
  );
};

// Iris wipe radius for a scene shown from a to b (screen space)
export const irisR = (t: number, a: number, b: number, d = 0.45) => {
  const full = 1300;
  const inR = a <= 0 ? full : lin(t, a, a + d, 0, full);
  const outR = lin(t, b - d, b, full, 0);
  return Math.min(inR, outR);
};
