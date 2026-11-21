// Story 09 sets ("own setup"): drawn for this story only, Story 03 style — a few WIDE worlds the camera glides through
// (SafeShot from ./view, world width/height below) plus small calm sets (1920 × 1080). Rules: 2–4 props per beat, thin
// black outlines (~2 px), bright colours even underground (lamp glow, ice blues), every <text> stroke="none".
// Each set draws its world and renders `children` on top. Feet on y = FEET unless the set says otherwise.
import React from "react";
import { useCurrentFrame } from "remotion";
import { HAND_FONT } from "../../ExtremeWealth/lib/theme";
import { PAL } from "../../core";
import { Txt } from "./ui";

export { Cam04, Stage04 } from "../../core";
export const FEET = 905;
type Kids = { readonly children?: React.ReactNode };
const INK = PAL.ink;
export const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ---------------------------------------------------------------- building blocks
const Wall: React.FC<{ readonly x?: number; readonly w?: number; readonly c: string; readonly y?: number }> = ({ x = 0, w = 1920, c, y = 780 }) => (
  <rect x={x - 1} y={-80} width={w + 2} height={y + 80} fill={c} stroke="none" />
);
const Floor: React.FC<{ readonly x?: number; readonly w?: number; readonly y?: number; readonly c: string }> = ({ x = 0, w = 1920, y = 780, c }) => (
  <>
    <rect x={x - 1} y={y} width={w + 2} height={1160 - y} fill={c} stroke="none" />
    <path d={`M ${x} ${y} L ${x + w} ${y}`} {...O} />
  </>
);
/** A divider between two rooms of a wide set. */
const Divider: React.FC<{ readonly x: number; readonly c?: string; readonly top?: number }> = ({ x, c = "#e9dcc4", top = -80 }) => (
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
const Books: React.FC<{ readonly x: number; readonly y: number; readonly n?: number }> = ({ x, y, n = 9 }) => {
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
/** Acoustic foam wedges (zig-zag) filling a rect. */
const Foam: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly c?: string }> = ({ x, y, w, h, c = "#6b7a99" }) => {
  const n = Math.max(2, Math.round(w / 46));
  const step = w / n;
  let d = `M ${x} ${y + h}`;
  for (let k = 0; k < n; k++) d += ` L ${x + k * step + step / 2} ${y} L ${x + (k + 1) * step} ${y + h}`;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={c} stroke="none" />
      <path d={d} fill="none" stroke="#4d5a78" strokeWidth={2} />
    </g>
  );
};

// =================================================================== 1. SCARASSON CAVE (Ch 1, Siffre 1962) — TALL WORLD
/** World 2400 × 2160: the sunny surface (team's cabin + field phone at the cave mouth, y ≈ 620) on top, a narrow shaft,
 *  and the underground glacier chamber below (ice floor at CAVE.floor). The phone wire runs down the shaft. */
export const CAVE_W = 2400;
export const CAVE_H = 2160;
export const CAVE = { surface: 620, cabin: 430, teamA: 640, teamB: 820, phoneTop: 740, shaftX: 1260, floor: 1985, tent: 1480, siffre: 1120, table: 1880 } as const;
export const Cave: React.FC<Kids & { readonly lamp?: number }> = ({ children, lamp = 1 }) => {
  const S = CAVE.surface;
  const F = CAVE.floor;
  return (
    <g>
      {/* sky + sun + snowy peaks */}
      <rect x={-80} y={-80} width={CAVE_W + 160} height={S + 120} fill="#bfe3f5" stroke="none" />
      <circle cx={2080} cy={190} r={70} fill="#ffd166" {...O} />
      <path d={`M -80 ${S} L 260 300 L 520 ${S - 40} L 900 210 L 1300 ${S - 60} L 1700 260 L 2100 ${S - 30} L 2480 330 L 2480 ${S} Z`} fill="#d9d0ec" {...O} />
      <path d="M 210 360 L 260 300 L 312 362 L 284 350 L 262 372 L 236 352 Z M 848 270 L 900 210 L 952 272 L 922 258 L 900 282 L 874 262 Z M 1652 318 L 1700 260 L 1750 320 L 1722 308 L 1700 330 L 1676 310 Z" fill={PAL.paper} {...O} />
      {/* rock mass, bright violet layers */}
      <path d={`M -80 ${S} L ${CAVE_W + 80} ${S - 10} L ${CAVE_W + 80} ${CAVE_H + 80} L -80 ${CAVE_H + 80} Z`} fill="#8d7bb0" {...O} />
      <path d={`M -80 ${S + 260} Q 600 ${S + 220} 1200 ${S + 280} T ${CAVE_W + 80} ${S + 250}`} fill="none" stroke="#7a68a0" strokeWidth={10} />
      <path d={`M -80 ${S + 560} Q 700 ${S + 520} 1300 ${S + 590} T ${CAVE_W + 80} ${S + 560}`} fill="none" stroke="#6f5d96" strokeWidth={10} />
      {/* the cabin + team table at the cave mouth */}
      <g {...O}>
        <path d={`M ${CAVE.cabin - 170} ${S} L ${CAVE.cabin - 170} ${S - 190} L ${CAVE.cabin} ${S - 300} L ${CAVE.cabin + 170} ${S - 190} L ${CAVE.cabin + 170} ${S} Z`} fill="#d9a066" />
        <path d={`M ${CAVE.cabin - 200} ${S - 180} L ${CAVE.cabin} ${S - 320} L ${CAVE.cabin + 200} ${S - 180}`} fill="none" strokeWidth={14} stroke={INK} />
        <path d={`M ${CAVE.cabin - 200} ${S - 180} L ${CAVE.cabin} ${S - 320} L ${CAVE.cabin + 200} ${S - 180}`} fill="none" strokeWidth={9} stroke="#b5523b" />
        <rect x={CAVE.cabin - 40} y={S - 130} width={80} height={130} fill={PAL.woodDark} />
        <rect x={CAVE.cabin + 70} y={S - 160} width={66} height={56} fill={PAL.skyLight} />
      </g>
      <Table x={CAVE.phoneTop} top={S - 150} w={260} feet={S} />
      <FieldPhone x={CAVE.phoneTop + 50} y={S - 150} s={0.8} />
      <g {...O}>
        <rect x={CAVE.phoneTop - 110} y={S - 176} width={90} height={26} fill={PAL.paper} />
        <rect x={CAVE.phoneTop - 104} y={S - 194} width={80} height={18} fill={PAL.sand} />
      </g>
      {/* shaft down to the glacier */}
      <path d={`M ${CAVE.shaftX - 70} ${S - 6} L ${CAVE.shaftX - 40} ${S + 300} L ${CAVE.shaftX - 90} ${S + 560} L ${CAVE.shaftX - 60} 1240 L ${CAVE.shaftX + 80} 1240 L ${CAVE.shaftX + 40} ${S + 560} L ${CAVE.shaftX + 90} ${S + 300} L ${CAVE.shaftX + 70} ${S - 8} Z`} fill="#33416e" {...O} />
      <path d={`M ${CAVE.shaftX} ${S - 10} L ${CAVE.shaftX + 4} 1260`} stroke="#c9a46a" strokeWidth={4} />
      {/* the chamber */}
      <path d={`M 140 ${F + 30} Q 120 1500 300 1330 Q 520 1200 900 1250 Q ${CAVE.shaftX - 120} 1230 ${CAVE.shaftX - 60} 1236 L ${CAVE.shaftX + 80} 1236 Q 1600 1180 1900 1230 Q 2280 1300 2290 1600 Q 2310 1850 2260 ${F + 30} Z`} fill="#33416e" {...O} />
      {/* lamp glow around the camp */}
      <ellipse cx={1700} cy={F - 160} rx={760} ry={420} fill="#ffe8a8" opacity={0.18 * lamp} stroke="none" />
      {/* stalactites */}
      {[420, 640, 1000, 1640, 1820, 2060].map((sx, k) => (
        <path key={sx} d={`M ${sx - 22} ${1262 + (k % 2) * 30} L ${sx} ${1350 + (k % 3) * 30} L ${sx + 22} ${1262 + (k % 2) * 30} Z`} fill="#5b6a9e" {...O} />
      ))}
      {/* glacier floor + ice blocks */}
      <path d={`M 150 ${F} Q 700 ${F - 20} 1200 ${F} T 2250 ${F} L 2260 ${F + 40} L 140 ${F + 40} Z`} fill="#dff4ff" {...O} />
      <path d={`M 140 ${F + 40} L 2262 ${F + 40} L 2290 ${CAVE_H + 80} L 110 ${CAVE_H + 80} Z`} fill="#bfe6f7" {...O} />
      <path d={`M 400 ${F + 70} l 60 40 l -20 50 M 1500 ${F + 80} l 50 30 l 40 -10 M 2000 ${F + 60} l -40 50`} stroke="#8fc6de" strokeWidth={3} fill="none" />
      <path d={`M 260 ${F} L 300 ${F - 150} L 420 ${F - 210} L 470 ${F} Z`} fill="#cdeefc" {...O} />
      <path d={`M 2080 ${F} L 2120 ${F - 230} L 2210 ${F - 180} L 2240 ${F} Z`} fill="#cdeefc" {...O} />
      {/* tent (orange nylon), folding table with notebook + lamp + field phone */}
      <g {...O}>
        <path d={`M ${CAVE.tent - 240} ${F} L ${CAVE.tent} ${F - 300} L ${CAVE.tent + 240} ${F} Z`} fill="#e8833a" />
        <path d={`M ${CAVE.tent - 60} ${F} L ${CAVE.tent} ${F - 220} L ${CAVE.tent + 60} ${F} Z`} fill="#a8521f" />
        <path d={`M ${CAVE.tent} ${F - 300} L ${CAVE.tent} ${F - 330}`} strokeWidth={4} />
      </g>
      <Table x={CAVE.table} top={F - 190} w={300} feet={F} c="#c9ced6" />
      <FieldPhone x={CAVE.table + 70} y={F - 190} s={0.8} />
      <g {...O}>
        <rect x={CAVE.table - 120} y={F - 210} width={100} height={20} fill={PAL.paper} transform={`rotate(-4 ${CAVE.table - 70} ${F - 200})`} />
        <rect x={CAVE.table - 30} y={F - 250} width={26} height={60} rx={6} fill="#5c6672" />
        <circle cx={CAVE.table - 17} cy={F - 262} r={14} fill="#ffe58a" />
      </g>
      {/* phone wire from the table up the shaft */}
      <path d={`M ${CAVE.table + 110} ${F - 230} Q ${CAVE.table + 60} 1500 ${CAVE.shaftX + 4} 1250`} fill="none" stroke="#c9a46a" strokeWidth={4} />
      {children}
    </g>
  );
};

