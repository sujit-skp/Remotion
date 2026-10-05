import React from "react";
import { random } from "remotion";
import { important } from "../../GoldenGoose/hide";
import { Cue, c, each, v } from "../cues";
import { BED_COLOURS, Flower, Garden, HOSE_REEL, WATERING_CAN, W as K } from "../places";
import { Burst, Hose, Pointer, Puddle, Sparkles, Thought, WaterDrop, WateringCan, Word } from "../props";
import { Actors, Cam, Opts, camAt, drift, stage, walker } from "../stage";
import { FONT, P, bump, clamp01, hold, ol, pop, ramp, track } from "../theme";
import { L, Name, S, W } from "../timing";
import { SceneProps } from "./types";

// 12. The Garden of Thirsty Plants — the rainbow beds and the colour join-in, everything droops, the giant snake-hose,
// "Wait!", the small watering can (not too much, not too little, just enough), the flowers lift, and one flower sneezes on everyone
const T0 = S(12).start;
const ARRIVE = L(223, "NARRATOR");
const LIST = [W(223, "red"), W(223, "yellow"), W(223, "pink"), W(223, "purple")];
const NAME = L(224, "NARRATOR");
const JOIN = [W(224, "red"), W(224, "yellow"), W(224, "pink"), W(224, "purple")];
const DROOP = L(225, "NARRATOR");
const NEED = L(226, "EMMA");
const HOSE = L(227, "NARRATOR");
const PICKED = W(227, "picked");
const BIG = W(227, "big");
const WIGGLED = W(227, "wiggled");
const WAIT = L(228, "WALLY");
const WHY = L(229, "EMMA");
const REALLY = L(230, "WALLY");
const AROUND = L(231, "NARRATOR");
const CAN = W(231, "small");
const PICK2 = W(231, "picked");
const ENOUGH = L(232, "EMMA");
const WATERED = L(233, "NARRATOR");
const BEATS = [W(233, "not", 0), W(233, "not", 1), W(233, "just")];
const LIFT = L(234, "NARRATOR");
const LIFTED = W(234, "lifted");
const SNEEZED = W(234, "sneezed");
const ACHOO = L(235, "FLOWER");
const AH = [W(235, "ah", 0), W(235, "ah", 1), W(235, "achoo")];
const JUST = L(236, "MAX");
const OOPS = L(237, "EMMA");
const SHOOK = W(238, "shook");
const SPRINKLED = W(238, "sprinkled");
const ACHOO2 = L(239, "FLOWER");
const LAUGH = L(240, "NARRATOR");
const PLANTS = L(241, "WALLY");
const FLOOD = W(241, "flood");
const USE = L(242, "EMMA");
const END = S(12).end;

const FEET = 1000;
const KS = 1.0; // kids' scale here
const FL: [number, number] = [1000, 1005]; // the sneezing FLOWER character
const FL_S = 1.1;
const FL_HEAD: [number, number] = [FL[0] - 6, FL[1] - 211];
const COLS = ["RED!", "YELLOW!", "PINK!", "PURPLE!"];
const HOSE_SPOT = 1300;
const BUSH: [number, number] = [HOSE_REEL.end[0] - 4, HOSE_REEL.end[1] + 26];
const SNEEZE1 = AH[2];
const SNEEZE2 = ACHOO2.start;

