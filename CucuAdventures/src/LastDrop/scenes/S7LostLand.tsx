import React from "react";
import { important } from "../../GoldenGoose/hide";
import { BASE, Drop, Pose } from "../cast";
import { Cue, c, each } from "../cues";
import { GATE, JOURNEY_Y, Journey, KBucket, LostLand } from "../kingdom";
import { Burst, Hearts, NameTag, Ripple, Sparkles, SpeechBurst, Splash, WaterDrop, Word } from "../props";
import { ActorView, Actors, Cam, Opts, camAt, drift, stage, walker } from "../stage";
import { Pt, blink, bump, ease, hold, mix, pop, ramp, track } from "../theme";
import { L, Name, S, W } from "../timing";
import { SceneProps } from "./types";

// 7. The Land of Lost Drops — the walk across the water kingdom (river stepping stones, the ice mountain, the drop-leaf trees),
// the gate creaks open, the sad drops (under rocks, in broken buckets, in puddles, crying), the Droplet runs to Emma,
// the machine, Mr. Drip ("He looks silly" / "I heard that!", the moustache twirl), the evil / hungry / buckets gag,
// the mountain of buckets and "I LOVE BUCKETS!".

// ---------------------------------------------------------------- shared with scene 8
export const FEET = 975; // kids' feet in the Land of Lost Drops
export const KID_S = 0.55; // Max ≈ 270 px, Emma ≈ 218 px
export const WALLY_S = 0.62;
export const WALLY_Y = FEET - 85; // Wally hovers: his bottom
export const DRIP_S = 0.85; // Mr. Drip ≈ 610 px
export const DROPLET_S = 0.6;
export const POS2 = { WALLY: 780, EMMA: 980, MAX: 1130 } as const; // the kids' spot facing Mr. Drip
export const DRIP_X = 1720;

export interface CD {
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly seed: number;
  readonly face?: number;
  readonly at?: number;
}
// A little sad crowd drop (cast Drop) at (x, y), feet at its origin
export const CrowdDrop: React.FC<{ readonly d: CD; readonly t: number; readonly k?: number; readonly dy?: number; readonly p?: Partial<Pose> }> = ({ d, t, k = 1, dy = 0, p }) => {
  const sc = d.s * k;
  if (sc <= 0.01) return null;
  const pose: Pose = { ...BASE, open: blink(t, d.seed + 20), expr: "sad", slant: 0.9, droop: 0.3, look: [Math.sin(t * 0.7 + d.seed) * 0.5, 0.15], ...p };
  return (
    <g transform={`translate(${d.x} ${(d.y + dy).toFixed(1)}) scale(${(sc * (d.face ?? 1)).toFixed(3)} ${sc.toFixed(3)})`}>
      <Drop t={t} p={pose} seed={d.seed} />
    </g>
  );
};

// A broken bucket with a drop trapped inside (only its eyes and tip peek over the rim). Origin = bucket bottom centre.
const TrappedArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly c: string; readonly seed: number; readonly t: number; readonly push?: number }> = ({ x, y, s, c, seed, t, push = 0 }) => (
  <g>
    <CrowdDrop d={{ x: x + 6, y: y - 64 * s - Math.abs(Math.sin(t * 2.4 + seed)) * 10 * push, s: 0.62 * s, seed }} t={t} p={{ wide: 0.3, armL: 150, armR: 150, elbowL: 20, elbowR: 20, look: [Math.sin(t * 1.3 + seed) * 0.6, -0.2] }} />
    <KBucket c={c} s={s} broken x={x} y={y} rot={Math.sin(t * 2.4 + seed) * 2 * push} />
  </g>
);
const Trapped = important(TrappedArt);

// A plain bucket for the "big, small, red, spotty" list (pops in), with its label
const ListBucketArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly c: string; readonly spots?: boolean; readonly t: number }> = ({ x, y, s, c, spots, t }) =>
  s <= 0.01 ? null : <KBucket c={c} s={s} spots={spots} x={x} y={y} rot={Math.sin(t * 3 + x) * 3} />;
const ListBucket = important(ListBucketArt);

// ================================================================ the journey (Journey set)
const J = {
  start: S(7).start,
  river: W(110, "crossed"),
  ice: W(110, "climbed"),
  drops: W(110, "drops"),
  gate: L(111, "NARRATOR").start,
  giant: W(111, "giant"),
  above: W(111, "Above"),
  land: W(111, "Land"),
  opens: W(112, "slowly"),
  creak: W(112, "Creeeeak"),
  inside: L(113, "NARRATOR").start,
};
const LEG2 = J.ice - 0.08;
const LEG3 = W(110, "and", 1) - 0.12;
const LEG4 = J.gate - 0.12;
const JK = 0.46; // kids in the wide journey shots
const JW = 0.55;
const LEGS: [number, number][][] = [
  [
    [J.start, 300],
    [J.river, 760],
    [J.river + 1.35, 1300],
    [LEG2, 1420],
  ],
  [
    [LEG2, 2110],
    [LEG3, 2800],
  ],
  [
    [LEG3, 3230],
    [LEG4, 4230],
  ],
  [
    [LEG4, 4480],
    [J.giant + 0.3, 4990],
    [J.creak + 0.35, 4990],
    [J.inside, 5120],
  ],
];
const SIGN_AT: Pt = [GATE.sign[0], GATE.sign[1]];
const PLIP = J.drops + 0.05; // a drop-leaf lands on Max's head

