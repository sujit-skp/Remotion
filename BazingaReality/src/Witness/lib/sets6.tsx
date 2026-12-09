// Story 17 · Part 6 worlds (Claude, 2026-12-09).
//  DESKS — two writing booths split by a wall (Vic left on blue, Bea right on coral), each with a statement sheet on
//          the wall; a framed Flow photo high over the wall.
//  CAFE  — a warm café wall: BISTRO sign, a big wall frame (Flow), three friends left, the host right ("you").
//  BOOKS — the bookkeeping lab: two video screens (A left, B right), a viewer under each, plaques in the middle.
import React from "react";
import { INK, O, PAL } from "./cast";
import { T } from "./common";
import { NEO, NeonGroup, NeonProp, rectProp } from "./neon";
import { L } from "./qa";

export const W6 = 1920;
export const FLOOR6 = 872;

// ================================================================== DESKS
export const SHEET_VIC = { x: 110, y: 370, w: 520, h: 330 } as const;
export const SHEET_BEA = { x: 1290, y: 370, w: 520, h: 330 } as const;
export const FRAME6 = { x: 960, y: 205, w: 440, h: 248 } as const; // centre (Flow s22)
export const STRIP6 = { x: 960, y: 230 } as const; // the "four sentences" strip (centre)

export const Desks: React.FC<{ readonly children?: React.ReactNode }> = ({ children }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={1060} height={FLOOR6 + 100} fill="#dbe8fb" stroke="none" />
      <rect x={960} y={-100} width={1060} height={FLOOR6 + 100} fill="#fde2d6" stroke="none" />
      <rect x={-100} y={FLOOR6} width={W6 + 200} height={400} fill="#b9a68f" stroke="none" />
      <rect x={-100} y={FLOOR6} width={W6 + 200} height={6} fill="#9a8770" stroke="none" />
    </L>
    <L kind="props">
      <rect x={928} y={-100} width={64} height={FLOOR6 + 100} fill="#8d96a8" {...O} strokeWidth={3} />
      {[SHEET_VIC, SHEET_BEA].map((r, i) => (
        <g key={i}>
          <rect x={r.x - 12} y={r.y - 12} width={r.w + 24} height={r.h + 24} rx={8} fill={i === 0 ? "#3f6fb5" : "#c8553d"} {...O} strokeWidth={3} />
          <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={4} fill="#fffdf6" stroke={INK} strokeWidth={2} />
          {[0, 1, 2, 3, 4].map((k) => (
            <path key={k} d={`M ${r.x + 24} ${r.y + 112 + k * 50} L ${r.x + r.w - 24} ${r.y + 112 + k * 50}`} stroke="#d6dde6" strokeWidth={2} />
          ))}
          <T x={r.x + r.w / 2} y={r.y + 48} t={i === 0 ? "VIC'S STATEMENT" : "BEA'S STATEMENT"} size={32} c={i === 0 ? "#2f5bb5" : "#a8432f"} />
        </g>
      ))}
    </L>
    <NeonGroup props={DESK_NEON} />
    {children}
  </g>
);
const DESK_NEON: readonly NeonProp[] = [
  rectProp("sheet-v", SHEET_VIC.x - 22, SHEET_VIC.y - 22, SHEET_VIC.w + 44, SHEET_VIC.h + 44, 10, NEO.blue, 3.4),
  rectProp("sheet-b", SHEET_BEA.x - 22, SHEET_BEA.y - 22, SHEET_BEA.w + 44, SHEET_BEA.h + 44, 10, NEO.orange, 3.4),
];

// ================================================================== CAFE
export const CAFE_FRAME = { x: 1240, y: 270, w: 480, h: 270 } as const; // centre (Flow s23 / s24 / the loop card)
export const CAFE_HOST = { x: 1790, y: 905 } as const;
export const FRIENDS_X = [260, 480, 700] as const;

export const Cafe: React.FC<{ readonly children?: React.ReactNode }> = ({ children }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={W6 + 200} height={FLOOR6 + 100} fill="#fbe7c6" stroke="none" />
      <rect x={-100} y={560} width={W6 + 200} height={FLOOR6 - 560} fill="#f3d3a0" stroke="none" />
      <rect x={-100} y={556} width={W6 + 200} height={8} fill="#d9a865" stroke="none" />
      <rect x={-100} y={FLOOR6} width={W6 + 200} height={400} fill="#a9774f" stroke="none" />
      <rect x={-100} y={FLOOR6} width={W6 + 200} height={6} fill="#875a37" stroke="none" />
    </L>
    <L kind="props">
      <rect x={180} y={80} width={600} height={110} rx={18} fill="#7a3b2e" {...O} strokeWidth={3} />
      <T x={480} y={152} t="BISTRO" size={60} c="#ffd166" />
      <rect x={CAFE_FRAME.x - CAFE_FRAME.w / 2 - 16} y={CAFE_FRAME.y - CAFE_FRAME.h / 2 - 16} width={CAFE_FRAME.w + 32} height={CAFE_FRAME.h + 32} rx={8} fill="#5b3a29" {...O} strokeWidth={3} />
      <rect x={CAFE_FRAME.x - CAFE_FRAME.w / 2} y={CAFE_FRAME.y - CAFE_FRAME.h / 2} width={CAFE_FRAME.w} height={CAFE_FRAME.h} fill="#fff6e6" stroke={INK} strokeWidth={2} />
    </L>
    <NeonGroup props={CAFE_NEON} />
    {children}
  </g>
);
const CAFE_NEON: readonly NeonProp[] = [
  rectProp("bistro", 168, 68, 624, 134, 22, NEO.gold, 3.4),
  rectProp("cafe-frame", CAFE_FRAME.x - CAFE_FRAME.w / 2 - 26, CAFE_FRAME.y - CAFE_FRAME.h / 2 - 26, CAFE_FRAME.w + 52, CAFE_FRAME.h + 52, 10, NEO.pink, 3.4),
];

