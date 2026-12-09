// Story 17 · Part 8 worlds (Claude, 2026-12-09).
//  OFFICE — Nina's office: a big cork board left (Nina's rule: event cards, lines, reason tags), a framed Flow photo
//           right, Nina's desk with a landline phone.
//  RECOG  — the recognition room: a class photo frame left (drawn, slightly blurred), a lineup wall right (height
//           chart, six grey silhouettes), Gary Wells' photo + plaques above the lineup, host between them.
import React from "react";
import { INK, O, PAL } from "./cast";
import { T } from "./common";
import { NEO, NeonGroup, NeonProp, rectProp } from "./neon";
import { L } from "./qa";

export const W8 = 1920;
export const FLOOR8 = 905;

// ================================================================== OFFICE
export const CORK = { x: 110, y: 110, w: 1000, h: 560 } as const;
export const OFLOW = { x: 1490, y: 205, w: 440, h: 248 } as const; // centre — caption ends above Nina's head (≈ 380)
export const DESK8 = { x: 1290, top: 735, w: 560 } as const;
export const NINA8_X = 1560;

/** The case photo pinned in the office frame whenever no Flow image is up: the street, drawn. */
const StreetPrint: React.FC = () => {
  const x0 = OFLOW.x - OFLOW.w / 2;
  const y0 = OFLOW.y - OFLOW.h / 2;
  return (
    <g>
      <rect x={x0} y={y0} width={OFLOW.w} height={OFLOW.h * 0.62} fill="#bfe3f5" stroke="none" />
      <rect x={x0 + 30} y={y0 + 50} width={150} height={104} fill="#f3d2a8" stroke={INK} strokeWidth={2} />
      <rect x={x0 + 50} y={y0 + 60} width={110} height={22} rx={4} fill="#7a4e2d" stroke="none" />
      <rect x={x0 + 210} y={y0 + 62} width={130} height={92} fill="#e1f0e6" stroke={INK} strokeWidth={2} />
      <rect x={x0 + 238} y={y0 + 70} width={74} height={18} rx={4} fill="#ffffff" stroke="#2f9f6f" strokeWidth={2} />
      <rect x={x0} y={y0 + OFLOW.h * 0.62} width={OFLOW.w} height={OFLOW.h * 0.38} fill="#8a909c" stroke="none" />
      <rect x={x0 + 60} y={y0 + 140} width={130} height={58} rx={6} fill="#3466c9" stroke={INK} strokeWidth={2} />
      <rect x={x0 + 200} y={y0 + 160} width={96} height={38} rx={10} fill="#c9ccd2" stroke={INK} strokeWidth={2} />
      <circle cx={x0 + 90} cy={y0 + 200} r={11} fill="#2b2d33" stroke="none" />
      <circle cx={x0 + 165} cy={y0 + 200} r={11} fill="#2b2d33" stroke="none" />
    </g>
  );
};

