// Story 14 (SelfControl) copy of src/Detach/lib — stories never import another story's folder.
// Story 13 (Detach) copy of src/Overthink/lib — stories never import another story's folder.
// Story 12 — neon accents on the BRIGHT sets (user, 2026-11-21: "bring the neon glow on any one prop in each scene like
// story 11 v2 … don't make the video dark … props which can have the neon glow running on the corner"). Ported from
// src/ScamV2/lib/neonFx.tsx: a NeonLine is a glowing tube along a path (halo + coloured tube + thin white core, steady —
// no flicker). Tuned for light walls: deeper neon colours, a bolder tube, a wider halo.
// Round 2 (user, 2026-11-21, after the Part 1 review): no round dot at the head — the moving light is a brighter stretch
// of the tube itself, the SAME width as the line; it moves slowly; ONE lap per scene, then it waits; the next scene lights
// a different prop. So the laps are planned per set (NeonGroup), from the camera (NeonCam, set by SafeShot):
//   · a "scene" starts where the shot opens or the camera moves to a new framing (focus jump > ½ screen, or zoom × 1.5);
//   · in each scene ONE prop that is fully on screen for the whole lap runs one lap (≈ 280 px/s on screen, 6–13 s),
//     preferring a different prop from the scene before; laps never overlap and keep ≥ 3 s apart;
//   · a set inside another set's screen (nested SafeShot) stays steady, so only one light moves at a time;
//   · a lap only runs inside the shot's real on-screen windows (lib/neon-shots.json). Most shots have one camera key at
//     t = 0, so the keys alone can't say when a shot is seen. REGENERATE after any change to which shot plays when
//     (from BazingaReality/): bash "Stories/12 WhatOverthinkingDoesToYourBrain/scripts/neon-scan.sh". A shot missing from the
//     file just glows steadily (no lap) — never wrong, only quieter.
// Timing comes from the film clock (NeonClock, set by mkScene), so a lap never jumps at a part join.
import React, { createContext, useContext, useId } from "react";
import { getInputProps } from "remotion";
import SHOTS from "./neon-shots.json";

/** Neon colours that still read on the story's pastel walls. */
export const NEO = {
  cyan: "#00BFEA",
  pink: "#FF2E88",
  purple: "#9B4DFF",
  green: "#00CC7A",
  orange: "#FF8A1E",
  blue: "#2F6BFF",
  gold: "#FFB800",
} as const;

const W = 1920;
const H = 1080;
const sidOf = (id: string) => id.replace(/[^a-zA-Z0-9]/g, "");

// ------------------------------------------------------------------ clocks
const Clock = createContext<number | null>(null);
/** Gives every neon piece inside it the scene clock (absolute voice seconds). */
export const NeonClock: React.FC<{ readonly now: number; readonly children: React.ReactNode }> = ({ now, children }) => <Clock.Provider value={now}>{children}</Clock.Provider>;

export type CamFn = (t: number) => { readonly z: number; readonly fx: number; readonly fy: number };
type CamCtx = { readonly cam: CamFn; readonly keyTimes: readonly number[]; readonly nested: boolean; readonly shot: string };
const Cam = createContext<CamCtx | null>(null);
/** Stable id of a shot: its world width + camera keys. */
export const shotIdOf = (keys: readonly (readonly number[])[], worldW: number) => {
  const s = `${worldW}|${JSON.stringify(keys)}`;
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
};
const SCAN = Boolean((getInputProps() as { neonScan?: boolean }).neonScan);
/** Set by SafeShot: the shot's camera (world → screen), its key times and id. In scan mode it logs "NEONSHOT t id". */
export const NeonCam: React.FC<{ readonly cam: CamFn; readonly keyTimes: readonly number[]; readonly shot: string; readonly now: number; readonly children: React.ReactNode }> = ({ cam, keyTimes, shot, now, children }) => {
  const outer = useContext(Cam);
  const nested = outer !== null;
  if (SCAN && !nested) console.log(`NEONSHOT ${now.toFixed(3)} ${shot}`);
  return <Cam.Provider value={{ cam, keyTimes, nested, shot }}>{children}</Cam.Provider>;
};
const DATA = SHOTS as unknown as { windows?: Record<string, readonly (readonly [number, number])[]>; laps?: Record<string, readonly (readonly [number, number, string])[]> };
const WINDOWS = DATA.windows ?? {};
const LAPS = DATA.laps ?? {};

