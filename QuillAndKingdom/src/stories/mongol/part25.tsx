// 06 Mongol Empire — PART 25 ("In the 1330s" → "In 1368"): the Black Death rides the Yam, Caffa 1346, the plague
// years, how the empire rotted: the Ilkhanate falls, the Yuan drowns, the Red Turbans and Zhu Yuanzhang.
import React from "react";
import { interpolate } from "remotion";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Box, Patch } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { ShotCtx, ShotDef, Vo, animal, corpse, fire, makeCues, smoke, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { clanRider, townsman, townswoman } from "./cast";
import { Trebuchet } from "./part10";
import { Banknote, Boat } from "./part23";
import { CityWall, Globe, Ocean, Palace, RiverValley, Steppe, faceLon } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;
const ramp = (x: number, a: number, b: number) => interpolate(x, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const archaeologist: Look = { skin: "#e8bf98", hair: "#3a2a20", hairStyle: "long", hat: "cap", hatColor: "#e8a23a", garment: "tunic", coat: "#2f7d6a", sash: "#f2c14e", legs: "#4a3a30", boots: "#5b3a24", cheeks: true };
const hordeSoldier = (i: number): Look => ({ ...clanRider(2, i + 260), coat: "#e8a23a", plume: "#e8a23a", sash: "#3e8c5a" });
const genoese = (i: number): Look => ({ skin: "#f0c8a8", hair: ["#3a2a20", "#8a5a33"][i % 2], hairStyle: "short", hat: "cap", hatColor: ["#c8302c", "#2f5fa8"][i % 2], garment: "tunic", coat: ["#2f5fa8", "#c8302c"][i % 2], sash: "#f2c14e", legs: "#f4efe3", boots: "#5b3a24" });
const lawyer: Look = { skin: "#f0c8a8", hair: "#3a2a20", hairStyle: "short", hat: "cap", hatColor: "#2b2523", garment: "robe", coat: "#7a2f28", trim: "#f2c14e", sash: "#2b2523", beard: "short", legs: "#2b2523" };
const abuSaid: Look = { ...clanRider(1, 270), hat: "turban", hatColor: "#f4efe3", hatTrim: "#f2c14e", plume: "#2fa4b5", armour: null, coat: "#2fa4b5", coat2: "#2f7d6a", trim: "#f2c14e", sash: "#f2c14e", moustache: "thin", beard: undefined, cheeks: true };
const noble = (i: number): Look => ({ ...clanRider(i % 4, i + 280), hat: "turban", hatColor: ["#c8302c", "#3e8c5a", "#7a3f9a"][i % 3], armour: null, coat: ["#7a3f9a", "#c8302c", "#2f7d6a"][i % 3], trim: "#f2c14e", moustache: "big", beard: "short" });
const peasant = (i: number): Look => ({ skin: ["#e8bf98", "#e0b088"][i % 2], hair: "#1f1a17", hairStyle: "bun", hat: i % 3 === 2 ? "scarf" : "none", hatColor: "#8a6a4a", garment: "rags", coat: ["#8a7a5a", "#6f6458", "#9a8a6a"][i % 3], sash: "#5b4a3e", legs: "#5b4a3e" });
const redTurban = (i: number): Look => ({ ...peasant(i), hat: "wrap", hatColor: "#e0302a", garment: "tunic", coat: ["#7a5a3e", "#5b4a3e", "#8a6a4a"][i % 3], sash: "#e0302a" });
const zhuMonk: Look = { skin: "#e0b088", hair: "#1f1a17", hairStyle: "bald", hat: "none", garment: "robe", coat: "#e8a23a", coat2: "#c8302c", sash: "#c8302c", legs: "#5b3a24", cheeks: false };
const yuanCourtier: Look = { skin: "#e8bf98", hair: "#1f1a17", hairStyle: "bun", hat: "jin", garment: "robe", coat: "#c8302c", trim: "#f2c14e", sash: "#f2c14e", moustache: "thin", legs: "#2b2523" };

// ---------- overlays ----------
const Helix: React.FC<{ t: number; k: number }> = ({ t, k }) => (
  <g transform="translate(1500 560)" opacity={clamp01(k * 3)} style={SH}>
    <rect x={-210} y={-330} width={420} height={660} rx={30} fill="rgba(255,250,240,0.93)" />
    {Array.from({ length: 14 }).map((_, i) => {
      const y = -270 + i * 40;
      const a = Math.sin(i * 0.7 + t * 2) * 120;
      return (
        <g key={i}>
          <line x1={-a} y1={y} x2={a} y2={y} stroke="#9aa4ae" strokeWidth={6} />
          <circle cx={-a} cy={y} r={14} fill="#2f5fa8" />
          <circle cx={a} cy={y} r={14} fill="#c8302c" />
        </g>
      );
    })}
  </g>
);
const Bacteria: React.FC<{ t: number; k: number }> = ({ t, k }) => (
  <g opacity={clamp01(k * 3)} style={SH}>
    <circle cx={960} cy={560} r={380} fill="#f6f1e2" stroke="#2b2523" strokeWidth={26} />
    <clipPath id="mn25-scope">
      <circle cx={960} cy={560} r={366} />
    </clipPath>
    <g clipPath="url(#mn25-scope)">
      {Array.from({ length: 22 }).map((_, i) => {
        const x = 960 + Math.cos(i * 2.4) * (60 + (i % 6) * 52) + Math.sin(t * 0.8 + i) * 14;
        const y = 560 + Math.sin(i * 2.4) * (60 + (i % 6) * 52) + Math.cos(t * 0.7 + i) * 14;
        return <rect key={i} x={x - 44} y={y - 15} width={88} height={30} rx={15} fill={i % 4 ? "#7a3f9a" : "#a8457a"} transform={`rotate(${i * 37 + t * 6} ${x} ${y})`} />;
      })}
    </g>
  </g>
);
const Rat: React.FC<{ x: number; y: number; t: number; s?: number; flip?: boolean }> = ({ x, y, t, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} style={SH}>
    <path d={`M -70 0 Q -140 ${-30 + Math.sin(t * 6) * 16} -190 10`} stroke="#8a807a" strokeWidth={9} fill="none" strokeLinecap="round" />
    <ellipse rx={74} ry={38} fill="#6f6862" />
    <circle cx={66} cy={-14} r={28} fill="#6f6862" />
    <circle cx={74} cy={-40} r={13} fill="#8a807a" />
    <circle cx={84} cy={-18} r={5} fill="#1f1a17" />
    <circle cx={96} cy={-8} r={5} fill="#d88a8a" />
    {[-36, 30].map((lx, i) => (
      <line key={i} x1={lx} y1={30} x2={lx + Math.sin(t * 14 + i * 2) * 12} y2={52} stroke="#5b5550" strokeWidth={8} strokeLinecap="round" />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <circle key={i} cx={-30 + i * 24 + Math.sin(t * 20 + i) * 5} cy={-46 - Math.abs(Math.sin(t * 9 + i)) * 36} r={6} fill="#3a2a20" />
    ))}
  </g>
);
const KHANATES: [string, string][] = [
  ["golden horde", "#e8a23a"],
  ["chagatai", "#3e8c5a"],
  ["ilkhanate", "#7a3f9a"],
  ["yuan china", "#c8302c"],
];
// four khanate cards in a row; `fallen` lists which are gone (cross + grey), `hi` pulses one
export const KhanateRow: React.FC<{ t: number; k: number; fallen: number[]; hi?: number; crossAt?: number }> = ({ t, k, fallen, hi, crossAt = -1 }) => (
  <g opacity={clamp01(k * 4)}>
    {KHANATES.map(([n, col], i) => {
      const x = 150 + i * 420;
      const gone = fallen.includes(i);
      const cross = i === hi ? clamp01((t - crossAt) * 2.5) : gone ? 1 : 0;
      const big = i === hi ? 1 + 0.05 * Math.sin(t * 5) : 1;
      return (
        <g key={n} transform={`translate(${x + 180} 560) scale(${big})`} style={SH}>
          <rect x={-180} y={-150} width={360} height={300} rx={36} fill={gone && i !== hi ? "#8f8a84" : col} stroke="#fff" strokeWidth={i === hi ? 14 : 8} />
          <text y={14} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={48} fill="#fff">{n}</text>
          {cross > 0 && (
            <g stroke="#2b2523" strokeWidth={22} strokeLinecap="round" opacity={0.85}>
              <line x1={-130} y1={-110} x2={-130 + 260 * clamp01(cross * 2)} y2={-110 + 220 * clamp01(cross * 2)} />
              {cross > 0.5 && <line x1={130} y1={-110} x2={130 - 260 * clamp01((cross - 0.5) * 2)} y2={-110 + 220 * clamp01((cross - 0.5) * 2)} />}
            </g>
          )}
        </g>
      );
    })}
  </g>
);
const Notes: React.FC<{ t: number; at: number }> = ({ t, at }) => (
  <g>
    {Array.from({ length: 14 }).map((_, i) => {
      const k = t - at - i * 0.22;
      if (k < 0) return null;
      return <Banknote key={i} x={360 + (i % 7) * 200} y={330 + Math.floor(i / 7) * 330 + Math.sin(i) * 30} k={k} s={0.42} />;
    })}
  </g>
);
const Stamp: React.FC<{ k: number; text: string }> = ({ k, text }) => (
  <g transform={`translate(960 560) rotate(-12) scale(${1.5 - 0.5 * clamp01(k * 4)})`} opacity={clamp01(k * 4)}>
    <rect x={-380} y={-90} width={760} height={180} rx={20} fill="none" stroke="#c8302c" strokeWidth={18} />
    <text y={34} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={110} fill="#c8302c">{text}</text>
  </g>
);
const FlyingBody: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} style={SH}>
    <ellipse rx={60} ry={24} fill="#3f3a4a" />
    <circle cx={66} cy={-4} r={22} fill="#7a8a6a" />
    <line x1={-50} y1={10} x2={-90} y2={34} stroke="#3f3a4a" strokeWidth={14} strokeLinecap="round" />
    <line x1={-40} y1={-10} x2={-86} y2={-30} stroke="#3f3a4a" strokeWidth={14} strokeLinecap="round" />
  </g>
);

