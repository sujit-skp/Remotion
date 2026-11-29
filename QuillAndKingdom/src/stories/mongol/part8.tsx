// 06 Mongol Empire — PART 8 ("To command armies" → "So they improvised"): the Yam relay network, the Paiza, the binary
// choice and math-based terror, survivors as messengers, China in 1209 (Song / Jin / Western Xia), Xia first, the walls.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, corpse, fire, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { CAST, clanRider, herder, townsman, townswoman } from "./cast";
import { CityWall, CITY_WALL_TOP, Ger, GerInside, OxCart, Palace, Steppe } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const genghis: Look = { ...CAST.temujinYoung, beard: "goatee", hatColor: "#c8302c", hatTrim: "#f2c14e", coat: "#2f5fa8", coat2: "#264d8a", trim: "#f2c14e", sash: "#f2c14e" };
const messenger: Look = { ...herder(3), coat: "#e8a23a", sash: "#c8302c", hat: "fur", hatColor: "#c8302c" };
const envoy: Look = { ...clanRider(0, 2), hat: "fur", hatColor: "#c8302c", armour: null };
const xia = (i: number): Look => ({ skin: ["#e0b088", "#d2986e"][i % 2], hair: "#1f1a17", hairStyle: "short", hat: "helm", hatColor: "#c99a2e", hatTrim: "#7a2f28", garment: "tunic", coat: "#d9542c", armour: "lamellar", armourColor: "#8a6a4a", sash: "#7a2f28", moustache: i % 2 ? "thin" : undefined, legs: "#3a2a20" });

// ---------- overlays ----------
const Paiza: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.6 + 0.4 * clamp01(k * 3))}) rotate(${Math.sin(k * 4) * 4})`} opacity={clamp01(k * 4)} style={SH}>
    <rect x={-80} y={-200} width={160} height={400} rx={70} fill="#f2c14e" stroke="#a87a1e" strokeWidth={10} />
    <circle cx={0} cy={-150} r={20} fill="#7a5a12" />
    <circle cx={0} cy={-60} r={52} fill="none" stroke="#a87a1e" strokeWidth={8} />
    <path d="M -24 -70 Q 0 -100 24 -70 M -20 -44 Q 0 -30 20 -44" stroke="#a87a1e" strokeWidth={7} fill="none" />
    {[30, 80, 130].map((yy) => (
      <path key={yy} d={`M -40 ${yy} q 20 -14 40 0 t 40 0`} stroke="#a87a1e" strokeWidth={8} fill="none" />
    ))}
  </g>
);

const Bell: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 25) * 25})`} style={SH}>
    <path d="M -16 0 Q -16 -28 0 -30 Q 16 -28 16 0 L 20 6 L -20 6 Z" fill="#f2c14e" stroke="#a87a1e" strokeWidth={3} />
    <circle cx={0} cy={10} r={5} fill="#a87a1e" />
  </g>
);

const Choice: React.FC<{ t: number; a: number; b: number }> = ({ t, a, b }) => (
  <g style={SH}>
    <g opacity={clamp01((t - a) * 4)} transform="translate(120 160)">
      <rect width={640} height={250} rx={26} fill="#3e8c5a" />
      <text x={320} y={110} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={70} fill="#fff">
        OPEN THE GATES
      </text>
      <text x={320} y={195} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={54} fill="#e6f5e8">
        → you live
      </text>
    </g>
    <g opacity={clamp01((t - b) * 4)} transform="translate(1160 160)">
      <rect width={640} height={250} rx={26} fill="#c8302c" />
      <text x={320} y={110} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={70} fill="#fff">
        FIGHT
      </text>
      <text x={320} y={195} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={54} fill="#fde3df">
        → wiped off the map
      </text>
    </g>
  </g>
);

const Speed: React.FC<{ k: number }> = ({ k }) => (
  <g style={SH} transform="translate(110 860)">
    <rect width={300 + 1300 * clamp01(k * 1.5)} height={110} rx={22} fill="#2f5fa8" />
    <text x={40} y={78} fontFamily={LABEL_FONT} fontWeight={800} fontSize={66} fill="#fff">
      300+ km in one day
    </text>
  </g>
);

