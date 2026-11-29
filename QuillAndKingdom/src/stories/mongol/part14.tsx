// 06 Mongol Empire — PART 14 ("Genghis returned east" → "His two eldest sons"): the Xia insult, the fall from the horse,
// death in August 1227, the secret burial, the Great Taboo, other empires that collapsed, "big mistake", succession.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Box } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, corpse, horse, makeCues, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { CAST, clanRider, herder, townsman, townswoman } from "./cast";
import { ChinaMap } from "./part8";
import { CityWall, CITY_WALL_TOP, GerInside, GraveMountain, Globe, OxCart, RiverValley, Steppe, faceLon } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const genghisOld: Look = { ...CAST.temujinYoung, hair: "#8a8278", beard: "short", beardColor: "#bfb8ae", moustache: "mongol", hatColor: "#c8302c", hatTrim: "#f2c14e", coat: "#2f5fa8", coat2: "#264d8a", trim: "#f2c14e", sash: "#f2c14e" };
const genghisOldWar: Look = { ...genghisOld, hat: "helm", hatColor: "#8f9aa4", hatTrim: "#c99a2e", plume: "#c8302c", armour: "lamellar", armourColor: "#7a6a5a" };
const xiaCommander: Look = { skin: "#e0b088", hair: "#1f1a17", hairStyle: "short", hat: "helm", hatColor: "#c99a2e", hatTrim: "#7a2f28", plume: "#c8302c", garment: "tunic", coat: "#d9542c", armour: "lamellar", armourColor: "#8a6a4a", sash: "#7a2f28", moustache: "thin", beard: "goatee", legs: "#3a2a20" };
const xiaRuler = (i: number): Look => ({ skin: "#e0b088", hair: "#1f1a17", hairStyle: "short", hat: i ? "jin" : "crown", hatColor: "#f2c14e", garment: "robe", coat: ["#d9542c", "#b8442a", "#e8a23a"][i % 3], trim: "#f2c14e", sash: "#f2c14e", moustache: "thin", beard: i % 2 ? "goatee" : undefined, legs: "#3a2a20" });
const yelu: Look = { skin: "#e8bf98", hair: "#1f1a17", hairStyle: "bun", hat: "jin", garment: "robe", coat: "#f4efe3", coat2: "#e2dccd", trim: "#2f5fa8", sash: "#2f5fa8", beard: "long", moustache: "thin", legs: "#3a3a4a" };
const son = (i: number): Look => ({ ...clanRider(i, i + 20), armour: "lamellar", plume: ["#c8302c", "#3e8c5a", "#f2c14e", "#2f5fa8"][i % 4], moustache: "mongol" });
const alexander: Look = { skin: "#f0c8a8", hair: "#e8b84a", hairStyle: "short", hat: "helm", hatColor: "#c99a2e", hatTrim: "#7a2f28", plume: "#c8302c", garment: "tunic", coat: "#6b3fa0", cloak: "#c8302c", sash: "#f2c14e", legs: "#c99a2e", boots: "#7a2f28" };
const attila: Look = { skin: "#d9a27a", hair: "#1f1a17", hairStyle: "braids", hat: "fur", hatColor: "#5b4a3e", hatTrim: "#c9a37a", garment: "deel", coat: "#7a5a3e", trim: "#c9a37a", sash: "#c8302c", beard: "goatee", moustache: "mongol", legs: "#4a3a30" };
const knight: Look = { skin: "#f0c8a8", hair: "#8a5a33", hairStyle: "short", hat: "knight", hatColor: "#a9b3bd", garment: "tunic", coat: "#a9b3bd", armour: "mail", armourColor: "#a9b3bd", surcoat: "#f4efe3", legs: "#7f8a96", boots: "#4a4a4a" };

