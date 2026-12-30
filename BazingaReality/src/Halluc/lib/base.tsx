// Story 18.3 (from 18.2) — pieces every set of this film uses: room shell, bed with a sleeper, live traces, caption rows, framed Flow
// stills with their neon, small icons, and the tall-world gateway.
import React from "react";
import { Pill } from "./actui";
import { INK, O, PAL } from "./cast";
import { T } from "./common";
import { FlowPic } from "./flowpic";
import { clamp01, ease, pop } from "./kit";
import { rectProp } from "./neon";
import { L } from "./qa";
import { Portal } from "./transitions";
import { CamKey, safeCam } from "./view";

export const FEET = 905;
export type Fr = { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
export type Now = { readonly now: number };
/** pop in at t, fade out at hide */
export const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
export const vis = (now: number, a: number, b = 1e9, f = 0.4) => ease(now, a, a + f) * (1 - ease(now, b, b + f));

export type Cap = readonly [from: number, to: number, t: string, fill?: string, x?: number, size?: number];
/** Bottom labels: each row shows between its two times. */
export const Caps: React.FC<Now & { readonly rows: readonly Cap[] }> = ({ now, rows }) => (
  <>
    {rows.map(([a, b, t, fill, x, size]) => (
      <Pill key={`${t}${a}`} x={x ?? 960} y={986} t={t} p={box(now, a, b - 0.35)} size={size ?? 42} fill={fill} />
    ))}
  </>
);
export const C_GOOD = "#d8f5e6";
export const C_WARN = "#ffd9d2";
export const C_KEY = "#fff2a8";

export const Room: React.FC<{ readonly w: number; readonly wall: string; readonly floor: string; readonly line?: string }> = ({ w, wall, floor, line = "#00000022" }) => (
  <L kind="bg">
    <rect x={-100} y={-100} width={w + 200} height={FEET + 100} fill={wall} />
    <rect x={-100} y={FEET} width={w + 200} height={300} fill={floor} />
    {Array.from({ length: Math.ceil(w / 230) + 2 }, (_, i) => (
      <path key={i} d={`M ${-100 + i * 230} ${FEET} L ${-150 + i * 230} 1180`} stroke={line} strokeWidth={3} />
    ))}
    <rect x={-100} y={FEET - 24} width={w + 200} height={24} fill="#fffaf0" stroke={INK} strokeWidth={2.2} />
  </L>
);

/** Flow still in a white frame (centre + size). */
export const Fl: React.FC<Now & { readonly n: number; readonly f: Fr; readonly p?: number }> = ({ now, n, f, p = 1 }) => <L kind="props"><FlowPic n={n} now={now} at={0} p={p} clip={false} shape={{ kind: "rect", ...f, rx: 12 }} /></L>;
export const frNeon = (id: string, f: Fr, c: string) => rectProp(id, f.x - f.w / 2 - 28, f.y - f.h / 2 - 28, f.w + 56, f.h + 56, 22, c);
export const frRect = (f: Fr) => ({ x: f.x - f.w / 2, y: f.y - f.h / 2, w: f.w, h: f.h });

/** Gateway rect (top-left + size) seen through a camera, for worlds of any height. */
export const tallGate = (keys: readonly CamKey[], t: number, w: number, h: number, r: Fr): Portal => {
  const c = safeCam(t, keys, w, h);
  return { kind: "rect", x: (r.x - c.fx) * c.z + 960, y: (r.y - c.fy) * c.z + 540, w: r.w * c.z, h: r.h * c.z, rx: 6 };
};

/** Closed eye with the eyeball moving under the lid (e = −1 left … 1 right); half-width w. `open` = awake. */
export const Lid: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly e: number; readonly open?: boolean }> = ({ x, y, w, e, open }) => (
  <g {...O}>
    <ellipse cx={x} cy={y} rx={w} ry={w * 0.63} fill={open ? "#ffffff" : "#fff1e9"} stroke={open ? INK : "none"} strokeWidth={w * 0.06} />
    {open ? <circle cx={x} cy={y} r={w * 0.24} fill={INK} stroke="none" /> : (
      <>
        <ellipse cx={x + e * w * 0.42} cy={y - w * 0.02} rx={w * 0.45} ry={w * 0.5} fill="#ffd3bf" stroke="none" />
        <path d={`M ${x - w * 0.86} ${y - w * 0.34} Q ${x} ${y - w * 0.92} ${x + w * 0.86} ${y - w * 0.34}`} fill="none" stroke="#dba78e" strokeWidth={w * 0.05} />
        <path d={`M ${x - w} ${y + w * 0.02} Q ${x} ${y + w * 0.9} ${x + w} ${y + w * 0.02}`} fill="none" strokeWidth={w * 0.1} />
        {[-0.62, -0.24, 0.24, 0.62].map((d) => <path key={d} d={`M ${x + d * w} ${y + w * (0.47 - Math.abs(d) * 0.22)} l ${d * w * 0.16} ${w * 0.22}`} strokeWidth={w * 0.06} />)}
      </>
    )}
  </g>
);

