// Story 16 (Bed) — Parts 10–12 pieces (Claude, 2026-12-02).
//  CURVE world (7400, Part 10): SENSORS (wrist monitor + climate sensor; no word for insomnia) · CURVE (a night of falling
//  air temperature: asleep as it cools, waking at the pre-dawn trough; modern rooms flatten it) · HQ (the bed as a
//  headquarters: phone, email, TV, snacks, worries → the floor mat refuses; DOWN MEANS OFF) · CTA (like + subscribe; the
//  road ahead: Night 1 → Week 1 → Week 3 → Month 3, with a brain marker = gateway into Part 11).
//  MEND world (5600, Part 11): BRAIN (the night watch stands down) · REBOUND (slow-wave rebound, the fog wiped off) · BODY
//  (tissue adapts; weight spread on the broad flat surfaces; turns every 30–40 min; a wall clock = gateway into Part 12).
//  RISE world (7600, Part 12): KITCHEN (Week 6: no rusted hinge) · WHY (decompression + proprioception) · HEIGHTS (bed at
//  waist height, 18-inch chairs, years without reaching the floor) · RISE (down to the ground every night, up from zero).
import React from "react";
import { INK, O, PAL } from "./cast";
import { T } from "./common";
import { clamp01, lerp } from "./kit";
import { NEO, NeonGroup, NeonProp, circleProp, rectProp } from "./neon";
import { Floor, Wall } from "./places";
import { L } from "./qa";

type Kids = { readonly children?: React.ReactNode };
const BG: React.FC<Kids> = ({ children }) => <L kind="bg">{children}</L>;
const SKIN = "#ffd9c0";
const panels = (list: readonly { readonly x: number; readonly w: number; readonly fill: string }[]) => (
  <g {...O} strokeWidth={2.8}>
    {list.map((p) => (
      <rect key={p.x} x={p.x - p.w / 2} y={140} width={p.w} height={700} rx={24} fill={p.fill} />
    ))}
  </g>
);
/** pop-in wrapper */
const Pop: React.FC<Kids & { readonly x: number; readonly y: number; readonly p: number; readonly s?: number }> = ({ x, y, p, s = 1, children }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={3}>
      {children}
    </g>
  );

// ================================================================== CURVE world (Part 10)
export const CURVE_W = 7400;
export const CRV = { sensors: 900, curve: 2700, hq: 4600, cta: 6500 } as const;
const CURVE_NEON: readonly NeonProp[] = [
  rectProp("sensors10", CRV.sensors - 700, 140, 1400, 700, 24, NEO.blue, 3.6),
  rectProp("curve10", CRV.curve - 860, 140, 1720, 700, 24, NEO.purple, 3.6),
  rectProp("hq10", CRV.hq - 800, 140, 1600, 700, 24, NEO.orange, 3.6),
  rectProp("cta10", CRV.cta - 760, 140, 1520, 700, 24, NEO.pink, 3.6),
];
export const CurveWorld: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={CURVE_W + 160} c="#f3efe4" />
      <Floor x={-80} w={CURVE_W + 160} c="#d6c9b0" />
      {panels([
        { x: CRV.sensors, w: 1400, fill: "#ffffff" },
        { x: CRV.curve, w: 1720, fill: "#1f2a4d" },
        { x: CRV.hq, w: 1600, fill: "#fff6ec" },
        { x: CRV.cta, w: 1520, fill: "#ffffff" },
      ])}
      <NeonGroup props={CURVE_NEON} />
    </BG>
    {children}
  </g>
);
export const WristBand: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly now: number }> = ({ x, y, p, now }) => (
  <Pop x={x} y={y} p={p}>
    <rect x={-40} y={-120} width={80} height={240} rx={34} fill="#3a3f55" />
    <rect x={-70} y={-60} width={140} height={120} rx={24} fill="#2a2f40" />
    <path d={`M -50 0 L -24 0 L -12 ${-30 * Math.abs(Math.sin(now * 3))} L 4 26 L 16 0 L 50 0`} fill="none" stroke="#7cf2c3" strokeWidth={5} />
  </Pop>
);
export const ClimateSensor: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) => (
  <Pop x={x} y={y} p={p}>
    <rect x={-80} y={-110} width={160} height={220} rx={18} fill="#eef1f7" />
    <circle cx={0} cy={-40} r={40} fill="#ffffff" />
    <path d="M 0 -40 L 24 -60" strokeWidth={6} />
    {[20, 50, 80].map((dy) => (
      <path key={dy} d={`M -50 ${dy} L 50 ${dy}`} stroke="#9aa3ad" strokeWidth={6} />
    ))}
  </Pop>
);

