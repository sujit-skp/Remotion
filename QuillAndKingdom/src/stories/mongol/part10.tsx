// 06 Mongol Empire — PART 10 ("Within months" → "West of Mongolia"): Chinese siege engines, human shields, the fall of
// Zhongdu (1215), Yelu Chucai and the abacus, raiders learning to rule, the Otrar messenger, back to the Shah's insult.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Ball, Box, Cyl, V3 } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, Projector, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, corpse, fire, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { CAST, clanRider, herder, townsman } from "./cast";
import { CityWall, CITY_WALL_TOP, GerInside, Globe, Palace, Steppe, faceLon } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const genghis: Look = { ...CAST.temujinYoung, beard: "goatee", hatColor: "#c8302c", hatTrim: "#f2c14e", coat: "#2f5fa8", coat2: "#264d8a", trim: "#f2c14e", sash: "#f2c14e" };
const yelu: Look = { skin: "#e8bf98", hair: "#1f1a17", hairStyle: "bun", hat: "jin", garment: "robe", coat: "#f4efe3", coat2: "#e2dccd", trim: "#2f5fa8", sash: "#2f5fa8", beard: "long", moustache: "thin", legs: "#3a3a4a" };
const expert: Look = { skin: "#e8bf98", hair: "#1f1a17", hairStyle: "bun", hat: "jin", garment: "robe", coat: "#2f5fa8", trim: "#f4efe3", sash: "#f4efe3", beard: "goatee", legs: "#3a3a4a" };
const jinDefender = (i: number): Look => ({ skin: ["#e8bf98", "#e0b088"][i % 2], hair: "#1f1a17", hairStyle: "short", hat: "helm", hatColor: "#2f7d6a", hatTrim: "#f2c14e", garment: "tunic", coat: "#2fa4b5", armour: "lamellar", armourColor: "#c99a2e", sash: "#f2c14e", legs: "#3a3a4a" });
const villager = (i: number): Look => ({ ...herder(60 + i), hat: i % 2 ? "wrap" : "none", hatColor: "#c9a37a", garment: "rags", coat: ["#9a8a6a", "#8a7a5a", "#a8946a"][i % 3], sash: "#5b4a3e", hairStyle: i % 3 === 2 ? "long" : "bun" });
const general = (i: number): Look => ({ ...clanRider(i, i + 4), armour: "lamellar", plume: "#c8302c", moustache: "mongol", beard: i % 2 ? "short" : undefined });
const messenger: Look = { ...herder(3), coat: "#c9a37a", sash: "#c8302c", hat: "fur", hatColor: "#8a6a4a" };

