// Story 17.2 · Part 4 sets (Claude, 2026-12-21).
//   FEED    soft-teal room: a giant phone (centre) whose feed scrolls ten "PROVES YOU WRONG" posts past and stops on the
//           one gold post that agrees with you; Flow s13 frame (left); mini cards 7 and 4; host left, Ethan right.
//   OFFICE  2005 — pale green wall: the COGNITIVE REFLECTION TEST sheet (gateway), a desk with the journal, a calculator
//           and a pencil (both crossed out); Shane Frederick (plain figure: no free photo exists) + tag beside his head.
//   SHOP    warm wall, a shop counter with a bat and a ball and price tags; Flow s14 → s15 frame (left); host left, Ethan right.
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

// ================================================================== FEED
export const FEED = {
  phone: { x: 960, y: 470, w: 470, h: 800 }, // centre + size
  screen: { x: 960, y: 470, w: 410, h: 680 },
  pic: { x: 400, y: 320, w: 560, h: 315 }, // Flow s13 (centre + size)
  mini7: { x: 400, y: 660 }, // clear of the host's pointer and of the Flow caption above
  mini4: { x: 590, y: 660 },
  hostX: 130,
  ethanX: 1640,
} as const;
const feedNeon = [
  rectProp("feed-phone", FEED.phone.x - FEED.phone.w / 2 - 24, FEED.phone.y - FEED.phone.h / 2 - 24, FEED.phone.w + 48, FEED.phone.h + 48, 60, NEO.pink),
]; // no tube round the Flow frame: it would glow round empty wall before the photo pops in
export const FeedBack: React.FC = () => {
  const P = FEED.phone;
  const S = FEED.screen;
  return (
    <g>
      {wall("#dff7f3", "#f3d7b0")}
      <L kind="props">
        <g {...O} strokeWidth={3}>
          <rect x={P.x - P.w / 2} y={P.y - P.h / 2} width={P.w} height={P.h} rx={56} fill="#2b2d42" />
          <rect x={S.x - S.w / 2} y={S.y - S.h / 2} width={S.w} height={S.h} rx={20} fill="#f4f6fb" />
          <rect x={P.x - 50} y={P.y - P.h / 2 + 16} width={100} height={12} rx={6} fill="#4a4e69" strokeWidth={0} />
        </g>
      </L>
      <NeonGroup props={feedNeon} />
    </g>
  );
};
/** One post in the feed (centre x, y). `gold` = the one that agrees with you. */
export const Post: React.FC<{ readonly x: number; readonly y: number; readonly gold?: boolean; readonly o: number; readonly s?: number }> = ({ x, y, gold = false, o, s = 1 }) =>
  o > 0.01 ? (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
        <rect x={-180} y={-46} width={360} height={92} rx={14} fill={gold ? "#ffd23f" : "#dfe3ea"} {...O} strokeWidth={2.2} />
        <circle cx={-140} cy={0} r={22} fill={gold ? "#ffffff" : "#b8bfcc"} {...O} strokeWidth={2} />
        <T x={10} y={-6} t={gold ? "AGREES WITH YOU" : "PROVES YOU WRONG"} size={gold ? 28 : 26} c={gold ? PAL.navy : "#7a8294"} />
        <path d={`M -100 18 l 220 0`} stroke={gold ? "#b98a00" : "#b8bfcc"} strokeWidth={6} strokeLinecap="round" />
        {gold && <path d="M 0 -6 c -10 -16 -32 -6 -22 10 l 22 18 l 22 -18 c 10 -16 -12 -26 -22 -10 z" transform="translate(154 2) scale(0.62)" fill="#ff4d6d" stroke={INK} strokeWidth={3} />}
      </g>
    </L>
  ) : null;

