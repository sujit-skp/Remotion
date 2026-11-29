// 06 Mongol Empire — PART 13 ("What followed across Khorasan" → "Genghis returned east"): Nishapur and Merv, the
// Shah's end on the Caspian island, Jebe and Subutai, the ride around the Caspian, the Kalka River and the feast.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Box } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, Snowfall, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, corpse, fire, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { CAST, clanRider, herder, townsman, townswoman } from "./cast";
import { SkullPile } from "./part10";
import { CityWall, CITY_WALL_TOP, Isle, Palace, RiverValley, Steppe } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const genghis: Look = { ...CAST.temujinYoung, beard: "goatee", hatColor: "#c8302c", hatTrim: "#f2c14e", coat: "#2f5fa8", coat2: "#264d8a", trim: "#f2c14e", sash: "#f2c14e" };
const jebe: Look = { ...clanRider(0, 1), coat: "#3e8c5a", sash: "#f2c14e", plume: "#3e8c5a", armour: "lamellar", moustache: "thin", beard: undefined };
const subutai: Look = { ...clanRider(0, 2), coat: "#7a5a3e", sash: "#c8302c", plume: "#c8302c", armour: "lamellar", armourColor: "#5b5552", moustache: "mongol", beard: "short", scar: true };
const daughter: Look = { skin: "#e0b088", hair: "#1f1a17", hairStyle: "long", hat: "boqta", hatColor: "#3a3330", hatTrim: "#f2c14e", garment: "deel", coat: "#3a3330", trim: "#c8302c", sash: "#c8302c", earring: true, legs: "#2b2523" };
const sonInLaw: Look = { ...clanRider(0, 4), coat: "#c8302c", plume: "#f2c14e", armour: "lamellar" };
const scholar = (i: number): Look => townsman(i + 6, { hat: "turban", hatColor: "#f4efe3", coat: ["#2f7d6a", "#3f6fb0", "#7a3f6a"][i % 3], beard: "long" });
const georgian = (i: number): Look => ({ skin: "#f0c8a8", hair: "#3a2a20", hairStyle: "short", hat: "knight", hatColor: "#a9b3bd", garment: "tunic", coat: "#a9b3bd", armour: "mail", armourColor: "#a9b3bd", surcoat: ["#f4efe3", "#c8302c"][i % 2], legs: "#7f8a96", boots: "#4a4a4a" });
const prince = (i: number): Look => ({ skin: "#f0c8a8", hair: ["#c99a5b", "#8a5a33", "#e8d29a"][i % 3], hairStyle: "short", hat: "fur", hatColor: ["#7a2f28", "#2f5fa8", "#3e8c5a"][i % 3], hatTrim: "#f4efe3", garment: "robe", coat: ["#2f5fa8", "#7a2f28", "#3e8c5a"][i % 3], trim: "#f2c14e", sash: "#f2c14e", beard: "full", beardColor: ["#c99a5b", "#8a5a33", "#e8d29a"][i % 3], legs: "#3a2a20" });
const rus = (i: number): Look => ({ ...prince(i), hat: "helm", hatColor: "#a9b3bd", armour: "mail", armourColor: "#a9b3bd", coat: "#c8302c", beard: "short" });
const kipchak = (i: number): Look => ({ ...herder(80 + i), coat: "#c99a2e", sash: "#7a2f28", hat: "fur", hatColor: "#7a2f28" });

