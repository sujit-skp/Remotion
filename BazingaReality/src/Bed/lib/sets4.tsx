// Story 16 (Bed) — Part 4 pieces (Claude, 2026-12-02).
//  Vent · Closet · Scoreboard · Balance · SorenessChart · ANATOMY wall (4600 wide: BONES station — a side-lying body with
//  its pressure landmarks · SANDWICH station — the hip cross-section, capillaries, the hose · SIGNAL station — tissue →
//  spinal cord → brainstem → reflex roll).
import React from "react";
import { INK, O, PAL } from "./cast";
import { T } from "./common";
import { clamp01, lerp } from "./kit";
import { NEO, NeonGroup, NeonProp, rectProp } from "./neon";
import { FEET, Floor, Wall } from "./places";
import { L } from "./qa";

type Kids = { readonly children?: React.ReactNode };
const BG: React.FC<Kids> = ({ children }) => <L kind="bg">{children}</L>;

/** A wall vent (louvres); `click` 0–1 flashes it. */
export const Vent: React.FC<{ readonly x: number; readonly y: number; readonly click?: number }> = ({ x, y, click = 0 }) => (
  <g {...O} strokeWidth={2.4}>
    <rect x={x - 70} y={y - 40} width={140} height={80} rx={8} fill={click > 0.5 ? "#fff1b8" : "#e3e7ef"} />
    {[-20, 0, 20].map((dy) => (
      <path key={dy} d={`M ${x - 54} ${y + dy} L ${x + 54} ${y + dy}`} strokeWidth={4} />
    ))}
  </g>
);

/** A closet with doors (open 0–1). */
export const Closet: React.FC<{ readonly x: number; readonly w?: number; readonly open: number }> = ({ x, w = 320, open }) => {
  const k = clamp01(open);
  return (
    <g {...O} strokeWidth={2.6}>
      <rect x={x - w / 2 - 14} y={FEET - 600} width={w + 28} height={600} rx={8} fill="#c79a6b" />
      <rect x={x - w / 2} y={FEET - 586} width={w} height={586} fill="#5a4636" />
      <rect x={x - w / 2} y={FEET - 586} width={(w / 2) * (1 - k * 0.85)} height={586} fill="#e7c9a0" />
      <rect x={x + w / 2 - (w / 2) * (1 - k * 0.85)} y={FEET - 586} width={(w / 2) * (1 - k * 0.85)} height={586} fill="#e7c9a0" />
    </g>
  );
};

/** FLOOR 1 – YOU 0 */
export const Scoreboard: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.6}>
      <rect x={-250} y={-80} width={500} height={160} rx={18} fill="#2a2f40" />
      <T x={-120} y={-26} t="FLOOR" size={34} c="#ffd23f" />
      <T x={120} y={-26} t="YOU" size={34} c="#7cf2c3" />
      <T x={-120} y={52} t="1" size={70} c="#ffffff" />
      <T x={120} y={52} t="0" size={70} c="#ffffff" />
    </g>
  );

/** A balance scale; tilt > 0 = the left pan is heavier. */
export const Balance: React.FC<{ readonly x: number; readonly y: number; readonly tilt: number; readonly left: React.ReactNode; readonly right: React.ReactNode; readonly o?: number }> = ({ x, y, tilt, left, right, o = 1 }) => {
  if (o <= 0.01) return null;
  const a = (tilt * 14 * Math.PI) / 180;
  const lx = -170 * Math.cos(a);
  const ly = 170 * Math.sin(a);
  return (
    <g transform={`translate(${x} ${y})`} opacity={o} {...O} strokeWidth={3}>
      <path d="M 0 0 L 0 200 M -70 200 L 70 200" strokeWidth={8} />
      <path d={`M ${lx} ${ly} L ${-lx} ${-ly}`} strokeWidth={7} />
      <circle cx={0} cy={0} r={12} fill={PAL.mustard} />
      <g transform={`translate(${lx} ${ly + 60})`}>
        <path d="M -80 0 Q 0 40 80 0 Z" fill="#c9d3dd" />
        <path d="M -80 0 L 0 -60 L 80 0" fill="none" strokeWidth={2} />
        <g transform="translate(0 -10)">{left}</g>
      </g>
      <g transform={`translate(${-lx} ${-ly + 60})`}>
        <path d="M -80 0 Q 0 40 80 0 Z" fill="#c9d3dd" />
        <path d="M -80 0 L 0 -60 L 80 0" fill="none" strokeWidth={2} />
        <g transform="translate(0 -10)">{right}</g>
      </g>
    </g>
  );
};

