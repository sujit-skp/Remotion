import React from "react";
import { Chicken, ol } from "../cast";
import { Cue, c, each, v } from "../cues";
import { Burst, Dust, GoldenEgg, Question, RainCloud, Thought, Twinkles, VegBasket, Word } from "../props";
import { Actors, Cam, Opts, camAt, drift, stage, walker } from "../stage";
import { FONT, Pt, easeOut, hold, pop, ramp, window4 } from "../theme";
import { L, Name, S, W } from "../timing";
import { BarnInside, FARM_S, Farm, House, NEST, PondReeds, SKY, SPOT, skyAt } from "../world";
import { SceneProps } from "./S1Hook";

// 11. Empty Nests — the night search with a lantern, Goldie found shivering in the reeds at dawn, she comes home but
// hides in the barn corner; morning after morning the nest stays empty ("Do you know why?"); Jack's sorry, and a tear.
const START = S(11).start;
const END = S(11).end;
const SEARCH = L(135, "NARRATOR");
const FIELDS = W(135, "He", 0);
const POND_T = W(135, "He", 1);
const LAST = W(135, "At");
const SUN = W(135, "sun");
const FOUND = W(135, "found");
const SHIVER = W(135, "shivering");
const SORRY1 = L(136, "JACK");
const PLEASE = W(136, "Please");
const HOME = W(136, "home");
const CAME = L(137, "NARRATOR");
const BUT = W(137, "But");
const STAYED = W(137, "stayed");
const BARN = W(137, "barn");
const WOULDNT = W(137, "wouldn't");
const M1 = L(138, "NARRATOR");
const RAN = W(138, "ran");
const NOEGG1 = W(138, "But");
const NO1 = W(138, "no");
const WAITED = W(138, "waited");
const NOTHING1 = W(138, "Nothing");
const M2 = L(139, "NARRATOR");
const STILL = W(139, "there");
const NO2 = W(139, "no");
const M3 = W(139, "And");
const NOTHING3 = W(139, "nothing");
const WHY = L(140, "NARRATOR");
const WHYQ = W(140, "why");
const WHEN = W(140, "When");
const FRIGHT = W(140, "frightened");
const LAY = W(140, "lay");
const SAT = L(141, "NARRATOR");
const HEAD = W(141, "head");
const DONE = L(142, "JACK");
const HOMEJ = W(142, "home");
const FOOD = W(142, "food");
const MORE = W(142, "more");
const WANTED = L(143, "JACK");
const ONCE = W(143, "once");
const HONK = L(144, "GOLDIE");
const SORRY = L(145, "JACK");
const SO = W(145, "so", 0);

// the outside shots: [from, to)
const A_END = BUT - 0.1;
const DAY1: [number, number] = [M1.start - 0.05, NOEGG1 - 0.1];
const DAY2: [number, number] = [M2.start - 0.05, STILL - 0.15];
const DAY3: [number, number] = [M3 - 0.1, NOTHING3 - 0.35];
const POND_CUT = POND_T - 0.15;
const HOME_CUT = CAME.start - 0.05;
const outside = (t: number) => t < A_END || (t >= DAY1[0] && t < DAY1[1]) || (t >= DAY2[0] && t < DAY2[1]) || (t >= DAY3[0] && t < DAY3[1]);
const dayOf = (t: number) => (t >= DAY3[0] ? 3 : t >= DAY2[0] ? 2 : 1);

// where Goldie hides (right-hand reeds of the pond) and where Jack kneels
const HIDE: Pt = [4472, 958];
const KNEEL_X = 4262;
const POND_Y = 1062;

// Inside the barn: Goldie's corner, the hay bale Jack sits on
const CORNER: Pt = [1830, 962];
const BALE: Pt = [900, 990];

