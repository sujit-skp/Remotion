// Story 17 · Part 4 worlds (Claude, 2026-12-09).
//  CLUES  — a mint "memory workshop" wall: a big framed memory (the bakery street, drawn) left, room on the right for
//           the clue tags / the overlap circles / the pictured-twenty-times card. Host right.
//  SOURCES — a lilac pinboard wall with two source frames (THROUGH THE WINDOW · RUTH, AFTERWARDS), a strip of chips
//           below, the cab-window card in the middle later. Host right.
//  LAB    — a 1974 seminar room (mustard wall): portrait frame far left (Elizabeth Loftus, real photo), projection screen
//           in the middle, a board far right. A zoom on the screen keeps the portrait and the board out of frame.
import React from "react";
import { INK, O, PAL } from "./cast";
import { T } from "./common";
import { NEO, NeonGroup, NeonProp, rectProp } from "./neon";
import { L } from "./qa";

// ================================================================== CLUES
export const CLUES_W = 1920;
export const FLOOR4 = 872;
export const MEM = { x: 150, y: 190, w: 600, h: 400 } as const; // framed memory (image area)
export const CLUES_HOST = { x: 1780, y: 905 } as const;

export const CluesWall: React.FC<{ readonly memory: React.ReactNode; readonly children?: React.ReactNode }> = ({ memory, children }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={CLUES_W + 200} height={FLOOR4 + 100} fill="#d4efe4" stroke="none" />
      <rect x={-100} y={FLOOR4} width={CLUES_W + 200} height={400} fill="#8fc2ab" stroke="none" />
      <rect x={-100} y={FLOOR4} width={CLUES_W + 200} height={6} fill="#6fa58c" stroke="none" />
    </L>
    <L kind="props">
      <rect x={MEM.x - 18} y={MEM.y - 18} width={MEM.w + 36} height={MEM.h + 36} rx={8} fill="#f2c14e" {...O} strokeWidth={3} />
      <svg x={MEM.x} y={MEM.y} width={MEM.w} height={MEM.h} viewBox="0 120 1920 1280" preserveAspectRatio="xMidYMid slice" overflow="hidden">
        {memory}
      </svg>
      <rect x={MEM.x} y={MEM.y} width={MEM.w} height={MEM.h} fill="none" stroke={INK} strokeWidth={2.4} />
      <rect x={MEM.x + MEM.w / 2 - 150} y={MEM.y + MEM.h + 34} width={300} height={50} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={2} />
      <T x={MEM.x + MEM.w / 2} y={MEM.y + MEM.h + 70} t="A MEMORY" size={32} c={PAL.navy} />
    </L>
    <NeonGroup props={CLUES_NEON} />
    {children}
  </g>
);
const CLUES_NEON: readonly NeonProp[] = [rectProp("memory", MEM.x - 28, MEM.y - 28, MEM.w + 56, MEM.h + 56, 12, NEO.cyan, 3.4)];

