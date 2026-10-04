import React from "react";
import { random } from "remotion";
import { Eye } from "../GaneshRace/shapes";
import { ink } from "../GaneshRaceV2/theme";
import { K, OUT, Pt } from "./theme";

// One pose shape for the whole cast. Every character is drawn with its feet at (0,0), facing +x.
export type Expr = "smile" | "grin" | "sad" | "o" | "flat";
export interface Pose {
  look: Pt; // pupils, -1..1
  open: number; // eyelids (blink), 1 open → 0 shut
  mouth: number; // lip-sync opening 0..1
  expr: Expr;
  happy: boolean; // ^ ^ eyes
  wide: number; // surprised eyes 0..1
  brow: number; // raised 0..1
  slant: number; // >0 worried/sad, <0 determined
  hop: number; // px off the ground
  tilt: number; // head tilt, degrees
  lean: number; // whole-body lean, degrees
  walk: number; // 0 standing → 1 walking
  phase: number; // step cycle, radians
  armL: number; // arm/wing angle in degrees from hanging down; side * sin(a) is outward
  armR: number;
  lie: number; // 0 standing → 1 lying on its back (sleeping)
  flour: number; // dusting of flour 0..1
  scratch: number; // hen/chick ground scratching 0..1 (uses phase)
  droop: number; // ears/tufts down 0..1
  holdR?: React.ReactNode; // drawn at the R hand / wing tip
  holdL?: React.ReactNode;
}

export const BASE: Pose = {
  look: [0.3, 0],
  open: 1,
  mouth: 0,
  expr: "smile",
  happy: false,
  wide: 0,
  brow: 0,
  slant: 0,
  hop: 0,
  tilt: 0,
  lean: 0,
  walk: 0,
  phase: 0,
  armL: 12,
  armR: 12,
  lie: 0,
  flour: 0,
  scratch: 0,
  droop: 0,
};

// A rounded limb (outline stroke under a colour stroke). The outline carries class "ol" so it can be hidden.
const Limb: React.FC<{ readonly pts: Pt[]; readonly w: number; readonly color: string; readonly o?: number }> = ({ pts, w, color, o = 5 }) => {
  const ol = useOl();
  const [a, b, c] = pts;
  const d = c ? `M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}` : `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`;
  return (
    <>
      <path d={d} stroke={ol.c(color)} strokeWidth={w + ol.w(o) * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  );
};

// Outline style for the whole cast: "ink" brown outline · "none" · "self" thin line in a deeper shade of each fill
export type LineStyle = "ink" | "none" | "self";
export const LineCtx = React.createContext<LineStyle>("ink");
const useOl = () => {
  const m = React.useContext(LineCtx);
  return { c: (fill: string) => (m === "self" ? ink(fill) : OUT), w: (n: number) => (m === "self" ? n * 0.45 : m === "none" ? 0 : n) };
};

const rad = (d: number) => (d * Math.PI) / 180;
// Hand position for an arm of length `len` from shoulder `sh`, angle a (deg from hanging down), side ±1
const handAt = (sh: Pt, len: number, a: number, side: number): Pt => [sh[0] + side * Math.sin(rad(a)) * len, sh[1] + Math.cos(rad(a)) * len];

// Brows above a pair of eyes: raise lifts them, slant > 0 tilts them sad, < 0 cross
const Brows: React.FC<{ readonly l: Pt; readonly r: Pt; readonly w: number; readonly p: Pose; readonly color?: string; readonly sw?: number }> = ({ l, r, w, p, color = OUT, sw = 5 }) => {
  const up = p.brow * 9 + p.wide * 5;
  const s = p.slant * 7;
  return (
    <g stroke={color} strokeWidth={sw} strokeLinecap="round" fill="none">
      <path d={`M${l[0] - w} ${l[1] - up + s} Q${l[0]} ${l[1] - up - 6} ${l[0] + w} ${l[1] - up - s}`} />
      <path d={`M${r[0] - w} ${r[1] - up - s} Q${r[0]} ${r[1] - up - 6} ${r[0] + w} ${r[1] - up + s}`} />
    </g>
  );
};

// One brow for a side-on (profile) face: slant > 0 lifts the front end (sad), < 0 drops it (determined)
const Brow1: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly p: Pose; readonly sw?: number }> = ({ x, y, w, p, sw = 5 }) => {
  const up = p.brow * 9 + p.wide * 5;
  const s = p.slant * 7;
  return <path d={`M${x - w} ${y - up + s} Q${x} ${y - up - 6} ${x + w} ${y - up - s}`} stroke={OUT} strokeWidth={sw} strokeLinecap="round" fill="none" />;
};