// ---------------------------------------------------------------- small props for this scene
// A farm lantern hanging from the hand (origin at the hand)
const Lantern: React.FC<{ readonly t: number }> = ({ t }) => (
  <g transform="translate(0 6)">
    <path d="M-16 18 Q0 -14 16 18" stroke="#5a4636" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M-24 18 L24 18 L18 30 L-18 30Z" fill="#6a5a4a" {...ol("#6a5a4a", 2)} />
    <rect x={-20} y={30} width={40} height={56} rx={10} fill="#ffe7a0" {...ol("#e0b84a", 2.2)} />
    <ellipse cx={0} cy={60 + Math.sin(t * 9) * 1.5} rx={8} ry={14 + Math.sin(t * 13) * 2} fill="#ffb33a" />
    <ellipse cx={0} cy={64} rx={4} ry={7} fill="#fff6c8" />
    <path d="M-20 44 L20 44 M-20 72 L20 72" stroke="#c9a040" strokeWidth={3} opacity={0.6} />
    <rect x={-24} y={86} width={48} height={12} rx={4} fill="#6a5a4a" {...ol("#6a5a4a", 2)} />
  </g>
);
// A hay bale to sit on (origin at its bottom centre)
const Bale: React.FC<{ readonly x: number; readonly y: number; readonly w?: number }> = ({ x, y, w = 190 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-72} width={w} height={72} rx={14} fill="#f2cf6b" {...ol("#f2cf6b", 2.2)} />
    <path d={`M${-w / 2} -38 L${w / 2} -38`} stroke="#c9963a" strokeWidth={5} />
    {[-0.3, 0, 0.3].map((k) => (
      <path key={k} d={`M${k * w - 8} -60 l14 -10 M${k * w + 10} -18 l12 -8`} stroke="#d6a93a" strokeWidth={4} strokeLinecap="round" />
    ))}
  </g>
);
// A little clock with racing hands ("He waited")
const Clock: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly spin: number }> = ({ x, y, s, spin }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={70} fill="#fff8e6" {...ol("#e8c98a", 4)} />
      <circle r={58} fill="none" stroke="#e8c98a" strokeWidth={3} />
      {new Array(12).fill(true).map((_, i) => (
        <circle key={i} cx={Math.sin((i * Math.PI) / 6) * 48} cy={-Math.cos((i * Math.PI) / 6) * 48} r={i % 3 ? 3 : 5} fill="#a8774a" />
      ))}
      <path d={`M0 0 L${Math.sin(spin / 12) * 28} ${-Math.cos(spin / 12) * 28}`} stroke="#5a3a22" strokeWidth={7} strokeLinecap="round" />
      <path d={`M0 0 L${Math.sin(spin) * 42} ${-Math.cos(spin) * 42}`} stroke="#e8473c" strokeWidth={5} strokeLinecap="round" />
      <circle r={7} fill="#5a3a22" />
    </g>
  );
// A dashed "missing egg" outline in the nest that fades away
const GhostEgg: React.FC<{ readonly x: number; readonly y: number; readonly o: number }> = ({ x, y, o }) =>
  o <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(1.2)`} opacity={o}>
      <path d="M0 -72 C26 -72 42 -40 40 -20 C38 0 20 6 0 6 C-20 6 -38 0 -40 -20 C-42 -40 -26 -72 0 -72Z" fill="#ffffff" fillOpacity={0.25} stroke="#c9963a" strokeWidth={4} strokeDasharray="10 9" />
    </g>
  );
// A red cross over something ("no eggs")
const Cross: React.FC<{ readonly s: number }> = ({ s }) =>
  s <= 0.01 ? null : (
    <g transform={`scale(${s})`}>
      <path d="M-50 -50 L50 50 M50 -50 L-50 50" stroke="#c94545" strokeWidth={22} strokeLinecap="round" />
      <path d="M-50 -50 L50 50 M50 -50 L-50 50" stroke="#ff6b6b" strokeWidth={14} strokeLinecap="round" />
    </g>
  );
// A day counter card in screen space
const DayCard: React.FC<{ readonly n: number; readonly s: number }> = ({ n, s }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(230 140) scale(${s}) rotate(-3)`}>
      <rect x={-160} y={-62} width={320} height={124} rx={34} fill="#fff6d8" {...ol("#ffd27a", 4)} />
      <rect x={-148} y={-50} width={296} height={100} rx={26} fill="none" stroke="#ffffff" strokeWidth={3} strokeDasharray="10 8" />
      <g transform="translate(-92 0)">
        {new Array(8).fill(true).map((_, i) => (
          <path key={i} transform={`rotate(${i * 45})`} d="M0 -30 L0 -42" stroke="#ffb02e" strokeWidth={6} strokeLinecap="round" />
        ))}
        <circle r={22} fill="#ffd23f" {...ol("#ffd23f", 2.5)} />
      </g>
      <text x={34} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={64} fill="#5a3a22">
        Day {n}
      </text>
    </g>
  );
// A tear drop (world coords)
const Tear: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly o: number }> = ({ x, y, s, o }) =>
  o <= 0.01 ? null : (
    <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -16 Q-11 0 -9 6 Q0 16 9 6 Q11 0 0 -16Z" fill="#8fd6ff" {...ol("#8fd6ff", 1.6)} opacity={o} />
  );

// Where Jack's hand is (world), for the lantern glow
const jackHand = (x: number, y: number, s: number, face: number, a: number, e: number, side: number, drop = 0): Pt => {
  const r = (d: number) => (d * Math.PI) / 180;
  const sh: Pt = [80 * side, -312];
  const el: Pt = [sh[0] + side * Math.sin(r(a)) * 84, sh[1] + Math.cos(r(a)) * 84];
  const h: Pt = [el[0] + side * Math.sin(r(a + e)) * 80, el[1] + Math.cos(r(a + e)) * 80];
  return [x + face * s * h[0], y + s * (h[1] + drop)];
};
const toScreen = (cam: Cam, [x, y]: Pt): Pt => [960 + (x - cam.x) * cam.z, 540 + (y - cam.y) * cam.z];

