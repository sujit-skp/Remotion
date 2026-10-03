import React from "react";
import { Sparkle } from "../../GaneshRace/shapes";
import { BASE, Chicken, Goat, Person, PersonLook, ol } from "../cast";
import { Cue, c, each, v } from "../cues";
import { Kitchen, TABLE } from "../interiors";
import { Burst, Confetti, Dust, GoldenEgg, Hearts, Question, Twinkles, Word } from "../props";
import { Actors, Cam, Opts, camAt, drift, stage, walker } from "../stage";
import { FONT, G, blink, bump, clamp01, colorMix, ease, easeOut, hold, mix, pop, qbez, ramp, track, window4 } from "../theme";
import { L, S, W } from "../timing";
import { BarnInside, FARM_S, Farm, NEST, SKY, SPOT, Tractor, skyAt } from "../world";
import { SceneProps } from "./S1Hook";

// 6. Again and Again — another golden egg at dawn, a day-counter montage, "One… two… three… four… five!",
// then the farm changes beat by beat: fresh paint, new tools, a full kitchen, a big new barn, a shiny red tractor.
const MORN = L(54, "NARRATOR");
const SUNRISE = W(54, "sunrise");
const JUMP = W(54, "jumped");
const WONDER = L(55, "JACK");
const RAN = W(56, "ran");
const BARN_W = W(56, "barn");
const ANOTHER = W(56, "Another");
const AGAIN = L(57, "JACK");
const HONK = L(58, "GOLDIE");
const AMAZING = L(59, "JACK");
const SAME = L(60, "NARRATOR");
const NEXT1 = W(60, "morning", 0);
const NEXT2 = W(60, "morning", 1);
const EVERY = W(60, "Every");
const LAID = W(60, "laid");
const ONE = W(60, "one", 0);
const JUST = W(60, "Just");
const COUNT = L(61, "NARRATOR");
const NUMS = [W(61, "One", 0), W(61, "two"), W(61, "three"), W(61, "four"), W(61, "five")];
const EVERYDAY = W(61, "One", 1);
const DAYW = W(61, "day");
const CHANGE = L(62, "NARRATOR");
const FIXED = W(62, "fixed");
const PAINT = W(62, "fresh");
const TOOLS = W(62, "bought");
const FARMING = W(62, "farming");
const FOOD = L(63, "NARRATOR");
const FILLED = W(63, "filled");
const KITCHEN = W(63, "kitchen");
const DELICIOUS = W(63, "delicious");
const FOODW = W(63, "food");
const BUILT = W(63, "built");
const NEWBARN = W(63, "barn");
const ANIMALS = W(63, "animals");
const EVEN = W(63, "He", 2);
const SHINY = W(63, "shiny");
const TRACTOR_W = W(63, "tractor");
const BEEP = [W(64, "Beep", 0), W(64, "beep", 1)];
const HAHA = W(64, "Haha");
const SOON = L(65, "NARRATOR");
const NOTICED = W(65, "noticed");
const RICH = W(65, "rich");

// shot changes
const CUT_B = W(56, "And") - 0.25; // inside the barn
const CUT_C = SAME.start - 0.05; // day-counter montage
const CUT_D = EVERY - 0.2; // the nest + the count
const CUT_E = CHANGE.start - 0.1; // the cottage gets fixed
const CUT_F = FOOD.start - 0.1; // the kitchen
const CUT_G = W(63, "He", 1) - 0.15; // the new barn
const CUT_H = EVEN - 0.25; // the tractor + the villagers

const FLOOR = 990;
const TRACTOR_S = 1.7;
const PICK_SLOTS = [610, 705, 800, 895, 990];
const TRAY_Y = 900;

// ---------------------------------------------------------------- small props (scene-local)
// A stretch of the farm's drystone wall, redrawn over whoever stands behind it (matches world.tsx Ground)
export const WallBit: React.FC<{ readonly x0: number; readonly x1: number }> = ({ x0, x1 }) => {
  const stone = "#c8c0b2";
  return (
    <g>
      {new Array(60).fill(true).map((_, i) => {
        const x = -1000 + i * 76;
        if (x < x0 || x > x1 || (x > 560 && x < 900)) return null;
        const h = 26 + (i % 3) * 6;
        return (
          <g key={i}>
            <rect x={x} y={804 - h} width={72} height={h} rx={12} fill={colorMix(stone, "#a89f90", (i % 4) * 0.12)} {...ol(stone, 1.8)} />
            <rect x={x + 18} y={804 - h - 20} width={50} height={22} rx={10} fill={colorMix(stone, "#b9b0a2", (i % 3) * 0.15)} {...ol(stone, 1.8)} />
          </g>
        );
      })}
    </g>
  );
};

// The shiny red tractor drawn big enough for Jack (FARM_S) to sit in it
export const BigTractor: React.FC<{ readonly t: number; readonly x: number; readonly y: number; readonly wheel?: number; readonly bounce?: number; readonly driver?: Opts }> = ({ t, x, y, wheel = 0, bounce = 0, driver }) => {
  const cast = driver ? stage(t, [["JACK", 0, 0, { s: 0.29, seat: 1, shadow: false, newBoots: true, ...driver }]]) : [];
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={20} cy={6} rx={200 * TRACTOR_S * 0.62} ry={16} fill="#2a4a1a" opacity={0.18} />
      <g transform={`scale(${TRACTOR_S})`}>
        <Tractor t={t} wheel={wheel} bounce={bounce} driver={driver ? <Actors list={cast} t={t} /> : undefined} />
      </g>
    </g>
  );
};

