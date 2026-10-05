import React from "react";
import { important } from "../../GoldenGoose/hide";
import { CLIMB_Y, LAST_DROP, Mountain, SUMMIT, Summit } from "../kingdom";
import { Tap } from "../places";
import { Burst, Hearts, Hose, NameTag, Shower, Sparkles, Splash, Thought, WaterDrop, Word } from "../props";
import { c, Cue, v } from "../cues";
import { Actor, Actors, Cam, Opts, camAt, drift, stage, walker } from "../stage";
import { FONT, Pt, backOut, bump, clamp01, ease, hold, mix, ol, pop, ramp, track } from "../theme";
import { L, Name, S, W, WE } from "../timing";
import { SceneProps } from "./types";

// 14. The Last Drop — the windy climb ("higher, higher, higher"), the dry crystal waterfall, the one glowing Last Drop,
// BOOM: the Waste Monster rises (silly, leaky buckets), brave Emma asks why ("because everyone else did"), Max remembers
// his own habits, "We can change!", the shouted list (Families! Schools! Friends! Neighbours!), the Last Drop glows brighter
// and brighter, the buckets pop off, the monster shrinks into a tiny purple drop: "I think I like this better!"
const T0 = S(14).start;
const CLIMB_L = L(268, "NARRATOR");
const TOP = L(269, "NARRATOR");
const SUMMIT_AT = TOP.start - 0.1;
const ONE = L(270, "NARRATOR");
const WHISPER = L(271, "WALLY");
const REACH = L(272, "NARRATOR");
const SHOOK = W(272, "ground");
const BOOM = W(272, "Boom");
const RISE = L(273, "NARRATOR");
const NAME_AT = W(273, "Waste");
const HANDS = W(273, "enormous");
const MOVED = W(273, "moved");
const HAHA = L(274, "WASTE MONSTER");
const WHO = L(275, "MAX");
const IAM = L(276, "WASTE MONSTER");
const STEP = L(277, "NARRATOR");
const SCARED = W(277, "scared");
const BRAVE = W(277, "brave");
const WHY = L(278, "EMMA");
const STOPPED = W(279, "stopped");
const CONFUSED = W(279, "confused");
const DUNNO = L(280, "WASTE MONSTER");
const THENWHY = L(281, "EMMA");
const EVERYONE = L(282, "WASTE MONSTER");
const BECAUSE = W(282, "because");
const REMEMBER = L(283, "NARRATOR");
const HABIT = [W(283, "leaving"), W(283, "playing"), W(283, "taking")];
const LOOKED = W(283, "looked");
const CHANGE = L(284, "MAX");
const HOW = L(285, "WASTE MONSTER");
const TURNED = L(286, "NARRATOR");
const BREATH = W(286, "breath");
const LIST = [L(287, "MAX"), L(288, "EMMA"), L(289, "WALLY"), L(290, "MAX"), L(291, "EMMA")];
const GLOW = L(292, "NARRATOR");
const GLOW_AT = W(292, "glow");
const BRIGHTER = [W(292, "brighter", 0), W(292, "brighter", 1)];
const POPS = [W(293, "Pop"), W(293, "pop", 0), W(293, "pop", 1)];
const SMALLER = [W(293, "smaller", 0), W(293, "smaller", 1), W(293, "smaller", 2)];
const SWAP = W(293, "giant");
const PURPLE = L(294, "NARRATOR");
const HAPPENED = L(295, "TINY DROP");
const STOPPED_WASTING = L(296, "WALLY");
const BETTER = L(297, "TINY DROP");