// ---------------------------------------------------------------- outside: the night search, the pond at dawn, the walk home, the mornings
const OUT_CAM: [number, Cam][] = [
  [START, { x: 980, y: 620, z: 0.95 }],
  [FIELDS - 0.3, { x: 1260, y: 700, z: 1.25 }],
  [POND_CUT, { x: 1320, y: 730, z: 1.4 }],
  [POND_CUT, { x: 3900, y: 720, z: 1.15 }],
  [LAST, { x: 4150, y: 740, z: 1.2 }],
  [FOUND - 0.3, { x: 4260, y: 780, z: 1.3 }],
  [SHIVER + 0.4, { x: 4430, y: 850, z: 2.2 }],
  [SORRY1.start + 0.4, { x: 4430, y: 850, z: 2.2 }],
  [SORRY1.start + 1.4, { x: 4370, y: 850, z: 1.75 }],
  [HOME_CUT, { x: 4380, y: 860, z: 1.85 }],
  [HOME_CUT, { x: 2660, y: 720, z: 1.2 }],
  [A_END, { x: 2460, y: 720, z: 1.25 }],
  [DAY1[0], { x: 1350, y: 600, z: 0.78 }],
  [DAY1[1], { x: 1600, y: 640, z: 0.9 }],
  [DAY2[0], { x: 1500, y: 640, z: 0.95 }],
  [DAY2[1], { x: 1580, y: 660, z: 1.05 }],
  [DAY3[0], { x: 1300, y: 560, z: 0.72 }],
  [DAY3[1], { x: 1350, y: 580, z: 0.76 }],
];

