// Story 11 · Paris 1925 — one wide set (3620 × 1080) for the Lustig story (Ch 1, Part 2):
//   left (0–1700): Lustig's room — a café table + chair, and an EASEL frame where the archival photos hang
//                  (user, 2026-11-12: archival media framed in the set with Trump beside it, never full screen)
//   doorway at 1700
//   right (1700–3620): the hotel suite (look-sheet set 4 "Paris1925", shifted by 1700)
// Sepia-gold palette, calm, 2–4 props per room.
import React from "react";
import { NEON, PAL } from "./neon";
import { LightPool, NeonLine, rectPath } from "./neonFx";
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
    <rect x={-100} y={-100} width={SUITE_X + 100} height={1280} fill="#1B1236" stroke="none" />
    <rect x={-100} y={-100} width={SUITE_X + 100} height={150} fill="#221744" stroke="none" />
    <path d={`M -100 50 L ${SUITE_X} 50`} {...O} />
    {/* wall lamp (v2: neon shade + a soft pool of light) */}
    <LightPool cx={300} cy={330} rx={260} ry={220} color={NEON.cyan} opacity={0.14} />
    <path d="M 300 200 L 300 260" {...O} strokeWidth={4} />
    <path d="M 260 260 L 340 260 L 320 220 L 280 220 Z" fill="#201540" {...O} />
    <NeonLine d="M 260 260 L 340 260 L 320 220 L 280 220 Z" color={NEON.cyan} w={3.4} star="walllamp" />
    {/* floor */}
    {/* v2: dark floor slab with a glowing edge, like the suite next door */}
    <rect x={-100} y={PARIS_FEET} width={SUITE_X + 100} height={300} fill="#0E1330" stroke="none" />
    <path d={`M -100 ${PARIS_FEET} L ${SUITE_X} ${PARIS_FEET}`} stroke={NEON.pink} strokeWidth={14} opacity={0.22} />
    <path d={`M -100 ${PARIS_FEET} L ${SUITE_X} ${PARIS_FEET}`} stroke={NEON.pink} strokeWidth={3.5} />
    {/* café table (top at seated elbow height for a Toon at scale 1.25 → ~170 px above the floor) */}
    <ellipse cx={CAFE.table} cy={PARIS_FEET - 170} rx={110} ry={20} fill="#2A1F55" {...O} />
    <NeonLine d={`M ${CAFE.table - 110} ${PARIS_FEET - 170} A 110 20 0 1 0 ${CAFE.table + 110} ${PARIS_FEET - 170} A 110 20 0 1 0 ${CAFE.table - 110} ${PARIS_FEET - 170} Z`} color={NEON.pink} w={2.6} glow={0.8} />
    <path d={`M ${CAFE.table} ${PARIS_FEET - 152} L ${CAFE.table} ${PARIS_FEET}`} stroke={PAL.woodDark} strokeWidth={10} />
    <ellipse cx={CAFE.table} cy={PARIS_FEET - 2} rx={50} ry={8} fill={PAL.woodDark} {...O} />
    <path d={`M ${CAFE.table - 30} ${PARIS_FEET - 196} q 0 -24 20 -24 l 16 0 q 0 24 -6 24 Z`} fill="#0B0E1C" {...O} strokeWidth={1.6} />
    {/* easel */}
    <g>
      <path d={`M ${EASEL.x + 40} ${PARIS_FEET} L ${EASEL.x + EASEL.w / 2} ${EASEL.y - 40} L ${EASEL.x + EASEL.w - 40} ${PARIS_FEET}`} fill="none" stroke={PAL.woodDark} strokeWidth={14} strokeLinecap="round" />
      <path d={`M ${EASEL.x + EASEL.w / 2} ${EASEL.y + EASEL.h} L ${EASEL.x + EASEL.w / 2 + 20} ${PARIS_FEET}`} stroke={PAL.woodDark} strokeWidth={12} strokeLinecap="round" />
      <rect x={EASEL.x - 30} y={EASEL.y + EASEL.h + 8} width={EASEL.w + 60} height={22} rx={6} fill={PAL.wood} {...O} />
      <rect x={EASEL.x - 18} y={EASEL.y - 18} width={EASEL.w + 36} height={EASEL.h + 36} rx={8} fill="#1E2850" {...O} strokeWidth={3} />
      <rect x={EASEL.x - 6} y={EASEL.y - 6} width={EASEL.w + 12} height={EASEL.h + 12} rx={4} fill="#252D5B" {...O} />
      <rect x={EASEL.x} y={EASEL.y} width={EASEL.w} height={EASEL.h} fill="#170F2D" stroke="none" />
      {photo}
      {/* v2: neon picture frame (the photo itself stays untouched) */}
      <NeonLine d={rectPath(EASEL.x - 12, EASEL.y - 12, EASEL.w + 24, EASEL.h + 24, 8)} color={NEON.green} w={3.6} star="easel" />
      {plate}
    </g>
    {/* doorway into the suite */}
    <rect x={SUITE_X - 60} y={170} width={60} height={PARIS_FEET - 170} fill="#1E2850" {...O} />
    <NeonLine d={`M ${SUITE_X - 52} ${PARIS_FEET} L ${SUITE_X - 52} 178 L ${SUITE_X - 8} 178 L ${SUITE_X - 8} ${PARIS_FEET}`} color={NEON.purple} w={2.6} glow={0.7} />
  </g>
);

/** The whole Paris world: Lustig's room + the suite. `suite` children are drawn in world coords. */
export const ParisWorld: React.FC<{ readonly photo?: React.ReactNode; readonly plate?: React.ReactNode; readonly children?: React.ReactNode }> = ({ photo, plate, children }) => (
  <g>
    <g transform={`translate(${SUITE_X} 0)`}>
      <Paris1925 />
    </g>
    {/* bleed past the suite's right wall */}
    <rect x={SUITE_X + 1920} y={-100} width={200} height={1280} fill="#1A1133" stroke="none" />
    <LustigRoom photo={photo} plate={plate} />
    {children}
  </g>
);