/** The night's air-temperature curve (dusk → dawn). k 0–1 along x; returns the y. */
export const CHART = { x0: CRV.curve - 640, x1: CRV.curve + 640, top: 300, bot: 640 } as const;
export const curveY = (k: number) => {
  // falls through the night, trough at k ≈ 0.85 (just before dawn), slight rise after
  const fall = k < 0.85 ? 1 - Math.pow(k / 0.85, 0.8) : (k - 0.85) * 1.2;
  return lerp(CHART.bot, CHART.top, 0.12 + 0.82 * clamp01(fall));
};
export const NightCurve: React.FC<{ readonly p: number; readonly sleep: number; readonly flat: number }> = ({ p, sleep, flat }) => {
  const X = (k: number) => lerp(CHART.x0, CHART.x1, k);
  const n = 40;
  const pts = Array.from({ length: Math.max(2, Math.round(n * clamp01(p)) + 1) }, (_, i) => `${X(i / n)} ${curveY(i / n)}`);
  const band = Array.from({ length: n + 1 }, (_, i) => i / n).filter((k) => k >= 0.12 && k <= 0.86);
  return (
    <g>
      <path d={`M ${CHART.x0} ${CHART.top - 20} L ${CHART.x0} ${CHART.bot + 20} L ${CHART.x1} ${CHART.bot + 20}`} fill="none" stroke="#c9d6ff" strokeWidth={4} />
      <T x={CHART.x0 - 20} y={CHART.top + 6} t="WARM" size={24} c="#ffb48a" anchor="end" />
      <T x={CHART.x0 - 20} y={CHART.bot + 6} t="COOL" size={24} c="#7fd1ff" anchor="end" />
      <T x={CHART.x0} y={CHART.bot + 70} t="DUSK" size={26} c="#c9d6ff" />
      <T x={CHART.x1} y={CHART.bot + 70} t="DAWN" size={26} c="#c9d6ff" />
      {sleep > 0.01 && <path d={`M ${band.map((k) => `${X(k)} ${curveY(k) + 26}`).join(" L ")} L ${band.slice().reverse().map((k) => `${X(k)} ${curveY(k) + 60}`).join(" L ")} Z`} fill="#7c8cff" opacity={0.45 * sleep} stroke="none" />}
      <path d={`M ${pts.join(" L ")}`} fill="none" stroke="#ffd23f" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={1 - 0.6 * flat} />
      {flat > 0.01 && <path d={`M ${CHART.x0} ${lerp(CHART.bot, CHART.top, 0.6)} L ${lerp(CHART.x0, CHART.x1, clamp01(flat))} ${lerp(CHART.bot, CHART.top, 0.6)}`} stroke="#ff6b3d" strokeWidth={10} strokeLinecap="round" />}
    </g>
  );
};
export const chartX = (k: number) => lerp(CHART.x0, CHART.x1, k);

