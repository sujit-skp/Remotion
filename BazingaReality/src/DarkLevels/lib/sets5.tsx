// Story 17.3 · Part 5 sets (Claude, 2026-12-22). Bright worlds, 2–4 props each, own neon tubes.
//   BROOK   3300-px world, Brooklyn 1974: Bickman (plain figure), Flow s23, the three odd orders (paper bag, bus stop);
//           the parking meter, the stranger, the actor (civilian → guard uniform), the pedestrian; Flow s24 → s25 frame
//           (gateway into the costume rack).
//   COSTUME 4300-px world: the rack of authority symbols (title, lab coat, uniform, jargon, 100 % sure, suit), Flow s26;
//           the manipulator in a borrowed lab coat + Ethan (Flow s27); the LEVEL 6 door (off-screen first).
//   RECAP   2400-px world: Ethan + the five resisted levels, then the crowd; the Asch line card (gateway).
//   ASCH    2400-px world, 1951: seven actors + one real participant at a long table, the line card on an easel, Asch,
//           Flow s28 (+ clip).
import React from "react";
import { Glow, T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, circleProp, rectProp } from "./neon";
import { FEET, STEP_C } from "./sets1";

const Floor: React.FC<{ readonly w: number; readonly wall: string; readonly floor: string }> = ({ w, wall, floor }) => (
  <>
    <rect x={-100} y={-100} width={w + 200} height={FEET + 100} fill={wall} />
    <rect x={-100} y={FEET} width={w + 200} height={300} fill={floor} />
    <path d={`M -100 ${FEET} L ${w + 100} ${FEET}`} stroke={INK} strokeWidth={2.4} />
    <rect x={-100} y={FEET - 24} width={w + 200} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
  </>
);

// ================================================================== BROOKLYN 1974 (3300)
export const BROOK = {
  w: 3300,
  bickmanX: 300,
  frameA: { x: 800, y: 300, w: 440, h: 248 }, // Flow s23
  bagX: 1100,
  busX: 1300,
  frameB: { x: 1640, y: 320, w: 360, h: 203 }, // Flow s24 → s25 (gateway); fades in on "a dime" (no tube: no empty neon)
  strangerX: 1940,
  meterX: 2120,
  actorX: 2450,
  pedX: 2900, // clear of the actor's pointing hand
  camB: 2340,
} as const;
const brookNeon = [
  rectProp("brook-frameA", BROOK.frameA.x - BROOK.frameA.w / 2 - 24, BROOK.frameA.y - BROOK.frameA.h / 2 - 24, BROOK.frameA.w + 48, BROOK.frameA.h + 48, 20, NEO.orange),
  circleProp("brook-meter", BROOK.meterX, 520, 92, NEO.cyan),
];
export const BrookBack: React.FC = () => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={BROOK.w + 200} height={1300} fill="#cfe9ff" />
      {/* two brownstone fronts with tall windows */}
      <rect x={-100} y={120} width={1520} height={FEET - 120} fill="#e9a27e" />
      <rect x={1420} y={150} width={BROOK.w - 1320} height={FEET - 150} fill="#e8c39a" />
      {[60, 380, 1180].map((x) => (
        <rect key={x} x={x} y={190} width={110} height={170} rx={8} fill="#fff3d6" stroke={INK} strokeWidth={2.2} />
      ))}
      {[2700, 3000].map((x) => (
        <rect key={x} x={x} y={200} width={110} height={170} rx={8} fill="#fff3d6" stroke={INK} strokeWidth={2.2} />
      ))}
      <rect x={-100} y={FEET} width={BROOK.w + 200} height={300} fill="#c9c3b6" />
      <path d={`M -100 ${FEET} L ${BROOK.w + 100} ${FEET}`} stroke={INK} strokeWidth={2.4} />
      <path d={`M -100 ${FEET + 80} L ${BROOK.w + 100} ${FEET + 80}`} stroke="#a9a294" strokeWidth={6} />
    </L>
    <L kind="props">
      {/* the parking meter */}
      <g {...O} strokeWidth={2.8}>
        <rect x={BROOK.meterX - 10} y={575} width={20} height={FEET - 575} fill="#9aa3b5" />
        <rect x={BROOK.meterX - 44} y={460} width={88} height={120} rx={30} fill="#7a8296" />
        <circle cx={BROOK.meterX} cy={505} r={26} fill="#fff7e0" />
        <path d={`M ${BROOK.meterX} ${505} L ${BROOK.meterX + 14} ${494}`} strokeWidth={4} />
        <rect x={BROOK.meterX - 14} y={548} width={28} height={8} rx={3} fill={INK} />
      </g>
    </L>
    <NeonGroup props={brookNeon} />
  </g>
);
/** The paper bag on the ground (order 1) and the bus stop sign (order 2). */
export const Orders: React.FC<{ readonly bag: number; readonly bus: number }> = ({ bag, bus }) => (
  <L kind="props">
    {bag > 0.01 && (
      <g transform={`translate(${BROOK.bagX} ${FEET}) scale(${Math.min(1.06, bag)})`} opacity={Math.min(1, bag * 1.5)} {...O} strokeWidth={2.6}>
        <path d="M -40 0 L -34 -80 L 34 -80 L 40 0 Z" fill="#c9a36a" />
        <path d="M -34 -80 L -26 -96 L 26 -96 L 34 -80" fill="#b08a55" />
      </g>
    )}
    {bus > 0.01 && (
      <g transform={`translate(${BROOK.busX} ${FEET}) scale(${Math.min(1.06, bus)})`} opacity={Math.min(1, bus * 1.5)} {...O} strokeWidth={2.6}>
        <rect x={-8} y={-420} width={16} height={420} fill="#9aa3b5" />
        <circle cx={0} cy={-440} r={56} fill="#2563eb" />
        <T x={0} y={-430} t="BUS" size={30} c="#ffffff" />
      </g>
    )}
  </L>
);
/** The guard's badge (on the actor's chest) and a coin on its way into the meter. */
export const Badge: React.FC<{ readonly x: number; readonly y: number; readonly o: number }> = ({ x, y, o }) =>
  o > 0.01 ? (
    <L kind="props">
      <path d={`M ${x} ${y - 16} L ${x + 13} ${y - 10} Q ${x + 13} ${y + 8} ${x} ${y + 16} Q ${x - 13} ${y + 8} ${x - 13} ${y - 10} Z`} fill="#ffd23f" opacity={Math.min(1, o)} {...O} strokeWidth={2} />
    </L>
  ) : null;
