// 004 Kaliningrad — a cast member on the ground (F). `violin` under the chin, `star` = the yellow star of 1941–45, `case2` = a suitcase.
import React from "react";
import type { BeanProps } from "../../kit/Bean";
import { Bean } from "../../kit/Bean";
import { Shadow } from "../baltic/draw";
import { handFlag } from "../finland/figure";
import { S, type FlagKey } from "../finland/props";
import { INK } from "../canada/props";
import { CAST } from "./cast";
const six = (r: number) => [0, 180].map((a) => `M ${[0, 120, 240].map((d) => `${(r * Math.sin(((a + d) * Math.PI) / 180)).toFixed(1)} ${(-r * Math.cos(((a + d) * Math.PI) / 180)).toFixed(1)}`).join(" L ")} Z`).join(" ");
export const Violin: React.FC<{ x: number; y: number; s?: number; rot?: number; bow?: number }> = ({ x, y, s = 1, rot = 0, bow }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...S} strokeWidth={4}><path d="M 60 -5 H 128 V 5 H 60 Z" fill="#3a2a20" /><path d="M -34 0 Q -34 -26 -8 -24 Q 10 -12 28 -22 Q 62 -22 62 0 Q 62 22 28 22 Q 10 12 -8 24 Q -34 26 -34 0 Z" fill="#b8602a" /><path d="M -20 0 H 120" strokeWidth={2.5} />{bow !== undefined && <path d={`M ${14 + bow} -74 L ${30 + bow} 78`} stroke={INK} strokeWidth={5} />}</g>;
export type FP = Partial<Omit<BeanProps, "x" | "y">> & { k: string; x: number; y: number; s?: number; violin?: boolean; star?: boolean; flag?: FlagKey; sec?: number };
export const F: React.FC<FP> = ({ k, x, y, s = 1.3, violin, star, flag, sec = 0, ...o }) => {
  if (!CAST[k]) throw new Error(`no cast member "${k}"`);
  const { scale = 1, flag: cf, ...l } = CAST[k], fk = flag ?? cf, z = s * scale, f = o.facing ?? 1;
  return <g><Shadow x={x} y={y} s={z} /><Bean {...l} holdNode={fk ? handFlag(fk) : undefined} {...o} x={x} y={y} scale={z} />
    {star && <g transform={`translate(${x} ${y}) scale(${z * f} ${z}) translate(30 -178)`}><path d={six(25)} fill="#f7d417" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /></g>}
    {violin && <g transform={`translate(${x} ${y}) scale(${z * f} ${z})`}><Violin x={66} y={-226} rot={18} bow={10 * Math.sin(sec * 4)} /></g>}</g>;
};
