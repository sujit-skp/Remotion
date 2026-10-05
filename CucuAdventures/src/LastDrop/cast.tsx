import React from "react";
import { random } from "remotion";
import type { Name } from "./names";
import { FEAT, FONT, LW, P, clamp01, ink, mix, ol } from "./theme";

// Which way the actor faces (±1), set by the stage: lettering on a character (Mr. Drip's sign) un-mirrors itself with it
export const FaceCtx = React.createContext(1);
import type { Pt } from "./theme";

// The cast of "The Last Drop". Every character is drawn with its feet (or bottom) at (0,0), facing +x.
// People are front-facing with the face turned a little toward +x (one ear shows, on the −x side). Water drops are front-facing.
export type Expr = "smile" | "grin" | "sad" | "o" | "flat" | "worried";
export interface Pose {
  look: Pt; // pupils, -1..1
  open: number; // eyelids (blink), 1 open → 0 shut
  mouth: number; // lip-sync opening 0..1
  expr: Expr;
  happy: boolean; // ^ ^ eyes
  wide: number; // surprised eyes 0..1
  big: number; // eyes "as big as plates" 0..1
  brow: number; // raised 0..1
  slant: number; // >0 worried/sad, <0 determined/cross
  hop: number; // px off the ground
  tilt: number; // head tilt, degrees
  lean: number; // whole-body lean, degrees
  walk: number; // 0 standing → 1 walking
  phase: number; // step cycle, radians
  armL: number; // shoulder angle, degrees from hanging; >0 outward/up, <0 across the body
  armR: number;
  elbowL: number; // extra bend at the elbow (same sense)
  elbowR: number;
  crouch: number; // 0..1
  seat: number; // 0..1 sitting (the scene draws the seat)
  outfit: "day" | "pj";
  badge: boolean; // Water Patrol badge (Max, Emma)
  foam: number; // toothpaste foam 0..1
  blush: number; // embarrassed cheeks 0..1
  wet: number; // dripping wet 0..1
  squash: number; // drops & blobs: −1 squashed … 1 stretched
  glow: number; // soft glow 0..1
  cry: number; // tears 0..1
  sneeze: number; // 0..1 build-up; at 1 the head snaps forward
  droop: number; // sad slump 0..1 (FLOWER: wilted head)
  buckets: number; // WASTE MONSTER: 1 all buckets on … 0 all popped off
  sock: boolean; // DAD wears only one sock
  color?: string; // FLOWER petals / drop tint
  holdR?: React.ReactNode;
  holdL?: React.ReactNode;
  holdBoth?: React.ReactNode;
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
  seat: 0,
  outfit: "day",
  badge: false,
  foam: 0,
  blush: 0,
  wet: 0,
  squash: 0,
  glow: 0,
  cry: 0,
  sneeze: 0,
  droop: 0,
  buckets: 1,
  sock: false,
};

// ---------------------------------------------------------------- local colours
const C = {
  eyeLine: "#b7a9c2",
  iris: "#5a3420",
  pupil: "#2a1610",
  sole: "#ffffff",
  sock: "#ffffff",
  star: "#ffe14a",
  watch: "#2d9cff",
  // Mom
  momBlouse: "#16c2b4",
  momSkirt: "#ffc928",
  momShoe: "#ff5f7e",
  momGown: "#b98cff",
  momSlipper: "#ffb0d8",
  // Dad
  dadShirt: "#f23f43",
  dadCheck: "#c41f2f",
  jeans: "#3f7fe8",
  belt: "#8a4f2a",
  dadShoe: "#8a4f2a",
  dadSock: "#ffd23f",
  dadGown: "#3d6fe0",
  dadPjLeg: "#9fd0ff",
  glasses: "#7a3b1e",
  // Lady
  ladySkin: "#f6c49e",
  robe: "#ff8cc6",
  robeLight: "#ffc2e2",
  turban: "#7be6b6",
  ladyHair: "#d4552e",
  ladySlipper: "#fff0a8",
  // Grandpa
  gpSkin: "#f2bf98",
  cardigan: "#43c45a",
  gpTrousers: "#c98a46",
  towel: "#ff9a2e",
  gpSlipper: "#8a62e0",
  // Boy
  boySkin: "#c98a5e",
  boyHair: "#2e1c14",
  cap: "#ffd21f",
  boyTee: "#3fd062",
  boyShorts: "#3f6ee0",
  boyShoe: "#ffffff",
  // Girl
  girlSkin: "#f7cfae",
  girlHair: "#3f86ff",
  girlDress: "#33dcd0",
  girlShoe: "#ff7fb6",
  // creatures
  dripBelly: "#c991f2",
  dripEar: "#ff9fd0",
  stache: "#2e2338",
  sign: "#ffe14a",
  monBelly: "#a9f28e",
  horn: "#fff0c4",
  bill: "#ff9a1f",
  wasteBelly: "#9a88bd",
  stem: "#3fc94f",
  leaf: "#5ad65a",
  flowerFace: "#ffd93d",
  droplet: "#8fd8ff",
};

// ---------------------------------------------------------------- helpers
const rad = (d: number) => (d * Math.PI) / 180;
const lerp = (a: Pt, b: Pt, u: number): Pt => [mix(a[0], b[0], u), mix(a[1], b[1], u)];
const f1 = (n: number) => n.toFixed(1);

// A water drop: round bottom of radius r with its lowest point at (0,0), the tip at (0,-h)
const dropPath = (r: number, h: number) =>
  `M0 ${f1(-h)} C${f1(r * 0.28)} ${f1(-h + (h - r) * 0.4)} ${f1(r)} ${f1(-r - r * 0.85)} ${f1(r)} ${f1(-r)} A${r} ${r} 0 0 1 0 0 A${r} ${r} 0 0 1 ${f1(-r)} ${f1(-r)} C${f1(-r)} ${f1(-r - r * 0.85)} ${f1(-r * 0.28)} ${f1(-h + (h - r) * 0.4)} 0 ${f1(-h)}Z`;

// A 4-point sparkle and a 5-point star
const sparkle = (x: number, y: number, r: number) => `M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z`;
const star5 = (x: number, y: number, r: number) => {
  let d = "";
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    d += `${i ? "L" : "M"}${f1(x + Math.cos(a) * rr)} ${f1(y + Math.sin(a) * rr)}`;
  }
  return d + "Z";
};

// A smooth closed curve through points (Catmull-Rom)
const smooth = (pts: Pt[]) => {
  const n = pts.length;
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    d += ` C${f1(p1[0] + (p2[0] - p0[0]) / 6)} ${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)} ${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + "Z";
};

// A shaggy fur edge round an ellipse (scallops pushed outward)
const furPath = (cx: number, cy: number, rx: number, ry: number, n: number, amp: number, t = 0) => {
  const pt = (a: number, k: number): Pt => [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  let d = "";
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const [x, y] = pt(a, 1);
    if (i === 0) d += `M${f1(x)} ${f1(y)}`;
    else {
      const am = ((i - 0.5) / n) * Math.PI * 2;
      const [qx, qy] = pt(am, 1 + amp * (1 + 0.25 * Math.sin(i * 2.3 + t * 3)));
      d += ` Q${f1(qx)} ${f1(qy)} ${f1(x)} ${f1(y)}`;
    }
  }
  return d + "Z";
};

// Eyes: thin soft outline, big shiny irises; `stars` gives star-shaped glints (Wally), `shine` extra wet shine (Droplet)
const Eye: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly p: Pose;
  readonly side: number;
  readonly iris?: string;
  readonly stars?: boolean;
  readonly shine?: boolean;
  readonly lash?: boolean;
  readonly t?: number;
}> = ({ x, y, r, p, side, iris = C.iris, stars = false, shine = false, lash = false, t = 0 }) => {
  if (p.sneeze > 0.55)
    return (
      <path
        d={`M${x + side * r} ${y - r * 0.6} L${x - side * r * 0.5} ${y} L${x + side * r} ${y + r * 0.6}`}
        stroke={FEAT}
        strokeWidth={Math.max(2.5, r * 0.24)}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    );
  if (p.happy) return <path d={`M${x - r} ${y + r * 0.25} Q${x} ${y - r * 1.15} ${x + r} ${y + r * 0.25}`} stroke={FEAT} strokeWidth={Math.max(2.5, r * 0.26)} strokeLinecap="round" fill="none" />;
  if (p.open < 0.2) return <path d={`M${x - r} ${y} Q${x} ${y + r * 0.55} ${x + r} ${y}`} stroke={FEAT} strokeWidth={Math.max(2.5, r * 0.24)} strokeLinecap="round" fill="none" />;
  const ry = r * (1.2 + p.wide * 0.25) * Math.max(p.open, 0.08);
  const rx = r * (1 + p.wide * 0.15);
  const px = x + p.look[0] * r * 0.36;
  const py = y + p.look[1] * r * 0.38;
  const pr = r * 0.68 * (1 - p.wide * 0.18);
  const pry = Math.min(pr, ry * 0.86);
  const tw = 1 + Math.sin(t * 5 + x) * 0.12;
  return (
    <g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#ffffff" stroke={C.eyeLine} strokeWidth={LW * 0.85} />
      <ellipse cx={px} cy={py} rx={pr} ry={pry} fill={iris} />
      <ellipse cx={px} cy={py + pry * 0.1} rx={pr * 0.55} ry={pry * 0.55} fill={C.pupil} />
      {stars ? (
        <>
          <path d={sparkle(px - pr * 0.32, py - pry * 0.36, pr * 0.52 * tw)} fill="#ffffff" />
          <circle cx={px + pr * 0.42} cy={py + pry * 0.38} r={pr * 0.16} fill="#ffffff" />
        </>
      ) : (
        <>
          <circle cx={px - pr * 0.34} cy={py - pry * 0.38} r={pr * 0.34} fill="#ffffff" />
          <circle cx={px + pr * 0.36} cy={py + pry * 0.34} r={pr * 0.14} fill="#ffffff" />
        </>
      )}
      {shine && <path d={`M${x - rx * 0.6} ${y + ry * 0.62} Q${x} ${y + ry * 0.95} ${x + rx * 0.6} ${y + ry * 0.62}`} stroke="#ffffff" strokeWidth={r * 0.14} fill="none" strokeLinecap="round" opacity={0.9} />}
      {lash && (
        <path
          d={`M${x + side * rx * 0.7} ${y - ry * 0.72} l${side * r * 0.42} ${-r * 0.3} M${x + side * rx * 0.95} ${y - ry * 0.35} l${side * r * 0.45} ${-r * 0.12}`}
          stroke={FEAT}
          strokeWidth={Math.max(2, r * 0.16)}
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

// A rounded limb through 2–3 points: outline stroke under a colour stroke (paint can override the inner colour)
const Limb: React.FC<{ readonly pts: Pt[]; readonly w: number; readonly color: string; readonly paint?: string }> = ({ pts, w, color, paint }) => {
  const d = pts.map((q, i) => `${i ? "L" : "M"}${f1(q[0])} ${f1(q[1])}`).join(" ");
  return (
    <>
      <path d={d} stroke={ink(color)} strokeWidth={w + LW * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={d} stroke={paint ?? color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  );
};

// Brows: raise lifts them, slant > 0 tilts them sad, < 0 cross
const Brows: React.FC<{ readonly l: Pt; readonly r: Pt; readonly w: number; readonly p: Pose; readonly color?: string; readonly sw?: number; readonly k?: number }> = ({ l, r, w, p, color = FEAT, sw = 5, k = 1 }) => {
  const up = (p.brow * 10 + p.wide * 6 + p.big * 10) * k;
  const s = p.slant * 8 * k;
  return (
    <g stroke={color} strokeWidth={sw} strokeLinecap="round" fill="none">
      <path d={`M${l[0] - w} ${l[1] - up + s} Q${l[0]} ${l[1] - up - 7 * k} ${l[0] + w} ${l[1] - up - s}`} />
      <path d={`M${r[0] - w} ${r[1] - up - s} Q${r[0]} ${r[1] - up - 7 * k} ${r[0] + w} ${r[1] - up + s}`} />
    </g>
  );
};

// A mouth: closed shapes by expression, a talking shape while speaking (w = half width)
const Mouth: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly p: Pose; readonly sw?: number }> = ({ x, y, w, p, sw = 4 }) => {
  const sn = p.sneeze;
  const m = sn > 0.3 && sn < 0.97 ? Math.max(p.mouth, sn * 0.7) : p.mouth;
  if (sn >= 0.97) return <ellipse cx={x} cy={y + w * 0.2} rx={w * 0.45} ry={w * 0.32} fill={P.mouth} {...ol(P.mouth, 1.6)} />;
  if (m > 0.05 || p.expr === "grin") {
    const h = Math.max(m, p.expr === "grin" ? 0.7 : 0) * w * 0.95;
    const sad = p.expr === "sad" || p.expr === "worried";
    if (p.expr === "o" && m < 0.4) return <ellipse cx={x} cy={y + w * 0.3} rx={w * 0.38} ry={w * 0.5} fill={P.mouth} {...ol(P.mouth, 1.6)} />;
    return (
      <g>
        <path
          d={
            sad
              ? `M${x - w * 0.65} ${y + h * 0.5 + 4} Q${x} ${y - h * 0.5} ${x + w * 0.65} ${y + h * 0.5 + 4} Q${x} ${y + h + 4} ${x - w * 0.65} ${y + h * 0.5 + 4}Z`
              : `M${x - w} ${y - 2} Q${x} ${y + 4} ${x + w} ${y - 2} Q${x + w * 0.62} ${y + h + 6} ${x} ${y + h + 6} Q${x - w * 0.62} ${y + h + 6} ${x - w} ${y - 2}Z`
          }
          fill={P.mouth}
          {...ol(P.mouth, 1.6)}
        />
        {h > w * 0.35 && !sad && <ellipse cx={x} cy={y + h * 0.82} rx={w * 0.45} ry={h * 0.26} fill={P.tongue} />}
        {!sad && <path d={`M${x - w * 0.72} ${y + 1} Q${x} ${y + 6} ${x + w * 0.72} ${y + 1} L${x + w * 0.6} ${y + 5} Q${x} ${y + 9} ${x - w * 0.6} ${y + 5}Z`} fill="#ffffff" />}
      </g>
    );
  }
  if (p.expr === "o") return <ellipse cx={x} cy={y + w * 0.3} rx={w * 0.34} ry={w * 0.44} fill={P.mouth} {...ol(P.mouth, 1.6)} />;
  if (p.expr === "sad") return <path d={`M${x - w * 0.6} ${y + w * 0.4} Q${x} ${y - w * 0.3} ${x + w * 0.6} ${y + w * 0.4}`} stroke={FEAT} strokeWidth={sw} fill="none" strokeLinecap="round" />;
  if (p.expr === "flat") return <path d={`M${x - w * 0.5} ${y + 2} L${x + w * 0.5} ${y + 2}`} stroke={FEAT} strokeWidth={sw} strokeLinecap="round" />;
  if (p.expr === "worried")
    return (
      <path
        d={`M${x - w * 0.7} ${y + 4} q${w * 0.23} ${-w * 0.25} ${w * 0.47} 0 t${w * 0.47} 0 t${w * 0.47} 0`}
        stroke={FEAT}
        strokeWidth={sw}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  return <path d={`M${x - w * 0.85} ${y - 3} Q${x} ${y + w * 0.75} ${x + w * 0.85} ${y - 3}`} stroke={FEAT} strokeWidth={sw} fill="none" strokeLinecap="round" />;
};

// Toothpaste foam round the mouth
const Foam: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly f: number; readonly t: number }> = ({ x, y, w, f, t }) => {
  if (f < 0.02) return null;
  const pts: [number, number, number][] = [
    [-0.9, 0.1, 0.32],
    [-0.5, 0.55, 0.36],
    [0, 0.75, 0.38],
    [0.5, 0.6, 0.34],
    [0.95, 0.15, 0.3],
    [-0.6, -0.25, 0.22],
    [0.65, -0.2, 0.24],
    [0.2, 1.05, 0.22],
    [-0.25, 1.0, 0.2],
  ];
  return (
    <g>
      {pts.map(([u, v, r], i) => (
        <circle key={i} cx={x + u * w * 1.1} cy={y + v * w} r={r * w * f * (1 + Math.sin(t * 6 + i) * 0.06)} fill="#ffffff" {...ol("#ffffff", 1.4)} />
      ))}
      {f > 0.5 && <circle cx={x + w * 1.4} cy={y - w * 0.4 - ((t * 30) % 40)} r={w * 0.12} fill="#e8fbff" {...ol("#e8fbff", 1.2)} />}
    </g>
  );
};

// Tears down the cheeks
const Tears: React.FC<{ readonly eyes: Pt[]; readonly r: number; readonly cry: number; readonly t: number }> = ({ eyes, r, cry, t }) => {
  if (cry < 0.02) return null;
  return (
    <g>
      {eyes.map(([x, y], i) => {
        const side = i === 0 ? -1 : 1;
        const x0 = x + side * r * 0.55;
        const y0 = y + r * 0.9;
        const len = r * 3.4 * cry;
        return (
          <g key={i}>
            <path d={`M${x0} ${y0} Q${x0 + side * r * 0.25} ${y0 + len * 0.5} ${x0} ${y0 + len}`} stroke={P.waterLight} strokeWidth={r * 0.3} strokeLinecap="round" fill="none" opacity={0.95} />
            {[0, 0.5].map((o) => {
              const u = (t * 1.3 + o + i * 0.25) % 1;
              return <path key={o} d={dropPath(r * 0.2, r * 0.55)} transform={`translate(${x0} ${y0 + len + u * r * 2.4})`} fill={P.waterLight} {...ol(P.waterLight, 1.2)} opacity={(1 - u) * clamp01(cry * 2)} />;
            })}
          </g>
        );
      })}
    </g>
  );
};

// Wet: drops hanging from hair and clothes, stretching and falling; darker damp spots on clothes
const Drips: React.FC<{ readonly pts: Pt[]; readonly spots?: Pt[]; readonly w: number; readonly t: number; readonly s?: number }> = ({ pts, spots = [], w, t, s = 1 }) => {
  if (w < 0.02) return null;
  return (
    <g>
      {spots.map(([x, y], i) => (
        <ellipse key={`s${i}`} cx={x} cy={y} rx={16 * s} ry={11 * s} fill={P.waterDeep} opacity={0.22 * w} />
      ))}
      {pts.map(([x, y], i) => {
        const u = (t * 0.9 + i * 0.37) % 1;
        const fall = u > 0.6 ? (u - 0.6) / 0.4 : 0;
        const hang = Math.min(u / 0.6, 1);
        return (
          <g key={i} opacity={w}>
            <path d={dropPath(5 * s, 12 * s * (0.8 + hang * 0.5))} transform={`translate(${x} ${y + 12 * s + fall * 70 * s})`} fill={P.waterLight} {...ol(P.waterLight, 1.3)} opacity={1 - fall} />
          </g>
        );
      })}
    </g>
  );
};

// A soft glow behind a character
const Glow: React.FC<{ readonly cx: number; readonly cy: number; readonly r: number; readonly g: number; readonly t: number; readonly color?: string }> = ({ cx, cy, r, g, t, color = "#c4f4ff" }) => {
  if (g < 0.01) return null;
  const id = `ld-glow-${color.slice(1)}`;
  const rr = r * (1 + Math.sin(t * 3) * 0.04);
  return (
    <g opacity={clamp01(g)}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={0.95} />
          <stop offset="0.45" stopColor={color} stopOpacity={0.5} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={rr} fill={`url(#${id})`} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = t * 0.8 + (i * Math.PI) / 3;
        const d = r * (0.62 + 0.08 * Math.sin(t * 2 + i));
        return <path key={i} d={sparkle(cx + Math.cos(a) * d, cy + Math.sin(a) * d, r * 0.07 * (1 + 0.4 * Math.sin(t * 6 + i)))} fill="#ffffff" />;
      })}
    </g>
  );
};