/** A clue tag on the clues wall (left x, centre y): icon circle + label. */
export const ClueTag: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly icon: React.ReactNode; readonly o?: number }> = ({ x, y, t, p, icon, o = 1 }) =>
  p <= 0.01 ? null : (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)})`} opacity={Math.min(1, p * 1.6) * o}>
        <rect x={0} y={-50} width={560} height={100} rx={20} fill="#ffffff" {...O} strokeWidth={2.6} />
        <circle cx={58} cy={0} r={36} fill="#fff1d6" stroke={INK} strokeWidth={2.4} />
        <g transform="translate(58 0)">{icon}</g>
        <T x={118} y={12} t={t} size={36} c={PAL.navy} anchor="start" />
      </g>
    </L>
  );

// ================================================================== SOURCES
export const SRC_W = 1920;
export const SRC1 = { x: 160, y: 220, w: 640, h: 380 } as const; // image areas (top-left); title bands clear of the top pills
export const SRC2 = { x: 1000, y: 220, w: 640, h: 380 } as const;
export const SRC_HOST = { x: 1790, y: 905 } as const;

/** `neon1` / `neon2` fade each frame's neon with its frame (no glowing outline around nothing). */
export const SourcesWall: React.FC<{ readonly neon1?: number; readonly neon2?: number; readonly children?: React.ReactNode }> = ({ neon1 = 1, neon2 = 1, children }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={SRC_W + 200} height={FLOOR4 + 100} fill="#e6dcf7" stroke="none" />
      <rect x={-100} y={FLOOR4} width={SRC_W + 200} height={400} fill="#b9a6dc" stroke="none" />
      <rect x={-100} y={FLOOR4} width={SRC_W + 200} height={6} fill="#9a86c4" stroke="none" />
    </L>
    <g opacity={neon1}>
      <NeonGroup props={SRC_NEON.slice(0, 1)} />
    </g>
    <g opacity={neon2}>
      <NeonGroup props={SRC_NEON.slice(1)} />
    </g>
    {children}
  </g>
);
const SRC_NEON: readonly NeonProp[] = [
  rectProp("src1", SRC1.x - 30, SRC1.y - 84, SRC1.w + 60, SRC1.h + 114, 16, NEO.blue, 3.4),
  rectProp("src2", SRC2.x - 30, SRC2.y - 84, SRC2.w + 60, SRC2.h + 114, 16, NEO.orange, 3.4),
];

/** A source frame: title band + image area (`children` drawn in the image area, world coords). */
export const SourceFrame: React.FC<{ readonly r: { x: number; y: number; w: number; h: number }; readonly title: string; readonly c: string; readonly p: number; readonly dx?: number; readonly titleO?: number; readonly children?: React.ReactNode }> = ({ r, title, c, p, dx = 0, titleO = 1, children }) =>
  p <= 0.01 ? null : (
    <L kind="props">
      <g transform={`translate(${dx} 0) translate(${r.x + r.w / 2} ${r.y + r.h / 2}) scale(${Math.min(1.04, p)}) translate(${-(r.x + r.w / 2)} ${-(r.y + r.h / 2)})`} opacity={Math.min(1, p * 1.6)}>
        <rect x={r.x - 16} y={r.y - 70} width={r.w + 32} height={r.h + 86} rx={14} fill="#ffffff" {...O} strokeWidth={3} />
        <rect x={r.x - 16} y={r.y - 70} width={r.w + 32} height={58} rx={14} fill={c} {...O} strokeWidth={3} />
        <T x={r.x + r.w / 2} y={r.y - 29} t={title} size={32} c="#ffffff" o={titleO} />
        {titleO < 0.99 && <T x={r.x + r.w / 2} y={r.y - 27} t="?" size={40} c="#ffffff" o={1 - titleO} />}
        <clipPath id={`srcclip${r.x}`}>
          <rect x={r.x} y={r.y} width={r.w} height={r.h} />
        </clipPath>
        <g clipPath={`url(#srcclip${r.x})`}>{children}</g>
        <rect x={r.x} y={r.y} width={r.w} height={r.h} fill="none" stroke={INK} strokeWidth={2.4} />
      </g>
    </L>
  );

// ================================================================== LAB (1974)
export const LAB_W = 1920;
export const PORT = { x: 90, y: 170, w: 250, h: 340 } as const; // portrait image area
export const SCR = { x: 640, y: 150, w: 640, h: 360 } as const; // projection screen image area
export const BOARD4 = { x: 1590, y: 150, w: 280, h: 430 } as const;
export const LAB_HOST = { x: 470, y: 905 } as const;

