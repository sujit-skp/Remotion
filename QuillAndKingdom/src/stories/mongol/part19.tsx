// 06 Mongol Empire — PART 19 ("His warm-up target" → "In one week, five centuries"): the Assassins and Alamut (1256),
// Baghdad and the House of Wisdom, the Caliph's bubble, the siege and sack (1258), the Tigris, the Caliph's end.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Box, Cone, Patch } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, Projector, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, corpse, fire, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { CAST, clanRider, townsman, townswoman } from "./cast";
import { Trebuchet } from "./part10";
import { RugRoll } from "./part5";
import { CityWall, Palace, RiverValley, Steppe } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const hulagu: Look = { ...clanRider(1, 33), hat: "helm", hatColor: "#8f9aa4", hatTrim: "#c99a2e", plume: "#3a3330", armour: "lamellar", armourColor: "#5b5552", coat: "#3a3330", sash: "#c8302c", moustache: "big", beard: "short" };
const assassin = (i: number): Look => ({ skin: ["#c98f66", "#d9a07a"][i % 2], hair: "#1f1a17", hairStyle: "short", hat: "hood", hatColor: "#f4efe3", garment: "robe", coat: "#f4efe3", sash: "#c8302c", beard: "short", legs: "#3a3330" });
const sultan: Look = { ...CAST.shah, coat: "#2f7d6a", hatColor: "#f4efe3", plume: "#c8302c" };
const crusader: Look = { skin: "#f0c8a8", hair: "#8a5a33", hairStyle: "short", hat: "knight", hatColor: "#a9b3bd", garment: "tunic", coat: "#a9b3bd", armour: "mail", armourColor: "#a9b3bd", surcoat: "#f4efe3", crossColor: "#c8302c", legs: "#7f8a96", boots: "#4a4a4a" };
const caliph: Look = { skin: "#d9a07a", hair: "#1f1a17", hairStyle: "short", hat: "turban", hatColor: "#2b2523", hatTrim: "#f2c14e", plume: "#f4efe3", garment: "robe", coat: "#2b2523", coat2: "#1f1a17", trim: "#f2c14e", sash: "#f2c14e", beard: "full", moustache: "big", legs: "#2b2523" };
const scholar = (i: number): Look => townsman(i + 6, { hat: "turban", hatColor: "#f4efe3", coat: ["#2f7d6a", "#3f6fb0", "#7a3f6a"][i % 3], beard: "long" });
const engineer: Look = { skin: "#e8bf98", hair: "#1f1a17", hairStyle: "bun", hat: "jin", garment: "tunic", coat: "#2f5fa8", sash: "#f4efe3", legs: "#3a3a4a" };
const abbasid = (i: number): Look => ({ ...CAST.guard, coat: ["#2b2523", "#3a3330"][i % 2], sash: "#f2c14e", moustache: i % 2 ? "big" : "thin" });

// ---------- sets ----------
export const Alamut: React.FC<{ burning?: boolean }> = ({ burning }) => (
  <group>
    <Patch p={[0, 0, 0]} rad={220} seg={36} c="#b8a77a" />
    <Cone p={[0, 11, -22]} rad={16} h={22} seg={7} c="#8a7a62" />
    <Cone p={[-22, 7, -34]} rad={14} h={14} seg={6} c="#9a8a6e" />
    <Cone p={[24, 8, -36]} rad={15} h={16} seg={6} c="#9a8a6e" />
    <group position={[0, 18.6, -22]}>
      <Box p={[0, 1.6, 0]} s={[5, 3.2, 4]} c={burning ? "#6f6458" : "#c9b48e"} />
      <Box p={[-2.6, 2.6, 0]} s={[1.6, 5.2, 1.6]} c={burning ? "#5f5448" : "#b8a07a"} />
      <Box p={[2.6, 2.4, 0.4]} s={[1.6, 4.8, 1.6]} c={burning ? "#5f5448" : "#b8a07a"} />
    </group>
  </group>
);

// ---------- overlays ----------
const Bubble: React.FC<{ x: number; y: number; r: number; t: number }> = ({ x, y, r, t }) => (
  <g opacity={0.85}>
    <circle cx={x} cy={y} r={r + Math.sin(t * 3) * 6} fill="rgba(180,220,255,0.18)" stroke="#d8f0ff" strokeWidth={8} />
    <path d={`M ${x - r * 0.55} ${y - r * 0.55} q ${r * 0.2} ${-r * 0.2} ${r * 0.45} ${-r * 0.22}`} stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);
