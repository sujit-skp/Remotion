// 06 Mongol Empire — PART 7 ("Now add the weapon" → "To command armies"): the composite bow, the feigned retreat,
// the decimal army (arban → tumen), squads scrambled + collective punishment, the Yassa, religious freedom.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, corpse, horse, makeCues, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { CAST, CLANS, clanRider, herder } from "./cast";
import { GerInside, Globe, Steppe, faceLon } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const genghis: Look = { ...CAST.temujinYoung, beard: "goatee", hatColor: "#c8302c", hatTrim: "#f2c14e", coat: "#2f5fa8", coat2: "#264d8a", trim: "#f2c14e", sash: "#f2c14e" };
const archer: Look = { ...clanRider(0, 1), armour: "lamellar", plume: "#c8302c", moustache: "mongol" };
const knight = (i: number): Look => ({ skin: ["#f0c8a8", "#e8b48c"][i % 2], hair: "#8a5a33", hairStyle: "short", hat: "knight", hatColor: "#a9b3bd", garment: "tunic", coat: "#a9b3bd", armour: "mail", armourColor: "#a9b3bd", surcoat: ["#f4efe3", "#2f5fa8", "#c8302c"][i % 3], legs: "#7f8a96", boots: "#4a4a4a" });
const WARHORSE = { coat: "#5b4636", mane: "#2a1c14", socks: "#f4efe3", saddle: "#c8302c", cloth: "#f4efe3" };
const priest: Look = { skin: "#f0c8a8", hair: "#8a8278", hairStyle: "short", hat: "hood", hatColor: "#3a3330", garment: "robe", coat: "#3a3330", trim: "#f2c14e", sash: "#f2c14e", beard: "long", beardColor: "#8a8278", legs: "#2b2523" };
const imam: Look = { skin: "#c98f66", hair: "#1f1a17", hairStyle: "short", hat: "turban", hatColor: "#f4efe3", hatTrim: "#3e8c5a", garment: "robe", coat: "#3e8c5a", trim: "#f4efe3", sash: "#f4efe3", beard: "full", moustache: "big", legs: "#3a2a20" };
const monk: Look = { skin: "#d9a27a", hair: "#1f1a17", hairStyle: "bald", garment: "robe", coat: "#e8a23a", coat2: "#c8302c", trim: "#c8302c", sash: "#c8302c", legs: "#c8302c" };
const taoist: Look = { skin: "#e8bf98", hair: "#1f1a17", hairStyle: "bun", hat: "jin", garment: "robe", coat: "#2f5fa8", trim: "#f4efe3", sash: "#f4efe3", beard: "long", moustache: "thin", legs: "#2b2523" };

// ---------- overlays ----------
// Bow cross-section: wood core, horn belly, sinew back
const BowLayers: React.FC<{ k: number }> = ({ k }) => {
  const rows: [string, string, number][] = [
    ["sinew", "#e8d9b0", 0.0],
    ["wood", "#a8703a", 0.33],
    ["horn", "#4a4144", 0.66],
  ];
  return (
    <g transform="translate(960 560)" style={SH}>
      <path d="M -700 120 Q 0 -260 700 120" stroke="#5b3a24" strokeWidth={0} fill="none" />
      {rows.map(([name, col, d], i) => (
        <g key={name} opacity={clamp01(k * 3 - d * 3)}>
          <path d={`M -640 ${40 + i * 44} Q 0 ${-300 + i * 44} 640 ${40 + i * 44}`} stroke={col} strokeWidth={40} fill="none" strokeLinecap="round" />
          <text x={-600} y={250 + i * 70} fontFamily={LABEL_FONT} fontWeight={800} fontSize={56} fill="#fff" stroke="#2b211b" strokeWidth={3} paintOrder="stroke">
            {name}
          </text>
        </g>
      ))}
      <line x1={-660} y1={60} x2={660} y2={60} stroke="#f4efe3" strokeWidth={6} opacity={clamp01(k * 3 - 2)} />
    </g>
  );
};

// a flying arrow between two screen points (k 0..1)
const Arrow2D: React.FC<{ from: { x: number; y: number }; to: { x: number; y: number }; k: number }> = ({ from, to, k }) => {
  if (k <= 0 || k >= 1.05) return null;
  const kk = clamp01(k);
  const x = from.x + (to.x - from.x) * kk;
  const y = from.y + (to.y - from.y) * kk - Math.sin(kk * Math.PI) * 40;
  const ang = (Math.atan2(to.y - from.y - Math.cos(kk * Math.PI) * 40 * Math.PI, to.x - from.x) * 180) / Math.PI;
  return (
    <g transform={`translate(${x} ${y}) rotate(${ang})`} style={SH}>
      <line x1={-70} y1={0} x2={30} y2={0} stroke="#5b3a24" strokeWidth={6} />
      <path d="M 30 -9 L 52 0 L 30 9 Z" fill="#7f8a96" />
      <path d="M -70 0 L -86 -10 L -62 0 L -86 10 Z" fill="#e0453a" />
    </g>
  );
};