// Foot positions for walking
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

// ---------------------------------------------------------------- the people's rig
interface Dims {
  readonly hipX: number;
  readonly hipY: number;
  readonly shX: number;
  readonly shY: number;
  readonly l1: number;
  readonly l2: number;
  readonly stride: number;
  readonly lift: number;
  readonly crouch: number;
  readonly seat: number;
  readonly seed: number;
  readonly ankle: number; // shoe height
}
interface Rig {
  readonly fl: Pt;
  readonly fr: Pt;
  readonly legs: [Pt, Pt, Pt][]; // hip, knee, ankle (world)
  readonly drop: number;
  readonly aL: [Pt, Pt, Pt]; // local to the body group
  readonly aR: [Pt, Pt, Pt];
  readonly both: Pt;
  readonly headDy: number; // droop + sneeze head offset
  readonly headRot: number;
}
const rig = (t: number, p: Pose, d: Dims): Rig => {
  const [fl, fr] = feet(p, d.hipX, d.stride, d.lift);
  const drop = p.crouch * d.crouch + p.seat * d.seat - Math.abs(Math.sin(p.phase)) * 8 * p.walk + Math.sin(t * 2 + d.seed) * 1.5 + p.droop * 6;
  const legs = [fl, fr].map((f, i): [Pt, Pt, Pt] => {
    const side = i ? 1 : -1;
    const hip: Pt = [side * d.hipX, d.hipY + drop];
    const ank: Pt = [f[0], f[1] - d.ankle];
    const lifted = -f[1];
    const knee: Pt =
      p.seat > 0.5
        ? [hip[0] + side * 14, hip[1] + 14]
        : [(hip[0] + ank[0]) / 2 + side * (p.crouch * 30 + lifted * 0.45), (hip[1] + ank[1]) / 2 - p.crouch * 4];
    return [hip, knee, ank];
  });
  const swing = Math.sin(p.phase) * 14 * p.walk;
  const shY = d.shY + p.droop * 8;
  const aL = armPts([-d.shX, shY], p.armL + swing, p.elbowL + 8 * p.walk, -1, d.l1, d.l2);
  const aR = armPts([d.shX, shY], p.armR - swing, p.elbowR + 8 * p.walk, 1, d.l1, d.l2);
  const sn = p.sneeze;
  const headDy = p.droop * 10 + (sn < 0.97 ? -sn * 8 : 8);
  const headRot = p.tilt + (sn < 0.97 ? -sn * 7 : 8) + p.droop * 5;
  return { fl, fr, legs, drop, aL, aR, both: lerp(aL[2], aR[2], 0.5), headDy, headRot };
};

// Shoes / feet, facing +x; origin at the ground under the ankle
type ShoeKind = "sneaker" | "flat" | "slipper" | "bunny" | "bare" | "sock" | "sandal";
const Shoe: React.FC<{ readonly at: Pt; readonly kind: ShoeKind; readonly c: string; readonly c2?: string; readonly skin?: string; readonly s?: number; readonly t?: number }> = ({
  at,
  kind,
  c,
  c2 = "#ffffff",
  skin = P.skin,
  s = 1,
  t = 0,
}) => (
  <g transform={`translate(${at[0] + 5 * s} ${at[1]}) scale(${s})`}>
    {kind === "sneaker" && (
      <>
        <path d="M-22 -20 Q-27 0 -12 0 L26 0 Q38 0 36 -10 Q32 -22 12 -25 L-20 -26Z" fill={c} {...ol(c)} />
        <path d="M-27 -6 L38 -6 Q40 3 31 4 L-20 4 Q-29 3 -27 -6Z" fill={c2} {...ol(c2)} />
        <path d="M14 -17 Q28 -15 33 -8" stroke="#ffffff" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.75} />
        <path d="M-8 -24 L4 -17 M-2 -25 L10 -18 M-12 -19 L-1 -12" stroke="#ffffff" strokeWidth={2.6} strokeLinecap="round" />
      </>
    )}
    {kind === "flat" && (
      <>
        <path d="M-20 -12 Q-25 3 -10 3 L26 3 Q36 3 34 -6 Q28 -15 10 -15 L-18 -16Z" fill={c} {...ol(c)} />
        <circle cx={14} cy={-13} r={5} fill={c2} {...ol(c2, 1.4)} />
      </>
    )}
    {kind === "slipper" && (
      <>
        <path d="M-24 -14 Q-28 4 -10 4 L28 4 Q40 4 38 -8 Q34 -24 8 -24 Q-22 -26 -24 -14Z" fill={c} {...ol(c)} />
        <path d="M2 -24 q4 -6 8 0 q4 -6 8 0 q4 -6 8 0 q4 -5 7 1" stroke={ink(c)} strokeWidth={2} fill="none" />
        <circle cx={20} cy={-24} r={9 + Math.sin(t * 4) * 0.6} fill={c2} {...ol(c2, 1.6)} />
      </>
    )}
    {kind === "bunny" && (
      <>
        {/* ears flop at the back of the slipper */}
        <g transform={`rotate(${-12 + Math.sin(t * 3) * 4} -8 -22)`}>
          <ellipse cx={-14} cy={-46} rx={8} ry={22} fill="#ffffff" {...ol("#ffffff")} />
          <ellipse cx={-14} cy={-44} rx={4} ry={14} fill="#ffb3d1" />
        </g>
        <g transform={`rotate(${10 + Math.sin(t * 3 + 1) * 4} 2 -22)`}>
          <ellipse cx={4} cy={-48} rx={8} ry={22} fill="#ffffff" {...ol("#ffffff")} />
          <ellipse cx={4} cy={-46} rx={4} ry={14} fill="#ffb3d1" />
        </g>
        <path d="M-26 -12 Q-30 5 -10 5 L28 5 Q42 5 40 -10 Q36 -28 6 -28 Q-24 -30 -26 -12Z" fill="#ffffff" {...ol("#ffffff")} />
        <circle cx={18} cy={-16} r={2.8} fill={FEAT} />
        <circle cx={30} cy={-15} r={2.8} fill={FEAT} />
        <ellipse cx={26} cy={-8} rx={4} ry={3} fill="#ff7fae" />
        <ellipse cx={12} cy={-8} rx={4} ry={2.5} fill="#ffc0d8" opacity={0.8} />
      </>
    )}
    {kind === "bare" && (
      <>
        <path d="M-18 -14 Q-22 2 -8 2 L22 2 Q32 2 30 -8 Q26 -16 10 -16 L-16 -18Z" fill={skin} {...ol(skin)} />
        {[16, 23, 29].map((x, i) => (
          <circle key={i} cx={x} cy={-4 + i} r={4.2 - i * 0.6} fill={skin} {...ol(skin, 1.3)} />
        ))}
      </>
    )}
    {kind === "sock" && (
      <>
        <path d="M-18 -24 L-18 -14 Q-22 2 -8 2 L22 2 Q32 2 30 -8 Q26 -16 10 -16 L6 -24Z" fill={c} {...ol(c)} />
        <path d="M-18 -18 L6 -18 M-19 -8 L28 -8" stroke={c2} strokeWidth={4} />
      </>
    )}
    {kind === "sandal" && (
      <>
        <path d="M-18 -12 Q-22 2 -8 2 L22 2 Q32 2 30 -8 Q26 -14 10 -14 L-16 -15Z" fill={skin} {...ol(skin)} />
        <path d="M-22 -2 L34 -2 Q34 5 28 6 L-16 6 Q-24 5 -22 -2Z" fill={c} {...ol(c)} />
        <path d="M-12 -14 L-10 -2 M8 -14 L20 -2" stroke={c} strokeWidth={5} strokeLinecap="round" />
        <circle cx={14} cy={-12} r={4} fill="#ffffff" {...ol("#ffffff", 1.2)} />
      </>
    )}
  </g>
);

// A short sleeve: a tube from just inside the shoulder (rounded back end) along the upper arm, with a hem line
const Sleeve: React.FC<{ readonly s: Pt; readonly e: Pt; readonly len: number; readonly w: number; readonly cloth: string; readonly cuff?: string }> = ({ s, e, len, w, cloth, cuff }) => {
  const dx = e[0] - s[0];
  const dy = e[1] - s[1];
  const l = Math.hypot(dx, dy) || 1;
  const ux = dx / l;
  const uy = dy / l;
  const nx = -uy;
  const ny = ux;
  const w0 = w / 2 + 9;
  const w1 = w / 2 + 7;
  const a: Pt = [s[0] - ux * 4, s[1] - uy * 4];
  const b: Pt = [s[0] + dx * len, s[1] + dy * len];
  const P1: Pt = [a[0] + nx * w0, a[1] + ny * w0];
  const P2: Pt = [b[0] + nx * w1, b[1] + ny * w1];
  const P3: Pt = [b[0] - nx * w1, b[1] - ny * w1];
  const P4: Pt = [a[0] - nx * w0, a[1] - ny * w0];
  const pt = (q: Pt) => `${f1(q[0])} ${f1(q[1])}`;
  return (
    <g>
      <path d={`M${pt(P1)} L${pt(P2)} L${pt(P3)} L${pt(P4)} A${w0} ${w0} 0 0 0 ${pt(P1)}Z`} fill={cloth} {...ol(cloth)} />
      {cuff && <path d={`M${pt(lerp(P2, P1, 0.12))} L${pt(lerp(P3, P4, 0.12))}`} stroke={cuff} strokeWidth={5} strokeLinecap="round" />}
    </g>
  );
};

// An arm: skin limb, a sleeve (short: up to `sleeve` of the upper arm; long: to the wrist with a cuff), a round hand
const Arm: React.FC<{
  readonly a: [Pt, Pt, Pt];
  readonly w: number;
  readonly skin: string;
  readonly cloth: string;
  readonly long?: boolean;
  readonly sleeve?: number;
  readonly cuff?: string;
  readonly hand: number;
  readonly puff?: boolean;
}> = ({ a, w, skin, cloth, long = false, sleeve = 0.6, cuff, hand, puff = false }) => {
  const [s, e, h] = a;
  const wrist = lerp(e, h, 0.8);
  return (
    <g>
      {long ? (
        <>
          <Limb pts={[s, e, wrist]} w={w + 6} color={cloth} />
          {cuff && <Limb pts={[lerp(e, h, 0.68), wrist]} w={w + 8} color={cuff} />}
          <Limb pts={[wrist, h]} w={w * 0.75} color={skin} />
        </>
      ) : (
        <>
          <Limb pts={[s, e, h]} w={w} color={skin} />
          {puff ? <circle cx={lerp(s, e, 0.28)[0]} cy={lerp(s, e, 0.28)[1]} r={w * 0.95} fill={cloth} {...ol(cloth)} /> : <Sleeve s={s} e={e} len={sleeve} w={w} cloth={cloth} cuff={cuff} />}
        </>
      )}
      <HandShape at={h} from={e} r={hand} skin={skin} />
    </g>
  );
};

// A cartoon hand at the end of the forearm (from → at): a palm turned along the forearm, three finger lines,
// and a thumb on the side toward the body's centre line (x = 0). Held props still attach at `at`.
const HandShape: React.FC<{ readonly at: Pt; readonly from: Pt; readonly r: number; readonly skin: string }> = ({ at, from, r, skin }) => {
  const ang = (Math.atan2(at[1] - from[1], at[0] - from[0]) * 180) / Math.PI;
  const uy = Math.sin((ang * Math.PI) / 180);
  const side = Math.sign(uy * at[0]) || 1; // which local side faces the body
  const line = ink(skin);
  return (
    <g transform={`translate(${at[0]} ${at[1]}) rotate(${ang})`}>
      {/* thumb (behind the palm edge) */}
      <ellipse cx={r * 0.15} cy={side * r * 0.82} rx={r * 0.62} ry={r * 0.36} transform={`rotate(${side * 28} ${r * 0.15} ${side * r * 0.82})`} fill={skin} {...ol(skin, 1.6)} />
      {/* palm + fingers as one rounded mitten */}
      <path
        d={`M${-r * 0.55} ${-r * 0.78} Q${r * 0.5} ${-r * 0.98} ${r * 1.15} ${-r * 0.7} Q${r * 1.62} ${-r * 0.35} ${r * 1.6} 0 Q${r * 1.62} ${r * 0.35} ${r * 1.15} ${r * 0.7} Q${r * 0.5} ${r * 0.98} ${-r * 0.55} ${r * 0.78} Z`}
        fill={skin}
        {...ol(skin, 1.8)}
      />
      {/* finger gaps */}
      {[-0.33, 0, 0.33].map((k) => (
        <path key={k} d={`M${r * 1.0} ${k * r} L${r * 1.48} ${k * r * 1.05}`} stroke={line} strokeWidth={Math.max(1.4, r * 0.11)} strokeLinecap="round" />
      ))}
    </g>
  );
};