// ---------- siege engines ----------
const WOOD = "#8a5a33";
export const Trebuchet: React.FC<{ p: V3; a: number; face?: number }> = ({ p, a, face = 0 }) => (
  <group position={p} rotation={[0, face, 0]}>
    <Box p={[0, 0.13, 0]} s={[1.8, 0.3, 3.2]} c="#6b4429" />
    {[-0.6, 0.6].map((x) => (
      <Box key={x} p={[x, 1.7, 0]} s={[0.22, 3.2, 0.22]} c={WOOD} />
    ))}
    <group position={[0, 3.1, 0]} rotation={[a, 0, 0]}>
      <Cyl p={[0, 0, 1.4]} rt={0.09} rb={0.12} h={5.2} seg={6} c="#7a5233" r={[Math.PI / 2, 0, 0]} />
      <Box p={[0, -0.45, -1.0]} s={[0.9, 0.9, 0.9]} c="#5b5552" />
    </group>
    <Cyl p={[0, 3.1, 0]} rt={0.1} rb={0.1} h={1.5} seg={6} c="#3a3330" r={[0, 0, Math.PI / 2]} />
  </group>
);
const SiegeTower: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 3, 0]} s={[2.4, 6, 2.4]} c="#9a6a3c" />
    <Box p={[0, 6.1, 0]} s={[2.7, 0.3, 2.7]} c="#7a5233" />
    {[1.5, 3, 4.5].map((y) => (
      <Box key={y} p={[0, y, 1.23]} s={[2.5, 0.16, 0.1]} c="#6b4429" />
    ))}
    {[-1, 1].map((sx) => [-0.8, 0.8].map((z) => <Cyl key={`${sx}${z}`} p={[sx * 1.3, 0.5, z]} rt={0.5} rb={0.5} h={0.2} seg={10} c="#5b3a24" r={[0, 0, Math.PI / 2]} />))}
  </group>
);
const Ram: React.FC<{ p: V3; k: number }> = ({ p, k }) => (
  <group position={p}>
    {[-1, 1].map((s) => (
      <Box key={s} p={[s * 0.45, 1.55, 0]} s={[1.1, 0.12, 3.4]} c="#7a5233" r={[0, 0, s * -0.55]} />
    ))}
    <Cyl p={[0, 0.95, -0.3 - Math.abs(Math.sin(k * Math.PI * 3)) * 0.6]} rt={0.22} rb={0.22} h={3.8} seg={8} c="#6b4a2e" r={[Math.PI / 2, 0, 0]} />
    {[-1, 1].map((sx) => [-1.1, 1.1].map((z) => <Cyl key={`${sx}${z}`} p={[sx * 0.8, 0.4, z]} rt={0.4} rb={0.4} h={0.16} seg={10} c="#5b3a24" r={[0, 0, Math.PI / 2]} />))}
  </group>
);
const Ladder: React.FC<{ x: number }> = ({ x }) => (
  <group position={[x, 0, -4.4]} rotation={[-0.2, 0, 0]}>
    {[-0.35, 0.35].map((dx) => (
      <Box key={dx} p={[dx, 6.2, 0]} s={[0.1, 12.6, 0.1]} c="#7a5233" />
    ))}
    {Array.from({ length: 17 }).map((_, i) => (
      <Box key={i} p={[0, 0.6 + i * 0.72, 0]} s={[0.62, 0.06, 0.06]} c="#8a6a44" />
    ))}
  </group>
);
export const SkullPile: React.FC<{ p: V3; n?: number }> = ({ p, n = 4 }) => (
  <group position={p}>
    {Array.from({ length: n }).flatMap((_, row) =>
      Array.from({ length: (n - row) * (n - row) }).map((__, i) => {
        const side = n - row;
        const x = (i % side) - (side - 1) / 2;
        const z = Math.floor(i / side) - (side - 1) / 2;
        return <Ball key={`${row}-${i}`} p={[x * 0.38, 0.2 + row * 0.32, z * 0.38]} rad={0.2} c={(i + row) % 3 ? "#f4f0e6" : "#e6dfcf"} />;
      }),
    )}
  </group>
);

// ---------- overlays ----------
// a stone / oil pot / bomb lobbed from a screen point to another (k 0..1)
const Lob: React.FC<{ from: { x: number; y: number }; to: { x: number; y: number }; k: number; kind: "stone" | "oil" | "bomb" }> = ({ from, to, k, kind }) => {
  if (k <= 0) return null;
  if (k >= 1) {
    const b = clamp01((k - 1) * 2);
    if (b >= 1) return null;
    return (
      <g transform={`translate(${to.x} ${to.y}) scale(${0.4 + b * 1.4})`} opacity={1 - b}>
        <circle r={90} fill={kind === "stone" ? "#c9b48e" : "#ffb020"} />
        <circle r={55} fill={kind === "stone" ? "#e6dcc6" : "#fff0a0"} />
      </g>
    );
  }
  const x = from.x + (to.x - from.x) * k;
  const y = from.y + (to.y - from.y) * k - Math.sin(k * Math.PI) * 260;
  return (
    <g transform={`translate(${x} ${y})`} style={SH}>
      {kind === "stone" && <circle r={22} fill="#8d9196" stroke="#5f6366" strokeWidth={4} />}
      {kind === "oil" && (
        <g>
          <circle r={20} fill="#7a5233" />
          <path d="M -14 -14 Q 0 -60 14 -14 Z" fill="#ffb020" />
        </g>
      )}
      {kind === "bomb" && (
        <g>
          <circle r={20} fill="#2b2b33" />
          <circle cx={14} cy={-18} r={7} fill="#ffcf3a" />
        </g>
      )}
    </g>
  );
};

