// Story 15 v2 (2026-12-01, Claude) — Part 3 worlds + props.
//  CITY (3600 wide): the biofilm "microscopic city" on the enamel — microbe towers in sticky matrix, water channels,
//    acid pools, minerals leaving the enamel. Bright aqua "saliva sky", cream enamel ground.
//  OFFICE (4000 wide): CONFERENCE ROOM 0–2100 (screen, table) · LOUNGE 2100–4000 (window, plant).
import React from "react";
import { INK, O, PAL } from "./cast";
import { clamp01, lerp } from "./kit";
import { NEO, NeonGroup, NeonProp, rectProp } from "./neon";
import { Divider, FEET, Floor, Wall, Window } from "./places";
import { L } from "./qa";
import { T } from "./home";

type Kids = { readonly children?: React.ReactNode };
const BG: React.FC<Kids> = ({ children }) => <L kind="bg">{children}</L>;

// ------------------------------------------------------------------ CITY
export const CITY_W = 3600;
export const GROUND = 780;
export const TOWERS: readonly (readonly [number, number])[] = [
  [380, 330],
  [820, 430],
  [1260, 360],
  [1700, 470],
  [2140, 380],
  [2580, 450],
  [3020, 340],
];
const CELL_C = ["#6fb7e9", "#f4a261", "#81b29a", "#c9a0dc", "#e9c46a"];

export const CityWorld: React.FC<Kids & { readonly now: number; readonly grow: number; readonly flow: number; readonly acid: number; readonly dissolve: number }> = ({ children, now, grow, flow, acid, dissolve }) => (
  <g>
    <BG>
      <rect x={-80} y={-80} width={CITY_W + 160} height={GROUND + 80} fill="#cfeef3" stroke="none" />
      {/* enamel ground: crystal rods */}
      <rect x={-80} y={GROUND} width={CITY_W + 160} height={380} fill="#fbf4dc" stroke={INK} strokeWidth={2.4} />
      {Array.from({ length: 46 }, (_, i) => (
        <path key={i} d={`M ${-60 + i * 80} ${GROUND + 20} l 30 0 l 15 26 l -15 26 l -30 0 l -15 -26 Z`} fill="none" stroke="#e7d9b0" strokeWidth={3} opacity={1 - 0.6 * dissolve * ((i % 3) / 2)} />
      ))}
      {/* towers: sticky matrix + stacked cells */}
      {TOWERS.map(([x, h], i) => {
        const hh = h * clamp01(grow);
        if (hh < 4) return null;
        return (
          <g key={i}>
            <path d={`M ${x - 120} ${GROUND} Q ${x - 90} ${GROUND - hh * 0.6} ${x - 130} ${GROUND - hh} Q ${x} ${GROUND - hh - 90} ${x + 130} ${GROUND - hh} Q ${x + 90} ${GROUND - hh * 0.6} ${x + 120} ${GROUND} Z`} fill="#f3e27a" opacity={0.7} stroke={INK} strokeWidth={2.2} />
            {Array.from({ length: Math.max(1, Math.floor(hh / 46)) }, (_, r) =>
              [-1, 0, 1].map((c) => {
                const cx = x + c * 52 + ((r % 2) * 22 - 11);
                const cy = GROUND - 30 - r * 44;
                return <circle key={`${r}-${c}`} cx={cx} cy={cy} r={22} fill={CELL_C[(r + c + i + 3) % 5]} stroke={INK} strokeWidth={2} />;
              }),
            )}
          </g>
        );
      })}
      {/* water channels between the towers */}
      {flow > 0.01 && (
        <g opacity={clamp01(flow)}>
          {[GROUND - 120, GROUND - 260].map((y, k) => (
            <path
              key={k}
              d={`M -60 ${y} ${Array.from({ length: 18 }, (_, i) => `Q ${i * 210 + 50} ${y + (i % 2 ? -26 : 26)} ${i * 210 + 105} ${y}`).join(" ")}`}
              fill="none"
              stroke="#3d9ad8"
              strokeWidth={14}
              strokeDasharray="34 22"
              strokeDashoffset={-now * 120 * (k ? -1 : 1)}
              strokeLinecap="round"
              opacity={0.85}
            />
          ))}
        </g>
      )}
      {/* acid pools on the enamel */}
      {acid > 0.01 &&
        TOWERS.map(([x], i) => (
          <ellipse key={i} cx={x + 210} cy={GROUND + 6} rx={70 * clamp01(acid)} ry={20 * clamp01(acid)} fill="#c9eb34" stroke={INK} strokeWidth={2} opacity={0.9} />
        ))}
      {/* minerals leaving the enamel */}
      {dissolve > 0.01 &&
        Array.from({ length: 14 }, (_, i) => {
          const k = clamp01(dissolve * 1.3 - (i % 5) * 0.06);
          const x = 160 + i * 240;
          const y = lerp(GROUND + 30, GROUND - 330, k) + Math.sin(now * 2 + i) * 8;
          return (
            <g key={i} opacity={k > 0.02 ? 1 - Math.max(0, k - 0.8) * 5 : 0}>
              <path d={`M ${x - 20} ${y} l 10 -17 l 20 0 l 10 17 l -10 17 l -20 0 Z`} fill="#ffffff" stroke={INK} strokeWidth={2} />
              <T x={x} y={y + 50} t={i % 2 ? "Ca" : "PO₄"} size={26} c={PAL.navy} />
            </g>
          );
        })}
    </BG>
    {children}
  </g>
);

