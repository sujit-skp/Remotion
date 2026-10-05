import React from "react";
import { AbsoluteFill } from "remotion";
import { important } from "../../GoldenGoose/hide";
import { Cue, c, each } from "../cues";
import { Burst, CountNumber, Cup, DropFall, Hearts, Hose, Mud, NameTag, Puppy, Sign, Sparkles, Splash, SpeechBurst, Steam, Thought, Toothbrush, WaterDrop, WaterStream, Word } from "../props";
import { Actors, Cam, Layer, Opts, camAt, drift, stage, useView, walker } from "../stage";
import { FONT, P, Pt, bump, ease, hold, mix, ol, pop, ramp, track } from "../theme";
import { L, Name, S, W } from "../timing";
import { Backyard, Bathroom, SHOWER, SPOT, Town, townS } from "../town";
import { MusicNotes, STOOL_H, Stool, TAP } from "./S1Hook";
import { SceneProps } from "./types";

// 2. Sunnyville — the morning flyover, Max (10) and Emma (8), "WATER!", the Mighty Mud River, Emma's endless shower and the
// "I'm thinking!" exchange with Mom, Max brushing with the tap running, Dad's "turn off the tap", and the question to the viewer.

// ---------------------------------------------------------------- timings
const ONCE = L(5, "NARRATOR");
const BRIGHT = W(5, "bright");
const SUNNY = W(5, "sunnyville");
const THERE = W(5, "there");
const NAMED_MAX = W(5, "max");
const TAG_MAX = W(6, "max");
const TAG_EMMA = W(6, "emma");
const ONE = W(6, "one");
const LOVED = W(6, "loved");
const WHOLE = W(6, "whole");
const WATER_MAX = L(7, "MAX");
const WATER_EMMA = L(8, "EMMA");
const L9 = L(9, "NARRATOR");
const DRINKING = W(9, "drinking");
const NOTW = W(9, "water");
const WELL = W(9, "well");
const PLAYING = W(9, "playing");

const L10 = L(10, "NARRATOR");
const YMAX = W(10, "max");
const TURN = W(10, "turn");
const HOSEW = W(10, "hose");
const GIANT = W(10, "giant");
const RIVER = W(10, "river");
const PIES = W(10, "mud", 0);
const CASTLES = W(10, "mud", 1);
const PUPPY_ONE = W(10, "one");
const MUDDY = W(10, "muddy", 1);
const L11 = L(11, "MAX");
const LOOK_EMMA = W(11, "emma");
const MIGHTY = W(11, "mighty");

const L12 = L(12, "NARRATOR");
const SH_EMMA = W(12, "emma");
const VERY = W(12, "very", 0);
const LA = L(13, "EMMA");
const LAAA = W(13, "laaa");
const SONGS = [W(14, "one"), W(14, "another", 0), W(14, "another", 1)];
const FORGET = W(14, "forget");
const MOM1 = L(15, "MOM");
const YES = L(16, "EMMA");
const WHY = L(17, "MOM");
const THINK = L(18, "EMMA");
const ABOUT = L(19, "MOM");
const DUNNO = L(20, "EMMA");

const L21 = L(21, "NARRATOR");
const BRUSHED = W(21, "brushed");
const LEFT = W(21, "left");
const WHOLE_T = W(21, "whole");
const SHHH = W(21, "time") + 0.3;
const L22 = L(22, "NARRATOR");
const GURGLES = [W(22, "gurgle", 0), W(22, "gurgle", 1), W(22, "gurgle", 2)];
const ALLWAY = W(22, "all");
const DAD = L(23, "DAD");
const DAD_TAP = W(23, "tap");
const IWILL = L(24, "MAX");
const L25 = L(25, "NARRATOR");
const HUNDREDS = W(25, "hundreds");
const ANSWERED = W(25, "answered");
const IWILL2 = W(25, "i");
const BUT = W(25, "but");
const FORGOT = W(25, "forget");
const L26 = L(26, "NARRATOR");
const ASK_TURN = W(26, "turn");
const FIND = W(26, "find");
const LAST = W(26, "drop");
const MATTERS = W(26, "matters");
const END = S(2).end;

// ---------------------------------------------------------------- local pieces
// A round wall clock; `a` = minute-hand angle (degrees). Origin at its centre.
const WallClock: React.FC<{ readonly x: number; readonly y: number; readonly a: number; readonly r?: number; readonly s?: number }> = ({ x, y, a, r = 62, s = 1 }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={r + 12} fill="#ff6fb1" {...ol("#ff6fb1")} />
      <circle r={r} fill="#ffffff" {...ol("#ffffff")} />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={Math.sin((i * Math.PI) / 6) * r * 0.8} cy={-Math.cos((i * Math.PI) / 6) * r * 0.8} r={i % 3 === 0 ? 5 : 3} fill="#1f86e0" />
      ))}
      <path d={`M0 0 L0 ${-r * 0.5}`} stroke="#3a2232" strokeWidth={7} strokeLinecap="round" transform={`rotate(${a / 12})`} />
      <path d={`M0 0 L0 ${-r * 0.74}`} stroke="#ff4f5e" strokeWidth={5} strokeLinecap="round" transform={`rotate(${a})`} />
      <circle r={7} fill="#ffd23f" {...ol("#ffd23f", 1.6)} />
    </g>
  );

// Emma's shower cap (pink with white dots and a frilly edge), drawn in Emma's local head coordinates
const ShowerCap: React.FC = () => (
  <g>
    <path d="M-104 -318 Q-112 -420 4 -424 Q120 -420 112 -318 Q4 -340 -104 -318Z" fill="#ff8fd0" {...ol("#ff8fd0")} />
    {Array.from({ length: 9 }, (_, i) => (
      <circle key={i} cx={-100 + i * 26} cy={-318 + Math.sin(i * 1.3) * 3} r={15} fill="#ff8fd0" {...ol("#ff8fd0", 2)} />
    ))}
    {[
      [-50, -380],
      [10, -400],
      [60, -372],
      [-10, -356],
      [-70, -346],
      [80, -340],
    ].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={8} fill="#ffffff" opacity={0.9} />
    ))}
    <path d="M-60 -404 Q-10 -420 40 -410" stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
);

// The Mighty Mud River (world), revealed left → right by `grow` 0..1
const RIVER_X: [number, number] = [1560, 2560];
const riverY = (x: number) => 1012 + Math.sin(x / 140) * 16;
const MudRiver: React.FC<{ readonly t: number; readonly grow: number }> = ({ t, grow }) => {
  if (grow <= 0.01) return null;
  const n = 30;
  const top: Pt[] = [];
  const bot: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const x = mix(RIVER_X[0], RIVER_X[1], i / n);
    const w = 22 + (i / n) * 30;
    top.push([x, riverY(x) - w]);
    bot.push([x, riverY(x) + w]);
  }
  const d = `M${top.map((p) => p.join(" ")).join(" L")} L${[...bot].reverse().map((p) => p.join(" ")).join(" L")}Z`;
  const mud = "#b8743a";
  const x1 = mix(RIVER_X[0], RIVER_X[1], grow);
  return (
    <g>
      <defs>
        <clipPath id="ld-s2-river">
          <rect x={RIVER_X[0] - 60} y={900} width={x1 - RIVER_X[0] + 60} height={260} />
        </clipPath>
      </defs>
      <g clipPath="url(#ld-s2-river)">
        <path d={d} fill={mud} {...ol(mud)} transform="translate(0 4)" opacity={0.5} />
        <path d={d} fill={mud} {...ol(mud)} />
        {Array.from({ length: 9 }, (_, i) => {
          const x = RIVER_X[0] + ((i * 117 + t * 90) % (RIVER_X[1] - RIVER_X[0]));
          return <path key={i} d={`M${x} ${riverY(x) - 6 + (i % 3) * 6} q30 -8 60 0`} stroke="#e0a874" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.85} />;
        })}
        {Array.from({ length: 5 }, (_, i) => {
          const x = RIVER_X[0] + 120 + i * 190;
          return <ellipse key={`b${i}`} cx={x} cy={riverY(x) + 4} rx={10 + Math.sin(t * 3 + i) * 3} ry={5} fill="#8a5a2a" opacity={0.6} />;
        })}
      </g>
    </g>
  );
};
// A mud pie on a little plank (origin at the plank centre)
const MudPies: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-120} y={-8} width={240} height={22} rx={8} fill="#ffb26b" {...ol("#ffb26b")} />
      {[-70, 0, 70].map((dx, i) => (
        <g key={i} transform={`translate(${dx} -8)`}>
          <path d="M-34 0 Q-36 -28 0 -30 Q36 -28 34 0Z" fill="#a8652e" {...ol("#a8652e")} />
          <ellipse cx={0} cy={-26} rx={26} ry={7} fill="#c98a4e" />
          <circle cx={-10} cy={-30} r={5} fill={["#ff5a6a", "#ffd23f", "#5fe08a"][i]} {...ol(["#ff5a6a", "#ffd23f", "#5fe08a"][i], 1.4)} />
          <circle cx={10} cy={-28} r={4} fill="#ffffff" {...ol("#ffffff", 1.2)} />
        </g>
      ))}
    </g>
  );