// A mouth for the furry characters: closed shapes by expression, a talking oval while speaking
const Mouth: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly p: Pose }> = ({ x, y, w, p }) => {
  const m = p.mouth;
  if (m > 0.05 || p.expr === "grin") {
    const h = Math.max(m, p.expr === "grin" ? 0.75 : 0) * w * 0.9;
    const sad = p.expr === "sad";
    return (
      <g>
        <path
          d={sad ? `M${x - w * 0.6} ${y + h * 0.4} Q${x} ${y - h * 0.6} ${x + w * 0.6} ${y + h * 0.4} Q${x} ${y + h} ${x - w * 0.6} ${y + h * 0.4}Z` : `M${x - w} ${y - 2} Q${x} ${y + 4} ${x + w} ${y - 2} Q${x + w * 0.6} ${y + h + 6} ${x} ${y + h + 6} Q${x - w * 0.6} ${y + h + 6} ${x - w} ${y - 2}Z`}
          fill={K.mouth}
          stroke={OUT}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        {h > w * 0.35 && !sad && <ellipse cx={x} cy={y + h * 0.8} rx={w * 0.45} ry={h * 0.25} fill="#ff7088" />}
      </g>
    );
  }
  if (p.expr === "o") return <ellipse cx={x} cy={y + 4} rx={w * 0.3} ry={w * 0.38} fill={K.mouth} stroke={OUT} strokeWidth={4} />;
  if (p.expr === "sad") return <path d={`M${x - w * 0.6} ${y + 6} Q${x} ${y - 6} ${x + w * 0.6} ${y + 6}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
  if (p.expr === "flat") return <path d={`M${x - w * 0.5} ${y} L${x + w * 0.5} ${y}`} stroke={OUT} strokeWidth={5} strokeLinecap="round" />;
  return <path d={`M${x - w * 0.8} ${y - 3} Q${x} ${y + w * 0.7} ${x + w * 0.8} ${y - 3}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
};

// White flour patches scattered over a character
const Flour: React.FC<{ readonly amount: number; readonly seed: string; readonly box: [number, number, number, number] }> = ({ amount, seed, box }) => {
  if (amount <= 0.02) return null;
  const [x0, y0, x1, y1] = box;
  return (
    <g opacity={Math.min(1, amount * 1.2)}>
      {new Array(14).fill(true).map((_, i) => (
        <ellipse
          key={i}
          cx={x0 + random(`${seed}x${i}`) * (x1 - x0)}
          cy={y0 + random(`${seed}y${i}`) * (y1 - y0)}
          rx={8 + random(`${seed}r${i}`) * 16 * amount}
          ry={6 + random(`${seed}q${i}`) * 10 * amount}
          fill="#ffffff"
          opacity={random(`${seed}o${i}`) < amount ? 0.9 : 0}
        />
      ))}
    </g>
  );
};

// Legs: hip x offset; returns foot positions for walking / scratching / hopping
const feet = (p: Pose, hx: number, stride = 16, lift = 22): [Pt, Pt] => {
  const w = p.walk;
  const liftL = Math.max(0, Math.sin(p.phase)) * lift * w + Math.max(0, Math.sin(p.phase * 2)) * 14 * p.scratch;
  const liftR = Math.max(0, -Math.sin(p.phase)) * lift * w;
  const kick = Math.sin(p.phase * 2) * 26 * p.scratch;
  const st = Math.cos(p.phase) * stride * w;
  return [
    [-hx + st - Math.max(0, kick), -liftL],
    [hx - st, -liftR],
  ];
};

// Lying down: rotate onto the back around the hips
const Lie: React.FC<{ readonly p: Pose; readonly cy: number; readonly children: React.ReactNode }> = ({ p, cy, children }) =>
  p.lie > 0 ? <g transform={`translate(${p.lie * 60} ${p.lie * 18}) rotate(${-84 * p.lie} 0 ${-cy * 0.4})`}>{children}</g> : <>{children}</>;

const Held: React.FC<{ readonly at: Pt; readonly node?: React.ReactNode }> = ({ at, node }) => (node ? <g transform={`translate(${at[0]} ${at[1]})`}>{node}</g> : null);

// ---------------------------------------------------------------- Ruby, the little red hen (~285 px)
const Wing: React.FC<{ readonly pivot: Pt; readonly a: number; readonly side: number; readonly len: number; readonly w: number; readonly fill: string }> = ({ pivot, a, side, len, w, fill }) => {
  const ol = useOl();
  return (
  <g transform={`translate(${pivot[0]} ${pivot[1]}) rotate(${-a * side})`}>
    <path d={`M${-w * 0.55} 0 C${-w * 0.7} ${len * 0.55} ${-w * 0.2} ${len} 0 ${len} C${w * 0.3} ${len * 0.85} ${w * 0.75} ${len * 0.5} ${w * 0.55} 0 Q0 ${-w * 0.35} ${-w * 0.55} 0Z`} fill={fill} stroke={ol.c(fill)} strokeWidth={ol.w(5)} strokeLinejoin="round" />
    <path d={`M${-w * 0.15} ${len * 0.55} L${-w * 0.05} ${len * 0.85} M${w * 0.2} ${len * 0.45} L${w * 0.15} ${len * 0.75}`} stroke={OUT} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
  </g>
  );
};
const wingTip = (pivot: Pt, a: number, side: number, len: number): Pt => [pivot[0] - Math.sin(rad(-a * side)) * len, pivot[1] + Math.cos(rad(a)) * len];

const BirdFoot: React.FC<{ readonly at: Pt; readonly color?: string; readonly s?: number }> = ({ at, color = K.leg, s = 1 }) => {
  const ol = useOl();
  return (
    <g transform={`translate(${at[0]} ${at[1]}) scale(${s})`} strokeLinecap="round">
      <path d="M0 0 L16 2 M0 0 L10 -8 M0 0 L-10 2" stroke={ol.c(color)} strokeWidth={5 + ol.w(5)} />
      <path d="M0 0 L16 2 M0 0 L10 -8 M0 0 L-10 2" stroke={color} strokeWidth={5} />
    </g>
  );
};

export const Hen: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const ol = useOl();
  const [fl, fr] = feet(p, 22, 14, 20);
  const bob = -Math.abs(Math.sin(p.phase)) * 8 * p.walk + Math.sin(t * 2.2) * 1.5;
  const near: Pt = [6, -150];
  const far: Pt = [-46, -150];
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Lie p={p} cy={140}>
        <Limb pts={[[-20, -44], fl]} w={8} color={K.leg} o={4} />
        <Limb pts={[[20, -44], fr]} w={8} color={K.leg} o={4} />
        <BirdFoot at={fl} />
        <BirdFoot at={fr} />
        <g transform={`translate(0 ${bob}) rotate(${p.lean} 0 -60)`}>
          {/* Tail feathers */}
          <g transform={`rotate(${Math.sin(t * 3) * 3} -60 -130)`}>
            <path d="M-58 -118 C-108 -138 -128 -196 -104 -222 C-90 -186 -74 -160 -46 -146Z" fill={K.henDark} stroke={ol.c(K.henDark)} strokeWidth={ol.w(5)} strokeLinejoin="round" />
            <path d="M-62 -128 C-120 -160 -112 -232 -76 -246 C-80 -204 -66 -170 -40 -156Z" fill={K.hen} stroke={ol.c(K.hen)} strokeWidth={ol.w(5)} strokeLinejoin="round" />
          </g>
          <Wing pivot={far} a={p.armL} side={-1} len={70} w={44} fill={K.henDark} />
          {/* Body */}
          <ellipse cx={0} cy={-112} rx={84} ry={76} fill={K.hen} stroke={ol.c(K.hen)} strokeWidth={ol.w(5)} />
          <ellipse cx={22} cy={-96} rx={50} ry={44} fill={K.henBelly} />
          <path d="M6 -84 q8 6 16 0 M24 -70 q8 6 16 0 M2 -62 q8 6 16 0" stroke="#f0b48a" strokeWidth={3} fill="none" strokeLinecap="round" />
          <Flour amount={p.flour} seed="hen" box={[-60, -170, 70, -60]} />
          {/* Scarf */}
          <path d="M-14 -158 Q34 -138 82 -160 L84 -144 Q34 -118 -12 -142Z" fill={K.scarf} stroke={ol.c(K.scarf)} strokeWidth={ol.w(4.5)} strokeLinejoin="round" />
          <circle cx={14} cy={-146} r={3.5} fill="#fff" />
          <circle cx={40} cy={-140} r={3.5} fill="#fff" />
          <circle cx={64} cy={-146} r={3.5} fill="#fff" />
          {/* Head */}
          <g transform={`rotate(${p.tilt} 34 -160)`}>
            <g transform={`rotate(${Math.sin(t * 2.6) * 3 - p.droop * 12} 40 -250)`}>
              <circle cx={18} cy={-252} r={17} fill={K.comb} stroke={ol.c(K.comb)} strokeWidth={ol.w(5)} />
              <circle cx={40} cy={-262} r={19} fill={K.comb} stroke={ol.c(K.comb)} strokeWidth={ol.w(5)} />
              <circle cx={62} cy={-252} r={15} fill={K.comb} stroke={ol.c(K.comb)} strokeWidth={ol.w(5)} />
            </g>
            <circle cx={40} cy={-202} r={55} fill={K.hen} stroke={ol.c(K.hen)} strokeWidth={ol.w(5)} />
            <Flour amount={p.flour} seed="henh" box={[0, -240, 80, -170]} />
            <circle cx={46} cy={-184} r={11} fill={K.cheek} opacity={0.5} />
            <Eye x={58} y={-212} r={13.5} open={p.open} look={p.look} happy={p.happy} wide={p.wide} />
            {!p.happy && p.open > 0.3 && <path d="M47 -224 l-7 -7 M44 -216 l-9 -3" stroke={OUT} strokeWidth={3} strokeLinecap="round" />}
            <Brow1 x={58} y={-234} w={11} p={p} sw={4.5} />
            {/* Beak: the lower half drops open to talk */}
            <path d={`M88 -196 L${116 + p.mouth * 2} ${-190 + p.mouth * 10} L88 ${-182 + p.mouth * 16}Z`} fill={K.beakDark} stroke={ol.c(K.beakDark)} strokeWidth={ol.w(4)} strokeLinejoin="round" />
            <path d="M85 -212 L124 -198 L88 -188Z" fill={K.beak} stroke={ol.c(K.beak)} strokeWidth={ol.w(4.5)} strokeLinejoin="round" />
            <path d={`M88 ${-182 + p.mouth * 14} q-4 20 6 22 q10 -4 4 -22Z`} fill={K.comb} stroke={ol.c(K.comb)} strokeWidth={ol.w(4)} />
          </g>
          <Wing pivot={near} a={p.armR} side={1} len={74} w={46} fill={K.hen} />
          <Held at={wingTip(near, p.armR, 1, 74)} node={p.holdR} />
          <Held at={wingTip(far, p.armL, -1, 70)} node={p.holdL} />
        </g>
      </Lie>
    </g>
  );
};

