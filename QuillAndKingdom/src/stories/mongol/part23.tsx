// 06 Mongol Empire — PART 23 ("Marco claimed" → "Here is a killer modern twist"): Marco's travels and the Genoese
// prison, skit 10 (paper money + burning rocks), "not told half", Japan 1274, the 1281 armada, the typhoon, Kamikaze.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Box, Cone, Cyl, Patch } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, corpse, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { clanRider } from "./cast";
import { Ocean, Steppe } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const marco: Look = { skin: "#f0c8a8", hair: "#8a5a33", hairStyle: "short", hat: "venetian", hatColor: "#c8302c", garment: "tunic", coat: "#2f5fa8", sash: "#f2c14e", beard: "short", beardColor: "#8a5a33", legs: "#c8302c", boots: "#5b3a24" };
const marcoOld: Look = { ...marco, hair: "#e8e4dc", beard: "long", beardColor: "#e8e4dc", hat: "none" };
const rustichello: Look = { skin: "#f0c8a8", hair: "#3a2a20", hairStyle: "short", hat: "cap", hatColor: "#3e8c5a", garment: "tunic", coat: "#7a5a3e", sash: "#3e8c5a", moustache: "curl", legs: "#4a3a30" };
const kublaiEmperor: Look = { ...clanRider(3, 32), hat: "jin", hatColor: "#f2c14e", armour: null, coat: "#f2c14e", coat2: "#e0b040", trim: "#c8302c", sash: "#c8302c", moustache: "thin", beard: "goatee", cheeks: true };
const samurai = (i: number): Look => ({ skin: ["#e8bf98", "#e0b088"][i % 2], hair: "#1f1a17", hairStyle: "bun", hat: "kabuto", hatColor: ["#2b2523", "#7a2f28"][i % 2], hatTrim: "#f2c14e", garment: "tunic", coat: ["#2f5fa8", "#7a2f28"][i % 2], armour: "lamellar", armourColor: ["#c8302c", "#2b2523"][i % 2], sash: "#f2c14e", moustache: i % 2 ? "thin" : undefined, legs: "#2b2523" });
const friend = (i: number): Look => ({ skin: "#f0c8a8", hair: ["#c99a5b", "#3a2a20"][i % 2], hairStyle: i ? "long" : "short", hat: i ? "scarf" : "cap", hatColor: ["#7a2f28", "#2f5fa8"][i % 2], garment: "robe", coat: ["#6b3fa0", "#3e8c5a"][i % 2], sash: "#f2c14e", legs: "#3a2a20", cheeks: true });

// ---------- sets ----------
const Cell: React.FC = () => (
  <group>
    <Patch p={[0, 0, 0]} rad={30} seg={16} c="#8a7e70" />
    <Box p={[0, 2.2, -2.6]} s={[8, 4.4, 0.4]} c="#a8998a" />
    <Box p={[-4, 2.2, 0]} s={[0.4, 4.4, 5.6]} c="#9a8b7c" />
    <Box p={[4, 2.2, 0]} s={[0.4, 4.4, 5.6]} c="#9a8b7c" />
    <Box p={[1.6, 2.9, -2.42]} s={[1.4, 1.0, 0.1]} c="#7fc0e8" />
    {[-0.3, 0, 0.3].map((dx) => (
      <Cyl key={dx} p={[1.6 + dx * 1.3, 2.9, -2.34]} rt={0.04} rb={0.04} h={1.0} seg={6} c="#3a3a44" />
    ))}
    <Box p={[-2.4, 0.3, -1.6]} s={[2.4, 0.6, 1.2]} c="#7a5233" />
  </group>
);
export const Boat: React.FC<{ p: [number, number, number]; tilt?: number; face?: number; sail?: string }> = ({ p, tilt = 0, face = 0, sail = "#e8dcc2" }) => (
  <group position={p} rotation={[0, face, tilt]}>
    <Box p={[0, 0.4, 0]} s={[4, 0.9, 1.5]} c="#6b4429" />
    <Cyl p={[0, 2.2, 0]} rt={0.06} rb={0.08} h={3.2} seg={6} c="#3b2a1e" />
    <Box p={[0.1, 2.6, 0]} s={[1.8, 2.0, 0.06]} c={sail} />
  </group>
);
const Armada: React.FC<{ t: number; storm?: number }> = ({ t, storm = 0 }) => (
  <group>
    <Patch p={[0, 0, 0]} rad={260} seg={36} c={storm > 0 ? "#3f6f9a" : "#3f9ad0"} rough={0.35} metal={0.1} />
    {Array.from({ length: 18 }).map((_, i) => {
      const x = -24 + (i % 6) * 9 + (Math.floor(i / 6) % 2) * 4;
      const z = -6 - Math.floor(i / 6) * 9;
      const tl = storm * Math.sin(t * 3 + i) * 0.5;
      return <Boat key={i} p={[x, -storm * (i % 3) * 0.2, z]} tilt={tl} face={0.2 + (i % 3) * 0.1} sail={["#e8dcc2", "#c8302c", "#f2c14e"][i % 3]} />;
    })}
  </group>
);
export const Beach: React.FC<{ wall?: boolean }> = ({ wall }) => (
  <group>
    <Patch p={[0, 0, 0]} rad={220} seg={36} c="#e8d29a" />
    <Patch p={[0, 0.05, -14]} w={300} d={18} c="#3f9ad0" rough={0.35} metal={0.1} />
    {wall && <Box p={[0, 1.0, -2]} s={[40, 2.0, 1.6]} c="#a8998a" />}
    {[[-16, 6], [14, 8], [-8, 12]].map(([x, z], i) => (
      <Cone key={i} p={[x, 2, z]} rad={2.4} h={4} seg={6} c="#3f7f55" />
    ))}
  </group>
);