/** HQ icons. */
export const PhoneIcon: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) => (
  <Pop x={x} y={y} p={p}>
    <rect x={-34} y={-60} width={68} height={120} rx={12} fill="#2a2f40" />
    <rect x={-26} y={-48} width={52} height={92} rx={6} fill="#9fe3ff" />
  </Pop>
);
export const MailIcon: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) => (
  <Pop x={x} y={y} p={p}>
    <rect x={-60} y={-40} width={120} height={80} rx={8} fill="#ffffff" />
    <path d="M -60 -40 L 0 6 L 60 -40" fill="none" />
  </Pop>
);
export const TvIcon: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) => (
  <Pop x={x} y={y} p={p}>
    <rect x={-70} y={-50} width={140} height={90} rx={10} fill="#2a2f40" />
    <path d="M -14 -16 L 20 0 L -14 16 Z" fill="#ffffff" />
    <path d="M -30 56 L 30 56" strokeWidth={8} />
  </Pop>
);
export const SnackIcon: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) => (
  <Pop x={x} y={y} p={p}>
    <path d="M -46 -60 L 46 -60 L 54 60 L -54 60 Z" fill="#ffb03a" />
    <path d="M -46 -60 L -40 -70 L 40 -70 L 46 -60" fill="#ffd23f" />
    <circle cx={0} cy={4} r={22} fill="#e0601f" />
  </Pop>
);
export const SimpleBed: React.FC<{ readonly x: number; readonly floor: number; readonly w?: number }> = ({ x, floor, w = 640 }) => (
  <g {...O} strokeWidth={2.8}>
    <rect x={x - w / 2} y={floor - 280} width={44} height={280} rx={10} fill="#9a6b4f" />
    <rect x={x - w / 2} y={floor - 120} width={w} height={70} rx={12} fill="#b07c5a" />
    <rect x={x - w / 2 + 20} y={floor - 200} width={w - 30} height={84} rx={26} fill="#f7f0ff" />
    <rect x={x - w / 2 + 50} y={floor - 236} width={130} height={46} rx={20} fill="#ffffff" />
  </g>
);
/** like + subscribe buttons. */
export const LikeSub: React.FC<{ readonly x: number; readonly y: number; readonly like: number; readonly sub: number }> = ({ x, y, like, sub }) => (
  <g>
    <Pop x={x - 260} y={y} p={like}>
      <rect x={-110} y={-60} width={220} height={120} rx={60} fill="#ffffff" />
      <path d="M -50 30 L -50 -14 L -24 -14 L -6 -50 Q 10 -54 10 -36 L 6 -14 L 46 -14 Q 60 -10 54 6 L 44 30 Z" fill="#3d58c9" />
    </Pop>
    <Pop x={x + 140} y={y} p={sub}>
      <rect x={-200} y={-60} width={400} height={120} rx={22} fill="#e0301e" />
      <T x={0} y={14} t="SUBSCRIBE" size={44} c="#ffffff" />
    </Pop>
  </g>
);
/** The road ahead: markers along a line; `lit` = how many are highlighted. */
export const ROAD = { x0: CRV.cta - 600, x1: CRV.cta + 600, y: 640 } as const;
export const ROAD_MARKS = [
  { k: 0, t: "NIGHT 1" },
  { k: 0.3, t: "WEEK 1" },
  { k: 0.65, t: "WEEK 3" },
  { k: 1, t: "MONTH 3" },
] as const;
export const Road: React.FC<{ readonly p: number; readonly lit: number }> = ({ p, lit }) =>
  p <= 0.01 ? null : (
    <g opacity={clamp01(p * 1.6)} {...O} strokeWidth={3}>
      <path d={`M ${ROAD.x0} ${ROAD.y} L ${ROAD.x1} ${ROAD.y}`} strokeWidth={10} stroke="#c9ccd6" />
      <path d={`M ${lerp(ROAD.x0, ROAD.x1, 0.65)} ${ROAD.y} L ${ROAD.x1} ${ROAD.y}`} strokeWidth={10} stroke="#7cc68a" opacity={clamp01(lit - 2)} />
      {ROAD_MARKS.map((m, i) => (
        <g key={m.t}>
          <circle cx={lerp(ROAD.x0, ROAD.x1, m.k)} cy={ROAD.y} r={20} fill={i < 2 ? "#e0601f" : lit > i ? "#2f8f4e" : "#ffffff"} />
          <T x={lerp(ROAD.x0, ROAD.x1, m.k)} y={ROAD.y + 60} t={m.t} size={28} c={PAL.navy} />
        </g>
      ))}
    </g>
  );

