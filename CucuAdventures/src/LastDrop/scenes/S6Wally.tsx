import React from "react";
import { important } from "../../GoldenGoose/hide";
import { Cue, c, each } from "../cues";
import { DROP, K, Lagoon, SkyScreen, Sparkle } from "../kingdom";
import { Bucket, Burst, CountNumber, Hose, NameTag, Puddle, Shower, Sparkles, SpeechBurst, Steam, Toothbrush, WaterDrop, WateringCan, Word } from "../props";
import { Actors, Cam, Opts, camAt, drift, stage, walker } from "../stage";
import { Cloud, House, Sun, Tap } from "../town";
import { P, backOut, bump, clamp01, ease, hold, mix, ol, pop, ramp, track } from "../theme";
import { L, Name, S, W, WE } from "../timing";
import { SceneProps } from "./types";

// 6. Wally Water Drop — the kids wake on a giant lily pad in the Lagoon; Wally floats in (name tag); the comic Q&A; his smile
// disappears; the SkyScreen shows Sunnyville wasting water (brushing, shower, hose, bucket, neighbours, everyone); "You wasted
// it"; the snap → one drop … billions → a river; the join-in "one drop plus one drop plus one drop makes a river"; Wally points
// at the far mountain (Land of Lost Drops); "Maybe?"; "You must find… the Last Drop!"

// ---------------------------------------------------------------- timings (all from the voiceover)
const T0 = S(6).start;
const WAKE = L(78, "NARRATOR");
const OPEN = W(78, "opened");
const GIANT = W(78, "giant");
const MAXW = W(78, "Max");
const LYING = W(78, "lying");
const FLOAT = W(79, "floating");
const ROUND = W(79, "round");
const SPARK = W(79, "sparkling");
const EARS = W(79, "waterdrop");
const FIN = L(80, "WALLY");
const TIME = W(80, "time");
const WHO = L(81, "MAX");
const IAM = L(82, "WALLY");
const WHAT = L(83, "MAX");
const WWD = L(84, "WALLY");
const TALK = L(85, "EMMA");
const IMP = L(86, "WALLY");
const IMPW = W(86, "important");
const THANK = W(86, "thank");
const TAKE = L(87, "MAX");
const NO = L(88, "WALLY");
const WHODID = L(89, "MAX");
const SMILE = L(90, "NARRATOR");
const GONE = W(90, "disappeared");
const NOBODY = L(91, "WALLY");
const MEAN = L(92, "EMMA");
const POINT = W(93, "pointed");
const SCREEN = W(93, "screen", 0);
const SKYW = W(93, "sky");
const ONSCR = W(93, "On");
const SUNNY = W(93, "Sunnyville");
const CHANGE = W(93, "picture", 1);
const BRUSH = W(94, "brushing");
const TAPW = W(94, "tap");
const SHH = W(94, "running") + 0.3;
const SHOWER = W(94, "Then");
const LONG = W(94, "long");
const HOSE = W(95, "Then", 0);
const HOSEW = W(95, "hose");
const BUCKET = W(95, "and", 0);
const FILL = W(95, "filling");
const LEAVE = W(95, "leaving");
const SPILL = W(95, "spill");
const NEIGH = W(95, "then", 1);
const EVERY = W(95, "then", 2);
const WASTE = L(96, "WALLY");
const WASTED = W(96, "wasted");
const LITTLE = L(97, "MAX");
const SAYS = L(98, "WALLY");
const SNAP = W(99, "snapped");
const CHANGED = W(99, "screen");
const ONE = W(99, "One");
const ANOTHER = [W(99, "another", 0), W(99, "another", 1)];
const THOUS = W(100, "thousands");
const MILL = W(100, "Millions");
const BILL = W(100, "Billions");
const RIVER1 = L(101, "WALLY");
const TINY = W(101, "tiny");
const D1 = [W(101, "drop", 1), W(101, "drop", 2), W(101, "drop", 3)];
const PLUS1 = [W(101, "plus", 0), W(101, "plus", 1)];
const RIV1 = W(101, "river");
const JOIN = L(102, "NARRATOR");
const ONES2 = [W(102, "One", 0), W(102, "one", 1), W(102, "one", 2)];
const D2 = [W(102, "drop", 0), W(102, "drop", 1), W(102, "drop", 2)];
const PLUS2 = [W(102, "plus", 0), W(102, "plus", 1)];
const MAKES = W(102, "makes");
const RIV2 = W(102, "river");
const SOWHAT = L(103, "EMMA");
const TOWARD = L(104, "NARRATOR");
const POINT2 = W(104, "pointed");
const MOUNT = W(104, "mountain");
const TRAP = L(105, "WALLY");
const TRAPW = W(105, "trapped");
const LAND = W(105, "Land");
const BACK = L(106, "MAX");
const MAYBE = L(107, "WALLY");
const KMAYBE = L(108, "KIDS");
const LAST = L(109, "WALLY");
const YOU = W(109, "You");
const FIND = W(109, "find");
const LASTW = W(109, "Last");
const END = S(6).end;

// ---------------------------------------------------------------- spots
const SCR = { x: 960, y: 272, w: 720, h: 384 }; // our screen (smaller and higher than the default so heads never cover it)
const KS = { emma: 0.85, max: 0.82 };
const EX = 720;
const EY = 912;
const MX = 1150;
const MY = 925;
const WX = 1400;
const WY = 760;
const MTN = { x: 230, y: 702 }; // the far mountain on the horizon (Land of Lost Drops)
const SKY_ROW = 230; // world y of the join-in counting row
const ROW_X = [330, 760, 1190];
const PLUS_X = [545, 975];

const CAM_SCREEN: Cam = { x: SCR.x, y: SCR.y - 4, z: 2.1 };
const WIDE: Cam = { x: 960, y: 540, z: 1 };
const TWO: Cam = { x: 1060, y: 620, z: 1.15 };
const REACT = [SHH + 0.4, SHOWER - 0.05] as const; // cutaway to the kids between the brushing and the shower pictures

const CAM: [number, Cam][] = [
  [T0, { x: 850, y: 760, z: 1.8 }],
  [OPEN + 1.4, { x: 850, y: 760, z: 1.8 }],
  [GIANT + 0.5, { x: 920, y: 640, z: 1.15 }],
  [MAXW - 0.1, { x: 920, y: 640, z: 1.15 }],
  [LYING + 0.4, { x: 1060, y: 830, z: 1.65 }],
  [FLOAT, { x: 1060, y: 830, z: 1.6 }],
  [FLOAT + 1.1, { x: 1150, y: 620, z: 1.15 }],
  [ROUND - 0.25, { x: 1160, y: 620, z: 1.15 }],
  [ROUND + 0.35, { x: 1420, y: 620, z: 2.6 }],
  [FIN.start - 0.05, { x: 1420, y: 610, z: 2.7 }],
  [FIN.start - 0.05, TWO],
  [WHO.end, TWO],
  [IAM.start + 0.4, { x: 1180, y: 630, z: 1.3 }],
  [WHAT.start + 0.2, { x: 1110, y: 640, z: 1.25 }],
  [WWD.start + 0.3, { x: 1250, y: 620, z: 1.4 }],
  [TALK.start + 0.1, { x: 1060, y: 640, z: 1.3 }],
  [IMP.start + 0.3, { x: 1250, y: 620, z: 1.4 }],
  [TAKE.start + 0.3, { x: 1080, y: 640, z: 1.25 }],
  [WHODID.end, { x: 1100, y: 640, z: 1.25 }],
  [GONE, { x: 1380, y: 640, z: 1.75 }],
  [MEAN.start - 0.05, { x: 1380, y: 640, z: 1.78 }],
  [MEAN.start - 0.05, TWO],
  [POINT, TWO],
  [SKYW, WIDE],
  [ONSCR - 0.1, WIDE],
  [ONSCR + 0.7, CAM_SCREEN],
  [REACT[0], CAM_SCREEN],
  [REACT[0], WIDE],
  [REACT[1], { x: 975, y: 545, z: 1.02 }],
  [REACT[1], CAM_SCREEN],
  [WASTE.start - 0.05, CAM_SCREEN],
  [WASTE.start - 0.05, WIDE],
  [CHANGED - 0.1, WIDE],
  [CHANGED + 0.7, CAM_SCREEN],
  [RIVER1.start - 0.05, CAM_SCREEN],
  [RIVER1.start - 0.05, WIDE],
  [SOWHAT.start, WIDE],
  [SOWHAT.start + 0.6, TWO],
  [POINT2, TWO],
  [MOUNT + 0.3, { x: 760, y: 520, z: 1.15 }],
  [TRAP.end + 0.2, { x: 755, y: 515, z: 1.16 }],
  [BACK.start + 0.1, TWO],
  [LAST.start, TWO],
  [YOU, { x: 1180, y: 630, z: 1.35 }],
  [LASTW, { x: 1200, y: 640, z: 1.45 }],
];

