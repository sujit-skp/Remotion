import React from "react";
import { important } from "../../GoldenGoose/hide";
import { Cue, c } from "../cues";
import { Burst, DropFall, Dust, Pointer, Ripple, Sparkles, Splash, Thought, WaterDrop, Word } from "../props";
import { Actors, Cam, Opts, camAt, drift, stage, useView, walker } from "../stage";
import { FONT, Pt, bump, ease, easeIn, hold, mix, ol, pop, ramp } from "../theme";
import { L, Name, S, W } from "../timing";
import { Bathroom, SPOT, Tap, Town } from "../town";
import { STOOL_H, Stool, TAP } from "./S1Hook";
import { SceneProps } from "./types";

// 3. Nothing! — Monday morning: sleepy Max turns the tap three times and gets nothing; Emma runs in in her bunny slippers;
// "maybe the water is sleeping"; drip… drip… drip; the tiny last drop rolls, wobbles and falls — Plop!; "the water is disappearing!"

// ---------------------------------------------------------------- timings
const L27 = L(27, "NARRATOR");
const MONDAY = W(27, "monday");
const STRANGE = W(27, "strange");
const L28 = L(28, "NARRATOR");
const WOKE = W(28, "woke");
const YAWNED = W(28, "yawned");
const SHUFFLED = W(28, "shuffled");
const TURN1 = W(28, "turned");
const NOTHING1 = L(29, "NARRATOR").start;
const TURN2 = W(30, "turned", 0);
const NOTHING2 = W(30, "nothing", 0);
const TURN3 = W(30, "turned", 1);
const STILL = W(30, "still");
const STARED = L(31, "NARRATOR").start;
const UHOH = L(32, "MAX");
const SHOUT = W(32, "emma");
const RUN = L(33, "NARRATOR");
const BUNNY = W(33, "bunny");
const WHAT1 = L(34, "EMMA");
const NOWATER = L(35, "MAX");
const LOOKS = [W(36, "looked", 0), W(36, "looked", 1), W(36, "looked", 2)];
const SLEEPING = L(37, "EMMA");
const DOESNT = L(38, "MAX");
const SURE = L(39, "EMMA");
const SUDDENLY = L(40, "NARRATOR");
const HEARD = W(40, "heard");
const DRIPS = [W(40, "drip", 0), W(40, "drip", 1), W(40, "drip", 2)];
const FROZE = W(40, "froze");
const L41 = L(41, "NARRATOR");
const ROLLED = W(41, "rolled");
const ENDW = W(41, "end");
const WOBBLED = W(41, "wobbled");
const FELL = W(41, "fell");
const PLOP = W(41, "plop");
const HUGE_L = L(42, "NARRATOR");
const HUGE = W(42, "huge");
const MAXDOTS = L(43, "EMMA");
const WHAT2 = L(44, "MAX");
const DISAPPEAR = L(45, "EMMA");
const DIS = W(45, "disappearing");
const END = S(3).end;

const BATH_START = L28.start - 0.15;
const STOOL_X = 850;
const STAND_Y = 985 - STOOL_H + 2;
const [SX, SY] = TAP.spout;
const BASIN = TAP.basin;