// ---------------------------------------------------------------- Pip & Poppy, the chicks (~115 px)
export const Chick: React.FC<{ readonly t: number; readonly p: Pose; readonly girl?: boolean }> = ({ t, p, girl }) => {
  const ol = useOl();
  const [fl, fr] = feet(p, 14, 9, 14);
  const bob = -Math.abs(Math.sin(p.phase)) * 6 * p.walk + Math.sin(t * 3 + (girl ? 1 : 0)) * 1.2;
  const near: Pt = [6, -60];
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Lie p={p} cy={60}>
        <Limb pts={[[-12, -14], fl]} w={6} color={K.leg} o={3.5} />
        <Limb pts={[[12, -14], fr]} w={6} color={K.leg} o={3.5} />
        <BirdFoot at={fl} s={0.65} />
        <BirdFoot at={fr} s={0.65} />
        <g transform={`translate(0 ${bob}) rotate(${p.lean + p.tilt * 0.5} 0 -30)`}>
          <Wing pivot={[-30, -66]} a={p.armL} side={-1} len={30} w={22} fill="#f5c400" />
          <circle cx={0} cy={-56} r={46} fill={K.chick} stroke={ol.c(K.chick)} strokeWidth={ol.w(5)} />
          <ellipse cx={10} cy={-40} rx={26} ry={20} fill={K.chickBelly} opacity={0.8} />
          <Flour amount={p.flour} seed={girl ? "pp" : "pi"} box={[-30, -90, 30, -20]} />
          {girl ? (
            <g transform={`translate(-6 -100) rotate(${-14 + Math.sin(t * 2) * 4})`}>
              <path d="M0 0 C-24 -18 -30 10 0 0 C24 -18 30 10 0 0Z" fill={K.pinkBow} stroke={ol.c(K.pinkBow)} strokeWidth={ol.w(4)} strokeLinejoin="round" />
              <circle r={6} fill={K.pinkBow} stroke={ol.c(K.pinkBow)} strokeWidth={ol.w(3.5)} />
            </g>
          ) : (
            <g transform={`rotate(${Math.sin(t * 3.5) * 8 - p.droop * 20} 0 -100)`} fill={K.chick} stroke={ol.c(K.chick)} strokeWidth={ol.w(4)} strokeLinejoin="round">
              <path d="M-4 -98 C-14 -122 -2 -126 2 -104Z" />
              <path d="M2 -100 C4 -128 18 -124 8 -100Z" />
            </g>
          )}
          <circle cx={10} cy={-46} r={8} fill={K.cheek} opacity={0.5} />
          <Eye x={21} y={-66} r={11} open={p.open} look={p.look} happy={p.happy} wide={p.wide} />
          {girl && !p.happy && p.open > 0.3 && <path d="M12 -76 l-5 -5 M9 -70 l-6 -2" stroke={OUT} strokeWidth={2.5} strokeLinecap="round" />}
          <Brow1 x={21} y={-84} w={8} p={p} sw={3.5} />
          <path d={`M42 -54 L${62} ${-50 + p.mouth * 7} L42 ${-46 + p.mouth * 10}Z`} fill={K.beakDark} stroke={ol.c(K.beakDark)} strokeWidth={ol.w(3.5)} strokeLinejoin="round" />
          <path d="M40 -63 L66 -54 L42 -48Z" fill={K.bill} stroke={ol.c(K.bill)} strokeWidth={ol.w(3.5)} strokeLinejoin="round" />
          <Wing pivot={near} a={p.armR} side={1} len={32} w={24} fill={K.chick} />
          <Held at={wingTip(near, p.armR, 1, 32)} node={p.holdR} />
        </g>
      </Lie>
    </g>
  );
};

