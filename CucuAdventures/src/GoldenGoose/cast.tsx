import React from "react";
import { ink } from "../GaneshRaceV2/theme";
import { G, Pt } from "./theme";

// The cast of "The Goose with the Golden Eggs". Every character is drawn with its feet at (0,0), facing +x.
// Jack is front-facing with his face turned a little toward +x (three-quarter view); Goldie and the animals are side-on (one eye).
export type Expr = "smile" | "grin" | "sad" | "o" | "flat";
export interface Pose {
  look: Pt; // pupils, -1..1
  open: number; // eyelids (blink), 1 open → 0 shut
  mouth: number; // lip-sync opening 0..1
  expr: Expr;
  happy: boolean; // ^ ^ eyes
  wide: number; // surprised eyes 0..1
  big: number; // eyes "as wide as dinner plates" 0..1
  brow: number; // raised 0..1
  slant: number; // >0 worried/sad, <0 determined
  hop: number; // px off the ground
  tilt: number; // head tilt, degrees
  lean: number; // whole-body lean, degrees
  walk: number; // 0 standing → 1 walking
  phase: number; // step cycle, radians
  armL: number; // shoulder angle in degrees from hanging down (outward > 0, across the body < 0)
  armR: number;
  elbowL: number; // extra bend at the elbow, degrees (same sense as the shoulder)
  elbowR: number;
  crouch: number; // 0 standing → 1 knees bent low
  flap: number; // goose wings 0..1
  puff: number; // goose feathers puffed 0..1
  sit: number; // goose settled in the nest 0..1
  neck: number; // goose neck: −1 drooped … 0 … 1 stretched up
  droop: number; // sad droop 0..1
  toes: number; // Jack's toes wiggling out of his old boots 0..1
  newBoots: boolean;
  seat: number; // people: 0 standing → 1 sitting (on a bench/chair; the scene draws the seat, ~70 px high in world units at scale 0.9)
  noHat: boolean; // Jack without his straw hat (in bed)
  holdR?: React.ReactNode; // drawn at the right hand / wing tip
  holdL?: React.ReactNode;
  holdBoth?: React.ReactNode; // drawn between both hands
}

export const BASE: Pose = {
  look: [0.3, 0],
  open: 1,
  mouth: 0,
  expr: "smile",
  happy: false,
  wide: 0,
  big: 0,
  brow: 0,
  slant: 0,
  hop: 0,
  tilt: 0,
  lean: 0,
  walk: 0,
  phase: 0,
  armL: 10,
  armR: 10,
  elbowL: 8,
  elbowR: 8,
  crouch: 0,
  flap: 0,
  puff: 0,
  sit: 0,
  neck: 0,
  droop: 0,
  toes: 0,
  newBoots: false,
  seat: 0,
  noHat: false,
};

const rad = (d: number) => (d * Math.PI) / 180;

// Thin self-coloured outline: a deeper shade of each fill (the user's chosen look for this film)
export const LW = 2.6;
// Near-white fills get a soft warm grey instead (the deeper shade of a white tips into lilac)
const lineOf = (fill: string) => {
  const m = /^#([0-9a-f]{6})$/i.exec(fill);
  if (m) {
    const n = parseInt(m[1], 16);
    const lo = Math.min(n >> 16, (n >> 8) & 255, n & 255);
    if (lo > 215) return "#c4b09e";
  }
  return ink(fill);
};
export const ol = (fill: string, w = LW) => ({ stroke: lineOf(fill), strokeWidth: w, strokeLinejoin: "round" as const });
const FEAT = "#4a2c1e"; // facial feature lines (brows, mouths), drawn thin

// Eyes with a thin outline
const Eye: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly open?: number; readonly look?: Pt; readonly happy?: boolean; readonly wide?: number }> = ({
  x,
  y,
  r,
  open = 1,
  look = [0, 0],
  happy = false,
  wide = 0,
}) => {
  if (happy) return <path d={`M${x - r} ${y + r * 0.2} Q${x} ${y - r * 1.1} ${x + r} ${y + r * 0.2}`} stroke={FEAT} strokeWidth={r * 0.3} strokeLinecap="round" fill="none" />;
  if (open < 0.2) return <path d={`M${x - r} ${y} Q${x} ${y + r * 0.5} ${x + r} ${y}`} stroke={FEAT} strokeWidth={r * 0.28} strokeLinecap="round" fill="none" />;
  const ry = r * (1.2 + wide * 0.25) * Math.max(open, 0.08);
  const rx = r * (1 + wide * 0.15);
  const px = x + look[0] * r * 0.38;
  const py = y + look[1] * r * 0.4;
  const pr = r * 0.62 * (1 - wide * 0.15);
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#ffffff" stroke="#b9a89c" strokeWidth={LW * 0.9} />
      <ellipse cx={px} cy={py} rx={pr} ry={Math.min(pr, ry * 0.85)} fill="#3a2418" />
      <circle cx={px - pr * 0.35} cy={py - pr * 0.4} r={pr * 0.32} fill="#ffffff" />
    </g>
  );
};

// A rounded limb through 2–3 points: outline stroke under a colour stroke
const Limb: React.FC<{ readonly pts: Pt[]; readonly w: number; readonly color: string; readonly o?: number; readonly bend?: boolean }> = ({ pts, w, color, o = 5, bend }) => {
  const [a, b, c] = pts;
  const d = c ? (bend ? `M${a[0]} ${a[1]} L${b[0]} ${b[1]} L${c[0]} ${c[1]}` : `M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`) : `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`;
  return (
    <>
      <path d={d} stroke={ink(color)} strokeWidth={w + LW * 2 * (o / 5)} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  );
};

// Brows: raise lifts them, slant > 0 tilts them sad, < 0 cross
const Brows: React.FC<{ readonly l: Pt; readonly r: Pt; readonly w: number; readonly p: Pose; readonly color?: string; readonly sw?: number }> = ({ l, r, w, p, color = FEAT, sw = 5 }) => {
  const up = p.brow * 10 + p.wide * 6 + p.big * 10;
  const s = p.slant * 8;
  return (
    <g stroke={color} strokeWidth={sw} strokeLinecap="round" fill="none">
      <path d={`M${l[0] - w} ${l[1] - up + s} Q${l[0]} ${l[1] - up - 7} ${l[0] + w} ${l[1] - up - s}`} />
      <path d={`M${r[0] - w} ${r[1] - up - s} Q${r[0]} ${r[1] - up - 7} ${r[0] + w} ${r[1] - up + s}`} />
    </g>
  );
};
const Brow1: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly p: Pose; readonly sw?: number }> = ({ x, y, w, p, sw = 4 }) => {
  const up = p.brow * 8 + p.wide * 5;
  const s = p.slant * 6;
  return <path d={`M${x - w} ${y - up + s} Q${x} ${y - up - 5} ${x + w} ${y - up - s}`} stroke={FEAT} strokeWidth={sw} strokeLinecap="round" fill="none" />;
};