// ---------- local sets ----------
const Graves: React.FC = () => (
  <group>
    <Steppe camp={false} />
    {[[-3.2, -1.4], [-1.2, -2.2], [1.4, -1.6], [3.4, -2.4], [0.2, -3.6]].map(([x, z], i) => (
      <group key={i}>
        <Box p={[x, 0.55, z]} s={[0.9, 1.3, 0.22]} c={i % 2 ? "#9a9288" : "#b0a89c"} r={[0, 0, (i - 2) * 0.05]} />
        <Patch p={[x, 0.07 + i * 0.002, z + 0.9]} w={1.0} d={1.6} c="#8a6a4a" />
      </group>
    ))}
  </group>
);
const Flood: React.FC<{ k: number }> = ({ k }) => (
  <group>
    <RiverValley trees={false} water="#8a6a3a" />
    {[[-6, -4], [-2, -6], [3, -3.5], [7, -6.5], [0, -10], [-9, -9]].map(([x, z], i) => (
      <group key={i}>
        <Box p={[x, 1.1, z]} s={[2.2, 2.2, 2.0]} c="#e8dcc2" />
        <Box p={[x, 2.55, z]} s={[2.6, 0.7, 2.4]} c="#7a5233" r={[0, 0, 0]} />
      </group>
    ))}
    <Patch p={[0, 0.15 + k * 1.1, 0]} rad={120} seg={36} c="#c9a25a" rough={0.3} metal={0.1} />
  </group>
);

