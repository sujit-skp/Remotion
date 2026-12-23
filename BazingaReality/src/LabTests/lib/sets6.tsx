// Story 17.2 · Part 6 sets (Claude, 2026-12-21). The gorilla study.
//   HARVARD   1999 — light-blue wall: Daniel Simons (plain figure: no free photo exists) + tag; Christopher Chabris's real
//             photo (Commons CC BY-SA 2.5); one Flow frame on the right (s19 → s20 → s21 → s22; the gateway onward).
//   SPOT      warm room: a camcorder ("eyes = HD cameras?"), a funnel of dots (more than it can process), Flow s23 (spotlight)
//             on the right; a small gorilla still that gets DELETED.
//   HOME      pale-blue living room: a wall frame (the gateway we pull back into: the gorilla still, then the door handle),
//             a side table with a phone (battery ?%), an interior door with a big brass handle.
import React from "react";
import { T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, rectProp } from "./neon";
import { FEET } from "./sets1";

const wall = (fill: string, floor: string) => (
  <L kind="bg">
    <rect x={-100} y={-100} width={2120} height={FEET + 100} fill={fill} />
    <rect x={-100} y={FEET} width={2120} height={300} fill={floor} />
    <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
    <rect x={-100} y={FEET - 24} width={2120} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
  </L>
);

// ================================================================== HARVARD 1999
export const HAR = {
  frame: { x: 1400, y: 330, w: 640, h: 360 }, // Flow s19 → s22 (centre + size)
  simonsX: 260,
  tag: { x: 500, y: 270 },
  photo: { x: 850, y: 380, w: 260, h: 368 }, // Chabris (centre + size)
  counterY: 620,
  chipsY: 700,
} as const;
const harNeon = [rectProp("har-frame", HAR.frame.x - HAR.frame.w / 2 - 26, HAR.frame.y - HAR.frame.h / 2 - 26, HAR.frame.w + 52, HAR.frame.h + 52, 22, NEO.cyan)];
export const HarvardBack: React.FC = () => (
  <g>
    {wall("#eaf4ff", "#c9a27a")}
    <L kind="bg">
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={-100 + i * 220} y={-100} width={110} height={FEET + 100} fill="#dcecff" opacity={0.6} />
      ))}
    </L>
    <NeonGroup props={harNeon} />
  </g>
);
export const HAR_FRAME = { x: HAR.frame.x - HAR.frame.w / 2, y: HAR.frame.y - HAR.frame.h / 2, w: HAR.frame.w, h: HAR.frame.h } as const;

// ================================================================== SPOT (attention)
export const SPOT = {
  left: { x: 520, y: 400 },
  frame: { x: 1360, y: 330, w: 640, h: 360 }, // Flow s23
  hostX: 120,
} as const;
const spotNeon = [rectProp("spot-frame", SPOT.frame.x - SPOT.frame.w / 2 - 26, SPOT.frame.y - SPOT.frame.h / 2 - 26, SPOT.frame.w + 52, SPOT.frame.h + 52, 22, NEO.gold)];
export const SpotBack: React.FC<{ readonly frameO: number }> = ({ frameO }) => (
  <g>
    {wall("#fff7e0", "#d9b48a")}
    {frameO > 0.01 && (
      <g opacity={frameO}>
        <NeonGroup props={spotNeon} />
      </g>
    )}
  </g>
);
/** A camcorder labelled HD (centre x, y). */
export const Camcorder: React.FC<{ readonly x: number; readonly y: number; readonly o: number }> = ({ x, y, o }) =>
  o > 0.01 ? (
    <L kind="props">
      <g transform={`translate(${x} ${y})`} opacity={o} {...O} strokeWidth={3}>
        <rect x={-150} y={-90} width={240} height={180} rx={24} fill="#4a4e69" />
        <path d="M 90 -50 L 170 -90 L 170 90 L 90 50 Z" fill="#6b7280" />
        <circle cx={-30} cy={0} r={58} fill="#1f2937" />
        <circle cx={-30} cy={0} r={30} fill="#60a5fa" />
        <circle cx={-118} cy={-62} r={10} fill="#ef4444" strokeWidth={2} />
      </g>
      <T x={x - 30} y={y - 110} t="HD" size={46} c={PAL.navy} o={o} />
    </L>
  ) : null;
