// 06 Mongol Empire — PART 24 ("Here is a killer modern twist" → "In the 1330s"): the barge hulls, the edge of the map,
// the Pax Mongolica, the first globalization, Rabban Bar Sauma goes west, "microscopic hitchhikers".
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Box, Cyl, Patch } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, animal, horse, makeCues, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { CAST, clanRider, townsman, townswoman } from "./cast";
import { GerInside, Globe, Palace, Steppe, faceLon } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const diver: Look = { skin: "#f0c8a8", hair: "#3a2a20", hairStyle: "short", hat: "helm", hatColor: "#2fa4b5", hatTrim: "#f2c14e", garment: "tunic", coat: "#2b2b33", sash: "#f2c14e", legs: "#2b2b33", boots: "#e0453a" };
const marco: Look = { skin: "#f0c8a8", hair: "#8a5a33", hairStyle: "short", hat: "venetian", hatColor: "#c8302c", garment: "tunic", coat: "#2f5fa8", sash: "#f2c14e", beard: "short", beardColor: "#8a5a33", legs: "#c8302c", boots: "#5b3a24" };
const sauma: Look = { skin: "#e0b088", hair: "#1f1a17", hairStyle: "tonsure", hat: "hood", hatColor: "#2b2523", garment: "robe", coat: "#2b2523", trim: "#f2c14e", sash: "#f2c14e", beard: "long", moustache: "thin", legs: "#2b2523" };
const ilkhan: Look = { ...clanRider(1, 40), hat: "fur", hatColor: "#3a3330", hatTrim: "#f2c14e", armour: null, coat: "#3a3330", trim: "#f2c14e", sash: "#c8302c", moustache: "big", beard: "short" };
const pope: Look = { skin: "#f0c8a8", hair: "#e8e4dc", hairStyle: "short", hat: "hood", hatColor: "#f4efe3", garment: "robe", coat: "#f4efe3", cloak: "#c8302c", trim: "#f2c14e", sash: "#f2c14e", beard: "short", beardColor: "#e8e4dc", legs: "#f4efe3" };
const philip: Look = { skin: "#f0c8a8", hair: "#e8d29a", hairStyle: "long", hat: "crown", hatColor: "#f2c14e", garment: "robe", coat: "#2f5fa8", cloak: "#2f5fa8", trim: "#f2c14e", sash: "#f2c14e", legs: "#2f5fa8" };
const edward: Look = { skin: "#f0c8a8", hair: "#8a5a33", hairStyle: "short", hat: "crown", hatColor: "#f2c14e", garment: "robe", coat: "#c8302c", cloak: "#c8302c", trim: "#f2c14e", sash: "#f2c14e", beard: "short", legs: "#c8302c" };
const astronomer: Look = { ...townsman(7), hat: "turban", hatColor: "#2fa4b5", coat: "#2f7d6a", beard: "long" };
const doctor: Look = { skin: "#e8bf98", hair: "#1f1a17", hairStyle: "bun", hat: "jin", garment: "robe", coat: "#3e8c5a", trim: "#f4efe3", sash: "#f4efe3", beard: "goatee", legs: "#3a3a4a" };
const tropicMongol = (i: number): Look => ({ ...clanRider(0, i + 200), coat: "#4a5a7a" });
const bandit = (i: number): Look => ({ ...CAST.tatar, coat: ["#3a3330", "#5b4a3e"][i % 2], hat: "wrap", hatColor: "#2b2523" });

// ---------- sets ----------
const Wreck: React.FC = () => (
  <group>
    <Patch p={[0, 0, 0]} rad={60} seg={24} c="#bfe6e6" />
    <group rotation={[0, 0.4, 0.25]} position={[0, 0.4, -1]}>
      <Box p={[-1.6, 0, 0]} s={[2.6, 0.5, 1.8]} c="#8a5a33" />
      <Box p={[1.8, 0.1, 0.3]} s={[2.2, 0.5, 1.6]} c="#9a6a3a" r={[0, 0.5, 0.3]} />
    </group>
    {[[-4, 2], [3.5, 1.5], [5, -3], [-5, -2.5]].map(([x, z], i) => (
      <Cyl key={i} p={[x, 0.2, z]} rt={0.12} rb={0.12} h={2.4} seg={6} c="#a8763e" r={[Math.PI / 2, i, 0]} />
    ))}
  </group>
);

