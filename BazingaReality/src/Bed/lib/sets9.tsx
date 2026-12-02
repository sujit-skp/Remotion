// Story 16 (Bed) — Part 9 pieces (Claude, 2026-12-02).
//  MICRO world (5600): POCKET station (10:30 PM crisp sheets → 1:30 AM a warm humid pocket around half the body) · LAB
//  station (bed microclimate: heart rate up, sweating, deep + REM down; REM blunts thermoregulation; the brain's only
//  cooling lever kicks you out of REM) · MORNING station (7:00 AM after 8 hours in bed: foggy, drained). FLOOR world (5760):
//  STRAT station (a room in cross-section: warm air rises, cool air pools on the floor; the tall bed vs the floor mat) ·
//  ENGULF station (sunk 4 inches into foam vs lying on a firm mat: skin open to the air) · FIELD station (three
//  pre-industrial societies on two continents; thin hides, woven mats, simple slats).
import React from "react";
import { INK, O, PAL } from "./cast";
import { T } from "./common";
import { clamp01 } from "./kit";
import { NEO, NeonGroup, NeonProp, circleProp, rectProp } from "./neon";
import { Floor, Wall } from "./places";
import { L } from "./qa";

type Kids = { readonly children?: React.ReactNode };
const BG: React.FC<Kids> = ({ children }) => <L kind="bg">{children}</L>;

// ================================================================== MICRO world
export const MICRO_W = 5600;
export const MIC = { pocket: 900, lab: 2700, morning: 4600 } as const;
const MICRO_NEON: readonly NeonProp[] = [
  rectProp("pocket", MIC.pocket - 700, 140, 1400, 700, 24, NEO.orange, 3.6),
  rectProp("lab9", MIC.lab - 860, 140, 1720, 700, 24, NEO.purple, 3.6),
  circleProp("alarm", MIC.morning - 380, 420, 120, NEO.gold, 3.6),
];
export const MicroWorld: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={MICRO_W + 160} c="#efe9fb" />
      <Floor x={-80} w={MICRO_W + 160} c="#cbc0dd" />
      <g {...O} strokeWidth={2.8}>
        <rect x={MIC.pocket - 700} y={140} width={1400} height={700} rx={24} fill="#ffffff" />
        <rect x={MIC.lab - 860} y={140} width={1720} height={700} rx={24} fill="#fbfaff" />
        <rect x={MIC.morning - 720} y={140} width={1440} height={700} rx={24} fill="#fff8e8" />
        {/* the alarm clock face (gateway to the floor world) */}
        <circle cx={MIC.morning - 380} cy={420} r={120} fill="#ffffff" strokeWidth={6} />
        <path d={`M ${MIC.morning - 470} 300 l -40 -40 M ${MIC.morning - 290} 300 l 40 -40`} strokeWidth={14} />
      </g>
      <NeonGroup props={MICRO_NEON} />
    </BG>
    {children}
  </g>
);
/** A small digital clock card. */
export const ClockCard: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly c?: string }> = ({ x, y, t, c = "#7cf2c3" }) => (
  <g>
    <rect x={x - 130} y={y - 56} width={260} height={100} rx={16} fill="#2a2f40" stroke={INK} strokeWidth={2.6} />
    <T x={x} y={y + 16} t={t} size={52} c={c} />
  </g>
);
/** Sweat drops. */
export const Drops: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly now: number }> = ({ x, y, p, now }) =>
  p <= 0.01 ? null : (
    <g opacity={clamp01(p)} {...O} strokeWidth={2}>
      {[-40, 0, 40].map((dx, i) => (
        <path key={dx} d={`M ${x + dx} ${y - 20 + ((now * 40 + i * 14) % 30)} q 14 22 0 30 q -14 -8 0 -30 Z`} fill="#7fd1ff" />
      ))}
    </g>
  );
/** A cooling lever on a panel; `pull` 0–1. */
export const Lever: React.FC<{ readonly x: number; readonly y: number; readonly pull: number }> = ({ x, y, pull }) => (
  <g transform={`translate(${x} ${y})`} {...O} strokeWidth={3}>
    <rect x={-80} y={-20} width={160} height={110} rx={14} fill="#c9d3dd" />
    <g transform={`rotate(${-35 + 70 * clamp01(pull)} 0 30)`}>
      <path d="M 0 30 L 0 -110" strokeWidth={14} />
      <circle cx={0} cy={-118} r={24} fill="#e0301e" />
    </g>
  </g>
);
/** A jagged, broken sleep line (fragmented sleep with micro-arousals). */
export const BrokenLine: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly p: number }> = ({ x, y, w, p }) => {
  const n = 14;
  const pts = Array.from({ length: n + 1 }, (_, i) => `${x - w / 2 + (w * i) / n} ${y + (i % 2 ? -1 : 1) * (i % 3 ? 26 : 50)}`);
  const k = Math.max(2, Math.round((n + 1) * clamp01(p)));
  return <path d={`M ${pts.slice(0, k).join(" L ")}`} fill="none" stroke="#e0601f" strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />;
};