// ================================================================== OFFICE 2005
export const OFF = {
  sheet: { x: 1300, y: 310, w: 620, h: 420 }, // the CRT sheet on the wall (centre + size) — the gateway; bottom 520, above the desk things
  desk: { x0: 1000, x1: 1700, top: 650 },
  fredX: 360,
  calc: { x: 1110, y: 597 }, // 80 × 106, standing on the desk (top 650)
  pencil: { x: 1330, y: 625 },
  book: { x: 1560, y: 622 },
} as const;
const offNeon = [rectProp("off-sheet", OFF.sheet.x - OFF.sheet.w / 2 - 26, OFF.sheet.y - OFF.sheet.h / 2 - 26, OFF.sheet.w + 52, OFF.sheet.h + 52, 22, NEO.purple)];
export const OfficeBack: React.FC<{ readonly q1: number }> = ({ q1 }) => {
  const S = OFF.sheet;
  const D = OFF.desk;
  return (
    <g>
      {wall("#f4fbe0", "#c9a27a")}
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          <rect x={S.x - S.w / 2} y={S.y - S.h / 2} width={S.w} height={S.h} rx={14} fill="#ffffff" />
          <rect x={S.x - S.w / 2} y={S.y - S.h / 2} width={S.w} height={84} rx={14} fill="#7c5cd6" />
          {[0, 1, 2].map((k) => (
            <rect key={k} x={S.x - S.w / 2 + 40} y={S.y - S.h / 2 + 116 + k * 92} width={S.w - 80} height={72} rx={12} fill={k === 0 && q1 > 0.01 ? "#fff2a8" : "#f1f3f8"} strokeWidth={k === 0 ? 2.4 + 2 * q1 : 2.4} />
          ))}
        </g>
        <T x={S.x} y={S.y - S.h / 2 + 54} t="COGNITIVE REFLECTION TEST" size={36} c="#ffffff" />
        {["QUESTION 1", "QUESTION 2", "QUESTION 3"].map((q, k) => (
          <T key={q} x={S.x} y={S.y - S.h / 2 + 164 + k * 92} t={q} size={34} c={PAL.navy} />
        ))}
        {/* desk */}
        <g {...O} strokeWidth={2.6}>
          <rect x={D.x0} y={D.top} width={D.x1 - D.x0} height={30} rx={8} fill="#a86b42" />
          <rect x={D.x0 + 30} y={D.top + 30} width={26} height={FEET - D.top - 54} fill="#8a5434" />
          <rect x={D.x1 - 56} y={D.top + 30} width={26} height={FEET - D.top - 54} fill="#8a5434" />
          {/* the journal, lying on the desk */}
          <rect x={OFF.book.x - 110} y={OFF.book.y - 28} width={220} height={56} rx={6} fill="#2f5d50" />
          {/* calculator */}
          <rect x={OFF.calc.x - 40} y={OFF.calc.y - 53} width={80} height={106} rx={10} fill="#4a4e69" />
          <rect x={OFF.calc.x - 29} y={OFF.calc.y - 43} width={58} height={26} rx={4} fill="#c8f0dc" strokeWidth={1.8} />
          {/* pencil */}
          <path d={`M ${OFF.pencil.x - 100} ${OFF.pencil.y - 10} L ${OFF.pencil.x + 70} ${OFF.pencil.y - 10} L ${OFF.pencil.x + 100} ${OFF.pencil.y} L ${OFF.pencil.x + 70} ${OFF.pencil.y + 10} L ${OFF.pencil.x - 100} ${OFF.pencil.y + 10} Z`} fill="#ffc83d" />
        </g>
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={OFF.calc.x - 27 + c * 20} y={OFF.calc.y - 8 + r * 18} width={14} height={12} rx={3} fill="#e8eaf2" stroke="none" />),
        )}
        <T x={OFF.book.x} y={OFF.book.y + 9} t="J. ECON. PERSPECTIVES" size={18} c="#ffffff" />
      </L>
      <NeonGroup props={offNeon} />
    </g>
  );
};
export const OFF_SHEET = { x: OFF.sheet.x - OFF.sheet.w / 2, y: OFF.sheet.y - OFF.sheet.h / 2, w: OFF.sheet.w, h: OFF.sheet.h } as const;

