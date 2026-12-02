// Story 16 (Bed) — Part 3 pieces (Claude, 2026-12-02).
//  Ear (for the beep test on the brain stage) · SoundArcs · NATURE world (4200 wide: sea + resting dolphin on the left,
//  a pond with a row of mallard ducks and a fox in the reeds on the right) · Dolphin, Duck, Fox.
import React from "react";
import { INK, O, PAL } from "./cast";
import { T } from "./common";
import { clamp01 } from "./kit";
import { NEO, NeonGroup, NeonProp, circleProp, rectProp } from "./neon";
import { L } from "./qa";

type Kids = { readonly children?: React.ReactNode };
const BG: React.FC<Kids> = ({ children }) => <L kind="bg">{children}</L>;

/** A side-view ear (side -1 = the left ear, opening to the left). `hot` 0–1 glows it. */
export const Ear: React.FC<{ readonly x: number; readonly y: number; readonly side: 1 | -1; readonly s?: number; readonly hot?: number; readonly c?: string }> = ({ x, y, side, s = 1, hot = 0, c = "#ffd9c0" }) => (
  <g transform={`translate(${x} ${y}) scale(${side * s} ${s})`} {...O} strokeWidth={3 / s}>
    {hot > 0.01 && <circle cx={10} cy={0} r={96} fill="#ffd23f" opacity={0.35 * clamp01(hot)} stroke="none" />}
    <path d="M 40 -70 Q -40 -90 -46 -10 Q -50 60 0 76 Q 30 82 34 56 Q 36 30 14 22 Q -6 14 -6 -10 Q -4 -40 26 -40" fill={c} />
    <path d="M 18 -18 Q 4 -10 10 8" fill="none" />
  </g>
);

/** Sound arcs travelling toward (x, y) from the `side`; p 0–1 = how far they have come; red = the odd tone. */
export const SoundArcs: React.FC<{ readonly x: number; readonly y: number; readonly side: 1 | -1; readonly now: number; readonly odd?: boolean; readonly o?: number }> = ({ x, y, side, now, odd, o = 1 }) =>
  o <= 0.01 ? null : (
    <g opacity={o} fill="none" strokeLinecap="round">
      {[0, 1, 2].map((i) => {
        const k = (now * 1.2 + i / 3) % 1;
        const r = 120 - k * 90;
        return <path key={i} d={`M ${x + side * r} ${y - r * 0.7} Q ${x + side * (r + 30)} ${y} ${x + side * r} ${y + r * 0.7}`} stroke={odd ? "#e0301e" : PAL.blue} strokeWidth={8} opacity={1 - k * 0.6} />;
      })}
    </g>
  );

// ================================================================== NATURE (sea + pond)
export const NATURE_W = 4200;
export const NAT = { dolphin: 900, pond: 3100, duck0: 2560, duckStep: 210, fox: 3920 } as const;
export const SEA_Y = 640;
const NAT_NEON: readonly NeonProp[] = [
  circleProp("sun", 520, 230, 90, NEO.orange, 3.4),
  rectProp("pondsign", 3540, 170, 300, 160, 16, NEO.green, 3.2),
];