// The face of a person (head centre cx,cy; fx = shift toward +x)
interface FaceSpec {
  readonly cy: number;
  readonly fx: number;
  readonly ex: [number, number]; // eye x offsets (left, right) from fx
  readonly ey: number;
  readonly er: number;
  readonly brow: string;
  readonly browW?: number;
  readonly browSw?: number;
  readonly mouthY: number;
  readonly mouthW: number;
  readonly skin: string;
  readonly cheekX: [number, number];
  readonly cheekY: number;
  readonly lashes?: boolean;
  readonly freckles?: boolean;
  readonly rosy?: number;
  readonly nose?: number;
  readonly noBrows?: boolean;
}
const Face: React.FC<{ readonly f: FaceSpec; readonly p: Pose; readonly t: number; readonly under?: React.ReactNode; readonly over?: React.ReactNode }> = ({ f, p, t, under, over }) => {
  const er = f.er * (1 + p.big * 0.6);
  const xl = f.fx + f.ex[0];
  const xr = f.fx + f.ex[1];
  const rosy = (f.rosy ?? 0.5) + p.blush * 0.45;
  const nose = f.nose ?? 1;
  return (
    <g>
      {[f.cheekX[0], f.cheekX[1]].map((x, i) => (
        <ellipse key={i} cx={f.fx + x} cy={f.cheekY} rx={f.er * 0.8 * (1 + p.blush * 0.25)} ry={f.er * 0.48 * (1 + p.blush * 0.2)} fill={P.cheek} opacity={Math.min(0.9, rosy)} />
      ))}
      {p.blush > 0.3 &&
        [f.cheekX[0], f.cheekX[1]].map((x, i) => (
          <path key={`b${i}`} d={`M${f.fx + x - 9} ${f.cheekY + 4} l5 -8 M${f.fx + x - 1} ${f.cheekY + 4} l5 -8 M${f.fx + x + 7} ${f.cheekY + 4} l5 -8`} stroke="#e8505a" strokeWidth={2.2} strokeLinecap="round" opacity={p.blush} />
        ))}
      {f.freckles &&
        [
          [-12, -4],
          [0, -8],
          [-4, 4],
          [10, -2],
        ].flatMap(([dx, dy], i) => [
          <circle key={`fl${i}`} cx={f.fx + f.cheekX[0] + dx * 0.9} cy={f.cheekY - 10 + dy} r={2.3} fill="#b8643a" />,
          <circle key={`fr${i}`} cx={f.fx + f.cheekX[1] - dx * 0.9} cy={f.cheekY - 10 + dy} r={2.3} fill="#b8643a" />,
        ])}
      <Eye x={xl} y={f.ey} r={er} p={p} side={-1} lash={f.lashes} t={t} />
      <Eye x={xr} y={f.ey} r={er} p={p} side={1} lash={f.lashes} t={t} />
      {!f.noBrows && <Brows l={[xl, f.ey - f.er * 1.75 - p.big * 10]} r={[xr, f.ey - f.er * 1.75 - p.big * 10]} w={f.browW ?? f.er * 0.7} p={p} color={f.brow} sw={f.browSw ?? 5} />}
      <ellipse cx={f.fx + (f.ex[0] + f.ex[1]) / 2 + 4} cy={(f.ey + f.mouthY) / 2 + 4} rx={8 * nose} ry={6.5 * nose} fill={ink(f.skin)} opacity={0.55} />
      {under}
      <Mouth x={f.fx + (f.ex[0] + f.ex[1]) / 2 + 3} y={f.mouthY} w={f.mouthW} p={p} />
      <Foam x={f.fx + (f.ex[0] + f.ex[1]) / 2 + 3} y={f.mouthY + 4} w={f.mouthW} f={p.foam} t={t} />
      {over}
      <Tears eyes={[[xl, f.ey], [xr, f.ey]]} r={f.er} cry={p.cry} t={t} />
    </g>
  );
};

// The Water Patrol badge (a yellow star badge with a blue drop)
const PatrolBadge: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={star5(0, 0, 20)} fill={P.gold} {...ol(P.gold, 1.8)} />
    <circle r={11} fill="#ffffff" {...ol("#ffffff", 1.4)} />
    <path d={dropPath(6, 16)} transform="translate(0 8)" fill={P.water} {...ol(P.water, 1.2)} />
  </g>
);

// A sprinkle of little stars (Max's pyjamas) / clouds (Emma's)
const Stars: React.FC<{ readonly pts: Pt[]; readonly r: number }> = ({ pts, r }) => (
  <g>
    {pts.map(([x, y], i) => (
      <path key={i} d={star5(x, y, r)} fill={C.star} {...ol(C.star, 1.2)} transform={`rotate(${(i * 37) % 40 - 20} ${x} ${y})`} />
    ))}
  </g>
);
const Clouds: React.FC<{ readonly pts: Pt[]; readonly r: number }> = ({ pts, r }) => (
  <g>
    {pts.map(([x, y], i) => (
      <path
        key={i}
        d={`M${x - r} ${y + r * 0.4} a${r * 0.45} ${r * 0.45} 0 0 1 ${r * 0.3} ${-r * 0.8} a${r * 0.55} ${r * 0.55} 0 0 1 ${r * 0.95} ${-r * 0.2} a${r * 0.45} ${r * 0.45} 0 0 1 ${r * 0.75} ${r * 0.55} a${r * 0.32} ${r * 0.32} 0 0 1 0 ${r * 0.45}Z`}
        fill="#ffffff"
        {...ol("#ffffff", 1.2)}
      />
    ))}
  </g>
);
// Points along a limb for prints on sleeves / trouser legs
const along = (a: Pt, b: Pt, us: number[], off = 0): Pt[] => us.map((u) => [mix(a[0], b[0], u) + off, mix(a[1], b[1], u)]);

// ================================================================ MAX (10, ~475)
const MAX_D: Dims = { hipX: 26, hipY: -140, shX: 58, shY: -244, l1: 58, l2: 54, stride: 18, lift: 22, crouch: 46, seat: 44, seed: 1, ankle: 18 };
const MAX_TEE = "M-48 -258 Q-62 -254 -64 -236 Q-70 -190 -63 -132 Q0 -124 63 -132 Q70 -190 64 -236 Q62 -254 48 -258 Q0 -270 -48 -258Z";
export const Max: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const pj = p.outfit === "pj";
  const R = rig(t, p, MAX_D);
  const top = pj ? P.maxPj : P.maxTee;
  const fx = 12;
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Glow cx={0} cy={-240} r={330} g={p.glow} t={t} />
      {/* Legs */}
      {R.legs.map(([hip, knee, ank], i) => (
        <g key={i}>
          {pj ? (
            <>
              <Limb pts={[hip, knee, ank]} w={34} color={top} />
              <Stars pts={along(knee, ank, [0.3, 0.75], i ? 4 : -4)} r={6} />
              <Stars pts={along(hip, knee, [0.6], i ? -2 : 2)} r={6} />
            </>
          ) : (
            <>
              <Limb pts={[hip, knee, ank]} w={26} color={P.skin} />
              <Limb pts={[ank, lerp(ank, knee, 0.32)]} w={28} color={C.sock} />
              <Limb pts={[hip, lerp(hip, knee, 0.8)]} w={42} color={P.maxShorts} />
            </>
          )}
        </g>
      ))}
      <Shoe at={R.fl} kind={pj ? "bare" : "sneaker"} c={P.maxShoe} t={t} />
      <Shoe at={R.fr} kind={pj ? "bare" : "sneaker"} c={P.maxShoe} t={t} />
      <g transform={`translate(0 ${R.drop}) rotate(${p.lean} 0 -140)`}>
        <defs>
          <clipPath id="ld-max-tee">
            <path d={MAX_TEE} />
          </clipPath>
        </defs>
        {/* Shorts / pyjama trousers top */}
        <path d="M-60 -164 L60 -164 L66 -112 Q36 -102 6 -108 L0 -118 L-6 -108 Q-36 -102 -66 -112Z" fill={pj ? top : P.maxShorts} {...ol(pj ? top : P.maxShorts)} />
        {!pj && <path d="M-56 -150 Q-44 -140 -40 -122 M56 -150 Q44 -140 40 -122" stroke={ink(P.maxShorts)} strokeWidth={2.6} fill="none" strokeLinecap="round" />}
        {/* Tee / pyjama top */}
        <path d={MAX_TEE} fill={top} {...ol(top)} />
        {pj ? (
          <>
            <Stars
              pts={[
                [-36, -226],
                [20, -238],
                [-10, -192],
                [40, -184],
                [-40, -158],
                [10, -150],
              ]}
              r={8}
            />
            <path d="M0 -258 L0 -134" stroke="#ffffff" strokeWidth={4} opacity={0.85} />
            {[-232, -202, -172].map((y) => (
              <circle key={y} cx={6} cy={y} r={4} fill="#ffffff" {...ol("#ffffff", 1.2)} />
            ))}
          </>
        ) : (
          <g clipPath="url(#ld-max-tee)">
            <rect x={-80} y={-212} width={160} height={22} fill={P.maxStripe} />
            <path d="M-80 -212 L80 -212 M-80 -190 L80 -190" stroke={ink(P.maxStripe)} strokeWidth={2} />
            <rect x={-80} y={-182} width={160} height={6} fill="#ffffff" opacity={0.9} />
          </g>
        )}
        <path d="M-24 -263 Q0 -240 24 -263 Q0 -250 -24 -263Z" fill={pj ? "#ffffff" : ink(top)} {...ol(pj ? "#ffffff" : ink(top), 1.6)} />
        {p.badge && <PatrolBadge x={30} y={-228} s={1.3} />}
        <Drips pts={[]} spots={[[-30, -210], [24, -170], [36, -238]]} w={p.wet} t={t} />
        {/* Neck + head */}
        <rect x={-17} y={-276} width={34} height={28} rx={10} fill={P.skinShade} {...ol(P.skinShade)} />
        <g transform={`translate(0 ${R.headDy}) rotate(${R.headRot} 0 -268)`}>
          <ellipse cx={-88} cy={-332} rx={15} ry={21} fill={P.skin} {...ol(P.skin)} />
          <path d="M-92 -338 q8 -4 9 6" stroke={P.skinShade} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          <ellipse cx={4} cy={-340} rx={96} ry={90} fill={P.skin} {...ol(P.skin)} />
          <Face
            p={p}
            t={t}
            f={{ cy: -340, fx, ex: [-30, 36], ey: -332, er: 21, brow: P.hairDark, browSw: 6, mouthY: -287, mouthW: 20, skin: P.skin, cheekX: [-50, 64], cheekY: -298 }}
          />
          {/* Messy hair with a cowlick */}
          <path
            d="M-98 -318 Q-116 -416 -40 -442 Q12 -462 64 -442 Q114 -420 100 -326 Q94 -362 80 -374 L72 -350 L58 -384 L38 -364 L26 -392 L6 -370 L-12 -396 L-30 -370 L-50 -392 L-60 -362 Q-74 -370 -82 -350 Q-90 -340 -98 -318Z"
            fill={P.hair}
            {...ol(P.hair)}
          />
          <path d="M-100 -380 L-122 -392 L-104 -404 L-120 -420 L-94 -420Z" fill={P.hair} {...ol(P.hair)} />
          <g transform={`rotate(${Math.sin(t * 3) * 4} 10 -446)`}>
            <path d="M0 -446 Q-10 -482 18 -490 Q4 -474 16 -450Z" fill={P.hair} {...ol(P.hair)} />
            <path d="M12 -448 Q26 -480 50 -472 Q30 -466 28 -446Z" fill={P.hair} {...ol(P.hair)} />
          </g>
          <path d="M-60 -428 Q-20 -446 30 -436" stroke="#7a4a32" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
          <Drips pts={[[-92, -340], [-60, -372], [-24, -384], [22, -380], [70, -368], [96, -330]]} w={p.wet} t={t} />
        </g>
        {/* Arms */}
        <Arm a={R.aL} w={22} skin={P.skin} cloth={top} long={pj} cuff={pj ? "#ffffff" : P.maxStripe} sleeve={0.62} hand={14} />
        <Arm a={R.aR} w={22} skin={P.skin} cloth={top} long={pj} cuff={pj ? "#ffffff" : P.maxStripe} sleeve={0.62} hand={14} />
        {pj && <Stars pts={[lerp(R.aL[0], R.aL[1], 0.5), lerp(R.aR[0], R.aR[1], 0.5), lerp(R.aL[1], R.aL[2], 0.4), lerp(R.aR[1], R.aR[2], 0.4)]} r={5.5} />}
        <Held at={R.aR[2]} node={p.holdR} />
        <Held at={R.aL[2]} node={p.holdL} />
        <Held at={R.both} node={p.holdBoth} />
      </g>
    </g>
  );
};

// ================================================================ EMMA (8, ~420)
const EMMA_D: Dims = { hipX: 22, hipY: -122, shX: 50, shY: -212, l1: 50, l2: 48, stride: 16, lift: 20, crouch: 40, seat: 38, seed: 2, ankle: 18 };
const Bunch: React.FC<{ readonly x: number; readonly y: number; readonly side: number; readonly t: number; readonly bob: number }> = ({ x, y, side, t, bob }) => (
  <g transform={`rotate(${Math.sin(t * 2.4 + side) * 4 + bob * side} ${x - side * 26} ${y})`}>
    <circle cx={x + side * 10} cy={y + 18} r={30} fill={P.hair} {...ol(P.hair)} />
    <circle cx={x + side * 20} cy={y - 14} r={32} fill={P.hair} {...ol(P.hair)} />
    <circle cx={x - side * 6} cy={y - 2} r={30} fill={P.hair} {...ol(P.hair)} />
    <path d={`M${x + side * 4} ${y - 24} q${side * 14} -6 ${side * 24} 6`} stroke="#7a4a32" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
    <circle cx={x - side * 28} cy={y + 2} r={13} fill={P.emmaBobble} {...ol(P.emmaBobble)} />
    <circle cx={x - side * 31} cy={y - 2} r={4} fill="#ffffff" opacity={0.8} />
  </g>
);
export const Emma: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const pj = p.outfit === "pj";
  const R = rig(t, p, EMMA_D);
  const fx = 12;
  const bob = Math.sin(p.phase * 2) * 6 * p.walk;
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Glow cx={0} cy={-220} r={300} g={p.glow} t={t} />
      {R.legs.map(([hip, knee, ank], i) => (
        <g key={i}>
          {pj ? (
            <>
              <Limb pts={[hip, knee, ank]} w={30} color={P.emmaPj} />
              <Clouds pts={along(knee, ank, [0.45], i ? 2 : -2)} r={9} />
            </>
          ) : (
            <>
              <Limb pts={[hip, knee, ank]} w={23} color={P.skin} />
              <Limb pts={[ank, lerp(ank, knee, 0.42)]} w={26} color={C.sock} />
              <Limb pts={[lerp(ank, knee, 0.36), lerp(ank, knee, 0.42)]} w={27} color="#ffd1e8" />
            </>
          )}
        </g>
      ))}
      <Shoe at={R.fl} kind={pj ? "bunny" : "sneaker"} c={P.emmaShoe} t={t} s={0.95} />
      <Shoe at={R.fr} kind={pj ? "bunny" : "sneaker"} c={P.emmaShoe} t={t + 0.6} s={0.95} />
      <g transform={`translate(0 ${R.drop}) rotate(${p.lean} 0 -122)`}>
        {/* hair bunches behind the head */}
        <g transform={`translate(0 ${R.headDy}) rotate(${R.headRot} 0 -236)`}>
          <Bunch x={-100} y={-318} side={-1} t={t} bob={bob} />
          <Bunch x={108} y={-318} side={1} t={t} bob={bob} />
        </g>
        {pj ? (
          <>
            <path d="M-56 -226 Q-64 -180 -58 -112 Q0 -104 58 -112 Q64 -180 56 -226 Q0 -238 -56 -226Z" fill={P.emmaPj} {...ol(P.emmaPj)} />
            <path d="M-46 -142 L46 -142" stroke="#ffffff" strokeWidth={4} opacity={0.8} />
            <Clouds
              pts={[
                [-24, -200],
                [26, -186],
                [-10, -160],
                [30, -128],
                [-34, -124],
              ]}
              r={11}
            />
            <path d="M-22 -232 Q0 -214 22 -232 Q0 -222 -22 -232Z" fill="#ffffff" {...ol("#ffffff", 1.4)} />
          </>
        ) : (
          <>
            {/* yellow tee under a purple pinafore */}
            <path d="M-50 -226 Q-58 -190 -52 -150 L52 -150 Q58 -190 50 -226 Q0 -238 -50 -226Z" fill={P.emmaTee} {...ol(P.emmaTee)} />
            <path d="M-20 -232 Q0 -216 20 -232" stroke={ink(P.emmaTee)} strokeWidth={4} fill="none" strokeLinecap="round" />
            <path d="M-48 -158 L48 -158 L86 -76 Q0 -62 -86 -76Z" fill={P.emmaDress} {...ol(P.emmaDress)} />
            <path d="M-82 -84 Q0 -70 82 -84" stroke="#ffffff" strokeWidth={4} fill="none" opacity={0.75} />
            <path d="M-30 -202 L30 -202 L34 -150 L-34 -150Z" fill={P.emmaDress} {...ol(P.emmaDress)} />
            <path d="M-26 -198 L-40 -228 M26 -198 L40 -228" stroke={P.emmaDress} strokeWidth={11} strokeLinecap="round" />
            <path d="M-26 -198 L-40 -228 M26 -198 L40 -228" stroke={ink(P.emmaDress)} strokeWidth={2} strokeLinecap="round" opacity={0.5} />
            <circle cx={-24} cy={-192} r={5} fill={P.emmaBobble} {...ol(P.emmaBobble, 1.2)} />
            <circle cx={24} cy={-192} r={5} fill={P.emmaBobble} {...ol(P.emmaBobble, 1.2)} />
            <path d="M-16 -182 L16 -182 L14 -162 Q0 -158 -14 -162Z" fill={ink(P.emmaDress)} opacity={0.45} />
            <path d={star5(0, -172, 7)} fill="#ff8fd0" {...ol("#ff8fd0", 1.2)} />
          </>
        )}
        {p.badge && <PatrolBadge x={26} y={-202} s={1.15} />}
        <Drips pts={[]} spots={[[-24, -196], [30, -140], [-40, -100]]} w={p.wet} t={t} s={0.9} />
        <rect x={-15} y={-244} width={30} height={26} rx={9} fill={P.skinShade} {...ol(P.skinShade)} />
        <g transform={`translate(0 ${R.headDy}) rotate(${R.headRot} 0 -236)`}>
          <ellipse cx={-80} cy={-296} rx={13} ry={19} fill={P.skin} {...ol(P.skin)} />
          <ellipse cx={4} cy={-302} rx={88} ry={84} fill={P.skin} {...ol(P.skin)} />
          <Face
            p={p}
            t={t}
            f={{ cy: -302, fx, ex: [-28, 33], ey: -294, er: 20, brow: P.hairDark, browSw: 5, mouthY: -253, mouthW: 18, skin: P.skin, cheekX: [-46, 58], cheekY: -262, lashes: true, freckles: true }}
          />
          {/* hair: a rounded cap with a side-swept fringe */}
          <path
            d="M-90 -300 Q-100 -392 4 -394 Q104 -392 94 -300 Q86 -340 64 -350 Q40 -322 6 -340 Q-16 -326 -34 -350 Q-64 -344 -76 -320 Q-82 -312 -90 -300Z"
            fill={P.hair}
            {...ol(P.hair)}
          />
          <path d="M-40 -378 Q4 -394 46 -380" stroke="#7a4a32" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
          <Drips pts={[[-86, -310], [-50, -346], [0, -340], [50, -350], [88, -306]]} w={p.wet} t={t} s={0.9} />
        </g>
        <Arm a={R.aL} w={20} skin={P.skin} cloth={pj ? P.emmaPj : P.emmaTee} long={pj} cuff={pj ? "#ffffff" : undefined} hand={13} puff={!pj} />
        <Arm a={R.aR} w={20} skin={P.skin} cloth={pj ? P.emmaPj : P.emmaTee} long={pj} cuff={pj ? "#ffffff" : undefined} hand={13} puff={!pj} />
        <Held at={R.aR[2]} node={p.holdR} />
        <Held at={R.aL[2]} node={p.holdL} />
        <Held at={R.both} node={p.holdBoth} />
      </g>
    </g>
  );
};

