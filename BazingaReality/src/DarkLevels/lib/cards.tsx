// Story 17.3 (DarkLevels) copy of Story 17.2 src/LabTests/lib, itself a copy of Story 17.1 src/Dopamine/lib (itself from Story 17 Witness) — stories never import another story's folder.
// Story 17 (Witness) copy of Story 16 (Bed), itself a copy of Story 15 (Teeth) screen/world cards for study beats: a big-number stat card, a horizontal bar card, a quote card,
// a rubber stamp, a seat helper and a sound-effect helper. Every card is ONE overlay element (lib/qa.tsx).
// Text: stroke none, ≥ 30 px, dark on light paper.
import React from "react";
import { HAND_FONT, TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { INK, O, PAL } from "./cast";
import { clamp01, ease, pop } from "./kit";
import { L, layered } from "./qa";
import { Txt } from "./ui";
import { endOf, at } from "./words";

/** Sound cue helper (absolute s). */
export const cue = (a: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at: a, name, ...(gain !== undefined ? { gain } : {}) });
/** Middle of the pause between the end of phrase `a` and the start of phrase `b` (both searched from `after`). */
export const mid = (a: string, b: string, after = 0) => (endOf(a, after) + at(b, after)) / 2;

const shadowCard = (x: number, y: number, w: number, h: number, fill = PAL.paper) => (
  <g>
    <rect x={x + 8} y={y + 10} width={w} height={h} rx={24} fill={INK} opacity={0.16} stroke="none" />
    <rect x={x} y={y} width={w} height={h} rx={24} fill={fill} {...O} strokeWidth={2.8} />
  </g>
);

/** Big counting number on a paper card. Centre (x, y). `count` counts up from 0 over 1.1 s from `at`. */
const StatCard0: React.FC<{ readonly now: number; readonly at: number; readonly x: number; readonly y: number; readonly count: number; readonly dp?: number; readonly prefix?: string; readonly suffix?: string; readonly cap: string; readonly sub?: string; readonly w?: number; readonly color?: string; readonly out?: number; readonly comma?: boolean; readonly numSize?: number }> = ({
  now, at: t, x, y, count, dp = 0, prefix = "", suffix = "", cap, sub, w = 620, color = PAL.coral, out, comma, numSize = 124,
}) => {
  const p = pop(now, t);
  const o = out === undefined ? 1 : 1 - ease(now, out, out + 0.35);
  if (p <= 0.01 || o <= 0.01) return null;
  const h = sub ? 320 : 265;
  const v = count * ease(now, t, t + 1.1);
  const num = comma ? Math.round(v).toLocaleString("en-US") : v.toFixed(dp);
  return (
    <g transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * Math.min(1, p)})`} opacity={Math.min(1, p * 1.6) * o}>
      {shadowCard(-w / 2, -h / 2, w, h)}
      <Txt x={0} y={-h / 2 + 136} t={`${prefix}${num}${suffix}`} size={numSize} color={color} />
      <Txt x={0} y={-h / 2 + 206} t={cap} size={42} color={PAL.navy} />
      {sub && <Txt x={0} y={-h / 2 + 268} t={sub} size={36} color={PAL.blue} font={HAND_FONT} />}
    </g>
  );
};
export const StatCard = layered("overlay", StatCard0);

export type Bar = { readonly label: string; readonly v: number; readonly c: string; readonly tag?: string; readonly at: number };
/** Horizontal bars on a paper card: title, then one row per bar (label left, bar grows from `at`, tag at its end).
 *  Top-left (x, y), width w. `max` = the value of a full bar. */
const BarCard0: React.FC<{ readonly now: number; readonly x: number; readonly y: number; readonly w?: number; readonly title: string; readonly bars: readonly Bar[]; readonly max: number; readonly p: number; readonly labelW?: number; readonly note?: string }> = ({
  now, x, y, w = 880, title, bars, max, p, labelW = 250, note,
}) => {
  if (p <= 0.01) return null;
  const h = 134 + bars.length * 106 + (note ? 62 : 0);
  const bw = w - labelW - 170;
  return (
    <g opacity={clamp01(p * 1.6)} transform={`translate(${x + w / 2} ${y + h / 2}) scale(${0.8 + 0.2 * Math.min(1, p)}) translate(${-x - w / 2} ${-y - h / 2})`}>
      {shadowCard(x, y, w, h)}
      <Txt x={x + w / 2} y={y + 72} t={title} size={44} color={PAL.navy} />
      {bars.map((b, i) => {
        const k = ease(now, b.at, b.at + 0.9);
        const yy = y + 128 + i * 106;
        return (
          <g key={b.label} opacity={now < b.at ? 0.35 : 1}>
            <Txt x={x + labelW} y={yy + 42} t={b.label} size={36} color={INK} anchor="end" />
            <rect x={x + labelW + 24} y={yy + 6} width={bw} height={54} rx={14} fill="#eef1f6" {...O} />
            {k > 0.01 && <rect x={x + labelW + 24} y={yy + 6} width={bw * (b.v / max) * k} height={54} rx={14} fill={b.c} {...O} />}
            {b.tag && k > 0.9 && <Txt x={x + labelW + 40 + bw * (b.v / max)} y={yy + 46} t={b.tag} size={36} color={PAL.navy} anchor="start" />}
          </g>
        );
      })}
      {note && <Txt x={x + w / 2} y={y + h - 26} t={note} size={34} color={PAL.blue} font={HAND_FONT} />}
    </g>
  );
};
export const BarCard = layered("overlay", BarCard0);

/** Quote card: hand-lettered lines + author, centre (x, y). */
const QuoteCard0: React.FC<{ readonly x: number; readonly y: number; readonly lines: readonly string[]; readonly who: string; readonly p: number; readonly w?: number; readonly size?: number }> = ({ x, y, lines, who, p, w = 1100, size = 46 }) => {
  if (p <= 0.01) return null;
  const h = 134 + lines.length * size * 1.32;
  return (
    <g opacity={clamp01(p * 1.6)} transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * Math.min(1, p)})`}>
      {shadowCard(-w / 2, -h / 2, w, h, "#fffaf0")}
      <text x={-w / 2 + 40} y={-h / 2 + 90} fontFamily={TITLE_FONT} fontSize={110} fill={PAL.mustard} stroke="none">
        “
      </text>
      {lines.map((l, i) => (
        <Txt key={l} x={0} y={-h / 2 + 80 + i * size * 1.32} t={l} size={size} color={INK} font={HAND_FONT} />
      ))}
      <Txt x={w / 2 - 46} y={h / 2 - 28} t={`— ${who}`} size={34} color={PAL.blue} anchor="end" />
    </g>
  );
};
export const QuoteCard = layered("overlay", QuoteCard0);