const JourneyShot: React.FC<SceneProps> = ({ t }) => {
  const leg = t < LEG2 ? 0 : t < LEG3 ? 1 : t < LEG4 ? 2 : 3;
  const wk = (off: number) => walker(t, LEGS[leg].map(([a, b]) => [a, b + off] as [number, number]), 24);
  const m = wk(0);
  const e = wk(-120);
  const wl = wk(165);
  const stones = (x: number) => (leg === 0 && x > 835 && x < 1290 ? Math.abs(Math.sin(((x - 835) / 117) * Math.PI)) * 34 : 0);
  const slope = (x: number) => (JOURNEY_Y(x + 5) - JOURNEY_Y(x - 5)) / 10;
  const sliding = (x: number) => leg === 1 && x > 2520 && x < 2850;
  const lookSign = t > J.above - 0.2 && t < J.opens + 0.3;
  const gasp = hold(t, J.creak - 0.15, J.creak + 0.1, J.creak + 0.9, J.creak + 1.2);
  const plipHit = bump(t, PLIP, PLIP + 0.35);
  const kid = (x: number, w: { walk: number; phase: number }, extra: Opts): Opts => {
    const sl = sliding(x);
    return {
      s: JK,
      face: 1,
      walk: sl ? 0.15 : w.walk,
      phase: w.phase,
      hop: stones(x),
      lean: sl ? -8 : Math.max(-12, Math.min(12, -slope(x) * 30)),
      armL: sl ? 75 : undefined,
      armR: sl ? 75 : undefined,
      expr: sl ? "grin" : gasp > 0.3 ? "o" : undefined,
      happy: sl && Math.sin(t * 6) > 0 ? true : undefined,
      wide: gasp > 0.3 ? 0.9 : undefined,
      lookAt: lookSign ? { at: SIGN_AT } : undefined,
      ...extra,
    };
  };
  const list: [Name, number, number, Opts][] = [
    ["EMMA", e.x, JOURNEY_Y(e.x), kid(e.x, e, {})],
    [
      "MAX",
      m.x,
      JOURNEY_Y(m.x),
      kid(m.x, m, {
        hop: stones(m.x) + plipHit * 26,
        wide: plipHit > 0.1 ? 1 : gasp > 0.3 ? 0.9 : undefined,
        expr: plipHit > 0.1 ? "o" : undefined,
      }),
    ],
    [
      "WALLY",
      wl.x,
      JOURNEY_Y(wl.x) - 70 - (leg === 0 && wl.x > 830 && wl.x < 1290 ? 20 : 0),
      {
        s: JW,
        face: 1,
        lean: Math.max(-12, Math.min(12, -slope(wl.x) * 30)),
        // he leads the way, beckoning
        armR: t < J.river ? 100 + Math.sin(t * 5) * 20 : undefined,
        elbowR: t < J.river ? 30 : undefined,
        lookAt: lookSign ? { at: SIGN_AT } : t < J.river ? "MAX" : undefined,
        wide: gasp > 0.3 ? 0.8 : undefined,
      },
    ],
  ];
  const cast = stage(t, list);
  let cam: Cam;
  if (leg === 0) cam = { x: m.x + 90, y: 650, z: mix(1.18, 1.3, ease(ramp(t, J.start, J.river))) };
  else if (leg === 1) cam = { x: mix(2380, 2560, ramp(t, LEG2, LEG3)), y: 590, z: 1.1 };
  else if (leg === 2) cam = { x: m.x + 100, y: 600, z: 1.2 };
  else
    cam = camAt(t, [
      [LEG4, { x: 4700, y: 600, z: 1.2 }],
      [J.giant + 0.3, { x: 5050, y: 580, z: 1.12 }],
      [J.above - 0.1, { x: 5080, y: 580, z: 1.12 }],
      [J.above + 1.0, { x: 5200, y: 480, z: 1.0 }],
      [J.opens - 0.1, { x: 5200, y: 490, z: 1.0 }],
      [J.creak + 0.5, { x: 5200, y: 560, z: 1.08 }],
      [J.inside, { x: 5220, y: 570, z: 1.12 }],
    ]);
  const headY = JOURNEY_Y(m.x) - 490 * JK + 8;
  const fallU = ramp(t, PLIP - 0.5, PLIP);
  return (
    <Journey
      t={t}
      cam={drift(cam, t, 0.6)}
      gate={ramp(t, J.opens - 0.1, J.creak + 0.6)}
      front={
        <g>
          <Actors list={cast} t={t} />
          {/* splashes on the stepping stones */}
          {leg === 0 &&
            [0.2, 0.55, 0.9, 1.2].map((d, i) => <Splash key={i} x={[880, 990, 1110, 1230][i]} y={915} t={t} at={J.river + d} s={0.5} color="#7fdcff" />)}
          {/* sparkles on the ice */}
          {leg === 1 && <Sparkles x={m.x} y={JOURNEY_Y(m.x) - 60} t={t} r={140} n={6} color="#ffffff" />}
          {/* a drop-leaf falls on Max's head: plip! */}
          {leg === 2 && fallU > 0 && fallU < 1 && <WaterDrop x={m.x + 6} y={mix(420, headY, fallU * fallU)} r={13} color="#3fe6d6" />}
          {leg === 2 && <Splash x={m.x + 6} y={headY} t={t} at={PLIP} s={0.4} color="#3fe6d6" />}
          {leg === 2 && <Word x={m.x + 150} y={headY - 30} s={hold(t, PLIP, PLIP + 0.2, PLIP + 0.75, PLIP + 0.95)} text="plip!" size={58} color="#7fe8ff" />}
          {leg === 3 && <Burst x={GATE.sign[0]} y={GATE.sign[1]} t={t} at={J.land} s={1.6} />}
          {leg === 3 && <Sparkles x={GATE.sign[0]} y={GATE.sign[1]} t={t} r={330} n={10} on={hold(t, J.land - 0.2, J.land + 0.3, J.opens, J.opens + 0.4)} />}
          {leg === 3 && <Word x={4660} y={430} s={hold(t, J.creak - 0.05, J.creak + 0.25, J.inside - 0.2, J.inside)} text="CREEEAK!" size={76} color="#ffb84d" rot={-10} t={t} />}
        </g>
      }
    />
  );
};