// ---------------------------------------------------------------- the climb
const CLIMB_KS = 0.68;
const climbX = (t: number) => track(t, [
  [T0 - 0.2, -120],
  [SUMMIT_AT, 1330],
]);
const ClimbShot: React.FC<SceneProps> = ({ t }) => {
  const gx = climbX(t);
  const wind = track(t, [
    [T0, 0.35],
    [W(268, "wind"), 0.4],
    [W(268, "stronger") + 0.3, 1],
  ]);
  const cam = drift({ x: gx + 120, y: CLIMB_Y(gx) - 200, z: track(t, [[T0, 1.25], [W(268, "higher", 2), 1.1], [SUMMIT_AT, 1.05]]) }, t, 1.2);
  const lean = 3 + wind * 7;
  const mk = (off: number) => walker(t, [
    [T0 - 0.2, -120 + off],
    [SUMMIT_AT, 1330 + off],
  ], 30);
  const m = mk(0);
  const e = mk(-170);
  const wx = gx + 230;
  const list: [Name, number, number, Opts][] = [
    ["MAX", m.x, CLIMB_Y(m.x), { s: CLIMB_KS, walk: m.walk, phase: m.phase, lean, lookAt: [1, -0.4], slant: wind > 0.7 ? -0.4 : undefined, armL: 30, elbowL: 30 }],
    ["EMMA", e.x, CLIMB_Y(e.x), { s: CLIMB_KS, walk: e.walk, phase: e.phase + 1, lean, lookAt: [1, -0.3], armR: wind > 0.7 ? 160 : undefined, elbowR: wind > 0.7 ? 120 : undefined, slant: wind > 0.7 ? 0.3 : undefined }],
    ["WALLY", wx, CLIMB_Y(wx) - 110 + Math.sin(t * 2.5) * 10, { s: 0.75, face: wind > 0.7 && Math.sin(t * 1.3) > 0.4 ? -1 : 1, lean: lean + Math.sin(t * 6) * 4 * wind, squash: Math.sin(t * 7) * 0.1 * wind }],
  ];
  const cast = stage(t, list);
  const hw = (i: number) => {
    const at = W(268, "higher", i);
    const x = climbX(at) - 160 + i * 40;
    const k = hold(t, at - 0.05, at + 0.25, at + 1.0, at + 1.3);
    return <Word key={i} x={x} y={CLIMB_Y(x) - 430 - i * 30} s={k} text="HIGHER!" size={70 + i * 16} color={["#ffd23f", "#ff8a1f", "#ff5c8a"][i]} rot={-6 + i * 4} t={t} />;
  };
  return (
    <Mountain
      t={t}
      cam={cam}
      wind={wind}
      children={<Actors list={cast} t={t} />}
      front={
        <g>
          {[0, 1, 2].map(hw)}
          <Word x={climbX(W(268, "swirled")) + 380} y={CLIMB_Y(climbX(W(268, "swirled"))) - 420} s={hold(t, W(268, "swirled"), W(268, "swirled") + 0.3, CLIMB_L.end, CLIMB_L.end + 0.3)} text="WHOOOSH!" size={80} color="#e6f8ff" rot={-8} t={t} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- the Last Drop (pure, precious light with a gentle sleepy smile)
const LastDropArt: React.FC<{ readonly t: number; readonly glow: number; readonly x: number; readonly y: number }> = ({ t, glow, x, y }) => {
  const bob = Math.sin(t * 1.8) * 9;
  const g = glow;
  const rays = ramp(g, 0.9, 1.6);
  return (
    <g transform={`translate(${x} ${y + bob})`}>
      <defs>
        <radialGradient id="s14Halo">
          <stop offset="0" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="0.35" stopColor="#bff4ff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#38b6ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {rays > 0.01 && (
        <g transform={`rotate(${t * 20})`} opacity={rays}>
          {Array.from({ length: 14 }, (_, k) => (
            <path key={k} transform={`rotate(${k * (360 / 14)})`} d={`M-14 -70 L0 ${-180 - g * 140} L14 -70Z`} fill="#e6f8ff" opacity={0.6} />
          ))}
        </g>
      )}
      <circle r={(70 + Math.sin(t * 3) * 6) * (0.8 + g * 0.9)} fill="url(#s14Halo)" opacity={0.55 + 0.4 * clamp01(g)} />
      <WaterDrop y={10} r={26 + clamp01(g - 1) * 4} color="#6fd8ff" face open={0.15} />
      <Sparkles x={0} y={0} t={t} r={70 + g * 50} n={5 + Math.round(g * 4)} color="#ffffff" />
    </g>
  );
};
const LastDropView = important(LastDropArt);

// ---------------------------------------------------------------- little pictures for the thought clouds and the shouted list
const Person: React.FC<{ readonly x: number; readonly y: number; readonly c: string; readonly t: number; readonly s?: number; readonly away?: boolean }> = ({ x, y, c: col, t, s = 1, away }) => {
  const sw = Math.sin(t * 8 + x) * (away ? 12 : 0);
  return (
    <g transform={`translate(${x} ${y - Math.abs(Math.sin(t * 8 + x)) * (away ? 3 : 0)}) scale(${s})`}>
      <path d={`M-5 -6 L${-6 - sw * 0.4} 16 M5 -6 L${6 + sw * 0.4} 16`} stroke="#3a2a5a" strokeWidth={5} strokeLinecap="round" />
      <rect x={-11} y={-36} width={22} height={32} rx={9} fill={col} {...ol(col)} />
      <circle cx={0} cy={-48} r={12} fill="#e9ad84" {...ol("#e9ad84")} />
      <path d="M-12 -52 Q0 -64 12 -52" stroke="#4a2a1c" strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );
};
const MiniSink: React.FC<{ readonly x: number; readonly y: number; readonly t: number }> = ({ x, y, t }) => (
  <g>
    <Tap x={x - 30} y={y - 60} t={t} s={0.7} flow={1} fallTo={y} />
    <path d={`M${x - 40} ${y} L${x + 50} ${y} Q${x + 46} ${y + 26} ${x + 5} ${y + 28} Q${x - 36} ${y + 26} ${x - 40} ${y}Z`} fill="#ffffff" {...ol("#ffffff")} />
  </g>
);
const Panel: React.FC<{ readonly x: number; readonly k: number; readonly bg: string; readonly children: React.ReactNode }> = ({ x, k, bg, children }) =>
  k <= 0.01 ? null : (
    <g transform={`translate(${x} 0) scale(${k})`}>
      <rect x={-92} y={-78} width={184} height={150} rx={22} fill={bg} {...ol(bg)} />
      <clipPath id={`s14p${x}`}>
        <rect x={-92} y={-78} width={184} height={150} rx={22} />
      </clipPath>
      <g clipPath={`url(#s14p${x})`}>{children}</g>
    </g>
  );

type Icon = "families" | "schools" | "friends" | "neighbours";
const IconArt: React.FC<{ readonly k: Icon; readonly t: number }> = ({ k, t }) => {
  if (k === "families")
    return (
      <g>
        <Person x={-22} y={26} c="#16c2b4" t={t} s={0.95} />
        <Person x={22} y={26} c="#f23f43" t={t} s={1} />
        <Person x={0} y={34} c="#ffd23f" t={t} s={0.6} />
      </g>
    );
  if (k === "schools")
    return (
      <g>
        <path d="M-34 34 L-34 -6 L0 -30 L34 -6 L34 34Z" fill="#ff6f7f" {...ol("#ff6f7f")} />
        <rect x={-10} y={10} width={20} height={24} fill="#ffd23f" {...ol("#ffd23f")} />
        <path d="M0 -30 L0 -50" stroke="#8a5ff0" strokeWidth={4} />
        <path d={`M0 -50 L${18 + Math.sin(t * 6) * 3} -44 L0 -38Z`} fill="#38b6ff" {...ol("#38b6ff")} />
      </g>
    );
  if (k === "friends")
    return (
      <g>
        <Person x={-18} y={30} c="#ff8a1f" t={t} />
        <Person x={18} y={30} c="#a05cff" t={t} />
        <path d="M-8 -14 Q0 -6 8 -14" stroke="#e9ad84" strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
    );
  return (
    <g>
      {[-22, 22].map((x, i) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <rect x={-18} y={-4} width={36} height={36} fill={i ? "#7cf2b6" : "#ffc8ea"} {...ol(i ? "#7cf2b6" : "#ffc8ea")} />
          <path d="M-24 -2 L0 -26 L24 -2Z" fill={i ? "#3fa8ff" : "#ff4d5e"} {...ol(i ? "#3fa8ff" : "#ff4d5e")} />
          <rect x={-6} y={14} width={12} height={18} fill="#e3a35f" />
        </g>
      ))}
    </g>
  );
};
const ShoutPillArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly text: string; readonly icon: Icon; readonly color: string; readonly t: number; readonly rot?: number }> = ({ x, y, s, text, icon, color, t, rot = 0 }) => {
  if (s <= 0.01) return null;
  const w = text.length * 34 + 130;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot + Math.sin(t * 3 + x) * 2}) scale(${s})`}>
      <rect x={-w / 2} y={-50} width={w} height={100} rx={50} fill={color} {...ol(color, 3)} />
      <circle cx={-w / 2 + 52} cy={0} r={40} fill="#ffffff" {...ol("#ffffff")} />
      <g transform={`translate(${-w / 2 + 52} 0) scale(0.95)`}>
        <IconArt k={icon} t={t} />
      </g>
      <text x={44} y={20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} fill="#ffffff" stroke={color} strokeWidth={0} paintOrder="stroke">
        {text}
      </text>
    </g>
  );
};
const ShoutPill = important(ShoutPillArt);

// ---------------------------------------------------------------- summit layout
const FEET = SUMMIT.feet;
const KS = 0.82;
const WS = 0.9;
const MS = 0.55;
const MON_X = 1430;
const MON_Y = 980;
const TINY_S = 0.8;
const DROP_POS: Pt = [LAST_DROP[0], LAST_DROP[1] + 20];
const WIDE: Cam = { x: 960, y: 525, z: 1.08 };

const CAM: [number, Cam][] = [
  [SUMMIT_AT, { x: 640, y: 640, z: 1.3 }],
  [W(269, "top") + 0.4, { x: 640, y: 640, z: 1.3 }],
  [W(269, "stood") + 0.4, WIDE],
  [W(269, "almost") - 0.3, WIDE],
  [W(269, "almost") + 0.5, { x: 960, y: 270, z: 1.9 }],
  [ONE.start + 0.2, { x: 960, y: 270, z: 1.9 }],
  [W(270, "drop") + 0.3, { x: 990, y: 480, z: 2.8 }],
  [WHISPER.start - 0.2, { x: 990, y: 480, z: 2.8 }],
  [WHISPER.start + 0.5, { x: 640, y: 600, z: 1.3 }],
  [REACH.start + 0.2, { x: 640, y: 600, z: 1.3 }],
  [W(272, "toward"), { x: 800, y: 600, z: 1.3 }],
  [BOOM - 0.1, { x: 800, y: 600, z: 1.3 }],
  [BOOM + 0.6, WIDE],
  [HANDS - 0.4, WIDE],
  [HANDS + 0.4, { x: 1340, y: 600, z: 1.3 }],
  [HAHA.start - 0.1, { x: 1340, y: 600, z: 1.3 }],
  [HAHA.start - 0.1, WIDE],
  [STEP.start + 0.3, WIDE],
  [W(277, "forward") + 0.5, { x: 1000, y: 560, z: 1.15 }],
  [WHY.start - 0.2, { x: 1000, y: 560, z: 1.15 }],
  [WHY.start + 0.4, { x: 1100, y: 600, z: 1.2 }],
  [STOPPED - 0.2, { x: 1100, y: 600, z: 1.2 }],
  [CONFUSED, { x: 1300, y: 620, z: 1.35 }],
  [EVERYONE.start + 0.3, { x: 1300, y: 620, z: 1.35 }],
  [BECAUSE - 0.2, { x: 1000, y: 540, z: 1.1 }],
  [REMEMBER.start, { x: 1000, y: 540, z: 1.1 }],
  [W(283, "remembered"), { x: 860, y: 520, z: 1.1 }],
  [CHANGE.start, { x: 860, y: 520, z: 1.1 }],
  [HOW.start + 0.2, { x: 1000, y: 540, z: 1.08 }],
  [TURNED.start + 1, { x: 900, y: 560, z: 1.12 }],
  [LIST[0].start - 0.4, { x: 900, y: 560, z: 1.12 }],
  [LIST[0].start + 0.4, { x: 900, y: 450, z: 0.92 }],
  [GLOW.start + 1, { x: 900, y: 450, z: 0.92 }],
  [GLOW_AT + 0.6, { x: 960, y: 600, z: 1.25 }],
  [W(293, "buckets") - 0.2, { x: 960, y: 600, z: 1.25 }],
  [W(293, "buckets") + 0.6, { x: 1340, y: 610, z: 1.3 }],
  [SMALLER[0] - 0.4, { x: 1340, y: 610, z: 1.3 }],
  [SMALLER[2] + 0.3, { x: 1500, y: 760, z: 1.7 }],
  [PURPLE.end, { x: 1480, y: 780, z: 1.8 }],
  [HAPPENED.start - 0.3, { x: 1180, y: 700, z: 1.35 }],
];

// bump amplitude of a camera shake
const shakeAmp = (t: number, at: number, dur: number, a: number) => (t < at || t > at + dur ? 0 : (1 - (t - at) / dur) * a);

export const S14LastDrop: React.FC<SceneProps> = ({ t }) => {
  if (t < SUMMIT_AT) return <ClimbShot t={t} />;
  const cam = drift(camAt(t, CAM), t, 0.8);
  const rumble =
    shakeAmp(t, SHOOK, 1.4, 12) + shakeAmp(t, BOOM, 1.2, 24) + shakeAmp(t, NAME_AT - 0.2, 0.6, 10) + (t > MOVED && t < RISE.end ? Math.abs(Math.sin((t - MOVED) * 4)) ** 8 * 6 : 0);

  // ---- the Last Drop's glow
  const glow =
    0.45 +
    ramp(t, W(270, "glowing"), W(270, "softly") + 0.4) * 0.25 +
    LIST.reduce((s, l) => s + ramp(t, l.start, l.start + 0.3) * 0.06, 0) +
    ramp(t, GLOW_AT - 0.2, GLOW_AT + 0.5) * 0.3 +
    ramp(t, W(292, "Bright"), W(292, "blue") + 0.3) * 0.2 +
    ramp(t, BRIGHTER[0], BRIGHTER[0] + 0.4) * 0.25 +
    ramp(t, BRIGHTER[1], BRIGHTER[1] + 0.5) * 0.3;
  const shine = hold(t, GLOW_AT, BRIGHTER[1] + 0.6, W(293, "buckets"), W(293, "disappear") + 0.6);

  // ---- the kids and Wally
  const mxKeys: [number, number][] = [
    [SUMMIT_AT, -180],
    [W(269, "top") + 0.4, 520],
    [W(272, "reached") - 0.2, 520],
    [W(272, "touch"), 790],
    [SHOOK + 0.2, 790],
    [SHOOK + 0.9, 520],
    [PURPLE.start, 520],
    [PURPLE.end, 880],
  ];
  const mx = walker(t, mxKeys);
  const ex = walker(t, [
    [SUMMIT_AT, -360],
    [W(269, "top") + 0.6, 330],
    [W(277, "stepped") - 0.1, 330],
    [W(277, "forward") + 0.7, 760],
    [PURPLE.start + 0.3, 760],
    [PURPLE.end + 0.3, 1070],
  ]);
  const wally: Pt = [
    track(t, [
      [SUMMIT_AT, -260],
      [W(269, "top") + 0.6, 250],
      [HAPPENED.start - 0.4, 250],
      [STOPPED_WASTING.start, 1240],
    ]),
    track(t, [
      [SUMMIT_AT, 760],
      [HAPPENED.start - 0.4, 760],
      [STOPPED_WASTING.start, 860],
    ]),
  ];
  const monsterUp = ease(ramp(t, RISE.start + 0.1, NAME_AT - 0.1));
  const monsterOn = t > RISE.start;
  const shadowK = 1 - ramp(t, NAME_AT - 0.5, NAME_AT + 0.1);
  const ms =
    MS *
    track(t, [
      [SMALLER[0] - 0.3, 1],
      [WE(293, "smaller", 0), 0.7],
      [WE(293, "smaller", 1), 0.45],
      [WE(293, "smaller", 2), 0.24],
      [SWAP, 0.13],
    ]);
  const swapK = ramp(t, SWAP - 0.05, SWAP + 0.3);
  const buckets = 1 - ramp(t, POPS[0] - 0.2, POPS[2] + 0.35);
  const lookDrop = { at: DROP_POS };
  const lookMon = { at: [MON_X, MON_Y - 520 * MS] as Pt };
  const lookTiny = { at: [MON_X, MON_Y - 60] as Pt };

  const upLook = t < W(269, "almost") + 0.2 && t > W(269, "stood") - 0.2 ? { at: [960, 150] as Pt } : undefined;
  const dropPhase = t > ONE.start && t < SHOOK;
  const monPhase = t > SHOOK && t < SWAP + 0.2;
  const tinyPhase = t > SWAP + 0.2;
  const glowPhase = t > GLOW.start && t < W(293, "buckets");
  const remembering = hold(t, W(283, "remembered") - 0.2, W(283, "remembered") + 0.3, LOOKED - 0.2, LOOKED + 0.2);
  const shoutPose = (who: Name) => LIST.some((l) => l.speaker === who && t > l.start - 0.1 && t < l.end + 0.15);
  const cupped = t > W(286, "shouted") - 0.2 && t < LIST[0].end + 0.1;
  const breath = bump(t, BREATH - 0.4, BREATH + 0.5);
  const scared = hold(t, SCARED - 0.3, SCARED + 0.1, BRAVE - 0.2, BRAVE + 0.1);
  const brave = t > BRAVE - 0.1 && t < WHY.end + 0.5;
  const kidsLook = (): Opts["lookAt"] =>
    upLook ??
    (t > HABIT[0] - 0.8 && t < LOOKED ? { at: [560, 200] as Pt } : undefined) ??
    (dropPhase || glowPhase ? lookDrop : undefined) ??
    (tinyPhase && t < HAPPENED.start ? lookTiny : undefined) ??
    (monPhase && monsterOn && t > RISE.start && t < STEP.start ? lookMon : undefined);
  const happyEnd = t > BETTER.start;

  const list: [Name, number, number, Opts][] = [
    [
      "MAX",
      mx.x,
      FEET,
      {
        s: KS,
        face: t > SHOOK && t < SHOOK + 1 ? 1 : mx.face,
        walk: mx.walk,
        phase: mx.phase,
        lookAt: kidsLook() ?? (t > LOOKED && t < CHANGE.end ? "EMMA" : cupped ? "cam" : undefined),
        armR: t > W(272, "reached") && t < SHOOK + 0.1 ? 140 : cupped || shoutPose("MAX") ? 110 : remembering > 0 ? mix(10, 160, remembering) : undefined,
        elbowR: t > W(272, "reached") && t < SHOOK + 0.1 ? 10 : cupped ? 130 : remembering > 0 ? mix(8, 115, remembering) : undefined,
        armL: cupped ? 110 : shoutPose("MAX") ? 150 : undefined,
        elbowL: cupped ? 130 : shoutPose("MAX") ? 10 : undefined,
        lean: t > W(272, "reached") && t < SHOOK ? 7 : 0,
        wide: (t > SHOOK && t < HAHA.end + 0.5) || glowPhase ? 0.8 : dropPhase ? 0.5 : upLook ? 0.5 : undefined,
        expr: t > SHOOK && t < BOOM + 1 ? "o" : remembering > 0.3 ? "worried" : undefined,
        slant: t > W(269, "almost") && t < ONE.start ? 0.5 : remembering > 0.3 ? 0.5 : undefined,
        blush: remembering * 0.6,
        brow: t > CHANGE.start - 0.1 && t < HOW.start ? 0.5 : undefined,
        hop: breath * 10 + (t > BOOM && t < BOOM + 0.4 ? bump(t, BOOM, BOOM + 0.4) * 50 : 0) + (happyEnd ? Math.abs(Math.sin(t * 6)) * 20 : 0),
        crouch: breath * 0.15 + (tinyPhase && t > PURPLE.end ? 0.2 : 0),
        happy: happyEnd ? true : undefined,
      },
    ],
    [
      "EMMA",
      ex.x,
      FEET + 10,
      {
        s: KS,
        face: ex.face,
        walk: ex.walk,
        phase: ex.phase,
        lookAt: kidsLook() ?? (brave || (t > STEP.start && t < EVERYONE.end) ? lookMon : undefined),
        slant: scared > 0 ? 0.8 * scared : brave ? -0.7 : t > SHOOK && t < STEP.start ? 0.6 : undefined,
        tilt: scared > 0 ? Math.sin(t * 40) * 2.5 * scared : undefined,
        wide: (t > SHOOK && t < HAHA.end + 0.5) || glowPhase ? 0.8 : dropPhase ? 0.5 : upLook ? 0.5 : scared > 0.3 ? 0.6 : undefined,
        expr: t > SHOOK && t < BOOM + 1 ? "o" : scared > 0.4 ? "worried" : undefined,
        armL: shoutPose("EMMA") ? 150 : brave && t < WHY.start ? -15 : undefined,
        elbowL: shoutPose("EMMA") ? 10 : brave && t < WHY.start ? 120 : undefined,
        armR: shoutPose("EMMA") ? 150 : brave && t < WHY.start ? -15 : undefined,
        elbowR: shoutPose("EMMA") ? 10 : brave && t < WHY.start ? 120 : undefined,
        hop: (t > BOOM && t < BOOM + 0.4 ? bump(t, BOOM, BOOM + 0.4) * 40 : 0) + (happyEnd ? Math.abs(Math.sin(t * 6 + 1)) * 20 : 0),
        happy: happyEnd ? true : undefined,
      },
    ],
    [
      "WALLY",
      wally[0],
      wally[1],
      {
        s: WS,
        face: t > HAPPENED.start - 0.4 && t < STOPPED_WASTING.start ? 1 : t > STOPPED_WASTING.start ? -1 : 1,
        lookAt: tinyPhase && t > HAPPENED.start ? "TINY DROP" : kidsLook() ?? (dropPhase ? lookDrop : undefined),
        wide: t > SHOOK && t < HAHA.end + 0.5 ? 1 : undefined,
        armR: shoutPose("WALLY") ? 150 : undefined,
        armL: shoutPose("WALLY") ? 150 : undefined,
        glow: glowPhase ? 0.4 : undefined,
        hop: happyEnd ? Math.abs(Math.sin(t * 5)) * 16 : 0,
      },
    ],
  ];
  const monsterList: [Name, number, number, Opts][] = [];
  if (monsterOn && swapK < 1) {
    const laughing = t > HAHA.start && t < HAHA.end + 0.2;
    const handsUp = hold(t, HANDS - 0.2, HANDS + 0.3, HAHA.start - 0.3, HAHA.start) + hold(t, IAM.start, IAM.start + 0.3, IAM.end + 0.2, IAM.end + 0.6);
    const confused = t > STOPPED && t < BECAUSE + 2;
    const scratch = hold(t, CONFUSED - 0.2, CONFUSED + 0.3, DUNNO.start, DUNNO.start + 0.3);
    const shrug = hold(t, DUNNO.start, DUNNO.start + 0.3, THENWHY.end, THENWHY.end + 0.3) + hold(t, HOW.start, HOW.start + 0.3, HOW.end, HOW.end + 0.4);
    const recoil = LIST.reduce((s, l) => s + bump(t, l.start, l.start + 0.5), 0);
    const moving = t > MOVED - 0.4 && t < RISE.end + 0.2;
    const dazzled = t > GLOW_AT && t < SWAP;
    monsterList.push([
      "WASTE MONSTER",
      MON_X,
      MON_Y + (1 - monsterUp) * 900,
      {
        s: ms,
        face: -1,
        buckets,
        walk: moving ? 0.6 : 0,
        phase: t * 5,
        lean: moving ? Math.sin(t * 2.5) * 5 : t > HOW.start && t < HOW.end + 0.3 ? 8 : -recoil * 6,
        armL: handsUp > 0 ? mix(10, 158, clamp01(handsUp)) + Math.sin(t * 6) * 6 : laughing ? -25 : shrug > 0 ? mix(10, 70, shrug) : undefined,
        elbowL: handsUp > 0 ? mix(8, 30, clamp01(handsUp)) : laughing ? 60 : shrug > 0 ? mix(8, 70, shrug) : undefined,
        armR: handsUp > 0 ? mix(10, 158, clamp01(handsUp)) + Math.sin(t * 6 + 1) * 6 : laughing ? -25 : scratch > 0 ? mix(10, 165, scratch) : shrug > 0 ? mix(10, 70, shrug) : undefined,
        elbowR: handsUp > 0 ? mix(8, 30, clamp01(handsUp)) : laughing ? 60 : scratch > 0 ? mix(8, 110, scratch) : shrug > 0 ? mix(8, 70, shrug) : undefined,
        tilt: confused ? 10 + Math.sin(t * 1.5) * 3 : laughing ? Math.sin(t * 14) * 6 : undefined,
        brow: confused ? 0.7 : undefined,
        slant: confused ? 0.6 : undefined,
        expr: t > BECAUSE && t < REMEMBER.start + 2 ? "worried" : dazzled ? "o" : confused && !(t > DUNNO.start && t < EVERYONE.end) ? "flat" : undefined,
        droop: t > BECAUSE && t < REMEMBER.end ? 0.4 : 0,
        blush: t > BECAUSE && t < CHANGE.end ? 0.6 : 0,
        wide: recoil > 0.2 || dazzled ? 0.8 : undefined,
        happy: laughing && Math.sin(t * 14) > 0 ? true : undefined,
        hop: laughing ? Math.abs(Math.sin(t * 14)) * 14 : 0,
        lookAt: dazzled ? lookDrop : t > HAHA.start && t < HAHA.end ? "cam" : t > POPS[0] - 0.3 && t < SWAP ? { at: [MON_X + 100, MON_Y - 200] as Pt } : undefined,
        glow: dazzled ? 0.5 : 0,
        still: false,
      },
    ]);
  }
  const tinyList: [Name, number, number, Opts][] =
    swapK > 0
      ? [
          [
            "TINY DROP",
            MON_X,
            MON_Y,
            {
              s: TINY_S * mix(0.6, 1, backOut(swapK)),
              face: -1,
              lookAt: t > HAPPENED.start && t < HAPPENED.end + 0.2 ? { at: [MON_X, MON_Y + 40] as Pt } : t > STOPPED_WASTING.start ? "WALLY" : "cam",
              wide: t > SWAP && t < HAPPENED.end + 0.3 ? 0.7 : undefined,
              happy: t > BETTER.start + 0.3 ? true : undefined,
              hop: t > BETTER.start ? Math.abs(Math.sin(t * 6)) * 24 : 0,
              armL: t > HAPPENED.start && t < HAPPENED.end + 0.3 ? 90 : t > BETTER.start ? 150 : undefined,
              armR: t > HAPPENED.start && t < HAPPENED.end + 0.3 ? 90 : t > BETTER.start ? 150 : undefined,
              blush: t > BETTER.start ? 0.6 : undefined,
            },
          ],
        ]
      : [];
  const cast = stage(t, [...list, ...monsterList, ...tinyList]);
  const isMon = (a: Actor) => a.name === "WASTE MONSTER";
  const isTiny = (a: Actor) => a.name === "TINY DROP";
  const isKid = (a: Actor) => !isMon(a) && !isTiny(a);
  const headY = MON_Y - 1250 * MS;

  return (
    <Summit
      t={t}
      cam={cam}
      flow={0}
      rumble={rumble}
      behind={
        <g>
          <defs>
            <filter id="s14Shadow">
              <feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.18  0 0 0 0 0.42  0 0 0 1 0" />
            </filter>
          </defs>
          {/* the giant shadow spreading on the ground before he rises */}
          <ellipse cx={MON_X} cy={MON_Y + 4} rx={300 * ramp(t, RISE.start - 0.2, W(273, "shadow") + 0.4)} ry={50 * ramp(t, RISE.start - 0.2, W(273, "shadow") + 0.4)} fill="#4a3a7a" opacity={0.35 * (monsterOn ? 1 - swapK : 0)} />
        </g>
      }
      children={
        <g>
          <LastDropView t={t} glow={glow} x={DROP_POS[0]} y={DROP_POS[1]} />
          {monsterOn && swapK < 1 && (
            <g opacity={1 - swapK}>
              <Actors list={cast} t={t} only={isMon} />
              {shadowK > 0.01 && (
                <g filter="url(#s14Shadow)" opacity={0.85 * shadowK}>
                  <Actors list={cast} t={t} only={isMon} />
                </g>
              )}
            </g>
          )}
          {/* water slopping from his buckets when he moves */}
          {[0, 1, 2].map((i) => (
            <Splash key={i} x={MON_X - 180 + i * 170} y={MON_Y} t={t} at={MOVED + i * 0.8} s={1.1} color="#9fe0ff" />
          ))}
          {swapK > 0 && (
            <g opacity={swapK}>
              <Actors list={cast} t={t} only={isTiny} />
            </g>
          )}
          <Actors list={cast} t={t} only={isKid} />
        </g>
      }
      front={
        <g>
          {/* the whole summit brightens in the Last Drop's light */}
          {shine > 0.01 && <circle cx={DROP_POS[0]} cy={DROP_POS[1]} r={1600} fill="#e6f8ff" opacity={0.22 * shine} />}
          {/* the dry waterfall */}
          <Word x={960} y={180} s={hold(t, W(269, "almost") + 0.2, W(269, "almost") + 0.5, ONE.start, ONE.start + 0.3) * 0.8} text="almost no water..." size={60} color="#9fe0ff" rot={-3} t={t} />
          <NameTag x={1180} y={400} s={hold(t, WHISPER.start, WHISPER.start + 0.4, REACH.start + 1, REACH.start + 1.4) * 0.72} name="The Last Drop" color="#bff4ff" />
          {/* BOOM */}
          <Word x={960} y={300} s={hold(t, BOOM, BOOM + 0.3, RISE.start + 0.3, RISE.start + 0.6)} text="BOOM!" size={170} color="#ff6f7f" rot={-6} t={t} />
          <Word x={420} y={330} s={hold(t, SHOOK + 0.1, SHOOK + 0.4, BOOM - 0.2, BOOM)} text="rumble..." size={64} color="#c9a8ff" rot={-5} t={t} />
          <NameTag x={1010} y={250} s={hold(t, NAME_AT, NAME_AT + 0.4, HANDS - 0.5, HANDS - 0.1) * 0.9} name="The Waste Monster" color="#c9a8ff" textColor="#5a3a9a" />
          <Word x={1060} y={340} s={hold(t, HAHA.start, HAHA.start + 0.25, HAHA.end + 0.2, HAHA.end + 0.5)} text="HA HA HA HA!" size={84} color="#c27bff" rot={-8} t={t} />
          <Word x={mx.x + 40} y={FEET - 490 * KS - 50} s={hold(t, WHO.start, WHO.start + 0.25, WHO.end + 0.2, WHO.end + 0.5)} text="?!" size={100} color="#ff8a1f" rot={8} t={t} />
          {/* confused */}
          {[0, 1, 2].map((i) => (
            <Word key={i} x={MON_X - 160 + i * 150} y={headY - 20 - (i % 2) * 50} s={hold(t, CONFUSED - 0.1 + i * 0.15, CONFUSED + 0.2 + i * 0.15, BECAUSE - 0.3, BECAUSE)} text="?" size={110} color={["#ffd23f", "#ff8a1f", "#38e0ff"][i]} rot={-12 + i * 12} t={t} />
          ))}
          {/* "because everyone else did" — people leaving taps running */}
          <Thought x={880} y={260} s={hold(t, BECAUSE - 0.2, BECAUSE + 0.2, REMEMBER.start + 0.6, REMEMBER.start + 1)} w={460} h={260} tx={MON_X - 230} ty={headY + 180} t={t}>
            {[-140, 0, 140].map((x, i) => (
              <g key={x}>
                <MiniSink x={x - 20} y={20} t={t} />
                <Person x={x + 40 + ((t * 30 + i * 20) % 30)} y={90} c={["#16c2b4", "#f23f43", "#ffd23f"][i]} t={t} s={0.8} away />
              </g>
            ))}
          </Thought>
          {/* Max remembers: tap running · playing with the hose · long showers */}
          <Thought x={560} y={235} s={hold(t, HABIT[0] - 0.7, HABIT[0] - 0.3, LOOKED - 0.2, LOOKED + 0.2)} w={680} h={270} tx={mx.x + 10} ty={FEET - 490 * KS - 20} t={t}>
            <Panel x={-200} k={pop(t, HABIT[0], 0.35)} bg="#c9f1ff">
              <MiniSink x={-5} y={30} t={t} />
              <Person x={55} y={60} c="#ff8a1f" t={t} s={0.8} away />
            </Panel>
            <Panel x={0} k={pop(t, HABIT[1], 0.35)} bg="#c8f7d6">
              <g transform="translate(-10 20)">
                <Hose x={0} y={0} s={0.42} t={t} spray={1} wiggle={1} len={300} />
              </g>
            </Panel>
            <Panel x={200} k={pop(t, HABIT[2], 0.35)} bg="#ffe2f3">
              <Shower x={0} y={-50} s={0.42} t={t} spray={1} len={200} />
              <g transform="translate(55 -10)">
                <circle r={26} fill="#ffffff" {...ol("#ff86cf", 3)} />
                <path d={`M0 0 L${Math.sin(t * 12) * 18} ${-Math.cos(t * 12) * 18}`} stroke="#5a3fc0" strokeWidth={4} strokeLinecap="round" />
              </g>
            </Panel>
          </Thought>
          <Word x={560} y={430} s={hold(t, CHANGE.start, CHANGE.start + 0.3, HOW.start + 0.4, HOW.start + 0.7) * 0.9} text="We can change!" size={64} color="#7cf2b6" rot={-4} t={t} />
          <Word x={MON_X - 330} y={headY + 60} s={hold(t, HOW.start, HOW.start + 0.25, HOW.end + 0.2, HOW.end + 0.5)} text="How?" size={84} color="#c9a8ff" rot={6} t={t} />
          {/* the shouted list */}
          <Word x={620} y={20} s={hold(t, LIST[0].start, LIST[0].start + 0.3, GLOW_AT - 0.4, GLOW_AT)} text="BY TEACHING EVERYONE!" size={74} color="#ffd23f" rot={-3} t={t} />
          {(
            [
              [190, 180, "FAMILIES!", "families", "#ff6fb1"],
              [650, 180, "SCHOOLS!", "schools", "#3fa8ff"],
              [190, 335, "FRIENDS!", "friends", "#ff8a1f"],
              [650, 335, "NEIGHBOURS!", "neighbours", "#36c27f"],
            ] as const
          ).map(([x, y, text, icon, col], i) => (
            <ShoutPill key={text} x={x} y={y} s={pop(t, LIST[i + 1].start, 0.4) * (1 - ease(ramp(t, GLOW_AT - 0.4, GLOW_AT))) * 0.85} text={text} icon={icon} color={col} t={t} rot={i % 2 ? 4 : -4} />
          ))}
          <Word x={DROP_POS[0] + 260} y={DROP_POS[1] - 140} s={hold(t, BRIGHTER[0], BRIGHTER[0] + 0.3, W(293, "buckets") - 0.3, W(293, "buckets"))} text="BRIGHTER!" size={80} color="#bff4ff" rot={6} t={t} />
          {/* pop, pop, pop */}
          {POPS.map((p, i) => (
            <Word key={i} x={[1180, 1700, 1330][i]} y={[380, 460, 250][i]} s={hold(t, p, p + 0.2, SMALLER[0] - 0.3, SMALLER[0])} text="POP!" size={90} color={["#ff5a5a", "#ffb02e", "#5ad46a"][i]} rot={[-10, 8, -4][i]} t={t} />
          ))}
          {/* smaller and smaller: a twinkle ring round him, then the sparkle burst of the swap */}
          <Sparkles x={MON_X} y={MON_Y - 1250 * ms * 0.5} t={t} r={700 * ms + 60} n={10} on={hold(t, SMALLER[0] - 0.4, SMALLER[0], SWAP + 0.2, SWAP + 0.6)} color="#ffffff" />
          <Burst x={MON_X} y={MON_Y - 70} t={t} at={SWAP - 0.05} s={1.6} color="#e0c4ff" />
          <Burst x={MON_X} y={MON_Y - 70} t={t} at={SWAP + 0.15} s={1} color="#ffffff" />
          <Word x={MON_X} y={MON_Y - 220} s={hold(t, W(294, "tiny"), W(294, "tiny") + 0.3, PURPLE.end + 0.1, PURPLE.end + 0.4) * 0.8} text="tiny!" size={70} color="#c99bff" rot={-6} t={t} />
          <Hearts x={MON_X} y={MON_Y - 160} t={t} on={ramp(t, BETTER.start, BETTER.start + 0.4)} s={1.2} />
        </g>
      }
    />
  );
};

export const S14_CUES: Cue[] = [
  c(T0 + 0.2, "footsteps", 3, 0.5),
  c(T0 + 0.3, "tunnel-wind", 4, 0.35),
  c(W(268, "higher", 0), "pop-small", 1, 0.6),
  c(W(268, "higher", 1), "pop-small", 1, 0.7),
  c(W(268, "higher", 2), "pop", 1, 0.7),
  c(W(268, "wind"), "tunnel-wind", 4, 0.7),
  c(W(268, "swirled"), "whoosh", 1.2, 0.6),
  c(TOP.start, "footsteps", 2, 0.5),
  c(W(269, "stood"), v("heavenly-shimmer", 3), 2.5, 0.5),
  c(W(269, "crystal"), "clink", 1, 0.5),
  c(W(269, "no"), "drip", 1, 0.8),
  c(W(269, "water") + 0.6, "drip1", 1, 0.7),
  c(W(270, "drop"), v("heavenly-shimmer", 3), 3, 0.5),
  c(W(270, "floated"), "drip2", 1, 0.4),
  c(W(270, "glowing"), v("heavenly-shimmer", 3), 3, 0.5),
  c(WHISPER.start, "pop-small", 1, 0.3),
  c(W(272, "reached"), "footsteps", 1.2, 0.5),
  c(W(272, "before"), "tension-riser", 1.6, 0.5),
  c(SHOOK, "boom", 1.5, 0.5),
  c(BOOM, "boom", 2, 1),
  c(BOOM + 0.5, "gasp", 1, 0.6),
  c(W(273, "shadow"), "tension-riser", 1.5, 0.45),
  c(NAME_AT - 0.2, "slam", 1, 0.7),
  c(NAME_AT + 0.4, "boing", 1, 0.6),
  c(HANDS, "whoosh", 1, 0.6),
  c(MOVED, "splash", 1, 0.6),
  c(MOVED + 0.8, "splash1", 1, 0.6),
  c(MOVED + 1.6, "drip", 1, 0.6),
  c(W(273, "buckets"), "gurgle", 1.5, 0.5),
  c(HAHA.start, "boing", 1, 0.7),
  c(HAHA.start + 0.5, "bonk", 1, 0.4),
  c(IAM.start + 0.3, "slam", 1, 0.5),
  c(W(277, "stepped"), "footsteps", 1.2, 0.5),
  c(SCARED, "heartbeat", 1.5, 0.45),
  c(BRAVE, "ding", 1, 0.5),
  c(STOPPED, "record-scratch", 1, 0.6),
  c(CONFUSED, "crickets", 1.8, 0.5),
  c(CONFUSED + 0.1, "pop-small", 1, 0.5),
  c(BECAUSE, "pop", 1, 0.6),
  c(BECAUSE + 0.3, "tap-run", 2, 0.3),
  c(W(283, "remembered"), "pop-small", 1, 0.6),
  c(HABIT[0], "tap-run", 1.3, 0.4),
  c(HABIT[1], "spray", 1.3, 0.4),
  c(HABIT[2], "splash", 1, 0.4),
  c(CHANGE.start, v("heavenly-shimmer", 3), 2, 0.4),
  c(HOW.start, "boing", 1, 0.6),
  c(BREATH, "whoosh-soft", 1, 0.6),
  c(LIST[0].start, "pop", 1, 0.8),
  c(LIST[1].start, "pop-small", 1, 0.8),
  c(LIST[2].start, "pop", 1, 0.8),
  c(LIST[3].start, "pop-small", 1, 0.8),
  c(LIST[4].start, "pop", 1, 0.8),
  c(LIST[4].start + 0.3, "cheer", 2, 0.4),
  c(GLOW_AT, v("heavenly-shimmer", 3), 3, 0.7),
  c(BRIGHTER[0], v("heavenly-shimmer", 3), 3, 0.7),
  c(BRIGHTER[1], "tension-riser", 1.4, 0.4),
  c(W(293, "disappear"), "whoosh", 1, 0.6),
  c(POPS[0], "pop", 1, 0.9),
  c(POPS[1], "pop", 1, 0.9),
  c(POPS[2], "pop", 1, 0.9),
  c(POPS[2] + 0.4, "clank", 1, 0.4),
  ...SMALLER.map((s) => c(s, "whoosh-soft", 1, 0.6)),
  c(SWAP - 0.05, v("heavenly-shimmer", 3), 2.5, 0.7),
  c(SWAP, "pop", 1, 0.7),
  c(W(294, "tiny"), "pop-small", 1, 0.6),
  c(HAPPENED.start - 0.4, "whoosh-soft", 1, 0.5),
  c(BETTER.start + 0.8, "ding", 1.2, 0.5),
  c(BETTER.end - 0.2, "cheer1", 1.5, 0.35),
];