// ---------------------------------------------------------------- Benny, the sleepy pig (~290 px)
export const Pig: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const ol = useOl();
  const [fl, fr] = feet(p, 30, 14, 18);
  const bob = -Math.abs(Math.sin(p.phase)) * 8 * p.walk + Math.sin(t * 1.8) * 2 * (1 + p.lie * 2);
  const shL: Pt = [-62, -152];
  const shR: Pt = [64, -152];
  const hL = handAt(shL, 64, p.armL, -1);
  const hR = handAt(shR, 64, p.armR, 1);
  const ear = Math.sin(t * 2.4) * 4 + p.droop * 18;
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Lie p={p} cy={160}>
        <Limb pts={[[-30, -54], fl]} w={30} color={K.pig} />
        <Limb pts={[[30, -54], fr]} w={30} color={K.pig} />
        <ellipse cx={fl[0] - 2} cy={fl[1] - 4} rx={20} ry={10} fill="#8c4a5a" stroke={ol.c("#8c4a5a")} strokeWidth={ol.w(4.5)} />
        <ellipse cx={fr[0] + 2} cy={fr[1] - 4} rx={20} ry={10} fill="#8c4a5a" stroke={ol.c("#8c4a5a")} strokeWidth={ol.w(4.5)} />
        <g transform={`translate(0 ${bob}) rotate(${p.lean} 0 -60)`}>
          {/* Curly tail */}
          <path d={`M-76 -96 c-22 -4 -26 -26 -10 -28 c14 -2 10 20 -6 ${16 + Math.sin(t * 5) * 3} c-14 -4 -16 -14 -22 -6`} stroke={ol.c(K.pig)} strokeWidth={5 + ol.w(6)} fill="none" strokeLinecap="round" />
          <path d={`M-76 -96 c-22 -4 -26 -26 -10 -28 c14 -2 10 20 -6 ${16 + Math.sin(t * 5) * 3} c-14 -4 -16 -14 -22 -6`} stroke={K.pig} strokeWidth={5} fill="none" strokeLinecap="round" />
          <ellipse cx={0} cy={-118} rx={82} ry={78} fill={K.pig} stroke={ol.c(K.pig)} strokeWidth={ol.w(5)} />
          {/* Overalls */}
          <path d="M-80 -112 Q-82 -44 -36 -42 L36 -42 Q82 -44 80 -112 Q40 -96 0 -98 Q-40 -96 -80 -112Z" fill={K.denim} stroke={ol.c(K.denim)} strokeWidth={ol.w(5)} strokeLinejoin="round" />
          <path d="M-36 -100 L-36 -150 L36 -150 L36 -100" fill={K.denim} stroke={ol.c(K.denim)} strokeWidth={ol.w(5)} strokeLinejoin="round" />
          <path d="M-36 -146 L-56 -178 M36 -146 L52 -180" stroke={K.denimDark} strokeWidth={9} strokeLinecap="round" />
          <circle cx={-26} cy={-138} r={6} fill={K.wheat} stroke={ol.c(K.wheat)} strokeWidth={ol.w(3)} />
          <circle cx={26} cy={-138} r={6} fill={K.wheat} stroke={ol.c(K.wheat)} strokeWidth={ol.w(3)} />
          <rect x={-14} y={-130} width={28} height={20} rx={4} fill={K.denimDark} stroke={ol.c(K.denimDark)} strokeWidth={ol.w(3)} />
          <Flour amount={p.flour} seed="pig" box={[-60, -170, 60, -60]} />
          <Limb pts={[shL, [(shL[0] + hL[0]) / 2 - 6, (shL[1] + hL[1]) / 2 + 6], hL]} w={24} color={K.pig} />
          {/* Head */}
          <g transform={`rotate(${p.tilt} 10 -170)`}>
            <g transform={`rotate(${-ear} -34 -268)`}>
              <path d="M-26 -268 L-70 -300 L-62 -240Z" fill={K.pig} stroke={ol.c(K.pig)} strokeWidth={ol.w(5)} strokeLinejoin="round" />
              <path d="M-36 -264 L-60 -282 L-56 -252Z" fill={K.snout} />
            </g>
            <g transform={`rotate(${ear} 52 -268)`}>
              <path d="M44 -270 L92 -298 L80 -238Z" fill={K.pig} stroke={ol.c(K.pig)} strokeWidth={ol.w(5)} strokeLinejoin="round" />
              <path d="M54 -266 L80 -282 L74 -252Z" fill={K.snout} />
            </g>
            <circle cx={10} cy={-214} r={70} fill={K.pig} stroke={ol.c(K.pig)} strokeWidth={ol.w(5)} />
            <Flour amount={p.flour} seed="pigh" box={[-40, -260, 60, -170]} />
            <circle cx={-34} cy={-186} r={13} fill={K.cheek} opacity={0.55} />
            <circle cx={68} cy={-188} r={13} fill={K.cheek} opacity={0.55} />
            <Eye x={-14} y={-232} r={12} open={p.open} look={p.look} happy={p.happy} wide={p.wide} />
            <Eye x={44} y={-234} r={12} open={p.open} look={p.look} happy={p.happy} wide={p.wide} />
            {/* Heavy sleepy lids */}
            {p.open > 0.2 && !p.happy && (
              <g fill={K.pig} stroke={ol.c(K.pig)} strokeWidth={ol.w(3.5)}>
                <path d={`M-28 ${-244 + p.wide * 4} Q-14 ${-252 - p.wide * 6} 0 ${-244 + p.wide * 4} L0 ${-238 - p.wide * 8} Q-14 ${-236 - p.wide * 10} -28 ${-238 - p.wide * 8}Z`} />
                <path d={`M30 ${-246 + p.wide * 4} Q44 ${-254 - p.wide * 6} 58 ${-246 + p.wide * 4} L58 ${-240 - p.wide * 8} Q44 ${-238 - p.wide * 10} 30 ${-240 - p.wide * 8}Z`} />
              </g>
            )}
            <Brows l={[-14, -256]} r={[44, -258]} w={11} p={p} />
            <ellipse cx={20} cy={-196} rx={32} ry={22} fill={K.snout} stroke={ol.c(K.snout)} strokeWidth={ol.w(5)} />
            <ellipse cx={9} cy={-196} rx={5} ry={8} fill="#a8475e" />
            <ellipse cx={31} cy={-196} rx={5} ry={8} fill="#a8475e" />
            <Mouth x={20} y={-160} w={16} p={p} />
          </g>
          <Limb pts={[shR, [(shR[0] + hR[0]) / 2 + 6, (shR[1] + hR[1]) / 2 + 6], hR]} w={24} color={K.pig} />
          <circle cx={hL[0]} cy={hL[1]} r={13} fill="#8c4a5a" stroke={ol.c("#8c4a5a")} strokeWidth={ol.w(4)} />
          <circle cx={hR[0]} cy={hR[1]} r={13} fill="#8c4a5a" stroke={ol.c("#8c4a5a")} strokeWidth={ol.w(4)} />
          <Held at={hR} node={p.holdR} />
          <Held at={hL} node={p.holdL} />
        </g>
      </Lie>
    </g>
  );
};