/** Soreness by night (Night 1 → 7): climbs over Nights 3–5, then fades. p 0–1 draws it. */
export const SorenessChart: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly p: number; readonly band?: number }> = ({ x, y, w, h, p, band = 0 }) => {
  const vals = [0.35, 0.5, 0.7, 0.85, 0.9, 0.6, 0.35];
  const n = Math.max(2, Math.ceil(vals.length * clamp01(p)));
  const pts = vals.slice(0, n).map((v, i) => `${i ? "L" : "M"} ${x + (i / (vals.length - 1)) * w} ${y + h - v * h}`);
  return (
    <g {...O} strokeWidth={2.4}>
      <rect x={x - 30} y={y - 40} width={w + 60} height={h + 110} rx={18} fill="#ffffff" />
      {band > 0.01 && <rect x={x + (2 / 6) * w - 20} y={y - 20} width={(2 / 6) * w + 40} height={h + 30} rx={12} fill="#ffe1dc" opacity={band} stroke="none" />}
      <path d={pts.join(" ")} fill="none" stroke="#e0601f" strokeWidth={8} strokeLinecap="round" />
      {vals.map((_, i) => (
        <T key={i} x={x + (i / (vals.length - 1)) * w} y={y + h + 50} t={`N${i + 1}`} size={28} c={PAL.navy} />
      ))}
    </g>
  );
};

// ================================================================== ANATOMY wall
export const ANAT_W = 6400;
export const ANAT = { bones: 900, sandwich: 2350, signal: 3800, moves: 5500, floorY: 760 } as const;
const ANAT_NEON: readonly NeonProp[] = [
  rectProp("bones", ANAT.bones - 760, 140, 1520, 700, 24, NEO.blue, 3.6),
  rectProp("sandwich", ANAT.sandwich - 600, 140, 1200, 700, 24, NEO.orange, 3.6),
  rectProp("signal", ANAT.signal - 600, 140, 1200, 700, 24, NEO.pink, 3.6),
  rectProp("moves", ANAT.moves - 750, 140, 1500, 700, 24, NEO.purple, 3.6),
];
export const AnatomyWorld: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={ANAT_W + 160} c="#e9f4ee" />
      <Floor x={-80} w={ANAT_W + 160} c="#cfe2d6" />
      <g {...O} strokeWidth={2.8}>
        <rect x={ANAT.bones - 760} y={140} width={1520} height={700} rx={24} fill="#ffffff" />
        <rect x={ANAT.sandwich - 600} y={140} width={1200} height={700} rx={24} fill="#fff8ee" />
        <rect x={ANAT.signal - 600} y={140} width={1200} height={700} rx={24} fill="#fdf0f5" />
        <rect x={ANAT.moves - 750} y={140} width={1500} height={700} rx={24} fill="#f3f0ff" />
      </g>
      <NeonGroup props={ANAT_NEON} />
    </BG>
    {children}
  </g>
);