const ThumbRing: React.FC<{ k: number }> = ({ k }) => (
  <g transform={`translate(1520 520) scale(${0.6 + 0.4 * clamp01(k * 3)})`} opacity={clamp01(k * 3)} style={SH}>
    <circle r={150} fill="#fffaf0" stroke="#2b211b" strokeWidth={6} />
    <ellipse cx={0} cy={10} rx={80} ry={60} fill="none" stroke="#c99a2e" strokeWidth={30} />
    <path d="M 40 -40 Q 90 -70 110 -30" stroke="#c99a2e" strokeWidth={24} fill="none" strokeLinecap="round" />
  </g>
);

// decimal army: n units of icons (10 / 100 / 1000 / 10000)
const UnitGrid: React.FC<{ n: 10 | 100 | 1000 | 10000; k: number; name: string }> = ({ n, k, name }) => {
  const dots = n === 10 ? 10 : 100;
  const cols = n === 10 ? 5 : 20;
  const r = n === 10 ? 34 : n === 100 ? 15 : 7;
  const gap = n === 10 ? 110 : n === 100 ? 40 : 18;
  const blocks = n >= 1000 ? (n === 1000 ? 10 : 100) : 1;
  const bcols = n === 1000 ? 5 : n === 10000 ? 10 : 1;
  const bw = cols * gap + 10;
  const bh = (dots / cols) * gap + 10;
  const shown = Math.ceil(clamp01(k * 2.5) * blocks);
  const scale = n === 10000 ? 0.36 : n === 1000 ? 0.62 : 1;
  return (
    <g style={SH}>
      <g transform={`translate(${960 - (Math.min(blocks, bcols) * bw * scale) / 2} ${330})`}>
        <g transform={`scale(${scale})`}>
          {Array.from({ length: shown }).map((_, b) => (
            <g key={b} transform={`translate(${(b % bcols) * (bw + 10)} ${Math.floor(b / bcols) * (bh + 10)})`}>
              {Array.from({ length: n === 10 || blocks === 1 ? Math.ceil(clamp01(k * 3) * dots) : dots }).map((_, i) => (
                <circle key={i} cx={(i % cols) * gap + gap / 2} cy={Math.floor(i / cols) * gap + gap / 2} r={r} fill={["#2f5fa8", "#c8302c", "#3e8c5a", "#e8a23a", "#7a3f9a"][(i + b) % 5]} />
              ))}
            </g>
          ))}
        </g>
      </g>
      <text x={960} y={210} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={100} fill="#fff">
        {`${n.toLocaleString("en-US")} = ${name}`}
      </text>
    </g>
  );
};

const Rules: React.FC<{ t: number; at: number[] }> = ({ t, at }) => {
  const items = ["horse theft", "kidnapping women", "lying to officers"];
  return (
    <g transform="translate(1160 300)" style={SH}>
      <rect x={-40} y={-120} width={720} height={500} rx={24} fill="#f7e8c6" stroke="#8a6a4a" strokeWidth={8} />
      <text x={320} y={-40} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={72} fill="#7a2f28">
        THE YASSA
      </text>
      {items.map((it, i) => (
        <g key={it} opacity={clamp01((t - at[i]) * 4)}>
          <text x={20} y={70 + i * 100} fontFamily={LABEL_FONT} fontWeight={800} fontSize={54} fill="#2a1d12">
            {it}
          </text>
          <text x={600} y={70 + i * 100} textAnchor="end" fontFamily={LABEL_FONT} fontWeight={800} fontSize={60} fill="#c8302c">
            ☠
          </text>
        </g>
      ))}
    </g>
  );
};

// ---------- sets ----------
const openSteppe = () => <Steppe camp={false} />;
const camp = () => <Steppe />;
const gerSet = () => <GerInside />;
const gerLight = (c: { t: number }) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />;
const SPACE = () => (
  <>
    <directionalLight position={[-12, 8, 20]} intensity={2.6} color="#ffffff" />
    <ambientLight intensity={0.9} />
  </>
);

const squad = (c: ShotCtx, x0: number, z0: number, mood: "happy" | "neutral" | "scared" = "neutral") =>
  Array.from({ length: 10 }).map((_, i) => toon(clanRider(i % 5, i + 5), x0 + (i % 5) * 1.15, z0 + Math.floor(i / 5) * 1.1, { mood, mouth: mood === "scared" ? "o" : "flat", rProp: i % 2 ? "spear" : "bow", rArm: A([12, 40]), look: [0, -0.2] }, { frame: c.frame, seed: 500 + i }));

