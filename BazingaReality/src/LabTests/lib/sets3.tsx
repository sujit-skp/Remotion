// Story 17.2 · Part 3 sets (Claude, 2026-12-21). The Wason card puzzle.
//   TABLE   wide shot: periwinkle wall, a green-felt card table with the four cards (E K 4 7) on little stands, the rule
//           banner above them, host left, Ethan right. Flow s10 / s11 (clip) / s12 frames show in the middle (s12 = the
//           gateway into the close-up).
//   CLOSE   the close-up: green felt fills the wall, four BIG cards that flip, the rule banner, status chips under each card.
import React from "react";
import { Glow, T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, rectProp } from "./neon";
import { FEET } from "./sets1";

export const FACES = ["E", "K", "4", "7"] as const;

// ================================================================== TABLE (wide)
export const TAB = {
  cardW: 210,
  cardH: 290,
  cardBottom: 600,
  cardX: (i: number) => 960 + (i - 1.5) * 260,
  banner: { x: 960, y: 170, w: 1100, h: 170 },
  pic: { x: 960, y: 330, w: 800, h: 450 }, // Flow frames (centre + size; s12 is the gateway)
  hostX: 130,
  ethanX: 1700, // his hand stays ≥ 60 px from the right edge
} as const;
const tabNeon = [rectProp("tab-banner", TAB.banner.x - TAB.banner.w / 2 - 22, TAB.banner.y - TAB.banner.h / 2 - 22, TAB.banner.w + 44, TAB.banner.h + 44, 24, NEO.gold)];
export const TableBack: React.FC<{ readonly shake?: number; readonly neonO?: number }> = ({ shake = 0, neonO = 1 }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#e9ecff" />
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} cx={100 + i * 200} cy={60 + (i % 2) * 26} r={6} fill="#d6dcff" stroke="none" />
      ))}
      <rect x={-100} y={FEET} width={2120} height={300} fill="#d9b48a" />
      <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
      <rect x={-100} y={FEET - 24} width={2120} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
      <Glow x={960} y={420} r={600} o={0.25} c="#fff7d6" />
    </L>
    <L kind="props">
      <g transform={`translate(0 ${shake.toFixed(1)})`} {...O} strokeWidth={2.6}>
        <path d="M 360 560 L 1560 560 L 1620 640 L 300 640 Z" fill="#2f9a62" />
        <rect x={300} y={640} width={1320} height={80} rx={8} fill="#a86b42" />
        <rect x={340} y={720} width={34} height={FEET - 744} fill="#8a5434" />
        <rect x={1546} y={720} width={34} height={FEET - 744} fill="#8a5434" />
      </g>
    </L>
    {neonO > 0.01 && (
      <g opacity={neonO}>
        <NeonGroup props={tabNeon} />
      </g>
    )}
  </g>
);

// ================================================================== CLOSE (felt close-up)
export const CLO = {
  cardW: 300,
  cardH: 420,
  cardY: 520, // centre
  cardX: (i: number) => 960 + (i - 1.5) * 330,
  banner: { x: 960, y: 150, w: 1240, h: 150 },
  chipY: 790,
  hostX: 130,
} as const;
const cloNeon = [rectProp("clo-banner", CLO.banner.x - CLO.banner.w / 2 - 22, CLO.banner.y - CLO.banner.h / 2 - 22, CLO.banner.w + 44, CLO.banner.h + 44, 24, NEO.gold)];
export const CloseBack: React.FC = () => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#3aa66b" />
      <Glow x={960} y={480} r={760} o={0.35} c="#7fe0a6" />
      {Array.from({ length: 24 }, (_, i) => (
        <circle key={i} cx={60 + (i * 83) % 1860} cy={60 + ((i * 137) % 760)} r={3} fill="#2f8f5b" stroke="none" />
      ))}
      <rect x={-100} y={FEET - 40} width={2120} height={40} fill="#a86b42" stroke={INK} strokeWidth={2.4} />
      <rect x={-100} y={FEET} width={2120} height={300} fill="#d9b48a" />
      <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
    </L>
    <NeonGroup props={cloNeon} />
  </g>
);

