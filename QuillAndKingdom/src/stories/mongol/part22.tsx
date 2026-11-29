// 06 Mongol Empire — PART 22 ("Kublai Khan understood" → "Marco claimed"): you can't govern from a saddle, the Yuan
// (1271), Khanbaliq and Xanadu, the Song south, Xiangyang and the Persian trebuchets, Yamen (1279), Marco Polo arrives.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Box, Cone, Patch } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, Projector, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, animal, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { clanRider } from "./cast";
import { Trebuchet } from "./part10";
import { ChinaMap } from "./part8";
import { Boat } from "./part23";
import { CityWall, Ger, GerInside, Globe, Isle, Palace, Steppe, faceLon } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const kublai: Look = { ...clanRider(3, 32), hat: "fur", hatColor: "#f2c14e", hatTrim: "#f4efe3", armour: null, coat: "#c8302c", trim: "#f2c14e", sash: "#f2c14e", moustache: "thin", beard: "goatee", cheeks: true };
const kublaiEmperor: Look = { ...kublai, hat: "jin", coat: "#f2c14e", coat2: "#e0b040", trim: "#c8302c", sash: "#c8302c" };
const kublaiYoung: Look = { ...kublai, beard: undefined, moustache: undefined, coat: "#c8302c" };
const confucian: Look = { skin: "#e8bf98", hair: "#bfb8ae", hairStyle: "bun", hat: "jin", garment: "robe", coat: "#2f5fa8", trim: "#f4efe3", sash: "#f4efe3", beard: "long", beardColor: "#bfb8ae", moustache: "thin", legs: "#3a3a4a" };
const persian = (i: number): Look => ({ skin: ["#c98f66", "#d9a07a"][i % 2], hair: "#1f1a17", hairStyle: "short", hat: "turban", hatColor: ["#f4efe3", "#2fa4b5"][i % 2], hatTrim: "#c99a2e", garment: "robe", coat: ["#2f7d6a", "#7a3f6a"][i % 2], trim: "#f2c14e", sash: "#f2c14e", beard: "full", moustache: "big", legs: "#3a2a20" });
const songSoldier = (i: number): Look => ({ skin: ["#e8bf98", "#e0b088"][i % 2], hair: "#1f1a17", hairStyle: "bun", hat: "helm", hatColor: "#c8302c", hatTrim: "#f2c14e", garment: "tunic", coat: "#c8302c", armour: "lamellar", armourColor: "#c99a2e", sash: "#f2c14e", legs: "#3a3a4a" });
const boyEmperor: Look = { skin: "#e8bf98", hair: "#1f1a17", hairStyle: "bun", hat: "crown", hatColor: "#f2c14e", garment: "robe", coat: "#f2c14e", trim: "#c8302c", sash: "#c8302c", cheeks: true, legs: "#c8302c" };
const minister: Look = { skin: "#e0b088", hair: "#1f1a17", hairStyle: "bun", hat: "jin", garment: "robe", coat: "#2b2523", trim: "#c8302c", sash: "#c8302c", beard: "long", moustache: "thin", legs: "#2b2523" };
const marco: Look = { skin: "#f0c8a8", hair: "#8a5a33", hairStyle: "short", hat: "venetian", hatColor: "#c8302c", garment: "tunic", coat: "#2f5fa8", sash: "#f2c14e", cheeks: true, legs: "#c8302c", boots: "#5b3a24" };