// ================================================================ the Land of Lost Drops
const IN = L(113, "NARRATOR").start;
const MILLIONS = W(113, "millions");
const HIDING = W(113, "hiding");
const TRAPPED = W(113, "trapped");
const SITTING = W(113, "sitting");
const CRYING = W(113, "simply");
const HELP = L(114, "DROPLET");
const RAN = W(115, "ran");
const PICKED = W(115, "picked");
const WHAT = L(116, "EMMA");
const MACH = L(117, "DROPLET");
const MACHINE_W = W(117, "machine");
const COLLECTS = W(117, "collects");
const MAXQ = L(118, "MAX");
const NOTHING = L(119, "MR DRIP");
const TURNED = W(120, "turned");
const STANDING = W(120, "Standing");
const EARS = W(120, "enormous");
const BELLY = W(120, "round");
const STACHE = W(120, "curly");
const AROUND = W(120, "Around");
const SIGN = W(120, "Mr");
const SILLY = L(121, "MAX");
const HEARD = L(122, "MR DRIP");
const GIGGLED = W(123, "giggled");
const FROWNED = W(123, "frowned");
const TWIRLED = W(123, "twirled");
const WHY = L(124, "MR DRIP");
const EVIL = L(125, "MAX");
const NO1 = L(126, "MR DRIP");
const HUNGRY = L(127, "EMMA");
const NO2 = L(128, "MR DRIP");
const LIKE = L(129, "MAX");
const YES = L(130, "MR DRIP");
const POINTED = W(131, "pointed");
const BIG = W(131, "Big");
const SMALL = W(131, "small");
const RED = W(131, "red");
const SPOTTY = W(131, "spotty");
const LOVE = L(132, "MR DRIP");
const STARED = W(133, "stared");
const SIGHED = W(133, "sighed");
const END7 = S(7).end;

const POS1 = { WALLY: 560, EMMA: 700, MAX: 840 } as const;
const MOVE = [STANDING + 0.5, STANDING + 3.0] as const; // the kids step closer while the camera is on Mr. Drip
const DROPLET_HOME: Pt = [300, 1000];
const DRIP_SEEN = TURNED + 0.2;
const DRIP_TO = 1950; // he walks over to show off his buckets

// The sad crowd. Back row (behind the rocks/machine), then the drops with a story.
const BACK: CD[] = [
  [-150, 850],
  [60, 838],
  [420, 862],
  [600, 836],
  [760, 852],
  [1190, 846],
  [1340, 862],
  [1620, 842],
  [2620, 884],
  [-360, 870],
  [1060, 830],
].map(([x, y], i) => ({ x, y, s: 0.5 + (i % 3) * 0.05, seed: 30 + i, face: i % 2 ? -1 : 1, at: MILLIONS + (i % 6) * 0.22 + (i > 5 ? 0.12 : 0) }));
const FRONT: CD[] = [
  [80, 1004],
  [1250, 1008],
  [1560, 1000],
  [1850, 1010],
].map(([x, y], i) => ({ x, y, s: 0.55, seed: 50 + i, face: i % 2 ? 1 : -1, at: MILLIONS + 0.3 + i * 0.25 }));
// tiny far drops along the horizon ("millions of little water drops everywhere")
const FAR = Array.from({ length: 46 }, (_, i) => ({ x: -500 + ((i * 137) % 3300), y: 800 + ((i * 53) % 40), at: MILLIONS + ((i * 7) % 11) * 0.12, c: ["#5fd0ff", "#3fe6d6", "#b49cff", "#7fc8ff"][i % 4] })).filter(
  (d) => !(d.x > 1880 && d.x < 2540) && !(d.x > 2760 && d.x < 3540),
);
const ROCKS: CD[] = [
  { x: 250, y: 902, s: 0.48, seed: 60 },
  { x: 960, y: 882, s: 0.55, seed: 61 },
  { x: 1500, y: 872, s: 0.46, seed: 62 },
];
const PUDDLERS: CD[] = [
  { x: 1268, y: 1022, s: 0.52, seed: 70 },
  { x: 1405, y: 1012, s: 0.48, seed: 71, face: -1 },
  { x: 575, y: 996, s: 0.46, seed: 72, face: -1 },
];
const CRIERS: CD[] = [
  { x: 165, y: 978, s: 0.5, seed: 80 },
  { x: 430, y: 990, s: 0.46, seed: 81, face: -1 },
];