// ---------------------------------------------------------------- local pieces
// One bed of the Garden, redrawn on top bigger and bouncing (the colour join-in). Mirrors places.tsx FlowerBed's layout.
const BedPop: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly c: string; readonly s: number; readonly t: number; readonly droop: number; readonly n: number; readonly face: boolean; readonly seed: number; readonly a: number }> = ({
  x,
  y,
  w,
  c,
  s,
  t,
  droop,
  n,
  face,
  seed,
  a,
}) => {
  if (a <= 0.01) return null;
  return (
    <g>
      <ellipse cx={x} cy={y - 70 * s} rx={w * 0.62} ry={120 * s} fill="#ffffff" opacity={0.35 * a} />
      {new Array(n).fill(true).map((_, i) => {
        const k = random(`fb${seed}-${i}`);
        const d = clamp01((droop - (1 - k) * 0.45) / 0.55);
        const fx = x - w / 2 + (i + 0.5) * (w / n);
        const fy = y - 14 * s;
        const b = 1 + a * (0.22 + 0.14 * Math.abs(Math.sin(t * 9 + i * 0.8)));
        return (
          <g key={i} transform={`translate(${fx} ${fy}) scale(${b}) translate(${-fx} ${-fy})`}>
            <Flower x={fx} y={fy} s={s * (0.9 + k * 0.2)} t={face ? t + 0.5 : t} c={c} droop={d} face={face} ph={i + seed} />
          </g>
        );
      })}
      <Sparkles x={x} y={y - 120 * s} t={t} r={w * 0.5} n={5} s={a} />
    </g>
  );
};
// Every bed of colour `ci` that the join-in camera can see
const BedsOf: React.FC<{ readonly ci: number; readonly a: number; readonly t: number; readonly droop: number }> = ({ ci, a, t, droop }) => (
  <>
    {[3, 4, 5, 6, 7].map((i) =>
      BED_COLOURS[(i + 1) % 4] === BED_COLOURS[ci] ? <BedPop key={`b${i}`} x={-1100 + i * 440} y={800} w={400} c={BED_COLOURS[ci]} s={0.7} t={t} droop={droop} n={6} face={false} seed={i} a={a} /> : null,
    )}
    {[3, 4, 5, 6].map((i) =>
      BED_COLOURS[i % 4] === BED_COLOURS[ci] ? <BedPop key={`f${i}`} x={-880 + i * 440} y={890} w={420} c={BED_COLOURS[ci]} s={0.95} t={t} droop={droop} n={5} face seed={i + 20} a={a} /> : null,
    )}
  </>
);
const frontX = (ci: number) => [3, 4, 5, 6].map((i) => -880 + i * 440).find((_, k) => BED_COLOURS[(k + 3) % 4] === BED_COLOURS[ci]) ?? 960;

// Drops flung from (x, y) toward dir (deg, 0 = +x, 180 = −x) over a cone, falling under gravity
const DropSpray: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly at: number; readonly dir: number; readonly spread: number; readonly n: number; readonly speed: number; readonly seed: string; readonly life?: number }> = ({
  x,
  y,
  t,
  at,
  dir,
  spread,
  n,
  speed,
  seed,
  life = 1,
}) => {
  if (t < at || t > at + life + 0.5) return null;
  return (
    <g>
      {new Array(n).fill(true).map((_, i) => {
        const dl = random(`${seed}d${i}`) * 0.35;
        const u = (t - at - dl) / life;
        if (u <= 0 || u >= 1) return null;
        const a = ((dir + (random(`${seed}a${i}`) - 0.5) * spread) * Math.PI) / 180;
        const sp = speed * (0.55 + random(`${seed}s${i}`) * 0.45);
        const tt = u * life;
        return <WaterDrop key={i} x={x + Math.cos(a) * sp * tt} y={y + Math.sin(a) * sp * tt + 700 * tt * tt} r={7 + random(`${seed}r${i}`) * 5} alpha={1 - u * u * u} />;
      })}
    </g>
  );
};

// Three beats: not too much ✗, not too little ✗, just enough ✓
const AmountArt: React.FC<{ readonly t: number; readonly k: number[]; readonly out: number }> = ({ t, k, out }) => (
  <g opacity={1 - out}>
    {[0, 1, 2].map((i) => {
      const s = pop(t, k[i], 0.35);
      if (s <= 0.01) return null;
      const x = 560 + i * 260;
      const good = i === 2;
      const bg = good ? K.mint : K.pinkLight;
      const r = [40, 12, 26][i];
      return (
        <g key={i} transform={`translate(${x} 300) scale(${s * (good ? 1.1 + Math.sin(t * 6) * 0.03 : 1)})`}>
          <rect x={-110} y={-90} width={220} height={180} rx={34} fill={bg} {...ol(bg, 3)} />
          <WaterDrop x={0} y={-12} r={r} face={good} />
          {good ? (
            <path d="M40 30 L58 50 L92 10" stroke="#1faa5a" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <path d="M44 14 L84 54 M84 14 L44 54" stroke="#ff3b4f" strokeWidth={12} strokeLinecap="round" />
          )}
          <text y={74} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={good ? "#0f7a44" : K.pinkDeep}>
            {["TOO MUCH", "TOO LITTLE", "JUST ENOUGH"][i]}
          </text>
          {good && <Sparkles x={0} y={-10} t={t} r={110} n={5} />}
        </g>
      );
    })}
  </g>
);
const Amount = important(AmountArt);