// ---------------------------------------------------------------- small helpers
const f = (n: number) => n.toFixed(1);
// Mouth for "saying it along" with the narrator on the join-in words
const sayAlong = (t: number) => {
  const ws = L(102).words.slice(6);
  const w = ws.find((x) => t >= x.s && t <= x.e + 0.03);
  return w ? 0.3 + 0.7 * Math.abs(Math.sin(((t - w.s) / Math.max(0.08, w.e - w.s)) * Math.PI)) : 0;
};
const hopOn = (t: number, times: number[], h = 30) => Math.max(0, ...times.map((a) => bump(t, a - 0.05, a + 0.3))) * h;

// A music note (for Emma singing in the shower)
const Note: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly c?: string; readonly o?: number }> = ({ x, y, s = 1, c = "#ff6fbf", o = 1 }) => (
  <g transform={`translate(${f(x)} ${f(y)}) scale(${s.toFixed(3)})`} opacity={o}>
    <path d="M6 -2 L6 -40 L26 -46 L26 -12" stroke={c} strokeWidth={5} fill="none" strokeLinejoin="round" />
    <ellipse cx={0} cy={0} rx={9} ry={7} transform="rotate(-20)" fill={c} {...ol(c, 2)} />
    <ellipse cx={20} cy={-8} rx={9} ry={7} transform="rotate(-20 20 -8)" fill={c} {...ol(c, 2)} />
  </g>
);