const Palm: React.FC<{ p: [number, number, number]; h?: number; lean?: number }> = ({ p, h = 4, lean = 0.12 }) => (
  <group position={p} rotation={[0, 0, lean]}>
    <Cyl p={[0, h / 2, 0]} rt={0.12} rb={0.2} h={h} seg={7} c="#8a6a44" />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <group key={i} position={[0, h - 0.05, 0]} rotation={[0, (i * Math.PI) / 3, 0]}>
        <Box p={[0.9, -0.12, 0]} s={[1.9, 0.06, 0.55]} c={i % 2 ? "#2f9a4a" : "#3fb35a"} r={[0, 0, -0.32]} />
      </group>
    ))}
  </group>
);
const Jungle: React.FC = () => (
  <group>
    <Patch p={[0, 0, 0]} rad={120} seg={36} c="#5fae4a" />
    <Patch p={[0, 0.03, 1]} w={2.6} d={40} c="#a8865a" />
    {[[-4.5, -1, 4.2], [4.6, -0.5, 3.6], [-7, -5, 5], [7.5, -6, 4.6], [-2.6, -8, 4.4], [2.8, -10, 5.2], [-10, -12, 5], [10, -13, 4.8], [-5.5, 2.8, 3.4], [6.2, 3, 3.8]].map(([x, z, h], i) => (
      <Palm key={i} p={[x, 0, z]} h={h} lean={(i % 2 ? -1 : 1) * 0.1} />
    ))}
    {[[-3.4, -3], [3.6, -4], [-6, 0.5], [5.4, 0.6]].map(([x, z], i) => (
      <Box key={i} p={[x, 0.35, z]} s={[1.6, 0.7, 1.2]} c="#2f8a3e" r={[0, i, 0]} />
    ))}
  </group>
);

// ---------- overlays ----------
const Fish: React.FC<{ t: number }> = ({ t }) => (
  <g style={SH}>
    {[0, 1, 2, 3, 4].map((i) => {
      const x = ((t * (60 + i * 14) + i * 420) % 2200) - 140;
      const y = 300 + i * 120 + Math.sin(t * 2 + i) * 18;
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${0.7 + (i % 3) * 0.2})`}>
          <ellipse rx={40} ry={20} fill={["#ff8a3a", "#f2c14e", "#ff5a7a", "#3ad1c8", "#ffb03a"][i]} />
          <path d="M -36 0 L -64 -18 L -64 18 Z" fill={["#ff8a3a", "#f2c14e", "#ff5a7a", "#3ad1c8", "#ffb03a"][i]} />
          <circle cx={22} cy={-5} r={5} fill="#1f1a17" />
        </g>
      );
    })}
  </g>
);
const Hulls: React.FC<{ k: number; t: number; at: number }> = ({ k, t, at }) => (
  <g opacity={clamp01(k * 3)} style={SH}>
    <g transform="translate(560 560)">
      <rect x={-300} y={-220} width={600} height={440} rx={20} fill="rgba(255,250,240,0.93)" />
      <path d="M -200 -40 L 200 -40 L 180 40 L -180 40 Z" fill="#8a5a33" />
      <text y={140} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={44} fill="#c8302c">flat river barge ✗</text>
    </g>
    <g transform="translate(1360 560)" opacity={clamp01((t - at) * 3)}>
      <rect x={-300} y={-220} width={600} height={440} rx={20} fill="rgba(255,250,240,0.93)" />
      <path d="M -200 -60 L 200 -60 Q 120 60 0 110 Q -120 60 -200 -60 Z" fill="#5b3a24" />
      <text y={170} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={44} fill="#3e8c5a">deep-keeled ship ✓</text>
    </g>
  </g>
);
const Platter: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} style={SH}>
    <ellipse rx={70} ry={16} fill="#f2c14e" stroke="#a87a1e" strokeWidth={5} />
    <ellipse cy={-4} rx={44} ry={8} fill="#ffe08a" />
  </g>
);
const Goods: React.FC<{ t: number; items: [string, number][]; dir: 1 | -1 }> = ({ t, items, dir }) => (
  <g style={SH}>
    {items.map(([n, at], i) => {
      const k = clamp01((t - at) / 2.2);
      if (t < at) return null;
      const x = dir > 0 ? 300 + k * 1200 : 1600 - k * 1200;
      return (
        <g key={n} transform={`translate(${x} ${300 + (i % 3) * 140})`} opacity={clamp01((t - at) * 3)}>
          <rect x={-150} y={-46} width={300} height={92} rx={22} fill={["#2f5fa8", "#c8302c", "#3e8c5a", "#e8a23a", "#7a3f9a"][i % 5]} />
          <text y={14} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={40} fill="#fff">{n}</text>
        </g>
      );
    })}
  </g>
);
const Rat: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`} style={SH}>
    <ellipse rx={70} ry={36} fill="#6f6862" />
    <circle cx={64} cy={-16} r={26} fill="#6f6862" />
    <circle cx={72} cy={-40} r={12} fill="#8a807a" />
    <circle cx={80} cy={-18} r={5} fill="#1f1a17" />
    <path d={`M -70 0 Q -140 ${-30 + Math.sin(t * 6) * 16} -180 10`} stroke="#8a807a" strokeWidth={8} fill="none" />
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={-20 + i * 26 + Math.sin(t * 20 + i) * 6} cy={-44 - Math.abs(Math.sin(t * 9 + i)) * 40} r={7} fill="#3a2a20" />
    ))}
  </g>
);

