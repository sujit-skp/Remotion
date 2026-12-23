// Story 17.2 · Part 8 set (Claude, 2026-12-21).
//   WEB  the memory web — pale-mint room: a Flow frame left (s31 old camcorder → s32 city web clip), the semantic network
//        right: the fifteen list words on an ellipse round an empty centre that fills with SLEEP and glows red.
import React from "react";
import { Glow, T } from "./common";
import { INK, O } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, rectProp } from "./neon";
import { FEET } from "./sets1";
import { LIST15 } from "./sets7";

export const WEB = {
  frame: { x: 420, y: 330, w: 560, h: 315 }, // Flow s31 → s32 (centre + size)
  hub: { x: 1300, y: 430, r: 92 },
  rx: 420,
  ry: 290,
  hostX: 120,
  statY: [620, 700] as const,
} as const;
const webNeon = [rectProp("web-frame", WEB.frame.x - WEB.frame.w / 2 - 26, WEB.frame.y - WEB.frame.h / 2 - 26, WEB.frame.w + 52, WEB.frame.h + 52, 22, NEO.green)];
export const WebBack: React.FC<{ readonly frameO: number }> = ({ frameO }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#e3f8ef" />
      <rect x={-100} y={FEET} width={2120} height={300} fill="#c9a27a" />
      <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
      <rect x={-100} y={FEET - 24} width={2120} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
      <Glow x={WEB.hub.x} y={WEB.hub.y} r={520} o={0.25} c="#ffffff" />
    </L>
    {frameO > 0.01 && (
      <g opacity={frameO}>
        <NeonGroup props={webNeon} />
      </g>
    )}
  </g>
);
/** Node position of list word i (angle rotates slowly by `spin` radians). */
export const nodePos = (i: number, spin = 0) => {
  const a = -Math.PI / 2 + (i / LIST15.length) * Math.PI * 2 + spin;
  return { x: WEB.hub.x + Math.cos(a) * WEB.rx, y: WEB.hub.y + Math.sin(a) * WEB.ry };
};
/** A word node chip (centre x, y). `lit` 0–1 tints it warm. */
export const Node: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly lit: number }> = ({ x, y, t, p, lit }) => {
  if (p <= 0.01) return null;
  const w = t.length * 19 + 34;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p).toFixed(3)})`} opacity={Math.min(1, p * 1.5)}>
        <rect x={-w / 2} y={-24} width={w} height={48} rx={24} fill={lit > 0.5 ? "#ffd9a8" : "#ffffff"} {...O} strokeWidth={2.4} />
        <T x={0} y={11} t={t} size={30} c="#3d405b" />
      </g>
    </L>
  );
};
/** The hub: an empty dashed circle (`fill` 0) that fills with SLEEP and glows red (`red` 0–1). */
export const Hub: React.FC<{ readonly fill: number; readonly red: number; readonly now: number }> = ({ fill, red, now }) => {
  const { x, y, r } = WEB.hub;
  const pulse = red > 0.01 ? 1 + 0.06 * Math.sin(now * 8) * red : 1;
  return (
    <L kind="props">
      {red > 0.01 && <circle cx={x} cy={y} r={r * 1.9} fill="#ff4d4d" opacity={0.28 * red} stroke="none" />}
      <g transform={`translate(${x} ${y}) scale(${pulse.toFixed(3)})`}>
        <circle r={r} fill={fill > 0.01 ? (red > 0.5 ? "#e0312b" : "#7c3aed") : "#ffffff"} stroke={INK} strokeWidth={3} strokeDasharray={fill > 0.01 ? undefined : "14 10"} opacity={fill > 0.01 ? Math.max(0.35, fill) : 1} />
        {fill > 0.01 ? <T x={0} y={14} t="SLEEP" size={40} c="#ffffff" o={fill} /> : <T x={0} y={16} t="?" size={56} c="#9aa3b5" />}
      </g>
    </L>
  );
};