// =================================================================== 2. LOST CAVE BUNKER (Ch 1, Follini 1989)
/** World 2600: desert surface (y ≈ 330, the team's trailer) over sandstone layers; a sealed see-through module
 *  underground (floor at FEET) with bed, books, guitar and a computer with no clock. */
export const BUNKER_W = 2600;
export const BUNKER = { surface: 230, trailer: 420, module: 920, modR: 2320, bed: 1130, books: 1480, desk: 2000, follini: 1700 } as const;
export const Bunker: React.FC<Kids> = ({ children }) => {
  const S = BUNKER.surface;
  return (
    <g>
      <rect x={-80} y={-80} width={BUNKER_W + 160} height={S + 120} fill="#a9dcf2" stroke="none" />
      <circle cx={2300} cy={110} r={56} fill="#ffd166" {...O} />
      <path d={`M 1100 ${S} L 1180 ${S - 130} L 1520 ${S - 130} L 1600 ${S} Z`} fill="#e8a46c" {...O} />
      <path d={`M -80 ${S} L ${BUNKER_W + 80} ${S} L ${BUNKER_W + 80} 1160 L -80 1160 Z`} fill="#e9b87a" {...O} />
      <path d={`M -80 ${S + 130} Q 1300 ${S + 100} ${BUNKER_W + 80} ${S + 140}`} fill="none" stroke="#d9a066" strokeWidth={10} />
      {/* trailer + antenna */}
      <g {...O}>
        <rect x={BUNKER.trailer - 180} y={S - 130} width={360} height={110} rx={18} fill={PAL.paper} />
        <rect x={BUNKER.trailer - 130} y={S - 105} width={90} height={50} fill={PAL.skyLight} />
        <circle cx={BUNKER.trailer - 110} cy={S - 14} r={18} fill="#5c6672" />
        <circle cx={BUNKER.trailer + 110} cy={S - 14} r={18} fill="#5c6672" />
        <path d={`M ${BUNKER.trailer + 140} ${S - 130} L ${BUNKER.trailer + 140} ${S - 250}`} strokeWidth={4} />
        <path d={`M ${BUNKER.trailer + 110} ${S - 250} L ${BUNKER.trailer + 170} ${S - 250}`} strokeWidth={4} />
      </g>
      {/* access shaft */}
      <rect x={760} y={S} width={70} height={340} fill="#c98f5a" {...O} />
      {[0, 1, 2, 3, 4].map((k) => (
        <path key={k} d={`M 766 ${S + 40 + k * 70} L 824 ${S + 40 + k * 70}`} {...O} />
      ))}
      {/* the module: plexiglass walls, warm inside */}
      <rect x={BUNKER.module - 40} y={300} width={BUNKER.modR - BUNKER.module + 80} height={FEET - 300 + 60} rx={60} fill="#8fd0e6" {...O} />
      <rect x={BUNKER.module} y={330} width={BUNKER.modR - BUNKER.module} height={FEET - 330} rx={40} fill="#fdf3dc" {...O} />
      <rect x={BUNKER.module} y={FEET - 4} width={BUNKER.modR - BUNKER.module} height={30} fill="#c9a46a" {...O} />
      <Bed x={BUNKER.bed} y={FEET} w={360} sheet={PAL.coral} head={false} />
      <Books x={BUNKER.books - 110} y={640} n={10} />
      <Books x={BUNKER.books - 110} y={760} n={10} />
      <Desk x={BUNKER.desk} w={340} top={FEET - 230} />
      <g {...O}>
        <rect x={BUNKER.desk - 90} y={FEET - 390} width={180} height={150} rx={10} fill="#5c6672" />
        <rect x={BUNKER.desk - 78} y={FEET - 378} width={156} height={110} rx={4} fill="#2d4a3a" />
        <rect x={BUNKER.desk - 20} y={FEET - 240} width={40} height={10} fill="#9aa3ad" />
      </g>
      <Txt x={BUNKER.desk} y={FEET - 330} t="> _" size={30} color="#7fe0b0" font="monospace" />
      {/* guitar leaning on the desk */}
      <g {...O} transform={`rotate(-16 ${BUNKER.desk + 230} ${FEET})`}>
        <path d={`M ${BUNKER.desk + 230} ${FEET - 300} L ${BUNKER.desk + 230} ${FEET - 130}`} strokeWidth={12} stroke={INK} />
        <path d={`M ${BUNKER.desk + 230} ${FEET - 300} L ${BUNKER.desk + 230} ${FEET - 130}`} strokeWidth={7} stroke={PAL.woodDark} />
        <ellipse cx={BUNKER.desk + 230} cy={FEET - 90} rx={58} ry={70} fill={PAL.orange} />
        <circle cx={BUNKER.desk + 230} cy={FEET - 104} r={16} fill={INK} />
      </g>
      {children}
    </g>
  );
};

