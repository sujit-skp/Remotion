// Story 11 · the CALL CHAIN — one wide set (4000 × 1080) for Charlotte Cowles' call (Ch 2, Part 3):
//   0–1500 her apartment (generic, drawn: wall clock, a shelf with a framed child silhouette, an armchair)
//   then three "desks" the call is passed along, each labelled with the name the callers CLAIMED (in quotes —
//   they were scammers, not the real organisations): "AMAZON SUPPORT" · "FEDERAL TRADE COMMISSION" · "CIA".
//   A phone cable runs along the wall from her phone to each desk and lights up as the call is handed on.
// Calm, 2–4 props per zone; no logos.
import React from "react";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { NEON, PAL } from "./neon";
import { LightPool, NeonLine, circlePath, rectPath } from "./neonFx";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const CHAIN_W = 4000;
export const CHAIN_FEET = 870;
export const ZONE = {
  apt: { x0: 0, x1: 1500, wall: "#270D1B" },
  amazon: { x0: 1500, x1: 2300, wall: "#0C1825", sign: "“AMAZON SUPPORT”", desk: 1900, neon: NEON.pink, star: "amzdesk" },
  ftc: { x0: 2300, x1: 3100, wall: "#0E2229", sign: "“FEDERAL TRADE COMMISSION”", desk: 2700, neon: NEON.cyan, star: "ftcdesk" },
  cia: { x0: 3100, x1: 4100, wall: "#0E1326", sign: "“CIA”", desk: 3500, neon: NEON.purple, star: "ciadesk" },
} as const;
export const CABLE_Y = 118;
export const CLOCK = { x: 330, y: 300, r: 70 } as const;
export const SHELF = { x: 1040, y: 520, w: 300 } as const;
export const SON_PHOTO = { x: 1190, y: 452 } as const;

// v2: the signs are neon signs (each desk its own colour); the monitors get a cyan bezel that carries the desk's star
const Sign: React.FC<{ x: number; t: string; c: string }> = ({ x, t, c }) => (
  <g>
    <rect x={x - (t.length * 15 + 40) / 2} y={160} width={t.length * 15 + 40} height={66} rx={12} fill="#0B0E1C" {...O} stroke="none" />
    <NeonLine d={rectPath(x - (t.length * 15 + 40) / 2, 160, t.length * 15 + 40, 66, 12)} color={c} w={3.2} />
    <text x={x} y={205} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={INK} stroke="none">
      {t}
    </text>
  </g>
);

const Desk: React.FC<{ x: number; star: string }> = ({ x, star }) => (
  <g>
    <rect x={x - 200} y={CHAIN_FEET - 210} width={400} height={30} rx={8} fill="#161D3A" {...O} />
    <rect x={x - 180} y={CHAIN_FEET - 180} width={20} height={180} fill="#7480A6" {...O} />
    <rect x={x + 160} y={CHAIN_FEET - 180} width={20} height={180} fill="#7480A6" {...O} />
    <rect x={x - 120} y={CHAIN_FEET - 360} width={200} height={130} rx={10} fill="#15367E" {...O} />
    <rect x={x - 108} y={CHAIN_FEET - 348} width={176} height={106} rx={6} fill="#0F222D" {...O} />
    <rect x={x - 30} y={CHAIN_FEET - 230} width={20} height={20} fill="#15367E" {...O} />
    <NeonLine d={rectPath(x - 120, CHAIN_FEET - 360, 200, 130, 10)} color={NEON.cyan} w={3} star={star} />
    <NeonLine d={`M ${x - 192} ${CHAIN_FEET - 182} L ${x + 192} ${CHAIN_FEET - 182}`} color={NEON.blue} w={2.2} glow={0.6} />
  </g>
);

/** Wall clock; `h` = hour hand turns (0–1 = 12 hours). */
export const WallClock: React.FC<{ readonly h: number }> = ({ h }) => {
  const a = h * Math.PI * 2;
  const m = h * 12 * Math.PI * 2;
  return (
    <g transform={`translate(${CLOCK.x} ${CLOCK.y})`}>
      <circle cx={0} cy={0} r={CLOCK.r} fill="#100B21" {...O} strokeWidth={4} />
      <NeonLine d={circlePath(0, 0, CLOCK.r)} color={NEON.pink} w={3.6} star="clock" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M ${Math.sin((i * Math.PI) / 6) * 56} ${-Math.cos((i * Math.PI) / 6) * 56} L ${Math.sin((i * Math.PI) / 6) * 64} ${-Math.cos((i * Math.PI) / 6) * 64}`} stroke={INK} strokeWidth={3} />
      ))}
      <path d={`M 0 0 L ${Math.sin(a + Math.PI / 3) * 34} ${-Math.cos(a + Math.PI / 3) * 34}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d={`M 0 0 L ${Math.sin(m) * 52} ${-Math.cos(m) * 52}`} stroke={PAL.coral} strokeWidth={4} strokeLinecap="round" />
      <circle cx={0} cy={0} r={6} fill={INK} />
    </g>
  );
};