// ---------- overlays ----------
const Pop: React.FC<{ k: number }> = ({ k }) => {
  // population of the region: collapse, then a slow 700-year climb back (schematic)
  const pts = [[0, 120], [60, 120], [80, 560], [300, 520], [700, 420], [1100, 260], [1300, 130]] as const;
  const n = Math.max(2, Math.ceil(clamp01(k) * pts.length));
  const d = pts.slice(0, n).map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y}`).join(" ");
  return (
    <g transform="translate(300 260)" style={SH}>
      <rect x={-40} y={-40} width={1420} height={680} rx={20} fill="rgba(255,250,240,0.92)" />
      <path d={d} stroke="#c8302c" strokeWidth={14} fill="none" strokeLinejoin="round" />
      <line x1={0} y1={600} x2={1340} y2={600} stroke="#2a1d12" strokeWidth={5} />
      <text x={0} y={-60} fontFamily={LABEL_FONT} fontWeight={800} fontSize={48} fill="#fff">
        population (schematic)
      </text>
      <text x={1300} y={580} textAnchor="end" fontFamily={LABEL_FONT} fontWeight={800} fontSize={40} fill="#2a1d12">
        ~700 years →
      </text>
    </g>
  );
};

const LoopMap: React.FC<{ k: number; t: number; marks: [string, number, number, number][] }> = ({ k, t, marks }) => {
  const pts: [number, number][] = [[1500, 760], [1180, 900], [900, 820], [760, 600], [820, 300], [1060, 160], [1320, 260], [1460, 480], [1500, 760]];
  const n = Math.max(2, Math.floor(clamp01(k) * (pts.length - 1)) + 2);
  const d = pts.slice(0, Math.min(n, pts.length)).map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y}`).join(" ");
  return (
    <g>
      <rect width={1920} height={1080} fill="#efe3c2" />
      <path d="M 1080 380 Q 1200 330 1240 460 Q 1280 640 1180 760 Q 1080 800 1040 660 Q 1000 500 1080 380 Z" fill="#7fc0e8" stroke="#5fa0d0" strokeWidth={6} />
      <text x={1140} y={600} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={40} fill="#2f6f9a">
        caspian sea
      </text>
      <path d="M 760 640 L 860 560 L 960 640 L 1040 560" stroke="#8a7a6a" strokeWidth={22} fill="none" strokeLinejoin="round" />
      <path d={d} stroke="#2f5fa8" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="34 18" />
      {marks.map(([n2, x, y, at]) => (
        <g key={n2} opacity={clamp01((t - at) * 3)}>
          <circle cx={x} cy={y} r={16} fill="#7a2f28" stroke="#fff" strokeWidth={5} />
          <text x={x + 26} y={y + 12} fontFamily={LABEL_FONT} fontWeight={800} fontSize={40} fill="#2a1d12">
            {n2}
          </text>
        </g>
      ))}
      <text x={1880} y={1050} textAnchor="end" fontFamily={LABEL_FONT} fontWeight={800} fontSize={30} fill="#5b4a3e">
        schematic route
      </text>
    </g>
  );
};

const Compare: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => (
  <g style={SH}>
    <g opacity={clamp01((t - a) * 4)} transform="translate(140 640)">
      <rect width={760} height={180} rx={24} fill="#7a2f28" />
      <text x={380} y={80} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={50} fill="#fff">
        medieval writers
      </text>
      <text x={380} y={150} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={54} fill="#ffd9c0">
        1,000,000+ dead
      </text>
    </g>
    <g opacity={clamp01((t - b) * 4)} transform="translate(1020 640)">
      <rect width={760} height={180} rx={24} fill="#2f5fa8" />
      <text x={380} y={80} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={50} fill="#fff">
        modern historians
      </text>
      <text x={380} y={150} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={54} fill="#d8e6ff">
        lower — still a catastrophe
      </text>
    </g>
  </g>
);

// ---------- sets ----------
const ruinedPersia = () => <Palace burned />;
const city = (o: { burned?: boolean; open?: number; flags?: boolean } = {}) => () => <CityWall {...o} />;
const Feast: React.FC = () => (
  <group>
    <Steppe camp={false} />
    {Array.from({ length: 9 }).map((_, i) => (
      <Box key={i} p={[-3.6 + i * 0.9, 0.62, 2]} s={[0.84, 0.12, 3.4]} c={i % 2 ? "#9a6a3c" : "#8a5a33"} />
    ))}
    <Box p={[0, 1.18, 2]} s={[5.6, 0.1, 1.2]} c="#c9a37a" />
    {[-2.4, 2.4].map((x) => [1.6, 2.4].map((z) => <Box key={`${x}${z}`} p={[x, 0.92, z]} s={[0.12, 0.5, 0.12]} c="#5b3a24" />))}
  </group>
);