export const Door: React.FC<{ readonly x: number; readonly top: number; readonly w?: number; readonly c: string; readonly t: string; readonly feet?: number; readonly open?: number }> = ({ x, top, w = 220, c, t, feet = FEET, open = 0 }) => (
  <g {...O} strokeWidth={2.6}>
    <rect x={x - w / 2 - 18} y={top - 18} width={w + 36} height={feet - top + 18} rx={10} fill="#fffaf0" />
    <rect x={x - w / 2} y={top} width={w} height={feet - top} rx={6} fill={c} />
    {open > 0.01 && <rect x={x - w / 2} y={top} width={w} height={feet - top} rx={6} fill="#2a2350" opacity={open} stroke="none" />}
    <circle cx={x} cy={top + 92} r={52} fill="#ffffff" />
    <T x={x} y={top + 114} t={t} size={64} c={PAL.navy} />
    <circle cx={x + w / 2 - 30} cy={top + (feet - top) * 0.6} r={12} fill={PAL.mustard} />
  </g>
);

// ------------------------------------------------------------------ bed
/** Mattress top of the big bed (a lying CAST_S figure on it has its head centre at y ≈ 634). */
export const BED_TOP = 719;
export const Bed: React.FC<{ readonly x: number; readonly top?: number; readonly feet?: number; readonly c?: string; readonly narrow?: boolean }> = ({ x, top = BED_TOP, feet = FEET, c = "#c98b5c", narrow }) => (
  <L kind="props">
    <g {...O} strokeWidth={2.8}>
      <rect x={x - 486} y={top - (narrow ? 70 : 210)} width={34} height={feet - top + (narrow ? 70 : 210)} rx={12} fill={c} />
      <rect x={x + 330} y={top - 20} width={28} height={feet - top + 20} rx={10} fill={c} />
      <rect x={x - 456} y={top + 54} width={790} height={48} rx={8} fill={c} />
      <rect x={x - 456} y={top} width={790} height={60} rx={18} fill="#ffffff" />
      <path d={`M ${x - 448} ${top + 4} Q ${x - 462} ${top - 92} ${x - 400} ${top - 96} Q ${x - 300} ${top - 60} ${x - 214} ${top - 40} Q ${x - 190} ${top + 2} ${x - 226} ${top + 6} Z`} fill="#eaf1ff" />
    </g>
  </L>
);
/** Quilt over a lying figure from the chest down; breathes slowly. */
export const Quilt: React.FC<Now & { readonly x: number; readonly top?: number; readonly c?: string; readonly c2?: string }> = ({ now, x, top = BED_TOP, c = "#8f9bff", c2 = "#b9c1ff" }) => {
  const b = 5 * Math.sin(now * 1.4);
  return (
    <L kind="props">
      <g {...O} strokeWidth={2.8}>
        <path d={`M ${x - 150} ${top + 62} L ${x - 150} ${top - 140 - b} Q ${x - 140} ${top - 198 - b} ${x - 70} ${top - 200 - b} Q ${x + 90} ${top - 212 - b} ${x + 250} ${top - 206} Q ${x + 332} ${top - 196} ${x + 332} ${top - 40} L ${x + 330} ${top + 62} Z`} fill={c} />
        <path d={`M ${x - 150} ${top + 62} L ${x - 150} ${top - 140 - b} Q ${x - 140} ${top - 197 - b} ${x - 92} ${top - 200 - b} Q ${x - 104} ${top - 60} ${x - 96} ${top + 62} Z`} fill={c2} />
      </g>
    </L>
  );
};

