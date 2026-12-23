// Story 17.3 (DarkLevels) copy of Story 17.2 src/LabTests/lib, itself a copy of Story 17.1 src/Dopamine/lib (itself from Story 17 Witness) — stories never import another story's folder.
// Story 17 (Witness) copy of Story 16 (Bed), itself a copy of Story 15 lib/actui.tsx — Pill, Framed (real archive photo + credit), Screen, SrcChip …
import React from "react";
import { ArchiveItem } from "../archive";
import { INK, O, PAL } from "./cast";
import { T, fit, textW } from "./common";
import { clamp01, lerp } from "./kit";
import { L } from "./qa";
import { SvgImg } from "./ui";
import { useSid } from "./view";

export const RED = "#b23a2a";
export const RED_BG = "#ffe1dc";

/** Rounded label; p = pop/visibility 0–1. */
export const Pill: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly size?: number; readonly fill?: string; readonly c?: string; readonly strike?: boolean }> = ({ x, y, t, p, size = 40, fill = PAL.paper, c = PAL.navy, strike }) => {
  if (p <= 0.01) return null;
  const w = textW(t, size) + 48;
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)}>
        <rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.6} rx={16} fill={fill} {...O} strokeWidth={2.6} />
        <T x={0} y={size * 0.36} t={t} size={size} c={c} />
        {strike && <path d={`M ${-w / 2 + 12} ${size * 0.5} L ${w / 2 - 12} ${-size * 0.6}`} stroke="#d8342c" strokeWidth={7} strokeLinecap="round" />}
      </g>
    </L>
  );
};

/** A real archive photo in a white frame with a label + credit line underneath; t drives a slow 1 → 1.1 zoom. */
export const Framed: React.FC<{ readonly item: ArchiveItem; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly p: number; readonly t: number; readonly label?: string; readonly meet?: boolean }> = ({ item, x, y, w, h, p, t, label, meet }) => {
  const id = `fa${useSid()}`;
  if (p <= 0.01) return null;
  const z = lerp(1, 1.1, clamp01(t));
  const credit = `Image: ${item.credit}`;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)}>
        <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={8} fill="#ffffff" {...O} strokeWidth={2.6} />
        <defs>
          <clipPath id={id}>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${id})`}>
          <g transform={`scale(${z})`}>
            <SvgImg src={item.src} x={-w / 2} y={-h / 2} w={w} h={h} fit={meet ? "meet" : "slice"} />
          </g>
        </g>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" {...O} strokeWidth={2} />
        {label && (
          <g>
            <rect x={-textW(label, 28) / 2 - 16} y={h / 2 - 18} width={textW(label, 28) + 32} height={44} rx={12} fill={PAL.paper} {...O} strokeWidth={2.4} />
            <T x={0} y={h / 2 + 13} t={label} size={28} c={PAL.navy} />
          </g>
        )}
        <T x={0} y={h / 2 + (label ? 50 : 36)} t={credit} size={fit(credit, w + 30, 17, "hand")} c="#5b6070" hand />
      </g>
    </L>
  );
};

export const Flame: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly now: number }> = ({ x, y, s, now }) => {
  if (s <= 0.01) return null;
  const f = 1 + 0.12 * Math.sin(now * 13 + x);
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * f})`}>
      <path d="M 0 -60 Q 30 -20 22 8 Q 14 30 0 30 Q -14 30 -22 8 Q -30 -20 0 -60 Z" fill="#ff8a3d" stroke={INK} strokeWidth={2 / s} />
      <path d="M 0 -26 Q 12 -6 8 10 Q 4 20 0 20 Q -4 20 -8 10 Q -12 -6 0 -26 Z" fill="#ffd23f" stroke="none" />
    </g>
  );
};

/** DNA double helix (small ladder), centred at x,y. */
export const Helix: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly c?: string; readonly o?: number }> = ({ x, y, s = 1, c = "#7b4fb3", o = 1 }) => {
  if (o <= 0.01) return null;
  const a: string[] = [];
  const b: string[] = [];
  for (let i = 0; i <= 16; i++) {
    const yy = -60 + i * 7.5;
    a.push(`${i ? "L" : "M"} ${Math.sin(i * 0.55) * 16} ${yy}`);
    b.push(`${i ? "L" : "M"} ${-Math.sin(i * 0.55) * 16} ${yy}`);
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      {Array.from({ length: 8 }, (_, i) => {
        const k = i * 2 + 1;
        const yy = -60 + k * 7.5;
        const dx = Math.sin(k * 0.55) * 16;
        return <path key={i} d={`M ${dx} ${yy} L ${-dx} ${yy}`} stroke="#c9a8ea" strokeWidth={3 / s} />;
      })}
      <path d={a.join(" ")} fill="none" stroke={c} strokeWidth={5 / s} strokeLinecap="round" />
      <path d={b.join(" ")} fill="none" stroke="#e07a9f" strokeWidth={5 / s} strokeLinecap="round" />
    </g>
  );
};

/** Gingipain enzyme: a small orange "chomper". */
export const Chomper: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly now: number; readonly o?: number; readonly facing?: 1 | -1 }> = ({ x, y, s = 1, now, o = 1, facing = 1 }) => {
  if (o <= 0.01) return null;
  const m = 0.35 + 0.3 * Math.abs(Math.sin(now * 9 + x * 0.01));
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} opacity={o}>
      <path d={`M 0 0 L ${22 * Math.cos(m)} ${-22 * Math.sin(m)} A 22 22 0 1 0 ${22 * Math.cos(m)} ${22 * Math.sin(m)} Z`} fill="#f08a24" stroke={INK} strokeWidth={2.2 / s} strokeLinejoin="round" />
      <circle cx={-2} cy={-10} r={3} fill={INK} />
    </g>
  );
};

/** Screen-space overlay layer (1920×1080) drawn above a SafeShot. */
export const Screen: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {children}
  </svg>
);

/** Small source chip ("DOMINY ET AL. · SCIENCE ADVANCES · 2019"). */
export const SrcChip: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number }> = ({ x, y, t, p }) => {
  if (p <= 0.01) return null;
  const size = 26;
  const w = textW(t, size) + 36;
  return (
    <L kind="overlay">
      <g opacity={clamp01(p * 1.6)} transform={`translate(${x} ${y})`}>
        <rect x={-w / 2} y={-24} width={w} height={44} rx={10} fill="#f4f7fb" {...O} strokeWidth={2} />
        <T x={0} y={8} t={t} size={size} c="#4a5568" />
      </g>
    </L>
  );
};
