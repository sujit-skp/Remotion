// Story 16 (Bed) — Part 5 pieces (Claude, 2026-12-02).
//  MOVES board (soft mattress: sunk + still vs floor: shift counter; leg with the IT band; gravel) · MuteNerve (the
//  question: a bed engineered to silence the warning nerves) · HISTORY TIMELINE (6400 wide): a long wall with era stations
//  200,000 YEARS AGO (cave, grass over ash) · HUNTER-GATHERERS (earth, hides, reeds, leaves) · RAISED FRAMES (rope
//  lattice, straw tick, wool pad) · LATE 20TH CENTURY (the foam block, pillow-top tower) — and a time ribbon along the floor.
import React from "react";
import { INK, O, PAL } from "./cast";
import { T } from "./common";
import { clamp01 } from "./kit";
import { NEO, NeonGroup, NeonProp, rectProp } from "./neon";
import { FEET, Floor, Wall } from "./places";
import { L } from "./qa";

type Kids = { readonly children?: React.ReactNode };
const BG: React.FC<Kids> = ({ children }) => <L kind="bg">{children}</L>;

/** A small side-view sleeper lying on a surface (for icons): sunk 0–1 sinks it into a soft block. */
export const MiniSleeper: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly sunk?: number; readonly roll?: number; readonly c?: string }> = ({ x, y, s = 1, sunk = 0, roll = 0, c = "#6f7fd0" }) => (
  <g transform={`translate(${x} ${y + sunk * 26 * s}) scale(${s}) rotate(${roll})`} {...O} strokeWidth={2.6 / s}>
    <circle cx={-120} cy={-34} r={30} fill="#ffd9c0" />
    <path d="M -90 -54 L 120 -50 Q 140 -30 120 -10 L -90 -14 Z" fill={c} />
  </g>
);

/** A leg (side view) with the iliotibial band down the outside of the thigh highlighted (glow 0–1). */
export const ITBandLeg: React.FC<{ readonly x: number; readonly y: number; readonly glow: number }> = ({ x, y, glow }) => (
  <g transform={`translate(${x} ${y})`} {...O} strokeWidth={3}>
    <path d="M -60 -260 Q -80 -120 -40 0 L 30 0 Q 40 -120 50 -260 Z" fill="#ffd9c0" />
    <path d="M -40 0 Q -46 120 -30 230 L 20 230 Q 34 120 30 0 Z" fill="#ffd9c0" />
    <ellipse cx={-6} cy={4} rx={36} ry={24} fill="#f6c6a8" />
    <path d="M -64 -250 Q -84 -120 -46 -6" fill="none" stroke={glow > 0.01 ? "#e0601f" : "#d8a588"} strokeWidth={12 + 6 * glow} strokeLinecap="round" opacity={0.6 + 0.4 * glow} />
    <path d="M -30 230 L -40 270 L 60 270 L 20 230 Z" fill="#ffd9c0" />
  </g>
);

/** Gravel under a bare foot. */
export const Gravel: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g {...O} strokeWidth={2}>
    {Array.from({ length: 18 }, (_, i) => (
      <ellipse key={i} cx={x - 170 + (i % 9) * 40 + (i > 8 ? 20 : 0)} cy={y + (i > 8 ? 26 : 0)} rx={18} ry={12} fill={["#b8ad97", "#9e9580", "#c9bfa8"][i % 3]} />
    ))}
  </g>
);

/** A nerve with a mute icon over it (`mute` 0–1). */
export const MuteNerve: React.FC<{ readonly x: number; readonly y: number; readonly mute: number; readonly now: number }> = ({ x, y, mute, now }) => (
  <g transform={`translate(${x} ${y})`} {...O} strokeWidth={3}>
    <path d={`M -220 0 ${Array.from({ length: 10 }, (_, i) => `L ${-200 + i * 44} ${i % 2 ? -26 : 26}`).join(" ")}`} fill="none" stroke={mute > 0.5 ? "#c9d3dd" : Math.sin(now * 10) > 0 ? "#ffd23f" : "#f2a900"} strokeWidth={10} strokeLinejoin="round" />
    {mute > 0.01 && (
      <g opacity={clamp01(mute)} transform="translate(0 -120)">
        <circle cx={0} cy={0} r={74} fill="#ffffff" />
        <path d="M -34 -16 L -16 -16 L 6 -38 L 6 38 L -16 16 L -34 16 Z" fill={PAL.navy} />
        <path d="M 22 -22 L 54 22 M 54 -22 L 22 22" stroke="#e0301e" strokeWidth={9} strokeLinecap="round" />
      </g>
    )}
  </g>
);