// ---------- sets ----------
export const Khanbaliq: React.FC = () => (
  <group>
    <CityWall />
    {Array.from({ length: 16 }).map((_, i) => {
      const x = -15 + (i % 4) * 10;
      const z = -14 - Math.floor(i / 4) * 8;
      return (
        <group key={i}>
          <Box p={[x, 1.6, z]} s={[6, 3.2, 4.4]} c={i % 3 ? "#e8dcc2" : "#f4efe3"} />
          <Cone p={[x, 4.3, z]} rad={4.4} h={2.4} seg={4} c={i % 2 ? "#c8302c" : "#2f7d6a"} r={[0, Math.PI / 4, 0]} />
        </group>
      );
    })}
  </group>
);
const Shangdu: React.FC = () => (
  <group>
    <Steppe camp={false} />
    <Box p={[0, 1.2, -6]} s={[14, 2.4, 6]} c="#f4efe3" />
    <Box p={[0, 3.4, -6]} s={[8, 2.2, 4]} c="#e8dcc2" />
    <Cone p={[0, 5.6, -6]} rad={6} h={2.4} seg={4} c="#f2c14e" r={[0, Math.PI / 4, 0]} />
    {[[-10, -2], [10, -2], [-13, -9], [13, -9]].map(([x, z], i) => (
      <Ger key={i} p={[x, 0, z]} r={2} face={0.2} />
    ))}
  </group>
);
// rice terraces: stepped boxes, water inset slightly below each step's rim (no coplanar faces)
const Terraces: React.FC = () => (
  <group>
    <Patch p={[0, 0, 0]} rad={200} seg={32} c="#6f9a48" />
    {Array.from({ length: 6 }).map((_, i) => (
      <group key={i}>
        <Box p={[0, 0.5 + i * 0.6, -4 - i * 3]} s={[60, 1 + i * 1.2, 3.2]} c={i % 2 ? "#7fae4e" : "#6f9a48"} />
        <Box p={[0, 0.96 + i * 1.2 - 0.02, -4 - i * 3 + 0.2]} s={[58, 0.08, 2.4]} c="#7fc0d8" />
      </group>
    ))}
  </group>
);

// ---------- overlays ----------
const YuanBanner: React.FC<{ k: number }> = ({ k }) => (
  <g transform={`translate(1460 520) scale(${0.6 + 0.4 * clamp01(k * 3)})`} opacity={clamp01(k * 3)} style={SH}>
    <rect x={-180} y={-280} width={360} height={560} rx={16} fill="#c8302c" stroke="#f2c14e" strokeWidth={12} />
    <text y={-80} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={64} fill="#f2c14e">THE</text>
    <text y={40} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={96} fill="#fff">YUAN</text>
    <text y={140} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={52} fill="#f2c14e">DYNASTY</text>
  </g>
);
const Chain: React.FC<{ t: number; at: number[] }> = ({ t, at }) => {
  const items: [string, string][] = [["persian engineers", "#2f7d6a"], ["a mongol ruler", "#2f5fa8"], ["a chinese fortress", "#c8302c"]];
  return (
    <g style={SH}>
      {items.map(([n, col], i) => (
        <g key={n} opacity={clamp01((t - at[i]) * 4)} transform={`translate(${200 + i * 560} 480)`}>
          <rect width={480} height={130} rx={28} fill={col} />
          <text x={240} y={84} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={44} fill="#fff">{n}</text>
          {i < 2 && <path d="M 490 65 L 550 65 M 530 45 L 552 65 L 530 85" stroke="#fff" strokeWidth={10} fill="none" />}
        </g>
      ))}
    </g>
  );
};
const Boulder: React.FC<{ project: Projector; k: number }> = ({ project, k }) => {
  if (k <= 0) return null;
  const from = project([-6, 10, 10]);
  const to = project([14, 15, -6.5]);
  if (k >= 1) {
    const b = clamp01((k - 1) * 2);
    return b >= 1 ? null : <circle cx={to.x} cy={to.y} r={60 + b * 140} fill="#c9b48e" opacity={1 - b} />;
  }
  const x = from.x + (to.x - from.x) * k;
  const y = from.y + (to.y - from.y) * k - Math.sin(k * Math.PI) * 300;
  return <circle cx={x} cy={y} r={34} fill="#8d9196" stroke="#5f6366" strokeWidth={5} style={SH} />;
};
const Splash: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <g opacity={1 - clamp01(k)}>
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={x} cy={y} rx={40 + k * 200 + i * 40} ry={12 + k * 50 + i * 10} fill="none" stroke="#fff" strokeWidth={8 - i * 2} />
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