// =================================================================== 3. THE CONTROL ROOM IN ETHAN'S HEAD (all chapters)
/** World 3600, warm pink: EYE WINDOWS (0–900, light comes in) · MASTER CLOCK (900–1700; `melt` 0–1 sags it, `hours`
 *  label) · MEMORY BELT (1700–2600; blocks on a belt, `belt` = scroll) · SENSE DESK (2600–3600; SIGHT/SOUND/TOUCH
 *  cables into an amplifier with a GAIN knob `gain` 0–1, a BODY MAP screen `body` 0–1, the ALARM lamp `alarm` 0–1). */
export const HEAD_W = 3600;
export const HEAD = { eyes: 450, clock: 1300, clockY: 380, belt: 2150, amp: 2860, body: 3330, alarmX: 3330 } as const;
export const HeadRoom: React.FC<
  Kids & { readonly melt?: number; readonly hours?: string; readonly light?: number; readonly belt?: number; readonly gain?: number; readonly body?: number; readonly alarm?: number; readonly shutters?: number }
> = ({ children, melt = 0, hours = "24 h", light = 1, belt = 0, gain = 0.3, body = 1, alarm = 0, shutters = 0 }) => {
  const frame = useCurrentFrame();
  const C = HEAD.clock;
  const Y = HEAD.clockY;
  const R = 190;
  // the clock face sags: bottom points drop by `melt`
  const sag = melt * 160;
  const face = `M ${C - R} ${Y} A ${R} ${R} 0 0 1 ${C + R} ${Y} Q ${C + R + 10 * melt} ${Y + R * 0.8 + sag * 0.6} ${C + 40} ${Y + R + sag} Q ${C - 20} ${Y + R + sag * 1.3} ${C - 60} ${Y + R + sag * 0.9} Q ${C - R - 10 * melt} ${Y + R * 0.8 + sag * 0.3} ${C - R} ${Y} Z`;
  return (
    <g>
      <Wall w={HEAD_W} c="#f6d6e0" />
      <Floor w={HEAD_W} c="#e3b5c6" />
      <Divider x={900} c="#efc3d2" top={-80} />
      <Divider x={1700} c="#efc3d2" top={-80} />
      <Divider x={2600} c="#efc3d2" top={-80} />
      {/* EYE WINDOWS: two round windows out of the eyes */}
      {[HEAD.eyes - 190, HEAD.eyes + 190].map((ex) => (
        <g key={ex}>
          <circle cx={ex} cy={330} r={150} fill={PAL.paper} {...O} strokeWidth={4} />
          <circle cx={ex} cy={330} r={128} fill="#bfe3f5" {...O} />
          <circle cx={ex + 50} cy={280} r={30} fill="#ffd166" opacity={light} stroke="none" />
          {shutters > 0 && <rect x={ex - 128} y={202} width={256} height={256 * shutters} fill="#5c6672" {...O} clipPath="none" />}
        </g>
      ))}
      {light > 0 && shutters < 1 && <path d={`M ${HEAD.eyes - 120} 460 L ${HEAD.eyes + 260} ${FEET} L ${HEAD.eyes - 300} ${FEET} Z`} fill="#ffe58a" opacity={0.28 * light * (1 - shutters)} stroke="none" />}
      <Txt x={HEAD.eyes} y={560} t="EYES" size={32} color={PAL.navy} />
      {/* MASTER CLOCK */}
      <path d={face} fill={PAL.paper} {...O} strokeWidth={5} />
      <path d={face} fill="none" stroke="#5bc0be" strokeWidth={14} opacity={0.6} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((k) => {
        const a = (k / 12) * 2 * Math.PI;
        const dy = Math.max(0, Math.cos(a) * -1) * sag * 0.9;
        return <circle key={k} cx={C + Math.sin(a) * (R - 26)} cy={Y - Math.cos(a) * (R - 26) + dy} r={6} fill={INK} stroke="none" />;
      })}
      <path d={`M ${C} ${Y} L ${C} ${Y - 120}`} {...O} strokeWidth={7} />
      <path d={`M ${C} ${Y} L ${C + 80 + 20 * melt} ${Y + 30 + 60 * melt}`} {...O} strokeWidth={5} />
      <circle cx={C} cy={Y} r={9} fill={INK} />
      <rect x={C - 120} y={Y + R + sag + 50} width={240} height={64} rx={14} fill={PAL.navy} {...O} />
      <Txt x={C} y={Y + R + sag + 94} t={hours} size={38} color="#9ff3e8" />
      <Txt x={C} y={Y - R - 40} t="MASTER CLOCK" size={34} color={PAL.navy} />
      {/* MEMORY BELT */}
      <g {...O}>
        <rect x={HEAD.belt - 400} y={700} width={800} height={40} rx={20} fill="#5c6672" />
        {[-360, -180, 0, 180, 360].map((wx) => (
          <circle key={wx} cx={HEAD.belt + wx} cy={720} r={14} fill="#9aa3ad" />
        ))}
        <rect x={HEAD.belt - 40} y={740} width={80} height={FEET - 740} fill="#9aa3ad" />
        {/* the shelf of filed days */}
        <rect x={HEAD.belt - 380} y={250} width={760} height={18} fill={PAL.wood} />
        <rect x={HEAD.belt - 380} y={420} width={760} height={18} fill={PAL.wood} />
      </g>
      {Array.from({ length: 5 }, (_, k) => {
        const bx = HEAD.belt - 380 + (((k * 170 + belt * 170) % 850) + 850) % 850;
        return bx < HEAD.belt + 400 ? <rect key={k} x={bx} y={630} width={80} height={70} rx={8} fill={[PAL.coral, PAL.mustard, PAL.sky, PAL.sage, PAL.lavender][k]} {...O} /> : null;
      })}
      <Txt x={HEAD.belt} y={560} t="MEMORY" size={34} color={PAL.navy} />
      {/* SENSE DESK: three cables from the top into the amplifier */}
      {[
        { x: HEAD.amp - 160, t: "SIGHT", c: PAL.mustard },
        { x: HEAD.amp, t: "SOUND", c: PAL.sky },
        { x: HEAD.amp + 160, t: "TOUCH", c: PAL.coral },
      ].map((c) => (
        <g key={c.t}>
          <path d={`M ${c.x} -80 L ${c.x} 470`} stroke={INK} strokeWidth={16} />
          <path d={`M ${c.x} -80 L ${c.x} 470`} stroke={c.c} strokeWidth={11} />
          <rect x={c.x - 62} y={150} width={124} height={44} rx={10} fill={PAL.paper} {...O} />
          <Txt x={c.x} y={182} t={c.t} size={26} />
        </g>
      ))}
      <rect x={HEAD.amp - 260} y={470} width={520} height={200} rx={20} fill="#5c6672" {...O} />
      <circle cx={HEAD.amp} cy={570} r={70} fill="#2d2f45" {...O} />
      <path d={`M ${HEAD.amp} 570 L ${HEAD.amp + Math.sin((-130 + 260 * gain) * (Math.PI / 180)) * 60} ${570 - Math.cos((-130 + 260 * gain) * (Math.PI / 180)) * 60}`} stroke={PAL.mustard} strokeWidth={8} />
      <Txt x={HEAD.amp} y={700} t="GAIN" size={30} color={PAL.navy} />
      <Txt x={HEAD.amp - 200} y={640} t="low" size={24} color={PAL.paper} font={HAND_FONT} />
      <Txt x={HEAD.amp + 200} y={640} t="max" size={24} color={PAL.paper} font={HAND_FONT} />
      <rect x={HEAD.amp - 30} y={670} width={60} height={FEET - 670} fill="#9aa3ad" {...O} />
      {/* BODY MAP screen + ALARM lamp */}
      <rect x={HEAD.body - 200} y={180} width={400} height={360} rx={18} fill="#2d2f45" {...O} />
      <g opacity={body} stroke="#7fe0e0" strokeWidth={4} fill="none" strokeDasharray="10 8">
        <circle cx={HEAD.body} cy={250} r={34} />
        <path d={`M ${HEAD.body} 284 L ${HEAD.body} 420 M ${HEAD.body} 310 L ${HEAD.body - 80} 380 M ${HEAD.body} 310 L ${HEAD.body + 80} 380 M ${HEAD.body} 420 L ${HEAD.body - 50} 510 M ${HEAD.body} 420 L ${HEAD.body + 50} 510`} />
      </g>
      <Txt x={HEAD.body} y={590} t="BODY MAP" size={30} color={PAL.navy} />
      <g {...O}>
        <rect x={HEAD.alarmX - 70} y={680} width={140} height={FEET - 680} fill="#9aa3ad" />
        <path d={`M ${HEAD.alarmX - 60} 680 Q ${HEAD.alarmX} 590 ${HEAD.alarmX + 60} 680 Z`} fill={alarm > 0 && frame % 16 < 9 ? "#ff6b4a" : "#c9a0a0"} />
      </g>
      {alarm > 0 && <circle cx={HEAD.alarmX} cy={650} r={110} fill="#ff6b4a" opacity={0.25 * alarm} stroke="none" />}
      <Txt x={HEAD.alarmX} y={760} t="ALARM" size={28} color={PAL.navy} />
      {children}
    </g>
  );
};