// ------------------------------------------------------------------ OFFICE
export const OFF_W = 4000;
export const OFF = { screen: 430, table: 1150, owenConf: 1180, ninaConf: 1560, window: 2750, owenL: 2850, ninaL: 3150, plant: 3700 } as const;
const OFF_NEON: readonly NeonProp[] = [rectProp("screen", OFF.screen - 330, 160, 660, 340, 14, NEO.cyan, 3.8)];
export const OfficeWorld: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={2180} c="#dfe9f6" />
      <Wall x={2100} w={1980} c="#f7e3cf" />
      <Floor x={-80} w={2180} c="#9aa6b8" />
      <Floor x={2100} w={1980} c="#c9a27c" />
      <Divider x={2100} c="#eef2f7" />
      <g {...O}>
        {/* conference screen with a chart */}
        <rect x={OFF.screen - 330} y={160} width={660} height={340} rx={14} fill="#2d3142" />
        <rect x={OFF.screen - 310} y={180} width={620} height={300} rx={8} fill="#eef5ff" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={OFF.screen - 220 + i * 120} y={420 - (i + 1) * 50} width={70} height={(i + 1) * 50} fill={[PAL.sky, PAL.teal, PAL.orange, PAL.coral][i]} />
        ))}
        <path d={`M ${OFF.screen} 500 L ${OFF.screen} 560`} strokeWidth={8} />
        {/* conference table (behind the people) */}
        <rect x={OFF.table - 520} y={FEET - 260} width={1040} height={30} rx={8} fill="#8d6e5a" />
        <rect x={OFF.table - 480} y={FEET - 230} width={26} height={230} fill="#6b4e3c" />
        <rect x={OFF.table + 454} y={FEET - 230} width={26} height={230} fill="#6b4e3c" />
        {/* lounge plant */}
        <rect x={OFF.plant - 60} y={FEET - 150} width={120} height={150} rx={14} fill={PAL.coral} />
        {[-50, -20, 10, 40].map((dx, i) => (
          <path key={i} d={`M ${OFF.plant} ${FEET - 150} Q ${OFF.plant + dx * 2} ${FEET - 300 - i * 20} ${OFF.plant + dx * 3} ${FEET - 360}`} fill="none" stroke={PAL.sage} strokeWidth={14} />
        ))}
      </g>
      <Window x={OFF.window - 170} y={170} w={340} h={300} sky="#a9dcf7" />
      <NeonGroup props={OFF_NEON} />
    </BG>
    {children}
  </g>
);

// ------------------------------------------------------------------ small props
export const Toast: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.6 / s}>
    <path d="M -46 40 L -46 -14 Q -60 -48 -26 -54 Q 0 -66 26 -54 Q 60 -48 46 -14 L 46 40 Z" fill="#d99a52" />
    <path d="M -34 30 L -34 -10 Q -44 -36 -20 -42 Q 0 -50 20 -42 Q 44 -36 34 -10 L 34 30 Z" fill="#f6dca0" stroke="none" />
  </g>
);
export const ChipsBag: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.6 / s}>
    <path d="M -40 -56 L 40 -56 L 46 56 L -46 56 Z" fill="#e63946" />
    <ellipse cx={0} cy={0} rx={24} ry={18} fill="#ffd166" />
  </g>
);
export const Fruit: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.6 / s}>
    <circle cx={0} cy={6} r={40} fill="#f4a261" />
    <path d="M 0 -32 Q 18 -54 34 -44 Q 20 -26 0 -32 Z" fill={PAL.sage} />
  </g>
);
export const Clock: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly now: number; readonly c: string }> = ({ x, y, r, now, c }) => (
  <g {...O} strokeWidth={3}>
    <circle cx={x} cy={y} r={r} fill={c} />
    <circle cx={x} cy={y} r={r * 0.8} fill={PAL.paper} />
    <path d={`M ${x} ${y} L ${x + Math.sin(now * 3) * r * 0.66} ${y - Math.cos(now * 3) * r * 0.66}`} stroke={PAL.coral} strokeWidth={6} />
    <path d={`M ${x} ${y} L ${x + Math.sin(now * 0.5) * r * 0.45} ${y - Math.cos(now * 0.5) * r * 0.45}`} strokeWidth={7} />
    <circle cx={x} cy={y} r={7} fill={INK} />
  </g>
);
export const Rock: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.6 / s}>
    <path d="M -50 30 L -40 -20 L -6 -40 L 34 -28 L 52 10 L 30 34 Z" fill="#a9a39a" />
    <path d="M -20 -10 L 6 -2 L 20 -18" fill="none" stroke="#7d776e" strokeWidth={3} />
  </g>
);
export const Stink: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly now: number }> = ({ x, y, s = 1, now }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#7fa23a" strokeWidth={7 / s} strokeLinecap="round">
    {[-30, 0, 30].map((dx, i) => (
      <path key={i} d={`M ${dx} 40 q 16 -20 0 -40 q -16 -20 0 -40`} opacity={0.6 + 0.4 * Math.sin(now * 5 + i)} />
    ))}
  </g>
);