// A wobbly mud castle with a little flag (origin at its base centre)
const MudCastle: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number }> = ({ x, y, s, t }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-70, 70].map((dx) => (
        <g key={dx}>
          <path d={`M${dx - 34} 0 L${dx - 30} -120 L${dx + 30} -120 L${dx + 34} 0Z`} fill="#b06a32" {...ol("#b06a32")} />
          {[-24, 0, 24].map((k) => (
            <rect key={k} x={dx + k - 9} y={-138} width={18} height={20} rx={4} fill="#b06a32" {...ol("#b06a32", 2)} />
          ))}
        </g>
      ))}
      <path d="M-50 0 L-46 -80 L46 -80 L50 0Z" fill="#c07a3e" {...ol("#c07a3e")} />
      <path d="M-18 0 L-18 -36 Q0 -54 18 -36 L18 0Z" fill="#7a4520" {...ol("#7a4520", 2)} />
      <path d="M70 -138 L70 -200" stroke="#7a4520" strokeWidth={5} />
      <path d={`M70 -200 Q${96 + Math.sin(t * 6) * 6} ${-194} 116 -184 Q${96 + Math.sin(t * 6 + 1) * 6} ${-176} 70 -172Z`} fill="#ff4f6d" {...ol("#ff4f6d", 2)} />
      <circle cx={-20} cy={-60} r={5} fill="#ffd23f" />
      <circle cx={24} cy={-66} r={4} fill="#5fe08a" />
    </g>
  );

