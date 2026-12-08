// Story 15 v2 (2026-12-01, Claude) — Part 2's 1900s room (own set) + small props.
//  HIST (6000 wide, warm sepia-cream 1900s): ARCHIVE WALL 0–1500 (old ads + "7 in 100 cabinets" chart) ·
//  HOPKINS' OFFICE 1500–2950 (desk, book stack, failed-toothpaste shelf) · BILLBOARD 2950–4400 (the ad line between two
//  real 1929 Pepsodent magazine ads) · RESULT 4400–6000 (7% → 65% bars + school toothbrush-drill photo).
import React from "react";
import { INK, O, PAL } from "./cast";
import { clamp01 } from "./kit";
import { NEO, NeonGroup, NeonProp, rectProp } from "./neon";
import { Divider, FEET, Floor, Wall } from "./places";
import { L } from "./qa";
import { T, textW } from "./home";

type Kids = { readonly children?: React.ReactNode };
const BG: React.FC<Kids> = ({ children }) => <L kind="bg">{children}</L>;

export const HIST_W = 6000;
export const HIST = {
  adWide: 760,
  colgate: 280,
  chart: 1130,
  hostA: 1440,
  bottle: 1600,
  desk: 2250,
  shelf: 2250,
  hostB: 3000,
  adL: 3170,
  board: 3800,
  adR: 4430,
  hostC: 4560,
  bars: 5100,
  drill: 5650,
} as const;
export const DESK_TOP = FEET - 300;
const HIST_NEON: readonly NeonProp[] = [
  rectProp("board", HIST.board - 350, 170, 700, 470, 14, NEO.gold, 4),
  rectProp("chart", HIST.chart - 230, 330, 460, 420, 14, NEO.cyan, 3.4),
  rectProp("bars", HIST.bars - 260, 200, 520, 560, 14, NEO.pink, 3.6),
];

export const HistoryRoom: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={1580} c="#f3e2c0" />
      <Wall x={1500} w={1450} c="#e9d7b2" />
      <Wall x={2950} w={1450} c="#f6e7c8" />
      <Wall x={4400} w={1680} c="#efe0bf" />
      <Floor x={-80} w={HIST_W + 160} c="#a9774f" />
      {Array.from({ length: 34 }, (_, i) => (
        <path key={i} d={`M ${-80 + i * 180} 780 L ${-80 + i * 180} 1160`} stroke="#94653f" strokeWidth={3} />
      ))}
      <rect x={-80} y={660} width={HIST_W + 160} height={120} fill="#dcc293" stroke={INK} strokeWidth={2} />
      <Divider x={1500} c="#d9c294" />
      <Divider x={2950} c="#d9c294" />
      <Divider x={4400} c="#d9c294" />
      <g {...O}>
        {/* chart board for "7 in 100" */}
        <rect x={HIST.chart - 230} y={330} width={460} height={420} rx={14} fill="#fffaf0" />
        {/* office: desk + legs */}
        <rect x={HIST.desk - 330} y={DESK_TOP} width={660} height={30} rx={6} fill={PAL.woodDark} />
        <rect x={HIST.desk - 300} y={DESK_TOP + 30} width={26} height={FEET - DESK_TOP - 30} fill={PAL.woodDark} />
        <rect x={HIST.desk + 274} y={DESK_TOP + 30} width={26} height={FEET - DESK_TOP - 30} fill={PAL.woodDark} />
        {/* failed-toothpaste shelf */}
        <rect x={HIST.shelf - 190} y={200} width={380} height={18} rx={5} fill={PAL.woodDark} />
        {/* billboard */}
        <rect x={HIST.board - 370} y={150} width={740} height={510} rx={12} fill={PAL.woodDark} />
        <rect x={HIST.board - 350} y={170} width={700} height={470} rx={6} fill="#fff6dc" />
        <rect x={HIST.board - 300} y={660} width={26} height={FEET - 660} fill={PAL.woodDark} />
        <rect x={HIST.board + 274} y={660} width={26} height={FEET - 660} fill={PAL.woodDark} />
        {/* result board */}
        <rect x={HIST.bars - 260} y={200} width={520} height={560} rx={14} fill="#fffaf0" />
      </g>
      <NeonGroup props={HIST_NEON} />
    </BG>
    {children}
  </g>
);

