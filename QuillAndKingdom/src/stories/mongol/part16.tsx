// 06 Mongol Empire — PART 16 ("In 1236" → "Just forty-eight hours later"): Batu and Subutai ride west, winter as a
// weapon, the Rus' cities fall, Kyiv, the English herring crash, the split prongs of 1241, Legnica.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Ball, Box, Cone, Cyl, Patch, Pine } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, Snowfall, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, corpse, fire, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { clanRider, townsman } from "./cast";
import { SkullPile } from "./part10";
import { Ocean, RiverValley, Steppe, STEPPE_FIRE } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const batu: Look = { ...clanRider(2, 70), hat: "helm", hatColor: "#8f9aa4", hatTrim: "#c99a2e", plume: "#3e8c5a", coat: "#3e8c5a", armour: "lamellar", armourColor: "#7a6a5a", moustache: "thin", beard: undefined, cheeks: true };
const subutaiOld: Look = { ...clanRider(0, 2), hair: "#bfb8ae", coat: "#7a5a3e", sash: "#c8302c", plume: "#c8302c", armour: "lamellar", armourColor: "#5b5552", moustache: "mongol", beard: "short", beardColor: "#bfb8ae", scar: true };
const euroKnight = (i: number): Look => ({ skin: "#f0c8a8", hair: "#8a5a33", hairStyle: "short", hat: "knight", hatColor: "#a9b3bd", garment: "tunic", coat: "#a9b3bd", armour: "mail", armourColor: "#a9b3bd", surcoat: ["#f4efe3", "#f4efe3", "#c8302c", "#2f5fa8"][i % 4], crossColor: ["#2b2523", "#c8302c", "#f4f1ea", "#f2c14e"][i % 4], legs: "#7f8a96", boots: "#4a4a4a" });
const papalEnvoy: Look = { skin: "#f0c8a8", hair: "#8a5a33", hairStyle: "tonsure", garment: "robe", coat: "#7a5a3e", trim: "#5b3a24", sash: "#f4efe3", legs: "#5b3a24" };
const fisher = (i: number): Look => ({ skin: "#f0c8a8", hair: ["#e8d29a", "#c99a5b"][i % 2], hairStyle: "short", hat: "cap", hatColor: ["#2f5fa8", "#c8302c"][i % 2], garment: "tunic", coat: ["#3f6fb0", "#8a5a33"][i % 2], sash: "#5b3a24", beard: "full", beardColor: ["#e8d29a", "#c99a5b"][i % 2], legs: "#4a3a30" });
const monk: Look = { skin: "#f0c8a8", hair: "#8a5a33", hairStyle: "tonsure", garment: "robe", coat: "#2b2523", trim: "#5b3a24", sash: "#f4efe3", legs: "#2b2523" };