// ------------------------------------------------------------------ the tube
const smoothstep = (x: number) => x * x * (3 - 2 * x);

/** Glowing tube along `d` (`w` = tube width in drawing units). `lap` = [start, end] (absolute s): one slow pass of a
 *  bright stretch of the tube itself (same width, square ends) from the path start round to its end. */
export const NeonLine: React.FC<{
  readonly d: string;
  readonly color: string;
  readonly w?: number;
  readonly opacity?: number;
  readonly glow?: number;
  readonly lap?: readonly [number, number] | null;
}> = ({ d, color, w: w0 = 4, opacity = 1, glow = 1, lap }) => {
  const w = w0 * 1.45; // bright walls need a bolder tube than Story 11's dark sets
  const now = useContext(Clock) ?? 0;
  const sid = sidOf(useId());
  if (opacity <= 0.001) return null;
  const k = opacity;
  const big = { x: -6000, y: -6000, width: 16000, height: 16000, filterUnits: "userSpaceOnUse" as const };
  let run: React.ReactNode = null;
  if (lap && now >= lap[0] && now < lap[1]) {
    const u = (now - lap[0]) / (lap[1] - lap[0]);
    const fade = Math.min(1, u / 0.1, (1 - u) / 0.1) * k;
    const LEN = 120; // of 1000: the lit stretch
    const pos = -LEN + smoothstep(u) * (1000 + LEN); // head runs from just before the start to the end
    const N = 24;
    const seg = (from: number, len: number) => ({ pathLength: 1000, strokeDasharray: `${len} ${4000 - len}`, strokeDashoffset: -from });
    run = (
      <g opacity={fade} strokeLinecap="butt">
        <path d={d} stroke={color} strokeWidth={w * 2.2} opacity={0.6} filter={`url(#ns${sid})`} {...seg(pos - LEN, LEN)} />
        {/* stacked layers that all end at the head (no joins → no seams): brightest at the head, fading to the tail */}
        {Array.from({ length: N }, (_, i) => {
          const len = (LEN * (i + 1)) / N;
          return <path key={i} d={d} stroke="#ffffff" strokeWidth={w} opacity={0.09} {...seg(pos - len, len)} />;
        })}
      </g>
    );
  }
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ pointerEvents: "none" }}>
      <defs>
        <filter id={`nb${sid}`} {...big}>
          <feGaussianBlur stdDeviation={w * 1.1} />
        </filter>
        <filter id={`ns${sid}`} {...big}>
          <feGaussianBlur stdDeviation={w * 0.9} />
        </filter>
      </defs>
      <path d={d} stroke={color} strokeWidth={w * 3.2} opacity={0.62 * k * glow} filter={`url(#nb${sid})`} />
      <path d={d} stroke={color} strokeWidth={w} opacity={k} />
      <path d={d} stroke="#ffffff" strokeWidth={w * 0.28} opacity={0.75 * k} />
      {run}
    </g>
  );
};

// ------------------------------------------------------------------ one lap per scene, per set
/** A neon prop of a set: its path, colour, tube width, world box [x0, y0, x1, y1] and path length (world units). */
export type NeonProp = { readonly id: string; readonly d: string; readonly color: string; readonly w?: number; readonly box: readonly [number, number, number, number]; readonly len: number };

export const rectProp = (id: string, x: number, y: number, w: number, h: number, r: number, color: string, tube = 4): NeonProp => ({
  id,
  d: rectPath(x, y, w, h, r),
  color,
  w: tube,
  box: [x, y, x + w, y + h],
  len: 2 * (w + h),
});
export const circleProp = (id: string, cx: number, cy: number, r: number, color: string, tube = 4): NeonProp => ({
  id,
  d: circlePath(cx, cy, r),
  color,
  w: tube,
  box: [cx - r, cy - r, cx + r, cy + r],
  len: 2 * Math.PI * r,
});
export const pathProp = (id: string, d: string, box: readonly [number, number, number, number], len: number, color: string, tube = 4): NeonProp => ({ id, d, color, w: tube, box, len });