// ================================================================== BOOKS (the bookkeeping lab)
export const VID_A = { x: 130, y: 104, w: 620, h: 310 } as const; // label ends ≈ 480, above the viewers' heads (≈ 512)
export const VID_B = { x: 1170, y: 104, w: 620, h: 310 } as const;
export const VIEWER_X = [440, 1480] as const;

/** The same small scene in both videos (a room, a person at a table); `detail` = the extra thing only this video shows. */
export const VideoScene: React.FC<{ readonly r: { x: number; y: number; w: number; h: number }; readonly detail: "book" | "hat"; readonly ring: number }> = ({ r, detail, ring }) => {
  const cx = r.x + r.w / 2;
  const fy = r.y + r.h - 60;
  return (
    <g>
      <rect x={r.x} y={r.y} width={r.w} height={r.h} fill="#e8eef6" stroke="none" />
      <rect x={r.x} y={fy} width={r.w} height={60} fill="#c9b79c" stroke="none" />
      <rect x={r.x + 60} y={r.y + 40} width={140} height={110} rx={6} fill="#bfe3f5" stroke={INK} strokeWidth={2} />
      <rect x={cx - 110} y={fy - 70} width={220} height={16} rx={4} fill="#8d5a3b" stroke={INK} strokeWidth={2} />
      <rect x={cx - 96} y={fy - 54} width={10} height={54} fill="#8d5a3b" stroke="none" />
      <rect x={cx + 86} y={fy - 54} width={10} height={54} fill="#8d5a3b" stroke="none" />
      <circle cx={cx - 170} cy={fy - 170} r={26} fill="#f2c9a5" stroke={INK} strokeWidth={2} />
      <path d={`M ${cx - 170} ${fy - 144} L ${cx - 170} ${fy - 60} M ${cx - 170} ${fy - 120} L ${cx - 130} ${fy - 96} M ${cx - 170} ${fy - 60} L ${cx - 190} ${fy} M ${cx - 170} ${fy - 60} L ${cx - 150} ${fy}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      {detail === "book" ? (
        <g>
          <rect x={cx + 10} y={fy - 96} width={64} height={26} rx={3} fill="#e0402f" stroke={INK} strokeWidth={2} />
          {ring > 0.01 && <circle cx={cx + 42} cy={fy - 83} r={52} fill="none" stroke="#e0402f" strokeWidth={5} strokeDasharray="10 8" opacity={ring} />}
        </g>
      ) : (
        <g>
          <path d={`M ${cx + 150} ${fy - 20} q 30 -60 60 0 Z`} fill="#3b6fd8" stroke={INK} strokeWidth={2} />
          <rect x={cx + 136} y={fy - 22} width={88} height={10} rx={4} fill="#3b6fd8" stroke={INK} strokeWidth={2} />
          {ring > 0.01 && <circle cx={cx + 180} cy={fy - 34} r={56} fill="none" stroke="#3b6fd8" strokeWidth={5} strokeDasharray="10 8" opacity={ring} />}
        </g>
      )}
    </g>
  );
};

export const Books: React.FC<{ readonly a: React.ReactNode; readonly b: React.ReactNode; readonly children?: React.ReactNode }> = ({ a, b, children }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={W6 + 200} height={FLOOR6 + 100} fill="#e9f4dc" stroke="none" />
      <rect x={-100} y={FLOOR6} width={W6 + 200} height={400} fill="#a8c48a" stroke="none" />
      <rect x={-100} y={FLOOR6} width={W6 + 200} height={6} fill="#86a66a" stroke="none" />
    </L>
    <L kind="props">
      {[
        { r: VID_A, c: a, t: "VIDEO A" },
        { r: VID_B, c: b, t: "VIDEO B" },
      ].map(({ r, c, t }) => (
        <g key={t}>
          <rect x={r.x - 16} y={r.y - 16} width={r.w + 32} height={r.h + 32} rx={14} fill="#2b2d33" {...O} strokeWidth={3} />
          <svg x={r.x} y={r.y} width={r.w} height={r.h} overflow="hidden">
            <g transform={`translate(${-r.x} ${-r.y})`}>{c}</g>
          </svg>
          <rect x={r.x + r.w / 2 - 80} y={r.y + r.h + 22} width={160} height={44} rx={10} fill="#ffffff" stroke={INK} strokeWidth={2} />
          <T x={r.x + r.w / 2} y={r.y + r.h + 54} t={t} size={30} c={PAL.navy} />
        </g>
      ))}
    </L>
    <NeonGroup props={BOOKS_NEON} />
    {children}
  </g>
);
const BOOKS_NEON: readonly NeonProp[] = [
  rectProp("vid-a", VID_A.x - 26, VID_A.y - 26, VID_A.w + 52, VID_A.h + 52, 18, NEO.cyan, 3.4),
  rectProp("vid-b", VID_B.x - 26, VID_B.y - 26, VID_B.w + 52, VID_B.h + 52, 18, NEO.purple, 3.4),
];