// ---------- sets ----------
// A wooden Rus' town: log palisade, gate, houses, a church with onion domes (golden for Kyiv)
const RusTown: React.FC<{ burned?: boolean; gold?: boolean; small?: boolean }> = ({ burned, gold, small }) => {
  const wood = burned ? "#4a3a30" : "#9a6a3c";
  const n = small ? 22 : 40;
  const r = small ? 7 : 12;
  return (
    <group>
      <Patch p={[0, 0, 0]} rad={220} seg={36} c={burned ? "#7a7068" : "#eef3f6"} />
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2;
        if (Math.abs(Math.sin(a)) < 0.12 && Math.cos(a) > 0) return null; // gate gap facing the camera side (+z)
        return <Cyl key={i} p={[Math.sin(a) * r, 1.6 - (burned ? (i % 3) * 0.5 : 0), -8 + Math.cos(a) * r]} rt={0.32} rb={0.36} h={3.2 - (burned ? (i % 3) : 0)} seg={6} c={wood} />;
      })}
      {!burned &&
        [[-4, -10], [4, -9], [-6, -5], [5, -4]].slice(0, small ? 2 : 4).map(([x, z], i) => (
          <group key={i}>
            <Box p={[x, 1.2, z]} s={[2.6, 2.4, 2.6]} c="#b07f4a" />
            <Cone p={[x, 3.0, z]} rad={2.2} h={1.4} seg={4} c="#7a5233" r={[0, Math.PI / 4, 0]} />
          </group>
        ))}
      {!small && (
        <group position={[0, 0, -10]}>
          <Box p={[0, 2.2, 0]} s={[4, 4.4, 4]} c={burned ? "#6f6458" : "#f4efe3"} />
          {!burned &&
            [[0, 0, 1.4], [-1.3, 0, 0.9], [1.3, 0, 0.9]].map(([x, , s], i) => (
              <group key={i} position={[x, 0, 0]}>
                <Cyl p={[0, 4.9 + (i ? -0.4 : 0), 0]} rt={0.5 * s} rb={0.5 * s} h={1.2} seg={8} c="#f4efe3" />
                <Ball p={[0, 5.9 + (i ? -0.4 : 0), 0]} rad={0.75 * s} sc={[1, 1.1, 1]} c={gold ? "#f2c14e" : "#2f5fa8"} />
                <Cone p={[0, 6.9 + (i ? -0.4 : 0), 0]} rad={0.25 * s} h={0.8} seg={6} c={gold ? "#f2c14e" : "#2f5fa8"} />
              </group>
            ))}
        </group>
      )}
    </group>
  );
};
export const MudForest: React.FC = () => (
  <group>
    <Patch p={[0, 0, 0]} rad={200} seg={32} c="#6f8a4a" />
    <Patch p={[0, 0.05, -4]} w={6} d={40} c="#6b4a2e" rough={0.4} metal={0.05} />
    {Array.from({ length: 50 }).map((_, i) => {
      const x = ((i * 53) % 40) - 20;
      const z = -((i * 29) % 36) + 6;
      return Math.abs(x) < 4.2 ? null : <Pine key={i} p={[x, 0, z]} s={1 + (i % 3) * 0.3} c={i % 2 ? "#2f6b48" : "#3a7a52"} />;
    })}
  </group>
);
const Sacks: React.FC<{ n: number }> = ({ n }) => (
  <group>
    {Array.from({ length: n }).map((_, i) => (
      <group key={i} position={[-3.2 + (i % 5) * 1.6, 0, 2 + Math.floor(i / 5) * 1.4]}>
        <Ball p={[0, 0.55, 0]} rad={1} detail={1} sc={[0.55, 0.6, 0.55]} c="#b8946a" />
        <Cyl p={[0, 1.15, 0]} rt={0.12} rb={0.2} h={0.3} seg={6} c="#9a7a52" />
      </group>
    ))}
  </group>
);