/** A small toothpaste tube (failed brands on the shelf) — upright. */
export const Tube: React.FC<{ readonly x: number; readonly y: number; readonly c: string; readonly s?: number }> = ({ x, y, c, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4 / s}>
    <path d="M -22 -90 L 22 -90 L 26 0 L -26 0 Z" fill="#ffffff" />
    <rect x={-22} y={-70} width={44} height={46} rx={4} fill={c} />
    <rect x={-10} y={-106} width={20} height={16} rx={3} fill={PAL.navy} />
  </g>
);

/** Open book (page with a highlighted line). */
export const OpenBook: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly hl?: number; readonly p?: number }> = ({ x, y, s = 1, hl = 0, p = 1 }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.6}>
      <path d="M -300 -170 Q -150 -200 0 -160 L 0 170 Q -150 130 -300 160 Z" fill="#fffaf0" />
      <path d="M 300 -170 Q 150 -200 0 -160 L 0 170 Q 150 130 300 160 Z" fill="#fffaf0" />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <path d={`M -262 ${-120 + i * 34} L -40 ${-112 + i * 34}`} stroke="#b9ab94" strokeWidth={5} />
          <path d={`M 40 ${-112 + i * 34} L 262 ${-120 + i * 34}`} stroke="#b9ab94" strokeWidth={5} />
        </g>
      ))}
      {hl > 0.01 && <rect x={36} y={-14} width={232 * clamp01(hl)} height={30} fill="#ffe14d" opacity={0.75} stroke="none" />}
    </g>
  );

const LIT = [3, 18, 34, 41, 57, 76, 92, 9, 25, 63];
/** "7 in 100" grid of little bathroom cabinets; `n` of them hold a tube (lit one by one as k goes 0 → 1). */
export const CabinetGrid: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly n: number; readonly k: number }> = ({ x, y, p, n, k }) => {
  if (p <= 0.01) return null;
  const cells = [];
  for (let i = 0; i < 100; i++) {
    const cx = x - 180 + (i % 10) * 40;
    const cy = y - 165 + Math.floor(i / 10) * 36;
    const idx = LIT.indexOf(i);
    const on = idx >= 0 && idx < Math.round(n * clamp01(k));
    cells.push(
      <g key={i}>
        <rect x={cx - 15} y={cy - 13} width={30} height={26} rx={4} fill={on ? "#ffe9a8" : "#e6ddcb"} stroke={INK} strokeWidth={1.6} />
        {on ? <rect x={cx - 3} y={cy - 9} width={6} height={18} rx={2} fill={PAL.coral} stroke="none" /> : null}
      </g>,
    );
  }
  return <g opacity={clamp01(p * 1.6)}>{cells}</g>;
};

/** Two-bar result chart (from → to, in %). */
export const TwoBars: React.FC<{ readonly x: number; readonly y: number; readonly a: number; readonly b: number; readonly ka: number; readonly kb: number; readonly la: string; readonly lb: string }> = ({ x, y, a, b, ka, kb, la, lb }) => {
  const H = 380;
  const bar = (bx: number, v: number, k: number, c: string, lab: string) => {
    const h = (H * v * clamp01(k)) / 100;
    return (
      <g>
        <rect x={bx - 70} y={y - h} width={140} height={h} rx={8} fill={c} stroke={INK} strokeWidth={2.6} />
        {k > 0.05 && <T x={bx} y={y - h - 18} t={`${Math.round(v * clamp01(k))}%`} size={56} c={INK} />}
        <T x={bx} y={y + 50} t={lab} size={34} c={PAL.navy} />
      </g>
    );
  };
  return (
    <g>
      <path d={`M ${x - 220} ${y} L ${x + 220} ${y}`} stroke={INK} strokeWidth={3} />
      {bar(x - 110, a, ka, "#c9b48c", la)}
      {bar(x + 110, b, kb, PAL.teal, lb)}
    </g>
  );
};

/** Quote card in vintage ad lettering (lines given, sized to fit the box). */
export const AdQuote: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly lines: readonly string[]; readonly p: readonly number[] }> = ({ x, y, w, lines, p }) => (
  <g>
    {lines.map((ln, i) => {
      const size = Math.min(62, (w - 40) / Math.max(1, ln.length * 0.66));
      return p[i] > 0.01 ? (
        <T key={i} x={x} y={y + i * 82} t={ln} size={size} c={i === lines.length - 1 ? "#b23a2a" : "#3a2a1c"} o={clamp01(p[i] * 1.6)} />
      ) : null;
    })}
  </g>
);

export const widthOf = textW;