/** The phone cable along the wall: from her phone (x0) to `lit` desks (0–3), lit segments glow orange. `k` grows the last one. */
export const Cable: React.FC<{ readonly x0: number; readonly y0: number; readonly lit: number; readonly k: number }> = ({ x0, y0, lit, k }) => {
  const ends = [ZONE.amazon.desk, ZONE.ftc.desk, ZONE.cia.desk];
  const full = `M ${x0} ${y0} L ${x0} ${CABLE_Y} L ${ends[2]} ${CABLE_Y} L ${ends[2]} 160`;
  const to = lit <= 0 ? x0 : ends[Math.min(3, lit) - 1];
  const prev = lit <= 1 ? x0 : ends[lit - 2];
  const xe = prev + (to - prev) * k;
  return (
    <g>
      <path d={full} fill="none" stroke="#171F3D" strokeWidth={6} strokeLinejoin="round" />
      {lit > 0 && <path d={`M ${x0} ${y0} L ${x0} ${CABLE_Y} L ${xe} ${CABLE_Y}`} fill="none" stroke={PAL.orange} strokeWidth={8} strokeLinejoin="round" />}
      {lit > 0 && <circle cx={xe} cy={CABLE_Y} r={12} fill={PAL.mustard} {...O} />}
      {ends.slice(0, Math.max(0, lit - (k < 1 ? 1 : 0))).map((x) => (
        <path key={x} d={`M ${x} ${CABLE_Y} L ${x} 160`} stroke={PAL.orange} strokeWidth={8} />
      ))}
    </g>
  );
};

export const CallChain: React.FC<{ readonly clockH?: number; readonly children?: React.ReactNode; readonly cable?: React.ReactNode }> = ({ clockH = 0, children, cable }) => (
  <g>
    {Object.values(ZONE).map((z) => (
      <rect key={z.x0} x={z.x0 === 0 ? -100 : z.x0} y={-100} width={z.x1 - z.x0 + (z.x0 === 0 ? 100 : 0) + (z.x1 > 4000 ? 100 : 0)} height={1280} fill={z.wall} stroke="none" />
    ))}
    {/* floor */}
    <rect x={-100} y={CHAIN_FEET} width={CHAIN_W + 300} height={300} fill="#0E1330" stroke="none" />
    <path d={`M -100 ${CHAIN_FEET} L ${CHAIN_W + 200} ${CHAIN_FEET}`} stroke={NEON.purple} strokeWidth={14} opacity={0.22} />
    <path d={`M -100 ${CHAIN_FEET} L ${CHAIN_W + 200} ${CHAIN_FEET}`} stroke={NEON.purple} strokeWidth={3.5} />
    {/* soft light in her apartment */}
    <LightPool cx={560} cy={420} rx={520} ry={360} color={NEON.pink} opacity={0.1} />
    {/* zone dividers */}
    {[1500, 2300, 3100].map((x) => (
      <rect key={x} x={x - 14} y={-100} width={28} height={CHAIN_FEET + 100} fill="#160E2B" {...O} />
    ))}
    {/* apartment props */}
    <WallClock h={clockH} />
    <g>
      <rect x={SHELF.x} y={SHELF.y} width={SHELF.w} height={18} rx={4} fill={PAL.wood} {...O} />
      <path d={`M ${SHELF.x + 30} ${SHELF.y + 18} L ${SHELF.x + 50} ${SHELF.y + 50} M ${SHELF.x + SHELF.w - 30} ${SHELF.y + 18} L ${SHELF.x + SHELF.w - 50} ${SHELF.y + 50}`} stroke={PAL.woodDark} strokeWidth={6} />
      <rect x={SHELF.x + 30} y={SHELF.y - 60} width={70} height={60} rx={4} fill={PAL.sage} {...O} />
      <g transform={`translate(${SON_PHOTO.x} ${SON_PHOTO.y})`}>
        <rect x={-50} y={-62} width={100} height={124} rx={6} fill="#1E2850" {...O} />
        <rect x={-40} y={-52} width={80} height={104} fill="#0C1823" stroke="none" />
        <circle cx={0} cy={-14} r={14} fill="#67759E" stroke="none" />
        <path d="M -22 40 Q -22 6 0 6 Q 22 6 22 40 Z" fill="#67759E" stroke="none" />
        <NeonLine d={rectPath(-46, -58, 92, 116, 5)} color={NEON.green} w={2.6} />
      </g>
    </g>
    {/* armchair */}
    <g transform={`translate(560 ${CHAIN_FEET})`}>
      <rect x={-110} y={-170} width={220} height={100} rx={26} fill={PAL.lavender} {...O} />
      <rect x={-130} y={-90} width={260} height={70} rx={20} fill="#26153F" {...O} />
      <rect x={-150} y={-130} width={44} height={110} rx={18} fill="#26153F" {...O} />
      <rect x={106} y={-130} width={44} height={110} rx={18} fill="#26153F" {...O} />
      <rect x={-120} y={-20} width={16} height={20} fill={PAL.woodDark} {...O} />
      <rect x={104} y={-20} width={16} height={20} fill={PAL.woodDark} {...O} />
    </g>
    {/* the three desks */}
    {[ZONE.amazon, ZONE.ftc, ZONE.cia].map((z) => (
      <g key={z.desk}>
        <Sign x={z.desk} t={z.sign} c={z.neon} />
        <Desk x={z.desk} star={z.star} />
      </g>
    ))}
    {cable}
    {children}
  </g>
);