const Outside: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, OUT_CAM), t, 0.7);
  const atPond = t >= POND_CUT && t < HOME_CUT;
  const walkHome = t >= HOME_CUT && t < A_END;
  const day = t >= A_END;
  const sky = day
    ? skyAt(t, [
        [[DAY1[0], DAY2[0], DAY3[0]][dayOf(t) - 1], SKY.dawn],
        [[DAY1[0], DAY2[0], DAY3[0]][dayOf(t) - 1] + 1.8, SKY.day],
      ])
    : walkHome
      ? skyAt(t, [
          [HOME_CUT, SKY.dawn],
          [A_END + 1, SKY.day],
        ])
      : skyAt(t, [
          [LAST, SKY.night],
          [SUN + 1, SKY.dawn],
        ]);
  const s = FARM_S.JACK;
  const list: [Name, number, number, Opts][] = [];
  let lamp: Pt | null = null;
  let houseDoor = 0;
  let barnDoor = 0;

  if (!day && !atPond && !walkHome) {
    // night: out of the house, into the fields, the lantern held high
    const j = walker(t, [
      [START, 860],
      [FIELDS - 0.2, 1300],
    ]);
    const looking = t > FIELDS - 0.1;
    const face = looking ? (t < FIELDS + 1.2 ? 1 : t < FIELDS + 2.1 ? -1 : 1) : j.face;
    const armL = looking ? 150 : 60;
    const elbowL = looking ? -10 : 20;
    const y = 1000;
    list.push(["JACK", j.x, y, { s, face, walk: j.walk, phase: j.phase, armL, elbowL, holdL: <Lantern t={t} />, newBoots: true, slant: 0.8, expr: "sad", lookAt: looking ? [0.6, -0.4] : [0.5, 0], lean: looking ? 0 : 4 }]);
    lamp = jackHand(j.x, y, s, face, armL, elbowL, -1);
  } else if (atPond) {
    const j = walker(t, [
      [POND_CUT, 3700],
      [LAST - 0.2, 4100],
      [LAST + 0.6, 4100],
      [FOUND - 0.2, KNEEL_X],
    ]);
    const kneel = hold(t, PLEASE - 0.4, PLEASE + 0.2, HOME_CUT + 1, HOME_CUT + 2);
    const raised = t < FOUND;
    const reach = hold(t, PLEASE - 0.1, PLEASE + 0.5, HOME_CUT + 1, HOME_CUT + 2);
    const armL = raised ? 150 : 20;
    const elbowL = raised ? -10 : 6;
    const lookAround = t > LAST - 0.2 && t < LAST + 0.6;
    list.push([
      "JACK",
      j.x,
      POND_Y,
      {
        s,
        face: lookAround ? -1 : 1,
        walk: j.walk,
        phase: j.phase,
        armL,
        elbowL,
        holdL: <Lantern t={t} />,
        armR: reach > 0 ? 20 + reach * 55 : undefined,
        elbowR: reach > 0 ? 10 - reach * 14 : undefined,
        crouch: kneel * 0.75,
        lean: kneel * 6,
        newBoots: true,
        wide: t > FOUND && t < SORRY1.start ? 0.7 : undefined,
        expr: t > FOUND && t < SORRY1.start ? "o" : "sad",
        slant: 0.8,
        lookAt: t > FOUND - 0.3 ? "GOLDIE" : [0.5, -0.3],
      },
    ]);
    lamp = jackHand(j.x, POND_Y, s, lookAround ? -1 : 1, armL, elbowL, -1, kneel * 0.75 * 74);
    // Goldie: shivering in the reeds; at "home" she takes a step out toward him
    const out = easeOut(ramp(t, HOME + 0.1, HOME + 1.2));
    const shiver = 1 - out * 0.7;
    list.push([
      "GOLDIE",
      HIDE[0] - out * 70 + Math.sin(t * 46) * 2.2 * shiver,
      HIDE[1],
      {
        s: FARM_S.GOLDIE,
        face: -1,
        walk: out > 0 && out < 1 ? 1 : 0,
        phase: t * 9,
        neck: -0.6 + ramp(t, PLEASE, HOME + 0.6) * 0.5,
        droop: 0.6 - out * 0.3,
        puff: 0.35 * shiver,
        wide: t < SORRY1.start ? 0.7 : 0.2,
        slant: 0.9,
        lookAt: t > FOUND ? "JACK" : [0.5, 0.2],
      },
    ]);
  } else if (walkHome) {
    // the walk home: Jack ahead, Goldie a step behind, both heads low
    const j = walker(t, [
      [HOME_CUT, 2760],
      [A_END, 2290],
    ]);
    const g = walker(t, [
      [HOME_CUT, 2915],
      [A_END, 2450],
    ]);
    list.push(["JACK", j.x, 962, { s, face: -1, walk: j.walk, phase: j.phase, newBoots: true, tilt: 6, slant: 0.7, expr: "sad", lookAt: t < CAME.start + 1.3 ? "GOLDIE" : [0.5, 0.4] }]);
    list.push(["GOLDIE", g.x, 958, { s: FARM_S.GOLDIE, face: -1, walk: g.walk, phase: t * 9, neck: -0.5, droop: 0.4, slant: 0.7 }]);
    barnDoor = ramp(t, HOME_CUT, HOME_CUT + 0.8);
  } else {
    // the mornings
    const n = dayOf(t);
    if (n === 1) {
      const j = walker(t, [
        [RAN - 0.45, SPOT.door],
        [NOEGG1 - 0.3, 1930],
      ]);
      const outU = ramp(t, RAN - 0.45, RAN + 0.1);
      if (t > RAN - 0.45) list.push(["JACK", j.x, 820 + outU * 130, { s, face: 1, walk: j.walk, phase: j.phase * 1.3, lean: 8, armL: 30 + Math.sin(j.phase * 1.3) * 25, armR: 30 - Math.sin(j.phase * 1.3) * 25, newBoots: true, brow: 0.4, lookAt: [1, 0] }]);
      houseDoor = hold(t, RAN - 0.8, RAN - 0.5, RAN + 0.3, RAN + 0.7);
      barnDoor = ramp(t, RAN + 0.9, NOEGG1 - 0.5);
    } else if (n === 2) {
      const j = walker(t, [
        [DAY2[0], 1440],
        [DAY2[1], 1760],
      ]);
      list.push(["JACK", j.x, 952, { s, face: 1, walk: j.walk * 0.8, phase: j.phase, newBoots: true, tilt: 8, slant: 0.9, expr: "sad", lookAt: [0.5, 0.6] }]);
      barnDoor = ramp(t, DAY2[1] - 0.8, DAY2[1]);
    }
  }
  const cast = stage(t, list);
  const night = sky.night;
  const lampS = lamp ? toScreen(cam, [lamp[0], lamp[1] + 50 * s]) : null;
  const d0 = day ? [DAY1[0], DAY2[0], DAY3[0]][dayOf(t) - 1] : 0;
  const crow = day ? hold(t, d0 + 0.4, d0 + 0.6, d0 + 1.8, d0 + 2.1) : 0;

  return (
    <Farm
      t={t}
      cam={cam}
      sky={sky}
      fixed={1}
      rich={1}
      lit={night > 0.3 ? 1 : 0}
      houseDoor={houseDoor}
      barnDoor={barnDoor}
      behind={
        <g transform={`translate(${SPOT.house} 214) scale(0.8)`}>
          <Chicken t={t} rooster body="#f2f0ea" crow={crow} />
        </g>
      }
      children={
        <>
          <Actors list={cast} t={t} />
          {!day && !atPond && !walkHome && (
            <>
              <Question x={1180} y={580} s={hold(t, FIELDS + 0.3, FIELDS + 0.6, POND_CUT - 0.6, POND_CUT - 0.3) * 0.7} t={t} />
              <Question x={1440} y={560} s={hold(t, FIELDS + 0.9, FIELDS + 1.2, POND_CUT - 0.6, POND_CUT - 0.3) * 0.55} t={t + 1} />
            </>
          )}
          {atPond && (
            <>
              <Question x={4020} y={720} s={hold(t, LAST - 0.1, LAST + 0.2, FOUND - 0.5, FOUND - 0.2) * 0.6} t={t} />
              <Word x={4290} y={690} s={pop(t, FOUND, 0.3) * (1 - ramp(t, SORRY1.start - 0.3, SORRY1.start))} text="!" size={90} color="#ffd23f" rot={6} />
              {/* shiver lines either side of Goldie */}
              {t < HOME + 0.4 &&
                [-1, 1].map((k) => (
                  <path
                    key={k}
                    d={`M${HIDE[0] + k * 92} ${HIDE[1] - 150} q${k * 10} 12 0 24 q${-k * 10} 12 0 24`}
                    stroke="#9fd8f0"
                    strokeWidth={4}
                    fill="none"
                    strokeLinecap="round"
                    opacity={window4(t, SHIVER - 0.4, SHIVER, HOME, HOME + 0.4) * (0.6 + Math.sin(t * 20) * 0.4)}
                  />
                ))}
            </>
          )}
        </>
      }
      front={atPond ? <PondReeds t={t} night={night} side={1} front /> : undefined}
      overlay={
        <>
          <defs>
            <radialGradient id="s11Lamp">
              <stop offset="0" stopColor="#ffe9a0" stopOpacity="0.85" />
              <stop offset="0.35" stopColor="#ffc85a" stopOpacity="0.35" />
              <stop offset="1" stopColor="#ffc85a" stopOpacity="0" />
            </radialGradient>
          </defs>
          {lampS && night > 0.02 && <circle cx={lampS[0]} cy={lampS[1]} r={300 * cam.z * (1 + Math.sin(t * 7) * 0.03)} fill="url(#s11Lamp)" opacity={night} style={{ mixBlendMode: "screen" }} />}
          {/* fireflies over the night fields */}
          {night > 0.3 &&
            new Array(9).fill(true).map((_, i) => {
              const x = (i * 263 + t * (18 + i * 3)) % 1920;
              const y = 520 + ((i * 97) % 380) + Math.sin(t * 1.3 + i) * 30;
              return <circle key={i} cx={x} cy={y} r={5} fill="#fff6a0" opacity={night * (0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i)))} />;
            })}
          {day && <DayCard n={dayOf(t)} s={pop(t, d0 + 0.25, 0.35)} />}
        </>
      }
    />
  );
};