// ---------- overlays ----------
export const Banknote: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.6 + 0.4 * clamp01(k * 3))}) rotate(${-6 + Math.sin(k * 3) * 3})`} opacity={clamp01(k * 4)} style={SH}>
    <rect x={-160} y={-230} width={320} height={460} rx={8} fill="#d8c8a0" stroke="#5b4a3e" strokeWidth={8} />
    <rect x={-130} y={-200} width={260} height={400} fill="none" stroke="#7a5233" strokeWidth={5} />
    {[-140, -90, -40].map((yy) => (
      <line key={yy} x1={-90} y1={yy} x2={90} y2={yy} stroke="#5b4a3e" strokeWidth={8} />
    ))}
    <rect x={-70} y={40} width={140} height={140} fill="#c8302c" opacity={0.85} />
  </g>
);
const Coal: React.FC<{ x: number; y: number; k: number; t: number }> = ({ x, y, k, t }) => (
  <g transform={`translate(${x} ${y})`} opacity={clamp01(k * 4)} style={SH}>
    {[[-50, 20], [10, 30], [60, 10], [-10, -20], [40, -30]].map(([cx, cy], i) => (
      <path key={i} d={`M ${cx - 30} ${cy} L ${cx - 10} ${cy - 26} L ${cx + 22} ${cy - 18} L ${cx + 30} ${cy + 10} L ${cx} ${cy + 26} Z`} fill="#2b2b33" stroke="#4a4a55" strokeWidth={4} />
    ))}
    <path d={`M -40 -40 Q -20 ${-110 - Math.sin(t * 9) * 12} 0 -60 Q 20 ${-130 - Math.cos(t * 8) * 14} 40 -50 Z`} fill="#ff9a3c" />
    <path d="M -20 -40 Q 0 -90 20 -40 Z" fill="#ffd060" />
  </g>
);
export const Book: React.FC<{ k: number }> = ({ k }) => (
  <g transform={`translate(1440 540) scale(${0.6 + 0.4 * clamp01(k * 3)})`} opacity={clamp01(k * 3)} style={SH}>
    <rect x={-230} y={-300} width={460} height={600} rx={14} fill="#7a2f28" />
    <rect x={-200} y={-270} width={400} height={540} rx={8} fill="none" stroke="#f2c14e" strokeWidth={8} />
    <text y={-70} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={60} fill="#f7e8c6">THE</text>
    <text y={20} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={60} fill="#f7e8c6">TRAVELS</text>
    <text y={110} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={44} fill="#f2c14e">marco polo</text>
  </g>
);
const Rain: React.FC<{ t: number; n?: number }> = ({ t, n = 90 }) => (
  <g opacity={0.75}>
    {Array.from({ length: n }).map((_, i) => {
      const x = (i * 211) % 1920;
      const y = ((i * 137 + t * 900) % 1200) - 100;
      return <line key={i} x1={x} y1={y} x2={x - 30} y2={y + 70} stroke="#cfe0f0" strokeWidth={4} />;
    })}
  </g>
);
const Wind: React.FC<{ t: number; x0?: number; y0?: number; gap?: number }> = ({ t, x0 = 200, y0 = 300, gap = 160 }) => (
  <g opacity={0.8} style={SH}>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${x0 + i * 60} ${y0 + i * gap} q 300 ${-80 + Math.sin(t * 3 + i) * 40} 600 0 t 600 0`} stroke="#ffffff" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="80 40" strokeDashoffset={-t * 300} />
    ))}
  </g>
);