// ================================================================== SHOP (bat and ball)
export const SHOP = {
  counter: { x0: 300, x1: 1560, top: 640 },
  pic: { x: 470, y: 300, w: 600, h: 338 }, // Flow s14 → s15
  bat: { x: 880, y: 600 },
  ball: { x: 1260, y: 594 },
  tag1: { x: 1300, y: 170 },
  tag2: { x: 1300, y: 300 },
  hostX: 130,
  ethanX: 1700,
} as const;
const shopNeon = [rectProp("shop-pic", SHOP.pic.x - SHOP.pic.w / 2 - 26, SHOP.pic.y - SHOP.pic.h / 2 - 26, SHOP.pic.w + 52, SHOP.pic.h + 52, 22, NEO.orange)];
export const ShopBack: React.FC = () => {
  const C = SHOP.counter;
  return (
    <g>
      {wall("#ffe9c7", "#b8d98f")}
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          <rect x={C.x0} y={C.top} width={C.x1 - C.x0} height={26} rx={8} fill="#c98b5c" />
          <rect x={C.x0 + 20} y={C.top + 26} width={C.x1 - C.x0 - 40} height={FEET - C.top - 50} fill="#e9b97c" />
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x={C.x0 + 60 + k * 300} y={C.top + 60} width={240} height={150} rx={10} fill="#f3cf9a" strokeWidth={2} />
          ))}
        </g>
      </L>
      <NeonGroup props={shopNeon} />
    </g>
  );
};
/** A wooden baseball bat lying on the counter (centre x, y). */
export const Bat: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <L kind="props">
    <g transform={`translate(${x} ${y})`} {...O} strokeWidth={2.6}>
      <path d="M -230 -8 Q -236 0 -230 8 L -150 8 L 40 22 Q 230 30 236 0 Q 230 -30 40 -22 L -150 -8 Z" fill="#d9a066" />
      <rect x={-246} y={-14} width={16} height={28} rx={6} fill="#a86b42" />
      <path d="M -150 -6 L -150 6" strokeWidth={2} />
    </g>
  </L>
);
/** A white baseball with red stitches (centre x, y). */
export const Ball: React.FC<{ readonly x: number; readonly y: number; readonly r?: number }> = ({ x, y, r = 46 }) => (
  <L kind="props">
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#ffffff" stroke={INK} strokeWidth={2.6} />
      <path d={`M ${-r * 0.55} ${-r * 0.8} Q ${-r * 0.15} 0 ${-r * 0.55} ${r * 0.8}`} fill="none" stroke="#e0312b" strokeWidth={3} strokeDasharray="6 5" />
      <path d={`M ${r * 0.55} ${-r * 0.8} Q ${r * 0.15} 0 ${r * 0.55} ${r * 0.8}`} fill="none" stroke="#e0312b" strokeWidth={3} strokeDasharray="6 5" />
    </g>
  </L>
);
/** A hanging price tag (centre x, y) with a string up to the top edge of the wall. */
export const PriceTag: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly fill?: string; readonly size?: number }> = ({ x, y, t, p, fill = "#ffffff", size = 44 }) => {
  if (p <= 0.01) return null;
  const w = t.length * size * 0.6 + 60;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p).toFixed(3)})`} opacity={Math.min(1, p * 1.5)}>
        <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.9} rx={16} fill={fill} {...O} strokeWidth={2.8} />
        <circle cx={-w / 2 + 24} cy={0} r={8} fill="#ffe9c7" stroke={INK} strokeWidth={2} />
        <T x={14} y={size * 0.36} t={t} size={size} c={PAL.navy} />
      </g>
    </L>
  );
};
/** The slow-maths card (same place and size as the shop's Flow frame). Lines appear by their p (0–1). */
export const MathCard: React.FC<{
  readonly p: number;
  readonly lines: readonly { readonly t: string; readonly c: string; readonly p: number }[];
}> = ({ p, lines }) => {
  if (p <= 0.01) return null;
  const { x, y, w, h } = SHOP.pic;
  return (
    <L kind="props">
      <g opacity={Math.min(1, p)}>
        <rect x={x - w / 2 - 14} y={y - h / 2 - 14} width={w + 28} height={h + 28} rx={18} fill="#ffffff" {...O} strokeWidth={2.8} />
        <rect x={x - w / 2} y={y - h / 2} width={w} height={70} rx={12} fill="#2f5d50" {...O} strokeWidth={2.4} />
        <T x={x} y={y - h / 2 + 48} t="DO THE MATH SLOWLY" size={34} c="#ffffff" />
        {lines.map((l, i) =>
          l.p > 0.01 ? (
            <g key={i} opacity={Math.min(1, l.p)}>
              <T x={x} y={y - h / 2 + 140 + i * 84} t={l.t} size={44} c={l.c} />
            </g>
          ) : null,
        )}
      </g>
    </L>
  );
};
export { Glow };
