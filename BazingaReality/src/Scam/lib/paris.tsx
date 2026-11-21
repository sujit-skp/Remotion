// Story 11 · Paris 1925 — one wide set (3620 × 1080) for the Lustig story (Ch 1, Part 2):
//   left (0–1700): Lustig's room — a café table + chair, and an EASEL frame where the archival photos hang
//                  (user, 2026-11-12: archival media framed in the set with Trump beside it, never full screen)
//   doorway at 1700
//   right (1700–3620): the hotel suite (look-sheet set 4 "Paris1925", shifted by 1700)
// Sepia-gold palette, calm, 2–4 props per room.
import React from "react";
import { PAL } from "../../core";
import { Paris1925 } from "./sets";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const PARIS_W = 3620;
export const PARIS_FEET = 860;
export const SUITE_X = 1700; // the suite's left edge (Paris1925 drawn at translate(SUITE_X 0))
/** The easel's photo opening (world coords), portrait. */
export const EASEL = { x: 1000, y: 150, w: 400, h: 560 } as const;
/** Lustig's café chair/table in the left room. */
export const CAFE = { chair: 470, table: 700 } as const;
/** Suite landmarks (world coords): round table centre, window centre. */
export const SUITE = { table: SUITE_X + 745, window: SUITE_X + 1460, tableTop: 700 } as const;

/** The left room. `photo` is drawn inside the easel opening (clip it yourself if needed). */
export const LustigRoom: React.FC<{ readonly photo?: React.ReactNode; readonly plate?: React.ReactNode }> = ({ photo, plate }) => (
  <g>
    <rect x={-100} y={-100} width={SUITE_X + 100} height={1280} fill="#efd9ae" stroke="none" />
    <rect x={-100} y={-100} width={SUITE_X + 100} height={150} fill="#e2c387" stroke="none" />
    <path d={`M -100 50 L ${SUITE_X} 50`} {...O} />
    {/* wall lamp */}
    <path d="M 300 200 L 300 260" {...O} strokeWidth={4} />
    <path d="M 260 260 L 340 260 L 320 220 L 280 220 Z" fill="#ffd27a" {...O} />
    {/* floor */}
    <rect x={-100} y={PARIS_FEET} width={SUITE_X + 100} height={300} fill="#a8794c" stroke="none" />
    <path d={`M -100 ${PARIS_FEET} L ${SUITE_X} ${PARIS_FEET}`} {...O} />
    {/* café table (top at seated elbow height for a Toon at scale 1.25 → ~170 px above the floor) */}
    <ellipse cx={CAFE.table} cy={PARIS_FEET - 170} rx={110} ry={20} fill="#8a2c3c" {...O} />
    <path d={`M ${CAFE.table} ${PARIS_FEET - 152} L ${CAFE.table} ${PARIS_FEET}`} stroke={PAL.woodDark} strokeWidth={10} />
    <ellipse cx={CAFE.table} cy={PARIS_FEET - 2} rx={50} ry={8} fill={PAL.woodDark} {...O} />
    <path d={`M ${CAFE.table - 30} ${PARIS_FEET - 196} q 0 -24 20 -24 l 16 0 q 0 24 -6 24 Z`} fill="#ffffff" {...O} strokeWidth={1.6} />
    {/* easel */}
    <g>
      <path d={`M ${EASEL.x + 40} ${PARIS_FEET} L ${EASEL.x + EASEL.w / 2} ${EASEL.y - 40} L ${EASEL.x + EASEL.w - 40} ${PARIS_FEET}`} fill="none" stroke={PAL.woodDark} strokeWidth={14} strokeLinecap="round" />
      <path d={`M ${EASEL.x + EASEL.w / 2} ${EASEL.y + EASEL.h} L ${EASEL.x + EASEL.w / 2 + 20} ${PARIS_FEET}`} stroke={PAL.woodDark} strokeWidth={12} strokeLinecap="round" />
      <rect x={EASEL.x - 30} y={EASEL.y + EASEL.h + 8} width={EASEL.w + 60} height={22} rx={6} fill={PAL.wood} {...O} />
      <rect x={EASEL.x - 18} y={EASEL.y - 18} width={EASEL.w + 36} height={EASEL.h + 36} rx={8} fill="#c9a14a" {...O} strokeWidth={3} />
      <rect x={EASEL.x - 6} y={EASEL.y - 6} width={EASEL.w + 12} height={EASEL.h + 12} rx={4} fill="#7a5a2a" {...O} />
      <rect x={EASEL.x} y={EASEL.y} width={EASEL.w} height={EASEL.h} fill="#efe4cf" stroke="none" />
      {photo}
      {plate}
    </g>
    {/* doorway into the suite */}
    <rect x={SUITE_X - 60} y={170} width={60} height={PARIS_FEET - 170} fill="#d9bf8a" {...O} />
  </g>
);

/** The whole Paris world: Lustig's room + the suite. `suite` children are drawn in world coords. */
export const ParisWorld: React.FC<{ readonly photo?: React.ReactNode; readonly plate?: React.ReactNode; readonly children?: React.ReactNode }> = ({ photo, plate, children }) => (
  <g>
    <g transform={`translate(${SUITE_X} 0)`}>
      <Paris1925 />
    </g>
    {/* bleed past the suite's right wall */}
    <rect x={SUITE_X + 1920} y={-100} width={200} height={1280} fill="#f3dfb5" stroke="none" />
    <LustigRoom photo={photo} plate={plate} />
    {children}
  </g>
);