export const Office: React.FC<{ readonly flow?: React.ReactNode; readonly board?: React.ReactNode; readonly children?: React.ReactNode }> = ({ flow, board, children }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={W8 + 200} height={FLOOR8 + 100} fill="#efe6d8" stroke="none" />
      <rect x={-100} y={FLOOR8} width={W8 + 200} height={300} fill="#a89b8a" stroke="none" />
      <rect x={-100} y={FLOOR8} width={W8 + 200} height={6} fill="#8a7d6c" stroke="none" />
    </L>
    <L kind="props">
      <rect x={CORK.x - 16} y={CORK.y - 16} width={CORK.w + 32} height={CORK.h + 32} rx={14} fill="#8d5a3b" {...O} strokeWidth={3} />
      <rect x={CORK.x} y={CORK.y} width={CORK.w} height={CORK.h} rx={8} fill="#d9b07a" stroke={INK} strokeWidth={2} />
      <rect x={OFLOW.x - OFLOW.w / 2 - 16} y={OFLOW.y - OFLOW.h / 2 - 16} width={OFLOW.w + 32} height={OFLOW.h + 32} rx={8} fill="#5b5f6b" {...O} strokeWidth={3} />
      <rect x={OFLOW.x - OFLOW.w / 2} y={OFLOW.y - OFLOW.h / 2} width={OFLOW.w} height={OFLOW.h} fill="#dfe7ef" stroke={INK} strokeWidth={2} />
      <StreetPrint />
      {flow}
      <rect x={DESK8.x} y={DESK8.top} width={DESK8.w} height={24} rx={6} fill="#a0673f" {...O} strokeWidth={3} />
      <rect x={DESK8.x + 30} y={DESK8.top + 24} width={18} height={FLOOR8 - DESK8.top - 24} fill="#7a4e2d" stroke={INK} strokeWidth={2} />
      <rect x={DESK8.x + DESK8.w - 48} y={DESK8.top + 24} width={18} height={FLOOR8 - DESK8.top - 24} fill="#7a4e2d" stroke={INK} strokeWidth={2} />
      {/* the landline */}
      <rect x={DESK8.x + 60} y={DESK8.top - 40} width={110} height={40} rx={10} fill="#2b2d33" stroke={INK} strokeWidth={2} />
      <rect x={DESK8.x + 76} y={DESK8.top - 30} width={78} height={14} rx={6} fill="#5b5f6b" stroke="none" />
    </L>
    {board}
    <NeonGroup props={OFFICE_NEON} />
    {children}
  </g>
);
const OFFICE_NEON: readonly NeonProp[] = [
  rectProp("cork", CORK.x - 26, CORK.y - 26, CORK.w + 52, CORK.h + 52, 18, NEO.orange, 3.4),
  rectProp("oflow", OFLOW.x - OFLOW.w / 2 - 26, OFLOW.y - OFLOW.h / 2 - 26, OFLOW.w + 52, OFLOW.h + 52, 12, NEO.cyan, 3.4),
];

// ================================================================== RECOGNITION ROOM
export const CLASS = { x: 120, y: 150, w: 720, h: 440 } as const; // class photo image area
export const LINEUP = { x: 1000, y: 330, w: 860, h: 400 } as const;
export const WELLS = { x: 1020, y: 90, w: 230, h: 204 } as const; // Gary Wells' photo (280 × 248, landscape)
export const RECOG_HOST = { x: 930, y: 905 } as const;
/** Centre (x, head y) of kid i in the class photo (3 rows × 6). */
export const kidAt = (i: number) => ({ x: CLASS.x + 90 + (i % 6) * 108, y: CLASS.y + 110 + Math.floor(i / 6) * 120 });

export const ClassPhoto: React.FC<{ readonly blur: boolean; readonly bigEars: number }> = ({ blur, bigEars }) => (
  <g>
    <defs>
      <filter id="kidblur" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation={blur ? 2.4 : 0} />
      </filter>
    </defs>
    <rect x={CLASS.x} y={CLASS.y} width={CLASS.w} height={CLASS.h} fill="#cfe3c4" stroke="none" />
    <rect x={CLASS.x} y={CLASS.y} width={CLASS.w} height={150} fill="#e8d6b5" stroke="none" />
    <g filter="url(#kidblur)">
      {Array.from({ length: 18 }, (_, i) => {
        const k = kidAt(i);
        const skin = ["#f2c9a5", "#d9a77c", "#8d5a3b", "#f5d5b8", "#c68c5e", "#e8b893"][i % 6];
        const shirt = ["#3b6fd8", "#e0601f", "#2a9d8f", "#9b5de5", "#f4a261", "#e76f51"][(i * 5) % 6];
        const ears = i === 2 ? 1 + bigEars : 1;
        return (
          <g key={i}>
            <rect x={k.x - 30} y={k.y + 28} width={60} height={70} rx={14} fill={shirt} stroke={INK} strokeWidth={1.6} />
            <ellipse cx={k.x - 26} cy={k.y} rx={8 * ears} ry={11 * ears} fill={skin} stroke={INK} strokeWidth={1.6} />
            <ellipse cx={k.x + 26} cy={k.y} rx={8 * ears} ry={11 * ears} fill={skin} stroke={INK} strokeWidth={1.6} />
            <circle cx={k.x} cy={k.y} r={26} fill={skin} stroke={INK} strokeWidth={1.6} />
            <path d={`M ${k.x - 24} ${k.y - 10} Q ${k.x} ${k.y - 40} ${k.x + 24} ${k.y - 10}`} fill={["#3a2418", "#c0602a", "#1f1a17", "#7a4e2d"][i % 4]} stroke="none" />
            <circle cx={k.x - 9} cy={k.y + 2} r={2.6} fill={INK} />
            <circle cx={k.x + 9} cy={k.y + 2} r={2.6} fill={INK} />
          </g>
        );
      })}
    </g>
  </g>
);