// A clock with a hand whizzing round (the "very long" shower)
const Clock: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number }> = ({ x, y, t, s = 1 }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s.toFixed(3)})`}>
      <circle r={44} fill="#ffd23f" {...ol("#ffd23f")} />
      <circle r={35} fill="#ffffff" {...ol("#ffffff", 2)} />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={Math.cos((i * Math.PI) / 2) * 27} cy={Math.sin((i * Math.PI) / 2) * 27} r={3.5} fill="#ff6fbf" />
      ))}
      <path d={`M0 0 L${f(Math.sin(t * 9) * 26)} ${f(-Math.cos(t * 9) * 26)}`} stroke="#2a8cf0" strokeWidth={4} strokeLinecap="round" />
      <path d={`M0 0 L${f(Math.sin(t * 0.8) * 17)} ${f(-Math.cos(t * 0.8) * 17)}`} stroke="#ff5a6a" strokeWidth={5} strokeLinecap="round" />
      <circle r={4} fill="#2a8cf0" />
    </g>
  );

// Picture backgrounds inside the screen
const SkyBg: React.FC<{ readonly t: number; readonly ground?: string; readonly g?: number }> = ({ t, ground = P.grass, g = 318 }) => (
  <g>
    <rect x={-10} y={-10} width={SCR.w + 20} height={SCR.h + 20} fill={P.skyLight} />
    <rect x={-10} y={-10} width={SCR.w + 20} height={160} fill={P.sky} opacity={0.55} />
    <Cloud x={560 + Math.sin(t * 0.4) * 14} y={70} s={0.32} />
    <Cloud x={190 - Math.sin(t * 0.3) * 12} y={50} s={0.24} />
    <rect x={-10} y={g} width={SCR.w + 20} height={SCR.h - g + 10} fill={ground} {...ol(ground)} />
  </g>
);
const TileBg: React.FC<{ readonly wall: string; readonly floor: string; readonly g?: number }> = ({ wall, floor, g = 318 }) => (
  <g>
    <rect x={-10} y={-10} width={SCR.w + 20} height={SCR.h + 20} fill={wall} />
    {Array.from({ length: 13 }, (_, i) => (
      <path key={`v${i}`} d={`M${i * 60} 0 L${i * 60} ${g}`} stroke="#ffffff" strokeWidth={3} opacity={0.6} />
    ))}
    {Array.from({ length: 6 }, (_, i) => (
      <path key={`h${i}`} d={`M0 ${i * 60} L${SCR.w} ${i * 60}`} stroke="#ffffff" strokeWidth={3} opacity={0.6} />
    ))}
    <rect x={-10} y={g} width={SCR.w + 20} height={SCR.h - g + 10} fill={floor} {...ol(floor)} />
  </g>
);

// ---------------------------------------------------------------- the screen's pictures (local coords 0..720 × 0..384)
const PicTown: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <SkyBg t={t} />
    <g transform="translate(96 78)">
      <Sun t={t} r={34} />
    </g>
    {[
      [130, "#ff8fb8", "#ff5a6a"],
      [360, "#ffd23f", "#2d9cff"],
      [590, "#7be6b6", "#a05cff"],
    ].map(([x, wall, roof], i) => (
      <g key={i} transform={`translate(${x} 322) scale(0.4)`}>
        <House x={0} y={0} wall={wall as string} roof={roof as string} t={t} seed={i} />
      </g>
    ))}
    <Sparkles x={360} y={150} t={t} r={300} n={8} />
  </g>
);

const PicBrush: React.FC<{ readonly t: number }> = ({ t }) => {
  const scrub = Math.sin(t * 22) * 7;
  const cast = stage(t, [
    [
      "MAX",
      300,
      350,
      { s: 0.6, auto: false, armR: 100 + scrub, elbowR: 100, holdR: <Toothbrush s={0.8} rot={190} t={t} foam={0.8} />, foam: 0.8, happy: true, expr: "grin", lookAt: [1, 0], outfit: "pj" },
    ],
  ]);
  const shh = pop(t, SHH, 0.3);
  return (
    <g>
      <TileBg wall="#a8ecff" floor="#ffc2e2" />
      {/* a pedestal sink */}
      <path d="M440 238 L470 238 L480 350 L430 350Z" fill="#ffffff" {...ol("#ffffff")} />
      <path d="M370 196 L540 196 Q540 250 455 250 Q370 250 370 196Z" fill="#ffffff" {...ol("#ffffff")} />
      <ellipse cx={455} cy={198} rx={78} ry={10} fill="#bfe9ff" {...ol("#bfe9ff", 2)} />
      <g transform="translate(408 196) scale(0.8)">
        <Tap t={t} turn={90} flow={1} fall={34} />
      </g>
      <Actors list={cast} t={t} />
      <Word x={600} y={120} s={shh * 0.75} text="Shhhhhh!" size={70} color="#38b6ff" t={t} rot={6} />
    </g>
  );
};

const PicShower: React.FC<{ readonly t: number }> = ({ t }) => {
  const cast = stage(t, [
    [
      "EMMA",
      400,
      352,
      { s: 0.62, auto: false, armL: 140 + Math.sin(t * 6) * 10, armR: 140 - Math.sin(t * 6) * 10, elbowL: 20, elbowR: 20, happy: true, mouth: 0.5 + 0.5 * Math.abs(Math.sin(t * 5)), wet: 0.8, lookAt: [0.3, -0.4], tilt: Math.sin(t * 3) * 6 },
    ],
  ]);
  return (
    <g>
      <TileBg wall="#e0ccff" floor="#a8ecff" />
      <Steam x={400} y={300} t={t} n={6} h={260} w={260} on={0.8} />
      <Shower x={410} y={40} s={0.75} t={t} spray={1} len={300} />
      <Actors list={cast} t={t} />
      {[0, 1, 2, 3].map((i) => {
        const u = (t * 0.45 + i / 4) % 1;
        return <Note key={i} x={500 + i * 26 + Math.sin(t * 3 + i) * 16} y={300 - u * 250} s={0.9} c={["#ff6fbf", "#ffb020", "#2a8cf0", "#22cfc4"][i]} o={Math.min(1, u * 5, (1 - u) * 4)} />;
      })}
      <Clock x={630} y={80} t={t} s={pop(t, LONG - 0.2, 0.3)} />
    </g>
  );
};

const PicHose: React.FC<{ readonly t: number }> = ({ t }) => {
  const cast = stage(t, [["MAX", 200, 340, { s: 0.58, auto: false, armR: 55, elbowR: -15, holdR: <Hose s={1.5} t={t} spray={1} wiggle={0.6} aim={-30} len={300} />, happy: true, expr: "grin", hop: Math.abs(Math.sin(t * 6)) * 8 }]]);
  return (
    <g>
      <SkyBg t={t} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <rect key={i} x={20 + i * 100} y={250} width={22} height={70} rx={6} fill="#fff2c4" {...ol("#fff2c4", 2)} />
      ))}
      <rect x={0} y={268} width={SCR.w} height={14} fill="#fff2c4" {...ol("#fff2c4", 2)} />
      <Puddle x={470} y={336} w={240} t={t} on={1} />
      <Puddle x={620} y={352} w={150} t={t} seed={3} on={1} />
      <Actors list={cast} t={t} />
    </g>
  );
};

const PicBucket: React.FC<{ readonly t: number }> = ({ t }) => {
  const e = walker(t, [
    [LEAVE - 0.1, 250],
    [SPILL + 0.9, -120],
  ]);
  const cast = stage(t, [["EMMA", e.x, 345, { s: 0.6, auto: false, face: t < LEAVE - 0.1 ? 1 : -1, walk: e.walk, phase: e.phase, armR: t < LEAVE ? 40 : undefined, happy: t > LEAVE, lookAt: t < LEAVE ? [1, 0.4] : undefined }]]);
  const water = mix(0.3, 1, ramp(t, FILL, SPILL - 0.2));
  const over = ramp(t, SPILL - 0.4, SPILL + 0.2);
  return (
    <g>
      <SkyBg t={t} />
      <rect x={300} y={200} width={34} height={126} rx={6} fill="#d8a46a" {...ol("#d8a46a")} />
      <g transform="translate(316 236) scale(0.8)">
        <Tap t={t} turn={90} flow={1} fall={70} />
      </g>
      <Puddle x={392} y={336} w={120 + over * 260} t={t} on={over} />
      <Bucket x={380} y={336} s={0.7} water={water} t={t} />
      {over > 0.01 &&
        [-1, 1].map((k) => (
          <path key={k} d={`M${380 + k * 40} 274 Q${380 + k * 56} 300 ${380 + k * 52} 332`} stroke="#7fd3ff" strokeWidth={9 * over} fill="none" strokeLinecap="round" strokeDasharray="18 8" strokeDashoffset={-t * 120} />
        ))}
      <Actors list={cast} t={t} />
    </g>
  );
};

const PicNeighbours: React.FC<{ readonly t: number }> = ({ t }) => {
  const cast = stage(t, [
    ["LADY", 130, 345, { s: 0.38, auto: false, armR: 50, elbowR: -10, holdR: <Hose s={1.6} t={t} spray={1} wiggle={0.4} aim={-20} len={260} />, happy: true }],
    ["GRANDPA", 370, 345, { s: 0.4, auto: false, armR: 60, elbowR: 0, holdR: <WateringCan s={1.4} t={t} pour={1} />, happy: true }],
    ["BOY", 590, 345, { s: 0.5, auto: false, hop: Math.abs(Math.sin(t * 7)) * 14, armL: 120, armR: 120, happy: true, expr: "grin" }],
  ]);
  return (
    <g>
      <SkyBg t={t} />
      {[
        [120, "#ffb0d8", "#ff6f91"],
        [370, "#a8e6ff", "#ff9f43"],
        [610, "#ffe98a", "#22cfc4"],
      ].map(([x, wall, roof], i) => (
        <g key={i} transform={`translate(${x} 300) scale(0.3)`}>
          <House x={0} y={0} wall={wall as string} roof={roof as string} t={t} seed={i + 4} />
        </g>
      ))}
      <g transform="translate(520 300) scale(0.7)">
        <Tap t={t} turn={90} flow={1} fall={50} />
      </g>
      <Puddle x={570} y={346} w={170} t={t} />
      <Puddle x={260} y={350} w={140} t={t} seed={5} />
      <Actors list={cast} t={t} />
    </g>
  );
};

const EVERYONE: Name[] = ["MOM", "BOY", "LADY", "MAX", "GIRL", "GRANDPA", "EMMA", "DAD"];
const PicEveryone: React.FC<{ readonly t: number }> = ({ t }) => {
  const cast = stage(
    t,
    EVERYONE.map((n, i): [Name, number, number, Opts] => [
      n,
      60 + i * 86,
      352 - (i % 2) * 14,
      { s: n === "MAX" || n === "EMMA" || n === "BOY" || n === "GIRL" ? 0.27 : 0.22, auto: false, armR: 60, elbowR: -10, holdR: <Hose s={1.2} t={t + i} spray={1} wiggle={0.4} aim={-55} len={70} />, happy: true, hop: Math.abs(Math.sin(t * 6 + i)) * 6 },
    ]),
  );
  return (
    <g>
      <SkyBg t={t} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(${70 + i * 118} 236) scale(0.22)`}>
          <House x={0} y={0} wall={["#ff8fb8", "#ffd23f", "#7be6b6", "#a8e6ff", "#ffb0d8", "#ffe98a"][i]} roof={["#ff5a6a", "#2d9cff", "#a05cff", "#ff9f43", "#22cfc4", "#ff6f91"][i]} t={t} seed={i + 8} />
        </g>
      ))}
      <Puddle x={360} y={350} w={620} t={t} seed={9} />
      <Actors list={cast} t={t} />
    </g>
  );
};