// ---------------------------------------------------------------- local pieces
// A calendar page: MONDAY (origin at its centre)
const CalendarArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number }> = ({ x, y, s, t }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${-5 + Math.sin(t * 2) * 2})`}>
      <rect x={-150} y={-120} width={300} height={240} rx={22} fill="#ffffff" {...ol("#ffffff", 3)} />
      <path d="M-150 -60 L-150 -98 Q-150 -120 -128 -120 L128 -120 Q150 -120 150 -98 L150 -60Z" fill="#ff4f6d" {...ol("#ff4f6d", 3)} />
      {[-80, 0, 80].map((dx) => (
        <rect key={dx} x={dx - 8} y={-138} width={16} height={40} rx={8} fill="#c6d3e3" {...ol("#c6d3e3", 2)} />
      ))}
      <text y={-72} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill="#ffffff" stroke="#c22a48" strokeWidth={5} paintOrder="stroke">
        MONDAY
      </text>
      <text y={74} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={130} fill="#1f86e0" stroke="#ffffff" strokeWidth={8} paintOrder="stroke">
        1
      </text>
    </g>
  );
const Calendar = important(CalendarArt);

// The tap asleep: closed eyes, a smile, a starry nightcap and Zzz (thought-cloud content, local coords)
const SleepyTap: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <g transform="translate(-30 90)">
      <rect x={-90} y={-6} width={190} height={20} rx={10} fill="#ffffff" {...ol("#ffffff")} />
      <Tap t={t} s={1.7} />
      {/* face on the tap's body */}
      <path d="M-12 -95 q7 6 14 0" stroke="#3a2232" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M8 -95 q7 6 14 0" stroke="#3a2232" strokeWidth={4} fill="none" strokeLinecap="round" transform="translate(-4 0)" />
      <path d="M-8 -78 q10 8 20 0" stroke="#3a2232" strokeWidth={4} fill="none" strokeLinecap="round" />
      <circle cx={-14} cy={-82} r={5} fill="#ff9ab8" opacity={0.8} />
      <circle cx={20} cy={-82} r={5} fill="#ff9ab8" opacity={0.8} />
      {/* nightcap over the handle */}
      <g transform={`translate(0 -205) rotate(${Math.sin(t * 1.6) * 4})`}>
        <path d="M-50 18 Q-40 -50 30 -70 Q70 -76 86 -40 Q60 -50 44 -30 Q30 -6 50 18Z" fill="#3d7bff" {...ol("#3d7bff")} />
        <rect x={-56} y={8} width={112} height={22} rx={11} fill="#ffffff" {...ol("#ffffff")} />
        <circle cx={88} cy={-38} r={14} fill="#ffe14a" {...ol("#ffe14a")} />
        {[
          [-20, -10],
          [12, -40],
          [30, -6],
        ].map(([x, y], i) => (
          <path key={i} transform={`translate(${x} ${y})`} d="M0 -7 L2 -2 L7 -2 L3 1 L4 6 L0 3 L-4 6 L-3 1 L-7 -2 L-2 -2Z" fill="#ffe14a" />
        ))}
      </g>
    </g>
    {[0, 1, 2].map((i) => {
      const u = (t * 0.6 + i / 3) % 1;
      return (
        <text key={i} x={70 + u * 40 + i * 6} y={-20 - u * 90} fontFamily={FONT} fontWeight={800} fontSize={30 + i * 10} fill="#a05cff" stroke="#ffffff" strokeWidth={5} paintOrder="stroke" opacity={Math.sin(u * Math.PI)}>
          Z
        </text>
      );
    })}
  </g>
);

// A screen-space vignette for the suspense
const Vignette: React.FC<{ readonly on: number }> = ({ on }) => {
  const v = useView();
  if (on <= 0.01) return null;
  return (
    <g opacity={on}>
      <defs>
        <radialGradient id="ld-s3-vig" cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.45" stopColor="#1a1450" stopOpacity={0} />
          <stop offset="1" stopColor="#1a1450" stopOpacity={0.55} />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={v.w} height={v.h} fill="url(#ld-s3-vig)" />
    </g>
  );
};

// ---------------------------------------------------------------- cues
export const S3_CUES: Cue[] = [
  c(L27.start, "rooster", 2.5, 0.7),
  c(MONDAY, "pop", 0.8),
  c(STRANGE - 0.2, "tension-riser", 1.6, 0.4),
  c(STRANGE + 0.5, "pop-small", 0.6),
  c(L28.start, "snore-synth", 0.9, 0.5),
  c(YAWNED, "whoosh-soft", 1, 0.5),
  c(SHUFFLED, "footsteps", 1.6, 0.45),
  c(TURN1 - 0.6, "boing", 0.6, 0.4),
  c(TURN1, "squeak", 0.8),
  c(NOTHING1, "crickets", 1.4, 0.7),
  c(TURN2, "squeak1", 0.8),
  c(NOTHING2, "crickets", 1.2, 0.6),
  c(TURN3, "squeak", 0.8),
  c(TURN3 + 0.3, "creak", 1, 0.7),
  c(STILL + 0.5, "gurgle", 0.7, 0.6),
  c(STILL + 0.55, "buzzer-wrong", 0.8, 0.4),
  c(STARED, "clock-tick", 1.5, 0.6),
  c(UHOH.start, "gasp", 1.2, 0.7),
  c(SHOUT, "pop", 0.6),
  c(RUN.start, "footsteps", 1.6, 0.7),
  c(BUNNY, "boing", 0.8, 0.5),
  c(BUNNY + 0.2, "heavenly-shimmer2", 1.5, 0.5),
  c(WHAT1.start, "pop-small", 0.6),
  c(NOWATER.start, "boing", 0.8, 0.5),
  c(LOOKS[0], "swipe", 0.6),
  c(LOOKS[1], "swipe", 0.6),
  c(LOOKS[2], "swipe", 0.6),
  c(SLEEPING.start, "snore-synth", 1.8, 0.6),
  c(DOESNT.start, "bonk", 0.5, 0.4),
  c(SUDDENLY.start, "heartbeat", 3, 0.6),
  c(DRIPS[0], "drip", 1.2),
  c(FROZE, "heartbeat", 1.6, 0.5),
  c(DRIPS[1], "drip1", 1.2),
  c(DRIPS[1] + 1.4, "heartbeat", 1.5, 0.5),
  c(DRIPS[2], "drip2", 1.2),
  c(ROLLED, "tension-riser", 1.6, 0.4),
  c(WOBBLED, "boing", 0.6, 0.35),
  c(FELL, "whoosh-soft", 1.4, 0.6),
  c(PLOP, "splash", 1.2),
  c(PLOP + 0.05, "drip", 1),
  c(HUGE, "gasp", 1.2, 0.7),
  c(DISAPPEAR.start, "tension-riser", 2.2, 0.5),
  c(DIS + 0.4, "boom", 1.5, 0.45),
];

// ================================================================ shot 1: Monday morning over Sunnyville (Town at dawn)
const TownShot: React.FC<{ readonly t: number }> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [S(3).start, { x: 1600, y: 500, z: 1.05 }],
      [STRANGE - 0.6, { x: 1640, y: 500, z: 1.12 }],
      [L27.end - 0.2, { x: 330, y: 540, z: 1.15 }],
    ]),
    t,
  );
  return (
    <Town
      t={t}
      cam={cam}
      night={0.45 - ramp(t, S(3).start, L27.end) * 0.3}
      level={0.12}
      front={
        <g>
          <Calendar x={1180} y={300} s={hold(t, MONDAY - 0.1, MONDAY + 0.3, STRANGE + 0.2, STRANGE + 0.5)} t={t} />
          <Word x={SPOT.tower + 200} y={240} s={hold(t, STRANGE, STRANGE + 0.25, L27.end, L27.end + 0.3) * 0.7} text="?" color="#ff5c8a" size={130} rot={10} t={t} />
          <Word x={SPOT.home + 40} y={260} s={pop(t, L27.end - 0.3, 0.3) * 0.7} text="?" color="#ffb21f" size={130} rot={-8} t={t} />
        </g>
      }
    />
  );
};

// ================================================================ shot 2: the bathroom
const CAM: [number, Cam][] = [
  [BATH_START, { x: 560, y: 590, z: 1.3 }],
  [YAWNED + 0.6, { x: 600, y: 590, z: 1.3 }],
  [TURN1 - 0.6, { x: 900, y: 570, z: 1.7 }],
  [NOTHING1 - 0.2, { x: 960, y: 560, z: 2.3 }],
  [TURN2 - 0.3, { x: 920, y: 565, z: 1.9 }],
  [NOTHING2 - 0.2, { x: 970, y: 560, z: 2.5 }],
  [TURN3 - 0.3, { x: 920, y: 565, z: 1.85 }],
  [STILL, { x: 960, y: 560, z: 2.2 }],
  [STARED, { x: 910, y: 530, z: 2.5 }],
  [SHOUT - 0.2, { x: 860, y: 545, z: 2.0 }],
  [RUN.start, { x: 740, y: 590, z: 1.25 }],
  [BUNNY - 0.3, { x: 560, y: 880, z: 2.3 }],
  [WHAT1.start - 0.2, { x: 720, y: 590, z: 1.3 }],
  [LOOKS[0] - 0.3, { x: 780, y: 580, z: 1.4 }],
  [SLEEPING.start - 0.2, { x: 640, y: 560, z: 1.3 }],
  [SURE.end, { x: 700, y: 580, z: 1.35 }],
  [DRIPS[0] - 0.4, { x: 790, y: 590, z: 1.4 }],
  [DRIPS[2] + 0.4, { x: 840, y: 600, z: 1.6 }],
  [L41.start, { x: 840, y: 600, z: 1.6 }],
  // hard cut to the tap alone for the last drop (the kids would be cut by the frame at this zoom)
  [L41.start, { x: 990, y: 560, z: 3.6 }],
  [ROLLED - 0.2, { x: 990, y: 548, z: 4.4 }],
  [FELL, { x: 998, y: 562, z: 4.4 }],
  [PLOP - 0.1, { x: 1000, y: 620, z: 3.3 }],
  [HUGE_L.start - 0.05, { x: 1000, y: 625, z: 3.2 }],
  [HUGE_L.start - 0.05, { x: 600, y: 650, z: 2.3 }],
  [HUGE + 0.4, { x: 590, y: 660, z: 2.5 }],
  [WHAT2.start - 0.2, { x: 720, y: 600, z: 1.6 }],
  [DIS - 0.2, { x: 720, y: 600, z: 1.6 }],
  [DIS + 0.6, { x: 720, y: 580, z: 1.9 }],
];

// The last drop: rolls along the spout to its tip, wobbles, then falls in slow motion
const lastDrop = (t: number): { p: Pt; sx: number; sy: number; on: boolean } => {
  if (t < ROLLED - 0.3 || t > PLOP) return { p: [0, 0], sx: 1, sy: 1, on: false };
  const roll = ease(ramp(t, ROLLED - 0.1, ENDW + 0.35));
  // along the spout's underside, round the bend, to the tip
  const path: Pt[] = [
    [SX - 36, SY - 30],
    [SX - 6, SY - 30],
    [SX, SY - 18],
    [SX, SY + 14],
  ];
  const seg = roll * (path.length - 1);
  const i = Math.min(path.length - 2, Math.floor(seg));
  const u = seg - i;
  let p: Pt = [mix(path[i][0], path[i + 1][0], u), mix(path[i][1], path[i + 1][1], u)];
  const wob = bump(t, WOBBLED - 0.1, WOBBLED + 0.6);
  const fall = easeIn(t, FELL, PLOP - 0.02);
  p = [p[0], p[1] + fall * (BASIN - 6 - p[1])];
  const w = Math.sin(t * 26) * 0.18 * wob;
  return { p, sx: 1 + w - fall * 0.08, sy: 1 - w + fall * 0.18, on: true };
};

const BathShot: React.FC<{ readonly t: number }> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t, t > FROZE - 0.1 && t < L41.start ? 0.2 : 0.7);
  // Max shuffles in, yawning, and climbs onto his stool
  const wk = walker(
    t,
    [
      [SHUFFLED - 0.2, 300],
      [TURN1 - 1.0, 760],
    ],
    22,
  );
  const hopU = ease(ramp(t, TURN1 - 0.95, TURN1 - 0.55));
  const mx = t < TURN1 - 0.95 ? wk.x : mix(760, STOOL_X, hopU);
  const my = mix(985, STAND_Y, hopU) - bump(t, TURN1 - 0.95, TURN1 - 0.55) * 50;
  const sleepy = t < TURN1;
  const yawn = hold(t, YAWNED - 0.1, YAWNED + 0.3, SHUFFLED - 0.1, SHUFFLED + 0.3);
  // the three turns of the handle, further each time
  const reach = (at: number, len = 1.0) => t > at - 0.35 && t < at + len;
  const reaching = reach(TURN1) || reach(TURN2) || reach(TURN3, 1.6);
  const turn = ease(ramp(t, TURN1, TURN1 + 0.4)) * 45 + ease(ramp(t, TURN2, TURN2 + 0.4)) * 75 + ease(ramp(t, TURN3, TURN3 + 0.9)) * 300;
  const strain = hold(t, TURN3 + 0.1, TURN3 + 0.4, STILL, STILL + 0.3);
  // Emma runs in with her bunny slippers
  const ew = walker(t, [
    [RUN.start - 0.1, -260],
    [BUNNY + 0.3, 560],
  ]);
  const running = t > RUN.start - 0.1 && t < BUNNY + 0.3;
  const emmaIn = t > RUN.start - 0.2;
  // Emma looks: tap, Max, tap
  const lookStep = t < LOOKS[0] ? -1 : t < LOOKS[1] ? 0 : t < LOOKS[2] ? 1 : 2;
  const emmaLook: Opts["lookAt"] =
    t > HUGE_L.start - 0.05 && t < MAXDOTS.start
      ? { at: [SX, BASIN] }
      : t > SUDDENLY.start + 0.9 && t < HUGE_L.start
        ? { at: [SX, SY + 20] }
        : t > LOOKS[0] - 0.1 && t < SLEEPING.start
          ? lookStep === 1
            ? "MAX"
            : { at: [SX - 40, SY - 40] }
          : t > SLEEPING.start && t < DOESNT.start
            ? [-0.6, -0.6]
            : undefined;
  const frozen = t > FROZE - 0.05 && t < L41.start;
  const big = hold(t, HUGE - 0.15, HUGE + 0.25, DISAPPEAR.end + 0.3, DISAPPEAR.end + 0.6);
  const scared = t > DIS - 0.1;
  const list: [Name, number, number, Opts][] = [
    [
      "MAX",
      mx,
      my,
      {
        outfit: "pj",
        face: t > SHOUT - 0.3 && t < NOWATER.start - 0.1 ? -1 : 1,
        walk: t < TURN1 - 0.95 ? wk.walk * 0.6 : 0,
        phase: wk.phase,
        open: sleepy ? (yawn > 0.2 ? 0.05 : t < WOKE ? 0.1 : 0.45 + 0.1 * Math.sin(t * 2)) : undefined,
        mouth: yawn > 0.1 ? 0.4 + yawn * 0.6 : undefined,
        expr: yawn > 0.1 ? "o" : t > NOTHING1 && t < STARED ? "flat" : frozen ? "o" : undefined,
        armL: yawn > 0.05 ? 10 + yawn * 155 : frozen ? 150 : t > DOESNT.start - 0.2 && t < SURE.end ? -40 : t > STILL && t < STILL + 0.8 ? 120 : undefined,
        elbowL: yawn > 0.05 ? 10 : frozen ? 0 : t > DOESNT.start - 0.2 && t < SURE.end ? -80 : undefined,
        armR: reaching ? 168 : yawn > 0.05 ? 10 + yawn * 155 : frozen ? 150 : t > NOWATER.start - 0.1 && t < LOOKS[0] ? 92 : t > DOESNT.start - 0.2 && t < SURE.end ? -40 : undefined,
        elbowR: reaching ? 0 : yawn > 0.05 ? 10 : frozen ? 0 : t > NOWATER.start - 0.1 && t < LOOKS[0] ? -6 : t > DOESNT.start - 0.2 && t < SURE.end ? -80 : undefined,
        lean: strain * 6,
        slant: strain > 0.1 ? -0.8 : scared ? 0.8 : undefined,
        hop: bump(t, STILL, STILL + 0.4) * 30 * (t > STILL ? 1 : 0),
        wide: t > STARED && t < SHOUT ? 1 : frozen ? 0.9 : scared ? 1 : undefined,
        big: scared ? ramp(t, DIS - 0.1, DIS + 0.3) * 0.7 : 0,
        lookAt: t > STARED - 0.2 && t < SHOUT - 0.3 ? { at: [SX, SY] } : t > NOWATER.start && t < LOOKS[0] ? "EMMA" : t > SUDDENLY.start + 0.9 && t < HUGE_L.start ? { at: [SX, SY + 20] } : t > LOOKS[0] && t < SLEEPING.start ? "EMMA" : undefined,
        tilt: sleepy ? Math.sin(t * 1.4) * 6 : undefined,
        z: 2000,
      },
    ],
  ];
  if (emmaIn) {
    list.push([
      "EMMA",
      ew.x,
      990,
      {
        outfit: "pj",
        face: 1,
        walk: running ? ew.walk : 0,
        phase: ew.phase * 1.3,
        hop: running ? Math.abs(Math.sin(ew.phase * 1.3)) * 18 : bump(t, BUNNY + 0.3, BUNNY + 0.6) * 20,
        lean: running ? 8 : t > SURE.start - 0.1 && t < SURE.end + 0.3 ? 8 : 0,
        lookAt: emmaLook,
        tilt: lookStep === 0 ? -8 : lookStep === 1 ? 6 : lookStep === 2 ? -12 : t > SLEEPING.start && t < DOESNT.start ? 12 : undefined,
        brow: t > SURE.start - 0.1 && t < SURE.end + 0.3 ? 1 : lookStep === 2 && t < SLEEPING.start ? 0.8 : undefined,
        armL: frozen ? 150 : t > SURE.start - 0.1 && t < SURE.end + 0.3 ? 150 : undefined,
        elbowL: frozen ? 0 : t > SURE.start - 0.1 && t < SURE.end + 0.3 ? 120 : undefined,
        armR: frozen ? 150 : undefined,
        elbowR: frozen ? 0 : undefined,
        wide: frozen ? 1 : t > HEARD && t < L41.start ? 0.7 : undefined,
        expr: frozen ? "o" : scared ? "o" : undefined,
        big,
        slant: scared ? 0.7 : undefined,
        happy: t > SLEEPING.start && t < DOESNT.start ? true : undefined,
      },
    ]);
  }
  const cast = stage(t, list);
  const drop = lastDrop(t);
  const eh: Pt = [ew.x + 10, 990 - 396];
  const thinkS = hold(t, SLEEPING.start - 0.1, SLEEPING.start + 0.3, SURE.end - 0.2, SURE.end + 0.1);
  return (
    <Bathroom
      t={t}
      cam={cam}
      turn={turn}
      shine={0.5}
      curtain={0.2}
      children={<Stool x={STOOL_X} y={985} />}
      front={
        <g>
          {!(t >= L41.start && t < HUGE_L.start - 0.05) && <Actors list={cast} t={t} />}
          {/* yawn */}
          <Word x={mx + 230} y={420} s={hold(t, YAWNED, YAWNED + 0.25, SHUFFLED, SHUFFLED + 0.3) * 0.5} text="YAAAWN!" color="#c48cff" size={90} rot={-6} t={t} />
          {/* nothing… nothing… still nothing! */}
          <Dust x={SX + 4} y={SY + 12} t={t} at={NOTHING1} s={0.3} color="#e8e2f2" />
          <Dust x={SX + 4} y={SY + 12} t={t} at={NOTHING2} s={0.35} color="#e8e2f2" />
          <Dust x={SX + 4} y={SY + 12} t={t} at={STILL + 0.5} s={0.55} color="#e8e2f2" />
          <Word x={SX + 150} y={SY - 30} s={hold(t, NOTHING1, NOTHING1 + 0.2, TURN2 - 0.3, TURN2) * 0.38} text="nothing." color="#c6d3e3" size={90} rot={-6} t={t} />
          <Word x={SX + 150} y={SY - 10} s={hold(t, NOTHING2, NOTHING2 + 0.2, TURN3 - 0.3, TURN3) * 0.42} text="nothing!" color="#9fb4cc" size={90} rot={6} t={t} />
          <Word x={SX + 170} y={SY - 40} s={hold(t, STILL, STILL + 0.25, STARED, STARED + 0.3) * 0.5} text="STILL NOTHING!" color="#ff6f91" size={90} rot={-5} t={t} />
          {strain > 0.1 && <WaterDrop x={mx - 70} y={my - 470 + Math.sin(t * 6) * 4} r={11} color="#9fe0ff" s={strain} />}
          {/* Emma! */}
          <Word x={mx - 260} y={430} s={hold(t, SHOUT, SHOUT + 0.2, RUN.start + 0.5, RUN.start + 0.8) * 0.55} text="EMMA!" color="#ffb21f" size={100} rot={-8} t={t} />
          {/* the fluffy bunny slippers */}
          {running && <Dust x={ew.x - 60} y={990} t={t} at={RUN.start + 0.3 + Math.floor((t - RUN.start) / 0.35) * 0.35} s={0.4} />}
          <Pointer x={560} y={930} t={t} s={hold(t, BUNNY + 0.2, BUNNY + 0.4, WHAT1.start - 0.3, WHAT1.start) * 0.55} />
          <Sparkles x={560} y={970} t={t} r={90} n={6} on={hold(t, BUNNY, BUNNY + 0.3, WHAT1.start - 0.2, WHAT1.start + 0.2)} s={0.8} />
          {/* tap · Max · tap */}
          <Word x={eh[0] - 140} y={eh[1] - 10} s={hold(t, LOOKS[2] + 0.3, LOOKS[2] + 0.5, SLEEPING.start - 0.1, SLEEPING.start + 0.1) * 0.55} text="?" color="#ff5fa2" size={120} rot={-8} t={t} />
          {/* "Maybe the water is sleeping" */}
          <Thought x={300} y={330} s={thinkS} w={340} h={260} tx={eh[0] - 70} ty={eh[1] + 10} t={t}>
            <g transform="scale(0.8)">
              <SleepyTap t={t} />
            </g>
          </Thought>
          {/* drip… they froze… drip… drip */}
          {DRIPS.map((d, i) => (
            <DropFall key={i} x={SX} y0={SY - 4} y1={BASIN} t={t} t0={d - 0.25} t1={d} hang={0.8} s={0.7} />
          ))}
          {DRIPS.map((d, i) => (
            <Word key={`w${i}`} x={SX + 120 + i * 30} y={SY - 70 + i * 40} s={hold(t, d, d + 0.2, d + 1.4, d + 1.7) * (0.34 + i * 0.06)} text="drip" color="#8fdcff" size={90} rot={-6 + i * 6} t={t} />
          ))}
          {frozen && <Sparkles x={(mx + ew.x) / 2} y={600} t={t} r={320} n={9} color="#bff4ff" on={ramp(t, FROZE, FROZE + 0.3) * (1 - ramp(t, L41.start - 0.3, L41.start))} />}
          {/* the last drop */}
          {drop.on && <WaterDrop x={drop.p[0]} y={drop.p[1]} r={9} face happy={t < FELL} open={t > WOBBLED - 0.1 && t < FELL ? 1 : 0.9} sx={drop.sx} sy={drop.sy} />}
          {drop.on && t < FELL && <Sparkles x={drop.p[0]} y={drop.p[1]} t={t} r={26} n={4} on={0.8} s={0.3} />}
          {t > PLOP && t < PLOP + 1.6 && (
            <g>
              <Splash x={SX} y={BASIN} t={t} at={PLOP} s={0.5} />
              <Ripple x={SX} y={BASIN} t={t} at={PLOP} r={50} n={3} />
            </g>
          )}
          <Word x={SX + 85} y={BASIN - 40} s={hold(t, PLOP, PLOP + 0.2, HUGE_L.start - 0.2, HUGE_L.start) * 0.3} text="PLOP!" color="#38b6ff" size={90} rot={-8} t={t} />
          <Burst x={SX} y={BASIN - 10} t={t} at={PLOP} s={0.4} />
        </g>
      }
      overlay={<Vignette on={hold(t, SUDDENLY.start, SUDDENLY.start + 0.8, PLOP, PLOP + 0.6) * 0.9 + hold(t, DISAPPEAR.start, DISAPPEAR.start + 0.6, END + 1, END + 2) * 0.6} />}
    />
  );
};

export const S3Nothing: React.FC<SceneProps> = ({ t }) => {
  if (t < BATH_START) return <TownShot t={t} />;
  return <BathShot t={t} />;
};