const SPEED = 280; // on-screen px per second
const lapDur = (p: NeonProp, z: number) => Math.min(13, Math.max(6, (p.len * z) / SPEED));
const fullyIn = (p: NeonProp, c: ReturnType<CamFn>, m = 24) => {
  const [x0, y0, x1, y1] = p.box;
  const sx0 = (x0 - c.fx) * c.z + W / 2;
  const sx1 = (x1 - c.fx) * c.z + W / 2;
  const sy0 = (y0 - c.fy) * c.z + H / 2;
  const sy1 = (y1 - c.fy) * c.z + H / 2;
  return sx0 >= m && sx1 <= W - m && sy0 >= m && sy1 <= H - m;
};

type Opt = { readonly id: string; readonly t: number; readonly d: number; readonly size: number };
type Scene = { readonly s: number; readonly end: number; readonly opts: readonly Opt[] };
/** Scan mode only: the scenes of one shot (inside its on-screen windows) and, per prop, the start times at which a full
 *  lap would stay fully on screen (every 0.5 s, from 0.8 s into the scene until 2 s before the next scene). */
export const sceneOptions = (cam: CamFn, keyTimes: readonly number[], props: readonly NeonProp[], windows: readonly (readonly [number, number])[]): Scene[] => {
  const times = [...keyTimes].sort((a, b) => a - b);
  const starts: { s: number; end: number }[] = [];
  for (const [a, b] of windows) {
    let ref = cam(a);
    starts.push({ s: a, end: b });
    for (const t of times) {
      if (t <= a + 0.5 || t >= b - 2) continue;
      const c = cam(t);
      const jump = Math.hypot(c.fx - ref.fx, c.fy - ref.fy) * c.z > W / 2;
      const zoom = Math.max(c.z / ref.z, ref.z / c.z) > 1.5;
      if (jump || zoom) {
        starts.push({ s: t, end: b });
        ref = c;
      }
    }
  }
  return starts.map(({ s, end }, i) => {
    const next = Math.min(starts[i + 1]?.s ?? Infinity, end);
    const opts: Opt[] = [];
    for (let t = s + 0.8; t <= next - 2; t += 0.5) {
      const c0 = cam(t);
      for (const p of props) {
        const d = lapDur(p, c0.z);
        if (t + d > end - 0.3) continue;
        if ([0, 0.25, 0.5, 0.75, 1].every((f) => fullyIn(p, cam(t + d * f)))) opts.push({ id: p.id, t: Math.round(t * 100) / 100, d: Math.round(d * 100) / 100, size: Math.round(p.len * c0.z) });
      }
    }
    return { s, end: next, opts };
  });
};

/** All of a set's neon props; at most one runs its single slow lap per scene (laps chosen film-wide by
 *  scripts/neon-scan.sh → neon-shots.json "laps"). Steady when the shot has no laps. */
export const NeonGroup: React.FC<{ readonly props: readonly NeonProp[] }> = ({ props }) => {
  const cam = useContext(Cam);
  const now = useContext(Clock) ?? 0;
  if (SCAN && cam && !cam.nested && WINDOWS[cam.shot]) console.log(`NEONSCENES ${cam.shot} ${JSON.stringify(sceneOptions(cam.cam, cam.keyTimes, props, WINDOWS[cam.shot]))}`);
  const laps = cam && !cam.nested ? (LAPS[cam.shot] ?? []) : [];
  const cur = laps.find(([s, e]) => now >= s && now < e);
  return (
    <g>
      {props.map((p) => (
        <NeonLine key={p.id} d={p.d} color={p.color} w={p.w} lap={cur && cur[2] === p.id ? [cur[0], cur[1]] : null} />
      ))}
    </g>
  );
};

/** Rounded-rect path (clockwise from the top-left corner). */
export const rectPath = (x: number, y: number, w: number, h: number, r = 0) =>
  r <= 0
    ? `M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`
    : `M ${x + r} ${y} L ${x + w - r} ${y} Q ${x + w} ${y} ${x + w} ${y + r} L ${x + w} ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} L ${x + r} ${y + h} Q ${x} ${y + h} ${x} ${y + h - r} L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} Z`;

/** Circle path starting at the top, clockwise. */
export const circlePath = (cx: number, cy: number, r: number) => `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r} Z`;