// =================================================================== 4. McGILL, 1951 (Ch 2)
/** World 3600, 1950s mint/beige: CORRIDOR (0–1000; bulletin board with the ad) · OBSERVATION ROOM (1000–2200; desk,
 *  microphone, tape recorder, EEG pen recorder, window into the cubicle) · CUBICLE (2200–3600; cot with the U-shaped
 *  foam pillow, air-conditioner on the wall `hum` 0–1, speaker). */
export const MCGILL_W = 3600;
export const MCGILL = { board: 480, door: 860, desk: 1500, eeg: 1880, cubWin: 2200, cot: 2950, ac: 3350 } as const;
export const McGill: React.FC<Kids & { readonly hum?: number; readonly flyer?: string; readonly eeg?: number }> = ({ children, hum = 0, flyer = "$20 A DAY", eeg = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <Wall w={1000} c="#cfe8d8" />
      <Wall x={1000} w={1200} c="#f0e6cf" />
      <Wall x={2200} w={1400} c="#dfe6ee" />
      <Floor w={MCGILL_W} c="#b9c2b0" />
      {/* corridor: bulletin board + door */}
      <g {...O}>
        <rect x={MCGILL.board - 230} y={230} width={460} height={340} rx={10} fill="#c9a46a" />
        <rect x={MCGILL.board - 200} y={260} width={180} height={140} fill={PAL.paper} transform={`rotate(-3 ${MCGILL.board - 110} 330)`} />
        <rect x={MCGILL.board + 10} y={300} width={190} height={230} fill="#fff4c2" />
        <circle cx={MCGILL.board + 105} cy={310} r={7} fill={PAL.coral} />
        <rect x={MCGILL.board - 180} y={430} width={150} height={110} fill={PAL.skyLight} transform={`rotate(4 ${MCGILL.board - 105} 485)`} />
      </g>
      <Txt x={MCGILL.board + 105} y={380} t="VOLUNTEERS" size={22} />
      <Txt x={MCGILL.board + 105} y={440} t={flyer} size={28} color={PAL.coral} />
      <Txt x={MCGILL.board + 105} y={490} t="to do nothing" size={20} font={HAND_FONT} />
      <g {...O}>
        <rect x={MCGILL.door - 90} y={FEET - 470} width={180} height={470} fill={PAL.woodDark} />
        <rect x={MCGILL.door - 60} y={FEET - 430} width={120} height={120} fill="#e8d9b0" />
        <circle cx={MCGILL.door + 60} cy={FEET - 230} r={9} fill={PAL.mustard} />
      </g>
      <Divider x={1000} c="#e2d6bb" />
      {/* observation room */}
      <Desk x={MCGILL.desk} w={560} top={FEET - 300} c="#d9c7a4" />
      <g {...O}>
        {/* tape recorder */}
        <rect x={MCGILL.desk - 250} y={FEET - 400} width={200} height={100} rx={8} fill="#8d949c" />
        <circle cx={MCGILL.desk - 200} cy={FEET - 350} r={30} fill="#5c6672" />
        <circle cx={MCGILL.desk - 100} cy={FEET - 350} r={30} fill="#5c6672" />
        {/* microphone */}
        <path d={`M ${MCGILL.desk + 60} ${FEET - 300} L ${MCGILL.desk + 60} ${FEET - 400}`} strokeWidth={5} />
        <rect x={MCGILL.desk + 44} y={FEET - 450} width={32} height={56} rx={14} fill="#5c6672" />
        {/* EEG pen recorder with a paper strip */}
        <rect x={MCGILL.eeg - 120} y={FEET - 300} width={240} height={300} fill="#c9ced6" />
        <rect x={MCGILL.eeg - 100} y={FEET - 360} width={200} height={70} fill={PAL.paper} />
      </g>
      <g transform={`translate(${MCGILL.eeg - 100} ${FEET - 360})`}>
        <Wave w={200} h={35} waves={eeg > 0.5 ? 4 : 9} amp={0.35} c={PAL.navy} phase={frame * 0.2} />
        <g transform="translate(0 35)">
          <Wave w={200} h={35} waves={eeg > 0.5 ? 3.5 : 8} amp={0.3} c={PAL.navy} phase={frame * 0.2 + 1} />
        </g>
      </g>
      <Txt x={MCGILL.eeg} y={FEET - 380} t="EEG" size={26} color={PAL.navy} />
      {/* the partition with a window into the cubicle */}
      <rect x={MCGILL.cubWin - 30} y={-80} width={60} height={862} fill="#d6ccb4" {...O} />
      <rect x={MCGILL.cubWin - 26} y={300} width={52} height={200} fill="#bfe3f5" {...O} />
      {/* cubicle: cot with U-pillow, AC unit, speaker */}
      <Bed x={MCGILL.cot} y={FEET} w={700} sheet="#e9edf2" frame="#9aa3ad" head={false} />
      <g {...O}>
        <path d={`M ${MCGILL.cot - 340} ${FEET - 170} Q ${MCGILL.cot - 360} ${FEET - 250} ${MCGILL.cot - 280} ${FEET - 250} L ${MCGILL.cot - 220} ${FEET - 250} Q ${MCGILL.cot - 200} ${FEET - 210} ${MCGILL.cot - 220} ${FEET - 170} Z`} fill="#f2dfb4" />
        <rect x={MCGILL.ac - 140} y={160} width={240} height={140} rx={10} fill="#c9ced6" />
        {[0, 1, 2, 3, 4].map((k) => (
          <path key={k} d={`M ${MCGILL.ac - 120} ${190 + k * 22} L ${MCGILL.ac + 80} ${190 + k * 22}`} strokeWidth={2} />
        ))}
        <circle cx={MCGILL.cubWin + 200} cy={200} r={44} fill="#5c6672" />
        <circle cx={MCGILL.cubWin + 200} cy={200} r={18} fill="#2d2f45" />
      </g>
      {hum > 0 &&
        [0, 1, 2].map((k) => {
          const u = ((frame / 30 + k / 3) % 1);
          return <path key={k} d={`M ${MCGILL.ac - 160 - u * 160} ${330 + u * 40} q 30 -20 60 0 q 30 20 60 0`} fill="none" stroke={PAL.blue} strokeWidth={4} opacity={hum * (1 - u)} />;
        })}
      <Txt x={MCGILL.ac - 20} y={340} t="air conditioner" size={22} color={PAL.navy} font={HAND_FONT} />
      {children}
    </g>
  );
};