// A human mouth: closed shapes by expression, a talking oval while speaking
const Mouth: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly p: Pose }> = ({ x, y, w, p }) => {
  const m = p.mouth;
  if (m > 0.05 || p.expr === "grin") {
    const h = Math.max(m, p.expr === "grin" ? 0.75 : 0) * w * 0.95;
    const sad = p.expr === "sad";
    return (
      <g>
        <path
          d={
            sad
              ? `M${x - w * 0.6} ${y + h * 0.4} Q${x} ${y - h * 0.6} ${x + w * 0.6} ${y + h * 0.4} Q${x} ${y + h} ${x - w * 0.6} ${y + h * 0.4}Z`
              : `M${x - w} ${y - 2} Q${x} ${y + 4} ${x + w} ${y - 2} Q${x + w * 0.6} ${y + h + 6} ${x} ${y + h + 6} Q${x - w * 0.6} ${y + h + 6} ${x - w} ${y - 2}Z`
          }
          fill={G.mouth}
          stroke={ink(G.mouth)}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
        {h > w * 0.35 && !sad && <ellipse cx={x} cy={y + h * 0.8} rx={w * 0.45} ry={h * 0.25} fill="#ff7088" />}
        {!sad && <path d={`M${x - w * 0.7} ${y + 1} Q${x} ${y + 6} ${x + w * 0.7} ${y + 1} L${x + w * 0.6} ${y + 6} Q${x} ${y + 10} ${x - w * 0.6} ${y + 6}Z`} fill="#ffffff" />}
      </g>
    );
  }
  if (p.expr === "o") return <ellipse cx={x} cy={y + 6} rx={w * 0.34} ry={w * 0.46} fill={G.mouth} {...ol(G.mouth, 1.8)} />;
  if (p.expr === "sad") return <path d={`M${x - w * 0.6} ${y + 8} Q${x} ${y - 6} ${x + w * 0.6} ${y + 8}`} stroke={FEAT} strokeWidth={4} fill="none" strokeLinecap="round" />;
  if (p.expr === "flat") return <path d={`M${x - w * 0.5} ${y + 2} L${x + w * 0.5} ${y + 2}`} stroke={FEAT} strokeWidth={4} strokeLinecap="round" />;
  return <path d={`M${x - w * 0.85} ${y - 3} Q${x} ${y + w * 0.75} ${x + w * 0.85} ${y - 3}`} stroke={FEAT} strokeWidth={4} fill="none" strokeLinecap="round" />;
};

// Foot positions for walking (and the hop/scratch of birds)
const feet = (p: Pose, hx: number, stride = 16, lift = 22): [Pt, Pt] => {
  const w = p.walk;
  const liftL = Math.max(0, Math.sin(p.phase)) * lift * w;
  const liftR = Math.max(0, -Math.sin(p.phase)) * lift * w;
  const st = Math.cos(p.phase) * stride * w;
  return [
    [-hx + st, -liftL],
    [hx - st, -liftR],
  ];
};

const Held: React.FC<{ readonly at: Pt; readonly node?: React.ReactNode }> = ({ at, node }) => (node ? <g transform={`translate(${at[0]} ${at[1]})`}>{node}</g> : null);

// Shoulder → elbow → hand for an arm hanging from `sh` (side ±1)
const armPts = (sh: Pt, a: number, e: number, side: number, l1: number, l2: number): [Pt, Pt, Pt] => {
  const el: Pt = [sh[0] + side * Math.sin(rad(a)) * l1, sh[1] + Math.cos(rad(a)) * l1];
  const b = a + e;
  return [sh, el, [el[0] + side * Math.sin(rad(b)) * l2, el[1] + Math.cos(rad(b)) * l2]];
};

