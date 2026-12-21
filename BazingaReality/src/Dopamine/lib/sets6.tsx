// Story 17.1 · Part 6–7 sets (Claude, 2026-12-20).
//   SEESAW  "inside your brain": a pink brain-shaped hill under a bright sky, a big red-and-blue playground seesaw on a
//           pivot (neon gold pivot, neon cyan beam outline at rest), PLEASURE (blue seat, left) vs PAIN (orange seat,
//           right), a HOMEOSTASIS sign (neon pink), Flow s17 / s18 / s19 / s20 framed (top right).
//   Gremlin an ORIGINAL little creature (Lembke's "neuroadaptation gremlins"): a fuzzy grey round body, big round ears,
//           round eyes, tiny hands and feet — friendly-mischievous, not scary; not based on any film character.
import React from "react";
import { T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, pathProp, rectProp } from "./neon";
import { clamp01 } from "./kit";
import { FEET } from "./sets1";

export const SAW = {
  pivot: { x: 900, y: 700 },
  L: 540, // half beam
  seat: 470, // seat distance from the pivot
  frame: { x: 1640, y: 230, w: 400, h: 225 },
  sign: { x: 900, y: 120 },
  hostX: 1720,
} as const;
// Neon on props that are on screen the whole part (NeonGroup draws every tube all the time, so the HOMEOSTASIS sign,
// which only appears at "homeostasis", gets none): the seesaw's stand (gold, just outside the triangle) + the Flow frame.
const ST = { x: SAW.pivot.x, top: SAW.pivot.y - 8, base: SAW.pivot.y + 214, half: 88 };
const sawNeon = [
  pathProp("saw-stand", `M ${ST.x - ST.half} ${ST.base} L ${ST.x} ${ST.top} L ${ST.x + ST.half} ${ST.base} Z`, [ST.x - ST.half, ST.top, ST.x + ST.half, ST.base], 2 * Math.hypot(ST.half, ST.base - ST.top) + 2 * ST.half, NEO.gold),
  rectProp("saw-frame", SAW.frame.x - SAW.frame.w / 2 - 26, SAW.frame.y - SAW.frame.h / 2 - 26, SAW.frame.w + 52, SAW.frame.h + 52, 22, NEO.cyan),
];

/** World position of a point on the beam at distance d from the pivot (d < 0 = left/pleasure), for tilt degrees. */
export const beamAt = (d: number, tilt: number, lift = 0) => {
  const a = (tilt * Math.PI) / 180;
  return { x: SAW.pivot.x + Math.cos(a) * d + Math.sin(a) * lift, y: SAW.pivot.y + Math.sin(a) * d - Math.cos(a) * lift };
};

export const SeesawBack: React.FC<{ readonly sign: number }> = ({ sign }) => (
  <g>
    <L kind="bg">
      <defs>
        <linearGradient id="sawsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ecdf5" />
          <stop offset="100%" stopColor="#d8f1ff" />
        </linearGradient>
      </defs>
      <rect x={-100} y={-100} width={2120} height={1280} fill="url(#sawsky)" />
      {[[260, 230, 70], [1300, 160, 55], [520, 120, 40]].map(([x, y, r], i) => (
        <g key={i} fill="#ffffff" opacity={0.85}>
          <circle cx={x} cy={y} r={r} />
          <circle cx={x + r * 0.9} cy={y + 10} r={r * 0.75} />
          <circle cx={x - r * 0.9} cy={y + 12} r={r * 0.7} />
        </g>
      ))}
      {/* the pink brain-shaped hill */}
      <path d={`M -100 ${FEET - 40} Q 200 600 600 640 Q 900 560 1200 630 Q 1600 600 2020 ${FEET - 60} L 2020 1200 L -100 1200 Z`} fill="#f7b8cc" stroke={INK} strokeWidth={2.4} />
      {["M 140 820 Q 220 780 300 830", "M 1350 760 Q 1450 720 1540 780", "M 560 880 Q 660 840 760 890", "M 1640 900 Q 1740 860 1820 910"].map((d) => (
        <path key={d} d={d} fill="none" stroke="#d98aa4" strokeWidth={6} strokeLinecap="round" />
      ))}
    </L>
    {sign > 0.01 && (
      <L kind="props">
        <g opacity={clamp01(sign)}>
          <rect x={SAW.sign.x - 280} y={SAW.sign.y - 46} width={560} height={92} rx={24} fill="#fffaf0" stroke={INK} strokeWidth={2.6} />
          <T x={SAW.sign.x} y={SAW.sign.y + 20} t="HOMEOSTASIS" size={58} c={PAL.navy} />
        </g>
      </L>
    )}
    <NeonGroup props={sawNeon} />
  </g>
);

