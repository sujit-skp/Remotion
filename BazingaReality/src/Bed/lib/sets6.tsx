// Story 16 (Bed) — Part 6 pieces (Claude, 2026-12-02).
//  SHOWROOM world (3840): a bright mattress store (plush bed, spotlights, 90-second stopwatch) | the same bed at night
//  (moon window, 7-hour clock) · MECHANICS wall (7000): WEIGHT station (heavy pelvis + ribcage, light waist + legs) ·
//  HAMMOCK station (hips plunge in soft foam) · POSITIONS station (back / stomach / side cards) · NIGHT station (chair
//  slouch, REM switch, the 7-hour hang, the thick pillow = gateway) · PILLOW world (3840): commuters with heads forward |
//  the bed with a 4-inch pillow (chin tucked).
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

// ================================================================== a side-view "capsule" body (diagrams)
/** Points of a lying body seen from the side, head LEFT, lying on its back on a surface at y = 0 (body above it):
 *  shoulder, chest, waist, pelvis, knee, foot. `drop` sinks the pelvis (px), `prop` lifts the chest, `float` lifts
 *  the waist + legs. */
export const bodyPts = (drop = 0, prop = 0, float = 0) =>
  [
    [-250, -58 - prop],
    [-130, -60 - prop * 0.8],
    [-10, -52 - float * 0.6],
    [90, -54 + drop],
    [290, -60 - float],
    [470, -48 - float * 0.8],
  ] as const;