export const Coin: React.FC<{ readonly k: number; readonly from: { x: number; y: number } }> = ({ k, from }) => {
  if (k <= 0.01 || k >= 0.99) return null;
  const x = from.x + (BROOK.meterX - from.x) * k;
  const y = from.y + (552 - from.y) * k - Math.sin(k * Math.PI) * 60;
  return (
    <L kind="props">
      <circle cx={x} cy={y} r={12} fill="#c0c7d4" {...O} strokeWidth={2} />
    </L>
  );
};
export const BROOK_GATE = { x: BROOK.frameB.x - BROOK.frameB.w / 2, y: BROOK.frameB.y - BROOK.frameB.h / 2, w: BROOK.frameB.w, h: BROOK.frameB.h } as const;

// ================================================================== COSTUME (4300)
export const COST = {
  w: 4700,
  rail: { x0: 220, x1: 1240, y: 240 },
  hangers: [300, 470, 640, 810, 980, 1150] as const,
  frame: { x: 1450, y: 330, w: 300, h: 169 }, // Flow s26
  hostX: 1450,
  manipX: 2060, // off-screen in the rack shot
  ethanX: 2760,
  frameB: { x: 2410, y: 430, w: 300, h: 169 }, // Flow s27 (fades in, no tube)
  door: { x: 4000, top: 360, w: 260 },
  camB: 2600, // the rack and Flow s26 stay off-screen on the left
} as const;
export const COST_DOOR = { x: COST.door.x - COST.door.w / 2, y: COST.door.top, w: COST.door.w, h: FEET - COST.door.top } as const;
const costNeon = [
  rectProp("cost-rail", COST.rail.x0 - 30, COST.rail.y - 40, COST.rail.x1 - COST.rail.x0 + 60, 330, 24, NEO.gold),
  rectProp("cost-frame", COST.frame.x - COST.frame.w / 2 - 22, COST.frame.y - COST.frame.h / 2 - 22, COST.frame.w + 44, COST.frame.h + 44, 18, NEO.purple),
  rectProp("cost-door", COST.door.x - COST.door.w / 2 - 34, COST.door.top - 34, COST.door.w + 68, FEET - COST.door.top + 10, 18, NEO.gold),
];
export const CostumeBack: React.FC = () => {
  const { rail, door } = COST;
  return (
    <g>
      <L kind="bg">
        <Floor w={COST.w} wall="#f3e8ff" floor="#e8b36b" />
        <Glow x={(rail.x0 + rail.x1) / 2} y={360} r={700} o={0.3} c="#ffffff" />
      </L>
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          <rect x={rail.x0} y={rail.y - 8} width={rail.x1 - rail.x0} height={16} rx={8} fill="#9aa3b5" />
          <rect x={rail.x0 - 10} y={rail.y} width={18} height={FEET - rail.y - 24} fill="#9aa3b5" />
          <rect x={rail.x1 - 8} y={rail.y} width={18} height={FEET - rail.y - 24} fill="#9aa3b5" />
          {/* the LEVEL 6 door */}
          <rect x={door.x - door.w / 2 - 18} y={door.top - 18} width={door.w + 36} height={FEET - door.top + 18} rx={10} fill="#f8f3e6" />
          <rect x={door.x - door.w / 2} y={door.top} width={door.w} height={FEET - door.top} rx={6} fill={STEP_C[5]} />
          <rect x={door.x - 90} y={door.top + 36} width={180} height={84} rx={12} fill="#ffffff" />
          <circle cx={door.x - door.w / 2 + 36} cy={door.top + 320} r={13} fill={PAL.mustard} />
        </g>
        <T x={door.x} y={door.top + 94} t="LEVEL 6" size={36} c={PAL.navy} />
      </L>
      <NeonGroup props={costNeon} />
    </g>
  );
};
/** One hanging item on the rack (hanger hook at the rail). */
const Garment: React.FC<{ readonly x: number; readonly fill: string; readonly collar?: string; readonly extra?: React.ReactNode }> = ({ x, fill, collar = "#ffffff", extra }) => (
  <g {...O} strokeWidth={2.6}>
    <path d={`M ${x} ${COST.rail.y + 8} q 0 -18 14 -18 M ${x} ${COST.rail.y + 8} L ${x} ${COST.rail.y + 26}`} fill="none" strokeWidth={3} />
    <path d={`M ${x - 60} ${COST.rail.y + 40} L ${x} ${COST.rail.y + 26} L ${x + 60} ${COST.rail.y + 40} L ${x + 72} ${COST.rail.y + 250} L ${x - 72} ${COST.rail.y + 250} Z`} fill={fill} />
    <path d={`M ${x - 22} ${COST.rail.y + 30} L ${x} ${COST.rail.y + 80} L ${x + 22} ${COST.rail.y + 30}`} fill={collar} />
    {extra}
  </g>
);
/** The six symbols of authority; `p[i]` pops item i. */
export const Rack: React.FC<{ readonly p: readonly number[] }> = ({ p }) => {
  const [h0, h1, h2, h3, h4, h5] = COST.hangers;
  const y = COST.rail.y;
  const item = (i: number, node: React.ReactNode) =>
    p[i] > 0.01 ? (
      <g key={i} transform={`translate(${COST.hangers[i]} ${y}) scale(${Math.min(1.06, p[i])}) translate(${-COST.hangers[i]} ${-y})`} opacity={Math.min(1, p[i] * 1.5)}>
        {node}
      </g>
    ) : null;
  return (
    <L kind="props">
      {item(
        0,
        <g {...O} strokeWidth={2.6}>
          <path d={`M ${h0} ${y + 8} L ${h0 - 50} ${y + 70} M ${h0} ${y + 8} L ${h0 + 50} ${y + 70}`} fill="none" />
          <rect x={h0 - 80} y={y + 70} width={160} height={90} rx={12} fill="#3d5a80" />
          <T x={h0} y={y + 130} t="DR." size={46} c="#ffd23f" />
        </g>,
      )}
      {item(1, <Garment x={h1} fill="#ffffff" collar="#dfe8f5" />)}
      {item(2, <Garment x={h2} fill="#3d5a80" collar="#24344d" extra={<path d={`M ${h2 + 30} ${y + 110} l 12 5 q 0 18 -12 24 q -12 -6 -12 -24 Z`} fill="#ffd23f" strokeWidth={2} />} />)}
      {item(
        3,
        <g {...O} strokeWidth={2.6}>
          <path d={`M ${h3} ${y + 8} L ${h3} ${y + 60}`} fill="none" />
          <rect x={h3 - 85} y={y + 60} width={170} height={110} rx={22} fill="#fff2a8" />
          <path d={`M ${h3 - 30} ${y + 168} L ${h3 - 50} ${y + 200} L ${h3 - 6} ${y + 168}`} fill="#fff2a8" />
          <T x={h3} y={y + 128} t="JARGON" size={34} c={PAL.navy} />
        </g>,
      )}
      {item(
        4,
        <g {...O} strokeWidth={2.6}>
          <path d={`M ${h4} ${y + 8} L ${h4} ${y + 50}`} fill="none" />
          <path d={`M ${h4 - 30} ${y + 140} L ${h4 - 44} ${y + 220} L ${h4 - 16} ${y + 200} L ${h4} ${y + 226} L ${h4 + 4} ${y + 140} Z`} fill="#e0414f" />
          <circle cx={h4} cy={y + 110} r={62} fill="#ffd23f" />
          <T x={h4} y={y + 104} t="100%" size={32} c={PAL.navy} />
          <T x={h4} y={y + 134} t="SURE" size={24} c={PAL.navy} />
        </g>,
      )}
      {item(5, <Garment x={h5} fill="#2b2d42" collar="#ffffff" extra={<path d={`M ${h5} ${y + 44} L ${h5 - 8} ${y + 120} L ${h5} ${y + 140} L ${h5 + 8} ${y + 120} Z`} fill="#e0414f" strokeWidth={2} />} />)}
    </L>
  );
};
/** A small card on the wall (the request under a magnifier / the "certificate of truth" with a cross). */
export const WallCard: React.FC<{ readonly x: number; readonly y: number; readonly lines: readonly string[]; readonly p: number; readonly cross?: boolean; readonly lens?: boolean; readonly fill?: string }> = ({ x, y, lines, p, cross, lens, fill = "#fffaf0" }) => {
  if (p <= 0.01) return null;
  const w = Math.max(...lines.map((l) => l.length)) * 34 * 0.66 + 70;
  const h = lines.length * 46 + 44;
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.5)}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={fill} {...O} strokeWidth={2.8} />
        {lines.map((l, i) => (
          <T key={l} x={0} y={-h / 2 + 56 + i * 46} t={l} size={34} c={PAL.navy} />
        ))}
        {cross && <path d={`M ${-w / 2 + 20} ${-h / 2 + 14} L ${w / 2 - 20} ${h / 2 - 14} M ${w / 2 - 20} ${-h / 2 + 14} L ${-w / 2 + 20} ${h / 2 - 14}`} stroke="#d8342c" strokeWidth={10} strokeLinecap="round" />}
        {lens && (
          <g {...O} strokeWidth={3}>
            <circle cx={w / 2 - 10} cy={-h / 2 + 10} r={44} fill="#cfeeff" fillOpacity={0.6} />
            <path d={`M ${w / 2 + 22} ${-h / 2 + 42} L ${w / 2 + 64} ${-h / 2 + 84}`} strokeWidth={12} stroke="#7a4a2e" />
          </g>
        )}
      </g>
    </L>
  );
};

