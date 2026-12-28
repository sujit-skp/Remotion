// 16 Baltic Fleet — props and places for parts 10–17 (same flat style: thick ink outlines, bright colours).
import React from "react";
import { P } from "../../branding/art";
import { INK, Warship, type WarshipProps } from "./ships";

const S = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** a parrot sitting at (x, y = its feet) */
export const Parrot: React.FC<{ x: number; y: number; s?: number; sec?: number; c?: string }> = ({ x, y, s = 1, sec = 0, c = "#3fae4a" }) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(sec * 3 + x)) * 8}) scale(${s})`} {...S}>
    <path d="M -10 -20 L -34 56 L -14 60 L 8 -10 Z" fill="#dc3b33" />
    <path d="M 0 0 Q -44 -20 -34 -78 Q -20 -124 18 -118 Q 52 -110 40 -66 Q 34 -14 0 0 Z" fill={c} />
    <path d={`M -20 -76 Q ${-54 - 10 * Math.sin(sec * 7)} -40 -26 -8 Q 6 -30 0 -74 Z`} fill="#2f7fc1" />
    <path d="M 38 -100 Q 66 -96 54 -72 Q 46 -84 34 -82 Z" fill="#ffd84a" strokeWidth={4} />
    <circle cx={18} cy={-96} r={8} fill="#fff" strokeWidth={3} /><circle cx={20} cy={-96} r={3.5} fill={INK} stroke="none" />
  </g>
);

/** a tin mug held at (x, y) */
export const Mug: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S} strokeWidth={4}><path d="M 20 -34 q 26 2 20 24 q -6 10 -22 8" fill="none" /><rect x={-22} y={-44} width={44} height={50} rx={5} fill="#c9ccd2" /><path d="M -24 -44 q 8 -14 18 -6 q 10 -12 20 0 q 10 -4 10 6 z" fill="#fbfaf6" /></g>
);

/** a coffin under the St Andrew's flag on trestles, floor at y */
export const Coffin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    {[-150, 150].map((k) => <path key={k} d={`M ${k - 30} 0 L ${k} -70 L ${k + 30} 0 M ${k - 40} -72 L ${k + 40} -72`} fill="none" strokeWidth={13} />)}
    <path d="M -240 -76 L -256 -150 L 256 -150 L 240 -76 Z" fill="#6a4224" />
    <path d="M -200 -160 L 200 -160 L 206 -92 L -206 -92 Z" fill="#fbfaf6" /><path d="M -200 -158 L 204 -94 M 200 -158 L -204 -94" stroke="#2a55b8" strokeWidth={17} />
    <path d="M -200 -160 L 200 -160 L 206 -92 L -206 -92 Z" fill="none" />
  </g>
);

/** a torpedo running just under the surface, with its bubble track behind it; nose at (x, y), heading `a` deg */
export const Torpedo: React.FC<{ x: number; y: number; a?: number; s?: number; sec?: number }> = ({ x, y, a = 0, s = 1, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...S}>
    {Array.from({ length: 13 }, (_, i) => <circle key={i} cx={-190 - i * 34} cy={7 * Math.sin(sec * 6 + i * 1.7)} r={13 - i * 0.6} fill="#eafaff" stroke="#9fdcec" strokeWidth={3} opacity={1 - i * 0.07} />)}
    <path d="M -170 -18 L -30 -18 Q 0 -14 0 0 Q 0 14 -30 18 L -170 18 L -186 0 Z" fill="#8e99a5" />
    <path d="M -160 -18 L -186 -38 L -186 38 L -160 18" fill="#5a6470" /><path d="M -44 -18 L -44 18" />
  </g>
);

/** a ship that is going down: rolls, sinks behind her waterline, `k` 0..1; a ring of foam and bubbles */
export const Sinking: React.FC<WarshipProps & { k: number; depth?: number; tilt?: number }> = ({ k, depth = 460, tilt = 60, ...p }) => {
  const s = p.s ?? 1, e = k * k * (3 - 2 * k);
  return (
    <g>
      <Warship {...p} roll={tilt * Math.min(1, e * 1.5)} sink={depth * Math.max(0, e * 1.35 - 0.35)} smoke={k > 0.4 ? 0 : p.smoke} />
      {k > 0.15 && Array.from({ length: 12 }, (_, i) => { const u = ((p.sec ?? 0) * 0.7 + i * 0.29) % 1; return <circle key={i} cx={p.x + (((i * 97) % 640) - 320) * s} cy={p.y + 6 - u * 26 * s} r={(8 + (i % 4) * 5) * s * (1 - u * 0.5)} fill="#f4fbff" stroke="#8fc6e6" strokeWidth={3} opacity={Math.min(1, (k - 0.15) * 4) * (1 - u * 0.6)} />; })}
    </g>
  );
};
void P;
