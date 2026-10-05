import React from "react";
import { AbsoluteFill } from "remotion";
import { important } from "../../GoldenGoose/hide";
import { Cue, c, each, v } from "../cues";
import { BubbleTree, LAST_DROP, SUMMIT, Sparkle, Summit } from "../kingdom";
import { Burst, Confetti, Cup, DropFall, Hearts, Hose, Pointer, Rain, Splash, Sparkles, Timer, WaterDrop, WateringCan, Word, Puppy } from "../props";
import { Actors, Cam, Layer, Opts, camAt, drift, stage, useView, walker } from "../stage";
import { FONT, P, Pt, bump, clamp01, colorMix, ease, hold, lerpPt, mix, ol, pop, ramp, track, window4 } from "../theme";
import { L, Name, S, W, WE } from "../timing";
import { BACKDOOR, Backyard, Bathroom, Cloud, FlowerBed, House, Kitchen, LollyTree, SHOWER, SINK, SPOT, Town, WaterTower, YARD_S, townS } from "../town";
import { SceneProps } from "./types";

// 15. Back to Sunnyville — the Last Drop flies up, the waterfall bursts, rivers and lakes fill, rain over the kingdom,
// the rain clouds travel to Sunnyville, rain then sunshine in town, the tower fills; Max and Emma pop back home,
// show what they learned (tap, five-minute shower, watering can) and "one drop + one drop + one drop = a HUGE difference".

// ---------------------------------------------------------------- times (all from the voiceover)
const T0 = S(15).start;
const FLOATED = W(298, "floated");
const SKY = W(298, "sky");
const WHOOSH1 = W(298, "whoosh");
const STREAM = W(298, "stream");
const BURST = W(298, "burst");
const A_END = L(299, "NARRATOR").start - 0.15;

const RIVERS = W(299, "rivers");
const FILLED1 = W(299, "filled", 0);
const LAKES = W(299, "lakes");
const FILLED2 = W(299, "filled", 1);
const CLOUDS = W(299, "clouds");
const HEAVY = W(299, "heavy");
const SUDDENLY = W(299, "suddenly");
const RAIN1 = W(299, "rain");
const FELL = W(300, "fell");
const KINGDOM = W(300, "kingdom");
const B_END = W(300, "then", 0) - 0.2;

const TRAVELLED = W(300, "travelled");
const SUNNYVILLE = W(300, "sunnyville");
const DRIPS = [W(300, "drip", 0), W(300, "drip", 1), W(300, "drip", 2)];
const C_END = DRIPS[0] - 0.45;

const WHOOSH2 = W(300, "whoosh");
const RAIN2 = W(300, "rain", 2);
const EVERYONE = W(301, "everyone");
const RAN = W(301, "ran");
const CHILDREN = W(301, "children");
const DANCED = W(301, "danced");
const LAUGHED = W(301, "laughed");
const FLOWERS = W(301, "flowers");
const OPENED = W(301, "opened");
const TREES = W(301, "trees");
const SPARKLED = W(301, "sparkled");
const EMPTY = W(301, "empty");
const TANKS = W(301, "tanks");
const FILL = W(301, "fill");
const AGAIN = W(301, "again");
const D_END = L(302, "NARRATOR").start - 0.2;

const POP_MAX = W(302, "max");
const POP_EMMA = W(302, "emma");
const MOTHER = W(302, "mother");
const STARED = W(302, "stared");
const WHERE = L(303, "MOM");
const LOOK1 = W(304, "looked", 0);
const LOOK2 = W(304, "looked", 1);
const SMILED = W(304, "smiled");
const LEARNING = L(305, "KIDS");
const WHAT = L(306, "MOM");
const E_END = L(307, "NARRATOR").start - 0.2;

const MAXRAN = W(307, "ran");
const TURNED1 = W(307, "turned", 0);
const TAPW = W(307, "tap");
const WATER = W(307, "water");
const FILLED = W(307, "filled");
const QUICKLY = W(307, "quickly");
const TURNED2 = W(307, "turned", 1);
const OFF = W(307, "off");
const MOTHER2 = W(307, "mother");
const SMILED2 = W(307, "smiled");
const EMMAW = W(308, "emma");
const SET = W(308, "set");
const TIMERW = W(308, "timer");
const FIVE = W(308, "five");
const MINUTES = W(308, "minutes");
const BEEP = W(308, "beep");
const F_END = L(309, "NARRATOR").start - 0.15;

const WENT2 = W(309, "went");
const SAW = W(309, "saw");
const HOSEW = W(309, "hose");
const PICKED = W(309, "picked");
const PUT = W(309, "put");
const AWAY = W(309, "away");
const INSTEAD = W(309, "instead");
const USED = W(309, "used");
const WATERING = W(309, "watering");
const CANW = WE(309, "can");
const DADQ = L(310, "DAD");
const DISCOVERED = L(311, "MAX");
const DADWHAT = L(312, "DAD");
const HELD1 = W(313, "held");
const ONEDROP = W(314, "drop");
const TINY = W(314, "tiny");
const HELD2 = W(315, "held");
const EDROP1 = W(316, "drop", 0);
const PLUS1 = W(316, "plus");
const EDROP2 = W(316, "drop", 1);
const PLUS2 = W(317, "plus");
const MDROP = W(317, "drop");
const CAN2 = W(318, "can");
const HUGE = W(318, "huge");
const DIFF = W(318, "difference");
const PARENTS = L(319, "NARRATOR");
const SMILED3 = W(319, "smiled");
const BIGGEST = W(319, "biggest");