// "You wasted it": a whirlpool swallowing drops, then "just a little!" bubbles from all over town
const PicDrain: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <rect x={-10} y={-10} width={SCR.w + 20} height={SCR.h + 20} fill="#9fe8ff" />
    <g transform={`translate(360 220)`}>
      <ellipse rx={250} ry={120} fill="#5ccbff" {...ol("#5ccbff")} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M${200 - i * 36} 0 A${200 - i * 36} ${(200 - i * 36) * 0.46} 0 0 1 ${-(150 - i * 28)} ${(60 - i * 10) * 0.6}`} transform={`rotate(${f(-t * 140 + i * 70)}) scale(1 0.48)`} stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.65} strokeLinecap="round" />
      ))}
      <ellipse rx={34} ry={16} fill="#1f5fc0" {...ol("#1f5fc0")} />
      {Array.from({ length: 8 }, (_, i) => {
        const u = (t * 0.45 + i / 8) % 1;
        const a = i * 0.785 + u * 7;
        const r = (1 - u) * 230;
        return <WaterDrop key={i} x={Math.cos(a) * r} y={Math.sin(a) * r * 0.46 - 8} r={14 * (1 - u * 0.7)} face happy={false} />;
      })}
    </g>
    <Word x={360} y={86} s={pop(t, WASTED, 0.3) * (1 - ramp(t, SAYS.start, SAYS.start + 0.2))} text="WASTED!" size={64} color="#ff7a5c" t={t} rot={-4} />
    {[
      [170, 90],
      [540, 80],
      [190, 300],
      [530, 300],
    ].map(([x, y], i) => (
      <SpeechBurst key={i} x={x} y={y} s={pop(t, SAYS.start + 0.05 + i * 0.3, 0.3) * 0.62} text="Just a little!" size={40} color={["#ffe14d", "#ffb0d8", "#b5fbf3", "#ffd6a0", "#e0ccff", "#fff27a"][i]} rot={(i % 2 ? 6 : -6)} t={t} />
    ))}
  </g>
);

// The snap: one drop, another, another… thousands, millions, billions
const PicDrops: React.FC<{ readonly t: number }> = ({ t }) => {
  const id = `s6p${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const layers = [
    { at: THOUS, cell: 70, word: "THOUSANDS!", c: "#ffd23f" },
    { at: MILL, cell: 34, word: "MILLIONS!", c: "#ff8fd0" },
    { at: BILL, cell: 16, word: "BILLIONS!", c: "#7dffb0" },
  ];
  const pops = Array.from({ length: 12 }, (_, i) => ({ x: 70 + ((i * 263) % 590), y: 70 + ((i * 151) % 260), at: ANOTHER[1] + 0.35 + i * 0.1 }));
  return (
    <g>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a7bff" />
          <stop offset="1" stopColor="#3fe6d6" />
        </linearGradient>
        {layers.map((l, i) => (
          <pattern key={i} id={`${id}d${i}`} width={l.cell} height={l.cell} patternUnits="userSpaceOnUse" patternTransform={`translate(${f((t * 18) % l.cell)} 0)`}>
            <path d={DROP} transform={`translate(${l.cell * 0.27} ${l.cell * 0.3}) scale(${(l.cell * 0.2) / 18})`} fill="#a8e6ff" {...ol("#a8e6ff", 1.4)} />
            <path d={DROP} transform={`translate(${l.cell * 0.77} ${l.cell * 0.78}) scale(${(l.cell * 0.2) / 18})`} fill="#ffffff" {...ol("#ffffff", 1.4)} />
          </pattern>
        ))}
        {layers.map((l, i) => (
          <clipPath key={i} id={`${id}c${i}`}>
            <circle cx={360} cy={200} r={easeR(t, l.at)} />
          </clipPath>
        ))}
      </defs>
      <rect x={-10} y={-10} width={SCR.w + 20} height={SCR.h + 20} fill={`url(#${id}bg)`} />
      <Sparkles x={360} y={190} t={t} r={330} n={10} />
      <WaterDrop x={360} y={210} r={44} face s={pop(t, ONE, 0.4)} />
      <WaterDrop x={210} y={220} r={36} face color="#5fd0ff" s={pop(t, ANOTHER[0], 0.4)} />
      <WaterDrop x={510} y={220} r={36} face color="#2fd6c9" s={pop(t, ANOTHER[1], 0.4)} />
      {pops.map((p, i) => (
        <WaterDrop key={i} x={p.x} y={p.y} r={20} face color={i % 2 ? "#7fc8ff" : "#4fe0e0"} s={pop(t, p.at, 0.3)} />
      ))}
      {layers.map((l, i) => (t > l.at ? <rect key={i} x={-10} y={-10} width={SCR.w + 20} height={SCR.h + 20} fill={`url(#${id}d${i})`} clipPath={`url(#${id}c${i})`} /> : null))}
      {layers.map((l, i) => (
        <Word key={i} x={360} y={235} s={pop(t, l.at, 0.3) * (1 - ramp(t, (layers[i + 1]?.at ?? RIVER1.start) - 0.12, layers[i + 1]?.at ?? RIVER1.start))} text={l.word} size={92} color={l.c} t={t} rot={-5 + i * 4} />
      ))}
    </g>
  );
};
const easeR = (t: number, at: number) => backOut(ramp(t, at - 0.05, at + 0.55)) * 460;

// A wavy river ribbon from x0 to x1 at y, revealed left → right by u
const River: React.FC<{ readonly x0: number; readonly x1: number; readonly y: number; readonly u: number; readonly t: number; readonly w?: number }> = ({ x0, x1, y, u, t, w = 60 }) => {
  if (u <= 0.01) return null;
  const xe = mix(x0, x1, clamp01(u));
  const n = 24;
  const top = Array.from({ length: n + 1 }, (_, i) => {
    const x = mix(x0, xe, i / n);
    return [x, y - w / 2 + Math.sin(x * 0.02 - t * 4) * 10] as const;
  });
  const bot = top.map(([x]) => [x, y + w / 2 + Math.sin(x * 0.02 - t * 4 + 1) * 10] as const).reverse();
  const d = `M${[...top, ...bot].map(([x, yy]) => `${f(x)} ${f(yy)}`).join(" L")}Z`;
  return (
    <g>
      <path d={d} fill="#38b6ff" {...ol("#38b6ff")} />
      <path d={`M${top.map(([x, yy]) => `${f(x)} ${f(yy + w * 0.3)}`).join(" L")}`} stroke="#ffffff" strokeWidth={5} fill="none" strokeDasharray="30 22" strokeDashoffset={-t * 120} opacity={0.75} strokeLinecap="round" />
      <path d={`M${top.map(([x, yy]) => `${f(x)} ${f(yy + w * 0.62)}`).join(" L")}`} stroke="#a8e6ff" strokeWidth={4} fill="none" strokeDasharray="16 30" strokeDashoffset={-t * 90} opacity={0.9} strokeLinecap="round" />
    </g>
  );
};

// Wally's line on the screen: one tiny drop, then drop + drop + drop → a river
const PicCount: React.FC<{ readonly t: number }> = ({ t }) => {
  const toRiver = ramp(t, RIV1 - 0.1, RIV1 + 0.4);
  const xs = [130, 360, 590];
  return (
    <g>
      <rect x={-10} y={-10} width={SCR.w + 20} height={SCR.h + 20} fill="#c9f4ff" />
      <Sparkles x={360} y={160} t={t} r={320} n={8} />
      <WaterDrop x={360} y={160} r={12} face s={pop(t, RIVER1.start, 0.3) * (1 - ramp(t, D1[0] - 0.4, D1[0] - 0.1))} />
      <Word x={440} y={136} s={pop(t, TINY, 0.3) * (1 - ramp(t, D1[0] - 0.4, D1[0] - 0.1)) * 0.6} text="tiny!" size={60} color="#ff8fd0" t={t} />
      {xs.map((x, i) => (
        <WaterDrop key={i} x={x} y={150 + toRiver * 60} r={40} face color={["#38b6ff", "#5fd0ff", "#2fd6c9"][i]} s={pop(t, D1[i] - 0.15, 0.35) * (1 - toRiver)} />
      ))}
      {PLUS1.map((p, i) => (
        <Word key={i} x={245 + i * 230} y={175} s={pop(t, p, 0.3) * (1 - toRiver)} text="+" size={90} color="#ffd23f" rot={0} />
      ))}
      <River x0={-10} x1={SCR.w + 10} y={240} u={ease(toRiver)} t={t} w={70} />
      <Word x={360} y={130} s={pop(t, RIV1 + 0.05, 0.35)} text="RIVER!" size={84} color="#38b6ff" t={t} />
    </g>
  );
};