const Calendar: React.FC<{ readonly x: number; readonly y: number; readonly day: number; readonly flip: number; readonly t: number }> = ({ x, y, day, flip, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <g transform={`scale(1 ${1 - flip * 0.85})`}>
      <rect x={-120} y={-130} width={240} height={250} rx={26} fill="#fffaf0" {...ol("#fffaf0", 4)} />
      <path d="M-120 -86 L-120 -104 Q-120 -130 -94 -130 L94 -130 Q120 -130 120 -104 L120 -86Z" fill="#e8473c" {...ol("#e8473c", 3)} />
      <text y={-94} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill="#ffffff">
        DAY
      </text>
      <text y={50} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={140} fill="#5a3a22">
        {day}
      </text>
      {[-60, 60].map((rx) => (
        <rect key={rx} x={rx - 8} y={-146} width={16} height={36} rx={8} fill="#9a9aa8" {...ol("#9a9aa8", 2)} />
      ))}
    </g>
    {/* a little egg for every day so far */}
    {new Array(day).fill(true).map((_, i) => (
      <g key={i} transform={`translate(${-((day - 1) * 52) / 2 + i * 52} 200) scale(${i === day - 1 ? clamp01(1 - flip) : 1})`}>
        <GoldenEgg s={0.5} t={t} />
      </g>
    ))}
  </g>
);

const Shovel: React.FC = () => (
  <g transform="rotate(-8)">
    <rect x={-6} y={-150} width={12} height={170} rx={6} fill="#c08a55" {...ol("#c08a55", 2)} />
    <rect x={-22} y={-160} width={44} height={14} rx={7} fill="#c08a55" {...ol("#c08a55", 2)} />
    <path d="M-34 20 L34 20 L30 80 Q0 110 -30 80Z" fill="#cfd8e6" {...ol("#cfd8e6", 2.4)} />
    <path d="M-18 34 L-14 74" stroke="#ffffff" strokeWidth={7} strokeLinecap="round" opacity={0.85} />
  </g>
);
const Rake: React.FC = () => (
  <g>
    <rect x={-6} y={-260} width={12} height={260} rx={6} fill="#d39a5e" {...ol("#d39a5e", 2)} />
    <rect x={-50} y={-280} width={100} height={18} rx={8} fill="#cfd8e6" {...ol("#cfd8e6", 2)} />
    {[-40, -20, 0, 20, 40].map((x) => (
      <rect key={x} x={x - 4} y={-312} width={8} height={36} rx={4} fill="#cfd8e6" {...ol("#cfd8e6", 1.6)} />
    ))}
  </g>
);
const Brush: React.FC = () => (
  <g transform="rotate(-20)">
    <rect x={-6} y={-70} width={12} height={70} rx={5} fill="#c08a55" {...ol("#c08a55", 2)} />
    <rect x={-14} y={-96} width={28} height={30} rx={6} fill="#cfd8e6" {...ol("#cfd8e6", 2)} />
    <path d="M-16 -96 L16 -96 L12 -130 Q0 -140 -12 -130Z" fill="#7fc6ff" {...ol("#7fc6ff", 2)} />
  </g>
);
const PaintPot: React.FC = () => (
  <g>
    <path d="M-34 -60 L34 -60 L30 0 L-30 0Z" fill="#cfd8e6" {...ol("#cfd8e6", 2)} />
    <ellipse cx={0} cy={-60} rx={34} ry={9} fill="#7fc6ff" {...ol("#7fc6ff", 2)} />
    <path d="M-20 -58 Q-24 -30 -18 -20" stroke="#7fc6ff" strokeWidth={8} strokeLinecap="round" fill="none" />
  </g>
);

// Food for the kitchen table (origin = bottom centre)
const Bread: React.FC = () => (
  <g>
    <path d="M-70 0 Q-80 -60 0 -64 Q80 -60 70 0Z" fill="#e9a03b" {...ol("#e9a03b")} />
    {[-34, 0, 34].map((x) => (
      <path key={x} d={`M${x - 12} -44 L${x + 12} -24`} stroke="#c97a22" strokeWidth={6} strokeLinecap="round" />
    ))}
  </g>
);
const Apples: React.FC = () => (
  <g>
    {[
      [-34, -60, "#e8473c"],
      [0, -78, "#ff7a3d"],
      [34, -60, "#9ad67a"],
      [-14, -52, "#e8473c"],
      [18, -50, "#e8473c"],
    ].map(([x, y, cc], i) => (
      <g key={i}>
        <circle cx={Number(x)} cy={Number(y)} r={22} fill={String(cc)} {...ol(String(cc))} />
        <path d={`M${Number(x)} ${Number(y) - 20} l4 -12`} stroke="#6b4226" strokeWidth={4} strokeLinecap="round" />
      </g>
    ))}
    <path d="M-70 -46 L70 -46 Q60 0 0 0 Q-60 0 -70 -46Z" fill="#7fc6ff" {...ol("#7fc6ff")} />
  </g>
);
const Pie: React.FC = () => (
  <g>
    <path d="M-80 0 L-70 -30 L70 -30 L80 0Z" fill="#cfd8e6" {...ol("#cfd8e6")} />
    <path d="M-72 -30 Q0 -80 72 -30Z" fill="#f2b95a" {...ol("#f2b95a")} />
    <path d="M-40 -42 L-20 -36 M0 -54 L0 -36 M30 -46 L26 -34" stroke="#c97a22" strokeWidth={5} strokeLinecap="round" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${-20 + i * 20} -70 q-10 -20 0 -40`} stroke="#ffffff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
    ))}
  </g>
);
const Cheese: React.FC = () => (
  <g>
    <path d="M-60 0 L60 0 L60 -50 L-60 -16Z" fill="#ffd23f" {...ol("#ffd23f")} />
    <circle cx={-10} cy={-16} r={7} fill="#e6b21f" />
    <circle cx={30} cy={-28} r={9} fill="#e6b21f" />
  </g>
);
const Carrots: React.FC = () => (
  <g>
    {[-24, 0, 24].map((x, i) => (
      <g key={x} transform={`translate(${x} 0) rotate(${(i - 1) * 14})`}>
        <path d="M-12 -70 L12 -70 L0 0Z" fill="#ff8a3d" {...ol("#ff8a3d")} />
        <path d="M0 -70 L-8 -92 M0 -70 L0 -96 M0 -70 L8 -92" stroke="#5aa64e" strokeWidth={5} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

// Two plain villagers peeking over the wall (no name — "everyone in the village")
const VILLAGER_A: PersonLook = { skin: "#e9b48f", hair: "#5a3a22", hairStyle: "curly", top: "#7fd3a8", bottom: "#4f7a6a", outfit: "dress", extra: "#ffb02e", shoes: "#6b4a32" };
const VILLAGER_B: PersonLook = { skin: "#d9a07a", hair: "#3a2a20", hairStyle: "cap", top: "#ff9f43", bottom: "#5a6a8a", outfit: "vest-trousers", extra: "#8a6a4c", shoes: "#5a3a22", beard: "mustache" };

// ---------------------------------------------------------------- A: dawn — Jack jumps out of the cottage and runs to the barn
const DawnShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [S(6).start, { x: 700, y: 520, z: 0.95 }],
      [SUNRISE, { x: 720, y: 560, z: 1.0 }],
      [JUMP - 0.8, { x: 760, y: 620, z: 1.15 }],
      [JUMP + 0.6, { x: 800, y: 680, z: 1.35 }],
      [WONDER.end, { x: 860, y: 690, z: 1.4 }],
      [BARN_W + 0.5, { x: 1780, y: 660, z: 1.2 }],
      [CUT_B, { x: 1880, y: 660, z: 1.3 }],
    ]),
    t,
    0.8,
  );
  const sky = skyAt(t, [
    [S(6).start, SKY.night],
    [SUNRISE, SKY.dawn],
  ]);
  const out = t > JUMP - 0.1;
  const jumpU = easeOut(ramp(t, JUMP - 0.1, JUMP + 0.6));
  const jp = qbez([SPOT.door, 800], [SPOT.door + 60, 640], [820, 935], jumpU);
  const j = walker(t, [
    [JUMP + 0.6, 820],
    [RAN - 0.1, 820],
    [BARN_W + 0.6, 1950],
  ]);
  const running = t > RAN - 0.1 && t < BARN_W + 0.6;
  const wonder = t > WONDER.start - 0.1 && t < RAN;
  const cast = out
    ? stage(t, [
        [
          "JACK",
          t < JUMP + 0.6 ? jp[0] : j.x,
          t < JUMP + 0.6 ? jp[1] : 935,
          {
            s: FARM_S.JACK,
            newBoots: true,
            face: 1,
            walk: t < JUMP + 0.6 ? 0 : j.walk,
            phase: j.phase * 1.3,
            hop: bump(t, JUMP - 0.1, JUMP + 0.6) * 40 + (running ? Math.abs(Math.sin(j.phase * 1.3)) * 14 : 0),
            lean: running ? 10 : 0,
            armL: t < JUMP + 0.6 ? 150 : running ? 40 + Math.sin(j.phase * 1.3) * 30 : undefined,
            armR: t < JUMP + 0.6 ? 150 : wonder ? -22 : running ? 40 - Math.sin(j.phase * 1.3) * 30 : undefined,
            elbowR: wonder ? -118 : running ? 50 : undefined,
            elbowL: running ? 50 : undefined,
            lookAt: wonder ? [1, -0.25] : undefined,
            tilt: wonder ? -8 : undefined,
          },
        ],
      ])
    : [];
  return (
    <Farm
      t={t}
      cam={cam}
      sky={sky}
      lit={t > W(54, "woke") - 0.1 && t < JUMP + 0.4 ? 1 : 0}
      houseDoor={hold(t, JUMP - 0.3, JUMP - 0.1, JUMP + 0.8, JUMP + 1.2)}
      barnDoor={ramp(t, BARN_W - 0.1, BARN_W + 0.4)}
      glow={1}
      behind={
        <g transform={`translate(${SPOT.house} 214) scale(0.8)`}>
          <Chicken t={t} rooster body="#f2f0ea" crow={hold(t, SUNRISE - 0.3, SUNRISE, SUNRISE + 1.6, SUNRISE + 2)} />
        </g>
      }
      children={
        <>
          <Actors list={cast} t={t} />
          <Dust x={820} y={935} t={t} at={JUMP + 0.5} s={0.8} />
          <Dust x={900} y={935} t={t} at={RAN} s={0.7} />
          <Zzz2 t={t} />
          <Question x={j.x + 40} y={935 - 330} s={hold(t, WONDER.start, WONDER.start + 0.3, RAN - 0.2, RAN + 0.1) * 0.8} t={t} />
          <Twinkles x={SPOT.barn} y={640} t={t} r={160} n={4} s={ramp(t, BARN_W, BARN_W + 0.5)} />
        </>
      }
    />
  );
};
// snores in the dark cottage until he wakes
const Zzz2: React.FC<{ readonly t: number }> = ({ t }) => {
  const on = 1 - ramp(t, W(54, "woke") - 0.2, W(54, "woke"));
  if (on <= 0.01) return null;
  return (
    <g opacity={on}>
      {[0, 1, 2].map((i) => {
        const u = (t * 0.45 + i / 3) % 1;
        return (
          <text key={i} x={SPOT.house - 150 + u * 70} y={560 - u * 140} fontFamily={FONT} fontWeight={800} fontSize={34 + u * 30} fill="#ffffff" stroke="#9fb3c8" strokeWidth={3} paintOrder="stroke" opacity={Math.sin(u * Math.PI)}>
            Z
          </text>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- B: inside the barn — another golden egg! "It happened again!"
const BarnShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [CUT_B, { x: 700, y: 640, z: 1.05 }],
      [CUT_B + 1.3, { x: 1000, y: 640, z: 1.1 }],
      [ANOTHER - 0.3, { x: NEST.x, y: 820, z: 2.0 }],
      [AGAIN.start - 0.15, { x: NEST.x, y: 820, z: 2.1 }],
      [AGAIN.start + 0.15, { x: 1150, y: 620, z: 1.15 }],
      [HONK.start, { x: 1280, y: 650, z: 1.25 }],
      [AMAZING.start + 0.6, { x: 1390, y: 700, z: 1.6 }],
      [CUT_C, { x: 1390, y: 690, z: 1.7 }],
    ]),
    t,
    0.7,
  );
  const j = walker(t, [
    [CUT_B, -250],
    [CUT_B + 1.3, 900],
    [AMAZING.start - 0.1, 900],
    [AMAZING.start + 0.6, 1300],
  ]);
  const cheer = t > AGAIN.start && t < HONK.start + 0.3;
  const hug = hold(t, AMAZING.start + 0.5, AMAZING.start + 0.9, CUT_C + 1, CUT_C + 2);
  const cast = stage(t, [
    [
      "JACK",
      j.x,
      FLOOR,
      {
        newBoots: true,
        face: 1,
        walk: j.walk,
        phase: j.phase,
        hop: cheer ? Math.abs(Math.sin((t - AGAIN.start) * 8)) * 50 : 0,
        armL: cheer ? 160 : hug > 0 ? 20 + hug * 50 : undefined,
        armR: cheer ? 160 : hug > 0 ? 20 + hug * 55 : undefined,
        elbowL: cheer ? 10 : hug > 0 ? hug * 40 : undefined,
        elbowR: cheer ? 10 : hug > 0 ? hug * 50 : undefined,
        crouch: hug * 0.35,
        lean: hug * 10 + (t > ANOTHER - 0.3 && t < AGAIN.start ? 6 : 0),
        wide: t > ANOTHER - 0.2 && t < AGAIN.start ? 0.8 : undefined,
        big: hold(t, ANOTHER, ANOTHER + 0.3, AGAIN.start - 0.2, AGAIN.start),
        expr: t > ANOTHER && t < AGAIN.start ? "o" : undefined,
        happy: hug > 0.5 || (cheer && Math.sin(t * 8) > 0) ? true : undefined,
        lookAt: t > CUT_B + 0.8 && t < AGAIN.start ? { at: [NEST.x, NEST.y - 30] } : hug > 0 ? "GOLDIE" : undefined,
      },
    ],
    [
      "GOLDIE",
      1520,
      FLOOR,
      {
        face: -1,
        happy: hug > 0.3 ? true : undefined,
        lean: -hug * 6,
        flap: cheer && t < HONK.start ? 0.5 : undefined,
        lookAt: hug > 0 ? "JACK" : undefined,
        puff: hug * 0.4,
      },
    ],
  ]);
  const eggGlow = clamp01(0.5 + ramp(t, ANOTHER - 0.3, ANOTHER + 0.2) * 0.5);
  return (
    <BarnInside
      t={t}
      cam={cam}
      light={0.65}
      glow={eggGlow}
      children={
        <>
          <g transform={`translate(${NEST.x} ${NEST.y + 14})`}>
            <GoldenEgg s={1.15} glow={0.7} rays={window4(t, ANOTHER - 0.2, ANOTHER + 0.3, AGAIN.end, AGAIN.end + 0.5)} t={t} />
          </g>
          <Twinkles x={NEST.x} y={NEST.y - 40} t={t} r={120} n={5} s={ramp(t, ANOTHER - 0.3, ANOTHER + 0.2)} />
        </>
      }
      front={
        <g>
          <Actors list={cast} t={t} />
          <Word x={1150} y={330} s={pop(t, AGAIN.start + 0.05, 0.35) * (1 - ramp(t, HONK.end, HONK.end + 0.3))} text="IT HAPPENED AGAIN!" size={92} color="#ffd23f" rot={-4} />
          <Word x={1530} y={FLOOR - 330} s={pop(t, HONK.start, 0.3) * (1 - ramp(t, AMAZING.start + 0.2, AMAZING.start + 0.5))} text="Honk! Honk!" size={60} color="#fff6c0" rot={6} />
          <Hearts x={1410} y={FLOOR - 420} t={t} on={hug} />
          <Sparkle x={NEST.x - 90} y={NEST.y - 120} s={window4(t, ANOTHER, ANOTHER + 0.3, AGAIN.end, AGAIN.end + 0.4)} rot={t * 120} />
          <Sparkle x={NEST.x + 100} y={NEST.y - 70} s={window4(t, ANOTHER + 0.15, ANOTHER + 0.45, AGAIN.end, AGAIN.end + 0.4) * 0.7} rot={-t * 120} />
        </g>
      }
      overlay={<Confetti t={t} at={AGAIN.start + 0.1} n={50} />}
    />
  );
};

// ---------------------------------------------------------------- C: days fly by over the barn (sun up, sun down) with a day calendar
const DAWNS = [W(60, "next") - 0.45, NEXT2 - 0.3, EVERY - 0.5];
const MONT_SKY: [number, (typeof SKY)[keyof typeof SKY]][] = [
  [CUT_C, SKY.day],
  [CUT_C + 0.4, SKY.sunset],
  [CUT_C + 0.8, SKY.night],
  [DAWNS[0] - 0.1, SKY.night],
  [DAWNS[0] + 0.25, SKY.dawn],
  [DAWNS[0] + 0.7, SKY.day],
  [DAWNS[1] - 1.0, SKY.sunset],
  [DAWNS[1] - 0.55, SKY.night],
  [DAWNS[1] - 0.1, SKY.night],
  [DAWNS[1] + 0.25, SKY.dawn],
  [DAWNS[1] + 0.7, SKY.day],
  [DAWNS[2] - 0.9, SKY.sunset],
  [DAWNS[2] - 0.5, SKY.night],
  [DAWNS[2] - 0.1, SKY.night],
  [DAWNS[2] + 0.3, SKY.dawn],
];
const HOME_X = 450;
const AT_BARN = 1850;
const MJ: [number, number][] = [
  [CUT_C, 1700],
  [CUT_C + 0.3, 1700],
  [CUT_C + 0.8, HOME_X],
  [DAWNS[0], HOME_X],
  [DAWNS[0] + 0.45, AT_BARN],
  [DAWNS[1] - 1.0, AT_BARN],
  [DAWNS[1] - 0.55, HOME_X],
  [DAWNS[1], HOME_X],
  [DAWNS[1] + 0.45, AT_BARN],
  [DAWNS[2] - 0.95, AT_BARN],
  [DAWNS[2] - 0.5, HOME_X],
  [DAWNS[2], HOME_X],
  [DAWNS[2] + 0.4, AT_BARN],
];
const MontageShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[CUT_C, { x: 1650, y: 570, z: 0.98 }], [CUT_D, { x: 1760, y: 600, z: 1.08 }]]), t, 0.6);
  const sky = skyAt(t, MONT_SKY);
  const j = walker(t, MJ, 26);
  const atBarn = Math.abs(j.x - AT_BARN) < 2 && t > DAWNS[0];
  const arrivals = [DAWNS[0] + 0.45, DAWNS[1] + 0.45];
  const showEgg = arrivals.some((a) => t > a + 0.05 && t < a + 1.6);
  const day = 2 + DAWNS.filter((d) => t > d).length;
  const flip = Math.max(...DAWNS.map((d) => bump(t, d - 0.15, d + 0.2)));
  const cast = stage(t, [
    [
      "JACK",
      j.x,
      950,
      {
        s: FARM_S.JACK,
        newBoots: true,
        face: j.face,
        walk: j.walk,
        phase: j.phase,
        lean: j.walk * 10 * j.face,
        hop: j.walk * Math.abs(Math.sin(j.phase)) * 16,
        armR: showEgg ? 160 : j.walk > 0.3 ? 50 : undefined,
        armL: showEgg ? 120 : j.walk > 0.3 ? 50 : undefined,
        elbowR: showEgg ? 6 : undefined,
        holdR: showEgg ? (
          <g transform="translate(0 20)">
            <GoldenEgg s={0.95} glow={0.5} t={t} />
          </g>
        ) : undefined,
        happy: showEgg || undefined,
        lookAt: showEgg ? "cam" : undefined,
      },
    ],
  ]);
  return (
    <Farm
      t={t}
      cam={cam}
      sky={sky}
      lit={sky.night}
      barnDoor={atBarn ? 1 : 0}
      glow={0.4 + sky.night * 0.6}
      behind={
        <g transform={`translate(${SPOT.barn} 250) scale(0.75)`}>
          <Chicken t={t} rooster body="#f2f0ea" crow={Math.max(...DAWNS.map((d) => bump(t, d + 0.05, d + 0.7)))} />
        </g>
      }
      children={
        <>
          <Actors list={cast} t={t} />
          {arrivals.map((a, i) => (
            <g key={i}>
              <Dust x={AT_BARN - 60} y={950} t={t} at={a} s={0.8} />
              <Burst x={AT_BARN + 50} y={950 - 330} t={t} at={a + 0.1} s={0.9} />
            </g>
          ))}
          <Twinkles x={SPOT.barn} y={680} t={t} r={150} n={4} s={sky.night} />
        </>
      }
      overlay={
        <g>
          <Calendar x={1660} y={260} day={day} flip={flip} t={t} />
          <Word x={480} y={200} s={pop(t, NEXT1 - 0.1, 0.3) * (1 - ramp(t, NEXT1 + 1.1, NEXT1 + 1.4))} text="Next morning…" size={64} color="#fff6c0" rot={-4} />
          <Word x={480} y={200} s={pop(t, NEXT2 - 0.1, 0.3) * (1 - ramp(t, NEXT2 + 1.1, NEXT2 + 1.4))} text="…and the next!" size={64} color="#ffd23f" rot={-4} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- D: one egg a day — Goldie stands up from the nest; then the count
const EggTray: React.FC = () => (
  <g>
    {[PICK_SLOTS[0] - 40, PICK_SLOTS[4] + 40].map((x) => (
      <rect key={x} x={x - 10} y={TRAY_Y} width={20} height={FLOOR - TRAY_Y} rx={5} fill="#9a6438" {...ol("#9a6438")} />
    ))}
    <rect x={PICK_SLOTS[0] - 70} y={TRAY_Y - 10} width={PICK_SLOTS[4] - PICK_SLOTS[0] + 140} height={28} rx={10} fill="#c08a55" {...ol("#c08a55")} />
    {PICK_SLOTS.map((x) => (
      <path key={x} d={`M${x - 40} ${TRAY_Y - 6} Q${x} ${TRAY_Y - 26} ${x + 40} ${TRAY_Y - 6}`} stroke={G.straw} strokeWidth={10} strokeLinecap="round" fill="none" />
    ))}
  </g>
);
const NestShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [CUT_D, { x: NEST.x + 40, y: 800, z: 1.9 }],
      [LAID + 0.8, { x: NEST.x + 120, y: 760, z: 1.55 }],
      [COUNT.start - 0.2, { x: NEST.x + 80, y: 740, z: 1.5 }],
      [COUNT.start + 1.0, { x: 880, y: 680, z: 1.2 }],
      [NUMS[4] + 0.5, { x: 860, y: 690, z: 1.25 }],
      [EVERYDAY, { x: 920, y: 640, z: 1.1 }],
      [CUT_E, { x: 920, y: 640, z: 1.12 }],
    ]),
    t,
    0.7,
  );
  const rise = ramp(t, LAID - 0.15, LAID + 0.3);
  const gw = ease(ramp(t, LAID + 0.3, LAID + 1.1));
  const gx = mix(NEST.x, 1480, gw);
  const gy = mix(NEST.y + 20, FLOOR, gw);
  const counted = NUMS.filter((a) => t > a - 0.05).length;
  const counting = t > NUMS[0] - 0.4 && t < EVERYDAY;
  const slot = Math.max(0, counted - 1);
  const nod = Math.max(...NUMS.map((a) => bump(t, a, a + 0.35)));
  const party = t > EVERYDAY - 0.1;
  const j = walker(t, [
    [JUST + 0.4, -260],
    [COUNT.start + 0.9, 420],
  ]);
  const cast = stage(t, [
    [
      "GOLDIE",
      gx,
      gy,
      {
        sit: 1 - rise,
        face: gw > 0 && gw < 1 ? 1 : -1,
        walk: gw > 0 && gw < 1 ? 1 : 0,
        phase: t * 9,
        flap: bump(t, LAID - 0.1, LAID + 0.5) * 0.7 + (party ? 0.6 : 0) + (t > JUST && t < JUST + 0.9 ? 0.5 : 0),
        open: t < LAID - 0.6 ? 0.05 : undefined,
        tilt: nod * 14,
        neck: counting ? 0.3 + nod * 0.3 : undefined,
        happy: t > ONE + 0.2 && !(t > COUNT.start && t < NUMS[0]) ? true : undefined,
        puff: party ? 0.6 : 0,
        lookAt: t > ONE && t < COUNT.start ? "cam" : counting ? { at: [PICK_SLOTS[slot], TRAY_Y - 40] } : undefined,
      },
    ],
    [
      "JACK",
      j.x,
      FLOOR,
      {
        newBoots: true,
        face: 1,
        walk: j.walk,
        phase: j.phase,
        hop: nod * 26 + (party ? Math.abs(Math.sin((t - EVERYDAY) * 8)) * 40 : 0),
        armR: party ? 160 : counting ? 72 : undefined,
        elbowR: party ? 10 : counting ? 4 : undefined,
        armL: party ? 160 : undefined,
        elbowL: party ? 10 : undefined,
        lean: counting ? 5 : 0,
        happy: party && Math.sin(t * 8) > 0 ? true : undefined,
        lookAt: counting ? { at: [PICK_SLOTS[slot], TRAY_Y - 40] } : t > COUNT.start && t < NUMS[0] ? "cam" : undefined,
      },
    ],
  ]);
  // the nest egg hops over into the first slot on "One"
  const hopU = easeOut(ramp(t, NUMS[0] - 0.25, NUMS[0] + 0.15));
  const hopPos = qbez([NEST.x, NEST.y + 14], [(NEST.x + PICK_SLOTS[0]) / 2, 600], [PICK_SLOTS[0], TRAY_Y - 6], hopU);
  const eggS = pop(t, ONE - 0.05, 0.4);
  return (
    <BarnInside
      t={t}
      cam={cam}
      light={0.7}
      glow={0.4 + eggS * 0.5 * (1 - hopU)}
      behind={<EggTray />}
      children={
        <>
          {eggS > 0.01 && hopU <= 0 && (
            <g transform={`translate(${NEST.x} ${NEST.y + 14}) scale(${eggS})`}>
              <GoldenEgg s={1.15} glow={0.8} rays={window4(t, ONE, ONE + 0.3, JUST + 0.9, JUST + 1.3)} t={t} />
            </g>
          )}
        </>
      }
      front={
        <g>
          <Actors list={cast} t={t} />
          {hopU > 0 && (
            <g transform={`translate(${hopPos[0]} ${hopPos[1]})`}>
              <GoldenEgg s={0.95} glow={0.4} t={t} rot={hopU < 1 ? hopU * 360 : 0} />
            </g>
          )}
          {PICK_SLOTS.map((x, i) => {
            const s = i === 0 ? 0 : pop(t, NUMS[i], 0.35);
            const out = 1 - ramp(t, CUT_E - 0.4, CUT_E);
            return (
              <g key={x}>
                {s > 0.01 && (
                  <g transform={`translate(${x} ${TRAY_Y - 6}) scale(${s})`}>
                    <GoldenEgg s={0.95} glow={0.4} t={t} rays={party ? 0.5 : 0} />
                  </g>
                )}
                <Burst x={x} y={TRAY_Y - 50} t={t} at={NUMS[i]} s={0.6} />
                <Word x={x} y={TRAY_Y - 150 - (i % 2) * 30} s={pop(t, NUMS[i], 0.35) * out} text={`${i + 1}`} size={110} color={["#ffd23f", "#ff8a3d", "#7fd3ff", "#9ad67a", "#ff7eb6"][i]} rot={i % 2 ? 8 : -8} />
              </g>
            );
          })}
          <Word x={NEST.x + 60} y={520} s={pop(t, JUST, 0.3) * (1 - ramp(t, COUNT.start - 0.2, COUNT.start + 0.1))} text="Just ONE!" size={96} color="#ffd23f" rot={-6} />
          <Sparkle x={NEST.x - 80} y={NEST.y - 110} s={window4(t, ONE, ONE + 0.3, JUST + 1, JUST + 1.3)} rot={t * 120} />
          <Word x={900} y={300} s={pop(t, EVERYDAY, 0.35) * (1 - ramp(t, CUT_E - 0.4, CUT_E))} text="One egg, every day!" size={84} color="#fff6c0" rot={-4} />
        </g>
      }
      overlay={<Confetti t={t} at={DAYW} n={60} />}
    />
  );
};

// ---------------------------------------------------------------- E: the cottage gets fixed + fresh paint, then shiny new tools
const HouseShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [CUT_E, { x: 760, y: 560, z: 0.88 }],
      [FIXED - 0.3, { x: 780, y: 560, z: 0.95 }],
      [PAINT + 0.8, { x: 800, y: 560, z: 1.0 }],
      [TOOLS - 0.3, { x: 1120, y: 700, z: 1.5 }],
      [CUT_F, { x: 1140, y: 700, z: 1.6 }],
    ]),
    t,
    0.7,
  );
  const fixed = ease(ramp(t, FIXED, PAINT + 0.8));
  const j = walker(t, [
    [CUT_E, 760],
    [CUT_E + 1.3, 1010],
    [TOOLS - 0.6, 1010],
    [TOOLS - 0.05, 1130],
  ]);
  const painting = t > FIXED - 0.2 && t < PAINT + 1.0;
  const tools = t > TOOLS - 0.05;
  const stroke = painting ? Math.sin((t - FIXED) * 9) : 0;
  const cast = stage(t, [
    [
      "JACK",
      j.x,
      950,
      {
        s: FARM_S.JACK,
        newBoots: true,
        face: painting ? -1 : tools ? 1 : j.face,
        walk: j.walk,
        phase: j.phase,
        armR: painting ? 110 + stroke * 30 : tools ? 150 : undefined,
        elbowR: painting ? 20 : tools ? 10 : undefined,
        holdR: painting ? <Brush /> : tools ? <Shovel /> : undefined,
        armL: painting ? 30 : undefined,
        happy: tools && t > TOOLS + 0.3 ? true : undefined,
        lookAt: painting ? [1, -0.4] : tools ? "cam" : undefined,
        hop: bump(t, TOOLS, TOOLS + 0.4) * 30,
      },
    ],
  ]);
  return (
    <Farm
      t={t}
      cam={cam}
      sky={SKY.day}
      fixed={fixed}
      children={
        <>
          <g transform={`translate(${1060} 960) scale(0.8)`}>
            <PaintPot />
          </g>
          {/* the new rake leans by the cottage */}
          <g transform={`translate(1240 930) rotate(${-12 + (1 - pop(t, FARMING, 0.4)) * 40}) scale(${pop(t, FARMING, 0.4) * 0.8})`}>
            <Rake />
          </g>
          <Actors list={cast} t={t} />
          <Twinkles x={SPOT.house} y={520} t={t} r={300} n={7} s={hold(t, FIXED, FIXED + 0.4, PAINT + 1.6, PAINT + 2.2)} />
          <Burst x={SPOT.house - 120} y={480} t={t} at={FIXED + 0.3} s={1.2} />
          <Burst x={SPOT.house + 140} y={600} t={t} at={PAINT + 0.4} s={1.2} />
          <Burst x={j.x + 90} y={950 - 360} t={t} at={TOOLS + 0.05} s={0.8} />
          <Sparkle x={j.x + 100} y={950 - 330} s={window4(t, TOOLS, TOOLS + 0.3, CUT_F - 0.3, CUT_F) * 0.8} rot={t * 140} />
          <Sparkle x={1250} y={680} s={window4(t, FARMING + 0.1, FARMING + 0.4, CUT_F - 0.3, CUT_F) * 0.6} rot={-t * 140} />
        </>
      }
      front={
        <g>
          <Word x={SPOT.house} y={260} s={pop(t, PAINT + 0.2, 0.3) * (1 - ramp(t, TOOLS - 0.5, TOOLS - 0.2))} text="Fresh paint!" size={78} color="#7fc6ff" rot={-5} />
          <Word x={j.x + 200} y={600} s={pop(t, W(62, "better"), 0.3)} text="NEW!" size={60} color="#ff8a3d" rot={10} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- F: a kitchen full of delicious food
const FOODS: [number, number, React.FC][] = [
  [TABLE.x0 + 110, FILLED, Bread],
  [TABLE.x0 + 250, KITCHEN, Apples],
  [TABLE.x1 - 260, DELICIOUS, Pie],
  [TABLE.x1 - 110, DELICIOUS + 0.3, Cheese],
  [TABLE.x0 + 360, FOODW, Carrots],
];
const KitchenShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [CUT_F, { x: 1150, y: 560, z: 1.0 }],
      [KITCHEN + 0.2, { x: 1350, y: 520, z: 0.95 }],
      [DELICIOUS + 0.2, { x: 1000, y: 600, z: 1.2 }],
      [CUT_G, { x: 980, y: 620, z: 1.3 }],
    ]),
    t,
    0.6,
  );
  const yum = t > FOODW - 0.2;
  const cast = stage(t, [
    [
      "JACK",
      960,
      960,
      {
        seat: 1,
        newBoots: true,
        armL: yum ? 150 : 30,
        armR: yum ? 150 : 30,
        elbowL: yum ? 10 : 30,
        elbowR: yum ? 10 : 30,
        happy: t > DELICIOUS ? true : undefined,
        hop: yum ? Math.abs(Math.sin((t - FOODW) * 8)) * 14 : 0,
        lookAt: t < DELICIOUS ? { at: [1750, 300] } : "cam",
      },
    ],
  ]);
  return (
    <Kitchen
      t={t}
      cam={cam}
      night={0}
      rich={ramp(t, FILLED, FOODW + 0.4)}
      behind={<Actors list={cast} t={t} />}
      onTable={
        <g>
          {FOODS.map(([x, at, Food], i) => {
            const s = pop(t, at, 0.4);
            return (
              <g key={i}>
                {s > 0.01 && (
                  <g transform={`translate(${x} ${TABLE.top + 6}) scale(${s})`}>
                    <Food />
                  </g>
                )}
                <Burst x={x} y={TABLE.top - 40} t={t} at={at} s={0.5} />
              </g>
            );
          })}
        </g>
      }
      front={
        <g>
          <Twinkles x={1750} y={300} t={t} r={260} n={6} s={hold(t, KITCHEN, KITCHEN + 0.4, CUT_G - 0.4, CUT_G)} />
          <Word x={1160} y={330} s={pop(t, FOODW, 0.3)} text="Yum!" size={90} color="#ff8a3d" rot={8} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- G: a big new barn for all the animals
const ANIMAL_START = [
  [260, 900, 0],
  [360, 940, 1],
  [470, 900, 2],
] as const;
const NewBarnShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [CUT_G, { x: -120, y: 560, z: 0.85 }],
      [NEWBARN + 0.3, { x: -220, y: 560, z: 0.9 }],
      [CUT_H, { x: -260, y: 620, z: 1.0 }],
    ]),
    t,
    0.6,
  );
  const rich = ramp(t, BUILT, NEWBARN + 0.2);
  const cast = stage(t, [
    [
      "JACK",
      120,
      960,
      {
        s: FARM_S.JACK,
        newBoots: true,
        face: -1,
        armL: t > NEWBARN - 0.2 ? 140 : undefined,
        armR: t > NEWBARN - 0.2 ? 140 : undefined,
        hop: bump(t, NEWBARN, NEWBARN + 0.4) * 40,
        happy: t > NEWBARN ? true : undefined,
        lookAt: { at: [SPOT.newBarn, 600] },
      },
    ],
  ]);
  const animals = ANIMAL_START.map(([x0, y0, i]) => {
    const u = ramp(t, NEWBARN + 0.1 + i * 0.25, ANIMALS + 1.0 + i * 0.2);
    const x = mix(x0, SPOT.newBarn + 20, u);
    const y = mix(y0, 800, u) - Math.abs(Math.sin(t * 10 + i)) * 10 * (u > 0 && u < 1 ? 1 : 0);
    const s = (1 - ramp(u, 0.85, 1)) * (i === 1 ? 0.75 : 0.8);
    if (s < 0.01) return null;
    return (
      <g key={i} transform={`translate(${x} ${y}) scale(${-s} ${s})`}>
        {i === 1 ? <Goat t={t} body="#f4efe6" spot="#b88a5a" chew={1} seed={i} bleat={hold(t, ANIMALS, ANIMALS + 0.1, ANIMALS + 0.6, ANIMALS + 0.8)} /> : <Chicken t={t} body={i ? "#fff6ea" : "#c8743a"} seed={i} crow={0} peck={0} />}
      </g>
    );
  });
  return (
    <Farm
      t={t}
      cam={cam}
      sky={SKY.day}
      fixed={1}
      rich={rich}
      tractor={false}
      children={
        <>
          {animals}
          <Actors list={cast} t={t} />
          <Burst x={SPOT.newBarn} y={520} t={t} at={NEWBARN} s={1.6} />
          <Twinkles x={SPOT.newBarn} y={520} t={t} r={260} n={6} s={ramp(t, NEWBARN, NEWBARN + 0.4)} />
        </>
      }
      front={<Word x={SPOT.newBarn} y={280} s={pop(t, NEWBARN, 0.35)} text="A big new barn!" size={74} color="#ffd23f" rot={-5} />}
    />
  );
};

// ---------------------------------------------------------------- H: the shiny red tractor ("Beep beep! Ha-ha!") — and the village notices
const TX: [number, number][] = [
  [CUT_H, -560],
  [HAHA + 0.6, 1000],
  [NOTICED + 0.4, 1420],
];
const PEEK_X = [1040, 1160, 1290, 1420, 1560];
const PEEK_AT = (i: number) => NOTICED - 0.9 + [0, 0.35, 0.15, 0.5, 0.25][i];
const TractorShot: React.FC<SceneProps> = ({ t }) => {
  const tx = track(t, TX);
  const follow: Cam = { x: tx + 160, y: 700, z: 1.3 };
  const settle = ease(ramp(t, SOON.start - 0.2, SOON.start + 1.2));
  const fixedCam: Cam = { x: 1330, y: 640, z: 1.25 };
  const cam = drift({ x: mix(follow.x, fixedCam.x, settle), y: mix(follow.y, fixedCam.y, settle), z: mix(follow.z, fixedCam.z, settle) }, t, 0.6);
  const moving = Math.abs(track(t + 0.05, TX) - track(t - 0.05, TX)) > 0.5;
  const wheel = (tx / (66 * TRACTOR_S)) * 57.3;
  const beeping = BEEP.some((b) => t > b - 0.05 && t < b + 0.3);
  const rise = PEEK_X.map((_, i) => easeOut(ramp(t, PEEK_AT(i), PEEK_AT(i) + 0.45)));
  const kids = stage(t, [
    ["EMMA", PEEK_X[0], 800 + (1 - rise[0]) * 170, { s: FARM_S.EMMA, shadow: false, wide: t > RICH ? 0.8 : 0.3, expr: t > RICH ? "o" : undefined, lookAt: { at: [tx, 800] } }],
    ["NOAH", PEEK_X[2], 800 + (1 - rise[2]) * 170, { s: FARM_S.NOAH, shadow: false, wide: t > RICH ? 0.8 : 0.3, expr: t > RICH ? "o" : undefined, lookAt: { at: [tx, 800] } }],
    ["LILY", PEEK_X[4], 800 + (1 - rise[4]) * 170, { s: FARM_S.LILY, face: -1, shadow: false, wide: t > RICH ? 0.8 : 0.3, expr: t > RICH ? "o" : undefined, lookAt: { at: [tx, 800] } }],
  ]);
  const villager = (look: PersonLook, x: number, r: number, seed: number, face: number) => (
    <g transform={`translate(${x} ${800 + (1 - r) * 230}) scale(${0.5 * face} 0.5)`}>
      <Person t={t + seed} p={{ ...BASE, open: blink(t, seed), look: [0.6, 0.4], wide: t > RICH ? 0.8 : 0.4, expr: t > RICH ? "o" : "smile", brow: 0.5 }} look={look} />
    </g>
  );
  return (
    <Farm
      t={t}
      cam={cam}
      sky={SKY.day}
      fixed={1}
      rich={1}
      tractor={false}
      behind={
        <g>
          <defs>
            <clipPath id="s6peek">
              <rect x={600} y={-400} width={1400} height={1196} />
            </clipPath>
          </defs>
          <g clipPath="url(#s6peek)">
            {villager(VILLAGER_A, PEEK_X[1], rise[1], 11, 1)}
            {villager(VILLAGER_B, PEEK_X[3], rise[3], 12, -1)}
            <Actors list={kids} t={t} />
          </g>
          <WallBit x0={950} x1={1700} />
        </g>
      }
      children={
        <>
          <BigTractor
            t={t}
            x={tx}
            y={1040}
            wheel={wheel}
            bounce={moving ? 1 : 0.3}
            driver={{
              face: 1,
              armR: t > HAHA - 0.1 && t < SOON.start + 0.5 ? 150 + Math.sin(t * 12) * 18 : beeping ? 70 : 40,
              elbowR: beeping ? 30 : undefined,
              armL: 40,
              happy: t > HAHA - 0.1 && t < HAHA + 0.9 ? true : undefined,
              lookAt: t > BEEP[0] - 0.3 && t < HAHA + 1 ? "cam" : t > NOTICED ? [-0.2, -0.6] : undefined,
            }}
          />
          <Dust x={tx - 200} y={1040} t={t} at={CUT_H + 0.6} s={0.9} />
          <Dust x={tx - 200} y={1040} t={t} at={BEEP[0]} s={0.9} />
          <Dust x={tx - 200} y={1040} t={t} at={HAHA} s={0.9} />
          <Sparkle x={tx + 120} y={1040 - 300} s={window4(t, SHINY - 0.1, SHINY + 0.2, HAHA, HAHA + 0.3)} rot={t * 140} />
          <Sparkle x={tx - 60} y={1040 - 200} s={window4(t, SHINY + 0.1, SHINY + 0.4, HAHA, HAHA + 0.3) * 0.7} rot={-t * 140} />
          <Burst x={tx + 60} y={1040 - 250} t={t} at={TRACTOR_W} s={1.1} />
        </>
      }
      front={
        <g>
          {BEEP.map((b, i) => (
            <Word key={i} x={tx + 300 + i * 90} y={1040 - 380 - i * 50} s={pop(t, b, 0.25) * (1 - ramp(t, HAHA, HAHA + 0.3))} text="BEEP!" size={64} color={i ? "#ff8a3d" : "#ffd23f"} rot={i ? 10 : -6} />
          ))}
          <Word x={tx + 40} y={1040 - 520} s={pop(t, HAHA, 0.3) * (1 - ramp(t, SOON.start, SOON.start + 0.3))} text="Ha-ha!" size={70} color="#fff6c0" rot={-4} />
          <Word x={1300} y={560} s={pop(t, RICH, 0.3)} text="Oooh!" size={70} color="#ffffff" rot={-6} />
        </g>
      }
    />
  );
};

export const S6Again: React.FC<SceneProps> = ({ t }) => {
  if (t < CUT_B) return <DawnShot t={t} />;
  if (t < CUT_C) return <BarnShot t={t} />;
  if (t < CUT_D) return <MontageShot t={t} />;
  if (t < CUT_E) return <NestShot t={t} />;
  if (t < CUT_F) return <HouseShot t={t} />;
  if (t < CUT_G) return <KitchenShot t={t} />;
  if (t < CUT_H) return <NewBarnShot t={t} />;
  return <TractorShot t={t} />;
};

export const S6_CUES: Cue[] = [
  c(MORN.start - 0.3, "crickets", 2.5, 0.5),
  c(SUNRISE, v("rooster", 2)),
  c(JUMP - 0.3, "door-light"),
  c(JUMP, "boing", 1),
  c(WONDER.start, "pop-small", 1, 0.6),
  c(RAN, "footsteps", 2),
  c(BARN_W, v("creak", 2), 1.5),
  c(CUT_B + 0.2, "footsteps", 1.4, 0.8),
  c(ANOTHER - 0.1, v("heavenly-shimmer", 3)),
  c(AGAIN.start, "jackpot", 2.5, 0.7),
  c(AGAIN.start + 0.6, "boing", 1),
  c(AMAZING.start + 0.6, "pop-small", 1),
  c(AMAZING.start + 1.2, v("heavenly-shimmer", 3), 2, 0.5),
  // the days fly by
  c(CUT_C, "clock-tick", 5.5, 0.5),
  c(CUT_C + 0.3, "whoosh-soft", 1),
  ...DAWNS.map((d) => c(d + 0.05, v("rooster", 2), 1.2, 0.8)),
  ...DAWNS.map((d) => c(d - 0.1, "swipe", 0.6)),
  c(DAWNS[0] + 0.5, "ding", 1.2),
  c(DAWNS[1] + 0.5, "ding", 1.2),
  c(DAWNS[1] - 0.95, "whoosh-soft", 1),
  // one egg a day
  c(LAID - 0.1, v("honk", 3), 1, 0.7),
  c(ONE, v("heavenly-shimmer", 3)),
  c(JUST, "ding", 1.2),
  c(COUNT.start + 0.2, "footsteps", 1.4, 0.7),
  ...each(NUMS, "pop", 0.8),
  ...NUMS.map((a, i) => c(a + 0.05, i % 2 ? "ding" : "pop-small", 1, 0.6)),
  c(EVERYDAY, "jackpot", 2.5, 0.7),
  // the farm changes
  c(CHANGE.start + 0.2, "door-light", 1.5),
  c(FIXED, "marker", 2.2),
  c(FIXED + 0.3, "pop-small", 1),
  c(PAINT + 0.4, v("heavenly-shimmer", 3), 2),
  c(TOOLS, v("clink", 2), 1.2),
  c(FARMING, "ding", 1.2),
  c(CUT_F + 0.1, "whoosh-soft", 1),
  ...FOODS.map(([, at]) => c(at, "pop-small", 0.8)),
  c(FOODW, "boing", 1),
  c(BUILT, "whoosh", 1),
  c(NEWBARN, "pop", 1),
  c(NEWBARN + 0.1, v("heavenly-shimmer", 3), 2),
  c(NEWBARN + 0.4, v("cluck", 2), 1.2),
  c(ANIMALS, v("bleat", 2), 1.2),
  c(CUT_H, "tractor", 6.5),
  c(SHINY, "ding", 1.2, 0.7),
  ...each(BEEP, "car-horn", 0.45),
  c(HAHA + 0.2, "boing", 1, 0.6),
  c(NOTICED - 0.9, "pop-small", 1),
  c(NOTICED - 0.5, "pop-small", 1),
  c(NOTICED - 0.2, "pop-small", 1),
  c(RICH, "gasp", 1.5),
];