// The hallway outside the bathroom (Mom's side of the door). Door centre x 1180, floor y 790, feet y ≈ 985.
const HALL_DOOR = { x: 1180, y: 985, w: 270, h: 560 };
const Hallway: React.FC<{ readonly t: number; readonly cam: Cam; readonly knock: number; readonly children?: React.ReactNode; readonly front?: React.ReactNode }> = ({ t, cam, knock, children, front }) => {
  const v = useView();
  const wall = "#ffcf7a";
  const stripe = "#ffe1a6";
  const low = "#7fd4ff";
  const floor = "#f0a65e";
  const door = "#9a7bff";
  const D = HALL_DOOR;
  const shake = Math.sin(t * 70) * 3 * knock;
  return (
    <AbsoluteFill style={{ backgroundColor: wall }}>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <Layer cam={cam} p={1}>
          <rect x={-2000} y={-1500} width={6000} height={2400} fill={wall} />
          {Array.from({ length: 50 }, (_, i) => (
            <rect key={i} x={-2000 + i * 120} y={-1500} width={46} height={2010} fill={stripe} />
          ))}
          <rect x={-2000} y={510} width={6000} height={280} fill={low} />
          {Array.from({ length: 60 }, (_, i) => (
            <path key={i} d={`M${-2000 + i * 100} 520 L${-2000 + i * 100} 790`} stroke="#b8ecff" strokeWidth={4} />
          ))}
          <rect x={-2000} y={496} width={6000} height={22} fill="#ffffff" {...ol("#ffffff")} />
          <rect x={-2000} y={790} width={6000} height={800} fill={floor} />
          {Array.from({ length: 12 }, (_, r) => (
            <path key={r} d={`M-2000 ${790 + r * 50} L4000 ${790 + r * 50}`} stroke="#d98a44" strokeWidth={3} />
          ))}
          {Array.from({ length: 12 }, (_, r) =>
            Array.from({ length: 22 }, (_, k) => <path key={`${r}-${k}`} d={`M${-2000 + k * 280 + (r % 2) * 140} ${790 + r * 50} l0 50`} stroke="#d98a44" strokeWidth={3} />),
          )}
          <rect x={-2000} y={772} width={6000} height={20} fill="#ffffff" {...ol("#ffffff")} />
          {/* a long rug */}
          <rect x={200} y={900} width={760} height={70} rx={34} fill="#ff6f91" {...ol("#ff6f91")} />
          {Array.from({ length: 8 }, (_, i) => (
            <circle key={i} cx={250 + i * 95} cy={935} r={12} fill="#ffe14a" />
          ))}
          {/* a framed picture: Sunnyville's hills and sun */}
          <g transform="translate(420 300)">
            <rect x={-150} y={-110} width={300} height={220} rx={10} fill="#ffb21f" {...ol("#ffb21f")} />
            <rect x={-128} y={-88} width={256} height={176} fill="#8fe0ff" />
            <circle cx={60} cy={-30} r={30} fill="#ffd93d" {...ol("#ffd93d")} />
            <path d="M-128 88 L-128 20 Q-60 -20 0 30 Q60 -10 128 30 L128 88Z" fill="#62d95a" {...ol("#62d95a")} />
          </g>
          {/* the bathroom door, shaking when knocked */}
          <g transform={`translate(${D.x + shake} ${D.y})`}>
            <rect x={-D.w / 2 - 22} y={-D.h - 22} width={D.w + 44} height={D.h + 22} rx={10} fill="#ffffff" {...ol("#ffffff")} />
            <rect x={-D.w / 2} y={-D.h} width={D.w} height={D.h} rx={8} fill={door} {...ol(door)} />
            <rect x={-D.w / 2 + 30} y={-D.h + 40} width={D.w - 60} height={200} rx={12} fill="none" stroke="#b9a4ff" strokeWidth={6} />
            <rect x={-D.w / 2 + 30} y={-D.h + 290} width={D.w - 60} height={220} rx={12} fill="none" stroke="#b9a4ff" strokeWidth={6} />
            <circle cx={D.w / 2 - 34} cy={-D.h / 2 + 10} r={14} fill="#ffd23f" {...ol("#ffd23f")} />
            {/* a drop-shaped "BATH" sign */}
            <g transform={`translate(0 ${-D.h + 150})`}>
              <WaterDrop r={62} color="#38b6ff" />
              <text y={20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#ffffff" stroke="#1f86e0" strokeWidth={5} paintOrder="stroke">
                BATH
              </text>
            </g>
          </g>
          {/* a potted plant */}
          <g transform="translate(1620 985)">
            <path d="M-60 0 L-74 -110 L74 -110 L60 0Z" fill="#ff8a3d" {...ol("#ff8a3d")} />
            {Array.from({ length: 7 }, (_, i) => (
              <path key={i} d={`M0 -110 Q${(i - 3) * 30} -200 ${(i - 3) * 50} ${-250 + Math.abs(i - 3) * 30}`} stroke="#3fb84f" strokeWidth={14} fill="none" strokeLinecap="round" transform={`rotate(${Math.sin(t * 1.5 + i) * 3} 0 -110)`} />
            ))}
          </g>
          {/* steam escaping round the door */}
          <Steam x={D.x - 60} y={D.y - 10} t={t} n={6} h={300} w={160} s={1.4} on={0.85} />
          <Steam x={D.x + D.w / 2 + 10} y={D.y - D.h + 40} t={t + 1.3} n={4} h={200} w={60} s={1.1} on={0.7} />
          {children}
          {front}
        </Layer>
      </svg>
    </AbsoluteFill>
  );
};

// A little x-ray window on the sink pedestal showing the water rushing down the pipe
const DrainXray: React.FC<{ readonly t: number; readonly on: number }> = ({ t, on }) => {
  if (on <= 0.01) return null;
  const x = TAP.spout[0];
  return (
    <g opacity={on}>
      <rect x={x - 60} y={672} width={120} height={360} rx={30} fill="#e6f8ff" stroke="#38b6ff" strokeWidth={6} strokeDasharray="16 10" />
      <rect x={x - 22} y={672} width={44} height={360} rx={14} fill="#38b6ff" {...ol("#38b6ff")} />
      <path d={`M${x} 680 L${x} 1024`} stroke="#ffffff" strokeWidth={6} strokeDasharray="22 26" strokeDashoffset={-t * 500} strokeLinecap="round" />
      {Array.from({ length: 5 }, (_, i) => {
        const u = (t * 1.6 + i / 5) % 1;
        return <circle key={i} cx={x + Math.sin(u * 12 + i) * 9} cy={680 + u * 340} r={6} fill="#ffffff" opacity={0.85} />;
      })}
      {[0, 1].map((i) => (
        <path key={`a${i}`} d={`M${x + 70} ${760 + i * 140 + ((t * 120) % 40)} l18 -22 m-18 22 l-18 -22`} stroke="#1f86e0" strokeWidth={7} strokeLinecap="round" fill="none" transform={`translate(${i ? -140 : 0} 0)`} />
      ))}
    </g>
  );
};

// A water swirl around the drain (world)
const Swirl: React.FC<{ readonly t: number; readonly on: number }> = ({ t, on }) =>
  on <= 0.01 ? null : (
    <g transform={`translate(${TAP.spout[0]} ${TAP.basin + 8}) scale(1 0.3)`} opacity={on}>
      {[0, 1, 2].map((i) => (
        <path key={i} transform={`rotate(${t * 420 + i * 120})`} d="M0 0 C40 -10 90 -40 100 -100 M0 0" stroke={i === 1 ? "#ffffff" : "#5fd0ff"} strokeWidth={10} fill="none" strokeLinecap="round" />
      ))}
      <circle r={16} fill="#1f86e0" />
    </g>
  );

// Little "Turn off the tap!" bubbles for the "hundreds of times" montage
const BUBBLE_AT: Pt[] = [
  [250, 210],
  [560, 190],
  [330, 320],
  [740, 300],
  [180, 350],
  [450, 140],
  [660, 410],
  [120, 230],
];
const MiniBubble = important(SpeechBurst);

// ---------------------------------------------------------------- cues
export const S2_CUES: Cue[] = [
  c(ONCE.start, "tweet", 2.5, 0.6),
  c(BRIGHT, "heavenly-shimmer2", 2, 0.6),
  c(SUNNY, "ding", 1.2),
  c(THERE + 0.1, "door-light", 1),
  c(THERE + 0.3, "footsteps", 1.2, 0.6),
  c(NAMED_MAX, "pop-small", 0.6),
  c(TAG_MAX, "pop", 0.8),
  c(TAG_EMMA, "pop", 0.8),
  c(LOVED - 0.4, "tension-riser", 2.2, 0.4),
  c(WHOLE, "whoosh-soft", 1),
  c(WATER_MAX.start, "boing", 0.9),
  c(WATER_MAX.start + 0.1, "splash", 1.2, 0.7),
  c(WATER_EMMA.start, "boing", 0.9),
  c(L9.start + 0.1, "pop-small", 0.6),
  c(NOTW, "buzzer-wrong", 0.8, 0.45),
  c(WELL, "swipe", 0.8),
  c(PLAYING + 0.1, "splash1", 1.4),
  c(PLAYING + 0.6, "bubbles", 1.2, 0.6),
  // backyard
  c(L10.start + 0.1, "tweet", 2, 0.6),
  c(TURN, "squeak", 0.8),
  c(HOSEW, "spray", 4, 0.8),
  c(GIANT + 0.2, "splat", 1),
  c(PIES, "splat1", 1),
  c(CASTLES, "pop", 0.8),
  c(PUPPY_ONE, "woof", 1),
  c(PUPPY_ONE + 1.9, "spray", 4, 0.5),
  c(MUDDY, "splat", 1),
  c(MUDDY + 0.5, "woof1", 1),
  c(L11.start + 0.3, "footsteps", 1.2, 0.5),
  c(MIGHTY, "pop", 0.8),
  c(MIGHTY + 0.1, "ding", 1.2, 0.7),
  c(L11.end - 0.2, "splat1", 1, 0.7),
  // the shower
  ...each([L12.start, L12.start + 4, L12.start + 8, L12.start + 12], "rain", 4, 0.35),
  c(SH_EMMA, "pop", 0.7),
  c(VERY, "clock-tick", 2, 0.7),
  c(LA.start, "bubbles", 1.5, 0.6),
  c(LAAA, "heavenly-shimmer", 1.6, 0.6),
  ...each(SONGS, "pop-small", 0.6),
  c(FORGET, "heavenly-shimmer1", 2, 0.6),
  // Mom at the door
  c(MOM1.start - 0.35, "bonk", 0.4, 0.6),
  c(MOM1.start - 0.1, "bonk", 0.4, 0.6),
  c(YES.start, "pop-small", 0.6),
  c(WHY.start, "boing", 0.8, 0.5),
  c(THINK.start, "bubbles", 1, 0.6),
  c(DUNNO.start + 0.3, "boing", 0.8, 0.6),
  // Max brushing
  c(L21.start + 0.1, "footsteps", 1, 0.6),
  c(L21.start + 1.15, "boing", 0.6, 0.5),
  c(BRUSHED, "scrub", 1.2),
  c(LEFT, "squeak", 0.8),
  c(LEFT + 0.2, "tap-run", 4, 0.7),
  c(WHOLE_T, "clock-tick", 1.5, 0.6),
  c(SHHH - 0.1, "tap-run", 4, 0.9),
  c(SHHH, "whoosh", 1, 0.6),
  c(L22.start, "tap-run", 4, 0.6),
  ...GURGLES.map((g) => c(g, "gurgle", 0.7)),
  c(ALLWAY, "whoosh-soft", 1),
  c(DAD.start - 0.4, "footsteps", 0.8, 0.6),
  c(DAD.start, "pop", 0.7),
  c(DAD_TAP, "tap-run", 3.5, 0.5),
  c(IWILL.start, "pop-small", 0.6),
  ...BUBBLE_AT.map((_, i) => c(HUNDREDS - 0.1 + i * 0.17, i % 2 ? "pop-small" : "pop", 0.4, 0.6)),
  c(IWILL2, "pop", 0.6),
  c(BUT, "tap-run", 2.5, 0.5),
  c(FORGOT, "sad-trombone", 2, 0.45),
  c(L26.start - 0.6, "footsteps", 1, 0.5),
  c(L26.start + 0.4, "tap-run", 3, 0.4),
  c(FIND, "squeak", 0.8),
  c(LAST, "drip1", 1),
  c(LAST + 0.15, "heavenly-shimmer2", 2, 0.7),
];

// ================================================================ shot 1: the flyover and the kids (Town)
const TownShot: React.FC<{ readonly t: number }> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [S(2).start, { x: 2500, y: 470, z: 1.0 }],
      [BRIGHT, { x: 1760, y: 480, z: 1.0 }],
      [SUNNY, { x: 980, y: 500, z: 1.0 }],
      [THERE, { x: 330, y: 560, z: 1.15 }],
      [NAMED_MAX - 0.3, { x: 285, y: 650, z: 1.65 }],
      [ONE, { x: 285, y: 650, z: 1.65 }],
      [WHOLE, { x: 285, y: 630, z: 1.5 }],
      [L9.start, { x: 285, y: 620, z: 1.55 }],
    ]),
    t,
  );
  const v = useView();
  const out = THERE + 0.2;
  const mx = track(t, [
    [out, SPOT.homeDoor],
    [out + 1.1, 170],
  ]);
  const ex = track(t, [
    [out + 0.3, SPOT.homeDoor],
    [out + 1.4, 400],
  ]);
  const my = track(t, [
    [out, 800],
    [out + 1.1, 880],
  ]);
  const ey = track(t, [
    [out + 0.3, 800],
    [out + 1.4, 880],
  ]);
  const mw = walker(t, [
    [out, SPOT.homeDoor],
    [out + 1.1, 170],
  ]);
  const ew = walker(t, [
    [out + 0.3, SPOT.homeDoor],
    [out + 1.4, 400],
  ]);
  const ms = townS(my);
  const es = townS(ey);
  const wide = t > WHOLE && t < WATER_MAX.start - 0.1;
  const jumpM = bump(t, WATER_MAX.start - 0.05, WATER_MAX.start + 0.5);
  const jumpE = bump(t, WATER_EMMA.start - 0.05, WATER_EMMA.start + 0.5);
  const dump = ease(ramp(t, PLAYING - 0.1, PLAYING + 0.3));
  const wet = ramp(t, PLAYING + 0.4, PLAYING + 0.8) * 0.7;
  const laugh = t > PLAYING + 0.5;
  const look = (who: Name): Opts["lookAt"] => (t > LOVED - 0.2 && t < WATER_MAX.start ? "cam" : t > L9.start && t < PLAYING ? { at: [290, 520] } : t > PLAYING ? (who === "MAX" ? "EMMA" : "MAX") : undefined);
  const list: [Name, number, number, Opts][] = [];
  if (t > out - 0.05) {
    list.push([
      "MAX",
      mx,
      my,
      {
        s: ms,
        face: t < out + 1.1 ? -1 : 1,
        walk: mw.walk,
        phase: mw.phase,
        hop: jumpM * 70,
        armL: wide ? 100 : jumpM > 0.05 ? 160 : laugh ? 130 : undefined,
        armR: wide ? 100 : jumpM > 0.05 ? 160 : laugh ? 130 : t > WELL && t < PLAYING - 0.2 ? 70 + Math.sin(t * 12) * 12 : undefined,
        elbowR: t > WELL && t < PLAYING - 0.2 ? 60 : undefined,
        happy: laugh || (jumpM > 0.1 && jumpM < 0.9) ? true : undefined,
        wet,
        lookAt: look("MAX"),
        expr: t > L9.start && t < WELL ? "flat" : undefined,
      },
    ]);
    list.push([
      "EMMA",
      ex,
      ey,
      {
        s: es,
        face: t < out + 1.4 ? 1 : -1,
        walk: ew.walk,
        phase: ew.phase,
        hop: jumpE * 70,
        armL: wide ? 100 : jumpE > 0.05 ? 160 : laugh ? 140 : undefined,
        armR: wide ? 100 : jumpE > 0.05 ? 160 : laugh ? 140 : undefined,
        happy: laugh || (jumpE > 0.1 && jumpE < 0.9) ? true : undefined,
        wet,
        lookAt: look("EMMA"),
        tilt: t > WELL && t < PLAYING ? 10 : undefined,
      },
    ]);
  }
  const cast = stage(t, list);
  const cupS = pop(t, L9.start, 0.4) * (1 - ramp(t, PLAYING + 1.1, PLAYING + 1.4));
  const cupAt: Pt = [290, 520 - Math.sin(t * 2.5) * 6];
  const xMark = hold(t, NOTW, NOTW + 0.2, WELL, WELL + 0.25);
  const qMark = hold(t, WELL + 0.1, WELL + 0.35, PLAYING - 0.3, PLAYING);
  return (
    <Town
      t={t}
      cam={cam}
      homeDoor={hold(t, THERE - 0.1, THERE + 0.3, out + 1.8, out + 2.2)}
      children={<Actors list={cast} t={t} />}
      front={
        <g>
          <NameTag x={mx} y={my - 490 * ms - 62} s={hold(t, TAG_MAX, TAG_MAX + 0.35, ONE, ONE + 0.3) * 0.6} name="Max" sub="10 years old" color="#ffb21f" subColor="#2d9cff" />
          <NameTag x={ex + 12} y={ey - 396 * es - 62} s={hold(t, TAG_EMMA, TAG_EMMA + 0.35, ONE, ONE + 0.3) * 0.6} name="Emma" sub="8 years old" color="#ffe14a" subColor="#a05cff" rot={3} />
          <Hearts x={285} y={600} t={t} on={hold(t, LOVED, LOVED + 0.3, WATER_MAX.start - 0.3, WATER_MAX.start)} s={1.1} />
          <Sparkles x={285} y={690} t={t} r={260} n={8} on={hold(t, WHOLE, WHOLE + 0.3, WATER_MAX.start, WATER_MAX.start + 0.3)} />
          {/* WATER! WATER! */}
          <Word x={60} y={560} s={hold(t, WATER_MAX.start, WATER_MAX.start + 0.2, L9.start - 0.1, L9.start + 0.2) * 0.5} text="WATER!" color="#38b6ff" size={100} rot={-10} t={t} />
          <Word x={520} y={575} s={hold(t, WATER_EMMA.start, WATER_EMMA.start + 0.2, L9.start - 0.1, L9.start + 0.2) * 0.5} text="WATER!" color="#5fd0ff" size={100} rot={9} t={t} />
          <Splash x={285} y={600} t={t} at={WATER_MAX.start + 0.1} s={1.4} />
          <Splash x={285} y={600} t={t} at={WATER_EMMA.start + 0.1} s={1.1} />
          {/* not drinking water… well, not exactly… they loved PLAYING with it */}
          <Cup x={cupAt[0]} y={cupAt[1]} s={cupS * 1.25} rot={dump * 150 - bump(t, DRINKING, DRINKING + 0.4) * 25} t={t} water={1 - ramp(t, PLAYING + 0.1, PLAYING + 0.8)} glass />
          {xMark > 0.01 && (
            <g transform={`translate(${cupAt[0]} ${cupAt[1] - 50}) scale(${xMark}) rotate(${Math.sin(t * 8) * 3})`}>
              <path d="M-60 -60 L60 60 M60 -60 L-60 60" stroke="#ff3b4f" strokeWidth={26} strokeLinecap="round" />
              <path d="M-60 -60 L60 60 M60 -60 L-60 60" stroke="#ff8a96" strokeWidth={8} strokeLinecap="round" />
            </g>
          )}
          <Word x={cupAt[0] + 110} y={cupAt[1] - 40} s={qMark * 0.6} text="?" color="#ffb21f" size={110} rot={10} t={t} />
          {t > PLAYING + 0.1 && t < PLAYING + 0.9 && <WaterStream x={cupAt[0] - 40} y={cupAt[1] - 10} t={t} flow={0.7} len={230} w={40} head={ramp(t, PLAYING + 0.1, PLAYING + 0.35)} splash={false} />}
          <Splash x={200} y={720} t={t} at={PLAYING + 0.35} s={0.9} />
          <Splash x={390} y={735} t={t} at={PLAYING + 0.45} s={0.9} />
        </g>
      }
      overlay={
        <g>
          {/* SUNNYVILLE over the sky */}
          <Word x={v.w / 2} y={Math.max(220, v.safeTop + 200)} s={hold(t, SUNNY - 0.1, SUNNY + 0.25, THERE + 0.6, THERE + 0.9) * Math.min(1, v.w / 1500)} text="SUNNYVILLE" color="#ffd23f" size={150} rot={-4} t={t} />
          <Sparkles x={v.w / 2} y={Math.max(160, v.safeTop + 140)} t={t} r={420} n={9} on={hold(t, SUNNY, SUNNY + 0.3, THERE + 0.5, THERE + 0.9)} s={1.3} />
        </g>
      }
    />
  );
};