// ---------------------------------------------------------------- inside the barn
const IN_CAM: [number, Cam][] = [
  [A_END, { x: 1250, y: 660, z: 1.0 }],
  [DAY1[0], { x: 1430, y: 690, z: 1.2 }],
  [DAY1[1], { x: 1240, y: 740, z: 1.5 }],
  [WAITED - 0.3, { x: 1180, y: 700, z: 1.3 }],
  [DAY2[0], { x: 1200, y: 700, z: 1.35 }],
  [DAY2[1], { x: 1240, y: 760, z: 1.55 }],
  [DAY3[0], { x: 1240, y: 800, z: 1.9 }],
  [DAY3[1], { x: 1120, y: 720, z: 1.5 }],
  [WHY.start - 0.1, { x: 1150, y: 720, z: 1.45 }],
  [WHYQ, { x: 1720, y: 700, z: 1.55 }],
  [SAT.start - 0.1, { x: 1740, y: 690, z: 1.6 }],
  [SAT.start - 0.1, { x: 1080, y: 720, z: 1.4 }],
  [HEAD, { x: 990, y: 700, z: 1.7 }],
  [DONE.start + 0.6, { x: 980, y: 620, z: 1.4 }],
  [WANTED.end, { x: 1000, y: 630, z: 1.42 }],
  [HONK.start - 0.1, { x: 1380, y: 660, z: 1.0 }],
  [SORRY.start + 0.4, { x: 1380, y: 660, z: 1.0 }],
  [SO, { x: 960, y: 650, z: 1.95 }],
  [END, { x: 955, y: 650, z: 2.05 }],
];