const CAM7: [number, Cam][] = [
  [IN, { x: 800, y: 600, z: 1.0 }],
  [MILLIONS - 0.3, { x: 820, y: 600, z: 1.0 }],
  [MILLIONS + 1.6, { x: 1050, y: 570, z: 0.92 }],
  [HIDING - 0.35, { x: 1050, y: 570, z: 0.92 }],
  [HIDING + 0.1, { x: 960, y: 800, z: 2.0 }],
  [TRAPPED - 0.35, { x: 980, y: 800, z: 2.0 }],
  [TRAPPED + 0.15, { x: 1250, y: 830, z: 1.9 }],
  [SITTING - 0.3, { x: 1270, y: 830, z: 1.9 }],
  [SITTING + 0.2, { x: 1340, y: 880, z: 1.9 }],
  [CRYING - 0.4, { x: 1350, y: 880, z: 1.9 }],
  [CRYING + 0.3, { x: 380, y: 840, z: 1.9 }],
  [HELP.start, { x: 360, y: 860, z: 2.0 }],
  [HELP.end, { x: 340, y: 880, z: 2.3 }],
  [RAN - 0.4, { x: 340, y: 880, z: 2.3 }],
  [RAN + 0.1, { x: 520, y: 780, z: 1.6 }],
  [WHAT.start - 0.2, { x: 560, y: 780, z: 1.6 }],
  [WHAT.start + 0.2, { x: 680, y: 770, z: 2.0 }],
  [MACHINE_W - 0.15, { x: 680, y: 770, z: 2.0 }],
  [MACHINE_W + 0.45, { x: 2350, y: 470, z: 0.95 }],
  [MAXQ.start - 0.15, { x: 2350, y: 470, z: 0.97 }],
  [MAXQ.start - 0.15, { x: 700, y: 740, z: 1.55 }],
  [TURNED + 0.25, { x: 720, y: 740, z: 1.6 }],
  [TURNED + 0.75, { x: DRIP_X, y: 620, z: 1.25 }],
  [STANDING, { x: DRIP_X, y: 620, z: 1.25 }],
  [STANDING + 0.5, { x: DRIP_X, y: 760, z: 1.8 }],
  [EARS - 0.3, { x: DRIP_X, y: 760, z: 1.8 }],
  [EARS + 0.2, { x: DRIP_X, y: 470, z: 2.0 }],
  [BELLY - 0.3, { x: DRIP_X, y: 470, z: 2.0 }],
  [BELLY + 0.2, { x: DRIP_X, y: 720, z: 1.95 }],
  [STACHE - 0.4, { x: DRIP_X, y: 720, z: 1.95 }],
  [STACHE + 0.1, { x: DRIP_X + 10, y: 470, z: 2.6 }],
  [AROUND - 0.3, { x: DRIP_X + 10, y: 470, z: 2.6 }],
  [AROUND + 0.4, { x: 1600, y: 600, z: 1.3 }],
  [SILLY.start - 0.2, { x: 1610, y: 600, z: 1.3 }],
  [SILLY.start - 0.2, { x: 1060, y: 760, z: 1.8 }],
  [HEARD.start - 0.1, { x: 1070, y: 760, z: 1.8 }],
  [HEARD.start - 0.1, { x: 1700, y: 560, z: 1.55 }],
  [GIGGLED - 0.35, { x: 1690, y: 560, z: 1.6 }],
  [GIGGLED - 0.35, { x: 1060, y: 760, z: 1.8 }],
  [FROWNED - 0.5, { x: 1050, y: 760, z: 1.8 }],
  [FROWNED - 0.5, { x: DRIP_X, y: 560, z: 1.85 }],
  [WHY.start, { x: DRIP_X, y: 560, z: 1.9 }],
  [WHY.start, { x: 1380, y: 600, z: 1.2 }],
  [LIKE.end, { x: 1400, y: 600, z: 1.22 }],
  [POINTED, { x: 1420, y: 590, z: 1.2 }],
  [POINTED + 1.6, { x: 2650, y: 540, z: 0.9 }],
  [BIG - 0.4, { x: 2650, y: 540, z: 0.9 }],
  [BIG + 0.4, { x: 3100, y: 640, z: 1.15 }],
  [LOVE.start - 0.15, { x: 3150, y: 640, z: 1.18 }],
  [LOVE.start - 0.15, { x: DRIP_TO, y: 580, z: 1.4 }],
  [L(133).start - 0.05, { x: DRIP_TO, y: 580, z: 1.45 }],
  [L(133).start - 0.05, { x: 980, y: 760, z: 1.7 }],
  [SIGHED - 0.6, { x: 990, y: 760, z: 1.75 }],
  [SIGHED - 0.6, { x: DRIP_TO, y: 580, z: 1.4 }],
  [END7, { x: DRIP_TO, y: 590, z: 1.5 }],
];

const LIST: { x: number; c: string; s: number; at: number; label: string; spots?: boolean; col: string }[] = [
  { x: 2770, c: "#ffd23f", s: 1.5, at: BIG, label: "BIG!", col: "#ffd23f" },
  { x: 3000, c: "#38b6ff", s: 0.55, at: SMALL, label: "small!", col: "#7fd0ff" },
  { x: 3210, c: "#ff3b3b", s: 1.0, at: RED, label: "RED!", col: "#ff5a5a" },
  { x: 3440, c: "#ff7fc8", s: 1.05, at: SPOTTY, label: "SPOTTY!", col: "#ff9fd6", spots: true },
];

const LostShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM7), t, 0.6);
  const kidKeys = (a: number, b: number): [number, number][] => [
    [IN, a - 900],
    [IN + 2.6, a],
    [MOVE[0], a],
    [MOVE[1], b],
  ];
  const mx = walker(t, kidKeys(POS1.MAX, POS2.MAX), 30);
  const ex = walker(t, kidKeys(POS1.EMMA, POS2.EMMA), 28);
  const wx = walker(t, kidKeys(POS1.WALLY, POS2.WALLY), 30);
  const leftward = t > CRYING - 0.2 && t < TURNED;
  const nothing = hold(t, NOTHING.start - 0.05, NOTHING.start + 0.15, TURNED, TURNED + 0.5);
  const nothingHop = bump(t, NOTHING.start, NOTHING.start + 0.45) * 46;
  const heardHop = bump(t, HEARD.start, HEARD.start + 0.4);
  const yesHop = bump(t, YES.start, YES.start + 0.45) * 22;
  const staring = t > STARED - 0.3;
  const scanning = t > MILLIONS && t < HIDING;
  const focus: Pt | undefined = t > HIDING - 0.2 && t < TRAPPED ? [960, 860] : t > TRAPPED && t < SITTING ? [1250, 900] : t > SITTING && t < CRYING ? [1330, 1000] : t > CRYING && t < RAN + 1 ? [300, 960] : undefined;

  // ---- Droplet: crying by the puddle, runs to Emma, hops into her hands
  const held = t > PICKED + 0.15;
  const run = walker(
    t,
    [
      [RAN, DROPLET_HOME[0]],
      [RAN + 0.85, 628],
    ],
    14,
  );
  const dropY = track(t, [
    [RAN, DROPLET_HOME[1]],
    [RAN + 0.85, 986],
    [PICKED - 0.25, 986],
    [PICKED + 0.15, 900],
  ]);
  const dropOpts: Opts = {
    s: DROPLET_S,
    face: 1,
    walk: run.walk,
    phase: run.phase,
    cry: t < RAN + 0.3 ? 1 : t < PICKED ? 0.4 : 0,
    expr: t < PICKED ? "sad" : undefined,
    slant: t < PICKED ? 1 : undefined,
    hop: t < HELP.end && t > HELP.start ? Math.abs(Math.sin((t - HELP.start) * 7)) * 22 : 0,
    armL: t > HELP.start && t < HELP.end ? 150 : undefined,
    armR: t > HELP.start && t < HELP.end ? 150 : undefined,
    lookAt: t < CRYING + 0.6 ? [0.2, 0.3] : t < RAN + 1 ? "EMMA" : undefined,
  };
  const heldDrop = held
    ? stage(t, [
        [
          "DROPLET",
          0,
          0,
          {
            s: DROPLET_S / KID_S,
            face: 1,
            shadow: false,
            happy: t > WHAT.end && t < MACH.start ? true : undefined,
            // points at the machine (behind Emma's back, so its other arm)
            armL: t > MACHINE_W - 0.3 && t < MACH.end ? 125 : undefined,
            elbowL: t > MACHINE_W - 0.3 && t < MACH.end ? 0 : undefined,
            look: t < TURNED ? (t > MACHINE_W - 0.3 && t < MACH.end ? [-0.9, -0.3] : [-0.6, -0.5]) : [0.8, -0.3],
            expr: staring ? "flat" : undefined,
            wide: staring ? 0.4 : nothing > 0.3 ? 1 : undefined,
          },
        ],
      ])[0]
    : undefined;

  // ---- Mr. Drip
  const dw = walker(
    t,
    [
      [POINTED - 0.1, DRIP_X],
      [POINTED + 1.4, DRIP_TO],
    ],
    40,
  );
  const showOff = t > POINTED - 0.1 && t < LOVE.start - 0.25;
  const twirl = t > TWIRLED - 0.25 && t < WHY.start - 0.15;
  const shake = (ln: { start: number; end: number }) => (t > ln.start && t < ln.end + 0.2 ? Math.sin((t - ln.start) * 28) * 11 : 0);
  const hug = t > LOVE.start - 0.25;
  const sigh = hold(t, SIGHED - 0.1, SIGHED + 0.4, END7 + 5, END7 + 6);
  const rumble = hold(t, W(127, "hungry") + 0.1, W(127, "hungry") + 0.3, NO2.end, NO2.end + 0.3);
  const dripOpts: Opts = {
    s: DRIP_S,
    face: showOff ? 1 : -1,
    walk: dw.walk,
    phase: dw.phase,
    lean: t > HEARD.start && t < HEARD.end + 0.3 ? 8 : t > WHY.start && t < WHY.end ? 5 : 0,
    slant: t > FROWNED - 0.1 && t < WHY.start ? -0.9 : t > HEARD.start && t < HEARD.end + 0.2 ? -0.5 : t > NO1.start && t < NO2.end + 0.3 ? -0.5 : sigh > 0.2 ? 0.6 : undefined,
    expr: t > FROWNED - 0.1 && t < WHY.start ? "flat" : (t > NO1.start && t < NO1.end + 0.2) || (t > NO2.start && t < NO2.end + 0.2) ? "flat" : sigh > 0.2 ? "sad" : undefined,
    wide: t > HEARD.start && t < HEARD.end ? 0.7 : undefined,
    brow: t > STACHE && t < SILLY.start ? 0.5 : undefined,
    tilt: shake(NO1) + shake(NO2) + (t > STACHE && t < AROUND ? -6 : 0),
    blush: rumble * 0.9,
    happy: (t > YES.start && t < YES.end + 0.5) || (showOff && t > BIG - 0.3) || (hug && t < STARED - 0.3) ? true : undefined,
    hop: yesHop * 3 + (hug && t < LOVE.end + 0.3 ? Math.abs(Math.sin((t - LOVE.start) * 8)) * 26 : 0),
    droop: sigh,
    armR: twirl ? 150 : showOff ? 95 : t > YES.start && t < YES.end + 0.5 ? 155 : hug ? -10 : t > SIGN - 0.2 && t < SILLY.start ? 35 : undefined,
    elbowR: twirl ? 95 : showOff ? -6 : t > YES.start && t < YES.end + 0.5 ? 10 : hug ? -60 : t > SIGN - 0.2 && t < SILLY.start ? 70 : undefined,
    armL: t > YES.start && t < YES.end + 0.5 ? 155 : hug ? -10 : t > WHY.start && t < WHY.end ? 50 + Math.sin(t * 5) * 10 : undefined,
    elbowL: t > YES.start && t < YES.end + 0.5 ? 10 : hug ? -60 : t > WHY.start && t < WHY.end ? 40 : undefined,
    holdBoth: hug ? <KBucket c="#ff5a5a" spots s={1.3} y={60} /> : undefined,
    lookAt: showOff ? { at: [3150, 600] } : t < STANDING + 3 ? "MAX" : undefined,
  };

  // ---- the kids
  const kidFace = (walkFace: number) => (leftward ? -1 : t < IN + 2.6 || (t > MOVE[0] && t < MOVE[1]) ? walkFace : 1);
  const startle = (base: Opts): Opts => ({
    ...base,
    hop: (base.hop ?? 0) + nothingHop + yesHop,
    wide: staring ? 0.35 : nothing > 0.3 ? 1 : base.wide,
    expr: staring ? "flat" : nothing > 0.3 ? "o" : base.expr,
    brow: staring ? 0 : base.brow,
    lookAt: staring ? "MR DRIP" : scanning ? [Math.sin(t * 1.4 + (base.face ?? 1)), -0.1] : focus ? { at: focus } : base.lookAt,
  });
  const emmaCrouch = hold(t, PICKED - 0.4, PICKED - 0.05, PICKED + 0.2, PICKED + 0.6) * 0.7;
  const silly = t > SILLY.start - 0.15 && t < HEARD.start + 0.05;
  const list: [Name, number, number, Opts][] = [
    [
      "MAX",
      mx.x,
      FEET,
      startle({
        s: KID_S,
        face: silly ? -1 : kidFace(mx.face),
        walk: mx.walk,
        phase: mx.phase,
        lean: silly ? 7 : 0,
        armR: silly ? 150 : t > EVIL.start && t < EVIL.end + 0.3 ? 168 : t > LIKE.start && t < LIKE.end + 0.2 ? 45 : undefined,
        elbowR: silly ? 105 : t > EVIL.start && t < EVIL.end + 0.3 ? 0 : t > LIKE.start && t < LIKE.end + 0.2 ? 80 : undefined,
        armL: t > LIKE.start && t < LIKE.end + 0.2 ? 45 : undefined,
        elbowL: t > LIKE.start && t < LIKE.end + 0.2 ? 80 : undefined,
        brow: t > LIKE.start && t < LIKE.end ? 1 : undefined,
        hop: heardHop * 40 + bump(t, EVIL.start, EVIL.start + 0.35) * 14,
        wide: heardHop > 0.1 || (t > HEARD.start && t < HEARD.end + 0.4) ? 1 : undefined,
        expr: t > HEARD.start && t < HEARD.end + 0.4 ? "o" : undefined,
        blush: hold(t, HEARD.start, HEARD.start + 0.3, GIGGLED + 1.5, GIGGLED + 2),
        lookAt: silly ? "EMMA" : t > MAXQ.start - 0.2 && t < MAXQ.end ? { at: [640, 820] } : undefined,
      }),
    ],
    [
      "EMMA",
      ex.x,
      FEET,
      startle({
        s: KID_S,
        face: kidFace(ex.face),
        walk: ex.walk,
        phase: ex.phase,
        crouch: emmaCrouch,
        expr: t > CRYING && t < PICKED ? "sad" : undefined,
        slant: t > CRYING && t < PICKED ? 0.9 : t > MILLIONS && t < CRYING ? 0.4 : undefined,
        armR: held ? 30 : t > RAN + 0.4 ? 25 : undefined,
        elbowR: held ? 75 : t > RAN + 0.4 ? 20 : undefined,
        holdR: heldDrop ? (
          <g transform="translate(0 14)">
            <ActorView a={heldDrop} t={t} />
          </g>
        ) : undefined,
        happy: t > GIGGLED - 0.1 && t < FROWNED ? true : undefined,
        armL: t > GIGGLED - 0.1 && t < FROWNED ? 125 : t > HUNGRY.start && t < HUNGRY.end + 0.3 ? 168 : undefined,
        elbowL: t > GIGGLED - 0.1 && t < FROWNED ? 105 : t > HUNGRY.start && t < HUNGRY.end + 0.3 ? 0 : undefined,
        hop: t > GIGGLED && t < FROWNED ? Math.abs(Math.sin(t * 11)) * 7 : bump(t, HUNGRY.start, HUNGRY.start + 0.35) * 14,
        lookAt: t > WHAT.start - 0.3 && t < MACHINE_W ? { at: [ex.x - 70, 860] } : silly ? "MAX" : undefined,
      }),
    ],
    [
      "WALLY",
      wx.x,
      WALLY_Y,
      startle({
        s: WALLY_S,
        face: kidFace(wx.face),
        walk: wx.walk * 0.5,
        phase: wx.phase,
        slant: t > MILLIONS && t < PICKED ? 0.6 : undefined,
      }),
    ],
  ];
  if (!held) list.push(["DROPLET", run.x, dropY, dropOpts]);
  if (t > DRIP_SEEN) list.push(["MR DRIP", dw.x, 930, dripOpts]);
  const cast = stage(t, list);

  // ---- drops being sucked into the machine's funnel
  const sucked = [0, 1, 2, 3].map((i) => {
    const a = COLLECTS - 0.2 + i * 0.4;
    const u = ramp(t, a, a + 1.1);
    if (u <= 0 || u >= 1) return null;
    const from: Pt = [1500 + i * 60, 760 - i * 40];
    const to: Pt = [2200 + (i - 1.5) * 40, 60];
    const x = mix(from[0], to[0], u);
    const y = mix(from[1], to[1], u) - Math.sin(u * Math.PI) * 220;
    return <WaterDrop key={i} x={x} y={y} r={16} face happy={false} color={["#5fd0ff", "#3fe6d6", "#b49cff", "#7fc8ff"][i]} sx={1 - u * 0.2} sy={1 + u * 0.3} />;
  });

  const rockPeek = (d: CD, i: number) => {
    const peek = 0.5 + 0.5 * Math.sin(t * 1.6 + i * 2);
    const boo = bump(t, HIDING + 0.15 + i * 0.12, HIDING + 1.1 + i * 0.12);
    return (
      <CrowdDrop
        key={`r${i}`}
        d={d}
        t={t}
        dy={(1 - Math.max(peek * 0.4, boo)) * 18}
        p={{ squash: -0.2 + boo * 0.3, wide: 0.5, look: [Math.sin(t * 2.2 + i) * 0.9, 0.1], expr: boo > 0.5 ? "o" : "worried", armL: 120, armR: 120, elbowL: 40, elbowR: 40 }}
      />
    );
  };

  return (
    <LostLand
      t={t}
      cam={cam}
      cloud={0}
      machine={1}
      behind={
        <g>
          {FAR.map((d, i) => (
            <WaterDrop key={i} x={d.x} y={d.y - 12} r={9} color={d.c} s={pop(t, d.at, 0.3)} />
          ))}
          {BACK.map((d, i) => (
            <CrowdDrop key={i} d={d} t={t} k={pop(t, d.at ?? 0, 0.35)} p={{ cry: i % 4 === 1 ? 0.7 : 0 }} />
          ))}
        </g>
      }
      children={
        <g>
          {ROCKS.map(rockPeek)}
          <Trapped x={1300} y={944} s={0.95} c="#ff5a7a" seed={90} t={t} push={ramp(t, TRAPPED - 0.2, TRAPPED + 0.2)} />
          <Trapped x={1440} y={962} s={0.85} c="#ffd23f" seed={91} t={t} push={ramp(t, TRAPPED, TRAPPED + 0.4)} />
          {/* a drop stuck in the mouth of the kit's tipped bucket */}
          <CrowdDrop d={{ x: 1122, y: 902, s: 0.42, seed: 92 }} t={t} p={{ armL: 90, armR: 90, elbowL: 30, elbowR: 30, squash: Math.sin(t * 5) * 0.1 }} />
          {PUDDLERS.map((d, i) => (
            <g key={`p${i}`}>
              <Ripple x={d.x} y={d.y - 2} t={t + i * 0.5} r={70} n={2} period={1.8} />
              <CrowdDrop d={d} t={t} p={{ squash: -0.25 + Math.sin(t * 2 + i) * 0.06, droop: 0.6, look: [0, 0.5] }} />
            </g>
          ))}
          {CRIERS.map((d, i) => (
            <CrowdDrop key={`c${i}`} d={d} t={t} p={{ cry: 1, droop: 0.8, look: [0.3, 0.6], squash: Math.sin(t * 7 + i) * 0.05 }} />
          ))}
          {sucked}
        </g>
      }
      front={
        <g>
          <Actors list={cast} t={t} />
          {FRONT.map((d, i) => (
            <CrowdDrop key={i} d={d} t={t} k={pop(t, d.at ?? 0, 0.35)} />
          ))}
          {/* Emma catches the Droplet */}
          <Burst x={ex.x - 70} y={890} t={t} at={PICKED + 0.15} s={0.6} />
          <Hearts x={ex.x - 60} y={820} t={t} on={hold(t, PICKED + 0.2, PICKED + 0.5, WHAT.start, WHAT.start + 0.3)} s={0.6} />
          {/* the machine clanks */}
          <Word x={2790} y={330} s={hold(t, COLLECTS, COLLECTS + 0.25, MAXQ.start - 0.3, MAXQ.start - 0.15)} text="CLANK! CLANK!" size={72} color="#b3a6ff" t={t} rot={6} />
          <SpeechBurst x={1060} y={540} s={hold(t, NOTHING.start - 0.05, NOTHING.start + 0.2, TURNED + 0.1, TURNED + 0.3)} text="NOTHING!" size={60} tail={[250, 70]} t={t} />
          <NameTag x={1240} y={420} s={hold(t, SIGN - 0.1, SIGN + 0.3, SILLY.start - 0.4, SILLY.start - 0.2)} name="Mr. Drip" sub="keeper of the machine" color="#c38bff" textColor="#ffffff" subColor="#ff5fa2" />
          <Word x={1000} y={630} s={hold(t, SILLY.start, SILLY.start + 0.2, HEARD.start - 0.2, HEARD.start - 0.1)} text="psst…" size={50} color="#ffffff" rot={-4} />
          <Word x={2090} y={330} s={hold(t, HEARD.start + 0.05, HEARD.start + 0.25, GIGGLED - 0.5, GIGGLED - 0.35)} text="!!" size={110} color="#ff6f9a" rot={8} />
          <Word x={780} y={600} s={hold(t, GIGGLED, GIGGLED + 0.2, FROWNED - 0.6, FROWNED - 0.5)} text="hee hee!" size={56} color="#ffd23f" t={t} />
          <Burst x={DRIP_X - 135} y={455} t={t} at={TWIRLED} s={0.55} color="#c38bff" />
          <Word x={2040} y={290} s={hold(t, NO1.start, NO1.start + 0.15, NO1.end + 0.2, NO1.end + 0.35)} text="NO." size={86} color="#a35bdc" rot={5} />
          <Word x={2030} y={760} s={rumble * (1 - ramp(t, NO2.start - 0.1, NO2.start))} text="rumble" size={42} color="#ff9f43" rot={-6} t={t} />
          <Word x={2040} y={290} s={hold(t, NO2.start, NO2.start + 0.15, NO2.end + 0.2, NO2.end + 0.35)} text="NO!" size={96} color="#a35bdc" rot={-6} />
          <Word x={2040} y={300} s={hold(t, YES.start, YES.start + 0.2, POINTED - 0.2, POINTED)} text="YES!" size={110} color="#ffd23f" t={t} />
          <Burst x={DRIP_X} y={330} t={t} at={YES.start} s={1.4} />
          {/* "big buckets, small buckets, red buckets and spotty buckets!" */}
          {LIST.map((b, i) => (
            <g key={i}>
              <ListBucket x={b.x} y={1010} s={b.s * pop(t, b.at, 0.4)} c={b.c} spots={b.spots} t={t} />
              <Burst x={b.x} y={1010 - 50 * b.s} t={t} at={b.at} s={0.6} />
              <Word x={b.x} y={1010 - 100 * b.s - 34} s={pop(t, b.at, 0.3) * (1 - ramp(t, LOVE.start - 0.3, LOVE.start - 0.15))} text={b.label} size={i === 1 ? 46 : 60} color={b.col} rot={i % 2 ? 6 : -6} />
            </g>
          ))}
          <Hearts x={DRIP_TO + 10} y={300} t={t} on={hold(t, LOVE.start - 0.1, LOVE.start + 0.2, STARED - 0.5, STARED - 0.3)} s={1.2} />
          <Word x={980} y={560} s={hold(t, STARED, STARED + 0.3, SIGHED - 0.7, SIGHED - 0.6)} text="…" size={110} color="#ffffff" rot={0} />
          <Word x={2330} y={430} s={hold(t, SIGHED + 0.1, SIGHED + 0.35, END7 + 1, END7 + 1.2)} text="sigh…" size={60} color="#c9d6ff" rot={-5} />
        </g>
      }
    />
  );
};

