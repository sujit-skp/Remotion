// Story 17.1 · Part 3 sets (Claude, 2026-12-20).
//   MICH   Berridge's lab, University of Michigan, 1990s: sky-blue wall, a big whiteboard split WANTING | LIKING
//          (neon blue), Flow s9 / s10 / s11 in a wall frame (neon pink).
//   CAGE   the zero-dopamine experiment: a long clear cage on a bench — the mouse at the left, a pile of food at the
//          right, a lever (used after the flip); two dial gauges WANTING / LIKING (neon gold dials); Flow s11 / s12.
import React from "react";
import { T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, circleProp, rectProp } from "./neon";
import { clamp01, lerp } from "./kit";
import { FEET } from "./sets1";

// ================================================================== MICH (whiteboard lab)
export const MICH = {
  board: { x: 120, y: 110, w: 1000, h: 560 },
  colW: 380, // centre x of WANTING
  colL: 860, // centre x of LIKING
  frame: { x: 1600, y: 220, w: 440, h: 248 },
  berridgeX: 1240,
  hostX: 1770,
} as const;
const michNeon = [
  rectProp("mich-board", MICH.board.x - 16, MICH.board.y - 16, MICH.board.w + 32, MICH.board.h + 32, 24, NEO.blue),
  rectProp("mich-frame", MICH.frame.x - MICH.frame.w / 2 - 26, MICH.frame.y - MICH.frame.h / 2 - 26, MICH.frame.w + 52, MICH.frame.h + 52, 22, NEO.pink),
];

export const MichBack: React.FC<{ readonly heads: number }> = ({ heads }) => {
  const B = MICH.board;
  return (
    <g>
      <L kind="bg">
        <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#cfe8f7" />
        <rect x={-100} y={FEET} width={2120} height={300} fill="#a8b8c8" />
        <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
        <rect x={-100} y={FEET - 22} width={2120} height={22} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
      </L>
      <L kind="props">
        <g {...O} strokeWidth={2.6}>
          <rect x={B.x} y={B.y} width={B.w} height={B.h} rx={18} fill="#ffffff" />
          <rect x={B.x + 40} y={B.y + B.h} width={B.w - 80} height={18} rx={6} fill="#b9c7d6" />
          <path d={`M ${B.x + B.w / 2} ${B.y + 40} L ${B.x + B.w / 2} ${B.y + B.h - 40}`} stroke="#b9c7d6" strokeWidth={4} opacity={clamp01(heads)} />
        </g>
        {heads > 0.01 && (
          <g opacity={clamp01(heads)}>
            <rect x={MICH.colW - 170} y={B.y + 36} width={340} height={78} rx={18} fill={PAL.blue} stroke={INK} strokeWidth={2.4} />
            <T x={MICH.colW} y={B.y + 92} t="WANTING" size={52} c="#ffffff" />
            <rect x={MICH.colL - 150} y={B.y + 36} width={300} height={78} rx={18} fill={PAL.orange} stroke={INK} strokeWidth={2.4} />
            <T x={MICH.colL} y={B.y + 92} t="LIKING" size={52} c="#ffffff" />
          </g>
        )}
      </L>
      <NeonGroup props={michNeon} />
    </g>
  );
};