// ================================================================== MEND world (Part 11)
export const MEND_W = 5600;
export const MND = { brain: 900, rebound: 2700, body: 4600 } as const;
const MEND_NEON: readonly NeonProp[] = [
  circleProp("brain-ring11", MND.brain - 160, 480, 250, NEO.purple, 3.6),
  rectProp("rebound11", MND.rebound - 760, 140, 1520, 700, 24, NEO.blue, 3.6),
  rectProp("body11", MND.body - 760, 140, 1520, 700, 24, NEO.orange, 3.6),
];
export const WALLCLOCK11 = { x: MND.body + 600, y: 250, r: 56 } as const;
export const MendWorld: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={MEND_W + 160} c="#ece9fb" />
      <Floor x={-80} w={MEND_W + 160} c="#cfc7e6" />
      {panels([
        { x: MND.brain, w: 1400, fill: "#ffffff" },
        { x: MND.rebound, w: 1520, fill: "#f4f8ff" },
        { x: MND.body, w: 1520, fill: "#fff8ee" },
      ])}
      <circle cx={MND.brain - 160} cy={480} r={250} fill="#f7f4ff" stroke={INK} strokeWidth={2.6} />
      <g {...O} strokeWidth={3}>
        <circle cx={WALLCLOCK11.x} cy={WALLCLOCK11.y} r={WALLCLOCK11.r} fill="#ffffff" />
        <path d={`M ${WALLCLOCK11.x} ${WALLCLOCK11.y} L ${WALLCLOCK11.x} ${WALLCLOCK11.y - 38} M ${WALLCLOCK11.x} ${WALLCLOCK11.y} L ${WALLCLOCK11.x + 26} ${WALLCLOCK11.y + 10}`} strokeWidth={6} />
      </g>
      <NeonGroup props={MEND_NEON} />
    </BG>
    {children}
  </g>
);
/** A battery icon draining to `level` 0–1. */
export const Battery: React.FC<{ readonly x: number; readonly y: number; readonly level: number; readonly p: number }> = ({ x, y, level, p }) => (
  <Pop x={x} y={y} p={p}>
    <rect x={-70} y={-36} width={140} height={72} rx={12} fill="#ffffff" />
    <rect x={70} y={-14} width={12} height={28} rx={4} fill={INK} />
    <rect x={-62} y={-28} width={124 * clamp01(level)} height={56} rx={8} fill={level > 0.4 ? "#7cc68a" : "#e0601f"} stroke="none" />
  </Pop>
);
/** A pressure gauge 0–1. */
export const Gauge: React.FC<{ readonly x: number; readonly y: number; readonly v: number; readonly p: number }> = ({ x, y, v, p }) => (
  <Pop x={x} y={y} p={p}>
    <path d="M -80 20 A 80 80 0 0 1 80 20" fill="#ffffff" strokeWidth={4} />
    <path d="M -60 20 A 60 60 0 0 1 60 20" fill="none" stroke="#ffd2a8" strokeWidth={14} />
    <path d={`M 0 20 L ${-70 * Math.cos(Math.PI * clamp01(v))} ${20 - 70 * Math.sin(Math.PI * clamp01(v))}`} strokeWidth={7} stroke="#e0301e" />
    <circle cx={0} cy={20} r={10} fill={INK} />
  </Pop>
);
/** A foggy windshield wiped clear (`wipe` 0–1). */
export const Windshield: React.FC<{ readonly x: number; readonly y: number; readonly wipe: number; readonly p: number }> = ({ x, y, wipe, p }) => (
  <Pop x={x} y={y} p={p}>
    <path d="M -230 90 L -180 -90 Q 0 -120 180 -90 L 230 90 Z" fill="#bfe3f5" />
    <path d="M -230 90 L -180 -90 Q 0 -120 180 -90 L 230 90 Z" fill="#e9eef5" opacity={0.92 * (1 - clamp01(wipe))} stroke="none" />
    <g transform={`rotate(${-70 + 140 * clamp01(wipe)} 0 90)`}>
      <path d="M 0 90 L 0 -80" strokeWidth={8} />
    </g>
  </Pop>
);
/** A ceramic vase with a crack (fragile — the wrong model). */
export const Vase: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) => (
  <Pop x={x} y={y} p={p}>
    <path d="M -30 -100 L 30 -100 L 24 -70 Q 80 -20 50 60 Q 0 90 -50 60 Q -80 -20 -24 -70 Z" fill="#9fd8e6" />
    <path d="M 10 -60 L -4 -20 L 14 10 L -6 50" fill="none" strokeWidth={4} />
  </Pop>
);