/** A side-lying body outline (head left, lying on its right side) on a floor slab; landmarks returned for labels. */
export const SIDE_BODY = { x: ANAT.bones, y: ANAT.floorY } as const;
export const LANDMARKS = {
  shoulder: { x: SIDE_BODY.x - 330, y: SIDE_BODY.y - 70 },
  hip: { x: SIDE_BODY.x + 40, y: SIDE_BODY.y - 70 },
  knee: { x: SIDE_BODY.x + 330, y: SIDE_BODY.y - 40 },
  ankle: { x: SIDE_BODY.x + 580, y: SIDE_BODY.y - 30 },
} as const;
export const SideBody: React.FC<{ readonly glow?: number; readonly now: number }> = ({ glow = 0, now }) => {
  const { x, y } = SIDE_BODY;
  return (
    <g {...O} strokeWidth={3}>
      <rect x={x - 720} y={y} width={1440} height={40} rx={8} fill="#c49d72" />
      {/* head, torso, hips, bent legs */}
      <circle cx={x - 560} cy={y - 110} r={86} fill="#cfe0fb" />
      <path d={`M ${x - 470} ${y - 150} Q ${x - 330} ${y - 210} ${x - 120} ${y - 170} Q ${x + 60} ${y - 200} ${x + 120} ${y - 130} Q ${x + 140} ${y - 20} ${x + 60} ${y - 6} L ${x - 440} ${y - 6} Q ${x - 480} ${y - 60} ${x - 470} ${y - 150} Z`} fill="#cfe0fb" />
      <path d={`M ${x + 100} ${y - 120} Q ${x + 300} ${y - 140} ${x + 340} ${y - 70} Q ${x + 360} ${y - 10} ${x + 300} ${y - 6} L ${x + 80} ${y - 6} Z`} fill="#cfe0fb" />
      <path d={`M ${x + 320} ${y - 60} Q ${x + 480} ${y - 70} ${x + 600} ${y - 40} Q ${x + 640} ${y - 10} ${x + 600} ${y - 6} L ${x + 330} ${y - 6} Z`} fill="#cfe0fb" />
      {glow > 0.01 &&
        Object.values(LANDMARKS).map((p, i) => (
          <g key={i} opacity={clamp01(glow)}>
            <circle cx={p.x} cy={p.y + 40} r={46 + 6 * Math.sin(now * 5 + i)} fill="#ff6b5b" opacity={0.35} stroke="none" />
          </g>
        ))}
    </g>
  );
};

/** Vertical signal path: hip tissue (bottom) → spinal cord → brainstem (top). p 0–1 = how far the pulse has climbed. */
export const SignalPath: React.FC<{ readonly x: number; readonly yTop: number; readonly yBot: number; readonly p: number; readonly back?: number; readonly now: number }> = ({ x, yTop, yBot, p, back = 0, now }) => {
  const py = lerp(yBot, yTop, clamp01(p));
  const by = lerp(yTop, yBot, clamp01(back));
  return (
    <g {...O} strokeWidth={3}>
      <path d={`M ${x} ${yBot} L ${x} ${yTop}`} stroke="#f2c230" strokeWidth={22} strokeLinecap="round" />
      <path d={`M ${x} ${yBot} L ${x} ${yTop}`} stroke="#fff3c4" strokeWidth={10} strokeLinecap="round" />
      <ellipse cx={x} cy={yTop - 50} rx={110} ry={70} fill="#f0b0c4" />
      <path d={`M ${x - 30} ${yTop - 20} Q ${x} ${yTop + 30} ${x + 30} ${yTop - 20}`} fill="#e07a9f" />
      <rect x={x - 140} y={yBot} width={280} height={90} rx={16} fill="#e98b8b" />
      {p > 0.01 && p < 0.999 && <circle cx={x} cy={py} r={20 + 4 * Math.sin(now * 20)} fill="#ffd23f" stroke={INK} strokeWidth={2.4} />}
      {back > 0.01 && back < 0.999 && <circle cx={x + 40} cy={by} r={16} fill="#5b74d6" stroke={INK} strokeWidth={2.4} />}
    </g>
  );
};