// Which picture is on the screen when, slid in from the right on each change
const PICS: [number, React.FC<{ readonly t: number }>][] = [
  [-1, PicTown],
  [CHANGE, PicBrush],
  [SHOWER, PicShower],
  [HOSE, PicHose],
  [BUCKET, PicBucket],
  [NEIGH, PicNeighbours],
  [EVERY, PicEveryone],
  [WASTE.start - 0.1, PicDrain],
  [CHANGED, PicDrops],
  [RIVER1.start - 0.05, PicCount],
];
const SLIDE = 0.35;
const ScreenPics: React.FC<{ readonly t: number }> = ({ t }) => {
  let k = 0;
  for (let i = 0; i < PICS.length; i++) if (t >= PICS[i][0]) k = i;
  const u = ease(ramp(t, PICS[k][0], PICS[k][0] + SLIDE));
  const Cur = PICS[k][1];
  const Prev = k > 0 ? PICS[k - 1][1] : null;
  return (
    <g>
      {Prev && u < 1 && (
        <g transform={`translate(${f(-SCR.w * u)} 0)`}>
          <Prev t={t} />
        </g>
      )}
      <g transform={`translate(${f(SCR.w * (1 - u))} 0)`}>
        <Cur t={t} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- the far mountain (Land of Lost Drops) on the horizon
const LostMountainArt: React.FC<{ readonly t: number; readonly trapped: number; readonly glow: number }> = ({ t, trapped, glow }) => (
  <g transform={`translate(${MTN.x} ${MTN.y})`}>
    <ellipse cx={0} cy={-150} rx={330} ry={200} fill="#e0ccff" opacity={0.25 + glow * 0.35} />
    <path d="M-280 0 L-170 -170 L-120 -140 L-30 -300 L40 -250 L90 -320 L170 -170 L280 0Z" fill="#9d7bea" {...ol("#9d7bea")} />
    <path d="M-30 -300 L10 -150 L-70 0 L-280 0 L-170 -170 L-120 -140Z" fill="#b9a0ff" opacity={0.8} />
    <path d="M90 -320 L120 -230 L60 -120 L40 -250Z" fill="#b9a0ff" opacity={0.8} />
    {/* a swirling purple cloud round the peaks */}
    <g transform={`translate(30 -300)`}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = t * 0.8 + (i * Math.PI) / 3;
        const c = i % 2 ? "#8f7bd8" : "#a593e6";
        return <circle key={i} cx={Math.cos(a) * 110} cy={Math.sin(a) * 28} r={34 + (i % 3) * 6} fill={c} {...ol(c, 2)} />;
      })}
    </g>
    {/* little drops trapped in bubbles on the slopes */}
    {[
      [-160, -60],
      [-60, -150],
      [60, -90],
      [150, -50],
      [-10, -40],
    ].map(([x, y], i) => {
      const s = pop(t, TRAPW + i * 0.1, 0.35) * trapped;
      return s <= 0.01 ? null : (
        <g key={i} transform={`translate(${x} ${y + Math.sin(t * 2 + i) * 4}) scale(${s.toFixed(3)})`}>
          <circle r={24} fill="#e6f8ff" fillOpacity={0.5} {...ol("#a8e6ff", 2)} />
          <WaterDrop y={4} r={11} face happy={false} />
        </g>
      );
    })}
    {[0, 1, 2].map((i) => (
      <Sparkle key={i} x={-120 + i * 120} y={-330 + (i % 2) * 40} s={glow * (0.8 + 0.4 * Math.sin(t * 4 + i))} c={K.gold} />
    ))}
  </g>
);
const LostMountain = important(LostMountainArt);

// The join-in counting row in the sky (world coords)
const CountRowArt: React.FC<{ readonly t: number }> = ({ t }) => {
  const toRiver = ramp(t, RIV2 - 0.1, RIV2 + 0.45);
  const out = 1 - ramp(t, SOWHAT.start + 0.4, SOWHAT.start + 0.8);
  if (out <= 0.01) return null;
  return (
    <g opacity={out}>
      {ROW_X.map((x, i) => (
        <g key={i}>
          <WaterDrop x={x + (1 - toRiver) * Math.sin(t * 3 + i) * 3} y={SKY_ROW + toRiver * 40} r={56} face color={["#38b6ff", "#5fd0ff", "#2fd6c9"][i]} s={pop(t, ONES2[i], 0.35) * (1 - toRiver) * (1 + bump(t, D2[i], D2[i] + 0.3) * 0.15)} />
          <CountNumber x={x + 58} y={SKY_ROW + 60} s={0.3 * (1 - toRiver)} t={t} n={i + 1} at={D2[i]} />
        </g>
      ))}
      {PLUS2.map((p, i) => (
        <Word key={i} x={PLUS_X[i]} y={SKY_ROW + 40} s={pop(t, p, 0.3) * (1 - toRiver)} text="+" size={130} color="#ffd23f" rot={0} />
      ))}
      <Word x={1400} y={SKY_ROW + 40} s={pop(t, MAKES, 0.3) * (1 - toRiver)} text="=" size={130} color="#ff8fd0" rot={0} />
      <River x0={240} x1={1330} y={SKY_ROW + 20} u={ease(toRiver)} t={t} w={80} />
      <Word x={1590} y={SKY_ROW + 50} s={pop(t, RIV2, 0.35)} text="A RIVER!" size={100} color="#38b6ff" t={t} rot={-6} />
      <Sparkles x={800} y={SKY_ROW} t={t} r={560} n={12} on={toRiver} />
    </g>
  );
};
const CountRow = important(CountRowArt);