/** A funnel with many dots pouring in and only a trickle coming out (centre x, y); `t` animates. */
export const Funnel: React.FC<{ readonly x: number; readonly y: number; readonly o: number; readonly t: number }> = ({ x, y, o, t }) =>
  o > 0.01 ? (
    <L kind="props">
      <g opacity={o}>
        {Array.from({ length: 36 }, (_, i) => {
          const k = (t * 0.7 + i / 36) % 1;
          const dx = ((i * 53) % 260) - 130;
          return <circle key={i} cx={x + dx * (1 - k)} cy={y - 230 + k * 150} r={9} fill={["#60a5fa", "#f472b6", "#facc15", "#34d399"][i % 4]} stroke="none" />;
        })}
        <path d={`M ${x - 170} ${y - 80} L ${x + 170} ${y - 80} L ${x + 26} ${y + 60} L ${x + 26} ${y + 160} L ${x - 26} ${y + 160} L ${x - 26} ${y + 60} Z`} fill="#e5e7eb" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        {[0, 1].map((i) => {
          const k = (t * 0.5 + i / 2) % 1;
          return <circle key={i} cx={x} cy={y + 170 + k * 80} r={9} fill="#facc15" stroke="none" />;
        })}
      </g>
    </L>
  ) : null;

// ================================================================== HOME (the live test)
export const HOME = {
  frame: { x: 460, y: 330, w: 520, h: 292 }, // gateway (centre + size): gorilla still → door-handle photo
  ethanX: 980,
  table: { x: 1260, top: 700 },
  door: { x: 1620, top: 330, w: 300 },
  hostX: 130,
} as const;
const homeNeon = [
  rectProp("home-frame", HOME.frame.x - HOME.frame.w / 2 - 26, HOME.frame.y - HOME.frame.h / 2 - 26, HOME.frame.w + 52, HOME.frame.h + 52, 22, NEO.purple),
  rectProp("home-door", HOME.door.x - HOME.door.w / 2 - 34, HOME.door.top - 34, HOME.door.w + 68, FEET - HOME.door.top + 10, 18, NEO.green),
];
export const HomeBack: React.FC<{ readonly handleGlow: number }> = ({ handleGlow }) => {
  const D = HOME.door;
  const T0 = HOME.table;
  const hx = D.x - D.w / 2 + 50;
  const hy = D.top + 300;
  return (
    <g>
      {wall("#eef2ff", "#d9b48a")}
      <L kind="props">
        <g {...O} strokeWidth={2.6}>
          {/* door */}
          <rect x={D.x - D.w / 2 - 18} y={D.top - 18} width={D.w + 36} height={FEET - D.top + 18} rx={10} fill="#f8f3e6" />
          <rect x={D.x - D.w / 2} y={D.top} width={D.w} height={FEET - D.top} rx={6} fill="#c9a27a" />
          <rect x={D.x - D.w / 2 + 40} y={D.top + 40} width={D.w - 80} height={180} rx={8} fill="#d9b48a" strokeWidth={2} />
          <rect x={D.x - D.w / 2 + 40} y={D.top + 360} width={D.w - 80} height={150} rx={8} fill="#d9b48a" strokeWidth={2} />
          {/* brass handle */}
          <circle cx={hx} cy={hy} r={20} fill="#e9b949" />
          <rect x={hx} y={hy - 9} width={62} height={18} rx={9} fill="#e9b949" />
          {/* side table */}
          <rect x={T0.x - 120} y={T0.top} width={240} height={22} rx={6} fill="#a86b42" />
          <rect x={T0.x - 100} y={T0.top + 22} width={18} height={FEET - T0.top - 46} fill="#8a5434" />
          <rect x={T0.x + 82} y={T0.top + 22} width={18} height={FEET - T0.top - 46} fill="#8a5434" />
          {/* phone lying on the table */}
          <rect x={T0.x - 60} y={T0.top - 18} width={120} height={18} rx={6} fill="#2b2d42" />
        </g>
      </L>
      {handleGlow > 0.01 && (
        <L kind="props">
          <circle cx={hx + 20} cy={hy} r={60} fill="#ffd23f" opacity={0.35 * handleGlow} stroke="none" />
        </L>
      )}
      <NeonGroup props={homeNeon} />
    </g>
  );
};
export const HOME_FRAME = { x: HOME.frame.x - HOME.frame.w / 2, y: HOME.frame.y - HOME.frame.h / 2, w: HOME.frame.w, h: HOME.frame.h } as const;
export const HOME_HANDLE = { x: HOME.door.x - HOME.door.w / 2 + 70, y: HOME.door.top + 300 } as const;