export const NatureWorld: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <defs>
        <linearGradient id="nat-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7fb8f0" />
          <stop offset="100%" stopColor="#ffd9b0" />
        </linearGradient>
      </defs>
      <rect x={-80} y={-80} width={NATURE_W + 160} height={800} fill="url(#nat-sky)" stroke="none" />
      <circle cx={520} cy={230} r={90} fill="#ffcf5a" {...O} strokeWidth={2.4} />
      {/* sea (left) */}
      <rect x={-80} y={SEA_Y - 40} width={2100} height={560} fill="#3f8fd8" stroke="none" />
      <path d={`M -80 ${SEA_Y - 40} ${Array.from({ length: 22 }, () => "q 50 -18 100 0").join(" ")}`} fill="none" stroke="#ffffff" strokeWidth={6} opacity={0.6} />
      {/* beach + grass (right) */}
      <path d={`M 1900 ${SEA_Y - 40} Q 2050 ${SEA_Y - 70} 2200 ${SEA_Y - 60} L ${NATURE_W + 80} ${SEA_Y - 60} L ${NATURE_W + 80} 1160 L 1900 1160 Z`} fill="#9fd37a" {...O} strokeWidth={2.4} />
      {/* pond */}
      <ellipse cx={NAT.pond} cy={830} rx={760} ry={150} fill="#5fb3e8" {...O} strokeWidth={2.6} />
      <ellipse cx={NAT.pond - 120} cy={810} rx={300} ry={30} fill="#ffffff" opacity={0.3} stroke="none" />
      {/* reeds + bush where the fox hides */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M ${3820 + i * 40} 760 q 10 -120 -10 -200`} fill="none" stroke="#4f8f3a" strokeWidth={8} strokeLinecap="round" />
      ))}
      <ellipse cx={NAT.fox} cy={700} rx={200} ry={110} fill="#5fa548" {...O} strokeWidth={2.6} />
      {/* little sign board (neon) */}
      <path d="M 3690 330 L 3690 640" stroke={INK} strokeWidth={8} />
      <rect x={3540} y={170} width={300} height={160} rx={16} fill="#fff6e3" {...O} strokeWidth={2.6} />
      <T x={3690} y={236} t="BEWARE OF" size={34} c={PAL.navy} />
      <T x={3690} y={290} t="FOXES" size={44} c="#e0601f" />
      <NeonGroup props={NAT_NEON} />
    </BG>
    {children}
  </g>
);

/** A bottlenose dolphin resting at the surface (side view, facing right). `eye` 1 = open. */
export const Dolphin: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly now: number; readonly eye?: number }> = ({ x, y, s = 1, now, eye = 1 }) => (
  <g transform={`translate(${x} ${y + Math.sin(now * 1.2) * 6}) scale(${s})`} {...O} strokeWidth={3 / s}>
    <path d="M -260 10 Q -150 -70 40 -60 Q 170 -55 250 -10 Q 290 0 300 14 Q 250 28 180 22 Q 60 60 -120 40 Q -210 32 -260 10 Z" fill="#8fa9c4" />
    <path d="M -40 -62 Q -10 -140 40 -150 Q 20 -110 30 -60 Z" fill="#7f97b0" />
    <path d="M -260 10 Q -320 -40 -340 -20 Q -320 10 -330 50 Q -300 30 -250 22 Z" fill="#7f97b0" />
    <path d="M 40 20 Q 70 60 30 80 Q 20 50 10 30 Z" fill="#7f97b0" />
    <path d="M 170 0 Q 220 8 290 14" fill="none" strokeWidth={2.4 / s} />
    {eye > 0.5 ? <circle cx={170} cy={-16} r={9} fill={INK} stroke="none" /> : <path d="M 160 -16 Q 170 -10 180 -16" fill="none" />}
    <circle cx={70} cy={-58} r={7} fill="#5c7189" stroke="none" />
  </g>
);

/** A mallard drake sitting (side view). eye: 0 shut / 1 open; head tucked when tucked. `facing` -1 = looks left. */
export const Duck: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly eye?: number; readonly tucked?: boolean; readonly facing?: 1 | -1 }> = ({ x, y, s = 1, eye = 0, tucked = false, facing = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${facing * s} ${s})`} {...O} strokeWidth={3 / s}>
    <path d="M -90 0 Q -100 -60 -20 -66 Q 60 -70 80 -24 Q 92 6 60 14 Q -40 26 -90 0 Z" fill="#b08968" />
    <path d="M -40 -40 Q 10 -56 50 -40 Q 30 -14 -30 -18 Z" fill="#8d6e53" />
    <path d="M -96 -6 Q -120 -20 -118 0 Q -110 10 -92 6 Z" fill="#4a4a4a" />
    {tucked ? (
      <g>
        <ellipse cx={40} cy={-56} rx={38} ry={30} fill="#2f8f4e" />
        <path d="M 18 -66 Q 30 -60 42 -66" fill="none" strokeWidth={2.6 / s} />
      </g>
    ) : (
      <g>
        <rect x={52} y={-96} width={26} height={50} rx={12} fill="#ffffff" />
        <circle cx={70} cy={-108} r={34} fill="#2f8f4e" />
        <path d="M 96 -108 Q 140 -104 134 -94 Q 116 -90 98 -96 Z" fill="#f2c230" />
        {eye > 0.5 ? (
          <g>
            <circle cx={80} cy={-116} r={9} fill="#ffffff" />
            <circle cx={82} cy={-116} r={5} fill={INK} stroke="none" />
          </g>
        ) : (
          <path d="M 72 -116 Q 80 -110 88 -116" fill="none" strokeWidth={2.6 / s} />
        )}
      </g>
    )}
  </g>
);

/** A fox's head peeking out of the bush (looking left). */
export const Fox: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly o?: number }> = ({ x, y, s = 1, o = 1 }) =>
  o <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} {...O} strokeWidth={3 / s}>
      <path d="M -30 -70 L -10 -30 L -60 -40 Z M 30 -70 L 30 -26 L -6 -34 Z" fill="#e2762b" />
      <path d="M -70 -20 Q -60 -50 0 -46 Q 50 -44 50 0 Q 40 30 0 36 Q -40 40 -70 -20 Z" fill="#e2762b" />
      <path d="M -70 -20 Q -100 -6 -110 4 Q -80 20 -40 16 Q -20 30 0 36 Q -40 40 -70 -20 Z" fill="#fff4e6" />
      <circle cx={-112} cy={4} r={8} fill={INK} stroke="none" />
      <circle cx={-30} cy={-14} r={7} fill={INK} stroke="none" />
    </g>
  );
