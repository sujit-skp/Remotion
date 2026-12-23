// Story 17.3 (DarkLevels) copy of Story 17.2 src/LabTests/lib, itself a copy of Story 17.1 src/Dopamine/lib (itself from Story 17 Witness) — stories never import another story's folder.
// Story 16 (Bed) — shared small pieces copied from Story 15's lib/home.tsx (T, textW/fit, auto-sized Cloud, NoSign, Mug,
// AlarmClock, ZZZ, Sparkle, DayChip) + Glow from its sets.tsx. Cloud is SIZED TO ITS CONTENT (user, 2026-12-01).
import React from "react";
import { HAND_FONT, TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { INK, O, PAL } from "./cast";
import { clamp01, lerp } from "./kit";
import { L, layered } from "./qa";
import { useSid } from "./view";


/** Text width estimate (Luckiest Guy caps ≈ 0.66 em, Patrick Hand ≈ 0.48 em) — used to size every box around text. */
export const textW = (t: string, size: number, font: "title" | "hand" = "title") => t.length * size * (font === "title" ? 0.66 : 0.48);
/** Largest size ≤ want so `t` fits in maxW. */
export const fit = (t: string, maxW: number, want: number, font: "title" | "hand" = "title") => Math.min(want, maxW / (t.length * (font === "title" ? 0.66 : 0.48)));

export const T: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size?: number; readonly c?: string; readonly hand?: boolean; readonly anchor?: "start" | "middle" | "end"; readonly o?: number }> = ({
  x,
  y,
  t,
  size = 34,
  c = INK,
  hand,
  anchor = "middle",
  o = 1,
}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={hand ? HAND_FONT : TITLE_FONT} fontSize={size} fill={c} stroke="none" opacity={o}>
    {t}
  </text>
);

