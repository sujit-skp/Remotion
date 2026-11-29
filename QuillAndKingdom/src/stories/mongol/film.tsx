// 06 The Entire History of the Mongol Empire — 2.5D film (kit3d): low-poly three.js sets + 2D puppets, cut on the VO.
import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Cam, LABEL_FONT, LabelSpec, Snowfall, orbit, SW } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotDef, Vo, animal, baby, corpse, fire, horse, makeCues, resolveShots, smoke, toon, ShotFilm } from "../../kit3d/shots";
import { CAST, CLANS, clanRider, herder, shaved, townsman, townswoman } from "./cast";
import { SHOTS_P2, PART2_END, P2_MUSIC } from "./part2";
import { SHOTS_P3, PART3_END, P3_MUSIC } from "./part3";
import { SHOTS_P4, PART4_END, P4_MUSIC, P4_SFX } from "./part4";
import { SHOTS_P5, PART5_END, P5_MUSIC, P5_SFX } from "./part5";
import { SHOTS_P6, PART6_END, P6_MUSIC, P6_SFX } from "./part6";
import { SHOTS_P7, PART7_END, P7_MUSIC, P7_SFX } from "./part7";
import { SHOTS_P8, PART8_END, P8_MUSIC, P8_SFX } from "./part8";
import { SHOTS_P9, PART9_END, P9_MUSIC, P9_SFX } from "./part9";
import { SHOTS_P10, PART10_END, P10_MUSIC, P10_SFX } from "./part10";
import { SHOTS_P11, PART11_END, P11_MUSIC, P11_SFX } from "./part11";
import { SHOTS_P12, PART12_END, P12_MUSIC, P12_SFX } from "./part12";
import { SHOTS_P13, PART13_END, P13_MUSIC, P13_SFX } from "./part13";
import { SHOTS_P14, PART14_END, P14_MUSIC, P14_SFX } from "./part14";
import { SHOTS_P15, PART15_END, P15_MUSIC, P15_SFX } from "./part15";
import { SHOTS_P16, PART16_END, P16_MUSIC, P16_SFX } from "./part16";
import { SHOTS_P17, PART17_END, P17_MUSIC, P17_SFX } from "./part17";
import { SHOTS_P18, PART18_END, P18_MUSIC, P18_SFX } from "./part18";
import { SHOTS_P19, PART19_END, P19_MUSIC, P19_SFX } from "./part19";
import { SHOTS_P20, PART20_END, P20_MUSIC, P20_SFX } from "./part20";
import { SHOTS_P21, PART21_END, P21_MUSIC, P21_SFX } from "./part21";
import { SHOTS_P22, PART22_END, P22_MUSIC, P22_SFX } from "./part22";
import { SHOTS_P23, PART23_END, P23_MUSIC, P23_SFX } from "./part23";
import { SHOTS_P24, PART24_END, P24_MUSIC, P24_SFX } from "./part24";
import { SHOTS_P25, PART25_END, P25_MUSIC, P25_SFX } from "./part25";
import { SHOTS_P26, PART26_END, P26_MUSIC, P26_SFX } from "./part26";
import { SHOTS_P27, PART27_END, P27_MUSIC, P27_SFX } from "./part27";
import { SHOTS_P28, PART28_END, P28_MUSIC, P28_SFX } from "./part28";
import { GerInside, GraveMountain, GreatWall, Globe, Isle, Ocean, OxCart, Palace, Steppe, STEPPE_FIRE, faceLon } from "./sets";

export const MN_FPS = 30;
const VO = vo as unknown as Vo;
export const MN_SECONDS = VO.duration + 2;
const cues = makeCues(VO);
const { cue } = cues;

// ---------- small 2D overlays ----------
const Thermo: React.FC<{ k: number }> = ({ k }) => {
  const temp = interpolate(k, [0, 1], [25, -40]);
  const h = interpolate(temp, [-40, 30], [20, 300]);
  return (
    <g transform="translate(1640 220)">
      <rect x={-34} y={-20} width={68} height={380} rx={34} fill="#ffffff" stroke="#2b211b" strokeWidth={6} />
      <rect x={-14} y={340 - h} width={28} height={h} rx={12} fill={temp < 0 ? "#3d8fd6" : "#e0453a"} />
      <circle cx={0} cy={370} r={40} fill={temp < 0 ? "#3d8fd6" : "#e0453a"} stroke="#2b211b" strokeWidth={6} />
      <text x={70} y={360 - h} fontFamily={LABEL_FONT} fontWeight={800} fontSize={64} fill="#fff" style={{ filter: "drop-shadow(0 3px 4px rgba(0,0,0,.5))" }}>
        {`${Math.round(temp)}°`}
      </text>
    </g>
  );
};

const Sprout: React.FC<{ frost: number }> = ({ frost }) => {
  const col = frost > 0.5 ? "#a9d4ea" : "#5fae52";
  const droop = frost * 40;
  return (
    <g transform="translate(330 900) scale(2.2)">
      <path d="M 0 0 Q 2 -40 0 -70" stroke={col} strokeWidth={6} fill="none" transform={`rotate(${droop * 0.4})`} />
      <path d="M 0 -50 Q -30 -60 -40 -40 Q -20 -36 0 -46 Z" fill={col} transform={`rotate(${droop})`} />
      <path d="M 0 -64 Q 30 -80 40 -56 Q 20 -54 0 -60 Z" fill={col} transform={`rotate(${droop * 0.7})`} />
      <ellipse cx={0} cy={4} rx={40} ry={8} fill="#7a5a3a" />
      {frost > 0.4 &&
        [-20, 6, 26].map((x, i) => (
          <path key={i} d={`M ${x} ${-70 + i * 12} l 4 4 m -4 0 l 4 -4 m -2 -2 v 8 m -4 -4 h 8`} stroke="#fff" strokeWidth={2} transform={`translate(0 0)`} />
        ))}
    </g>
  );
};