// ================================================================== RISE world (Part 12)
export const RISE_W = 7600;
export const RIS = { kitchen: 900, why: 2700, heights: 4700, rise: 6650 } as const;
const RISE_NEON: readonly NeonProp[] = [
  rectProp("mirror12", RIS.kitchen + 260, 220, 300, 400, 20, NEO.blue, 3.6),
  rectProp("why12", RIS.why - 760, 140, 1520, 700, 24, NEO.purple, 3.6),
  rectProp("heights12", RIS.heights - 900, 140, 1800, 700, 24, NEO.orange, 3.6),
  rectProp("rise12", RIS.rise - 800, 140, 1600, 700, 24, NEO.green, 3.6),
];
export const RiseWorld: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      {/* kitchen */}
      <Wall x={-80} w={RIS.kitchen + 980} c="#fff3df" />
      <Floor x={-80} w={RIS.kitchen + 980} c="#d9c3a2" />
      <g {...O} strokeWidth={2.8}>
        <rect x={RIS.kitchen - 700} y={620} width={760} height={40} rx={8} fill="#c79a6b" />
        <rect x={RIS.kitchen - 690} y={660} width={740} height={245} fill="#e8d6bd" />
        <rect x={RIS.kitchen + 260} y={220} width={300} height={400} rx={20} fill="#dff3fb" />
      </g>
      <Wall x={RIS.kitchen + 900} w={RISE_W - RIS.kitchen - 820} c="#eef3ec" />
      <Floor x={RIS.kitchen + 900} w={RISE_W - RIS.kitchen - 820} c="#c8d6c4" />
      {panels([
        { x: RIS.why, w: 1520, fill: "#ffffff" },
        { x: RIS.heights, w: 1800, fill: "#fffaf0" },
        { x: RIS.rise, w: 1600, fill: "#f4fff6" },
      ])}
      <NeonGroup props={RISE_NEON} />
    </BG>
    {children}
  </g>
);
export const CoffeeMaker: React.FC<{ readonly x: number; readonly y: number; readonly now: number }> = ({ x, y, now }) => (
  <g transform={`translate(${x} ${y})`} {...O} strokeWidth={3}>
    <rect x={-70} y={-220} width={140} height={220} rx={14} fill="#3a3f55" />
    <rect x={-50} y={-90} width={100} height={70} rx={10} fill="#ffffff" />
    <path d={`M -10 -110 q -10 -20 0 -40 M 14 -110 q -10 -20 0 -40`} fill="none" stroke="#c9ccd6" strokeWidth={4} opacity={0.5 + 0.5 * Math.sin(now * 3)} />
  </g>
);
/** A rusted hinge (crossed out by the act). */
export const Hinge: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) => (
  <Pop x={x} y={y} p={p}>
    <rect x={-70} y={-50} width={60} height={100} rx={8} fill="#b0704a" />
    <rect x={10} y={-50} width={60} height={100} rx={8} fill="#b0704a" />
    <rect x={-12} y={-56} width={24} height={112} rx={10} fill="#8a4f2e" />
    {[-30, 0, 30].map((dy) => (
      <circle key={dy} cx={-40} cy={dy} r={6} fill="#6b3a20" stroke="none" />
    ))}
  </Pop>
);
/** A plain side-view pose figure from joint points (head, neck, hip, knee, foot, + one arm): a capsule stick figure. */
export type Pose = { readonly head: readonly [number, number]; readonly hip: readonly [number, number]; readonly knee: readonly [number, number]; readonly foot: readonly [number, number]; readonly hand: readonly [number, number] };
export const PoseFig: React.FC<{ readonly x: number; readonly y: number; readonly pose: Pose; readonly s?: number; readonly c?: string }> = ({ x, y, pose, s = 1, c = "#6f7fd0" }) => {
  const seg = (a: readonly [number, number], b: readonly [number, number], w: number, col: string) => (
    <g>
      <path d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} stroke={INK} strokeWidth={w + 6} strokeLinecap="round" />
      <path d={`M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`} stroke={col} strokeWidth={w} strokeLinecap="round" />
    </g>
  );
  const sh: readonly [number, number] = [lerp(pose.hip[0], pose.head[0], 0.8), lerp(pose.hip[1], pose.head[1], 0.8)];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {seg(pose.hip, pose.knee, 34, PAL.navy)}
      {seg(pose.knee, pose.foot, 30, PAL.navy)}
      {seg(pose.hip, sh, 46, c)}
      {seg(sh, pose.hand, 22, c)}
      <circle cx={pose.head[0]} cy={pose.head[1]} r={40} fill={SKIN} stroke={INK} strokeWidth={3} />
    </g>
  );
};
/** Poses for the floor rise: lying → kneel → deep squat → standing (feet at y 0). */
export const POSES: Record<"lie" | "kneel" | "squat" | "stand", Pose> = {
  lie: { head: [-200, -40], hip: [40, -36], knee: [160, -60], foot: [260, -18], hand: [-60, -10] },
  kneel: { head: [10, -330], hip: [0, -170], knee: [90, -30], foot: [-60, -14], hand: [80, -120] },
  squat: { head: [60, -280], hip: [-40, -110], knee: [70, -150], foot: [30, -10], hand: [140, -180] },
  stand: { head: [0, -420], hip: [0, -210], knee: [6, -110], foot: [0, -10], hand: [24, -200] },
};
export const lerpPose = (a: Pose, b: Pose, k: number): Pose => {
  const m = (p: readonly [number, number], q: readonly [number, number]): readonly [number, number] => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
  return { head: m(a.head, b.head), hip: m(a.hip, b.hip), knee: m(a.knee, b.knee), foot: m(a.foot, b.foot), hand: m(a.hand, b.hand) };
};
/** A height ruler with tick labels (inches) from the floor y up. */
export const Ruler: React.FC<{ readonly x: number; readonly floor: number; readonly pxPerIn: number; readonly marks: readonly number[]; readonly p: number }> = ({ x, floor, pxPerIn, marks, p }) =>
  p <= 0.01 ? null : (
    <g opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.6}>
      <rect x={x - 18} y={floor - 32 * pxPerIn} width={36} height={32 * pxPerIn} fill="#ffe08a" />
      {marks.map((m) => (
        <g key={m}>
          <path d={`M ${x - 18} ${floor - m * pxPerIn} L ${x + 30} ${floor - m * pxPerIn}`} strokeWidth={4} />
          <T x={x + 40} y={floor - m * pxPerIn + 10} t={`${m} IN`} size={30} c={PAL.navy} anchor="start" />
        </g>
      ))}
    </g>
  );
export const CarSeat: React.FC<{ readonly x: number; readonly floor: number }> = ({ x, floor }) => (
  <g {...O} strokeWidth={2.6}>
    <path d={`M ${x - 60} ${floor - 150} Q ${x - 70} ${floor - 330} ${x - 30} ${floor - 340} L ${x - 10} ${floor - 170} L ${x + 70} ${floor - 170} Q ${x + 80} ${floor - 140} ${x + 60} ${floor - 120} L ${x - 60} ${floor - 120} Z`} fill="#3a3f55" />
    <rect x={x - 70} y={floor - 120} width={150} height={120} rx={10} fill="#5a5f73" />
  </g>
);
export const Sofa: React.FC<{ readonly x: number; readonly floor: number }> = ({ x, floor }) => (
  <g {...O} strokeWidth={2.6}>
    <rect x={x - 130} y={floor - 240} width={260} height={110} rx={30} fill="#e07a5f" />
    <rect x={x - 150} y={floor - 150} width={300} height={110} rx={24} fill="#e9967f" />
    <rect x={x - 140} y={floor - 40} width={20} height={40} fill="#7a5236" />
    <rect x={x + 120} y={floor - 40} width={20} height={40} fill="#7a5236" />
  </g>
);