const poly = (pts: readonly (readonly [number, number])[]) => {
  // smooth path through the points (Catmull-Rom → Bézier)
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    d += ` C ${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
  }
  return d;
};
/** The capsule body + head + spine (orange) through `pts`; `spine` 0–1 shows the spine; `bad` 0–1 turns it red. */
export const CapsuleBody: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly pts: readonly (readonly [number, number])[]; readonly spine?: number; readonly bad?: number; readonly c?: string; readonly headLift?: number }> = ({
  x,
  y,
  s = 1,
  pts,
  spine = 0,
  bad = 0,
  c = "#9fb4f0",
  headLift = 0,
}) => {
  const d = poly(pts);
  const sp = poly(pts.slice(0, 4));
  const [hx, hy] = pts[0];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={d} fill="none" stroke={INK} strokeWidth={100} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={c} strokeWidth={94} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={hx - 92} cy={hy - 6 - headLift} r={56} fill={SKIN} stroke={INK} strokeWidth={3} />
      <path d={`M ${hx - 40} ${hy - 4 - headLift * 0.6} L ${hx + 10} ${hy}`} stroke={INK} strokeWidth={34} strokeLinecap="round" />
      <path d={`M ${hx - 40} ${hy - 4 - headLift * 0.6} L ${hx + 10} ${hy}`} stroke={SKIN} strokeWidth={28} strokeLinecap="round" />
      {spine > 0.01 && (
        <g opacity={clamp01(spine)}>
          <path d={sp} fill="none" stroke={bad > 0.5 ? "#e0301e" : "#f28c28"} strokeWidth={12} strokeLinecap="round" strokeDasharray="4 18" />
          <path d={sp} fill="none" stroke={bad > 0.5 ? "#e0301e" : "#f28c28"} strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** A mattress block whose top dips by `dip` px under x = dipX (soft foam / sagging springs). */
export const SoftMattress: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h?: number; readonly dip: number; readonly dipX?: number; readonly c?: string }> = ({ x, y, w, h = 120, dip, dipX = 0, c = "#f7f0ff" }) => {
  const l = x - w / 2;
  const r = x + w / 2;
  const cx = x + dipX;
  return (
    <path
      d={`M ${l} ${y + 30} Q ${l} ${y} ${l + 30} ${y} L ${cx - 260} ${y} Q ${cx - 120} ${y} ${cx} ${y + dip} Q ${cx + 120} ${y} ${cx + 260} ${y} L ${r - 30} ${y} Q ${r} ${y} ${r} ${y + 30} L ${r} ${y + h} L ${l} ${y + h} Z`}
      fill={c}
      stroke={INK}
      strokeWidth={3}
    />
  );
};

/** A kettlebell weight icon with a label underneath. */
export const Weight: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly p: number; readonly t: string }> = ({ x, y, s = 1, p, t }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={3}>
      <path d="M -30 -66 Q 0 -100 30 -66" fill="none" strokeWidth={12} />
      <path d="M -30 -66 Q 0 -100 30 -66" fill="none" stroke="#5a5f73" strokeWidth={7} />
      <path d="M -56 -30 Q -60 -66 0 -66 Q 60 -66 56 -30 Q 66 30 0 34 Q -66 30 -56 -30 Z" fill="#5a5f73" />
      <T x={0} y={10} t={t} size={26} c="#ffffff" />
    </g>
  );
/** A feather (light). */
export const Feather: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly rot?: number }> = ({ x, y, p, rot = -30 }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.4}>
      <path d="M 0 -60 Q 34 -20 6 50 Q -30 -10 0 -60 Z" fill="#e6f4ff" />
      <path d="M 0 -50 L 4 64" strokeWidth={3} />
    </g>
  );

/** A hammock between two posts (icon). */
export const Hammock: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={3}>
      <path d="M -150 -90 L -150 70 M 150 -90 L 150 70" strokeWidth={12} stroke="#7a5236" />
      <path d="M -150 -60 Q 0 90 150 -60" fill="none" stroke="#e0601f" strokeWidth={10} />
      <path d="M -150 -60 Q 0 60 150 -60" fill="none" stroke="#f2a65a" strokeWidth={6} />
    </g>
  );

// ================================================================== SHOWROOM world
export const SHOW_W = 3840;
export const SHOW = { store: 960, night: 2880, bedY: 760 } as const;
/** The plush bed: block top at y = bed.top, centred at x. */
export const PLUSH = { w: 700, top: SHOW.bedY - 120 } as const;
const SHOW_NEON: readonly NeonProp[] = [
  rectProp("store-sign", SHOW.store - 260, 150, 520, 110, 20, NEO.pink, 3.6),
  circleProp("moon-window", SHOW.night + 420, 330, 150, NEO.blue, 3.6),
];
export const PlushBed: React.FC<{ readonly x: number; readonly sink?: number }> = ({ x, sink = 0 }) => (
  <g {...O} strokeWidth={2.8}>
    <rect x={x - PLUSH.w / 2 - 30} y={SHOW.bedY - 360} width={60} height={360} rx={12} fill="#b08bd8" />
    <rect x={x - PLUSH.w / 2} y={SHOW.bedY - 40} width={PLUSH.w} height={40} rx={10} fill="#8e6bb8" />
    <SoftMattress x={x} y={PLUSH.top} w={PLUSH.w} h={80} dip={sink} dipX={-40} c="#f7f0ff" />
    <SoftMattress x={x} y={PLUSH.top - 40} w={PLUSH.w - 20} h={44} dip={sink * 0.8} dipX={-40} c="#ffe9f6" />
    <rect x={x - PLUSH.w / 2 + 20} y={PLUSH.top - 92} width={150} height={56} rx={26} fill="#ffffff" />
  </g>
);
export const ShowroomWorld: React.FC<Kids & { readonly night: number }> = ({ children, night }) => (
  <g>
    <BG>
      {/* store (left) */}
      <Wall x={-80} w={SHOW.store * 2 + 80} c="#fff4e0" />
      <Floor x={-80} w={SHOW.store * 2 + 80} c="#e8d6c0" />
      {[-560, -180, 200, 580].map((dx) => (
        <g key={dx}>
          <path d={`M ${SHOW.store + dx - 30} 40 L ${SHOW.store + dx + 30} 40 L ${SHOW.store + dx + 18} 70 L ${SHOW.store + dx - 18} 70 Z`} fill="#5a5f73" {...O} strokeWidth={2.4} />
          <path d={`M ${SHOW.store + dx - 18} 70 L ${SHOW.store + dx - 120} 640 L ${SHOW.store + dx + 120} 640 L ${SHOW.store + dx + 18} 70 Z`} fill="#fff8c4" opacity={0.45} stroke="none" />
        </g>
      ))}
      <g {...O} strokeWidth={2.8}>
        <rect x={SHOW.store - 260} y={150} width={520} height={110} rx={20} fill="#ffffff" />
      </g>
      <T x={SHOW.store} y={222} t="MATTRESS SHOWROOM" size={40} c="#c2185b" />
      {/* bedroom at night (right) */}
      <Wall x={SHOW.store * 2} w={SHOW_W - SHOW.store * 2 + 80} c={night > 0.5 ? "#c9c4e8" : "#ded9f4"} />
      <Floor x={SHOW.store * 2} w={SHOW_W - SHOW.store * 2 + 80} c="#b7a98f" />
      <g {...O} strokeWidth={2.8}>
        <circle cx={SHOW.night + 420} cy={330} r={150} fill="#3a4a8a" />
        <path d={`M ${SHOW.night + 270} 330 L ${SHOW.night + 570} 330 M ${SHOW.night + 420} 180 L ${SHOW.night + 420} 480`} strokeWidth={8} stroke="#ffffff" />
        <circle cx={SHOW.night + 470} cy={270} r={34} fill="#fff3b0" />
        <circle cx={SHOW.night + 486} cy={262} r={30} fill="#3a4a8a" stroke="none" />
      </g>
      <rect x={SHOW.store * 2 - 4} y={-80} width={8} height={1240} fill="#cbbfa8" stroke="none" />
      <NeonGroup props={SHOW_NEON} />
    </BG>
    {children}
  </g>
);

/** A stopwatch / clock face with big text. */
export const Timer: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly t: string; readonly hand: number; readonly c?: string }> = ({ x, y, p, t, hand, c = "#ffffff" }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={3}>
      <rect x={-18} y={-128} width={36} height={26} rx={6} fill="#5a5f73" />
      <circle cx={0} cy={0} r={104} fill={c} />
      <path d={`M 0 0 L ${86 * Math.sin(hand * Math.PI * 2)} ${-86 * Math.cos(hand * Math.PI * 2)}`} strokeWidth={8} />
      <circle cx={0} cy={0} r={10} fill={INK} />
      <T x={0} y={170} t={t} size={40} c={PAL.navy} />
    </g>
  );

// ================================================================== MECHANICS wall
// stations spaced so a held shot (zoom 1.1 → 1745 px of wall) never shows a sliver of the neighbouring board
export const MECH_W = 7200;
export const MECH = { weight: 900, hammock: 2550, pos: 4350, night: 6200, y: 600 } as const;
const MECH_NEON: readonly NeonProp[] = [
  rectProp("weight", MECH.weight - 720, 140, 1440, 700, 24, NEO.orange, 3.6),
  rectProp("hammock", MECH.hammock - 700, 140, 1400, 700, 24, NEO.purple, 3.6),
  rectProp("pos", MECH.pos - 900, 140, 1800, 700, 24, NEO.blue, 3.6),
  rectProp("night", MECH.night - 760, 140, 1520, 700, 24, NEO.pink, 3.6),
];
export const MechWorld: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={MECH_W + 160} c="#eaf1fb" />
      <Floor x={-80} w={MECH_W + 160} c="#cdd8e6" />
      <g {...O} strokeWidth={2.8}>
        <rect x={MECH.weight - 720} y={140} width={1440} height={700} rx={24} fill="#fff8ee" />
        <rect x={MECH.hammock - 700} y={140} width={1400} height={700} rx={24} fill="#f6f0ff" />
        <rect x={MECH.pos - 900} y={140} width={1800} height={700} rx={24} fill="#ffffff" />
        <rect x={MECH.night - 760} y={140} width={1520} height={700} rx={24} fill="#eef0fb" />
      </g>
      <NeonGroup props={MECH_NEON} />
    </BG>
    {children}
  </g>
);
/** One position card on the POSITIONS station (title on top, verdict under it). */
export const POS_CARDS = { back: MECH.pos - 590, stomach: MECH.pos, side: MECH.pos + 590 } as const;
export const PosCard: React.FC<{ readonly x: number; readonly title: string; readonly verdict: string; readonly p: number; readonly v: number; readonly children?: React.ReactNode }> = ({ x, title, verdict, p, v, children }) =>
  p <= 0.01 ? null : (
    <g opacity={clamp01(p * 1.6)}>
      <rect x={x - 270} y={200} width={540} height={580} rx={22} fill="#f4f7ff" {...O} strokeWidth={2.6} />
      <T x={x} y={262} t={title} size={40} c={PAL.navy} />
      {children}
      <T x={x} y={730} t={v > 0.01 ? verdict : ""} size={30} c="#e0301e" o={clamp01(v)} />
    </g>
  );

/** A side-view seated figure on a chair (front view would hide the lean): torso tilts by `lean` degrees. */
export const SlouchChair: React.FC<{ readonly x: number; readonly y: number; readonly lean: number; readonly burn: number; readonly now: number }> = ({ x, y, lean, burn, now }) => (
  <g transform={`translate(${x} ${y})`} {...O} strokeWidth={3}>
    {/* chair, seen from the front */}
    <rect x={-120} y={-260} width={240} height={150} rx={18} fill="#4a4e69" />
    <rect x={-130} y={-110} width={260} height={30} rx={10} fill="#5b6080" />
    <path d="M -110 -80 L -110 0 M 110 -80 L 110 0" strokeWidth={14} stroke="#4a4e69" />
    {/* legs */}
    <path d="M -40 -96 L -46 0 M 40 -96 L 46 0" strokeWidth={22} stroke={PAL.navy} strokeLinecap="round" />
    {/* torso leaning sideways from the hips */}
    <g transform={`translate(0 -96) rotate(${lean})`}>
      <path d="M -62 0 L -56 -190 Q 0 -214 56 -190 L 62 0 Z" fill="#f2994a" />
      <path d="M -56 -180 L -86 -60 M 56 -180 L 86 -60" strokeWidth={18} stroke="#f2994a" strokeLinecap="round" />
      <path d="M 0 -206 L 0 -236" strokeWidth={22} stroke={SKIN} />
      <circle cx={0} cy={-284} r={52} fill={SKIN} />
      <path d="M -50 -300 Q -40 -350 0 -340 Q 44 -350 52 -300 Q 30 -322 0 -318 Q -30 -322 -50 -300 Z" fill="#5a3a26" />
      <circle cx={-18} cy={-284} r={4} fill={INK} />
      <circle cx={18} cy={-284} r={4} fill={INK} />
      {/* the burning side muscle */}
      {burn > 0.01 && <path d="M 58 -170 Q 70 -90 60 -10" fill="none" stroke="#ff6b3d" strokeWidth={14 + 4 * Math.sin(now * 10)} opacity={clamp01(burn)} strokeLinecap="round" />}
    </g>
  </g>
);

/** A wall switch labelled MUSCLES; `off` 0–1 flips it. */
export const MuscleSwitch: React.FC<{ readonly x: number; readonly y: number; readonly off: number; readonly p: number }> = ({ x, y, off, p }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={3}>
      <rect x={-70} y={-110} width={140} height={220} rx={18} fill="#ffffff" />
      <rect x={-34} y={-70} width={68} height={140} rx={12} fill="#d8dde8" />
      <rect x={-28} y={lerp(-64, 4, clamp01(off))} width={56} height={60} rx={10} fill={off > 0.5 ? "#9aa3ad" : "#7cc68a"} />
      <T x={0} y={160} t={off > 0.5 ? "OFF" : "ON"} size={34} c={off > 0.5 ? "#e0301e" : "#2f8f4e"} />
    </g>
  );

/** A fat pillow (the gateway into the PILLOW world). */
export const FatPillow: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly p: number }> = ({ x, y, s = 1, p }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={3}>
      <path d="M -150 -40 Q -170 -90 -110 -96 Q 0 -120 110 -96 Q 170 -90 150 -40 Q 176 20 150 60 Q 0 92 -150 60 Q -176 20 -150 -40 Z" fill="#ffffff" />
      <path d="M -100 -20 Q 0 0 100 -20" fill="none" stroke="#c9d3dd" strokeWidth={4} />
    </g>
  );

// ================================================================== PILLOW world
export const PIL_W = 3840;
export const PIL = { train: 960, bed: 2880 } as const;
const PIL_NEON: readonly NeonProp[] = [
  rectProp("train-windows", PIL.train - 760, 180, 1520, 240, 30, NEO.blue, 3.6),
  rectProp("headboard", PIL.bed - 560, 420, 120, 360, 16, NEO.gold, 3.6),
];
export const PillowWorld: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      {/* train / office (left) */}
      <Wall x={-80} w={PIL.train * 2 + 80} c="#dff1ee" />
      <Floor x={-80} w={PIL.train * 2 + 80} c="#b9cfc9" />
      <g {...O} strokeWidth={2.8}>
        <rect x={PIL.train - 760} y={180} width={1520} height={240} rx={30} fill="#ffffff" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={PIL.train - 730 + i * 370} y={204} width={350} height={192} rx={20} fill="#bfe3f5" />
        ))}
        <rect x={PIL.train - 780} y={700} width={1560} height={40} rx={12} fill="#2f8f8a" />
        <rect x={PIL.train - 780} y={560} width={1560} height={40} rx={12} fill="#3aa39d" opacity={0.0} stroke="none" />
      </g>
      {/* bedroom (right) */}
      <Wall x={PIL.train * 2} w={PIL_W - PIL.train * 2 + 80} c="#f3e6f7" />
      <Floor x={PIL.train * 2} w={PIL_W - PIL.train * 2 + 80} c="#c9b39a" />
      <g {...O} strokeWidth={2.8}>
        <rect x={PIL.bed - 560} y={420} width={120} height={360} rx={16} fill="#9a6b4f" />
        <rect x={PIL.bed - 560} y={680} width={1120} height={100} rx={14} fill="#b07c5a" />
        <rect x={PIL.bed - 540} y={640} width={1080} height={50} rx={18} fill="#f7f0ff" />
      </g>
      <rect x={PIL.train * 2 - 4} y={-80} width={8} height={1240} fill="#b9b0c2" stroke="none" />
      <NeonGroup props={PIL_NEON} />
    </BG>
    {children}
  </g>
);

/** A seated commuter seen from the side (facing right) looking down at a phone; `fwd` 0–1 juts the head forward. */
export const Commuter: React.FC<{ readonly x: number; readonly y?: number; readonly fwd: number; readonly shirt: string; readonly hair: string; readonly neck?: number; readonly now: number }> = ({ x, y = 700, fwd, shirt, hair, neck = 0, now }) => {
  const nx = 10 + 56 * fwd;
  const ny = -330 + 40 * fwd;
  return (
    <g transform={`translate(${x} ${y})`} {...O} strokeWidth={3}>
      {/* legs: thigh forward, shin down to the floor */}
      <path d="M -10 -20 L 120 -20 L 130 180" fill="none" strokeWidth={30} stroke={PAL.navy} strokeLinejoin="round" />
      <path d="M 116 186 L 170 186" strokeWidth={20} stroke="#4a3b33" />
      {/* torso, slightly rounded */}
      <path d={`M -40 -10 Q -50 -170 ${-10 + 20 * fwd} -280 L ${40 + 26 * fwd} -270 Q 40 -150 40 -10 Z`} fill={shirt} />
      {/* neck + head forward */}
      <path d={`M ${12 + 20 * fwd} -272 L ${nx} ${ny + 40}`} strokeWidth={30} stroke={INK} strokeLinecap="round" />
      <path d={`M ${12 + 20 * fwd} -272 L ${nx} ${ny + 40}`} strokeWidth={24} stroke={neck > 0.01 ? "#ff8a5b" : SKIN} strokeLinecap="round" />
      <circle cx={nx + 10} cy={ny} r={50} fill={SKIN} />
      <path d={`M ${nx - 40} ${ny - 16} Q ${nx - 20} ${ny - 64} ${nx + 30} ${ny - 50} Q ${nx + 56} ${ny - 30} ${nx + 50} ${ny - 10} Q ${nx + 10} ${ny - 30} ${nx - 40} ${ny - 16} Z`} fill={hair} />
      <circle cx={nx + 34} cy={ny + 4} r={4} fill={INK} />
      {/* arm to the phone */}
      <path d={`M 20 -240 L 70 -140 L ${120 + 10 * fwd} -200`} fill="none" strokeWidth={20} stroke={shirt} strokeLinejoin="round" />
      <rect x={110 + 10 * fwd} y={-250} width={26} height={46} rx={6} fill="#2a2f40" transform={`rotate(-20 ${123 + 10 * fwd} -227)`} />
      <rect x={114 + 10 * fwd} y={-246} width={18} height={36} rx={4} fill="#9fe3ff" opacity={0.7 + 0.3 * Math.sin(now * 3)} stroke="none" transform={`rotate(-20 ${123 + 10 * fwd} -227)`} />
    </g>
  );
};