// ================================================================ shot 2: the Mighty Mud River (Backyard)
const MX = 1200;
const YARD_FEET = 975;
const YardShot: React.FC<{ readonly t: number }> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [L10.start, { x: 1450, y: 640, z: 1.08 }],
      [YMAX - 0.3, { x: 1330, y: 690, z: 1.4 }],
      [HOSEW + 0.3, { x: 1500, y: 700, z: 1.3 }],
      [GIANT, { x: 1850, y: 730, z: 1.25 }],
      [PIES - 0.3, { x: 1760, y: 800, z: 1.6 }],
      [CASTLES - 0.3, { x: 2060, y: 790, z: 1.6 }],
      [PUPPY_ONE - 0.2, { x: 2280, y: 800, z: 1.6 }],
      [L11.start - 0.1, { x: 1640, y: 700, z: 1.15 }],
      [L12.start, { x: 1660, y: 700, z: 1.15 }],
    ]),
    t,
  );
  const mwk = walker(t, [
    [L10.start, 900],
    [YMAX + 0.4, MX],
  ]);
  const ewk = walker(t, [
    [L11.start + 0.1, 640],
    [LOOK_EMMA + 0.6, 990],
  ]);
  const spray = ramp(t, HOSEW - 0.1, HOSEW + 0.25);
  const holding = t > TURN - 0.6;
  const hand: Pt = [mwk.x + 152, YARD_FEET - 196];
  const castle = pop(t, CASTLES, 0.45);
  const muddy = ramp(t, MUDDY - 0.05, MUDDY + 0.2);
  const pupX = track(t, [
    [PUPPY_ONE - 0.3, 2700],
    [MUDDY - 0.1, 2330],
  ]);
  const pupHop = bump(t, MUDDY - 0.35, MUDDY) * 70;
  const list: [Name, number, number, Opts][] = [
    [
      "MAX",
      mwk.x,
      YARD_FEET,
      {
        s: 0.95,
        face: 1,
        walk: mwk.walk,
        phase: mwk.phase,
        armR: holding ? 76 : undefined,
        elbowR: holding ? -14 : undefined,
        armL: t > MIGHTY - 0.1 && t < L11.end + 0.3 ? 160 : t > LOOK_EMMA - 0.2 && t < MIGHTY ? 120 + Math.sin(t * 14) * 15 : undefined,
        lookAt: t > L11.start - 0.2 && t < MIGHTY ? "EMMA" : t > MIGHTY ? "cam" : t > GIANT && t < L11.start ? { at: [2000, 980] } : undefined,
        happy: t > HOSEW + 0.3 && t < L11.start - 0.2 ? true : undefined,
        wet: 0.2,
      },
    ],
  ];
  if (t > L11.start) {
    list.push([
      "EMMA",
      ewk.x,
      YARD_FEET + 8,
      {
        s: 0.95,
        face: 1,
        walk: ewk.walk,
        phase: ewk.phase,
        wide: t > LOOK_EMMA + 0.4 && t < MIGHTY ? 0.8 : 0,
        expr: t > LOOK_EMMA + 0.4 && t < MIGHTY ? "o" : undefined,
        armL: t > MIGHTY ? 70 + Math.sin(t * 16) * 18 : undefined,
        armR: t > MIGHTY ? 70 + Math.sin(t * 16) * 18 : undefined,
        elbowL: t > MIGHTY ? -70 : undefined,
        elbowR: t > MIGHTY ? -70 : undefined,
        happy: t > MIGHTY ? true : undefined,
        lookAt: { at: [2000, 960] },
      },
    ]);
  }
  const cast = stage(t, list);
  return (
    <Backyard
      t={t}
      cam={cam}
      children={
        <g>
          <MudRiver t={t} grow={ease(ramp(t, GIANT - 0.2, RIVER + 0.6))} />
          {holding && <Hose x={hand[0]} y={hand[1]} s={0.95} t={t} spray={spray} wiggle={0.25} aim={14} len={260} />}
          {spray > 0.01 && <Splash x={1620} y={riverY(1620) - 10} t={t} at={HOSEW + 0.3 + (((t - HOSEW) * 1.25) | 0) * 0.8} s={0.6} color="#c98a4e" />}
          <MudCastle x={2060} y={968} s={castle} t={t} />
          <Mud x={1880} y={1004} t={t} at={GIANT + 0.4} s={0.7} />
          <Mud x={2440} y={1048} t={t} at={RIVER + 0.3} s={0.6} seed={3} />
          <Actors list={cast} t={t} />
          <Puppy x={pupX} y={1030 - pupHop} s={1.1} t={t} muddy={muddy} walk={t < MUDDY - 0.2 ? 1 : 0} wag={1} flip={true} />
          {t > MUDDY && <Splash x={2330} y={1030} t={t} at={MUDDY} s={0.9} color="#b8743a" />}
          <MudPies x={1760} y={1092} s={pop(t, PIES, 0.4)} />
        </g>
      }
      front={
        <g>
          <Sparkles x={1760} y={1040} t={t} r={140} n={5} on={hold(t, PIES, PIES + 0.3, CASTLES, CASTLES + 0.3)} />
          <Sparkles x={2060} y={860} t={t} r={140} n={5} on={hold(t, CASTLES, CASTLES + 0.3, PUPPY_ONE, PUPPY_ONE + 0.3)} />
          <Word x={2460} y={900} s={hold(t, MUDDY, MUDDY + 0.2, L11.start + 0.4, L11.start + 0.8) * 0.5} text="SPLAT!" color="#c98a4e" size={100} rot={8} t={t} />
          <Word x={2420} y={730} s={hold(t, MUDDY + 0.4, MUDDY + 0.6, L11.start + 0.4, L11.start + 0.8) * 0.4} text="Woof!" color="#ffb21f" size={90} rot={-6} t={t} />
          <Sign x={1960} y={1130} s={pop(t, MIGHTY, 0.45)} t={t} text={"MIGHTY\nMUD RIVER"} color="#ffd23f" textColor="#a8652e" size={42} rot={-5} />
          <Burst x={1960} y={1000} t={t} at={MIGHTY} s={1.2} />
          <Word x={MX + 60} y={600} s={hold(t, HOSEW, HOSEW + 0.2, GIANT, GIANT + 0.3) * 0.45} text="Whoosh!" color="#5fd0ff" size={90} rot={-8} t={t} />
        </g>
      }
    />
  );
};