// skit 10: MARCO (left) · RUSTICHELLO (right, writing) in the Genoese cell
type Ctx = Parameters<NonNullable<ShotDef["actors"]>>[0];
const mp = (c: Ctx) => toon(marco, -1.1, 0.4, { talk: c.talk("MARCO"), mood: "happy", mouth: "grin", lArm: A([110, 30]), rArm: A([90, 60]), look: [0.8, 0] }, { frame: c.frame, seed: 2400 });
const ru = (c: Ctx) => toon(rustichello, 1.1, 0.4, { talk: c.talk("RUSTICHELLO"), mood: c.t > cue("Marco buddy") - 0.1 ? "sly" : "neutral", mouth: "flat", lProp: "book", lArm: A([40, 100]), look: [-0.8, 0] }, { frame: c.frame, seed: 2401, flip: true });
function prisonSkit(): ShotDef[] {
  const base: Omit<ShotDef, "at" | "cam" | "actors"> = { set: () => <Cell />, sky: "interior", range: "none", lights: () => <pointLight position={[1.6, 3, -1.6]} color="#fff4d8" intensity={22} distance={12} /> };
  const two = [{ pos: [0, 1.6, 4.4], target: [0, 1.1, 0.2], fov: 42 }, { pos: [0, 1.55, 4.1], target: [0, 1.1, 0.2], fov: 42 }] as ShotDef["cam"];
  const onM = [orbit([-1.1, 1.55, 0.4], 2.8, 12, 2, 34), orbit([-1.1, 1.55, 0.4], 2.6, 10, 2, 34)] as ShotDef["cam"];
  const onR = [orbit([1.1, 1.55, 0.4], 2.8, -12, 2, 34), orbit([1.1, 1.55, 0.4], 2.6, -10, 2, 34)] as ShotDef["cam"];
  return [
    { ...base, at: "and get this", cam: two, actors: (c) => [mp(c), ru(c)], over: (c) => <Banknote x={960} y={300} k={c.t - cue("pieces of paper", c.start - 1) + 0.3} s={0.55} /> },
    { ...base, at: "Paper", blur: 3, cam: onR, actors: (c) => [ru(c)] },
    { ...base, at: "Mulberry bark", blur: 3, cam: onM, actors: (c) => [mp(c)], over: (c) => <Banknote x={1480} y={540} k={c.lt} />, labels: (c) => [L("stamped in red ink", cue("red ink", c.start - 1), 1240, 980, { size: 56 })] },
    { ...base, at: "Right So I hand", blur: 3, cam: onR, actors: (c) => [ru(c)] },
    { ...base, at: "Exactly", blur: 3, cam: onM, actors: (c) => [mp(c)] },
    { ...base, at: "Marco buddy", blur: 3, cam: onR, actors: (c) => [ru(c)], labels: (c) => [L("“not fairy tales”", cue("fairy tales", c.start - 1), 90, 170, { size: 62 })] },
    { ...base, at: "Wait till I tell", blur: 3, cam: onM, actors: (c) => [mp(c)], over: (c) => <Coal x={1460} y={600} k={c.t - cue("black rocks", c.start - 1) + 0.2} t={c.t} /> },
    { ...base, at: "Fine Burning rocks", cam: two, actors: (c) => [mp(c), ru(c)], labels: (c) => [L("“you lost your mind”", cue("lost your mind", c.start - 1), 90, 170, { size: 60 })] },
  ];
}