// ================================================================== HISTORY TIMELINE
export const HIST_W = 6400;
export const ERA = { cave: 900, hunter: 2300, frames: 3800, modern: 5350 } as const;
const HIST_NEON: readonly NeonProp[] = [
  rectProp("cave", ERA.cave - 600, 140, 1200, 640, 24, NEO.orange, 3.6),
  rectProp("frames", ERA.frames - 600, 140, 1200, 640, 24, NEO.gold, 3.6),
  rectProp("modern", ERA.modern - 640, 140, 1280, 640, 24, NEO.pink, 3.6),
];
export const HistoryTimeline: React.FC<Kids & { readonly ribbon: number }> = ({ children, ribbon }) => (
  <g>
    <BG>
      <Wall x={-80} w={HIST_W + 160} c="#f7e8d0" />
      <Floor x={-80} w={HIST_W + 160} c="#d8bf9a" />
      <g {...O} strokeWidth={2.8}>
        <rect x={ERA.cave - 600} y={140} width={1200} height={640} rx={24} fill="#fff3e2" />
        <rect x={ERA.hunter - 600} y={140} width={1200} height={640} rx={24} fill="#f2f7e8" />
        <rect x={ERA.frames - 600} y={140} width={1200} height={640} rx={24} fill="#fff8e6" />
        <rect x={ERA.modern - 640} y={140} width={1280} height={640} rx={24} fill="#fdf0f5" />
      </g>
      {/* the time ribbon along the floor */}
      <rect x={200} y={FEET - 30} width={(HIST_W - 400) * clamp01(ribbon)} height={36} rx={18} fill="#e0601f" opacity={0.85} stroke={INK} strokeWidth={2.4} />
      <NeonGroup props={HIST_NEON} />
    </BG>
    {children}
  </g>
);

/** Grass bedding over a pale ash layer, with a small fire (the cave station). */
export const GrassBed: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly now: number }> = ({ x, y, p, now }) =>
  p <= 0.01 ? null : (
    <g opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.4}>
      <rect x={x - 260} y={y - 10} width={520} height={30} rx={12} fill="#e6e1d6" />
      {Array.from({ length: 30 }, (_, i) => (
        <path key={i} d={`M ${x - 250 + i * 17} ${y - 8} q ${i % 2 ? 8 : -8} -40 ${i % 3 ? 16 : -6} -64`} stroke={["#a8b84a", "#c2c95a", "#8fa23a"][i % 3]} strokeWidth={5} fill="none" />
      ))}
      <T x={x} y={y + 70} t="GRASS OVER ASH" size={32} c={PAL.navy} />
      <g transform={`translate(${x + 360} ${y})`}>
        <path d="M -40 10 L 40 10 M -30 0 L 30 16" stroke="#7a5236" strokeWidth={10} />
        <path d={`M 0 -70 Q 26 -30 18 0 Q 0 10 -18 0 Q -26 -30 0 -70 Z`} fill="#ff8a3d" transform={`scale(1 ${1 + 0.1 * Math.sin(now * 12)})`} />
      </g>
    </g>
  );

/** A raised frame with a rope lattice + a thin pad (the ancient-frames station). */
export const RopeFrame: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly pad: number }> = ({ x, y, p, pad }) =>
  p <= 0.01 ? null : (
    <g opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.6}>
      <rect x={x - 300} y={y} width={600} height={30} rx={8} fill="#a9744f" />
      <rect x={x - 290} y={y + 30} width={26} height={120} fill="#7a5236" />
      <rect x={x + 264} y={y + 30} width={26} height={120} fill="#7a5236" />
      {Array.from({ length: 13 }, (_, i) => (
        <path key={`a${i}`} d={`M ${x - 280 + i * 46} ${y + 4} L ${x - 280 + i * 46} ${y + 26}`} stroke="#e9d3a0" strokeWidth={4} />
      ))}
      {pad > 0.01 && <rect x={x - 280} y={y - 26} width={560} height={26} rx={10} fill="#f2dfb4" opacity={pad} />}
    </g>
  );