const Inside: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, IN_CAM), t, 0.6);
  const corner = t < DAY1[0];
  const nest1 = t >= DAY1[1] && t < DAY2[0];
  const nest2 = t >= DAY2[1] && t < DAY3[0];
  const final = t >= SAT.start - 0.1;
  // Jack
  let jack: Opts & { x: number; y: number } = { x: 1000, y: 990 };
  if (corner) {
    const j = walker(t, [
      [A_END, 640],
      [STAYED, 1000],
    ]);
    jack = { x: j.x, y: 990, face: 1, walk: j.walk, phase: j.phase, slant: 0.8, expr: "sad", lookAt: "GOLDIE", armR: hold(t, BARN, BARN + 0.4, WOULDNT + 0.3, WOULDNT + 0.8) * 50 + 10, elbowR: 10 };
  } else if (nest1) {
    const j = walker(t, [
      [DAY1[1], 1020],
      [WAITED - 0.2, 1020],
      [WAITED + 0.5, BALE[0]],
    ]);
    const sit = ramp(t, WAITED + 0.5, WAITED + 0.9);
    jack = {
      x: j.x,
      y: BALE[1] + sit * 4,
      face: 1,
      walk: sit > 0 ? 0 : j.walk,
      phase: j.phase,
      seat: sit,
      lean: t < WAITED ? 10 : 0,
      wide: t > NO1 && t < WAITED ? 0.6 : undefined,
      expr: t > NO1 ? "sad" : undefined,
      slant: t > NO1 ? 0.8 : 0,
      lookAt: t > NOTHING1 ? [0.4, 0.6] : { at: [NEST.x, NEST.y - 20] },
      armL: sit > 0.5 ? 20 : undefined,
      elbowL: sit > 0.5 ? -50 : undefined,
      armR: sit > 0.5 ? 20 : undefined,
      elbowR: sit > 0.5 ? -50 : undefined,
    };
  } else if (nest2) {
    jack = { x: 1010, y: 990, face: 1, tilt: 8, lean: 4, slant: 1, expr: "sad", lookAt: { at: [NEST.x, NEST.y] } };
  } else {
    // sitting on the bale beside the empty nest
    const lift = hold(t, HONK.start - 0.2, HONK.start + 0.3, END, END + 1);
    jack = {
      x: BALE[0],
      y: BALE[1] + 4,
      face: 1,
      seat: 1,
      tilt: final ? 10 * (1 - lift) : 6,
      lean: 5 * (1 - lift),
      slant: 1,
      expr: "sad",
      lookAt: lift > 0.3 ? "GOLDIE" : [0.3, 0.9],
      armL: 20,
      elbowL: -50,
      armR: t > DONE.start && t < WANTED.end ? undefined : 20,
      elbowR: t > DONE.start && t < WANTED.end ? undefined : -50,
    };
  }
  const { x: jx, y: jy, ...jo } = jack;
  // Goldie: into the corner, one glance back, then she turns away; on her sad honk she turns toward him
  let gx = CORNER[0];
  let gface = 1;
  let gwalk = 0;
  if (corner) {
    const g = walker(t, [
      [A_END, 860],
      [STAYED + 0.7, CORNER[0]],
    ]);
    gx = g.x;
    gwalk = g.walk;
    gface = t > BARN - 0.1 && t < WOULDNT ? -1 : 1;
  }
  if (t > HONK.start - 0.25) gface = -1;
  const cast = stage(t, [
    ["JACK", jx, jy, { ...jo, newBoots: true }],
    ["GOLDIE", gx, CORNER[1], { face: gface, walk: gwalk, phase: t * 9, neck: t > HONK.start - 0.25 ? -0.2 : -0.6, droop: 0.5, slant: 0.8, lookAt: t > HONK.start - 0.25 ? "JACK" : [0.4, 0.5] }],
  ]);

  // the tear: on Jack's near cheek, sliding down
  const tearU = ramp(t, SO - 0.2, SO + 1.4);
  const tearO = window4(t, SO - 0.2, SO + 0.1, END - 0.3, END);
  const js = 0.9;
  const tearX = BALE[0] + js * (14 + 50);
  const tearY = BALE[1] + 4 + js * (-404 + 66 + tearU * 30);

  // what Jack had (the thought), then the tower of eggs he wanted all at once
  const thinkS = hold(t, HOMEJ - 0.35, HOMEJ - 0.05, HONK.start - 0.3, HONK.start);
  const had = 1 - ramp(t, WANTED.start, WANTED.start + 0.3);
  const tower = ramp(t, WANTED.start + 0.1, WANTED.start + 0.5) * (1 - ramp(t, ONCE + 0.1, ONCE + 0.5));
  const wobble = Math.sin(t * 14) * 6 * ramp(t, ONCE - 0.6, ONCE);
  const goldieThink = hold(t, WHEN - 0.2, WHEN + 0.1, SAT.start - 0.4, SAT.start - 0.15);
  const goldieHead: Pt = [CORNER[0] + 70, CORNER[1] - 230];
  const ghost = (at: number, until: number) => window4(t, at - 0.1, at + 0.2, until - 0.4, until);
  const spin = (t - WAITED) * 9;

  return (
    <BarnInside
      t={t}
      cam={cam}
      light={0.85}
      behind={<Bale x={BALE[0]} y={BALE[1]} />}
      children={
        <>
          <GhostEgg x={NEST.x} y={NEST.y + 14} o={nest1 ? ghost(NO1, WAITED) : nest2 ? ghost(NO2, DAY3[0]) : t >= DAY3[0] && t < WHY.start ? ghost(NOTHING3 - 0.1, WHY.start + 0.2) : 0} />
          {(nest1 || nest2 || (t >= DAY3[0] && t < WHY.start)) && <Dust x={NEST.x + 60} y={NEST.y - 10} t={t} at={nest1 ? NOTHING1 : nest2 ? NO2 + 0.6 : NOTHING3} s={0.7} />}
        </>
      }
      front={
        <g>
          <Actors list={cast} t={t} />
          <Tear x={tearX} y={tearY} s={1.3} o={tearO} />
          <Question x={NEST.x + 10} y={NEST.y - 170} s={nest1 ? hold(t, NO1 + 0.2, NO1 + 0.5, WAITED - 0.3, WAITED) : 0} t={t} />
          <Clock x={NEST.x - 40} y={360} s={hold(t, WAITED - 0.1, WAITED + 0.3, NOTHING1 + 0.4, NOTHING1 + 0.8) * 0.9} spin={spin} />
          <Word x={NEST.x + 20} y={620} s={nest1 ? pop(t, NOTHING1, 0.3) * (1 - ramp(t, DAY2[0] - 0.4, DAY2[0])) : 0} text="Nothing..." size={74} color="#cfd6e0" rot={-4} />
          <Word x={NEST.x + 10} y={660} s={t >= DAY3[0] && t < WHY.start + 0.4 ? pop(t, NOTHING3, 0.3) * (1 - ramp(t, WHY.start, WHY.start + 0.3)) : 0} text="Nothing..." size={60} color="#cfd6e0" rot={4} />
          {/* "Do you know why?" */}
          <Question x={CORNER[0] - 150} y={600} s={hold(t, WHYQ - 0.1, WHYQ + 0.2, WHEN - 0.3, WHEN) * 1.1} t={t} />
          <Thought x={1590} y={500} s={goldieThink} w={400} h={250} tx={goldieHead[0] - 40} ty={goldieHead[1] - 50}>
            <g transform="translate(-85 -40)">
              <RainCloud x={0} y={0} t={t} s={0.55} />
            </g>
            <g transform="translate(95 50)">
              <GoldenEgg s={0.9} />
              <g transform="translate(0 -32)">
                <Cross s={pop(t, LAY, 0.3) * 0.7} />
              </g>
            </g>
            <g transform="translate(-85 70)" opacity={ramp(t, FRIGHT - 0.1, FRIGHT + 0.2)}>
              {[-1, 1].map((k) => (
                <path key={k} d={`M${k * 30} -14 q${k * 8} 8 0 14 q${-k * 8} 8 0 14`} stroke="#7fb0d8" strokeWidth={4} fill="none" strokeLinecap="round" />
              ))}
            </g>
          </Thought>
          {/* Jack's thought: a home, food, the one golden egg — then the tower of eggs that topples */}
          <Thought x={620} y={440} s={thinkS} w={420} h={250} tx={BALE[0] - 20} ty={BALE[1] - 410}>
            <g opacity={had}>
              <g transform={`translate(-120 60) scale(${pop(t, HOMEJ, 0.35) * 0.24}) translate(${-SPOT.house} -790)`}>
                <House t={t} fixed={1} />
              </g>
              <g transform={`translate(0 -30) scale(${pop(t, FOOD, 0.35) * 0.48})`}>
                <VegBasket />
              </g>
              <g transform={`translate(125 40) scale(${pop(t, MORE, 0.35)})`}>
                <GoldenEgg s={0.8} glow={0.5} t={t} />
              </g>
              <Twinkles x={125} y={10} t={t} r={50} n={3} s={ramp(t, MORE, MORE + 0.3)} />
            </g>
            {tower > 0.01 && (
              <g transform={`rotate(${wobble} 0 80)`}>
                {[0, 1, 2, 3].flatMap((row) =>
                  new Array(4 - row).fill(true).map((_, i) => {
                    const fly = ramp(t, ONCE + 0.05, ONCE + 0.5);
                    const ex = (i - (3 - row) / 2) * 52 + fly * (i - (3 - row) / 2 + 0.3) * 160;
                    const ey = 90 - row * 52 - fly * 60 + fly * fly * 200;
                    return (
                      <g key={`${row}-${i}`} transform={`translate(${ex} ${ey}) scale(${tower * 0.62}) rotate(${fly * (i - 1) * 90})`}>
                        <GoldenEgg />
                      </g>
                    );
                  }),
                )}
              </g>
            )}
          </Thought>
          <Burst x={620} y={440} t={t} at={ONCE + 0.05} s={0.8} />
        </g>
      }
      overlay={<rect x={0} y={0} width={1920} height={1080} fill="#2b3a66" opacity={0.12 + (final ? 0.06 : 0)} style={{ mixBlendMode: "multiply" }} />}
    />
  );
};

