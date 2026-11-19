// Story 11 · Trump's PLAYBOOK HQ — one wide set (3200 × 1080) for the whole film's "explainer" beats:
//   left: Trump's desk with the red PLAYBOOK binder (look sheet set 1, minus its fixed binder), window
//   right: a big wall screen (16:9) that shows slides or a live view of another set (ScreenThrough into it).
// Archival media is only ever shown on this screen with Trump beside it (user, 2026-11-12: never full screen).
import React from "react";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { NEON, PAL } from "./neon";
import { LightPool, NeonLine, rectPath } from "./neonFx";
import { useSid } from "./view";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const HQ_W = 3200;
export const HQ_FEET = 880;
export const DESK = { x: 300, w: 820, top: 640 } as const;
export const BINDER = { x: 720, y: 640, s: 0.9 } as const;
/** The wall screen (world coords). Content is drawn in a 1920 × 1080 design space, scaled by SCREEN_K. */
export const SCREEN = { x: 1800, y: 110, w: 1180, h: 664 } as const;
export const SCREEN_K = SCREEN.w / 1920;
/** Trump's two spots: beside the desk (facing the binder) and beside the screen (facing it). */
export const SPOT = { desk: 1300, screen: 1620 } as const;

const Label: React.FC<{ x: number; y: number; t: string; size?: number; fill?: string }> = ({ x, y, t, size = 30, fill = INK }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={size} fill={fill} stroke="none">
    {t}
  </text>
);

/** The PLAYBOOK binder (same drawing as the look sheet). `tab` lights one tab (1–8); `lit` 0–1 glows it. */
export const Binder: React.FC<{ x: number; y: number; s?: number; tab?: number; lit?: number }> = ({ x, y, s = 1, tab = 0, lit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 8 }, (_, i) => {
      const on = i + 1 === tab;
      return (
        <g key={i}>
          {on && lit > 0 && <rect x={146} y={-154 + i * 18} width={40} height={23} rx={6} fill="#1E143B" opacity={0.7 * lit} stroke="none" />}
          <rect x={150} y={-150 + i * 18} width={on ? 30 : 24} height={15} rx={3} fill={on ? PAL.mustard : [PAL.sky, PAL.orange, PAL.sage, PAL.lavender][i % 4]} {...O} strokeWidth={1.8} />
        </g>
      );
    })}
    <rect x={-160} y={-170} width={316} height={190} rx={14} fill="#FF3B3B" {...O} />
    <rect x={-160} y={-170} width={34} height={190} rx={10} fill="#FF3B3B" {...O} />
    <rect x={-100} y={-120} width={210} height={56} rx={8} fill="#100B21" {...O} />
    <NeonLine d={rectPath(-160, -170, 316, 190, 14)} color={NEON.red} w={3.2} star="binder" />
    <NeonLine d={rectPath(-100, -120, 210, 56, 8)} color={NEON.cyan} w={2} glow={0.6} />
    <Label x={5} y={-80} t="PLAYBOOK" size={36} />
  </g>
);

/** Where the binder's tab i (1–8) sits in world coords (for chips/arrows next to it). */
export const tabAt = (i: number, bx = BINDER.x, by = BINDER.y, s = BINDER.s) => ({ x: bx + 165 * s, y: by + (-142 + (i - 1) * 18) * s });

export const Padlock: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -16 -4 L -16 -22 Q -16 -40 0 -40 Q 16 -40 16 -22 L 16 -4" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <path d="M -16 -4 L -16 -22 Q -16 -40 0 -40 Q 16 -40 16 -22 L 16 -4" fill="none" stroke="#141A34" strokeWidth={3.5} strokeLinecap="round" />
    <rect x={-24} y={-6} width={48} height={40} rx={7} fill={PAL.mustard} {...O} />
    <NeonLine d={rectPath(-24, -6, 48, 40, 7)} color={NEON.green} w={2.2} />
    <circle cx={0} cy={10} r={5} fill={INK} stroke="none" />
    <rect x={-2} y={10} width={4} height={12} fill={INK} stroke="none" />
  </g>
);

/** The wall screen frame + clipped content. `children` are drawn in the 1920 × 1080 design space. */
export const WallScreen: React.FC<{ readonly children?: React.ReactNode; readonly bg?: string }> = ({ children, bg = "#15367E" }) => {
  const sid = useSid();
  return (
    <g>
      <rect x={SCREEN.x - 18} y={SCREEN.y - 18} width={SCREEN.w + 36} height={SCREEN.h + 36} rx={16} fill="#262E4E" {...O} />
      <clipPath id={`scr${sid}`}>
        <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} />
      </clipPath>
      <g clipPath={`url(#scr${sid})`}>
        <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} fill={bg} stroke="none" />
        <g transform={`translate(${SCREEN.x} ${SCREEN.y}) scale(${SCREEN_K})`}>{children}</g>
      </g>
      {/* v2: neon bezel (a slow shooting star passes when the SparkPlan says so) */}
      <NeonLine d={rectPath(SCREEN.x - 18, SCREEN.y - 18, SCREEN.w + 36, SCREEN.h + 36, 16)} color={NEON.purple} w={4} star="hqscreen" />
      {/* little power light */}
      <circle cx={SCREEN.x + SCREEN.w - 6} cy={SCREEN.y + SCREEN.h + 9} r={4} fill="#00FFA3" stroke="none" />
    </g>
  );
};