export const Lab: React.FC<{ readonly portrait?: React.ReactNode; readonly screen?: React.ReactNode; readonly board?: React.ReactNode; readonly children?: React.ReactNode }> = ({ portrait, screen, board, children }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={LAB_W + 200} height={FLOOR4 + 100} fill="#f7e3a3" stroke="none" />
      <rect x={-100} y={FLOOR4} width={LAB_W + 200} height={400} fill="#b5835a" stroke="none" />
      <rect x={-100} y={FLOOR4} width={LAB_W + 200} height={6} fill="#8f6440" stroke="none" />
    </L>
    <L kind="props">
      {/* portrait frame */}
      <rect x={PORT.x - 16} y={PORT.y - 16} width={PORT.w + 32} height={PORT.h + 32} rx={6} fill="#7a4e2d" {...O} strokeWidth={3} />
      {portrait ?? <rect x={PORT.x} y={PORT.y} width={PORT.w} height={PORT.h} fill="#e8d7b0" stroke="none" />}
      <rect x={PORT.x} y={PORT.y} width={PORT.w} height={PORT.h} fill="none" stroke={INK} strokeWidth={2} />
      {/* projection screen on its stand + a 1970s projector */}
      <rect x={SCR.x - 20} y={SCR.y - 30} width={SCR.w + 40} height={18} rx={8} fill="#5b5f6b" stroke={INK} strokeWidth={2} />
      <rect x={SCR.x + SCR.w / 2 - 6} y={SCR.y + SCR.h} width={12} height={FLOOR4 - (SCR.y + SCR.h)} fill="#5b5f6b" stroke="none" />
      <rect x={SCR.x - 12} y={SCR.y - 12} width={SCR.w + 24} height={SCR.h + 24} rx={6} fill="#ffffff" {...O} strokeWidth={2.6} />
      {screen ?? <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} fill="#eef2f6" stroke="none" />}
      <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} fill="none" stroke={INK} strokeWidth={2} />
      {/* board */}
      <rect x={BOARD4.x - 12} y={BOARD4.y - 12} width={BOARD4.w + 24} height={BOARD4.h + 24} rx={10} fill="#2f5d50" {...O} strokeWidth={3} />
      <rect x={BOARD4.x} y={BOARD4.y} width={BOARD4.w} height={BOARD4.h} rx={6} fill="#3f7a69" stroke="none" />
      {board}
    </L>
    <NeonGroup props={LAB_NEON} />
    {children}
  </g>
);
const LAB_NEON: readonly NeonProp[] = [
  rectProp("screen", SCR.x - 22, SCR.y - 22, SCR.w + 44, SCR.h + 44, 10, NEO.cyan, 3.4),
  rectProp("portrait", PORT.x - 26, PORT.y - 26, PORT.w + 52, PORT.h + 52, 8, NEO.gold, 3.4),
  rectProp("board4", BOARD4.x - 22, BOARD4.y - 22, BOARD4.w + 44, BOARD4.h + 44, 12, NEO.pink, 3.4),
];

/** A drawn speedometer (centre x, y, radius r), needle at `mph` (0–60), labelled ticks every 10. */
export const Speedo: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly mph: number; readonly marks?: readonly { readonly v: number; readonly t: string; readonly c: string; readonly o: number }[] }> = ({ x, y, r, mph, marks = [] }) => {
  const ang = (v: number) => Math.PI * (1.2 - (1.4 * v) / 60); // 0 mph lower-left → 60 mph lower-right
  const pt = (v: number, rr: number) => ({ x: x + Math.cos(ang(v)) * rr, y: y - Math.sin(ang(v)) * rr });
  const n = pt(mph, r - 34);
  return (
    <g>
      <circle cx={x} cy={y} r={r + 14} fill="#2b2d33" {...O} strokeWidth={3} />
      <circle cx={x} cy={y} r={r} fill="#fffaf0" stroke={INK} strokeWidth={2} />
      {Array.from({ length: 13 }, (_, i) => {
        const v = i * 5;
        const a = pt(v, r - 6);
        const b = pt(v, r - (i % 2 ? 22 : 34));
        return <path key={i} d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`} stroke={INK} strokeWidth={i % 2 ? 2.4 : 4} />;
      })}
      {[0, 20, 40, 60].map((v) => {
        const p = pt(v, r - 56);
        return <T key={v} x={p.x} y={p.y + 11} t={String(v)} size={30} c={PAL.navy} />;
      })}
      {marks.map((m) => {
        const a = pt(m.v, r + 30);
        const b = pt(m.v, r - 40);
        return m.o > 0.01 ? (
          <g key={m.t} opacity={m.o}>
            <path d={`M ${b.x} ${b.y} L ${a.x} ${a.y}`} stroke={m.c} strokeWidth={6} strokeLinecap="round" />
          </g>
        ) : null;
      })}
      <path d={`M ${x} ${y} L ${n.x} ${n.y}`} stroke="#e0402f" strokeWidth={9} strokeLinecap="round" />
      <circle cx={x} cy={y} r={16} fill={INK} stroke="none" />
      <T x={x} y={y + r * 0.55} t="MPH" size={30} c={PAL.navy} />
    </g>
  );
};