// ================================================================== RECAP (2400)
export const RECAP = {
  ethanX: 700,
  icons: [
    { x: 330, y: 520, t: "GIFT", c: "#ff6b9a" },
    { x: 400, y: 300, t: "$400", c: "#ffc46b" },
    { x: 700, y: 135, t: "TINY YES", c: "#ffa26b" },
    { x: 1000, y: 300, t: "REPEAT", c: "#ff8c8c" },
    { x: 1070, y: 520, t: "UNIFORM", c: "#f07bb4" },
  ] as const,
  crowd: [230, 1060, 1230] as const, // clear of the line card's neon
  card: { x: 1600, y: 420, w: 340, h: 260 }, // the Asch line card (gateway)
} as const;
const recapNeon = [rectProp("recap-card", RECAP.card.x - RECAP.card.w / 2 - 24, RECAP.card.y - RECAP.card.h / 2 - 24, RECAP.card.w + 48, RECAP.card.h + 48, 20, NEO.gold)];
export const RecapBack: React.FC = () => (
  <g>
    <L kind="bg">
      <Floor w={2400} wall="#e3f6f1" floor="#a8c8e8" />
      <Glow x={700} y={400} r={600} o={0.3} c="#ffffff" />
    </L>
    <NeonGroup props={recapNeon} />
  </g>
);
/** The five resisted levels as round badges with a ✓; `p[i]` shows badge i, `o` fades them all. */
export const RecapIcons: React.FC<{ readonly p: readonly number[]; readonly o: number }> = ({ p, o }) => (
  <L kind="overlay">
    {RECAP.icons.map((ic, i) =>
      p[i] > 0.01 ? (
        <g key={ic.t} transform={`translate(${ic.x} ${ic.y}) scale(${Math.min(1.08, p[i])})`} opacity={Math.min(1, p[i] * 1.5) * o}>
          <circle r={62} fill={ic.c} {...O} strokeWidth={2.8} />
          <T x={0} y={10} t={ic.t} size={ic.t.length > 5 ? 22 : 28} c={PAL.navy} />
          <circle cx={44} cy={-44} r={20} fill="#4fc3b0" {...O} strokeWidth={2.2} />
          <path d="M 35 -44 L 42 -36 L 54 -52" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
        </g>
      ) : null,
    )}
  </L>
);
/** The Asch card: a reference line and three comparison lines (A short, B long, C = the reference). Centre (x, y). */
export const LineCard: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly year?: boolean }> = ({ x, y, w, h, year }) => {
  const x0 = x - w / 2;
  const y0 = y - h / 2;
  const base = y0 + h - 50;
  return (
    <L kind="props">
      <rect x={x0} y={y0} width={w} height={h} rx={12} fill="#fff7e0" {...O} strokeWidth={2.8} />
      {year && <T x={x} y={y0 + 40} t="1951" size={30} c="#a86b42" />}
      <path d={`M ${x0 + 40} ${base} L ${x0 + 40} ${base - 120}`} stroke={INK} strokeWidth={8} />
      <path d={`M ${x0 + 70} ${y0 + 54} L ${x0 + 70} ${base + 10}`} stroke="#c6c6c6" strokeWidth={3} strokeDasharray="6 6" />
      {[
        [x0 + w * 0.45, 70, "A"],
        [x0 + w * 0.65, 170, "B"],
        [x0 + w * 0.85, 120, "C"],
      ].map(([lx, len, lab]) => (
        <g key={lab as string}>
          <path d={`M ${lx} ${base} L ${lx} ${base - (len as number)}`} stroke={INK} strokeWidth={8} />
          <T x={lx as number} y={base + 36} t={lab as string} size={28} c={PAL.navy} />
        </g>
      ))}
    </L>
  );
};
export const RECAP_GATE = { x: RECAP.card.x - RECAP.card.w / 2, y: RECAP.card.y - RECAP.card.h / 2, w: RECAP.card.w, h: RECAP.card.h } as const;

