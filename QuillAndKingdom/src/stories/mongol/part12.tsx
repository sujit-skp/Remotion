// 06 Mongol Empire — PART 12 ("In 1219" → "What followed across Khorasan"): the march west, the campaign plan,
// the Kyzylkum crossing, Bukhara and the pulpit, Otrar and Inalchuq, Samarkand's elephants, Urgench drowned.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Ball, Cyl, Patch } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, Snowfall, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, animal, corpse, fire, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { CAST, clanRider, herder, townsman, townswoman } from "./cast";
import { CityWall, CITY_WALL_TOP, Palace, Steppe } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const genghis: Look = { ...CAST.temujinYoung, beard: "goatee", hatColor: "#c8302c", hatTrim: "#f2c14e", coat: "#2f5fa8", coat2: "#264d8a", trim: "#f2c14e", sash: "#f2c14e" };
const genghisWar: Look = { ...genghis, hat: "helm", hatColor: "#8f9aa4", hatTrim: "#c99a2e", plume: "#c8302c", armour: "lamellar", armourColor: "#7a6a5a" };
const inalchuq: Look = { skin: "#d9a07a", hair: "#1f1a17", hairStyle: "short", hat: "turban", hatColor: "#e8a23a", hatTrim: "#c8302c", plume: "#c8302c", garment: "robe", coat: "#b8342e", trim: "#f2c14e", sash: "#f2c14e", beard: "short", moustache: "curl", legs: "#4a3a30" };
const kSoldier = (i: number): Look => ({ ...CAST.guard, coat: ["#2fa4b5", "#268a99"][i % 2], moustache: i % 2 ? "big" : "thin" });
const guide: Look = { ...herder(70), hat: "wrap", hatColor: "#e8dcc4", coat: "#c9a37a", sash: "#7a2f28" };
const engineer: Look = { skin: "#e8bf98", hair: "#1f1a17", hairStyle: "bun", hat: "jin", garment: "robe", coat: "#2f5fa8", trim: "#f4efe3", sash: "#f4efe3", beard: "goatee", legs: "#3a3a4a" };

// ---------- sets ----------
const Desert: React.FC<{ well?: boolean }> = ({ well }) => (
  <group>
    <Patch p={[0, 0, 0]} rad={220} seg={36} c="#e8c98a" />
    {[[-30, -30, 26, 5], [24, -36, 30, 6], [0, -60, 50, 9], [-50, -10, 20, 4], [46, -12, 18, 4]].map(([x, z, r, h], i) => (
      <Ball key={i} p={[x, -h * 0.3, z]} rad={1} detail={1} sc={[r, h, r * 0.5]} c={i % 2 ? "#e0bc78" : "#d9b06a"} />
    ))}
    {well && (
      <group position={[2, 0, 3]}>
        <Cyl p={[0, 0.35, 0]} rt={0.9} rb={1.0} h={0.7} seg={12} c="#a8946e" open />
        <Cyl p={[0, 0.68, 0]} rt={0.95} rb={0.95} h={0.08} seg={12} c="#8a7a5a" open />
        <Cyl p={[0, 0.3, 0]} rt={0.8} rb={0.8} h={0.05} seg={12} c="#3f7fb0" />
      </group>
    )}
  </group>
);

