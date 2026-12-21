// Story 17.1 · Part 5 sets (Claude, 2026-12-20).
//   SKINNER  1950s lab: powder-blue wall, a wooden pigeon box (window, lit key, food hopper, a FIXED / VARIABLE dial;
//            neon cyan), Skinner's real photo framed on the wall, Flow s14 / s15 framed (neon gold). From "every modern
//            feed" the box turns into a phone-shaped slot machine (three reels + a side lever).
//   LIVING   Ethan's living room: coral wall, a sofa + side table + lamp, Flow s16 framed, a big "dopamine" graph board
//            (neon green) that later shows the slow-life icons and Lembke's real photo.
import React from "react";
import { T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, circleProp, rectProp } from "./neon";
import { clamp01, lerp } from "./kit";
import { FEET } from "./sets1";

// ================================================================== SKINNER LAB
export const SK = {
  box: { x: 620, y: 330, w: 640, h: 480 }, // top-left + size; stands on a table
  key: { x: 1110, y: 520 },
  hopper: { x: 1110, y: 690 },
  dial: { x: 700, y: 400 },
  photo: { x: 280, y: 330, w: 260, h: 286 }, // centre + size (real photo)
  frame: { x: 1580, y: 290, w: 440, h: 248 }, // Flow
  pigeonX: 930,
} as const;
const skNeonBox = [
  rectProp("sk-box", SK.box.x - 14, SK.box.y - 14, SK.box.w + 28, SK.box.h + 28, 22, NEO.cyan),
  rectProp("sk-frame", SK.frame.x - SK.frame.w / 2 - 26, SK.frame.y - SK.frame.h / 2 - 26, SK.frame.w + 52, SK.frame.h + 52, 22, NEO.gold),
  circleProp("sk-dial", SK.dial.x, SK.dial.y, 52, NEO.pink),
];
const skNeonSlot = [
  rectProp("sk-frame", SK.frame.x - SK.frame.w / 2 - 26, SK.frame.y - SK.frame.h / 2 - 26, SK.frame.w + 52, SK.frame.h + 52, 22, NEO.gold),
  rectProp("sk-slot", 690 - 74, 390 - 64, 480 + 148, 270 + 128, 70, NEO.purple),
];

export const SkinnerBack: React.FC<{ readonly variable: number; readonly keyLit: number; readonly pellets: number; readonly slot: number }> = ({ variable, keyLit, pellets, slot }) => {
  const B = SK.box;
  return (
    <g>
      <L kind="bg">
        <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#cfe1f3" />
        <rect x={-100} y={FEET} width={2120} height={300} fill="#a58b6b" />
        <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
        <g {...O} strokeWidth={2.4}>
          <rect x={560} y={B.y + B.h} width={760} height={24} rx={6} fill="#8a6f4e" />
          <rect x={590} y={B.y + B.h + 24} width={22} height={FEET - B.y - B.h - 24} fill="#6b5236" />
          <rect x={1268} y={B.y + B.h + 24} width={22} height={FEET - B.y - B.h - 24} fill="#6b5236" />
        </g>
      </L>
      <L kind="props">
        <g opacity={1 - slot}>
          <g {...O} strokeWidth={2.6}>
            <rect x={B.x} y={B.y} width={B.w} height={B.h} rx={16} fill="#c98b5c" />
            <rect x={B.x + 140} y={B.y + 60} width={B.w - 180} height={B.h - 110} rx={10} fill="#f4efe2" />
            {/* key + hopper on the back wall */}
            <circle cx={SK.key.x} cy={SK.key.y} r={26} fill={keyLit > 0.5 ? "#ffe066" : "#b9bccf"} />
            <rect x={SK.hopper.x - 50} y={SK.hopper.y - 20} width={100} height={56} rx={8} fill="#8d97a3" />
            {/* the schedule dial */}
            <circle cx={SK.dial.x} cy={SK.dial.y} r={44} fill="#fffaf0" />
            <path d={`M ${SK.dial.x} ${SK.dial.y} L ${SK.dial.x + Math.cos(lerp(-2.4, -0.7, variable)) * 34} ${SK.dial.y + Math.sin(lerp(-2.4, -0.7, variable)) * 34}`} strokeWidth={6} />
          </g>
          <T x={SK.dial.x} y={SK.dial.y + 84} t={variable > 0.5 ? "VARIABLE" : "FIXED"} size={30} c={variable > 0.5 ? PAL.coral : PAL.navy} />
          {keyLit > 0.5 && <circle cx={SK.key.x} cy={SK.key.y} r={52} fill="#fff3a0" opacity={0.4} />}
          {Array.from({ length: Math.round(clamp01(pellets / 6) * 6) }, (_, i) => (
            <circle key={i} cx={SK.hopper.x - 30 + (i % 3) * 30} cy={SK.hopper.y + 8 - Math.floor(i / 3) * 14} r={9} fill="#d9a066" stroke={INK} strokeWidth={1.6} />
          ))}
        </g>
        {slot > 0.01 && <SlotPhone p={slot} />}
      </L>
      <NeonGroup props={slot > 0.5 ? skNeonSlot : skNeonBox} />
    </g>
  );
};