// =================================================================== 5. THE 1950s LAB WING (Ch 2: Lilly's tank 1954, the Air Force chamber 1958)
/** World 3200: TANK ROOM (0–1600; a dark-water tank in cutaway, `diver` = a masked head floating, a temperature dial) ·
 *  SOUNDPROOF CHAMBER (1600–3200; a small chamber lined with foam wedges, a chair inside, a door, a technician desk). */
export const LAB50_W = 3200;
export const LAB50 = { tank: 800, tankTop: 420, dial: 150, chamber: 2350, chair: 2350, tech: 3000 } as const;
export const Lab50: React.FC<Kids & { readonly diver?: boolean; readonly ripple?: number }> = ({ children, diver = true, ripple = 0 }) => {
  const frame = useCurrentFrame();
  const T = LAB50.tank;
  const top = LAB50.tankTop;
  return (
    <g>
      <Wall w={1600} c="#d7eef0" />
      <Wall x={1600} w={1600} c="#e3e8d6" />
      <Floor w={LAB50_W} c="#a9b4bd" />
      {/* tank */}
      <rect x={T - 520} y={top - 40} width={1040} height={FEET - top + 40} rx={20} fill="#9aa3ad" {...O} />
      <rect x={T - 490} y={top} width={980} height={FEET - top - 20} rx={10} fill="#1f3f63" {...O} />
      <path d={`M ${T - 490} ${top + 40} ${Array.from({ length: 14 }, (_, k) => `Q ${T - 455 + k * 70} ${top + 40 + (k % 2 ? 8 : -8) * (1 + ripple)} ${T - 420 + k * 70} ${top + 40}`).join(" ")}`} fill="none" stroke="#5aa0d0" strokeWidth={4} />
      {diver && (
        <g {...O}>
          {/* a head in a black mask, face up, floating at the surface; air hose to the rim */}
          <ellipse cx={T} cy={top + 46 + Math.sin(frame / 25) * 4} rx={56} ry={40} fill="#2d2f45" />
          <rect x={T - 30} y={top + 14 + Math.sin(frame / 25) * 4} width={60} height={26} rx={10} fill="#5c6672" />
          <path d={`M ${T + 30} ${top + 30} Q ${T + 200} ${top - 120} ${T + 480} ${top - 40}`} fill="none" strokeWidth={6} stroke="#5c6672" />
        </g>
      )}
      <g {...O}>
        <circle cx={LAB50.dial} cy={340} r={70} fill={PAL.paper} strokeWidth={4} />
        <path d={`M ${LAB50.dial} 340 L ${LAB50.dial + 40} 300`} strokeWidth={5} />
        <path d={`M ${T - 520} ${top + 20} L ${LAB50.dial} ${top + 20} L ${LAB50.dial} 410`} fill="none" strokeWidth={10} stroke="#8d949c" />
      </g>
      <Divider x={1600} c="#cfd6c0" />
      {/* soundproof chamber (cutaway): foam wedges on walls + ceiling */}
      <rect x={LAB50.chamber - 420} y={180} width={840} height={FEET - 180} fill="#4d5a78" {...O} />
      <Foam x={LAB50.chamber - 400} y={200} w={800} h={60} />
      <g transform={`rotate(90 ${LAB50.chamber - 400} 260)`}>
        <Foam x={LAB50.chamber - 400} y={260 - 50} w={FEET - 280} h={50} />
      </g>
      <g transform={`rotate(-90 ${LAB50.chamber + 400} 260)`}>
        <Foam x={LAB50.chamber + 400 - (FEET - 280)} y={260 - 50} w={FEET - 280} h={50} />
      </g>
      <rect x={LAB50.chamber - 360} y={260} width={720} height={FEET - 260} fill="#2f3954" {...O} />
      <Chair x={LAB50.chair} c="#8d949c" />
      {/* door + technician desk outside */}
      <g {...O}>
        <rect x={LAB50.chamber + 420} y={FEET - 470} width={40} height={470} fill="#8d949c" />
        <rect x={LAB50.chamber + 425} y={FEET - 420} width={30} height={60} fill="#bfe3f5" />
      </g>
      <Desk x={LAB50.tech} w={360} top={FEET - 280} c="#d6d0bb" />
      <g {...O}>
        <rect x={LAB50.tech - 130} y={FEET - 400} width={260} height={120} rx={8} fill="#8d949c" />
        {[0, 1, 2, 3].map((k) => (
          <circle key={k} cx={LAB50.tech - 90 + k * 60} cy={FEET - 340} r={14} fill={k === 1 && frame % 40 < 20 ? PAL.mustard : "#5c6672"} />
        ))}
      </g>
      {children}
    </g>
  );
};

// =================================================================== 6. NEUMAYER III STATION, ANTARCTICA (Ch 3)
/** World 3600: OUTSIDE (0–1900; ice shelf, the station on stilts, drifts) · INSIDE (1900–3600; the mess table, a window
 *  that shows only white, a calendar). */
export const STATION_W = 3600;
export const STATION = { station: 950, mast: 1600, table: 2600, window: 2350, cal: 3250 } as const;
export const Station: React.FC<Kids & { readonly storm?: number; readonly month?: string }> = ({ children, storm = 0, month = "MONTH 1" }) => {
  const frame = useCurrentFrame();
  const S = STATION.station;
  return (
    <g>
      <rect x={-80} y={-80} width={1980} height={1000} fill={storm > 0.5 ? "#dfe8ef" : "#a9dcf2"} stroke="none" />
      <Floor w={1900} y={760} c="#f4f9fc" />
      <path d="M -80 760 Q 400 700 800 760 T 1900 750" fill="#ffffff" {...O} />
      {/* the station: a long box on hydraulic legs */}
      <g {...O}>
        {[-430, -200, 200, 430].map((dx) => (
          <rect key={dx} x={S + dx - 14} y={480} width={28} height={290} fill="#8d949c" />
        ))}
        <rect x={S - 520} y={250} width={1040} height={240} rx={14} fill="#d9534f" />
        <rect x={S - 520} y={250} width={1040} height={40} fill={PAL.paper} />
        {[-400, -260, -120, 20, 160, 300].map((dx) => (
          <rect key={dx} x={S + dx} y={330} width={80} height={60} rx={6} fill={PAL.skyLight} />
        ))}
        <path d={`M ${STATION.mast} 760 L ${STATION.mast} 300`} strokeWidth={6} />
        <circle cx={STATION.mast} cy={300} r={24} fill={PAL.paper} />
      </g>
      {storm > 0 &&
        Array.from({ length: 40 }, (_, k) => {
          const x = ((k * 197 + frame * 18) % 2000) - 80;
          const y = (k * 89) % 900;
          return <path key={k} d={`M ${x} ${y} l 40 6`} stroke={PAL.paper} strokeWidth={4} opacity={storm} />;
        })}
      {/* inside: warm mess room */}
      <rect x={1900} y={-80} width={1780} height={862} fill="#f6e3c8" stroke="none" />
      <Floor x={1900} w={1700} c="#c9a985" />
      <rect x={1880} y={-80} width={40} height={862} fill="#d9534f" {...O} />
      <Window x={STATION.window - 170} y={200} w={340} h={260} sky="#ffffff" frame="#c9ced6" />
      <Table x={STATION.table} top={FEET - 280} w={760} c="#b5523b" />
      <g {...O}>
        <rect x={STATION.cal - 110} y={200} width={220} height={250} fill={PAL.paper} />
        <rect x={STATION.cal - 110} y={200} width={220} height={60} fill={PAL.blue} />
        {Array.from({ length: 20 }, (_, k) => (
          <path key={k} d={`M ${STATION.cal - 90 + (k % 5) * 44} ${290 + Math.floor(k / 5) * 40} l 24 20 M ${STATION.cal - 66 + (k % 5) * 44} ${290 + Math.floor(k / 5) * 40} l -24 20`} strokeWidth={2} />
        ))}
      </g>
      <Txt x={STATION.cal} y={242} t={month} size={26} color={PAL.paper} />
      {children}
    </g>
  );
};

