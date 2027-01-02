// 1.1 Norway — a cast member on the ground (F). `flag` = a small flag in the hand.
import React from "react";
import type { BeanProps } from "../../kit/Bean";
import { Bean } from "../../kit/Bean";
import { Shadow } from "../baltic/draw";
import { CAST } from "./cast";
import { Cloth, INK, type FlagKey } from "./props";
const handFlag = (k: FlagKey) => (x: number, y: number) => <g><path d={`M ${x} ${y + 40} V ${y - 190}`} stroke={INK} strokeWidth={11} strokeLinecap="round" /><path d={`M ${x} ${y + 36} V ${y - 186}`} stroke="#c9a368" strokeWidth={4} /><g transform={`translate(${x + 5} ${y - 190})`}><Cloth k={k} h={74} /></g></g>;
export type FP = Partial<Omit<BeanProps, "x" | "y">> & { k: string; x: number; y: number; s?: number; flag?: FlagKey; sec?: number; flat?: boolean };
export const F: React.FC<FP> = ({ k, x, y, s = 1.3, flag, sec: _sec, flat, ...o }) => {
  if (!CAST[k]) throw new Error(`no cast member "${k}"`);
  const { scale = 1, ...l } = CAST[k], z = s * scale;
  return <g>{!flat && <Shadow x={x} y={y} s={z} />}<Bean {...l} holdNode={flag ? handFlag(flag) : undefined} {...o} x={x} y={y} scale={z} /></g>;
};
/** a child crawling on hands and knees, in the Bean style, facing right; hands and knees at y; `a` = phase of the crawl */
export const Crawl: React.FC<{ x: number; y: number; s?: number; c: string; hair: string; curly?: boolean; facing?: 1 | -1; a?: number }> = ({ x, y, s = 1, c, hair, curly, facing = 1, a = 0 }) => { const p = Math.sin(a) * 14; return <g><Shadow x={x} y={y} s={s * 1.5} /><g transform={`translate(${x} ${y - 2 * Math.abs(Math.cos(a))}) scale(${s * facing} ${s})`} stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
  <path d={`M -96 -66 L ${-84 - p} -8 L ${-140 - p} -6 M -66 -60 L ${-54 + p} -8 L ${-108 + p} -6`} fill="none" /><ellipse cx={-146 - p} cy={-8} rx={9} ry={14} fill="#1a1512" strokeWidth={3} /><ellipse cx={-114 + p} cy={-8} rx={9} ry={14} fill="#1a1512" strokeWidth={3} />
  <path d={`M 34 -84 L ${44 + p} -8 M 64 -84 L ${74 - p} -8`} fill="none" /><circle cx={44 + p} cy={-8} r={10} fill="#fbfaf6" strokeWidth={4.5} /><circle cx={74 - p} cy={-8} r={10} fill="#fbfaf6" strokeWidth={4.5} />
  <path d="M -120 -92 Q -124 -146 -72 -150 L 52 -152 Q 92 -148 88 -104 Q 84 -62 40 -60 L -76 -52 Q -118 -52 -120 -92 Z" fill={c} /><path d="M -62 -150 V -54 M -8 -152 V -58" strokeWidth={4} strokeOpacity={0.35} /><path d="M -118 -76 Q -60 -60 84 -82" fill="none" strokeWidth={4} strokeOpacity={0.35} />
  <g transform="translate(96 -168) rotate(-6)"><ellipse rx={66} ry={63} fill="#fdfcf8" />{curly ? <g fill={hair}>{[[-56, -20], [-44, -46], [-20, -62], [8, -66], [34, -56], [54, -36], [-62, 8]].map(([q, r]) => <circle key={q} cx={q} cy={r} r={19} strokeWidth={4.5} />)}</g> : <path d="M -66 16 Q -76 -66 4 -70 Q 62 -66 62 -22 Q 20 -48 -20 -30 Q -40 -10 -42 24 Z" fill={hair} />}<circle cx={10} cy={0} r={6} fill={INK} stroke="none" /><circle cx={42} cy={-2} r={6} fill={INK} stroke="none" /><path d="M -2 -18 l 16 -6 M 38 -26 l 14 4 M 20 26 q 8 -7 16 0" fill="none" strokeWidth={4.5} /></g></g></g>; };