// ------------------------------------------------------------------ Cloud (auto-sized)
const Cloud0: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly p: number;
  readonly from?: { readonly x: number; readonly y: number };
  readonly fill?: string;
  readonly children?: React.ReactNode;
}> = ({ x, y, w, h, p, from, fill = PAL.paper, children }) => {
  if (p <= 0.01) return null;
  const rx = w / 2;
  const ry = h / 2;
  const n = Math.max(8, Math.round((Math.PI * (rx + ry)) / 92));
  const br = Math.min(70, 0.27 * Math.min(w, h));
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)}) translate(${-x} ${-y})`} opacity={clamp01(p * 1.6)}>
      {from &&
        [0.28, 0.52, 0.74].map((k, i) => (
          <circle key={k} cx={lerp(from.x, x - rx * 0.35, k)} cy={lerp(from.y, y + ry * 0.9, k)} r={7 + i * 6} fill={fill} {...O} strokeWidth={2.4} />
        ))}
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        return <circle key={i} cx={x + Math.cos(a) * (rx - br * 0.55)} cy={y + Math.sin(a) * (ry - br * 0.5)} r={br * (i % 2 ? 0.92 : 1.06)} fill={fill} {...O} strokeWidth={2.6} />;
      })}
      <ellipse cx={x} cy={y} rx={rx - br * 0.45} ry={ry - br * 0.42} fill={fill} stroke="none" />
      {children}
    </g>
  );
};
export const Cloud = layered("overlay", Cloud0);

// ------------------------------------------------------------------ NoSign (red ring + slash, like the user's reference)
const NoSign0: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly p?: number }> = ({ x, y, r, p = 1 }) => {
  if (p <= 0.01) return null;
  const k = Math.min(1.1, p);
  const sw = r * 0.2;
  const d = (r - sw / 2) * 0.72;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={clamp01(p * 1.6)}>
      <circle r={r} fill="none" stroke="#e01b1b" strokeWidth={sw} />
      <path d={`M ${d} ${-d} L ${-d} ${d}`} stroke="#e01b1b" strokeWidth={sw} strokeLinecap="butt" />
    </g>
  );
};
export const NoSign = layered("overlay", NoSign0);

// ------------------------------------------------------------------ small props
const Mug0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly steam?: number }> = ({ x, y, s = 1, steam = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4 / s}>
    <path d="M -26 -30 L 26 -30 L 22 28 Q 0 34 -22 28 Z" fill={PAL.coral} />
    <path d="M 24 -18 Q 44 -18 42 0 Q 40 16 22 14" fill="none" strokeWidth={6 / s} stroke={INK} />
    <path d="M 24 -18 Q 44 -18 42 0 Q 40 16 22 14" fill="none" strokeWidth={3 / s} stroke={PAL.coral} />
    <ellipse cx={0} cy={-30} rx={26} ry={6} fill="#6b4226" />
    {steam > 0.01 && <path d="M -8 -44 Q -16 -58 -6 -70 M 8 -44 Q 0 -58 10 -70" fill="none" stroke="#8d97a3" strokeWidth={3.2 / s} opacity={steam} />}
  </g>
);
export const Mug = layered("props", Mug0);

const AlarmClock0: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly red?: boolean; readonly s?: number }> = ({ x, y, t, red, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4 / s}>
    <rect x={-74} y={-50} width={148} height={78} rx={16} fill={PAL.navy} />
    <rect x={-60} y={-38} width={120} height={50} rx={8} fill="#1d2433" />
    <rect x={-50} y={-60} width={40} height={12} rx={5} fill={PAL.coral} />
    <T x={0} y={2} t={t} size={36} c={red ? "#ff5a4f" : "#7cf2c3"} />
  </g>
);
export const AlarmClock = layered("props", AlarmClock0);

const ZZZ0: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p <= 0.01 ? null : (
    <g opacity={clamp01(p * 1.5)}>
      {[0, 1, 2].map((i) => (
        <T key={i} x={x + i * 34} y={y - i * 40 - p * 12} t="Z" size={34 + i * 10} c={PAL.navy} />
      ))}
    </g>
  );
export const ZZZ = layered("overlay", ZZZ0);

/** Little sparkle star (freshness / gleam). */
export const Sparkle: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly p: number; readonly c?: string }> = ({ x, y, r, p, c = "#ffffff" }) =>
  p <= 0.01 ? null : (
    <path
      transform={`translate(${x} ${y}) scale(${Math.min(1, p)}) rotate(${p * 40})`}
      d={`M 0 ${-r} Q 0 0 ${r} 0 Q 0 0 0 ${r} Q 0 0 ${-r} 0 Q 0 0 0 ${-r} Z`}
      fill={c}
      stroke={INK}
      strokeWidth={1.6}
      opacity={clamp01(p * 2) * (p > 1.6 ? clamp01(2.4 - p) : 1)}
    />
  );

/** Day chip (screen space): e.g. "THU · 11:30 PM". Width from the text. */
const DayChip0: React.FC<{ readonly t: string; readonly p: number; readonly x?: number; readonly y?: number }> = ({ t, p, x = 60, y = 52 }) => {
  if (p <= 0.01) return null;
  const size = 40;
  const w = textW(t, size) + 56;
  return (
    <g opacity={clamp01(p)} transform={`translate(${x} ${y})`}>
      <rect x={6} y={6} width={w} height={70} rx={20} fill={INK} opacity={0.16} stroke="none" />
      <rect x={0} y={0} width={w} height={70} rx={20} fill={PAL.paper} {...O} strokeWidth={3} />
      <T x={w / 2} y={50} t={t} size={size} c={PAL.navy} />
    </g>
  );
};
export const DayChip = layered("overlay", DayChip0);

/** Soft radial light (lamps, glare). */
export const Glow: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly o?: number; readonly c?: string }> = ({ x, y, r, o = 0.5, c = "#fff1b8" }) => {
  const id = `glow${useSid()}`;
  return (
    <L kind="bg">
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={c} stopOpacity={o} />
          <stop offset="55%" stopColor={c} stopOpacity={o * 0.45} />
          <stop offset="100%" stopColor={c} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} stroke="none" />
    </L>
  );
};