export const S11Empty: React.FC<SceneProps> = ({ t }) => (outside(t) ? <Outside t={t} /> : <Inside t={t} />);

export const S11_CUES: Cue[] = [
  // the night search
  c(START + 0.1, "crickets", 4, 0.45),
  c(SEARCH.start + 0.4, "footsteps", 2.6, 0.45),
  c(W(135, "Goldie"), "whoosh-soft", 1, 0.35),
  c(FIELDS - 0.3, "whoosh-soft", 0.8, 0.45),
  c(FIELDS + 0.4, "pop-small", 0.5, 0.6),
  c(FIELDS + 1.0, "pop-small", 0.5, 0.5),
  c(POND_CUT, "swipe", 0.5, 0.6),
  c(POND_CUT + 0.1, "crickets", 3, 0.35),
  c(POND_T + 0.3, "footsteps", 2.2, 0.4),
  c(LAST, "heavenly-shimmer", 3.5, 0.4),
  c(SUN, v("rooster", 2), 2.2, 0.3),
  c(FOUND - 0.1, "gasp", 1, 0.5),
  c(FOUND + 0.1, "pop"),
  c(SHIVER, "heartbeat", 2, 0.3),
  c(PLEASE - 0.3, "whoosh-soft", 0.8, 0.4),
  c(HOME + 0.2, "footsteps", 1.4, 0.35),
  // the walk home, the barn corner
  c(HOME_CUT, "swipe", 0.5, 0.6),
  c(CAME.start + 0.3, "footsteps", 2.2, 0.45),
  c(A_END, "swipe", 0.5, 0.6),
  c(A_END + 0.2, v("creak", 2), 1.2, 0.5),
  c(STAYED + 0.6, "pop-small", 0.5, 0.4),
  c(WOULDNT, "whoosh-soft", 0.7, 0.45),
  // morning 1
  c(DAY1[0], "swipe", 0.5, 0.6),
  c(DAY1[0] + 0.25, "pop"),
  c(DAY1[0] + 0.4, v("rooster", 2), 2.4, 0.8),
  c(RAN - 0.6, "slam", 0.5, 0.35),
  c(RAN - 0.3, "footsteps", 1.8, 0.7),
  c(RAN + 0.9, v("creak", 2), 1.2, 0.55),
  c(DAY1[1], "swipe", 0.5, 0.6),
  c(NO1, "record-scratch", 0.8, 0.3),
  c(NO1 + 0.25, "pop-small", 0.5, 0.6),
  c(WAITED - 0.1, "clock-tick", 2.4, 0.6),
  c(NOTHING1, "crickets", 2.2, 0.5),
  // morning 2
  c(DAY2[0], "swipe", 0.5, 0.6),
  c(DAY2[0] + 0.25, "pop"),
  c(DAY2[0] + 0.4, v("rooster", 2), 1.6, 0.45),
  c(DAY2[1], "swipe", 0.5, 0.6),
  c(NO2 + 0.6, "crickets", 2, 0.35),
  // morning 3
  c(DAY3[0], "swipe", 0.5, 0.6),
  c(DAY3[0] + 0.25, "pop"),
  c(DAY3[1], "swipe", 0.5, 0.6),
  c(NOTHING3, "sad-trombone", 2.2, 0.3),
  // "Do you know why?"
  c(WHY.start, "whoosh-soft", 0.9, 0.5),
  c(WHYQ, "pop"),
  c(WHEN, "pop"),
  c(FRIGHT, "rain", 2.6, 0.35),
  c(LAY + 0.05, "buzzer-wrong", 0.6, 0.25),
  // Jack beside the empty nest
  c(SAT.start - 0.1, "swipe", 0.5, 0.6),
  c(W(141, "empty"), "crickets", 2, 0.3),
  c(HEAD, "whoosh-soft", 0.8, 0.35),
  ...each([HOMEJ, FOOD], "pop-small", 0.5, 0.7),
  c(MORE, "ding", 1.2, 0.4),
  c(WANTED.start + 0.1, "coins", 1.2, 0.45),
  c(ONCE, "bonk", 0.6, 0.45),
  c(ONCE + 0.1, "whoosh", 0.6, 0.4),
  c(HONK.start - 0.15, "whoosh-soft", 0.8, 0.4),
  c(SORRY.start + 0.4, "whoosh-soft", 1, 0.35),
  c(SO - 0.3, "heartbeat", 1.6, 0.3),
  c(SO, "pop-small", 0.4, 0.3),
];