// ---------- overlays ----------
const Thermo: React.FC<{ k: number; x?: number }> = ({ k, x = 1640 }) => {
  const temp = 10 - 50 * clamp01(k);
  const h = 20 + ((temp + 40) / 70) * 280;
  return (
    <g transform={`translate(${x} 260)`} style={SH}>
      <rect x={-34} y={-20} width={68} height={380} rx={34} fill="#ffffff" stroke="#2b211b" strokeWidth={6} />
      <rect x={-14} y={340 - h} width={28} height={h} rx={12} fill="#3d8fd6" />
      <circle cx={0} cy={370} r={40} fill="#3d8fd6" stroke="#2b211b" strokeWidth={6} />
      <text x={60} y={360 - h} textAnchor="start" fontFamily={LABEL_FONT} fontWeight={800} fontSize={64} fill="#fff">{`${Math.round(temp)}°`}</text>
    </g>
  );
};
const FishPile: React.FC<{ k: number; t: number }> = ({ k, t }) => (
  <g transform="translate(1340 640)" opacity={clamp01(k * 3)} style={SH}>
    {Array.from({ length: 14 }).map((_, i) => {
      const row = Math.floor(i / 5);
      return (
        <g key={i} transform={`translate(${(i % 5) * 90 - 180 + row * 40} ${-row * 60}) rotate(${(i % 3) * 10 - 10})`}>
          <path d="M -50 0 Q 0 -26 40 0 Q 0 26 -50 0 Z M 40 0 L 66 -18 L 66 18 Z" fill="#a9b8c4" stroke="#6f7f8a" strokeWidth={4} />
          <circle cx={-30} cy={-4} r={4} fill="#2b211b" />
        </g>
      );
    })}
    {[-120, 0, 120].map((x, i) => (
      <path key={i} d={`M ${x} -220 q 20 -30 0 -60 q -20 -30 0 -60`} stroke="#8aa04a" strokeWidth={8} fill="none" opacity={0.5 + 0.5 * Math.sin(t * 4 + i)} />
    ))}
  </g>
);
const Price: React.FC<{ k: number }> = ({ k }) => {
  const pts = [[0, 60], [200, 50], [380, 70], [520, 80], [600, 330], [800, 360]];
  const n = Math.max(2, Math.ceil(clamp01(k) * pts.length));
  const d = pts.slice(0, n).map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y}`).join(" ");
  return (
    <g transform="translate(1080 600) scale(0.82)" style={SH}>
      <rect x={-40} y={-80} width={880} height={500} rx={20} fill="rgba(255,250,240,0.92)" />
      <text x={0} y={-30} fontFamily={LABEL_FONT} fontWeight={800} fontSize={46} fill="#2a1d12">herring price, england 1238</text>
      <path d={d} stroke="#c8302c" strokeWidth={14} fill="none" strokeLinejoin="round" />
      <line x1={0} y1={400} x2={820} y2={400} stroke="#2a1d12" strokeWidth={5} />
    </g>
  );
};
// schematic map of 1241: Rus' (east), Poland (north-west), Hungary (south-west), two prongs
const PRONGS: Record<string, [number, number]> = { "rus'": [1560, 420], poland: [760, 300], hungary: [820, 720] };
export const Prongs: React.FC<{ t: number; a: number; b: number; hi?: string }> = ({ t, a, b, hi }) => (
  <g>
    <rect width={1920} height={1080} fill="#efe3c2" />
    <path d="M 0 0 L 1920 0 L 1920 80 Q 1200 160 600 110 Q 300 90 0 150 Z" fill="#9ccbe0" />
    {Object.entries(PRONGS).map(([n, [x, y]]) => (
      <g key={n} opacity={!hi || hi === n || n === "rus'" ? 1 : 0.45}>
        <circle cx={x} cy={y} r={120} fill={n === "rus'" ? "#cfe0b0" : n === "poland" ? "#e0c8f0" : "#f4d0a8"} stroke="#fff" strokeWidth={8} />
        <text x={x} y={y + 16} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={48} fill="#2a1d12">{n}</text>
      </g>
    ))}
    {[["poland", a], ["hungary", b]].map(([to, at], i) => {
      const [x2, y2] = PRONGS[to as string];
      const p = clamp01((t - (at as number)) / 1.4);
      const x1 = 1450;
      const y1 = 440 + (i ? 60 : -60);
      const qx = x1 + (x2 + 130 - x1) * p;
      const qy = y1 + (y2 - y1) * p;
      return p > 0 ? <path key={i} d={`M ${x1} ${y1} L ${qx} ${qy}`} stroke="#2f5fa8" strokeWidth={22} strokeLinecap="round" /> : null;
    })}
    <text x={1880} y={1050} textAnchor="end" fontFamily={LABEL_FONT} fontWeight={800} fontSize={30} fill="#5b4a3e">schematic, not to scale</text>
  </g>
);

const snowSteppe = () => <Steppe camp={false} winter />;

export const SHOTS_P16: ShotDef[] = [
  // "In 1236, a colossal Mongol army of roughly 150,000 men rode west."
  {
    at: "In1236",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-6 + c.lt * 3, 5, 22], target: [-4 + c.lt * 3, 1.2, 0], fov: 44 }),
    actors: (c) => Array.from({ length: 15 }).map((_, i) => horse([HORSES.white, HORSES.dun, HORSES.bay, HORSES.grey, HORSES.black][i % 5], -12 + c.lt * 3.4 + (i % 5) * 2.6 + Math.floor(i / 5) * 1.2, -3 + Math.floor(i / 5) * 2.4, { gait: "walk", phase: c.t * 7 + i, frame: T(c), rider: { l: clanRider(i % 5, i + 70), a: { mood: "angry", mouth: "flat", rProp: i % 2 ? "bow" : "spear", rArm: A([12, 40]) } } })),
    labels: (c) => [L("1236", c.start + 0.1, 90, 170, { size: 110 }), L("~150,000 ride west", cue("150,000", c.start - 1), 90, 290, { size: 60 })],
  },
  // "Nominally leading it was Batu, Genghis Khan's grandson (the son of Jochi)."
  {
    at: "Nominally leading",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.55, 3.6], 3.2, 8, 2, 34), orbit([0, 1.55, 3.6], 2.9, 6, 2, 34)],
    actors: (c) => [toon(batu, 0, 3.6, { mood: "smug", mouth: "smile", rArm: A([100, 30]) }, { frame: T(c), seed: 1700 })],
    labels: (c) => [L("batu", cue("Batu", c.start - 1), 1240, 170, { size: 84 }), L("genghis's grandson", cue("grandson", c.start - 1), 1240, 290, { size: 54 }), L("(jochi's son)", cue("son of Jochi", c.start - 1), 1240, 370, { size: 50 })],
  },
  // "But the real mastermind riding beside him was the gray-haired, nearly sixty-year-old genius ...: Subutai."
  {
    at: "But the real mastermind",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-1 + c.lt * 1.5, 1.9, 10], target: [-1 + c.lt * 1.5, 1.5, 2], fov: 40 }),
    actors: (c) => [horse(HORSES.dun, -2.4 + c.lt * 1.6, 3, { gait: "walk", phase: c.t * 6, frame: T(c), rider: { l: batu, a: { mood: "happy", mouth: "smile" } } }), horse(HORSES.white, 0.6 + c.lt * 1.6, 2.4, { gait: "walk", phase: c.t * 6 + 1, frame: T(c), rider: { l: subutaiOld, a: { mood: "sly", mouth: "smirk", lProp: "scroll", lArm: A([40, 90]) } } })],
    labels: (c) => [L("the real mastermind", c.start + 0.3, 90, 170, { size: 64 }), L("subutai, nearly 60", cue("Subutai", c.start - 1), 90, 280, { size: 62 })],
  },
  // "To European armies, winter meant going home and sitting by the fireplace until spring."
  {
    at: "To European armies",
    set: snowSteppe,
    sky: "snow",
    range: "alpine",
    lights: (c) => <pointLight position={[0, 1.2, 1.5]} color="#ff9a3c" intensity={14 + Math.sin(c.t * 9)} distance={9} />,
    cam: [orbit([0, 1.0, 2.2], 6.5, 10, 5, 38), orbit([0, 1.0, 2.2], 5.8, 6, 5, 38)],
    actors: (c) => [fire(STEPPE_FIRE, c.t, 0.9), ...[0, 1].map((i) => toon(euroKnight(i + 2), -1.6 + i * 3.2, 2.6, { seated: true, mood: "happy", mouth: "smile", rProp: "cup", rArm: A([50, 90]), look: [i ? -0.6 : 0.6, 0.3] }, { frame: T(c), seed: 1710 + i, flip: i === 1 }))],
    over: (c) => <Snowfall t={c.t} n={50} speed={30} />,
    labels: (c) => [L("europe: winter = stay home", c.start + 0.3, 90, 170, { size: 62 })],
  },
  // "To Mongols raised in minus-forty blizzards, winter was prime time—"
  {
    at: "To Mongols raised",
    set: snowSteppe,
    sky: "snow",
    range: "alpine",
    cam: (c) => ({ pos: [-2 + c.lt * 3, 2.2, 12], target: [-2 + c.lt * 3, 1.4, 0], fov: 42 }),
    actors: (c) => [0, 1, 2, 3].map((i) => horse([HORSES.white, HORSES.dun, HORSES.bay, HORSES.grey][i], -6 + c.lt * 3.4 + i * 2.6, 1 + (i % 2) * 1.2, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: clanRider(i, i + 74), a: { mood: "happy", mouth: "grin" } } })),
    over: (c) => (
      <g>
        <Snowfall t={c.t} n={130} speed={70} />
        <Thermo k={c.lt / 2} x={180} />
      </g>
    ),
    labels: (c) => [L("winter = prime time", cue("prime time", c.start - 1), 90, 170, { size: 66 })],
  },
  // "because frozen rivers turned into flat, paved expressways straight into the heart of Russia."
  {
    at: "because frozen rivers",
    set: () => <RiverValley snow frozen trees={false} />,
    sky: "snow",
    range: "hills",
    cam: (c) => ({ pos: [-4 + c.lt * 5, 3.0, 9], target: [-2 + c.lt * 5, 0.8, -2.5], fov: 44 }),
    actors: (c) => [0, 1, 2, 3, 4].map((i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i % 3], -6 + c.lt * 5.6 + i * 2.4, -2.5 + (i % 2) * 0.9 - 0.4, { gait: "gallop", phase: c.t * 12 + i, frame: T(c), rider: { l: clanRider(i % 5, i + 78), a: { mood: "happy", mouth: "grin", rProp: "spear", rArm: A([60, 30]) } } })),
    labels: (c) => [L("frozen rivers = highways", cue("frozen rivers", c.start - 1), 90, 170, { size: 64 })],
  },
  // "In December 1237, the Mongols hit the Rus' principalities like a freight train. Ryazan burned in six days."
  {
    at: "In December1237",
    set: () => <RusTown />,
    sky: "snow",
    range: "alpine",
    cam: [orbit([0, 3, -2], 24, 15, 9, 44), orbit([0, 3, -2], 21, 10, 8, 44)],
    actors: (c) => Array.from({ length: 6 }).map((_, i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i % 3], -6 + (i % 3) * 3 + c.lt * 0.6, 9 + Math.floor(i / 3) * 1.8 - c.lt * 1.6, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: clanRider(i % 5, i + 80), a: { mood: "angry", mouth: "shout", rProp: "sword", rArm: A([140, 20]) } } })),
    labels: (c) => [L("december 1237", c.start + 0.1, 90, 170, { size: 70 }), L("the rus' principalities", cue("principalities", c.start - 1), 90, 280, { size: 58 })],
  },
  {
    at: "Ryazan burned",
    set: () => <RusTown burned />,
    sky: "dusk",
    range: "alpine",
    cam: [orbit([0, 3, -6], 22, -10, 9, 44), orbit([0, 3, -6], 19, -6, 8, 44)],
    actors: (c) => [fire([-5, 0.4, -6], c.t, 2.4, 1), fire([4, 0.4, -9], c.t, 2.6, 2), fire([0, 4.6, -10], c.t, 2.2, 3), smoke([0, 8, -10], c.t, 4, 3.4, "#3f3a36", 0.6)],
    labels: (c) => [L("ryazan: 6 days", c.start + 0.2, 90, 170, { size: 70 })],
  },
  // "Vladimir fell. A tiny wooden trading post called Moscow was torched to the ground. City after city vanished."
  {
    at: "Vladimir fell",
    set: () => <RusTown />,
    sky: "snow",
    range: "alpine",
    cam: [orbit([0, 3.4, -4], 28, -15, 9, 44), orbit([0, 3.4, -4], 25, -10, 9, 44)],
    actors: (c) => [smoke([0, 7, -10], c.t, 5, 2.4, "#4a4440", 0.5), ...[0, 1, 2].map((i) => horse(HORSES.dun, -2.4 + i * 2.4, 8, { frame: T(c), rider: { l: clanRider(0, i + 84), a: { mood: "smug", mouth: "smirk", rProp: "banner", rArm: A([12, 40]) } } }))],
    labels: (c) => [L("vladimir falls", c.start + 0.1, 90, 170, { size: 70 })],
  },
  {
    at: "A tiny wooden",
    set: () => <RusTown small burned />,
    sky: "dusk",
    range: "alpine",
    cam: [orbit([0, 2, -8], 16, 10, 9, 44), orbit([0, 2, -8], 14, 6, 8, 44)],
    actors: (c) => [fire([-3, 0.4, -8], c.t, 1.8, 4), fire([3, 0.4, -9], c.t, 1.6, 5), smoke([0, 4, -8], c.t, 6, 2.4, "#3f3a36", 0.6)],
    labels: (c) => [L("moscow: a tiny trading post", cue("Moscow", c.start - 1), 90, 170, { size: 60 }), L("torched", cue("torched", c.start - 1), 90, 280, { size: 66 })],
  },
  {
    at: "City after city",
    set: () => <RusTown burned />,
    sky: "dusk",
    range: "alpine",
    cam: [orbit([0, 6, -8], 34, 20, 14, 44), orbit([0, 6, -8], 30, 14, 13, 44)],
    actors: (c) => [fire([-6, 0.4, -6], c.t, 2.4, 6), fire([6, 0.4, -10], c.t, 2.4, 7), smoke([0, 10, -12], c.t, 7, 4, "#3f3a36", 0.6)],
    labels: (c) => [L("city after city", c.start + 0.1, 90, 170, { size: 70 })],
  },
  // "The wealthy northern hub of Novgorod only survived because an early spring thaw turned the forest roads into impassable soup, forcing Batu's horses to turn south."
  {
    at: "The wealthy northern",
    set: () => <MudForest />,
    sky: "day",
    range: "alpine",
    cam: [orbit([0, 1.3, 0], 9, 0, 5, 40), orbit([0, 1.3, 0], 8.2, 0, 5, 40)],
    actors: (c) => [0, 1, 2].map((i) => horse([HORSES.dun, HORSES.white, HORSES.bay][i], -1.6 + i * 1.6, -1 + i * 0.4, { gait: "walk", phase: c.t * 2 + i, frame: T(c), headDown: 20, flip: c.t > cue("turn south", c.start - 1) - 0.3, rider: { l: i === 1 ? batu : clanRider(0, i + 86), a: { mood: "worried", mouth: "frown", sweat: true } } })),
    labels: (c) => [L("novgorod survives", cue("Novgorod", c.start - 1), 90, 170, { size: 66 }), L("spring thaw → mud", cue("spring thaw", c.start - 1), 90, 280, { size: 60 }), L("→ turn south", cue("turn south", c.start - 1), 90, 980, { size: 62 })],
  },
  // "In December 1240, Kyiv— the golden jewel of Eastern Europe— was reduced to smoking rubble."
  {
    at: "In December1240",
    set: () => <RusTown gold />,
    sky: "snow",
    range: "hills",
    cam: [orbit([0, 4, -8], 22, 0, 8, 44), orbit([0, 4, -8], 20, 0, 8, 44)],
    labels: (c) => [L("december 1240", c.start + 0.1, 90, 170, { size: 70 }), L("kyiv, the golden jewel", cue("Kyiv", c.start - 1), 90, 280, { size: 62 })],
  },
  {
    at: "was reduced to smoking",
    set: () => <RusTown burned />,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 4, -8], 22, 0, 8, 44), orbit([0, 4, -8], 20, 0, 8, 44)],
    actors: (c) => [fire([0, 4.6, -10], c.t, 2.4, 8), fire([-6, 0.4, -6], c.t, 2.0, 9), smoke([0, 9, -10], c.t, 9, 3.6, "#3f3a36", 0.6)],
    labels: (c) => [L("smoking rubble", c.start + 0.1, 90, 170, { size: 70 })],
  },
  // "When a papal envoy rode past six years later, he counted barely two hundred houses left standing and fields white with human skulls."
  {
    at: "When a papal envoy",
    set: () => (
      <group>
        <Steppe camp={false} />
        <SkullPile p={[-3.6, 0, 1.6]} n={4} />
        <SkullPile p={[3.6, 0, 1.2]} n={3} />
      </group>
    ),
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.4, 3], 9, 0, 5, 40), orbit([0, 1.4, 3], 8.2, 0, 5, 40)],
    actors: (c) => [horse(HORSES.grey, 0, 3.6, { gait: "walk", phase: c.t * 4, frame: T(c), rider: { l: papalEnvoy, a: { mood: "scared", mouth: "o", sweat: true, look: [-0.6, 0.2] } } })],
    labels: (c) => [L("a papal envoy, 6 years later", c.start + 0.2, 90, 170, { size: 58 }), L("~200 houses left", cue("two hundred houses", c.start - 1), 90, 280, { size: 60 })],
  },
  // "Want to know how deeply the Mongol terror shook Europe? In 1238, it crashed the fish market in England."
  {
    at: "Want to know how",
    set: (c) => <Ocean t={c.t} />,
    sky: "day",
    range: "sea",
    fog: [50, 260],
    cam: [orbit([0, 4, 0], 26, 30, 8, 38), orbit([0, 4, 0], 22, 22, 7, 38)],
    labels: (c) => [L("how far did the fear reach?", c.start + 0.2, 90, 170, { size: 60 })],
  },
  {
    at: "In1238",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "sea",
    cam: [orbit([0, 1.4, 3.6], 6.4, 0, 4, 38), orbit([0, 1.4, 3.6], 5.8, 0, 4, 38)],
    actors: (c) => [toon(townsman(1, { hat: "cap", hatColor: "#3e8c5a", coat: "#7a5a3e", beard: "short", moustache: "big" }), -0.8, 3.6, { mood: "worried", mouth: "flat", lArm: A([60, 120]) }, { frame: T(c), seed: 1720 })],
    over: (c) => <FishPile k={c.lt} t={c.t} />,
    labels: (c) => [L("1238: england's fish market", c.start + 0.2, 90, 170, { size: 62 })],
  },
  // "Normally, Scandinavian and Baltic fleets sailed to English ports every year to buy massive shipments of herring."
  {
    at: "Normally Scandinavian",
    set: (c) => <Ocean t={c.t} />,
    sky: "day",
    range: "sea",
    fog: [50, 260],
    cam: [orbit([0, 4, 0], 22, -30, 7, 38), orbit([0, 4, 0], 20, -24, 7, 38)],
    labels: (c) => [L("scandinavian & baltic fleets", c.start + 0.2, 90, 170, { size: 60 }), L("→ buy english herring", cue("herring", c.start - 1), 90, 280, { size: 58 })],
  },
  // "That year, they were so petrified the Mongols were about to burst out of the Baltic forests that the fishermen refused to leave home."
  {
    at: "That year they",
    set: () => <MudForest />,
    sky: "day",
    range: "alpine",
    cam: [orbit([0, 1.4, 1], 6.4, 0, 4, 38), orbit([0, 1.4, 1], 5.8, 0, 4, 38)],
    actors: (c) => [0, 1].map((i) => toon(fisher(i), -0.8 + i * 1.6, 1, { mood: "scared", mouth: "o", sweat: true, lArm: A([150, 150]), rArm: A([150, 150]), look: [i ? -0.6 : 0.6, -0.2] }, { frame: T(c), seed: 1730 + i, flip: i === 1 })),
    labels: (c) => [L("fishermen stay home", cue("refused to leave", c.start - 1), 90, 170, { size: 64 })],
  },
  // "English ports were stuck with mountains of rotting unsold fish—"
  {
    at: "English ports were",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "sea",
    cam: [orbit([0, 1.4, 3.6], 6.4, 0, 4, 38), orbit([0, 1.4, 3.6], 5.8, 0, 4, 38)],
    actors: (c) => [toon(townsman(1, { hat: "cap", hatColor: "#3e8c5a", coat: "#7a5a3e", beard: "short", moustache: "big" }), -0.8, 3.6, { mood: "sad", mouth: "frown", lArm: A([30, 120]) }, { frame: T(c), seed: 1720 })],
    over: (c) => <FishPile k={1} t={c.t} />,
    labels: (c) => [L("rotting, unsold herring", c.start + 0.2, 90, 170, { size: 62 })],
  },
  // "and an English monk literally wrote down in his chronicle that herring prices collapsed because of 'a terrifying people called Tartars' ..."
  {
    at: "and an English monk",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "sea",
    cam: [orbit([-1.0, 1.4, 3.6], 6.4, 10, 4, 40), orbit([-1.0, 1.4, 3.6], 6.0, 8, 4, 40)],
    actors: (c) => [toon(monk, -3.4, 3.6, { mood: "worried", mouth: "flat", lProp: "book", lArm: A([40, 100]), rArm: A([60, 120]), look: [0.4, 0.4] }, { frame: T(c), seed: 1740 })],
    over: (c) => <Price k={(c.t - cue("herring prices", c.start - 1) + 0.3) / 2} />,
    labels: (c) => [L("an english monk's chronicle", c.start + 0.2, 90, 170, { size: 58 }), L("“a terrifying people called tartars”", cue("terrifying people", c.start - 1), 90, 990, { size: 52 })],
  },
  // "In spring 1241, Batu and Subutai unveiled a masterclass in synchronized warfare. They split their forces into multiple prongs ..."
  {
    at: "In spring",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => <Prongs t={c.t} a={cue("multiple prongs", c.start - 1)} b={cue("multiple prongs", c.start - 1) + 0.6} />,
    labels: (c) => [L("spring 1241", c.start + 0.1, 90, 1000, { size: 66 }), L("split prongs, 100s of km apart", cue("hundreds of kilometers", c.start - 1), 640, 1000, { size: 52 })],
  },
  // "On April 9, 1241, the northern Mongol wing met an elite army of Polish and German knights— including Teutonic Knights and Knights Templar— at Legnica in Poland."
  {
    at: "On April91241",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "hills",
    cam: [orbit([1.6, 1.5, 2.6], 10, 0, 5, 40), orbit([1.6, 1.5, 2.6], 9, 0, 5, 40)],
    actors: (c) => Array.from({ length: 8 }).map((_, i) => toon(euroKnight(i), -1 + (i % 4) * 1.4, 2 + Math.floor(i / 4) * 1.4, { mood: "smug", mouth: "flat", rProp: i % 2 ? "sword" : "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 1750 + i, flip: true })),
    labels: (c) => [L("april 9, 1241 — legnica", c.start + 0.1, 90, 170, { size: 62 }), L("teutonic knights · templars", cue("Teutonic", c.start - 1), 90, 280, { size: 56 })],
  },
  // "The heavily armored knights charged straight into a classic Mongol feigned retreat,"
  {
    at: "The heavily armored",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "hills",
    cam: (c) => ({ pos: [-3 - c.lt * 4, 2.4, 16], target: [-5 - c.lt * 4, 1.3, 2], fov: 44 }),
    actors: (c) => [
      ...[0, 1, 2].map((i) => horse(HORSES.dun, -10 - c.lt * 4.6 + i * 2, 2 + i * 0.9, { gait: "gallop", phase: c.t * 12 + i, frame: T(c), flip: true, rider: { l: clanRider(0, i + 88), a: { mood: "sly", mouth: "grin", look: [1, 0] } } })),
      ...[0, 1, 2].map((i) => horse({ coat: "#5b4636", mane: "#2a1c14", socks: "#f4efe3", saddle: "#c8302c", cloth: "#f4efe3" }, -3 - c.lt * 4.2 + i * 2.4, 1.6 + (i % 2) * 1.4, { gait: "gallop", phase: c.t * 9 + i, frame: T(c), flip: true, scale: 1.15, rider: { l: euroKnight(i), a: { mood: "angry", mouth: "shout", rProp: "sword", rArm: A([150, 20]) } } })),
    ],
    labels: (c) => [L("charge — into the fake retreat", c.start + 0.2, 90, 170, { size: 58 })],
  },
  // "got shrouded in battlefield smoke screens, and were cut to ribbons."
  {
    at: "got shrouded",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.4, 3], 9, 10, 5, 40), orbit([0, 1.4, 3], 8.2, 6, 5, 40)],
    actors: (c) => [...[0, 1, 2].map((i) => toon(euroKnight(i), -2 + i * 2, 3 + (i % 2) * 0.4, { mood: "scared", mouth: "o", sweat: true, look: [i ? -0.6 : 0.6, 0] }, { frame: T(c), seed: 1750 + i, flip: i === 2 })), ...[[-3.6, 0.6, 4.4], [-1.2, 0.9, 4.8], [1.2, 0.7, 4.6], [3.6, 0.9, 4.2], [-2.4, 1.8, 2.0], [2.6, 1.6, 2.2]].map((p, k) => smoke(p as [number, number, number], c.t, 11 + k, 3.6, k % 2 ? "#dcdcd6" : "#cfcfca", 0.78))],
    labels: (c) => [L("smoke screens", c.start + 0.2, 90, 170, { size: 66 })],
  },
  {
    at: "and were cut",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 1.0, 3], 10, 10, 10, 40), orbit([0, 1.0, 3], 9, 6, 10, 40)],
    actors: (c) => Array.from({ length: 6 }).map((_, i) => corpse(euroKnight(i), -3.6 + (i % 3) * 3.4 + Math.floor(i / 3) * 0.8, 2 + Math.floor(i / 3) * 2.6, { frame: T(c), seed: 1760 + i, k: i % 2 ? -1 : 1, arrows: 1 + (i % 3), pool: i % 2 === 0 })),
    labels: (c) => [L("cut to ribbons", c.start + 0.1, 90, 170, { size: 70 })],
  },
  // "Legend claims the Mongols sliced one ear off every dead knight to tally the kill count, filling nine giant sacks."
  {
    at: "Legend claims the Mongols",
    set: () => (
      <group>
        <Steppe camp={false} />
        <Sacks n={9} />
      </group>
    ),
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 1.0, 2.6], 8.5, 0, 9, 40), orbit([0, 1.0, 2.6], 7.8, 0, 9, 40)],
    labels: (c) => [L("legend: 9 sacks of ears", cue("nine giant sacks", c.start - 1) - 0.3, 90, 170, { size: 64 }), L("(a body count)", cue("kill count", c.start - 1), 90, 280, { size: 52 })],
  },
];

export const PART16_END = cue("Just forty-eight") - 0.3;
export const P16_MUSIC: [number, number, string][] = [
  [cue("In1236") - 1, cue("Want to know how"), "war"],
  [cue("Want to know how"), cue("In spring"), "court"],
  [cue("In spring"), cue("Just forty-eight") - 1, "war"],
];
export const P16_SFX: [number, string, number, number?][] = [
  [cue("In1236"), "gallop-synth.mp3", 0.14, 4],
  [cue("To Mongols raised"), "wind-synth.mp3", 0.14, 5],
  [cue("because frozen rivers"), "gallop-synth1.mp3", 0.16, 4],
  [cue("Ryazan burned"), "fire-synth.mp3", 0.12, 6],
  [cue("The wealthy northern"), "drip.mp3", 0.14],
  [cue("was reduced to smoking"), "fire-synth.mp3", 0.12, 4],
  [cue("Want to know how"), "sea-waves-synth.mp3", 0.12, 5],
  [cue("In spring") + 0.8, "whoosh-soft-synth.mp3", 0.14],
  [cue("The heavily armored"), "gallop-synth2.mp3", 0.16, 4],
  [cue("and were cut"), "sword-swish-synth.mp3", 0.14],
];