// ---------------------------------------------------------------- small helpers
type Arm = { readonly shX: number; readonly shY: number; readonly l1: number; readonly l2: number; readonly cr: number };
// Arm geometry of the people who reach for things here (mirrors cast.tsx dims)
const ARMS: Partial<Record<Name, Arm>> = {
  MAX: { shX: 58, shY: -244, l1: 58, l2: 54, cr: 46 },
  EMMA: { shX: 50, shY: -212, l1: 50, l2: 48, cr: 40 },
  MOM: { shX: 68, shY: -424, l1: 92, l2: 86, cr: 70 },
  DAD: { shX: 76, shY: -440, l1: 96, l2: 90, cr: 72 },
};
const DEG = 180 / Math.PI;
// Two-bone reach: the right arm's shoulder and elbow angles that put the hand on a world point (left arm with side -1)
const reach = (name: Name, ax: number, ay: number, s: number, face: number, target: Pt, crouch = 0, hop = 0, side = 1): { a: number; e: number } => {
  const d = ARMS[name];
  if (!d) return { a: 0, e: 0 };
  const lx = ((target[0] - ax) / s) * face;
  const ly = (target[1] - ay) / s + hop;
  const u = (lx - side * d.shX) * side;
  const w = ly - (d.shY + crouch * d.cr);
  const D = Math.min(d.l1 + d.l2 - 0.5, Math.max(Math.abs(d.l1 - d.l2) + 1, Math.hypot(u, w)));
  const phi = Math.atan2(u, w);
  const al = Math.acos(Math.min(1, Math.max(-1, (d.l1 * d.l1 + D * D - d.l2 * d.l2) / (2 * d.l1 * D))));
  const hu = Math.sin(phi) * D;
  const hw = Math.cos(phi) * D;
  const best = [phi + al, phi - al]
    .map((a) => {
      const eu = Math.sin(a) * d.l1;
      const ew = Math.cos(a) * d.l1;
      const b = Math.atan2(hu - eu, hw - ew);
      let e = (b - a) * DEG;
      while (e > 180) e -= 360;
      while (e < -180) e += 360;
      return { a: a * DEG, e, low: ew };
    })
    .sort((p, q) => q.low - p.low)[0];
  return { a: best.a, e: best.e };
};
// A raised finger (held in the hand, body coordinates)
const Finger: React.FC = () => (
  <g>
    <rect x={-6} y={-46} width={12} height={36} rx={6} fill={P.skin} {...ol(P.skin, 2)} />
    <ellipse cx={0} cy={-40} rx={4} ry={3} fill="#ffd9c4" />
  </g>
);
// The Last Drop: a glowing, smiling water drop with a halo
const LastDropArt: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly glow?: number }> = ({ x, y, t, s = 1, glow = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={90 + Math.sin(t * 4) * 8} fill="#e6fbff" opacity={0.35 * glow} />
    <circle r={60 + Math.sin(t * 5) * 5} fill="#bff4ff" opacity={0.45 * glow} />
    <WaterDrop x={0} y={10} r={40} color="#4fc4ff" face open={1} />
    {[0, 1, 2, 3].map((i) => {
      const a = t * 1.6 + (i * Math.PI) / 2;
      return <Sparkle key={i} x={Math.cos(a) * 84} y={Math.sin(a) * 60} s={0.7 + 0.3 * Math.sin(t * 6 + i)} />;
    })}
  </g>
);
const LastDrop = important(LastDropArt);
// A big glossy drop with a face (the "one drop" counting drops)
const BigDropArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number; readonly color?: string; readonly seed?: number }> = ({ x, y, s, t, color = P.water, seed = 0 }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y + Math.sin(t * 3 + seed) * 6})`}>
      <circle r={78 * s} fill="#ffffff" opacity={0.75} />
      <circle r={78 * s} fill="none" stroke="#fff27a" strokeWidth={5} opacity={0.8} />
      <WaterDrop x={0} y={0} r={46} s={s} color={color} face open={1} sx={1 + Math.sin(t * 7 + seed) * 0.03} sy={1 - Math.sin(t * 7 + seed) * 0.03} />
    </g>
  );
const BigDrop = important(BigDropArt);
// A rain cloud with a friendly face; heavy 0..1 swells it and tints it a bright periwinkle
const FaceCloud: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number; readonly heavy: number; readonly seed?: number }> = ({ x, y, s, t, heavy, seed = 0 }) => {
  const bob = Math.sin(t * 1.6 + seed) * 6;
  return (
    <g transform={`translate(${x} ${y + bob})`}>
      <Cloud x={0} y={0} s={s} fill={colorMix("#ffffff", "#a9bcff", heavy)} under={colorMix("#d8e4ff", "#7f95f0", heavy)} />
      <g transform={`scale(${s})`}>
        {[-1, 1].map((k) => (
          <g key={k}>
            <ellipse cx={k * 30} cy={-4} rx={8} ry={11 * (Math.sin(t * 2.3 + seed) > 0.97 ? 0.2 : 1)} fill="#3a2a6a" />
            <circle cx={k * 30 + 3} cy={-8} r={3} fill="#ffffff" />
            <ellipse cx={k * 52} cy={14} rx={11} ry={6} fill="#ff9ac4" opacity={0.7} />
          </g>
        ))}
        <path d={`M-16 16 Q0 ${30 + heavy * 4} 16 16`} stroke="#3a2a6a" strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};
// A little step stool for Max at the sink / a stand for the timer
const Stool: React.FC<{ readonly x: number; readonly y: number; readonly h: number; readonly w?: number; readonly c?: string }> = ({ x, y, h, w = 150, c = "#ff6fae" }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 + 12} y={-h + 18} width={18} height={h - 18} rx={6} fill="#ffb84d" {...ol("#ffb84d")} />
    <rect x={w / 2 - 30} y={-h + 18} width={18} height={h - 18} rx={6} fill="#ffb84d" {...ol("#ffb84d")} />
    <rect x={-w / 2} y={-h} width={w} height={26} rx={10} fill={c} {...ol(c)} />
    <rect x={-w / 2 + 14} y={-h + 4} width={w * 0.4} height={6} rx={3} fill="#ffffff" opacity={0.6} />
  </g>
);

// ---------------------------------------------------------------- A. The summit: the Last Drop flies up, the waterfall bursts
const SummitShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [T0, { x: 960, y: 560, z: 1.0 }],
      [SKY + 0.4, { x: 960, y: 450, z: 1.0 }],
      [WHOOSH1, { x: 960, y: 450, z: 1.0 }],
      [STREAM, { x: 960, y: 500, z: 0.92 }],
    ]),
    t,
  );
  const rise = ease(ramp(t, FLOATED - 0.2, SKY + 0.6));
  const dropAt = lerpPt([LAST_DROP[0], LAST_DROP[1]], [SUMMIT.lip[0], SUMMIT.lip[1] + 50], rise);
  const inLip = ramp(t, WHOOSH1 - 0.15, WHOOSH1 + 0.1);
  const flow = ease(ramp(t, WHOOSH1, BURST + 0.3));
  const rumble = t > WHOOSH1 ? (1 - ramp(t, WHOOSH1, BURST + 1)) * 12 : 0;
  const cheer = t > BURST - 0.2;
  const wow = t > WHOOSH1 && !cheer;
  const kid = (name: Name, x: number, seed: number): [Name, number, number, Opts] => [
    name,
    x,
    SUMMIT.feet,
    {
      lookAt: { at: dropAt },
      wide: wow ? 1 : 0.2,
      expr: cheer ? "grin" : wow ? "o" : "smile",
      happy: cheer,
      hop: cheer ? Math.abs(Math.sin((t - BURST) * 7 + seed)) * 40 : 0,
      armL: cheer ? 150 + Math.sin(t * 8 + seed) * 12 : wow ? 40 : 8,
      armR: cheer ? 150 - Math.sin(t * 8 + seed) * 12 : wow ? 40 : 8,
      elbowL: cheer ? 10 : wow ? 50 : 6,
      elbowR: cheer ? 10 : wow ? 50 : 6,
    },
  ];
  const cast = stage(t, [kid("EMMA", SUMMIT.kids[0], 0), kid("MAX", SUMMIT.kids[1], 1.3)]);
  return (
    <Summit
      t={t}
      cam={cam}
      flow={flow}
      rumble={rumble}
      children={<Actors list={cast} t={t} />}
      front={
        <>
          {inLip < 1 && <LastDrop x={dropAt[0]} y={dropAt[1]} t={t} s={1 - inLip * 0.8} glow={1} />}
          <Burst x={SUMMIT.lip[0]} y={SUMMIT.lip[1] + 40} t={t} at={WHOOSH1} s={2} />
          <Sparkles x={dropAt[0]} y={dropAt[1]} t={t} on={window4(t, FLOATED, FLOATED + 0.3, WHOOSH1 - 0.2, WHOOSH1)} n={6} r={90} />
          <Word x={1460} y={300} s={pop(t, WHOOSH1, 0.35) * (1 - ramp(t, BURST, BURST + 0.4))} text="WHOOSH!" color="#5fd6ff" size={120} rot={-8} t={t} />
          <Sparkles x={960} y={400} t={t} on={ramp(t, BURST, BURST + 0.5)} n={10} r={420} color="#fff27a" />
        </>
      }
    />
  );
};

// ---------------------------------------------------------------- B. The kingdom vista: rivers fill, the lake fills, clouds swell, rain
const RIVER1 = "M360 650 C520 700 280 760 520 800 S860 850 960 878";
const RIVER2 = "M1820 640 C1700 690 1900 750 1700 800 S1500 860 1440 878";
const LAKE = { x: 1200, y: 890, rx: 330, ry: 74 };
const KIDS_B: [number, number][] = [
  [230, 1000],
  [380, 1006],
];
const VistaShot: React.FC<SceneProps> = ({ t }) => {
  const vw = useView();
  const cam = drift(
    camAt(t, [
      [A_END, { x: 960, y: 560, z: 1.0 }],
      [FILLED1 + 0.4, { x: 1000, y: 570, z: 1.02 }],
      [LAKES, { x: 1120, y: 640, z: 1.12 }],
      [FILLED2 + 0.8, { x: 1120, y: 640, z: 1.12 }],
      [CLOUDS + 0.3, { x: 960, y: 480, z: 0.95 }],
      [RAIN1, { x: 960, y: 500, z: 0.95 }],
      [B_END, { x: 960, y: 540, z: 0.97 }],
    ]),
    t,
  );
  const r1 = ease(ramp(t, RIVERS - 0.2, FILLED1 + 0.4));
  const r2 = ease(ramp(t, FILLED1 + 0.2, LAKES));
  const lake = ease(ramp(t, LAKES - 0.1, FILLED2 + 1.0));
  const heavy = ease(ramp(t, CLOUDS, HEAVY + 0.3));
  const cs = 0.75 + 0.55 * heavy;
  const rain = ramp(t, RAIN1 - 0.2, RAIN1 + 0.3);
  const rainy = t > RAIN1;
  const cheer = (t > FILLED1 && t < FILLED1 + 1.4) || (t > FILLED2 && t < FILLED2 + 1.4) || rainy;
  const cast = stage(
    t,
    KIDS_B.map(([x, y], i): [Name, number, number, Opts] => [
      i ? "MAX" : "EMMA",
      x,
      y,
      {
        s: 0.56,
        face: 1,
        lookAt: t > CLOUDS - 0.3 ? [0.3, -0.9] : t > LAKES ? { at: [LAKE.x, LAKE.y] } : { at: [1000, 700] },
        happy: cheer,
        expr: cheer ? "grin" : "smile",
        wide: t > CLOUDS && t < RAIN1 ? 0.7 : 0,
        hop: cheer ? Math.abs(Math.sin(t * 7 + i * 1.4)) * 30 : 0,
        armL: cheer ? 150 + Math.sin(t * 8 + i) * 14 : 10,
        armR: cheer ? 150 - Math.sin(t * 8 + i) * 14 : 10,
        elbowL: cheer ? 12 : 6,
        elbowR: cheer ? 12 : 6,
        wet: ramp(t, RAIN1, RAIN1 + 2) * 0.6,
      },
    ]),
  );
  const clouds: [number, number, number][] = [
    [480, 200, 0],
    [1000, 150, 1.7],
    [1520, 210, 3.1],
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: "#d8c4ff" }}>
      <svg viewBox={`0 0 ${vw.w} ${vw.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="s15VistaSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b9a2ff" />
            <stop offset="0.6" stopColor="#e8c8ff" />
            <stop offset="1" stopColor="#ffd6ef" />
          </linearGradient>
          <linearGradient id="s15Lake" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9ff6ff" />
            <stop offset="1" stopColor="#2f9df0" />
          </linearGradient>
        </defs>
        <rect x={-10} y={-10} width={vw.w + 20} height={vw.h + 20} fill="url(#s15VistaSky)" />
        <Layer cam={cam} p={0.4}>
          <path d="M-1600 680 L-1100 420 L-800 520 L-400 400 L0 540 L500 430 L900 560 L1300 440 L1800 540 L2300 420 L2800 520 L3600 680Z" fill="#c3b0ff" {...ol("#c3b0ff", 2)} />
        </Layer>
        <Layer cam={cam} p={1}>
          {/* the plain */}
          <path d="M-2200 650 C-1200 620 -200 660 700 640 C1600 620 2600 660 4200 640 L4200 3000 L-2200 3000Z" fill="#7fe8bc" {...ol("#7fe8bc", 2)} />
          <path d="M-2200 980 C-1000 940 0 990 1000 960 C2000 930 3000 990 4200 960 L4200 3000 L-2200 3000Z" fill="#66dca6" {...ol("#66dca6", 2)} />
          {/* the crystal mountain with its gushing waterfall */}
          <g transform="translate(360 655)">
            <path d="M-330 0 L-170 -300 L-90 -260 L-20 -470 L20 -470 L110 -280 L190 -330 L330 0Z" fill="#a593f0" {...ol("#a593f0", 2)} />
            <path d="M-330 0 L-170 -300 L-90 -260 L-20 -470 L-40 -200 L-120 0Z" fill="#b9a9f8" />
            <path d="M-20 -470 L20 -470 L40 0 L-40 0Z" fill="#c9fbff" />
            <path d="M0 -470 L0 0" stroke="#ffffff" strokeWidth={10} strokeDasharray="40 30" strokeDashoffset={-t * 500} strokeLinecap="round" />
            <ellipse cx={0} cy={-6} rx={70} ry={18} fill="#ffffff" opacity={0.9} />
            <Sparkle x={0} y={-500} s={1.8 + Math.sin(t * 4) * 0.5} />
          </g>
          {/* the far right spring */}
          <g transform="translate(1820 645)">
            <path d="M-200 0 L-90 -200 L0 -240 L90 -190 L200 0Z" fill="#c4b2ff" {...ol("#c4b2ff", 2)} />
            <path d="M-14 -200 L14 -200 L24 0 L-24 0Z" fill="#c9fbff" opacity={r2 > 0.01 ? 1 : 0.3} />
          </g>
          {[-300, 820, 1560, 2200].map((x, i) => (
            <BubbleTree key={i} x={x} y={650 + (i % 2) * 8} s={0.42 + (i % 3) * 0.05} t={t} seed={i} />
          ))}
          {/* the lake basin, filling */}
          <ellipse cx={LAKE.x} cy={LAKE.y + 6} rx={LAKE.rx + 30} ry={LAKE.ry + 16} fill="#e6dcff" {...ol("#e6dcff")} />
          <ellipse cx={LAKE.x} cy={LAKE.y} rx={LAKE.rx} ry={LAKE.ry} fill="#c2b0f2" {...ol("#c2b0f2", 2)} />
          {lake > 0.01 && (
            <g>
              <ellipse cx={LAKE.x} cy={LAKE.y} rx={LAKE.rx * (0.12 + 0.88 * lake)} ry={LAKE.ry * (0.12 + 0.88 * lake)} fill="url(#s15Lake)" {...ol("#7fe0ff", 2)} />
              {[0, 1, 2].map((i) => {
                const u = (t * 0.6 + i / 3) % 1;
                return <ellipse key={i} cx={LAKE.x} cy={LAKE.y} rx={LAKE.rx * lake * (0.2 + 0.75 * u)} ry={LAKE.ry * lake * (0.2 + 0.75 * u)} fill="none" stroke="#ffffff" strokeWidth={3} opacity={(1 - u) * 0.8} />;
              })}
              <ellipse cx={LAKE.x - 120} cy={LAKE.y - 24} rx={70 * lake} ry={8 * lake} fill="#ffffff" opacity={0.6} />
            </g>
          )}
          {/* the rivers, filling from their springs */}
          {[
            [RIVER1, r1],
            [RIVER2, r2],
          ].map(([d, u], i) =>
            (u as number) > 0.005 ? (
              <g key={i} fill="none" strokeLinecap="round">
                <path d={d as string} pathLength={1} stroke="#2a8cf0" strokeWidth={62} strokeDasharray={`${u} 2`} />
                <path d={d as string} pathLength={1} stroke="#5fd0ff" strokeWidth={52} strokeDasharray={`${u} 2`} />
                <path d={d as string} pathLength={1} stroke="#ffffff" strokeWidth={6} strokeDasharray="0.03 0.05" strokeDashoffset={-t * 0.25 - i * 0.02} opacity={u as number} />
              </g>
            ) : null,
          )}
          {/* the water's leading edge foams */}
          {r1 > 0.02 && r1 < 0.98 && <circle cx={mix(360, 960, r1)} cy={mix(650, 878, r1)} r={34} fill="#ffffff" opacity={0.7} />}
          <Actors list={cast} t={t} />
          {/* clouds swell, then rain */}
          <Rain t={t} on={rain} x0={260} y0={240} w={1500} h={760} ground={rainy ? 960 : undefined} />
          {clouds.map(([x, y, sd], i) => (
            <FaceCloud key={i} x={x + Math.sin(t * 0.4 + sd) * 20} y={y} s={cs * (i === 1 ? 1.15 : 1)} t={t} heavy={heavy} seed={sd} />
          ))}
          <Word x={1650} y={540} s={pop(t, FILLED1, 0.35) * (1 - ramp(t, LAKES - 0.3, LAKES))} text="FILLED!" color="#5fd6ff" size={100} rot={-6} t={t} />
          <Word x={1250} y={760} s={pop(t, FILLED2, 0.35) * (1 - ramp(t, CLOUDS - 0.3, CLOUDS))} text="FILLED!" color="#7affd8" size={100} rot={5} t={t} />
          <Word x={1460} y={480} s={pop(t, RAIN1, 0.35) * (1 - ramp(t, FELL + 0.6, FELL + 1))} text="RAIN!" color="#a9d8ff" size={120} rot={-7} t={t} />
          <Sparkles x={LAKE.x} y={LAKE.y - 30} t={t} on={window4(t, FILLED2, FILLED2 + 0.4, CLOUDS, CLOUDS + 0.5)} n={7} r={260} />
          <Sparkles x={1000} y={720} t={t} on={ramp(t, KINGDOM - 0.3, KINGDOM + 0.3)} n={10} r={600} color="#fff27a" />
        </Layer>
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- C. The rain clouds travel across the sky to Sunnyville
const SkyPanShot: React.FC<SceneProps> = ({ t }) => {
  const vw = useView();
  const camX = track(t, [
    [B_END, 560],
    [TRAVELLED, 900],
    [SUNNYVILLE + 0.4, 4720],
  ]);
  const cam: Cam = drift({ x: camX, y: 540, z: 1 }, t);
  const u = ramp(camX, 1500, 3800);
  const speed = clamp01(Math.abs(track(t + 0.05, [[B_END, 560], [TRAVELLED, 900], [SUNNYVILLE + 0.4, 4720]]) - camX) / 40);
  return (
    <AbsoluteFill style={{ backgroundColor: "#c9b5ff" }}>
      <svg viewBox={`0 0 ${vw.w} ${vw.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="s15PanA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#b9a2ff" />
            <stop offset="1" stopColor="#ffd6ef" />
          </linearGradient>
          <linearGradient id="s15PanB" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2fb8ff" />
            <stop offset="1" stopColor="#dcf7ff" />
          </linearGradient>
        </defs>
        <rect x={-10} y={-10} width={vw.w + 20} height={vw.h + 20} fill="url(#s15PanA)" />
        <rect x={-10} y={-10} width={vw.w + 20} height={vw.h + 20} fill="url(#s15PanB)" opacity={u} />
        <Layer cam={cam} p={0.6}>
          {/* far kingdom peaks → far green hills */}
          {[-200, 300, 800, 1300].map((x, i) => (
            <path key={i} d={`M${x - 300} 800 L${x - 60} ${520 - (i % 2) * 80} L${x} ${480 - (i % 2) * 80} L${x + 60} ${520 - (i % 2) * 80} L${x + 300} 800Z`} fill="#c4b2ff" {...ol("#c4b2ff", 2)} />
          ))}
          {[2300, 2800, 3300, 3800].map((x, i) => (
            <ellipse key={i} cx={x} cy={800} rx={420} ry={200 + (i % 2) * 50} fill="#8fe08a" {...ol("#8fe08a", 2)} />
          ))}
        </Layer>
        <Layer cam={cam} p={1}>
          {/* kingdom land */}
          <rect x={-1200} y={790} width={3300} height={1800} fill="#8ff0c8" />
          {[0, 500, 1000, 1500].map((x, i) => (
            <g key={i} transform={`translate(${x} 800)`}>
              <path d="M-120 0 L-40 -190 L0 -230 L40 -190 L120 0Z" fill={["#7fe8ff", "#c5a8ff", "#ffb3e0", "#9ff0e0"][i]} {...ol(["#7fe8ff", "#c5a8ff", "#ffb3e0", "#9ff0e0"][i])} />
              <path d="M-120 0 L-40 -190 L0 -230 L-30 0Z" fill="#ffffff" opacity={0.3} />
            </g>
          ))}
          {[250, 1250].map((x, i) => (
            <BubbleTree key={i} x={x} y={820} s={0.45} t={t} seed={i} />
          ))}
          {/* the sea between */}
          <rect x={2000} y={810} width={1000} height={1800} fill="#4fc3ff" {...ol("#4fc3ff", 2)} />
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M${2040 + (i % 7) * 135 + Math.sin(t * 2 + i) * 12} ${860 + Math.floor(i / 7) * 90} q20 -14 40 0 q20 14 40 0`} stroke="#ffffff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
          ))}
          {/* Sunnyville's green land */}
          <rect x={2950} y={800} width={4000} height={1800} fill="#7ddc6a" {...ol("#7ddc6a", 2)} />
          {[3200, 3700, 4900, 5600].map((x, i) => (
            <LollyTree key={i} x={x} y={830} s={0.6} t={t} seed={i} />
          ))}
          {[
            [4320, "#ff7fb0", "#7a6bff"],
            [4640, "#ffd84d", "#ff5f5f"],
            [5260, "#7fd8ff", "#ff9a3d"],
            [5560, "#b58cff", "#ffb21f"],
          ].map(([x, wall, roof], i) => (
            <House key={i} x={x as number} y={850} w={250} h={190} wall={wall as string} roof={roof as string} t={t} seed={i} />
          ))}
          <WaterTower t={t} x={4960} y={850} s={0.5} level={0.08} />
          {/* the welcome sign */}
          <g transform="translate(3980 880)">
            <rect x={-8} y={-190} width={16} height={190} rx={6} fill="#c88a4a" {...ol("#c88a4a")} />
            <rect x={-170} y={-260} width={340} height={96} rx={22} fill="#ffd23f" {...ol("#ffd23f")} />
            <text x={0} y={-196} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={52} fill="#ff5f8f" stroke="#ffffff" strokeWidth={6} paintOrder="stroke">
              SUNNYVILLE
            </text>
          </g>
          {/* the clouds travel with the camera */}
          {[
            [-430, 240, 0.95, 0],
            [0, 190, 1.2, 1.7],
            [430, 250, 1.0, 3.1],
          ].map(([dx, y, s, sd], i) => (
            <g key={i}>
              {[0, 1, 2].map((k) => (
                <path key={k} d={`M${camX + dx - 160 * s - 40 - k * 10} ${y - 30 + k * 30} l${-120 - k * 40} 0`} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={0.7 * speed} />
              ))}
              <FaceCloud x={camX + dx + Math.sin(t * 2 + sd) * 14} y={y} s={s} t={t} heavy={1} seed={sd} />
            </g>
          ))}
        </Layer>
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- D. Sunnyville: drip, drip, drip, whoosh — rain, then sunshine
const DRIP_X = [170, 330, 480];
const DoorOpen = EVERYONE - 0.3;
const TownShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [C_END, { x: 330, y: 700, z: 1.5 }],
      [DRIPS[2] + 0.3, { x: 340, y: 690, z: 1.45 }],
      [WHOOSH2 + 0.3, { x: 420, y: 640, z: 1.2 }],
      [RAN - 0.2, { x: 420, y: 660, z: 1.15 }],
      [CHILDREN, { x: 480, y: 680, z: 1.15 }],
      [FLOWERS, { x: 470, y: 740, z: 1.1 }],
      [TREES, { x: 620, y: 650, z: 1.0 }],
      [EMPTY - 0.1, { x: 620, y: 650, z: 1.0 }],
      [TANKS, { x: 1560, y: 480, z: 0.92 }],
    ]),
    t,
  );
  const dry = 0.75 * (1 - ramp(t, WHOOSH2, FLOWERS));
  const rain = ramp(t, WHOOSH2, RAIN2) * (1 - ramp(t, LAUGHED + 0.3, FLOWERS + 0.9));
  const bloom = ramp(t, FLOWERS, OPENED + 0.6);
  const level = mix(0.08, 1, ease(ramp(t, FILL - 0.9, AGAIN + 0.5)));
  const out = t > DoorOpen + 0.35;
  const wet = ramp(t, RAN, RAN + 2) * 0.55;
  const laugh = t > LAUGHED - 0.1;
  const dance = t > CHILDREN;
  const people: [Name, [number, number][], number, number][] = [
    ["MOM", [[DoorOpen + 0.35, SPOT.homeDoor], [RAN + 0.9, 110]], 860, 0],
    ["DAD", [[DoorOpen + 0.5, SPOT.homeDoor], [RAN + 1.1, 430]], 872, 1],
    ["LADY", [[DoorOpen + 0.4, 860], [RAN + 1.2, 660]], 884, 2],
    ["GRANDPA", [[DoorOpen + 0.2, -620], [RAN + 1.4, -140]], 890, 3],
    ["BOY", [[DoorOpen + 0.3, 1440], [RAN + 1.0, 920]], 905, 4],
  ];
  const list: [Name, number, number, Opts][] = out
    ? people.map(([name, keys, y, i]) => {
        const w = walker(t, keys, 22);
        const kid = name === "BOY";
        const parent = name === "MOM" || name === "DAD";
        const arrived = t > keys[1][0];
        const moving = w.walk > 0.05;
        const face = arrived ? (name === "GRANDPA" ? 1 : name === "BOY" || name === "LADY" ? -1 : name === "MOM" ? 1 : -1) : w.face;
        const sw = Math.sin(t * 7 + i);
        const o: Opts = {
          s: townS(y),
          face,
          walk: w.walk,
          phase: w.phase,
          wet,
          happy: arrived,
          expr: arrived ? "grin" : "o",
          lookAt: arrived ? [0.2, -0.7] : [0.6, 0],
          armL: moving ? 30 : 120 + sw * 12,
          armR: moving ? 30 : 120 - sw * 12,
          elbowL: moving ? 30 : 20,
          elbowR: moving ? 30 : 20,
        };
        if (kid && dance && arrived) Object.assign(o, { hop: Math.abs(Math.sin((t - CHILDREN) * 7)) * 50, armL: 150 + sw * 25, armR: 150 - sw * 25, elbowL: 20, elbowR: 20, tilt: sw * 10, lookAt: "cam" });
        if (parent && laugh && arrived) Object.assign(o, { armL: -20, armR: -20, elbowL: -70, elbowR: -70, tilt: Math.sin(t * 9 + i) * 7, mouth: 0.5 + 0.4 * Math.abs(Math.sin(t * 12 + i)), lookAt: name === "MOM" ? "DAD" : "MOM", hop: Math.abs(Math.sin(t * 9 + i)) * 8 });
        return [name, w.x, y, o];
      })
    : [];
  const cast = stage(t, list);
  const boy = people[4];
  const pw = walker(t, [[boy[1][0][0] + 0.1, boy[1][0][1] + 80], [boy[1][1][0] + 0.2, 1030]], 20);
  return (
    <Town
      t={t}
      cam={cam}
      dry={dry}
      rain={rain}
      bloom={bloom}
      level={level}
      homeDoor={hold(t, DoorOpen, DoorOpen + 0.3, RAN + 1.4, RAN + 1.8)}
      behind={
        bloom > 0.01 && (
          <g opacity={bloom * 0.85}>
            {["#ff5a7a", "#ff9f43", "#ffe14d", "#5fe36a", "#38b6ff", "#7a6bff"].map((col, i) => {
              const r = 640 - i * 24;
              return <path key={col} d={`M${620 - r} 790 A${r} ${r} 0 0 1 ${620 + r} 790`} stroke={col} strokeWidth={24} fill="none" />;
            })}
          </g>
        )
      }
      children={
        <>
          {DRIPS.map((d, i) => (
            <DropFall key={i} x={DRIP_X[i]} y0={420} y1={882} t={t} t0={d - 0.5} t1={d} s={3} face hang={0.4} />
          ))}
          <Actors list={cast} t={t} />
          {out && <Puppy x={pw.x} y={910 - (dance ? Math.abs(Math.sin((t - CHILDREN) * 8)) * 30 : 0)} s={0.45} t={t} walk={pw.walk} flip={t < boy[1][1][0] + 0.2} wag={1} />}
        </>
      }
      front={
        <>
          {DRIPS.map((d, i) => (
            <Word key={i} x={DRIP_X[i] + 40} y={[520, 470, 520][i]} s={pop(t, d, 0.25) * (1 - ramp(t, d + 0.45, d + 0.6))} text="drip!" color="#5fd6ff" size={80} rot={[-8, 6, -4][i]} t={t} />
          ))}
          <Word x={420} y={330} s={pop(t, WHOOSH2, 0.3) * (1 - ramp(t, EVERYONE - 0.2, EVERYONE + 0.2))} text="WHOOSH!" color="#5fd6ff" size={120} rot={-7} t={t} />
          {[-700, 520, 1000, 1500].map((x, i) => (
            <Sparkles key={i} x={x} y={560} t={t + i} on={window4(t, SPARKLED - 0.3, SPARKLED + 0.1, EMPTY + 0.4, EMPTY + 1)} n={6} r={120} color="#fff27a" />
          ))}
          <Sparkles x={SPOT.tower} y={150} t={t} on={ramp(t, AGAIN - 0.2, AGAIN + 0.3)} n={8} r={220} color="#fff27a" />
          <Word x={SPOT.tower + 330} y={230} s={pop(t, AGAIN, 0.35)} text="FULL!" color="#5fd6ff" size={110} rot={8} t={t} />
        </>
      }
    />
  );
};