// ================================================================ MOM (~645)
const MOM_D: Dims = { hipX: 28, hipY: -268, shX: 68, shY: -424, l1: 92, l2: 86, stride: 22, lift: 24, crouch: 70, seat: 64, seed: 3, ankle: 14 };
export const Mom: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const pj = p.outfit === "pj";
  const R = rig(t, p, MOM_D);
  const fx = 12;
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Glow cx={0} cy={-330} r={420} g={p.glow} t={t} />
      {R.legs.map(([hip, knee, ank], i) => (
        <g key={i}>
          <Limb pts={[hip, knee, ank]} w={26} color={pj ? "#ffd0e6" : P.skin} />
        </g>
      ))}
      <Shoe at={R.fl} kind={pj ? "slipper" : "flat"} c={pj ? C.momSlipper : C.momShoe} c2={pj ? "#ffffff" : P.gold} t={t} />
      <Shoe at={R.fr} kind={pj ? "slipper" : "flat"} c={pj ? C.momSlipper : C.momShoe} c2={pj ? "#ffffff" : P.gold} t={t} />
      <g transform={`translate(0 ${R.drop}) rotate(${p.lean} 0 -268)`}>
        {/* hair bun + back hair */}
        <g transform={`translate(0 ${R.headDy}) rotate(${R.headRot} 0 -444)`}>
          <path d="M-84 -520 Q-104 -450 -76 -420 Q-60 -440 -64 -480Z M92 -520 Q112 -450 84 -420 Q68 -440 72 -480Z" fill={P.hair} {...ol(P.hair)} />
        </g>
        {pj ? (
          <>
            {/* dressing gown */}
            <path d="M-66 -438 Q-84 -300 -92 -120 Q0 -104 92 -120 Q84 -300 66 -438 Q0 -456 -66 -438Z" fill={C.momGown} {...ol(C.momGown)} />
            <path d="M-30 -440 L14 -300 L4 -116 M30 -440 L14 -300" stroke="#ffffff" strokeWidth={5} fill="none" strokeLinejoin="round" />
            <path d="M-30 -440 L14 -300 L30 -440Z" fill="#ffd6ea" {...ol("#ffd6ea", 1.6)} />
            <path d="M-80 -290 Q0 -276 80 -290 L80 -276 Q0 -262 -80 -276Z" fill="#ffffff" {...ol("#ffffff", 1.6)} />
            <path d="M14 -282 l-18 50 l12 2 Z M18 -282 l22 46 l-12 4Z" fill="#ffffff" {...ol("#ffffff", 1.4)} />
            <rect x={-70} y={-232} width={40} height={34} rx={6} fill={ink(C.momGown)} opacity={0.35} />
          </>
        ) : (
          <>
            <path d="M-54 -300 L54 -300 L98 -158 Q0 -144 -98 -158Z" fill={C.momSkirt} {...ol(C.momSkirt)} />
            <path d="M-94 -170 Q0 -156 94 -170" stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.8} />
            <path d="M-20 -296 L-36 -162 M24 -296 L40 -162" stroke={ink(C.momSkirt)} strokeWidth={2.4} opacity={0.5} />
            <path d="M-60 -438 Q-76 -360 -58 -290 Q0 -280 58 -290 Q76 -360 60 -438 Q0 -456 -60 -438Z" fill={C.momBlouse} {...ol(C.momBlouse)} />
            <path d="M-56 -298 L56 -298 L56 -284 L-56 -284Z" fill={ink(C.momBlouse)} opacity={0.35} />
            {/* collar + buttons */}
            <path d="M-30 -446 Q-24 -418 -2 -420 L0 -440Z M34 -446 Q28 -418 6 -420 L4 -440Z" fill="#ffffff" {...ol("#ffffff", 1.6)} />
            {[-400, -370, -340, -312].map((y) => (
              <circle key={y} cx={4} cy={y} r={4.5} fill="#ffffff" {...ol("#ffffff", 1.2)} />
            ))}
          </>
        )}
        <rect x={-16} y={-460} width={32} height={30} rx={10} fill={P.skinShade} {...ol(P.skinShade)} />
        <g transform={`translate(0 ${R.headDy}) rotate(${R.headRot} 0 -444)`}>
          <ellipse cx={-72} cy={-506} rx={12} ry={17} fill={P.skin} {...ol(P.skin)} />
          <ellipse cx={4} cy={-514} rx={78} ry={76} fill={P.skin} {...ol(P.skin)} />
          <Face
            p={p}
            t={t}
            f={{ cy: -514, fx, ex: [-24, 28], ey: -510, er: 15, brow: P.hairDark, browSw: 4.5, mouthY: -470, mouthW: 17, skin: P.skin, cheekX: [-40, 50], cheekY: -478, lashes: true, rosy: 0.45 }}
          />
          {/* wavy hair parted at the side + big bun */}
          <circle cx={4} cy={-614} r={44} fill={P.hair} {...ol(P.hair)} />
          <path d="M-20 -630 Q4 -650 30 -628" stroke="#7a4a32" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
          <path d="M-36 -582 Q4 -560 44 -582 L40 -566 Q4 -548 -32 -566Z" fill={C.momBlouse} {...ol(C.momBlouse)} />
          <path
            d="M-82 -500 Q-94 -594 4 -592 Q100 -594 90 -500 Q84 -540 62 -556 Q42 -530 18 -548 Q-4 -560 -26 -540 Q-50 -526 -64 -544 Q-76 -526 -82 -500Z"
            fill={P.hair}
            {...ol(P.hair)}
          />
          <path d="M-60 -572 Q-30 -590 0 -578" stroke="#7a4a32" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
          {/* earrings */}
          <circle cx={-74} cy={-486} r={6} fill={P.gold} {...ol(P.gold, 1.4)} />
          <path d={dropPath(6, 16)} transform={`translate(-74 ${-462 + Math.sin(t * 3) * 1.5})`} fill={P.gold} {...ol(P.gold, 1.4)} />
          <Drips pts={[[-80, -500], [-40, -560], [30, -556], [86, -504]]} w={p.wet} t={t} />
        </g>
        <Arm a={R.aL} w={22} skin={P.skin} cloth={pj ? C.momGown : C.momBlouse} long={pj} cuff={pj ? "#ffffff" : undefined} sleeve={0.7} hand={15} />
        <Arm a={R.aR} w={22} skin={P.skin} cloth={pj ? C.momGown : C.momBlouse} long={pj} cuff={pj ? "#ffffff" : undefined} sleeve={0.7} hand={15} />
        <Held at={R.aR[2]} node={p.holdR} />
        <Held at={R.aL[2]} node={p.holdL} />
        <Held at={R.both} node={p.holdBoth} />
      </g>
    </g>
  );
};

// ================================================================ DAD (~650)
const DAD_D: Dims = { hipX: 32, hipY: -276, shX: 76, shY: -440, l1: 96, l2: 90, stride: 22, lift: 24, crouch: 72, seat: 66, seed: 4, ankle: 14 };
const DAD_SHIRT = "M-70 -456 Q-86 -380 -76 -282 L76 -282 Q86 -380 70 -456 Q0 -474 -70 -456Z";
export const Dad: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const pj = p.outfit === "pj";
  const R = rig(t, p, DAD_D);
  const fx = 12;
  const legC = pj ? C.dadPjLeg : C.jeans;
  const footL: ShoeKind = pj ? "slipper" : p.sock ? "sock" : "sneaker";
  const footR: ShoeKind = pj ? "slipper" : p.sock ? "bare" : "sneaker";
  const sleeveCheck = (a: [Pt, Pt, Pt]) =>
    [0.25, 0.55].map((u) => {
      const q = lerp(a[0], a[1], u);
      const dx = a[1][0] - a[0][0];
      const dy = a[1][1] - a[0][1];
      const l = Math.hypot(dx, dy) || 1;
      const nx = (-dy / l) * 16;
      const ny = (dx / l) * 16;
      return <path key={u} d={`M${q[0] - nx} ${q[1] - ny} L${q[0] + nx} ${q[1] + ny}`} stroke={C.dadCheck} strokeWidth={5} strokeLinecap="round" />;
    });
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Glow cx={0} cy={-330} r={420} g={p.glow} t={t} />
      {R.legs.map(([hip, knee, ank], i) => (
        <g key={i}>
          <Limb pts={[hip, knee, ank]} w={38} color={legC} />
          {!pj && <path d={`M${knee[0] - 6} ${knee[1] - 10} l12 4`} stroke={ink(legC)} strokeWidth={2.4} strokeLinecap="round" />}
          {pj && <Limb pts={[lerp(ank, knee, 0.05), lerp(ank, knee, 0.12)]} w={40} color="#ffffff" />}
        </g>
      ))}
      <Shoe at={R.fl} kind={footL} c={pj ? "#7a5236" : p.sock ? C.dadSock : C.dadShoe} c2={pj ? "#a8805e" : p.sock ? "#ff4a5a" : "#ffffff"} t={t} s={1.08} />
      <Shoe at={R.fr} kind={footR} c={pj ? "#7a5236" : C.dadShoe} c2={pj ? "#a8805e" : "#ffffff"} t={t} s={1.08} />
      <g transform={`translate(0 ${R.drop}) rotate(${p.lean} 0 -276)`}>
        <defs>
          <pattern id="ld-dad-check" width={34} height={34} patternUnits="userSpaceOnUse">
            <rect width={34} height={34} fill={C.dadShirt} />
            <rect width={34} height={12} fill={C.dadCheck} opacity={0.75} />
            <rect width={12} height={34} fill={C.dadCheck} opacity={0.75} />
            <path d="M0 23 L34 23 M23 0 L23 34" stroke="#ffffff" strokeWidth={2.2} opacity={0.7} />
          </pattern>
        </defs>
        {/* hips: jeans + belt */}
        <path d="M-74 -300 L74 -300 L78 -246 Q40 -236 6 -240 L0 -252 L-6 -240 Q-40 -236 -78 -246Z" fill={legC} {...ol(legC)} />
        {pj ? (
          <>
            <path d="M-72 -456 Q-90 -300 -96 -150 Q0 -136 96 -150 Q90 -300 72 -456 Q0 -474 -72 -456Z" fill={C.dadGown} {...ol(C.dadGown)} />
            <path d="M-32 -458 L12 -320 L2 -146 M32 -458 L12 -320" stroke="#ffffff" strokeWidth={5} fill="none" strokeLinejoin="round" />
            <path d="M-32 -458 L12 -320 L32 -458Z" fill={C.dadPjLeg} {...ol(C.dadPjLeg, 1.6)} />
            <path d="M-84 -300 Q0 -286 84 -300 L84 -284 Q0 -270 -84 -284Z" fill="#ffffff" {...ol("#ffffff", 1.6)} />
            <path d="M14 -290 l-20 54 l13 2 Z M18 -290 l24 50 l-12 4Z" fill="#ffffff" {...ol("#ffffff", 1.4)} />
            <rect x={36} y={-250} width={42} height={36} rx={6} fill={ink(C.dadGown)} opacity={0.35} />
          </>
        ) : (
          <>
            <path d={DAD_SHIRT} fill="url(#ld-dad-check)" {...ol(C.dadShirt)} />
            <path d="M4 -452 L4 -284" stroke={ink(C.dadShirt)} strokeWidth={3} />
            {[-420, -385, -350, -315].map((y) => (
              <circle key={y} cx={10} cy={y} r={4.5} fill="#ffffff" {...ol("#ffffff", 1.2)} />
            ))}
            <rect x={-62} y={-410} width={36} height={32} rx={4} fill={C.dadShirt} {...ol(C.dadShirt, 1.8)} />
            <path d="M-62 -400 L-26 -400" stroke={C.dadCheck} strokeWidth={4} />
            {/* collar */}
            <path d="M-36 -464 L-6 -428 L2 -456Z M42 -464 L12 -428 L6 -456Z" fill={C.dadShirt} {...ol(C.dadShirt, 2)} />
            <rect x={-80} y={-298} width={160} height={18} rx={5} fill={C.belt} {...ol(C.belt)} />
            <rect x={-6} y={-302} width={28} height={26} rx={4} fill="none" stroke={P.gold} strokeWidth={4.5} />
          </>
        )}
        <rect x={-18} y={-474} width={36} height={30} rx={10} fill={P.skinShade} {...ol(P.skinShade)} />
        <g transform={`translate(0 ${R.headDy}) rotate(${R.headRot} 0 -462)`}>
          <ellipse cx={-76} cy={-534} rx={13} ry={18} fill={P.skin} {...ol(P.skin)} />
          <ellipse cx={4} cy={-540} rx={82} ry={80} fill={P.skin} {...ol(P.skin)} />
          <Face
            p={p}
            t={t}
            f={{ cy: -540, fx, ex: [-26, 30], ey: -538, er: 15, brow: P.hairDark, browSw: 6.5, browW: 14, mouthY: -488, mouthW: 18, skin: P.skin, cheekX: [-42, 52], cheekY: -504, rosy: 0.35 }}
            under={
              <>
                {/* neat beard round the jaw, a moustache above the mouth */}
                <path
                  d="M-74 -540 Q-80 -470 4 -454 Q90 -470 84 -540 Q78 -506 64 -500 Q48 -470 6 -472 Q-38 -470 -52 -500 Q-66 -506 -74 -540Z"
                  fill={P.hair}
                  {...ol(P.hair)}
                />
                <path d="M-14 -498 Q4 -510 15 -502 Q26 -510 44 -498 Q30 -490 15 -494 Q0 -490 -14 -498Z" fill={P.hair} {...ol(P.hair)} />
              </>
            }
            over={
              <g stroke={C.glasses} strokeWidth={4.5} fill="#e8f8ff" fillOpacity={0.25}>
                <circle cx={fx - 26} cy={-538} r={25} />
                <circle cx={fx + 30} cy={-538} r={25} />
                <path d={`M${fx - 1} -540 Q${fx + 2} -548 ${fx + 5} -540 M${fx - 51} -540 L-74 -546`} fill="none" />
              </g>
            }
          />
          {/* short hair with a little quiff */}
          <path
            d="M-82 -528 Q-92 -624 4 -626 Q98 -628 88 -528 Q84 -570 66 -584 Q30 -570 -10 -586 Q-30 -572 -60 -578 Q-76 -560 -82 -528Z"
            fill={P.hair}
            {...ol(P.hair)}
          />
          <path d="M-20 -620 Q20 -648 48 -616 Q20 -630 -6 -612Z" fill={P.hair} {...ol(P.hair)} />
          <path d="M-50 -604 Q-10 -618 34 -608" stroke="#7a4a32" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
          <Drips pts={[[-82, -530], [-40, -582], [20, -590], [86, -530]]} w={p.wet} t={t} />
        </g>
        {pj ? (
          <>
            <Arm a={R.aL} w={26} skin={P.skin} cloth={C.dadGown} long cuff="#ffffff" hand={17} />
            <Arm a={R.aR} w={26} skin={P.skin} cloth={C.dadGown} long cuff="#ffffff" hand={17} />
          </>
        ) : (
          [R.aL, R.aR].map((a, i) => (
            <g key={i}>
              <Arm a={a} w={24} skin={P.skin} cloth={C.dadShirt} sleeve={1} hand={17} />
              {sleeveCheck(a)}
              <circle cx={a[1][0]} cy={a[1][1]} r={20} fill={C.dadShirt} {...ol(C.dadShirt)} />
              <path d={`M${a[1][0] - 14} ${a[1][1] - 4} L${a[1][0] + 14} ${a[1][1] + 4}`} stroke="#ffffff" strokeWidth={2.2} opacity={0.7} />
            </g>
          ))
        )}
        <Held at={R.aR[2]} node={p.holdR} />
        <Held at={R.aL[2]} node={p.holdL} />
        <Held at={R.both} node={p.holdBoth} />
      </g>
    </g>
  );
};