export const Recog: React.FC<{ readonly photo?: React.ReactNode; readonly lineup?: React.ReactNode; readonly lineupO?: number; readonly children?: React.ReactNode }> = ({ photo, lineup, lineupO = 1, children }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={W8 + 200} height={FLOOR8 + 100} fill="#e3eaf6" stroke="none" />
      <rect x={-100} y={FLOOR8} width={W8 + 200} height={300} fill="#9fa9c4" stroke="none" />
      <rect x={-100} y={FLOOR8} width={W8 + 200} height={6} fill="#7f89a6" stroke="none" />
    </L>
    <L kind="props">
      <rect x={CLASS.x - 18} y={CLASS.y - 18} width={CLASS.w + 36} height={CLASS.h + 36} rx={8} fill="#f2c14e" {...O} strokeWidth={3} />
      <clipPath id="classclip">
        <rect x={CLASS.x} y={CLASS.y} width={CLASS.w} height={CLASS.h} />
      </clipPath>
      <g clipPath="url(#classclip)">{photo}</g>
      <rect x={CLASS.x} y={CLASS.y} width={CLASS.w} height={CLASS.h} fill="none" stroke={INK} strokeWidth={2.4} />
      {/* the lineup wall: height chart (fades in when the lineup study starts — never an empty screen) */}
      {lineupO > 0.01 && (
        <g opacity={lineupO}>
          <rect x={LINEUP.x} y={LINEUP.y} width={LINEUP.w} height={LINEUP.h} rx={8} fill="#d5dbe5" {...O} strokeWidth={3} />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M ${LINEUP.x + 20} ${LINEUP.y + 40 + i * 50} L ${LINEUP.x + LINEUP.w - 20} ${LINEUP.y + 40 + i * 50}`} stroke="#9aa3ad" strokeWidth={3} />
          ))}
          {lineup}
        </g>
      )}
    </L>
    <NeonGroup props={RECOG_NEON.slice(0, 1)} />
    {lineupO > 0.01 && (
      <g opacity={lineupO}>
        <NeonGroup props={RECOG_NEON.slice(1)} />
      </g>
    )}
    {children}
  </g>
);
const RECOG_NEON: readonly NeonProp[] = [
  rectProp("class", CLASS.x - 28, CLASS.y - 28, CLASS.w + 56, CLASS.h + 56, 12, NEO.gold, 3.4),
  rectProp("lineup", LINEUP.x - 12, LINEUP.y - 12, LINEUP.w + 24, LINEUP.h + 24, 14, NEO.purple, 3.4),
];

/** A grey lineup silhouette (centre x, feet y). */
export const Silhouette: React.FC<{ readonly x: number; readonly y: number; readonly n: number; readonly hi?: number }> = ({ x, y, n, hi = 0 }) => (
  <g>
    {hi > 0.01 && <rect x={x - 62} y={y - 330} width={124} height={340} rx={20} fill="#ffd23f" opacity={0.4 * hi} stroke="none" />}
    <circle cx={x} cy={y - 270} r={38} fill="#7b8794" stroke={INK} strokeWidth={2} />
    <path d={`M ${x - 52} ${y} L ${x - 52} ${y - 180} Q ${x - 52} ${y - 222} ${x} ${y - 222} Q ${x + 52} ${y - 222} ${x + 52} ${y - 180} L ${x + 52} ${y} Z`} fill="#8d96a8" stroke={INK} strokeWidth={2} />
    <rect x={x - 22} y={y - 120} width={44} height={34} rx={6} fill="#ffffff" stroke={INK} strokeWidth={1.6} />
    <T x={x} y={y - 94} t={String(n)} size={26} c={PAL.navy} />
  </g>
);