// ---------------------------------------------------------------- E. The kitchen: the kids pop back home
const KX = { emma: 640, max: 860, mom: 1340 };
const KitchenShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [D_END, { x: 720, y: 640, z: 1.3 }],
      [MOTHER - 0.3, { x: 720, y: 640, z: 1.3 }],
      [STARED, { x: 1000, y: 600, z: 1.12 }],
      [WHERE.start, { x: 1150, y: 600, z: 1.18 }],
      [LOOK1 - 0.3, { x: 900, y: 610, z: 1.15 }],
      [SMILED, { x: 820, y: 620, z: 1.22 }],
      [LEARNING.start - 0.15, { x: 1000, y: 590, z: 1.05 }],
      [WHAT.start, { x: 1080, y: 590, z: 1.1 }],
    ]),
    t,
  );
  const sM = pop(t, POP_MAX, 0.45);
  const sE = pop(t, POP_EMMA, 0.45);
  const smile = t > SMILED - 0.1;
  const learn = t > LEARNING.start - 0.05;
  const maxFace = t > LOOK1 - 0.1 && !learn ? -1 : 1;
  const stare = t > MOTHER - 0.15;
  const wipe = Math.sin(t * 5);
  const list: [Name, number, number, Opts][] = [];
  if (sE > 0.01)
    list.push([
      "EMMA",
      KX.emma,
      990,
      {
        s: sE,
        face: 1,
        glow: 1 - ramp(t, POP_EMMA + 0.4, POP_EMMA + 2),
        lookAt: t < MOTHER ? [0.3, -0.2] : t > LOOK2 - 0.1 && !learn ? "MAX" : smile && !learn ? "cam" : "MOM",
        wide: t > POP_EMMA && t < MOTHER ? 0.6 : 0,
        happy: smile,
        expr: smile ? "grin" : "smile",
        blush: smile ? 0.3 : 0,
        armL: learn ? 150 : 8,
        armR: learn ? 150 : 8,
        elbowL: learn ? 14 : 6,
        elbowR: learn ? 14 : 6,
      },
    ]);
  if (sM > 0.01)
    list.push([
      "MAX",
      KX.max,
      985,
      {
        s: sM,
        face: maxFace,
        glow: 1 - ramp(t, POP_MAX + 0.4, POP_MAX + 2),
        lookAt: t < MOTHER ? [0.5, -0.3] : t > LOOK1 - 0.1 && !learn ? "EMMA" : learn ? "MOM" : "MOM",
        wide: t > POP_MAX && t < MOTHER ? 0.7 : 0,
        happy: smile,
        expr: smile ? "grin" : "smile",
        armL: learn ? 150 : 8,
        armR: learn ? 150 : 8,
        elbowL: learn ? 14 : 6,
        elbowR: learn ? 14 : 6,
      },
    ]);
  const puzzled = t > WHAT.start - 0.1;
  list.push([
    "MOM",
    KX.mom,
    985,
    {
      face: stare ? -1 : 1,
      lookAt: stare ? (t > LOOK1 && t < LEARNING.start ? "MAX" : "EMMA") : [0.3, 0.5],
      wide: stare && !puzzled ? 1 : 0.2,
      big: stare && t < WHERE.end + 0.6 ? 0.6 : 0,
      brow: puzzled ? 0.9 : stare ? 0.6 : 0,
      expr: puzzled ? "o" : stare && t < LOOK1 ? "o" : "smile",
      tilt: puzzled ? 10 : 0,
      armR: stare ? (puzzled ? 70 : undefined) : 40 + wipe * 10,
      elbowR: stare ? (puzzled ? 60 : undefined) : 30 - wipe * 10,
      hop: bump(t, MOTHER - 0.15, MOTHER + 0.25) * 22,
    },
  ]);
  const cast = stage(t, list);
  return (
    <Kitchen
      t={t}
      cam={cam}
      children={
        <>
          <Actors list={cast} t={t} />
          <Burst x={KX.max} y={760} t={t} at={POP_MAX} s={2.2} />
          <Burst x={KX.emma} y={800} t={t} at={POP_EMMA} s={2} color="#ff9fd6" />
          <Sparkles x={750} y={720} t={t} on={window4(t, POP_MAX - 0.2, POP_MAX, POP_EMMA + 1.6, POP_EMMA + 2.4)} n={10} r={260} />
        </>
      }
      front={
        <>
          <Word x={1560} y={350} s={pop(t, STARED, 0.3) * (1 - ramp(t, WHERE.end + 0.3, WHERE.end + 0.6))} text="!!" color="#ff6fae" size={110} rot={8} t={t} />
          <Word x={750} y={380} s={pop(t, LEARNING.start, 0.3) * (1 - ramp(t, WHAT.start, WHAT.start + 0.3))} text="LEARNING!" color="#ffd23f" size={100} rot={-6} t={t} />
          <Word x={1540} y={360} s={pop(t, WHAT.start + 0.2, 0.3)} text="?" color="#7a6bff" size={130} rot={10} t={t} />
          <Hearts x={760} y={560} t={t} on={window4(t, SMILED, SMILED + 0.3, LEARNING.start - 0.1, LEARNING.start + 0.2)} s={0.8} />
        </>
      }
    />
  );
};