const NoSiege: React.FC<{ t: number; at: number[] }> = ({ t, at }) => {
  const items = ["catapults", "battering rams", "siege towers"];
  return (
    <g style={SH}>
      {items.map((it, i) => {
        const k = clamp01((t - at[i]) * 3);
        return (
          <g key={it} transform={`translate(${200 + i * 560} 260)`} opacity={k}>
            <rect x={-20} y={-80} width={480} height={120} rx={24} fill="#fffaf0" />
            <text x={220} y={0} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={56} fill="#2a1d12">
              {it}
            </text>
            <line x1={0} y1={-20} x2={440 * clamp01((t - at[i] - 0.3) * 3)} y2={-20} stroke="#e0453a" strokeWidth={14} strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

// China in 1209 (schematic, approximate regions)
const REGIONS = {
  mongolia: { d: "M 260 110 L 1320 90 L 1320 230 L 880 300 L 830 410 L 560 350 L 300 330 Z", c: "#a9c66a", label: "mongols", lx: 640, ly: 220 },
  xia: { d: "M 300 340 L 560 360 L 830 420 L 870 520 L 730 580 L 560 520 L 380 450 Z", c: "#e8a23a", label: "western xia", lx: 590, ly: 470 },
  jin: { d: "M 880 310 L 1320 240 L 1580 270 L 1620 430 L 1420 530 L 1280 650 L 1010 670 L 870 520 L 840 420 Z", c: "#2fa4b5", label: "jin", lx: 1250, ly: 450 },
  song: { d: "M 730 600 L 1010 680 L 1280 660 L 1400 720 L 1340 910 L 1110 990 L 810 950 L 650 810 Z", c: "#e0453a", label: "song", lx: 1030, ly: 830 },
};
type RegionName = keyof typeof REGIONS;
export const ChinaMap: React.FC<{ show: RegionName[]; hi?: RegionName; t: number; pins?: boolean }> = ({ show, hi, t, pins }) => (
  <g>
    <rect width={1920} height={1080} fill="#bfe3f5" />
    <path d="M 0 0 L 1920 0 L 1920 1080 L 1500 1080 L 1430 760 L 1660 430 L 1700 0" fill="#d9cfb0" opacity={0} />
    <path d="M 200 60 L 1700 40 L 1760 300 L 1660 520 L 1460 760 L 1400 1000 L 700 1060 L 360 820 L 160 400 Z" fill="#efe3c2" stroke="#b8a47a" strokeWidth={6} />
    {(Object.keys(REGIONS) as RegionName[]).map((n) => {
      const r = REGIONS[n];
      const on = show.includes(n);
      const glow = hi === n ? 0.5 + 0.5 * Math.sin(t * 6) : 0;
      return (
        <g key={n} opacity={on ? 1 : 0.25}>
          <path d={r.d} fill={r.c} stroke="#fff" strokeWidth={6 + glow * 8} strokeLinejoin="round" />
          {on && (
            <text x={r.lx} y={r.ly} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={60} fill="#fff" stroke="#2b211b" strokeWidth={4} paintOrder="stroke">
              {r.label}
            </text>
          )}
        </g>
      );
    })}
    {pins && (
      <g>
        <circle cx={1200} cy={360} r={14} fill="#2b211b" />
        <text x={1225} y={350} fontFamily={LABEL_FONT} fontWeight={800} fontSize={40} fill="#2b211b">
          zhongdu (beijing)
        </text>
      </g>
    )}
    <text x={1880} y={1050} textAnchor="end" fontFamily={LABEL_FONT} fontWeight={800} fontSize={30} fill="#5b4a3e">
      regions approximate
    </text>
  </g>
);

// ---------- sets ----------
const openSteppe = () => <Steppe camp={false} />;
const gerLight = (c: { t: number }) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />;
// a Yam relay station: one ger, a hitch rail with fresh horses, a food cart
const station = () => (
  <group>
    <Steppe camp={false} />
    <Ger p={[-3.4, 0, -2.6]} face={0.3} />
    <OxCart p={[3.8, 0, -1.4]} face={-0.4} />
  </group>
);
const FALLEN = (frame: number) => [
  corpse(townsman(0), -1.2, 0.0, { frame, seed: 650, arrows: 2, pool: true }),
  corpse(townswoman(1), 2.6, -0.4, { frame, seed: 651, k: -1 }),
  corpse(townsman(2), -5.6, -3.4, { frame, seed: 652, k: -1, arrows: 1 }),
  corpse(townsman(3), 3.6, -4.6, { frame, seed: 653, pool: true }),
  corpse(townswoman(4), -7.0, -2.2, { frame, seed: 654, k: -1 }),
  corpse(townsman(5), 6.6, -0.6, { frame, seed: 655, k: -1, pool: true }),
];

export const SHOTS_P8: ShotDef[] = [
  // "To command armies thousands of kilometers apart, he built the Yam— the medieval internet."
  {
    at: "To command armies",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [{ pos: [0, 26, 34], target: [0, 0, -10], fov: 46 }, { pos: [4, 28, 30], target: [2, 0, -12], fov: 46 }],
    actors: (c) => [
      ...[0, 1, 2].map((i) => horse(HORSES.dun, -16 + i * 1.6, 0 + i, { frame: T(c), rider: { l: clanRider(0, i), a: { mood: "neutral", mouth: "flat", rProp: "banner", rArm: A([12, 40]) } } })),
      ...[0, 1, 2].map((i) => horse(HORSES.bay, 14 + i * 1.6, -18 + i, { frame: T(c), flip: true, rider: { l: clanRider(0, i + 3), a: { mood: "neutral", mouth: "flat", rProp: "banner", rArm: A([12, 40]) } } })),
    ],
    labels: (c) => [L("1,000s of km apart", cue("thousands of kilometers", c.start - 1), 90, 170, { size: 70 })],
  },
  {
    at: "he built the Yam",
    set: station,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 1], 11, 10, 6, 40), orbit([0, 1.4, 1], 10, 6, 6, 40)],
    actors: (c) => [
      ...[0, 1, 2].map((i) => horse([HORSES.dun, HORSES.white, HORSES.grey][i], -0.4 + i * 1.6, 1.2 + (i % 2) * 0.3, { frame: T(c), headDown: i === 1 ? 28 : 0 })),
      toon(clanRider(0, 4), -2.6, 1.6, { mood: "neutral", mouth: "flat", rProp: "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 700 }),
    ],
    labels: (c) => [L("the yam", cue("the Yam", c.start - 1), 90, 170, { size: 90 }), L("= the medieval internet", cue("medieval internet", c.start - 1), 90, 290, { size: 60 })],
  },
  // "A vast web of relay stations spaced a day's ride apart, stocked with fresh horses, food, and guards."
  {
    at: "A vast web",
    set: () => (
      <group>
        <Steppe camp={false} />
        {[-24, -8, 8, 24].map((x, i) => (
          <Ger key={i} p={[x, 0, -6 - i * 3]} r={1.8} face={0.2} />
        ))}
      </group>
    ),
    sky: "day",
    range: "steppe",
    cam: [{ pos: [0, 24, 22], target: [0, 0, -10], fov: 50 }, { pos: [0, 22, 20], target: [0, 0, -10], fov: 50 }],
    over: (c, project) => {
      const pts = [-24, -8, 8, 24].map((x, i) => project([x, 1, -6 - i * 3]));
      const k = clamp01(c.lt / 2);
      return (
        <g>
          {pts.slice(1).map((p, i) => (
            <line key={i} x1={pts[i].x} y1={pts[i].y} x2={pts[i].x + (p.x - pts[i].x) * clamp01(k * 3 - i)} y2={pts[i].y + (p.y - pts[i].y) * clamp01(k * 3 - i)} stroke="#f2c14e" strokeWidth={10} strokeDasharray="24 14" />
          ))}
        </g>
      );
    },
    labels: (c) => [L("relay stations", c.start + 0.2, 90, 170, { size: 72 }), L("a day's ride apart", cue("a day's ride", c.start - 1), 90, 280, { size: 60 })],
  },
  {
    at: "stocked with fresh",
    set: station,
    sky: "day",
    range: "steppe",
    cam: [orbit([0.4, 1.3, 1.4], 9, -10, 5, 40), orbit([0.4, 1.3, 1.4], 8.2, -6, 5, 40)],
    actors: (c) => [
      ...[0, 1].map((i) => horse([HORSES.white, HORSES.dun][i], -0.6 + i * 1.8, 1.3, { frame: T(c) })),
      toon(clanRider(0, 4), 2.8, 1.8, { mood: "neutral", mouth: "flat", rProp: "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 700, flip: true }),
    ],
    labels: (c) => [L("fresh horses", cue("fresh horses", c.start - 1), 90, 170, { size: 60 }), L("food", cue("food", c.start - 1), 90, 260, { size: 60 }), L("guards", cue("and guards", c.start - 1), 90, 350, { size: 60 })],
  },
  // "Messengers strapped bells to their belts so station hands heard them coming and had a saddled horse waiting."
  {
    at: "Messengers strapped",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [c.lt * 6, 1.7, 8], target: [c.lt * 6, 1.4, 2], fov: 38 }),
    actors: (c) => [horse(HORSES.bay, c.lt * 6, 2.4, { gait: "gallop", phase: c.t * 12, frame: T(c), rider: { l: messenger, a: { mood: "happy", mouth: "grin", lArm: A([40, 30]) } } })],
    over: (c, project) => {
      const p = project([c.lt * 6 + 0.05, 1.6, 2.5]);
      return <Bell x={p.x} y={p.y} t={c.t} s={p.ppm / 140} />;
    },
    labels: (c) => [L("bells on the belt", cue("bells", c.start - 1), 90, 170, { size: 70 })],
  },
  {
    at: "so station hands",
    set: station,
    sky: "day",
    range: "steppe",
    cam: [orbit([0.6, 1.4, 1.6], 6.4, -12, 4, 38), orbit([0.6, 1.4, 1.6], 5.8, -8, 4, 38)],
    actors: (c) => [
      horse(HORSES.white, 1.4, 1.4, { frame: T(c), flip: true }),
      toon(herder(6), -0.4, 1.8, { mood: "surprised", mouth: "o", lArm: A([110, 140]), look: [-0.9, -0.2] }, { frame: T(c), seed: 710 }),
    ],
    labels: (c) => [L("saddled & waiting", cue("saddled horse", c.start - 1), 1180, 170, { size: 64 })],
  },
  // "Urgent dispatches crossed over 300 kilometers in a single day."
  {
    at: "Urgent dispatches",
    set: openSteppe,
    sky: "dusk",
    range: "steppe",
    cam: (c) => ({ pos: [c.lt * 8, 1.8, 9], target: [c.lt * 8, 1.4, 2], fov: 40 }),
    actors: (c) => [horse(HORSES.white, c.lt * 8, 2.4, { gait: "gallop", phase: c.t * 13, frame: T(c), rider: { l: messenger, a: { mood: "angry", mouth: "grit", rProp: "scroll", rArm: A([60, 40]) } } })],
    over: (c) => <Speed k={c.lt / 2} />,
  },
  // "Official travelers carried a metal tablet called a Paiza— a golden passport commanding instant VIP service across Asia."
  {
    at: "Official travelers",
    set: station,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 1.6], 7, 0, 4, 38), orbit([0, 1.4, 1.6], 6.4, 0, 4, 38)],
    actors: (c) => {
      const vip = c.t > cue("VIP", c.start - 1) - 0.2;
      return [
        toon(envoy, -1.2, 1.6, { mood: "smug", mouth: "smirk", lArm: A([95, 10]), look: [0.8, 0] }, { frame: T(c), seed: 720 }),
        toon(herder(6), 1.0, 1.6, { mood: vip ? "happy" : "surprised", mouth: vip ? "grin" : "o", tilt: vip ? 14 : 0, look: [-0.8, 0.2] }, { frame: T(c), seed: 710, flip: true }),
        toon(clanRider(0, 4), 2.3, 1.2, { mood: vip ? "happy" : "neutral", mouth: vip ? "smile" : "flat", tilt: vip ? 10 : 0, rProp: "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 700, flip: true }),
      ];
    },
    over: (c, project) => {
      const p = project([-0.5, 1.3, 1.7]);
      return <Paiza x={p.x} y={p.y} k={c.t - cue("Paiza", c.start - 1) + 0.6} s={p.ppm / 700} />;
    },
    labels: (c) => [L("paiza", cue("Paiza", c.start - 1), 90, 170, { size: 84 }), L("golden passport · VIP service", cue("golden passport", c.start - 1), 90, 290, { size: 56 })],
  },
  // "But the deadliest weapon in the Mongol arsenal wasn't the bow or the horse. It was math-based terror."
  {
    at: "But the deadliest",
    set: openSteppe,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.4, 3], 7, 10, 4, 38), orbit([0, 1.4, 3], 6.4, 6, 4, 38)],
    actors: (c) => [horse(HORSES.black, 0.6, 3, { frame: T(c), rider: { l: clanRider(0, 1), a: { mood: "smug", mouth: "flat", rProp: "bow", rArm: A([20, 30]) } } })],
    over: (c) => {
      const k = clamp01((c.t - cue("the bow or", c.start - 1)) * 2);
      return <line x1={500} y1={300} x2={500 + 920 * k} y2={300 + 500 * k} stroke="#e0453a" strokeWidth={30} strokeLinecap="round" opacity={k > 0 ? 1 : 0} />;
    },
    labels: (c) => [L("deadliest weapon?", c.start + 0.2, 90, 170, { size: 70 })],
  },
  {
    at: "It was math-based",
    set: openSteppe,
    sky: "dusk",
    range: "steppe",
    blur: 8,
    cam: [orbit([0, 1.4, 3], 7, 0, 4, 38), orbit([0, 1.4, 3], 6.6, 0, 4, 38)],
    over: (c) => (
      <g style={SH} opacity={clamp01(c.lt * 3)}>
        <text x={960} y={500} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={130} fill="#fff">
          math-based terror
        </text>
        <text x={960} y={650} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={70} fill="#ffd9c0">
          surrender = live · resist = die
        </text>
      </g>
    ),
  },
  // "Genghis offered every city a binary choice: Open your gates right now, pay taxes, give us your craftsmen, and your people live."
  {
    at: "Genghis offered",
    set: () => <CityWall />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 4, -2], 22, 0, 4, 44), orbit([0, 4, -2], 20, 0, 4, 44)],
    actors: (c) => [toon(envoy, 0, 1.0, { mood: "neutral", mouth: "flat", rProp: "scroll", rArm: A([70, 60]), look: [0, -0.6] }, { frame: T(c), seed: 720 })],
    over: (c) => <Choice t={c.t} a={cue("binary choice", c.start - 1)} b={cue("binary choice", c.start - 1) + 0.5} />,
  },
  {
    at: "Open your gates",
    set: () => <CityWall open={1} />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 1.6, 0], 10, 0, 5, 40), orbit([0, 1.6, 0], 9, 0, 5, 40)],
    actors: (c) => [
      toon(townsman(0), -2.2, -1.4, { mood: "worried", mouth: "flat", rProp: "coin", rArm: A([60, 60]) }, { frame: T(c), seed: 730 }),
      toon(CAST.smith, 0, -1.6, { mood: "worried", mouth: "flat", rProp: "sword", rArm: A([40, 40]) }, { frame: T(c), seed: 731 }),
      toon(townswoman(1), 2.2, -1.4, { mood: "happy", mouth: "smile", lArm: A([60, 30]) }, { frame: T(c), seed: 732, flip: true }),
    ],
    labels: (c) => [L("pay taxes", cue("pay taxes", c.start - 1), 90, 170, { size: 62 }), L("hand over craftsmen", cue("craftsmen", c.start - 1), 90, 270, { size: 62 }), L("you live", cue("people live", c.start - 1), 1400, 170, { size: 80 })],
  },
  // "Fight us, and we will wipe your city off the map so thoroughly that a horse can gallop across the rubble without tripping."
  {
    at: "Fight us",
    set: () => <Palace burned />,
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 4, -6], 24, 15, 10, 40), orbit([0, 4, -6], 20, 10, 9, 40)],
    actors: (c) => [...FALLEN(T(c)), fire([-4, 0.3, 2], c.t, 1.6, 1), fire([5, 0.3, -1], c.t, 2.0, 2), smoke([-4, 1.5, 2], c.t, 1, 2.2, "#4a4440", 0.6), smoke([5, 1.8, -1], c.t, 2, 2.6, "#3f3a36", 0.6)],
    labels: (c) => [L("wiped off the map", cue("wipe your city", c.start - 1), 90, 170, { size: 72 })],
  },
  {
    at: "so thoroughly",
    set: () => <Palace burned />,
    sky: "dusk",
    range: "desert",
    cam: (c) => ({ pos: [-6 + c.lt * 3, 2.0, 9], target: [-6 + c.lt * 3, 1.0, 0], fov: 42 }),
    actors: (c) => [...FALLEN(T(c)), horse(HORSES.black, -10 + c.lt * 4, 3.4, { gait: "gallop", phase: c.t * 11, frame: T(c), rider: { l: clanRider(0, 2), a: { mood: "angry", mouth: "flat" } } }), smoke([-2, 1.4, -2], c.t, 3, 2.0, "#4a4440", 0.5)],
    labels: (c) => [L("not a single obstacle left", cue("without tripping", c.start - 1), 90, 170, { size: 64 })],
  },
  // "When a city resisted, the Mongols intentionally left a handful of survivors alive— just enough to flee to the next city ..."
  {
    at: "When a city resisted",
    set: () => <Palace burned />,
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 1.4, 2.5], 9, -15, 5, 40), orbit([0, 1.4, 2.5], 8, -10, 5, 40)],
    actors: (c) => [
      ...FALLEN(T(c)).slice(0, 3),
      ...[0, 1].map((i) => toon(i ? townswoman(3) : townsman(4), 0.6 + i * 1.2 + c.lt * 0.8, 3.2 + i * 0.4, { walk: c.t * 9 + i, mood: "scared", mouth: "o", sweat: true, look: [1, 0] }, { frame: T(c), seed: 740 + i })),
      toon(clanRider(0, 3), -3.2, 2.6, { mood: "sly", mouth: "smirk", rProp: "bow", rArm: A([12, 30]), look: [0.8, 0] }, { frame: T(c), seed: 742 }),
    ],
    labels: (c) => [L("a few survivors — on purpose", cue("handful of survivors", c.start - 1), 90, 170, { size: 62 })],
  },
  {
    at: "just enough to flee",
    set: () => <CityWall />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 1.6, 0], 11, 10, 5, 40), orbit([0, 1.6, 0], 10, 6, 5, 40)],
    actors: (c) => [
      ...[0, 1].map((i) => toon(i ? townswoman(3) : townsman(4), 3.4 - c.lt * 0.7 + i * 1.1, 0.6 + i * 0.3, { walk: c.t * 9 + i, mood: "scared", mouth: "shout", lArm: A([150, 30]), rArm: A([150, 30]), sweat: true, look: [-1, 0] }, { frame: T(c), seed: 740 + i, flip: true })),
      ...[0, 1, 2].map((i) => toon(xia(i), -3.6 + i * 1.2, -1.4, { mood: "scared", mouth: "o", look: [0.8, 0] }, { frame: T(c), seed: 750 + i })),
    ],
    labels: (c) => [L("“they're coming!”", cue("screaming", c.start - 1), 1240, 200, { size: 66 })],
  },
  {
    at: "Half the cities",
    set: () => <CityWall flags open={1} />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 6, -2], 24, 0, 5, 44), orbit([0, 6, -2], 22, 0, 5, 44)],
    actors: (c) => [0, 1, 2, 3].map((i) => toon(xia(i), -10 + i * 6.6, -5.6, { mood: "worried", mouth: "flat", lArm: A([150, 10]), rArm: A([150, 10]) }, { y: CITY_WALL_TOP, frame: T(c), seed: 760 + i })),
    labels: (c) => [L("½ of asia's cities surrendered", c.start + 0.2, 90, 900, { size: 62 }), L("before a single arrow", cue("single Mongol arrow", c.start - 1), 90, 1000, { size: 58 })],
  },
  // "Now imagine aiming that unstoppable, hyper-disciplined, terror-powered engine directly at China."
  {
    at: "Now imagine aiming",
    set: openSteppe,
    sky: "day",
    range: "alpine",
    cam: (c) => ({ pos: [-6 + c.lt * 3, 3.4, 18], target: [-4 + c.lt * 3, 1.2, 0], fov: 44 }),
    actors: (c) => Array.from({ length: 9 }).map((_, i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i % 3], -12 + c.lt * 4.8 + (i % 3) * 2.6, -2 + Math.floor(i / 3) * 2.2, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: i === 4 ? genghis : clanRider(i % 5, i), a: { mood: "angry", mouth: "shout", rProp: i % 2 ? "bow" : "spear", rArm: A([60, 30]) } } })),
    labels: (c) => [L("→ china", cue("directly at China", c.start - 1), 1300, 170, { size: 84 })],
  },
  // "In 1209, 'China' wasn't one country. It was split into three massive rivals."
  {
    at: "In1209",
    set: openSteppe,
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    sky: "day",
    range: "none",
    over: (c) => <ChinaMap show={c.t > cue("three massive rivals", c.start - 1) ? ["mongolia", "xia", "jin", "song"] : ["mongolia"]} t={c.t} />,
    labels: (c) => [L("1209", c.start + 0.1, 1380, 150, { size: 100 }), L("three rivals", cue("three massive rivals", c.start - 1), 1380, 260, { size: 52 })],
  },
  {
    at: "In the rich booming",
    set: openSteppe,
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    sky: "day",
    range: "none",
    over: (c) => <ChinaMap show={["mongolia", "xia", "jin", "song"]} hi="song" t={c.t} />,
    labels: (c) => [L("song: rich south", cue("Song Dynasty", c.start - 1), 1380, 150, { size: 52 })],
  },
  {
    at: "In the north sat",
    set: openSteppe,
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    sky: "day",
    range: "none",
    over: (c) => <ChinaMap show={["mongolia", "xia", "jin", "song"]} hi="jin" t={c.t} pins={c.t > cue("Beijing stands", c.start - 1) - 0.3} />,
    labels: (c) => [L("jin (jurchens)", cue("Jin Dynasty", c.start - 1), 1380, 150, { size: 52 })],
  },
  {
    at: "And tucked in",
    set: openSteppe,
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    sky: "day",
    range: "none",
    over: (c) => <ChinaMap show={["mongolia", "xia", "jin", "song"]} hi="xia" t={c.t} />,
    labels: (c) => [L("xia: silk road", cue("Buddhist kingdom", c.start - 1), 1380, 150, { size: 52 })],
  },
  // "Genghis Khan wasn't reckless— he picked the smallest target first: Western Xia."
  {
    at: "Genghis Khan wasn't reckless",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    blur: 3,
    cam: [orbit([-0.3, 1.5, 0.5], 3.2, -8, 2, 36), orbit([-0.3, 1.5, 0.5], 2.9, -6, 2, 36)],
    actors: (c) => [toon(genghis, -0.3, 0.5, { mood: "sly", mouth: "smirk", rArm: A([90, 0]), look: [0.8, 0] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("smallest target first", cue("smallest target", c.start - 1), 1160, 170, { size: 62 }), L("western xia", cue("first Western Xia", c.start - 1) + 0.3, 1160, 270, { size: 70 })],
  },
  // "Out on the open plains, the Mongols annihilated the Xia armies."
  {
    at: "Out on the open",
    set: openSteppe,
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 1.2, 3], 11, 10, 8, 40), orbit([0, 1.2, 3], 10, 6, 8, 40)],
    actors: (c) => [
      ...[0, 1, 2, 3].map((i) => corpse(xia(i), -3.6 + i * 2.4, 3.2 + (i % 2) * 1.2, { frame: T(c), seed: 770 + i, k: i % 2 ? -1 : 1, arrows: 1 + (i % 2), pool: i % 2 === 0 })),
      ...[0, 1].map((i) => horse(HORSES.dun, -4.4 + i * 8.6, 0.6, { frame: T(c), flip: i === 1, rider: { l: clanRider(0, i + 1), a: { mood: "angry", mouth: "flat", rProp: "bow", rArm: A([20, 30]) } } })),
    ],
    labels: (c) => [L("xia armies annihilated", cue("annihilated", c.start - 1), 90, 170, { size: 66 })],
  },
  // "Then the Xia retreated inside their fortified capital, Yinchuan, slammed the iron gates shut, and watched from the battlements."
  {
    at: "Then the Xia retreated",
    set: (c) => <CityWall open={1 - clamp01((c.t - cue("slammed the iron", c.start - 1)) / 0.5)} />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 4, -2], 20, 0, 4, 44), orbit([0, 4, -2], 18, 0, 4, 44)],
    actors: (c) => {
      const inside = clamp01(c.lt / 2.2);
      return c.t < cue("slammed the iron", c.start - 1) ? [0, 1, 2].map((i) => toon(xia(i), -1.2 + i * 1.2, 1 - inside * 6, { walk: c.t * 9 + i, mood: "scared", mouth: "o" }, { frame: T(c), seed: 780 + i })) : [];
    },
    labels: (c) => [L("yinchuan, xia capital", cue("Yinchuan", c.start - 1), 90, 170, { size: 64 })],
  },
  {
    at: "and watched from",
    set: () => <CityWall />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 13, -5.6], 9, 0, -9, 40), orbit([0, 13, -5.6], 8.4, 0, -9, 40)],
    actors: (c) => [0, 1, 2].map((i) => toon(xia(i), -2.4 + i * 2.4, -5.6, { mood: "smug", mouth: "smirk", look: [0, 0.6], rProp: i === 1 ? "spear" : "bow", rArm: A([12, 40]) }, { y: CITY_WALL_TOP, frame: T(c), seed: 790 + i })),
    labels: (c) => [L("the battlements", c.start + 0.2, 90, 1000, { size: 66 })],
  },
  // "Suddenly, the greatest cavalry force on Earth hit a brick wall— literally."
  {
    at: "Suddenly the greatest",
    set: () => <CityWall />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 3, 0], 16, 15, 4, 44), orbit([0, 3, 0], 14.5, 10, 4, 44)],
    actors: (c) => [0, 1, 2, 3].map((i) => horse([HORSES.white, HORSES.dun, HORSES.bay, HORSES.grey][i], -4.5 + i * 3, -2.2 + (i % 2) * 1.4, { frame: T(c), rider: { l: i === 1 ? genghis : clanRider(0, i), a: { mood: "surprised", mouth: "o", look: [0, -0.9] } } })),
    labels: (c) => [L("a wall. literally.", cue("literally", c.start - 1), 90, 170, { size: 72 })],
  },
  // "The Mongols had no catapults, no battering rams, no siege towers."
  {
    at: "The Mongols had no catapults",
    set: () => <CityWall />,
    sky: "day",
    range: "desert",
    blur: 5,
    cam: [orbit([0, 3, 0], 14, 0, 4, 44), orbit([0, 3, 0], 13.5, 0, 4, 44)],
    over: (c) => <NoSiege t={c.t} at={[cue("no catapults", c.start - 1), cue("no battering", c.start - 1), cue("no siege towers", c.start - 1)]} />,
  },
  // "They sat outside the stone walls staring up like cats trying to climb a glass window."
  {
    at: "They sat outside",
    set: () => <CityWall />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 2.4, 1], 11, -12, 2, 44), orbit([0, 2.4, 1], 10, -8, 2, 44)],
    actors: (c) => [
      ...[0, 1, 2].map((i) => toon(clanRider(0, i + 2), -3 + i * 2.6, 1.6 + (i % 2) * 0.6, { seated: true, mood: "sad", mouth: "frown", look: [0, -0.9] }, { frame: T(c), seed: 800 + i })),
      horse(HORSES.dun, 4.8, 2.4, { frame: T(c), flip: true, headDown: 30 }),
    ],
    labels: (c) => [L("like cats at a glass window", cue("like cats", c.start - 1), 90, 170, { size: 62 })],
  },
];

