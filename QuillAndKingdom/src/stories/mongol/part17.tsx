// 06 Mongol Empire — PART 17 ("Just forty-eight hours later" → "Back in Mongolia"): Mohi, the map of late 1241, the
// bells and the Four Horsemen, skit 7 (the lords who pray), Ögedei's death, the turn east, tree rings, the Golden Horde.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Box, Cone } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, corpse, fire, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { clanRider } from "./cast";
import { Trebuchet } from "./part10";
import { Goblet } from "./part15";
import { MudForest } from "./part16";
import { Kurultai } from "./part5";
import { CityWall, Ger, GerInside, Isle, RiverValley, Steppe } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const batu: Look = { ...clanRider(2, 70), hat: "helm", hatColor: "#8f9aa4", hatTrim: "#c99a2e", plume: "#3e8c5a", coat: "#3e8c5a", armour: "lamellar", armourColor: "#7a6a5a", moustache: "thin", beard: undefined, cheeks: true };
const ogedei: Look = { ...clanRider(0, 23), hat: "fur", hatColor: "#e8a23a", hatTrim: "#f4efe3", armour: null, coat: "#e8a23a", coat2: "#c98a26", trim: "#f4efe3", sash: "#2f5fa8", moustache: "mongol", beard: "goatee", cheeks: true };
const hungarian = (i: number): Look => ({ skin: "#f0c8a8", hair: "#3a2a20", hairStyle: "short", hat: "knight", hatColor: "#a9b3bd", garment: "tunic", coat: "#a9b3bd", armour: "mail", armourColor: "#a9b3bd", surcoat: ["#c8302c", "#3e8c5a", "#f4efe3"][i % 3], crossColor: "#f4f1ea", legs: "#7f8a96", boots: "#4a4a4a" });
const bela: Look = { skin: "#f0c8a8", hair: "#8a5a33", hairStyle: "short", hat: "crown", hatColor: "#f2c14e", garment: "robe", coat: "#c8302c", cloak: "#2f5fa8", trim: "#f2c14e", sash: "#f2c14e", beard: "short", moustache: "big", legs: "#3a2a20" };
const emperor: Look = { skin: "#f0c8a8", hair: "#c99a5b", hairStyle: "short", hat: "crown", hatColor: "#f2c14e", garment: "robe", coat: "#2b2523", cloak: "#c8302c", trim: "#f2c14e", sash: "#f2c14e", beard: "full", beardColor: "#c99a5b", legs: "#2b2523" };
const pope: Look = { skin: "#f0c8a8", hair: "#e8e4dc", hairStyle: "short", hat: "hood", hatColor: "#f4efe3", garment: "robe", coat: "#f4efe3", cloak: "#c8302c", trim: "#f2c14e", sash: "#f2c14e", beard: "short", beardColor: "#e8e4dc", legs: "#f4efe3" };
const priest: Look = { skin: "#f0c8a8", hair: "#8a5a33", hairStyle: "tonsure", garment: "robe", coat: "#2b2523", trim: "#5b3a24", sash: "#f4efe3", legs: "#2b2523" };
const lordOne: Look = { skin: "#f0c8a8", hair: "#8a5a33", hairStyle: "short", hat: "cap", hatColor: "#6b3fa0", garment: "robe", coat: "#6b3fa0", trim: "#f2c14e", sash: "#f2c14e", moustache: "curl", beard: "goatee", legs: "#3a2a20" };
const lordTwo: Look = { skin: "#e8bf98", hair: "#e8e4dc", hairStyle: "bald", garment: "robe", coat: "#3e8c5a", trim: "#f2c14e", sash: "#f4efe3", beard: "long", beardColor: "#e8e4dc", legs: "#3a2a20" };
const euroMessenger: Look = { skin: "#f0c8a8", hair: "#c99a5b", hairStyle: "short", hat: "cap", hatColor: "#c8302c", garment: "tunic", coat: "#2f5fa8", sash: "#f2c14e", legs: "#c8302c" };
const rusPrince = (i: number): Look => ({ skin: "#f0c8a8", hair: ["#c99a5b", "#8a5a33"][i % 2], hairStyle: "short", hat: "fur", hatColor: ["#7a2f28", "#2f5fa8"][i % 2], hatTrim: "#f4efe3", garment: "robe", coat: ["#2f5fa8", "#7a2f28"][i % 2], trim: "#f2c14e", sash: "#f2c14e", beard: "full", beardColor: ["#c99a5b", "#8a5a33"][i % 2], legs: "#3a2a20" });
const dark: Look = { skin: "#5b5552", hair: "#1f1a17", hairStyle: "short", hat: "hood", hatColor: "#1f1a17", garment: "robe", coat: "#2b2523", legs: "#1f1a17" };