// ---------------------------------------------------------------- F. The bathroom: Max at the sink, Emma's five-minute shower
const MX = 863; // Max on the step stool by the sink
const STOOL_TOP = 875;
const HANDLE: Pt = [SINK.x - 58, SINK.y - 24 - 112];
const CUP_REST: Pt = [1112, 640];
const CUP_FILL: Pt = [SINK.spout[0], 668];
const TIMER_STAND: Pt = [1480, 850];
const BathShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [E_END, { x: 700, y: 600, z: 1.12 }],
      [MAXRAN + 0.9, { x: 930, y: 600, z: 1.28 }],
      [TURNED1 - 0.3, { x: 960, y: 590, z: 1.32 }],
      [OFF + 0.6, { x: 960, y: 590, z: 1.32 }],
      [MOTHER2 - 0.4, { x: 800, y: 600, z: 1.15 }],
      [EMMAW - 0.1, { x: 820, y: 600, z: 1.15 }],
      [SET - 0.2, { x: 1560, y: 600, z: 1.15 }],
      [FIVE, { x: 1620, y: 630, z: 1.28 }],
      [BEEP + 0.6, { x: 1620, y: 630, z: 1.28 }],
    ]),
    t,
  );
  // Max: runs in, hops up onto the stool
  const mw = walker(t, [
    [E_END + 0.1, -220],
    [MAXRAN + 0.9, MX],
    [EMMAW - 0.3, MX],
    [EMMAW + 1.1, -260],
  ]);
  const onStool = ramp(t, MAXRAN + 0.7, MAXRAN + 1.0) * (1 - ramp(t, EMMAW - 0.5, EMMAW - 0.25));
  const my = mix(990, STOOL_TOP, onStool);
  // the cup: rests on the sink edge → in his hand → under the spout → back on the edge → raised proudly
  const cupHeld = (t > FILLED - 0.35 && t < QUICKLY + 0.25) || t > OFF + 0.4;
  const toFill = ease(ramp(t, FILLED - 0.3, FILLED));
  const toRest = ease(ramp(t, QUICKLY, QUICKLY + 0.25));
  const cupWorld: Pt = t < QUICKLY ? lerpPt(CUP_REST, CUP_FILL, toFill) : t < OFF + 0.4 ? lerpPt(CUP_FILL, CUP_REST, toRest) : lerpPt(CUP_REST, [1000, 560], ease(ramp(t, OFF + 0.4, OFF + 0.9)));
  const cupWater = t < FILLED ? 0 : ramp(t, FILLED, QUICKLY - 0.05) * 0.9;
  const turnOn = ease(ramp(t, TURNED1, TURNED1 + 0.45));
  const turnOff = ease(ramp(t, TURNED2, OFF + 0.2));
  const turn = 90 * turnOn * (1 - turnOff);
  const flow = ramp(t, TAPW, WATER) * (1 - ramp(t, TURNED2 + 0.05, OFF + 0.15));
  // where his right hand goes
  const handT: Pt | null =
    t > TURNED1 - 0.35 && t < TURNED1 + 0.7
      ? HANDLE
      : cupHeld && t < QUICKLY + 0.25
        ? [cupWorld[0] - 26, cupWorld[1] - 44]
        : t > FILLED - 0.6 && t < FILLED - 0.3
          ? [CUP_REST[0] - 26, CUP_REST[1] - 44]
          : t > TURNED2 - 0.3 && t < OFF + 0.3
            ? HANDLE
            : t > OFF + 0.3
              ? [cupWorld[0] - 26, cupWorld[1] - 44]
              : null;
  const tip = handT && (handT === HANDLE ? 14 : 0);
  const mr = handT ? reach("MAX", MX, my, 1, 1, handT, 0, tip ?? 0) : null;
  const maxOpts: Opts = {
    face: t < MAXRAN + 1 || t > EMMAW - 0.3 ? mw.face : 1,
    walk: mw.walk,
    phase: mw.phase,
    hop: (tip ?? 0) + bump(t, MAXRAN + 0.6, MAXRAN + 1.0) * 40 + bump(t, EMMAW - 0.5, EMMAW - 0.2) * 30,
    lookAt: flow > 0.1 ? { at: CUP_FILL } : t > SMILED2 - 0.6 ? "MOM" : { at: HANDLE },
    happy: t > OFF + 0.4,
    expr: t > OFF + 0.4 || flow > 0.5 ? "grin" : "smile",
    wide: flow > 0.5 && t < FILLED ? 0.7 : 0,
    armR: mr ? mr.a : 8,
    elbowR: mr ? mr.e : 6,
  };
  // Mom peeks in from the left and smiles
  const momW = walker(t, [
    [MOTHER2 - 1.0, -260],
    [MOTHER2 - 0.1, 230],
    [EMMAW + 0.2, 230],
    [EMMAW + 1.4, -320],
  ]);
  // Emma: walks in with the timer, sets it, puts it on the stand, showers behind the curtain, steps out at the beep
  const ew = walker(t, [
    [EMMAW - 0.25, -200],
    [SET - 0.15, 1360],
    [TIMERW + 0.9, 1360],
    [TIMERW + 1.5, SHOWER.x],
    [BEEP + 0.4, SHOWER.x],
    [BEEP + 1.0, SHOWER.x - 200],
  ]);
  const timerInHand = t < TIMERW + 0.75;
  const secs = t < SET ? 0 : t < MINUTES + 0.3 ? 300 * ease(ramp(t, SET, TIMERW + 0.35)) : 300 * (1 - ramp(t, MINUTES + 0.3, BEEP));
  const beep = window4(t, BEEP, BEEP + 0.05, BEEP + 0.9, BEEP + 1.1);
  const curtain = mix(0.15, 1, ease(ramp(t, TIMERW + 1.1, TIMERW + 1.5)) * (1 - ease(ramp(t, BEEP + 0.15, BEEP + 0.5))));
  const shower = ramp(t, TIMERW + 1.4, TIMERW + 1.7) * (1 - ramp(t, BEEP, BEEP + 0.15));
  const steam = ramp(t, TIMERW + 1.6, MINUTES + 1) * (1 - ramp(t, BEEP + 0.2, BEEP + 1.5));
  const er = timerInHand ? null : t < TIMERW + 0.95 ? reach("EMMA", ew.x, 995, 1, 1, [TIMER_STAND[0], TIMER_STAND[1] - 30], 0.3) : null;
  const list: [Name, number, number, Opts][] = mw.x > -250 ? [["MAX", mw.x, my, maxOpts]] : [];
  if (t > MOTHER2 - 1.0 && t < EMMAW + 1.4)
    list.push([
      "MOM",
      momW.x,
      990,
      { face: t < EMMAW + 0.2 ? 1 : -1, walk: momW.walk, phase: momW.phase, lookAt: "MAX", happy: t > SMILED2 - 0.2, expr: "grin", blush: t > SMILED2 ? 0.3 : 0, armL: -20, elbowL: -70 },
    ]);
  if (t > EMMAW - 0.3)
    list.push([
      "EMMA",
      ew.x,
      995,
      {
        face: ew.face,
        walk: ew.walk,
        phase: ew.phase,
        z: t > TIMERW + 1.1 && t < BEEP + 0.4 ? 900 : 995,
        lookAt: t < TIMERW + 0.9 ? { at: [ew.x + 60, 760] } : t > BEEP ? "cam" : [0.4, -0.3],
        happy: t > FIVE,
        expr: "grin",
        wet: ramp(t, BEEP + 0.2, BEEP + 0.6) * 0.5,
        armR: timerInHand ? (t > SET - 0.2 ? 55 : 20) : er ? er.a : t > BEEP + 0.3 ? 150 : 10,
        elbowR: timerInHand ? (t > SET - 0.2 ? 50 : 30) : er ? er.e : t > BEEP + 0.3 ? 20 : 6,
        armL: timerInHand && t > SET - 0.2 ? 40 : 8,
        elbowL: timerInHand && t > SET - 0.2 ? 60 : 6,
        crouch: er ? 0.3 : 0,
        holdR: timerInHand ? (
          <g transform={`rotate(${t > SET && t < TIMERW + 0.4 ? Math.sin(t * 30) * 8 : 0})`}>
            <Timer x={0} y={40} s={0.55} t={t} secs={secs} />
          </g>
        ) : undefined,
      },
    ]);
  if (cupHeld) maxOpts.holdR = <Cup x={26} y={44} s={0.9} t={t} water={cupWater} color="#ffb020" />;
  const cast = stage(t, list);
  return (
    <Bathroom
      t={t}
      cam={cam}
      tap={flow}
      turn={turn}
      curtain={curtain}
      showerOn={shower}
      steam={steam}
      behind={
        <>
          <Stool x={MX} y={990} h={990 - STOOL_TOP} w={170} />
          <Stool x={TIMER_STAND[0]} y={995} h={995 - TIMER_STAND[1]} w={130} c="#4fd0c8" />
          {!timerInHand && <Timer x={TIMER_STAND[0]} y={TIMER_STAND[1]} s={0.62} t={t} secs={secs} beep={beep} />}
          {!cupHeld && <Cup x={cupWorld[0]} y={cupWorld[1]} s={0.9} t={t} water={cupWater} color="#ffb020" />}
        </>
      }
      children={<Actors list={cast} t={t} />}
      front={
        <>
          <Sparkles x={1000} y={560} t={t} on={window4(t, OFF + 0.6, OFF + 0.9, MOTHER2 + 0.6, MOTHER2 + 1.2)} n={6} r={90} />
          <Word x={1250} y={420} s={pop(t, QUICKLY, 0.3) * (1 - ramp(t, OFF + 0.4, OFF + 0.7))} text="CLICK!" color="#ffd23f" size={80} rot={8} t={t} />
          <Hearts x={250} y={300} t={t} on={window4(t, SMILED2, SMILED2 + 0.3, EMMAW + 0.5, EMMAW + 0.9)} s={0.9} />
          <Word x={1460} y={540} s={pop(t, FIVE, 0.35) * (1 - ramp(t, MINUTES + 0.9, MINUTES + 1.2))} text="5 MINUTES" color="#2ed3c6" size={80} rot={-5} t={t} />
          <Word x={1220} y={640} s={pop(t, BEEP, 0.3)} text="BEEP!" color="#ff6fae" size={100} rot={-8} t={t} />
        </>
      }
    />
  );
};