// ================================================================ LADY, the neighbour in her bathrobe (~605)
const LADY_D: Dims = { hipX: 28, hipY: -250, shX: 68, shY: -396, l1: 88, l2: 82, stride: 20, lift: 22, crouch: 66, seat: 60, seed: 5, ankle: 14 };
export const Lady: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const R = rig(t, p, LADY_D);
  const fx = 12;
  const sk = C.ladySkin;
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Glow cx={0} cy={-300} r={400} g={p.glow} t={t} />
      {R.legs.map(([hip, knee, ank], i) => (
        <Limb key={i} pts={[hip, knee, ank]} w={25} color={sk} />
      ))}
      <Shoe at={R.fl} kind="slipper" c={C.ladySlipper} c2="#ff8cc6" t={t} />
      <Shoe at={R.fr} kind="slipper" c={C.ladySlipper} c2="#ff8cc6" t={t + 1} />
      <g transform={`translate(0 ${R.drop}) rotate(${p.lean} 0 -250)`}>
        {/* bathrobe */}
        <path d="M-64 -410 Q-84 -260 -92 -104 Q0 -88 92 -104 Q84 -260 64 -410 Q0 -428 -64 -410Z" fill={C.robe} {...ol(C.robe)} />
        <path d="M-88 -120 Q0 -104 88 -120" stroke={C.robeLight} strokeWidth={8} fill="none" />
        <path d="M-34 -414 Q-30 -340 12 -270 L32 -414Z" fill={C.robeLight} {...ol(C.robeLight, 1.8)} />
        <path d="M12 -270 L4 -106" stroke={ink(C.robe)} strokeWidth={2.6} />
        <path d="M-82 -278 Q0 -262 82 -278 L82 -260 Q0 -244 -82 -260Z" fill={C.robeLight} {...ol(C.robeLight, 1.6)} />
        <path d="M30 -266 q-6 40 -18 64 l14 4 q8 -30 10 -68Z M36 -266 q14 34 30 52 l10 -10 q-18 -18 -34 -46Z" fill={C.robeLight} {...ol(C.robeLight, 1.4)} />
        <path d="M-74 -224 L-34 -224 L-36 -184 Q-54 -178 -72 -184Z" fill={C.robeLight} {...ol(C.robeLight, 1.6)} />
        <rect x={-15} y={-430} width={30} height={28} rx={10} fill={ink(sk)} {...ol(ink(sk))} />
        <g transform={`translate(0 ${R.headDy}) rotate(${R.headRot} 0 -418)`}>
          <ellipse cx={-72} cy={-476} rx={12} ry={17} fill={sk} {...ol(sk)} />
          <ellipse cx={4} cy={-482} rx={78} ry={76} fill={sk} {...ol(sk)} />
          {/* a little auburn hair at the sides */}
          <path d="M-80 -500 Q-92 -470 -78 -446 Q-70 -470 -70 -500Z M88 -500 Q100 -470 86 -446 Q78 -470 78 -500Z" fill={C.ladyHair} {...ol(C.ladyHair)} />
          <Face
            p={p}
            t={t}
            f={{ cy: -482, fx, ex: [-24, 28], ey: -474, er: 15, brow: "#8a3a1e", browSw: 4.5, mouthY: -436, mouthW: 17, skin: sk, cheekX: [-40, 50], cheekY: -444, lashes: true, rosy: 0.6 }}
          />
          {/* rollers peeking out under the towel turban */}
          {[
            [-62, -530, "#ff6fb1"],
            [-26, -548, "#3fb4ff"],
            [14, -552, "#ffd23f"],
            [52, -544, "#a05cff"],
            [80, -524, "#ff6fb1"],
          ].map(([x, y, c], i) => (
            <g key={i} transform={`rotate(${(i - 2) * 16} ${x} ${y})`}>
              <rect x={(x as number) - 16} y={(y as number) - 11} width={32} height={22} rx={10} fill={c as string} {...ol(c as string, 1.8)} />
              <path d={`M${(x as number) - 8} ${(y as number) - 11} L${(x as number) - 8} ${(y as number) + 11} M${(x as number) + 8} ${(y as number) - 11} L${(x as number) + 8} ${(y as number) + 11}`} stroke={ink(c as string)} strokeWidth={2} />
            </g>
          ))}
          {/* towel turban */}
          <path d="M-84 -536 Q-96 -640 4 -646 Q104 -640 92 -536 Q60 -570 4 -566 Q-52 -570 -84 -536Z" fill={C.turban} {...ol(C.turban)} />
          <path d="M-60 -556 Q0 -620 70 -560 M-74 -590 Q0 -612 84 -584" stroke={ink(C.turban)} strokeWidth={3} fill="none" opacity={0.6} />
          <path d="M20 -640 Q60 -664 54 -620 Q44 -600 16 -620Z" fill={C.turban} {...ol(C.turban)} />
          <path d="M-70 -576 l8 4 M-40 -600 l6 6 M60 -598 l-6 6" stroke="#ffffff" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
          <Drips pts={[[-80, -520], [88, -520]]} w={p.wet} t={t} />
        </g>
        <Arm a={R.aL} w={22} skin={sk} cloth={C.robe} long cuff={C.robeLight} hand={15} />
        <Arm a={R.aR} w={22} skin={sk} cloth={C.robe} long cuff={C.robeLight} hand={15} />
        <Held at={R.aR[2]} node={p.holdR} />
        <Held at={R.aL[2]} node={p.holdL} />
        <Held at={R.both} node={p.holdBoth} />
      </g>
    </g>
  );
};

// ================================================================ GRANDPA, the neighbour (~575)
const GP_D: Dims = { hipX: 30, hipY: -236, shX: 72, shY: -378, l1: 86, l2: 80, stride: 18, lift: 18, crouch: 60, seat: 58, seed: 6, ankle: 14 };
export const Grandpa: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const R = rig(t, p, GP_D);
  const fx = 12;
  const sk = C.gpSkin;
  const mw = Math.sin(t * 2) * 1.5;
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Glow cx={0} cy={-300} r={390} g={p.glow} t={t} />
      {R.legs.map(([hip, knee, ank], i) => (
        <g key={i}>
          <Limb pts={[hip, knee, ank]} w={36} color={C.gpTrousers} />
          <path d={`M${hip[0]} ${hip[1] + 20} L${ank[0]} ${ank[1] - 6}`} stroke={ink(C.gpTrousers)} strokeWidth={2} opacity={0.5} />
        </g>
      ))}
      <Shoe at={R.fl} kind="slipper" c={C.gpSlipper} c2="#c9b4ff" t={t} s={1.05} />
      <Shoe at={R.fr} kind="slipper" c={C.gpSlipper} c2="#c9b4ff" t={t} s={1.05} />
      <g transform={`translate(0 ${R.drop}) rotate(${p.lean} 0 -236)`}>
        <path d="M-70 -258 L70 -258 L74 -214 Q0 -206 -74 -214Z" fill={C.gpTrousers} {...ol(C.gpTrousers)} />
        {/* white shirt under an open green cardigan */}
        <path d="M-40 -400 L40 -400 L40 -228 L-40 -228Z" fill="#ffffff" {...ol("#ffffff")} />
        <path d="M-70 -392 Q-86 -300 -76 -212 L-8 -212 L-22 -394Z M70 -392 Q86 -300 76 -212 L14 -212 L28 -394Z" fill={C.cardigan} {...ol(C.cardigan)} />
        <path d="M-76 -226 L-8 -226 M76 -226 L14 -226" stroke={ink(C.cardigan)} strokeWidth={3} />
        <path d="M-72 -218 l4 -8 M-60 -218 l4 -8 M-48 -218 l4 -8 M-36 -218 l4 -8 M24 -218 l4 -8 M36 -218 l4 -8 M48 -218 l4 -8 M60 -218 l4 -8" stroke={ink(C.cardigan)} strokeWidth={2} />
        {[-330, -295, -260].map((y) => (
          <circle key={y} cx={-14} cy={y} r={5} fill="#ffd23f" {...ol("#ffd23f", 1.2)} />
        ))}
        <path d="M30 -292 L64 -292 L62 -258 Q46 -252 32 -258Z" fill={ink(C.cardigan)} opacity={0.35} />
        <rect x={-16} y={-412} width={32} height={26} rx={10} fill={ink(sk)} {...ol(ink(sk))} />
        {/* towel round the neck */}
        <path d="M-58 -402 Q0 -380 62 -402 L66 -386 Q0 -362 -62 -386Z" fill={C.towel} {...ol(C.towel)} />
        <path d="M-60 -394 L-52 -290 L-16 -290 L-24 -388Z M64 -394 L56 -290 L20 -290 L28 -388Z" fill={C.towel} {...ol(C.towel)} />
        <path d="M-52 -308 L-17 -308 M21 -308 L56 -308" stroke="#ffffff" strokeWidth={5} />
        <path d="M-50 -290 l0 8 M-40 -290 l0 8 M-30 -290 l0 8 M-20 -290 l0 8 M24 -290 l0 8 M34 -290 l0 8 M44 -290 l0 8 M54 -290 l0 8" stroke={ink(C.towel)} strokeWidth={2.4} strokeLinecap="round" />
        <g transform={`translate(0 ${R.headDy}) rotate(${R.headRot} 0 -400)`}>
          <ellipse cx={-74} cy={-464} rx={15} ry={21} fill={sk} {...ol(sk)} />
          <ellipse cx={4} cy={-468} rx={80} ry={80} fill={sk} {...ol(sk)} />
          <ellipse cx={-22} cy={-526} rx={22} ry={10} fill="#ffffff" opacity={0.55} transform="rotate(-18 -22 -526)" />
          {/* white tufts */}
          <path d="M-80 -470 Q-108 -488 -96 -512 Q-110 -530 -84 -540 Q-74 -520 -66 -508 Q-78 -490 -72 -476Z" fill="#ffffff" {...ol("#ffffff")} />
          <path d="M86 -470 Q112 -488 100 -512 Q114 -532 88 -540 Q80 -520 72 -508 Q84 -490 78 -476Z" fill="#ffffff" {...ol("#ffffff")} />
          <path d="M-4 -548 q-6 -16 6 -20 q-2 10 6 18" stroke="#ffffff" strokeWidth={5} fill="none" strokeLinecap="round" />
          <Face
            p={p}
            t={t}
            f={{ cy: -468, fx, ex: [-26, 30], ey: -470, er: 13, brow: "#ffffff", browSw: 9, browW: 16, mouthY: -416, mouthW: 17, skin: sk, cheekX: [-44, 52], cheekY: -440, rosy: 0.6, nose: 1.6 }}
            over={
              <g transform={`translate(${fx + 6} -432)`}>
                {/* big white moustache, curling up at the ends */}
                <path
                  d={`M0 -2 Q-24 -16 -50 -4 Q-70 ${4 + mw} -80 ${-14 + mw} Q-78 ${12 + mw} -56 14 Q-28 22 0 8 Q28 22 56 14 Q78 ${12 + mw} 80 ${-14 + mw} Q70 ${4 + mw} 50 -4 Q24 -16 0 -2Z`}
                  fill="#ffffff"
                  {...ol("#ffffff")}
                />
                <path d="M-40 4 Q-22 0 -6 6 M40 4 Q22 0 6 6" stroke="#d8d0e0" strokeWidth={2.5} fill="none" />
              </g>
            }
          />
          <Drips pts={[[-80, -480], [0, -548], [86, -480]]} w={p.wet} t={t} />
        </g>
        <Arm a={R.aL} w={24} skin={sk} cloth={C.cardigan} long cuff={ink(C.cardigan)} hand={16} />
        <Arm a={R.aR} w={24} skin={sk} cloth={C.cardigan} long cuff={ink(C.cardigan)} hand={16} />
        <Held at={R.aR[2]} node={p.holdR} />
        <Held at={R.aL[2]} node={p.holdL} />
        <Held at={R.both} node={p.holdBoth} />
      </g>
    </g>
  );
};

// ================================================================ BOY, the little park boy (~360)
const BOY_D: Dims = { hipX: 20, hipY: -100, shX: 46, shY: -180, l1: 44, l2: 42, stride: 14, lift: 18, crouch: 34, seat: 30, seed: 7, ankle: 16 };
export const Boy: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const R = rig(t, p, BOY_D);
  const fx = 12;
  const sk = C.boySkin;
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Glow cx={0} cy={-190} r={260} g={p.glow} t={t} />
      {R.legs.map(([hip, knee, ank], i) => (
        <g key={i}>
          <Limb pts={[hip, knee, ank]} w={21} color={sk} />
          <Limb pts={[ank, lerp(ank, knee, 0.3)]} w={23} color={C.sock} />
          <Limb pts={[hip, lerp(hip, knee, 0.75)]} w={34} color={C.boyShorts} />
        </g>
      ))}
      <Shoe at={R.fl} kind="sneaker" c={C.boyShoe} c2="#3fd062" t={t} s={0.82} />
      <Shoe at={R.fr} kind="sneaker" c={C.boyShoe} c2="#3fd062" t={t} s={0.82} />
      <g transform={`translate(0 ${R.drop}) rotate(${p.lean} 0 -100)`}>
        <path d="M-48 -120 L48 -120 L52 -82 Q28 -76 4 -80 L0 -88 L-4 -80 Q-28 -76 -52 -82Z" fill={C.boyShorts} {...ol(C.boyShorts)} />
        <path d="M-44 -190 Q-54 -150 -48 -100 Q0 -94 48 -100 Q54 -150 44 -190 Q0 -202 -44 -190Z" fill={C.boyTee} {...ol(C.boyTee)} />
        <path d="M-18 -196 Q0 -180 18 -196 Q0 -188 -18 -196Z" fill={ink(C.boyTee)} {...ol(ink(C.boyTee), 1.4)} />
        <path d={star5(14, -150, 14)} fill={C.cap} {...ol(C.cap, 1.6)} />
        {p.badge && <PatrolBadge x={-20} y={-160} s={0.7} />}
        <rect x={-13} y={-206} width={26} height={22} rx={8} fill={ink(sk)} {...ol(ink(sk))} />
        <g transform={`translate(0 ${R.headDy}) rotate(${R.headRot} 0 -198)`}>
          <ellipse cx={-74} cy={-252} rx={12} ry={17} fill={sk} {...ol(sk)} />
          <ellipse cx={4} cy={-258} rx={80} ry={78} fill={sk} {...ol(sk)} />
          <Face
            p={p}
            t={t}
            f={{ cy: -258, fx, ex: [-26, 30], ey: -250, er: 18, brow: C.boyHair, browSw: 5, mouthY: -214, mouthW: 16, skin: sk, cheekX: [-42, 52], cheekY: -222, rosy: 0.55 }}
          />
          {/* yellow cap on backwards: the brim sticks out at the back (−x), hair peeks through the strap gap */}
          <path d="M-92 -300 Q-140 -300 -150 -282 Q-126 -276 -84 -282Z" fill={C.cap} {...ol(C.cap)} />
          <path d="M-82 -280 Q-84 -350 6 -352 Q92 -350 88 -282 Q4 -300 -82 -280Z" fill={C.cap} {...ol(C.cap)} />
          <circle cx={4} cy={-352} r={7} fill={ink(C.cap)} {...ol(ink(C.cap), 1.2)} />
          <path d="M-36 -346 Q-40 -318 -38 -290 M40 -346 Q44 -318 42 -290" stroke={ink(C.cap)} strokeWidth={2.4} fill="none" />
          <path d="M-8 -296 Q4 -312 18 -296 Q8 -300 -8 -296Z" fill={ink(C.cap)} opacity={0.5} />
          <path d="M-14 -292 q4 -16 12 -4 q4 -12 12 2" stroke={C.boyHair} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d="M-80 -284 q-4 18 4 26 M86 -284 q4 18 -4 26" stroke={C.boyHair} strokeWidth={8} fill="none" strokeLinecap="round" />
          <Drips pts={[[-80, -270], [86, -270]]} w={p.wet} t={t} s={0.8} />
        </g>
        <Arm a={R.aL} w={18} skin={sk} cloth={C.boyTee} sleeve={0.6} hand={12} />
        <Arm a={R.aR} w={18} skin={sk} cloth={C.boyTee} sleeve={0.6} hand={12} />
        <Held at={R.aR[2]} node={p.holdR} />
        <Held at={R.aL[2]} node={p.holdL} />
        <Held at={R.both} node={p.holdBoth} />
      </g>
    </g>
  );
};