// The glowing Last Drop that appears above Wally at the end
const LastDropIcon: React.FC<{ readonly t: number; readonly s: number }> = ({ t, s }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${WX} ${445 + Math.sin(t * 2.4) * 6}) scale(${s.toFixed(3)})`}>
      <circle r={90} fill="#fff6b0" opacity={0.35 + 0.15 * Math.sin(t * 5)} />
      <circle r={60} fill="#fffbe0" opacity={0.5} />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2 + t * 0.6;
        return <path key={i} d={`M${f(Math.cos(a) * 52)} ${f(Math.sin(a) * 52)} L${f(Math.cos(a) * 96)} ${f(Math.sin(a) * 96)}`} stroke="#ffe46b" strokeWidth={5} strokeLinecap="round" opacity={0.8} />;
      })}
      <WaterDrop y={10} r={30} face color="#7fe0ff" />
    </g>
  );

// ---------------------------------------------------------------- the scene
export const S6Wally: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t, 0.8);
  const onScreen = cam.z > 1.95 && cam.y < 400; // screen close-ups: the kids stay out of the picture

  // Max: lying (rotated round his hip) until "Finally!", then he jumps up
  const rise = ease(ramp(t, FIN.start + 0.02, FIN.start + 0.5));
  const maxRot = -90 * (1 - rise);
  const maxY = mix(MY + KS.max * 140 - 22, MY, rise);
  const lying = rise < 1;
  // Emma sits until "Finally!"
  const emmaUp = ease(ramp(t, FIN.start + 0.1, FIN.start + 0.5));

  // Wally floats in, moves to the middle for the join-in, back for the mountain, rises at the end
  const wx = track(t, [
    [FLOAT, 2350],
    [FLOAT + 1.7, WX],
    [JOIN.start + 0.1, WX],
    [JOIN.start + 1.2, 950],
    [SOWHAT.start + 0.4, 950],
    [TOWARD.start - 0.1, WX],
  ]);
  const wy = track(t, [
    [FLOAT, WY - 60],
    [FLOAT + 1.7, WY],
    [JOIN.start + 0.1, WY],
    [JOIN.start + 1.2, 735],
    [SOWHAT.start + 0.4, 735],
    [TOWARD.start - 0.1, WY],
    [YOU, WY],
    [LASTW, WY - 40],
  ]);

  const screenOpen = ramp(t, SCREEN - 0.05, SCREEN + 0.45) * (1 - ramp(t, JOIN.start, JOIN.start + 0.45));
  const screenAt = { at: [SCR.x, SCR.y] as [number, number] };
  const watching = screenOpen > 0.5 && t < JOIN.start;
  const joinIn = t > JOIN.start + 0.5 && t < SOWHAT.start;
  const mountainTime = t > POINT2 - 0.1 && t < BACK.start;
  const kidsFace = mountainTime ? -1 : 1;
  const sayMouth = sayAlong(t);
  const joinHop = hopOn(t, D2, 34) + hopOn(t, [RIV2], 60);

  // ---- Emma
  const emmaLook: Opts["lookAt"] =
    t < OPEN + 0.6
      ? undefined
      : t < GIANT - 0.6
        ? { at: [t < OPEN + 1.3 ? 300 : 1500, 760] }
        : t < MAXW
          ? { at: [EX, 1060] }
          : t < FLOAT
            ? { at: [900, 900] }
            : t < FIN.start
              ? "WALLY"
              : watching && !(t > WASTE.start && t < SNAP)
                ? screenAt
                : joinIn
                  ? "cam"
                  : mountainTime
                    ? { at: [MTN.x, MTN.y - 200] }
                    : t > REACT[0] && t < REACT[1]
                      ? "MAX"
                      : undefined;
  const emma: Opts = {
    s: KS.emma,
    face: kidsFace,
    open: t < OPEN ? 0 : t < OPEN + 0.3 ? ramp(t, OPEN, OPEN + 0.3) : undefined,
    lookAt: emmaLook,
    wide: t > FLOAT && t < FIN.start ? 0.5 : t > KMAYBE.start && t < KMAYBE.end + 0.4 ? 0.8 : undefined,
    big: t > TALK.start && t < TALK.end + 0.2 ? 0.6 : undefined,
    expr: t > TALK.start && t < TALK.end + 0.2 ? "o" : t > GONE && t < MEAN.end ? "worried" : undefined,
    happy: (t > REACT[0] && t < REACT[1]) || (joinIn && t > RIV2) ? true : undefined,
    hop: (t > REACT[0] && t < REACT[1] ? Math.abs(Math.sin(t * 9)) * 10 : 0) + (joinIn ? joinHop : 0) + bump(t, FIN.start + 0.1, FIN.start + 0.5) * 30,
    armR: t > REACT[0] && t < REACT[1] ? 40 : joinIn && t > RIV2 ? 150 : undefined,
    elbowR: t > REACT[0] && t < REACT[1] ? 110 : joinIn && t > RIV2 ? 10 : undefined,
    armL: joinIn && t > RIV2 ? 150 : undefined,
    elbowL: joinIn && t > RIV2 ? 10 : undefined,
    lean: t > KMAYBE.start && t < KMAYBE.end + 0.3 ? 6 : undefined,
    blush: t > WASTE.start && t < SAYS.end ? 0.6 : undefined,
    mouth: joinIn && sayMouth > 0 ? sayMouth : undefined,
  };
  // ---- Max
  const maxLook: Opts["lookAt"] = watching && !(t > WASTE.start && t < SNAP) ? screenAt : joinIn ? "cam" : mountainTime ? { at: [MTN.x, MTN.y - 200] } : t > REACT[0] && t < REACT[1] ? "EMMA" : undefined;
  const max: Opts = {
    s: KS.max,
    face: kidsFace,
    open: lying ? 0 : undefined,
    shadow: !lying,
    lookAt: maxLook,
    wide: t > FIN.start && t < WHO.end ? 0.9 : t > KMAYBE.start && t < KMAYBE.end + 0.4 ? 0.8 : undefined,
    expr: lying ? "flat" : t > FIN.start && t < WHO.start ? "o" : t > GONE && t < MEAN.end ? "worried" : t > REACT[0] && t < REACT[1] ? "worried" : undefined,
    hop: bump(t, FIN.start + 0.05, FIN.start + 0.55) * 60 + (joinIn ? joinHop : 0),
    lean: t > TAKE.start && t < TAKE.end ? 8 : t > KMAYBE.start && t < KMAYBE.end + 0.3 ? 6 : undefined,
    slant: t > TAKE.start && t < NO.end ? -0.6 : undefined,
    armL: t > WHODID.start && t < WHODID.end + 0.2 ? 60 : joinIn && t > RIV2 ? 150 : undefined,
    armR: t > WHODID.start && t < WHODID.end + 0.2 ? 60 : t > LITTLE.start && t < LITTLE.end + 0.3 ? 70 : joinIn && t > RIV2 ? 150 : undefined,
    elbowL: t > WHODID.start && t < WHODID.end + 0.2 ? 60 : joinIn && t > RIV2 ? 10 : undefined,
    elbowR: t > WHODID.start && t < WHODID.end + 0.2 ? 60 : t > LITTLE.start && t < LITTLE.end + 0.3 ? 50 : joinIn && t > RIV2 ? 10 : undefined,
    holdR: t > LITTLE.start && t < LITTLE.end + 0.3 ? <WaterDrop r={11} y={-6} face /> : undefined,
    blush: t > REACT[0] && t < REACT[1] ? 1 : t > WASTE.start && t < SAYS.end ? 0.8 : undefined,
    happy: joinIn && t > RIV2 ? true : undefined,
    mouth: joinIn && sayMouth > 0 ? sayMouth : undefined,
  };
  // ---- Wally
  const sad = t > GONE && t < POINT;
  const pointingUp = t > POINT && t < ONSCR + 0.6;
  const snap = bump(t, SNAP - 0.25, SNAP + 0.45);
  const pointing2 = t > POINT2 && t < TRAP.end + 0.3;
  const glowEnd = ramp(t, FIND, LASTW + 0.2);
  const wally: Opts = {
    face: joinIn ? 1 : -1,
    z: 5000,
    squash: t < FLOAT + 1.7 && t > FLOAT ? Math.sin(t * 8) * 0.15 : t > IMPW - 0.1 && t < THANK ? 0.3 : t > MAYBE.start && t < MAYBE.end ? Math.sin(t * 10) * 0.12 : undefined,
    glow: t > IMPW - 0.1 && t < THANK ? 0.7 : t > SPARK && t < EARS + 0.6 ? 0.5 : glowEnd > 0 ? glowEnd : undefined,
    big: t > SPARK && t < EARS ? 0.5 : undefined,
    lean: t > THANK && t < IMP.end + 0.2 ? 22 * bump(t, THANK, IMP.end + 0.2) : t > NO.start && t < NO.end + 0.2 ? Math.sin(t * 16) * 12 : t > MAYBE.start && t < MAYBE.end + 0.3 ? Math.sin(t * 5) * 10 : undefined,
    expr: sad ? (t < GONE + 0.5 ? "flat" : "sad") : t > WASTE.start && t < WASTE.end ? "sad" : t > SAYS.start && t < SAYS.end ? "flat" : t > MAYBE.start && t < MAYBE.end + 0.3 ? "flat" : undefined,
    droop: sad ? 0.5 : undefined,
    slant: sad ? 0.8 : t > SAYS.start && t < SAYS.end ? -0.3 : undefined,
    brow: t > SAYS.start && t < SAYS.end ? 0.8 : undefined,
    look: t > NOBODY.start && t < NOBODY.end ? [0, 0.8] : undefined,
    lookAt: pointingUp ? screenAt : joinIn ? "cam" : pointing2 ? { at: [MTN.x, MTN.y - 200] } : t > MEAN.end && t < WASTE.start && watching ? screenAt : t > LAST.start ? "cam" : undefined,
    armR: pointingUp ? 150 : snap > 0.01 ? 120 + snap * 40 : pointing2 ? 115 : t > SAYS.start && t < SAYS.end ? -40 : t > MAYBE.start && t < MAYBE.end + 0.3 ? 70 : joinIn ? 40 + Math.abs(Math.sin(t * 4)) * 60 : t > FIN.start && t < TIME + 0.6 ? (t > TIME - 0.2 ? -30 : undefined) : undefined,
    elbowR: pointingUp ? 0 : snap > 0.01 ? 20 : pointing2 ? 0 : t > SAYS.start && t < SAYS.end ? -60 : t > MAYBE.start && t < MAYBE.end + 0.3 ? -40 : joinIn ? 30 : t > TIME - 0.2 && t < TIME + 0.6 ? -70 : undefined,
    armL: t > SAYS.start && t < SAYS.end ? -40 : t > MAYBE.start && t < MAYBE.end + 0.3 ? 70 : joinIn ? 40 + Math.abs(Math.sin(t * 4 + 1.5)) * 60 : undefined,
    elbowL: t > SAYS.start && t < SAYS.end ? -60 : t > MAYBE.start && t < MAYBE.end + 0.3 ? -40 : joinIn ? 30 : undefined,
    hop: joinIn ? joinHop : undefined,
    mouth: joinIn && sayMouth > 0 ? sayMouth : undefined,
  };

  const cast = stage(t, [
    ["EMMA", EX, mix(EY + 104, EY, emmaUp), emma],
    ["MAX", MX, maxY, max],
    ["WALLY", wx, wy, wally],
  ]);
  const hip = [MX, maxY - 140 * KS.max] as const;
  const head = [MX - 300 * KS.max * (1 - rise), maxY - 140 * KS.max - 160 * KS.max * rise] as const;

  // Name tag (first "Wally", then the full name + subtitle)
  const tagFull = t >= WWD.start;
  const tagS = pop(t, IAM.start + 0.2, 0.35) * (1 - ramp(t, IMP.end + 0.3, IMP.end + 0.6));
  const snapHand: [number, number] = [wx - 60, wy - 135];

  return (
    <Lagoon
      t={t}
      cam={cam}
      behind={
        <g>
          <LostMountain t={t} trapped={ramp(t, TRAPW - 0.2, TRAPW) * (1 - ramp(t, BACK.end, BACK.end + 0.4))} glow={hold(t, MOUNT - 0.3, MOUNT + 0.3, BACK.start, BACK.start + 0.5)} />
          <SkyScreen t={t} x={SCR.x} y={SCR.y} w={SCR.w} h={SCR.h} open={screenOpen}>
            <ScreenPics t={t} />
          </SkyScreen>
        </g>
      }
      children={
        onScreen ? null : (
          <g>
            {emmaUp < 0.01 ? (
              <g>
                <defs>
                  <clipPath id="s6EmmaSit">
                    <rect x={EX - 400} y={-2000} width={800} height={2000 + EY + 2} />
                  </clipPath>
                </defs>
                {/* sitting on the pad: legs stretched out in front */}
                {[0, 1].map((i) => (
                  <g key={i} transform={`translate(${EX + 4 + i * 10} ${EY - 8 + i * 9})`}>
                    <rect x={0} y={-11} width={92} height={22} rx={11} fill={P.skin} {...ol(P.skin)} />
                    <rect x={66} y={-12} width={22} height={24} rx={8} fill="#ffffff" {...ol("#ffffff")} />
                    <ellipse cx={98} cy={-6} rx={14} ry={20} fill={P.emmaShoe} {...ol(P.emmaShoe)} />
                  </g>
                ))}
                <g clipPath="url(#s6EmmaSit)">
                  <Actors list={cast} t={t} only={(a) => a.name === "EMMA"} />
                </g>
              </g>
            ) : (
              <Actors list={cast} t={t} only={(a) => a.name === "EMMA"} />
            )}
            <g transform={`rotate(${f(maxRot)} ${f(hip[0])} ${f(hip[1])})`}>
              <Actors list={cast} t={t} only={(a) => a.name === "MAX"} />
            </g>
            {/* dizzy stars over Max while he lies there */}
            {lying &&
              [0, 1, 2].map((i) => {
                const a = t * 3 + (i * Math.PI * 2) / 3;
                return <Sparkle key={i} x={head[0] + Math.cos(a) * 60} y={head[1] - 70 + Math.sin(a) * 16} s={0.9} c={i === 1 ? "#ffffff" : K.gold} />;
              })}
            <Actors list={cast} t={t} only={(a) => a.name === "WALLY"} />
          </g>
        )
      }
      front={
        onScreen ? null : (
          <g>
            {/* Wally's intro: sparkling eyes, wiggling ears */}
            <Sparkles x={wx} y={wy - 100} t={t} r={110} n={6} on={hold(t, SPARK - 0.1, SPARK + 0.2, EARS + 0.4, EARS + 0.8)} />
            <Burst x={wx - 66} y={wy - 120} t={t} at={EARS} s={0.45} />
            <Burst x={wx + 66} y={wy - 120} t={t} at={EARS + 0.25} s={0.45} />
            <Word x={MX + 40} y={MY - 230} s={pop(t, LYING, 0.3) * (1 - ramp(t, FLOAT - 0.2, FLOAT + 0.1)) * 0.8} text="Zzz…" size={60} color="#b5fbf3" t={t} rot={-10} />
            <Word x={WX + 30} y={WY - 300} s={pop(t, FIN.start, 0.3) * (1 - ramp(t, FIN.start + 1.2, FIN.start + 1.4))} text="FINALLY!" size={70} color="#ffd23f" t={t} />
            <Word x={MX + 70} y={MY - 470} s={pop(t, FIN.start + 0.1, 0.3) * (1 - ramp(t, FIN.start + 1.1, FIN.start + 1.3))} text="!" size={90} color="#ff5c8a" rot={8} />
            <NameTag x={tagFull ? 1400 : WX} y={400} s={tagS} name={tagFull ? "Wally Water Drop" : "Wally"} sub={t > IMPW - 0.2 ? "a VERY important drop!" : undefined} color="#b5fbf3" textColor="#1f86e0" />
            <Burst x={1400} y={400} t={t} at={WWD.start} s={1.1} />
            <Word x={MX - 120} y={MY - 450} s={hold(t, WHAT.start, WHAT.start + 0.2, WHAT.end + 0.2, WHAT.end + 0.4)} text="?" size={100} color="#ff8fd0" rot={-6} />
            <Word x={MX - 120} y={MY - 450} s={hold(t, WHODID.start, WHODID.start + 0.2, WHODID.end + 0.3, WHODID.end + 0.5)} text="?" size={100} color="#ff8fd0" rot={-6} />
            <Word x={1610} y={565} s={hold(t, NO.start, NO.start + 0.2, NO.end + 0.4, NO.end + 0.6)} text="NO." size={80} color="#ff7a5c" t={t} rot={6} />
            <Sparkles x={wx} y={wy - 90} t={t} r={140} n={7} on={hold(t, IMPW - 0.1, IMPW + 0.2, THANK, THANK + 0.3)} color={K.gold} />
            {/* Max's "only a little!" tiny drop gets a sparkle */}
            <Burst x={MX + 80} y={MY - 250} t={t} at={W(97, "little") - 0.1} s={0.35} />
            {/* the snap */}
            <Burst x={snapHand[0]} y={snapHand[1]} t={t} at={SNAP + 0.1} s={0.8} color="#ffe46b" />
            <Word x={1610} y={560} s={hold(t, SNAP + 0.05, SNAP + 0.3, SNAP + 1.0, SNAP + 1.3)} text="SNAP!" size={80} color="#ffd23f" t={t} rot={8} />
            {/* the join-in */}
            <CountRow t={t} />
            {/* "Land of Lost Drops" */}
            <Word x={MTN.x + 60} y={MTN.y - 400} s={pop(t, LAND, 0.35) * (1 - ramp(t, BACK.start + 0.3, BACK.start + 0.6))} text="Land of Lost Drops" size={54} color="#e0ccff" t={t} rot={-3} />
            {/* "Maybe?" */}
            <Word x={EX - 120} y={EY - 380} s={hold(t, KMAYBE.start, KMAYBE.start + 0.2, KMAYBE.end + 0.5, KMAYBE.end + 0.7)} text="?" size={100} color="#ff8fd0" rot={-8} />
            <Word x={MX + 130} y={MY - 450} s={hold(t, KMAYBE.start, KMAYBE.start + 0.2, KMAYBE.end + 0.5, KMAYBE.end + 0.7)} text="?" size={100} color="#ffd23f" rot={8} />
            {/* the Last Drop + the dramatic sparkle */}
            <LastDropIcon t={t} s={pop(t, LASTW - 0.05, 0.45) * (1 - ramp(t, END - 0.2, END))} />
            <Burst x={WX} y={445} t={t} at={LASTW} s={1.6} color="#ffe46b" n={12} />
            <Burst x={WX} y={445} t={t} at={WE(109, "Drop") - 0.1} s={2.2} n={10} />
            <Sparkles x={WX} y={470} t={t} r={210} n={12} on={ramp(t, LASTW, LASTW + 0.3)} color={K.gold} />
            <Word x={1000} y={400} s={pop(t, LASTW, 0.35)} text="THE LAST DROP!" size={66} color="#ffe46b" t={t} rot={-5} />
          </g>
        )
      }
    />
  );
};

// ---------------------------------------------------------------- sound (absolute film seconds)
export const S6_CUES: Cue[] = [
  c(OPEN, "pop-small"),
  c(W(78, "sitting"), "bubbles", 2, 0.6),
  c(GIANT, "splash", 1.5, 0.45),
  c(LYING, "snore-synth", 2.2, 0.7),
  c(FLOAT, "whoosh-soft"),
  c(W(79, "tiny"), "bubbles", 2, 0.6),
  c(ROUND, "boing", 1.2, 0.7),
  c(SPARK, "heavenly-shimmer"),
  ...each([EARS, EARS + 0.25], "pop-small", 0.6),
  c(FIN.start + 0.03, "boing"),
  c(FIN.start + 0.25, "swipe", 1, 0.6),
  c(TIME - 0.15, "clock-tick", 1.2, 0.7),
  c(IAM.start + 0.2, "ding"),
  c(WHAT.start, "pop-small"),
  c(WWD.start, "pop"),
  c(WWD.start + 0.1, "heavenly-shimmer1"),
  c(TALK.start, "pop-small"),
  c(IMPW, "heavenly-shimmer2"),
  c(THANK, "ding", 1.5, 0.7),
  c(TAKE.start, "swipe", 1, 0.6),
  c(NO.start, "buzzer-wrong", 1, 0.45),
  c(WHODID.start, "pop-small"),
  c(SMILE.start, "tension-riser", 2.5, 0.45),
  c(NOBODY.start, "heartbeat", 1.6, 0.7),
  c(MEAN.start, "pop-small"),
  c(POINT, "swipe"),
  c(SCREEN - 0.05, "whoosh"),
  c(SCREEN + 0.15, "pop"),
  c(SKYW, "heavenly-shimmer", 2, 0.7),
  c(ONSCR, "whoosh-soft"),
  c(SUNNY, "tweet", 1.8),
  c(CHANGE, "swipe"),
  c(BRUSH, "scrub", 1.8),
  c(TAPW, "tap-run", 3.6),
  c(REACT[0] + 0.1, "boing", 1, 0.6),
  c(SHOWER, "swipe"),
  c(SHOWER + 0.3, "rain", 3, 0.5),
  c(LONG - 0.15, "clock-tick", 1.2, 0.7),
  c(HOSE, "swipe"),
  c(HOSEW - 0.2, "spray", 1.6),
  c(BUCKET, "swipe"),
  c(FILL, "tap-run", 1.2, 0.7),
  c(LEAVE, "footsteps", 1),
  c(SPILL, "splash1"),
  c(NEIGH, "swipe"),
  c(NEIGH + 0.4, "spray", 1.2, 0.7),
  c(EVERY, "swipe"),
  c(EVERY + 0.3, "splash", 1.5, 0.7),
  c(WASTE.start - 0.05, "whoosh-soft"),
  c(WASTED, "gurgle", 2),
  c(LITTLE.start, "pop-small"),
  ...each([0, 1, 2, 3].map((i) => SAYS.start + 0.05 + i * 0.3), "pop-small", 0.6, 0.7),
  c(SNAP + 0.1, "click"),
  c(SNAP + 0.15, "pop"),
  c(CHANGED, "whoosh"),
  c(ONE, "drip"),
  c(ANOTHER[0], "drip1"),
  c(ANOTHER[1], "drip2"),
  c(ANOTHER[1] + 0.5, "bubbles", 1.5),
  c(THOUS, "pop"),
  c(THOUS + 0.1, "bubbles", 1.6),
  c(MILL, "whoosh"),
  c(BILL, "heavenly-shimmer2"),
  c(RIVER1.start - 0.05, "whoosh-soft"),
  c(TINY, "drip"),
  ...each(D1.map((d) => d - 0.15), "pop", 0.8),
  ...each(PLUS1, "click", 0.6),
  c(RIV1, "splash1"),
  c(RIV1 + 0.1, "bubbles", 1.2),
  c(JOIN.start, "whoosh"),
  c(ONES2[0], "pop-small"),
  c(D2[0], "drip"),
  c(D2[1], "drip1"),
  c(D2[2], "drip2"),
  ...each(PLUS2, "ding", 0.8, 0.6),
  c(MAKES, "pop"),
  c(RIV2, "splash"),
  c(RIV2 + 0.1, "cheer"),
  c(SOWHAT.start + 0.4, "whoosh-soft"),
  c(POINT2, "swipe"),
  c(MOUNT, "tension-riser", 2, 0.4),
  c(TRAPW, "bubbles", 1.5),
  c(LAND, "heavenly-shimmer1"),
  c(BACK.start, "whoosh-soft"),
  c(MAYBE.start, "boing", 1, 0.6),
  c(KMAYBE.start, "record-scratch", 1),
  c(LAST.start, "tension-riser", 3, 0.5),
  c(YOU, "heartbeat", 1.2, 0.6),
  c(LASTW - 0.05, "heavenly-shimmer2"),
  c(LASTW + 0.1, "ding"),
  c(WAKE.end - 0.3, "bubbles", 1.2, 0.4),
];