// ---------- overlays ----------
// Schematic Khwarazm campaign map (approximate, not to scale)
const CITIES: Record<string, [number, number]> = { otrar: [1380, 300], bukhara: [880, 560], samarkand: [1120, 640], urgench: [520, 300], merv: [560, 820], nishapur: [300, 900] };
const CampaignMap: React.FC<{ t: number; k: number; show?: string[]; arrows?: [string, number][]; troops?: boolean; desert?: boolean }> = ({ t, k, show = [], arrows = [], troops, desert }) => (
  <g>
    <rect width={1920} height={1080} fill="#efe3c2" />
    <path d="M 0 0 L 1920 0 L 1920 120 Q 1400 180 960 140 Q 400 100 0 160 Z" fill="#cfe0b0" opacity={0.7} />
    {desert && <path d="M 700 260 Q 1000 200 1280 320 Q 1300 480 1100 520 Q 880 520 760 440 Z" fill="#f2d48a" stroke="#d9b06a" strokeWidth={6} />}
    {desert && (
      <text x={1000} y={390} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={48} fill="#a87a1e">
        kyzylkum desert
      </text>
    )}
    <path d="M 1700 160 Q 1500 260 1380 300 Q 1100 260 820 210 Q 650 200 560 260" stroke="#5fb0e8" strokeWidth={14} fill="none" />
    <path d="M 1500 900 Q 1200 760 1000 700 Q 760 560 600 400 Q 560 340 520 300" stroke="#5fb0e8" strokeWidth={14} fill="none" />
    <text x={1560} y={210} fontFamily={LABEL_FONT} fontWeight={800} fontSize={34} fill="#2f7fb0">syr darya</text>
    <text x={1280} y={830} fontFamily={LABEL_FONT} fontWeight={800} fontSize={34} fill="#2f7fb0">amu darya</text>
    {Object.entries(CITIES).map(([n, [x, y]]) => (
      <g key={n} opacity={show.length === 0 || show.includes(n) ? 1 : 0.35}>
        <circle cx={x} cy={y} r={20} fill="#7a2f28" stroke="#fff" strokeWidth={6} />
        {troops && <path transform={`translate(${x} ${y - 70})`} d="M -22 -24 L 22 -24 L 22 4 Q 22 22 0 30 Q -22 22 -22 4 Z" fill="#2fa4b5" stroke="#fff" strokeWidth={4} />}
        <text x={x + 30} y={y + 14} fontFamily={LABEL_FONT} fontWeight={800} fontSize={42} fill="#2a1d12">
          {n}
        </text>
      </g>
    ))}
    {arrows.map(([to, at], i) => {
      const [x2, y2] = CITIES[to];
      const x1 = 1800;
      const y1 = to === "bukhara" ? 120 : 220;
      const p = clamp01((t - at) / 1.6);
      const mx = to === "bukhara" ? 1150 : (x1 + x2) / 2;
      const my = to === "bukhara" ? 120 : (y1 + y2) / 2 - 60;
      const qx = (1 - p) * (1 - p) * x1 + 2 * (1 - p) * p * mx + p * p * x2;
      const qy = (1 - p) * (1 - p) * y1 + 2 * (1 - p) * p * my + p * p * y2;
      return p > 0 ? (
        <g key={i}>
          <path d={`M ${x1} ${y1} Q ${mx} ${my} ${qx} ${qy}`} stroke="#2f5fa8" strokeWidth={16} fill="none" strokeLinecap="round" strokeDasharray={to === "bukhara" ? "0" : "30 18"} />
          <circle cx={qx} cy={qy} r={16} fill="#2f5fa8" />
        </g>
      ) : null;
    })}
    <text x={1880} y={1050} textAnchor="end" fontFamily={LABEL_FONT} fontWeight={800} fontSize={30} fill="#5b4a3e" opacity={clamp01(k * 4)}>
      schematic, not to scale
    </text>
  </g>
);

const Quote: React.FC<{ k: number; lines: string[] }> = ({ k, lines }) => (
  <g style={SH} opacity={clamp01(k * 3)}>
    <rect x={120} y={120} width={1680} height={60 + lines.length * 80} rx={24} fill="rgba(42,29,18,0.78)" />
    {lines.map((l, i) => (
      <text key={i} x={960} y={200 + i * 80} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={56} fill="#fff6d8">
        {l}
      </text>
    ))}
  </g>
);

