// 003 Finland — a cast member on the ground (F), and the few held things Bean cannot draw (violin, skis).
import React from "react";
import type { BeanProps } from "../../kit/Bean";
import { Bean } from "../../kit/Bean";
import { Shadow } from "../baltic/draw";
import { CAST } from "./cast";
import { Cloth, INK, S, type FlagKey } from "./props";
/** the story's own flag on a stick, for the right hand of a Bean */
export const handFlag = (k: FlagKey) => (x: number, y: number) => <g><path d={`M ${x} ${y + 60} V ${y - 330}`} stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d={`M ${x} ${y + 60} V ${y - 330}`} stroke="#8a5a32" strokeWidth={6} strokeLinecap="round" /><g transform={`translate(${x + 4} ${y - 326})`}><Cloth k={k} h={92} /></g></g>;
export const F: React.FC<Partial<Omit<BeanProps, "x" | "y">> & { k: string; x: number; y: number; s?: number; skis?: boolean; violin?: boolean; flag?: FlagKey | "none" }> = ({ k, x, y, s = 1.3, skis, violin, flag, ...o }) => {
  const { name: _n, role: _r, scale = 1, flag: cf, ...l } = CAST[k], fk = flag ?? cf; const z = s * scale, f = o.facing ?? 1;
  return <g>{skis ? <g transform={`translate(${x} ${y}) scale(${z * f} ${z})`} {...S} strokeWidth={4}>{[-18, 26].map((q, i) => <path key={q} d={`M -150 ${i * 14 - 4} H 150 Q 186 ${i * 14 - 6} 200 ${i * 14 - 34} Q 176 ${i * 14 + 8} 150 ${i * 14 + 7} H -150 Z`} fill="#d8a45a" />)}</g> : <Shadow x={x} y={y} s={z} />}
    <Bean {...l} holdNode={fk && fk !== "none" ? handFlag(fk) : undefined} {...o} x={x} y={y} scale={z} />
    {violin && <g transform={`translate(${x} ${y}) scale(${z * f} ${z}) translate(66 -226) rotate(18)`} {...S} strokeWidth={4}><path d="M 60 -5 H 120 V 5 H 60 Z" fill="#3a2a20" /><path d="M -34 0 Q -34 -26 -8 -24 Q 10 -12 28 -22 Q 62 -22 62 0 Q 62 22 28 22 Q 10 12 -8 24 Q -34 26 -34 0 Z" fill="#b8602a" /><path d="M -20 0 H 112" strokeWidth={2.5} /><path d="M 20 -70 L 34 74" stroke={INK} strokeWidth={5} /></g>}</g>;
};