// ---------- overlays ----------
// late-1241 map of Europe (schematic): who is beaten, who is next
const EU: Record<string, [number, number, string]> = {
  france: [420, 560, "#9ccbe0"], germany: [780, 400, "#e8d08a"], italy: [820, 760, "#cfe0b0"], vienna: [1060, 560, "#f4d0a8"], croatia: [1040, 760, "#e0c8f0"], poland: [1120, 330, "#e0c8f0"], hungary: [1260, 620, "#f4d0a8"], "rus'": [1640, 360, "#cfe0b0"],
};
const EuroMap: React.FC<{ t: number; marks?: [string, string, number][]; arrow?: number }> = ({ t, marks = [], arrow }) => (
  <g>
    <rect width={1920} height={1080} fill="#bfe3f5" />
    <path d="M 260 200 L 1820 160 L 1860 760 L 1500 900 L 1100 980 L 700 960 L 420 860 L 240 640 Z" fill="#efe3c2" stroke="#b8a47a" strokeWidth={6} />
    {Object.entries(EU).map(([n, [x, y, col]]) => (
      <g key={n}>
        <circle cx={x} cy={y} r={n === "vienna" ? 60 : 105} fill={col} stroke="#fff" strokeWidth={6} />
        <text x={x} y={y + 14} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={n === "vienna" ? 34 : 40} fill="#2a1d12">{n}</text>
      </g>
    ))}
    {marks.map(([n, txt, at]) => {
      const [x, y] = EU[n];
      return (
        <g key={n} opacity={clamp01((t - at) * 4)}>
          <rect x={x - 120} y={y + 40} width={240} height={56} rx={14} fill={txt === "open" ? "#3e8c5a" : "#c8302c"} />
          <text x={x} y={y + 80} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={34} fill="#fff">{txt}</text>
        </g>
      );
    })}
    {arrow !== undefined && (
      <path d={`M 1000 560 L ${1000 - 760 * clamp01((t - arrow) / 1.6)} 560`} stroke="#2f5fa8" strokeWidth={24} strokeLinecap="round" strokeDasharray="40 20" opacity={clamp01((t - arrow) * 3)} />
    )}
    <text x={1880} y={1050} textAnchor="end" fontFamily={LABEL_FONT} fontWeight={800} fontSize={30} fill="#5b4a3e">schematic, not to scale</text>
  </g>
);
const Bells: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => (
  <g transform={`translate(${x} ${y})`} style={SH}>
    {[0, 1].map((i) => (
      <g key={i} transform={`translate(${i * 120 - 60} 0) rotate(${Math.sin(t * 6 + i * 2) * 25})`}>
        <path d="M -36 0 Q -36 -64 0 -68 Q 36 -64 36 0 L 44 12 L -44 12 Z" fill="#f2c14e" stroke="#a87a1e" strokeWidth={5} />
        <circle cx={0} cy={22} r={10} fill="#a87a1e" />
      </g>
    ))}
    {[0, 1, 2].map((i) => (
      <path key={`w${i}`} d={`M ${110 + i * 30} -40 q 16 20 0 40`} stroke="#fff" strokeWidth={6} fill="none" opacity={0.5 + 0.5 * Math.sin(t * 8 + i)} />
    ))}
  </g>
);
const Rings: React.FC<{ k: number }> = ({ k }) => (
  <g transform={`translate(1440 540) scale(${0.6 + 0.4 * clamp01(k * 2)})`} opacity={clamp01(k * 3)} style={SH}>
    <circle r={260} fill="#c99a5b" stroke="#7a5233" strokeWidth={10} />
    {Array.from({ length: 10 }).map((_, i) => (
      <circle key={i} r={240 - i * 22 + (i === 2 ? 6 : 0)} fill="none" stroke={i === 2 ? "#3d8fd6" : "#8a5a33"} strokeWidth={i === 2 ? 14 : 5} />
    ))}
    <text x={0} y={330} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={46} fill="#fff">1242: a wet ring</text>
  </g>
);