const Ladle: React.FC<{ x: number; y: number; k: number; s: number }> = ({ x, y, k, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${-30 + 20 * clamp01(k)})`} opacity={clamp01(k * 3)} style={SH}>
    <path d="M 0 0 L 220 -40" stroke="#5b3a24" strokeWidth={14} strokeLinecap="round" />
    <path d="M -50 -30 Q -50 30 0 30 Q 50 30 50 -30 Z" fill="#7f8a96" />
    <ellipse cx={0} cy={-28} rx={48} ry={12} fill="#f4f6f8" />
  </g>
);

// ---------- sets / helpers ----------
const desert = () => <Desert />;
const cityAt = (o: { burned?: boolean; open?: number; flags?: boolean } = {}) => () => <CityWall {...o} />;
const mosque = () => <Palace />;

export const SHOTS_P12: ShotDef[] = [
  // "In 1219, Genghis marched roughly 150,000 soldiers across the frozen deserts of Central Asia—"
  {
    at: "In1219",
    set: () => <Steppe camp={false} winter />,
    sky: "snow",
    range: "alpine",
    cam: (c) => ({ pos: [-6 + c.lt * 2, 4, 18], target: [-4 + c.lt * 2, 1.2, 0], fov: 44 }),
    actors: (c) => Array.from({ length: 12 }).map((_, i) => horse([HORSES.white, HORSES.dun, HORSES.bay, HORSES.grey][i % 4], -12 + c.lt * 2.4 + (i % 4) * 2.6 + Math.floor(i / 4) * 1.2, -3 + Math.floor(i / 4) * 2.4, { gait: "walk", phase: c.t * 7 + i, frame: T(c), rider: { l: i === 5 ? genghisWar : clanRider(i % 5, i), a: { mood: "neutral", mouth: "flat", rProp: i % 2 ? "bow" : "spear", rArm: A([12, 40]) } } })),
    over: (c) => <Snowfall t={c.t} n={60} />,
    labels: (c) => [L("1219", c.start + 0.1, 90, 170, { size: 110 }), L("~150,000 soldiers", cue("150,000", c.start - 1), 90, 290, { size: 62 })],
  },
  {
    at: "and outmaneuvered",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => <CampaignMap t={c.t} k={c.lt} />,
    labels: (c) => [L("still studied in military academies", cue("military academies", c.start - 1), 120, 1010, { size: 52 })],
  },
  // "The Shah spread his 400,000 troops across dozens of walled cities, assuming the Mongols would bog down ..."
  {
    at: "The Shah spread",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => <CampaignMap t={c.t} k={1} troops />,
    labels: (c) => [L("400,000 troops, spread thin", c.start + 0.2, 120, 1010, { size: 52 })],
  },
  // "Instead, Genghis split his army into fast-moving columns. While his sons besieged Otrar,"
  {
    at: "Instead Genghis split",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => <CampaignMap t={c.t} k={1} arrows={[["otrar", cue("besieged Otrar", c.start - 1) - 0.4]]} />,
    labels: (c) => [L("fast columns", cue("fast-moving columns", c.start - 1), 120, 1010, { size: 56 }), L("his sons → otrar", cue("besieged Otrar", c.start - 1), 1300, 420, { size: 48 })],
  },
  // "Genghis personally led an elite force straight through the Kyzylkum Desert— an arid wasteland the Shah thought was completely impassable—"
  {
    at: "Genghis personally led",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => <CampaignMap t={c.t} k={1} desert arrows={[["otrar", -99], ["bukhara", c.start + 0.4]]} />,
    labels: (c) => [L("genghis: straight through the desert", c.start + 0.3, 120, 1010, { size: 52 })],
  },
  {
    at: "an arid wasteland",
    set: desert,
    sky: "desert",
    range: "desert",
    cam: (c) => ({ pos: [-1.6 + c.lt * 2.8, 2.4, 14.5], target: [-1.6 + c.lt * 2.8, 1.3, 1], fov: 42 }),
    actors: (c) => Array.from({ length: 5 }).map((_, i) => horse([HORSES.dun, HORSES.white, HORSES.bay][i % 3], -5.6 + c.lt * 2.8 + i * 2.0, 2 + (i % 2) * 1.4, { gait: "walk", phase: c.t * 7 + i, frame: T(c), rider: { l: i === 2 ? genghisWar : clanRider(0, i), a: { mood: "worried", mouth: "flat", sweat: true } } })),
    labels: (c) => [L("“impassable”", cue("impassable", c.start - 1), 90, 170, { size: 76 })],
  },
  // "using local nomad guides to hop from hidden well to hidden well."
  {
    at: "using local nomad",
    set: () => <Desert well />,
    sky: "desert",
    range: "desert",
    cam: [orbit([1, 1.3, 3], 8, -10, 5, 40), orbit([1, 1.3, 3], 7.2, -6, 5, 40)],
    actors: (c) => [toon(guide, -0.4, 3.4, { mood: "happy", mouth: "smile", rArm: A([90, 0]), look: [0.8, 0] }, { frame: T(c), seed: 1200 }), horse(HORSES.white, -3.2, 2.4, { frame: T(c), rider: { l: genghisWar, a: { mood: "happy", mouth: "smile" } } }), horse(HORSES.dun, 4.6, 2.6, { frame: T(c), flip: true, headDown: 30 })],
    labels: (c) => [L("nomad guides", cue("nomad guides", c.start - 1), 90, 170, { size: 66 }), L("well to hidden well", cue("well to hidden", c.start - 1) - 0.3, 90, 280, { size: 60 })],
  },
  // "In February 1220, Genghis materialized like a ghost directly behind enemy lines at the gates of Bukhara,"
  {
    at: "In February1220",
    set: cityAt(),
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 3, 0], 18, 15, 5, 44), orbit([0, 3, 0], 16, 10, 5, 44)],
    actors: (c) => {
      const k = clamp01(c.lt / 2);
      return [
        smoke([0, 1.0, 5.4], c.t, 3, 3.2 * (1 - k) + 0.4, "#e8d4a8", 0.7 * (1 - k)),
        ...[0, 1, 2, 3, 4].map((i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i % 3], -4.8 + i * 2.4, 5 + (i % 2) * 0.8, { frame: T(c), rider: { l: i === 2 ? genghisWar : clanRider(0, i), a: { mood: "smug", mouth: "smirk", rProp: i % 2 ? "bow" : "spear", rArm: A([12, 40]) } } })),
      ];
    },
    labels: (c) => [L("february 1220", c.start + 0.2, 90, 170, { size: 70 }), L("bukhara", cue("Bukhara", c.start - 1), 90, 280, { size: 84 })],
  },
  {
    at: "one of the holiest",
    set: mosque,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 6, -6], 28, 15, 10, 40), orbit([0, 6, -6], 24, 10, 9, 40)],
    labels: (c) => [L("holiest & richest", c.start + 0.2, 90, 170, { size: 66 })],
  },
  // "The garrison panicked and died trying to flee. The city surrendered."
  {
    at: "The garrison panicked",
    set: cityAt({ open: 1 }),
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.4, 2], 11, 20, 8, 42), orbit([0, 1.4, 2], 10, 14, 8, 42)],
    actors: (c) => [
      ...[0, 1, 2].map((i) => corpse(kSoldier(i), -2.6 + i * 2.6, 2.4 + (i % 2) * 1.2, { frame: T(c), seed: 1210 + i, k: i % 2 ? -1 : 1, arrows: 1 + (i % 2), pool: i !== 1 })),
      ...[0, 1].map((i) => toon(kSoldier(i + 3), 2.2 + c.lt * 0.7 + i * 1.2, 0.6 + i * 0.6, { walk: c.t * 10 + i, mood: "scared", mouth: "shout", sweat: true, look: [1, 0] }, { frame: T(c), seed: 1215 + i })),
    ],
    labels: (c) => [L("the garrison flees — and dies", c.start + 0.2, 90, 170, { size: 60 })],
  },
  {
    at: "The city surrendered",
    set: cityAt({ flags: true, open: 1 }),
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 7, -2], 22, 0, 4, 44), orbit([0, 7, -2], 20, 0, 4, 44)],
    actors: (c) => [0, 1, 2].map((i) => toon(townsman(i), -8 + i * 8, -5.6, { mood: "worried", mouth: "flat", lArm: A([150, 10]), rArm: A([150, 10]) }, { y: CITY_WALL_TOP, frame: T(c), seed: 1220 + i })),
    labels: (c) => [L("surrender", c.start + 0.2, 90, 960, { size: 76 })],
  },
  // "According to the Persian historian Juvayni, Genghis rode his horse straight into the courtyard of the Great Mosque,"
  {
    at: "According to the Persian",
    set: mosque,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 2.2, -1], 13, 25, 8, 40), orbit([0, 2.2, -1], 11.5, 20, 8, 40)],
    actors: (c) => [horse(HORSES.white, -4 + Math.min(1, c.lt / 3) * 4, 2.6, { gait: c.lt < 3 ? "walk" : "stand", phase: c.t * 7, frame: T(c), rider: { l: genghisWar, a: { mood: "smug", mouth: "flat" } } })],
    labels: (c) => [L("source: juvayni (persian historian)", c.start + 0.2, 90, 170, { size: 52 }), L("the great mosque", cue("Great Mosque", c.start - 1), 90, 270, { size: 64 })],
  },
  // "climbed the pulpit, and looked out over the trembling nobles and scholars."
  {
    at: "climbed the pulpit",
    set: mosque,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.8, -3.5], 11, 0, 7, 40), orbit([0, 1.8, -3.5], 10, 0, 7, 40)],
    actors: (c) => [
      toon(genghisWar, 0, -6.0, { mood: "angry", mouth: "flat", lArm: A([60, 20]), rArm: A([60, 20]), look: [0, 0.5] }, { y: 0.8, frame: T(c), seed: 81 }),
      ...[0, 1, 2, 3].map((i) => toon(i % 2 ? townswoman(i) : townsman(i), -3 + i * 2, -0.6 + (i % 2) * 0.5, { mood: "scared", mouth: "o", sweat: true, look: [0, -0.5] }, { frame: T(c), seed: 1230 + i })),
    ],
    labels: (c) => [L("trembling nobles & scholars", cue("trembling", c.start - 1), 90, 980, { size: 58 })],
  },
  // "'O people,' he declared, 'know that you have committed great sins. If you had not committed great sins, God would not have sent a punishment like me upon you.'"
  {
    at: "O people",
    set: mosque,
    sky: "desert",
    range: "desert",
    blur: 3,
    cam: [orbit([0, 2.6, -6], 3.0, 0, -2, 34), orbit([0, 2.6, -6], 2.8, 0, -2, 34)],
    actors: (c) => [toon(genghisWar, 0, -6.0, { mood: "angry", mouth: "shout", rArm: A([110, 10]), look: [0, -0.1] }, { y: 0.8, frame: T(c), seed: 81 })],
    over: (c) => <Quote k={c.lt} lines={["“o people, know that you", "have committed great sins…”"]} />,
  },
  {
    at: "If you had not",
    set: mosque,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.4, -0.6], 7, 180, 10, 40), orbit([0, 1.4, -0.6], 6.4, 180, 10, 40)],
    actors: (c) => [0, 1, 2, 3].map((i) => toon(i % 2 ? townswoman(i) : townsman(i), -3 + i * 2, -0.6 + (i % 2) * 0.5, { mood: "scared", mouth: "o", sweat: true, look: [0, -0.6] }, { frame: T(c), seed: 1230 + i, flip: true })),
    over: (c) => <Quote k={c.lt} lines={["“…god would not have sent", "a punishment like me upon you.”"]} />,
    labels: (c) => [L("— as told by juvayni", c.start + 0.6, 1300, 1000, { size: 46 })],
  },
  // "Meanwhile, Otrar fell. Legend claims Governor Inalchuq was captured alive and executed by having molten silver poured into his eyes and ears—"
  {
    at: "Meanwhile Otrar fell",
    set: cityAt({ burned: true, open: 1 }),
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 5, -4], 22, -10, 7, 44), orbit([0, 5, -4], 20, -6, 7, 44)],
    actors: (c) => [fire([-8, CITY_WALL_TOP + 0.5, -6], c.t, 2, 1), fire([7, CITY_WALL_TOP + 0.5, -6], c.t, 1.8, 2), smoke([0, 17, -14], c.t, 5, 3.4, "#3f3a36", 0.55)],
    labels: (c) => [L("otrar falls", c.start + 0.2, 90, 170, { size: 76 })],
  },
  {
    at: "Legend claims",
    set: cityAt({ burned: true, open: 1 }),
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.5, 0.5], 5, -8, 3, 38), orbit([0, 1.5, 0.5], 4.6, -4, 3, 38)],
    actors: (c) => [toon(inalchuq, -0.4, 0.5, { mood: "scared", mouth: "o", tied: true, sweat: true, look: [0.6, -0.3] }, { frame: T(c), seed: 1180 }), toon(clanRider(0, 3), 1.4, 0.6, { mood: "angry", mouth: "flat", look: [-0.8, 0] }, { frame: T(c), seed: 1240, flip: true })],
    over: (c, project) => {
      const p = project([0.9, 1.6, 0.6]);
      return <Ladle x={p.x} y={p.y} k={c.t - cue("molten silver", c.start - 1) + 0.3} s={p.ppm / 260} />;
    },
    labels: (c) => [L("legend: molten silver", cue("molten silver", c.start - 1), 90, 170, { size: 64 })],
  },
  // "giving him all the treasure he ever wanted. Whether literally true or propaganda, the story spread like wildfire."
  {
    at: "giving him all",
    set: cityAt({ burned: true, open: 1 }),
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 0.8, 1], 5, 0, 16, 38), orbit([0, 0.8, 1], 4.6, 0, 16, 38)],
    actors: (c) => [corpse(inalchuq, 0, 1, { frame: T(c), seed: 1181 })],
    labels: (c) => [L("“all the treasure he wanted”", c.start + 0.2, 90, 170, { size: 60 })],
  },
  {
    at: "Whether literally",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 8, 0, 5, 40), orbit([0, 1.4, 3.6], 7.4, 0, 5, 40)],
    actors: (c) => [0, 1, 2, 3].map((i) => toon(i % 2 ? townswoman(i + 4) : townsman(i + 4), -2.7 + i * 1.8, 3.6 + (i % 2) * 0.3, { mood: i % 2 ? "scared" : "sly", mouth: i % 2 ? "o" : "smirk", rArm: i % 2 ? undefined : A([100, 140]), tilt: i % 2 ? 0 : 8, look: [i % 2 ? -0.8 : 0.8, 0] }, { frame: T(c), seed: 1250 + i, flip: i % 2 === 1 })),
    labels: (c) => [L("true — or propaganda?", c.start + 0.2, 90, 170, { size: 66 }), L("it spread like wildfire", cue("like wildfire", c.start - 1), 90, 280, { size: 58 })],
  },
  // "Next came Samarkand— a city fortified by massive walls and war elephants. It fell in five days."
  {
    at: "Next came Samarkand",
    set: cityAt(),
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 3.4, 0], 20, 20, 6, 44), orbit([0, 3.4, 0], 18, 14, 6, 44)],
    actors: (c) => [0, 1, 2].map((i) => animal("elephant", -6 + i * 5.4, 1.6 + (i % 2) * 1.2, { walking: true, phase: c.t * 4 + i, frame: T(c), flip: i === 2 })),
    labels: (c) => [L("samarkand", c.start + 0.2, 90, 170, { size: 84 }), L("massive walls · war elephants", cue("war elephants", c.start - 1), 90, 290, { size: 56 })],
  },
  {
    at: "It fell in five",
    set: cityAt({ burned: true, open: 1, flags: true }),
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 3.4, 0], 18, -10, 6, 44), orbit([0, 3.4, 0], 16, -6, 6, 44)],
    actors: (c) => [smoke([-8, 14, -8], c.t, 4, 3, "#4a4440", 0.5), ...[0, 1, 2].map((i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i], -3 + i * 3, 3, { frame: T(c), rider: { l: clanRider(0, i), a: { mood: "happy", mouth: "grin", rProp: "banner", rArm: A([12, 40]) } } }))],
    labels: (c) => [L("fell in 5 days", c.start + 0.2, 90, 170, { size: 80 })],
  },
  // "Then Urgench— the capital. Remember that embarrassing river dam ...? Not this time."
  {
    at: "Then Urgench",
    set: cityAt(),
    sky: "day",
    range: "desert",
    cam: [orbit([0, 6, -4], 26, 0, 6, 44), orbit([0, 6, -4], 24, 0, 6, 44)],
    labels: (c) => [L("urgench, the capital", c.start + 0.2, 90, 170, { size: 70 })],
  },
  {
    at: "Remember that embarrassing",
    set: () => (
      <group>
        <Steppe />
        <Patch p={[0, 0.45, 0]} rad={60} seg={32} c="#5fb0e8" rough={0.35} metal={0.1} />
      </group>
    ),
    sky: "day",
    range: "desert",
    tint: "rgba(240,200,140,0.18)",
    cam: [orbit([0, 1.5, 0], 20, 10, 10, 40), orbit([0, 1.5, 0], 18, 6, 9, 40)],
    labels: (c) => [L("remember the dam?", c.start + 0.2, 90, 170, { size: 70 })],
  },
  // "With veteran Chinese engineers on staff, the Mongols successfully diverted the Amu Darya River straight into Urgench and drowned the city."
  {
    at: "Not this time",
    set: cityAt(),
    sky: "day",
    range: "desert",
    blur: 2,
    cam: [orbit([-2, 1.55, 6], 3.0, 10, 2, 34), orbit([-2, 1.55, 6], 2.7, 8, 2, 34)],
    actors: (c) => [toon(engineer, -2, 6, { mood: "smug", mouth: "grin", lProp: "scroll", lArm: A([40, 90]), rArm: A([140, 20]) }, { frame: T(c), seed: 1260 })],
    labels: (c) => [L("not this time", c.start + 0.1, 1240, 170, { size: 70 }), L("chinese engineers", cue("Chinese engineers", c.start - 1), 1240, 280, { size: 56 })],
  },
  {
    at: "the Mongols successfully",
    set: (c) => {
      const k = clamp01((c.t - cue("drowned the city", c.start - 1) + 1.5) / 3);
      return (
        <group>
          <CityWall />
          <Patch p={[0, 0.05 + k * 3, 0]} rad={14 + k * 60} seg={32} c="#5fb0e8" rough={0.35} metal={0.1} />
        </group>
      );
    },
    sky: "day",
    range: "desert",
    cam: [orbit([0, 6, -4], 26, 15, 9, 44), orbit([0, 6, -4], 24, 10, 9, 44)],
    labels: (c) => [L("the amu darya diverted", cue("Amu Darya", c.start - 1), 90, 170, { size: 64 }), L("urgench drowned", cue("drowned the city", c.start - 1), 90, 280, { size: 64 })],
  },
];

export const PART12_END = cue("What followed across") - 0.3;
export const P12_MUSIC: [number, number, string][] = [
  [cue("In1219") - 1, cue("In February1220"), "war"],
  [cue("In February1220"), cue("Meanwhile Otrar fell"), "court"],
  [cue("Meanwhile Otrar fell"), cue("Next came Samarkand"), "dark"],
  [cue("Next came Samarkand"), cue("What followed across") - 1, "war"],
];
export const P12_SFX: [number, string, number, number?][] = [
  [cue("In1219"), "wind-synth.mp3", 0.12, 5],
  [cue("Instead Genghis split") + 0.6, "whoosh-soft-synth.mp3", 0.14],
  [cue("an arid wasteland"), "wind-synth1.mp3", 0.12, 5],
  [cue("In February1220"), "gallop-synth.mp3", 0.16, 3],
  [cue("The garrison panicked"), "arrow.mp3", 0.16],
  [cue("climbed the pulpit"), "whoosh-soft-synth1.mp3", 0.12],
  [cue("Meanwhile Otrar fell"), "fire-synth.mp3", 0.12, 5],
  [cue("Next came Samarkand"), "gallop-synth1.mp3", 0.12, 3],
  [cue("the Mongols successfully"), "sea-waves-synth.mp3", 0.14, 6],
];
