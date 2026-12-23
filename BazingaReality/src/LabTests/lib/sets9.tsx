// Story 17.2 · Part 9 sets (Claude, 2026-12-21). The finale.
//   SCORE    warm room: the big FINAL SCORE board (five rows; later Flow s33 inside it), host left, Ethan right.
//   TAKE     the takeaway room: five benefit cards in a row; two Flow frames under them (s34 forest, s35 city = the gateway).
//   FINALE   bright room: the three reminders (the 5¢ ball, the 7 card, "sleep" struck out) and Flow s36 in the middle.
import React from "react";
import { Glow, T } from "./common";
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

// ================================================================== SCORE
export const SCORE = {
  board: { x: 960, y: 420, w: 980, h: 620 }, // centre + size
  rowY: (i: number) => 250 + i * 92,
  hostX: 120,
  ethanX: 1700,
} as const;
const scoreNeon = [rectProp("score-board", SCORE.board.x - SCORE.board.w / 2 - 24, SCORE.board.y - SCORE.board.h / 2 - 24, SCORE.board.w + 48, SCORE.board.h + 48, 26, NEO.gold)];
export const ScoreBack: React.FC = () => {
  const B = SCORE.board;
  return (
    <g>
      {wall("#fff8d6", "#c98b5c")}
      <L kind="props">
        <g {...O} strokeWidth={3}>
          <rect x={B.x - B.w / 2} y={B.y - B.h / 2} width={B.w} height={B.h} rx={22} fill="#1f3a5f" />
          <rect x={B.x - B.w / 2} y={B.y - B.h / 2} width={B.w} height={86} rx={22} fill="#ffd23f" />
        </g>
        <T x={B.x} y={B.y - B.h / 2 + 60} t="YOUR FINAL SCORE" size={46} c={PAL.navy} />
      </L>
      <NeonGroup props={scoreNeon} />
    </g>
  );
};

// ================================================================== TAKE (the takeaway)
export const TAKE = {
  cardX: (i: number) => 300 + i * 330,
  cardY: 320,
  cardW: 290,
  cardH: 300,
  pic: (i: number) => ({ x: i === 0 ? 620 : 1300, y: 700, w: 480, h: 270 }), // s34 forest, s35 city (centre + size)
  hostX: 110,
} as const;
const takeNeon = [rectProp("take-city", TAKE.pic(1).x - 240 - 24, 700 - 135 - 24, 480 + 48, 270 + 48, 20, NEO.cyan)];
export const TakeBack: React.FC<{ readonly cityO: number }> = ({ cityO }) => (
  <g>
    {wall("#fff0f6", "#d9b48a")}
    {cityO > 0.01 && (
      <g opacity={cityO}>
        <NeonGroup props={takeNeon} />
      </g>
    )}
  </g>
);
/** A benefit card (centre x, y): coloured header with the name, the upside underneath. */
export const BenefitCard: React.FC<{ readonly x: number; readonly y: number; readonly name: readonly string[]; readonly good: readonly string[]; readonly c: string; readonly p: number }> = ({ x, y, name, good, c, p }) => {
  if (p <= 0.01) return null;
  const { cardW: w, cardH: h } = TAKE;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p).toFixed(3)})`} opacity={Math.min(1, p * 1.5)}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill="#ffffff" {...O} strokeWidth={2.8} />
        <rect x={-w / 2} y={-h / 2} width={w} height={110} rx={20} fill={c} {...O} strokeWidth={2.8} />
        {name.map((n, i) => (
          <T key={n} x={0} y={-h / 2 + 46 + i * 34 + (name.length === 1 ? 16 : 0)} t={n} size={28} c="#ffffff" />
        ))}
        {good.map((g, i) => (
          <T key={g} x={0} y={-10 + i * 36} t={g} size={24} c={PAL.navy} />
        ))}
        <path d={`M -26 ${h / 2 - 58} l 16 16 l 34 -34`} fill="none" stroke="#16a34a" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </L>
  );
};

// ================================================================== FINALE
export const FIN = {
  pic: { x: 960, y: 360, w: 760, h: 428 }, // Flow s36 (centre + size)
  items: [360, 960, 1560] as const, // the three reminders (x), y = 640 before s36, then they move down
  hostX: 120,
} as const;
const finNeon = [rectProp("fin-pic", FIN.pic.x - FIN.pic.w / 2 - 26, FIN.pic.y - FIN.pic.h / 2 - 26, FIN.pic.w + 52, FIN.pic.h + 52, 22, NEO.pink)];
export const FinBack: React.FC<{ readonly picO: number }> = ({ picO }) => (
  <g>
    {wall("#eef6ff", "#d9b48a")}
    <L kind="bg">
      <Glow x={960} y={420} r={640} o={0.3} c="#ffffff" />
    </L>
    {picO > 0.01 && (
      <g opacity={picO}>
        <NeonGroup props={finNeon} />
      </g>
    )}
  </g>
);