/** A playing card (centre x, y; size w × h). `flip` 0 → 1 turns it over (face → back); `dim` fades it; `ring` outlines it. */
export const Card: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly face: string;
  readonly back?: string;
  readonly backC?: string;
  readonly flip?: number;
  readonly s?: number;
  readonly dim?: number;
  readonly ring?: string | null;
  readonly lift?: number;
}> = ({ x, y, w, h, face, back = "", backC = INK, flip = 0, s = 1, dim = 0, ring = null, lift = 0 }) => {
  if (s <= 0.01) return null;
  const f = Math.max(0, Math.min(1, flip));
  const sx = Math.abs(Math.cos(f * Math.PI));
  const showBack = f > 0.5;
  const t = showBack ? back : face;
  const size = Math.round(h * 0.5);
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y - lift}) scale(${s})`} opacity={1 - 0.6 * dim}>
        {ring && <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={24} fill="none" stroke={ring} strokeWidth={10} />}
        <g transform={`scale(${Math.max(0.02, sx).toFixed(3)} 1)`}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={showBack ? "#fff4e0" : "#ffffff"} {...O} strokeWidth={3} />
          <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={12} fill="none" stroke={showBack ? "#f2b705" : "#c7d2fe"} strokeWidth={4} />
          <T x={0} y={size * 0.36} t={t} size={size} c={showBack ? backC : PAL.navy} />
        </g>
      </g>
    </L>
  );
};

/** The rule banner (centre x, y; size). `crack` 0–1 draws a crack across it ("the rule is shattered"). */
export const RuleBanner: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly p: number; readonly crack?: number; readonly size?: number }> = ({ x, y, w, h, p, crack = 0, size = 40 }) => {
  if (p <= 0.01) return null;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.04, p).toFixed(3)})`} opacity={Math.min(1, p * 1.5)}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill="#fffaf0" {...O} strokeWidth={3} />
        <rect x={-w / 2} y={-h / 2} width={150} height={h} rx={20} fill="#ffd23f" {...O} strokeWidth={3} />
        <T x={-w / 2 + 75} y={14} t="RULE" size={38} c={PAL.navy} />
        <T x={75} y={-12} t="IF A CARD HAS A VOWEL ON ONE SIDE," size={size} c={PAL.navy} />
        <T x={75} y={size + 2} t="IT HAS AN EVEN NUMBER ON THE OTHER." size={size} c={PAL.navy} />
        {crack > 0.01 && (
          <path
            d={`M ${-w / 2 + 180} ${-h / 2} L ${-w / 2 + 240} -10 L ${-w / 2 + 210} 10 L ${-w / 2 + 280} ${h / 2}`}
            fill="none"
            stroke={INK}
            strokeWidth={6}
            strokeLinejoin="round"
            strokeDasharray={`${300 * Math.min(1, crack)} 400`}
          />
        )}
        {crack > 0.01 && (
          <path
            d={`M ${w / 2 - 260} ${-h / 2} L ${w / 2 - 300} -6 L ${w / 2 - 250} 14 L ${w / 2 - 320} ${h / 2}`}
            fill="none"
            stroke={INK}
            strokeWidth={6}
            strokeLinejoin="round"
            strokeDasharray={`${300 * Math.min(1, crack)} 400`}
          />
        )}
      </g>
    </L>
  );
};

/** A small status chip (centre x, y) — "MUST FLIP", "RULE BROKEN", … */
export const Chip: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly fill: string; readonly p: number; readonly size?: number }> = ({ x, y, t, fill, p, size = 30 }) => {
  if (p <= 0.01) return null;
  const w = t.length * size * 0.62 + 40;
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p).toFixed(3)})`} opacity={Math.min(1, p * 1.6)}>
        <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.7} rx={size * 0.85} fill={fill} {...O} strokeWidth={2.4} />
        <T x={0} y={size * 0.36} t={t} size={size} c="#ffffff" />
      </g>
    </L>
  );
};

/** Little wooden stand under a wide-table card (base centre x, y). */
export const CardStand: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <L kind="props">
    <g {...O} strokeWidth={2.2}>
      <path d={`M ${x - 70} ${y + 8} L ${x + 70} ${y + 8} L ${x + 56} ${y - 10} L ${x - 56} ${y - 10} Z`} fill="#c98b5c" />
    </g>
  </L>
);