export const SHOTS_P23: ShotDef[] = [
  // "Marco claimed he spent seventeen years serving Kublai as a roaming envoy and tax inspector across China."
  {
    at: "Marco claimed",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "alpine",
    cam: (c) => ({ pos: [-1 + c.lt * 1.4, 1.9, 10], target: [-1 + c.lt * 1.4, 1.4, 2], fov: 40 }),
    actors: (c) => [horse(HORSES.white, -1 + c.lt * 1.6, 2.6, { gait: "walk", phase: c.t * 6, frame: T(c), rider: { l: marco, a: { mood: "happy", mouth: "smile", rProp: "scroll", rArm: A([70, 50]) } } })],
    labels: (c) => [L("17 years with kublai (he says)", cue("seventeen years", c.start - 1), 90, 170, { size: 58 }), L("envoy · tax inspector", cue("roaming envoy", c.start - 1), 90, 280, { size: 54 })],
  },
  // "Years later, after returning home to Venice, he was captured in a sea battle against rival Genoa and tossed into prison."
  {
    at: "Years later after",
    set: (c) => <Ocean t={c.t} />,
    sky: "day",
    range: "sea",
    fog: [50, 260],
    cam: [orbit([0, 4, 0], 26, 30, 8, 38), orbit([0, 4, 0], 22, 22, 7, 38)],
    actors: (c) => [smoke([4, 3, 2], c.t, 3, 2.4, "#4a4440", 0.5)],
    labels: (c) => [L("venice vs genoa, at sea", cue("sea battle", c.start - 1), 90, 170, { size: 60 }), L("→ prison", cue("tossed into prison", c.start - 1), 90, 280, { size: 64 })],
  },
  // "Luckily, his cellmate happened to be a professional writer of romance novels named Rustichello."
  {
    at: "Luckily his cellmate",
    set: () => <Cell />,
    sky: "interior",
    range: "none",
    lights: () => <pointLight position={[1.6, 3, -1.6]} color="#fff4d8" intensity={22} distance={12} />,
    cam: [{ pos: [0, 1.6, 4.4], target: [0, 1.1, 0.2], fov: 42 }, { pos: [0, 1.55, 4.1], target: [0, 1.1, 0.2], fov: 42 }],
    actors: (c) => [toon(marco, -1.1, 0.4, { mood: "sad", mouth: "frown", look: [0.8, 0] }, { frame: T(c), seed: 2400 }), toon(rustichello, 1.1, 0.4, { mood: "happy", mouth: "smile", lProp: "book", lArm: A([40, 100]), look: [-0.8, 0] }, { frame: T(c), seed: 2401, flip: true })],
    labels: (c) => [L("rustichello, romance writer", cue("Rustichello", c.start - 1), 90, 170, { size: 58 })],
  },
  // "Marco talked, Rustichello wrote, and the result became the medieval world's biggest bestseller— though half of Europe thought Marco was blatantly making things up."
  {
    at: "Marco talked",
    set: () => <Cell />,
    sky: "interior",
    range: "none",
    lights: () => <pointLight position={[1.6, 3, -1.6]} color="#fff4d8" intensity={22} distance={12} />,
    blur: 4,
    cam: [{ pos: [0, 1.6, 4.4], target: [0, 1.1, 0.2], fov: 42 }, { pos: [0, 1.55, 4.2], target: [0, 1.1, 0.2], fov: 42 }],
    over: (c) => <Book k={c.t - cue("biggest bestseller", c.start - 1) + 0.6} />,
    labels: (c) => [L("a medieval bestseller", cue("biggest bestseller", c.start - 1), 90, 170, { size: 60 }), L("“he's making it up!”", cue("making things up", c.start - 1), 90, 980, { size: 58 })],
  },
  ...prisonSkit(),
  // "Of course, the 'burning black rocks' were coal, and the paper money was a hundred percent real."
  {
    at: "Of course the",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "steppe",
    blur: 8,
    cam: [orbit([0, 1.4, 3], 7, 0, 3, 38), orbit([0, 1.4, 3], 7, 0, 3, 38)],
    over: (c) => (
      <g>
        <Coal x={560} y={600} k={c.lt} t={c.t} />
        <Banknote x={1360} y={540} k={c.t - cue("paper money", c.start - 1) + 0.3} s={0.8} />
      </g>
    ),
    labels: (c) => [L("coal ✓", cue("were coal", c.start - 1), 420, 900, { size: 66 }), L("paper money ✓", cue("hundred percent real", c.start - 1), 1180, 980, { size: 62 })],
  },
  // "On his deathbed, friends begged Marco to confess his book was fiction so he could save his soul. His reported reply: 'I have not told half of what I saw.'"
  {
    at: "On his deathbed",
    set: () => <Cell />,
    sky: "interior",
    range: "none",
    lights: () => <pointLight position={[0, 3, 1]} color="#ffd8a0" intensity={22} distance={12} />,
    cam: [{ pos: [0, 2.2, 4.4], target: [-0.6, 0.8, -0.6], fov: 42 }, { pos: [0, 2.15, 4.1], target: [-0.6, 0.8, -0.6], fov: 42 }],
    actors: (c) => [corpse(marcoOld, -2.2, -1.4, { frame: T(c), seed: 2410, y: 0.62 }), ...[0, 1].map((i) => toon(friend(i), 0.2 + i * 1.4, 0.2, { mood: "worried", mouth: "o", lArm: A([60, 120]), rArm: A([60, 120]), look: [-0.8, 0.3] }, { frame: T(c), seed: 2411 + i, flip: true }))],
    labels: (c) => [L("“confess it was fiction!”", cue("confess his book", c.start - 1), 90, 170, { size: 58 }), L("“i have not told half of what i saw.”", cue("I have not told", c.start - 1), 90, 980, { size: 54 })],
  },
  // "Yet even the mighty Kublai Khan finally slammed into an enemy Mongol cavalry couldn't conquer: the ocean."
  {
    at: "Yet even the mighty",
    set: () => <Beach />,
    sky: "day",
    range: "sea",
    cam: [orbit([0, 1.6, 2], 10, 0, 4, 40), orbit([0, 1.6, 2], 9, 0, 4, 40)],
    actors: (c) => [0, 1, 2].map((i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i], -3 + i * 3, 0 + (i % 2) * 0.8, { frame: T(c), headDown: 10, rider: { l: clanRider(i, i + 190), a: { mood: "worried", mouth: "flat", look: [0, -0.4] } } })),
    labels: (c) => [L("an enemy cavalry can't beat:", c.start + 0.2, 90, 170, { size: 56 }), L("the ocean", cue("the ocean", c.start - 1), 90, 280, { size: 80 })],
  },
  // "Flushed with success, Kublai demanded Japan bow down. Japan refused."
  {
    at: "Flushed with success",
    set: () => <Beach />,
    sky: "day",
    range: "sea",
    cam: [orbit([0, 1.5, 3.6], 6.4, 0, 3, 38), orbit([0, 1.5, 3.6], 5.8, 0, 3, 38)],
    actors: (c) => [toon(kublaiEmperor, -1.4, 3.6, { mood: "smug", mouth: "smirk", rProp: "scroll", rArm: A([80, 40]), look: [0.8, 0] }, { frame: T(c), seed: 2200 }), toon(samurai(0), 1.4, 3.6, { mood: c.t > cue("Japan refused", c.start - 1) ? "angry" : "neutral", mouth: c.t > cue("Japan refused", c.start - 1) ? "grit" : "flat", rProp: "sword", rArm: A([40, 30]), look: [-0.8, 0] }, { frame: T(c), seed: 2420, flip: true })],
    labels: (c) => [L("“bow down”", cue("bow down", c.start - 1), 90, 170, { size: 66 }), L("japan: no.", cue("Japan refused", c.start - 1), 1300, 170, { size: 70 })],
  },
  // "So in 1274, Kublai launched a massive invasion fleet across the Tsushima Strait."
  {
    at: "So in1274",
    set: (c) => <Armada t={c.t} />,
    sky: "day",
    range: "sea",
    cam: [{ pos: [0, 16, 22], target: [0, 0, -14], fov: 46 }, { pos: [4, 15, 20], target: [0, 0, -14], fov: 46 }],
    labels: (c) => [L("1274: the first invasion", c.start + 0.1, 90, 170, { size: 62 }), L("across the tsushima strait", cue("Tsushima Strait", c.start - 1), 90, 280, { size: 54 })],
  },
  // "The samurai fought fiercely on the beaches, and then a ferocious storm battered the Mongol fleet, forcing a retreat."
  {
    at: "The samurai fought",
    set: () => <Beach />,
    sky: "day",
    range: "sea",
    cam: [orbit([0, 1.4, 3], 9, 0, 5, 40), orbit([0, 1.4, 3], 8.2, 0, 5, 40)],
    actors: (c) => [...[0, 1].map((i) => toon(samurai(i), 0.8 + i * 1.6, 3 + (i % 2) * 0.4, { mood: "angry", mouth: "shout", rProp: "sword", rArm: A([140 - Math.abs(Math.sin(c.t * 7 + i)) * 60, 20]), look: [-0.8, 0] }, { frame: T(c), seed: 2420 + i, flip: true })), ...[0, 1].map((i) => toon(clanRider(i, i + 194), -2.6 + i * 1.4, 3 + (i % 2) * 0.4, { mood: "angry", mouth: "grit", rProp: "spear", rArm: A([60, 30]), look: [0.8, 0] }, { frame: T(c), seed: 2425 + i }))],
    labels: (c) => [L("samurai on the beaches", c.start + 0.2, 90, 170, { size: 60 })],
  },
  {
    at: "and then a ferocious",
    set: (c) => <Armada t={c.t} storm={1} />,
    sky: "dusk",
    range: "sea",
    cam: [{ pos: [0, 12, 18], target: [0, 0, -14], fov: 46 }, { pos: [2, 11, 16], target: [0, 0, -14], fov: 46 }],
    over: (c) => <Rain t={c.t} />,
    labels: (c) => [L("a storm → retreat", c.start + 0.2, 90, 170, { size: 64 })],
  },
  // "In 1281, Kublai doubled down— sending one of the largest naval armadas in world history, over four thousand ships carrying roughly 140,000 Chinese, Korean, and Mongol troops."
  {
    at: "In1281",
    set: (c) => <Armada t={c.t} />,
    sky: "day",
    range: "sea",
    cam: [{ pos: [0, 24, 26], target: [0, 0, -16], fov: 50 }, { pos: [6, 22, 24], target: [0, 0, -16], fov: 50 }],
    labels: (c) => [L("1281: doubling down", c.start + 0.1, 90, 170, { size: 62 }), L("4,000+ ships", cue("four thousand ships", c.start - 1), 90, 280, { size: 62 }), L("~140,000 troops", cue("140,000", c.start - 1), 90, 380, { size: 58 })],
  },
  // "For weeks, Japanese coastal walls held them off."
  {
    at: "For weeks Japanese",
    set: () => <Beach wall />,
    sky: "day",
    range: "sea",
    cam: [orbit([0, 1.8, 0], 11, 0, 5, 42), orbit([0, 1.8, 0], 10, 0, 5, 42)],
    actors: (c) => [0, 1, 2].map((i) => toon(samurai(i), -3 + i * 3, -2, { mood: "angry", mouth: "grit", lProp: "bow", lArm: A([90, 0]), rArm: A([85, 130]), look: [0, -0.3] }, { y: 2.0, frame: T(c), seed: 2420 + i })),
    labels: (c) => [L("the coastal walls hold", c.start + 0.2, 90, 170, { size: 62 })],
  },
  // "Then, in August, a colossal typhoon slammed directly into the crowded bay. Thousands of ships smashed together and sank. Tens of thousands drowned."
  {
    at: "Then in August",
    set: (c) => <Armada t={c.t} storm={1} />,
    sky: "dusk",
    range: "sea",
    cam: [{ pos: [0, 10, 16], target: [0, 0, -12], fov: 46 }, { pos: [-2, 9, 14], target: [0, 0, -12], fov: 46 }],
    over: (c) => (
      <g>
        <Rain t={c.t} n={140} />
        <Wind t={c.t} />
      </g>
    ),
    labels: (c) => [L("august: a typhoon", c.start + 0.2, 90, 170, { size: 66 })],
  },
  {
    at: "Thousands of ships",
    set: (c) => <Armada t={c.t} storm={1.6} />,
    sky: "dusk",
    range: "sea",
    cam: [{ pos: [0, 6, 6], target: [0, 0, -8], fov: 46 }, { pos: [0, 5.6, 5], target: [0, 0, -8], fov: 46 }],
    actors: (c) => [0, 1, 2].map((i) => corpse(clanRider(i, i + 196), -3 + i * 3, -1 + i * 0.4, { frame: T(c), seed: 2430 + i, y: 0.05, k: i % 2 ? -1 : 1 })),
    over: (c) => <Rain t={c.t} n={120} />,
    labels: (c) => [L("ships smash and sink", c.start + 0.2, 90, 170, { size: 62 }), L("tens of thousands drowned", cue("Tens of thousands drowned", c.start - 1), 90, 280, { size: 58 })],
  },
  // "The grateful Japanese named the storm Kamikaze— the Divine Wind— convinced the gods themselves had blown the invaders away."
  {
    at: "The grateful Japanese",
    set: () => <Beach />,
    sky: "day",
    range: "sea",
    cam: [orbit([0, 1.5, 3], 8, 0, 4, 40), orbit([0, 1.5, 3], 7.4, 0, 4, 40)],
    actors: (c) => [0, 1, 2].map((i) => toon(samurai(i), -2 + i * 2, 3, { mood: "happy", mouth: "smile", lArm: A([40, 120]), rArm: A([40, 120]), look: [0, -0.6] }, { frame: T(c), seed: 2420 + i })),
    over: (c) => <Wind t={c.t} x0={700} y0={150} gap={75} />,
    labels: (c) => [L("kamikaze", cue("Kamikaze", c.start - 1), 90, 170, { size: 84 }), L("= “divine wind”", cue("Divine Wind", c.start - 1), 90, 290, { size: 62 })],
  },
  // "Six hundred and sixty years later, during World War Two, Japan revived that exact word for its suicide pilots."
  {
    at: "Six hundred and sixty",
    set: () => <Beach />,
    sky: "dusk",
    range: "sea",
    blur: 8,
    cam: [orbit([0, 3, -4], 14, 0, 4, 40), orbit([0, 3, -4], 13.6, 0, 4, 40)],
    over: (c) => (
      <g opacity={clamp01(c.lt * 2)} style={SH} transform={`translate(${700 + c.lt * 120} 420)`}>
        <path d="M -160 0 L 160 0 L 180 14 L -150 14 Z" fill="#5b5552" />
        <path d="M -20 -10 L 60 -110 L 90 -110 L 40 0 Z M -20 24 L 60 124 L 90 124 L 40 14 Z" fill="#6f6862" />
        <path d="M -150 0 L -190 -40 L -170 -40 L -130 0 Z" fill="#6f6862" />
      </g>
    ),
    labels: (c) => [L("660 years later: world war two", c.start + 0.2, 90, 170, { size: 56 }), L("the word returns", cue("revived that exact word", c.start - 1), 90, 980, { size: 62 })],
  },
];

export const PART23_END = cue("Here is a killer") - 0.3;
export const P23_MUSIC: [number, number, string][] = [
  [cue("Marco claimed") - 1, cue("Yet even the mighty"), "court"],
  [cue("Yet even the mighty"), cue("The grateful Japanese"), "war"],
  [cue("The grateful Japanese"), cue("Here is a killer") - 1, "dark"],
];
export const P23_SFX: [number, string, number, number?][] = [
  [cue("Years later after"), "sea-waves-synth.mp3", 0.12, 5],
  [cue("Marco talked") + 0.5, "pop-synth.mp3", 0.12],
  [cue("Wait till I tell") + 1.2, "fire-synth.mp3", 0.1, 3],
  [cue("So in1274"), "sea-waves-synth1.mp3", 0.12, 5],
  [cue("The samurai fought"), "sword-swish-synth.mp3", 0.14],
  [cue("and then a ferocious"), "wind-synth.mp3", 0.14, 5],
  [cue("Then in August"), "wind-synth1.mp3", 0.16, 6],
  [cue("Thousands of ships"), "splash.mp3", 0.16],
  [cue("The grateful Japanese"), "wind-synth2.mp3", 0.1, 4],
];