/** The HQ room. Draw order: room → desk + window + plant → `screen` → `children` (people, binder, chips). */
export const HQ: React.FC<{ readonly screen?: React.ReactNode; readonly children?: React.ReactNode; readonly screenBg?: string }> = ({ screen, children, screenBg }) => (
  <g>
    <rect x={-100} y={-100} width={HQ_W + 200} height={1280} fill="#1A1134" stroke="none" />
    <rect x={-100} y={-100} width={HQ_W + 200} height={170} fill="#201540" stroke="none" />
    <path d={`M -100 70 L ${HQ_W + 100} 70`} {...O} />
    {/* window */}
    <g>
      <rect x={1180} y={170} width={360} height={330} rx={8} fill="#0F222D" {...O} />
      <path d="M 1180 430 L 1250 430 L 1250 350 L 1310 350 L 1310 400 L 1380 400 L 1380 310 L 1440 310 L 1440 420 L 1540 420 L 1540 500 L 1180 500 Z" fill="#153040" {...O} strokeWidth={1.6} />
      <path d="M 1360 170 L 1360 500 M 1180 335 L 1540 335" stroke="#2A3570" strokeWidth={8} />
      <rect x={1180} y={170} width={360} height={330} rx={8} fill="none" stroke="#272E5E" strokeWidth={6} />
      <NeonLine d={rectPath(1180, 170, 360, 330, 8)} color={NEON.blue} w={3} glow={0.7} />
    </g>
    {/* floor */}
    <rect x={-100} y={HQ_FEET} width={HQ_W + 200} height={300} fill="#0E1330" stroke="none" />
    <path d={`M -100 ${HQ_FEET} L ${HQ_W + 100} ${HQ_FEET}`} stroke="#00E5FF" strokeWidth={14} opacity={0.22} />
    <path d={`M -100 ${HQ_FEET} L ${HQ_W + 100} ${HQ_FEET}`} stroke="#00E5FF" strokeWidth={3.5} />
    {/* desk + lamp */}
    <LightPool cx={DESK.x + 160} cy={DESK.top - 6} rx={230} ry={40} color={NEON.pink} opacity={0.35} />
    <rect x={DESK.x} y={DESK.top} width={DESK.w} height={40} rx={8} fill="#2E3770" {...O} />
    <NeonLine d={`M ${DESK.x + 8} ${DESK.top + 40} L ${DESK.x + DESK.w - 8} ${DESK.top + 40}`} color={NEON.cyan} w={2.4} glow={0.6} />
    <rect x={DESK.x + 40} y={DESK.top + 40} width={40} height={HQ_FEET - DESK.top - 40} fill="#272E5E" {...O} />
    <rect x={DESK.x + DESK.w - 80} y={DESK.top + 40} width={40} height={HQ_FEET - DESK.top - 40} fill="#272E5E" {...O} />
    <ellipse cx={DESK.x + 90} cy={DESK.top - 4} rx={40} ry={9} fill="#15367E" {...O} />
    <path d={`M ${DESK.x + 90} ${DESK.top - 10} L ${DESK.x + 110} ${DESK.top - 100} L ${DESK.x + 60} ${DESK.top - 140}`} fill="none" stroke="#15367E" strokeWidth={6} strokeLinecap="round" />
    <path d={`M ${DESK.x + 20} ${DESK.top - 170} L ${DESK.x + 90} ${DESK.top - 170} L ${DESK.x + 110} ${DESK.top - 120} L ${DESK.x} ${DESK.top - 120} Z`} fill="#3A0F2A" stroke="none" transform={`rotate(-18 ${DESK.x + 55} ${DESK.top - 145})`} />
    <g transform={`rotate(-18 ${DESK.x + 55} ${DESK.top - 145})`}>
      <NeonLine d={`M ${DESK.x + 20} ${DESK.top - 170} L ${DESK.x + 90} ${DESK.top - 170} L ${DESK.x + 110} ${DESK.top - 120} L ${DESK.x} ${DESK.top - 120} Z`} color={NEON.pink} w={3.4} />
    </g>
    {/* plant by the right wall */}
    <g transform={`translate(${HQ_W - 110} ${HQ_FEET})`}>
      <rect x={-40} y={-80} width={80} height={80} rx={8} fill="#3A0F2A" stroke="none" />
      <NeonLine d={rectPath(-40, -80, 80, 80, 8)} color={NEON.pink} w={2.6} />
      {[-40, -10, 20, 45].map((a, i) => (
        <ellipse key={i} cx={Math.sin((a * Math.PI) / 180) * 70} cy={-150 - i * 6} rx={22} ry={60} transform={`rotate(${a} ${Math.sin((a * Math.PI) / 180) * 70} ${-150 - i * 6})`} fill="#00FFA3" {...O} />
      ))}
    </g>
    <WallScreen bg={screenBg}>{screen}</WallScreen>
    {children}
  </g>
);