// ================================================================== ASCH 1951 (2400)
export const ASCH = {
  w: 2400,
  seats: [360, 500, 640, 780, 920, 1060, 1200, 1340] as const, // seat 7 (last) = the real participant
  seatS: 1.3,
  frame: { x: 850, y: 200, w: 400, h: 225 }, // Flow s28 (+ clip)
  easel: { x: 1610, y: 445, w: 320, h: 240 },
  aschX: 1930,
  cam: 1170, // table and Asch both ≥ 60 px inside
} as const;
const aschNeon = [
  rectProp("asch-frame", ASCH.frame.x - ASCH.frame.w / 2 - 24, ASCH.frame.y - ASCH.frame.h / 2 - 24, ASCH.frame.w + 48, ASCH.frame.h + 48, 20, NEO.cyan),
  rectProp("asch-card", ASCH.easel.x - ASCH.easel.w / 2 - 24, ASCH.easel.y - ASCH.easel.h / 2 - 24, ASCH.easel.w + 48, ASCH.easel.h + 48, 20, NEO.gold),
];
export const AschBack: React.FC = () => {
  const { easel: e } = ASCH;
  return (
    <g>
      <L kind="bg">
        <Floor w={ASCH.w} wall="#fff0e0" floor="#c9a17a" />
      </L>
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          <path d={`M ${e.x - 100} ${FEET} L ${e.x - 40} ${e.y + e.h / 2} M ${e.x + 100} ${FEET} L ${e.x + 40} ${e.y + e.h / 2} M ${e.x} ${FEET} L ${e.x} ${e.y + e.h / 2}`} stroke="#a86b42" strokeWidth={12} fill="none" />
        </g>
      </L>
      <LineCard x={e.x} y={e.y} w={e.w} h={e.h} />
      <NeonGroup props={aschNeon} />
    </g>
  );
};
/** The long table in front of the seated row (hides their legs). */
export const AschTable: React.FC = () => {
  const x0 = ASCH.seats[0] - 82; // ≥ 60 px inside at the room camera
  const x1 = ASCH.seats[ASCH.seats.length - 1] + 82;
  const top = FEET - 175;
  return (
    <L kind="props">
      <g {...O} strokeWidth={2.8}>
        <rect x={x0} y={top} width={x1 - x0} height={24} rx={6} fill="#c98b5c" />
        <rect x={x0 + 10} y={top + 24} width={x1 - x0 - 20} height={FEET - top - 50} fill="#a86b42" />
      </g>
    </L>
  );
};