const gerLight = (c: { t: number }) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />;
const SPACE = () => (
  <>
    <directionalLight position={[-12, 8, 20]} intensity={2.6} color="#ffffff" />
    <ambientLight intensity={0.9} />
  </>
);
const UNDER = "rgba(30,160,230,0.22)";

export const SHOTS_P24: ShotDef[] = [
  // "Here is a killer modern twist: underwater archaeologists recently excavated the sunken wrecks of Kublai's 1281 fleet—"
  {
    at: "Here is a killer",
    set: () => <Wreck />,
    sky: "day",
    range: "none",
    tint: UNDER,
    over: (c) => <Fish t={c.t} />,
    cam: [orbit([0, 1.2, 0], 9, 15, 30, 42), orbit([0, 1.2, 0], 8, 10, 30, 42)],
    actors: (c) => [toon(diver, 2.6, 1.6, { mood: "surprised", mouth: "o", lArm: A([90, 30]), look: [-0.8, 0.4] }, { y: 0.4 + Math.sin(c.t * 1.5) * 0.15, frame: T(c), seed: 2500 })],
    labels: (c) => [L("a modern twist", c.start + 0.2, 90, 170, { size: 64 }), L("the 1281 wrecks, excavated", cue("sunken wrecks", c.start - 1), 90, 280, { size: 56 })],
  },
  {
    at: "and discovered the gods",
    set: () => <Wreck />,
    sky: "day",
    range: "none",
    tint: UNDER,
    over: (c) => <Fish t={c.t} />,
    blur: 4,
    cam: [orbit([0, 1.0, 0], 6, -10, 32, 40), orbit([0, 1.0, 0], 5.6, -6, 32, 40)],
    labels: (c) => [L("the gods had help:", c.start + 0.2, 90, 170, { size: 62 }), L("terrible procurement", cue("terrible procurement", c.start - 1), 90, 280, { size: 66 })],
  },
  // "Desperate to build thousands of ships in a hurry, Kublai forced Chinese shipyards to churn out flat-bottomed river barges instead of deep-keeled ocean vessels."
  {
    at: "Desperate to build",
    set: () => <Wreck />,
    sky: "day",
    range: "none",
    tint: UNDER,
    blur: 8,
    cam: [orbit([0, 1.0, 0], 6, 0, 32, 40), orbit([0, 1.0, 0], 6, 0, 32, 40)],
    over: (c) => <Hulls k={c.t - cue("flat-bottomed", c.start - 1) + 0.3} t={c.t} at={cue("deep-keeled", c.start - 1)} />,
    labels: (c) => [L("built in a hurry", c.start + 0.2, 90, 170, { size: 62 })],
  },
  // "Built cheaply, packed tightly, and completely unsuited for open seas, they snapped like matchsticks the second the waves rose."
  {
    at: "Built cheaply",
    set: () => <Wreck />,
    sky: "day",
    range: "none",
    tint: UNDER,
    over: (c) => <Fish t={c.t} />,
    cam: [orbit([0, 1.2, 0], 8, 30, 30, 42), orbit([0, 1.2, 0], 7.4, 24, 30, 42)],
    labels: (c) => [L("cheap · overloaded · not for open sea", c.start + 0.2, 90, 170, { size: 52 }), L("snapped like matchsticks", cue("snapped like matchsticks", c.start - 1), 90, 270, { size: 62 })],
  },
  // "Soon after, Kublai's tropical expeditions into Vietnam and Java failed in heat, jungle ambushes, and disease."
  {
    at: "Soon after Kublai's",
    set: () => <Jungle />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.4, 0], 8, 0, 5, 40), orbit([0, 1.4, 0], 7.4, 0, 5, 40)],
    actors: (c) => [0, 1, 2].map((i) => toon(tropicMongol(i), -1.8 + i * 1.8, 0.4 + (i % 2) * 0.4, { walk: c.t * 3 + i, mood: i === 1 ? "sad" : "worried", mouth: "frown", sweat: true, rProp: "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 2510 + i })),
    labels: (c) => [L("vietnam · java", cue("Vietnam and Java", c.start - 1), 90, 170, { size: 62 }), L("heat · ambushes · disease", cue("failed in heat", c.start - 1), 90, 280, { size: 56 })],
  },
  // "At long last, the unstoppable empire had hit the edge of the map."
  {
    at: "At long last",
    set: (c) => <Globe spin={faceLon(90 - c.k * 30)} empire={1} />,
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 2, 20], target: [0, 1.6, 0], fov: 34 }, { pos: [0, 2, 19], target: [0, 1.6, 0], fov: 34 }],
    labels: (c) => [L("the edge of the map", c.start + 0.2, 90, 170, { size: 66 })],
  },
  // "Yet for nearly a century after the bloodshed settled, the Mongol world delivered its strangest, greatest paradox: the Pax Mongolica— the Mongol Peace."
  {
    at: "Yet for nearly a century",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-1 + c.lt * 1.2, 2, 11], target: [-1 + c.lt * 1.2, 1.3, 2], fov: 40 }),
    actors: (c) => [...[0, 1, 2].map((i) => animal("camel", -3 + c.lt * 1.3 + i * 2.8, 2.6 + (i % 2) * 0.4, { walking: true, phase: c.t * 5 + i, frame: T(c), load: ["#d9542c", "#2fa4b5", "#e8a23a"][i] })), toon(townsman(3), 5.4 + c.lt * 1.3, 3.6, { walk: c.t * 5, mood: "happy", mouth: "smile" }, { frame: T(c), seed: 2520 })],
    labels: (c) => [L("nearly a century of…", c.start + 0.3, 90, 170, { size: 60 }), L("the pax mongolica", cue("Pax Mongolica", c.start - 1), 90, 270, { size: 72 }), L("“the mongol peace”", cue("the Mongol Peace", c.start - 1), 90, 380, { size: 58 })],
  },
  // "Because one extended family controlled nearly the entire landmass from the Pacific Ocean to the Black Sea,"
  {
    at: "Because one extended",
    set: (c) => <Globe spin={faceLon(70 - c.k * 40)} empire={1} />,
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 3, 19], target: [0, 2.6, 0], fov: 34 }, { pos: [0, 3, 18], target: [0, 2.6, 0], fov: 34 }],
    labels: (c) => [L("pacific ↔ black sea", cue("Pacific Ocean", c.start - 1), 90, 170, { size: 64 }), L("one family", c.start + 0.3, 90, 280, { size: 58 })],
  },
  // "bandits were hunted down, taxes were standardized, and the Silk Road became safer than at any point in human history."
  {
    at: "bandits were hunted",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 1.4, 3], 8, 0, 5, 40), orbit([0, 1.4, 3], 7.4, 0, 5, 40)],
    actors: (c) => [...[0, 1].map((i) => toon(bandit(i), 0.6 + i * 1.4, 3.2, { mood: "scared", mouth: "o", tied: true }, { frame: T(c), seed: 2530 + i, flip: true })), toon(clanRider(0, 205), -2, 3.2, { mood: "smug", mouth: "smirk", rProp: "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 2535 })],
    labels: (c) => [L("bandits: hunted", c.start + 0.2, 90, 170, { size: 60 }), L("taxes: standardized", cue("taxes were standardized", c.start - 1), 90, 260, { size: 58 }), L("the silk road: safe", cue("SilkRoad", c.start - 1), 90, 350, { size: 58 })],
  },
  // "Contemporary chroniclers joked that a young woman carrying a golden platter on her head could walk from Persia to China untouched."
  {
    at: "Contemporary chroniclers",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "desert",
    cam: (c) => ({ pos: [-1 + c.lt * 1.0, 1.7, 7], target: [-1 + c.lt * 1.0, 1.4, 2], fov: 40 }),
    actors: (c) => [toon(townswoman(2), -1 + c.lt * 1.1, 2.4, { walk: c.t * 5, mood: "happy", mouth: "smile", lArm: A([150, 30]) }, { frame: T(c), seed: 2540 })],
    over: (c, project) => {
      const p = project([-1 + c.lt * 1.1, 1.7, 2.4]);
      return <Platter x={p.x} y={p.y} s={p.ppm / 240} />;
    },
    labels: (c) => [L("a golden platter on her head", cue("golden platter", c.start - 1), 90, 170, { size: 56 }), L("persia → china, untouched", cue("Persia to China", c.start - 1), 90, 980, { size: 56 })],
  },
  // "Along those guarded roads surged the first true wave of globalization. Chinese woodblock printing, compasses, playing cards, and gunpowder weapons flowed west into Europe."
  {
    at: "Along those guarded",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    blur: 8,
    cam: [orbit([0, 1.4, 3], 7, 0, 3, 38), orbit([0, 1.4, 3], 7, 0, 3, 38)],
    over: (c) => <Goods t={c.t} dir={-1} items={[["printing", cue("woodblock printing", c.start - 1)], ["compasses", cue("compasses", c.start - 1)], ["playing cards", cue("playing cards", c.start - 1)], ["gunpowder", cue("gunpowder weapons", c.start - 1)]]} />,
    labels: (c) => [L("the first globalization", c.start + 0.2, 90, 170, { size: 64 }), L("← west, to europe", cue("flowed west", c.start - 1), 90, 980, { size: 58 })],
  },
  // "Persian astronomers built observatories in Beijing; Chinese doctors practiced in Baghdad."
  {
    at: "Persian astronomers",
    set: () => <Palace />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 1.4, -0.4], 6.4, 0, 3, 38), orbit([0, 1.4, -0.4], 5.8, 0, 3, 38)],
    actors: (c) => [toon(astronomer, -1.0, -0.4, { mood: "happy", mouth: "smile", lProp: "scroll", lArm: A([40, 90]), rArm: A([140, 20]), look: [0.4, -0.6] }, { frame: T(c), seed: 2550 }), toon(doctor, 1.0, -0.4, { mood: "happy", mouth: "smile", rProp: "book", rArm: A([40, 90]), look: [-0.6, 0] }, { frame: T(c), seed: 2551, flip: true })],
    labels: (c) => [L("persian astronomers → beijing", c.start + 0.2, 90, 170, { size: 54 }), L("chinese doctors → baghdad", cue("Chinese doctors", c.start - 1), 90, 260, { size: 54 })],
  },
  // "Pasta, noodles, spices, silks, and mathematical breakthroughs crossed continents at light speed."
  {
    at: "Pasta noodles",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    blur: 8,
    cam: [orbit([0, 1.4, 3], 7, 0, 3, 38), orbit([0, 1.4, 3], 7, 0, 3, 38)],
    over: (c) => <Goods t={c.t} dir={1} items={[["noodles", cue("noodles", c.start - 1)], ["spices", cue("spices", c.start - 1)], ["silks", cue("silks", c.start - 1)], ["mathematics", cue("mathematical", c.start - 1)]]} />,
    labels: (c) => [L("at light speed", cue("light speed", c.start - 1), 90, 980, { size: 62 })],
  },
  // "Everyone knows Marco Polo going east. Almost nobody knows the man who went the other way: Rabban Bar Sauma— a Nestorian Christian monk born near Beijing around 1220."
  {
    at: "Everyone knows Marco",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [c.lt * 2, 1.9, 10], target: [c.lt * 2, 1.4, 2], fov: 40 }),
    actors: (c) => [horse(HORSES.white, c.lt * 2.2, 2.6, { gait: "walk", phase: c.t * 6, frame: T(c), rider: { l: marco, a: { mood: "happy", mouth: "smile" } } })],
    labels: (c) => [L("marco polo → east", c.start + 0.2, 90, 170, { size: 62 })],
  },
  {
    at: "Almost nobody knows",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-c.lt * 2, 1.9, 10], target: [-c.lt * 2, 1.4, 2], fov: 40 }),
    actors: (c) => [horse(HORSES.dun, -c.lt * 2.2, 2.6, { gait: "walk", phase: c.t * 6, frame: T(c), flip: true, rider: { l: sauma, a: { mood: "happy", mouth: "smile", rProp: "scroll", rArm: A([60, 50]) } } })],
    labels: (c) => [L("← rabban bar sauma", cue("Rabban Bar Sauma", c.start - 1), 90, 170, { size: 62 }), L("nestorian monk, born near beijing", cue("Nestorian Christian", c.start - 1), 90, 280, { size: 52 })],
  },
  // "Starting out on a pilgrimage to Jerusalem, he ended up tapped as an official ambassador by the Mongol Ilkhan of Persia."
  {
    at: "Starting out on a pilgrimage",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0, 1.6, 4.2], target: [0, 1.0, 0.5], fov: 42 }, { pos: [0, 1.55, 3.9], target: [0, 1.0, 0.5], fov: 42 }],
    actors: (c) => [toon(ilkhan, -1.0, 0.4, { mood: "happy", mouth: "smile", rProp: "scroll", rArm: A([80, 20]), look: [0.8, 0] }, { frame: T(c), seed: 2560 }), toon(sauma, 1.0, 0.5, { mood: "surprised", mouth: "o", lArm: A([80, 20]), look: [-0.8, 0] }, { frame: T(c), seed: 2561, flip: true })],
    labels: (c) => [L("a pilgrim to jerusalem…", c.start + 0.2, 90, 170, { size: 58 }), L("…made the ilkhan's ambassador", cue("official ambassador", c.start - 1), 90, 280, { size: 54 })],
  },
  // "In 1287, this Chinese-born monk representing a Mongolian ruler traveled all the way to Europe— dining with the Pope in Rome, King Philip the Fair of France, and King Edward I of England in Gascony, trying to pitch a Mongol-Christian alliance against the Mamluks."
  {
    at: "In1287",
    set: () => (
      <group>
        <Steppe camp={false} />
        <Box p={[0, 0.8, 2.4]} s={[6, 0.12, 1.4]} c="#f4efe3" />
        <Box p={[0, 0.6, 3.12]} s={[6.04, 0.4, 0.06]} c="#c8302c" />
        {[-2.6, 2.6].map((x) => (
          <Box key={x} p={[x, 0.4, 2.4]} s={[0.15, 0.8, 1.2]} c="#7a5233" />
        ))}
      </group>
    ),
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.2, 2.0], 6.6, 0, 17, 40), orbit([0, 1.2, 2.0], 6.1, 0, 17, 40)],
    actors: (c) => [
      toon(sauma, -2.4, 1.6, { mood: "happy", mouth: "smile", rProp: "cup", rArm: A([60, 90]), look: [0.8, 0] }, { frame: T(c), seed: 2561 }),
      toon(pope, -0.8, 1.4, { mood: "happy", mouth: "smile", look: [-0.6, 0] }, { frame: T(c), seed: 2570, flip: true }),
      toon(philip, 0.8, 1.4, { mood: "neutral", mouth: "flat", look: [-0.6, 0] }, { frame: T(c), seed: 2571, flip: true }),
      toon(edward, 2.4, 1.6, { mood: "happy", mouth: "smile", rProp: "cup", rArm: A([60, 90]), look: [-0.8, 0] }, { frame: T(c), seed: 2572, flip: true }),
    ],
    labels: (c) => [L("1287: to europe", c.start + 0.1, 90, 170, { size: 62 }), L("pitch: an alliance vs the mamluks", cue("Mongol-Christian alliance", c.start - 1), 90, 280, { size: 50 }), L("the pope · philip iv · edward i", cue("the Pope in Rome", c.start - 1), 90, 990, { size: 52 })],
  },
  {
    at: "Seven hundred years ago",
    set: (c) => <Globe spin={faceLon(80 - c.k * 60)} empire={1} />,
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 3, 19], target: [0, 2.6, 0], fov: 34 }, { pos: [0, 3, 18], target: [0, 2.6, 0], fov: 34 }],
    labels: (c) => [L("the world shrank overnight", c.start + 0.2, 90, 170, { size: 62 })],
  },
  // "And that hyper-connection set up the darkest catastrophe of the Middle Ages."
  {
    at: "And that hyper-connection",
    set: () => <Steppe camp={false} />,
    sky: "night",
    range: "steppe",
    lights: () => <pointLight position={[0, 4, 6]} color="#cfe0ff" intensity={18} distance={20} />,
    cam: [orbit([0, 1.4, 3], 9, 0, 5, 40), orbit([0, 1.4, 3], 8.4, 0, 5, 40)],
    actors: (c) => [0, 1].map((i) => animal("camel", -1.6 + i * 3.2, 3 + i * 0.4, { frame: T(c), load: ["#d9542c", "#2fa4b5"][i] })),
    labels: (c) => [L("the darkest catastrophe", c.start + 0.2, 90, 170, { size: 66 })],
  },
  // "Highways that carry silk, spices, and diplomats also carry microscopic hitchhikers."
  {
    at: "Highways that carry",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.0, 3], 6, 0, 4, 38), orbit([0, 1.0, 3], 5.6, 0, 4, 38)],
    actors: (c) => [animal("camel", -1.2, 3, { frame: T(c), load: "#d9542c" })],
    over: (c) => <Rat x={1380} y={760} t={c.t} />,
    labels: (c) => [L("microscopic hitchhikers", cue("microscopic hitchhikers", c.start - 1), 90, 170, { size: 62 })],
  },
];

export const PART24_END = cue("In the 1330s") - 0.3;
export const P24_MUSIC: [number, number, string][] = [
  [cue("Here is a killer") - 1, cue("Yet for nearly a century"), "dark"],
  [cue("Yet for nearly a century"), cue("And that hyper-connection"), "steppe"],
  [cue("And that hyper-connection"), cue("In the 1330s") - 1, "dark"],
];
export const P24_SFX: [number, string, number, number?][] = [
  [cue("Here is a killer"), "sea-waves-synth1.mp3", 0.1, 5],
  [cue("Built cheaply") + 1.0, "pop-synth.mp3", 0.12],
  [cue("Yet for nearly a century"), "wind-synth.mp3", 0.08, 4],
  [cue("Along those guarded"), "whoosh-soft-synth.mp3", 0.12],
  [cue("Pasta noodles"), "whoosh-soft-synth1.mp3", 0.12],
  [cue("Almost nobody knows"), "gallop-synth.mp3", 0.1, 3],
  [cue("And that hyper-connection"), "wind-synth2.mp3", 0.12, 4],
];