// ================================================================== FLOOR world
export const FLOOR_W = 5760;
export const FLR = { strat: 960, engulf: 2880, field: 4800 } as const;
const FLOOR_NEON: readonly NeonProp[] = [
  rectProp("strat-room", FLR.strat - 760, 150, 1520, 700, 20, NEO.blue, 3.6),
  rectProp("engulf", FLR.engulf - 760, 140, 1520, 700, 24, NEO.green, 3.6),
  rectProp("field", FLR.field - 800, 140, 1600, 700, 24, NEO.gold, 3.6),
];
export const FloorWorld: React.FC<Kids & { readonly strat: number }> = ({ children, strat }) => (
  <g>
    <BG>
      <Wall x={-80} w={FLOOR_W + 160} c="#e8f4f1" />
      <Floor x={-80} w={FLOOR_W + 160} c="#c4ddd4" />
      {/* the room cross-section: warm (top) → cool (floor) bands appear with `strat` */}
      <g {...O} strokeWidth={2.8}>
        <rect x={FLR.strat - 760} y={150} width={1520} height={700} rx={20} fill="#ffffff" />
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={FLR.strat - 756} y={154 + i * 138} width={1512} height={138} fill={["#ffb38a", "#ffd2a8", "#f3ecdf", "#cfe6f5", "#a9d4f2"][i]} opacity={0.75 * clamp01(strat)} stroke="none" />
      ))}
      <g {...O} strokeWidth={2.8}>
        <rect x={FLR.engulf - 760} y={140} width={1520} height={700} rx={24} fill="#f6fff9" />
        <rect x={FLR.field - 800} y={140} width={1600} height={700} rx={24} fill="#fff8ec" />
      </g>
      <NeonGroup props={FLOOR_NEON} />
    </BG>
    {children}
  </g>
);
/** A small thermometer tag (no numbers): `warm` 0 (cool blue) – 1 (warm orange). */
export const TempTag: React.FC<{ readonly x: number; readonly y: number; readonly warm: number; readonly t: string; readonly p: number }> = ({ x, y, warm, t, p }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.6}>
      <rect x={-16} y={-90} width={32} height={100} rx={16} fill="#ffffff" />
      <circle cx={0} cy={20} r={26} fill={warm > 0.5 ? "#ff8a3d" : "#5aa9e6"} />
      <rect x={-7} y={-80 + 50 * (1 - warm)} width={14} height={90 - 50 * (1 - warm)} rx={7} fill={warm > 0.5 ? "#ff8a3d" : "#5aa9e6"} stroke="none" />
      <rect x={30} y={-36} width={t.length * 22 * 0.66 + 26} height={40} rx={12} fill="#ffffff" />
      <T x={43} y={-8} t={t} size={22} c={PAL.navy} anchor="start" />
    </g>
  );
/** A tall bed (side view) for the room cross-section. */
export const TallBed: React.FC<{ readonly x: number; readonly floor: number }> = ({ x, floor }) => (
  <g {...O} strokeWidth={2.8}>
    <rect x={x - 260} y={floor - 300} width={40} height={300} rx={8} fill="#9a6b4f" />
    <rect x={x - 260} y={floor - 130} width={520} height={50} rx={10} fill="#b07c5a" />
    <rect x={x - 220} y={floor - 80} width={24} height={80} fill="#7a5236" />
    <rect x={x + 210} y={floor - 80} width={24} height={80} fill="#7a5236" />
    <rect x={x - 250} y={floor - 220} width={500} height={92} rx={24} fill="#f7f0ff" />
  </g>
);
/** Simple icons for the field station's sleeping surfaces. */
export const Hide: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <path d={`M ${x - 90} ${y - 30} Q ${x - 60} ${y - 60} ${x - 20} ${y - 40} Q ${x + 30} ${y - 70} ${x + 80} ${y - 36} Q ${x + 100} ${y} ${x + 80} ${y + 34} Q ${x + 20} ${y + 60} ${x - 30} ${y + 40} Q ${x - 90} ${y + 50} ${x - 96} ${y + 10} Z`} fill="#b98a5a" stroke={INK} strokeWidth={2.6} />
);
export const WovenMat: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g {...O} strokeWidth={2.4}>
    <rect x={x - 100} y={y - 40} width={200} height={80} rx={10} fill="#e9d29a" />
    {[-60, -20, 20, 60].map((dx) => (
      <path key={dx} d={`M ${x + dx} ${y - 40} L ${x + dx} ${y + 40}`} stroke="#c9a85e" strokeWidth={8} />
    ))}
  </g>
);
export const Slats: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g {...O} strokeWidth={2.4}>
    {[-30, 0, 30].map((dy) => (
      <rect key={dy} x={x - 100} y={y + dy - 10} width={200} height={20} rx={6} fill="#a9744f" />
    ))}
    <rect x={x - 90} y={y + 30} width={16} height={30} fill="#7a5236" />
    <rect x={x + 74} y={y + 30} width={16} height={30} fill="#7a5236" />
  </g>
);