// ---------- overlays ----------
const Drone: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x + Math.sin(t * 1.3) * 30} ${y + Math.sin(t * 2.1) * 12}) scale(${s})`} style={SH}>
    <rect x={-50} y={-14} width={100} height={28} rx={10} fill="#3a3a44" />
    {[-70, 70].map((dx) => (
      <g key={dx}>
        <line x1={dx * 0.7} y1={0} x2={dx} y2={-16} stroke="#3a3a44" strokeWidth={8} />
        <ellipse cx={dx} cy={-20} rx={40 + Math.sin(t * 60) * 6} ry={5} fill="#9aa0a6" opacity={0.8} />
      </g>
    ))}
    <circle cx={0} cy={18} r={10} fill="#e0453a" />
  </g>
);
const Satellite: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) rotate(-20)`} style={SH}>
    <rect x={-120} y={-20} width={80} height={40} fill="#2f5fa8" stroke="#fff" strokeWidth={4} />
    <rect x={40} y={-20} width={80} height={40} fill="#2f5fa8" stroke="#fff" strokeWidth={4} />
    <rect x={-40} y={-30} width={80} height={60} rx={8} fill="#c99a2e" />
  </g>
);
const Shatter: React.FC<{ k: number; c: string }> = ({ k, c }) => (
  <g transform="translate(1400 520)" style={SH}>
    {Array.from({ length: 6 }).map((_, i) => {
      const a = (i / 6) * Math.PI * 2;
      const d = clamp01(k) * 160;
      return <path key={i} d={`M 0 0 L ${Math.cos(a) * 150} ${Math.sin(a) * 150} L ${Math.cos(a + 1.05) * 150} ${Math.sin(a + 1.05) * 150} Z`} fill={c} stroke="#fff" strokeWidth={5} transform={`translate(${Math.cos(a + 0.5) * d} ${Math.sin(a + 0.5) * d}) rotate(${k * (i % 2 ? 30 : -30)})`} />;
    })}
  </g>
);

// ---------- sets / lights ----------
const gerLight = (c: { t: number }) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />;
const SPACE = () => (
  <>
    <directionalLight position={[-12, 8, 20]} intensity={2.6} color="#ffffff" />
    <ambientLight intensity={0.9} />
  </>
);
const FuneralCart: React.FC<{ x: number }> = ({ x }) => (
  <group>
    <OxCart p={[x, 0, 2.6]} face={0} load={false} />
    <Box p={[x, 1.25, 2.6]} s={[1.9, 0.55, 0.9]} c="#7a2f28" />
    <Box p={[x, 1.58, 2.6]} s={[2.0, 0.1, 1.0]} c="#f2c14e" />
  </group>
);