const PALACE_CAM = [orbit([0, 1.4, 1], 7, 0, 4, 40), orbit([0, 1.4, 1], 6.4, 0, 4, 40)] as ShotDef["cam"];
const SPACE = () => (
  <>
    <directionalLight position={[-12, 8, 20]} intensity={2.6} color="#ffffff" />
    <ambientLight intensity={0.9} />
  </>
);
const rowShot = (fallen: number[], hi?: number, crossPhrase?: string): Omit<ShotDef, "at"> => ({
  set: () => <Steppe camp={false} />,
  sky: "day",
  range: "none",
  blur: 8,
  cam: [orbit([0, 1.4, 3], 7, 0, 3, 38), orbit([0, 1.4, 3], 7, 0, 3, 38)],
  over: (c) => <KhanateRow t={c.t} k={c.lt} fallen={fallen} hi={hi} crossAt={crossPhrase ? cue(crossPhrase, c.start - 1) : c.start + 0.6} />,
});

export const SHOTS_P25: ShotDef[] = [
  // "In the 1330s, ancient DNA recovered from graves in Kyrgyzstan shows a deadly mutation of the bacterium Yersinia pestis emerging along the Central Asian trade routes."
  {
    at: "In the 1330s",
    set: () => <Graves />,
    sky: "day",
    range: "alpine",
    cam: [orbit([0, 1.0, -1.5], 8, -12, 8, 40), orbit([0, 1.0, -1.5], 7.4, -8, 8, 40)],
    actors: (c) => [toon(archaeologist, -2.2, 0.6, { mood: "surprised", mouth: "o", rProp: "scroll", rArm: A([70, 60]), look: [0.8, 0] }, { frame: T(c), seed: 2600 })],
    over: (c) => <Helix t={c.t} k={c.t - cue("ancient DNA", c.start - 1)} />,
    labels: (c) => [L("1330s graves, kyrgyzstan", c.start + 0.2, 90, 170, { size: 60 }), L("ancient dna", cue("ancient DNA", c.start - 1), 90, 280, { size: 58 })],
  },
  {
    at: "a deadly mutation",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    blur: 10,
    cam: [orbit([0, 1.4, 3], 7, 0, 3, 38), orbit([0, 1.4, 3], 7, 0, 3, 38)],
    over: (c) => <Bacteria t={c.t} k={c.lt} />,
    labels: (c) => [L("yersinia pestis", cue("Yersinia pestis", c.start - 1), 90, 170, { size: 66 }), L("the plague bacterium", c.start + 0.3, 90, 1000, { size: 54 })],
  },
  // "Riding inside fleas on rodents— and hitching rides in Mongol grain sacks and merchant caravans—"
  {
    at: "Riding inside fleas",
    set: () => <Steppe camp={false} />,
    sky: "desert",
    range: "desert",
    cam: (c) => ({ pos: [-1 + c.lt * 0.9, 1.6, 8.5], target: [-1 + c.lt * 0.9, 1.2, 2], fov: 40 }),
    actors: (c) => [0, 1].map((i) => animal("camel", -1.4 + c.lt * 1.0 + i * 3, 1.8 + i * 0.3, { walking: true, phase: c.t * 5 + i, frame: T(c), load: ["#d8c19a", "#c9a46a"][i] })),
    over: (c) => <Rat x={1380 + Math.sin(c.t * 2) * 20} y={900} t={c.t} s={0.9} />,
    labels: (c) => [L("fleas on rats", c.start + 0.2, 90, 170, { size: 62 }), L("in grain sacks & caravans", cue("grain sacks", c.start - 1), 90, 280, { size: 56 })],
  },
  // "it sped down the Yam highway at a pace never seen before."
  {
    at: "it sped down",
    set: (c) => <Globe spin={faceLon(70 - c.k * 25)} empire={1} plague={ramp(c.lt, 0.3, c.dur - 0.3)} />,
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 3, 19], target: [0, 2.6, 0], fov: 34 }, { pos: [0, 3, 18], target: [0, 2.6, 0], fov: 34 }],
    labels: (c) => [L("down the yam highway", c.start + 0.2, 90, 170, { size: 64 })],
  },
  // "In 1346, an army of the Golden Horde was besieging Caffa, a wealthy Genoese trading port on the Black Sea."
  {
    at: "In1346",
    set: () => <CityWall flags={false} />,
    sky: "day",
    range: "hills",
    cam: [{ pos: [0, 4, 26], target: [0, 5, -4], fov: 46 }, { pos: [1, 4, 24], target: [0, 5, -4], fov: 46 }],
    actors: (c) => [...[0, 1, 2, 3].map((i) => toon(hordeSoldier(i), -7.5 + i * 5, 10 + (i % 2) * 1.5, { mood: "angry", mouth: "grit", rProp: i % 2 ? "spear" : "bow", rArm: A([30, 40]), look: [0, -1] }, { frame: T(c), seed: 2610 + i })), ...[8, 14].map((x, i) => toon(genoese(i), x, -5.4, { mood: "worried", mouth: "frown", rProp: "spear", rArm: A([12, 40]) }, { y: 12, frame: T(c), seed: 2615 + i }))],
    labels: (c) => [L("1346: siege of caffa", c.start + 0.1, 90, 170, { size: 64 }), L("a genoese port on the black sea", cue("Genoese", c.start - 1), 90, 280, { size: 52 })],
  },
  // "Plague erupted in the Mongol camp, dropping soldiers by the thousands."
  {
    at: "Plague erupted",
    set: () => <Steppe />,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.0, 2.5], 9, 8, 9, 40), orbit([0, 1.0, 2.5], 8.2, 4, 9, 40)],
    actors: (c) => [
      ...Array.from({ length: 6 }).map((_, i) => corpse(hordeSoldier(i), -3.4 + (i % 3) * 3.0 + Math.floor(i / 3) * 0.9, 1.6 + Math.floor(i / 3) * 2.4, { frame: T(c), seed: 2620 + i, k: i % 2 ? -1 : 1 })),
      toon(hordeSoldier(9), 3.2, 0.2, { mood: "sad", mouth: "frown", sweat: true, lArm: A([20, 120]) }, { frame: T(c), seed: 2629, flip: true }),
    ],
    labels: (c) => [L("plague in the mongol camp", c.start + 0.2, 90, 170, { size: 60 }), L("thousands dead", cue("by the thousands", c.start - 1), 90, 280, { size: 58 })],
  },
  // "According to a chilling account by an Italian lawyer of the era,"
  {
    at: "According to a chilling",
    set: () => <Palace />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.5, 0.6], 4.4, 6, 3, 36), orbit([0, 1.5, 0.6], 4.0, 3, 3, 36)],
    actors: (c) => [toon(lawyer, 0, 0.6, { mood: "worried", mouth: "frown", lProp: "book", lArm: A([40, 100]), rProp: "scroll", rArm: A([50, 80]), look: [-0.3, 0.3] }, { frame: T(c), seed: 2630 })],
    labels: (c) => [L("gabriele de' mussis", c.start + 0.2, 90, 170, { size: 60 }), L("an italian lawyer", c.start + 0.5, 90, 280, { size: 54 })],
  },
  // "the Mongols loaded the bloated, blackened corpses of plague victims onto catapults and hurled them straight over the city walls—"
  {
    at: "the Mongols loaded",
    set: (c) => (
      <group>
        <CityWall />
        <group position={[-8, 0, 12]} scale={[1.6, 1.6, 1.6]}>
          <Trebuchet p={[0, 0, 0]} a={c.lt > 2.4 ? -0.6 : 0.9} face={-Math.PI / 2} />
        </group>
      </group>
    ),
    sky: "day",
    range: "hills",
    cam: [{ pos: [4, 5, 30], target: [-1, 5, 0], fov: 48 }, { pos: [5, 5, 29], target: [-1, 5, 0], fov: 48 }],
    actors: (c) => [toon(hordeSoldier(2), -12.5, 13.5, { mood: "angry", mouth: "grit", rArm: A([140, 20]) }, { frame: T(c), seed: 2640 }), corpse(hordeSoldier(4), -4, 15, { frame: T(c), seed: 2641 })],
    over: (c, project) => {
      const k = clamp01((c.lt - 2.4) / 1.6);
      if (k <= 0 || k >= 1) return null;
      const a = project([-8 + k * 8, 6 + Math.sin(k * Math.PI) * 5 + k * 7, 12 - k * 22]);
      return <FlyingBody x={a.x} y={a.y} r={k * 540} />;
    },
    labels: (c) => [L("plague corpses, catapulted", cue("onto catapults", c.start - 1), 90, 170, { size: 58 }), L("over the walls", cue("over the city walls", c.start - 1), 90, 280, { size: 58 })],
  },
  // "—one of the earliest recorded acts of biological warfare."
  {
    at: "one of the earliest",
    set: () => <CityWall />,
    sky: "day",
    range: "hills",
    blur: 8,
    cam: [{ pos: [0, 5, 28], target: [0, 5, -4], fov: 46 }, { pos: [0, 5, 27], target: [0, 5, -4], fov: 46 }],
    over: (c) => <Stamp k={c.t - cue("biological warfare", c.start - 1) + 0.2} text="BIOLOGICAL WARFARE" />,
    labels: (c) => [L("one of the earliest recorded", c.start + 0.2, 90, 170, { size: 58 })],
  },
  // "Modern historians think plague-bearing rats slipping through the walls likely did most of the real work."
  {
    at: "Modern historians think",
    set: () => <CityWall />,
    sky: "day",
    range: "hills",
    cam: [{ pos: [-3, 1.2, 6], target: [0, 1.4, -5], fov: 44 }, { pos: [-2.4, 1.2, 5.4], target: [0, 1.4, -5], fov: 44 }],
    over: (c) => (
      <g>
        {[0, 1, 2].map((i) => (
          <Rat key={i} x={1700 - ((c.lt * 260 + i * 330) % 1500)} y={900 + i * 40} t={c.t + i} s={0.55} flip />
        ))}
      </g>
    ),
    labels: (c) => [L("more likely: rats", c.start + 0.2, 90, 170, { size: 62 }), L("slipping through the walls", cue("slipping through", c.start - 1), 90, 280, { size: 56 })],
  },
  // "Either way, terrified Genoese merchants boarded their galleys and fled home to Italy— carrying the Black Death right in their hulls."
  {
    at: "Either way terrified",
    set: (c) => (
      <group>
        <Ocean t={c.t} />
        {[[-4, 0], [4.5, -5], [-9, -11]].map(([x, z], i) => (
          <Boat key={i} p={[x + c.lt * 0.6, 0.1, z]} tilt={Math.sin(c.t * 1.4 + i) * 0.05} face={-0.25} sail={["#c8302c", "#f4efe3", "#2f5fa8"][i]} />
        ))}
      </group>
    ),
    sky: "day",
    range: "sea",
    cam: [orbit([0, 1.8, -2], 15, 18, 8, 40), orbit([0, 1.8, -2], 14, 14, 8, 40)],
    actors: (c) => [0, 1].map((i) => toon(genoese(i), -4.6 + i * 1.2 + c.lt * 0.6, 0, { mood: "scared", mouth: "o", sweat: true }, { y: 0.95, frame: T(c), seed: 2650 + i })),
    over: (c) => <Rat x={1500} y={880} t={c.t} s={0.6} />,
    labels: (c) => [L("galleys flee home to italy", c.start + 0.3, 90, 170, { size: 58 }), L("the black death on board", cue("Black Death", c.start - 1), 90, 280, { size: 58 })],
  },
  // "Between 1347 and 1351, the plague wiped out thirty to fifty percent of Europe's entire population,"
  {
    at: "Between1347and1351",
    set: () => <CityWall />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.4, 6], 10, 0, 6, 42), orbit([0, 1.4, 6], 9.2, 0, 6, 42)],
    actors: (c) => [
      ...Array.from({ length: 6 }).map((_, i) => corpse(i % 2 ? townswoman(i) : townsman(i), -3.8 + (i % 3) * 3.4 + Math.floor(i / 3) * 1.0, 3.6 + Math.floor(i / 3) * 2.6, { frame: T(c), seed: 2660 + i, k: i % 2 ? -1 : 1 })),
      toon(townswoman(4), 4.2, 2.4, { mood: "sad", mouth: "frown", lArm: A([20, 130]) }, { frame: T(c), seed: 2667, flip: true }),
    ],
    labels: (c) => [L("1347–1351", c.start + 0.2, 90, 170, { size: 66 }), L("30–50% of europe died", cue("thirty to fifty", c.start - 1), 90, 290, { size: 60 })],
  },
  // "tore through the Middle East, and devastated China and the Mongol steppes themselves."
  {
    at: "tore through the Middle",
    set: (c) => <Globe spin={faceLon(40 + c.k * 60)} empire={1} plague={1} />,
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 3, 19], target: [0, 2.6, 0], fov: 34 }, { pos: [0, 3, 18], target: [0, 2.6, 0], fov: 34 }],
    labels: (c) => [L("the middle east", c.start + 0.2, 90, 170, { size: 58 }), L("china · the steppes", cue("devastated China", c.start - 1), 90, 270, { size: 58 })],
  },
  // "The Mongols had wired the world together. And that wiring just short-circuited the planet— including their own empire."
  {
    at: "The Mongols had wired",
    set: (c) => <Globe spin={faceLon(100 - c.k * 60)} empire={1} plague={1} />,
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 3, 17], target: [0, 2.6, 0], fov: 34 }, { pos: [0, 3, 21], target: [0, 2.6, 0], fov: 34 }],
    labels: (c) => [L("wired together…", c.start + 0.2, 90, 170, { size: 62 }), L("…short-circuited", cue("short-circuited", c.start - 1), 90, 280, { size: 62 })],
  },
  // "The Mongol Empire didn't explode in one dramatic battle. It rotted from the inside, drained by plague, civil wars, and assimilation."
  {
    at: "The Mongol Empire didn't",
    ...rowShot([]),
    labels: (c) => [L("no last battle", c.start + 0.2, 90, 170, { size: 62 }), L("plague · civil wars · assimilation", cue("drained by plague", c.start - 1), 90, 1000, { size: 54 })],
  },
  // "First to fall: Persia's Ilkhanate."
  { ...rowShot([], 2), at: "First to fall", labels: (c) => [L("first to fall", c.start + 0.2, 90, 170, { size: 66 })] },
  // "Its Mongol rulers had converted to Islam, dressed like Persian shahs, and spent fortunes on art."
  {
    at: "Its Mongol rulers",
    set: () => <Palace />,
    sky: "desert",
    range: "desert",
    cam: PALACE_CAM,
    actors: (c) => [toon(abuSaid, -0.9, 1.0, { mood: "happy", mouth: "smile", rProp: "book", rArm: A([50, 90]), look: [0.6, 0] }, { frame: T(c), seed: 2670 }), toon(noble(0), 1.1, 0.9, { mood: "happy", mouth: "grin", lProp: "coin", lArm: A([60, 80]), look: [-0.6, 0] }, { frame: T(c), seed: 2671, flip: true })],
    labels: (c) => [L("converted to islam", c.start + 0.4, 90, 170, { size: 58 }), L("dressed like shahs", cue("dressed like", c.start - 1), 90, 260, { size: 56 }), L("fortunes on art", cue("spent fortunes", c.start - 1), 90, 350, { size: 56 })],
  },
  // "Then, in 1335, the young Khan Abu Sa'id died— likely of the plague— without leaving a single heir."
  {
    at: "Then in1335",
    set: () => <Palace />,
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 1.0, 1.4], 5.4, 10, 12, 40), orbit([0, 1.0, 1.4], 5.0, 6, 12, 40)],
    actors: (c) => [corpse(abuSaid, 0, 1.4, { frame: T(c), seed: 2672 }), toon(noble(1), -2.0, 0.4, { mood: "sad", mouth: "frown", look: [0.6, 0.5] }, { frame: T(c), seed: 2673 }), toon(noble(2), 2.0, 0.4, { mood: "sly", mouth: "smirk", look: [-0.6, 0.5] }, { frame: T(c), seed: 2674, flip: true })],
    labels: (c) => [L("1335: abu sa'id dies", c.start + 0.2, 90, 170, { size: 60 }), L("no heir", cue("without leaving", c.start - 1), 90, 280, { size: 62 })],
  },
  // "Overnight, rival nobles carved the state into warring scraps."
  {
    at: "Overnight rival nobles",
    set: () => <Palace />,
    sky: "dusk",
    range: "desert",
    cam: PALACE_CAM,
    actors: (c) => [0, 1, 2, 3].map((i) => toon(noble(i), -2.7 + i * 1.8, 0.8 + (i % 2) * 0.4, { mood: "angry", mouth: "shout", rProp: "sword", rArm: i % 2 ? A([140, 20]) : A([100, 40]), look: [i % 2 ? -0.8 : 0.8, 0] }, { frame: T(c), seed: 2680 + i, flip: i % 2 === 1 })),
    labels: (c) => [L("rival nobles", c.start + 0.2, 90, 170, { size: 62 }), L("warring scraps", cue("warring scraps", c.start - 1), 90, 280, { size: 60 })],
  },
  // "Second to fall: China's Yuan Dynasty."
  { ...rowShot([2], 3), at: "Second to fall", labels: (c) => [L("second to fall", c.start + 0.2, 90, 170, { size: 66 })] },
  // "By the 1340s, Kublai's descendants were drowning in disaster. The Yellow River burst its banks, shifting course and wiping out millions of acres of farmland."
  {
    at: "By the 1340s",
    set: (c) => <Flood k={ramp(c.t, cue("burst its banks", c.start - 1), cue("burst its banks", c.start - 1) + 4)} />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 2, -4], 16, 15, 14, 42), orbit([0, 2, -4], 14.5, 10, 14, 42)],
    labels: (c) => [L("the 1340s", c.start + 0.2, 90, 170, { size: 64 }), L("the yellow river floods", cue("Yellow River", c.start - 1), 90, 280, { size: 58 }), L("farmland wiped out", cue("wiping out", c.start - 1), 90, 370, { size: 56 })],
  },
  // "Plague and famine swept the countryside."
  {
    at: "Plague and famine",
    set: () => <RiverValley trees={false} water="#8a6a3a" />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.0, 2.4], 8, -6, 8, 40), orbit([0, 1.0, 2.4], 7.4, -3, 8, 40)],
    actors: (c) => [corpse(peasant(0), -1.4, 2.8, { frame: T(c), seed: 2690 }), corpse(peasant(1), 1.8, 3.6, { frame: T(c), seed: 2691, k: -1 }), toon(peasant(2), 0.4, 1.0, { mood: "sad", mouth: "frown", lArm: A([20, 130]) }, { frame: T(c), seed: 2692 })],
    labels: (c) => [L("plague + famine", c.start + 0.2, 90, 170, { size: 64 })],
  },
  // "Desperate to pay bills, the court printed mountains of Marco Polo's famous paper money until hyperinflation made it worthless."
  {
    at: "Desperate to pay",
    set: () => <Palace />,
    sky: "day",
    range: "hills",
    blur: 6,
    cam: PALACE_CAM,
    actors: (c) => [toon(yuanCourtier, 0, 1.2, { mood: "worried", mouth: "grit", sweat: true, lArm: A([140, 20]), rArm: A([140, 20]) }, { frame: T(c), seed: 2695 })],
    over: (c) => (
      <g>
        <Notes t={c.t} at={cue("printed mountains", c.start - 1)} />
        {c.t > cue("hyperinflation", c.start - 1) && <Stamp k={c.t - cue("worthless", c.start - 1) + 0.3} text="WORTHLESS" />}
      </g>
    ),
    labels: (c) => [L("print more money!", cue("printed mountains", c.start - 1), 90, 170, { size: 60 }), L("hyperinflation", cue("hyperinflation", c.start - 1), 90, 1000, { size: 60 })],
  },
  // "Angry Chinese peasants— who had always resented their Mongol overlords as foreign occupiers— erupted into the Red Turban Rebellion."
  {
    at: "Angry Chinese peasants",
    set: () => <RiverValley trees={false} />,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 1.4, 2], 9, 0, 5, 40), orbit([0, 1.4, 2], 8.2, 0, 5, 40)],
    actors: (c) => [...[0, 1, 2, 3, 4].map((i) => toon(redTurban(i), -3.6 + i * 1.8, 1.4 + (i % 2) * 0.8, { mood: "angry", mouth: "shout", rProp: i % 2 ? "torch" : "spear", rArm: A([150, 20]), lArm: A([40, 40]) }, { frame: T(c), seed: 2700 + i })), fire([-2.4, 0, -4.5], c.t, 1.2, 1), smoke([-2.4, 2, -4.5], c.t, 7, 1.4)],
    labels: (c) => [L("the red turban rebellion", cue("Red Turban", c.start - 1), 90, 170, { size: 62 }), L("against “foreign occupiers”", cue("foreign occupiers", c.start - 1), 90, 280, { size: 54 })],
  },
  // "Rising from the chaos was an extraordinary figure: a starving, orphaned peasant who had once been a wandering Buddhist monk begging for scraps, named Zhu Yuanzhang."
  {
    at: "Rising from the chaos",
    set: () => <RiverValley trees={false} />,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 1.4, 1.2], 4.6, 6, 3, 36), orbit([0, 1.4, 1.2], 4.2, 3, 3, 36)],
    actors: (c) => [toon(zhuMonk, 0, 1.2, { mood: c.t > cue("named Zhu", c.start - 1) ? "smug" : "sad", mouth: c.t > cue("named Zhu", c.start - 1) ? "smirk" : "frown", lProp: "cup", lArm: A([60, 70]), look: [0.3, 0] }, { frame: T(c), seed: 2710 })],
    labels: (c) => [L("orphan · beggar · monk", cue("orphaned peasant", c.start - 1), 90, 170, { size: 58 }), L("zhu yuanzhang", cue("named Zhu", c.start - 1), 90, 280, { size: 66 })],
  },
];