const unitShot = (n: 10 | 100 | 1000 | 10000, name: string): Omit<ShotDef, "at"> => ({
  set: openSteppe,
  sky: "day",
  range: "steppe",
  blur: 6,
  cam: [orbit([0, 1.4, 3], 9, 0, 6, 40), orbit([0, 1.4, 3], 8.6, 0, 6, 40)],
  over: (c) => <UnitGrid n={n} k={c.lt} name={name} />,
});

export const SHOTS_P7: ShotDef[] = [
  // "Now add the weapon. The Mongol composite bow was a masterpiece of medieval engineering—"
  {
    at: "Now add the weapon",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    blur: 3,
    cam: [orbit([0, 1.5, 3], 3.6, -10, 2, 34), orbit([0, 1.5, 3], 3.2, -6, 2, 34)],
    actors: (c) => [toon(archer, 0, 3, { mood: "smug", mouth: "smirk", lProp: "bow", lArm: A([90, 0]), rArm: A([80, 120]), look: [-0.6, 0] }, { frame: T(c), seed: 520 })],
    labels: (c) => [L("the composite bow", cue("composite bow", c.start - 1), 1180, 200, { size: 66 })],
  },
  // "laminated wood, horn, and animal sinew glued together under intense tension."
  {
    at: "laminated wood",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    blur: 8,
    cam: [orbit([0, 1.5, 3], 6, 0, 2, 34), orbit([0, 1.5, 3], 5.6, 0, 2, 34)],
    over: (c) => <BowLayers k={c.lt / 2.4} />,
    labels: (c) => [L("glued under tension", cue("intense tension", c.start - 1), 90, 170, { size: 66 })],
  },
  // "It was short enough to fire from horseback, yet packed over a hundred pounds of draw weight,"
  {
    at: "It was short enough",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-2 + c.lt * 5, 1.7, 9], target: [-1 + c.lt * 5, 1.5, 2], fov: 38 }),
    actors: (c) => [horse(HORSES.bay, -2 + c.lt * 5, 2.4, { gait: "gallop", phase: c.t * 12, frame: T(c), rider: { l: archer, a: { mood: "angry", mouth: "grit", lProp: "bow", lArm: A([90, 0]), rArm: A([85, 130]), look: [0.8, 0] } } })],
    over: (c, project) => {
      const from = project([-0.6 + c.lt * 5, 2.3, 2.4]);
      return <Arrow2D from={from} to={{ x: from.x + 900, y: from.y - 60 }} k={(c.lt - 1.0) / 0.6} />;
    },
    labels: (c) => [L("100+ lb draw weight", cue("hundred pounds", c.start - 1), 90, 170, { size: 66 })],
  },
  // "punching through armor at two hundred meters."
  {
    at: "punching through",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [orbit([4, 1.2, 3], 8, -15, 4, 38), orbit([4, 1.2, 3], 7.5, -10, 4, 38)],
    actors: (c) => [toon(knight(0), 4, 3, { mood: c.lt > 0.9 ? "surprised" : "smug", mouth: c.lt > 0.9 ? "o" : "flat", rProp: "sword", rArm: A([20, 30]), look: [-0.8, 0] }, { frame: T(c), seed: 530, flip: true })],
    over: (c, project) => {
      const to = project([3.9, 1.3, 3]);
      return (
        <g>
          <Arrow2D from={{ x: -100, y: to.y - 90 }} to={to} k={c.lt / 0.9} />
          {c.lt > 0.9 && (
            <g transform={`translate(${to.x} ${to.y}) rotate(-6)`}>
              <line x1={-90} y1={0} x2={10} y2={0} stroke="#5b3a24" strokeWidth={6} />
              <path d="M -90 0 L -106 -10 L -82 0 L -106 10 Z" fill="#e0453a" />
            </g>
          )}
        </g>
      );
    },
    labels: (c) => [L("through armor at 200 m", cue("two hundred meters", c.start - 1), 90, 170, { size: 66 })],
  },
  // "Using a thumb ring, a Mongol archer could fire backward over his horse's tail at full gallop—"
  {
    at: "Using a thumb ring",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    blur: 3,
    cam: [orbit([0, 1.5, 3], 3.4, 10, 2, 34), orbit([0, 1.5, 3], 3.1, 8, 2, 34)],
    actors: (c) => [toon(archer, -0.3, 3, { mood: "happy", mouth: "smile", lProp: "bow", lArm: A([90, 0]), rArm: A([85, 130]), look: [0.8, 0] }, { frame: T(c), seed: 520 })],
    over: (c) => <ThumbRing k={c.lt} />,
    labels: (c) => [L("thumb ring", c.start + 0.2, 1380, 200, { size: 62 })],
  },
  {
    at: "could fire backward",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [c.lt * 6, 1.9, 10.5], target: [c.lt * 6, 1.8, 2], fov: 40 }),
    actors: (c) => [horse(HORSES.white, c.lt * 6, 2.4, { gait: "gallop", phase: c.t * 12, frame: T(c), rider: { l: archer, a: { mood: "angry", mouth: "grit", lProp: "bow", lArm: A([150, 10]), rArm: A([150, 40]), look: [-1, -0.2], tilt: -12 } } })],
    over: (c, project) => {
      const from = project([c.lt * 6 - 0.5, 2.6, 2.4]);
      return <Arrow2D from={from} to={{ x: from.x - 900, y: from.y - 40 }} k={(c.lt - 0.8) / 0.6} />;
    },
    labels: (c) => [L("backward, at full gallop", c.start + 0.2, 1100, 170, { size: 64 })],
  },
  // "timed to the exact split-second all four of the horse's hooves left the ground so the shot stayed steady."
  {
    at: "timed to the exact",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    tint: "rgba(255,255,255,0.08)",
    cam: [orbit([0, 1.7, 2.4], 8, 0, 3, 40), orbit([0, 1.7, 2.4], 7.6, 0, 3, 40)],
    actors: (c) => [horse(HORSES.white, 0, 2.4, { gait: "gallop", phase: 2.2 + c.lt * 0.6, frame: T(c), rider: { l: archer, a: { mood: "angry", mouth: "grit", lProp: "bow", lArm: A([150, 10]), rArm: A([150, 40]), look: [-1, -0.2], tilt: -12 } } })],
    labels: (c) => [L("all 4 hooves off the ground", cue("all four", c.start - 1), 90, 170, { size: 64 }), L("→ steady shot", cue("stayed steady", c.start - 1), 90, 280, { size: 58 })],
  },
  // "Their favorite tactic drove enemy generals insane: the feigned retreat."
  {
    at: "Their favorite tactic",
    set: openSteppe,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.5, 3], 4.4, 0, 3, 36), orbit([0, 1.5, 3], 4.0, 0, 3, 36)],
    actors: (c) => [toon(knight(1), 0, 3, { mood: "angry", mouth: "shout", lArm: A([160, 150]), rArm: A([160, 150]), sweat: true, tilt: Math.sin(c.t * 10) * 4 }, { frame: T(c), seed: 531 })],
    labels: (c) => [L("the feigned retreat", cue("feigned retreat", c.start - 1), 90, 170, { size: 80 })],
  },
  // "A Mongol vanguard would clash briefly, fake panic, and flee— sometimes for days."
  {
    at: "A Mongol vanguard",
    set: openSteppe,
    sky: "day",
    range: "hills",
    cam: [orbit([0.4, 1.5, 3], 14, 0, 5, 40), orbit([0.4, 1.5, 3], 13, 0, 5, 40)],
    actors: (c) => [
      ...[0, 1, 2].map((i) => horse(HORSES.dun, -1.4 - i * 1.6, 2.6 + i * 0.9, { frame: T(c), rider: { l: clanRider(0, i + 2), a: { mood: "angry", mouth: "shout", rProp: "sword", rArm: A([140 - Math.abs(Math.sin(c.t * 8 + i)) * 60, 20]) } } })),
      ...[0, 1, 2].map((i) => horse(WARHORSE, 1.6 + i * 1.8, 2.4 + i * 0.9, { frame: T(c), flip: true, scale: 1.15, rider: { l: knight(i), a: { mood: "angry", mouth: "grit", rProp: "sword", rArm: A([140 - Math.abs(Math.sin(c.t * 8 + i + 1)) * 60, 20]) } } })),
    ],
    labels: (c) => [L("clash", c.start + 0.3, 90, 170, { size: 84 })],
  },
  {
    at: "fake panic",
    set: openSteppe,
    sky: "day",
    range: "hills",
    cam: (c) => ({ pos: [-3 - c.lt * 4.6, 1.9, 12], target: [-4 - c.lt * 4.6, 1.3, 2], fov: 42 }),
    actors: (c) => [0, 1, 2].map((i) => horse(HORSES.dun, -2 - c.lt * 4.6 - i * 2, 2.6 + i * 0.9, { gait: "gallop", phase: c.t * 12 + i, frame: T(c), flip: true, rider: { l: clanRider(0, i + 2), a: { mood: "scared", mouth: "shout", lArm: A([150, 30]), rArm: A([150, 30]), look: [1, -0.2] } } })),
    labels: (c) => [L("fake panic", c.start + 0.2, 90, 170, { size: 80 }), L("for days", cue("sometimes for days", c.start - 1), 90, 280, { size: 60 })],
  },
  // "Enemy knights, screaming in victory, would break formation and chase them across the countryside,"
  {
    at: "Enemy knights",
    set: openSteppe,
    sky: "day",
    range: "hills",
    cam: (c) => ({ pos: [2 - c.lt * 4, 2.2, 13], target: [0 - c.lt * 4, 1.3, 2], fov: 42 }),
    actors: (c) => Array.from({ length: 5 }).map((_, i) => horse(WARHORSE, 1 - c.lt * 4.4 + (i % 3) * 2.4, 1.6 + Math.floor(i / 3) * 1.8 + (i % 2) * 0.5, { gait: "gallop", phase: c.t * 9 + i, frame: T(c), flip: true, scale: 1.15, rider: { l: knight(i), a: { mood: "happy", mouth: "shout", rProp: "sword", rArm: A([150, 20]) } } })),
    labels: (c) => [L("break formation!", cue("break formation", c.start - 1), 90, 170, { size: 72 })],
  },
  // "exhausting their heavy horses."
  {
    at: "exhausting their",
    set: openSteppe,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 1.4, 3], 7, 10, 4, 38), orbit([0, 1.4, 3], 6.4, 6, 4, 38)],
    actors: (c) => [0, 1].map((i) => horse(WARHORSE, -1.2 + i * 2.6, 3 + i * 0.6, { gait: "walk", phase: c.t * 2 + i, frame: T(c), flip: true, scale: 1.15, headDown: 30, rider: { l: knight(i + 1), a: { mood: "sad", mouth: "o", sweat: true, tilt: 8 } } })),
    labels: (c) => [L("exhausted", c.start + 0.2, 90, 170, { size: 80 })],
  },
  // "Then, at a pre-planned valley, the 'fleeing' Mongols spun around"
  {
    at: "Then at a pre-planned",
    set: openSteppe,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 1.5, 3], 8, 0, 5, 40), orbit([0, 1.5, 3], 7.2, 0, 5, 40)],
    actors: (c) => {
      const spun = c.t > cue("spun around", c.start - 1);
      return [0, 1, 2].map((i) => horse(HORSES.dun, -2.4 + i * 2.4, 3 + (i % 2) * 0.8, { frame: T(c), flip: !spun, rider: { l: clanRider(0, i + 2), a: { mood: spun ? "smug" : "scared", mouth: spun ? "grin" : "o", rProp: spun ? "bow" : null, rArm: A(spun ? [80, 10] : [150, 30]) } } }));
    },
    labels: (c) => [L("a pre-planned valley", c.start + 0.2, 90, 170, { size: 66 }), L("spun around", cue("spun around", c.start - 1), 90, 280, { size: 66 })],
  },
  // "while hidden flanks closed the trap like jaws."
  {
    at: "while hidden flanks",
    set: openSteppe,
    sky: "dusk",
    range: "hills",
    cam: [{ pos: [-1, 16, 12], target: [-1, 0, 0], fov: 46 }, { pos: [-1, 15, 11], target: [-1, 0, 0], fov: 46 }],
    actors: (c) => {
      const k = clamp01(c.lt / 2.4);
      return [
        ...[0, 1, 2, 3].map((i) => horse(WARHORSE, -1.8 + (i % 2) * 3.0, -1 + Math.floor(i / 2) * 2.4, { frame: T(c), flip: true, rider: { l: knight(i), a: { mood: "scared", mouth: "o" } } })),
        ...[0, 1, 2].map((i) => horse(HORSES.dun, -6 + i * 2.4 + 0 * k, -7 + k * 3.4, { gait: "gallop", phase: c.t * 10 + i, frame: T(c), rider: { l: clanRider(0, i), a: { mood: "angry", mouth: "shout", rProp: "bow", rArm: A([80, 10]) } } })),
        ...[0, 1, 2].map((i) => horse(HORSES.bay, -6 + i * 2.4, 7 - k * 3.4, { gait: "gallop", phase: c.t * 10 + i + 2, frame: T(c), rider: { l: clanRider(0, i + 3), a: { mood: "angry", mouth: "shout", rProp: "spear", rArm: A([80, 10]) } } })),
        ...[0, 1].map((i) => horse(HORSES.white, -6.5 + k * 2.2, -1 + i * 2.6, { gait: "gallop", phase: c.t * 10 + i + 4, frame: T(c), rider: { l: clanRider(0, i + 6), a: { mood: "angry", mouth: "shout", rProp: "sword", rArm: A([140, 10]) } } })),
      ];
    },
    labels: (c) => [L("the trap closes", cue("closed the trap", c.start - 1), 90, 170, { size: 72 })],
  },
  // "It worked in China. It worked in Persia. It worked in Russia. It worked in Poland."
  {
    at: "It worked in China",
    set: (c) => {
      const t = c.t;
      const lon = t < cue("worked in Persia") ? 112 : t < cue("worked in Russia") ? 60 : t < cue("worked in Poland") ? 45 : 25;
      return <Globe spin={faceLon(lon)} empire={0.6} />;
    },
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 4, 20], target: [0, 3, 0], fov: 34 }, { pos: [0, 4, 19], target: [0, 3, 0], fov: 34 }],
    labels: (c) => [
      L("china ✓", cue("worked in China", c.start - 1) + 0.3, 90, 200, { size: 70 }),
      L("persia ✓", cue("worked in Persia", c.start - 1) + 0.3, 90, 300, { size: 70 }),
      L("russia ✓", cue("worked in Russia", c.start - 1) + 0.3, 90, 400, { size: 70 }),
      L("poland ✓", cue("worked in Poland", c.start - 1) + 0.3, 90, 500, { size: 70 }),
    ],
  },
  // "Nobody ever stopped falling for it."
  {
    at: "Nobody ever stopped",
    set: openSteppe,
    sky: "dusk",
    range: "hills",
    blur: 3,
    cam: [orbit([0, 1.5, 3], 3.4, 0, 2, 34), orbit([0, 1.5, 3], 3.1, 0, 2, 34)],
    actors: (c) => [toon(knight(2), 0, 3, { mood: "sad", mouth: "frown", rArm: A([150, 160]), look: [0, 0.4], tilt: 6 }, { frame: T(c), seed: 532 })],
    labels: (c) => [L("every. single. time.", c.start + 0.2, 90, 170, { size: 70 })],
  },
  // "Under the hood, Genghis Khan completely rewired society."
  {
    at: "Under the hood",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0.2, 1.55, 3.9], target: [0, 1.15, 0.3], fov: 40 }, { pos: [0.15, 1.45, 3.3], target: [0.05, 1.12, 0.6], fov: 40 }],
    actors: (c) => [toon(genghis, 0, 0.5, { mood: "sly", mouth: "smirk", rProp: "scroll", rArm: A([60, 70]), look: [0.3, 0.4] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("rewiring society", c.start + 0.3, 90, 170, { size: 70 })],
  },
  // "He scrapped tribal armies and reorganized every warrior into strict units of ten:"
  {
    at: "He scrapped",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.4], 9.5, 0, 5, 40), orbit([0, 1.4, 3.4], 8.8, 0, 5, 40)],
    actors: (c) => CLANS.map((cl, ci) => toon(clanRider(ci, ci), -3.6 + ci * 1.8, 3.4 + (ci % 2) * 0.4, { mood: "neutral", mouth: "flat", rProp: "banner", rArm: A([12, 40]) }, { frame: T(c), seed: 540 + ci })),
    over: (c) => {
      const p = clamp01((c.t - cue("scrapped", c.start - 1) - 0.4) * 2);
      return <line x1={80} y1={150} x2={80 + 480 * p} y2={150} stroke="#e0453a" strokeWidth={14} strokeLinecap="round" opacity={p > 0 ? 1 : 0} />;
    },
    labels: (c) => [L("tribal armies", c.start + 0.2, 90, 170, { size: 70 })],
  },
  {
    at: "and reorganized every",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 9.5, 0, 6, 40), orbit([0, 1.4, 3.6], 8.8, 0, 6, 40)],
    actors: (c) => squad(c, -2.3, 3.0),
    labels: (c) => [L("units of ten", cue("units of ten", c.start - 1), 90, 170, { size: 76 })],
  },
  // "10 men made an Arban. 100 men made a Jagun. 1,000 men made a Mingghan. 10,000 men made a Tumen."
  { ...unitShot(10, "arban"), at: "10 men made" },
  { ...unitShot(100, "jagun"), at: "100 men made" },
  { ...unitShot(1000, "mingghan"), at: "1,000 men made" },
  { ...unitShot(10000, "tumen"), at: "10,000 men made" },
  // "Here was the genius— and the ruthlessness: he deliberately scrambled men from rival tribes into the same ten-man squads."
  {
    at: "Here was the genius",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    blur: 3,
    cam: [orbit([0, 1.55, 0.5], 2.8, 0, 2, 34), orbit([0, 1.55, 0.5], 2.5, 0, 2, 34)],
    actors: (c) => [toon(genghis, 0, 0.5, { mood: c.t > cue("ruthlessness", c.start - 1) ? "sly" : "smug", mouth: "smirk", look: [0.2, 0] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("genius", c.start + 0.2, 90, 170, { size: 76 }), L("+ ruthlessness", cue("ruthlessness", c.start - 1), 90, 280, { size: 66 })],
  },
  {
    at: "he deliberately scrambled",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 9.5, 10, 6, 40), orbit([0, 1.4, 3.6], 8.8, 6, 6, 40)],
    actors: (c) => squad(c, -2.3, 3.0),
    labels: (c) => [L("rival tribes, one squad", cue("rival tribes", c.start - 1), 90, 170, { size: 66 })],
  },
  // "If one man ran away in battle, his entire squad of ten was executed."
  {
    at: "If one man ran",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [orbit([0.5, 1.4, 3.6], 10, 0, 6, 40), orbit([0.5, 1.4, 3.6], 9.4, 0, 6, 40)],
    actors: (c) => {
      const run = c.lt * 2.2;
      return [
        ...squad(c, -2.3, 3.0, "scared").filter((_, i) => i !== 4),
        toon(clanRider(4, 9), 2.3 + run, 3.0, { walk: c.t * 10, mood: "scared", mouth: "o", look: [1, 0], sweat: true }, { frame: T(c), seed: 504 }),
      ];
    },
    labels: (c) => [L("one deserter…", c.start + 0.2, 90, 170, { size: 70 })],
  },
  {
    at: "his entire squad",
    set: openSteppe,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 0.8, 3.6], 9, 0, 14, 40), orbit([0, 0.8, 3.6], 8.4, 0, 14, 40)],
    actors: (c) => Array.from({ length: 6 }).map((_, i) => corpse(clanRider(i % 5, i + 5), -4.4 + (i % 3) * 3.3 + Math.floor(i / 3) * 0.7, 1.8 + Math.floor(i / 3) * 2.8, { frame: T(c), seed: 560 + i, k: i % 2 ? -1 : 1, pool: i % 2 === 0 })),
    labels: (c) => [L("…all ten executed", c.start + 0.2, 90, 170, { size: 72 })],
  },
  // "If one man was captured and his squadmates didn't try to rescue him, they died too."
  {
    at: "If one man was captured",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.4], 9, 0, 5, 40), orbit([0, 1.4, 3.4], 8.4, 0, 5, 40)],
    actors: (c) => [
      toon(clanRider(2, 7), 2.4, 3.4, { mood: "scared", mouth: "shout", tied: true, look: [-0.8, 0] }, { frame: T(c), seed: 570 }),
      toon(knight(0), 3.6, 3.0, { mood: "smug", mouth: "grin", rProp: "sword", rArm: A([30, 30]) }, { frame: T(c), seed: 571, flip: true }),
      ...[0, 1, 2].map((i) => toon(clanRider(i, i + 8), -3.4 + i * 1.2, 3.4 + (i % 2) * 0.4, { mood: "worried", mouth: "flat", look: [0.8, 0] }, { frame: T(c), seed: 572 + i })),
    ],
    labels: (c) => [L("captured", cue("captured", c.start - 1), 1300, 170, { size: 70 }), L("no rescue = death", cue("rescue him", c.start - 1), 90, 170, { size: 66 })],
  },
  {
    at: "they died too",
    set: openSteppe,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([-2.2, 0.8, 3.6], 6.5, 0, 14, 40), orbit([-2.2, 0.8, 3.6], 6, 0, 14, 40)],
    actors: (c) => [0, 1, 2].map((i) => corpse(clanRider(i, i + 8), -4.4 + i * 2.2, 2.8 + (i % 2) * 1.4, { frame: T(c), seed: 580 + i, k: i % 2 ? -1 : 1, pool: true })),
  },
  // "Overnight, a soldier stopped caring about his old clan. His family was his unit, and his father was the Khan."
  {
    at: "Overnight a soldier",
    set: camp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.5, 3.6], 4.6, -10, 3, 36), orbit([0, 1.5, 3.6], 4.2, -6, 3, 36)],
    actors: (c) => [toon(clanRider(1, 2), 0, 3.6, { mood: "neutral", mouth: "flat", lProp: "banner", lArm: A(c.lt > 1.2 ? [20, 0] : [60, 40]), look: [-0.6, 0.5] }, { frame: T(c), seed: 590 })],
    labels: (c) => [L("old clan? forgotten", cue("old clan", c.start - 1), 90, 170, { size: 66 })],
  },
  {
    at: "His family was",
    set: camp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 10, 0, 5, 40), orbit([0, 1.4, 3.6], 9.2, 0, 5, 40)],
    actors: (c) => [...squad(c, -2.3, 3.6, "happy"), toon(genghis, 0, 6.4, { mood: "happy", mouth: "smile", lArm: A([110, 20]), rArm: A([110, 20]) }, { h: 1.85, frame: T(c), seed: 81 })],
    labels: (c) => [L("family = the unit", c.start + 0.2, 90, 170, { size: 66 }), L("father = the khan", cue("father was the Khan", c.start - 1), 90, 280, { size: 66 })],
  },
  // "To lock the empire together, he introduced a strict legal code called the Yassa— banning horse theft, kidnapping women, and lying to officers on pain of death."
  {
    at: "To lock the empire",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [-0.6, 1.55, 3.9], target: [-0.8, 1.15, 0.3], fov: 40 }, { pos: [-0.6, 1.5, 3.5], target: [-0.8, 1.15, 0.4], fov: 40 }],
    actors: (c) => [toon(genghis, -1.6, 0.5, { mood: "angry", mouth: "flat", rProp: "scroll", rArm: A([80, 50]), look: [0.6, 0] }, { frame: T(c), seed: 81 })],
    over: (c) => <Rules t={c.t} at={[cue("horse theft", c.start - 1), cue("kidnapping women", c.start - 1), cue("lying to officers", c.start - 1)]} />,
    labels: (c) => [L("on pain of death", cue("pain of death", c.start - 1), 1160, 960, { size: 62 })],
  },
  // "Yet alongside that iron discipline came something shocking for the 1200s: complete religious freedom."
  {
    at: "Yet alongside",
    set: camp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 9, 0, 5, 40), orbit([0, 1.4, 3.6], 8.2, 0, 5, 40)],
    actors: (c) => [priest, imam, monk, taoist].map((l, i) => toon(l, -2.7 + i * 1.8, 3.6 + (i % 2) * 0.3, { mood: "happy", mouth: "smile", lArm: A([30, 100]), rArm: A([30, 100]), look: [0, -0.2] }, { frame: T(c), seed: 600 + i, flip: i > 1 })),
    labels: (c) => [L("religious freedom", cue("religious freedom", c.start - 1), 90, 170, { size: 76 }), L("(in the 1200s!)", cue("shocking", c.start - 1), 90, 280, { size: 58 })],
  },
  // "Christians, Muslims, Buddhists, Taoists— Genghis didn't care who you prayed to, so long as you prayed for the Khan."
  {
    at: "Christians",
    set: camp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 7.6, 0, 4, 40), orbit([0, 1.4, 3.6], 7.2, 0, 4, 40)],
    actors: (c) => [priest, imam, monk, taoist].map((l, i) => toon(l, -2.7 + i * 1.8, 3.6 + (i % 2) * 0.3, { mood: "happy", mouth: "smile", lArm: A([30, 100]), rArm: A([30, 100]) }, { frame: T(c), seed: 600 + i, flip: i > 1 })),
    labels: (c) => [
      L("christians", cue("Christians", c.start - 1), 160, 980, { size: 50 }),
      L("muslims", cue("Muslims", c.start - 1), 620, 980, { size: 50 }),
      L("buddhists", cue("Buddhists", c.start - 1), 1010, 980, { size: 50 }),
      L("taoists", cue("Taoists", c.start - 1), 1450, 980, { size: 50 }),
    ],
  },
  {
    at: "Genghis didn't care",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    blur: 3,
    cam: [orbit([0, 1.55, 0.5], 2.9, -8, 2, 34), orbit([0, 1.55, 0.5], 2.6, -6, 2, 34)],
    actors: (c) => [toon(genghis, 0, 0.5, { mood: "happy", mouth: "grin", rArm: A([100, 60]), look: [-0.2, 0] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("pray for the khan", cue("prayed for the Khan", c.start - 1), 90, 170, { size: 70 })],
  },
  // "He even exempted priests and monks from taxes, essentially hedging his bets with every god on Earth."
  {
    at: "He even exempted",
    set: camp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 8, 0, 5, 40), orbit([0, 1.4, 3.6], 7.4, 0, 5, 40)],
    actors: (c) => [
      toon(herder(40, { hat: "fur", coat: "#7a5a3e" }), -2.6, 3.6, { mood: "neutral", mouth: "flat", rProp: "scroll", rArm: A([60, 60]), look: [0.8, 0] }, { frame: T(c), seed: 610 }),
      toon(monk, -0.4, 3.6, { mood: "happy", mouth: "grin", look: [-0.6, 0] }, { frame: T(c), seed: 602, flip: true }),
      toon(priest, 1.4, 3.8, { mood: "happy", mouth: "grin", look: [-0.6, 0] }, { frame: T(c), seed: 600, flip: true }),
    ],
    labels: (c) => [L("tax: 0", cue("from taxes", c.start - 1), 1300, 170, { size: 90 }), L("hedging his bets", cue("hedging", c.start - 1), 90, 170, { size: 66 })],
  },
];