// ---------------------------------------------------------------- Jack, the young farmer (~600 px)
const Boot: React.FC<{ readonly at: Pt; readonly p: Pose; readonly t: number; readonly near: boolean }> = ({ at, p, t, near }) => {
  const col = p.newBoots ? G.bootNew : G.boot;
  const sole = p.newBoots ? "#5a2a1a" : "#4e3220";
  const cuff = p.newBoots ? "#e0563f" : "#a8774a";
  const wig = Math.sin(t * 16) * 3 * p.toes;
  return (
    <g transform={`translate(${at[0] + 6} ${at[1]})`}>
      {/* shaft with a turned-down cuff */}
      <path d="M-24 -50 L24 -50 L26 -16 L-26 -16Z" fill={col} {...ol(col)} />
      <path d="M-27 -54 Q0 -60 27 -54 L26 -42 Q0 -47 -26 -42Z" fill={cuff} {...ol(cuff)} />
      {/* laces */}
      <path d="M-9 -38 L9 -30 M9 -38 L-9 -30 M-9 -28 L9 -20 M9 -28 L-9 -20" stroke={p.newBoots ? G.gold : "#e8d9bf"} strokeWidth={2.6} strokeLinecap="round" />
      {/* rounded toe, pointing a little to the facing side */}
      <path d="M-28 -22 C-32 -6 -24 2 -12 2 L24 2 C40 2 46 -8 42 -18 C38 -30 22 -32 8 -28 L-26 -28Z" fill={col} {...ol(col)} />
      <path d="M-30 -2 L44 -2 Q46 6 38 7 L-24 7 Q-32 6 -30 -2Z" fill={sole} {...ol(sole)} />
      {p.newBoots ? (
        <path d="M14 -24 Q26 -26 32 -18" stroke="#ffd0c0" strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.85} />
      ) : (
        <g>
          {/* scuffs + a stitched patch on the shaft */}
          <path d="M-18 -10 l8 -3 M-4 -8 l6 -2" stroke="#6b4226" strokeWidth={2} strokeLinecap="round" />
          <rect x={10} y={-46} width={12} height={12} rx={2} fill="#c9a36a" {...ol("#c9a36a", 1.6)} transform="rotate(10 16 -40)" />
          {near && (
            <g>
              {/* the hole in the toe, a toe peeking out */}
              <ellipse cx={28} cy={-16} rx={9} ry={7} fill="#3a2418" />
              <circle cx={30 + p.toes * 4} cy={-16 + wig} r={5 + p.toes * 2.5} fill={G.skin} {...ol(G.skin, 1.6)} />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

export const Jack: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const c = p.crouch;
  const [fl, fr] = feet(p, 30, 22, 26);
  const drop = c * 74 + p.seat * 66 - Math.abs(Math.sin(p.phase)) * 10 * p.walk + Math.sin(t * 2.1) * 1.5;
  const hipL: Pt = [-30, -150 + drop];
  const hipR: Pt = [30, -150 + drop];
  const kneeL: Pt = p.seat > 0.5 ? [-52, hipL[1] + 18] : [(hipL[0] + fl[0]) / 2 - c * 34, (hipL[1] + fl[1]) / 2 - c * 6];
  const kneeR: Pt = p.seat > 0.5 ? [52, hipR[1] + 18] : [(hipR[0] + fr[0]) / 2 + c * 34, (hipR[1] + fr[1]) / 2 - c * 6];
  const shL: Pt = [-80, -312];
  const shR: Pt = [80, -312];
  const aL = armPts(shL, p.armL, p.elbowL, -1, 84, 80);
  const aR = armPts(shR, p.armR, p.elbowR, 1, 84, 80);
  const fx = 14; // face shift toward the facing side
  const er = 16 * (1 + p.big * 0.9);
  const both: Pt = [(aL[2][0] + aR[2][0]) / 2, (aL[2][1] + aR[2][1]) / 2];
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      {/* Legs + boots (in the walk, the near foot is the right one) */}
      <Limb pts={[hipL, kneeL, [fl[0], fl[1] - 34]]} w={40} color={G.overall} bend />
      <Limb pts={[hipR, kneeR, [fr[0], fr[1] - 34]]} w={40} color={G.overall} bend />
      {!p.newBoots && <rect x={kneeR[0] - 14} y={kneeR[1] - 14} width={26} height={24} rx={4} fill={G.patch2} {...ol(G.patch2, 1.57)} transform={`rotate(8 ${kneeR[0]} ${kneeR[1]})`} />}
      <Boot at={fl} p={p} t={t} near={false} />
      <Boot at={fr} p={p} t={t} near />
      {p.seat > 0.5 && <ellipse cx={0} cy={hipL[1] + 10} rx={98} ry={34} fill={G.overall} {...ol(G.overall)} />}
      <g transform={`translate(0 ${drop}) rotate(${p.lean} 0 -150)`}>
        {/* Shirt */}
        <path d="M-80 -322 Q-90 -250 -82 -168 L82 -168 Q90 -250 80 -322 Q0 -344 -80 -322Z" fill={G.shirt} {...ol(G.shirt, 2.25)} strokeLinejoin="round" />
        <path d="M-56 -320 L-56 -180 M56 -320 L56 -180" stroke={G.shirtDark} strokeWidth={5} opacity={0.6} />
        {/* Overalls: pants + bib + straps */}
        <path d="M-86 -222 L86 -222 L88 -140 Q0 -126 -88 -140Z" fill={G.overall} {...ol(G.overall, 2.25)} strokeLinejoin="round" />
        <path d="M-50 -296 L50 -296 L56 -220 L-56 -220Z" fill={G.overall} {...ol(G.overall, 2.25)} strokeLinejoin="round" />
        <path d="M-46 -292 L-66 -328 M46 -292 L66 -328" stroke={G.overallDark} strokeWidth={14} strokeLinecap="round" />
        <circle cx={-40} cy={-284} r={7} fill={G.gold} {...ol(G.gold, 1.35)} />
        <circle cx={40} cy={-284} r={7} fill={G.gold} {...ol(G.gold, 1.35)} />
        <rect x={-24} y={-268} width={48} height={34} rx={6} fill={G.overallDark} {...ol(G.overallDark, 1.57)} />
        {!p.newBoots && <rect x={-70} y={-200} width={34} height={30} rx={5} fill={G.patch1} {...ol(G.patch1, 1.57)} transform="rotate(-10 -53 -185)" />}
        {!p.newBoots && <path d="M-64 -190 l6 6 M-56 -196 l6 6 M-48 -190 l6 6" stroke={ink(G.patch1)} strokeWidth={2} />}
        {/* Neck + bandana */}
        <rect x={-20} y={-356} width={40} height={36} rx={10} fill={G.skinShade} {...ol(G.skinShade, 1.8)} />
        <path d="M-46 -334 Q0 -318 46 -334 L8 -292 Q2 -288 -4 -292Z" fill={G.bandana} {...ol(G.bandana, 2.02)} strokeLinejoin="round" />
        <circle cx={-14} cy={-322} r={3} fill="#fff" />
        <circle cx={12} cy={-318} r={3} fill="#fff" />
        <circle cx={0} cy={-304} r={3} fill="#fff" />
        {/* Head */}
        <g transform={`rotate(${p.tilt} 0 -350)`}>
          <ellipse cx={-84} cy={-428} rx={17} ry={23} fill={G.skin} {...ol(G.skin, 2.02)} />
          <path d="M-90 -434 q8 -4 10 6" stroke={G.skinShade} strokeWidth={4} fill="none" />
          <ellipse cx={6} cy={-432} rx={92} ry={88} fill={G.skin} {...ol(G.skin, 2.25)} />
          {/* Ginger hair under the hat */}
          <path d="M-90 -470 L-104 -446 L-86 -450 L-96 -420 L-78 -436 L-74 -470Z" fill={G.hair} {...ol(G.hair, 1.8)} strokeLinejoin="round" />
          <path d="M-60 -490 Q-30 -462 -6 -486 Q14 -458 40 -484 Q60 -462 84 -480 L80 -500 L-60 -500Z" fill={G.hair} {...ol(G.hair, 1.8)} strokeLinejoin="round" />
          {/* Face */}
          <ellipse cx={fx - 50} cy={-398} rx={16} ry={10} fill={G.cheek} opacity={0.55} />
          <ellipse cx={fx + 56} cy={-398} rx={16} ry={10} fill={G.cheek} opacity={0.55} />
          {[
            [-58, -410],
            [-46, -404],
            [-54, -398],
            [48, -410],
            [60, -404],
            [52, -398],
          ].map(([x, y], i) => (
            <circle key={i} cx={fx + x} cy={y} r={2.6} fill="#c96a3a" />
          ))}
          <Eye x={fx - 28} y={-440} r={er} open={p.open} look={p.look} happy={p.happy} wide={p.wide} />
          <Eye x={fx + 32} y={-440} r={er} open={p.open} look={p.look} happy={p.happy} wide={p.wide} />
          <Brows l={[fx - 28, -468 - p.big * 12]} r={[fx + 32, -468 - p.big * 12]} w={14} p={p} color={G.hairDark} sw={6} />
          <ellipse cx={fx + 4} cy={-410} rx={12} ry={10} fill={G.skinShade} {...ol(G.skinShade, 1.57)} />
          <Mouth x={fx + 2} y={-378} w={22} p={p} />
          {p.noHat ? (
            <path d="M-88 -440 Q-96 -530 6 -528 Q104 -530 96 -440 Q80 -490 50 -486 Q30 -510 6 -490 Q-20 -512 -40 -488 Q-70 -494 -88 -440Z" fill={G.hair} {...ol(G.hair)} />
          ) : (
            <>
          <g transform="rotate(-4 6 -500)">
            <path d="M-70 -502 Q-74 -588 6 -592 Q86 -588 82 -502Z" fill={G.hat} {...ol(G.hat, 2.25)} strokeLinejoin="round" />
            <path d="M-72 -528 Q6 -538 84 -528 L83 -508 Q6 -516 -71 -508Z" fill={G.hatBand} {...ol(G.hatBand, 1.8)} strokeLinejoin="round" />
            <ellipse cx={6} cy={-500} rx={142} ry={24} fill={G.hat} {...ol(G.hat, 2.25)} />
            <path d="M-110 -500 Q6 -486 122 -500" stroke={G.hatDark} strokeWidth={4} fill="none" />
            <path d="M-40 -560 l8 14 M0 -572 l6 14 M40 -562 l6 14" stroke={G.hatDark} strokeWidth={4} strokeLinecap="round" />
            {!p.newBoots && <path d="M112 -508 l14 10 M118 -514 l16 4" stroke={G.hatDark} strokeWidth={4} strokeLinecap="round" />}
          </g>
            </>
          )}
        </g>
        {/* Arms: rolled-up sleeves, bare forearms */}
        {[aL, aR].map((a, i) => (
          <g key={i}>
            <Limb pts={[a[0], a[1]]} w={34} color={G.shirt} />
            <Limb pts={[a[1], a[2]]} w={26} color={G.skin} />
            <circle cx={a[1][0]} cy={a[1][1]} r={17} fill={G.shirtDark} {...ol(G.shirtDark, 1.8)} />
            <circle cx={a[2][0]} cy={a[2][1]} r={18} fill={G.skin} {...ol(G.skin, 2.02)} />
          </g>
        ))}
        <Held at={aR[2]} node={p.holdR} />
        <Held at={aL[2]} node={p.holdL} />
        <Held at={both} node={p.holdBoth} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- Goldie, the white goose (~260 px)
const WebFoot: React.FC<{ readonly at: Pt }> = ({ at: [x, y] }) => (
  <path d={`M${x - 10} ${y} L${x + 28} ${y} L${x + 32} ${y - 6} L${x + 18} ${y - 4} L${x + 22} ${y - 12} L${x + 6} ${y - 6} L${x} ${y - 14}Z`} fill={G.bill} {...ol(G.bill, 1.8)} strokeLinejoin="round" />
);

const Wing: React.FC<{ readonly a: number; readonly fill: string; readonly s?: number }> = ({ a, fill, s = 1 }) => (
  <g transform={`translate(10 -112) rotate(${-a}) scale(${s})`}>
    <path d="M30 0 C10 -16 -60 -18 -96 8 C-110 18 -118 30 -112 36 C-90 30 -76 40 -60 34 C-46 46 -26 40 -14 34 C6 36 26 22 30 0Z" fill={fill} {...ol(fill, 2.25)} strokeLinejoin="round" />
    <path d="M-30 14 Q-58 22 -80 22 M-22 4 Q-50 8 -70 6" stroke={G.gooseShade} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

// Goldie's neck as a filled outline: a quadratic centre line from inside the body to the head, offset to a tapering width.
// Also the collar band (wrapping round the neck where it leaves the body) and where its bow sits.
const neckShape = (h: Pt, stretch: number) => {
  const B: Pt = [26, -96];
  const E: Pt = [h[0] - 4, h[1] + 16];
  const C: Pt = [74 + stretch * 4, (B[1] + E[1]) / 2 + 10];
  const at = (u: number): Pt => [(1 - u) ** 2 * B[0] + 2 * (1 - u) * u * C[0] + u * u * E[0], (1 - u) ** 2 * B[1] + 2 * (1 - u) * u * C[1] + u * u * E[1]];
  const tan = (u: number): Pt => {
    const dx = 2 * (1 - u) * (C[0] - B[0]) + 2 * u * (E[0] - C[0]);
    const dy = 2 * (1 - u) * (C[1] - B[1]) + 2 * u * (E[1] - C[1]);
    const d = Math.hypot(dx, dy) || 1;
    return [dx / d, dy / d];
  };
  const hw = (u: number) => 31 - u * 9;
  const edge = (u: number, side: number): Pt => {
    const [x, y] = at(u);
    const [tx, ty] = tan(u);
    return [x - ty * hw(u) * side, y + tx * hw(u) * side];
  };
  const N = 12;
  const us = new Array(N + 1).fill(0).map((_, i) => i / N);
  const pt = ([x, y]: Pt) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const left = us.map((u) => edge(u, 1));
  const right = us.map((u) => edge(u, -1)).reverse();
  const d = `M${pt(left[0])} ${left
    .slice(1)
    .map((q) => `L${pt(q)}`)
    .join(" ")} ${right.map((q) => `L${pt(q)}`).join(" ")}Z`;
  // the collar: a band between two cross-sections, bowed downward like a ring seen from the side
  const [u0, u1] = [0.34, 0.47];
  const a0 = edge(u0, 1);
  const a1 = edge(u1, 1);
  const b0 = edge(u0, -1);
  const b1 = edge(u1, -1);
  const sag = 7;
  const collar = `M${pt(a1)} Q${pt([(a1[0] + b1[0]) / 2, (a1[1] + b1[1]) / 2 + sag])} ${pt(b1)} L${pt(b0)} Q${pt([(a0[0] + b0[0]) / 2, (a0[1] + b0[1]) / 2 + sag])} ${pt(a0)}Z`;
  const m0 = edge((u0 + u1) / 2, 1);
  const m1 = edge((u0 + u1) / 2, -1);
  const collarHi = `M${pt([m0[0] + (m1[0] - m0[0]) * 0.15, m0[1] + (m1[1] - m0[1]) * 0.15 + 2])} Q${pt([(m0[0] + m1[0]) / 2, (m0[1] + m1[1]) / 2 + sag - 2])} ${pt([m0[0] + (m1[0] - m0[0]) * 0.75, m0[1] + (m1[1] - m0[1]) * 0.75 + 2])}`;
  const [tx, ty] = tan((u0 + u1) / 2);
  return { d, collar, collarHi, bow: edge((u0 + u1) / 2, 1.02) as Pt, bowRot: (Math.atan2(ty, tx) * 180) / Math.PI + 90 };
};

export const goldieHead = (p: Pose): Pt => [78 + p.neck * 14 + p.droop * 26, -230 - p.neck * 36 + p.droop * 64 + p.sit * 40];

export const Goose: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const [fl, fr] = feet(p, 16, 18, 18);
  const waddle = Math.sin(p.phase) * 7 * p.walk;
  const bob = -Math.abs(Math.sin(p.phase)) * 6 * p.walk + Math.sin(t * 2.4) * 1.5;
  const sitDrop = p.sit * 40;
  const k = 1 + p.puff * 0.14;
  const flapA = p.flap * (55 + Math.sin(t * 24) * 45);
  const [hx, hy] = goldieHead(p);
  const neck = neckShape([hx, hy], p.neck);
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      {p.sit < 0.6 && (
        <g opacity={1 - p.sit}>
          <Limb pts={[[-14, -44], fl]} w={10} color={G.bill} o={4} />
          <Limb pts={[[16, -44], fr]} w={10} color={G.bill} o={4} />
          <WebFoot at={fl} />
          <WebFoot at={fr} />
        </g>
      )}
      <g transform={`translate(0 ${bob + sitDrop}) rotate(${p.lean + waddle} 0 -60)`}>
        {/* Far wing shows when she flaps */}
        {p.flap > 0.05 && <Wing a={flapA + 16} fill={G.gooseShade} s={0.95} />}
        {/* Neck: one smooth tapered shape from deep in the body up to the head */}
        <path d={neck.d} fill={G.goose} {...ol(G.goose)} />
        <g transform={`scale(${k}) translate(0 ${(1 - k) * 60})`}>
          {/* Tail */}
          <path d="M-84 -106 L-128 -150 L-114 -110 L-140 -120 L-100 -82Z" fill={G.goose} {...ol(G.goose)} />
          {/* Body */}
          <ellipse cx={-8} cy={-88} rx={94} ry={60} fill={G.goose} {...ol(G.goose)} />
          <path d="M-80 -60 Q-8 -24 70 -62" stroke={G.gooseShade} strokeWidth={10} fill="none" strokeLinecap="round" />
        </g>
        {/* The neck again over the body (no outline), so it rises smoothly out of the chest */}
        <path d={neck.d} fill={G.goose} />
        {/* Golden collar wrapped all the way round the neck, with a bow at the front */}
        <path d={neck.collar} fill={G.ribbon} {...ol(G.ribbon)} />
        <path d={neck.collarHi} stroke="#fff1a8" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.9} />
        <g transform={`translate(${neck.bow[0]} ${neck.bow[1]}) rotate(${neck.bowRot + Math.sin(t * 2) * 4})`}>
          <path d="M0 0 L-8 22 L-2 20 L2 26 L6 4Z" fill={G.ribbonDark} {...ol(G.ribbonDark)} />
          <path d="M0 0 C-20 -16 -24 12 0 0 C20 -16 24 12 0 0Z" fill={G.ribbon} {...ol(G.ribbon)} />
          <circle r={5} fill={G.ribbonDark} {...ol(G.ribbonDark)} />
        </g>
        {/* Near wing (folded, lifts to flap) */}
        <Wing a={flapA} fill={G.gooseWing} />
        {/* Head */}
        <g transform={`rotate(${p.tilt} ${hx} ${hy})`}>
          <circle cx={hx} cy={hy} r={40} fill={G.goose} {...ol(G.goose, 2.25)} />
          <circle cx={hx + 6} cy={hy + 14} r={9} fill={G.cheek} opacity={0.5} />
          <Eye x={hx + 12} y={hy - 10} r={11.5 * (1 + p.big * 0.6)} open={p.open} look={p.look} happy={p.happy} wide={p.wide} />
          <Brow1 x={hx + 12} y={hy - 32} w={9} p={p} />
          {/* Bill: the lower half drops open to honk */}
          <g transform={`rotate(${p.mouth * 26} ${hx + 30} ${hy + 6})`}>
            <path d={`M${hx + 30} ${hy + 4} Q${hx + 58} ${hy + 8} ${hx + 66} ${hy + 10} Q${hx + 50} ${hy + 20} ${hx + 30} ${hy + 16}Z`} fill={G.billDark} {...ol(G.billDark, 1.8)} strokeLinejoin="round" />
          </g>
          <path d={`M${hx + 28} ${hy - 8} Q${hx + 62} ${hy - 8} ${hx + 74} ${hy + 6} Q${hx + 56} ${hy + 10} ${hx + 30} ${hy + 8}Z`} fill={G.bill} {...ol(G.bill, 2.02)} strokeLinejoin="round" />
          <circle cx={hx + 30} cy={hy - 10} r={8} fill={G.bill} {...ol(G.bill, 1.57)} />
          <circle cx={hx + 58} cy={hy - 2} r={2.2} fill={FEAT} />
        </g>
        <Held at={[hx + 70, hy + 6]} node={p.holdR} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- background animals (no lines)
// A chicken (~130 px): hen or rooster. peck 0..1 tips the head to the ground; crow 0..1 throws it back.
export const Chicken: React.FC<{ readonly t: number; readonly body?: string; readonly rooster?: boolean; readonly peck?: number; readonly crow?: number; readonly seed?: number; readonly blinkOpen?: number }> = ({
  t,
  body = "#c8743a",
  rooster = false,
  peck = 0,
  crow = 0,
  seed = 0,
}) => {
  const head = peck * 52 - crow * 30;
  const legs = Math.sin(t * 3 + seed) * 2;
  return (
    <g>
      <path d={`M-10 -40 L-12 0 M14 -40 L16 ${legs}`} stroke={ink("#ffa62b")} strokeWidth={9.5} strokeLinecap="round" />
      <path d={`M-10 -40 L-12 0 M14 -40 L16 ${legs}`} stroke="#ffa62b" strokeWidth={5} strokeLinecap="round" />
      {/* Tail */}
      {rooster ? (
        <g>
          <path d="M-46 -78 C-90 -100 -106 -150 -84 -170 C-78 -130 -64 -110 -40 -100Z" fill="#2e7d6b" {...ol("#2e7d6b", 1.8)} strokeLinejoin="round" />
          <path d="M-50 -70 C-104 -80 -120 -130 -100 -150 C-90 -112 -70 -96 -44 -90Z" fill="#e8473c" {...ol("#e8473c", 1.8)} strokeLinejoin="round" />
        </g>
      ) : (
        <path d="M-44 -70 C-70 -86 -78 -120 -60 -130 C-56 -104 -46 -96 -34 -90Z" fill={body} {...ol(body, 1.8)} strokeLinejoin="round" />
      )}
      <ellipse cx={0} cy={-68} rx={52} ry={38} fill={body} {...ol(body, 2.02)} />
      <path d="M-30 -70 Q-6 -50 18 -66" stroke={ink(body)} strokeWidth={2.5} fill="none" opacity={0.6} />
      <g transform={`rotate(${head} 28 -84)`}>
        <circle cx={38} cy={-104} r={24} fill={body} {...ol(body, 2.02)} />
        <path d={rooster ? "M24 -124 q4 -20 12 -6 q6 -22 14 -4 q8 -16 12 2Z" : "M30 -124 q6 -12 12 -2 q6 -10 10 2Z"} fill="#ff2d55" {...ol("#ff2d55", 1.57)} strokeLinejoin="round" />
        <path d={`M58 -110 L76 ${-104 + crow * 4} L58 -98Z`} fill="#ffc21a" {...ol("#ffc21a", 1.57)} strokeLinejoin="round" />
        {crow > 0.3 && <path d="M58 -100 L72 -90 L58 -96Z" fill="#f0a000" {...ol("#f0a000", 1.35)} />}
        <path d="M56 -96 q-2 14 6 14 q6 -4 0 -14Z" fill="#ff2d55" {...ol("#ff2d55", 1.35)} />
        <circle cx={46} cy={-110} r={4.5} fill={FEAT} />
        <circle cx={44.5} cy={-111.5} r={1.5} fill="#fff" />
      </g>
    </g>
  );
};

// A goat (~220 px), side-on. chew 0..1 works the jaw; bleat 0..1 opens the mouth.
export const Goat: React.FC<{ readonly t: number; readonly body?: string; readonly spot?: string; readonly chew?: number; readonly bleat?: number; readonly seed?: number }> = ({
  t,
  body = "#f4efe6",
  spot = "#b88a5a",
  chew = 0,
  bleat = 0,
  seed = 0,
}) => {
  const jaw = chew * Math.abs(Math.sin(t * 9 + seed)) * 6 + bleat * 14;
  const tail = Math.sin(t * 6 + seed) * 8;
  return (
    <g>
      {[-52, -30, 40, 62].map((x, i) => (
        <g key={x}>
          <path d={`M${x} -70 L${x + (i % 2 ? 2 : -2)} -4`} stroke={ink(body)} strokeWidth={18} strokeLinecap="round" />
          <path d={`M${x} -70 L${x + (i % 2 ? 2 : -2)} -4`} stroke={i % 2 ? body : "#e2dacb"} strokeWidth={13} strokeLinecap="round" />
          <rect x={x - 9} y={-10} width={18} height={12} rx={3} fill="#5a3b28" />
        </g>
      ))}
      <path d={`M-80 -110 q-20 ${-10 + tail} -14 -30`} stroke={ink(body)} strokeWidth={12} strokeLinecap="round" fill="none" />
      <path d={`M-80 -110 q-20 ${-10 + tail} -14 -30`} stroke={body} strokeWidth={7} strokeLinecap="round" fill="none" />
      <ellipse cx={4} cy={-100} rx={90} ry={44} fill={body} {...ol(body, 2.25)} />
      <ellipse cx={-30} cy={-108} rx={26} ry={16} fill={spot} opacity={0.8} />
      <ellipse cx={30} cy={-88} rx={16} ry={10} fill={spot} opacity={0.8} />
      {/* Neck + head */}
      <path d="M60 -120 L92 -170 L118 -150 L88 -96Z" fill={body} {...ol(body, 2.25)} strokeLinejoin="round" />
      <g transform={`rotate(${Math.sin(t * 1.3 + seed) * 4} 96 -160)`}>
        <path d="M86 -186 q-6 -40 -30 -46 q14 22 14 46Z" fill="#cdbfa4" {...ol("#cdbfa4", 1.8)} strokeLinejoin="round" />
        <path d="M100 -186 q2 -40 -18 -52 q8 24 6 50Z" fill="#cdbfa4" {...ol("#cdbfa4", 1.8)} strokeLinejoin="round" />
        <path d="M76 -170 L44 -160 L70 -150Z" fill={body} {...ol(body, 1.8)} strokeLinejoin="round" />
        <path d="M84 -186 Q124 -196 146 -160 Q154 -144 140 -138 L104 -140 Q80 -150 84 -186Z" fill={body} {...ol(body, 2.25)} strokeLinejoin="round" />
        <path d={`M108 ${-140 + jaw * 0.4} Q126 ${-128 + jaw} 140 ${-136 + jaw * 0.5}`} stroke={FEAT} strokeWidth={3} fill={bleat > 0.2 ? "#7a1f2b" : "none"} strokeLinecap="round" />
        <path d={`M116 ${-134 + jaw * 0.6} q-4 22 6 34 q6 -16 4 -32Z`} fill="#cdbfa4" {...ol("#cdbfa4", 1.57)} strokeLinejoin="round" />
        <circle cx={112} cy={-166} r={5.5} fill={FEAT} />
        <circle cx={110.5} cy={-167.5} r={1.8} fill="#fff" />
        <ellipse cx={144} cy={-150} rx={3} ry={2} fill={FEAT} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- other people: Henry, the Goldsmith, Emma, Noah, Lily
// One front-facing body (feet at 0,0, face turned a little toward +x) dressed by a preset.
export interface PersonLook {
  readonly skin: string;
  readonly hair: string;
  readonly hairStyle: "white-wisps" | "bald-sides" | "ponytail" | "cap" | "curly";
  readonly beard?: "white-full" | "mustache";
  readonly top: string;
  readonly bottom: string;
  readonly outfit: "vest-trousers" | "apron" | "dress" | "tee-shorts";
  readonly extra: string; // vest / apron / bow / cap colour
  readonly shoes: string;
  readonly glasses?: boolean;
  readonly kid?: boolean;
  readonly belly?: number;
  readonly backpack?: string;
}
export type PersonName = "HENRY" | "GOLDSMITH" | "EMMA" | "NOAH" | "LILY";
export const LOOKS: Record<PersonName, PersonLook> = {
  HENRY: { skin: "#f2c2a0", hair: "#f4f1ea", hairStyle: "white-wisps", beard: "white-full", top: "#f4ecd8", bottom: "#8a6142", outfit: "vest-trousers", extra: "#4f9a6a", shoes: "#5a3a22", glasses: true, belly: 0.3 },
  GOLDSMITH: { skin: "#e7b38e", hair: "#8a8a92", hairStyle: "bald-sides", beard: "mustache", top: "#f7f0e2", bottom: "#4f4a6a", outfit: "apron", extra: "#6a5acd", shoes: "#3f2f28", glasses: true, belly: 0.7 },
  EMMA: { skin: "#f7cba8", hair: "#7a3b1e", hairStyle: "ponytail", top: "#ff8fa8", bottom: "#ff8fa8", outfit: "dress", extra: "#e8473c", shoes: "#e8473c", kid: true },
  NOAH: { skin: "#c98e66", hair: "#2e1f18", hairStyle: "cap", top: "#5fb3e8", bottom: "#4a5a7a", outfit: "tee-shorts", extra: "#ffb02e", shoes: "#ffffff", kid: true },
  LILY: { skin: "#f9d3b4", hair: "#e3a83a", hairStyle: "curly", top: "#b39ddb", bottom: "#7e6bc4", outfit: "dress", extra: "#7fd3a8", shoes: "#7e6bc4", kid: true, backpack: "#7fd3a8" },
};
// head height above the feet in local units (for gaze and name tags)
export const personHead = (l: PersonLook) => (l.kid ? 300 : 420);

// A slightly deeper tone of a colour (for details)
const deeper = (c: string) => ink(c);

export const Person: React.FC<{ readonly t: number; readonly p: Pose; readonly look: PersonLook }> = ({ t, p, look: L }) => {
  const k = !!L.kid;
  const hipY = k ? -96 : -146;
  const shY = k ? -206 : -300;
  const neckY = k ? -214 : -320;
  const headY = k ? -300 : -420;
  const hr = 86;
  const bw = k ? 56 : 78 + (L.belly ?? 0) * 18;
  const [fl, fr] = feet(p, k ? 22 : 28, 20, 22);
  const drop = p.crouch * (k ? 46 : 70) + p.seat * (k ? 40 : 62) - Math.abs(Math.sin(p.phase)) * 8 * p.walk + Math.sin(t * 2 + (k ? 1 : 2)) * 1.4;
  const hipL: Pt = [-(k ? 22 : 28), hipY + drop];
  const hipR: Pt = [k ? 22 : 28, hipY + drop];
  const kneeL: Pt = p.seat > 0.5 ? [hipL[0] - 20, hipL[1] + 16] : [(hipL[0] + fl[0]) / 2 - p.crouch * 26, (hipL[1] + fl[1]) / 2];
  const kneeR: Pt = p.seat > 0.5 ? [hipR[0] + 20, hipR[1] + 16] : [(hipR[0] + fr[0]) / 2 + p.crouch * 26, (hipR[1] + fr[1]) / 2];
  const bare = L.outfit === "dress" || L.outfit === "tee-shorts";
  const legC = bare ? L.skin : L.bottom;
  const shL: Pt = [-bw - 2, shY];
  const shR: Pt = [bw + 2, shY];
  const al = k ? 60 : 80;
  const aL = armPts(shL, p.armL, p.elbowL, -1, al, al - 4);
  const aR = armPts(shR, p.armR, p.elbowR, 1, al, al - 4);
  const both: Pt = [(aL[2][0] + aR[2][0]) / 2, (aL[2][1] + aR[2][1]) / 2];
  const fx = 12;
  const er = (k ? 17 : 13) * (1 + p.big * 0.9);
  const eyeY = headY - (k ? 4 : 8);
  const mid = (shY + hipY) / 2;
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      {L.backpack && <rect x={-bw - 14} y={shY + 10 + drop} width={2 * bw + 28} height={k ? 100 : 130} rx={24} fill={L.backpack} {...ol(L.backpack)} />}
      {/* Legs + shoes */}
      <Limb pts={[hipL, kneeL, [fl[0], fl[1] - 16]]} w={k ? 26 : 36} color={legC} bend />
      <Limb pts={[hipR, kneeR, [fr[0], fr[1] - 16]]} w={k ? 26 : 36} color={legC} bend />
      {L.outfit === "tee-shorts" && [hipL, hipR].map((h, i) => <rect key={i} x={h[0] - 20} y={h[1] - 6} width={40} height={40} rx={10} fill={L.bottom} {...ol(L.bottom)} />)}
      {[fl, fr].map(([x, y], i) => (
        <g key={i} transform={`translate(${x + 4} ${y})`}>
          <path d="M-20 -18 Q-24 2 -10 2 L22 2 Q34 2 32 -10 Q28 -22 10 -22 L-18 -22Z" fill={L.shoes} {...ol(L.shoes)} />
          {L.shoes === "#ffffff" && <path d="M-20 -3 L32 -3" stroke="#e8473c" strokeWidth={4} />}
        </g>
      ))}
      <g transform={`translate(0 ${drop}) rotate(${p.lean} 0 ${hipY})`}>
        {p.seat > 0.5 && <ellipse cx={0} cy={hipY + 6} rx={bw + 10} ry={k ? 22 : 28} fill={L.outfit === "dress" ? L.top : L.bottom} {...ol(L.outfit === "dress" ? L.top : L.bottom)} />}
        {/* Body */}
        {L.outfit === "dress" ? (
          <path d={`M${-bw + 6} ${shY - 8} Q0 ${shY - 22} ${bw - 6} ${shY - 8} L${bw + 26} ${hipY + 26} Q0 ${hipY + 40} ${-bw - 26} ${hipY + 26}Z`} fill={L.top} {...ol(L.top)} />
        ) : (
          <>
            <path d={`M${-bw} ${shY - 8} Q${-bw - 12} ${mid} ${-bw - 2} ${hipY + 20} L${bw + 2} ${hipY + 20} Q${bw + 12} ${mid} ${bw} ${shY - 8} Q0 ${shY - 26} ${-bw} ${shY - 8}Z`} fill={L.top} {...ol(L.top)} />
            {L.outfit !== "tee-shorts" && <path d={`M${-bw - 2} ${hipY - 10} L${bw + 2} ${hipY - 10} L${bw + 4} ${hipY + 26} Q0 ${hipY + 36} ${-bw - 4} ${hipY + 26}Z`} fill={L.bottom} {...ol(L.bottom)} />}
          </>
        )}
        {L.outfit === "dress" && <path d={`M${-bw - 14} ${hipY + 4} Q0 ${hipY + 18} ${bw + 14} ${hipY + 4}`} stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.7} />}
        {L.outfit === "vest-trousers" && (
          <>
            {/* a proper buttoned waistcoat over the shirt: one piece with a V-neck, pockets and buttons */}
            <path
              d={`M${-bw} ${shY - 4} L-30 ${shY - 10} L0 ${mid - 12} L30 ${shY - 10} L${bw} ${shY - 4} Q${bw + 10} ${mid} ${bw + 4} ${hipY + 8} L6 ${hipY + 16} L0 ${hipY + 6} L-6 ${hipY + 16} L${-bw - 4} ${hipY + 8} Q${-bw - 10} ${mid} ${-bw} ${shY - 4}Z`}
              fill={L.extra}
              {...ol(L.extra)}
            />
            <path d={`M0 ${mid - 12} L0 ${hipY + 6}`} stroke={deeper(L.extra)} strokeWidth={2.4} />
            {[0, 1, 2].map((k) => (
              <circle key={k} cx={-9} cy={mid + 4 + k * 26} r={4.5} fill="#f2d07a" {...ol("#f2d07a", 1.4)} />
            ))}
            <path d={`M${-bw + 18} ${mid + 34} l26 0 M${bw - 44} ${mid + 34} l26 0`} stroke={deeper(L.extra)} strokeWidth={3} strokeLinecap="round" />
            {/* shirt collar */}
            <path d={`M-30 ${shY - 10} L-6 ${shY + 8} L-2 ${shY - 14}Z M30 ${shY - 10} L6 ${shY + 8} L2 ${shY - 14}Z`} fill={L.top} {...ol(L.top)} />
            {/* belt with a buckle */}
            <rect x={-bw - 4} y={hipY + 12} width={2 * bw + 8} height={14} rx={4} fill="#5a3a22" {...ol("#5a3a22", 1.6)} />
            <rect x={-12} y={hipY + 10} width={24} height={18} rx={3} fill="none" stroke="#e8c45a" strokeWidth={3.5} />
          </>
        )}
        {L.outfit === "apron" && (
          <>
            <path d={`M${-bw * 0.62} ${shY + 14} L${bw * 0.62} ${shY + 14} L${bw * 0.8} ${hipY + 30} Q0 ${hipY + 40} ${-bw * 0.8} ${hipY + 30}Z`} fill={L.extra} {...ol(L.extra)} />
            <path d={`M${-bw * 0.62} ${shY + 14} L${-bw * 0.4} ${shY - 14} M${bw * 0.62} ${shY + 14} L${bw * 0.4} ${shY - 14}`} stroke={L.extra} strokeWidth={8} strokeLinecap="round" />
            <rect x={-26} y={mid} width={52} height={34} rx={6} fill={deeper(L.extra)} />
            <path d={`M-8 ${mid + 24} l8 -14 l8 14`} stroke={G.gold} strokeWidth={3} fill="none" />
          </>
        )}
        {L.outfit === "tee-shorts" && <path d={`M${-bw * 0.6} ${mid - 6} L${bw * 0.6} ${mid - 6}`} stroke={L.extra} strokeWidth={10} strokeLinecap="round" />}
        {/* Neck */}
        <rect x={-16} y={neckY - 20} width={32} height={30} rx={10} fill={L.skin} {...ol(L.skin)} />
        {/* Head */}
        <g transform={`rotate(${p.tilt} 0 ${neckY})`}>
          {L.hairStyle === "ponytail" && <path d={`M-70 ${headY - 40} Q-140 ${headY - 10} -120 ${headY + 70} Q-96 ${headY + 20} -60 ${headY}Z`} fill={L.hair} {...ol(L.hair)} />}
          {L.hairStyle === "curly" &&
            [-80, -50, 50, 80, -90, 90].map((x, i) => <circle key={i} cx={x} cy={headY + (i > 3 ? 40 : -50 + Math.abs(x) * 0.3)} r={34} fill={L.hair} {...ol(L.hair)} />)}
          <ellipse cx={-hr + 6} cy={headY + 4} rx={14} ry={19} fill={L.skin} {...ol(L.skin)} />
          <ellipse cx={4} cy={headY} rx={hr} ry={hr - 4} fill={L.skin} {...ol(L.skin)} />
          {L.hairStyle === "white-wisps" && (
            <>
              <path d={`M-80 ${headY - 10} Q-96 ${headY - 50} -70 ${headY - 60} Q-60 ${headY - 30} -76 ${headY + 4}Z M84 ${headY - 10} Q100 ${headY - 50} 76 ${headY - 60} Q66 ${headY - 30} 82 ${headY + 4}Z`} fill={L.hair} {...ol(L.hair)} />
              <path d={`M-20 ${headY - hr + 4} q10 -26 22 -4 q8 -20 18 2`} stroke={deeper(L.hair)} strokeWidth={4} fill="none" strokeLinecap="round" />
            </>
          )}
          {L.hairStyle === "bald-sides" && (
            <>
              <path d={`M-84 ${headY - 14} Q-96 ${headY + 20} -78 ${headY + 36} Q-70 ${headY + 4} -70 ${headY - 20}Z M88 ${headY - 14} Q100 ${headY + 20} 82 ${headY + 36} Q74 ${headY + 4} 74 ${headY - 20}Z`} fill={L.hair} {...ol(L.hair)} />
              <ellipse cx={-26} cy={headY - 58} rx={18} ry={8} fill="#ffffff" opacity={0.4} />
            </>
          )}
          {L.hairStyle === "ponytail" && (
            <>
              <path d={`M-84 ${headY + 10} Q-96 ${headY - 96} 4 ${headY - 92} Q100 ${headY - 96} 90 ${headY + 4} Q70 ${headY - 50} 30 ${headY - 50} Q-10 ${headY - 34} -40 ${headY - 52} Q-70 ${headY - 40} -84 ${headY + 10}Z`} fill={L.hair} {...ol(L.hair)} />
              <g transform={`translate(-74 ${headY - 50}) rotate(${-20 + Math.sin(t * 2) * 4})`}>
                <path d="M0 0 C-26 -18 -30 14 0 0 C26 -18 30 14 0 0Z" fill={L.extra} {...ol(L.extra)} />
                <circle r={7} fill={L.extra} {...ol(L.extra)} />
              </g>
            </>
          )}
          {L.hairStyle === "curly" && (
            <path d={`M-84 ${headY - 10} Q-90 ${headY - 100} 4 ${headY - 96} Q96 ${headY - 100} 90 ${headY - 10} Q70 ${headY - 46} 40 ${headY - 40} Q20 ${headY - 66} 0 ${headY - 44} Q-24 ${headY - 66} -44 ${headY - 40} Q-70 ${headY - 46} -84 ${headY - 10}Z`} fill={L.hair} {...ol(L.hair)} />
          )}
          {L.hairStyle === "cap" && (
            <>
              <path d={`M-82 ${headY - 6} Q-80 ${headY - 102} 6 ${headY - 102} Q88 ${headY - 102} 90 ${headY - 6} Q0 ${headY - 30} -82 ${headY - 6}Z`} fill={L.extra} {...ol(L.extra)} />
              <path d={`M20 ${headY - 30} Q90 ${headY - 40} 140 ${headY - 16} Q90 ${headY - 6} 20 ${headY - 12}Z`} fill={L.extra} {...ol(L.extra)} />
              <circle cx={6} cy={headY - 100} r={8} fill={deeper(L.extra)} />
              <path d={`M-84 ${headY} q-6 20 6 30 M-70 ${headY - 8} q-4 16 4 22`} stroke={L.hair} strokeWidth={8} strokeLinecap="round" fill="none" />
            </>
          )}
          {/* Face */}
          <ellipse cx={fx - 46} cy={headY + 30} rx={14} ry={9} fill={G.cheek} opacity={0.5} />
          <ellipse cx={fx + 52} cy={headY + 30} rx={14} ry={9} fill={G.cheek} opacity={0.5} />
          <Eye x={fx - 26} y={eyeY} r={er} open={p.open} look={p.look} happy={p.happy} wide={p.wide} />
          <Eye x={fx + 30} y={eyeY} r={er} open={p.open} look={p.look} happy={p.happy} wide={p.wide} />
          {L.glasses && (
            <g stroke={L.hairStyle === "bald-sides" ? "#b08a3a" : "#8a7a6a"} strokeWidth={3.5} fill="none">
              <circle cx={fx - 26} cy={eyeY} r={er + 9} />
              <circle cx={fx + 30} cy={eyeY} r={er + 9} />
              <path d={`M${fx - 26 + er + 9} ${eyeY} L${fx + 30 - er - 9} ${eyeY}`} />
            </g>
          )}
          {L.hairStyle === "white-wisps" ? (
            <g stroke="#ffffff" strokeWidth={9} strokeLinecap="round" fill="none">
              <path d={`M${fx - 46} ${eyeY - 30 - p.brow * 8 + p.slant * 6} Q${fx - 26} ${eyeY - 42 - p.brow * 8} ${fx - 8} ${eyeY - 30 - p.brow * 8 - p.slant * 6}`} />
              <path d={`M${fx + 12} ${eyeY - 30 - p.brow * 8 - p.slant * 6} Q${fx + 30} ${eyeY - 42 - p.brow * 8} ${fx + 50} ${eyeY - 30 - p.brow * 8 + p.slant * 6}`} />
            </g>
          ) : (
            <Brows l={[fx - 26, eyeY - 26 - (L.glasses ? 8 : 0)]} r={[fx + 30, eyeY - 26 - (L.glasses ? 8 : 0)]} w={k ? 12 : 13} p={p} color={deeper(L.hair)} sw={5} />
          )}
          <ellipse cx={fx + 4} cy={headY + 22} rx={k ? 9 : 12} ry={k ? 7 : 10} fill={deeper(L.skin)} opacity={0.7} />
          {L.beard === "white-full" && (
            <path d={`M-62 ${headY + 20} Q-70 ${headY + 110} ${fx + 2} ${headY + 120} Q76 ${headY + 110} 72 ${headY + 20} Q50 ${headY + 60} ${fx + 2} ${headY + 56} Q-40 ${headY + 60} -62 ${headY + 20}Z`} fill={L.hair} {...ol(L.hair)} />
          )}
          {L.beard === "mustache" && (
            <path d={`M${fx + 2} ${headY + 34} Q${fx - 30} ${headY + 26} ${fx - 44} ${headY + 46} Q${fx - 20} ${headY + 40} ${fx + 2} ${headY + 46} Q${fx + 24} ${headY + 40} ${fx + 48} ${headY + 46} Q${fx + 34} ${headY + 26} ${fx + 2} ${headY + 34}Z`} fill={L.hair} {...ol(L.hair)} />
          )}
          <Mouth x={fx + 2} y={headY + (L.beard === "white-full" ? 62 : L.beard === "mustache" ? 56 : 46)} w={k ? 18 : 20} p={p} />
        </g>
        {/* Arms */}
        {[aL, aR].map((a, i) => (
          <g key={i}>
            <Limb pts={[a[0], a[1]]} w={k ? 24 : 30} color={L.top} />
            <Limb pts={[a[1], a[2]]} w={k ? 20 : 24} color={bare ? L.skin : L.top} />
            <circle cx={a[2][0]} cy={a[2][1]} r={k ? 14 : 16} fill={L.skin} {...ol(L.skin)} />
          </g>
        ))}
        <Held at={aR[2]} node={p.holdR} />
        <Held at={aL[2]} node={p.holdL} />
        <Held at={both} node={p.holdBoth} />
      </g>
    </g>
  );
};