// =================================================================== 7. BYRD'S BURIED HUT, ROSS ICE SHELF 1934 (Ch 4)
/** World 2600: polar night with aurora; snow surface at y ≈ 380 (a weather mast + the stove pipe poking out); the hut
 *  buried below (floor at FEET) with a stove, a bunk and a lantern table. `fumes` 0–1 = grey haze from the stove. */
export const HUT_W = 2600;
export const HUT = { surface: 250, hutL: 650, hutR: 1950, stove: 900, bunk: 1650, table: 1300, mast: 2250 } as const;
export const Hut: React.FC<Kids & { readonly fumes?: number; readonly lamp?: number }> = ({ children, fumes = 0, lamp = 1 }) => {
  const frame = useCurrentFrame();
  const S = HUT.surface;
  return (
    <g>
      <rect x={-80} y={-80} width={HUT_W + 160} height={S + 120} fill="#1d2a5c" stroke="none" />
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M ${-80 + k * 200} ${90 + k * 40} Q ${700 + k * 120} ${10 + Math.sin(frame / 40 + k) * 24} ${1500 + k * 80} ${110 + k * 25} T ${HUT_W + 80} ${60 + k * 35}`} fill="none" stroke={["#5be0b3", "#7fd1f0", "#e08fd0"][k]} strokeWidth={26 - k * 6} opacity={0.55} />
      ))}
      {Array.from({ length: 24 }, (_, k) => (
        <circle key={k} cx={(k * 211) % HUT_W} cy={30 + ((k * 67) % 200)} r={k % 3 ? 2.5 : 4} fill={PAL.paper} stroke="none" />
      ))}
      {/* snow: surface and the packed snow around the hut */}
      <path d={`M -80 ${S} Q 600 ${S - 30} 1300 ${S} T ${HUT_W + 80} ${S - 10} L ${HUT_W + 80} 1160 L -80 1160 Z`} fill="#e9f3fa" {...O} />
      <g {...O}>
        <path d={`M ${HUT.mast} ${S} L ${HUT.mast} ${S - 260}`} strokeWidth={6} />
        <path d={`M ${HUT.mast - 40} ${S - 240} L ${HUT.mast + 40} ${S - 240}`} strokeWidth={5} />
        <circle cx={HUT.mast - 40} cy={S - 240} r={10} fill={PAL.mustard} />
        <circle cx={HUT.mast + 40} cy={S - 240} r={10} fill={PAL.mustard} />
        {/* stove pipe + hatch out of the snow */}
        <rect x={HUT.stove - 18} y={S - 80} width={36} height={130} fill="#5c6672" />
        <rect x={1180} y={S - 40} width={140} height={40} fill={PAL.woodDark} />
      </g>
      {/* the hut */}
      <rect x={HUT.hutL} y={300} width={HUT.hutR - HUT.hutL} height={FEET - 300 + 20} fill="#c98f5a" {...O} />
      <rect x={HUT.hutL + 30} y={330} width={HUT.hutR - HUT.hutL - 60} height={FEET - 330} fill="#f2dfb4" {...O} />
      {lamp > 0 && <circle cx={HUT.table} cy={FEET - 330} r={260} fill="#ffe8a8" opacity={0.3 * lamp} stroke="none" />}
      <g {...O}>
        {/* stove */}
        <rect x={HUT.stove - 90} y={FEET - 210} width={180} height={210} rx={10} fill="#3d405b" />
        <rect x={HUT.stove - 50} y={FEET - 150} width={100} height={60} rx={6} fill={frame % 30 < 15 ? "#f4a261" : "#e76f51"} />
        <rect x={HUT.stove - 18} y={330} width={36} height={FEET - 210 - 330} fill="#5c6672" />
        {/* bunk */}
        <rect x={HUT.bunk - 220} y={FEET - 300} width={440} height={50} fill={PAL.wood} />
        <rect x={HUT.bunk - 210} y={FEET - 330} width={420} height={34} rx={14} fill="#6f8fd0" />
        <rect x={HUT.bunk - 220} y={FEET - 250} width={24} height={250} fill={PAL.woodDark} />
        <rect x={HUT.bunk + 196} y={FEET - 250} width={24} height={250} fill={PAL.woodDark} />
      </g>
      <Table x={HUT.table} top={FEET - 260} w={300} />
      <g {...O}>
        <rect x={HUT.table - 22} y={FEET - 330} width={44} height={70} rx={8} fill="#c9a46a" />
        <circle cx={HUT.table} cy={FEET - 300} r={14} fill={lamp > 0 ? "#ffe58a" : "#d9d2b8"} />
      </g>
      {fumes > 0 && (
        <g opacity={fumes} stroke="none">
          {[0, 1, 2, 3].map((k) => (
            <ellipse key={k} cx={HUT.stove + 120 + k * 160 + Math.sin(frame / 30 + k) * 20} cy={FEET - 380 - k * 40} rx={140} ry={50} fill="#9aa3ad" opacity={0.45} />
          ))}
        </g>
      )}
      {children}
    </g>
  );
};

// =================================================================== 8. THE RIDGE, SOUTH GEORGIA 1916 (Ch 4, Shackleton's crossing)
/** World 3000, moonlit: layered snow peaks; a flat ridge top (feet at FEET) for the three walkers and the "extra one". */
export const RIDGE_W = 3000;
export const Ridge: React.FC<Kids> = ({ children }) => (
  <g>
    <rect x={-80} y={-80} width={RIDGE_W + 160} height={1240} fill="#2b3a75" stroke="none" />
    <circle cx={2500} cy={180} r={70} fill="#fff4c2" {...O} />
    {Array.from({ length: 30 }, (_, k) => (
      <circle key={k} cx={(k * 173) % RIDGE_W} cy={20 + ((k * 61) % 360)} r={k % 4 ? 2.5 : 4} fill={PAL.paper} stroke="none" />
    ))}
    <path d={`M -80 700 L 300 360 L 600 620 L 1000 300 L 1400 640 L 1800 340 L 2200 600 L 2600 380 L ${RIDGE_W + 80} 640 L ${RIDGE_W + 80} 1160 L -80 1160 Z`} fill="#b9c3ee" {...O} />
    <path d={`M -80 860 L 500 640 L 900 820 L 1500 600 L 2000 830 L 2500 650 L ${RIDGE_W + 80} 820 L ${RIDGE_W + 80} 1160 L -80 1160 Z`} fill="#dfe6fb" {...O} />
    <path d={`M -80 ${FEET} Q 1500 ${FEET - 30} ${RIDGE_W + 80} ${FEET} L ${RIDGE_W + 80} 1160 L -80 1160 Z`} fill="#f7f9ff" {...O} />
    {children}
  </g>
);

// =================================================================== 9. SCANNER ROOM (Ch 3 before/after, Ch 5 MIT) — small
export const SCAN = { bore: 700, bedTop: FEET - 250, screen: 1380 } as const;
export const ScannerRoom: React.FC<Kids & { readonly screen?: React.ReactNode }> = ({ children, screen }) => (
  <g>
    <Wall c="#e4f1f4" />
    <Floor c="#c4d3d9" />
    <g {...O}>
      <rect x={SCAN.bore - 300} y={FEET - 640} width={600} height={640} rx={60} fill={PAL.paper} />
      <circle cx={SCAN.bore} cy={FEET - 340} r={190} fill="#2d2f45" />
      <circle cx={SCAN.bore} cy={FEET - 340} r={150} fill="#3d4566" />
      <rect x={SCAN.bore - 40} y={SCAN.bedTop} width={720} height={44} rx={16} fill={PAL.sky} />
      <rect x={SCAN.bore + 300} y={SCAN.bedTop + 44} width={60} height={FEET - SCAN.bedTop - 44} fill="#9aa3ad" />
    </g>
    <Monitor x={SCAN.screen} y={FEET - 360} w={420} h={260} screen={PAL.paper}>
      {screen}
    </Monitor>
    <Desk x={SCAN.screen} w={480} top={FEET - 360} />
    {children}
  </g>
);

// =================================================================== 10. THE PRISON WING, 1972 (Ch 6)
/** World 2800: CORRIDOR (0–1800; three steel cell doors, an EEG cart) · CELL (1800–2800, cutaway; a bare cot, a sink,
 *  one bulb). */
export const PRISON_W = 2800;
export const PRISON = { doors: [350, 800, 1250] as readonly number[], cart: 1580, cot: 2350, bulb: 2300 } as const;
export const Prison: React.FC<Kids & { readonly eeg?: number }> = ({ children, eeg = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <g>
      <Wall w={1800} c="#d6e4ea" />
      <Floor w={1800} c="#a9b4bd" />
      {PRISON.doors.map((dx) => (
        <g key={dx} {...O}>
          <rect x={dx - 120} y={FEET - 520} width={240} height={520} fill="#5b7fb8" />
          <rect x={dx - 50} y={FEET - 460} width={100} height={60} fill="#2d2f45" />
          <rect x={dx - 60} y={FEET - 260} width={120} height={20} fill="#3d5a8a" />
          <circle cx={dx + 90} cy={FEET - 260} r={10} fill="#9aa3ad" />
        </g>
      ))}
      {/* EEG cart */}
      <g {...O}>
        <rect x={PRISON.cart - 130} y={FEET - 330} width={260} height={30} fill="#9aa3ad" />
        <rect x={PRISON.cart - 120} y={FEET - 300} width={20} height={260} fill="#8d949c" />
        <rect x={PRISON.cart + 100} y={FEET - 300} width={20} height={260} fill="#8d949c" />
        <circle cx={PRISON.cart - 110} cy={FEET - 20} r={18} fill="#5c6672" />
        <circle cx={PRISON.cart + 110} cy={FEET - 20} r={18} fill="#5c6672" />
        <rect x={PRISON.cart - 120} y={FEET - 520} width={240} height={190} rx={10} fill="#5c6672" />
        <rect x={PRISON.cart - 104} y={FEET - 504} width={208} height={150} rx={6} fill="#1f2b3a" />
      </g>
      <g transform={`translate(${PRISON.cart - 104} ${FEET - 504})`}>
        <Wave w={208} h={150} waves={eeg > 0.5 ? 4 : 8} amp={0.25} phase={frame * 0.25} />
      </g>
      <Txt x={PRISON.cart} y={FEET - 540} t="EEG" size={26} color={PAL.navy} />
      {/* the cell, cut away */}
      <rect x={1800} y={-80} width={1080} height={862} fill="#e6ece4" stroke="none" />
      <Floor x={1800} w={1000} c="#b8c0b4" />
      <rect x={1780} y={-80} width={40} height={862} fill="#8d949c" {...O} />
      <Bulb x={PRISON.bulb} y={220} />
      <Bed x={PRISON.cot} y={FEET} w={560} sheet="#c9ced6" frame="#8d949c" head={false} />
      <g {...O}>
        <rect x={2660} y={FEET - 330} width={110} height={70} rx={10} fill={PAL.paper} />
        <rect x={2700} y={FEET - 260} width={30} height={260} fill="#9aa3ad" />
      </g>
      {children}
    </g>
  );
};

// =================================================================== 11. THE NURSERY LAB, 1960s (Ch 6, Harlow) — small, gentle
/** Left: a bare small room for one young monkey (no bars drawn, one high window). Right: the play room (a few toys). */
export const NURSERY = { alone: 520, play: 1400 } as const;
export const Nursery: React.FC<Kids> = ({ children }) => (
  <g>
    <Wall c="#efe6d2" />
    <Floor c="#c9b89a" />
    <rect x={180} y={260} width={680} height={FEET - 260} fill="#dcd6c8" {...O} />
    <rect x={460} y={300} width={120} height={80} fill={PAL.skyLight} {...O} />
    <rect x={960} y={260} width={880} height={FEET - 260} fill="#fdf3dc" {...O} />
    <g {...O}>
      <circle cx={1150} cy={FEET - 40} r={40} fill={PAL.coral} />
      <rect x={1600} y={FEET - 200} width={160} height={200} fill={PAL.sage} />
      <path d={`M 1080 ${FEET - 460} L 1080 ${FEET - 200} M 1280 ${FEET - 460} L 1280 ${FEET - 200} M 1080 ${FEET - 460} L 1280 ${FEET - 460}`} strokeWidth={8} stroke={PAL.woodDark} />
      <path d={`M 1160 ${FEET - 460} L 1160 ${FEET - 330}`} strokeWidth={3} />
      <rect x={1130} y={FEET - 330} width={60} height={14} fill={PAL.mustard} />
    </g>
    {children}
  </g>
);

// =================================================================== 12. BIOSPHERE 2, 1991–93 (Ch 7)
/** World 3600: OUTSIDE (0–1700; desert + the glass ziggurat, white frame) · INSIDE (1700–3600; banana plants, a sweet-
 *  potato bed, two dining tables A and B, an oxygen gauge on the wall `o2` 0–1). */
export const DOME_W = 3600;
export const DOME = { glass: 800, gauge: 1950, plants: 2150, tableA: 2550, tableB: 3250 } as const;
export const Dome: React.FC<Kids & { readonly o2?: number }> = ({ children, o2 = 1 }) => {
  const G = DOME.glass;
  const angle = -110 + 220 * o2;
  return (
    <g>
      <rect x={-80} y={-80} width={1780} height={1000} fill="#a9dcf2" stroke="none" />
      <Floor w={1700} y={800} c="#efc58a" />
      <path d="M -80 800 L 100 620 L 260 800 Z M 1400 800 L 1560 680 L 1700 800 Z" fill="#d9a066" {...O} />
      {/* glass ziggurat: stepped pyramid of panes */}
      {[0, 1, 2, 3].map((k) => {
        const w = 1100 - k * 230;
        const y = 800 - (k + 1) * 130;
        return (
          <g key={k}>
            <rect x={G - w / 2} y={y} width={w} height={130} fill="#cfeaf4" {...O} />
            {Array.from({ length: Math.round(w / 70) }, (_, j) => (
              <path key={j} d={`M ${G - w / 2 + j * 70} ${y} L ${G - w / 2 + j * 70} ${y + 130}`} stroke={PAL.paper} strokeWidth={5} />
            ))}
            <path d={`M ${G - w / 2} ${y + 65} L ${G + w / 2} ${y + 65}`} stroke={PAL.paper} strokeWidth={5} />
          </g>
        );
      })}
      <path d={`M ${G - 140} 280 L ${G} 200 L ${G + 140} 280 Z`} fill="#cfeaf4" {...O} />
      <ellipse cx={1450} cy={560} rx={160} ry={160} fill="#cfeaf4" {...O} />
      {/* inside */}
      <rect x={1700} y={-80} width={2100} height={862} fill="#e8f4e4" stroke="none" />
      <path d={`M 1700 -80 ${Array.from({ length: 15 }, (_, k) => `L ${1700 + k * 140} 120 L ${1770 + k * 140} -80`).join(" ")}`} fill="none" stroke={PAL.paper} strokeWidth={8} />
      <Floor x={1700} w={2100} c="#a9744f" />
      <rect x={1680} y={-80} width={40} height={862} fill={PAL.paper} {...O} />
      {/* oxygen gauge */}
      <g {...O}>
        <circle cx={DOME.gauge} cy={330} r={90} fill={PAL.paper} strokeWidth={4} />
        <path d={`M ${DOME.gauge - 70} 330 A 70 70 0 0 1 ${DOME.gauge + 70} 330`} fill="none" stroke={PAL.blue} strokeWidth={10} />
        <path d={`M ${DOME.gauge} 330 L ${DOME.gauge + Math.sin((angle * Math.PI) / 180) * 64} ${330 - Math.cos((angle * Math.PI) / 180) * 64}`} strokeWidth={6} />
        <circle cx={DOME.gauge} cy={330} r={7} fill={INK} />
      </g>
      <Txt x={DOME.gauge} y={460} t="OXYGEN" size={28} color={PAL.navy} />
      {/* banana plants + a planted bed */}
      <g {...O}>
        {[0, 1].map((k) => (
          <g key={k} transform={`translate(${DOME.plants + k * 120} 0)`}>
            <path d={`M 0 ${FEET - 120} L 0 420`} strokeWidth={14} stroke={INK} />
            <path d={`M 0 ${FEET - 120} L 0 420`} strokeWidth={10} stroke="#7fae5a" />
            <path d="M 0 430 Q -120 380 -150 470 Q -60 440 0 450 Z M 0 430 Q 120 370 160 460 Q 60 440 0 450 Z M 0 440 Q -40 330 20 300 Q 20 380 0 440 Z" fill="#6fb07f" />
          </g>
        ))}
        <rect x={DOME.plants - 120} y={FEET - 120} width={400} height={120} rx={10} fill="#8a5a2b" />
        {[0, 1, 2, 3, 4].map((k) => (
          <path key={k} d={`M ${DOME.plants - 90 + k * 80} ${FEET - 120} q -20 -40 0 -60 q 20 20 0 60`} fill="#6fb07f" />
        ))}
      </g>
      <Table x={DOME.tableA} top={FEET - 270} w={520} c={PAL.mustard} />
      <Table x={DOME.tableB} top={FEET - 270} w={520} c={PAL.sky} />
      <Txt x={DOME.tableA} y={FEET - 190} t="TABLE A" size={26} color={PAL.navy} />
      <Txt x={DOME.tableB} y={FEET - 190} t="TABLE B" size={26} color={PAL.navy} />
      {children}
    </g>
  );
};

// =================================================================== 13. ETHAN'S CITY (Ch 8 + end): bedroom → street → café → park
/** World 4400: BEDROOM AT 2 AM (0–1200; dark blue, phone glow) · MORNING STREET (1200–2400; sunrise, pavement, a tree) ·
 *  CAFÉ (2400–3500; counter, espresso machine, barista spot) · PARK BENCH (3500–4400; bench under a tree). */
export const CITY_W = 4400;
export const CITY = { bed: 600, clock: 1020, walk: 1800, counter: 3000, barista: 3230, bench: 3950 } as const;
export const City: React.FC<Kids & { readonly time?: string; readonly sunrise?: number }> = ({ children, time = "2:14", sunrise = 1 }) => (
  <g>
    {/* bedroom */}
    <Wall w={1200} c="#3e4470" />
    <Floor w={1200} c="#2f3456" />
    <Window x={160} y={170} w={300} h={260} sky="#1f2238" frame="#59608c">
      <circle cx={400} cy={230} r={28} fill="#fff3b0" stroke="none" />
    </Window>
    <Bed x={CITY.bed} y={FEET} w={720} sheet="#6f8fd0" />
    <g {...O}>
      <rect x={CITY.clock - 90} y={FEET - 200} width={180} height={200} fill="#59608c" />
      <rect x={CITY.clock - 70} y={FEET - 248} width={140} height={48} rx={8} fill="#232640" />
    </g>
    <Txt x={CITY.clock} y={FEET - 212} t={time} size={32} color="#ffb48a" />
    <rect x={1180} y={-80} width={40} height={862} fill="#59608c" {...O} />
    {/* street at sunrise */}
    <rect x={1220} y={-80} width={1180} height={900} fill={sunrise > 0.5 ? "#ffd9a8" : "#9fb6d9"} stroke="none" />
    <circle cx={1500} cy={560} r={110} fill="#ffb347" {...O} opacity={sunrise} />
    {[1300, 1640, 2050].map((bx, k) => (
      <rect key={bx} x={bx} y={300 + k * 60} width={300} height={500 - k * 60} fill={[PAL.lavender, "#f2c6b0", PAL.sky][k]} {...O} />
    ))}
    <Floor x={1220} w={1180} y={800} c="#c9ced6" />
    <Tree x={2250} s={0.8} c="#7fbf8a" />
    {/* café */}
    <rect x={2400} y={-80} width={1100} height={862} fill="#f6e3c8" stroke="none" />
    <Floor x={2400} w={1100} c="#a9744f" />
    <rect x={2380} y={-80} width={40} height={862} fill="#c98f5a" {...O} />
    <g {...O}>
      <rect x={CITY.counter - 400} y={FEET - 300} width={500} height={300} fill="#b5523b" />
      <rect x={CITY.counter - 420} y={FEET - 320} width={540} height={30} rx={6} fill={PAL.wood} />
      <rect x={CITY.counter - 330} y={FEET - 470} width={140} height={150} rx={14} fill="#c0c6cf" />
      <rect x={CITY.counter - 310} y={FEET - 450} width={100} height={36} rx={6} fill="#5c6672" />
      <rect x={2700} y={180} width={500} height={110} rx={12} fill="#3d405b" />
    </g>
    <Txt x={2950} y={250} t="COFFEE" size={40} color={PAL.mustard} />
    {/* park */}
    <rect x={3500} y={-80} width={1100} height={900} fill="#cfeaf4" stroke="none" />
    <rect x={3500} y={600} width={1100} height={200} fill="#a8d5a0" stroke="none" />
    <Floor x={3500} w={1100} y={800} c="#8fc485" />
    <rect x={3480} y={-80} width={40} height={862} fill="#a9744f" {...O} />
    <Tree x={4250} s={1.05} />
    <g {...O}>
      <rect x={CITY.bench - 220} y={FEET - 200} width={440} height={26} rx={8} fill={PAL.wood} />
      <rect x={CITY.bench - 220} y={FEET - 300} width={440} height={22} rx={8} fill={PAL.wood} />
      <rect x={CITY.bench - 200} y={FEET - 174} width={20} height={174} fill="#5c6672" />
      <rect x={CITY.bench + 180} y={FEET - 174} width={20} height={174} fill="#5c6672" />
    </g>
    {children}
  </g>
);

// =================================================================== 14. SKIT STAGE (deadpan two-shot) with a painted backdrop
export type SkitBack = "cave" | "cot" | "ice" | "hut" | "desk" | "door" | "dome" | "bed";
const SKIT_SKY: Record<SkitBack, string> = { cave: "#33416e", cot: "#dfe6ee", ice: "#dff4ff", hut: "#f2dfb4", desk: "#e6eefb", door: "#f6e3c8", dome: "#e8f4e4", bed: "#3e4470" };
export const SkitSet: React.FC<Kids & { readonly back?: SkitBack }> = ({ children, back = "desk" }) => (
  <g>
    <rect x={-80} y={-80} width={2080} height={1240} fill={SKIT_SKY[back]} stroke="none" />
    <rect x={-80} y={780} width={2080} height={380} fill="#b8bec7" stroke="none" />
    <path d="M -80 780 L 2000 780" {...O} strokeWidth={1.6} />
    {back === "cave" && <path d="M -80 120 L 200 260 L 420 140 L 700 300 L 980 160 L 1260 290 L 1560 150 L 2000 260 L 2000 -80 L -80 -80 Z" fill="#5b6a9e" {...O} />}
    {back === "ice" && <rect x={720} y={180} width={480} height={300} rx={20} fill="#ffffff" {...O} />}
    {back === "bed" && <circle cx={1640} cy={220} r={46} fill="#fff3b0" {...O} />}
    {children}
  </g>
);

export const PLACES = ["Cave", "Bunker", "HeadRoom", "McGill", "Lab50", "Station", "Hut", "Ridge", "ScannerRoom", "Prison", "Nursery", "Dome", "City", "SkitSet"] as const;