// ---------------------------------------------------------------- G. The backyard: hose away, watering can, "one drop + one drop + one drop…"
const YS = YARD_S.kid;
const CAN_GRIP: Pt = [1300, 975 - 130 * 0.9];
const YX = { dad: 420, mom: 610, emma: 990, max: 1180 };
const DROPS: { at: Pt; t0: number; c: string }[] = [
  { at: [1370, 560], t0: ONEDROP, c: "#38b6ff" },
  { at: [810, 600], t0: EDROP2, c: "#5fd6ff" },
  { at: [1090, 380], t0: MDROP, c: "#2f9df0" },
];
const MERGE: Pt = [1090, 420];
const YardShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [F_END, { x: 640, y: 620, z: 1.15 }],
      [SAW, { x: 900, y: 640, z: 1.25 }],
      [AWAY + 0.3, { x: 900, y: 640, z: 1.25 }],
      [USED, { x: 1150, y: 640, z: 1.25 }],
      [CANW, { x: 1150, y: 640, z: 1.22 }],
      [DADQ.start + 0.2, { x: 800, y: 600, z: 1.1 }],
      [DADWHAT.end, { x: 820, y: 600, z: 1.1 }],
      [HELD1 + 0.2, { x: 1010, y: 580, z: 1.12 }],
      [DIFF + 0.9, { x: 1010, y: 580, z: 1.12 }],
      [PARENTS.start, { x: 820, y: 590, z: 1.1 }],
    ]),
    t,
  );
  // Max
  const mw = walker(t, [
    [WENT2 - 0.2, BACKDOOR.x],
    [SAW - 0.05, 980],
    [PUT - 0.1, 980],
    [PUT + 0.4, 930],
    [INSTEAD + 0.1, 930],
    [USED - 0.35, YX.max],
  ]);
  const crouchPick = hold(t, PICKED - 0.45, PICKED - 0.15, PICKED + 0.1, PICKED + 0.35);
  const crouchCan = hold(t, USED - 0.35, USED - 0.1, USED + 0.2, USED + 0.4);
  const crouchDown = hold(t, DISCOVERED.start - 0.7, DISCOVERED.start - 0.45, DISCOVERED.start - 0.15, DISCOVERED.start + 0.1);
  const hoseHeld = t > PICKED - 0.1 && t < AWAY + 0.25;
  const canHeld = t > USED - 0.1 && t < DISCOVERED.start - 0.35;
  const pour = window4(t, WATERING - 0.2, WATERING + 0.2, CANW + 0.4, CANW + 0.8);
  const maxFace = t < SAW ? mw.face : t > PUT - 0.1 && t < INSTEAD + 0.1 ? -1 : t > DADQ.start - 0.2 && t < CAN2 - 0.1 ? -1 : 1;
  const mCrouch = Math.max(crouchPick * 0.9, crouchCan * 0.6, crouchDown * 0.6);
  const mr =
    t > PICKED - 0.45 && t < PICKED + 0.1
      ? reach("MAX", mw.x, 980, YS, 1, [1080, 940], mCrouch)
      : (t > USED - 0.35 && t < USED) || (t > DISCOVERED.start - 0.7 && t < DISCOVERED.start - 0.2)
        ? reach("MAX", mw.x, 980, YS, 1, CAN_GRIP, mCrouch)
        : null;
  const finger = t > HELD1 + 0.2 && t < CAN2;
  const maxArm: { a: number; e: number } = mr
    ? mr
    : hoseHeld
      ? { a: 70, e: -10 }
      : canHeld
        ? { a: 40 + pour * 25, e: -5 }
        : finger
          ? { a: 150, e: 25 }
          : t > CAN2 - 0.05 && t < PARENTS.start
            ? { a: 150 + Math.sin(t * 8) * 10, e: 15 }
            : { a: 8, e: 6 };
  // Emma, Dad and Mom come out of the back door
  const backDoor = window4(t, DADQ.start - 0.5, DADQ.start - 0.2, PARENTS.end, PARENTS.end + 1);
  const dw = walker(t, [
    [DADQ.start - 0.3, BACKDOOR.x],
    [DISCOVERED.start, YX.dad],
  ]);
  const ew = walker(t, [
    [DADQ.start + 0.1, BACKDOOR.x],
    [DADQ.end + 0.4, YX.emma],
  ]);
  const momw = walker(t, [
    [DADQ.end + 0.2, BACKDOOR.x],
    [DADWHAT.start, YX.mom],
  ]);
  const shout = t > CAN2 - 0.05 && t < PARENTS.start;
  const grin = t > HUGE;
  const kidLook = (other: Name): Opts["lookAt"] => (shout ? "cam" : t > DADQ.start - 0.2 && t < HELD1 ? "DAD" : t > HELD1 && t < CAN2 ? other : t > PARENTS.start ? "DAD" : undefined);
  const list: [Name, number, number, Opts][] = [];
  if (t > WENT2 - 0.25)
    list.push([
      "MAX",
      mw.x,
      980,
      {
        s: YS,
        face: maxFace,
        walk: mw.walk,
        phase: mw.phase,
        crouch: mCrouch,
        lean: crouchPick * 14,
        lookAt: t > SAW && t < PICKED ? { at: [1100, 948] } : t > INSTEAD && t < CANW ? { at: [1400, 980] } : kidLook("EMMA"),
        wide: t > SAW && t < PICKED - 0.4 ? 0.5 : 0,
        brow: t > INSTEAD - 0.2 && t < INSTEAD + 0.6 ? 0.8 : 0,
        happy: grin || (t > USED && t < DADQ.start),
        expr: grin || t > USED ? "grin" : "smile",
        armR: maxArm.a,
        elbowR: maxArm.e,
        armL: shout ? 150 - Math.sin(t * 8) * 10 : 8,
        elbowL: shout ? 15 : 6,
        holdR: hoseHeld ? (
          <Hose x={0} y={0} s={0.9} t={t} aim={-50} len={240} wiggle={0.15} />
        ) : canHeld ? (
          <WateringCan x={0} y={0} s={0.9} t={t} pour={pour} />
        ) : finger ? (
          <Finger />
        ) : undefined,
      },
    ]);
  if (t > DADQ.start + 0.05)
    list.push([
      "EMMA",
      ew.x,
      985,
      {
        s: YS,
        face: shout ? 1 : t > DADQ.end + 0.4 ? -1 : ew.face,
        walk: ew.walk,
        phase: ew.phase,
        lookAt: kidLook("MAX"),
        happy: grin,
        expr: grin ? "grin" : "smile",
        armR: t > HELD2 + 0.2 && t < CAN2 ? 150 : shout ? 150 + Math.sin(t * 8) * 10 : 8,
        elbowR: t > HELD2 + 0.2 && t < CAN2 ? 25 : shout ? 15 : 6,
        armL: shout ? 150 - Math.sin(t * 8 + 1) * 10 : 8,
        elbowL: shout ? 15 : 6,
        holdR: t > HELD2 + 0.2 && t < CAN2 ? <Finger /> : undefined,
      },
    ]);
  const biggest = t > SMILED3 - 0.1;
  const parent = (name: Name, x: number, y: number, walk: number, phase: number, face: number, i: number): [Name, number, number, Opts] => [
    name,
    x,
    y,
    {
      s: YARD_S.adult,
      face,
      walk,
      phase,
      lookAt: t > HELD1 && t < CAN2 ? { at: [1090, 560] } : t > CAN2 ? "MAX" : undefined,
      wide: t > MDROP && t < HUGE ? 0.7 : 0,
      brow: t > ONEDROP && t < HUGE ? 0.5 : 0,
      happy: grin,
      expr: biggest ? "grin" : grin ? "grin" : "smile",
      big: biggest ? 0.3 : 0,
      blush: biggest ? 0.4 : 0,
      hop: biggest ? Math.abs(Math.sin(t * 6 + i)) * 10 : 0,
      armL: biggest ? 60 + Math.sin(t * 5 + i) * 8 : undefined,
      elbowL: biggest ? 60 : undefined,
      armR: biggest ? 60 - Math.sin(t * 5 + i) * 8 : undefined,
      elbowR: biggest ? 60 : undefined,
      mouth: biggest ? 0.6 : undefined,
    },
  ];
  if (t > DADQ.start - 0.3) list.push(parent("DAD", dw.x, 965, dw.walk, dw.phase, 1, 0));
  if (t > DADQ.end + 0.15) list.push(parent("MOM", momw.x, 970, momw.walk, momw.phase, 1, 1));
  const cast = stage(t, list);
  // the counting drops
  const fly = ease(ramp(t, CAN2, HUGE));
  const merged = t > HUGE;
  const growFirst = mix(0.4, 1, ease(ramp(t, EDROP1, EDROP1 + 0.4)));
  const pts = DROPS.map((d) => lerpPt(d.at, MERGE, fly));
  return (
    <Backyard
      t={t}
      cam={cam}
      tank={1}
      bloom={1}
      backDoor={Math.max(backDoor, window4(t, WENT2 - 0.5, WENT2 - 0.3, WENT2 + 0.3, WENT2 + 0.7))}
      children={
        <>
          {!canHeld && <WateringCan x={CAN_GRIP[0]} y={CAN_GRIP[1]} s={0.9} t={t} />}
          <Actors list={cast} t={t} />
          <FlowerBed x0={1340} x1={1640} y={1050} t={t} n={7} pop={1} seed="s15can" s={1.1} />
          <Sparkles x={1490} y={980} t={t} on={window4(t, WATERING + 0.3, WATERING + 0.6, CANW + 0.8, CANW + 1.2)} n={6} r={130} />
        </>
      }
      front={
        <>
          <Pointer x={1110} y={860} t={t} s={pop(t, HOSEW, 0.3) * (1 - ramp(t, PICKED - 0.6, PICKED - 0.4))} />
          <Word x={1000} y={420} s={pop(t, INSTEAD, 0.3) * (1 - ramp(t, USED, USED + 0.3))} text="!" color="#ffd23f" size={130} rot={8} t={t} />
          {!merged &&
            DROPS.map((d, i) => (
              <BigDrop key={i} x={pts[i][0]} y={pts[i][1]} s={pop(t, d.t0, 0.4) * (i === 0 ? growFirst : 1) * (1 - fly * 0.4)} t={t} color={d.c} seed={i * 2} />
            ))}
          <Word x={1230} y={445} s={pop(t, PLUS1, 0.3) * (1 - ramp(t, CAN2, CAN2 + 0.2))} text="+" color="#ff6fae" size={110} rot={0} t={t} />
          <Word x={950} y={445} s={pop(t, PLUS2, 0.3) * (1 - ramp(t, CAN2, CAN2 + 0.2))} text="+" color="#ff6fae" size={110} rot={0} t={t} />
          <Word x={1370} y={470} s={pop(t, TINY, 0.3) * (1 - ramp(t, HELD2, HELD2 + 0.3))} text="tiny" color="#7fd8ff" size={56} rot={-8} t={t} />
          {merged && <BigDrop x={MERGE[0]} y={MERGE[1]} s={1.6 * (1 - ramp(t, HUGE + 0.05, HUGE + 0.25))} t={t} />}
          <Splash x={MERGE[0]} y={MERGE[1] + 60} t={t} at={HUGE + 0.05} s={3} />
          <Burst x={MERGE[0]} y={MERGE[1]} t={t} at={HUGE} s={3} color="#7fd8ff" />
          <Word x={1090} y={290} s={pop(t, HUGE, 0.4) * (1 - ramp(t, PARENTS.start - 0.2, PARENTS.start + 0.2))} text="HUGE DIFFERENCE!" color="#ffd23f" size={92} rot={-4} t={t} />
          <Confetti t={t} at={HUGE} x0={300} y0={140} w={1600} h={900} n={60} />
          <Hearts x={YX.dad + 10} y={300} t={t} on={ramp(t, SMILED3 - 0.1, SMILED3 + 0.3)} s={1.1} />
          <Hearts x={YX.mom + 10} y={310} t={t} on={ramp(t, SMILED3, SMILED3 + 0.4)} s={1.1} color="#ff8fc7" />
          <Sparkles x={520} y={480} t={t} on={ramp(t, BIGGEST - 0.2, BIGGEST + 0.3)} n={8} r={260} color="#fff27a" />
        </>
      }
    />
  );
};