export const PART25_END = cue("In1368") - 0.3;
export const P25_MUSIC: [number, number, string][] = [
  [cue("In the 1330s") - 1, cue("The Mongol Empire didn't"), "dark"],
  [cue("The Mongol Empire didn't"), cue("Angry Chinese peasants"), "court"],
  [cue("Angry Chinese peasants"), cue("In1368") - 1, "war"],
];
export const P25_SFX: [number, string, number, number?][] = [
  [cue("Riding inside fleas") + 0.3, "pop-small-v1.mp3", 0.12],
  [cue("it sped down"), "gallop-synth1.mp3", 0.1, 3],
  [cue("In1346"), "wind-synth1.mp3", 0.08, 4],
  [cue("the Mongols loaded") + 2.4, "creak.mp3", 0.14],
  [cue("the Mongols loaded") + 2.6, "whoosh-soft-synth2.mp3", 0.12],
  [cue("Either way terrified"), "sea-waves-synth.mp3", 0.1, 5],
  [cue("Overnight rival nobles"), "sword-swish-synth1.mp3", 0.12],
  [cue("By the 1340s"), "splash.mp3", 0.12],
  [cue("Desperate to pay") + 1, "pop-small-v2.mp3", 0.1],
  [cue("Angry Chinese peasants"), "fire-synth.mp3", 0.08, 4],
];