// ------------------------------------------------------------------ live traces
/** One scrolling trace; `f(t)` is −1…1. */
export const Trace: React.FC<Now & { readonly x: number; readonly y: number; readonly w: number; readonly a: number; readonly c: string; readonly f: (t: number) => number; readonly span?: number; readonly sw?: number }> = ({ now, x, y, w, a, c, f, span = 4, sw = 4 }) => {
  const n = 160;
  const d = Array.from({ length: n + 1 }, (_, i) => `${i ? "L" : "M"} ${(x + (w * i) / n).toFixed(1)} ${(y - a * f(now - span * (1 - i / n))).toFixed(1)}`).join(" ");
  return <path d={d} fill="none" stroke={c} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />;
};
/** fast, small, busy waves (awake or REM) */
export const fastWave = (t: number) => 0.45 * Math.sin(t * 31) + 0.3 * Math.sin(t * 47 + 1) + 0.25 * Math.sin(t * 19 + 2);
/** big slow waves (deep sleep) */
export const slowWave = (t: number) => 0.8 * Math.sin(t * 5.2) + 0.2 * Math.sin(t * 13 + 1);
/** bursts of quick eye movements */
export const remEyes = (t: number) => (Math.sin(t * 1.1) > 0.1 ? Math.tanh(3 * Math.sin(t * 7.3)) * Math.abs(Math.sin(t * 2.3)) : 0.05 * Math.sin(t * 9));
export const flat = (t: number) => 0.04 * Math.sin(t * 23);

/** A dark monitor with labelled rows of traces (top-left x, y). */
export const Monitor: React.FC<Now & { readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly rows: readonly { readonly t: string; readonly c: string; readonly f: (t: number) => number }[]; readonly lw?: number }> = ({ now, x, y, w, h, rows, lw = 170 }) => (
  <L kind="props">
    <rect x={x} y={y} width={w} height={h} rx={22} fill="#f4f7ff" {...O} strokeWidth={2.8} />
    <rect x={x + 16} y={y + 16} width={w - 32} height={h - 32} rx={12} fill="#232a5c" {...O} strokeWidth={2.2} />
    {rows.map((r, i) => {
      const rh = (h - 44) / rows.length;
      const cy = y + 22 + rh * (i + 0.5);
      return (
        <g key={r.t}>
          <T x={x + 36} y={cy + 11} t={r.t} size={31} c={r.c} anchor="start" />
          <Trace now={now} x={x + lw} y={cy} w={w - lw - 40} a={rh * 0.36} c={r.c} f={r.f} />
        </g>
      );
    })}
  </L>
);