// A small leafy bush that hides the hose nozzle lying on the ground
const Bush: React.FC<{ readonly t: number }> = ({ t }) => (
  <g transform={`translate(${BUSH[0]} ${BUSH[1]})`}>
    {[
      [-50, -10, 34],
      [0, -26, 42],
      [50, -10, 34],
      [-20, 4, 30],
      [26, 4, 30],
    ].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y + Math.sin(t * 2 + i) * 1.5} r={r} fill={i % 2 ? K.grassDeep : K.grass} {...ol(i % 2 ? K.grassDeep : K.grass)} />
    ))}
    {[-30, 10, 44].map((x, i) => (
      <circle key={i} cx={x} cy={-30 + (i % 2) * 14} r={7} fill={[K.pink, K.sunny, "#ffffff"][i]} {...ol([K.pink, K.sunny, "#ffffff"][i], 1.4)} />
    ))}
  </g>
);

// A soft rainbow arc (laughing moment)
const Rainbow: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly on: number }> = ({ x, y, r, on }) =>
  on <= 0.01 ? null : (
    <g opacity={on * 0.85}>
      {["#ff4d5e", "#ffa53d", "#ffd83a", "#5ade9c", "#3fa8ff", "#a35cff"].map((col, i) => {
        const rr = r - i * 16;
        return <path key={col} d={`M${x - rr} ${y} A${rr} ${rr} 0 0 1 ${x + rr} ${y}`} stroke={col} strokeWidth={16} fill="none" />;
      })}
    </g>
  );

const CAM: [number, Cam][] = [
  [T0, { x: 380, y: 560, z: 1.0 }],
  [ARRIVE.start, { x: 400, y: 560, z: 1.0 }],
  [W(223, "flowers") - 0.2, { x: 1000, y: 540, z: 1.0 }],
  [NAME.end, { x: 1000, y: 540, z: 1.0 }],
  [DROOP.end, { x: 1000, y: 580, z: 1.12 }],
  [NEED.end, { x: 1100, y: 585, z: 1.12 }],
  [HOSE.start, { x: 1150, y: 588, z: 1.15 }],
  [PICKED + 0.2, { x: 1200, y: 590, z: 1.2 }],
  [WAIT.start, { x: 1200, y: 590, z: 1.2 }],
  [WAIT.start + 0.4, { x: 1150, y: 590, z: 1.15 }],
  [AROUND.start + 1, { x: 1050, y: 590, z: 1.15 }],
  [CAN, { x: 760, y: 590, z: 1.15 }],
  [PICK2, { x: 680, y: 590, z: 1.2 }],
  [ENOUGH.end, { x: 720, y: 590, z: 1.18 }],
  [W(233, "flowers"), { x: 820, y: 600, z: 1.15 }],
  [LIFT.start, { x: 820, y: 600, z: 1.15 }],
  [LIFTED + 0.4, { x: 960, y: 560, z: 1.0 }],
  [SNEEZED - 0.4, { x: 960, y: 560, z: 1.0 }],
  [AH[0], { x: 900, y: 620, z: 1.3 }],
  [JUST.start, { x: 880, y: 610, z: 1.22 }],
  [OOPS.end, { x: 880, y: 600, z: 1.2 }],
  [SNEEZE2 + 0.3, { x: 900, y: 600, z: 1.2 }],
  [LAUGH.start + 0.3, { x: 960, y: 560, z: 1.05 }],
  [PLANTS.start + 0.5, { x: 900, y: 580, z: 1.12 }],
  [USE.start, { x: 860, y: 590, z: 1.15 }],
  [END, { x: 860, y: 590, z: 1.18 }],
];