const Abacus: React.FC<{ k: number; t: number }> = ({ k, t }) => (
  <g transform={`translate(1430 520) scale(${0.6 + 0.4 * clamp01(k * 3)})`} opacity={clamp01(k * 3)} style={SH}>
    <rect x={-300} y={-200} width={600} height={400} rx={18} fill="#7a5233" />
    <rect x={-270} y={-170} width={540} height={340} fill="#f7e8c6" />
    <line x1={-270} y1={-80} x2={270} y2={-80} stroke="#7a5233" strokeWidth={12} />
    {Array.from({ length: 7 }).map((_, col) => (
      <g key={col}>
        <line x1={-210 + col * 70} y1={-170} x2={-210 + col * 70} y2={170} stroke="#5b3a24" strokeWidth={5} />
        {Array.from({ length: 4 }).map((__, b) => {
          const up = (Math.floor(t * 3 + col * 1.7) % 5) > b ? -40 : 0;
          return <ellipse key={b} cx={-210 + col * 70} cy={20 + b * 36 + up} rx={28} ry={15} fill={["#c8302c", "#2f5fa8", "#3e8c5a"][col % 3]} />;
        })}
        <ellipse cx={-210 + col * 70} cy={-125} rx={28} ry={15} fill="#e8a23a" />
      </g>
    ))}
  </g>
);

const Ledger: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => (
  <g style={SH}>
    <g opacity={clamp01((t - a) * 4)} transform="translate(140 180)">
      <rect width={760} height={190} rx={26} fill="#5b5552" />
      <text x={380} y={86} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={58} fill="#fff">
        dead farmers
      </text>
      <text x={380} y={160} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={58} fill="#ffd9c0">
        = 0 taxes
      </text>
    </g>
    <g opacity={clamp01((t - b) * 4)} transform="translate(1020 180)">
      <rect width={760} height={190} rx={26} fill="#3e8c5a" />
      <text x={380} y={86} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={58} fill="#fff">
        living farmers
      </text>
      <text x={380} y={160} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={58} fill="#e6f5e8">
        = taxes forever
      </text>
    </g>
  </g>
);