// ------------------------------------------------------------------ small icons (centre x, y; p = pop)
type Ic = { readonly x: number; readonly y: number; readonly p: number; readonly s?: number };
export const Icon: React.FC<Ic & { readonly children: React.ReactNode }> = ({ x, y, p, s = 1, children }) =>
  p > 0.01 ? (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p) * s})`} opacity={Math.min(1, p * 1.5)} {...O} strokeWidth={2.8}>{children}</g>
    </L>
  ) : null;
export const Padlock: React.FC<Ic> = (q) => (
  <Icon {...q}>
    <path d="M -24 -8 L -24 -34 A 24 24 0 0 1 24 -34 L 24 -8" fill="none" strokeWidth={13} />
    <path d="M -24 -8 L -24 -34 A 24 24 0 0 1 24 -34 L 24 -8" fill="none" stroke="#c0c7d4" strokeWidth={8} />
    <rect x={-38} y={-12} width={76} height={62} rx={12} fill="#ffc72e" />
    <circle cy={14} r={8} fill={INK} /><path d="M 0 16 L 0 30" strokeWidth={6} />
  </Icon>
);
export const Bubble: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly tx: number; readonly ty: number; readonly size?: number; readonly fill?: string }> = ({ x, y, t, p, tx, ty, size = 40, fill = PAL.paper }) => {
  if (p <= 0.01) return null;
  const ls = t.split("|");
  const w = Math.max(...ls.map((l) => l.length)) * size * 0.6 + 70;
  const h = ls.length * size * 1.24 + 36;
  const bx = Math.max(-w / 2 + 46, Math.min(w / 2 - 46, tx - x));
  const s = ty > y ? 1 : -1;
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)})`} opacity={Math.min(1, p * 1.5)} {...O} strokeWidth={2.6}>
        <path d={`M ${bx - 22} ${s * (h / 2 - 4)} L ${tx - x} ${ty - y} L ${bx + 20} ${s * (h / 2 - 4)} Z`} fill={fill} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill={fill} />
        <path d={`M ${bx - 19} ${s * (h / 2 - 1.5)} L ${bx + 17} ${s * (h / 2 - 1.5)}`} stroke={fill} strokeWidth={6} />
        {ls.map((l, i) => <T key={l} x={0} y={-h / 2 + 18 + size * (0.96 + i * 1.24)} t={l} size={size} />)}
      </g>
    </L>
  );
};
/** ✗ / ✓ disc */
export const Tick: React.FC<Ic & { readonly ok?: boolean }> = ({ ok, ...q }) => (
  <Icon {...q}>
    <circle r={38} fill={ok ? PAL.good : PAL.bad} />
    <path d={ok ? "M -17 1 L -4 15 L 19 -14" : "M -14 -14 L 14 14 M 14 -14 L -14 14"} fill="none" stroke="#ffffff" strokeWidth={8} />
  </Icon>
);
/** seven falling-block shapes made of plain squares (n = shape), centre x, y, cell size c */
const SHAPES: readonly (readonly (readonly [number, number])[])[] = [
  [[-1.5, 0], [-0.5, 0], [0.5, 0], [1.5, 0]], [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]], [[-1, 0.5], [0, 0.5], [1, 0.5], [0, -0.5]],
  [[-1, -0.5], [0, -0.5], [0, 0.5], [1, 0.5]], [[-1, 0.5], [0, 0.5], [0, -0.5], [1, -0.5]], [[-1, -0.5], [-1, 0.5], [0, 0.5], [1, 0.5]], [[1, -0.5], [-1, 0.5], [0, 0.5], [1, 0.5]],
];
const SHAPE_C = ["#35c5e8", "#ffd23f", "#b57bee", "#ff6b6b", "#5fd08a", "#5b8def", "#ff9f45"] as const;
export const Block: React.FC<{ readonly n: number; readonly x: number; readonly y: number; readonly c: number; readonly rot?: number; readonly o?: number }> = ({ n, x, y, c, rot = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o} {...O} strokeWidth={2.2}>
    {SHAPES[n % 7].map(([a, b]) => <rect key={`${a}${b}`} x={(a - 0.5) * c} y={(b - 0.5) * c} width={c} height={c} rx={c * 0.14} fill={SHAPE_C[n % 7]} />)}
  </g>
);