// ---------- sets ----------
const Church: React.FC = () => (
  <group>
    <Steppe camp={false} />
    <Box p={[0, 2.2, -4]} s={[5, 4.4, 7]} c="#d8c8a8" />
    <Cone p={[0, 5.4, -4]} rad={4.4} h={2.2} seg={4} c="#7a5233" r={[0, Math.PI / 4, 0]} />
    <Box p={[0, 5.0, -0.2]} s={[2, 10, 2]} c="#e8dcc2" />
    <Cone p={[0, 11.2, -0.2]} rad={1.6} h={2.6} seg={4} c="#7a5233" r={[0, Math.PI / 4, 0]} />
    <Box p={[0, 13.0, -0.2]} s={[0.2, 1.2, 0.2]} c="#f2c14e" />
    <Box p={[0, 13.2, -0.2]} s={[0.8, 0.2, 0.2]} c="#f2c14e" />
  </group>
);
const MohiBridge: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <RiverValley />
    <Box p={[0, 0.55, -2.5]} s={[3, 0.3, 6]} c="#8a5a33" />
    <Trebuchet p={[-6, 0, 3]} a={-0.9 + 1.9 * clamp01(((t * 0.6) % 1) * 3)} face={0} />
    <Trebuchet p={[6, 0, 3]} a={-0.9 + 1.9 * clamp01(((t * 0.6 + 0.4) % 1) * 3)} face={0} />
  </group>
);

// skit 7: LORD ONE (left) · LORD TWO (right) · MESSENGER (runs in)
type Ctx = Parameters<NonNullable<ShotDef["actors"]>>[0];
const l1 = (c: Ctx) => toon(lordOne, -1.0, 0.6, { talk: c.talk("LORD ONE"), mood: c.t > cue("Leaving Why") - 0.2 ? "surprised" : c.t > cue("Forget praying") - 0.1 ? "happy" : "worried", mouth: "flat", rArm: c.t > cue("Forget praying") ? A([120, 30]) : A([40, 90]), look: [0.8, 0] }, { frame: c.frame, seed: 1800 });
const l2 = (c: Ctx) => toon(lordTwo, 1.0, 0.6, { talk: c.talk("LORD TWO"), mood: c.t > cue("See Praying") - 0.1 ? "smug" : "neutral", mouth: "flat", lArm: A([70, 150]), rArm: A([70, 150]), look: [-0.8, 0] }, { frame: c.frame, seed: 1801, flip: true });
const ms = (c: Ctx, x = 3.0) => toon(euroMessenger, x, 1.2, { talk: c.talk("MESSENGER"), mood: "surprised", mouth: "open", lArm: A([150, 30]), rArm: A([150, 30]), sweat: true, look: [-0.8, 0] }, { frame: c.frame, seed: 1802, flip: true });
function praySkit(): ShotDef[] {
  const base: Omit<ShotDef, "at" | "cam" | "actors"> = { set: () => <CityWall />, sky: "day", range: "hills" };
  const two = [orbit([0, 1.4, 0.6], 6.0, 0, 4, 38), orbit([0, 1.4, 0.6], 5.5, 0, 4, 38)] as ShotDef["cam"];
  const three = [orbit([0.8, 1.4, 0.8], 7.5, 0, 4, 40), orbit([0.8, 1.4, 0.8], 7.0, 0, 4, 40)] as ShotDef["cam"];
  const on1 = [orbit([-1.0, 1.55, 0.6], 2.8, 12, 2, 34), orbit([-1.0, 1.55, 0.6], 2.6, 10, 2, 34)] as ShotDef["cam"];
  const on2 = [orbit([1.0, 1.55, 0.6], 2.8, -12, 2, 34), orbit([1.0, 1.55, 0.6], 2.6, -10, 2, 34)] as ShotDef["cam"];
  return [
    { ...base, at: "The Mongols are outside", cam: two, actors: (c) => [l1(c), l2(c)], labels: (c) => [L("“what's the strategy?”", cue("military strategy", c.start - 1), 90, 170, { size: 62 })] },
    { ...base, at: "We pray", blur: 3, cam: on2, actors: (c) => [l2(c)] },
    { ...base, at: "And if that doesn't", blur: 3, cam: on1, actors: (c) => [l1(c)] },
    { ...base, at: "We pray significantly", blur: 3, cam: on2, actors: (c) => [l2(c)], labels: (c) => [L("“pray faster”", c.start + 0.3, 90, 170, { size: 66 })] },
    { ...base, at: "My lords", cam: three, actors: (c) => [l1(c), l2(c), ms(c, 4.6 - Math.min(1, c.lt / 1.2) * 1.4)], labels: (c) => [L("“they're leaving!”", cue("packing up", c.start - 1), 90, 170, { size: 66 })] },
    { ...base, at: "Leaving Why", blur: 3, cam: on1, actors: (c) => [l1(c)] },
    { ...base, at: "Word just arrived", cam: three, actors: (c) => [l1(c), l2(c), ms(c)], labels: (c) => [L("the great khan is dead", cue("Great Khan died", c.start - 1), 90, 170, { size: 62 })] },
    { ...base, at: "See Praying", blur: 3, cam: on2, actors: (c) => [l2(c)] },
    { ...base, at: "Forget praying", blur: 3, cam: on1, actors: (c) => [l1(c)], labels: (c) => [L("“build a cathedral to the cup”", cue("build them a cathedral", c.start - 1), 90, 980, { size: 56 })] },
  ];
}