export const S12Garden: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t, 0.8);
  const droop = Math.max(0.35 + ramp(t, W(225, "flowers"), DROOP.end) * 0.65 - ramp(t, LIFTED - 0.5, W(234, "heads") + 0.4), 0);
  const mx = walker(t, [
    [T0, -260],
    [W(223, "garden"), 300],
    [DROOP.end, 300],
    [PICKED + 0.6, 760],
    [CAN + 0.4, 760],
    [PICK2 + 0.4, 330],
    [WATERED.start, 330],
    [WATERED.start + 1.3, 470],
  ]);
  const ex = walker(t, [
    [T0 + 0.2, -440],
    [W(223, "garden") + 0.3, 520],
    [DROOP.end - 0.6, 520],
    [PICKED - 0.1, HOSE_SPOT],
    [CAN - 0.1, HOSE_SPOT],
    [PICK2 - 0.15, 610],
    [W(233, "watered"), 610],
    [W(233, "carefully"), 740],
  ]);
  const wx = walker(t, [
    [T0 + 0.5, -200],
    [W(223, "garden") + 0.6, 730],
    [WAIT.start - 0.3, 730],
    [WAIT.start + 0.15, 1170],
    [AROUND.start + 1, 1170],
    [PICK2, 650],
  ]);
  const wy = track(t, [
    [WAIT.start - 0.3, 770],
    [WAIT.start + 0.15, 720],
    [AROUND.start + 1, 720],
    [PICK2, 760],
  ]);

  // ---- Emma: hose → watering can
  const hasHose = t > PICKED + 0.1 && t < CAN - 0.1;
  const wiggle = clamp01(ramp(t, BIG - 0.2, WIGGLED) * (1 - ramp(t, WAIT.end, REALLY.start + 0.6)) + 0.12 * ramp(t, PICKED, PICKED + 0.5) * (1 - ramp(t, CAN - 0.5, CAN)));
  const zip = ramp(t, CAN - 0.1, CAN + 0.6); // the dropped hose slithers back into the bush
  const hasCan = t > PICK2 + 0.25;
  const pour = t < WATERED.start ? 0 : track(t, [
    [W(233, "watered") + 0.2, 0],
    [W(233, "watered") + 0.7, 0.62],
    [BEATS[0] - 0.2, 0.62],
    [BEATS[0] + 0.15, 1],
    [BEATS[1] - 0.25, 1],
    [BEATS[1] + 0.1, 0.42],
    [BEATS[2] - 0.25, 0.42],
    [BEATS[2] + 0.1, 0.68],
    [WATERED.end + 0.1, 0.68],
    [WATERED.end + 0.5, 0],
  ]);
  const crouch = hold(t, PICKED - 0.3, PICKED, PICKED + 0.2, PICKED + 0.5) * 0.7 + hold(t, PICK2 - 0.2, PICK2 + 0.05, PICK2 + 0.3, PICK2 + 0.6) * 0.8;
  const holdUp = hold(t, ENOUGH.start - 0.1, ENOUGH.start + 0.2, ENOUGH.end, ENOUGH.end + 0.3) + hold(t, USE.start - 0.1, USE.start + 0.2, END, END + 1);
  const watering = t > W(233, "carefully") - 0.2 && t < WATERED.end + 0.5;
  const laughing = t > LAUGH.start - 0.1 && t < PLANTS.start + 0.3;
  const joinIn = t > NAME.start && t < NAME.end + 0.2;
  const sad = t > DROOP.start + 0.6 && t < PICKED;
  const wet1 = ramp(t, SNEEZE1 + 0.2, SNEEZE1 + 0.6);
  const wet2 = ramp(t, SPRINKLED, SPRINKLED + 0.5);
  const wet = clamp01(wet1 * 0.6 + wet2 * 0.4);
  const flinch = (k: number) => Math.max(bump(t, SNEEZE1 + 0.1 + k, SNEEZE1 + 0.7 + k), bump(t, SPRINKLED + k, SPRINKLED + 0.6 + k), bump(t, SNEEZE2 + 0.1 + k, SNEEZE2 + 0.7 + k));

  let eArmR: number | undefined;
  let eElbowR: number | undefined;
  let eArmL: number | undefined;
  let eElbowL: number | undefined;
  let eHoldR: React.ReactNode;
  let eHoldBoth: React.ReactNode;
  if (hasHose) {
    eArmR = 30;
    eArmL = 30;
    eElbowR = -80;
    eElbowL = -80;
    eHoldBoth = <Hose s={1.8} t={t} wiggle={wiggle} aim={-6} len={300} />;
  } else if (hasCan) {
    const w = watering ? 1 : 0;
    eArmR = 20 + holdUp * 100 + w * 70;
    eElbowR = 10 - holdUp * 20 - w * 10;
    eHoldR = (
      <g transform={`scale(${hasCan && t < PICK2 + 0.6 ? pop(t, PICK2 + 0.25, 0.35) : 1})`}>
        <WateringCan s={0.85} t={t} pour={pour} />
      </g>
    );
  }
  const emmaFace = t < DROOP.end - 0.6 ? ex.face : t < PICKED - 0.1 ? 1 : t < CAN - 0.1 ? -1 : t < W(233, "watered") ? -1 : 1;
  const camLook = joinIn || (t > USE.start && t < END) ? ("cam" as const) : undefined;
  const lookAround = t > W(231, "looked") && t < CAN ? ({ at: [Math.sin((t - W(231, "looked")) * 4) > 0 ? 1400 : 500, 800] } as { at: [number, number] }) : undefined;
  const lookFlower = (t > AH[0] - 0.4 && t < JUST.end) || (t > SHOOK - 0.3 && t < LAUGH.start) ? "FLOWER" : undefined;
  const pointBed = joinIn ? 90 + Math.sin(t * 5) * 18 : undefined;

  // ---- the FLOWER
  const sneeze = Math.max(
    t < AH[2] + 0.6 ? Math.max(ramp(t, AH[0] - 0.1, AH[0] + 0.3) * 0.45, ramp(t, AH[1] - 0.1, AH[1] + 0.3) * 0.85, t >= AH[2] - 0.02 ? 1 : 0) * (1 - ramp(t, AH[2] + 0.5, AH[2] + 0.6)) : 0,
    t > SNEEZE2 - 0.5 && t < SNEEZE2 + 0.55 ? (t >= SNEEZE2 - 0.02 ? 1 : ramp(t, SNEEZE2 - 0.5, SNEEZE2 - 0.05) * 0.85) : 0,
  );
  const shake = hold(t, SHOOK - 0.1, SHOOK + 0.1, SPRINKLED + 0.6, SPRINKLED + 0.9);
  const flowerWet = ramp(t, BEATS[0], BEATS[0] + 0.8) * (1 - ramp(t, SPRINKLED, SPRINKLED + 0.8)) * 0.9;

  const list: [Name, number, number, Opts][] = [
    [
      "MAX",
      mx.x,
      FEET,
      {
        s: KS,
        face: mx.walk > 0.1 ? mx.face : 1,
        walk: mx.walk,
        phase: mx.phase,
        wet,
        armR: pointBed ?? (t > JUST.start && t < JUST.end + 0.2 ? 100 : undefined),
        elbowR: pointBed !== undefined ? 0 : t > JUST.start && t < JUST.end + 0.2 ? 0 : undefined,
        armL: flinch(0) > 0.1 ? 150 * flinch(0) : undefined,
        elbowL: flinch(0) > 0.1 ? 60 * flinch(0) : undefined,
        lookAt: camLook ?? lookFlower,
        expr: sad ? "sad" : flinch(0) > 0.3 ? "o" : laughing ? "grin" : undefined,
        slant: sad ? 0.8 : undefined,
        wide: t > SNEEZE1 && t < JUST.end ? 0.8 : undefined,
        happy: laughing ? true : undefined,
        hop: laughing ? Math.abs(Math.sin(t * 9)) * 16 : undefined,
      },
    ],
    [
      "EMMA",
      ex.x,
      FEET,
      {
        s: KS,
        face: emmaFace,
        walk: ex.walk,
        phase: ex.phase,
        crouch,
        wet,
        lean: hasHose ? Math.sin(t * 6) * 9 * wiggle : undefined,
        hop: hasHose ? Math.abs(Math.sin(t * 6.5)) * 14 * wiggle : laughing ? Math.abs(Math.sin(t * 9 + 1)) * 14 : undefined,
        armR: eArmR ?? (pointBed !== undefined ? 150 + Math.sin(t * 6) * 10 : undefined),
        elbowR: eElbowR ?? (pointBed !== undefined ? 10 : undefined),
        armL: eArmL ?? (t > OOPS.start && t < OOPS.start + 1.2 ? 150 : undefined),
        elbowL: eElbowL ?? (t > OOPS.start && t < OOPS.start + 1.2 ? -230 : undefined),
        holdR: eHoldR,
        holdBoth: eHoldBoth,
        lookAt: camLook ?? lookAround ?? lookFlower ?? (watering ? { at: FL_HEAD } : hasHose && wiggle > 0.4 ? { at: [ex.x - 300, 900] } : undefined),
        expr: sad ? "sad" : hasHose && wiggle > 0.5 ? "o" : undefined,
        slant: sad ? 0.8 : undefined,
        wide: hasHose && wiggle > 0.5 ? 0.7 : undefined,
        blush: hold(t, OOPS.start, OOPS.start + 0.3, OOPS.end, OOPS.end + 0.3),
        happy: laughing || (t > USE.start + 0.6 && t < END) ? true : undefined,
      },
    ],
    [
      "WALLY",
      wx.x,
      wy,
      {
        s: 0.95,
        face: t > WAIT.start - 0.3 && t < PICK2 - 0.6 ? 1 : wx.face,
        walk: wx.walk * 0.5,
        wet: 0,
        lookAt: camLook ?? lookFlower,
        armR: t > WAIT.start && t < WAIT.end + 0.4 ? 150 : undefined,
        happy: laughing ? true : undefined,
        hop: laughing ? Math.abs(Math.sin(t * 8)) * 18 : undefined,
        squash: flinch(0.05) * -0.4,
      },
    ],
    [
      "FLOWER",
      FL[0],
      FL[1],
      {
        s: FL_S,
        face: -1,
        droop: clamp01((droop - 0.2) / 0.8),
        sneeze,
        wet: flowerWet,
        tilt: shake * Math.sin(t * 26) * 22,
        lookAt: joinIn || (t > USE.start && t < END) ? "cam" : undefined,
        happy: laughing ? true : undefined,
        expr: t > SNEEZE1 + 0.6 && t < JUST.end ? "grin" : undefined,
        blush: hold(t, OOPS.start, OOPS.start + 0.3, OOPS.end, OOPS.end + 0.3),
        hop: joinIn ? Math.abs(Math.sin(t * 7)) * 10 : laughing ? Math.abs(Math.sin(t * 8)) * 12 : 0,
        auto: !(t > AH[0] - 0.2 && t < ACHOO.end + 0.4) && !(t > SNEEZE2 - 0.6 && t < ACHOO2.end + 0.3),
      },
    ],
  ];
  const cast = stage(t, list);

  const colA = (i: number) => Math.max(hold(t, LIST[i] - 0.05, LIST[i] + 0.15, LIST[i] + 0.55, LIST[i] + 0.8) * 0.7, hold(t, JOIN[i] - 0.08, JOIN[i] + 0.15, (JOIN[i + 1] ?? NAME.end + 0.6) - 0.35, (JOIN[i + 1] ?? NAME.end + 0.6) - 0.1));
  const word = (text: string, x: number, y: number, a: number, b: number, color: string, size = 90, rot = -6) => <Word x={x} y={y} s={pop(t, a, 0.3) * (1 - ramp(t, b - 0.2, b))} text={text} color={color} size={size} rot={rot} t={t} />;
  const handX = ex.x + emmaFace * 40 * KS;

  return (
    <Garden
      t={t}
      cam={cam}
      droop={droop}
      showCan={t < PICK2 + 0.25}
      behind={
        <g>
          <Rainbow x={FL[0] - 60} y={760} r={330} on={hold(t, LAUGH.start - 0.2, LAUGH.start + 0.4, PLANTS.start + 1, PLANTS.start + 1.6)} />
          {[0, 1, 2, 3].map((ci) => (
            <BedsOf key={ci} ci={ci} a={colA(ci)} t={t} droop={droop} />
          ))}
          <Puddle x={FL[0] - 20} y={FL[1] + 8} w={240} t={t} on={ramp(t, BEATS[0] + 0.3, BEATS[0] + 1)} />
        </g>
      }
      children={
        <g>
          <Bush t={t} />
          {/* the dropped hose zips back into the bush */}
          {zip > 0 && zip < 1 && (
            <g transform={`translate(${handX + (BUSH[0] - handX) * zip} ${820 + (BUSH[1] - 820) * zip}) scale(-1 1)`}>
              <Hose s={1.8 * (1 - zip * 0.8)} t={t} wiggle={1} aim={10} len={300 * (1 - zip)} />
            </g>
          )}
          <Actors list={cast} t={t} />
        </g>
      }
      front={
        <g>
          {/* sneezes + sprinkles */}
          <DropSpray x={FL_HEAD[0] - 30} y={FL_HEAD[1]} t={t} at={SNEEZE1} dir={195} spread={50} n={26} speed={900} seed="s1" />
          <DropSpray x={FL_HEAD[0]} y={FL_HEAD[1] - 30} t={t} at={SHOOK + 0.1} dir={-90} spread={300} n={30} speed={520} seed="sh" life={1.1} />
          <DropSpray x={FL_HEAD[0]} y={FL_HEAD[1] - 30} t={t} at={SPRINKLED} dir={-90} spread={300} n={24} speed={560} seed="sp" />
          <DropSpray x={FL_HEAD[0] - 30} y={FL_HEAD[1]} t={t} at={SNEEZE2} dir={200} spread={55} n={30} speed={1000} seed="s2" />
          {word("ACHOO!", 1220, 640, SNEEZE1, JUST.start + 0.5, P.water, 110, 6)}
          {word("Ah...", 1180, 600, AH[0], AH[1], K.sunny, 70, 4)}
          {word("ah...", 1220, 560, AH[1], AH[2], K.sunny, 80, -4)}
          {word("ACHOO!", 1220, 640, SNEEZE2, LAUGH.start + 0.3, K.aqua, 120, -6)}
          {word("SHAKE!", 1220, 600, SHOOK, SPRINKLED + 0.6, K.pink, 70, 5)}
          {/* colours */}
          {[0, 1, 2, 3].map((ci) => (
            <React.Fragment key={ci}>
              {word(COLS[ci], frontX(ci), 640, LIST[ci], LIST[ci] + 0.8, BED_COLOURS[ci], 64, -4)}
              {word(COLS[ci], frontX(ci), 660, JOIN[ci], (JOIN[ci + 1] ?? NAME.end + 0.6) - 0.1, BED_COLOURS[ci], 120, ci % 2 ? 5 : -5)}
            </React.Fragment>
          ))}
          {word("Say them with me!", 1100, 240, W(224, "name"), JOIN[0] - 0.1, K.sunny, 70, -3)}
          {word("Droop...", 1150, 330, W(225, "drooping"), NEED.end, K.lilac, 80, 4)}
          {word("WIGGLE WIGGLE!", 1180, 450, WIGGLED - 0.3, WAIT.start + 0.2, K.mint, 70, -6)}
          {word("WAIT!", 1270, 420, WAIT.start, WHY.end, K.coral, 100, 6)}
          {word("?", 1430, 560, WHY.start, REALLY.start + 0.3, K.sunny, 100, 8)}
          <Pointer x={WATERING_CAN.x} y={WATERING_CAN.y - 150} t={t} s={hold(t, CAN - 0.2, CAN + 0.1, PICK2 - 0.3, PICK2)} color={K.coral} />
          <Sparkles x={WATERING_CAN.x} y={WATERING_CAN.y - 60} t={t} r={90} n={5} s={hold(t, CAN - 0.2, CAN + 0.2, PICK2, PICK2 + 0.3)} />
          <Burst x={handX + emmaFace * 30} y={840} t={t} at={PICK2 + 0.2} s={0.9} />
          {word("Just right!", 700, 470, ENOUGH.start, ENOUGH.end + 0.4, K.sunny, 64, -4)}
          <Amount t={t} k={BEATS} out={ramp(t, LIFT.start, LIFT.start + 0.4)} />
          <Sparkles x={960} y={760} t={t} r={700} n={14} s={hold(t, LIFTED - 0.2, LIFTED + 0.5, SNEEZED, SNEEZED + 0.4)} />
          {word("Ha ha ha!", 960, 300, LAUGH.start, PLANTS.start + 0.6, K.sunny, 90, -4)}
          <Thought x={1300} y={330} s={pop(t, FLOOD - 0.3, 0.4) * (1 - ramp(t, USE.start, USE.start + 0.3))} w={360} h={250} tx={wx.x + 60} ty={wy - 170} t={t}>
            <g>
              <Flower x={0} y={40} s={0.8} t={t} c={K.flowerPink} droop={0.3} face />
              <path d={`M-150 ${20 + Math.sin(t * 3) * 4} Q-75 0 0 20 Q75 40 150 20 L150 80 L-150 80Z`} fill={P.water} opacity={0.85} {...ol(P.water)} />
              <path d="M90 -90 L140 -40 M140 -90 L90 -40" stroke="#ff3b4f" strokeWidth={14} strokeLinecap="round" />
            </g>
          </Thought>
          {word("JUST ENOUGH!", 860, 430, W(242, "only"), END + 1, K.mint, 80, -5)}
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- sound
export const S12_CUES: Cue[] = [
  c(T0 + 0.5, "footsteps", 2.5, 0.6),
  c(W(223, "garden"), v("heavenly-shimmer", 3), 2, 0.6),
  c(W(223, "flowers"), "tweet", 2, 0.6),
  ...LIST.map((at) => c(at, v("pop-synth", 3), 0.8, 0.7)),
  c(W(224, "name"), "ding-synth", 1, 0.6),
  ...JOIN.map((at, i) => c(at, ["pop", "pop-small", "pop", "pop-small"][i], 1)),
  ...JOIN.map((at, i) => c(at + 0.1, ["ding", "ding-synth1", "ding-synth2", "ding"][i], 1, 0.6)),
  c(W(225, "drooping"), "sad-trombone", 2.2, 0.6),
  c(NEED.start + 0.2, "footsteps", 1.5, 0.5),
  c(PICKED, "pop-small", 1),
  c(BIG, "boing", 1, 0.5),
  c(WIGGLED, "whoosh-synth", 1, 0.6),
  c(WIGGLED + 0.5, "spray", 1.5, 0.5),
  c(WAIT.start, "record-scratch", 1, 0.6),
  c(WHY.start, "boing", 0.8, 0.4),
  c(W(231, "looked"), "swipe", 1, 0.5),
  c(CAN - 0.1, "whoosh-synth1", 0.8, 0.6),
  c(CAN, v("heavenly-shimmer", 3), 1.5, 0.6),
  c(CAN + 0.6, "footsteps", 1.6, 0.5),
  c(PICK2 + 0.2, "pop", 1),
  c(ENOUGH.start + 0.3, "ding", 1, 0.7),
  c(W(233, "watered") + 0.4, "pour", 2.6, 0.7),
  ...BEATS.map((at, i) => c(at, ["buzzer-wrong", "buzzer-wrong", "ding"][i], 1, i < 2 ? 0.35 : 0.8)),
  c(BEATS[0] + 0.15, "splash", 1, 0.6),
  c(BEATS[2] + 0.2, "pour", 1.2, 0.6),
  c(LIFTED, v("heavenly-shimmer", 3), 2, 0.7),
  c(LIFTED + 0.3, "tweet", 2, 0.6),
  ...each([W(234, "heads") - 0.3, W(234, "heads")], "pop-small", 0.8, 0.6),
  c(SNEEZED, "boing", 0.8, 0.5),
  c(SNEEZE1, "splash1", 1.2),
  c(SNEEZE1 + 0.25, "spray", 1, 0.6),
  c(JUST.start, "gasp", 1, 0.5),
  c(OOPS.start, "pop-small", 1, 0.6),
  c(SHOOK, "bubbles", 1.2, 0.6),
  c(SPRINKLED, v("drip", 3), 1),
  c(SPRINKLED + 0.3, "spray", 1.2, 0.5),
  c(SNEEZE2, "splash", 1.2),
  c(SNEEZE2 + 0.2, "boing", 0.8, 0.5),
  c(LAUGH.start, "cheer", 1.8, 0.6),
  c(PLANTS.start + 0.3, "tweet", 1.5, 0.4),
  c(FLOOD - 0.2, "pop-small", 1, 0.6),
  c(FLOOD + 0.1, "splash1", 1, 0.5),
  c(W(242, "only"), "ding-synth", 1, 0.7),
  c(USE.end - 0.2, v("heavenly-shimmer", 3), 1.5, 0.5),
];