// ================================================================ GIRL, the village girl of the water kingdom (~405)
const GIRL_D: Dims = { hipX: 20, hipY: -112, shX: 48, shY: -200, l1: 48, l2: 46, stride: 15, lift: 18, crouch: 38, seat: 34, seed: 8, ankle: 14 };
export const Girl: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const R = rig(t, p, GIRL_D);
  const fx = 12;
  const sk = C.girlSkin;
  const hair = C.girlHair;
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Glow cx={0} cy={-210} r={290} g={p.glow} t={t} />
      {R.legs.map(([hip, knee, ank], i) => (
        <Limb key={i} pts={[hip, knee, ank]} w={22} color={sk} />
      ))}
      <Shoe at={R.fl} kind="sandal" c={C.girlShoe} skin={sk} t={t} s={0.9} />
      <Shoe at={R.fr} kind="sandal" c={C.girlShoe} skin={sk} t={t} s={0.9} />
      <g transform={`translate(0 ${R.drop}) rotate(${p.lean} 0 -112)`}>
        <path d="M-44 -214 Q0 -226 44 -214 L86 -72 Q0 -56 -86 -72Z" fill={C.girlDress} {...ol(C.girlDress)} />
        <path d="M-82 -82 Q0 -66 82 -82" stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.85} />
        {[
          [-30, -170],
          [22, -182],
          [-6, -140],
          [40, -126],
          [-50, -106],
          [6, -98],
          [56, -96],
        ].map(([x, y], i) => (
          <path key={i} d={dropPath(6, 16)} transform={`translate(${x} ${y})`} fill={i % 2 ? "#ffffff" : P.waterDeep} {...ol(i % 2 ? "#ffffff" : P.waterDeep, 1.2)} />
        ))}
        <path d="M-28 -220 Q-14 -196 4 -204 Q22 -196 36 -220 Q4 -208 -28 -220Z" fill="#ffffff" {...ol("#ffffff", 1.6)} />
        {p.badge && <PatrolBadge x={26} y={-180} s={0.7} />}
        <rect x={-14} y={-232} width={28} height={24} rx={9} fill={ink(sk)} {...ol(ink(sk))} />
        <g transform={`translate(0 ${R.headDy}) rotate(${R.headRot} 0 -222)`}>
          {/* bun on top with a drop clip */}
          <circle cx={6} cy={-380} r={36} fill={hair} {...ol(hair)} />
          <path d="M-14 -396 Q6 -414 28 -394" stroke="#a8ccff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
          <g transform={`translate(40 -386) rotate(30)`}>
            <path d={dropPath(11, 30)} fill={P.waterLight} {...ol(P.waterLight, 1.8)} />
            <circle cx={-4} cy={-12} r={3} fill="#ffffff" />
          </g>
          <ellipse cx={-76} cy={-278} rx={12} ry={17} fill={sk} {...ol(sk)} />
          <ellipse cx={4} cy={-284} rx={84} ry={80} fill={sk} {...ol(sk)} />
          <Face
            p={p}
            t={t}
            f={{ cy: -284, fx, ex: [-27, 31], ey: -278, er: 19, brow: ink(hair), browSw: 5, mouthY: -238, mouthW: 16, skin: sk, cheekX: [-44, 54], cheekY: -248, lashes: true, rosy: 0.9 }}
          />
          <path
            d="M-86 -270 Q-98 -368 4 -368 Q104 -368 92 -270 Q86 -316 64 -326 Q48 -300 22 -318 Q4 -300 -18 -318 Q-42 -300 -60 -322 Q-80 -306 -86 -270Z"
            fill={hair}
            {...ol(hair)}
          />
          <path d="M-86 -284 Q-100 -240 -90 -214 Q-78 -240 -76 -272Z M92 -284 Q106 -240 96 -214 Q84 -240 82 -272Z" fill={hair} {...ol(hair)} />
          <path d="M-40 -354 Q4 -370 46 -356" stroke="#a8ccff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
          <Drips pts={[[-86, -270], [92, -270]]} w={p.wet} t={t} s={0.85} />
        </g>
        <Arm a={R.aL} w={19} skin={sk} cloth={C.girlDress} hand={13} puff />
        <Arm a={R.aR} w={19} skin={sk} cloth={C.girlDress} hand={13} puff />
        <Held at={R.aR[2]} node={p.holdR} />
        <Held at={R.aL[2]} node={p.holdL} />
        <Held at={R.both} node={p.holdBoth} />
      </g>
    </g>
  );
};

// ================================================================ water drops: Wally, Droplet, Tiny Drop and the crowd Drop
interface DropLook {
  readonly r: number; // radius of the round bottom
  readonly h: number; // height to the tip
  readonly color: string;
  readonly er: number; // eye radius
  readonly ex: number; // half eye spacing
  readonly ey: number; // eye height above the bottom
  readonly ears?: boolean;
  readonly arms: number; // arm length (0 = none)
  readonly stars?: boolean;
  readonly shine?: boolean;
  readonly shy?: boolean;
  readonly feetR: number;
  readonly lashes?: boolean;
}
const DropBody: React.FC<{ readonly t: number; readonly p: Pose; readonly L: DropLook; readonly seed?: number }> = ({ t, p, L, seed = 0 }) => {
  const c = p.color ?? L.color;
  const light = colorLight(c, 0.55);
  const deep = ink(c);
  const s = Math.max(-1, Math.min(1, p.squash));
  const sx = 1 - s * 0.2;
  const sy = 1 + s * 0.24;
  const wob = Math.sin(t * 1.7 + seed) * 2.5 + p.lean;
  const hop = Math.abs(Math.sin(p.phase)) * L.r * 0.25 * p.walk;
  const { r, h } = L;
  const fx = r * 0.08;
  const er = L.er * (1 + p.big * 0.45);
  const ey = -L.ey;
  const shR: Pt = [r * 0.88, -r * 0.92];
  const al = L.arms;
  const aL = armPts([-shR[0], shR[1]], p.armL + 18, p.elbowL, -1, al * 0.55, al * 0.5);
  const aR = armPts(shR, p.armR + 18, p.elbowR, 1, al * 0.55, al * 0.5);
  const [fl, fr] = feet(p, r * 0.32, r * 0.12, r * 0.22);
  const dangle = Math.sin(t * 2.6 + seed) * 3 * (1 - p.walk);
  const sn = p.sneeze;
  const faceDy = (sn < 0.97 ? -sn * 4 : 4) + p.droop * 6;
  const fp: Pose = p;
  return (
    <g transform={`translate(0 ${-p.hop - hop})`}>
      <Glow cx={0} cy={-h * 0.45} r={h * 1.05} g={p.glow} t={t} />
      {/* tiny feet */}
      {[fl, fr].map(([x, y], i) => (
        <ellipse key={i} cx={x + r * 0.06} cy={y - L.feetR * 0.4 + (i ? -dangle : dangle) * 0.3} rx={L.feetR * 1.25} ry={L.feetR * 0.75} fill={deep} {...ol(deep)} />
      ))}
      <g transform={`rotate(${wob} 0 ${-r}) scale(${sx} ${sy})`}>
        {/* drop-shaped ears at the sides */}
        {L.ears &&
          [-1, 1].map((side) => (
            <g key={side} transform={`translate(${side * r * 0.92} ${-r * 1.15}) rotate(${side * (48 + Math.sin(t * 3 + side) * 6)})`}>
              <path d={dropPath(r * 0.2, r * 0.56)} transform={`translate(0 ${r * 0.12})`} fill={c} {...ol(c)} />
              <path d={dropPath(r * 0.1, r * 0.3)} transform={`translate(0 ${r * 0.06})`} fill={light} />
            </g>
          ))}
        {/* arms behind the body edge */}
        {al > 0 &&
          [aL, aR].map((a, i) => (
            <g key={i}>
              <Limb pts={a} w={r * 0.2} color={c} />
              <circle cx={a[2][0]} cy={a[2][1]} r={r * 0.15} fill={c} {...ol(c)} />
            </g>
          ))}
        <path d={dropPath(r, h)} fill={c} {...ol(c)} />
        {/* lighter belly + glossy highlights */}
        <ellipse cx={r * 0.05} cy={-r * 0.62} rx={r * 0.66} ry={r * 0.5} fill={light} opacity={0.75} />
        <path d={`M${-r * 0.62} ${-r * 1.2} Q${-r * 0.6} ${-r * 1.62} ${-r * 0.22} ${-h * 0.8}`} stroke="#ffffff" strokeWidth={r * 0.13} fill="none" strokeLinecap="round" opacity={0.9} />
        <circle cx={-r * 0.66} cy={-r * 0.98} r={r * 0.07} fill="#ffffff" opacity={0.9} />
        <path d={`M${r * 0.5} ${-r * 0.28} Q${r * 0.72} ${-r * 0.5} ${r * 0.74} ${-r * 0.78}`} stroke="#ffffff" strokeWidth={r * 0.06} fill="none" strokeLinecap="round" opacity={0.55} />
        {/* face */}
        <g transform={`translate(0 ${faceDy})`}>
          <ellipse cx={fx - L.ex - er * 0.35} cy={ey + er * 1.45} rx={er * 0.62} ry={er * 0.38} fill={P.cheek} opacity={Math.min(0.9, (L.shy ? 0.75 : 0.5) + p.blush * 0.4)} />
          <ellipse cx={fx + L.ex + er * 0.35} cy={ey + er * 1.45} rx={er * 0.62} ry={er * 0.38} fill={P.cheek} opacity={Math.min(0.9, (L.shy ? 0.75 : 0.5) + p.blush * 0.4)} />
          <Eye x={fx - L.ex} y={ey} r={er} p={fp} side={-1} iris={L.stars ? "#1d4fa8" : "#2a3a7a"} stars={L.stars} shine={L.shine} lash={L.lashes} t={t} />
          <Eye x={fx + L.ex} y={ey} r={er} p={fp} side={1} iris={L.stars ? "#1d4fa8" : "#2a3a7a"} stars={L.stars} shine={L.shine} lash={L.lashes} t={t} />
          <Brows l={[fx - L.ex, ey - L.er * 1.7 - p.big * 6]} r={[fx + L.ex, ey - L.er * 1.7 - p.big * 6]} w={L.er * 0.6} p={p} color={ink(deep)} sw={Math.max(2.5, r * 0.06)} k={r / 70} />
          <Mouth x={fx} y={ey + er * 1.55} w={Math.max(7, r * 0.2)} p={p} sw={Math.max(2.5, r * 0.055)} />
          <Tears eyes={[[fx - L.ex, ey], [fx + L.ex, ey]]} r={L.er} cry={p.cry} t={t} />
        </g>
      </g>
      <Held at={[aR[2][0] * sx, (aR[2][1] - p.hop) * sy]} node={p.holdR} />
      <Held at={[aL[2][0] * sx, aL[2][1] * sy]} node={p.holdL} />
    </g>
  );
};