export const SHOTS_P17: ShotDef[] = [
  // "Just forty-eight hours later, on April 11, five hundred kilometers south, Batu and Subutai annihilated the entire Hungarian royal army at the Battle of Mohi—"
  {
    at: "Just forty-eight",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => <EuroMap t={c.t} marks={[["poland", "beaten", -1], ["hungary", "next", c.start + 1.2]]} />,
    labels: (c) => [L("48 hours later, 500 km south", c.start + 0.2, 90, 1010, { size: 54 })],
  },
  {
    at: "Batu and Subutai annihilated",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 1.0, 3], 10, -10, 10, 40), orbit([0, 1.0, 3], 9, -6, 10, 40)],
    actors: (c) => [...Array.from({ length: 6 }).map((_, i) => corpse(hungarian(i), -3.6 + (i % 3) * 3.4 + Math.floor(i / 3) * 0.8, 2 + Math.floor(i / 3) * 2.6, { frame: T(c), seed: 1810 + i, k: i % 2 ? -1 : 1, arrows: 1 + (i % 2), pool: i % 2 === 0 })), horse(HORSES.dun, 4.4, 0.4, { frame: T(c), flip: true, rider: { l: batu, a: { mood: "smug", mouth: "smirk", rProp: "banner", rArm: A([12, 40]) } } })],
    labels: (c) => [L("battle of mohi", cue("Battle of Mohi", c.start - 1), 90, 170, { size: 70 }), L("hungary's royal army: gone", cue("Hungarian royal", c.start - 1), 90, 280, { size: 56 })],
  },
  // "using catapults and gunpowder rockets to punch across a river bridge at dawn."
  {
    at: "using catapults and gunpowder",
    set: (c) => <MohiBridge t={c.t} />,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 2, -1], 18, 20, 9, 44), orbit([0, 2, -1], 16, 14, 9, 44)],
    actors: (c) => [fire([0.6, 0.8, -4.8], c.t, 1.2, 1), smoke([0, 2, -5], c.t, 2, 2, "#4a4440", 0.5), ...[0, 1, 2].map((i) => horse(HORSES.dun, -1 + i * 1.2, 0.6 - i * 0.2 - c.lt * 0.8, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: clanRider(0, i + 90), a: { mood: "angry", mouth: "shout", rProp: "sword", rArm: A([140, 20]) } } }))],
    labels: (c) => [L("catapults + rockets", c.start + 0.2, 90, 170, { size: 62 }), L("across the bridge, at dawn", cue("river bridge", c.start - 1), 90, 280, { size: 58 })],
  },
  // "King Bela the Fourth barely escaped with his life, sprinting all the way to an island off the Croatian coast."
  {
    at: "King Bela",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "hills",
    cam: (c) => ({ pos: [2 - c.lt * 4, 1.8, 9], target: [1 - c.lt * 4, 1.4, 2], fov: 40 }),
    actors: (c) => [horse(HORSES.white, 2 - c.lt * 4.4, 2.6, { gait: "gallop", phase: c.t * 12, frame: T(c), flip: true, rider: { l: bela, a: { mood: "scared", mouth: "o", sweat: true, look: [1, -0.2] } } })],
    labels: (c) => [L("king béla iv flees", c.start + 0.2, 90, 170, { size: 66 })],
  },
  {
    at: "sprinting all the way",
    set: () => <Isle />,
    sky: "day",
    range: "sea",
    fog: [40, 220],
    cam: [orbit([0, 1.6, 0], 13, 20, 7, 38), orbit([0, 1.6, 0], 11, 15, 6, 38)],
    actors: (c) => [toon(bela, 0.3, 0.2, { mood: "worried", mouth: "frown", sweat: true, look: [-0.3, 0.2] }, { y: 1.05, frame: T(c), seed: 1820 })],
    labels: (c) => [L("an island off croatia", cue("Croatian coast", c.start - 1), 150, 860, { size: 62 })],
  },
  // "Pause and look at the map in late 1241. Poland: shattered. Hungary: occupied."
  {
    at: "Pause and look",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => <EuroMap t={c.t} marks={[["poland", "shattered", cue("Poland shattered", c.start - 1)], ["hungary", "occupied", cue("Hungary occupied", c.start - 1)]]} />,
    labels: (c) => [L("late 1241", c.start + 0.1, 90, 1010, { size: 66 })],
  },
  // "Mongol scouting parties were literally watering their horses on the outskirts of Vienna and raiding into Austria and Croatia."
  {
    at: "Mongol scouting parties",
    set: () => <RiverValley />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.2, 0], 9, 0, 5, 40), orbit([0, 1.2, 0], 8.2, 0, 5, 40)],
    actors: (c) => [0, 1, 2].map((i) => horse([HORSES.dun, HORSES.white, HORSES.bay][i], -2.6 + i * 2.6, -0.6 + (i % 2) * 0.4, { frame: T(c), headDown: 34, flip: i === 1, rider: { l: clanRider(0, i + 92), a: { mood: "happy", mouth: "smile" } } })),
    labels: (c) => [L("outside vienna", cue("Vienna", c.start - 1), 90, 170, { size: 66 }), L("raids: austria · croatia", cue("Austria and Croatia", c.start - 1), 90, 280, { size: 56 })],
  },
  // "Western Europe had no unified army left. The Holy Roman Emperor and the Pope were busy fighting each other."
  {
    at: "Western Europe had",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => <EuroMap t={c.t} marks={[["poland", "shattered", -1], ["hungary", "occupied", -1]]} />,
    labels: (c) => [L("no unified army left", c.start + 0.2, 90, 1010, { size: 60 })],
  },
  {
    at: "The Holy Roman",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.5, 3.6], 5.6, 0, 3, 38), orbit([0, 1.5, 3.6], 5.0, 0, 3, 38)],
    actors: (c) => [toon(emperor, -0.9, 3.6, { mood: "angry", mouth: "shout", rArm: A([90, 0]), look: [0.8, 0] }, { frame: T(c), seed: 1830 }), toon(pope, 0.9, 3.6, { mood: "angry", mouth: "shout", lArm: A([90, 0]), look: [-0.8, 0] }, { frame: T(c), seed: 1831, flip: true })],
    labels: (c) => [L("the emperor", c.start + 0.2, 300, 260, { to: [-0.9, 2.0, 3.6], from: [360, 290], size: 56 }), L("the pope", cue("the Pope", c.start - 1), 1360, 260, { to: [0.9, 2.0, 3.6], from: [1420, 290], size: 56 })],
  },
  // "Germany, Italy, France— the entire road to the Atlantic Ocean lay wide open."
  {
    at: "Germany Italy",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => <EuroMap t={c.t} marks={[["germany", "open", cue("Germany", c.start - 1)], ["italy", "open", cue("Italy", c.start - 1)], ["france", "open", cue("France", c.start - 1)]]} arrow={cue("road to the Atlantic", c.start - 1)} />,
    labels: (c) => [L("the road to the atlantic: open", cue("road to the Atlantic", c.start - 1), 90, 1010, { size: 56 })],
  },
  // "Across Christendom, church bells tolled day and night. Priests preached that the Four Horsemen of the Apocalypse had arrived."
  {
    at: "Across Christendom",
    set: () => <Church />,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 6.5, -1], 25, 15, 5, 44), orbit([0, 6.5, -1], 23, 10, 5, 44)],
    over: (c, project) => {
      const p = project([0, 9.5, -0.2]);
      return <Bells t={c.t} x={p.x} y={p.y} />;
    },
    labels: (c) => [L("bells, day and night", cue("church bells", c.start - 1), 90, 170, { size: 64 })],
  },
  {
    at: "Priests preached",
    set: () => <Church />,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 1.6, 3], 9, -10, 4, 40), orbit([0, 1.6, 3], 8.2, -6, 4, 40)],
    actors: (c) => [toon(priest, -2.8, 3.4, { mood: "scared", mouth: "shout", lArm: A([150, 20]), rArm: A([150, 20]), look: [0.8, -0.3] }, { frame: T(c), seed: 1840 }), ...[0, 1, 2, 3].map((i) => horse(HORSES.black, 0.4 + i * 1.6, 1.4 + (i % 2) * 0.8, { frame: T(c), flip: true, rider: { l: dark, a: { mood: "angry", mouth: "flat" } } }))],
    labels: (c) => [L("“the four horsemen are here”", cue("Four Horsemen", c.start - 1), 90, 170, { size: 58 })],
  },
  ...praySkit(),
  // "In December 1241, back in Mongolia, Ogedei Khan died suddenly— almost certainly after a massive drinking binge."
  {
    at: "In December1241",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: (c) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />,
    cam: [{ pos: [0.2, 2.5, 4.6], target: [0, 0.9, 0.3], fov: 44 }, { pos: [0.2, 2.45, 4.3], target: [0, 0.9, 0.3], fov: 44 }],
    actors: (c) => [corpse(ogedei, -0.6, 0.8, { frame: T(c), seed: 1850, y: 0.05 })],
    over: (c) => <Goblet x={1460} y={600} k={c.lt} s={0.8} />,
    labels: (c) => [L("december 1241: ögedei dies", c.start + 0.1, 90, 170, { size: 60 }), L("after a drinking binge (most likely)", cue("drinking binge", c.start - 1), 90, 280, { size: 52 })],
  },
  // "Under Mongol law, every royal prince had to return to Mongolia to elect the next Great Khan."
  {
    at: "Under Mongol law",
    set: () => <Kurultai />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 2, 0], 20, 0, 12, 40), orbit([0, 2, 0], 18, 0, 10, 40)],
    actors: (c) => [0, 1, 2, 3, 4].map((i) => toon(clanRider(i, i + 94), -5 + i * 2.5, 3.2, { mood: "neutral", mouth: "flat", rProp: i % 2 ? "banner" : null, rArm: A([12, 40]) }, { frame: T(c), seed: 1860 + i })),
    labels: (c) => [L("every prince must come home", c.start + 0.2, 90, 170, { size: 60 }), L("to elect the next great khan", cue("next Great Khan", c.start - 1), 90, 280, { size: 56 })],
  },
  // "Batu hated his cousins back east and couldn't afford to miss the vote,"
  {
    at: "Batu hated",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    blur: 3,
    cam: [orbit([0, 1.55, 3.6], 3.0, 8, 2, 34), orbit([0, 1.55, 3.6], 2.7, 6, 2, 34)],
    actors: (c) => [toon(batu, 0, 3.6, { mood: "angry", mouth: "grit", look: [-0.4, 0] }, { frame: T(c), seed: 1700 })],
    labels: (c) => [L("batu can't miss the vote", c.start + 0.3, 1100, 170, { size: 58 })],
  },
  // "so in spring 1242, the unstoppable Mongol wave suddenly turned around and vanished east."
  {
    at: "so in spring",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-2 + c.lt * 4, 2.4, 15], target: [-2 + c.lt * 4, 1.2, 0], fov: 44 }),
    actors: (c) => Array.from({ length: 9 }).map((_, i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i % 3], -8 + c.lt * 4.6 + (i % 3) * 2.6, -1 + Math.floor(i / 3) * 2.2, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: i === 4 ? batu : clanRider(i % 5, i + 96), a: { mood: "neutral", mouth: "flat" } } })),
    labels: (c) => [L("spring 1242: they turn back east", c.start + 0.2, 90, 170, { size: 58 })],
  },
  // "Historians still debate whether politics alone saved Europe— recent tree-ring climate data shows the spring of 1242 in Hungary was unusually wet and marshy ..."
  {
    at: "Historians still debate",
    set: () => <MudForest />,
    sky: "day",
    range: "alpine",
    cam: [orbit([-1.6, 1.3, 0], 8, 0, 5, 40), orbit([-1.6, 1.3, 0], 7.4, 0, 5, 40)],
    actors: (c) => [0, 1].map((i) => horse([HORSES.dun, HORSES.bay][i], -3.8 + i * 1.6, -1 + i * 0.4, { gait: "walk", phase: c.t * 2 + i, frame: T(c), headDown: 22, rider: { l: clanRider(0, i + 98), a: { mood: "worried", mouth: "frown", sweat: true } } })),
    over: (c) => <Rings k={(c.t - cue("tree-ring", c.start - 1) + 0.3) / 1.5} />,
    labels: (c) => [L("tree rings: a wet spring", cue("tree-ring", c.start - 1), 90, 170, { size: 60 }), L("pastures → mud", cue("mud bogs", c.start - 1), 90, 280, { size: 58 })],
  },
  // "making it a double fluke of bad weather and bad liver health."
  {
    at: "making it a double",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "hills",
    blur: 6,
    cam: [orbit([0, 1.4, 3], 7, 0, 3, 38), orbit([0, 1.4, 3], 6.8, 0, 3, 38)],
    over: (c) => <Goblet x={1300} y={600} k={c.lt} s={0.7} />,
    labels: (c) => [L("bad weather", c.start + 0.2, 160, 420, { size: 70 }), L("+ bad liver", cue("bad liver", c.start - 1), 160, 540, { size: 70 })],
  },
  // "Either way, Western Europe just dodged the biggest bullet in its history."
  {
    at: "Either way Western",
    set: () => <Church />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.4, 3.4], 8, 0, 4, 40), orbit([0, 1.4, 3.4], 7.2, 0, 4, 40)],
    actors: (c) => [lordOne, lordTwo, priest].map((l, i) => toon(l, -2 + i * 2, 3.4, { mood: "happy", mouth: "grin", lArm: A([140, 20]), rArm: A([140, 20]), tilt: Math.sin(c.t * 8 + i) * 5 }, { frame: T(c), seed: 1870 + i })),
    labels: (c) => [L("europe dodges the bullet", c.start + 0.2, 90, 170, { size: 64 })],
  },
  // "Batu didn't go home empty-handed, though. He carved out his own western mega-state ... the Golden Horde, taxing and dominating Russian princes for the next 240 years."
  {
    at: "Batu didn't go home",
    set: () => (
      <group>
        <Steppe camp={false} />
        <Ger p={[0, 0, -4]} r={3.2} felt="#f2c14e" door="#c8302c" />
      </group>
    ),
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.6, -0.6], 11, 0, 6, 40), orbit([0, 1.6, -0.6], 10, 0, 6, 40)],
    actors: (c) => [toon(batu, 0, -0.6, { mood: "smug", mouth: "smirk", lArm: A([40, 30]) }, { frame: T(c), seed: 1700 }), ...[0, 1].map((i) => toon(rusPrince(i), -2.6 + i * 5.2, 1.4, { mood: "worried", mouth: "flat", rProp: "coin", rArm: A([80, 60]), tilt: i ? -12 : 12, look: [i ? -0.8 : 0.8, 0] }, { frame: T(c), seed: 1880 + i, flip: i === 1 }))],
    labels: (c) => [L("the golden horde", cue("Golden Horde", c.start - 1), 90, 170, { size: 76 }), L("russia & the ukrainian steppe", cue("Ukrainian steppe", c.start - 1), 90, 290, { size: 54 }), L("240 years of tribute", cue("240years", c.start - 1), 90, 980, { size: 62 })],
  },
];

export const PART17_END = cue("Back in Mongolia five") - 0.3;
export const P17_MUSIC: [number, number, string][] = [
  [cue("Just forty-eight") - 1, cue("Pause and look"), "war"],
  [cue("Pause and look"), cue("The Mongols are outside"), "dark"],
  [cue("The Mongols are outside"), cue("In December1241"), "court"],
  [cue("In December1241"), cue("Batu didn't go home"), "dark"],
  [cue("Batu didn't go home"), cue("Back in Mongolia five") - 1, "steppe"],
];
export const P17_SFX: [number, string, number, number?][] = [
  [cue("Batu and Subutai annihilated"), "sword-swish-synth.mp3", 0.14],
  [cue("using catapults and gunpowder") + 0.4, "whoosh-soft-synth.mp3", 0.14],
  [cue("King Bela"), "gallop-synth.mp3", 0.14, 3],
  [cue("Mongol scouting parties"), "splash.mp3", 0.12],
  [cue("Across Christendom"), "creak.mp3", 0.1],
  [cue("My lords") , "gallop-synth1.mp3", 0.12, 2],
  [cue("so in spring"), "gallop-synth2.mp3", 0.16, 4],
  [cue("Historians still debate"), "drip.mp3", 0.14],
];