// ---------------------------------------------------------------- Daisy, the fancy duck (~245 px)
export const Duck: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const ol = useOl();
  const [fl, fr] = feet(p, 20, 14, 18);
  const bob = -Math.abs(Math.sin(p.phase)) * 7 * p.walk + Math.sin(t * 2.4 + 1) * 1.5;
  const near: Pt = [4, -128];
  const far: Pt = [-44, -128];
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Lie p={p} cy={120}>
        <Limb pts={[[-18, -36], fl]} w={9} color={K.bill} o={4} />
        <Limb pts={[[18, -36], fr]} w={9} color={K.bill} o={4} />
        {[fl, fr].map(([x, y], i) => (
          <path key={i} d={`M${x - 10} ${y} L${x + 26} ${y} L${x + 30} ${y - 6} L${x + 16} ${y - 4} L${x + 20} ${y - 12} L${x + 6} ${y - 6} L${x} ${y - 14}Z`} fill={K.bill} stroke={ol.c(K.bill)} strokeWidth={ol.w(4)} strokeLinejoin="round" />
        ))}
        <g transform={`translate(0 ${bob}) rotate(${p.lean} 0 -60)`}>
          <path d="M-62 -112 C-96 -126 -104 -150 -96 -164 C-80 -150 -66 -146 -48 -142Z" fill={K.duck} stroke={ol.c(K.duck)} strokeWidth={ol.w(5)} strokeLinejoin="round" />
          <Wing pivot={far} a={p.armL} side={-1} len={64} w={40} fill={K.duckShade} />
          <ellipse cx={-2} cy={-96} rx={76} ry={64} fill={K.duck} stroke={ol.c(K.duck)} strokeWidth={ol.w(5)} />
          <ellipse cx={18} cy={-84} rx={40} ry={34} fill="#fff7e0" />
          <Flour amount={p.flour * 0.6} seed="duck" box={[-50, -140, 50, -60]} />
          {/* Neck and pearls */}
          <path d="M8 -150 Q4 -126 26 -120 Q56 -124 54 -150Z" fill={K.duck} />
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={10 + i * 10} cy={-140 + Math.abs(i - 2) * -3} r={5.5} fill="#ffffff" stroke="#b9a7d6" strokeWidth={2.5} />
          ))}
          <g transform={`rotate(${p.tilt} 30 -150)`}>
            <circle cx={30} cy={-192} r={52} fill={K.duck} stroke={ol.c(K.duck)} strokeWidth={ol.w(5)} />
            <circle cx={36} cy={-176} r={10} fill={K.cheek} opacity={0.55} />
            {/* Flower */}
            <g transform={`translate(0 -238) rotate(${Math.sin(t * 2) * 6})`}>
              {[0, 72, 144, 216, 288].map((a) => (
                <ellipse key={a} transform={`rotate(${a}) translate(0 -12)`} rx={9} ry={13} fill="#ff7eb6" stroke={ol.c("#ff7eb6")} strokeWidth={ol.w(3)} />
              ))}
              <circle r={8} fill="#ffe14d" stroke={ol.c("#ffe14d")} strokeWidth={ol.w(3)} />
            </g>
            <Eye x={48} y={-202} r={13} open={p.open} look={p.look} happy={p.happy} wide={p.wide} />
            {!p.happy && p.open > 0.3 && (
              <path d="M38 -214 l-8 -6 M42 -220 l-5 -8" stroke={OUT} strokeWidth={3} strokeLinecap="round" />
            )}
            <Brow1 x={48} y={-226} w={10} p={p} sw={4} />
            {/* Bill */}
            <path d={`M76 ${-180 + p.mouth * 6} Q106 ${-174 + p.mouth * 14} 122 ${-180 + p.mouth * 16} Q110 ${-166 + p.mouth * 16} 78 ${-170 + p.mouth * 8}Z`} fill={K.beakDark} stroke={ol.c(K.beakDark)} strokeWidth={ol.w(4)} strokeLinejoin="round" />
            <path d="M73 -192 Q108 -204 126 -186 Q110 -176 76 -178Z" fill={K.bill} stroke={ol.c(K.bill)} strokeWidth={ol.w(4.5)} strokeLinejoin="round" />
            <circle cx={96} cy={-191} r={2.5} fill={OUT} />
          </g>
          <Wing pivot={near} a={p.armR} side={1} len={68} w={42} fill={K.duck} />
          <Held at={wingTip(near, p.armR, 1, 68)} node={p.holdR} />
          <Held at={wingTip(far, p.armL, -1, 64)} node={p.holdL} />
        </g>
      </Lie>
    </g>
  );
};