// ================================================================ shot 3: Emma's shower (Bathroom) and the inside of the "I'm thinking" exchange
const EMMA_SH = { x: 1532, y: 985 };
// Emma's bathtub (pink, clawfeet, foam): left end at x 1220, runs on behind the curtain (clipped at SHOWER.x0)
const TUB_RIM = 812;
const TUB_X0 = 1220;
const TUB_C = "#ff8fc7";
const TubBackRim: React.FC = () => <ellipse cx={TUB_X0 + 420} cy={TUB_RIM} rx={420} ry={26} fill="#ffd6ec" {...ol("#ffd6ec", 2.4)} />;
const TubFront: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    {[TUB_X0 + 70, TUB_X0 + 300].map((x) => (
      <path key={x} d={`M${x - 18} ${TUB_RIM + 150} q-6 40 -26 46 l52 0 q-20 -6 -26 -46Z`} fill="#ffd23f" {...ol("#ffd23f", 2.2)} />
    ))}
    <path d={`M${TUB_X0} ${TUB_RIM} L${TUB_X0 + 900} ${TUB_RIM} L${TUB_X0 + 900} ${TUB_RIM + 110} Q${TUB_X0 + 860} ${TUB_RIM + 175} ${TUB_X0 + 760} ${TUB_RIM + 175} L${TUB_X0 + 110} ${TUB_RIM + 175} Q${TUB_X0 - 6} ${TUB_RIM + 170} ${TUB_X0} ${TUB_RIM + 60}Z`} fill={TUB_C} {...ol(TUB_C, 2.8)} />
    <path d={`M${TUB_X0 + 40} ${TUB_RIM + 40} Q${TUB_X0 + 30} ${TUB_RIM + 120} ${TUB_X0 + 120} ${TUB_RIM + 140}`} stroke="#ffffff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.55} />
    <rect x={TUB_X0 - 14} y={TUB_RIM - 14} width={930} height={28} rx={14} fill="#ffe3f2" {...ol("#ffe3f2", 2.4)} />
    {/* foam bubbles over the rim */}
    {Array.from({ length: 11 }, (_, i) => {
      const x = TUB_X0 + 40 + i * 34;
      const r = 20 + ((i * 7) % 5) * 3;
      return <circle key={i} cx={x} cy={TUB_RIM - 14 + Math.sin(t * 2 + i) * 2} r={r} fill="#ffffff" {...ol("#ffffff", 1.8)} />;
    })}
    {Array.from({ length: 5 }, (_, i) => {
      const u = (t * 0.35 + i / 5) % 1;
      return <circle key={i} cx={TUB_X0 + 60 + i * 60 + Math.sin(t * 2 + i) * 12} cy={TUB_RIM - 40 - u * 260} r={8 + (i % 3) * 4} fill="#ffffff" opacity={0.75 * (1 - u)} stroke="#9fe0ff" strokeWidth={1.5} />;
    })}
  </g>
);