/** The seesaw itself at `tilt` degrees (+ = the right / PAIN end goes down). */
/** `plDrop` (Part 7+): extra drop for the PLEASURE label when the beam tips hard toward pain (the raised beam crossed it). */
export const Seesaw: React.FC<{ readonly tilt: number; readonly labels: number; readonly plDrop?: number }> = ({ tilt, labels, plDrop = 0 }) => {
  const P = SAW.pivot;
  const l = beamAt(-SAW.seat, tilt, 30);
  const r = beamAt(SAW.seat, tilt, 30);
  return (
    <L kind="props">
      <g {...O} strokeWidth={2.6}>
        <path d={`M ${P.x - 70} ${P.y + 205} L ${P.x} ${P.y + 10} L ${P.x + 70} ${P.y + 205} Z`} fill="#4a4e69" />
        <g transform={`rotate(${tilt} ${P.x} ${P.y})`}>
          <rect x={P.x - SAW.L} y={P.y - 14} width={SAW.L} height={28} rx={12} fill={PAL.blue} />
          <rect x={P.x} y={P.y - 14} width={SAW.L} height={28} rx={12} fill={PAL.orange} />
          <rect x={P.x - SAW.seat - 60} y={P.y - 40} width={120} height={28} rx={12} fill="#2f5f86" />
          <rect x={P.x + SAW.seat - 60} y={P.y - 40} width={120} height={28} rx={12} fill="#c8742f" />
          <path d={`M ${P.x - SAW.seat + 70} ${P.y - 14} L ${P.x - SAW.seat + 70} ${P.y - 90} M ${P.x + SAW.seat - 70} ${P.y - 14} L ${P.x + SAW.seat - 70} ${P.y - 90}`} strokeWidth={8} />
        </g>
        <circle cx={P.x} cy={P.y} r={16} fill="#ffd23f" />
      </g>
      {labels > 0.01 && (
        <g opacity={clamp01(labels)}>
          {/* below each seat, but never lower than y 935 (the caption pills sit at y ~1000) */}
          <T x={l.x} y={Math.min(935, l.y + 110 + plDrop)} t="PLEASURE" size={46} c={PAL.blue} />
          <T x={r.x} y={Math.min(935, r.y + 110)} t="PAIN" size={46} c={PAL.bad} />
        </g>
      )}
    </L>
  );
};

/** An original "gremlin": fuzzy grey round body, big round ears, tiny hands/feet. Feet at (x, y). */
export const Gremlin: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly hop?: number; readonly facing?: 1 | -1; readonly o?: number; readonly mood?: "grin" | "calm" }> = ({ x, y, s = 1, hop = 0, facing = 1, o = 1, mood = "grin" }) => {
  if (o <= 0.01) return null;
  const yy = y - Math.abs(Math.sin(hop * Math.PI)) * 60;
  const fur = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    return `${Math.cos(a) * (46 + (i % 2) * 6)},${-56 + Math.sin(a) * (44 + (i % 2) * 6)}`;
  }).join(" ");
  return (
    <L kind="cast">
      <g transform={`translate(${x} ${yy}) scale(${s * facing} ${s})`} opacity={o} {...O} strokeWidth={2.4 / s}>
        <path d="M -16 -8 L -18 0 L -6 0 M 16 -8 L 18 0 L 6 0" strokeWidth={5 / s} />
        <circle cx={-44} cy={-104} r={24} fill="#9aa0ac" />
        <circle cx={44} cy={-104} r={24} fill="#9aa0ac" />
        <circle cx={-44} cy={-104} r={12} fill="#f4b6c2" />
        <circle cx={44} cy={-104} r={12} fill="#f4b6c2" />
        <polygon points={fur} fill="#a9afba" />
        <circle cx={-14} cy={-66} r={11} fill="#ffffff" />
        <circle cx={14} cy={-66} r={11} fill="#ffffff" />
        <circle cx={-11} cy={-64} r={5} fill={INK} stroke="none" />
        <circle cx={17} cy={-64} r={5} fill={INK} stroke="none" />
        <path d={mood === "grin" ? "M -12 -40 Q 2 -28 16 -40" : "M -8 -38 L 12 -38"} fill="none" strokeWidth={3 / s} />
        <path d="M -46 -50 L -62 -38 M 46 -50 L 62 -38" strokeWidth={5 / s} />
      </g>
    </L>
  );
};

/** Little falling dopamine drops (yellow) onto (x, y): `p` 0–1 runs them. */
export const Drops: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) => {
  if (p <= 0.01 || p >= 1) return null;
  return (
    <L kind="overlay">
      {[0, 1, 2, 3, 4].map((i) => {
        const k = clamp01(p * 1.6 - i * 0.12);
        if (k <= 0 || k >= 1) return null;
        return <circle key={i} cx={x - 60 + i * 30} cy={y - 380 + k * 360} r={16} fill="#ffd23f" stroke={INK} strokeWidth={2} />;
      })}
    </L>
  );
};
