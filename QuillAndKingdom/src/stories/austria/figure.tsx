// 005 Austria — a cast member on the ground (F). `flag` = a small flag in the hand.
import React from "react";
import type { BeanProps } from "../../kit/Bean";
import { Bean } from "../../kit/Bean";
import { Shadow } from "../baltic/draw";
import { CAST } from "./cast";
import { Cloth, Club, INK, type FlagKey } from "./props";
const handFlag = (k: FlagKey) => (x: number, y: number) => <g><path d={`M ${x} ${y + 40} V ${y - 190}`} stroke={INK} strokeWidth={11} strokeLinecap="round" /><path d={`M ${x} ${y + 36} V ${y - 186}`} stroke="#c9a368" strokeWidth={4} /><g transform={`translate(${x + 5} ${y - 190})`}><Cloth k={k} h={74} /></g></g>;
export type FP = Partial<Omit<BeanProps, "x" | "y">> & { k: string; x: number; y: number; s?: number; flag?: FlagKey; sec?: number; flat?: boolean; club?: boolean };
export const F: React.FC<FP> = ({ k, x, y, s = 1.3, flag, sec: _sec, flat, club = k === "olah", ...o }) => {
  if (!CAST[k]) throw new Error(`no cast member "${k}"`);
  const { scale = 1, ...l } = CAST[k], z = s * scale;
  return <g>{!flat && <Shadow x={x} y={y} s={z} />}<Bean {...l} holdNode={flag ? handFlag(flag) : club ? (hx: number, hy: number) => <Club x={hx} y={hy} /> : undefined} {...o} x={x} y={y} scale={z} /></g>;
};