const ShowerShot: React.FC<{ readonly t: number }> = ({ t }) => {
  const inside = t > MOM1.start;
  const cam = drift(
    inside
      ? { x: 1500, y: 610, z: 1.75 }
      : camAt(t, [
          [L12.start, { x: 1300, y: 560, z: 1.05 }],
          [SH_EMMA - 0.1, { x: 1520, y: 590, z: 1.45 }],
          [LA.start, { x: 1540, y: 600, z: 1.6 }],
          [SONGS[0] - 0.3, { x: 1600, y: 560, z: 1.45 }],
          [FORGET - 0.3, { x: 1420, y: 560, z: 1.45 }],
          [MOM1.start, { x: 1440, y: 570, z: 1.5 }],
        ]),
    t,
  );
  const peek = ease(ramp(t, SH_EMMA - 0.15, SH_EMMA + 0.3));
  const ex = EMMA_SH.x + (1 - peek) * 70;
  const singing = (t > LA.start && t < LA.end) || (t > SONGS[0] && t < FORGET);
  const dreamy = t > FORGET - 0.1 && t < MOM1.start;
  const clockA = (t - L12.start) * (t > VERY ? 900 : 30);
  const tilt = singing ? Math.sin(t * 4) * 10 : dreamy ? 14 + Math.sin(t * 1.5) * 3 : inside && t > THINK.start && t < ABOUT.start ? -10 : Math.sin(t * 1.3) * 3;
  const list: [Name, number, number, Opts][] = [
    [
      "EMMA",
      ex,
      EMMA_SH.y,
      {
        face: -1,
        tilt,
        wet: 0.5,
        happy: singing || dreamy || (t > DUNNO.start && t < DUNNO.end + 0.2) ? true : undefined,
        open: dreamy ? 0.2 : undefined,
        lookAt: inside ? (t > THINK.start && t < ABOUT.start ? [0.4, -0.9] : [1, 0]) : dreamy ? [0.3, -0.6] : t > SH_EMMA + 0.4 && t < LA.start ? "cam" : undefined,
        expr: dreamy ? "smile" : undefined,
        brow: inside && t > YES.start ? 0.5 : undefined,
      },
    ],
  ];
  const cast = stage(t, list);
  const songS = (i: number) => hold(t, SONGS[i], SONGS[i] + 0.3, FORGET - 0.4, FORGET - 0.1);
  const thoughtS = hold(t, FORGET - 0.05, FORGET + 0.35, MOM1.start - 0.2, MOM1.start);
  const thinkS = hold(t, THINK.start + 0.1, THINK.start + 0.4, ABOUT.start - 0.2, ABOUT.start);
  return (
    <Bathroom
      t={t}
      cam={cam}
      showerOn={1}
      steam={0.35 + ramp(t, L12.start, FORGET) * 0.4}
      curtain={1}
      behind={<WallClock x={1250} y={330} a={clockA} s={1 - ramp(t, FORGET - 0.4, FORGET - 0.1)} />}
      front={
        <g>
          <defs>
            <clipPath id="ld-s2-head">
              <rect x={-1000} y={-1000} width={4000} height={1000 + TUB_RIM + 16} />
            </clipPath>
            {/* the tub runs on behind the shower curtain */}
            <clipPath id="ld-s2-tub">
              <rect x={-1000} y={-1000} width={1000 + SHOWER.x0 + 2} height={4000} />
            </clipPath>
          </defs>
          {/* Emma sits in a bubbly bathtub beside the curtain (user, 2026-10-06: no "chopped head") */}
          <g clipPath="url(#ld-s2-tub)">
            <TubBackRim />
          </g>
          <g clipPath="url(#ld-s2-head)">
            <Actors list={cast} t={t} />
            <g transform={`translate(${ex} ${EMMA_SH.y}) scale(-1 1) rotate(${tilt} 0 -236)`}>
              <ShowerCap />
            </g>
          </g>
          <g clipPath="url(#ld-s2-tub)">
            <TubFront t={t} />
          </g>
          {/* her hand resting on the rim */}
          <ellipse cx={ex - 150} cy={TUB_RIM + 4} rx={17} ry={14} fill={P.skin} {...ol(P.skin)} />
          {/* singing */}
          <MusicNotes x={ex - 110} y={560} t={t} on={singing ? 1 : dreamy ? 0.5 : inside && t > DUNNO.start ? 1 : 0} s={1.1} />
          {SONGS.map((s0, i) => (
            <g key={i}>
              <CountNumber x={1720 + i * 150} y={330 + (i % 2) * 30} s={songS(i) * 0.36} t={t} n={i + 1} at={s0} color={["#ff5fa2", "#ffd23f", "#5fe08a"][i]} />
            </g>
          ))}
          <Word x={1300} y={300} s={hold(t, VERY, VERY + 0.2, LA.start, LA.start + 0.3) * 0.5} text="tick-tock!" color="#ff6fb1" size={80} rot={-6} t={t} />
          {/* she forgets she's even in the shower: a dreamy rainbow thought */}
          <Thought x={1180} y={360} s={thoughtS} w={340} h={240} tx={ex - 90} ty={EMMA_SH.y - 390} t={t}>
            {["#ff5a6a", "#ffb21f", "#ffe14a", "#5fe08a", "#38b6ff", "#a05cff"].map((col, i) => (
              <path key={i} d={`M${-120 + i * 12} 50 A${120 - i * 12} ${110 - i * 12} 0 0 1 ${120 - i * 12} 50`} stroke={col} strokeWidth={13} fill="none" />
            ))}
            <circle cx={-110} cy={50} r={26} fill="#ffffff" {...ol("#ffffff")} />
            <circle cx={110} cy={50} r={26} fill="#ffffff" {...ol("#ffffff")} />
            <path d="M-20 -10 q-14 -18 0 -26 q14 8 0 26 q14 -18 28 -6 q-10 16 -28 6Z" fill="#ff8fd0" {...ol("#ff8fd0", 1.6)} transform={`translate(0 ${Math.sin(t * 3) * 6})`} />
          </Thought>
          {/* "I'm thinking!" — a big question mark */}
          <Thought x={1220} y={380} s={thinkS} w={220} h={180} tx={ex - 90} ty={EMMA_SH.y - 390} t={t}>
            <text y={36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={110} fill="#a05cff" stroke="#6a2fc0" strokeWidth={6} paintOrder="stroke">
              ?
            </text>
          </Thought>
        </g>
      }
    />
  );
};

// ================================================================ shot 4: Mom at the bathroom door (Hallway)
const MOM_AT = { x: 760, y: 985 };
const HallShot: React.FC<{ readonly t: number }> = ({ t }) => {
  const cam = drift(camAt(t, [[MOM1.start - 0.4, { x: 940, y: 570, z: 1.0 }], [MOM1.end, { x: 960, y: 580, z: 1.12 }], [WHY.start, { x: 940, y: 600, z: 1.25 }], [ABOUT.start, { x: 1000, y: 610, z: 1.35 }]]), t);
  const knocking = t > MOM1.start - 0.5 && t < MOM1.start + 0.15;
  const knock = knocking ? Math.abs(Math.sin((t - MOM1.start) * 18)) : 0;
  const hips = t > WHY.start - 0.1 && t < ABOUT.start - 0.1;
  const listen = t > ABOUT.start - 0.1;
  const list: [Name, number, number, Opts][] = [
    [
      "MOM",
      MOM_AT.x + (listen ? 60 : 0),
      MOM_AT.y,
      {
        face: 1,
        armR: knocking ? 110 : listen ? 150 : hips ? 40 : undefined,
        elbowR: knocking ? 20 + knock * 30 : listen ? 110 : hips ? -110 : undefined,
        armL: hips ? 40 : undefined,
        elbowL: hips ? -110 : undefined,
        lean: listen ? 7 : 0,
        brow: hips || listen ? 0.9 : undefined,
        tilt: listen ? 8 : hips ? -6 : undefined,
        lookAt: { at: [HALL_DOOR.x, 560] },
      },
    ],
  ];
  const cast = stage(t, list);
  return (
    <Hallway
      t={t}
      cam={cam}
      knock={knock}
      children={<Actors list={cast} t={t} />}
      front={
        <g>
          <NameTag x={MOM_AT.x - 10} y={MOM_AT.y - 658 * 0.95 - 70} s={hold(t, MOM1.start, MOM1.start + 0.35, WHY.start - 0.6, WHY.start - 0.3) * 0.8} name="Mom" color="#16c2b4" textColor="#ffffff" subColor="#ff5f7e" />
          <Word x={HALL_DOOR.x + 10} y={360} s={hold(t, MOM1.start - 0.4, MOM1.start - 0.2, MOM1.start + 0.8, MOM1.start + 1.1) * 0.55} text="Knock knock!" color="#ffd23f" size={90} rot={-6} t={t} />
        </g>
      }
    />
  );
};

// ================================================================ shot 5: Max brushing with the tap running, Dad, and the question (Bathroom)
const STOOL_X = 850;
const STAND_Y = 985 - STOOL_H + 2;
const BrushShot: React.FC<{ readonly t: number }> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [L21.start, { x: 840, y: 600, z: 1.35 }],
      [BRUSHED - 0.3, { x: 880, y: 590, z: 1.6 }],
      [LEFT - 0.2, { x: 920, y: 580, z: 1.75 }],
      [SHHH - 0.3, { x: 950, y: 580, z: 1.85 }],
      [SHHH + 0.3, { x: 1010, y: 580, z: 2.2 }],
      [L22.start - 0.1, { x: 1000, y: 620, z: 2.55 }],
      [ALLWAY - 0.1, { x: 1000, y: 625, z: 2.55 }],
      [ALLWAY + 0.7, { x: 1000, y: 790, z: 2.0 }],
      [DAD.start - 0.6, { x: 1000, y: 790, z: 2.0 }],
      [DAD.start - 0.6, { x: 800, y: 575, z: 1.2 }],
      [L25.start, { x: 800, y: 560, z: 1.15 }],
      [BUT, { x: 820, y: 565, z: 1.22 }],
      [L26.start, { x: 780, y: 585, z: 1.22 }],
      [FIND, { x: 830, y: 590, z: 1.32 }],
      [LAST - 0.4, { x: 900, y: 590, z: 1.5 }],
    ]),
    t,
  );
  // Max walks in and hops onto his stool
  const wk = walker(t, [
    [L21.start - 0.2, 380],
    [L21.start + 0.9, 760],
  ]);
  const hopU = ease(ramp(t, L21.start + 1.0, L21.start + 1.45));
  const mx = t < L21.start + 1.0 ? wk.x : mix(760, STOOL_X, hopU);
  const my = mix(985, STAND_Y, hopU) - bump(t, L21.start + 1.0, L21.start + 1.45) * 60;
  const brushing = t > BRUSHED - 0.1 && t < DAD.start - 0.1;
  const brushing2 = t > L25.start + 0.4 && t < L26.start - 0.2;
  const reachOn = t > LEFT - 0.3 && t < LEFT + 0.5;
  const reachOff = t > FIND - 0.3 && t < FIND + 0.6;
  const flow = ramp(t, LEFT + 0.05, LEFT + 0.3) * (1 - ramp(t, FIND + 0.15, FIND + 0.4));
  const turn = flow * 110;
  const toDad = t > DAD.start + 0.1 && t < BUT;
  const sideways = t > FORGOT - 0.2 && t < L26.start + 0.3;
  const thumb = (t > IWILL.start - 0.1 && t < IWILL.end + 0.4) || (t > IWILL2 - 0.1 && t < IWILL2 + 0.9);
  const brushArm = (brushing || brushing2) && !reachOn;
  const dadW = walker(t, [
    [DAD.start - 0.9, -260],
    [DAD.start - 0.05, 430],
    [BUT + 0.1, 430],
    [BUT + 1.0, -320],
  ]);
  const emW = walker(t, [
    [L26.start - 0.8, -240],
    [L26.start + 0.3, 540],
  ]);
  const foam = ramp(t, BRUSHED + 0.2, BRUSHED + 1.2) * (1 - ramp(t, L26.start, L26.start + 0.5));
  const list: [Name, number, number, Opts][] = [
    [
      "MAX",
      mx,
      my,
      {
        face: toDad ? -1 : 1,
        walk: t < L21.start + 1.0 ? wk.walk : 0,
        phase: wk.phase,
        armL: brushArm ? -120 : thumb ? 150 : undefined,
        elbowL: brushArm ? 23 + Math.sin(t * 22) * 12 : thumb ? 30 : undefined,
        holdL: brushing || brushing2 || thumb ? <Toothbrush rot={brushArm ? 180 : -60} s={0.5} t={t} foam={foam} paste={0.4} /> : undefined,
        armR: reachOn || reachOff ? 168 : sideways ? 30 : undefined,
        elbowR: reachOn || reachOff ? 0 : sideways ? -80 : undefined,
        foam,
        happy: (sideways && t < L26.start) || thumb ? true : undefined,
        blush: t > L26.start + 0.3 && t < FIND ? 0.8 : 0,
        tilt: t > L26.start + 0.3 && t < FIND ? -8 : sideways ? Math.sin(t * 5) * 8 : undefined,
        lookAt: toDad ? "DAD" : t > L26.start + 0.2 && t < ASK_TURN ? "cam" : t > LAST - 0.3 && t < MATTERS ? { at: [TAP.spout[0], TAP.basin] } : t > MATTERS ? "cam" : brushing ? [0.2, -0.3] : undefined,
        z: 2000,
      },
    ],
  ];
  if (t > DAD.start - 1 && t < BUT + 1.1) {
    list.push([
      "DAD",
      dadW.x,
      985,
      {
        face: dadW.face,
        walk: dadW.walk,
        phase: dadW.phase,
        armR: t > DAD_TAP - 0.2 && t < IWILL.start ? 92 : undefined,
        elbowR: t > DAD_TAP - 0.2 && t < IWILL.start ? -6 : undefined,
        brow: t > L25.start ? 0.6 : undefined,
        slant: t > L25.start && t < BUT ? 0.3 : undefined,
        lookAt: "MAX",
      },
    ]);
  }
  if (t > L26.start - 0.85) {
    list.push([
      "EMMA",
      emW.x,
      990,
      {
        face: 1,
        walk: emW.walk,
        phase: emW.phase,
        armR: t > ASK_TURN - 0.1 && t < FIND ? 95 : t > L26.start + 0.4 && t < ASK_TURN ? 150 : t > MATTERS ? 150 : undefined,
        elbowR: t > ASK_TURN - 0.1 && t < FIND ? -10 : t > L26.start + 0.4 && t < ASK_TURN ? 20 + Math.sin(t * 9) * 14 : t > MATTERS ? 20 : undefined,
        lookAt: t > L26.start + 0.2 && t < ASK_TURN ? "cam" : t > ASK_TURN && t < LAST - 0.3 ? { at: [TAP.handle[0], TAP.handle[1]] } : t > LAST - 0.3 && t < MATTERS ? { at: [TAP.spout[0], TAP.basin] } : "cam",
        happy: t > MATTERS ? true : undefined,
      },
    ]);
  }
  const cast = stage(t, list);
  const count = Math.round(1 + ease(ramp(t, HUNDREDS - 0.2, ANSWERED)) * 299);
  const forgetS = hold(t, FORGOT - 0.2, FORGOT + 0.2, L26.start - 0.3, L26.start);
  return (
    <Bathroom
      t={t}
      cam={cam}
      tap={flow}
      turn={turn}
      curtain={0.2}
      behind={<WallClock x={1250} y={330} a={(t - L21.start) * (t > WHOLE_T && t < L22.start ? 700 : 40)} />}
      children={
        <g>
          <Stool x={STOOL_X} y={985} />
        </g>
      }
      front={
        <g>
          <Actors list={cast} t={t} />
          <Swirl t={t} on={hold(t, L22.start - 0.3, L22.start + 0.2, DAD.start - 0.6, DAD.start - 0.4)} />
          <DrainXray t={t} on={hold(t, ALLWAY - 0.1, ALLWAY + 0.3, DAD.start - 0.65, DAD.start - 0.6)} />
          <Word x={1220} y={470} s={hold(t, SHHH - 0.05, SHHH + 0.25, L22.start, L22.start + 0.3) * 0.62} text="SHHHHHHH!" color="#5fd0ff" size={100} rot={-6} t={t} />
          {GURGLES.map((g, i) => (
            <Word key={i} x={[1150, 860, 1120][i]} y={[600, 560, 760][i]} s={hold(t, g, g + 0.2, DAD.start - 0.8, DAD.start - 0.6) * (0.36 + i * 0.07)} text="gurgle" color={["#38b6ff", "#5fd0ff", "#1f86e0"][i]} size={90} rot={[-10, 8, -4][i]} t={t} />
          ))}
          <NameTag x={430} y={985 - 648 * 0.95 - 70} s={hold(t, DAD.start, DAD.start + 0.35, L25.start - 0.2, L25.start + 0.1) * 0.8} name="Dad" color="#f23f43" textColor="#ffffff" subColor="#3f7fe8" />
          {/* "hundreds of times" */}
          {BUBBLE_AT.map(([x, y], i) => (
            <MiniBubble key={i} x={x} y={y} s={hold(t, HUNDREDS - 0.1 + i * 0.17, HUNDREDS + 0.15 + i * 0.17, BUT - 0.3, BUT) * 0.5} text={"Turn off\nthe tap!"} size={34} color={["#ffe14d", "#9fe0ff", "#ffc2e2", "#b8f5a8"][i % 4]} textColor="#1f86e0" rot={(i % 3) * 6 - 6} t={t} />
          ))}
          <Word x={1290} y={260} s={hold(t, HUNDREDS - 0.2, HUNDREDS + 0.1, BUT - 0.3, BUT) * 0.75} text={`${count} times!`} color="#ffb21f" size={84} rot={-5} t={t} />
          {[0, 1, 2].map((i) => (
            <MiniBubble key={`w${i}`} x={[1150, 1330, 1180][i]} y={[420, 560, 680][i]} s={hold(t, IWILL2 - 0.1 + i * 0.15, IWILL2 + 0.15 + i * 0.15, BUT - 0.2, BUT + 0.1) * 0.55} text="I will!" size={44} color="#ffe14d" textColor="#ff8a1f" rot={(i - 1) * 7} t={t} />
          ))}
          {/* …but he forgets: his head is full of other things */}
          <Thought x={1260} y={300} s={forgetS} w={300} h={210} tx={STOOL_X + 120} ty={STAND_Y - 470} t={t}>
            <circle cx={-60} cy={10} r={44} fill="#ffffff" {...ol("#ffffff")} />
            <path d="M-60 -34 L-46 -6 L-74 -6Z M-104 10 L-76 0 L-80 24Z M-16 10 L-44 0 L-40 24Z" fill="#3a2232" />
            <g transform={`translate(70 0) rotate(${Math.sin(t * 3) * 10})`}>
              <path d="M0 -60 L40 0 L0 60 L-40 0Z" fill="#ff5fa2" {...ol("#ff5fa2")} />
              <path d="M0 60 Q20 90 -10 120" stroke="#3a2232" strokeWidth={4} fill="none" />
            </g>
          </Thought>
          <MusicNotes x={STOOL_X + 80} y={STAND_Y - 420} t={t} on={sideways && t < L26.start ? 1 : 0} dir={1} s={0.9} />
          <Word x={1250} y={520} s={hold(t, FORGOT, FORGOT + 0.2, L26.start - 0.2, L26.start + 0.1) * 0.5} text="...forgot!" color="#ff6f91" size={90} rot={6} t={t} />
          {/* the question: Max and Emma look at you */}
          <Word x={1300} y={300} s={hold(t, L26.start + 0.3, L26.start + 0.6, FIND - 0.3, FIND) * 0.75} text="?" color="#ff5fa2" size={150} rot={8} t={t} />
          <DropFall x={TAP.spout[0]} y0={TAP.spout[1] - 4} y1={TAP.basin} t={t} t0={LAST - 0.25} t1={LAST + 0.15} hang={0.7} s={0.9} face />
          <Sparkles x={TAP.spout[0]} y={TAP.spout[1] + 30} t={t} r={90} n={6} on={hold(t, LAST - 0.6, LAST - 0.3, END - 0.4, END)} />
          <Word x={TAP.spout[0] + 200} y={TAP.spout[1] - 90} s={hold(t, MATTERS, MATTERS + 0.25, END - 0.4, END) * 0.45} text="Every drop!" color="#38b6ff" size={90} rot={-6} t={t} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- the scene: one shot after another
export const S2Sunnyville: React.FC<SceneProps> = ({ t }) => {
  if (t < L10.start - 0.1) return <TownShot t={t} />;
  if (t < L12.start - 0.1) return <YardShot t={t} />;
  if (t < MOM1.start - 0.5) return <ShowerShot t={t} />;
  // the door exchange: cut on every line (outside: Mom · inside: Emma)
  if (t < YES.start - 0.15) return <HallShot t={t} />;
  if (t < WHY.start - 0.15) return <ShowerShot t={t} />;
  if (t < THINK.start - 0.15) return <HallShot t={t} />;
  if (t < ABOUT.start - 0.15) return <ShowerShot t={t} />;
  if (t < DUNNO.start - 0.15) return <HallShot t={t} />;
  if (t < L21.start - 0.1) return <ShowerShot t={t} />;
  return <BrushShot t={t} />;
};