const Goods: React.FC<{ t: number; at: number[] }> = ({ t, at }) => (
  <g style={SH}>
    {(
      [
        ["silver", "#d8dde3"],
        ["silk", "#e0453a"],
        ["grain", "#e8c24a"],
      ] as const
    ).map(([n, col], i) => (
      <g key={n} opacity={clamp01((t - at[i]) * 4)} transform={`translate(${200 + i * 330} 930)`}>
        <circle r={60} fill={col} stroke="#2b211b" strokeWidth={5} />
        <text y={110} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={46} fill="#fff">
          {n}
        </text>
      </g>
    ))}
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
const TREBS: V3[] = [[-9, 0, 9], [-3, 0, 10], [3, 0, 10], [9, 0, 9]];
const siegeSet = (c: ShotCtx) => (
  <group>
    <CityWall />
    {TREBS.map((p, i) => (
      <Trebuchet key={i} p={p} a={-0.9 + 1.9 * clamp01(((c.t * 0.55 + i * 0.27) % 1) * 3)} face={Math.PI} />
    ))}
  </group>
);
const lobs = (c: ShotCtx, project: Projector, kind: "stone" | "oil" | "bomb") =>
  TREBS.map((p, i) => {
    const ph = (c.t * 0.55 + i * 0.27) % 1;
    return <Lob key={i} kind={kind} from={project([p[0], 6, p[2] - 2])} to={project([p[0] * 0.8 + 1, 9 + (i % 2) * 2, -5.4])} k={(ph - 0.25) * 1.6} />;
  });

export const SHOTS_P10: ShotDef[] = [
  // "Within months, the nomads who couldn't build a mud dam were rolling up to Chinese fortresses with battery after battery of catapults,"
  {
    at: "Within months",
    set: siegeSet,
    sky: "day",
    range: "desert",
    cam: [{ pos: [0, 10, 30], target: [0, 4, 0], fov: 46 }, { pos: [2, 9, 27], target: [0, 4, 0], fov: 46 }],
    actors: (c) => [0, 1, 2].map((i) => toon(clanRider(i, i + 3), -5 + i * 5, 12.5, { mood: "happy", mouth: "grin", lArm: A([120, 30]) }, { frame: T(c), seed: 1000 + i })),
    over: (c, project) => <g>{lobs(c, project, "stone")}</g>,
    labels: (c) => [L("catapults", cue("catapults", c.start - 1), 90, 170, { size: 72 })],
  },
  // "battering rams, flaming oil, and primitive gunpowder bombs—"
  {
    at: "battering rams flaming",
    set: (c) => (
      <group>
        <CityWall />
        <Ram p={[0, 0, -3.2]} k={c.lt} />
      </group>
    ),
    sky: "day",
    range: "desert",
    cam: [orbit([0, 2, -2], 11, 25, 6, 42), orbit([0, 2, -2], 10, 20, 6, 42)],
    actors: (c) => [0, 1].map((i) => toon(clanRider(0, i + 6), -1.3 + i * 2.6, -0.6, { mood: "angry", mouth: "grit", lArm: A([60, 90]), rArm: A([60, 90]) }, { frame: T(c), seed: 1010 + i })),
    labels: (c) => [L("battering rams", c.start + 0.1, 90, 170, { size: 66 })],
  },
  {
    at: "flaming oil and",
    set: siegeSet,
    sky: "day",
    range: "desert",
    cam: [{ pos: [-6, 6, 22], target: [0, 6, -4], fov: 44 }, { pos: [-4, 6, 20], target: [0, 6, -4], fov: 44 }],
    over: (c, project) => <g>{lobs(c, project, c.t > cue("gunpowder bombs", c.start - 1) ? "bomb" : "oil")}</g>,
    actors: (c) => [fire([-4, CITY_WALL_TOP + 0.4, -5.4], c.t, 1.4, 1), fire([6, CITY_WALL_TOP + 0.4, -5.4], c.t, 1.2, 2), smoke([1, CITY_WALL_TOP + 2, -5.6], c.t, 3, 2.4, "#4a4440", 0.5)],
    labels: (c) => [L("flaming oil", c.start + 0.1, 90, 170, { size: 66 }), L("gunpowder bombs", cue("gunpowder bombs", c.start - 1), 90, 280, { size: 66 })],
  },
  // "designed and fired by Chinese experts."
  {
    at: "designed and fired",
    set: siegeSet,
    sky: "day",
    range: "desert",
    cam: [orbit([-3, 1.6, 12.4], 5.5, 15, 4, 40), orbit([-3, 1.6, 12.4], 5.0, 10, 4, 40)],
    actors: (c) => [toon(expert, -3.6, 12.4, { mood: "smug", mouth: "smile", lProp: "scroll", lArm: A([40, 90]), rArm: A([110, 10]), look: [0.2, -0.6] }, { frame: T(c), seed: 1020 })],
    labels: (c) => [L("chinese experts", cue("Chinese experts", c.start - 1), 1200, 170, { size: 66 })],
  },
  // "They also pioneered horrifying psychological siege tactics: rounding up captured villagers ..."
  {
    at: "They also pioneered",
    set: () => (
      <group>
        <CityWall />
        <SiegeTower p={[1.5, 0, 3]} />
      </group>
    ),
    sky: "day",
    range: "desert",
    cam: [orbit([0, 3.0, 3], 14, 30, 5, 44), orbit([0, 3.0, 3], 13, 25, 5, 44)],
    actors: (c) => [
      ...[0, 1, 2, 3].map((i) => toon(villager(i), -2 + i * 1.3, 1.0 - c.lt * 0.25, { walk: c.t * 4 + i, mood: "scared", mouth: "o", sweat: true }, { frame: T(c), seed: 1030 + i })),
      ...[0, 1].map((i) => toon(clanRider(0, i + 8), -1 + i * 3.2, 5.6, { mood: "angry", mouth: "flat", rProp: "spear", rArm: A([60, 40]) }, { frame: T(c), seed: 1040 + i })),
    ],
    labels: (c) => [L("human shields", cue("human shields", c.start - 1), 90, 170, { size: 72 }), L("captured villagers in front", cue("captured villagers", c.start - 1), 90, 280, { size: 56 })],
  },
  // "forcing defenders on the walls to either shoot their own neighbors or hold their fire while the Mongols scaled the stone."
  {
    at: "forcing defenders",
    set: () => <CityWall />,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 13, -5.6], 9, 0, -9, 40), orbit([0, 13, -5.6], 8.4, 0, -9, 40)],
    actors: (c) => [0, 1, 2].map((i) => toon(jinDefender(i), -2.4 + i * 2.4, -5.6, { mood: i === 1 ? "sad" : "worried", mouth: "frown", rProp: "bow", rArm: A(i === 1 ? [20, 30] : [80, 10]), sweat: true, look: [0, 0.8] }, { y: CITY_WALL_TOP, frame: T(c), seed: 1050 + i })),
    labels: (c) => [L("shoot their own neighbors?", cue("shoot their own", c.start - 1), 90, 1000, { size: 60 })],
  },
  {
    at: "while the Mongols scaled",
    set: () => (
      <group>
        <CityWall />
        <Ladder x={-3} />
        <Ladder x={3.5} />
      </group>
    ),
    sky: "day",
    range: "desert",
    cam: [orbit([0, 5, -3], 15, 15, 4, 44), orbit([0, 5, -3], 14, 10, 4, 44)],
    actors: (c) => [-3, 3.5].flatMap((x, j) => [0, 1].map((i) => toon(clanRider(0, i + j * 2), x, -3.2 + (i + clamp01(c.lt / 3)) * 0.4, { mood: "angry", mouth: "grit", lArm: A([160, 20]), rArm: A([150, 20]) }, { y: 1.8 + i * 3.2 + c.lt * 1.0, frame: T(c), seed: 1060 + i + j * 2 }))),
    labels: (c) => [L("scaling the walls", c.start + 0.2, 90, 170, { size: 66 })],
  },
  // "By 1215, the Mongols starved out the Jin capital of Zhongdu— modern Beijing."
  {
    at: "By1215",
    set: () => <CityWall />,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 6, -4], 26, 0, 6, 44), orbit([0, 6, -4], 24, 0, 6, 44)],
    actors: (c) => [0, 1, 2, 3].map((i) => toon(jinDefender(i), -12 + i * 8, -5.6, { mood: "sad", mouth: "frown", sweat: true }, { y: CITY_WALL_TOP, frame: T(c), seed: 1070 + i })),
    labels: (c) => [L("1215", c.start + 0.1, 90, 900, { size: 110 }), L("zhongdu (beijing), starved out", cue("Zhongdu", c.start - 1), 90, 1010, { size: 58 })],
  },
  // "When the city finally collapsed, contemporary accounts say the fires burned for over a month."
  {
    at: "When the city finally",
    set: () => <CityWall burned open={1} />,
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 6, -4], 24, 10, 7, 44), orbit([0, 6, -4], 21, 6, 7, 44)],
    actors: (c) => [
      fire([-8, CITY_WALL_TOP + 0.5, -6], c.t, 2.4, 1),
      fire([8, CITY_WALL_TOP + 0.5, -6], c.t, 2.2, 2),
      fire([-8, 14, -16], c.t, 3, 3),
      fire([6, 13, -15], c.t, 2.8, 4),
      smoke([0, 18, -14], c.t, 5, 4, "#3f3a36", 0.6),
      smoke([-10, 16, -12], c.t, 6, 3.4, "#3f3a36", 0.55),
    ],
    labels: (c) => [L("fires for a month", cue("over a month", c.start - 1), 90, 170, { size: 70 }), L("(contemporary accounts)", cue("contemporary accounts", c.start - 1), 90, 280, { size: 50 })],
  },
  // "Ambassadors visiting months later saw ... tens of thousands of bodies and mountains of skulls outside the gates."
  {
    at: "Ambassadors visiting",
    set: () => (
      <group>
        <CityWall burned open={1} />
        <SkullPile p={[-3.6, 0, 0.6]} n={4} />
        <SkullPile p={[4.4, 0, 0.4]} n={4} />
      </group>
    ),
    sky: "dusk",
    range: "desert",
    cam: [orbit([1, 1.4, 3.4], 9, -10, 6, 42), orbit([1, 1.4, 3.4], 8.2, -6, 6, 42)],
    actors: (c) => [
      ...[0, 1, 2, 3].map((i) => corpse(jinDefender(i), -2.6 + i * 1.8, 2.2 + (i % 2) * 1.6, { frame: T(c), seed: 1080 + i, k: i % 2 ? -1 : 1, pool: i % 2 === 0 })),
      toon(townsman(1), 3.2, 5.6, { mood: "scared", mouth: "o", sweat: true, lArm: A([150, 150]), rArm: A([150, 150]), look: [-0.6, 0.2] }, { frame: T(c), seed: 1090, flip: true }),
    ],
    labels: (c) => [L("an ambassador, months later", c.start + 0.2, 90, 170, { size: 60 }), L("mountains of skulls", cue("mountains of skulls", c.start - 1), 90, 280, { size: 62 })],
  },
  // "Yet out of the smoking ruins of Beijing stepped a single captive who may have saved millions of lives."
  {
    at: "Yet out of the smoking",
    set: () => <CityWall burned open={1} />,
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 1.8, -3], 9, 0, 4, 40), orbit([0, 1.8, -3], 8, 0, 4, 40)],
    actors: (c) => [toon(yelu, 0, -5 + Math.min(1, c.lt / 2.5) * 2.4, { walk: c.lt < 2.5 ? c.t * 5 : undefined, mood: "neutral", mouth: "flat", look: [0, -0.2] }, { h: 2.0, frame: T(c), seed: 1100 }), smoke([-3, 2, -5], c.t, 7, 2.2, "#4a4440", 0.5), smoke([3.4, 2.4, -5.2], c.t, 8, 2.4, "#4a4440", 0.5)],
    labels: (c) => [L("one captive", c.start + 0.3, 90, 170, { size: 70 }), L("may have saved millions", cue("saved millions", c.start - 1), 90, 280, { size: 60 })],
  },
  // "His name was Yelu Chucai— a towering, six-foot-tall Khitan scholar with a beard reaching his waist and a voice like a bronze bell."
  {
    at: "His name was Yelu",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [orbit([0, 1.4, 0.5], 4.6, 0, 3, 38), orbit([0, 1.4, 0.5], 4.2, 0, 3, 38)],
    actors: (c) => [toon(yelu, 0, 0.5, { mood: "neutral", mouth: "smile", look: [0, -0.1] }, { h: 2.0, frame: T(c), seed: 1100 })],
    labels: (c) => [
      L("yelu chucai", cue("Yelu Chucai", c.start - 1), 90, 170, { size: 80 }),
      L("6 ft tall · khitan scholar", cue("six-foot-tall", c.start - 1), 90, 290, { size: 56 }),
      L("waist-long beard", cue("beard reaching", c.start - 1), 1240, 760, { size: 56 }),
      L("voice like a bronze bell", cue("bronze bell", c.start - 1), 1180, 880, { size: 54 }),
    ],
  },
  // "Impressed by his calm brilliance, Genghis made him a top advisor."
  {
    at: "Impressed by his",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0, 1.6, 4.4], target: [0, 1.2, 0.5], fov: 42 }, { pos: [0, 1.55, 4.0], target: [0, 1.2, 0.5], fov: 42 }],
    actors: (c) => [toon(genghis, -1.1, 0.5, { mood: "happy", mouth: "smile", rArm: A([70, 10]), look: [0.8, -0.2] }, { frame: T(c), seed: 81 }), toon(yelu, 1.0, 0.5, { mood: "neutral", mouth: "smile", look: [-0.8, 0] }, { h: 2.0, frame: T(c), seed: 1100, flip: true })],
    labels: (c) => [L("top advisor", cue("top advisor", c.start - 1), 90, 170, { size: 72 })],
  },
  // "Later, when hardline Mongol generals proposed a chilling plan— slaughter every single farmer in northern China and turn the entire country into empty pastureland ..."
  {
    at: "Later when hardline",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0.3, 1.7, 4.6], target: [0, 1.1, 0.4], fov: 44 }, { pos: [0.3, 1.65, 4.2], target: [0, 1.1, 0.4], fov: 44 }],
    actors: (c) => [0, 1, 2].map((i) => toon(general(i), -1.6 + i * 1.6, 0.4 + (i % 2) * 0.3, { mood: "sly", mouth: "grin", rProp: i === 1 ? "sword" : null, rArm: A([60, 40]), look: [0, -0.1] }, { frame: T(c), seed: 1110 + i, flip: i === 2 })),
    labels: (c) => [L("hardline generals", c.start + 0.3, 90, 170, { size: 66 })],
  },
  {
    at: "slaughter every single",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 1.2, 2], 12, 0, 6, 42), orbit([0, 1.2, 2], 11, 0, 6, 42)],
    actors: (c) => {
      const pasture = c.t > cue("empty pastureland", c.start - 1);
      return pasture
        ? [0, 1, 2, 3].map((i) => horse([HORSES.dun, HORSES.white, HORSES.bay, HORSES.grey][i], -4.5 + i * 3, 2 + (i % 2), { frame: T(c), headDown: 32, flip: i % 2 === 1 }))
        : [0, 1, 2].map((i) => toon(villager(i), -3 + i * 3, 2.4, { mood: "scared", mouth: "o", sweat: true, look: [0, -0.3] }, { frame: T(c), seed: 1120 + i }));
    },
    labels: (c) => [L("kill every farmer?", c.start + 0.2, 90, 170, { size: 66 }), L("→ pasture for horses", cue("empty pastureland", c.start - 1), 90, 280, { size: 60 })],
  },
  {
    at: "Yelu Chucai stepped",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    blur: 3,
    cam: [orbit([0.4, 1.75, 0.5], 3.3, -8, 2, 36), orbit([0.4, 1.75, 0.5], 3.0, -6, 2, 36)],
    actors: (c) => [toon(yelu, 0.4, 0.5, { mood: "neutral", mouth: "flat", rArm: A([90, 30]), look: [-0.4, 0] }, { h: 2.0, frame: T(c), seed: 1100 })],
    labels: (c) => [L("cold math", cue("cold math", c.start - 1), 1260, 200, { size: 80 })],
  },
  // "He didn't beg for mercy. He pulled out an abacus and showed the Khans how much silver, silk, and grain ..."
  {
    at: "He didn't beg",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [-0.8, 1.6, 4.2], target: [-1.0, 1.2, 0.5], fov: 42 }, { pos: [-0.8, 1.55, 3.9], target: [-1.0, 1.2, 0.5], fov: 42 }],
    actors: (c) => [toon(yelu, -1.6, 0.5, { mood: "neutral", mouth: "smile", rArm: A([90, 30]), look: [0.8, 0] }, { h: 2.0, frame: T(c), seed: 1100 })],
    over: (c) => (
      <g>
        <Abacus k={c.t - cue("an abacus", c.start - 1) + 0.2} t={c.t} />
        <Goods t={c.t} at={[cue("silver", c.start - 1), cue("silk", c.start - 1), cue("and grain", c.start - 1)]} />
      </g>
    ),
    labels: (c) => [L("no begging", c.start + 0.2, 90, 170, { size: 66 })],
  },
  // "'Dead farmers pay zero taxes,' he argued. 'Living ones fund your empire forever.'"
  {
    at: "Dead farmers",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.3, 3], 9, 0, 5, 40), orbit([0, 1.3, 3], 8.4, 0, 5, 40)],
    actors: (c) => [
      corpse(villager(0), -3.0, 3.6, { frame: T(c), seed: 1130 }),
      ...[1, 2].map((i) => toon(villager(i), 1.8 + (i - 1) * 1.6, 3.4, { mood: "happy", mouth: "smile", rProp: "coin", rArm: A([60, 60]) }, { frame: T(c), seed: 1130 + i })),
    ],
    over: (c) => <Ledger t={c.t} a={c.start + 0.1} b={cue("Living ones", c.start - 1)} />,
  },
  // "The Mongols listened. For the first time, raiders began learning how to become rulers."
  {
    at: "The Mongols listened",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    blur: 3,
    cam: [orbit([0, 1.55, 0.5], 2.9, 0, 2, 34), orbit([0, 1.55, 0.5], 2.6, 0, 2, 34)],
    actors: (c) => [toon(genghis, 0, 0.5, { mood: "neutral", mouth: "flat", tilt: Math.sin(c.lt * 6) * 6, look: [0.2, 0.2] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("they listened", c.start + 0.2, 1220, 170, { size: 70 })],
  },
  {
    at: "For the first time raiders",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0, 1.6, 4.2], target: [0, 1.1, 0.5], fov: 42 }, { pos: [0, 1.55, 3.9], target: [0, 1.1, 0.5], fov: 42 }],
    actors: (c) => [toon(general(1), -1.0, 0.5, { mood: "happy", mouth: "smile", lProp: "book", lArm: A([40, 100]), look: [0.4, 0.4] }, { frame: T(c), seed: 1111 }), toon(yelu, 1.0, 0.5, { mood: "happy", mouth: "smile", rArm: A([80, 40]), look: [-0.6, 0.2] }, { h: 2.0, frame: T(c), seed: 1100, flip: true })],
    labels: (c) => [L("raiders → rulers", cue("become rulers", c.start - 1), 90, 170, { size: 72 })],
  },
  // "Northern China was crumbling. Victory looked total."
  {
    at: "Northern China was",
    set: () => <CityWall burned flags />,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 5, -4], 24, -10, 5, 44), orbit([0, 5, -4], 22, -6, 5, 44)],
    actors: (c) => [fire([-12, CITY_WALL_TOP + 0.5, -6], c.t, 1.6, 1), smoke([-12, CITY_WALL_TOP + 2, -6], c.t, 2, 2, "#4a4440", 0.5), ...[0, 1, 2].map((i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i], -3 + i * 3, 2.6, { frame: T(c), rider: { l: i === 1 ? genghis : clanRider(0, i), a: { mood: "happy", mouth: "grin", rProp: "banner", rArm: A([12, 40]) } } }))],
    labels: (c) => [L("victory looked total", cue("Victory looked", c.start - 1), 90, 170, { size: 66 })],
  },
  // "And right at that exact moment— in 1218— a dust-covered messenger galloped into camp from four thousand kilometers to the west."
  {
    at: "And right at that exact",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [8 - c.lt * 3, 2, 12], target: [6 - c.lt * 3, 1.3, 2], fov: 42 }),
    actors: (c) => [horse(HORSES.dun, 12 - c.lt * 3.6, 4.6, { gait: "gallop", phase: c.t * 12, frame: T(c), flip: true, rider: { l: messenger, a: { mood: "worried", mouth: "shout", sweat: true, lArm: A([120, 30]) } } }), smoke([13.4 - c.lt * 3.6, 0.6, 4.8], c.t, 9, 1.6, "#c9a37a", 0.55)],
    labels: (c) => [L("1218", cue("in1218", c.start - 1), 90, 170, { size: 110 }), L("from 4,000 km west", cue("four thousand", c.start - 1), 90, 290, { size: 60 })],
  },
  // "He brought news of a massacre at a border town called Otrar."
  {
    at: "He brought news",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 6.5, 0, 4, 38), orbit([0, 1.4, 3.6], 5.8, 0, 4, 38)],
    actors: (c) => [toon(genghis, -1.2, 3.6, { mood: c.lt > 1.2 ? "angry" : "surprised", mouth: c.lt > 1.2 ? "grit" : "o", look: [0.8, 0.3] }, { frame: T(c), seed: 81 }), toon(messenger, 1.1, 3.8, { seated: true, mood: "sad", mouth: "frown", rArm: A([80, 20]), look: [-0.8, -0.3] }, { frame: T(c), seed: 1140, flip: true })],
    labels: (c) => [L("massacre at otrar", cue("Otrar", c.start - 1), 90, 170, { size: 72 })],
  },
  // "And the Mongol storm was about to pivot straight into the heart of the Islamic world."
  {
    at: "And the Mongol storm",
    set: (c) => <Globe spin={faceLon(105 - c.k * 45)} empire={0.4} />,
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 3, 19], target: [0, 2.6, 0], fov: 34 }, { pos: [0, 3, 17.5], target: [0, 2.6, 0], fov: 34 }],
    labels: (c) => [L("← the islamic world", cue("Islamic world", c.start - 1), 90, 980, { size: 64 })],
  },
  // "Remember the insult from the very start of this video? Here is how it happened."
  {
    at: "Remember the insult",
    set: () => <Palace />,
    sky: "desert",
    range: "desert",
    tint: "rgba(240,200,140,0.14)",
    cam: [orbit([0, 2.25, -6], 2.4, -6, 2, 32), orbit([0, 2.25, -6], 2.1, -3, 2, 32)],
    actors: (c) => [toon(CAST.shah, 0, -6.0, { mood: "smug", mouth: "smirk", tilt: Math.sin(c.lt * 9) * 6, look: [-0.4, 0] }, { y: 0.8, frame: T(c), seed: 1 })],
    labels: (c) => [L("remember him?", c.start + 0.2, 90, 170, { size: 72 })],
  },
];

