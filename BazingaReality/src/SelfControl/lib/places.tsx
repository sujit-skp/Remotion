// Story 14 (SelfControl) copy of src/Detach/lib — stories never import another story's folder.
// Story 13 (Detach) copy of src/Overthink/lib — stories never import another story's folder.
// Story 12 (Overthink) copy of src/NoSleep/lib — stories never import another story's folder.
// Story 10 sets ("own setup"): drawn for this story only, Story 03 style — a few WIDE worlds the camera glides through
// (SafeShot from ./view, world widths below). Rules: 2–4 props per beat, thin black outlines (~2 px), bright colours
// (even night scenes stay light/mid-toned so the host shows), every <text> stroke="none". Each set draws its world and
// renders `children` on top. Feet on y = FEET. Building blocks copied from Story 09 (src/Isolation/lib/places.tsx).
import React from "react";
import { PAL } from "../../core";
import { Txt } from "./ui";

export { Cam04, Stage04 } from "../../core";
export const FEET = 905;
type Kids = { readonly children?: React.ReactNode };
const INK = PAL.ink;
export const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ---------------------------------------------------------------- building blocks
export const Wall: React.FC<{ readonly x?: number; readonly w?: number; readonly c: string; readonly y?: number }> = ({ x = 0, w = 1920, c, y = 780 }) => (
  <rect x={x - 1} y={-80} width={w + 2} height={y + 80} fill={c} stroke="none" />
);
export const Floor: React.FC<{ readonly x?: number; readonly w?: number; readonly y?: number; readonly c: string }> = ({ x = 0, w = 1920, y = 780, c }) => (
  <>
    <rect x={x - 1} y={y} width={w + 2} height={1160 - y} fill={c} stroke="none" />
    <path d={`M ${x} ${y} L ${x + w} ${y}`} {...O} />
  </>
);
/** A divider between two rooms of a wide set. */
export const Divider: React.FC<{ readonly x: number; readonly c?: string; readonly top?: number }> = ({ x, c = "#e9dcc4", top = -80 }) => (
  <rect x={x - 22} y={top} width={44} height={862 - top - 80} fill={c} {...O} />
);
export const Window: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly h?: number; readonly sky?: string; readonly frame?: string; readonly children?: React.ReactNode }> = ({
  x,
  y,
  w = 260,
  h = 300,
  sky = PAL.skyLight,
  frame = PAL.paper,
  children,
}) => (
  <g>
    <rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} rx={8} fill={frame} {...O} />
    <rect x={x} y={y} width={w} height={h} fill={sky} {...O} />
    {children}
    <path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h / 2} L ${x + w} ${y + h / 2}`} stroke={frame} strokeWidth={10} />
    <path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h / 2} L ${x + w} ${y + h / 2}`} {...O} strokeWidth={1.4} fill="none" />
  </g>
);
export const Sign: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly c?: string; readonly size?: number }> = ({ x, y, t, c = PAL.paper, size = 30 }) => {
  const w = t.length * size * 0.62 + 40;
  return (
    <g>
      <rect x={x - w / 2} y={y - size} width={w} height={size * 1.7} rx={10} fill={c} {...O} />
      <Txt x={x} y={y + size * 0.25} t={t} size={size} />
    </g>
  );
};