// ---------------------------------------------------------------- Milo, the playful cat (~260 px)
export const Cat: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const ol = useOl();
  const [fl, fr] = feet(p, 24, 18, 24);
  const bob = -Math.abs(Math.sin(p.phase)) * 10 * p.walk + Math.sin(t * 2.6 + 2) * 1.5;
  const shL: Pt = [-44, -134];
  const shR: Pt = [46, -134];
  const hL = handAt(shL, 56, p.armL, -1);
  const hR = handAt(shR, 56, p.armR, 1);
  const sw = Math.sin(t * 3.2) * 14;
  const ear = p.droop * 34;
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Lie p={p} cy={140}>
        <Limb pts={[[-24, -48], fl]} w={24} color={K.cat} />
        <Limb pts={[[24, -48], fr]} w={24} color={K.cat} />
        <ellipse cx={fl[0] - 2} cy={fl[1] - 4} rx={18} ry={10} fill={K.catBelly} stroke={ol.c(K.catBelly)} strokeWidth={ol.w(4.5)} />
        <ellipse cx={fr[0] + 4} cy={fr[1] - 4} rx={18} ry={10} fill={K.catBelly} stroke={ol.c(K.catBelly)} strokeWidth={ol.w(4.5)} />
        <g transform={`translate(0 ${bob}) rotate(${p.lean} 0 -60)`}>
          <Limb pts={[[-46, -70], [-110 + sw * 0.4, -90], [-96 + sw, -170 + p.droop * 40]]} w={18} color={K.cat} />
          <circle cx={-96 + sw} cy={-170 + p.droop * 40} r={10} fill={K.catDark} />
          <ellipse cx={0} cy={-100} rx={58} ry={62} fill={K.cat} stroke={ol.c(K.cat)} strokeWidth={ol.w(5)} />
          <ellipse cx={10} cy={-90} rx={34} ry={42} fill={K.catBelly} />
          <path d="M-52 -116 q14 4 18 -4 M-56 -92 q14 4 20 -4 M-50 -68 q12 4 16 -4" stroke={K.catDark} strokeWidth={6} fill="none" strokeLinecap="round" />
          <Flour amount={p.flour} seed="cat" box={[-40, -150, 40, -60]} />
          <Limb pts={[shL, [(shL[0] + hL[0]) / 2 - 4, (shL[1] + hL[1]) / 2 + 6], hL]} w={20} color={K.cat} />
          <g transform={`rotate(${p.tilt} 8 -150)`}>
            {/* Ears */}
            <g transform={`rotate(${-ear} -34 -224)`}>
              <path d="M-50 -214 L-46 -282 L-4 -240Z" fill={K.cat} stroke={ol.c(K.cat)} strokeWidth={ol.w(5)} strokeLinejoin="round" />
              <path d="M-40 -226 L-40 -262 L-18 -240Z" fill="#ffb3c1" />
            </g>
            <g transform={`rotate(${ear} 50 -226)`}>
              <path d="M30 -242 L70 -284 L72 -214Z" fill={K.cat} stroke={ol.c(K.cat)} strokeWidth={ol.w(5)} strokeLinejoin="round" />
              <path d="M42 -242 L64 -264 L64 -228Z" fill="#ffb3c1" />
            </g>
            <ellipse cx={10} cy={-186} rx={72} ry={60} fill={K.cat} stroke={ol.c(K.cat)} strokeWidth={ol.w(5)} />
            <path d="M-6 -240 l2 16 M10 -244 l0 18 M26 -240 l-2 16" stroke={K.catDark} strokeWidth={6} strokeLinecap="round" />
            <Flour amount={p.flour} seed="cath" box={[-40, -230, 60, -150]} />
            <circle cx={-34} cy={-166} r={12} fill={K.cheek} opacity={0.45} />
            <circle cx={64} cy={-166} r={12} fill={K.cheek} opacity={0.45} />
            <Eye x={-10} y={-198} r={14} open={p.open} look={p.look} happy={p.happy} wide={p.wide} />
            <Eye x={40} y={-198} r={14} open={p.open} look={p.look} happy={p.happy} wide={p.wide} />
            <Brows l={[-10, -222]} r={[40, -222]} w={11} p={p} />
            <ellipse cx={4} cy={-164} rx={18} ry={14} fill={K.catBelly} />
            <ellipse cx={30} cy={-164} rx={18} ry={14} fill={K.catBelly} />
            <path d="M10 -176 L24 -176 L17 -168Z" fill="#ff7b9c" stroke={ol.c("#ff7b9c")} strokeWidth={ol.w(3)} strokeLinejoin="round" />
            <path d="M-8 -168 L-44 -174 M-8 -162 L-42 -158 M42 -168 L78 -174 M42 -162 L76 -158" stroke={OUT} strokeWidth={2.5} strokeLinecap="round" />
            <Mouth x={17} y={-156} w={14} p={p} />
          </g>
          <Limb pts={[shR, [(shR[0] + hR[0]) / 2 + 4, (shR[1] + hR[1]) / 2 + 6], hR]} w={20} color={K.cat} />
          <circle cx={hL[0]} cy={hL[1]} r={12} fill={K.catBelly} stroke={ol.c(K.catBelly)} strokeWidth={ol.w(4)} />
          <circle cx={hR[0]} cy={hR[1]} r={12} fill={K.catBelly} stroke={ol.c(K.catBelly)} strokeWidth={ol.w(4)} />
          <Held at={hR} node={p.holdR} />
          <Held at={hL} node={p.holdL} />
        </g>
      </Lie>
    </g>
  );
};

