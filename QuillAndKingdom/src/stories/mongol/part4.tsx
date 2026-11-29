// 06 Mongol Empire — PART 4 ("As a young man" → "Blood brothers became bitter enemies"): Borte and the sable coat,
// Toghrul the patron, the Merkit raid, Jamukha the anda, Borte's rescue, Jochi, the split with Jamukha, the merit army.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, baby, corpse, fire, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { CAST, CLANS, clanRider, herder, sibling } from "./cast";
import { Ger, GerInside, GraveMountain, Moon, Steppe, STEPPE_FIRE } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };

// ---------- overlays ----------
// Black sable fur coat (2D, drawn at a projected point; s = pixels per metre-ish scale)
const SableCoat: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`} style={SH}>
    <path d="M -60 -90 L -20 -100 L 0 -80 L 20 -100 L 60 -90 L 110 -10 L 80 10 L 60 -20 L 66 110 L -66 110 L -60 -20 L -80 10 L -110 -10 Z" fill="#1f1b1d" stroke="#0c0a0b" strokeWidth={5} strokeLinejoin="round" />
    <path d="M -20 -100 L 0 -80 L 20 -100 L 8 110 L -8 110 Z" fill="#2c2628" />
    <path d="M -64 100 Q 0 122 64 100" stroke="#3d3537" strokeWidth={16} fill="none" strokeLinecap="round" />
    <path d="M -24 -98 Q 0 -70 24 -98" stroke="#4a4144" strokeWidth={14} fill="none" strokeLinecap="round" />
    {[[-40, -40], [30, -20], [-30, 30], [36, 50], [-10, 70], [10, -50], [-50, 80], [45, 85]].map(([fx, fy], i) => (
      <path key={i} d={`M ${fx} ${fy} q 6 -10 12 0 q 6 -10 12 0`} stroke="#5a5054" strokeWidth={3} fill="none" />
    ))}
    <circle cx={-4} cy={-30} r={5} fill="#f2c14e" />
    <circle cx={-4} cy={10} r={5} fill="#f2c14e" />
    <circle cx={-4} cy={50} r={5} fill="#f2c14e" />
  </g>
);

const Coin: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <g transform={`translate(${x} ${y - k * 30}) scale(${0.6 + 0.4 * clamp01(k * 3)})`} opacity={clamp01(k * 4)} style={SH}>
    <circle r={70} fill="#f2c14e" stroke="#a87a1e" strokeWidth={8} />
    <circle r={50} fill="none" stroke="#c99a2e" strokeWidth={5} />
    <text y={24} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={70} fill="#8a5a12">
      $
    </text>
  </g>
);

// Knucklebones (shagai): four little ankle bones swapped between two hands
const Shagai: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <g transform={`translate(${x} ${y})`} style={SH}>
    {[0, 1, 2, 3].map((i) => {
      const dx = (i - 1.5) * 70;
      const hop = Math.sin(clamp01(k * 1.4 - i * 0.1) * Math.PI) * 60;
      return (
        <g key={i} transform={`translate(${dx} ${-hop}) rotate(${i * 25 + k * 90})`}>
          <path d="M -26 -14 Q -30 -30 -12 -26 Q 0 -36 12 -26 Q 30 -30 26 -14 Q 34 0 26 14 Q 30 30 12 26 Q 0 36 -12 26 Q -30 30 -26 14 Q -34 0 -26 -14 Z" fill="#f4ead2" stroke="#8a7350" strokeWidth={4} />
          <ellipse cx={0} cy={0} rx={9} ry={6} fill="#d8c8a2" />
        </g>
      );
    })}
  </g>
);

// The old steppe order as a pyramid; tear = 0..1 rips it in two
const Pyramid: React.FC<{ k: number; tear?: number; x?: number; y?: number }> = ({ k, tear = 0, x = 520, y = 560 }) => {
  const rows = [
    { t: "ARISTOCRATS", c: "#7a3f9a", w: 260 },
    { t: "warriors", c: "#2f5fa8", w: 470 },
    { t: "COMMONERS", c: "#8a6a4a", w: 680 },
  ];
  const half = (side: -1 | 1) => (
    <g transform={`translate(${side * tear * 160} ${tear * 120}) rotate(${side * tear * 14})`}>
      <clipPath id={`pyr${side}`}>
        <path d={side < 0 ? "M -400 -300 L 8 -300 L -14 -120 L 12 30 L -10 300 L -400 300 Z" : "M 400 -300 L 8 -300 L -14 -120 L 12 30 L -10 300 L 400 300 Z"} />
      </clipPath>
      <g clipPath={`url(#pyr${side})`}>
        {rows.map((r, i) => {
          const op = clamp01(k * 3 - i * 0.7);
          return (
            <g key={i} opacity={op}>
              <rect x={-r.w / 2} y={-240 + i * 160} width={r.w} height={140} rx={14} fill={r.c} stroke="#2b211b" strokeWidth={6} />
              <text y={-152 + i * 160} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={52} fill="#fff">
                {r.t}
              </text>
            </g>
          );
        })}
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y})`} style={SH} opacity={1 - clamp01((tear - 0.7) * 3)}>
      {half(-1)}
      {half(1)}
    </g>
  );
};

// Ticking bomb with a burning fuse
const Bomb: React.FC<{ x: number; y: number; t: number; k: number }> = ({ x, y, t, k }) => {
  const fuse = 1 - clamp01(k) * 0.6;
  const sc = 1 + Math.sin(t * 12) * 0.03;
  return (
    <g transform={`translate(${x} ${y}) scale(${sc})`} style={SH}>
      <circle r={110} fill="#2b2b33" stroke="#111" strokeWidth={8} />
      <ellipse cx={-38} cy={-40} rx={28} ry={18} fill="#5a5a66" />
      <rect x={-30} y={-140} width={60} height={40} rx={8} fill="#3a3a44" stroke="#111" strokeWidth={6} />
      <path d={`M 0 -140 Q ${30 * fuse} ${-200 * fuse} ${70 * fuse} ${-190 * fuse}`} stroke="#c9a37a" strokeWidth={8} fill="none" />
      <circle cx={70 * fuse} cy={-190 * fuse} r={16 + Math.sin(t * 30) * 5} fill="#ffcf3a" />
      <circle cx={70 * fuse} cy={-190 * fuse} r={8} fill="#fff6d0" />
    </g>
  );
};

// Army size bar that doubles with every victory
const ArmyBar: React.FC<{ k: number }> = ({ k }) => {
  const steps = Math.min(3, Math.floor(k * 4));
  const n = 2 ** steps;
  return (
    <g transform="translate(110 200)" style={SH}>
      <text x={0} y={0} fontFamily={LABEL_FONT} fontWeight={800} fontSize={60} fill="#fff">
        {`army ×${n}`}
      </text>
      {Array.from({ length: n }).map((_, i) => (
        <g key={i} transform={`translate(${(i % 4) * 90} ${40 + Math.floor(i / 4) * 110})`}>
          <circle cx={30} cy={24} r={18} fill="#f2c14e" stroke="#2b211b" strokeWidth={4} />
          <path d="M 6 96 L 12 50 Q 30 40 48 50 L 54 96 Z" fill="#2f5fa8" stroke="#2b211b" strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};

// ---------- sets / lights ----------
const camp = () => <Steppe />;
const borteCamp = () => <Steppe banners="#c8302c" />;
const kereitCamp = () => <Steppe banners="#e8a23a" />;
const merkitCamp = () => <Steppe banners="#3e8c5a" />;
const openSteppe = () => <Steppe camp={false} />;
const nightCamp = () => (
  <group>
    <Steppe banners="#3e8c5a" />
    <Moon p={[-30, 26, -90]} r={5} />
  </group>
);
const gerLight = (c: { t: number }) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />;
const fireLight = (c: { t: number }) => (
  <>
    <pointLight position={[-6, 2.5, -2]} color="#ff8a3c" intensity={30 + Math.sin(c.t * 11) * 4} distance={18} />
    <pointLight position={[7.5, 2.5, -2.5]} color="#ff9a4c" intensity={26 + Math.sin(c.t * 9 + 1) * 4} distance={18} />
    <pointLight position={[0, 3, 5]} color="#ffd0a0" intensity={14} distance={16} />
  </>
);
const tintPast = "rgba(240,200,140,0.18)";

const T = (c: ShotCtx) => c.frame; // shorthand for frame in toon options

export const SHOTS_P4: ShotDef[] = [
  // "As a young man, Temujin rode back to Borte's family."
  {
    at: "As a young man",
    set: borteCamp,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-9 + c.lt * 1.6, 2.0, 13], target: [-6 + c.lt * 1.6, 1.3, 2], fov: 40 }),
    actors: (c) => [horse(HORSES.white, -10 + c.lt * 1.9, 5, { gait: "walk", phase: c.t * 7, frame: T(c), rider: { l: CAST.temujinYoung, a: { mood: "happy", mouth: "smile", look: [0.6, 0] } } })],
    labels: (c) => [L("temujin, grown up", c.start + 0.3, 90, 170, { size: 72 }), L("borte's family", cue("Borte's family", c.start - 1), 1200, 170, { size: 64 })],
  },
  // "To their credit, they kept their word, and the two married."
  {
    at: "To their credit",
    set: borteCamp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0.5, 1.3, 4.0], 9, -8, 5, 40), orbit([0.5, 1.3, 4.0], 8, -4, 5, 40)],
    actors: (c) => [
      toon(CAST.deiSechen, -1.6, 3.6, { mood: "happy", mouth: "smile", rArm: A([60, 30]), look: [0.8, 0] }, { frame: T(c), seed: 70 }),
      toon(CAST.temujinYoung, 1.6, 3.8, { mood: "happy", mouth: "smile", look: [-0.8, 0] }, { frame: T(c), seed: 81, flip: true }),
    ],
    labels: (c) => [L("they kept their word", cue("kept their word", c.start - 1), 90, 170, { size: 64 })],
  },
  {
    at: "and the two married",
    set: borteCamp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 4.0], 6.5, 0, 5, 38), orbit([0, 1.4, 4.0], 5.8, 0, 5, 38)],
    actors: (c) => [
      toon(CAST.temujinYoung, -0.75, 4.0, { mood: "happy", mouth: "grin", rArm: A([30, 20]), look: [0.6, 0] }, { frame: T(c), seed: 81 }),
      toon(CAST.borte, 0.75, 4.0, { mood: "happy", mouth: "smile", lArm: A([30, 20]), look: [-0.6, 0] }, { frame: T(c), seed: 71, flip: true }),
    ],
    over: (c, project) => {
      const p = project([0, 2.55, 4.0]);
      return (
        <path transform={`translate(${p.x} ${p.y - 40 - Math.sin(c.lt * 4) * 8}) scale(${0.8 + 0.2 * clamp01(c.lt * 3)})`} d="M 0 30 C -70 -20 -40 -80 0 -42 C 40 -80 70 -20 0 30 Z" fill="#e0453a" stroke="#fff" strokeWidth={6} opacity={clamp01(c.lt * 3)} style={SH} />
      );
    },
    labels: (c) => [L("married", c.start + 0.3, 90, 170, { size: 84 })],
  },
  // "Borte brought a single luxury wedding gift: a coat made of black sable fur."
  {
    at: "Borte brought",
    set: borteCamp,
    sky: "day",
    range: "steppe",
    blur: 2,
    cam: [orbit([0.3, 1.35, 4.0], 4.6, -10, 4, 36), orbit([0.3, 1.35, 4.0], 4.2, -6, 4, 36)],
    actors: (c) => [toon(CAST.borte, 0.9, 4.0, { mood: "happy", mouth: "smile", lArm: A([70, 60]), rArm: A([70, 60]), look: [-0.6, 0.2] }, { frame: T(c), seed: 71, flip: true })],
    over: (c, project) => {
      const p = project([0.38, 1.0, 4.25]);
      return <SableCoat x={p.x} y={p.y} s={p.ppm / 270} rot={Math.sin(c.lt * 3) * 3} />;
    },
    labels: (c) => [L("wedding gift", c.start + 0.4, 90, 170, { size: 72 })],
  },
  {
    at: "a coat made",
    set: borteCamp,
    sky: "day",
    range: "steppe",
    blur: 8,
    cam: [orbit([0, 1.3, 4], 4, 0, 3, 36), orbit([0, 1.3, 4], 3.8, 0, 3, 36)],
    over: (c) => <SableCoat x={960} y={560} s={2.2 + c.k * 0.15} rot={Math.sin(c.lt * 2) * 2} />,
    labels: (c) => [L("black sable fur", c.start + 0.3, 90, 170, { size: 80 })],
  },
  // "It looked like a fancy jacket. Temujin saw a political investment."
  {
    at: "It looked like",
    set: borteCamp,
    sky: "day",
    range: "steppe",
    blur: 2,
    cam: [orbit([-0.6, 1.4, 4.0], 4.8, 10, 4, 36), orbit([-0.6, 1.4, 4.0], 4.4, 8, 4, 36)],
    actors: (c) => [toon(CAST.temujinYoung, -0.9, 4.0, { mood: "happy", mouth: "smile", rArm: A([70, 60]), look: [0.7, 0.3] }, { frame: T(c), seed: 81 })],
    over: (c, project) => {
      const p = project([-0.42, 1.0, 4.25]);
      return <SableCoat x={p.x} y={p.y} s={p.ppm / 270} />;
    },
    labels: (c) => [L("a fancy jacket?", c.start + 0.3, 1220, 170, { size: 70 })],
  },
  {
    at: "Temujin saw",
    set: borteCamp,
    sky: "day",
    range: "steppe",
    blur: 4,
    cam: [orbit([-0.9, 1.6, 4.0], 2.9, 8, 2, 34), orbit([-0.9, 1.6, 4.0], 2.6, 6, 2, 34)],
    actors: (c) => [toon(CAST.temujinYoung, -0.9, 4.0, { mood: "sly", mouth: "smirk", rArm: A([70, 60]), look: [0.8, -0.2] }, { frame: T(c), seed: 81 })],
    over: (c) => <Coin x={1500} y={560} k={c.lt} />,
    labels: (c) => [L("a political investment", cue("political investment", c.start - 1), 90, 170, { size: 70 })],
  },
  // "He immediately rode to Toghrul, the powerful khan of the Kereit tribe ..."
  {
    at: "He immediately rode",
    set: kereitCamp,
    sky: "day",
    range: "steppe",
    cam: [orbit([1, 1.6, 2], 15, 15, 8, 40), orbit([1, 1.6, 2], 13, 10, 7, 40)],
    actors: (c) => [
      toon(CAST.toghrul, 2.2, 3.2, { mood: "smug", mouth: "smirk", look: [-0.8, 0] }, { h: 1.85, frame: T(c), seed: 140, flip: true }),
      toon(clanRider(3, 0), 3.6, 2.4, { mood: "neutral", mouth: "flat", rProp: "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 141, flip: true }),
      toon(clanRider(3, 1), 0.8, 2.2, { mood: "neutral", mouth: "flat", rProp: "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 142, flip: true }),
      horse(HORSES.white, -7 + Math.min(1, c.lt / 2.4) * 5.6, 4.4, { gait: c.lt < 2.4 ? "gallop" : "stand", phase: c.t * 10, frame: T(c), rider: { l: CAST.temujinYoung, a: { mood: "happy", mouth: "smile" } } }),
    ],
    labels: (c) => [L("toghrul, khan of the kereits", cue("Toghrul", c.start - 1), 90, 170, { size: 64 })],
  },
  // "who had once been his father's blood brother"
  {
    at: "who had once",
    set: kereitCamp,
    sky: "dusk",
    range: "steppe",
    tint: tintPast,
    cam: [orbit([0, 1.4, 3.8], 6.2, 0, 5, 38), orbit([0, 1.4, 3.8], 5.6, 0, 5, 38)],
    actors: (c) => [
      toon(CAST.yesugei, -0.7, 3.8, { mood: "happy", mouth: "grin", rArm: A([70, 10]), look: [0.8, 0] }, { frame: T(c), seed: 50 }),
      toon({ ...CAST.toghrul, hair: "#1f1a17", beardColor: "#1f1a17" }, 0.7, 3.8, { mood: "happy", mouth: "grin", lArm: A([70, 10]), look: [-0.8, 0] }, { frame: T(c), seed: 140, flip: true }),
    ],
    labels: (c) => [L("years ago", c.start + 0.2, 90, 170, { size: 64 }), L("his father's blood brother", cue("blood brother", c.start - 1), 90, 980, { size: 64 })],
  },
  // "and handed over the black sable coat."
  {
    at: "and handed over",
    set: kereitCamp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 6.0, -6, 5, 38), orbit([0, 1.4, 3.6], 5.4, -3, 5, 38)],
    actors: (c) => [
      toon(CAST.temujinYoung, -1.0, 3.6, { mood: "happy", mouth: "smile", lArm: A([80, 20]), rArm: A([80, 20]), look: [0.8, 0] }, { frame: T(c), seed: 81 }),
      toon(CAST.toghrul, 1.1, 3.6, { mood: c.lt > 1 ? "happy" : "surprised", mouth: c.lt > 1 ? "grin" : "o", lArm: A([60, 40]), look: [-0.8, 0.2] }, { h: 1.85, frame: T(c), seed: 140, flip: true }),
    ],
    over: (c, project) => {
      const p = project([0.05 + Math.min(1, c.lt / 1.4) * 0.35, 1.25, 3.7]);
      return <SableCoat x={p.x} y={p.y} s={p.ppm / 250} />;
    },
  },
  // "In return, Toghrul agreed to become Temujin's patron."
  {
    at: "In return",
    set: kereitCamp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.5, 3.6], 7.5, 8, 6, 38), orbit([0, 1.5, 3.6], 6.8, 4, 6, 38)],
    actors: (c) => [
      toon(CAST.temujinYoung, -0.7, 3.8, { mood: "happy", mouth: "grin", look: [0.6, -0.2] }, { frame: T(c), seed: 81 }),
      toon({ ...CAST.toghrul, cloak: "#1f1b1d" }, 0.8, 3.5, { mood: "happy", mouth: "grin", lArm: A([110, 30]), look: [-0.6, 0] }, { h: 1.85, frame: T(c), seed: 140, flip: true }),
      toon(clanRider(3, 0), 2.6, 2.6, { mood: "happy", mouth: "smile", rProp: "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 141, flip: true }),
      toon(clanRider(3, 2), -2.6, 2.6, { mood: "happy", mouth: "smile", rProp: "banner", rArm: A([12, 40]) }, { frame: T(c), seed: 143 }),
    ],
    labels: (c) => [L("patron", cue("patron", c.start - 1), 90, 170, { size: 84 })],
  },
  // "It was the smartest move of his life— because days later, disaster struck."
  {
    at: "It was the smartest",
    set: kereitCamp,
    sky: "day",
    range: "steppe",
    blur: 4,
    cam: [orbit([-0.7, 1.6, 3.8], 2.8, 6, 2, 34), orbit([-0.7, 1.6, 3.8], 2.5, 4, 2, 34)],
    actors: (c) => [toon(CAST.temujinYoung, -0.7, 3.8, { mood: "smug", mouth: "grin", rArm: A([120, 60]), look: [0.4, -0.3] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("smartest move", c.start + 0.3, 1180, 170, { size: 72 })],
  },
  {
    at: "because days later",
    set: camp,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.5, 0], 20, 0, 10, 40), orbit([0, 1.5, 0], 18, 0, 9, 40)],
    actors: (c) => [fire(STEPPE_FIRE, c.t, 0.9), smoke([0, 0.9, 1.5], c.t, 0, 0.8)],
    labels: (c) => [L("days later", c.start + 0.2, 90, 170, { size: 84 }), L("disaster", cue("disaster struck", c.start - 1), 90, 280, { size: 84 })],
  },
  // "Remember how Temujin's father had originally kidnapped Temujin's mother decades earlier?"
  {
    at: "Remember how",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    tint: tintPast,
    cam: (c) => ({ pos: [-3 + c.lt * 3, 2.0, 12], target: [-3 + c.lt * 3, 1.2, 0], fov: 40 }),
    actors: (c) => {
      const x = -6 + c.lt * 3.6;
      return [
        horse(HORSES.bay, x + 3, 2, { gait: "gallop", phase: c.t * 10, frame: T(c), rider: { l: CAST.yesugei, a: { mood: "smug", mouth: "grin", rArm: A([60, 40]) } } }),
        horse(HORSES.grey, x, 3, { gait: "gallop", phase: c.t * 10 + 1, frame: T(c), rider: { l: CAST.hoelun, a: { mood: "scared", mouth: "o", tied: true } } }),
      ];
    },
    labels: (c) => [L("years earlier: yesugei kidnaps hoelun", c.start + 0.3, 90, 170, { size: 58 })],
  },
  // "The tribe he stole her from— the Merkits— never forgot."
  {
    at: "The tribe he stole",
    set: merkitCamp,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 9, 0, 5, 40), orbit([0, 1.4, 3.6], 8, 0, 5, 40)],
    actors: (c) =>
      [0, 1, 2, 3].map((i) =>
        toon(clanRider(2, i), -2.4 + i * 1.6, 3.6 + (i % 2) * 0.4, { mood: "angry", mouth: "grit", rProp: i % 2 ? "bow" : "spear", rArm: A([12, 40]), look: [0, -0.2] }, { frame: T(c), seed: 150 + i, flip: i > 1 }),
      ),
    labels: (c) => [L("the merkits", cue("the Merkits", c.start - 1), 90, 170, { size: 80 }), L("never forgot", cue("never forgot", c.start - 1), 1260, 170, { size: 70 })],
  },
  // "At dawn, three hundred Merkit horsemen thundered into Temujin's camp."
  {
    at: "At dawn",
    set: camp,
    sky: "dusk",
    range: "steppe",
    cam: (c) => ({ pos: [-18 + c.lt * 5.5, 2.6, 16], target: [-16 + c.lt * 5.5, 1.2, 2], fov: 44 }),
    actors: (c) => {
      const x = -16 + c.lt * 5.5;
      return Array.from({ length: 9 }).map((_, i) =>
        horse([HORSES.black, HORSES.bay, HORSES.dun][i % 3], x + (i % 3) * 2.4 - Math.floor(i / 3) * 2.8, 2.5 + (i % 3) * 1.6 + Math.floor(i / 3) * 0.4, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: clanRider(2, i), a: { mood: "angry", mouth: "shout", rProp: i % 2 ? "bow" : "sword", rArm: A([i % 2 ? 60 : 140, 20]) } } }),
      );
    },
    labels: (c) => [L("dawn", c.start + 0.2, 90, 170, { size: 80 }), L("300 merkit horsemen", cue("three hundred", c.start - 1), 90, 280, { size: 70 })],
  },
  // "Temujin barely escaped into the sacred mountain of Burkhan Khaldun."
  {
    at: "Temujin barely",
    set: () => <GraveMountain />,
    sky: "dusk",
    range: "alpine",
    fog: [30, 160],
    cam: [orbit([0, 3, -6], 22, 0, 6, 40), orbit([0, 3, -6], 19, 0, 5, 40)],
    actors: (c) => [horse(HORSES.white, -1 + c.lt * 0.6, 2 - c.lt * 1.4, { gait: "gallop", phase: c.t * 10, frame: T(c), rider: { l: CAST.temujinYoung, a: { mood: "scared", mouth: "o", look: [0.4, -0.4] } } })],
    labels: (c) => [L("burkhan khaldun", cue("Burkhan", c.start - 1), 90, 170, { size: 76 }), L("sacred mountain", cue("sacred mountain", c.start - 1), 90, 270, { size: 60 })],
  },
  // "Borte wasn't so lucky. They took her."
  {
    at: "Borte wasn't",
    set: camp,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.4, 4], 8, -10, 5, 38), orbit([0, 1.4, 4], 7.2, -6, 5, 38)],
    actors: (c) => [
      toon(CAST.borte, 0, 4.2, { mood: "scared", mouth: "shout", tied: true, look: [-0.5, -0.2], sweat: true }, { frame: T(c), seed: 71 }),
      toon(clanRider(2, 0), -1.5, 4.0, { mood: "smug", mouth: "grin", rProp: "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 150 }),
      toon(clanRider(2, 1), 1.5, 4.0, { mood: "angry", mouth: "grit", rProp: "sword", rArm: A([40, 30]) }, { frame: T(c), seed: 151, flip: true }),
      fire([-6, 0.3, -2], c.t, 1.4, 2),
    ],
    labels: (c) => [L("they took her", cue("They took her", c.start - 1), 90, 170, { size: 76 })],
  },
  // "A weaker man would have cut his losses. Temujin cashed in his favors."
  {
    at: "A weaker man",
    set: () => <GraveMountain />,
    sky: "dusk",
    range: "alpine",
    fog: [30, 160],
    cam: [orbit([0, 1.4, 3], 7, 10, 5, 38), orbit([0, 1.4, 3], 6.2, 6, 5, 38)],
    actors: (c) => [toon(CAST.temujinYoung, 0, 3, { mood: "sad", mouth: "frown", look: [0, 0.4] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("give up?", c.start + 0.3, 1300, 170, { size: 76 })],
  },
  {
    at: "Temujin cashed",
    set: () => <GraveMountain />,
    sky: "day",
    range: "alpine",
    blur: 4,
    cam: [orbit([0, 1.6, 3], 2.8, -6, 2, 34), orbit([0, 1.6, 3], 2.5, -4, 2, 34)],
    actors: (c) => [toon(CAST.temujinYoung, 0, 3, { mood: "angry", mouth: "grit", rArm: A([150, 30]), look: [0.3, -0.3] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("call in the favors", c.start + 0.3, 90, 170, { size: 70 })],
  },
  // "He rallied Toghrul's warriors"
  {
    at: "He rallied",
    set: kereitCamp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.6, 3], 12, -15, 6, 40), orbit([0, 1.6, 3], 10.5, -10, 6, 40)],
    actors: (c) => [
      toon(CAST.toghrul, -2.8, 3.4, { mood: "happy", mouth: "grin", rArm: A([140, 20]) }, { h: 1.85, frame: T(c), seed: 140 }),
      ...[0, 1, 2, 3, 4].map((i) => horse([HORSES.white, HORSES.dun, HORSES.grey][i % 3], -0.6 + i * 1.7, 2.4 + (i % 2) * 1.3, { frame: T(c), flip: true, rider: { l: clanRider(3, i), a: { mood: "angry", mouth: "shout", rProp: i % 2 ? "bow" : "spear", rArm: A([i % 2 ? 60 : 140, 30]) } } })),
    ],
    labels: (c) => [L("toghrul's warriors", c.start + 0.3, 90, 170, { size: 72 })],
  },
  // "and called on his childhood best friend— a charismatic young noble named Jamukha."
  {
    at: "and called on",
    set: () => <Steppe banners="#2fa4b5" />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.8], 6.4, 8, 5, 38), orbit([0, 1.4, 3.8], 5.6, 4, 5, 38)],
    actors: (c) => [
      toon(CAST.temujinYoung, -1.0, 3.8, { mood: "happy", mouth: "grin", lArm: A([100, 40]), look: [0.8, 0] }, { frame: T(c), seed: 81 }),
      toon(CAST.jamukha, 1.0, 3.8, { mood: c.t > cue("charismatic", c.start - 1) ? "smug" : "happy", mouth: "grin", rArm: A([140, 30]), look: [-0.8, -0.1] }, { frame: T(c), seed: 160, flip: true }),
    ],
    labels: (c) => [L("childhood best friend", c.start + 0.3, 90, 170, { size: 64 }), L("jamukha", cue("Jamukha", c.start - 1), 1300, 280, { to: [1.0, 2.0, 3.8], from: [1360, 310], size: 76 })],
  },
  // "Years earlier, Temujin and Jamukha had traded knucklebones"
  {
    at: "Years earlier",
    set: () => <Steppe winter />,
    sky: "day",
    range: "steppe",
    tint: tintPast,
    cam: [orbit([0, 0.9, 4], 5, 0, 5, 38), orbit([0, 0.9, 4], 4.5, 0, 5, 38)],
    actors: (c) => [
      toon(CAST.temujinKid, -0.75, 4, { mood: "happy", mouth: "grin", rArm: A([70, 40]), look: [0.8, 0.3] }, { h: 1.15, frame: T(c), seed: 20 }),
      toon(CAST.jamukhaKid, 0.75, 4, { mood: "happy", mouth: "grin", lArm: A([70, 40]), look: [-0.8, 0.3] }, { h: 1.15, frame: T(c), seed: 161, flip: true }),
    ],
    over: (c, project) => {
      const p = project([0, 0.9, 4.1]);
      return <Shagai x={p.x} y={p.y} k={c.lt / 2} />;
    },
    labels: (c) => [L("knucklebones", cue("knucklebones", c.start - 1), 90, 170, { size: 72 })],
  },
  // "and sworn an oath as anda— blood brothers for life."
  {
    at: "and sworn",
    set: () => <Steppe winter />,
    sky: "day",
    range: "steppe",
    tint: tintPast,
    cam: [orbit([0, 0.9, 4], 4.2, 0, 4, 36), orbit([0, 0.9, 4], 3.9, 0, 4, 36)],
    actors: (c) => [
      toon(CAST.temujinKid, -0.55, 4, { mood: "happy", mouth: "smile", rArm: A([75, 5]), look: [0.8, 0] }, { h: 1.15, frame: T(c), seed: 20 }),
      toon(CAST.jamukhaKid, 0.55, 4, { mood: "happy", mouth: "smile", lArm: A([75, 5]), look: [-0.8, 0] }, { h: 1.15, frame: T(c), seed: 161, flip: true }),
    ],
    labels: (c) => [L("anda", cue("anda", c.start - 1), 90, 170, { size: 100 }), L("= blood brothers for life", cue("blood brothers for", c.start - 1), 90, 290, { size: 60 })],
  },
  // "Together, their combined force smashed the Merkit camp at night."
  {
    at: "Together their",
    set: nightCamp,
    sky: "night",
    range: "steppe",
    lights: fireLight,
    cam: (c) => ({ pos: [-8 + c.lt * 2.4, 3.0, 17], target: [-4 + c.lt * 2.4, 1.2, 0], fov: 42 }),
    actors: (c) => {
      const x = -16 + c.lt * 5;
      return [
        fire([-6, 0.4, -2], c.t, 2.0, 1),
        fire([7.5, 0.4, -2.5], c.t, 2.0, 2),
        smoke([-6, 2.6, -3], c.t, 1, 2.2, "#3f3a36", 0.5),
        ...Array.from({ length: 6 }).map((_, i) =>
          horse([HORSES.white, HORSES.dun, HORSES.grey][i % 3], x + (i % 3) * 2.6, 3 + (i % 2) * 1.6 + Math.floor(i / 3) * 0.8, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: i === 0 ? CAST.temujinYoung : i === 1 ? CAST.jamukha : clanRider(i % 2 ? 3 : 0, i), a: { mood: "angry", mouth: "shout", rProp: i % 2 ? "sword" : "spear", rArm: A([140, 20]) } } }),
        ),
      ];
    },
    labels: (c) => [L("night attack", c.start + 0.3, 90, 170, { size: 76 })],
  },
  // "In the chaos of fleeing horses and burning tents,"
  {
    at: "In the chaos",
    set: nightCamp,
    sky: "night",
    range: "steppe",
    lights: fireLight,
    cam: [orbit([0, 1.6, -2], 18, -10, 7, 40), orbit([0, 1.6, -2], 16, -6, 6, 40)],
    actors: (c) => [
      fire([-6, 0.6, -4], c.t, 2.6, 1),
      fire([1, 0.8, -8], c.t, 3.0, 2),
      fire([7.5, 0.6, -4.5], c.t, 2.6, 3),
      smoke([-6, 3, -5], c.t, 1, 2.6, "#3f3a36", 0.55),
      smoke([1, 3.5, -9], c.t, 2, 3, "#3f3a36", 0.55),
      ...[0, 1, 2].map((i) => horse([HORSES.black, HORSES.bay, HORSES.grey][i], -8 + c.lt * 4.5 + i * 3, 3 + i * 1.1, { gait: "gallop", phase: c.t * 12 + i, frame: T(c) })),
    ],
    labels: (c) => [L("burning tents", cue("burning tents", c.start - 1), 90, 170, { size: 72 })],
  },
  // "Temujin rode through the smoke shouting Borte's name"
  {
    at: "Temujin rode through",
    set: nightCamp,
    sky: "night",
    range: "steppe",
    lights: fireLight,
    cam: (c) => ({ pos: [-2 + c.lt * 1.4, 1.9, 9.5], target: [-2 + c.lt * 1.4, 1.5, 3], fov: 38 }),
    actors: (c) => [
      smoke([-3 + c.lt * 1.4, 1.2, 4.5], c.t, 4, 2.0, "#55504c", 0.45),
      horse(HORSES.white, -2.2 + c.lt * 1.4, 3, { gait: "walk", phase: c.t * 8, frame: T(c), rider: { l: CAST.temujinYoung, a: { mood: "worried", mouth: "shout", rArm: A([30, 120]), look: [0.6, -0.2] } } }),
      fire([3, 0.4, -1], c.t, 1.6, 5),
    ],
    labels: (c) => [L("“borte!”", cue("shouting Borte's", c.start - 1), 1180, 220, { size: 90 })],
  },
  // "until she ran out of the dark and grabbed his reins."
  {
    at: "until she ran",
    set: nightCamp,
    sky: "night",
    range: "steppe",
    lights: fireLight,
    cam: [orbit([0.6, 1.4, 3.2], 6.4, 6, 5, 38), orbit([0.6, 1.4, 3.2], 5.8, 4, 5, 38)],
    actors: (c) => {
      const k = Math.min(1, c.lt / 1.6);
      return [
        horse(HORSES.white, -0.6, 3, { frame: T(c), rider: { l: CAST.temujinYoung, a: { mood: k >= 1 ? "happy" : "surprised", mouth: k >= 1 ? "grin" : "o", look: [0.8, 0.3] } } }),
        toon(CAST.borte, 3.2 - k * 1.9, 3.4, { walk: k < 1 ? c.t * 10 : undefined, mood: "happy", mouth: "open", lArm: A([k >= 1 ? 100 : 40, 20]), look: [-0.8, -0.3] }, { frame: T(c), seed: 71, flip: true }),
      ];
    },
  },
  // "She was safe."
  {
    at: "She was safe",
    set: openSteppe,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 5.6, 0, 4, 38), orbit([0, 1.4, 3.6], 5.0, 0, 4, 38)],
    actors: (c) => [
      toon(CAST.temujinYoung, -0.55, 3.6, { mood: "happy", mouth: "smile", rArm: A([50, 60]), look: [0.7, 0] }, { frame: T(c), seed: 81 }),
      toon(CAST.borte, 0.55, 3.6, { mood: "happy", mouth: "smile", lArm: A([50, 60]), look: [-0.7, 0] }, { frame: T(c), seed: 71, flip: true }),
    ],
    labels: (c) => [L("safe", c.start + 0.2, 90, 170, { size: 90 })],
  },
  // "Except nine months later, she gave birth to their first son, Jochi."
  {
    at: "Except nine",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0.2, 1.55, 3.9], target: [0, 1.15, 0.3], fov: 40 }, { pos: [0.15, 1.45, 3.2], target: [0.05, 1.12, 0.6], fov: 40 }],
    actors: (c) => [
      toon(CAST.borte, 0, 0.6, { mood: "happy", mouth: "smile", lArm: A([30, 105]), rArm: A([30, 105]), look: [0.2, 0.6], tilt: 4 }, { frame: T(c), seed: 71 }),
      baby(0.12, 0.5, 0.8, { skin: "#e0b088", wrap: "#2f5fa8", frame: T(c), scale: 0.78 }),
    ],
    labels: (c) => [L("9 months later", c.start + 0.2, 90, 170, { size: 72 }), L("jochi", cue("Jochi", c.start - 1), 1360, 300, { to: [0.25, 1.35, 0.8], from: [1400, 330], size: 80 })],
  },
  // "Everybody did the math."
  {
    at: "Everybody did",
    set: camp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 4], 7, 0, 5, 38), orbit([0, 1.4, 4], 6.3, 0, 5, 38)],
    actors: (c) => [0, 1, 2].map((i) => toon(herder(i + 6), -1.6 + i * 1.6, 4 + (i % 2) * 0.3, { mood: "sly", mouth: "flat", look: [i === 1 ? 0 : i ? -0.7 : 0.7, -0.2], rArm: i === 1 ? A([90, 120]) : undefined }, { frame: T(c), seed: 170 + i, flip: i === 2 })),
    over: (c) => (
      <g style={SH} opacity={clamp01(c.lt * 3)}>
        <text x={960} y={250} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={90} fill="#fff">
          {`capture + 9 months = ?`}
        </text>
      </g>
    ),
  },
  // "Whispers spread that Jochi's real father was a Merkit captor."
  {
    at: "Whispers spread",
    set: camp,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([-1, 1.5, 4], 5, 10, 4, 36), orbit([-1, 1.5, 4], 4.5, 8, 4, 36)],
    actors: (c) => [
      toon(herder(7), -1.6, 4, { mood: "sly", mouth: "smirk", rArm: A([100, 140]), look: [0.8, 0], tilt: 8 }, { frame: T(c), seed: 171 }),
      toon(herder(8, { hairStyle: "long", hat: "wrap", hatColor: "#e8a23a", moustache: undefined, beard: undefined, cheeks: true }), -0.5, 4, { mood: "surprised", mouth: "o", look: [-0.8, 0] }, { frame: T(c), seed: 172, flip: true }),
    ],
    over: (c) => (
      <g transform="translate(1600 560)" opacity={clamp01((c.lt - 0.8) * 3)} style={SH}>
        <circle r={190} fill="#f4efe3" stroke="#2b211b" strokeWidth={6} />
        <g transform="translate(0 150) scale(0.9)">
          <path d="M -90 0 Q -80 -120 0 -130 Q 80 -120 90 0 Z" fill={CLANS[2].coat} />
          <circle cx={0} cy={-200} r={70} fill="#2b2523" />
          <text x={0} y={-180} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={80} fill="#fff">
            ?
          </text>
        </g>
      </g>
    ),
    labels: (c) => [L("a merkit father?", cue("Merkit captor", c.start - 1), 1330, 250, { size: 62 })],
  },
  // "Temujin publicly shut the rumors down and raised Jochi as his own—"
  {
    at: "Temujin publicly",
    set: camp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 4], 7.5, -8, 5, 38), orbit([0, 1.4, 4], 6.8, -4, 5, 38)],
    actors: (c) => {
      const raise = c.t > cue("raised Jochi", c.start - 1);
      return [
        toon(CAST.temujinYoung, -1.0, 4, raise ? { mood: "happy", mouth: "smile", lArm: A([30, 105]), rArm: A([30, 105]), look: [0.2, 0.6] } : { mood: "angry", mouth: "shout", rArm: A([90, 0]), look: [0.8, 0] }, { frame: T(c), seed: 81 }),
        ...(raise ? [baby(-0.88, 1.0, 4.2, { skin: "#e0b088", wrap: "#2f5fa8", frame: T(c), scale: 0.78 })] : []),
        toon(herder(7), 1.4, 4, { mood: "scared", mouth: "o", look: [-0.8, 0], sweat: !raise }, { frame: T(c), seed: 171, flip: true }),
        toon(herder(8, { hairStyle: "long", hat: "wrap", hatColor: "#e8a23a", moustache: undefined, beard: undefined, cheeks: true }), 2.6, 4.2, { mood: "scared", mouth: "flat", look: [-0.8, 0] }, { frame: T(c), seed: 172, flip: true }),
      ];
    },
    labels: (c) => [L("my son.", cue("as his own", c.start - 1), 90, 170, { size: 80 })],
  },
  // "but that whispered doubt would sit like a ticking time bomb inside the Mongol royal family for thirty years."
  {
    at: "that whispered doubt",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0.2, 1.55, 4.2], target: [0, 1.15, 0.3], fov: 42 }, { pos: [0.2, 1.5, 3.8], target: [0, 1.15, 0.3], fov: 42 }],
    actors: (c) => [
      toon(CAST.borte, -0.9, 0.6, { mood: "worried", mouth: "flat", lArm: A([30, 105]), rArm: A([30, 105]), look: [0.4, 0.4] }, { frame: T(c), seed: 71 }),
      baby(-0.78, 0.5, 0.8, { skin: "#e0b088", wrap: "#2f5fa8", frame: T(c), scale: 0.78 }),
    ],
    over: (c) => <Bomb x={1420} y={560} t={c.t} k={c.k} />,
    labels: (c) => [L("ticking time bomb", cue("ticking time bomb", c.start - 1), 1080, 200, { size: 64 }), L("30 years", cue("thirty years", c.start - 1), 1240, 880, { size: 80 })],
  },
  // "For a short while, Temujin and Jamukha rode side by side, unstoppable."
  {
    at: "For a short while",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-4 + c.lt * 4.5, 1.9, 10], target: [-4 + c.lt * 4.5, 1.4, 2], fov: 40 }),
    actors: (c) => {
      const x = -4 + c.lt * 4.5;
      return [
        horse(HORSES.white, x - 1.2, 3.4, { gait: "gallop", phase: c.t * 10, frame: T(c), rider: { l: CAST.temujinYoung, a: { mood: "happy", mouth: "grin", rProp: "spear", rArm: A([60, 40]) } } }),
        horse(HORSES.black, x + 1.4, 2.4, { gait: "gallop", phase: c.t * 10 + 1.5, frame: T(c), rider: { l: CAST.jamukha, a: { mood: "happy", mouth: "grin", rProp: "bow", rArm: A([60, 20]) } } }),
      ];
    },
    labels: (c) => [L("unstoppable", cue("unstoppable", c.start - 1), 90, 170, { size: 80 })],
  },
  // "Then they realized they wanted completely different worlds."
  {
    at: "Then they realized",
    set: openSteppe,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.8], 6.5, 0, 4, 38), orbit([0, 1.4, 3.8], 7.2, 0, 4, 38)],
    actors: (c) => {
      const apart = Math.min(1, c.lt / 2.5);
      return [
        toon(CAST.temujinYoung, -0.8 - apart * 0.9, 3.8, { mood: "angry", mouth: "flat", look: [0.8, 0] }, { frame: T(c), seed: 81 }),
        toon(CAST.jamukha, 0.8 + apart * 0.9, 3.8, { mood: "angry", mouth: "flat", look: [-0.8, 0] }, { frame: T(c), seed: 160, flip: true }),
      ];
    },
    over: (c) => <path d={`M 960 ${120} L 960 ${120 + 840 * clamp01(c.lt / 1.5)}`} stroke="#fff" strokeWidth={8} strokeDasharray="30 20" opacity={0.9} />,
    labels: (c) => [L("different worlds", cue("different worlds", c.start - 1), 90, 170, { size: 72 })],
  },
  // "Jamukha believed in the old steppe order: aristocrats at the top, commoners at the bottom, plunder split by birthright."
  {
    at: "Jamukha believed",
    set: () => <Steppe banners="#2fa4b5" />,
    sky: "day",
    range: "steppe",
    cam: [orbit([2.6, 1.4, 4], 6.5, -12, 4, 38), orbit([2.6, 1.4, 4], 6.0, -10, 4, 38)],
    actors: (c) => [toon(CAST.jamukha, 3.2, 4, { mood: "smug", mouth: "smirk", lArm: A([110, 30]), look: [-0.8, -0.3] }, { frame: T(c), seed: 160, flip: true })],
    over: (c) => <Pyramid k={(c.t - c.start) / 3.5} />,
    labels: (c) => [L("plunder by birthright", cue("plunder split", c.start - 1), 120, 1000, { size: 58 })],
  },
  // "Temujin tore that rulebook to shreds."
  {
    at: "Temujin tore",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [orbit([2.6, 1.4, 4], 6.5, -12, 4, 38), orbit([2.6, 1.4, 4], 6.0, -10, 4, 38)],
    actors: (c) => [toon(CAST.temujinYoung, 3.2, 4, { mood: "angry", mouth: "grin", lArm: A([140, 20]), rArm: A([140, 20]), look: [-0.8, -0.3] }, { frame: T(c), seed: 81, flip: true })],
    over: (c) => <Pyramid k={1} tear={clamp01(c.lt / 1.4)} />,
  },
  // "He promoted shepherds, blacksmiths, and former enemies based purely on skill."
  {
    at: "He promoted",
    set: camp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 4], 9, 0, 5, 40), orbit([0, 1.4, 4], 8.2, 0, 5, 40)],
    actors: (c) => [
      toon(herder(2), -2.4, 4, { mood: "happy", mouth: "grin", rProp: "staff", rArm: A([12, 30]) }, { frame: T(c), seed: 180 }),
      toon(CAST.smith, 0, 4.2, { mood: "happy", mouth: "grin", rProp: "sword", rArm: A([60, 40]) }, { frame: T(c), seed: 181 }),
      toon(CAST.tatar, 2.4, 4, { mood: "happy", mouth: "smile", rProp: "bow", rArm: A([12, 30]) }, { frame: T(c), seed: 182, flip: true }),
    ],
    labels: (c) => [
      L("shepherds", cue("shepherds", c.start - 1), 120, 200, { size: 60 }),
      L("blacksmiths", cue("blacksmiths", c.start - 1), 760, 200, { size: 60 }),
      L("former enemies", cue("former enemies", c.start - 1), 1360, 200, { size: 60 }),
      L("promoted on skill", cue("purely on skill", c.start - 1), 120, 1000, { size: 64 }),
    ],
  },
  // "When he defeated a rival clan, he didn't enslave the commoners—"
  {
    at: "When he defeated",
    set: () => <Steppe banners="#7a3f9a" />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 4], 9, 10, 5, 40), orbit([0, 1.4, 4], 8.2, 6, 5, 40)],
    actors: (c) => [
      toon(CAST.temujinYoung, -2.6, 4, { mood: "angry", mouth: "flat", rProp: "sword", rArm: A([40, 30]), look: [0.8, 0] }, { frame: T(c), seed: 81 }),
      ...[0, 1, 2].map((i) => toon(herder(10 + i), 0 + i * 1.4, 4 + (i % 2) * 0.3, { mood: "scared", mouth: "o", lArm: A([140, 40]), rArm: A([140, 40]), look: [-0.8, 0] }, { frame: T(c), seed: 190 + i, flip: true })),
    ],
    labels: (c) => [L("no slaves", cue("enslave the commoners", c.start - 1), 90, 170, { size: 76 })],
  },
  // "he executed the treacherous aristocrats"
  {
    at: "he executed the",
    set: () => <Steppe banners="#7a3f9a" />,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.2, 4], 8, -10, 7, 40), orbit([0, 1.2, 4], 7.2, -6, 7, 40)],
    actors: (c) => [
      corpse(CAST.noble, -0.6, 4.2, { frame: T(c), seed: 200, pool: true }),
      corpse({ ...CAST.noble, coat: "#5b3f7a", hatColor: "#7a3f9a" }, 1.6, 4.6, { frame: T(c), seed: 201, k: -1, pool: true }),
      toon(clanRider(0, 1), -2.8, 3.8, { mood: "angry", mouth: "flat", rProp: "sword", rArm: A([20, 30]), look: [0.6, 0.4] }, { frame: T(c), seed: 202 }),
      toon(CAST.noble, 3.4, 3.6, { mood: "scared", mouth: "o", tied: true, sweat: true, look: [-0.6, 0.3] }, { frame: T(c), seed: 203, flip: true }),
    ],
    labels: (c) => [L("treacherous aristocrats: executed", cue("treacherous aristocrats", c.start - 1), 90, 170, { size: 60 })],
  },
  // "adopted the orphans into his mother's tent"
  {
    at: "adopted the orphans",
    set: () => (
      <group>
        <Steppe camp={false} />
        <Ger p={[-5.4, 0, -4.4]} face={0} />
      </group>
    ),
    sky: "day",
    range: "steppe",
    cam: [orbit([-5, 1.2, -1], 7, 10, 5, 38), orbit([-5, 1.2, -1], 6.3, 6, 5, 38)],
    actors: (c) => [
      toon({ ...CAST.hoelun, hair: "#8a8278" }, -5.4, -0.8, { mood: "happy", mouth: "smile", lArm: A([60, 30]), rArm: A([60, 30]), look: [0.6, 0.3] }, { frame: T(c), seed: 40 }),
      ...[0, 1, 2].map((i) => toon(sibling(i + 2), -4.0 + i * 0.9, -0.2 + (i % 2) * 0.4, { walk: c.lt < 1.4 ? c.t * 8 + i : undefined, mood: "happy", mouth: "smile", look: [-0.8, -0.2] }, { h: 1.0 + i * 0.12, frame: T(c), seed: 210 + i, flip: true })),
    ],
    labels: (c) => [L("orphans adopted", c.start + 0.3, 90, 170, { size: 70 }), L("hoelun", c.start + 0.6, 260, 360, { to: [-5.4, 1.9, -0.8], from: [300, 390], size: 60 })],
  },
  // "and folded the ordinary warriors directly into his ranks as equals."
  {
    at: "and folded",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.6, 3], 12, 0, 6, 40), orbit([0, 1.6, 3], 11, 0, 6, 40)],
    actors: (c) =>
      [0, 1, 2, 3, 4, 5].map((i) => {
        const clan = [0, 2, 1, 4, 0, 3][i];
        return toon(clanRider(clan, i), -4 + i * 1.6, 3 + (i % 2) * 0.4, { mood: "happy", mouth: "grin", rProp: i % 2 ? "bow" : "spear", rArm: A([12, 40]), look: [0, -0.2] }, { frame: T(c), seed: 220 + i });
      }),
    labels: (c) => [L("as equals", cue("as equals", c.start - 1), 90, 170, { size: 80 })],
  },
  // "Every victory didn't just weaken his enemies— it doubled his own army."
  {
    at: "Every victory",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [orbit([3, 1.6, 2], 16, -10, 8, 40), orbit([3, 1.6, 2], 14, -6, 8, 40)],
    actors: (c) => {
      const n = 2 + Math.min(3, Math.floor(c.k * 4)) * 3;
      return Array.from({ length: n }).map((_, i) =>
        horse([HORSES.white, HORSES.dun, HORSES.bay, HORSES.grey][i % 4], 1.5 + (i % 4) * 2.2, 0 + Math.floor(i / 4) * 2.0, { frame: T(c), flip: true, rider: { l: clanRider(i % 5, i), a: { mood: "happy", mouth: "grin", rProp: i % 2 ? "bow" : "spear", rArm: A([12, 40]) } } }),
      );
    },
    over: (c) => <ArmyBar k={c.k} />,
  },
  // "Commoners started sneaking out of Jamukha's camp at night to join Temujin."
  {
    at: "Commoners started",
    set: () => (
      <group>
        <Steppe banners="#2fa4b5" />
        <Moon p={[-30, 26, -90]} r={5} />
      </group>
    ),
    sky: "night",
    range: "steppe",
    lights: () => (
      <>
        <pointLight position={[0, 4, 6]} color="#cfe0ff" intensity={26} distance={22} />
        <pointLight position={[0, 1.2, 1.5]} color="#ff9a3c" intensity={14} distance={10} />
      </>
    ),
    cam: [orbit([2, 1.3, 3], 11, 20, 6, 40), orbit([2, 1.3, 3], 10, 14, 6, 40)],
    actors: (c) => [
      fire(STEPPE_FIRE, c.t, 0.9),
      ...[0, 1, 2].map((i) => toon(herder(13 + i), -1 + i * 1.3 + c.lt * 1.1, 3.6 + (i % 2) * 0.5, { walk: c.t * 7 + i, mood: "sly", mouth: "flat", look: [0.8, 0] }, { frame: T(c), seed: 230 + i })),
    ],
    labels: (c) => [L("jamukha's camp", c.start + 0.3, 90, 170, { size: 64 }), L("→ temujin", cue("to join Temujin", c.start - 1), 1360, 170, { size: 72 })],
  },
];

export const PART4_END = cue("Blood brothers became") - 0.3;
export const P4_MUSIC: [number, number, string][] = [
  [cue("disaster struck") - 1, cue("She was safe"), "war"],
  [cue("She was safe"), cue("Whispers spread"), "steppe"],
  [cue("Whispers spread"), cue("For a short while"), "dark"],
  [cue("For a short while"), cue("Blood brothers became") - 1, "steppe"],
];
export const P4_SFX: [number, string, number, number?][] = [
  [cue("As a young man"), "gallop-synth.mp3", 0.12, 3],
  [cue("He immediately rode"), "gallop-synth1.mp3", 0.14, 3],
  [cue("At dawn"), "gallop-synth2.mp3", 0.18, 4],
  [cue("Temujin barely") , "wind-synth.mp3", 0.12, 4],
  [cue("Together their"), "fire-synth.mp3", 0.12, 7],
  [cue("Together their") + 0.5, "gallop-synth.mp3", 0.16, 4],
  [cue("In the chaos"), "whoosh-soft-synth.mp3", 0.14],
  [cue("Temujin tore") + 0.3, "whoosh-soft-synth1.mp3", 0.16],
  [cue("he executed the") + 0.2, "sword-swish-synth.mp3", 0.18],
  [cue("Commoners started"), "wind-synth1.mp3", 0.1, 5],
];