// ---------------------------------------------------------------- furniture + props (copied from Story 08 where marked)
export const Table: React.FC<{ readonly x: number; readonly top: number; readonly w?: number; readonly c?: string; readonly feet?: number }> = ({ x, top, w = 420, c = PAL.wood, feet = FEET }) => (
  <g {...O}>
    <rect x={x - w / 2 + 24} y={top + 18} width={18} height={feet - top - 18} fill={PAL.woodDark} />
    <rect x={x + w / 2 - 42} y={top + 18} width={18} height={feet - top - 18} fill={PAL.woodDark} />
    <rect x={x - w / 2} y={top} width={w} height={22} rx={6} fill={c} />
  </g>
);
export const Chair: React.FC<{ readonly x: number; readonly facing?: 1 | -1; readonly c?: string; readonly feet?: number }> = ({ x, facing = 1, c = PAL.woodDark, feet = FEET }) => (
  <g {...O} transform={`translate(${x} ${feet - FEET}) scale(${facing} 1)`}>
    <rect x={-60} y={FEET - 300} width={20} height={300} fill={c} />
    <rect x={-60} y={FEET - 110} width={130} height={18} fill={c} />
    <rect x={52} y={FEET - 92} width={16} height={92} fill={c} />
  </g>
);
/** Ceiling bulb on a cord (Story 08). */
export const Bulb: React.FC<{ readonly x: number; readonly y?: number; readonly top?: number; readonly on?: number }> = ({ x, y = 300, top = -80, on = 1 }) => (
  <g {...O}>
    <path d={`M ${x} ${top} L ${x} ${y - 40}`} />
    <rect x={x - 14} y={y - 44} width={28} height={20} rx={4} fill="#8d949c" />
    {on > 0 && <circle cx={x} cy={y} r={70} fill="#fff3b0" opacity={0.45 * on} stroke="none" />}
    <circle cx={x} cy={y} r={26} fill={on > 0.5 ? "#ffe58a" : "#d9d2b8"} />
  </g>
);
/** Phone (modern), centre at x, y (Story 08). */
export const Phone: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly glow?: boolean }> = ({ x, y, s = 1, rot = 0, glow = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O}>
    <rect x={-16} y={-28} width={32} height={56} rx={6} fill={PAL.navy} />
    <rect x={-12} y={-23} width={24} height={44} rx={3} fill={glow ? PAL.skyLight : "#2d2f45"} />
  </g>
);
/** 1960s field telephone (wooden box + crank + handset), base at (x, y). */
export const FieldPhone: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <rect x={-46} y={-70} width={92} height={70} rx={6} fill={PAL.wood} />
    <circle cx={30} cy={-36} r={8} fill="#5c6672" />
    <path d="M 38 -36 L 54 -30 L 54 -18" strokeWidth={4} />
    <path d="M -44 -82 Q 0 -100 44 -82" strokeWidth={10} stroke={INK} />
    <path d="M -44 -82 Q 0 -100 44 -82" strokeWidth={6} stroke="#2d2f45" />
  </g>
);
export const Desk: React.FC<{ readonly x: number; readonly w?: number; readonly top?: number; readonly c?: string; readonly feet?: number }> = ({ x, w = 520, top = FEET - 300, c = "#e7ddcc", feet = FEET }) => (
  <g {...O}>
    <rect x={x - w / 2} y={top} width={w} height={26} rx={6} fill={c} />
    <rect x={x - w / 2 + 20} y={top + 26} width={22} height={feet - top - 26} fill="#9aa3ad" />
    <rect x={x + w / 2 - 42} y={top + 26} width={22} height={feet - top - 26} fill="#9aa3ad" />
  </g>
);
/** Plain bed / cot, side view (feet at y). */
export const Bed: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly sheet?: string; readonly frame?: string; readonly head?: boolean }> = ({
  x,
  y,
  w = 760,
  sheet = "#5b7fb8",
  frame = PAL.woodDark,
  head = true,
}) => (
  <g {...O}>
    {head && <rect x={x - w / 2} y={y - 260} width={36} height={260} rx={8} fill={frame} />}
    <rect x={x - w / 2} y={y - 150} width={w} height={110} rx={10} fill={PAL.paper} />
    <rect x={x - w / 2 + 36} y={y - 168} width={w - 36} height={60} rx={18} fill={sheet} />
    <rect x={x - w / 2} y={y - 40} width={24} height={40} fill={frame} />
    <rect x={x + w / 2 - 24} y={y - 40} width={24} height={40} fill={frame} />
  </g>
);
export const Tree: React.FC<{ readonly x: number; readonly s?: number; readonly c?: string; readonly feet?: number }> = ({ x, s = 1, c = "#6fb07f", feet = FEET }) => (
  <g transform={`translate(${x} ${feet}) scale(${s})`} {...O}>
    <path d="M -18 0 L -12 -260 L 12 -260 L 18 0 Z" fill={PAL.woodDark} />
    <circle cx={0} cy={-360} r={140} fill={c} />
    <circle cx={-110} cy={-280} r={90} fill={c} />
    <circle cx={110} cy={-290} r={96} fill={c} />
  </g>
);
/** Screen on a stand (centre-bottom at x, y). `children` draws on the screen (local 0..w × 0..h). (Story 08) */
export const Monitor: React.FC<Kids & { readonly x: number; readonly y: number; readonly w?: number; readonly h?: number; readonly screen?: string }> = ({ x, y, w = 360, h = 230, screen = "#1f2b3a", children }) => (
  <g>
    <g {...O}>
      <rect x={x - 14} y={y - 70} width={28} height={70} fill="#9aa3ad" />
      <rect x={x - 70} y={y - 10} width={140} height={14} rx={6} fill="#9aa3ad" />
      <rect x={x - w / 2 - 14} y={y - 70 - h - 28} width={w + 28} height={h + 28} rx={14} fill="#5c6672" />
      <rect x={x - w / 2} y={y - 70 - h - 14} width={w} height={h} rx={6} fill={screen} />
    </g>
    <g transform={`translate(${x - w / 2} ${y - 70 - h - 14})`}>{children}</g>
  </g>
);
/** A wavy brain-wave / scope trace (local 0..w × 0..h). `speed` = waves across the width (fast alpha vs slow). */
export const Wave: React.FC<{ readonly w: number; readonly h: number; readonly waves?: number; readonly amp?: number; readonly c?: string; readonly phase?: number }> = ({ w, h, waves = 10, amp = 0.3, c = "#7fe0b0", phase = 0 }) => {
  const pts: string[] = [];
  for (let k = 0; k <= 120; k++) {
    const u = k / 120;
    pts.push(`${(u * (w - 30) + 15).toFixed(1)} ${(h / 2 + Math.sin(u * waves * 2 * Math.PI + phase) * amp * h).toFixed(1)}`);
  }
  return <path d={`M ${pts.join(" L ")}`} fill="none" stroke={c} strokeWidth={4} strokeLinejoin="round" />;
};
/** Wall clock (round), centre at (x, y). `text` replaces the hands with a readout (e.g. "24 h"). */
export const WallClock: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly h?: number; readonly m?: number; readonly face?: string }> = ({ x, y, r = 60, h = 10, m = 10, face = PAL.paper }) => {
  const ha = ((h % 12) / 12 + m / 720) * 2 * Math.PI;
  const ma = (m / 60) * 2 * Math.PI;
  return (
    <g {...O}>
      <circle cx={x} cy={y} r={r} fill={face} strokeWidth={4} />
      <path d={`M ${x} ${y} L ${x + Math.sin(ha) * r * 0.5} ${y - Math.cos(ha) * r * 0.5}`} strokeWidth={5} />
      <path d={`M ${x} ${y} L ${x + Math.sin(ma) * r * 0.78} ${y - Math.cos(ma) * r * 0.78}`} strokeWidth={3} />
      <circle cx={x} cy={y} r={4} fill={INK} />
    </g>
  );
};
/** Small shelf of coloured book spines (base at x, y). */
export const Books: React.FC<{ readonly x: number; readonly y: number; readonly n?: number }> = ({ x, y, n = 9 }) => {
  const cols = [PAL.coral, PAL.mustard, PAL.blue, PAL.sage, PAL.plum, PAL.orange, PAL.teal];
  return (
    <g {...O}>
      {Array.from({ length: n }, (_, k) => (
        <rect key={k} x={x + k * 24} y={y - 70 - ((k * 37) % 3) * 8} width={20} height={70 + ((k * 37) % 3) * 8} fill={cols[k % cols.length]} />
      ))}
      <rect x={x - 10} y={y} width={n * 24 + 16} height={14} fill={PAL.wood} />
    </g>
  );
};