/** A small brain with glowing hedonic hotspots, centre (x, y). */
export const HotspotBrain: React.FC<{ readonly x: number; readonly y: number; readonly glow: number; readonly s?: number }> = ({ x, y, glow, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -130 20 Q -140 -70 -70 -100 Q 0 -130 70 -104 Q 140 -80 136 0 Q 130 70 60 78 Q 0 96 -60 80 Q -126 66 -130 20 Z" fill="#f7b8cc" stroke={INK} strokeWidth={2.6} />
    {["M -90 -40 Q -60 -60 -40 -30", "M 0 -90 Q -10 -60 20 -40", "M 60 -70 Q 40 -40 70 -20", "M -60 30 Q -10 10 30 40"].map((d) => (
      <path key={d} d={d} fill="none" stroke="#d98aa4" strokeWidth={4} strokeLinecap="round" />
    ))}
    {[[-40, -20], [50, 10], [-10, 40]].map(([dx, dy], i) => (
      <g key={i} opacity={glow}>
        <circle cx={dx} cy={dy} r={26} fill="#ffd23f" opacity={0.45} />
        <circle cx={dx} cy={dy} r={11} fill="#ffb800" stroke={INK} strokeWidth={2} />
      </g>
    ))}
  </g>
);

// ================================================================== CAGE (the zero-dopamine experiment)
export const CAGE = {
  box: { x: 160, y: 470, w: 1360, h: 360 },
  floor: 800, // inside floor y
  food: 1330,
  lever: 1460,
  mouseHome: 400,
  gW: { x: 330, y: 250 },
  gL: { x: 700, y: 250 },
  frame: { x: 1600, y: 230, w: 400, h: 225 },
} as const;
const cageNeon = [
  circleProp("cage-gw", CAGE.gW.x, CAGE.gW.y, 118, NEO.gold),
  circleProp("cage-gl", CAGE.gL.x, CAGE.gL.y, 118, NEO.orange),
  rectProp("cage-frame", CAGE.frame.x - CAGE.frame.w / 2 - 26, CAGE.frame.y - CAGE.frame.h / 2 - 26, CAGE.frame.w + 52, CAGE.frame.h + 52, 22, NEO.cyan),
];

/** A semicircle dial gauge (0–1), centre (x, y). */
export const Gauge: React.FC<{ readonly x: number; readonly y: number; readonly v: number; readonly label: string; readonly c: string }> = ({ x, y, v, label, c }) => {
  const a = Math.PI * (1 - clamp01(v));
  return (
    <g>
      <circle cx={x} cy={y} r={100} fill="#fffaf0" stroke={INK} strokeWidth={2.6} />
      <path d={`M ${x - 76} ${y + 6} A 76 76 0 0 1 ${x + 76} ${y + 6}`} fill="none" stroke="#e4e7ee" strokeWidth={18} />
      <path d={`M ${x - 76} ${y + 6} A 76 76 0 0 1 ${x + 76 * Math.cos(a)} ${y + 6 - 76 * Math.sin(a)}`} fill="none" stroke={c} strokeWidth={18} />
      <path d={`M ${x} ${y + 6} L ${x + 62 * Math.cos(a)} ${y + 6 - 62 * Math.sin(a)}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <circle cx={x} cy={y + 6} r={9} fill={INK} />
      <T x={x} y={y + 62} t={label} size={30} c={PAL.navy} />
    </g>
  );
};

export const CageBack: React.FC<{ readonly gw: number; readonly gl: number; readonly lever: number; readonly food: number }> = ({ gw, gl, lever, food }) => {
  const C = CAGE.box;
  return (
    <g>
      <L kind="bg">
        <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#d8f0e4" />
        <rect x={-100} y={FEET} width={2120} height={300} fill="#9fb8a8" />
        <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
        <g {...O} strokeWidth={2.4}>
          <rect x={120} y={C.y + C.h} width={1440} height={26} rx={6} fill="#6b8f71" />
          <rect x={160} y={C.y + C.h + 26} width={24} height={FEET - C.y - C.h - 26} fill="#4f6a54" />
          <rect x={1500} y={C.y + C.h + 26} width={24} height={FEET - C.y - C.h - 26} fill="#4f6a54" />
        </g>
      </L>
      <L kind="props">
        <g {...O} strokeWidth={2.4}>
          <rect x={C.x} y={CAGE.floor} width={C.w} height={C.y + C.h - CAGE.floor} fill="#f1e3c2" />
          {/* the food pile */}
          {food > 0.01 &&
            [[0, 0], [-30, 0], [30, 0], [-15, -24], [15, -24], [0, -46]].map(([dx, dy], i) => (
              <ellipse key={i} cx={CAGE.food + dx} cy={CAGE.floor - 14 + dy} rx={22} ry={14} fill="#d9a066" opacity={food} />
            ))}
          {/* the lever (after the flip) */}
          {lever > 0.01 && (
            <g opacity={lever}>
              <rect x={CAGE.lever + 20} y={CAGE.floor - 110} width={24} height={110} rx={6} fill="#8d97a3" />
              <rect x={CAGE.lever - 50} y={CAGE.floor - 92} width={90} height={16} rx={8} fill="#e63946" />
            </g>
          )}
        </g>
        <rect x={C.x} y={C.y} width={C.w} height={C.h} rx={14} fill="#e8f6ff" opacity={0.25} stroke={INK} strokeWidth={3} />
        <path d={`M ${C.x + 40} ${C.y + 30} L ${C.x + 140} ${C.y + 30}`} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />
        <Gauge x={CAGE.gW.x} y={CAGE.gW.y} v={gw} label="WANTING" c={PAL.blue} />
        <Gauge x={CAGE.gL.x} y={CAGE.gL.y} v={gl} label="LIKING" c={PAL.orange} />
      </L>
      <NeonGroup props={cageNeon} />
    </g>
  );
};

/** Sugar-water dropper above (x, y): `drop` 0–1 lets one drop fall to y. */
export const Dropper: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly drop: number }> = ({ x, y, p, drop }) =>
  p <= 0.01 ? null : (
    <L kind="props">
      <g opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.4}>
        <rect x={x - 16} y={y - 300} width={32} height={150} rx={10} fill="#cfefff" />
        <path d={`M ${x - 10} ${y - 150} L ${x} ${y - 112} L ${x + 10} ${y - 150} Z`} fill="#cfefff" />
        <rect x={x - 22} y={y - 340} width={44} height={46} rx={14} fill="#e07a5f" />
        {drop > 0.01 && drop < 1 && <circle cx={x} cy={lerp(y - 104, y - 20, drop)} r={9} fill="#9fd8ff" />}
      </g>
    </L>
  );