export const PART7_END = cue("To command armies") - 0.3;
export const P7_MUSIC: [number, number, string][] = [
  [cue("Now add the weapon") - 1, cue("Under the hood"), "war"],
  [cue("Under the hood"), cue("Here was the genius"), "court"],
  [cue("Here was the genius"), cue("To lock the empire"), "dark"],
  [cue("To lock the empire"), cue("To command armies") - 1, "court"],
];
export const P7_SFX: [number, string, number, number?][] = [
  [cue("It was short enough") + 1.0, "arrow.mp3", 0.18],
  [cue("punching through"), "arrow1.mp3", 0.18],
  [cue("could fire backward") + 0.8, "arrow.mp3", 0.16],
  [cue("A Mongol vanguard"), "sword-swish-synth.mp3", 0.16],
  [cue("fake panic"), "gallop-synth.mp3", 0.14, 3],
  [cue("Enemy knights"), "gallop-synth1.mp3", 0.16, 4],
  [cue("while hidden flanks"), "gallop-synth2.mp3", 0.16, 4],
  [cue("It worked in China"), "whoosh-soft-synth.mp3", 0.14],
  [cue("He scrapped") + 0.5, "whoosh-soft-synth1.mp3", 0.14],
  [cue("his entire squad"), "sword-swish-synth.mp3", 0.16],
  [cue("To lock the empire"), "creak.mp3", 0.12],
];