// ---------------------------------------------------------------- the scene
export const S15Back: React.FC<SceneProps> = ({ t }) => {
  if (t < A_END) return <SummitShot t={t} />;
  if (t < B_END) return <VistaShot t={t} />;
  if (t < C_END) return <SkyPanShot t={t} />;
  if (t < D_END) return <TownShot t={t} />;
  if (t < E_END) return <KitchenShot t={t} />;
  if (t < F_END) return <BathShot t={t} />;
  return <YardShot t={t} />;
};

// ---------------------------------------------------------------- sound
export const S15_CUES: Cue[] = [
  // summit
  c(FLOATED, v("heavenly-shimmer", 3), 2.5, 0.8),
  c(SKY + 0.5, "pop-small", 1, 0.7),
  c(WHOOSH1, "whoosh", 1.5),
  c(WHOOSH1 + 0.05, "boom", 2, 0.5),
  c(STREAM, "splash", 2),
  c(BURST, v("cheer", 2), 2.5, 0.8),
  c(BURST + 0.6, v("heavenly-shimmer", 3), 2.5, 0.7),
  // kingdom vista
  c(RIVERS, "gurgle", 1.6, 0.8),
  c(FILLED1, "splash1", 1.5),
  c(LAKES, "bubbles", 1.5, 0.8),
  c(FILLED2, "splash", 1.5),
  c(CLOUDS, "whoosh-soft", 1.4, 0.8),
  c(HEAVY, "boing", 1, 0.6),
  c(SUDDENLY, "tension-riser", 0.8, 0.4),
  c(RAIN1, "rain", 4, 0.9),
  c(FELL + 0.3, v("cheer", 2), 2.2, 0.6),
  c(KINGDOM, v("heavenly-shimmer", 3), 2, 0.6),
  // sky travel
  c(B_END + 0.15, "whoosh", 1.4),
  c(TRAVELLED + 0.6, "whoosh-soft", 1.2),
  c(SUNNYVILLE, "ding", 1.2, 0.7),
  // town
  ...DRIPS.map((d) => c(d, v("drip", 3), 1)),
  c(WHOOSH2, "whoosh", 1.2),
  c(RAIN2, "rain", 4.5, 1),
  c(DoorOpen + 0.2, "door-light", 1.2),
  c(RAN, "footsteps", 1.5, 0.8),
  c(RAN + 0.5, v("cheer", 2), 2.5, 0.8),
  c(DANCED, "boing", 1, 0.7),
  c(DANCED + 0.4, v("woof", 2), 1, 0.8),
  c(LAUGHED, "rain", 2.5, 0.5),
  c(OPENED, "pop", 0.8),
  c(OPENED + 0.3, "pop-small", 0.8),
  c(SPARKLED, v("heavenly-shimmer", 3), 2),
  c(SPARKLED + 0.8, "tweet", 1.5, 0.8),
  c(TANKS, "gurgle", 1.6),
  c(FILL, "bubbles", 1.2, 0.8),
  c(AGAIN, "ding", 1.2),
  // kitchen
  c(POP_MAX, "pop", 0.8),
  c(POP_MAX + 0.05, v("heavenly-shimmer", 3), 2, 0.6),
  c(POP_EMMA, "pop", 0.8),
  c(STARED, "record-scratch", 1, 0.6),
  c(LOOK1, "swipe", 0.6, 0.6),
  c(LOOK2, "swipe", 0.6, 0.6),
  c(SMILED, "ding", 1, 0.7),
  c(LEARNING.start, v("cheer", 2), 1.6, 0.6),
  c(WHAT.start + 0.2, "boing", 0.8, 0.6),
  // bathroom
  c(MAXRAN, "footsteps", 1.2, 0.8),
  c(MAXRAN + 0.9, "boing", 0.6, 0.5),
  c(TURNED1, v("squeak", 2), 0.8),
  c(TAPW, "tap-run", 3.6, 0.8),
  c(FILLED, "pour", 1.3, 0.8),
  c(TURNED2, v("squeak", 2), 0.8),
  c(OFF + 0.5, "ding", 1, 0.7),
  c(SMILED2, "pop-small", 0.8),
  c(EMMAW + 0.2, "footsteps", 1.2, 0.7),
  c(SET, "click", 0.6),
  c(TIMERW, "clock-tick", 1.3, 0.7),
  c(TIMERW + 1.1, "swipe", 0.6, 0.6),
  c(TIMERW + 1.4, "spray", 2.2, 0.5),
  c(MINUTES + 0.3, "clock-tick", 1.2, 0.7),
  c(BEEP, "timer", 1.2),
  c(BEEP + 0.2, "swipe", 0.6, 0.6),
  // backyard
  c(WENT2 - 0.4, "door-light", 1),
  c(WENT2, "footsteps", 1.1, 0.8),
  c(SAW, "pop-small", 0.8),
  c(PICKED, "swipe", 0.6),
  c(AWAY, "click", 0.6),
  c(INSTEAD, "ding", 1),
  c(USED, v("clink", 2), 0.8, 0.7),
  c(WATERING, "pour", 1.6),
  c(CANW + 0.3, "tweet", 1.2, 0.7),
  c(DADQ.start - 0.5, "door-light", 1),
  c(DADQ.end + 0.2, "footsteps", 1.2, 0.7),
  c(DISCOVERED.end, "pop-small", 0.6, 0.6),
  c(HELD1 + 0.2, "pop-small", 0.6),
  c(ONEDROP, v("drip", 3), 0.8),
  c(EDROP1, "pop", 0.8),
  c(EDROP2, v("drip", 3), 0.8),
  c(MDROP, v("drip", 3), 0.8),
  c(CAN2, "whoosh", 0.8),
  c(HUGE, "splash1", 1.5),
  c(HUGE + 0.1, "jackpot", 2, 0.6),
  c(DIFF + 0.2, v("cheer", 2), 2.5, 0.8),
  c(SMILED3, v("heavenly-shimmer", 3), 2.2, 0.7),
  ...each([BIGGEST], "pop-small", 0.6, 0.6),
];