export const S7LostLand: React.FC<SceneProps> = ({ t }) => (t < J.inside ? <JourneyShot t={t} /> : <LostShot t={t} />);

export const S7_CUES: Cue[] = [
  c(J.start + 0.4, "heavenly-shimmer", 2, 0.4),
  c(J.start + 1.8, "footsteps", 2.4, 0.4),
  c(J.river - 0.1, "splash1", 1.2, 0.5),
  ...each([0.2, 0.55, 0.9, 1.2].map((d) => J.river + d), "pop-small", 0.6, 0.6),
  c(LEG2 + 0.1, "clink", 1, 0.5),
  c(LEG2 + 0.7, "clink1", 1, 0.4),
  c(LEG2 + 1.0, "whoosh", 0.8, 0.5),
  c(LEG3 + 0.6, "heavenly-shimmer1", 2, 0.4),
  c(PLIP, "drip1", 1, 0.8),
  c(LEG4 + 0.4, "footsteps", 1.6, 0.4),
  c(J.giant, "ding", 1.5, 0.5),
  c(J.land, "heavenly-shimmer2", 2.5, 0.5),
  c(J.opens - 0.1, "creak", 3, 0.8),
  c(J.creak, "creak1", 1.6, 0.8),
  c(J.creak + 0.6, "tunnel-wind", 1.6, 0.35),
  c(IN + 0.8, "footsteps", 1.8, 0.4),
  c(IN + 2.6, "drip", 1, 0.6),
  ...each([0, 0.4, 0.8, 1.2].map((d) => MILLIONS + d), "pop-small", 0.6, 0.5),
  c(MILLIONS + 1.8, "drip2", 1, 0.6),
  c(HIDING + 0.15, "boing", 0.8, 0.4),
  c(TRAPPED, "clank1", 0.8, 0.5),
  c(TRAPPED + 1.0, "drip", 1, 0.6),
  c(SITTING, "splash", 1, 0.5),
  c(SITTING + 1.0, "drip1", 1, 0.6),
  c(CRYING - 0.1, "whoosh", 0.8, 0.5),
  c(HELP.start, "pop-small", 0.6, 0.5),
  ...each([RAN, RAN + 0.3, RAN + 0.6], "pop-small", 0.5, 0.4),
  c(PICKED + 0.15, "heavenly-shimmer", 1.8, 0.5),
  c(MACHINE_W, "whoosh", 0.8, 0.5),
  ...each([COLLECTS, COLLECTS + 0.6, COLLECTS + 1.2], "clank", 0.8, 0.6),
  c(COLLECTS + 1.4, "gurgle", 1.4, 0.5),
  c(MAXQ.start - 0.1, "whoosh-soft", 0.6, 0.4),
  c(NOTHING.start, "boom", 1.2, 0.5),
  c(NOTHING.start + 0.2, "gasp", 1, 0.6),
  c(TURNED + 0.25, "whoosh", 0.8, 0.6),
  c(STANDING + 0.6, "footsteps", 2, 0.35),
  c(EARS + 0.2, "boing", 0.8, 0.5),
  c(BELLY + 0.2, "pop", 0.6, 0.5),
  c(STACHE + 0.1, "squeak", 0.8, 0.6),
  c(SIGN, "ding", 1.5, 0.6),
  c(SILLY.start, "swipe", 0.6, 0.3),
  c(HEARD.start, "record-scratch", 1, 0.6),
  c(GIGGLED, "pop-small", 0.6, 0.5),
  c(TWIRLED, "squeak1", 0.8, 0.6),
  c(TWIRLED + 0.6, "squeak", 0.8, 0.5),
  c(EVIL.start, "ding", 1, 0.4),
  c(NO1.start, "buzzer-wrong", 0.8, 0.5),
  c(W(127, "hungry") + 0.15, "angry-grumble", 1.2, 0.4),
  c(NO2.start, "buzzer-wrong", 0.8, 0.5),
  c(LIKE.start + 0.2, "boing", 0.8, 0.4),
  c(YES.start, "jackpot", 1.5, 0.5),
  c(POINTED + 0.3, "whoosh", 0.8, 0.5),
  c(POINTED + 0.6, "footsteps", 1.2, 0.35),
  c(BIG, "pop", 0.6, 0.7),
  c(SMALL, "pop-small", 0.6, 0.7),
  c(RED, "pop", 0.6, 0.7),
  c(SPOTTY, "pop", 0.6, 0.7),
  c(SPOTTY + 0.4, "boing", 0.8, 0.5),
  c(LOVE.start, "heavenly-shimmer1", 1.8, 0.5),
  c(LOVE.start + 0.5, "clink", 0.8, 0.5),
  c(STARED, "crickets", 2.2, 0.6),
  c(SIGHED + 0.1, "whoosh-soft", 1, 0.5),
];