export const SHOTS_P13: ShotDef[] = [
  // "What followed across Khorasan— modern Iran and Turkmenistan— was apocalyptic."
  {
    at: "What followed across",
    set: ruinedPersia,
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 4, -6], 24, 15, 10, 40), orbit([0, 4, -6], 20, 10, 9, 40)],
    actors: (c) => [fire([-4, 0.3, 2], c.t, 1.6, 1), fire([5, 0.3, -1], c.t, 2.0, 2), fire([-8, 0.3, -6], c.t, 1.4, 3), smoke([-4, 1.5, 2], c.t, 1, 2.2, "#4a4440", 0.6), smoke([5, 1.8, -1], c.t, 2, 2.6, "#3f3a36", 0.6)],
    labels: (c) => [L("khorasan", cue("Khorasan", c.start - 1), 90, 170, { size: 84 }), L("(iran, turkmenistan)", cue("modern Iran", c.start - 1), 90, 280, { size: 54 })],
  },
  // "At Nishapur, an arrow fired from the walls killed Genghis Khan's favorite son-in-law."
  {
    at: "At Nishapur",
    set: city(),
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 6, -0.5], 20, -15, 3, 44), orbit([0, 6, -0.5], 18.5, -10, 3, 44)],
    actors: (c) => {
      const hit = c.t > cue("killed Genghis", c.start - 1);
      return [
        toon({ ...CAST.guard, coat: "#2fa4b5" }, 1.2, -5.6, { mood: "angry", mouth: "grit", lProp: "bow", lArm: A([90, 0]), rArm: A([85, 130]), look: [0, 0.6] }, { y: CITY_WALL_TOP, frame: T(c), seed: 1300 }),
        hit ? corpse(sonInLaw, -0.8, 3.4, { frame: T(c), seed: 1301, arrows: 1, pool: true }) : horse(HORSES.white, -1, 3.4, { frame: T(c), rider: { l: sonInLaw, a: { mood: "angry", mouth: "shout", rProp: "sword", rArm: A([140, 20]) } } }),
      ];
    },
    labels: (c) => [L("nishapur", c.start + 0.2, 90, 170, { size: 80 }), L("genghis's son-in-law killed", cue("son-in-law", c.start - 1), 90, 280, { size: 58 })],
  },
  // "When the city fell, Genghis's widowed daughter reportedly requested that not a single living creature be spared— not even the cats and dogs—"
  {
    at: "When the city fell",
    set: city({ burned: true, open: 1 }),
    sky: "dusk",
    range: "desert",
    cam: [orbit([-0.6, 2.2, 2.4], 5.4, -10, 2, 36), orbit([-0.6, 2.2, 2.4], 5.1, -6, 2, 36)],
    actors: (c) => [toon(daughter, -0.6, 2.4, { mood: "angry", mouth: "grit", rArm: A([90, 0]), look: [0.8, 0] }, { frame: T(c), seed: 1310 })],
    labels: (c) => [L("his widowed daughter", c.start + 0.3, 1160, 170, { size: 58 }), L("“spare no living thing”", cue("not a single living", c.start - 1), 1160, 270, { size: 54 }), L("(reportedly)", cue("reportedly", c.start - 1), 1160, 360, { size: 46 })],
  },
  // "and heads were stacked into separate pyramids for men, women, and children."
  {
    at: "and heads were stacked",
    set: () => (
      <group>
        <CityWall burned open={1} />
        <SkullPile p={[-4, 0, 2]} n={5} />
        <SkullPile p={[0, 0, 2.6]} n={4} />
        <SkullPile p={[3.6, 0, 2]} n={3} />
      </group>
    ),
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 1.2, 2.2], 9, 0, 6, 40), orbit([0, 1.2, 2.2], 8.2, 0, 6, 40)],
    labels: (c) => [L("men", cue("for men", c.start - 1), 380, 980, { size: 56 }), L("women", cue("women", c.start - 1), 860, 980, { size: 56 }), L("children", cue("children", c.start - 1), 1300, 980, { size: 56 }), L("pyramids of heads (chronicles)", c.start + 0.3, 90, 170, { size: 56 })],
  },
  // "At Merv, one of the greatest centers of learning on Earth, the city was emptied and systematically butchered."
  {
    at: "At Merv",
    set: () => <Palace />,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.6, -1], 9, 15, 6, 40), orbit([0, 1.6, -1], 8, 10, 6, 40)],
    actors: (c) => [0, 1, 2].map((i) => toon(scholar(i), -2 + i * 2, -1 + (i % 2) * 0.4, { mood: "happy", mouth: "smile", lProp: "book", lArm: A([40, 100]) }, { frame: T(c), seed: 1320 + i })),
    labels: (c) => [L("merv", c.start + 0.2, 90, 170, { size: 84 }), L("a great center of learning", cue("centers of learning", c.start - 1), 90, 280, { size: 56 })],
  },
  {
    at: "the city was emptied",
    set: ruinedPersia,
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 1.0, 0], 12, -20, 14, 40), orbit([0, 1.0, 0], 11, -14, 14, 40)],
    actors: (c) => [
      ...Array.from({ length: 7 }).map((_, i) => corpse(i % 3 === 1 ? townswoman(i) : i % 3 === 2 ? scholar(i) : townsman(i), -5 + (i % 4) * 3.2, -1.5 + Math.floor(i / 4) * 3.4 + (i % 2) * 0.6, { frame: T(c), seed: 1330 + i, k: i % 2 ? -1 : 1, pool: i % 2 === 0, arrows: i % 3 === 0 ? 1 : 0 })),
      fire([6.4, 0.3, -4], c.t, 1.4, 4),
    ],
    labels: (c) => [L("merv: emptied, butchered", c.start + 0.2, 90, 170, { size: 62 })],
  },
  // "Medieval writers claimed over a million died in Merv alone; modern historians place the numbers lower,"
  {
    at: "Medieval writers",
    set: ruinedPersia,
    sky: "dusk",
    range: "desert",
    blur: 6,
    cam: [orbit([0, 4, -6], 22, 10, 10, 40), orbit([0, 4, -6], 21, 8, 10, 40)],
    over: (c) => <Compare t={c.t} a={c.start + 0.2} b={cue("modern historians", c.start - 1)} />,
  },
  // "yet even the most conservative estimates describe a demographic collapse that took parts of Persia seven hundred years to recover from."
  {
    at: "yet even the most",
    set: ruinedPersia,
    sky: "dusk",
    range: "desert",
    blur: 6,
    cam: [orbit([0, 4, -6], 22, 10, 10, 40), orbit([0, 4, -6], 21, 8, 10, 40)],
    over: (c) => <Pop k={(c.t - cue("demographic collapse", c.start - 1) + 0.3) / 3.5} />,
    labels: (c) => [L("700 years to recover", cue("seven hundred years", c.start - 1), 1060, 960, { size: 58 })],
  },
  // "And what about proud Shah Muhammad the Second? He never even fought a pitched battle."
  {
    at: "And what about proud",
    set: () => <Palace />,
    sky: "desert",
    range: "desert",
    blur: 4,
    cam: [orbit([0, 2.25, -6], 2.5, -6, 2, 32), orbit([0, 2.25, -6], 2.2, -3, 2, 32)],
    actors: (c) => [toon(CAST.shah, 0, -6.0, { mood: "worried", mouth: "frown", sweat: true, look: [0.6, 0] }, { y: 0.8, frame: T(c), seed: 1 })],
    labels: (c) => [L("no pitched battle", cue("pitched battle", c.start - 1), 1220, 170, { size: 62 })],
  },
  // "Terrified of his own generals betraying him, he fled from city to city like a hunted animal"
  {
    at: "Terrified of his own",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "desert",
    cam: (c) => ({ pos: [2 - c.lt * 4, 1.8, 9], target: [1 - c.lt * 4, 1.4, 2], fov: 40 }),
    actors: (c) => [horse(HORSES.black, 2 - c.lt * 4.4, 2.6, { gait: "gallop", phase: c.t * 12, frame: T(c), flip: true, rider: { l: CAST.shah, a: { mood: "scared", mouth: "o", sweat: true, look: [1, -0.2] } } })],
    labels: (c) => [L("fleeing city to city", cue("city to city", c.start - 1), 90, 170, { size: 64 })],
  },
  // "until he reached a barren island in the Caspian Sea."
  {
    at: "until he reached",
    set: () => <Isle />,
    sky: "dusk",
    range: "sea",
    fog: [40, 220],
    cam: [orbit([0, 1.6, 0], 15, 20, 7, 38), orbit([0, 1.6, 0], 12, 15, 6, 38)],
    actors: (c) => [toon(CAST.shahRags, 0.3, 0.2, { mood: "sad", mouth: "frown", look: [-0.3, 0.3] }, { y: 1.05, frame: T(c), seed: 1 })],
    labels: (c) => [L("a caspian island", cue("Caspian Sea", c.start - 1), 150, 860, { size: 66 })],
  },
  // "In December 1220, the man who mocked the shepherds died of pleurisy— broke, abandoned, and buried in a borrowed shirt."
  {
    at: "In December1220",
    set: () => <Isle />,
    sky: "dusk",
    range: "sea",
    fog: [40, 220],
    cam: [orbit([0.3, 1.3, 0.2], 4.4, 10, 14, 36), orbit([0.3, 1.3, 0.2], 4.0, 6, 14, 36)],
    actors: (c) => [corpse(CAST.shahRags, 0.3, 0.2, { frame: T(c), seed: 1340, y: 1.05 })],
    labels: (c) => [L("december 1220", c.start + 0.2, 90, 170, { size: 70 }), L("died of pleurisy", cue("pleurisy", c.start - 1), 90, 280, { size: 58 }), L("buried in a borrowed shirt", cue("borrowed shirt", c.start - 1), 90, 980, { size: 58 })],
  },
  // "Genghis had dispatched his two greatest generals— Jebe (a former enemy archer who had once shot Genghis's own horse out from under him and earned a promotion for admitting it)"
  {
    at: "Genghis had dispatched",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 6.4, 0, 4, 38), orbit([0, 1.4, 3.6], 5.8, 0, 4, 38)],
    actors: (c) => [toon(jebe, -1.0, 3.6, { mood: "smug", mouth: "smirk", lProp: "bow", lArm: A([30, 20]) }, { frame: T(c), seed: 1350 }), toon(subutai, 1.0, 3.6, { mood: "neutral", mouth: "flat", rProp: "sword", rArm: A([20, 30]) }, { frame: T(c), seed: 1351, flip: true })],
    labels: (c) => [L("his two greatest generals", c.start + 0.2, 90, 170, { size: 62 }), L("jebe", cue("Jebe", c.start - 1), 400, 300, { to: [-1.0, 2.0, 3.6], from: [460, 330], size: 72 })],
  },
  {
    at: "a former enemy archer",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "steppe",
    tint: "rgba(240,200,140,0.18)",
    cam: [orbit([0, 1.4, 3], 9, 0, 4, 40), orbit([0, 1.4, 3], 8.4, 0, 4, 40)],
    actors: (c) => {
      const confess = c.t > cue("earned a promotion", c.start - 1) - 0.2;
      return confess
        ? [toon(genghis, -1.4, 3, { mood: "happy", mouth: "grin", rArm: A([100, 20]), look: [0.8, 0] }, { frame: T(c), seed: 81 }), toon({ ...jebe, armour: null, coat: "#7a6a52" }, 0.8, 3, { mood: "worried", mouth: "flat", lProp: "bow", lArm: A([30, 20]), rArm: A([150, 10]), look: [-0.8, 0] }, { frame: T(c), seed: 1350, flip: true })]
        : [toon(genghis, -1.8, 3.2, { mood: "surprised", mouth: "o", lArm: A([150, 20]), rArm: A([150, 20]), look: [0.8, -0.2], tilt: -70 }, { y: 0.25, frame: T(c), seed: 81 }), horse(HORSES.white, -4.2 - c.lt * 2.5, 2.2, { gait: "gallop", phase: c.t * 12, frame: T(c), flip: true }), toon({ ...jebe, armour: null, coat: "#7a6a52" }, 2.6, 2.6, { mood: "smug", mouth: "grin", lProp: "bow", lArm: A([90, 0]), rArm: A([85, 130]), look: [-0.8, 0] }, { frame: T(c), seed: 1350, flip: true })];
    },
    labels: (c) => [L("he shot genghis's horse…", cue("shot Genghis's own horse", c.start - 1), 90, 170, { size: 58 }), L("…admitted it → promoted", cue("earned a promotion", c.start - 1), 90, 280, { size: 58 })],
  },
  // "and Subutai (a blacksmith's son who may be the greatest military strategist in history)— with 20,000 men to hunt the Shah down."
  {
    at: "and Subutai",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    blur: 3,
    cam: [orbit([0, 1.55, 3.6], 3.0, -8, 2, 34), orbit([0, 1.55, 3.6], 2.7, -6, 2, 34)],
    actors: (c) => [toon(subutai, 0, 3.6, { mood: "sly", mouth: "smirk", rArm: A([110, 140]), look: [0.4, -0.2] }, { frame: T(c), seed: 1351 })],
    labels: (c) => [L("subutai", cue("Subutai", c.start - 1), 1240, 170, { size: 80 }), L("a blacksmith's son", cue("blacksmith's son", c.start - 1), 1240, 290, { size: 54 }), L("maybe history's best strategist", cue("greatest military", c.start - 1), 1060, 980, { size: 52 })],
  },
  {
    at: "with 20,000 men",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-4 + c.lt * 4, 3, 16], target: [-4 + c.lt * 4, 1.2, 0], fov: 44 }),
    actors: (c) => Array.from({ length: 9 }).map((_, i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i % 3], -10 + c.lt * 4.6 + (i % 3) * 2.6, -1 + Math.floor(i / 3) * 2.2, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: i === 3 ? jebe : i === 4 ? subutai : clanRider(i % 5, i), a: { mood: "angry", mouth: "shout", rProp: i % 2 ? "bow" : "spear", rArm: A([60, 30]) } } })),
    labels: (c) => [L("20,000 riders: hunt the shah", c.start + 0.2, 90, 170, { size: 60 })],
  },
  // "When they learned the Shah was already dead, they didn't go home. They asked Genghis for permission to take the scenic route back."
  {
    at: "When they learned",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 6.4, 0, 4, 38), orbit([0, 1.4, 3.6], 5.8, 0, 4, 38)],
    actors: (c) => [toon(jebe, -1.0, 3.6, { mood: "happy", mouth: "grin", lArm: A([140, 30]), look: [0.8, 0] }, { frame: T(c), seed: 1350 }), toon(subutai, 1.0, 3.6, { mood: "sly", mouth: "smirk", rArm: A([90, 0]), look: [-0.8, 0] }, { frame: T(c), seed: 1351, flip: true })],
    labels: (c) => [L("shah dead. go home?", c.start + 0.2, 90, 170, { size: 64 }), L("“the scenic route, please”", cue("scenic route", c.start - 1), 90, 280, { size: 58 })],
  },
  // "What followed is the most absurd cavalry raid ever recorded. Over three years, those 20,000 riders looped entirely around the Caspian Sea—"
  {
    at: "What followed is",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => <LoopMap k={(c.t - cue("looped entirely", c.start - 1) + 0.5) / 5} t={c.t} marks={[["georgia", 800, 560, cue("Knights of Georgia", c.start - 1)], ["caucasus", 900, 500, cue("Caucasus", c.start - 1)], ["rus'", 900, 220, cue("Russian princes", c.start - 1)]]} />,
    labels: (c) => [L("the most absurd raid ever", c.start + 0.2, 90, 170, { size: 60 }), L("3 years around the caspian", cue("Over three years", c.start - 1), 90, 260, { size: 54 })],
  },
  // "crushing the Knights of Georgia,"
  {
    at: "crushing the Knights",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "alpine",
    cam: [orbit([0, 1.1, 3], 9, 10, 9, 40), orbit([0, 1.1, 3], 8.2, 6, 9, 40)],
    actors: (c) => [...[0, 1, 2].map((i) => corpse(georgian(i), -2.6 + i * 2.6, 3 + (i % 2) * 1.2, { frame: T(c), seed: 1360 + i, k: i % 2 ? -1 : 1, arrows: 2 })), horse(HORSES.dun, 3.8, 1.2, { frame: T(c), flip: true, rider: { l: jebe, a: { mood: "smug", mouth: "smirk", lProp: "bow", lArm: A([30, 20]) } } })],
    labels: (c) => [L("the knights of georgia", c.start + 0.2, 90, 170, { size: 62 })],
  },
  // "crossing the snowbound Caucasus Mountains in winter,"
  {
    at: "crossing the snowbound",
    set: () => <Steppe camp={false} winter />,
    sky: "snow",
    range: "alpine",
    cam: (c) => ({ pos: [-2 + c.lt * 1.2, 2.6, 12], target: [-2 + c.lt * 1.2, 1.6, 0], fov: 42 }),
    actors: (c) => [0, 1, 2, 3].map((i) => horse([HORSES.white, HORSES.dun, HORSES.bay, HORSES.grey][i], -6 + c.lt * 1.4 + i * 2.6, 1 + (i % 2) * 1.2, { gait: "walk", phase: c.t * 5 + i, frame: T(c), rider: { l: i === 1 ? subutai : clanRider(0, i), a: { mood: "worried", mouth: "grit", look: [0.6, -0.2] } } })),
    over: (c) => <Snowfall t={c.t} n={110} />,
    labels: (c) => [L("the caucasus, in winter", c.start + 0.2, 90, 170, { size: 62 })],
  },
  // "and riding straight into the lands of the Russian princes."
  {
    at: "and riding straight",
    set: () => <RiverValley />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.4, 2], 8, 0, 4, 40), orbit([0, 1.4, 2], 7.2, 0, 4, 40)],
    actors: (c) => [0, 1, 2].map((i) => toon(prince(i), -2.2 + i * 2.2, 1.8 + (i % 2) * 0.3, { mood: i === 1 ? "surprised" : "worried", mouth: "o", look: [0, -0.2] }, { frame: T(c), seed: 1370 + i })),
    labels: (c) => [L("the russian princes", c.start + 0.2, 90, 170, { size: 66 })],
  },
  // "In 1223, at the Battle of the Kalka River, they faced a massive Rus' and Kipchak coalition army outnumbering them nearly four to one."
  {
    at: "In1223",
    set: () => <RiverValley />,
    sky: "day",
    range: "hills",
    cam: [{ pos: [0, 10, 18], target: [0, 0.6, 0], fov: 46 }, { pos: [0, 9, 16], target: [0, 0.6, 0], fov: 46 }],
    actors: (c) => [
      ...Array.from({ length: 16 }).map((_, i) => toon(i % 3 === 2 ? kipchak(i) : rus(i), -1 + (i % 8) * 1.2, 1.4 + Math.floor(i / 8) * 1.6, { mood: "smug", mouth: "grin", rProp: "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 1380 + i, flip: true })),
      ...[0, 1, 2, 3].map((i) => horse(HORSES.dun, -7 + i * 1.3, 2 + (i % 2) * 1.2, { frame: T(c), rider: { l: clanRider(0, i), a: { mood: "smug", mouth: "smirk", rProp: "bow", rArm: A([20, 30]) } } })),
    ],
    labels: (c) => [L("1223: the kalka river", c.start + 0.2, 90, 170, { size: 66 }), L("outnumbered ~4 : 1", cue("four to one", c.start - 1), 90, 280, { size: 60 })],
  },
  // "Subutai used a nine-day feigned retreat to stretch the overconfident princes across the steppe, then spun around and slaughtered them."
  {
    at: "Subutai used",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "hills",
    cam: (c) => ({ pos: [-3 - c.lt * 4.4, 2.6, 18], target: [-4.5 - c.lt * 4.4, 1.3, 2], fov: 44 }),
    actors: (c) => [
      ...[0, 1, 2].map((i) => horse(HORSES.dun, -8 - c.lt * 4.6 + i * 1.8, 2 + i * 0.9, { gait: "gallop", phase: c.t * 12 + i, frame: T(c), flip: true, rider: { l: i === 1 ? subutai : clanRider(0, i), a: { mood: "sly", mouth: "grin", look: [1, 0] } } })),
      ...[0, 1, 2].map((i) => horse({ coat: "#a9a9a6", mane: "#5f5f5c", saddle: "#c8302c", cloth: "#2f5fa8" }, -2.6 - c.lt * 4.2 + i * 2.2, 1.6 + (i % 2) * 1.4, { gait: "gallop", phase: c.t * 10 + i, frame: T(c), flip: true, rider: { l: prince(i), a: { mood: "happy", mouth: "shout", rProp: "sword", rArm: A([150, 20]) } } })),
    ],
    labels: (c) => [L("a 9-day fake retreat", c.start + 0.3, 90, 170, { size: 62 })],
  },
  {
    at: "then spun around",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 1.0, 3], 10, 10, 10, 40), orbit([0, 1.0, 3], 9, 6, 10, 40)],
    actors: (c) => [...Array.from({ length: 5 }).map((_, i) => corpse(i % 2 ? kipchak(i) : rus(i), -3.6 + (i % 3) * 3.4, 2 + Math.floor(i / 3) * 2.6, { frame: T(c), seed: 1400 + i, k: i % 2 ? -1 : 1, arrows: 1 + (i % 2), pool: i % 2 === 0 })), horse(HORSES.white, 4.2, 0.4, { frame: T(c), flip: true, rider: { l: subutai, a: { mood: "smug", mouth: "smirk", rProp: "sword", rArm: A([30, 30]) } } })],
    labels: (c) => [L("slaughtered", cue("slaughtered them", c.start - 1), 90, 170, { size: 72 })],
  },
  // "According to Russian chronicles, the Mongols laid heavy wooden floorboards directly over the captured Russian princes, set up banquet tables on top, and held a victory feast ..."
  {
    at: "According to Russian",
    set: () => <Feast />,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 0.75, 2], 8.0, 22, 1, 40), orbit([0, 0.75, 2], 7.4, 18, 1, 40)],
    actors: (c) => [
      ...[0, 1, 2].map((i) => corpse(prince(i), -2.4 + i * 2.4, 2.0 + (i % 2) * 0.4, { frame: T(c), seed: 1410 + i, k: i % 2 ? -1 : 1 })),
      ...[0, 1, 2, 3].map((i) => toon(i === 1 ? jebe : i === 2 ? subutai : clanRider(0, i + 3), -2.4 + i * 1.6, 2.9, { seated: true, mood: "happy", mouth: "grin", rProp: "cup", rArm: A([60, 90]) }, { y: 0.68, frame: T(c), seed: 1420 + i })),
    ],
    labels: (c) => [L("source: russian chronicles", c.start + 0.2, 90, 170, { size: 54 }), L("a feast on top of the princes", cue("victory feast", c.start - 1), 90, 980, { size: 58 })],
  },
  // "Then Jebe and Subutai simply rode home— completing an 8,000-kilometer circle."
  {
    at: "Then Jebe and Subutai",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => <LoopMap k={0.5 + c.lt / 3} t={c.t} marks={[["georgia", 800, 560, -1], ["caucasus", 900, 500, -1], ["rus'", 900, 220, -1]]} />,
    labels: (c) => [L("an 8,000 km circle", cue("8,000-kilometer", c.start - 1), 90, 170, { size: 66 })],
  },
  // "It wasn't even an invasion. It was a scouting report. And Europe had no idea its address had just been written down."
  {
    at: "It wasn't even an",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    blur: 3,
    cam: [orbit([0, 1.55, 3.6], 3.0, 8, 2, 34), orbit([0, 1.55, 3.6], 2.7, 6, 2, 34)],
    actors: (c) => [toon(subutai, 0, 3.6, { mood: "sly", mouth: "smirk", lProp: "scroll", lArm: A([40, 90]), look: [0.3, 0.4] }, { frame: T(c), seed: 1351 })],
    labels: (c) => [L("a scouting report", cue("scouting report", c.start - 1), 1180, 170, { size: 66 })],
  },
  {
    at: "And Europe had",
    set: () => <Steppe />,
    sky: "dusk",
    range: "steppe",
    blur: 8,
    cam: [orbit([0, 1.4, 3], 6, 0, 3, 38), orbit([0, 1.4, 3], 5.8, 0, 3, 38)],
    over: (c) => (
      <g transform={`translate(960 540) scale(${0.7 + 0.3 * clamp01(c.lt * 2)})`} opacity={clamp01(c.lt * 3)} style={SH}>
        <rect x={-500} y={-260} width={1000} height={520} rx={16} fill="#f7e8c6" stroke="#c99a2e" strokeWidth={10} />
        <text y={-120} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={60} fill="#7a2f28">
          NEXT ADDRESS:
        </text>
        <text y={40} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={130} fill="#2a1d12">
          EUROPE
        </text>
        <path d="M -320 120 L 320 120" stroke="#c8302c" strokeWidth={10} strokeDasharray="20 12" />
      </g>
    ),
  },
];

