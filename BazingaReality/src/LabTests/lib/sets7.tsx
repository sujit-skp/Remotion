// Story 17.2 · Part 7 sets (Claude, 2026-12-21).
//   RAD     2013 — light clinic wall: Flow frame left (s25 radiologist → s26 Ethan clip), a big CT monitor right with two
//           lungs and a small white gorilla in the right lung; an eye that looks right at it (dashed gaze line).
//   DRM     the memory lab — soft-lilac wall: a big board right (Flow s27 in phase 1, then the 15-word list, then the
//           yes/no quiz), a Flow frame left (s28 bed → s29 front door).
import React from "react";
import { T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, rectProp } from "./neon";
import { FEET } from "./sets1";

const wall = (fill: string, floor: string) => (
  <L kind="bg">
    <rect x={-100} y={-100} width={2120} height={FEET + 100} fill={fill} />
    <rect x={-100} y={FEET} width={2120} height={300} fill={floor} />
    <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
    <rect x={-100} y={FEET - 24} width={2120} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
  </L>
);

// ================================================================== RAD (2013 radiologists)
export const RAD = {
  frame: { x: 500, y: 330, w: 640, h: 360 }, // Flow s25 → s26
  mon: { x: 1360, y: 370, w: 760, h: 500 }, // CT monitor (centre + size)
  gor: { x: 1480, y: 300 }, // the gorilla in the right lung
  labelY: 690,
  hostX: 120,
} as const;
const radNeon = [rectProp("rad-mon", RAD.mon.x - RAD.mon.w / 2 - 30, RAD.mon.y - RAD.mon.h / 2 - 30, RAD.mon.w + 60, RAD.mon.h + 60, 24, NEO.cyan)];
export const RadBack: React.FC = () => {
  const M = RAD.mon;
  return (
    <g>
      {wall("#e8f1ff", "#b7c4d6")}
      <L kind="props">
        <g {...O} strokeWidth={3}>
          <rect x={M.x - M.w / 2 - 16} y={M.y - M.h / 2 - 16} width={M.w + 32} height={M.h + 32} rx={16} fill="#3d405b" />
          <rect x={M.x - M.w / 2} y={M.y - M.h / 2} width={M.w} height={M.h} rx={8} fill="#111827" />
          <rect x={M.x - 30} y={M.y + M.h / 2 + 16} width={60} height={60} fill="#3d405b" />
          <rect x={M.x - 140} y={M.y + M.h / 2 + 72} width={280} height={20} rx={8} fill="#3d405b" />
        </g>
        {/* chest CT: ribs ring, two lungs, spine */}
        <ellipse cx={M.x} cy={M.y + 10} rx={330} ry={210} fill="#4b5563" stroke="#9ca3af" strokeWidth={4} />
        <path d={`M ${M.x - 40} ${M.y - 150} Q ${M.x - 290} ${M.y - 160} ${M.x - 280} ${M.y + 30} Q ${M.x - 260} ${M.y + 190} ${M.x - 60} ${M.y + 160} Z`} fill="#1f2937" stroke="#9ca3af" strokeWidth={3} />
        <path d={`M ${M.x + 40} ${M.y - 150} Q ${M.x + 290} ${M.y - 160} ${M.x + 280} ${M.y + 30} Q ${M.x + 260} ${M.y + 190} ${M.x + 60} ${M.y + 160} Z`} fill="#1f2937" stroke="#9ca3af" strokeWidth={3} />
        <circle cx={M.x} cy={M.y + 150} r={30} fill="#d1d5db" stroke="none" />
        {[-1, 1].map((s) =>
          [0, 1, 2].map((k) => <circle key={`${s}${k}`} cx={M.x + s * (120 + k * 40)} cy={M.y - 40 + k * 60} r={5} fill="#6b7280" stroke="none" />),
        )}
      </L>
      <NeonGroup props={radNeon} />
    </g>
  );
};
/** A small white gorilla silhouette (chest-thump pose), centre (x, y), size s. */
export const Gorilla: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <L kind="props">
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} fill="#f3f4f6" stroke="none">
      <circle cx={0} cy={-26} r={12} />
      <ellipse cx={0} cy={4} rx={20} ry={22} />
      <path d="M -18 -4 Q -34 -10 -22 -24 L -12 -12 Z M 18 -4 Q 34 -10 22 -24 L 12 -12 Z" />
      <rect x={-14} y={20} width={9} height={18} rx={4} />
      <rect x={5} y={20} width={9} height={18} rx={4} />
    </g>
  </L>
);
/** An eye shape (centre x, y). */
export const Eye: React.FC<{ readonly x: number; readonly y: number; readonly o: number }> = ({ x, y, o }) =>
  o > 0.01 ? (
    <L kind="overlay">
      <g transform={`translate(${x} ${y})`} opacity={o} {...O} strokeWidth={3}>
        <path d="M -60 0 Q 0 -46 60 0 Q 0 46 -60 0 Z" fill="#ffffff" />
        <circle r={22} fill="#2563eb" />
        <circle r={10} fill="#111827" />
      </g>
    </L>
  ) : null;

// ================================================================== DRM (memory lab)
export const DRM = {
  board: { x: 1400, y: 400, w: 840, h: 560 }, // centre + size
  frame: { x: 480, y: 330, w: 640, h: 360 }, // Flow s28 → s29
  deeseX: 330,
  hostX: 120,
} as const;
const drmNeon = [rectProp("drm-board", DRM.board.x - DRM.board.w / 2 - 30, DRM.board.y - DRM.board.h / 2 - 30, DRM.board.w + 60, DRM.board.h + 60, 26, NEO.purple)];
export const DrmBack: React.FC = () => {
  const B = DRM.board;
  return (
    <g>
      {wall("#f3ecff", "#d9b48a")}
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          <rect x={B.x - B.w / 2 - 14} y={B.y - B.h / 2 - 14} width={B.w + 28} height={B.h + 28} rx={18} fill="#9aa3b5" />
          <rect x={B.x - B.w / 2} y={B.y - B.h / 2} width={B.w} height={B.h} rx={10} fill="#ffffff" />
        </g>
      </L>
      <NeonGroup props={drmNeon} />
    </g>
  );
};
export const LIST15 = ["BED", "REST", "AWAKE", "TIRED", "DREAM", "WAKE", "SNOOZE", "BLANKET", "DOZE", "SLUMBER", "SNORE", "NAP", "PEACE", "YAWN", "DROWSY"] as const;
/** One list word on the board (column-major, 3 columns × 5). */
export const listPos = (i: number) => ({ x: DRM.board.x - 270 + Math.floor(i / 5) * 270, y: DRM.board.y - 190 + (i % 5) * 92 });
export { PAL, T };