export const PART8_END = cue("So they improvised") - 0.3;
export const P8_MUSIC: [number, number, string][] = [
  [cue("To command armies") - 1, cue("But the deadliest"), "court"],
  [cue("But the deadliest"), cue("In1209"), "dark"],
  [cue("In1209"), cue("Out on the open"), "court"],
  [cue("Out on the open"), cue("So they improvised") - 1, "war"],
];
export const P8_SFX: [number, string, number, number?][] = [
  [cue("he built the Yam"), "whoosh-soft-synth.mp3", 0.14],
  [cue("Messengers strapped"), "gallop-synth1.mp3", 0.14, 3],
  [cue("Urgent dispatches"), "gallop-synth2.mp3", 0.16, 3],
  [cue("Paiza") , "pop-synth.mp3", 0.16],
  [cue("Fight us"), "fire-synth.mp3", 0.12, 6],
  [cue("Now imagine aiming"), "gallop-synth.mp3", 0.16, 4],
  [cue("In1209"), "whoosh-soft-synth1.mp3", 0.14],
  [cue("Out on the open") + 0.3, "arrow.mp3", 0.16],
  [cue("slammed the iron") + 0.3, "creak.mp3", 0.18],
  [cue("Suddenly the greatest"), "whoosh-soft-synth2.mp3", 0.14],
];