// A lighter tint of a hex colour (for drop bellies)
const colorLight = (hex: string, u: number) => {
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  const ch = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * u));
  return `#${ch.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
};

const WALLY_L: DropLook = { r: 68, h: 172, color: P.wally, er: 21, ex: 27, ey: 84, ears: true, arms: 50, stars: true, feetR: 11 };
export const Wally: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const hover = Math.sin(t * 2.3) * 5 * (1 - p.walk);
  return (
    <g transform={`translate(0 ${hover})`}>
      {/* a little sparkle that orbits his tip */}
      <path d={sparkle(Math.cos(t * 1.5) * 50, -186 + Math.sin(t * 1.5) * 8, 7 + Math.sin(t * 5) * 2)} fill="#ffffff" opacity={0.6 + 0.4 * Math.sin(t * 3)} stroke={P.wallyLight} strokeWidth={1.2} />
      <DropBody t={t} p={p} L={WALLY_L} seed={1} />
    </g>
  );
};

const DROPLET_L: DropLook = { r: 44, h: 110, color: C.droplet, er: 15, ex: 17, ey: 54, arms: 30, shine: true, feetR: 7, lashes: true };
export const Droplet: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => <DropBody t={t} p={p} L={DROPLET_L} seed={2} />;

const TINY_L: DropLook = { r: 48, h: 120, color: P.tinyDrop, er: 14, ex: 18, ey: 58, arms: 32, shy: true, feetR: 8 };
export const TinyDrop: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => (
  <g>
    {/* a little curl of hair on his tip: what is left of the Waste Monster */}
    <path d="M0 -118 q-12 -14 2 -22 q10 -4 8 8" stroke={ink(P.tinyDrop)} strokeWidth={4} fill="none" strokeLinecap="round" />
    <DropBody t={t} p={p} L={TINY_L} seed={3} />
  </g>
);

const DROP_COLORS = ["#3fb4ff", "#5fd0ff", "#2fd6c9", "#7fc8ff", "#38a0ff", "#4fe0e0", "#b49cff", "#7ee8b0", "#5ab8ff", "#46c8f0"];
export const Drop: React.FC<{ readonly t: number; readonly p: Pose; readonly color?: string; readonly seed?: number }> = ({ t, p, color, seed = 0 }) => {
  const c = color ?? p.color ?? DROP_COLORS[Math.floor(random(`ld-drop-${seed}`) * DROP_COLORS.length)];
  const L: DropLook = { r: 36, h: 90, color: c, er: 11, ex: 13, ey: 44, arms: 26, feetR: 6, lashes: random(`ld-drop-l-${seed}`) > 0.5 };
  return <DropBody t={t + seed * 0.37} p={{ ...p, color: c }} L={L} seed={seed} />;
};

// ================================================================ MR. DRIP (~760): pear-shaped, enormous ears, giant curly moustache, a name sign
// Twirl: raise the right hand to the moustache (armR ≈ 150, elbowR ≈ 95) — the right curl then spins.
const DRIP_STACHE: Pt = [150, -560]; // the right curl's centre (in his body group)
export const MrDrip: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const face = React.useContext(FaceCtx);
  const c = p.color ?? P.drip;
  const [fl, fr] = feet(p, 96, 26, 30);
  const bob = -Math.abs(Math.sin(p.phase)) * 12 * p.walk + Math.sin(t * 1.8) * 3 + p.crouch * 60 + p.seat * 70;
  const squish = 1 + Math.sin(t * 1.8) * 0.008 + Math.abs(Math.sin(p.phase)) * 0.02 * p.walk;
  const fx = 10;
  const aL = armPts([-186, -420], p.armL + 12, p.elbowL, -1, 110, 100);
  const aR = armPts([186, -420], p.armR + 12, p.elbowR, 1, 110, 100);
  const near = Math.hypot(aR[2][0] - DRIP_STACHE[0], aR[2][1] - DRIP_STACHE[1]);
  const twirl = clamp01(1 - (near - 30) / 60);
  const curlRot = twirl * ((t * 400) % 360);
  const sn = p.sneeze;
  const headDy = (sn < 0.97 ? -sn * 10 : 10) + p.droop * 14;
  const ear = (side: number) => (
    <g key={side} transform={`rotate(${side * (Math.sin(t * 1.6) * 3 + p.droop * 18)} ${side * 140} -600)`}>
      <circle cx={side * 222} cy={-618} r={102} fill={c} {...ol(c)} />
      <circle cx={side * 222} cy={-618} r={64} fill={C.dripEar} {...ol(C.dripEar)} />
    </g>
  );
  const curl = (side: number, rot: number) => (
    <g transform={`translate(${side * 150} -560) rotate(${side * rot})`}>
      <path d={`M${side * -26} 46 C${side * 30} 40 ${side * 34} -6 ${side * 6} -14 C${side * -14} -18 ${side * -18} 8 ${side * 0} 10`} stroke={ink(C.stache)} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d={`M${side * -26} 46 C${side * 30} 40 ${side * 34} -6 ${side * 6} -14 C${side * -14} -18 ${side * -18} 8 ${side * 0} 10`} stroke={C.stache} strokeWidth={17} fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Glow cx={0} cy={-380} r={520} g={p.glow} t={t} />
      {/* short legs, big feet */}
      {[fl, fr].map(([x, y], i) => (
        <g key={i}>
          <Limb pts={[[i ? 88 : -88, -100 + bob], [x, y - 30]]} w={58} color={c} />
          <path d={`M${x - 52} ${y - 8} Q${x - 56} ${y - 54} ${x + 6} ${y - 52} Q${x + 74} ${y - 50} ${x + 78} ${y - 10} Q${x + 78} ${y + 2} ${x + 60} ${y + 2} L${x - 40} ${y + 2} Q${x - 54} ${y + 2} ${x - 52} ${y - 8}Z`} fill={P.dripDark} {...ol(P.dripDark)} />
          <path d={`M${x + 34} ${y - 4} q4 -14 0 -26 M${x + 54} ${y - 4} q4 -12 0 -22`} stroke={ink(P.dripDark)} strokeWidth={2.6} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <g transform={`translate(0 ${bob}) rotate(${p.lean} 0 -100) scale(${1 / squish} ${squish})`}>
        <g transform={`translate(0 ${headDy}) rotate(${p.tilt} 0 -470)`}>
          {ear(-1)}
          {ear(1)}
        </g>
        {/* pear-shaped body */}
        <path
          d="M0 -712 C104 -712 164 -650 168 -560 C172 -480 244 -452 248 -300 C252 -140 152 -48 0 -48 C-152 -48 -252 -140 -248 -300 C-244 -452 -172 -480 -168 -560 C-164 -650 -104 -712 0 -712Z"
          fill={c}
          {...ol(c)}
        />
        <ellipse cx={8} cy={-236} rx={172} ry={150} fill={C.dripBelly} opacity={0.85} />
        <path d="M-120 -650 Q-90 -690 -40 -700" stroke="#ffffff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.45} />
        <path d="M-4 -180 q8 8 0 16" stroke={ink(C.dripBelly)} strokeWidth={4} fill="none" strokeLinecap="round" />
        {/* the name sign on a string round his neck */}
        <g transform={`rotate(${Math.sin(t * 1.6) * 2.5} 0 -470)`}>
          <path d="M-124 -478 L-110 -368 M124 -478 L110 -368" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
          <path d="M-124 -478 L-110 -368 M124 -478 L110 -368" stroke="#c9a46a" strokeWidth={2.5} strokeLinecap="round" />
          <rect x={-140} y={-376} width={280} height={88} rx={16} fill={C.sign} {...ol(C.sign, 3)} transform="rotate(-3 0 -332)" />
<g transform={`scale(${face} 1)`}>
          <text x={2} y={-314} fontFamily={FONT} fontWeight={800} fontSize={54} textAnchor="middle" fill={P.dripDark} stroke="#ffffff" strokeWidth={6} paintOrder="stroke" transform="rotate(-3 0 -332)">
            MR. DRIP
          </text>
          </g>
          <circle cx={-110} cy={-366} r={6} fill="#c9a46a" />
          <circle cx={110} cy={-366} r={6} fill="#c9a46a" />
        </g>
        {/* face */}
        <g transform={`translate(0 ${headDy}) rotate(${p.tilt} 0 -470)`}>
          <ellipse cx={fx - 92} cy={-520} rx={26} ry={16} fill={P.cheek} opacity={0.55 + p.blush * 0.35} />
          <ellipse cx={fx + 98} cy={-520} rx={26} ry={16} fill={P.cheek} opacity={0.55 + p.blush * 0.35} />
          <Eye x={fx - 50} y={-610} r={26 * (1 + p.big * 0.5)} p={p} side={-1} t={t} />
          <Eye x={fx + 56} y={-610} r={26 * (1 + p.big * 0.5)} p={p} side={1} t={t} />
          <Brows l={[fx - 50, -658 - p.big * 12]} r={[fx + 56, -658 - p.big * 12]} w={22} p={p} color={C.stache} sw={9} k={1.4} />
          <Mouth x={fx + 3} y={-500} w={34} p={p} sw={6} />
          {/* giant curly moustache */}
          <g transform={`translate(${fx} 0)`}>
            <path d="M0 -540 C40 -566 100 -566 140 -536 C110 -520 60 -506 0 -514 C-60 -506 -110 -520 -140 -536 C-100 -566 -40 -566 0 -540Z" fill={C.stache} {...ol(C.stache)} />
            <path d="M-100 -546 Q-60 -556 -20 -546 M100 -546 Q60 -556 20 -546" stroke="#5a4a6a" strokeWidth={4} fill="none" strokeLinecap="round" />
            {curl(-1, 0)}
            {curl(1, curlRot)}
          </g>
          <circle cx={fx + 4} cy={-560} r={28} fill="#d87ae6" {...ol("#d87ae6")} />
          <circle cx={fx - 6} cy={-570} r={8} fill="#ffffff" opacity={0.6} />
          <Tears eyes={[[fx - 50, -610], [fx + 56, -610]]} r={26} cry={p.cry} t={t} />
          <Foam x={fx + 3} y={-496} w={34} f={p.foam} t={t} />
        </g>
        {/* arms with big mitts */}
        {[aL, aR].map((a, i) => (
          <g key={i}>
            <Limb pts={a} w={46} color={c} />
            <circle cx={a[2][0]} cy={a[2][1]} r={32} fill={c} {...ol(c)} />
            <ellipse cx={a[2][0] + (i ? 1 : -1) * 6} cy={a[2][1] - 26} rx={13} ry={11} fill={c} {...ol(c)} />
          </g>
        ))}
        <Held at={aR[2]} node={p.holdR} />
        <Held at={aL[2]} node={p.holdL} />
        <Held at={lerp(aL[2], aR[2], 0.5)} node={p.holdBoth} />
        <Drips pts={[[-150, -560], [0, -712], [150, -560]]} w={p.wet} t={t} s={1.8} />
      </g>
    </g>
  );
};

// ================================================================ MONSTER, the Bath Monster (~700): green, furry, rubber-duck hat
// seat 1: sitting (in the tub): his bottom rests at y=0, knees up in front (y≈-120); the scene draws the tub round him.
export const Monster: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const c = P.monster;
  const sit = p.seat > 0.5;
  const [fl, fr] = feet(p, 112, 26, 30);
  const bob = -Math.abs(Math.sin(p.phase)) * 12 * p.walk + Math.sin(t * 1.9) * 3 + p.crouch * 50 + p.seat * 70;
  const fx = 14;
  const aL = armPts([-214, -420], p.armL + 14, p.elbowL, -1, 120, 108);
  const aR = armPts([214, -420], p.armR + 14, p.elbowR, 1, 120, 108);
  const sn = p.sneeze;
  const headDy = (sn < 0.97 ? -sn * 10 : 10) + p.droop * 14;
  const mo = p.sneeze > 0.3 && p.sneeze < 0.97 ? Math.max(p.mouth, 0.6) : p.mouth;
  const sad = p.expr === "sad" || p.expr === "worried";
  const mw = 96;
  const my = -384;
  const mh = (p.expr === "flat" ? 10 : p.expr === "o" ? 46 : 34) + mo * 74;
  const eyeR = 30 * (1 + p.big * 0.5);
  const foot = ([x, y]: Pt, i: number) => (
    <g key={i}>
      <path d={`M${x - 62} ${y - 6} Q${x - 66} ${y - 62} ${x + 6} ${y - 60} Q${x + 80} ${y - 58} ${x + 84} ${y - 10} Q${x + 84} ${y + 2} ${x + 66} ${y + 2} L${x - 50} ${y + 2} Q${x - 64} ${y + 2} ${x - 62} ${y - 6}Z`} fill={P.monsterDark} {...ol(P.monsterDark)} />
      {[34, 56, 76].map((dx, k) => (
        <path key={k} d={`M${x + dx - 6} ${y - 8} q8 -6 14 2 q-6 6 -14 -2Z`} fill={C.horn} {...ol(C.horn, 1.4)} />
      ))}
    </g>
  );
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Glow cx={0} cy={-360} r={480} g={p.glow} t={t} />
      {!sit &&
        [fl, fr].map(([x, y], i) => (
          <g key={i}>
            <Limb pts={[[i ? 100 : -100, -110 + bob], [x, y - 34]]} w={74} color={c} />
            {foot([x, y], i)}
          </g>
        ))}
      <g transform={`translate(0 ${bob}) rotate(${p.lean} 0 -100)`}>
        {/* furry round body */}
        <path d={furPath(0, -344, 236, 266, 34, 0.07, t)} fill={c} {...ol(c)} />
        <path d={furPath(4, -250, 152, 150, 22, 0.06)} fill={C.monBelly} {...ol(C.monBelly)} />
        <path d="M-150 -540 q16 -10 30 0 M120 -560 q16 -10 30 0 M-190 -330 q14 -8 26 2 M170 -300 q14 -8 26 2" stroke={P.monsterDark} strokeWidth={4} fill="none" strokeLinecap="round" />
        <g transform={`translate(0 ${headDy}) rotate(${p.tilt} 0 -420)`}>
          {/* little horns poking out under the duck hat */}
          {[-1, 1].map((s) => (
            <path key={s} d={`M${s * 112} -548 Q${s * 128} -604 ${s * 150} -620 Q${s * 150} -578 ${s * 140} -540Z`} fill={C.horn} {...ol(C.horn)} />
          ))}
          {/* rubber-duck hat */}
          <g transform={`rotate(${Math.sin(t * 2) * 2.5} 0 -590)`}>
            <path d="M-106 -596 Q-130 -630 -112 -660 Q-100 -628 -76 -626Z" fill={P.duck} {...ol(P.duck)} />
            <ellipse cx={-4} cy={-606} rx={104} ry={44} fill={P.duck} {...ol(P.duck)} />
            <path d="M-60 -606 Q-20 -580 30 -604" stroke={ink(P.duck)} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            <circle cx={34} cy={-664} r={48} fill={P.duck} {...ol(P.duck)} />
            <path d="M70 -670 Q110 -676 118 -658 Q104 -644 74 -648Z" fill={C.bill} {...ol(C.bill)} />
            <path d="M74 -656 Q98 -654 112 -656" stroke={ink(C.bill)} strokeWidth={2.4} fill="none" />
            <circle cx={50} cy={-678} r={7} fill={FEAT} />
            <circle cx={48} cy={-680} r={2.4} fill="#ffffff" />
            <ellipse cx={38} cy={-650} rx={10} ry={6} fill="#ffa07a" opacity={0.7} />
            <path d="M14 -706 q6 -16 14 -4" stroke={P.duck} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d="M-30 -630 Q0 -640 20 -628" stroke="#ffffff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
          </g>
          {/* face */}
          <ellipse cx={fx - 104} cy={-412} rx={26} ry={15} fill={P.cheek} opacity={0.5 + p.blush * 0.4} />
          <ellipse cx={fx + 110} cy={-412} rx={26} ry={15} fill={P.cheek} opacity={0.5 + p.blush * 0.4} />
          <Eye x={fx - 62} y={-482} r={eyeR} p={p} side={-1} t={t} iris="#3a6a2a" />
          <Eye x={fx + 66} y={-482} r={eyeR} p={p} side={1} t={t} iris="#3a6a2a" />
          <Brows l={[fx - 62, -534 - p.big * 12]} r={[fx + 66, -534 - p.big * 12]} w={24} p={p} color={P.monsterDark} sw={12} k={1.3} />
          <ellipse cx={fx + 2} cy={-428} rx={22} ry={13} fill={P.monsterDark} {...ol(P.monsterDark)} />
          <circle cx={fx - 6} cy={-432} r={4} fill="#ffffff" opacity={0.6} />
          {/* big friendly grin with two buck teeth */}
          <path
            d={
              sad
                ? `M${fx - mw * 0.8} ${my + mh * 0.6} Q${fx} ${my - mh * 0.5} ${fx + mw * 0.8} ${my + mh * 0.6} Q${fx} ${my + mh * 0.9} ${fx - mw * 0.8} ${my + mh * 0.6}Z`
                : `M${fx - mw} ${my - 14} Q${fx} ${my - 2} ${fx + mw} ${my - 14} Q${fx + mw * 0.7} ${my + mh} ${fx} ${my + mh} Q${fx - mw * 0.7} ${my + mh} ${fx - mw} ${my - 14}Z`
            }
            fill={P.mouth}
            {...ol(P.mouth)}
          />
          {!sad && mh > 40 && <ellipse cx={fx + 4} cy={my + mh * 0.78} rx={44} ry={mh * 0.22} fill={P.tongue} />}
          <path d={sad ? `M${fx - 22} ${my - mh * 0.02} L${fx - 2} ${my - mh * 0.05} L${fx - 2} ${my + 18} Q${fx - 12} ${my + 22} ${fx - 22} ${my + 18}Z M${fx + 2} ${my - mh * 0.05} L${fx + 22} ${my - mh * 0.02} L${fx + 22} ${my + 18} Q${fx + 12} ${my + 22} ${fx + 2} ${my + 18}Z` : `M${fx - 24} ${my - 8} L${fx - 2} ${my - 6} L${fx - 2} ${my + 22} Q${fx - 13} ${my + 27} ${fx - 24} ${my + 22}Z M${fx + 2} ${my - 6} L${fx + 24} ${my - 8} L${fx + 24} ${my + 22} Q${fx + 13} ${my + 27} ${fx + 2} ${my + 22}Z`} fill="#ffffff" {...ol("#ffffff", 1.6)} />
          <Foam x={fx} y={my + 10} w={60} f={p.foam} t={t} />
          <Tears eyes={[[fx - 62, -482], [fx + 66, -482]]} r={30} cry={p.cry} t={t} />
        </g>
        {/* sitting: knees up in front */}
        {sit &&
          [-1, 1].map((s) => (
            <g key={s}>
              <path d={furPath(s * 128, -112, 66, 58, 14, 0.08)} fill={c} {...ol(c)} />
              {[-18, 4, 26].map((dx, k) => (
                <path key={k} d={`M${s * 128 + dx - 6} -168 q8 -8 14 0 q-6 6 -14 0Z`} fill={C.horn} {...ol(C.horn, 1.4)} />
              ))}
            </g>
          ))}
        {/* furry arms + big mitts */}
        {[aL, aR].map((a, i) => (
          <g key={i}>
            <Limb pts={a} w={62} color={c} />
            <path d={furPath(a[1][0], a[1][1], 34, 32, 10, 0.12)} fill={c} />
            <path d={furPath(a[2][0], a[2][1], 42, 40, 12, 0.1)} fill={c} {...ol(c)} />
            {[-22, 0, 22].map((dx, k) => (
              <circle key={k} cx={a[2][0] + dx} cy={a[2][1] + 34} r={12} fill={c} {...ol(c)} />
            ))}
          </g>
        ))}
        <Held at={aR[2]} node={p.holdR} />
        <Held at={aL[2]} node={p.holdL} />
        <Held at={lerp(aL[2], aR[2], 0.5)} node={p.holdBoth} />
        <Drips pts={[[-200, -440], [-120, -580], [140, -580], [210, -440]]} w={p.wet} t={t} s={1.6} />
      </g>
    </g>
  );
};

// ================================================================ WASTE MONSTER (~1100): a soft grey-purple blob covered in leaky buckets
const BUCKETS: { at: Pt; rot: number; c: string }[] = [
  { at: [-250, -400], rot: -24, c: P.bucket },
  { at: [236, -300], rot: 28, c: "#ffb02e" },
  { at: [-110, -180], rot: -8, c: "#3fa9ff" },
  { at: [300, -700], rot: 38, c: "#5ad46a" },
  { at: [-320, -760], rot: -34, c: "#ff6fb1" },
  { at: [60, -1050], rot: 8, c: "#b47cff" },
  { at: [140, -170], rot: 14, c: "#ffd23f" },
];
const LeakyBucket: React.FC<{ readonly c: string; readonly t: number; readonly seed: number }> = ({ c, t, seed }) => (
  <g>
    <path d="M-58 -120 L58 -120 L46 0 Q0 10 -46 0Z" fill={c} {...ol(c, 3)} />
    <ellipse cx={0} cy={-120} rx={58} ry={14} fill={ink(c)} {...ol(c, 3)} />
    <path d="M-52 -84 Q0 -74 52 -84" stroke={ink(c)} strokeWidth={4} fill="none" />
    <path d="M-56 -120 Q-70 -186 0 -190 Q70 -186 56 -120" stroke={P.metalDark} strokeWidth={6} fill="none" />
    {/* crack + dent */}
    <path d="M10 -60 L22 -44 L12 -30 L26 -14" stroke={ink(c)} strokeWidth={4} fill="none" strokeLinejoin="round" />
    <path d="M-34 -50 q12 8 4 22" stroke="#ffffff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
    <path d="M-40 -110 L-36 -20" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.35} />
    <circle cx={24 + Math.sin(t * 2 + seed) * 0.5} cy={-12} r={5} fill={P.waterDeep} />
  </g>
);
export const WasteMonster: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const c = P.waste;
  const [fl, fr] = feet(p, 200, 30, 34);
  const s = Math.max(-1, Math.min(1, p.squash));
  const bob = -Math.abs(Math.sin(p.phase)) * 16 * p.walk + p.crouch * 60;
  const breathe = 1 + Math.sin(t * 1.5) * 0.012;
  // the wobbly blob outline
  const pts: Pt[] = [];
  const N = 28;
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const k = 1 + 0.025 * Math.sin(3 * a + t * 1.8) + 0.018 * Math.sin(5 * a - t * 2.6);
    let x = Math.cos(a) * 430 * k * (1 - s * 0.12);
    let y = -520 + Math.sin(a) * 540 * k * breathe * (1 + s * 0.12);
    if (y > -14) {
      y = -14 + Math.sin(a) * 8;
      x *= 1.04;
    }
    pts.push([x, y]);
  }
  const top = -520 - 540 * breathe * (1 + s * 0.12);
  const fx = 20;
  const sn = p.sneeze;
  const headDy = (sn < 0.97 ? -sn * 16 : 16) + p.droop * 24;
  const aL = armPts([-390, -560], p.armL + 12, p.elbowL, -1, 220, 200);
  const aR = armPts([390, -560], p.armR + 12, p.elbowR, 1, 220, 200);
  const mw = 190;
  const my = -630;
  const sad = p.expr === "sad" || p.expr === "worried";
  const mh = (p.expr === "flat" ? 16 : p.expr === "o" ? 80 : 50) + p.mouth * 140;
  const NB = BUCKETS.length;
  const k = clamp01(p.buckets) * NB;
  const googly = (x: number, y: number, R: number, i: number) => {
    const jx = Math.sin(t * 9 + i * 2) * 5;
    const jy = Math.cos(t * 7 + i) * 4;
    const pr = R * 0.42 * (1 - p.wide * 0.15);
    if (p.happy) return <path key={i} d={`M${x - R * 0.8} ${y + R * 0.2} Q${x} ${y - R} ${x + R * 0.8} ${y + R * 0.2}`} stroke={FEAT} strokeWidth={14} fill="none" strokeLinecap="round" />;
    const open = p.sneeze > 0.55 ? 0.1 : p.open;
    return (
      <g key={i}>
        <circle cx={x} cy={y} r={R * (1 + p.big * 0.3)} fill="#ffffff" {...ol("#ffffff", 3.5)} />
        {open > 0.2 ? (
          <>
            <circle cx={x + p.look[0] * R * 0.4 + jx} cy={y + R * 0.3 + p.look[1] * R * 0.25 + jy} r={pr} fill={C.pupil} />
            <circle cx={x + p.look[0] * R * 0.4 + jx - pr * 0.35} cy={y + R * 0.3 + jy - pr * 0.35} r={pr * 0.3} fill="#ffffff" />
          </>
        ) : (
          <path d={`M${x - R} ${y} Q${x} ${y + R * 0.4} ${x + R} ${y}`} stroke={FEAT} strokeWidth={10} fill="none" strokeLinecap="round" />
        )}
      </g>
    );
  };
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Glow cx={0} cy={-540} r={760} g={p.glow} t={t} color="#e4d4ff" />
      {/* stubby feet peeking out */}
      {[fl, fr].map(([x, y], i) => (
        <ellipse key={i} cx={x + 20} cy={y - 34} rx={120} ry={46} fill={P.wasteDark} {...ol(P.wasteDark)} />
      ))}
      <g transform={`translate(0 ${bob}) rotate(${p.lean} 0 -100)`}>
        <path d={smooth(pts)} fill={c} {...ol(c, 3.5)} />
        <ellipse cx={20} cy={-360} rx={290} ry={300} fill={C.wasteBelly} opacity={0.7} />
        <path d={`M-300 ${top + 300} Q-250 ${top + 140} -120 ${top + 70}`} stroke="#ffffff" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.3} />
        {[
          [-200, -300, 30],
          [180, -500, 22],
          [-60, -440, 18],
          [260, -880, 16],
        ].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={P.wasteDark} opacity={0.35} />
        ))}
        {/* face */}
        <g transform={`translate(0 ${headDy}) rotate(${p.tilt} 0 -700)`}>
          <ellipse cx={fx - 230} cy={-690} rx={48} ry={26} fill="#ff9ac0" opacity={0.5 + p.blush * 0.4} />
          <ellipse cx={fx + 240} cy={-690} rx={48} ry={26} fill="#ff9ac0" opacity={0.5 + p.blush * 0.4} />
          {googly(fx - 124, -846, 80, 0)}
          {googly(fx + 124, -834, 70, 1)}
          <Brows l={[fx - 124, -950 - p.big * 20]} r={[fx + 124, -930 - p.big * 20]} w={50} p={p} color={P.wasteDark} sw={20} k={2.2} />
          <path
            d={
              sad
                ? `M${fx - mw * 0.8} ${my + mh * 0.6} Q${fx} ${my - mh * 0.5} ${fx + mw * 0.8} ${my + mh * 0.6} Q${fx} ${my + mh * 0.9} ${fx - mw * 0.8} ${my + mh * 0.6}Z`
                : `M${fx - mw} ${my - 20} Q${fx} ${my} ${fx + mw} ${my - 20} Q${fx + mw * 0.7} ${my + mh} ${fx} ${my + mh} Q${fx - mw * 0.7} ${my + mh} ${fx - mw} ${my - 20}Z`
            }
            fill={P.mouth}
            {...ol(P.mouth, 3)}
          />
          {!sad && mh > 60 && <ellipse cx={fx + 10} cy={my + mh * 0.8} rx={90} ry={mh * 0.2} fill={P.tongue} />}
          {!sad &&
            [-96, -40, 60].map((dx, i) => <rect key={i} x={fx + dx} y={my - 14 + (i === 1 ? 2 : 0)} width={40} height={34} rx={8} fill="#ffffff" {...ol("#ffffff", 2)} />)}
          <Tears eyes={[[fx - 124, -846], [fx + 124, -834]]} r={60} cry={p.cry} t={t} />
        </g>
        {/* leaky buckets stuck all over him; buckets 1 → 0 pops them off one by one */}
        {BUCKETS.map((b, i) => {
          const u = clamp01(i + 1 - k);
          if (u >= 1) return null;
          const dir = Math.sign(b.at[0]) || 1;
          const ox = dir * 340 * u;
          const oy = -260 * u + 420 * u * u;
          const rot = b.rot + dir * 420 * u;
          const hole: Pt = [b.at[0] + 24 * Math.cos(rad(b.rot)) + 12 * Math.sin(rad(b.rot)), b.at[1] - 12 * Math.cos(rad(b.rot)) + 24 * Math.sin(rad(b.rot))];
          const len = 110 + Math.sin(t * 3 + i) * 10;
          return (
            <g key={i} opacity={1 - u * u}>
              {u === 0 && (
                <g>
                  <path d={`M${hole[0]} ${hole[1]} q${8 + Math.sin(t * 6 + i) * 4} ${len * 0.5} ${2} ${len}`} stroke={P.waterLight} strokeWidth={9} fill="none" strokeLinecap="round" {...{ opacity: 0.95 }} />
                  {[0, 0.5].map((o) => {
                    const v = (t * 1.6 + o + i * 0.3) % 1;
                    return <path key={o} d={dropPath(7, 18)} transform={`translate(${hole[0] + 2} ${hole[1] + len + v * 120})`} fill={P.waterLight} {...ol(P.waterLight, 1.4)} opacity={1 - v} />;
                  })}
                </g>
              )}
              <g transform={`translate(${b.at[0] + ox} ${b.at[1] + oy}) rotate(${rot}) scale(${1 - u * 0.3})`}>
                <LeakyBucket c={b.c} t={t} seed={i} />
              </g>
              {u > 0 && u < 0.4 && <path d={sparkle(b.at[0], b.at[1] - 60, 70 * (1 - u / 0.4))} fill="#ffffff" stroke={P.gold} strokeWidth={3} />}
            </g>
          );
        })}
        {/* enormous hands */}
        {[aL, aR].map((a, i) => {
          const side = i ? 1 : -1;
          return (
            <g key={i}>
              <Limb pts={a} w={116} color={c} />
              <circle cx={a[2][0]} cy={a[2][1]} r={104} fill={c} {...ol(c, 3.5)} />
              {[-60, -20, 20, 60].map((dx, kk) => (
                <ellipse key={kk} cx={a[2][0] + dx} cy={a[2][1] + 92} rx={28} ry={36} fill={c} {...ol(c, 3)} />
              ))}
              <ellipse cx={a[2][0] - side * 96} cy={a[2][1] - 30} rx={30} ry={42} fill={c} {...ol(c, 3)} transform={`rotate(${side * 30} ${a[2][0] - side * 96} ${a[2][1] - 30})`} />
              <path d={`M${a[2][0] - 40} ${a[2][1] - 40} q30 -24 70 -10`} stroke="#ffffff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.3} />
            </g>
          );
        })}
        <Held at={aR[2]} node={p.holdR} />
        <Held at={aL[2]} node={p.holdL} />
        <Held at={lerp(aL[2], aR[2], 0.5)} node={p.holdBoth} />
      </g>
    </g>
  );
};

// ================================================================ FLOWER (~262): petals = color, a face in the middle, two leaf arms
// droop 0..1 wilts the head over to +x; sneeze scrunches + tips back, at 1 the head snaps forward, petals shake, droplets spray.
export const Flower: React.FC<{ readonly t: number; readonly p: Pose }> = ({ t, p }) => {
  const pc = p.color ?? "#ff6fb1";
  const d = clamp01(p.droop);
  const sn = p.sneeze;
  const snap = sn >= 0.97;
  const sway = Math.sin(t * 1.8) * 3 * (1 - d);
  const hx = 70 * d + (snap ? 12 : -8 * sn) + sway;
  const hy = -192 + 96 * d + (snap ? 6 : -6 * sn);
  const rot = 75 * d + (snap ? 20 : -22 * sn) + p.tilt + sway * 0.6;
  const ctrl: Pt = [6 + 14 * d, -150 - 50 * d];
  const base: Pt = [hx - Math.sin(rad(rot)) * 34, hy + Math.cos(rad(rot)) * 34];
  const at = (u: number): Pt => [(1 - u) ** 2 * 0 + 2 * (1 - u) * u * ctrl[0] + u * u * base[0], (1 - u) ** 2 * 0 + 2 * (1 - u) * u * ctrl[1] + u * u * base[1]];
  const leafAt = at(0.42);
  const shake = snap ? Math.sin(t * 55) * 10 : 0;
  const leaf = (side: number, arm: number) => {
    const a = arm + 48 + Math.sin(t * 2 + side) * 4 - d * 30;
    const dir: Pt = [side * Math.sin(rad(a)), Math.cos(rad(a))];
    const ang = (Math.atan2(dir[1], dir[0]) * 180) / Math.PI;
    return {
      tip: [leafAt[0] + dir[0] * 74, leafAt[1] + dir[1] * 74] as Pt,
      node: (
        <g key={side} transform={`translate(${leafAt[0]} ${leafAt[1]}) rotate(${ang})`}>
          <path d="M0 0 Q30 -26 76 0 Q30 26 0 0Z" fill={C.leaf} {...ol(C.leaf)} />
          <path d="M4 0 Q36 -2 66 0" stroke={ink(C.leaf)} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        </g>
      ),
    };
  };
  const lL = leaf(-1, p.armL);
  const lR = leaf(1, p.armR);
  const fp: Pose = { ...p, look: p.look };
  return (
    <g transform={`translate(0 ${-p.hop})`}>
      <Glow cx={0} cy={-170} r={220} g={p.glow} t={t} />
      <path d="M-26 0 Q-20 -18 -10 -4 Q-4 -24 4 -4 Q12 -22 18 -2 Q24 -14 28 0Z" fill={P.grassDark} {...ol(P.grassDark)} />
      <path d={`M0 0 Q${ctrl[0]} ${ctrl[1]} ${base[0]} ${base[1]}`} stroke={ink(C.stem)} strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d={`M0 0 Q${ctrl[0]} ${ctrl[1]} ${base[0]} ${base[1]}`} stroke={C.stem} strokeWidth={11} fill="none" strokeLinecap="round" />
      {lL.node}
      {lR.node}
      <g transform={`translate(${hx} ${hy}) rotate(${rot})`}>
        <g transform={`rotate(${shake})`}>
          {new Array(9).fill(0).map((_, i) => {
            const a = (i / 9) * 360 + Math.sin(t * 2 + i) * 2;
            return <ellipse key={i} cx={0} cy={-58} rx={24} ry={33} fill={pc} {...ol(pc)} transform={`rotate(${a})`} />;
          })}
          {new Array(9).fill(0).map((_, i) => (
            <ellipse key={`h${i}`} cx={0} cy={-66} rx={8} ry={14} fill={colorLight(pc, 0.45)} opacity={0.8} transform={`rotate(${(i / 9) * 360})`} />
          ))}
        </g>
        <circle r={44} fill={C.flowerFace} {...ol(C.flowerFace)} />
        <ellipse cx={-22} cy={14} rx={9} ry={6} fill={P.cheek} opacity={0.55 + p.blush * 0.35} />
        <ellipse cx={28} cy={14} rx={9} ry={6} fill={P.cheek} opacity={0.55 + p.blush * 0.35} />
        <Eye x={-12} y={-6} r={10 * (1 + p.big * 0.4)} p={fp} side={-1} iris="#5a3420" lash t={t} />
        <Eye x={18} y={-6} r={10 * (1 + p.big * 0.4)} p={fp} side={1} iris="#5a3420" lash t={t} />
        <Brows l={[-12, -24]} r={[18, -24]} w={7} p={p} sw={3} k={0.6} />
        <Mouth x={4} y={14} w={10} p={p} sw={3} />
        <Tears eyes={[[-12, -6], [18, -6]]} r={10} cry={p.cry} t={t} />
      </g>
      {/* ACHOO! a spray of droplets */}
      {snap &&
        new Array(12).fill(0).map((_, i) => {
          const u = (t * 2.2 + i * 0.083) % 1;
          const a = rad(-40 + (i * 80) / 11);
          const dd = 50 + u * 170;
          return <path key={i} d={dropPath(5, 13)} transform={`translate(${hx + Math.cos(a) * dd} ${hy + Math.sin(a) * dd + u * u * 40}) rotate(${-90 + (a * 180) / Math.PI})`} fill={P.waterLight} {...ol(P.waterLight, 1.2)} opacity={1 - u} />;
        })}
      <Held at={lR.tip} node={p.holdR} />
      <Held at={lL.tip} node={p.holdL} />
    </g>
  );
};

// ================================================================ the cast by name
export const CHARS: Record<Name, React.FC<{ readonly t: number; readonly p: Pose }>> = {
  MAX: Max,
  EMMA: Emma,
  MOM: Mom,
  DAD: Dad,
  WALLY: Wally,
  LADY: Lady,
  GRANDPA: Grandpa,
  BOY: Boy,
  GIRL: Girl,
  DROPLET: Droplet,
  "MR DRIP": MrDrip,
  MONSTER: Monster,
  FLOWER: Flower,
  "WASTE MONSTER": WasteMonster,
  "TINY DROP": TinyDrop,
};

// Height of the eyes above the feet at scale 1 (gaze, name tags)
export const HEAD: Record<Name, number> = {
  MAX: 332,
  EMMA: 294,
  MOM: 510,
  DAD: 538,
  WALLY: 84,
  LADY: 474,
  GRANDPA: 470,
  BOY: 250,
  GIRL: 278,
  DROPLET: 54,
  "MR DRIP": 610,
  MONSTER: 482,
  FLOWER: 198,
  "WASTE MONSTER": 840,
  "TINY DROP": 58,
};
// Top of the head at scale 1 (thought bubbles, word balloons)
export const TOP: Record<Name, number> = {
  MAX: 490,
  EMMA: 396,
  MOM: 658,
  DAD: 648,
  WALLY: 190,
  LADY: 664,
  GRANDPA: 572,
  BOY: 362,
  GIRL: 418,
  DROPLET: 112,
  "MR DRIP": 720,
  MONSTER: 716,
  FLOWER: 284,
  "WASTE MONSTER": 1250,
  "TINY DROP": 142,
};
// Ground-shadow half-width at scale 1 (0 = floats)
export const SHADOW: Record<Name, number> = {
  MAX: 70,
  EMMA: 64,
  MOM: 80,
  DAD: 86,
  WALLY: 0,
  LADY: 82,
  GRANDPA: 82,
  BOY: 56,
  GIRL: 60,
  DROPLET: 0,
  "MR DRIP": 200,
  MONSTER: 220,
  FLOWER: 34,
  "WASTE MONSTER": 440,
  "TINY DROP": 34,
};