export const PART13_END = cue("Genghis returned east") - 0.3;
export const P13_MUSIC: [number, number, string][] = [
  [cue("What followed across") - 1, cue("And what about proud"), "dark"],
  [cue("And what about proud"), cue("Genghis had dispatched"), "court"],
  [cue("Genghis had dispatched"), cue("According to Russian"), "war"],
  [cue("According to Russian"), cue("Genghis returned east") - 1, "dark"],
];
export const P13_SFX: [number, string, number, number?][] = [
  [cue("What followed across"), "fire-synth.mp3", 0.12, 6],
  [cue("At Nishapur") + 1.0, "arrow.mp3", 0.16],
  [cue("the city was emptied"), "wind-synth2.mp3", 0.12, 5],
  [cue("Terrified of his own"), "gallop-synth.mp3", 0.14, 3],
  [cue("until he reached"), "sea-waves-synth.mp3", 0.12, 6],
  [cue("with 20,000 men"), "gallop-synth1.mp3", 0.16, 4],
  [cue("crushing the Knights"), "sword-swish-synth.mp3", 0.14],
  [cue("crossing the snowbound"), "wind-synth.mp3", 0.14, 5],
  [cue("Subutai used"), "gallop-synth2.mp3", 0.16, 4],
  [cue("then spun around"), "arrow1.mp3", 0.16],
];