/** The phone-shaped slot machine in place of the pigeon box (landscape screen = the gateway). Reels: `spin` offset. */
export const SLOT_SCREEN = { x: 690, y: 390, w: 480, h: 270 } as const;
const REEL_ICONS = ["♥", "★", "☺", "▲", "●"];
export const SlotPhone: React.FC<{ readonly p: number; readonly spin?: number }> = ({ p, spin = 0 }) => {
  const S = SLOT_SCREEN;
  return (
    <g opacity={clamp01(p * 1.5)} transform={`translate(${S.x + S.w / 2} ${S.y + S.h / 2}) scale(${0.8 + 0.2 * clamp01(p)}) translate(${-S.x - S.w / 2} ${-S.y - S.h / 2})`}>
      <g {...O} strokeWidth={2.8}>
        <rect x={S.x - 60} y={S.y - 50} width={S.w + 120} height={S.h + 100} rx={60} fill="#2d2f45" />
        <rect x={S.x} y={S.y} width={S.w} height={S.h} rx={18} fill="#fffaf0" />
        {/* the side lever */}
        <rect x={S.x + S.w + 60} y={S.y + 40} width={22} height={170} rx={10} fill="#8d97a3" />
        <circle cx={S.x + S.w + 71} cy={S.y + 30} r={30} fill="#e63946" />
      </g>
      {[0, 1, 2].map((r) => {
        const x = S.x + 80 + r * 160;
        const k = Math.floor(spin * (3 + r)) + r * 2;
        return (
          <g key={r}>
            <rect x={x - 62} y={S.y + 30} width={124} height={S.h - 60} rx={12} fill="#ffffff" stroke={INK} strokeWidth={2.2} />
            <text x={x} y={S.y + S.h / 2 + 30} textAnchor="middle" fontFamily="Arial" fontSize={86} fill={[PAL.coral, PAL.mustard, PAL.blue, PAL.teal, PAL.plum][k % 5]} stroke="none">
              {REEL_ICONS[k % REEL_ICONS.length]}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** A grey pigeon facing right (toward the key), feet at (x, y). `peck` 0–1 dips the head forward. `full` puffs it. */
export const Pigeon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly peck: number; readonly full?: number }> = ({ x, y, s = 1, peck, full = 0 }) => {
  const hx = 70 + 40 * peck;
  const hy = -110 + 46 * peck;
  return (
    <L kind="cast">
      <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4 / s}>
        <path d="M -10 -8 L -14 0 M 14 -8 L 18 0" stroke="#e07a5f" strokeWidth={5 / s} />
        <path d={`M -90 -60 Q -120 -40 -140 -20 L -96 -30 Z`} fill="#7d8597" />
        <ellipse cx={0} cy={-56} rx={78 + 10 * full} ry={50 + 8 * full} fill="#a9b1c2" />
        <path d="M -40 -80 Q 10 -50 50 -70" fill="none" stroke="#7d8597" strokeWidth={6 / s} />
        <path d={`M 40 -80 Q ${hx - 20} ${hy + 20} ${hx} ${hy + 10}`} fill="none" stroke="#8f7ab8" strokeWidth={24 / s} strokeLinecap="round" />
        <circle cx={hx} cy={hy} r={28} fill="#a9b1c2" />
        <circle cx={hx + 8} cy={hy - 6} r={5} fill={INK} stroke="none" />
        <path d={`M ${hx + 24} ${hy - 2} L ${hx + 48} ${hy + 6} L ${hx + 24} ${hy + 10} Z`} fill="#f4c26b" />
      </g>
    </L>
  );
};

// ================================================================== LIVING ROOM
export const LIV = {
  board: { x: 1110, y: 110, w: 730, h: 500 },
  frame: { x: 860, y: 230, w: 320, h: 180 },
  ethanX: 520,
  sofa: { x: 300, w: 560 },
  table: { x: 930 },
  hostX: 1700,
} as const;
const livNeon = [
  rectProp("liv-board", LIV.board.x - 16, LIV.board.y - 16, LIV.board.w + 32, LIV.board.h + 32, 24, NEO.green),
  rectProp("liv-frame", LIV.frame.x - LIV.frame.w / 2 - 26, LIV.frame.y - LIV.frame.h / 2 - 26, LIV.frame.w + 52, LIV.frame.h + 52, 22, NEO.pink),
];
export const SOFA_SEAT = FEET - 98 * 1.85;

export const LivingBack: React.FC = () => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#f6c2a8" />
      <rect x={-100} y={FEET} width={2120} height={300} fill="#c48f6a" />
      <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
      <rect x={LIV.board.x} y={LIV.board.y} width={LIV.board.w} height={LIV.board.h} rx={20} fill="#fffaf0" stroke={INK} strokeWidth={2.6} />
      {/* sofa back (behind Ethan) */}
      <g {...O} strokeWidth={2.6}>
        <rect x={LIV.sofa.x} y={SOFA_SEAT - 200} width={LIV.sofa.w} height={210} rx={40} fill="#5b7fc7" />
        <rect x={LIV.sofa.x} y={SOFA_SEAT - 6} width={LIV.sofa.w} height={60} rx={18} fill="#6a8fd6" />
        <rect x={LIV.sofa.x + 20} y={SOFA_SEAT + 54} width={LIV.sofa.w - 40} height={FEET - SOFA_SEAT - 70} rx={10} fill="#4a6db0" />
        <rect x={LIV.table.x - 60} y={FEET - 170} width={120} height={20} rx={6} fill="#a9744f" />
        <rect x={LIV.table.x - 8} y={FEET - 150} width={16} height={150} fill="#7a5236" />
        <path d={`M ${LIV.table.x + 30} ${FEET - 170} L ${LIV.table.x + 30} ${FEET - 290}`} strokeWidth={5} />
        <path d={`M ${LIV.table.x} ${FEET - 290} L ${LIV.table.x + 60} ${FEET - 290} L ${LIV.table.x + 48} ${FEET - 336} L ${LIV.table.x + 12} ${FEET - 336} Z`} fill="#ffd77a" />
      </g>
    </L>
    <NeonGroup props={livNeon} />
  </g>
);

/** Sofa arms only (drawn after the seated Ethan; the seat cushion is behind him, in LivingBack). */
export const SofaFront: React.FC = () => (
  <L kind="bg">
    <g {...O} strokeWidth={2.6}>
      <rect x={LIV.sofa.x - 40} y={SOFA_SEAT - 80} width={70} height={FEET - SOFA_SEAT + 60} rx={26} fill="#4a6db0" />
      <rect x={LIV.sofa.x + LIV.sofa.w - 30} y={SOFA_SEAT - 80} width={70} height={FEET - SOFA_SEAT + 60} rx={26} fill="#4a6db0" />
    </g>
  </L>
);

/** The dopamine trace on the living-room board: points [t, level] revealed up to `now` (level −1 … 1). */
export const DopaGraph: React.FC<{ readonly now: number; readonly pts: readonly (readonly [number, number])[]; readonly t0: number; readonly t1: number; readonly o: number }> = ({ now, pts, t0, t1, o }) => {
  if (o <= 0.01) return null;
  const B = LIV.board;
  const x0 = B.x + 60;
  const x1 = B.x + B.w - 60;
  const base = B.y + B.h / 2 + 40;
  const X = (t: number) => lerp(x0, x1, clamp01((t - t0) / (t1 - t0)));
  const Y = (v: number) => base - v * 150;
  const vis = pts.filter(([t]) => t <= now);
  const d = vis.map(([t, v], i) => `${i ? "L" : "M"} ${X(t).toFixed(1)} ${Y(v).toFixed(1)}`).join(" ");
  const last = vis[vis.length - 1];
  return (
    <L kind="props">
      <g opacity={o}>
        <T x={B.x + B.w / 2} y={B.y + 70} t="ETHAN'S DOPAMINE" size={44} c={PAL.navy} />
        <path d={`M ${x0} ${base} L ${x1} ${base}`} stroke="#b9c7d6" strokeWidth={4} strokeDasharray="12 10" />
        <path d={`M ${x1 - 250} ${B.y + 118} L ${x1 - 190} ${B.y + 118}`} stroke="#b9c7d6" strokeWidth={4} strokeDasharray="12 10" />
        <T x={x1 - 180} y={B.y + 128} t="BASELINE" size={30} c="#8d97a3" anchor="start" />
        {vis.length > 1 && <path d={d} fill="none" stroke={PAL.coral} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />}
        {last && <circle cx={X(Math.min(now, t1))} cy={Y(last[1])} r={12} fill={PAL.coral} stroke={INK} strokeWidth={2.4} />}
      </g>
    </L>
  );
};

/** Book, footprints, speech bubbles — the slow, ordinary things (greyed by `grey`). Centre (x, y). */
export const SlowIcons: React.FC<{ readonly x: number; readonly y: number; readonly p: readonly number[]; readonly grey: number }> = ({ x, y, p, grey }) => (
  <g>
    {[0, 1, 2].map((k) => {
      const o = clamp01((p[k] ?? 0) * 1.6);
      if (o <= 0.01) return null;
      const cx = x + (k - 1) * 230;
      const c = grey > 0.5 ? "#b9bccf" : [PAL.teal, PAL.sage, PAL.orange][k];
      return (
        <g key={k} opacity={o} {...O} strokeWidth={2.6}>
          <rect x={cx - 90} y={y - 90} width={180} height={180} rx={24} fill="#ffffff" />
          {k === 0 && <path d={`M ${cx - 56} ${y + 40} L ${cx - 56} ${y - 40} Q ${cx - 20} ${y - 54} ${cx} ${y - 40} Q ${cx + 20} ${y - 54} ${cx + 56} ${y - 40} L ${cx + 56} ${y + 40} Q ${cx + 20} ${y + 26} ${cx} ${y + 40} Q ${cx - 20} ${y + 26} ${cx - 56} ${y + 40} Z M ${cx} ${y - 40} L ${cx} ${y + 40}`} fill={c} />}
          {k === 1 && (
            <g fill={c}>
              <ellipse cx={cx - 26} cy={y + 20} rx={20} ry={32} />
              <ellipse cx={cx + 28} cy={y - 24} rx={20} ry={32} />
            </g>
          )}
          {k === 2 && (
            <g fill={c}>
              <rect x={cx - 64} y={y - 50} width={84} height={56} rx={16} />
              <rect x={cx - 16} y={y} width={84} height={56} rx={16} />
            </g>
          )}
        </g>
      );
    })}
  </g>
);

/** The book Dopamine Nation (simple cover, title only), centre (x, y). */
export const BookCover: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p <= 0.01 ? null : (
    <g opacity={clamp01(p * 1.6)} transform={`translate(${x} ${y}) scale(${Math.min(1.05, 0.8 + 0.2 * p)})`}>
      <rect x={-110} y={-150} width={220} height={300} rx={8} fill="#f4d03f" stroke={INK} strokeWidth={2.6} />
      <rect x={-110} y={-150} width={22} height={300} fill="#d4ac0d" stroke={INK} strokeWidth={2} />
      <T x={10} y={-50} t="DOPAMINE" size={38} c={INK} />
      <T x={10} y={0} t="NATION" size={38} c={INK} />
      <T x={10} y={110} t="ANNA LEMBKE" size={30} c={PAL.navy} />
    </g>
  );