const IceBurst: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <g>
    {Array.from({ length: 26 }).map((_, i) => {
      const a = -Math.PI * 0.85 + (i / 26) * Math.PI * 0.7;
      const r = k * (120 + (i % 5) * 40);
      const px = x + Math.cos(a) * r;
      const py = y + Math.sin(a) * r * 0.8 - k * 40;
      const ice = k > 0.35;
      return <circle key={i} cx={px} cy={py} r={ice ? 9 + (i % 3) * 4 : 6} fill={ice ? "#ffffff" : "#8fd0ff"} opacity={Math.max(0, 1 - k * 0.6)} />;
    })}
  </g>
);

const Cross: React.FC<{ x: number; y: number; k: number; w?: number }> = ({ x, y, k, w = 300 }) => {
  const p = Math.min(1, Math.max(0, k * 3));
  return <path d={`M ${x - 10} ${y - 20} L ${x - 10 + (w + 20) * p} ${y - 20}`} stroke="#e0453a" strokeWidth={10} strokeLinecap="round" />;
};

const Question: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <text x={x} y={y + Math.sin(k * 8) * 6} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={260} fill="#ffffff" opacity={Math.min(1, k * 3)} style={{ filter: "drop-shadow(0 6px 10px rgba(0,0,0,.5))" }}>
    ?
  </text>
);

const Postcard: React.FC = () => (
  <g>
    <rect x={40} y={40} width={SW - 80} height={1000} fill="none" stroke="#fffaf0" strokeWidth={36} />
    <rect x={22} y={22} width={SW - 44} height={1036} fill="none" stroke="#e0d6c0" strokeWidth={4} />
    <g transform="translate(1560 120) rotate(8)">
      <rect x={-90} y={-60} width={180} height={130} fill="#fff" stroke="#c8302c" strokeWidth={6} strokeDasharray="10 6" />
      <text x={0} y={22} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={44} fill="#c8302c">
        CHINA
      </text>
    </g>
  </g>
);

// ---------- helpers ----------
const SPACE_LIGHT = () => (
  <>
    <directionalLight position={[-12, 8, 20]} intensity={2.6} color="#ffffff" />
    <ambientLight intensity={0.9} />
  </>
);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const walkPh = (t: number, speed = 8) => t * speed;

// ---------- PART 1: cold open + the steppe ----------
const palaceSet = () => <Palace />;
const burnedSet = () => <Palace burned />;
const steppeCamp = () => <Steppe />;
const steppeWinter = () => <Steppe winter />;
const steppeOpen = () => <Steppe camp={false} />;

const ENVOYS = [CAST.envoy1, CAST.envoy2, CAST.envoy3];
// the fallen in the burned courtyard (clear of the fires; townspeople and palace guards)
const FALLEN = (frame: number) => [
  corpse(townsman(0), -1.2, 0.0, { frame, seed: 50, arrows: 2, pool: true }),
  corpse(townswoman(1), 2.6, -0.4, { frame, seed: 51, k: -1 }),
  corpse(CAST.guard, 1.2, -2.0, { frame, seed: 52, arrows: 1, pool: true }),
  corpse(townsman(2), -5.6, -3.4, { frame, seed: 53, k: -1, arrows: 1 }),
  corpse(townsman(3), 3.6, -4.6, { frame, seed: 54, pool: true }),
  corpse(townswoman(4), -7.0, -2.2, { frame, seed: 55, k: -1 }),
  corpse(CAST.guard, -1.6, -4.4, { frame, seed: 56, arrows: 2 }),
  corpse(townsman(5), 7.4, -0.6, { frame, seed: 57, k: -1, pool: true }),
];