const Wisdom: React.FC<{ t: number; at: number[] }> = ({ t, at }) => {
  const items: [string, React.ReactNode][] = [
    ["greek philosophy", <path key="a" d="M -30 30 L -30 -20 M 0 30 L 0 -20 M 30 30 L 30 -20 M -42 -24 L 42 -24 L 0 -46 Z M -42 34 L 42 34" stroke="#5b4a3e" strokeWidth={8} fill="none" />],
    ["medicine", <path key="b" d="M -12 -40 h 24 v 28 h 28 v 24 h -28 v 28 h -24 v -28 h -28 v -24 h 28 Z" fill="#c8302c" />],
    ["the stars", <path key="c" d="M 0 -44 L 12 -12 L 44 -12 L 18 8 L 28 40 L 0 20 L -28 40 L -18 8 L -44 -12 L -12 -12 Z" fill="#f2c14e" />],
    ["algebra", <text key="d" y={16} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={48} fill="#2f5fa8">x²+y</text>],
  ];
  return (
    <g style={SH}>
      {items.map(([n, icon], i) => (
        <g key={n} transform={`translate(${1520} ${200 + i * 200})`} opacity={clamp01((t - at[i]) * 4)}>
          <circle r={70} fill="#fffaf0" stroke="#2b211b" strokeWidth={5} />
          {icon}
          <text x={-100} y={14} textAnchor="end" fontFamily={LABEL_FONT} fontWeight={800} fontSize={44} fill="#fff">{n}</text>
        </g>
      ))}
    </g>
  );
};
const BooksFalling: React.FC<{ t: number; project: Projector }> = ({ t, project }) => (
  <g>
    {Array.from({ length: 8 }).map((_, i) => {
      const ph = (t * 0.6 + i * 0.13) % 1;
      const p = project([-6 + i * 1.7, 4 - ph * 4, -2.5]);
      return (
        <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${ph * 200 + i * 30}) scale(${p.ppm / 120})`} opacity={1 - ph * 0.5}>
          <rect x={-22} y={-30} width={44} height={60} rx={4} fill={["#7a2f28", "#2f5fa8", "#3e8c5a", "#c99a2e"][i % 4]} />
          <rect x={-16} y={-24} width={32} height={48} fill="#f7e8c6" opacity={0.6} />
        </g>
      );
    })}
  </g>
);
const GoldPile: React.FC<{ k: number }> = ({ k }) => (
  <g transform="translate(1380 760)" opacity={clamp01(k * 3)} style={SH}>
    {Array.from({ length: 16 }).map((_, i) => {
      const row = Math.floor(i / 6);
      return <ellipse key={i} cx={(i % 6) * 70 - 175 + row * 35} cy={-row * 40} rx={40} ry={16} fill="#f2c14e" stroke="#a87a1e" strokeWidth={5} />;
    })}
    <rect x={-90} y={-200} width={180} height={110} rx={10} fill="#c99a2e" stroke="#7a5a12" strokeWidth={6} />
  </g>
);

const baghdad = () => <Palace />;
const baghdadBurned = () => <Palace burned />;

export const SHOTS_P19: ShotDef[] = [
  // "His warm-up target was a group that had terrified Muslim sultans and Christian crusaders alike for nearly two hundred years:"
  {
    at: "His warm-up target",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "alpine",
    cam: [orbit([0, 1.5, 3.6], 7, 0, 4, 38), orbit([0, 1.5, 3.6], 6.4, 0, 4, 38)],
    actors: (c) => [toon(sultan, -1.8, 3.6, { mood: "scared", mouth: "o", sweat: true, look: [0.8, 0] }, { frame: T(c), seed: 2000 }), toon(crusader, 1.8, 3.6, { mood: "scared", mouth: "o", sweat: true, look: [-0.8, 0] }, { frame: T(c), seed: 2001, flip: true }), toon(assassin(0), 0, 1.8, { mood: "sly", mouth: "smirk", rProp: "sword", rArm: A([20, 40]) }, { frame: T(c), seed: 2002 })],
    labels: (c) => [L("feared by sultans & crusaders", c.start + 0.2, 90, 170, { size: 58 })],
  },
  // "the Nizari Ismailis— better known in the West as the Assassins."
  {
    at: "the Nizari",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "alpine",
    blur: 3,
    cam: [orbit([0, 1.55, 3.6], 3.0, 0, 2, 34), orbit([0, 1.55, 3.6], 2.7, 0, 2, 34)],
    actors: (c) => [toon(assassin(0), 0, 3.6, { mood: "sly", mouth: "smirk", rProp: "sword", rArm: A([60, 90]) }, { frame: T(c), seed: 2002 })],
    labels: (c) => [L("nizari ismailis", c.start + 0.2, 1180, 170, { size: 64 }), L("“the assassins”", cue("Assassins", c.start - 1), 1180, 280, { size: 70 })],
  },
  // "Operating from supposedly impregnable eagle-nest fortresses high in the mountains of Iran, they had built an empire on political murder."
  {
    at: "Operating from",
    set: () => <Alamut />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 13, -16], 44, 0, 6, 42), orbit([0, 13.5, -17], 40, 0, 6, 42)],
    labels: (c) => [L("eagle-nest fortresses", c.start + 0.2, 90, 170, { size: 62 }), L("built on political murder", cue("political murder", c.start - 1), 90, 980, { size: 58 })],
  },
  // "Hulagu didn't care about their reputation. His Chinese engineers hauled catapults up sheer cliffs"
  {
    at: "Hulagu didn't care",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "alpine",
    blur: 3,
    cam: [orbit([0, 1.55, 3.6], 3.0, 8, 2, 34), orbit([0, 1.55, 3.6], 2.7, 6, 2, 34)],
    actors: (c) => [toon(hulagu, 0, 3.6, { mood: "smug", mouth: "smirk", rArm: A([100, 140]) }, { frame: T(c), seed: 2010 })],
    labels: (c) => [L("hulagu doesn't care", c.start + 0.2, 1180, 170, { size: 60 })],
  },
  {
    at: "His Chinese engineers hauled",
    set: (c) => (
      <group>
        <Alamut />
        <Trebuchet p={[-6 + c.lt * 0.4, 4.2 + c.lt * 0.5, -10]} a={-0.6} face={Math.PI} />
      </group>
    ),
    sky: "day",
    range: "desert",
    cam: [orbit([-4, 5, -10], 16, 20, 4, 42), orbit([-4, 5, -10], 14, 14, 4, 42)],
    actors: (c) => [0, 1, 2].map((i) => toon(engineer, -8 + i * 1.3 + c.lt * 0.4, -8.4, { walk: c.t * 3 + i, mood: "worried", mouth: "grit", lArm: A([150, 40]), rArm: A([150, 40]), sweat: true }, { y: 3.2 + c.lt * 0.5, frame: T(c), seed: 2020 + i })),
    labels: (c) => [L("catapults up sheer cliffs", c.start + 0.2, 90, 170, { size: 60 })],
  },
  // "and pounded their legendary mountain stronghold of Alamut into submission in 1256."
  {
    at: "and pounded their",
    set: () => <Alamut burning />,
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 15.5, -19], 30, 0, 6, 42), orbit([0, 15.5, -19], 27, 0, 6, 42)],
    actors: (c) => [fire([-1.6, 21.2, -22], c.t, 2.2, 1), fire([2.2, 21.8, -21.6], c.t, 1.8, 2), smoke([0, 25, -22], c.t, 3, 3.4, "#3f3a36", 0.6)],
    labels: (c) => [L("alamut, 1256", cue("Alamut", c.start - 1), 90, 170, { size: 72 })],
  },
  // "A secret society that had haunted kings for two centuries was erased in one season."
  {
    at: "A secret society",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "alpine",
    cam: [orbit([0, 1.0, 3], 8, 10, 10, 40), orbit([0, 1.0, 3], 7.2, 6, 10, 40)],
    actors: (c) => [0, 1, 2].map((i) => corpse(assassin(i), -2.6 + i * 2.6, 3 + (i % 2) * 1.2, { frame: T(c), seed: 2030 + i, k: i % 2 ? -1 : 1, arrows: 1 + (i % 2), pool: i % 2 === 0 })),
    labels: (c) => [L("erased in one season", cue("one season", c.start - 1), 90, 170, { size: 66 })],
  },
  // "Then Hulagu turned toward the crown jewel of the Islamic world: Baghdad."
  {
    at: "Then Hulagu turned",
    set: baghdad,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 6, -6], 28, 15, 10, 40), orbit([0, 6, -6], 24, 10, 9, 40)],
    labels: (c) => [L("baghdad", cue("Baghdad", c.start - 1), 90, 170, { size: 90 }), L("crown jewel of the islamic world", cue("crown jewel", c.start - 1), 90, 290, { size: 52 })],
  },
  // "For five hundred years, Baghdad had been the capital of the Abbasid Caliphate— arguably the smartest city on the planet."
  {
    at: "For five hundred years",
    set: baghdad,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 3.5, -4], 20, -15, 8, 42), orbit([0, 3.5, -4], 18, -10, 8, 42)],
    actors: (c) => [0, 1, 2, 3].map((i) => toon(i % 2 ? townswoman(i) : scholar(i), -3 + i * 2, 1 + (i % 2) * 0.6, { walk: c.t * 4 + i, mood: "happy", mouth: "smile", lProp: i % 2 ? null : "book", lArm: A([40, 100]) }, { frame: T(c), seed: 2040 + i, flip: i % 2 === 1 })),
    labels: (c) => [L("500 years: abbasid capital", c.start + 0.2, 90, 170, { size: 60 }), L("the smartest city on earth", cue("smartest city", c.start - 1), 90, 280, { size: 56 })],
  },
  // "Inside its famed libraries and the legacy of the House of Wisdom, scholars had preserved Greek philosophy, pioneered modern medicine, mapped the stars, and literally invented algebra."
  {
    at: "Inside its famed",
    set: baghdad,
    sky: "desert",
    range: "desert",
    cam: [orbit([-2, 1.4, -1], 7.5, 10, 4, 40), orbit([-2, 1.4, -1], 6.8, 6, 4, 40)],
    actors: (c) => [0, 1, 2].map((i) => toon(scholar(i), -4 + i * 1.8, -1 + (i % 2) * 0.4, { mood: "happy", mouth: "smile", lProp: "book", lArm: A([40, 100]), rArm: A([60, 120]), look: [0.3, 0.4] }, { frame: T(c), seed: 2050 + i })),
    over: (c) => <Wisdom t={c.t} at={[cue("Greek philosophy", c.start - 1), cue("modern medicine", c.start - 1), cue("mapped the stars", c.start - 1), cue("invented algebra", c.start - 1)]} />,
    labels: (c) => [L("the house of wisdom", cue("House of Wisdom", c.start - 1), 90, 170, { size: 62 })],
  },
  // "The reigning Caliph, Al-Musta'sim, lived in a fantasy bubble."
  {
    at: "The reigning Caliph",
    set: baghdad,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 2.25, -6], 3.2, -6, 2, 34), orbit([0, 2.25, -6], 2.9, -3, 2, 34)],
    actors: (c) => [toon(caliph, 0, -6.0, { mood: "smug", mouth: "smile", look: [0.2, -0.3] }, { y: 0.8, frame: T(c), seed: 2060 })],
    over: (c) => <Bubble x={960} y={560} r={430} t={c.t} />,
    labels: (c) => [L("caliph al-musta'sim", c.start + 0.2, 90, 170, { size: 60 }), L("a fantasy bubble", cue("fantasy bubble", c.start - 1), 90, 980, { size: 62 })],
  },
  // "Surrounded by yes-men, he refused to pay tribute, insulted Hulagu, and boasted that if the Mongols dared touch Baghdad, the entire Islamic world would rise up ..."
  {
    at: "Surrounded by yes-men",
    set: baghdad,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.8, -3.5], 11, 0, 7, 40), orbit([0, 1.8, -3.5], 10, 0, 7, 40)],
    actors: (c) => [toon(caliph, 0, -6.0, { mood: c.t > cue("boasted", c.start - 1) ? "angry" : "smug", mouth: c.t > cue("boasted", c.start - 1) ? "shout" : "smirk", rArm: A([120, 20]) }, { y: 0.8, frame: T(c), seed: 2060 }), ...[0, 1, 2, 3].map((i) => toon(scholar(i + 3), -3 + i * 2, -2 + (i % 2) * 0.4, { mood: "happy", mouth: "grin", tilt: Math.sin(c.t * 8 + i) * 8, look: [0, -0.4] }, { frame: T(c), seed: 2070 + i }))],
    labels: (c) => [L("yes-men", c.start + 0.2, 90, 170, { size: 64 }), L("“all of islam will rise for me!”", cue("rise up", c.start - 1), 90, 980, { size: 56 })],
  },
  // "Nobody came."
  {
    at: "Nobody came",
    set: () => <Steppe camp={false} />,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.6, 0], 12, 0, 4, 40), orbit([0, 1.6, 0], 11.6, 0, 4, 40)],
    labels: (c) => [L("nobody came.", c.start + 0.1, 90, 170, { size: 84 })],
  },
  // "In January 1258, Hulagu's army encircled the city."
  {
    at: "In January1258",
    set: () => <CityWall />,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 5, -2], 31, 15, 9, 44), orbit([0, 5, -2], 28, 10, 9, 44)],
    actors: (c) => Array.from({ length: 8 }).map((_, i) => horse([HORSES.white, HORSES.dun, HORSES.bay, HORSES.black][i % 4], -10 + i * 2.8, 2.6 + (i % 2) * 1.2, { frame: T(c), rider: { l: i === 3 ? hulagu : clanRider(i % 5, i + 110), a: { mood: "angry", mouth: "flat", rProp: i % 2 ? "bow" : "banner", rArm: A([12, 40]) } } })),
    labels: (c) => [L("january 1258", c.start + 0.1, 90, 170, { size: 70 }), L("baghdad encircled", cue("encircled", c.start - 1), 90, 280, { size: 60 })],
  },
  // "The Caliph's small field army marched out to meet them— and the Mongols smashed the irrigation dikes behind them, drowning thousands in mud before cutting down the rest."
  {
    at: "The Caliph's small",
    set: (c) => (
      <group>
        <Steppe camp={false} />
        <Patch p={[0, 0.05 + 0.4 * clamp01((c.t - cue("irrigation dikes", c.start - 1)) / 3), 0]} rad={8 + 40 * clamp01((c.t - cue("irrigation dikes", c.start - 1)) / 3)} seg={28} c="#8a7a5a" rough={0.4} metal={0.05} />
      </group>
    ),
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.4, 2], 11, 15, 8, 40), orbit([0, 1.4, 2], 10, 10, 8, 40)],
    actors: (c) => {
      const drowned = c.t > cue("drowning thousands", c.start - 1) + 0.6;
      return [0, 1, 2, 3, 4].map((i) => (drowned ? corpse(abbasid(i), -3.4 + i * 1.7, 2 + (i % 2) * 1.2, { frame: T(c), seed: 2080 + i, k: i % 2 ? -1 : 1, y: 0.4 }) : toon(abbasid(i), -3.4 + i * 1.7, 2 + (i % 2) * 1.2, { walk: c.t * 5 + i, mood: "worried", mouth: "o", rProp: "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 2080 + i })));
    },
    labels: (c) => [L("dikes smashed", cue("irrigation dikes", c.start - 1), 90, 170, { size: 64 }), L("drowned in mud", cue("drowning thousands", c.start - 1), 90, 280, { size: 60 })],
  },
  // "Within weeks, Chinese siege engines using palm trunks and foundation stones battered Baghdad's walls into dust."
  {
    at: "Within weeks",
    set: (c) => (
      <group>
        <CityWall burned={c.lt > 2} />
        {[-8, 0, 8].map((x, i) => (
          <Trebuchet key={i} p={[x, 0, 8]} a={-0.9 + 1.9 * clamp01(((c.t * 0.6 + i * 0.3) % 1) * 3)} face={Math.PI} />
        ))}
      </group>
    ),
    sky: "desert",
    range: "desert",
    cam: [{ pos: [0, 9, 26], target: [0, 4, 0], fov: 46 }, { pos: [2, 8, 23], target: [0, 4, 0], fov: 46 }],
    actors: (c) => [smoke([-4, 8, -5.6], c.t, 4, 3, "#c9b48e", 0.6), smoke([5, 9, -5.6], c.t, 5, 3, "#c9b48e", 0.6)],
    labels: (c) => [L("palm trunks + foundation stones", cue("palm trunks", c.start - 1), 90, 170, { size: 56 }), L("walls → dust", cue("into dust", c.start - 1), 90, 280, { size: 64 })],
  },
  // "On February 10, the Caliph surrendered."
  {
    at: "On February10",
    set: () => <CityWall open={1} />,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.4, 0.6], 7, 0, 4, 38), orbit([0, 1.4, 0.6], 6.4, 0, 4, 38)],
    actors: (c) => [toon(caliph, -0.8, 0.4, { seated: true, mood: "sad", mouth: "frown", lArm: A([90, 30]), rArm: A([90, 30]), look: [0.6, 0.3] }, { frame: T(c), seed: 2060 }), toon(hulagu, 1.4, 1.2, { mood: "smug", mouth: "smirk", look: [-0.8, 0.3] }, { frame: T(c), seed: 2010, flip: true })],
    labels: (c) => [L("february 10: surrender", c.start + 0.1, 90, 170, { size: 66 })],
  },
  // "For seven straight days, the Mongols unleashed systematic destruction. Tens of thousands— some medieval chroniclers claimed hundreds of thousands— were killed."
  {
    at: "For seven straight",
    set: baghdadBurned,
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 4, -6], 24, 15, 10, 40), orbit([0, 4, -6], 20, 10, 9, 40)],
    actors: (c) => [fire([-4, 0.3, 2], c.t, 1.8, 1), fire([5, 0.3, -1], c.t, 2.2, 2), fire([-8, 0.3, -6], c.t, 1.6, 3), smoke([0, 12, -9], c.t, 4, 3.6, "#3f3a36", 0.6)],
    labels: (c) => [L("7 days", c.start + 0.2, 90, 170, { size: 90 })],
  },
  {
    at: "Tens of thousands",
    set: baghdadBurned,
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 1.0, 0], 12, -20, 14, 40), orbit([0, 1.0, 0], 11, -14, 14, 40)],
    actors: (c) => [...Array.from({ length: 8 }).map((_, i) => corpse(i % 3 === 1 ? townswoman(i) : i % 3 === 2 ? scholar(i) : townsman(i), -5 + (i % 4) * 3.2, -1.5 + Math.floor(i / 4) * 3.4 + (i % 2) * 0.6, { frame: T(c), seed: 2090 + i, k: i % 2 ? -1 : 1, pool: i % 2 === 0 })), fire([6.4, 0.3, -4], c.t, 1.4, 4)],
    labels: (c) => [L("tens of thousands killed", c.start + 0.2, 90, 170, { size: 62 }), L("(chroniclers: 100,000s)", cue("hundreds of thousands", c.start - 1), 90, 280, { size: 52 })],
  },
  // "Palaces, hospitals, and mosques burned."
  {
    at: "Palaces hospitals",
    set: baghdadBurned,
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 7, -9], 26, -15, 8, 42), orbit([0, 7, -9], 23, -10, 8, 42)],
    actors: (c) => [fire([0, 13.6, -9.3], c.t, 3, 5), fire([-6.8, 15, -9.4], c.t, 2, 6), fire([6.8, 15, -9.4], c.t, 2, 7), smoke([0, 18, -12], c.t, 6, 4, "#3f3a36", 0.6)],
    labels: (c) => [L("palaces · hospitals · mosques", c.start + 0.2, 90, 170, { size: 58 })],
  },
  // "Centuries of irreplaceable astronomy, poetry, and medical manuscripts were dumped straight into the Tigris River."
  {
    at: "Centuries of irreplaceable",
    set: () => <RiverValley trees={false} />,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 1.6, -1], 13, 0, 8, 42), orbit([0, 1.6, -1], 12, 0, 8, 42)],
    over: (c, project) => <BooksFalling t={c.t} project={project} />,
    labels: (c) => [L("astronomy · poetry · medicine", c.start + 0.2, 90, 170, { size: 56 }), L("→ into the tigris", cue("Tigris River", c.start - 1), 90, 280, { size: 64 })],
  },
  // "Witnesses claimed the river ran black with ink from the books, and red with blood from the scholars."
  {
    at: "Witnesses claimed",
    set: (c) => <RiverValley trees={false} water={c.t > cue("red with blood", c.start - 1) ? "#8a2a2a" : "#2b2d3a"} />,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 1.6, -1], 12, 10, 8, 42), orbit([0, 1.6, -1], 11, 6, 8, 42)],
    labels: (c) => [L("black with ink", cue("black with ink", c.start - 1), 90, 170, { size: 66 }), L("red with blood", cue("red with blood", c.start - 1), 90, 280, { size: 66 }), L("(witness accounts)", c.start + 0.2, 90, 980, { size: 50 })],
  },
  // "And the Caliph? Remember the Mongol taboo against spilling royal blood on the ground."
  {
    at: "And the Caliph",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 1.5, 3.6], 4.6, 0, 3, 36), orbit([0, 1.5, 3.6], 4.2, 0, 3, 36)],
    actors: (c) => [toon(caliph, 0, 3.6, { mood: "scared", mouth: "o", tied: true, sweat: true, look: [0, -0.2] }, { frame: T(c), seed: 2060 })],
    labels: (c) => [L("no royal blood on the ground", cue("royal blood", c.start - 1), 90, 170, { size: 58 })],
  },
  // "According to the most famous accounts, Hulagu had the Caliph rolled inside a thick Persian carpet and trampled to death by galloping horses."
  {
    at: "According to the most famous",
    set: () => (
      <group>
        <Steppe camp={false} />
        <RugRoll p={[0, 0, 3.4]} face={0.1} />
      </group>
    ),
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 1.0, 3.4], 8, 10, 8, 40), orbit([0, 1.0, 3.4], 7.4, 6, 8, 40)],
    actors: (c) => (c.t > cue("trampled", c.start - 1) - 0.4 ? [0, 1].map((i) => horse(HORSES.black, -8 + ((c.t * 6 + i * 4) % 16), 3.0 + i * 0.8, { gait: "gallop", phase: c.t * 12 + i, frame: T(c), rider: { l: clanRider(0, i + 112), a: { mood: "angry", mouth: "flat" } } })) : []),
    labels: (c) => [L("rolled in a carpet", cue("Persian carpet", c.start - 1), 90, 170, { size: 64 }), L("trampled by horses", cue("trampled", c.start - 1), 90, 280, { size: 60 }), L("(most famous account)", c.start + 0.2, 90, 980, { size: 50 })],
  },
  // "Another famous legend— popularized by Marco Polo— claims Hulagu locked the greedy Caliph inside his own treasure tower ... telling him: 'Eat your gold.'"
  {
    at: "Another famous legend",
    set: () => <CityWall />,
    sky: "desert",
    range: "desert",
    cam: [orbit([-1, 1.4, 0.4], 6.4, 0, 4, 38), orbit([-1, 1.4, 0.4], 5.8, 0, 4, 38)],
    actors: (c) => [toon(caliph, -1.8, 0.4, { mood: "sad", mouth: "frown", lArm: A([60, 120]), rArm: A([60, 120]), look: [0.8, 0.4] }, { frame: T(c), seed: 2060 })],
    over: (c) => <GoldPile k={c.t - cue("treasure tower", c.start - 1) + 0.3} />,
    labels: (c) => [L("legend (marco polo)", c.start + 0.2, 90, 170, { size: 58 }), L("“eat your gold.”", cue("Eat your gold", c.start - 1), 90, 980, { size: 70 })],
  },
];

export const PART19_END = cue("In one week five") - 0.3;
export const P19_MUSIC: [number, number, string][] = [
  [cue("His warm-up target") - 1, cue("Then Hulagu turned"), "dark"],
  [cue("Then Hulagu turned"), cue("Nobody came"), "court"],
  [cue("Nobody came"), cue("In one week five") - 1, "dark"],
];
export const P19_SFX: [number, string, number, number?][] = [
  [cue("the Nizari") + 0.5, "sword-swish-synth.mp3", 0.12],
  [cue("and pounded their"), "fire-synth.mp3", 0.12, 5],
  [cue("Then Hulagu turned"), "whoosh-soft-synth.mp3", 0.14],
  [cue("Nobody came"), "wind-synth.mp3", 0.14, 3],
  [cue("In January1258"), "gallop-synth.mp3", 0.14, 3],
  [cue("irrigation dikes"), "splash.mp3", 0.16],
  [cue("Within weeks") + 0.6, "whoosh-soft-synth1.mp3", 0.14],
  [cue("For seven straight"), "fire-synth.mp3", 0.12, 6],
  [cue("Centuries of irreplaceable") + 0.6, "splash.mp3", 0.12],
  [cue("trampled"), "gallop-synth1.mp3", 0.14, 3],
];