/** Rubber stamp (rotated outlined text in a rounded box), centre (x, y); thumps in at `at`. */
const Stamp0: React.FC<{ readonly now: number; readonly at: number; readonly x: number; readonly y: number; readonly t: string; readonly c?: string; readonly rot?: number; readonly size?: number; readonly out?: number }> = ({ now, at: t0, x, y, t, c = PAL.coral, rot = -8, size = 56, out }) => {
  if (now < t0) return null;
  const o = out === undefined ? 1 : 1 - ease(now, out, out + 0.35);
  if (o <= 0.01) return null;
  const k = clamp01((now - t0) / 0.18);
  const sc = 1.6 - 0.6 * k;
  const w = t.length * size * 0.62 + 70;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`} opacity={k * o}>
      <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.75} rx={16} fill={PAL.paper} stroke={c} strokeWidth={7} opacity={0.94} />
      <Txt x={0} y={size * 0.33} t={t} size={size} color={c} />
    </g>
  );
};
export const Stamp = layered("overlay", Stamp0);

/** Act opener: big title band in screen space (top centre), number pill + title, slides in at `at`, out at `out`. */
export { ActCard } from "./beats";

/** A chair for a seated figure at feet x (seat at the seated-hip height for scale `s`, back behind the sitter).
 *  `facing` = the sitter's facing. Part of the set (bg). */
export const Seat: React.FC<{ readonly x: number; readonly s: number; readonly facing?: 1 | -1; readonly c?: string; readonly feet?: number; readonly hip?: number }> = ({ x, s, facing = 1, c = "#4a4e69", feet = 905, hip = 98 }) => {
  const top = feet - hip * s;
  return (
    <L kind="bg">
      <g {...O} strokeWidth={2.2} transform={`translate(${x} 0) scale(${facing} 1)`}>
        <rect x={-80} y={top - 130 * (s / 1.85)} width={22} height={feet - top + 130 * (s / 1.85)} rx={6} fill={c} />
        <rect x={-80} y={top} width={150} height={20} rx={6} fill={c} />
        <rect x={50} y={top + 20} width={18} height={feet - top - 20} fill={c} />
      </g>
    </L>
  );
};