export const SHOTS_P22: ShotDef[] = [
  // "Kublai Khan understood a rule ...: you can conquer China on horseback, but you cannot govern it from a saddle."
  {
    at: "Kublai Khan understood",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.6, 3], 7, 0, 4, 38), orbit([0, 1.6, 3], 6.4, 0, 4, 38)],
    actors: (c) => [horse(HORSES.white, 0, 3, { frame: T(c), rider: { l: kublai, a: { mood: "neutral", mouth: "flat", rProp: "scroll", rArm: A([70, 50]), look: [0.3, 0.4] } } })],
    labels: (c) => [L("conquer on horseback…", cue("on horseback", c.start - 1), 90, 170, { size: 60 }), L("…but not govern from a saddle", cue("govern it", c.start - 1), 90, 280, { size: 56 })],
  },
  // "Unlike Genghis, who lived in a tent his entire life, Kublai grew up tutored by Confucian scholars."
  {
    at: "Unlike Genghis",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0, 1.5, 4.2], target: [0, 1.0, 0.5], fov: 42 }, { pos: [0, 1.45, 3.9], target: [0, 1.0, 0.5], fov: 42 }],
    actors: (c) => [toon(kublaiYoung, -0.9, 0.6, { mood: "happy", mouth: "smile", lProp: "book", lArm: A([40, 100]), look: [0.6, 0.3] }, { h: 1.35, frame: T(c), seed: 2300 }), toon(confucian, 1.0, 0.5, { mood: "happy", mouth: "smile", rProp: "scroll", rArm: A([70, 50]), look: [-0.8, 0] }, { frame: T(c), seed: 2301, flip: true })],
    labels: (c) => [L("tutored by confucian scholars", cue("Confucian scholars", c.start - 1), 90, 170, { size: 58 })],
  },
  // "In 1271, he made a jaw-dropping pivot— giving his empire an official Chinese dynasty name, the Yuan Dynasty."
  {
    at: "In1271",
    set: () => <Palace />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 2.25, -6], 3.0, -6, 2, 34), orbit([0, 2.25, -6], 2.7, -3, 2, 34)],
    actors: (c) => [toon(kublaiEmperor, -0.4, -6.0, { mood: "smug", mouth: "smile", rArm: A([60, 40]), look: [0.4, 0] }, { y: 0.8, frame: T(c), seed: 2200 })],
    over: (c) => <YuanBanner k={c.t - cue("Yuan Dynasty", c.start - 1) + 0.3} />,
    labels: (c) => [L("1271", c.start + 0.1, 90, 170, { size: 100 })],
  },
  // "He built a dazzling new grid-planned capital where Beijing stands today— called Khanbaliq, 'City of the Khan'—"
  {
    at: "He built a dazzling",
    set: () => <Khanbaliq />,
    sky: "day",
    range: "hills",
    cam: [{ pos: [0, 36, 24], target: [0, 0, -16], fov: 46 }, { pos: [4, 34, 22], target: [0, 0, -16], fov: 46 }],
    labels: (c) => [L("khanbaliq — “city of the khan”", cue("Khanbaliq", c.start - 1), 90, 170, { size: 58 }), L("(today's beijing)", cue("Beijing stands", c.start - 1), 90, 270, { size: 52 })],
  },
  // "and a lavish summer palace on the grasslands called Shangdu, which European poets later immortalized as Xanadu."
  {
    at: "and a lavish summer",
    set: () => <Shangdu />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 3, -3], 22, 15, 8, 42), orbit([0, 3, -3], 19, 10, 8, 42)],
    labels: (c) => [L("shangdu", cue("Shangdu", c.start - 1), 90, 170, { size: 80 }), L("= xanadu", cue("Xanadu", c.start - 1), 90, 290, { size: 72 })],
  },
  // "There was just one obstacle blocking him from ruling all of China: the fiercely wealthy Song Dynasty in the south."
  {
    at: "There was just one obstacle",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => <ChinaMap show={["mongolia", "xia", "jin", "song"]} hi="song" t={c.t} />,
    labels: (c) => [L("one obstacle: the song", cue("Song Dynasty", c.start - 1), 1380, 150, { size: 50 })],
  },
  // "Southern China was a Mongol nightmare— no open grasslands, just terraced rice paddies, boiling humidity, massive rivers, fortified cities, and sixty million defiant people."
  {
    at: "Southern China was",
    set: () => <Terraces />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 2.4, 2], 12, 10, 8, 42), orbit([0, 2.4, 2], 11, 6, 8, 42)],
    actors: (c) => [0, 1].map((i) => horse([HORSES.dun, HORSES.bay][i], -1.6 + i * 3, 2.4 + i * 0.6, { frame: T(c), headDown: 20, rider: { l: clanRider(0, i + 180), a: { mood: "worried", mouth: "frown", sweat: true } } })),
    labels: (c) => [L("rice paddies", cue("rice paddies", c.start - 1), 90, 170, { size: 58 }), L("humidity · rivers · forts", cue("boiling humidity", c.start - 1), 90, 260, { size: 54 }), L("60,000,000 people", cue("sixty million", c.start - 1), 90, 980, { size: 62 })],
  },
  // "One twin fortress city on the Han River— Xiangyang— held off Kublai's armies for an astonishing five years."
  {
    at: "One twin fortress",
    set: () => (
      <group>
        <CityWall />
        <Patch p={[0, 0.05, 4]} w={300} d={5} c="#5fb0e8" rough={0.35} metal={0.1} />
      </group>
    ),
    sky: "day",
    range: "hills",
    cam: [orbit([0, 6, -2], 30, 10, 8, 44), orbit([0, 6, -2], 27, 6, 8, 44)],
    labels: (c) => [L("xiangyang, on the han river", cue("Xiangyang", c.start - 1), 90, 170, { size: 58 }), L("held out 5 years", cue("five years", c.start - 1), 90, 280, { size: 62 })],
  },
  // "How did Kublai finally break it? He sent an urgent message halfway across the planet to his brother's realm in Persia."
  {
    at: "How did Kublai",
    set: (c) => <Globe spin={faceLon(100 - c.k * 50)} empire={0.85} />,
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 3, 19], target: [0, 2.6, 0], fov: 34 }, { pos: [0, 3, 18], target: [0, 2.6, 0], fov: 34 }],
    labels: (c) => [L("a message to persia", cue("urgent message", c.start - 1), 90, 170, { size: 62 })],
  },
  // "Two brilliant Muslim siege engineers— Ismail and Ala al-Din— traveled thousands of kilometers east"
  {
    at: "Two brilliant Muslim",
    set: () => <Steppe camp={false} />,
    sky: "desert",
    range: "desert",
    cam: (c) => ({ pos: [0.2 + c.lt * 1.6, 2.0, 10.6], target: [0.2 + c.lt * 1.6, 1.4, 2], fov: 40 }),
    actors: (c) => [0, 1].map((i) => animal("camel", -2 + c.lt * 1.6 + i * 3, 2.6 + i * 0.4, { walking: true, phase: c.t * 5 + i, frame: T(c), load: ["#2fa4b5", "#c8302c"][i] })).concat([0, 1].map((i) => toon(persian(i), -0.6 + c.lt * 1.6 + i * 3, 3.6, { walk: c.t * 5 + i, mood: "happy", mouth: "smile", lProp: "scroll", lArm: A([40, 90]) }, { frame: T(c), seed: 2310 + i }))),
    labels: (c) => [L("ismail & ala al-din", cue("Ismail", c.start - 1), 90, 170, { size: 62 }), L("persian siege engineers", c.start + 0.4, 90, 280, { size: 54 })],
  },
  // "and built giant counterweight trebuchets capable of launching 300-pound boulders with thunderous force."
  {
    at: "and built giant",
    set: () => (
      <group>
        <Steppe camp={false} />
        <group scale={[1.8, 1.8, 1.8]}>
          <Trebuchet p={[0, 0, -2]} a={-0.6} face={Math.PI / 2} />
        </group>
      </group>
    ),
    sky: "day",
    range: "hills",
    cam: [orbit([0, 3.8, -2], 18, 20, 6, 42), orbit([0, 3.8, -2], 16.5, 14, 6, 42)],
    actors: (c) => [0, 1].map((i) => toon(persian(i), -3.4 + i * 6.8, 0.2, { mood: "smug", mouth: "grin", rArm: A([120, 20]), look: [i ? -0.6 : 0.6, -0.4] }, { frame: T(c), seed: 2310 + i, flip: i === 1 })),
    labels: (c) => [L("counterweight trebuchets", c.start + 0.2, 90, 170, { size: 60 }), L("300-lb boulders", cue("300-pound", c.start - 1), 90, 280, { size: 62 })],
  },
  // "The very first shots shattered Xiangyang's watchtowers, and the stunned city surrendered."
  {
    at: "The very first shots",
    set: (c) => <CityWall flags={c.t > cue("city surrendered", c.start - 1)} smashed={c.lt > 1.15} />,
    sky: "day",
    range: "hills",
    cam: [{ pos: [0, 9, 26], target: [2, 6, -4], fov: 46 }, { pos: [2, 9, 24], target: [2, 6, -4], fov: 46 }],
    actors: (c) => [smoke([14, 11, -6.5], c.t, 3, 3 * clamp01(c.lt - 1), "#c9b48e", 0.7)],
    over: (c, project) => <Boulder project={project} k={c.lt / 1.2} />,
    labels: (c) => [L("the towers shatter", c.start + 0.3, 90, 170, { size: 62 }), L("xiangyang surrenders", cue("city surrendered", c.start - 1), 90, 280, { size: 58 })],
  },
  // "Pause and appreciate that: Persian artillery engineers, hired by a Mongolian ruler, conquering a Chinese fortress. That is how wildly interconnected the Mongol world had become."
  {
    at: "Pause and appreciate",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    blur: 8,
    cam: [orbit([0, 1.4, 3], 7, 0, 3, 38), orbit([0, 1.4, 3], 7, 0, 3, 38)],
    over: (c) => <Chain t={c.t} at={[cue("Persian artillery", c.start - 1), cue("Mongolian ruler", c.start - 1), cue("Chinese fortress", c.start - 1)]} />,
    labels: (c) => [L("a connected world", cue("interconnected", c.start - 1), 90, 170, { size: 66 })],
  },
  // "With Xiangyang cracked, the Song collapsed."
  {
    at: "With Xiangyang",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "hills",
    cam: (c) => ({ pos: [2 - c.lt * 3, 2, 11], target: [1 - c.lt * 3, 1.3, 2], fov: 40 }),
    actors: (c) => [0, 1, 2].map((i) => toon(songSoldier(i), 1 - c.lt * 3.2 + i * 1.3, 3 + (i % 2) * 0.4, { walk: c.t * 9 + i, mood: "scared", mouth: "shout", sweat: true, look: [-1, 0] }, { frame: T(c), seed: 2320 + i, flip: true })),
    labels: (c) => [L("the song collapses", c.start + 0.2, 90, 170, { size: 66 })],
  },
  // "In 1279, the final Song fleet was cornered in a desperate sea battle at Yamen."
  {
    at: "In1279",
    set: (c) => (
      <group>
        <Isle />
        {[[-9, -5, 0.35, "#c8302c"], [7, -3, -0.25, "#c8302c"], [-3, -12, 0.15, "#c8302c"], [12, -11, 0, "#c8302c"], [-15, -16, 0, "#f2c14e"], [3, -22, 0, "#f2c14e"], [18, -20, 0, "#f2c14e"], [-6, -26, 0, "#f2c14e"]].map(([x, z, tl, col], i) => (
          <Boat key={i} p={[x as number, -Math.abs(tl as number) * 0.8, z as number]} tilt={(tl as number) + Math.sin(c.t * 1.6 + i) * 0.04} face={0.3 + (i % 3) * 0.2} sail={col as string} />
        ))}
      </group>
    ),
    sky: "dusk",
    range: "sea",
    fog: [40, 220],
    cam: [orbit([0, 1.6, 0], 18, 20, 7, 38), orbit([0, 1.6, 0], 15, 15, 6, 38)],
    actors: (c) => [smoke([-8, 2, -10], c.t, 4, 3, "#4a4440", 0.5), smoke([10, 2, -14], c.t, 5, 3.4, "#4a4440", 0.5)],
    labels: (c) => [L("1279: yamen", c.start + 0.1, 90, 170, { size: 72 }), L("the last song fleet", cue("final Song fleet", c.start - 1), 90, 280, { size: 58 })],
  },
  // "The last Song Emperor was a terrified little boy, barely eight years old."
  {
    at: "The last Song Emperor",
    set: () => <Isle />,
    sky: "dusk",
    range: "sea",
    fog: [40, 220],
    cam: [orbit([0.3, 1.8, 0.2], 4.2, 10, 4, 36), orbit([0.3, 1.8, 0.2], 3.8, 6, 4, 36)],
    actors: (c) => [toon(boyEmperor, -0.2, 0.2, { mood: "scared", mouth: "o", sweat: true, look: [0.4, 0] }, { y: 1.05, h: 1.1, frame: T(c), seed: 2330 }), toon(minister, 1.0, 0.0, { mood: "sad", mouth: "frown", look: [-0.6, 0.3] }, { y: 1.05, frame: T(c), seed: 2331, flip: true })],
    labels: (c) => [L("the last song emperor, ~8", c.start + 0.2, 90, 170, { size: 58 })],
  },
  // "Seeing all hope vanish, his loyal prime minister lifted the child into his arms, whispered that a Song emperor must die free, and leaped straight into the ocean."
  {
    at: "Seeing all hope",
    set: () => <Isle />,
    sky: "dusk",
    range: "sea",
    fog: [40, 220],
    cam: [orbit([0.3, 1.8, 0.2], 5, 10, 5, 36), orbit([0.3, 1.8, 0.2], 4.6, 6, 5, 36)],
    actors: (c) => {
      const leap = c.t > cue("leaped straight", c.start - 1) + 0.3;
      return leap ? [] : [toon(minister, 0.4, 0.1, { mood: "sad", mouth: "flat", lArm: A([40, 110]), rArm: A([40, 110]), look: [0, 0.4] }, { y: 1.05, frame: T(c), seed: 2331 }), toon(boyEmperor, 0.42, 0.25, { mood: "scared", mouth: "o", look: [0.4, -0.3] }, { y: 1.75, h: 0.8, frame: T(c), seed: 2330 })];
    },
    over: (c, project) => {
      const p = project([2.6, 0.1, 1.6]);
      return <Splash x={p.x} y={p.y} k={(c.t - cue("leaped straight", c.start - 1) - 0.4) / 1.6} />;
    },
    labels: (c) => [L("“a song emperor dies free”", cue("must die free", c.start - 1), 90, 170, { size: 56 })],
  },
  // "For the first time in four thousand years of history, a foreign power ruled all of China."
  {
    at: "For the first time in four",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => (
      <g>
        <ChinaMap show={["mongolia", "xia", "jin", "song"]} t={c.t} />
        <rect width={1920} height={1080} fill="#c8302c" opacity={0.25 * clamp01(c.lt)} />
      </g>
    ),
    labels: (c) => [L("all of china: foreign rule", c.start + 0.2, 1340, 150, { size: 48 }), L("a first in 4,000 years", cue("four thousand years", c.start - 1), 1340, 240, { size: 44 })],
  },
  // "And right into Kublai's glittering court walked a wide-eyed Venetian teenager who would make him famous in Europe forever: Marco Polo."
  {
    at: "And right into Kublai's",
    set: () => <Palace />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 1.8, -3.5], 11, 0, 7, 40), orbit([0, 1.8, -3.5], 10, 0, 7, 40)],
    actors: (c) => [toon(kublaiEmperor, 0, -6.0, { mood: "happy", mouth: "smile", lArm: A([60, 30]) }, { y: 0.8, frame: T(c), seed: 2200 }), toon(marco, 2.6 - Math.min(1, c.lt / 2.5) * 2.2, 1.4 - Math.min(1, c.lt / 2.5) * 2.4, { walk: c.lt < 2.5 ? c.t * 6 : undefined, mood: "surprised", mouth: "o", look: [-0.3, -0.6] }, { h: 1.55, frame: T(c), seed: 2340, flip: true })],
    labels: (c) => [L("a venetian teenager", cue("Venetian teenager", c.start - 1), 90, 170, { size: 60 }), L("marco polo", cue("Marco Polo", c.start - 1), 90, 280, { size: 80 })],
  },
];

export const PART22_END = cue("Marco claimed") - 0.3;
export const P22_MUSIC: [number, number, string][] = [
  [cue("Kublai Khan understood") - 1, cue("Southern China was"), "court"],
  [cue("Southern China was"), cue("With Xiangyang"), "war"],
  [cue("With Xiangyang"), cue("And right into Kublai's"), "dark"],
  [cue("And right into Kublai's"), cue("Marco claimed") - 1, "court"],
];
export const P22_SFX: [number, string, number, number?][] = [
  [cue("In1271"), "whoosh-soft-synth.mp3", 0.14],
  [cue("He built a dazzling"), "whoosh-soft-synth1.mp3", 0.12],
  [cue("Two brilliant Muslim"), "wind-synth1.mp3", 0.1, 4],
  [cue("The very first shots") + 1.1, "pop-synth.mp3", 0.16],
  [cue("In1279"), "sea-waves-synth.mp3", 0.12, 6],
  [cue("leaped straight") + 0.4, "splash.mp3", 0.14],
];