const SHOTS_P1: ShotDef[] = [
  // "In the year 1218, a proud Middle Eastern ruler ..."
  {
    at: 0,
    set: palaceSet,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 3.5, -6], 26, 0, 12, 40), orbit([0, 3.0, -6], 19, 0, 9, 40)],
    actors: (c) => [
      toon(CAST.shah, 0, -6.0, { mood: "smug", mouth: "smirk", lArm: A([20, 40]) }, { y: 0.8, frame: c.frame, seed: 1 }),
      toon(CAST.guard, -2.6, -6.0, { mood: "neutral", mouth: "flat", rProp: "spear", rArm: A([12, 40]) }, { y: 0.6, frame: c.frame, seed: 2 }),
      toon(CAST.guard, 2.6, -6.0, { mood: "neutral", mouth: "flat", rProp: "spear", rArm: A([12, 40]) }, { y: 0.6, frame: c.frame, seed: 3, flip: true }),
    ],
    labels: () => [L("1218", cue("1218") + 0.1, 90, 170, { size: 120 })],
  },
  {
    at: "a proud",
    set: palaceSet,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 2.0, -6], 6.5, -8, 6, 36), orbit([0, 2.0, -6], 5.6, -4, 5, 36)],
    actors: (c) => [
      toon(CAST.shah, 0, -6.0, { mood: "smug", mouth: "smirk", lArm: A([40, 110]), rArm: A([20, 30]), tilt: -4, look: [0.3, -0.2] }, { y: 0.8, frame: c.frame, seed: 1 }),
      toon(CAST.guard, -2.6, -6.0, { mouth: "flat", rProp: "spear", rArm: A([12, 40]) }, { y: 0.6, frame: c.frame, seed: 2 }),
    ],
    labels: (c) => [L("the shah of khwarazm", c.start + 0.4, 1060, 250, { to: [0.35, 2.75, -6], from: [1180, 290], size: 62 })],
  },
  {
    at: "made the worst",
    set: palaceSet,
    sky: "desert",
    range: "desert",
    blur: 5,
    cam: [orbit([0, 2.25, -6], 2.4, -6, 2, 32), orbit([0, 2.25, -6], 2.0, -3, 2, 32)],
    actors: (c) => [toon(CAST.shah, 0, -6.0, { mood: "happy", mouth: "grin", tilt: 4, look: [0.2, 0] }, { y: 0.8, frame: c.frame, seed: 1 })],
  },
  // "A neighboring warlord had sent him three diplomats ..."
  {
    at: "A neighboring",
    set: palaceSet,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.6, -2], 15, 35, 10, 40), orbit([0, 1.6, -2.5], 13, 30, 9, 40)],
    actors: (c) => {
      const k = Math.min(1, c.lt / 3);
      return [
        toon(CAST.shah, 0, -6.0, { mood: "smug", mouth: "smirk" }, { y: 0.8, frame: c.frame, seed: 1 }),
        ...ENVOYS.map((l, i) => toon(l, -1.4 + i * 1.4, 4 - 4.5 * k + (i === 1 ? -0.4 : 0), { walk: k < 1 ? walkPh(c.lt) + i : undefined, mood: "neutral", mouth: "flat", look: [0, -0.5], rProp: i === 1 ? "scroll" : null, rArm: i === 1 ? A([30, 70]) : undefined }, { frame: c.frame, seed: 10 + i })),
      ];
    },
    labels: (c) => [L("three envoys", cue("three diplomats") + 0.1, 1240, 300, { to: [1.4, 2.4, -0.6], from: [1330, 330] })],
  },
  {
    at: "to ask for an apology",
    set: palaceSet,
    sky: "desert",
    range: "desert",
    blur: 2,
    cam: [orbit([0, 1.4, -0.7], 6.2, 0, 4, 36), orbit([0, 1.4, -0.7], 5.4, 0, 4, 36)],
    actors: (c) =>
      ENVOYS.map((l, i) =>
        toon(l, -1.4 + i * 1.4, -0.5 + (i === 1 ? -0.4 : 0), { mood: i === 1 ? "happy" : "neutral", mouth: i === 1 ? "smile" : "flat", rProp: i === 1 ? "scroll" : null, rArm: i === 1 ? A([70, 80]) : undefined, lArm: i === 0 ? A([30, 100]) : undefined, look: [0, -0.4] }, { frame: c.frame, seed: 10 + i }),
      ),
  },
  {
    at: "could have paid",
    set: palaceSet,
    sky: "desert",
    range: "desert",
    blur: 3,
    cam: [orbit([0, 2.1, -6], 3.8, 10, 3, 34), orbit([0, 2.1, -6], 3.3, 8, 3, 34)],
    actors: (c) => [toon(CAST.shah, 0, -6.0, { mood: "sly", mouth: "flat", rArm: A([60, 110]), rProp: "coin", look: [0.7, -0.6] }, { y: 0.8, frame: c.frame, seed: 1 })],
  },
  {
    at: "could have said sorry",
    set: palaceSet,
    sky: "desert",
    range: "desert",
    blur: 5,
    cam: [orbit([0, 2.25, -6], 2.3, 4, 2, 32), orbit([0, 2.25, -6], 2.1, 2, 2, 32)],
    actors: (c) => [toon(CAST.shah, 0, -6.0, { mood: "smug", mouth: "smirk", tilt: Math.sin(c.lt * 9) * 7, look: [-0.4, 0] }, { y: 0.8, frame: c.frame, seed: 1 })],
  },
  // "Instead, he executed one diplomat ..."
  {
    at: "Instead he executed",
    set: palaceSet,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.4, -2.2], 7.5, 20, 6, 38), orbit([0, 1.4, -2.2], 6.6, 22, 6, 38)],
    actors: (c) => {
      const up = Math.min(1, c.lt / 0.6);
      return [
        toon(CAST.guard, 1.4, -2.6, { mood: "angry", mouth: "grit", rProp: "sword", rArm: A([40 + 120 * up, 20]), look: [-0.6, 0] }, { frame: c.frame, seed: 2, flip: true }),
        toon(CAST.envoy1, -1.4, -1.6, { mood: "scared", mouth: "o", look: [0.8, 0], lArm: A([60, 120]), sweat: true }, { frame: c.frame, seed: 10 }),
        toon(CAST.envoy3, 0.0, -1.2, { mood: "scared", mouth: "o", look: [0.8, -0.2], sweat: true }, { frame: c.frame, seed: 12 }),
      ];
    },
  },
  {
    at: "shaved the beards",
    set: palaceSet,
    sky: "desert",
    range: "desert",
    blur: 2,
    cam: [orbit([0, 1.45, -1.0], 5.2, 0, 3, 36), orbit([0, 1.45, -1.0], 4.6, 0, 3, 36)],
    actors: (c) => {
      const shave = c.lt > 0.7;
      return [
        toon(shave ? shaved(CAST.envoy1) : CAST.envoy1, -0.8, -1.0, { mood: shave ? "surprised" : "worried", mouth: shave ? "o" : "frown", lArm: shave ? A([40, 130]) : undefined, rArm: shave ? A([40, 130]) : undefined, look: [0, 0.3] }, { frame: c.frame, seed: 10 }),
        toon(shave ? shaved(CAST.envoy3) : CAST.envoy3, 0.8, -1.0, { mood: shave ? "sad" : "worried", mouth: shave ? "frown" : "flat", rArm: shave ? A([40, 130]) : undefined, look: [0, 0.3] }, { frame: c.frame, seed: 12 }),
        toon(CAST.guard, 2.2, -1.8, { mood: "happy", mouth: "grin", rProp: "razor", rArm: A([60, 90]) }, { frame: c.frame, seed: 3, flip: true }),
      ];
    },
  },
  {
    at: "and sent them home",
    set: palaceSet,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.8, -4], 11, -25, 7, 38), orbit([0, 1.8, -4], 10, -20, 7, 38)],
    actors: (c) => [
      toon(CAST.shah, 0, -6.0, { mood: "happy", mouth: "grin", tilt: Math.sin(c.lt * 10) * 5, lArm: A([60, 120]), rArm: A([60, 120]) }, { y: 0.8, frame: c.frame, seed: 1 }),
      toon(CAST.guard, -2.6, -6.0, { mood: "happy", mouth: "grin", rProp: "spear", rArm: A([12, 40]), tilt: Math.sin(c.lt * 11 + 1) * 5 }, { y: 0.6, frame: c.frame, seed: 2 }),
      toon(CAST.guard, 2.6, -6.0, { mood: "happy", mouth: "grin", rProp: "spear", rArm: A([12, 40]), tilt: Math.sin(c.lt * 9 + 2) * 5 }, { y: 0.6, frame: c.frame, seed: 3, flip: true }),
      ...[shaved(CAST.envoy1), shaved(CAST.envoy3)].map((l, i) => toon(l, 3 + i * 1.2 + c.lt * 1.4, 1.5 + c.lt * 1.0, { walk: walkPh(c.lt) + i, mood: "sad", mouth: "frown", look: [0.6, 0.3] }, { frame: c.frame, seed: 10 + i * 2, flip: true })),
    ],
  },
  // "Four years later, his empire did not exist. His wealthiest cities were ash."
  {
    at: "Four years later",
    set: burnedSet,
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 4, -6], 24, 15, 10, 40), orbit([0, 4, -6], 20, 10, 9, 40)],
    actors: (c) => [
      ...FALLEN(c.frame),
      fire([-4, 0.3, 2], c.t, 1.6, 1),
      fire([5, 0.3, -1], c.t, 2.0, 2),
      fire([-8, 0.3, -6], c.t, 1.4, 3),
      fire([6.8, 14, -9.4], c.t, 1.2, 4),
      smoke([-4, 1.5, 2], c.t, 1, 2.2, "#4a4440", 0.6),
      smoke([5, 1.8, -1], c.t, 2, 2.6, "#3f3a36", 0.6),
      smoke([-3.5, 11, -13], c.t, 3, 3.2, "#3f3a36", 0.55),
    ],
    labels: (c) => [L("four years later", c.start + 0.2, 90, 170, { size: 84 })],
  },
  {
    at: "Millions of his people",
    set: burnedSet,
    sky: "dusk",
    range: "desert",
    cam: [orbit([-1, 1.8, -1], 14, -40, 14, 40), orbit([-1, 1.8, -1], 12.5, -34, 13, 40)],
    actors: (c) => [...FALLEN(c.frame), fire([-8, 0.3, -6], c.t, 1.6, 3), fire([3, 0.3, 5], c.t, 1.2, 5), fire([-4, 0.3, 2], c.t, 1.5, 6), smoke([-8, 1.6, -6], c.t, 4, 2.4, "#3f3a36", 0.6), smoke([0, 13, -9], c.t, 5, 3, "#3f3a36", 0.5)],
  },
  // "And the ruler himself died alone on a tiny rock in the Caspian Sea ..."
  {
    at: "And the ruler himself",
    set: () => <Isle />,
    sky: "dusk",
    range: "sea",
    fog: [40, 220],
    cam: [orbit([0, 1.6, 0], 15, 20, 7, 38), orbit([0, 1.6, 0], 12, 15, 6, 38)],
    actors: (c) => [toon(CAST.shahRags, 0.3, 0.2, { mood: "sad", mouth: "frown", look: [-0.3, 0.3] }, { y: 1.05, frame: c.frame, seed: 1 })],
    labels: (c) => [L("caspian sea", cue("Caspian") , 150, 860, { size: 70 })],
  },
  {
    at: "wrapped in borrowed",
    set: () => <Isle />,
    sky: "dusk",
    range: "sea",
    blur: 3,
    cam: [orbit([0.3, 2.3, 0.2], 3.4, 10, 4, 34), orbit([0.3, 2.3, 0.2], 3.0, 6, 4, 34)],
    actors: (c) => [toon(CAST.shahRags, 0.3, 0.2, { mood: "sad", mouth: "frown", tilt: Math.sin(c.lt * 30) * 1.5, look: [0, 0.4], lArm: A([30, 120]), rArm: A([30, 120]) }, { y: 1.05, frame: c.frame, seed: 1 })],
  },
  // "The man he insulted had started life as an abandoned kid eating field mice to survive."
  {
    at: "The man he insulted",
    set: steppeWinter,
    sky: "snow",
    range: "steppe",
    cam: [orbit([0, 0.9, 6], 6.5, -10, 6, 36), orbit([0, 0.9, 6], 5.4, -6, 5, 36)],
    actors: (c) => [toon(CAST.temujinKid, 0, 6, { mood: "angry", mouth: "flat", rArm: A([50, 100]), rProp: "mouse", look: [0.5, -0.3] }, { h: 1.15, frame: c.frame, seed: 20 })],
    over: (c) => <Snowfall t={c.t} n={70} />,
    labels: (c) => [L("field mice", cue("field mice") , 1180, 300, { to: [0.42, 0.95, 6], from: [1260, 330] })],
  },
  // "He had no cities, no farms, no navy, and fewer than a million people ..."
  {
    at: "He had no cities",
    set: steppeCamp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.5, 0], 22, 15, 12, 40), orbit([0, 1.5, 0], 19, 10, 10, 40)],
    actors: (c) => [
      fire(STEPPE_FIRE, c.t, 1.1),
      smoke([0, 0.9, 1.5], c.t, 0, 0.8),
      toon(herder(0), -1.8, 3, { mood: "happy", mouth: "smile" }, { frame: c.frame, seed: 30 }),
      toon(herder(1), 2, 3.4, { mood: "neutral", mouth: "flat", lArm: A([30, 90]) }, { frame: c.frame, seed: 31 }),
      horse(HORSES.dun, 5.5, 5.5, { frame: c.frame, flip: true }),
      horse(HORSES.white, 3.5, 6.5, { frame: c.frame, headDown: 30 }),
      animal("sheep", -5, 6, { frame: c.frame }),
      animal("sheep", -6.2, 7, { frame: c.frame, flip: true }),
      animal("goat", -4, 7.6, { frame: c.frame }),
    ],
    over: (c) => {
      const items: [string, number][] = [["no cities", cue("no cities")], ["no farms", cue("no farms")], ["no navy", cue("no navy")]];
      return (
        <g>
          {items.map(([, at], i) => (c.t > at + 0.35 ? <Cross key={i} x={100} y={200 + i * 100} k={c.t - at - 0.35} w={i === 0 ? 290 : i === 1 ? 270 : 260} /> : null))}
        </g>
      );
    },
    labels: () => [
      L("no cities", cue("no cities"), 100, 200, { size: 72 }),
      L("no farms", cue("no farms"), 100, 300, { size: 72 }),
      L("no navy", cue("no navy"), 100, 400, { size: 72 }),
      L("fewer than 1,000,000 people", cue("fewer than a million"), 100, 980, { size: 66 }),
    ],
  },
  // "Yet within two generations, his family conquered twenty-four million square kilometers ..."
  {
    at: "Yet within two",
    set: (c) => <Globe spin={faceLon(95 - c.k * 10)} empire={interpolate(c.lt, [0.5, 3.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />,
    sky: "night",
    range: "none",
    lights: SPACE_LIGHT,
    cam: [{ pos: [0, 0, 24], target: [0, 0, 0], fov: 34 }, { pos: [0, 0, 21], target: [0, 0, 0], fov: 34 }],
    labels: () => [L("24 million km²", cue("twenty-four") + 0.2, 1150, 200, { size: 80 })],
  },
  {
    at: "nearly the size",
    set: (c) => <Globe spin={faceLon(85 - c.k * 35)} empire={1} africa={interpolate(c.lt, [0.2, 1.0], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />,
    sky: "night",
    range: "none",
    lights: SPACE_LIGHT,
    cam: [{ pos: [0, -2, 22], target: [0, -0.5, 0], fov: 34 }, { pos: [0, -2.5, 21], target: [0, -0.8, 0], fov: 34 }],
    labels: (c) => [L("africa", c.start + 0.5, 470, 860, { size: 80, dark: false })],
  },
  // "Along the way, they accidentally triggered the deadliest pandemic ..."
  {
    at: "Along the way",
    set: (c) => <Globe spin={faceLon(55 - c.k * 20)} empire={1} plague={interpolate(c.lt, [0.4, 3.2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />,
    sky: "night",
    range: "none",
    lights: SPACE_LIGHT,
    cam: [{ pos: [0, 1, 20], target: [0, 1, 0], fov: 34 }, { pos: [0, 1, 18], target: [0, 1.2, 0], fov: 34 }],
    labels: () => [L("the black death", cue("deadliest pandemic") + 0.2, 1100, 220, { size: 72 })],
  },
  {
    at: "forced China",
    set: () => <GreatWall />,
    sky: "day",
    range: "alpine",
    cam: [orbit([0, 8, -16], 24, 8, 5, 40), orbit([0, 8, -16], 21, 3, 5, 40)],
    over: () => <Postcard />,
    labels: () => [L("the great wall", cue("Great Wall"), 120, 960, { size: 72 })],
  },
  {
    at: "and tricked Christopher",
    set: (c) => <Ocean t={c.t} />,
    sky: "day",
    range: "sea",
    fog: [50, 260],
    cam: [orbit([0, 4, 0], 26, 30, 8, 38), orbit([0, 4, 0], 22, 22, 7, 38)],
    labels: () => [L("1492", cue("Columbus") + 0.1, 100, 170, { size: 120 }), L("columbus", cue("Columbus") + 0.3, 1200, 330, { to: [0, 6.5, 0], from: [1280, 360] })],
  },
  // "And eight hundred years later, nobody has ever found the conqueror's grave."
  {
    at: "And eight hundred",
    set: () => <GraveMountain />,
    sky: "dusk",
    range: "alpine",
    fog: [20, 140],
    cam: [orbit([0, 5, -10], 30, 0, 8, 40), orbit([0, 4, -10], 24, 0, 6, 40)],
    over: (c, project) => {
      const p = project([0, 3.5, -4]);
      return <Question x={p.x} y={p.y} k={c.lt} />;
    },
    labels: () => [L("his grave? never found", cue("found the") , 90, 170, { size: 70 })],
  },
  // "To understand how a handful of herders ... in 1162 — with a newborn baby refusing to open his hand."
  {
    at: "To understand how",
    set: steppeOpen,
    sky: "dusk",
    range: "steppe",
    cam: (c) => ({ pos: [-6 + c.lt * 3, 2.2, 13], target: [-6 + c.lt * 3, 1.3, 0], fov: 40 }),
    actors: (c) => {
      const x = -12 + c.lt * 4;
      return [0, 1, 2, 3].map((i) =>
        horse([HORSES.bay, HORSES.dun, HORSES.white, HORSES.grey][i], x + 4 + i * 2.6, 1 + (i % 2) * 2, { gait: "gallop", phase: c.t * 10 + i, frame: c.frame, rider: { l: herder(i + 1), a: { mood: "angry", mouth: "flat", rProp: i % 2 ? "bow" : "spear", rArm: A([20, 40]) } } }),
      );
    },
  },
  {
    at: "we have to start",
    set: steppeWinter,
    sky: "night",
    range: "steppe",
    fog: [20, 120],
    cam: [orbit([1, 1.4, -6], 18, 10, 8, 38), orbit([1, 1.3, -6], 12, 5, 5, 38)],
    lights: () => (
      <>
        <pointLight position={[1, 1.4, -5]} color="#ffb060" intensity={18} distance={10} />
        <pointLight position={[0, 1, 1.5]} color="#ff9a3c" intensity={12} distance={8} />
      </>
    ),
    actors: (c) => [fire(STEPPE_FIRE, c.t, 1.1), smoke([1, 2.6, -8], c.t, 3, 1.4, "#c9d6ec", 0.35)],
    over: (c) => <Snowfall t={c.t} n={60} speed={40} />,
    labels: () => [L("1162", cue("freezing dirt"), 90, 170, { size: 120 }), L("mongolia", cue("Mongolia"), 90, 280, { size: 64 })],
  },
  {
    at: "with a newborn",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    cam: [{ pos: [0.2, 1.55, 3.9], target: [0, 1.15, 0.3], fov: 40 }, { pos: [0.15, 1.45, 3.1], target: [0.05, 1.12, 0.6], fov: 40 }],
    lights: (c) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />,
    actors: (c) => [
      toon(CAST.hoelun, 0, 0.6, { mood: "happy", mouth: "smile", lArm: A([30, 105]), rArm: A([30, 105]), look: [0.2, 0.6], tilt: 4 }, { frame: c.frame, seed: 40 }),
      baby(0.12, 0.5, 0.8, { skin: "#e0b088", wrap: "#f2c14e", fist: true, frame: c.frame, scale: 0.78 }),
    ],
  },
  // ACT 1 — "Picture an ocean made of grass."
  {
    at: "Picture an ocean",
    set: steppeOpen,
    sky: "day",
    range: "steppe",
    cam: [{ pos: [-30, 1.6, 20], target: [-10, 1.2, -20], fov: 40 }, { pos: [-14, 1.8, 18], target: [6, 1.2, -20], fov: 40 }],
    actors: (c) => [horse(HORSES.bay, -30 + 16 * Math.min(1, c.k) + 4 + c.lt * 1.5, 7, { gait: "gallop", phase: c.t * 9, frame: c.frame, rider: { l: herder(2), a: { mood: "happy", mouth: "grin" } } })],
    labels: () => [L("the steppe", cue("That is the") + 0.2, 90, 170, { size: 90 })],
  },
  {
    at: "thousands of kilometers",
    set: steppeCamp,
    sky: "day",
    range: "steppe",
    cam: [{ pos: [0, 24, 34], target: [0, 0, -8], fov: 45 }, { pos: [5, 28, 30], target: [3, 0, -10], fov: 45 }],
  },
  {
    at: "In summer",
    set: steppeCamp,
    sky: "desert",
    range: "steppe",
    cam: [orbit([4.5, 1.2, 5], 9, 25, 5, 38), orbit([4.5, 1.2, 5], 8, 20, 5, 38)],
    actors: (c) => [horse(HORSES.dun, 4, 5.5, { frame: c.frame, headDown: 32 }), horse(HORSES.grey, 6.5, 4.2, { frame: c.frame, flip: true }), toon(herder(3), 2, 6.4, { mood: "neutral", mouth: "flat", sweat: true, look: [0, -0.8], lArm: A([140, 60]) }, { frame: c.frame, seed: 32 })],
  },
  {
    at: "In winter",
    set: steppeWinter,
    sky: "snow",
    range: "steppe",
    cam: [orbit([0, 1.5, 1], 16, -20, 9, 40), orbit([0, 1.5, 1], 14, -15, 8, 40)],
    actors: (c) => [fire(STEPPE_FIRE, c.t, 1), smoke([0, 0.9, 1.5], c.t, 0, 0.8), toon(herder(4), 2.2, 3.8, { mood: "worried", mouth: "grit", lArm: A([20, 140]), rArm: A([20, 140]) }, { frame: c.frame, seed: 33 })],
    over: (c) => (
      <g>
        <Snowfall t={c.t} n={110} />
        <Thermo k={interpolate(c.lt, [0.3, 2.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      </g>
    ),
  },
  {
    at: "cold enough",
    set: steppeWinter,
    sky: "snow",
    range: "steppe",
    blur: 2,
    cam: [orbit([0, 1.4, 4], 5.5, 10, 3, 36), orbit([0, 1.4, 4], 5.0, 8, 3, 36)],
    actors: (c) => [toon(herder(4), 0, 4, { mood: c.lt > 1.4 ? "surprised" : "happy", mouth: c.lt > 1.4 ? "o" : "smile", rProp: "cup", rArm: A([c.lt > 0.9 ? 150 : 50, c.lt > 0.9 ? 10 : 90]), look: [0.4, -0.6] }, { frame: c.frame, seed: 33 })],
    over: (c, project) => {
      if (c.lt < 1.0) return <Snowfall t={c.t} n={60} />;
      const p = project([0.5, 2.5, 4]);
      return (
        <g>
          <Snowfall t={c.t} n={60} />
          <IceBurst x={p.x} y={p.y} k={Math.min(1, (c.lt - 1.0) / 1.2)} />
        </g>
      );
    },
  },
  // "Nobody farmed here. If you planted wheat, the frost killed it."
  {
    at: "Nobody farmed",
    set: steppeOpen,
    sky: "snow",
    range: "steppe",
    cam: [orbit([0, 1, 0], 12, 0, 6, 38), orbit([0, 1, 0], 11, 0, 6, 38)],
    over: (c) => <Sprout frost={interpolate(c.t, [cue("the frost") , cue("the frost") + 0.8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />,
    labels: () => [L("farming", cue("Nobody farmed"), 120, 200, { size: 80 })],
  },
  // "Survival meant moving constantly with herds of horses, sheep, goats, and camels."
  {
    at: "Survival meant",
    set: steppeOpen,
    sky: "day",
    range: "steppe",
    cam: (c) => {
      const x = -8 + c.lt * 1.3;
      return { pos: [x, 2.4, 16], target: [x, 1.0, 2], fov: 40 };
    },
    actors: (c) => {
      const x0 = -14 + c.lt * 1.3;
      const ph = c.t * 7;
      return [
        horse(HORSES.bay, x0 + 2, 3, { gait: "walk", phase: ph, frame: c.frame, rider: { l: herder(0), a: { mood: "happy", mouth: "smile" } } }),
        horse(HORSES.white, x0 - 1, 1, { gait: "walk", phase: ph + 1, frame: c.frame }),
        horse(HORSES.dun, x0 + 5, 0.5, { gait: "walk", phase: ph + 2, frame: c.frame }),
        ...[0, 1, 2, 3, 4].map((i) => animal("sheep", x0 + 4 + i * 1.4, 4.5 + (i % 2) * 0.8, { walking: true, phase: ph * 1.4 + i, frame: c.frame })),
        ...[0, 1].map((i) => animal("goat", x0 + 8 + i * 1.3, 3.4 + i, { walking: true, phase: ph * 1.4 + i * 2, frame: c.frame })),
        animal("camel", x0 + 11, 1.4, { walking: true, phase: ph, frame: c.frame, load: "#d9542c" }),
        animal("camel", x0 + 14, 2.2, { walking: true, phase: ph + 1, frame: c.frame }),
        horse(HORSES.grey, x0 + 16, 4, { gait: "walk", phase: ph + 3, frame: c.frame, rider: { l: herder(5), a: { mood: "neutral", mouth: "flat" } } }),
      ];
    },
    labels: () => [L("horses", cue("of horses"), 120, 200, { size: 64 }), L("sheep", cue("sheep"), 120, 280, { size: 64 }), L("goats", cue("goats"), 120, 360, { size: 64 }), L("camels", cue("camels"), 120, 440, { size: 64 })],
  },
  // "Families lived in portable round felt tents called gers ..."
  {
    at: "Families lived",
    set: steppeCamp,
    sky: "day",
    range: "steppe",
    cam: [orbit([7.5, 1.4, -4.5], 11, -10, 6, 38), orbit([7.5, 1.4, -4.5], 9.5, -6, 6, 38)],
    actors: (c) => [toon(herder(1, { hairStyle: "long", hat: "wrap", hatColor: "#2fa4b5", moustache: undefined, beard: undefined, cheeks: true }), 5.6, -1.2, { mood: "happy", mouth: "smile", lArm: A([60, 30]) }, { frame: c.frame, seed: 34 })],
    labels: () => [L("ger", cue("called gers"), 1180, 230, { to: [8.3, 2.6, -3.0], from: [1260, 260], size: 80 })],
  },
  {
    at: "packed onto",
    set: (c) => (
      <group>
        <Steppe camp={false} />
        <OxCart p={[-4 + c.lt * 0.8, 0, 0]} />
      </group>
    ),
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-2 + c.lt * 0.8, 1.8, 11], target: [-2 + c.lt * 0.8, 1.1, 0], fov: 38 }),
    actors: (c) => {
      const x = -4 + c.lt * 0.8;
      return [
        animal("ox", x + 3.2, 0.2, { walking: true, phase: c.t * 5, frame: c.frame }),
        toon(herder(2), x + 4.8, 1.2, { walk: c.t * 6, mood: "happy", mouth: "smile" }, { frame: c.frame, seed: 35 }),
      ];
    },
    labels: () => [L("under an hour", cue("in under") , 110, 200, { size: 76 })],
  },
  // "... the steppe was a meat grinder of rival clans — Mongols, Tatars, Merkits, Kereits, Naimans ..."
  {
    at: "And because good",
    set: steppeOpen,
    sky: "day",
    range: "steppe",
    cam: [{ pos: [0, 4.2, 17], target: [0, 1.0, -1], fov: 44 }, { pos: [0, 3.8, 15], target: [0, 1.0, -1], fov: 44 }],
    actors: (c) =>
      CLANS.flatMap((cl, ci) => {
        const x = -12 + ci * 6;
        return [0, 1, 2].map((i) =>
          horse(i === 1 ? HORSES.bay : i === 2 ? HORSES.dun : HORSES.grey, x + (i - 1) * 1.6, -1 + (i % 2) * 1.6, {
            frame: c.frame,
            flip: ci > 2,
            rider: { l: clanRider(ci, i), a: { mood: "angry", mouth: "flat", rProp: i === 1 ? "banner" : "spear", rArm: A([12, 40]) } },
          }),
        );
      }),
    labels: () => {
      const names = ["Mongols", "Tatars", "Merkits", "Kereits", "Naimans"];
      return names.map((n, i) => L(CLANS[i].name, cue(n), 120 + i * 350, 1000, { size: 58 }));
    },
  },
  {
    at: "constantly raiding",
    set: steppeOpen,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-4 + c.lt * 4, 2.0, 12], target: [-4 + c.lt * 4, 1.1, 0], fov: 40 }),
    actors: (c) => {
      const x = -10 + c.lt * 4.6;
      const ph = c.t * 11;
      return [
        ...[0, 1, 2, 3].map((i) => animal("sheep", x + 5.5 + i * 1.2, 2 + (i % 2), { walking: true, phase: ph * 1.3 + i, frame: c.frame })),
        horse(HORSES.black, x + 2, 1.5, { gait: "gallop", phase: ph, frame: c.frame, rider: { l: clanRider(1, 0), a: { mood: "happy", mouth: "grin", rProp: "spear", rArm: A([60, 40]) } } }),
        horse(HORSES.bay, x - 0.8, 3, { gait: "gallop", phase: ph + 1, frame: c.frame, rider: { l: clanRider(1, 1), a: { mood: "happy", mouth: "grin", rProp: "bow", rArm: A([80, 10]) } } }),
        horse(HORSES.white, x - 3.5, 0.5, { gait: "gallop", phase: ph + 2, frame: c.frame, rider: { l: clanRider(2, 1), a: { mood: "angry", mouth: "shout", rProp: "sword", rArm: A([140, 20]) } } }),
      ];
    },
  },
];

// Part boundaries (film seconds). Part 1 = cold open + the steppe, up to "Almost everything we know ..."
export const PART_ENDS = [cue("Almost everything we know") - 0.3, PART2_END, PART3_END, PART4_END, PART5_END, PART6_END, PART7_END, PART8_END, PART9_END, PART10_END, PART11_END, PART12_END, PART13_END, PART14_END, PART15_END, PART16_END, PART17_END, PART18_END, PART19_END, PART20_END, PART21_END, PART22_END, PART23_END, PART24_END, PART25_END, PART26_END, PART27_END, PART28_END];
const SHOTS: ShotDef[] = [...SHOTS_P1, ...SHOTS_P2, ...SHOTS_P3, ...SHOTS_P4, ...SHOTS_P5, ...SHOTS_P6, ...SHOTS_P7, ...SHOTS_P8, ...SHOTS_P9, ...SHOTS_P10, ...SHOTS_P11, ...SHOTS_P12, ...SHOTS_P13, ...SHOTS_P14, ...SHOTS_P15, ...SHOTS_P16, ...SHOTS_P17, ...SHOTS_P18, ...SHOTS_P19, ...SHOTS_P20, ...SHOTS_P21, ...SHOTS_P22, ...SHOTS_P23, ...SHOTS_P24, ...SHOTS_P25, ...SHOTS_P26, ...SHOTS_P27, ...SHOTS_P28];
const RESOLVED = resolveShots(SHOTS, cue);
const LAST = RESOLVED[RESOLVED.length - 1].start;

// ---------- audio ----------
// Music by chapter: [from, to, mood] (film seconds); each fades in/out over 1.5 s
const MUSIC: [number, number, string][] = [
  [0, cue("Four years later"), "court"],
  [cue("Four years later"), cue("The man he insulted"), "dark"],
  [cue("The man he insulted"), cue("The problem was"), "steppe"],
  ...[...P2_MUSIC, ...P3_MUSIC, ...P4_MUSIC, ...P5_MUSIC, ...P6_MUSIC, ...P7_MUSIC, ...P8_MUSIC, ...P9_MUSIC, ...P10_MUSIC, ...P11_MUSIC, ...P12_MUSIC, ...P13_MUSIC, ...P14_MUSIC, ...P15_MUSIC, ...P16_MUSIC, ...P17_MUSIC, ...P18_MUSIC, ...P19_MUSIC, ...P20_MUSIC, ...P21_MUSIC, ...P22_MUSIC, ...P23_MUSIC, ...P24_MUSIC, ...P25_MUSIC, ...P26_MUSIC, ...P27_MUSIC, ...P28_MUSIC].map(([a, b, m]) => [a, Math.min(b, MN_SECONDS), m] as [number, number, string]),
];
// levels set by the Part 1 mix QC (music+SFX must sit ≥ 18 dB under the voice)
const MUSIC_VOL = 0.065;
const SFX_GAIN = 0.55;
const POPS = ["pop-small-v.mp3", "pop-small-v1.mp3", "pop-small-v2.mp3", "pop-small-v3.mp3"];
const MnAudio: React.FC = () => {
  const { fps } = useVideoConfig();
  const f = (s: number) => Math.max(0, Math.round(s * fps));
  const sfx: [number, string, number, number?][] = [
    [cue("1218"), "whoosh-soft-synth.mp3", 0.16],
    [cue("Instead he executed") + 0.5, "sword-swish-synth.mp3", 0.2],
    [cue("shaved the beards") + 0.7, "pop-synth.mp3", 0.2],
    [cue("Four years later"), "fire-synth.mp3", 0.14, 7],
    [cue("And the ruler himself"), "sea-waves-synth.mp3", 0.14, 7],
    [cue("Yet within two"), "whoosh-soft-synth1.mp3", 0.16],
    [cue("forced China"), "whoosh-soft-synth2.mp3", 0.14],
    [cue("tricked Christopher"), "sea-waves-synth1.mp3", 0.12, 4],
    [cue("To understand how"), "wind-synth.mp3", 0.12, 6],
    [cue("Picture an ocean"), "gallop-synth.mp3", 0.16, 4],
    [cue("In winter"), "wind-synth1.mp3", 0.14, 5],
    [cue("constantly raiding"), "gallop-synth1.mp3", 0.18, 4],
    // Part 2
    [cue("nine years") + 0.6, "arrow.mp3", 0.18],
    [cue("Steppe hospitality"), "fire-synth.mp3", 0.12, 6],
    [cue("slipped poison") + 0.8, "drip.mp3", 0.2],
    [cue("Temujin rushed home"), "gallop-synth2.mp3", 0.16, 4],
    [cue("One morning"), "creak.mp3", 0.16],
    [cue("abandoned the family"), "wind-synth2.mp3", 0.14, 6],
    [cue("Most families died"), "wind-synth.mp3", 0.14, 5],
    [cue("bent needles") + 0.6, "splash.mp3", 0.16],
    [cue("marmots") + 0.4, "arrow1.mp3", 0.16],
    ...P4_SFX,
    ...P5_SFX,
    ...P6_SFX,
    ...P7_SFX,
    ...P8_SFX,
    ...P9_SFX,
    ...P10_SFX,
    ...P11_SFX,
    ...P12_SFX,
    ...P13_SFX,
    ...P14_SFX,
    ...P15_SFX,
    ...P16_SFX,
    ...P17_SFX,
    ...P18_SFX,
    ...P19_SFX,
    ...P20_SFX,
    ...P21_SFX,
    ...P22_SFX,
    ...P23_SFX,
    ...P24_SFX,
    ...P25_SFX,
    ...P26_SFX,
    ...P27_SFX,
    ...P28_SFX,
  ];
  return (
    <>
      <Audio src={staticFile("stories/06_MongolEmpire/voiceover.wav")} />
      {MUSIC.map(([from, to, name], i) => (
        <Sequence key={name + i} from={f(from)} durationInFrames={f(to - from + 1.5)}>
          <Audio
            src={staticFile(`stories/06_MongolEmpire/bgm/${name}.wav`)}
            loop
            volume={(fr) => MUSIC_VOL * interpolate(fr, [0, f(1.5), f(to - from), f(to - from + 1.5)], [i === 0 ? 1 : 0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
        </Sequence>
      ))}
      {sfx.map(([at, file, vol, len], i) => (
        <Sequence key={i} from={f(at)} durationInFrames={f(len ?? 2.5)}>
          <Audio src={staticFile(`stories/06_MongolEmpire/sfx/${file}`)} volume={vol * SFX_GAIN} />
        </Sequence>
      ))}
      {SHOTS.flatMap((s) => s.labels?.({ t: 0, lt: 0, dur: 1, k: 0, frame: 0, lf: 0, cue, talk: () => 0, start: 0 }) ?? [])
        .filter((l) => l.at > 0.5)
        .map((l, i) => (
          <Sequence key={`p${i}`} from={f(l.at)} durationInFrames={20}>
            <Audio src={staticFile(`stories/06_MongolEmpire/sfx/${POPS[i % POPS.length]}`)} volume={0.08} />
          </Sequence>
        ))}
    </>
  );
};

export const MongolFilm: React.FC = () => (
  <AbsoluteFill>
    <ShotFilm shots={RESOLVED} end={Math.max(LAST + 4, PART_ENDS[PART_ENDS.length - 1] + 0.5)} fps={MN_FPS} cues={cues} />
    <MnAudio />
  </AbsoluteFill>
);

export const PART1_FRAMES = Math.round(PART_ENDS[0] * MN_FPS);
export type { Cam };