export const PART10_END = cue("West of Mongolia") - 0.3;
export const P10_MUSIC: [number, number, string][] = [
  [cue("Within months") - 1, cue("Yet out of the smoking"), "war"],
  [cue("Yet out of the smoking"), cue("Northern China was"), "court"],
  [cue("Northern China was"), cue("Remember the insult"), "dark"],
  [cue("Remember the insult"), cue("West of Mongolia") - 1, "court"],
];
export const P10_SFX: [number, string, number, number?][] = [
  [cue("Within months") + 0.8, "whoosh-soft-synth.mp3", 0.14],
  [cue("battering rams flaming") + 0.3, "creak.mp3", 0.14],
  [cue("flaming oil and"), "fire-synth.mp3", 0.12, 5],
  [cue("while the Mongols scaled"), "sword-swish-synth.mp3", 0.14],
  [cue("When the city finally"), "fire-synth.mp3", 0.12, 6],
  [cue("Ambassadors visiting"), "wind-synth2.mp3", 0.12, 5],
  [cue("He didn't beg") + 1.2, "pop-synth.mp3", 0.14],
  [cue("And right at that exact"), "gallop-synth1.mp3", 0.16, 4],
  [cue("And the Mongol storm"), "whoosh-soft-synth2.mp3", 0.14],
];