// ---------------------------------------------------------------- Grandpa Owl (~190 px), front view
export const Owl: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const ol = useOl();
  const bob = Math.sin(t * 1.6) * 2;
  return (
    <g transform={`translate(0 ${-p.hop + bob}) rotate(${p.lean} 0 -40)`}>
      <g strokeLinecap="round">
        <path stroke={ol.c(K.beak)} strokeWidth={5 + ol.w(5)} d="M-26 -4 l-6 6 M-18 -4 l0 8 M-10 -4 l6 6 M10 -4 l-6 6 M18 -4 l0 8 M26 -4 l6 6" />
        <path d="M-26 -4 l-6 6 M-18 -4 l0 8 M-10 -4 l6 6 M10 -4 l-6 6 M18 -4 l0 8 M26 -4 l6 6" stroke={K.beak} strokeWidth={5} />
      </g>
      <g transform={`rotate(${-(p.armL - 12) * 0.8} -50 -110)`}>
        <ellipse cx={-58} cy={-74} rx={24} ry={54} fill={K.owlDark} stroke={ol.c(K.owlDark)} strokeWidth={ol.w(5)} transform="rotate(12 -58 -74)" />
      </g>
      <g transform={`rotate(${(p.armR - 12) * 0.8} 50 -110)`}>
        <ellipse cx={58} cy={-74} rx={24} ry={54} fill={K.owlDark} stroke={ol.c(K.owlDark)} strokeWidth={ol.w(5)} transform="rotate(-12 58 -74)" />
      </g>
      <ellipse cx={0} cy={-84} rx={64} ry={80} fill={K.owl} stroke={ol.c(K.owl)} strokeWidth={ol.w(5)} />
      <ellipse cx={0} cy={-62} rx={40} ry={50} fill={K.owlBelly} />
      {[0, 1, 2].map((r) =>
        [-1, 0, 1].map((c) => <path key={`${r}${c}`} d={`M${c * 18 - 6} ${-80 + r * 18} q6 7 12 0`} stroke="#b88f5c" strokeWidth={3} fill="none" strokeLinecap="round" />),
      )}
      <g transform={`rotate(${p.tilt} 0 -110)`}>
        <path d={`M-52 -150 L-${62 + p.droop * -10} -${196 - p.droop * 30} L-24 -160Z`} fill={K.owl} stroke={ol.c(K.owl)} strokeWidth={ol.w(5)} strokeLinejoin="round" />
        <path d={`M52 -150 L${62 + p.droop * -10} -${196 - p.droop * 30} L24 -160Z`} fill={K.owl} stroke={ol.c(K.owl)} strokeWidth={ol.w(5)} strokeLinejoin="round" />
        <circle cx={-24} cy={-130} r={32} fill={K.owlFace} stroke={ol.c(K.owlFace)} strokeWidth={ol.w(4)} />
        <circle cx={24} cy={-130} r={32} fill={K.owlFace} stroke={ol.c(K.owlFace)} strokeWidth={ol.w(4)} />
        <Eye x={-24} y={-130} r={15} open={p.open} look={p.look} happy={p.happy} wide={p.wide} />
        <Eye x={24} y={-130} r={15} open={p.open} look={p.look} happy={p.happy} wide={p.wide} />
        {/* Round spectacles */}
        <circle cx={-24} cy={-130} r={24} fill="none" stroke="#d4a017" strokeWidth={4.5} />
        <circle cx={24} cy={-130} r={24} fill="none" stroke="#d4a017" strokeWidth={4.5} />
        <path d="M-2 -132 Q0 -138 2 -132" stroke="#d4a017" strokeWidth={4} fill="none" />
        {/* Bushy white brows */}
        <path d={`M-48 ${-160 - p.brow * 8 + p.slant * 6} Q-26 ${-176 - p.brow * 8} -6 ${-160 - p.brow * 8 - p.slant * 6}`} stroke="#ffffff" strokeWidth={9} strokeLinecap="round" fill="none" />
        <path d={`M48 ${-160 - p.brow * 8 + p.slant * 6} Q26 ${-176 - p.brow * 8} 6 ${-160 - p.brow * 8 - p.slant * 6}`} stroke="#ffffff" strokeWidth={9} strokeLinecap="round" fill="none" />
        <path d={`M-10 -108 L10 -108 L0 ${-90 + p.mouth * 4}Z`} fill={K.beakDark} stroke={ol.c(K.beakDark)} strokeWidth={ol.w(3.5)} strokeLinejoin="round" />
        <path d={`M-11 -112 L11 -112 L0 ${-94 - p.mouth * 8}Z`} fill={K.beak} stroke={ol.c(K.beak)} strokeWidth={ol.w(3.5)} strokeLinejoin="round" transform={`translate(0 ${-p.mouth * 4})`} />
      </g>
    </g>
  );
};