export const SHOTS_P14: ShotDef[] = [
  // "Genghis returned east with one final grudge to settle."
  {
    at: "Genghis returned east",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "steppe",
    cam: (c) => ({ pos: [-1 + c.lt * 2, 1.8, 10], target: [-1 + c.lt * 2, 1.4, 2], fov: 40 }),
    actors: (c) => [horse(HORSES.white, -1 + c.lt * 2.2, 2.6, { gait: "walk", phase: c.t * 7, frame: T(c), rider: { l: genghisOld, a: { mood: "angry", mouth: "flat", look: [0.8, 0] } } })],
    labels: (c) => [L("one final grudge", cue("final grudge", c.start - 1), 90, 170, { size: 70 })],
  },
  // "Remember Western Xia, the little kingdom that promised to send troops whenever the Khan called?"
  {
    at: "Remember Western Xia",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => <ChinaMap show={["mongolia", "xia", "jin", "song"]} hi="xia" t={c.t} />,
    labels: (c) => [L("xia promised troops", cue("promised to send", c.start - 1), 1380, 150, { size: 52 })],
  },
  // "When Genghis asked them for soldiers to fight Khwarazm, their commander sneered that if Genghis didn't have enough men, he shouldn't be Great Khan."
  {
    at: "When Genghis asked",
    set: () => <CityWall />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 13, -5.6], 6, 0, -8, 38), orbit([0, 13, -5.6], 5.4, 0, -8, 38)],
    actors: (c) => [toon(xiaCommander, 0, -5.6, { mood: "smug", mouth: c.t > cue("sneered", c.start - 1) ? "smirk" : "flat", rArm: A([60, 120]), look: [0, 0.5], tilt: c.t > cue("sneered", c.start - 1) ? -6 : 0 }, { y: CITY_WALL_TOP, frame: T(c), seed: 1450 })],
    labels: (c) => [L("“not enough men? then don't be khan.”", cue("didn't have enough", c.start - 1), 90, 1000, { size: 54 })],
  },
  // "Bad idea. In 1226, now in his sixties, Genghis marched south to erase Western Xia for good."
  {
    at: "Bad idea",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    blur: 3,
    cam: [orbit([0, 1.55, 3.6], 2.8, 0, 2, 34), orbit([0, 1.55, 3.6], 2.5, 0, 2, 34)],
    actors: (c) => [toon(genghisOld, 0, 3.6, { mood: "angry", mouth: "grit", look: [0, -0.1] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("bad idea.", c.start + 0.1, 90, 170, { size: 84 })],
  },
  {
    at: "In1226",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "desert",
    cam: (c) => ({ pos: [-4 + c.lt * 3, 3.2, 17], target: [-4 + c.lt * 3, 1.2, 0], fov: 44 }),
    actors: (c) => Array.from({ length: 9 }).map((_, i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i % 3], -10 + c.lt * 3.6 + (i % 3) * 2.6, -1 + Math.floor(i / 3) * 2.2, { gait: "walk", phase: c.t * 7 + i, frame: T(c), rider: { l: i === 4 ? genghisOldWar : clanRider(i % 5, i + 30), a: { mood: "angry", mouth: "flat", rProp: i % 2 ? "bow" : "spear", rArm: A([12, 40]) } } })),
    labels: (c) => [L("1226", c.start + 0.1, 90, 170, { size: 110 }), L("genghis, in his 60s", cue("sixties", c.start - 1), 90, 290, { size: 60 })],
  },
  // "During the campaign, he fell hard from his horse while hunting wild asses,"
  {
    at: "During the campaign",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 1.4, 3], 8, 0, 4, 40), orbit([0, 1.4, 3], 7.4, 0, 4, 40)],
    actors: (c) => {
      const fall = clamp01((c.t - cue("fell hard", c.start - 1)) / 0.6);
      return [
        ...[0, 1].map((i) => horse({ coat: "#b8a48a", mane: "#4a3a30", socks: "#e8dcc4" }, 3.4 + i * 1.6 + c.lt * 1.2, 1.6 + i * 0.6, { gait: "gallop", phase: c.t * 12 + i, frame: T(c), scale: 0.8 })),
        horse(HORSES.white, -0.8 + c.lt * 0.6, 3, { gait: fall > 0 ? "stand" : "gallop", phase: c.t * 12, frame: T(c), rider: fall > 0 ? undefined : { l: genghisOld, a: { mood: "happy", mouth: "grin", rProp: "bow", rArm: A([80, 10]) } } }),
        ...(fall > 0 ? [toon(genghisOld, -1.6 + c.lt * 0.3, 3.4, { mood: "surprised", mouth: "o", tilt: -70 * fall, lArm: A([150, 20]), rArm: A([150, 20]) }, { y: 1.1 * (1 - fall), frame: T(c), seed: 81 })] : []),
      ];
    },
    labels: (c) => [L("hunting wild asses", cue("wild asses", c.start - 1), 1240, 170, { size: 60 }), L("a hard fall", cue("fell hard", c.start - 1), 90, 170, { size: 70 })],
  },
  // "suffering severe internal injuries and a raging fever. His advisors begged him to retreat. He refused."
  {
    at: "suffering severe",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0.2, 1.9, 4.4], target: [0, 1.0, 0.4], fov: 42 }, { pos: [0.2, 1.85, 4.1], target: [0, 1.0, 0.4], fov: 42 }],
    actors: (c) => [toon(genghisOld, -0.2, 0.6, { seated: true, mood: "sad", mouth: "grit", sweat: true, look: [0.2, 0.4] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("internal injuries · fever", c.start + 0.3, 90, 170, { size: 60 })],
  },
  {
    at: "His advisors begged",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0.2, 1.6, 4.2], target: [0, 1.0, 0.4], fov: 44 }, { pos: [0.2, 1.55, 3.9], target: [0, 1.0, 0.4], fov: 44 }],
    actors: (c) => {
      const refuse = c.t > cue("He refused", c.start - 1);
      return [
        toon(genghisOld, -1.4, 0.5, { seated: true, mood: refuse ? "angry" : "sad", mouth: refuse ? "shout" : "flat", rArm: refuse ? A([90, 0]) : A([20, 30]), sweat: true, tilt: refuse ? Math.sin(c.t * 14) * 5 : 0, look: [0.8, 0] }, { frame: T(c), seed: 81 }),
        toon(yelu, 0.4, 0.6, { mood: "worried", mouth: "o", lArm: A([60, 120]), rArm: A([60, 120]), look: [-0.8, 0] }, { h: 2.0, frame: T(c), seed: 1100, flip: true }),
        toon(son(2), 1.8, 0.2, { mood: "worried", mouth: "flat", look: [-0.8, 0] }, { frame: T(c), seed: 1460, flip: true }),
      ];
    },
    labels: (c) => [L("“retreat!”", cue("begged him", c.start - 1), 1300, 170, { size: 66 }), L("he refused", cue("He refused", c.start - 1), 90, 170, { size: 70 })],
  },
  // "In August 1227, just days before the Xia capital surrendered, the most feared human being on Earth died."
  {
    at: "In August1227",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0.2, 2.5, 4.6], target: [0, 0.9, 0.3], fov: 44 }, { pos: [0.2, 2.45, 4.3], target: [0, 0.9, 0.3], fov: 44 }],
    actors: (c) => [corpse(genghisOld, -0.3, 0.7, { frame: T(c), seed: 1470, y: 0.05 }), ...[0, 1, 2].map((i) => toon(son(i), -1.8 + i * 1.6, -0.6, { mood: "sad", mouth: "frown", look: [0, 0.6] }, { frame: T(c), seed: 1461 + i }))],
    labels: (c) => [L("august 1227", c.start + 0.1, 90, 170, { size: 76 }), L("genghis khan dies", cue("most feared", c.start - 1), 90, 290, { size: 62 })],
  },
  // "His final orders were pure cold calculation: keep his death a secret until the Xia rulers walked out to surrender, then kill them all. His sons obeyed."
  {
    at: "His final orders",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0, 1.6, 4.2], target: [0, 1.1, 0.4], fov: 42 }, { pos: [0, 1.55, 3.9], target: [0, 1.1, 0.4], fov: 42 }],
    actors: (c) => [0, 1, 2].map((i) => toon(son(i), -1.6 + i * 1.6, 0.4, { mood: "sly", mouth: "flat", rArm: i === 1 ? A([100, 140]) : undefined, look: [i === 1 ? 0 : i ? -0.8 : 0.8, 0], tilt: i === 1 ? 6 : 0 }, { frame: T(c), seed: 1461 + i, flip: i === 2 })),
    labels: (c) => [L("keep it secret…", cue("keep his death", c.start - 1), 90, 170, { size: 66 })],
  },
  {
    at: "until the Xia rulers",
    set: () => <CityWall open={1} />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 1.6, 0], 11, 15, 5, 42), orbit([0, 1.6, 0], 10, 10, 5, 42)],
    actors: (c) => {
      const dead = c.t > cue("kill them all", c.start - 1) + 0.3;
      return dead
        ? [...[0, 1, 2].map((i) => corpse(xiaRuler(i), -2 + i * 2, 1.0 + (i % 2) * 0.6, { frame: T(c), seed: 1480 + i, k: i % 2 ? -1 : 1, pool: true })), toon(son(1), 3.6, 2.2, { mood: "angry", mouth: "flat", rProp: "sword", rArm: A([30, 30]), look: [-0.8, 0] }, { frame: T(c), seed: 1462, flip: true })]
        : [...[0, 1, 2].map((i) => toon(xiaRuler(i), -1.4 + i * 1.4, -2 + c.lt * 1.2, { walk: c.t * 5 + i, mood: "worried", mouth: "flat", lArm: A([40, 110]), rArm: A([40, 110]) }, { frame: T(c), seed: 1480 + i })), toon(son(1), 3.6, 2.2, { mood: "sly", mouth: "smirk", look: [-0.8, 0] }, { frame: T(c), seed: 1462, flip: true })];
    },
    labels: (c) => [L("the xia surrender…", c.start + 0.2, 90, 170, { size: 62 }), L("…and are killed", cue("kill them all", c.start - 1), 90, 280, { size: 62 }), L("his sons obeyed", cue("His sons obeyed", c.start - 1), 90, 980, { size: 58 })],
  },
  // "Then came history's greatest unsolved disappearing act."
  {
    at: "Then came history's",
    set: () => <GraveMountain />,
    sky: "dusk",
    range: "alpine",
    fog: [20, 140],
    cam: [orbit([0, 5, -10], 30, 0, 8, 40), orbit([0, 4, -10], 24, 0, 6, 40)],
    over: (c, project) => {
      const p = project([0, 3.5, -4]);
      return (
        <text x={p.x} y={p.y + Math.sin(c.lt * 8) * 6} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={260} fill="#fff" opacity={clamp01(c.lt * 3)} style={SH}>
          ?
        </text>
      );
    },
    labels: (c) => [L("the greatest disappearing act", c.start + 0.2, 90, 170, { size: 60 })],
  },
  // "Genghis Khan's body was carried back to the sacred mountain of Burkhan Khaldun in northeastern Mongolia."
  {
    at: "Genghis Khan's body",
    set: (c) => (
      <group>
        <Steppe camp={false} />
        <FuneralCart x={-4 + c.lt * 0.8} />
      </group>
    ),
    sky: "dusk",
    range: "alpine",
    cam: (c) => ({ pos: [-2 + c.lt * 0.8, 2.0, 12], target: [-2 + c.lt * 0.8, 1.2, 2], fov: 42 }),
    actors: (c) => [...[0, 1].map((i) => horse(HORSES.black, -7.2 + c.lt * 0.8 - i * 2.2, 3.6 + i * 0.4, { gait: "walk", phase: c.t * 5 + i, frame: T(c), rider: { l: clanRider(0, i + 40), a: { mood: "sad", mouth: "flat", rProp: "banner", rArm: A([12, 40]) } } })), horse(HORSES.black, -0.8 + c.lt * 0.8, 3.8, { gait: "walk", phase: c.t * 5 + 3, frame: T(c), rider: { l: son(2), a: { mood: "sad", mouth: "flat" } } })],
    labels: (c) => [L("to burkhan khaldun", cue("Burkhan Khaldun", c.start - 1), 90, 170, { size: 66 })],
  },
  // "Legend says the funeral escort killed every single person and animal they crossed along the road so nobody could speak of the route."
  {
    at: "Legend says the funeral",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "alpine",
    cam: [orbit([0, 1.0, 3], 9, 10, 9, 40), orbit([0, 1.0, 3], 8.2, 6, 9, 40)],
    actors: (c) => [corpse(herder(41), -2.4, 3.2, { frame: T(c), seed: 1490, arrows: 1, pool: true }), corpse(townswoman(3), 0.4, 4.0, { frame: T(c), seed: 1491, k: -1 }), horse(HORSES.black, 3.6, 1.6, { frame: T(c), flip: true, rider: { l: clanRider(0, 40), a: { mood: "angry", mouth: "flat", rProp: "sword", rArm: A([30, 30]) } } })],
    labels: (c) => [L("legend:", c.start + 0.2, 90, 170, { size: 66 }), L("no witnesses on the road", cue("nobody could speak", c.start - 1), 90, 280, { size: 58 })],
  },
  // "Once buried, a thousand horsemen rode back and forth over the site until the grass looked completely untouched—"
  {
    at: "Once buried",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "alpine",
    cam: [{ pos: [0, 16, 16], target: [0, 0, 0], fov: 46 }, { pos: [0, 15, 14], target: [0, 0, 0], fov: 46 }],
    actors: (c) => Array.from({ length: 8 }).map((_, i) => {
      const dir = i % 2 ? 1 : -1;
      const x = ((c.t * 4 * dir + i * 3) % 20) - 10;
      return horse([HORSES.white, HORSES.dun, HORSES.bay, HORSES.black][i % 4], x, -4 + i * 1.1, { gait: "gallop", phase: c.t * 12 + i, frame: T(c), flip: dir < 0, rider: { l: clanRider(i % 5, i + 42), a: { mood: "neutral", mouth: "flat" } } });
    }),
    labels: (c) => [L("1,000 horsemen trample the site", cue("thousand horsemen", c.start - 1), 90, 170, { size: 58 }), L("the grass looks untouched", cue("completely untouched", c.start - 1), 90, 980, { size: 58 })],
  },
  // "some accounts even claim a river was diverted over the grave."
  {
    at: "some accounts even",
    set: () => <RiverValley />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.2, -1.5], 12, 0, 12, 42), orbit([0, 1.2, -1.5], 11, 0, 12, 42)],
    labels: (c) => [L("a river over the grave?", cue("river was diverted", c.start - 1), 90, 170, { size: 64 }), L("(some accounts)", c.start + 0.2, 90, 280, { size: 50 })],
  },
  // "Then the soldiers who buried him were killed by another escort, who were killed in turn."
  {
    at: "Then the soldiers",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "alpine",
    cam: [orbit([0, 1.0, 3], 10, -10, 9, 40), orbit([0, 1.0, 3], 9, -6, 9, 40)],
    actors: (c) => [
      ...[0, 1, 2].map((i) => corpse(clanRider(0, i + 40), -3 + i * 2.4, 3 + (i % 2) * 1.2, { frame: T(c), seed: 1500 + i, k: i % 2 ? -1 : 1, pool: true })),
      ...(c.t > cue("killed in turn", c.start - 1) - 0.2 ? [corpse(clanRider(2, 48), 3.6, 1.6, { frame: T(c), seed: 1505, pool: true })] : [toon(clanRider(2, 48), 3.6, 1.6, { mood: "angry", mouth: "flat", rProp: "sword", rArm: A([30, 30]) }, { frame: T(c), seed: 1505, flip: true })]),
    ],
    labels: (c) => [L("…then the next escort", cue("another escort", c.start - 1), 90, 170, { size: 60 }), L("…and the next", cue("killed in turn", c.start - 1), 90, 280, { size: 60 })],
  },
  // "Whether every gruesome detail is literal or myth, the result is undeniable: the entire region was declared Ikh Khorig— the Great Taboo— guarded by elite soldiers for centuries."
  {
    at: "Whether every gruesome",
    set: () => <GraveMountain />,
    sky: "day",
    range: "alpine",
    fog: [30, 160],
    cam: [orbit([0, 3, -6], 22, 0, 6, 40), orbit([0, 3, -6], 19, 0, 5, 40)],
    actors: (c) => [0, 1, 2].map((i) => toon(clanRider(0, i + 50), -3 + i * 3, 3, { mood: "neutral", mouth: "flat", rProp: "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 1510 + i })),
    labels: (c) => [L("myth or fact?", c.start + 0.2, 90, 170, { size: 66 }), L("ikh khorig — “the great taboo”", cue("Ikh Khorig", c.start - 1), 90, 280, { size: 58 }), L("guarded for centuries", cue("for centuries", c.start - 1), 90, 980, { size: 58 })],
  },
  // "Even today, with satellites, ground-penetrating radar, and drones, nobody has ever found the tomb of Genghis Khan."
  {
    at: "Even today with",
    set: () => <GraveMountain />,
    sky: "day",
    range: "alpine",
    fog: [30, 160],
    cam: [orbit([0, 5, -10], 30, 0, 8, 40), orbit([0, 4, -10], 26, 0, 6, 40)],
    over: (c) => (
      <g>
        {c.t > cue("satellites", c.start - 1) && <Satellite x={1560} y={160} />}
        {c.t > cue("drones", c.start - 1) && <Drone x={1200} y={330} t={c.t} />}
        {c.t > cue("nobody has ever", c.start - 1) && (
          <text x={960} y={620} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={220} fill="#fff" style={SH}>
            ?
          </text>
        )}
      </g>
    ),
    labels: (c) => [L("satellites · radar · drones", cue("satellites", c.start - 1), 90, 170, { size: 56 }), L("tomb: never found", cue("nobody has ever", c.start - 1), 90, 980, { size: 66 })],
  },
  // "Most Mongolians hope nobody ever does."
  {
    at: "Most Mongolians",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.3, 3.6], 6.4, 0, 4, 38), orbit([0, 1.3, 3.6], 5.8, 0, 4, 38)],
    actors: (c) => [toon(CAST.modernDad, -0.8, 3.6, { mood: "happy", mouth: "smile", look: [0.6, -0.2] }, { frame: T(c), seed: 1520 }), toon(CAST.modernMom, 0.8, 3.6, { mood: "happy", mouth: "smile", look: [-0.6, -0.2] }, { frame: T(c), seed: 1521, flip: true })],
    labels: (c) => [L("“let him rest.”", c.start + 0.3, 90, 170, { size: 70 })],
  },
  // "Here is where almost every other empire in history collapses. Alexander the Great dies? His empire explodes overnight."
  {
    at: "Here is where almost",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "desert",
    cam: [orbit([-1, 0.8, 3], 5.6, 0, 14, 38), orbit([-1, 0.8, 3], 5.2, 0, 14, 38)],
    actors: (c) => [corpse(alexander, -1.2, 3, { frame: T(c), seed: 1530 })],
    over: (c) => <Shatter k={c.t - cue("explodes overnight", c.start - 1) + 0.3} c="#6b3fa0" />,
    labels: (c) => [L("alexander the great dies", cue("Alexander the Great", c.start - 1), 90, 170, { size: 60 }), L("→ his empire splinters", cue("explodes overnight", c.start - 1), 90, 280, { size: 58 })],
  },
  // "Attila the Hun dies? Gone in two years."
  {
    at: "Attila the Hun",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([-1, 0.8, 3], 5.6, 0, 14, 38), orbit([-1, 0.8, 3], 5.2, 0, 14, 38)],
    actors: (c) => [corpse(attila, -1.2, 3, { frame: T(c), seed: 1531, k: -1 })],
    over: (c) => <Shatter k={c.t - cue("Gone in two", c.start - 1) + 0.3} c="#7a5a3e" />,
    labels: (c) => [L("attila dies", c.start + 0.1, 90, 170, { size: 66 }), L("→ gone in 2 years", cue("Gone in two", c.start - 1), 90, 280, { size: 58 })],
  },
  // "So when Genghis Khan dropped dead in 1227, the rest of the world sighed in relief."
  {
    at: "So when Genghis",
    set: () => <CityWall />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 1.4, 1], 9, 0, 5, 40), orbit([0, 1.4, 1], 8.2, 0, 5, 40)],
    actors: (c) => [townsman(2), townswoman(3), knight, townsman(5)].map((l, i) => toon(l, -2.7 + i * 1.8, 1 + (i % 2) * 0.3, { mood: "happy", mouth: "grin", lArm: A([140, 20]), rArm: A([140, 20]), tilt: Math.sin(c.t * 8 + i) * 5 }, { frame: T(c), seed: 1540 + i })),
    labels: (c) => [L("1227: the world relaxes", cue("in1227", c.start - 1), 90, 170, { size: 62 })],
  },
  // "Big mistake. Because Genghis Khan's empire hadn't even hit half its peak size yet."
  {
    at: "Big mistake",
    set: (c) => <Globe spin={faceLon(80 - c.k * 20)} empire={0.45 + 0.1 * clamp01(c.lt / 3)} />,
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 3, 19], target: [0, 2.6, 0], fov: 34 }, { pos: [0, 3, 17.5], target: [0, 2.6, 0], fov: 34 }],
    labels: (c) => [L("big mistake.", c.start + 0.1, 90, 170, { size: 84 }), L("not even half its peak size yet", cue("half its peak", c.start - 1), 90, 980, { size: 56 })],
  },
  // "Before dying, Genghis had solved the deadliest trap of any dynasty: succession."
  {
    at: "Before dying",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0, 1.6, 4.4], target: [0, 1.1, 0.4], fov: 48 }, { pos: [0, 1.55, 4.2], target: [0, 1.1, 0.4], fov: 48 }],
    actors: (c) => [toon(genghisOld, -2.0, 0.3, { mood: "neutral", mouth: "flat", rArm: A([70, 10]), look: [0.8, 0] }, { frame: T(c), seed: 81 }), ...[0, 1, 2, 3].map((i) => toon(son(i), -0.7 + i * 0.85, 0.6 + (i % 2) * 0.3, { mood: "neutral", mouth: "flat", look: [-0.8, 0] }, { frame: T(c), seed: 1461 + i, flip: true }))],
    labels: (c) => [L("succession", cue("succession", c.start - 1), 90, 170, { size: 80 })],
  },
];

export const PART14_END = cue("His two eldest") - 0.3;
export const P14_MUSIC: [number, number, string][] = [
  [cue("Genghis returned east") - 1, cue("During the campaign"), "war"],
  [cue("During the campaign"), cue("Here is where almost"), "dark"],
  [cue("Here is where almost"), cue("His two eldest") - 1, "court"],
];
export const P14_SFX: [number, string, number, number?][] = [
  [cue("In1226"), "gallop-synth.mp3", 0.14, 3],
  [cue("fell hard") + 0.2, "whoosh-soft-synth.mp3", 0.16],
  [cue("In August1227"), "wind-synth.mp3", 0.12, 5],
  [cue("kill them all") + 0.3, "sword-swish-synth.mp3", 0.14],
  [cue("Once buried"), "gallop-synth1.mp3", 0.16, 4],
  [cue("some accounts even"), "sea-waves-synth1.mp3", 0.12, 4],
  [cue("Even today with"), "whoosh-soft-synth1.mp3", 0.14],
  [cue("Big mistake"), "pop-synth.mp3", 0.16],
];
