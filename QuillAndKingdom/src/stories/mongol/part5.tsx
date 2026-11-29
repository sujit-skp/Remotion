// 06 Mongol Empire — PART 5 ("Blood brothers became" → "Most conquerors would"): Dalan Balzhut, the lost decade,
// the Tatars, Toghrul's fake wedding feast, Jamukha betrayed (skit 2), his death, the 1206 Kurultai: Chinggis Khan.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Box, Cone, Cyl, V3 } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, corpse, fire, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { CAST, CLANS, clanRider, herder } from "./cast";
import { GerInside, GraveMountain, GreatWall, RiverValley, Steppe } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

// Temujin in his prime: lamellar armour + war helm (the "machine")
const temujinWar = { ...CAST.temujinYoung, hat: "helm" as const, hatColor: "#8f9aa4", hatTrim: "#c99a2e", plume: "#c8302c", armour: "lamellar" as const, armourColor: "#7a6a5a", beard: "goatee" as const };
const temujinKhan = { ...CAST.temujinYoung, beard: "goatee" as const, hatColor: "#c8302c", hatTrim: "#f2c14e", coat: "#2f5fa8", coat2: "#264d8a", trim: "#f2c14e", sash: "#f2c14e" };
const traitor = (i: number) => herder(20 + i, { garment: "rags", coat: ["#7a6a52", "#6b5a44"][i % 2], hat: "none", sash: "#3b2a1e" });
const jamukhaWorn = { ...CAST.jamukha, coat: "#3f8a96", hat: "none" as const };

// ---------- 3D props ----------
const Cauldron: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    {[0, 1, 2].map((i) => {
      const a = (i / 3) * Math.PI * 2;
      return <Cyl key={i} p={[Math.cos(a) * 0.55, 0.35, Math.sin(a) * 0.55]} rt={0.05} rb={0.05} h={0.7} seg={5} c="#3b2a1e" />;
    })}
    <Cyl p={[0, 0.95, 0]} rt={0.72} rb={0.5} h={0.75} seg={12} c="#33353a" />
    <Cyl p={[0, 1.34, 0]} rt={0.78} rb={0.78} h={0.06} seg={12} c="#4a4d54" />
  </group>
);

// rolled carpet (Jamukha's honourable death)
export const RugRoll: React.FC<{ p: V3; face?: number }> = ({ p, face = 0 }) => (
  <group position={p} rotation={[0, face, 0]}>
    <Cyl p={[0, 0.3, 0]} rt={0.3} rb={0.3} h={2.0} seg={10} c="#b8342e" r={[0, 0, Math.PI / 2]} />
    {[-0.7, 0, 0.7].map((x, i) => (
      <Cyl key={i} p={[x, 0.3, 0]} rt={0.32} rb={0.32} h={0.16} seg={10} c={i === 1 ? "#2f5fa8" : "#f2c14e"} r={[0, 0, Math.PI / 2]} />
    ))}
  </group>
);

// Nine white horsetail banner (tug)
const NineTails: React.FC<{ p: V3; k?: number }> = ({ p, k = 1 }) => (
  <group position={[p[0], p[1] + (k - 1) * 4, p[2]]}>
    <Cyl p={[0, 3, 0]} rt={0.07} rb={0.09} h={6} seg={6} c="#5b3a24" />
    <Cone p={[0, 6.25, 0]} rad={0.16} h={0.5} seg={6} c="#f2c14e" />
    <Cyl p={[0, 5.7, 0]} rt={0.9} rb={0.9} h={0.12} seg={12} c="#c99a2e" />
    {Array.from({ length: 9 }).map((_, i) => {
      const a = (i / 9) * Math.PI * 2;
      return <Cone key={i} p={[Math.cos(a) * 0.78, 4.95, Math.sin(a) * 0.78]} rad={0.16} h={1.4} seg={5} c="#f8f6f0" r={[Math.PI, 0, 0]} />;
    })}
  </group>
);

// assembly ground by the Onon: river valley + tents + the tug in the middle
export const Kurultai: React.FC<{ tug?: number }> = ({ tug = 1 }) => (
  <group>
    <RiverValley />
    {[[-9, -8], [-3, -9.5], [4, -9.5], [10, -8]].map(([x, z], i) => (
      <group key={i} position={[x, 0, z]}>
        <Cyl p={[0, 1.0, 0]} rt={2.0} rb={2.0} h={2.0} seg={14} c="#f4efe3" />
        <Cone p={[0, 2.6, 0]} rad={2.1} h={1.2} seg={14} c={["#c8302c", "#2f5fa8", "#e8a23a", "#3e8c5a"][i]} />
      </group>
    ))}
    <NineTails p={[0, 0, 1.0]} k={tug} />
  </group>
);

// ---------- overlays ----------
const Wheel: React.FC<{ k: number }> = ({ k }) => (
  <g transform="translate(1500 600)" style={SH}>
    <circle r={210} fill="none" stroke="#6b4429" strokeWidth={34} />
    {Array.from({ length: 8 }).map((_, i) => (
      <line key={i} x1={0} y1={0} x2={Math.cos((i / 8) * Math.PI * 2) * 200} y2={Math.sin((i / 8) * Math.PI * 2) * 200} stroke="#7a5233" strokeWidth={18} />
    ))}
    <circle r={44} fill="#5b3a24" />
    <rect x={-12} y={-64} width={24} height={36} fill="#c9a37a" stroke="#2b211b" strokeWidth={3} />
    <line x1={-380} y1={-46} x2={-380 + 620 * clamp01(k * 2)} y2={-46} stroke="#e0453a" strokeWidth={8} strokeDasharray="22 12" />
    <text x={-380} y={-74} fontFamily={LABEL_FONT} fontWeight={800} fontSize={42} fill="#fff">
      linchpin height
    </text>
  </g>
);

const Sun: React.FC<{ k: number }> = ({ k }) => (
  <g transform={`translate(1560 260) rotate(${k * 30})`} opacity={clamp01(k * 3)} style={SH}>
    {Array.from({ length: 12 }).map((_, i) => (
      <path key={i} d="M -14 -150 L 0 -200 L 14 -150 Z" fill="#ffcf3a" transform={`rotate(${i * 30})`} />
    ))}
    <circle r={130} fill="#ffcf3a" stroke="#e8a23a" strokeWidth={10} />
    <text y={22} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={64} fill="#8a5a12">
      ONE
    </text>
  </g>
);

const Pages: React.FC<{ k: number }> = ({ k }) => (
  <g transform="translate(960 560)" style={SH}>
    <path d="M -620 -330 L 0 -300 L 620 -330 L 620 330 L 0 360 L -620 330 Z" fill="#f7e8c6" stroke="#8a6a4a" strokeWidth={8} />
    <line x1={0} y1={-300} x2={0} y2={360} stroke="#c9a37a" strokeWidth={6} />
    {Array.from({ length: 9 }).map((_, i) => (
      <line key={i} x1={-560} y1={-240 + i * 64} x2={-560 + 480 * (i === 8 ? 0.4 : 1)} y2={-240 + i * 64} stroke="#8a7350" strokeWidth={10} strokeLinecap="round" opacity={i < 3 ? 1 : 0} />
    ))}
    <text x={310} y={-40} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={90} fill="#b8342e" opacity={clamp01(k * 3)}>
      1187
    </text>
    <text x={310} y={60} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={60} fill="#8a6a4a" opacity={clamp01(k * 3 - 0.5)}>
      … ? …
    </text>
    <text x={310} y={160} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={90} fill="#2f5fa8" opacity={clamp01(k * 3 - 1)}>
      1197?
    </text>
  </g>
);

const Gold: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <g transform={`translate(${x} ${y})`} opacity={clamp01(k * 3)} style={SH}>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${(i - 1) * 130} ${Math.sin(k * 6 + i) * 8})`}>
        <path d="M -50 40 Q -60 -30 -20 -40 L 20 -40 Q 60 -30 50 40 Z" fill="#c99a2e" stroke="#7a5a12" strokeWidth={5} />
        <path d="M -24 -40 L -16 -58 L 16 -58 L 24 -40" fill="#a87a1e" stroke="#7a5a12" strokeWidth={5} />
        <text y={20} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={44} fill="#fff6d0">
          $
        </text>
      </g>
    ))}
  </g>
);

// ---------- sets / lights ----------
const camp = () => <Steppe />;
const openSteppe = () => <Steppe camp={false} />;
const tatarCamp = () => <Steppe banners="#c8302c" />;
const gerSet = () => <GerInside />;
const gerLight = (c: { t: number }) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />;
const tintPast = "rgba(240,200,140,0.18)";

// the tent skit: Temujin (left, seated on a low stool), Jamukha tied (middle), the two traitors (right)
type Ctx = Parameters<NonNullable<ShotDef["actors"]>>[0];
const tem = (c: Ctx) =>
  toon(temujinKhan, -1.5, 0.5, { talk: c.talk("TEMUJIN"), mood: c.t > cue("Guards Execute") - 0.2 ? "angry" : c.t > cue("So if someone") ? "sly" : "neutral", mouth: "flat", rArm: c.t > cue("Guards Execute") ? A([100, 0]) : A([20, 30]), look: [0.8, 0] }, { frame: c.frame, seed: 81 });
const jam = (c: Ctx) => toon(jamukhaWorn, -0.15, 0.9, { mood: "sad", mouth: "frown", tied: true, look: [-0.6, 0.3] }, { frame: c.frame, seed: 160 });
const tr = (c: Ctx, i: number) => {
  const panic = c.t > cue("Guards Execute") + 0.4;
  return toon(traitor(i), 1.0 + i * 1.05, 0.6 + i * 0.25, { talk: i === 0 ? c.talk("TRAITOR") : 0, mood: panic ? "scared" : c.t > cue("Okay hearing") ? "worried" : "happy", mouth: panic ? "o" : "grin", lArm: i === 0 && !panic ? A([110, 30]) : panic ? A([140, 40]) : undefined, rArm: panic ? A([140, 40]) : undefined, sweat: panic, look: [-0.8, 0] }, { frame: c.frame, seed: 240 + i, flip: true });
};

function traitorSkit(): ShotDef[] {
  const base: Omit<ShotDef, "at" | "cam" | "actors"> = { set: gerSet, sky: "interior", range: "none", lights: gerLight };
  const wide = [{ pos: [0.2, 1.6, 4.6], target: [0, 1.1, 0.5], fov: 44 }, { pos: [0.2, 1.55, 4.2], target: [0, 1.1, 0.5], fov: 44 }] as ShotDef["cam"];
  const onTem = [orbit([-1.5, 1.55, 0.5], 2.7, 14, 2, 34), orbit([-1.5, 1.55, 0.5], 2.5, 12, 2, 34)] as ShotDef["cam"];
  const onTr = [orbit([1.4, 1.5, 0.7], 3.2, -12, 2, 36), orbit([1.4, 1.5, 0.7], 3.0, -10, 2, 36)] as ShotDef["cam"];
  return [
    { ...base, at: "Great Temujin", cam: wide, actors: (c) => [tem(c), jam(c), tr(c, 0), tr(c, 1)], over: (c) => <Gold x={1500} y={240} k={c.lt / 2} />, labels: (c) => [L("“gift-wrapped!”", cue("gift-wrapped", c.start - 1), 90, 170, { size: 66 })] },
    { ...base, at: "Wait You tied", blur: 3, cam: onTem, actors: (c) => [tem(c)] },
    { ...base, at: "Yep Took", blur: 3, cam: onTr, actors: (c) => [tr(c, 0), tr(c, 1)] },
    { ...base, at: "So if someone", blur: 3, cam: onTem, actors: (c) => [tem(c)], over: (c) => <Gold x={1450} y={260} k={c.lt / 2} /> },
    { ...base, at: "Okay hearing", blur: 3, cam: onTr, actors: (c) => [tr(c, 0), tr(c, 1)] },
    { ...base, at: "Guards Execute", cam: wide, actors: (c) => [tem(c), jam(c), tr(c, 0), tr(c, 1), toon(clanRider(0, 1), 2.3, -0.7, { mood: "angry", mouth: "flat", rProp: "sword", rArm: A([60, 30]), look: [-0.8, 0] }, { frame: c.frame, seed: 250, flip: true })] },
    { ...base, at: "Wait what about", blur: 3, cam: onTr, actors: (c) => [tr(c, 0), tr(c, 1)], labels: (c) => [L("“our reward?!”", c.start + 0.2, 90, 170, { size: 70 })] },
    { ...base, at: "Consider it", blur: 3, cam: onTem, actors: (c) => [tem(c)], labels: (c) => [L("a short seminar on loyalty", cue("seminar", c.start - 1), 90, 980, { size: 60 })] },
  ];
}

export const SHOTS_P5: ShotDef[] = [
  // "Blood brothers became bitter enemies."
  {
    at: "Blood brothers became",
    set: openSteppe,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.5, 3.8], 6.2, 0, 3, 38), orbit([0, 1.5, 3.8], 5.6, 0, 3, 38)],
    actors: (c) => [
      toon(CAST.temujinYoung, -1.0, 3.8, { mood: "angry", mouth: "grit", rProp: "sword", rArm: A([60, 30]), look: [0.8, 0] }, { frame: T(c), seed: 81 }),
      toon(CAST.jamukha, 1.0, 3.8, { mood: "angry", mouth: "grit", rProp: "sword", rArm: A([60, 30]), look: [-0.8, 0] }, { frame: T(c), seed: 160, flip: true }),
    ],
    labels: (c) => [L("bitter enemies", cue("bitter enemies", c.start - 1), 90, 170, { size: 80 })],
  },
  // "Around 1187, Jamukha ambushed Temujin at the Battle of Dalan Balzhut and crushed him—"
  {
    at: "Around 1187",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-3 + c.lt * 2.2, 2.8, 15], target: [0 + c.lt * 2.2, 1.2, 1], fov: 42 }),
    actors: (c) => {
      const x = -10 + c.lt * 4;
      return [
        ...Array.from({ length: 6 }).map((_, i) => horse([HORSES.black, HORSES.dun, HORSES.bay][i % 3], x + (i % 3) * 2.4, 1 + (i % 2) * 1.6 + Math.floor(i / 3) * 1.2, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: i === 0 ? CAST.jamukha : herder(30 + i, { coat: "#2fa4b5", sash: "#f2c14e" }), a: { mood: "angry", mouth: "shout", rProp: i % 2 ? "bow" : "sword", rArm: A([140, 20]) } } })),
        ...[0, 1, 2].map((i) => horse([HORSES.white, HORSES.grey, HORSES.dun][i], x + 9 + i * 2.2, 2 + i * 1.1, { gait: "gallop", phase: c.t * 12 + i, frame: T(c), rider: { l: i === 0 ? CAST.temujinYoung : clanRider(0, i), a: { mood: "scared", mouth: "o", look: [-0.8, 0] } } })),
      ];
    },
    labels: (c) => [L("1187", cue("1187", c.start - 1), 90, 170, { size: 110 }), L("battle of dalan balzhut", cue("Dalan", c.start - 1), 90, 290, { size: 60 })],
  },
  {
    at: "and crushed him",
    set: openSteppe,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.1, 3], 9, 10, 9, 40), orbit([0, 1.1, 3], 8, 6, 9, 40)],
    actors: (c) => [
      corpse(clanRider(0, 2), -2.4, 3.2, { frame: T(c), seed: 260, arrows: 2, pool: true }),
      corpse(clanRider(0, 3), -0.6, 4.2, { frame: T(c), seed: 261, k: -1 }),
      corpse(clanRider(0, 4), 2.6, 2.8, { frame: T(c), seed: 262, arrows: 1, pool: true }),
      toon(CAST.jamukha, 1.4, 0.6, { mood: "smug", mouth: "grin", rProp: "sword", rArm: A([150, 20]), look: [0, -0.3] }, { frame: T(c), seed: 160 }),
      smoke([4, 1, 0], c.t, 3, 1.6, "#5a5450", 0.4),
    ],
    labels: (c) => [L("temujin crushed", c.start + 0.2, 90, 170, { size: 76 })],
  },
  // "reportedly boiling seventy of Temujin's captured followers alive in cauldrons."
  {
    at: "reportedly boiling",
    set: () => (
      <group>
        <Steppe />
        <Cauldron p={[-1.6, 0, 3.4]} />
        <Cauldron p={[1.6, 0, 3.4]} />
      </group>
    ),
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 8.5, -10, 6, 40), orbit([0, 1.4, 3.6], 7.6, -6, 6, 40)],
    lights: (c) => <pointLight position={[0, 1.2, 3.6]} color="#ff8a3c" intensity={16 + Math.sin(c.t * 10) * 2} distance={10} />,
    actors: (c) => [
      fire([-1.6, 0.1, 3.75], c.t, 0.6, 1),
      fire([1.6, 0.1, 3.75], c.t, 0.6, 2),
      smoke([-1.6, 2.0, 3.4], c.t, 1, 1.4, "#f1f1ee", 0.5),
      smoke([1.6, 2.0, 3.4], c.t, 2, 1.4, "#f1f1ee", 0.5),
      ...[0, 1, 2].map((i) => toon(clanRider(0, i + 5), 2.3 + i * 0.8, 4.0 + (i % 2) * 0.4, { mood: "scared", mouth: "o", tied: true, sweat: true, look: [-0.8, 0] }, { frame: T(c), seed: 270 + i, flip: true })),
      toon(herder(31, { coat: "#2fa4b5", sash: "#f2c14e" }), -3.8, 4.0, { mood: "angry", mouth: "grin", rProp: "spear", rArm: A([12, 40]), look: [0.8, 0] }, { frame: T(c), seed: 275 }),
    ],
    labels: (c) => [L("70 captives boiled alive", cue("seventy", c.start - 1), 90, 170, { size: 66 }), L("(reportedly)", cue("reportedly", c.start - 1), 90, 270, { size: 50 })],
  },
  // "After that defeat, Temujin vanishes from the historical record for roughly ten years."
  {
    at: "After that defeat",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    blur: 8,
    cam: [{ pos: [0.3, 1.5, 3.2], target: [0, 1.2, 0.4], fov: 40 }, { pos: [0.3, 1.5, 3.0], target: [0, 1.2, 0.4], fov: 40 }],
    over: (c) => <Pages k={c.lt / 2} />,
    labels: (c) => [L("~10 years: missing", cue("ten years", c.start - 1), 90, 120, { size: 64 })],
  },
  // "Nobody knows for certain where he went."
  {
    at: "Nobody knows",
    set: openSteppe,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.3, 3.6], 7, 0, 4, 38), orbit([0, 1.3, 3.6], 7.6, 0, 4, 38)],
    actors: (c) => [toon(CAST.temujinYoung, 0 + c.lt * 0.6, 3.6 - c.lt * 0.8, { walk: c.t * 6, mood: "sad", mouth: "flat", look: [0.4, -0.4] }, { frame: T(c), seed: 81 })],
    over: (c) => (
      <g style={SH} opacity={clamp01(c.lt * 2)}>
        {[[360, 300], [1560, 340], [1200, 200]].map(([x, y], i) => (
          <text key={i} x={x} y={y + Math.sin(c.t * 3 + i) * 10} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={160} fill="#fff">
            ?
          </text>
        ))}
      </g>
    ),
  },
  // "Some historians suspect he spent years in exile or military service inside northern China— watching, studying, and plotting."
  {
    at: "Some historians",
    set: () => <GreatWall />,
    sky: "day",
    range: "alpine",
    cam: [orbit([4, 1.6, 6], 9, 20, 4, 40), orbit([4, 1.6, 6], 8, 14, 4, 40)],
    actors: (c) => [
      toon(CAST.temujinYoung, 2.4, 6, { mood: "sly", mouth: "flat", look: [0.8, -0.3], lArm: A([30, 120]) }, { frame: T(c), seed: 81 }),
      toon(CAST.scribe, 5.4, 5.4, { mood: "neutral", mouth: "flat", lProp: "book", lArm: A([40, 100]), look: [-0.6, 0] }, { frame: T(c), seed: 280, flip: true }),
    ],
    labels: (c) => [L("northern china?", cue("northern China", c.start - 1), 90, 170, { size: 72 }), L("(a theory)", cue("historians suspect", c.start - 1), 90, 280, { size: 50 })],
  },
  {
    at: "watching studying",
    set: () => <GreatWall />,
    sky: "day",
    range: "alpine",
    blur: 3,
    cam: [orbit([2.4, 1.6, 6], 3.0, 14, 2, 34), orbit([2.4, 1.6, 6], 2.7, 10, 2, 34)],
    actors: (c) => [toon(CAST.temujinYoung, 2.4, 6, { mood: "sly", mouth: "smirk", look: [0.8, -0.2], lArm: A([30, 120]) }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("watching", cue("watching", c.start - 1), 1260, 200, { size: 60 }), L("studying", cue("studying", c.start - 1), 1260, 290, { size: 60 }), L("plotting", cue("plotting", c.start - 1), 1260, 380, { size: 60 })],
  },
  // "When he came back, he was a machine."
  {
    at: "When he came back",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.6, 4], 4.2, -10, -3, 36), orbit([0, 1.6, 4], 3.8, -6, -4, 36)],
    actors: (c) => [toon(temujinWar, 0, 4, { mood: "angry", mouth: "grit", rProp: "sword", rArm: A([115, 25]), look: [0, -0.2] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("a machine", cue("a machine", c.start - 1), 90, 170, { size: 90 })],
  },
  // "First, he wiped out the Tatars who had poisoned his father—"
  {
    at: "First he wiped",
    set: tatarCamp,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.3, 3], 11, 15, 8, 40), orbit([0, 1.3, 3], 10, 10, 8, 40)],
    actors: (c) => [
      corpse(CAST.tatar, -2.2, 3.4, { frame: T(c), seed: 290, arrows: 2, pool: true }),
      corpse(CAST.tatar, 0.6, 4.2, { frame: T(c), seed: 291, k: -1 }),
      corpse(CAST.tatarChief, 2.8, 3.0, { frame: T(c), seed: 292, arrows: 3, pool: true }),
      fire([-6, 0.3, -2], c.t, 1.6, 3),
      smoke([-6, 2.6, -3], c.t, 2, 2.2, "#4a4440", 0.5),
      horse(HORSES.white, -4.0, 5.0, { frame: T(c), rider: { l: temujinWar, a: { mood: "angry", mouth: "flat", rProp: "sword", rArm: A([40, 30]) } } }),
    ],
    labels: (c) => [L("the tatars", cue("the Tatars", c.start - 1), 90, 170, { size: 80 }), L("who poisoned his father", cue("poisoned his father", c.start - 1), 90, 280, { size: 58 })],
  },
  // "executing every male taller than the linchpin of a cartwheel so no generation of avengers could grow up."
  {
    at: "executing every male",
    set: () => (
      <group>
        <Steppe banners="#c8302c" />
      </group>
    ),
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.1, 3.6], 8, -10, 5, 40), orbit([0, 1.1, 3.6], 7.2, -6, 5, 40)],
    actors: (c) => [
      corpse(CAST.tatar, -1.9, 4.4, { frame: T(c), seed: 293, pool: true }),
      corpse({ ...CAST.tatar, coat: "#3a3330" }, 0.2, 4.9, { frame: T(c), seed: 294, k: -1, arrows: 1 }),
      toon(clanRider(0, 2), -0.6, 3.0, { mood: "angry", mouth: "flat", rProp: "sword", rArm: A([30, 30]), look: [0.6, 0] }, { frame: T(c), seed: 295 }),
    ],
    over: (c) => <Wheel k={c.lt / 2} />,
    labels: (c) => [L("no avengers left", cue("avengers", c.start - 1), 90, 170, { size: 70 })],
  },
  // "Next, he crushed his old patron Toghrul after the older khan tried to assassinate him at a fake wedding feast."
  {
    at: "Next he crushed",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0.2, 1.6, 4.4], target: [0, 1.1, 0.5], fov: 44 }, { pos: [0.2, 1.55, 4.0], target: [0, 1.1, 0.5], fov: 44 }],
    actors: (c) => {
      const reveal = c.t > cue("assassinate", c.start - 1);
      return [
        toon(CAST.toghrul, 0.9, 0.4, { mood: reveal ? "sly" : "happy", mouth: reveal ? "smirk" : "grin", rProp: "cup", rArm: A([60, 90]), look: [-0.8, 0] }, { h: 1.85, frame: T(c), seed: 140, flip: true }),
        toon(clanRider(3, 1), 2.3, -0.4, { mood: reveal ? "angry" : "happy", mouth: reveal ? "grit" : "smile", rProp: reveal ? "sword" : null, rArm: reveal ? A([130, 30]) : undefined, look: [-0.8, 0] }, { frame: T(c), seed: 300, flip: true }),
        toon(temujinKhan, -1.3, 0.6, { mood: reveal ? "surprised" : "happy", mouth: reveal ? "o" : "smile", rProp: "cup", rArm: A([50, 90]), look: [0.8, 0] }, { frame: T(c), seed: 81 }),
      ];
    },
    labels: (c) => [L("fake wedding feast", cue("fake wedding feast", c.start - 1), 90, 170, { size: 66 }), L("toghrul", c.start + 0.3, 1300, 980, { size: 66 })],
  },
  {
    at: "Finally he cornered",
    set: () => <GraveMountain />,
    sky: "dusk",
    range: "alpine",
    fog: [30, 160],
    cam: [orbit([0, 1.4, 2.4], 9, 0, 6, 40), orbit([0, 1.4, 2.4], 8, 0, 6, 40)],
    actors: (c) => [
      toon(jamukhaWorn, 0, 1.6, { mood: "scared", mouth: "o", look: [0, -0.2], sweat: true }, { frame: T(c), seed: 160 }),
      ...[-1, 1].map((s, i) => horse(HORSES.white, s * (3.6 - c.lt * 0.4), 3.4, { frame: T(c), flip: s > 0, rider: { l: clanRider(0, i), a: { mood: "angry", mouth: "flat", rProp: "spear", rArm: A([60, 40]) } } })),
    ],
    labels: (c) => [L("jamukha, cornered", c.start + 0.3, 90, 170, { size: 72 })],
  },
  // "By 1205, Jamukha was reduced to a handful of starving followers hiding in the mountains."
  {
    at: "By1205",
    set: () => <GraveMountain />,
    sky: "dusk",
    range: "alpine",
    fog: [30, 160],
    cam: [orbit([0, 1.2, 2.4], 7, -10, 5, 38), orbit([0, 1.2, 2.4], 6.3, -6, 5, 38)],
    lights: (c) => <pointLight position={[0, 1, 3]} color="#ff9a3c" intensity={10 + Math.sin(c.t * 9)} distance={8} />,
    actors: (c) => [
      fire([0, 0.05, 3.0], c.t, 0.6, 4),
      toon(jamukhaWorn, -1.2, 2.4, { mood: "sad", mouth: "frown", look: [0.6, 0.3] }, { frame: T(c), seed: 160 }),
      toon(traitor(0), 1.2, 2.2, { mood: "worried", mouth: "flat", look: [-0.6, 0.3] }, { frame: T(c), seed: 240, flip: true }),
      toon(traitor(1), 2.4, 2.8, { mood: "sad", mouth: "frown", look: [-0.6, 0.3] }, { frame: T(c), seed: 241, flip: true }),
    ],
    labels: (c) => [L("1205", cue("By1205", c.start - 1), 90, 170, { size: 110 }), L("starving, in the mountains", cue("starving", c.start - 1), 90, 290, { size: 58 })],
  },
  // "Seeing the writing on the wall, Jamukha's own men jumped him in his sleep, tied him up,"
  {
    at: "Seeing the writing",
    set: () => <GraveMountain />,
    sky: "night",
    range: "alpine",
    lights: (c) => (
      <>
        <pointLight position={[0, 1, 3]} color="#ff9a3c" intensity={14 + Math.sin(c.t * 9)} distance={9} />
        <pointLight position={[0, 4, 6]} color="#cfe0ff" intensity={18} distance={16} />
      </>
    ),
    cam: [orbit([0, 1.1, 2.4], 6.4, 10, 6, 38), orbit([0, 1.1, 2.4], 5.8, 6, 6, 38)],
    actors: (c) => {
      const tied = c.t > cue("tied him up", c.start - 1);
      return [
        fire([1.8, 0.05, 3.4], c.t, 0.5, 4),
        toon(jamukhaWorn, -0.6, 2.4, { mood: tied ? "angry" : "neutral", mouth: tied ? "shout" : "flat", tied, blink: tied ? 0 : 1, look: [0.6, 0] }, { frame: T(c), seed: 160 }),
        toon(traitor(0), 0.7, 2.2, { mood: "sly", mouth: "grin", lArm: A([90, 30]), look: [-0.8, 0] }, { frame: T(c), seed: 240, flip: true }),
        toon(traitor(1), -1.9, 2.4, { mood: "sly", mouth: "grin", rArm: A([90, 30]), look: [0.8, 0] }, { frame: T(c), seed: 241 }),
      ];
    },
    labels: (c) => [L("betrayed by his own men", cue("own men", c.start - 1), 90, 170, { size: 64 })],
  },
  // "and dragged him into Temujin's tent expecting bags of gold."
  {
    at: "and dragged him",
    set: camp,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-2 + c.lt * 0.6, 1.8, 10], target: [-2 + c.lt * 0.6, 1.2, 2], fov: 40 }),
    actors: (c) => {
      const x = -5 + c.lt * 1.0;
      return [
        toon(traitor(0), x + 1.2, 3.2, { walk: c.t * 6, mood: "happy", mouth: "grin", lArm: A([60, 20]), look: [0.8, 0] }, { frame: T(c), seed: 240 }),
        toon(jamukhaWorn, x, 3.4, { walk: c.t * 5, mood: "angry", mouth: "grit", tied: true, look: [0.6, 0.2] }, { frame: T(c), seed: 160 }),
        toon(traitor(1), x - 1.2, 3.6, { walk: c.t * 6 + 1, mood: "happy", mouth: "grin", rArm: A([60, 20]), look: [0.8, 0] }, { frame: T(c), seed: 241 }),
      ];
    },
    over: (c) => <Gold x={1480} y={240} k={(c.t - cue("bags of gold", c.start - 1) + 0.3) / 1.5} />,
    labels: (c) => [L("expecting gold", cue("bags of gold", c.start - 1), 90, 170, { size: 70 })],
  },
  ...traitorSkit(),
  // "According to The Secret History, Temujin actually executed Jamukha's betrayers on the spot."
  {
    at: "According to The Secret",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0.3, 2.3, 5.2], target: [0.3, 0.7, 0.3], fov: 46 }, { pos: [0.3, 2.2, 4.8], target: [0.3, 0.7, 0.3], fov: 46 }],
    actors: (c) => [
      corpse(traitor(0), 0.1, 1.1, { frame: T(c), seed: 310, pool: true }),
      corpse(traitor(1), 0.9, 0.1, { frame: T(c), seed: 311, k: -1, pool: true }),
      toon(jamukhaWorn, -1.5, 0.2, { mood: "surprised", mouth: "o", tied: true, look: [0.8, 0.4] }, { frame: T(c), seed: 160 }),
      toon(clanRider(0, 1), 2.3, -0.8, { mood: "angry", mouth: "flat", rProp: "sword", rArm: A([20, 30]), look: [-0.6, 0.3] }, { frame: T(c), seed: 250, flip: true }),
    ],
    labels: (c) => [L("traitors executed", cue("executed Jamukha's", c.start - 1), 90, 170, { size: 70 }), L("source: the secret history", c.start + 0.2, 90, 980, { size: 48 })],
  },
  // "Then he turned to his old blood brother and offered him a pardon— a seat at his side again."
  {
    at: "Then he turned",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [orbit([-0.6, 1.45, 0.5], 4.6, 0, 3, 38), orbit([-0.6, 1.45, 0.5], 4.2, 0, 3, 38)],
    actors: (c) => [
      toon(temujinKhan, -1.5, 0.5, { mood: "happy", mouth: "smile", lArm: A([70, 10]), look: [0.8, 0] }, { frame: T(c), seed: 81 }),
      toon(jamukhaWorn, 0.3, 0.6, { mood: "surprised", mouth: "flat", look: [-0.8, 0] }, { frame: T(c), seed: 160, flip: true }),
    ],
    labels: (c) => [L("a pardon", cue("a pardon", c.start - 1), 90, 170, { size: 80 })],
  },
  // "Jamukha refused. He told Temujin there could only be one sun in the sky, and one lord on the steppe."
  {
    at: "Jamukha refused",
    set: openSteppe,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([-0.4, 1.5, 3.6], 5.4, -10, 3, 38), orbit([-0.4, 1.5, 3.6], 4.9, -6, 3, 38)],
    actors: (c) => [
      toon(jamukhaWorn, -1.4, 3.6, { mood: "sad", mouth: "flat", rArm: A([150, 20]), look: [0.4, -0.6] }, { frame: T(c), seed: 160 }),
      toon(temujinKhan, 0.6, 3.6, { mood: "sad", mouth: "frown", look: [-0.8, 0] }, { frame: T(c), seed: 81, flip: true }),
    ],
    over: (c) => <Sun k={(c.t - cue("one sun", c.start - 1) + 0.2) / 1.5} />,
    labels: (c) => [L("one sun, one lord", cue("one sun", c.start - 1), 90, 170, { size: 70 })],
  },
  // "He asked for a single final favor: an honorable death without shedding blood on the ground. Temujin granted it."
  {
    at: "He asked for",
    set: openSteppe,
    sky: "dusk",
    range: "steppe",
    blur: 3,
    cam: [orbit([-1.4, 1.6, 3.6], 2.9, 10, 2, 34), orbit([-1.4, 1.6, 3.6], 2.6, 6, 2, 34)],
    actors: (c) => [toon(jamukhaWorn, -1.4, 3.6, { mood: "sad", mouth: "smile", look: [0.8, 0] }, { frame: T(c), seed: 160 })],
    labels: (c) => [L("no blood on the ground", cue("without shedding", c.start - 1), 90, 170, { size: 64 })],
  },
  {
    at: "Temujin granted",
    set: openSteppe,
    sky: "dusk",
    range: "steppe",
    blur: 3,
    cam: [orbit([0.6, 1.6, 3.6], 2.9, -10, 2, 34), orbit([0.6, 1.6, 3.6], 2.6, -6, 2, 34)],
    actors: (c) => [toon(temujinKhan, 0.6, 3.6, { mood: "sad", mouth: "flat", look: [-0.8, 0.2] }, { frame: T(c), seed: 81, flip: true })],
  },
  // "Jamukha was rolled in a rug and suffocated, or had his spine broken, and buried with honor."
  {
    at: "Jamukha was rolled",
    set: () => (
      <group>
        <Steppe camp={false} />
        <RugRoll p={[0, 0, 3.8]} face={0.15} />
      </group>
    ),
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 0.6, 3.8], 6, 10, 14, 38), orbit([0, 0.6, 3.8], 5.4, 6, 14, 38)],
    actors: (c) => [
      toon(clanRider(0, 3), -2.0, 3.0, { mood: "sad", mouth: "flat", look: [0.6, 0.5] }, { frame: T(c), seed: 320 }),
      toon(clanRider(0, 4), 2.0, 3.0, { mood: "sad", mouth: "flat", look: [-0.6, 0.5] }, { frame: T(c), seed: 321, flip: true }),
    ],
    labels: (c) => [L("rolled in a rug", cue("rolled in a rug", c.start - 1), 90, 170, { size: 70 }), L("or spine broken", cue("spine broken", c.start - 1), 90, 280, { size: 56 })],
  },
  {
    at: "and buried with honor",
    set: () => (
      <group>
        <Steppe camp={false} />
        <Cone p={[0, 0.6, 2]} rad={2.2} h={1.2} seg={10} c="#9a7a52" />
        <Cyl p={[0, 2.2, 2]} rt={0.05} rb={0.06} h={3.2} seg={6} c="#4a3426" />
        <Box p={[0.5, 3.4, 2]} s={[0.9, 0.7, 0.04]} c="#2fa4b5" />
      </group>
    ),
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.6, 2], 9, 0, 6, 40), orbit([0, 1.6, 2], 8, 0, 6, 40)],
    actors: (c) => [toon(temujinKhan, 2.8, 3.6, { mood: "sad", mouth: "frown", look: [-0.6, 0.3] }, { frame: T(c), seed: 81, flip: true })],
    labels: (c) => [L("buried with honor", c.start + 0.2, 90, 170, { size: 72 })],
  },
  // "In the spring of 1206, beside the headwaters of the Onon River, the surviving chieftains ... gathered for ... a Kurultai."
  {
    at: "In the spring of 1206",
    set: () => <Kurultai />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 2, 0], 22, 0, 12, 40), orbit([0, 2, 0], 19, 0, 10, 40)],
    actors: (c) => CLANS.flatMap((cl, ci) => [0, 1].map((i) => toon(clanRider(ci, i), -7 + ci * 3.5 + (i - 0.5) * 1.3, 3.0 + (i % 2) * 0.6, { mood: "happy", mouth: "smile", rProp: i ? "banner" : null, rArm: A([12, 40]), look: [0, -0.2] }, { frame: T(c), seed: 330 + ci * 2 + i, flip: ci > 2 }))),
    labels: (c) => [L("1206", cue("1206", c.start - 1), 90, 170, { size: 110 }), L("onon river", cue("Onon River", c.start - 1), 90, 290, { size: 60 })],
  },
  {
    at: "the surviving chieftains",
    set: () => <Kurultai />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.6, 3], 10, 20, 6, 40), orbit([0, 1.6, 3], 9, 12, 6, 40)],
    actors: (c) => CLANS.map((cl, ci) => toon(clanRider(ci, ci), -4 + ci * 2, 3.4 + (ci % 2) * 0.5, { mood: "neutral", mouth: "flat", look: [0, -0.3] }, { frame: T(c), seed: 340 + ci, flip: ci > 2 })),
    labels: (c) => [L("kurultai", cue("Kurultai", c.start - 1), 90, 170, { size: 90 }), L("= grand assembly", cue("grand assembly", c.start - 1), 90, 290, { size: 56 })],
  },
  // "They hoisted a banner made of nine white horsetails"
  {
    at: "They hoisted",
    set: (c) => <Kurultai tug={0.4 + 0.6 * clamp01(c.lt / 1.8)} />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 2.6, 1], 11.5, 0, -2, 40), orbit([0, 2.7, 1], 10.8, 0, -3, 40)],
    actors: (c) => [toon(clanRider(0, 1), -1.4, 2.0, { mood: "happy", mouth: "grin", lArm: A([150, 10]), rArm: A([150, 10]), look: [0.6, -0.6] }, { frame: T(c), seed: 350 }), toon(clanRider(3, 2), 1.4, 2.0, { mood: "happy", mouth: "grin", lArm: A([150, 10]), rArm: A([150, 10]), look: [-0.6, -0.6] }, { frame: T(c), seed: 351, flip: true })],
    labels: (c) => [L("nine white horsetails", cue("nine white", c.start - 1), 90, 170, { size: 66 })],
  },
  // "and gave the forty-four-year-old former outcast a brand-new title:"
  {
    at: "and gave the",
    set: () => <Kurultai />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.4, 3.2], 6.5, 0, 4, 38), orbit([0, 1.4, 3.2], 5.8, 0, 4, 38)],
    actors: (c) => [
      toon(temujinKhan, 0, 3.2, { mood: "smug", mouth: "smile", look: [0, -0.2] }, { frame: T(c), seed: 81 }),
      toon(clanRider(1, 1), -2.0, 3.0, { mood: "happy", mouth: "grin", rArm: A([140, 20]) }, { frame: T(c), seed: 352 }),
      toon(clanRider(4, 2), 2.0, 3.0, { mood: "happy", mouth: "grin", lArm: A([140, 20]) }, { frame: T(c), seed: 353, flip: true }),
    ],
    labels: (c) => [L("age 44", cue("forty-four-year-old", c.start - 1), 90, 170, { size: 80 }), L("former outcast", cue("former outcast", c.start - 1), 90, 280, { size: 60 })],
  },
  // "Chinggis Khan— known to the West as Genghis Khan, meaning 'Universal Ruler.'"
  {
    at: "Chinggis Khan",
    set: () => <Kurultai />,
    sky: "day",
    range: "hills",
    blur: 4,
    cam: [orbit([0, 1.6, 3.2], 3.0, 0, -2, 34), orbit([0, 1.6, 3.2], 2.6, 0, -3, 34)],
    actors: (c) => [toon(temujinKhan, 0, 3.2, { mood: "smug", mouth: "grin", lArm: A([150, 20]), rArm: A([150, 20]), look: [0, -0.3] }, { frame: T(c), seed: 81 })],
    labels: (c) => [
      L("chinggis khan", c.start + 0.1, 90, 170, { size: 90 }),
      L("genghis khan", cue("Genghis Khan", c.start - 1), 1220, 170, { size: 76 }),
      L("“universal ruler”", cue("Universal Ruler", c.start - 1) - 0.4, 1220, 280, { size: 60 }),
    ],
  },
  // "The boy who ate rats in the river valleys had united every warring tribe in Mongolia."
  {
    at: "The boy who ate",
    set: () => <RiverValley />,
    sky: "day",
    range: "hills",
    tint: tintPast,
    cam: [orbit([0, 0.9, 1.2], 5.5, -10, 5, 36), orbit([0, 0.9, 1.2], 5.0, -6, 5, 36)],
    actors: (c) => [toon(CAST.temujinKid, 0, 1.2, { mood: "angry", mouth: "flat", rArm: A([50, 100]), rProp: "mouse", look: [0.5, -0.3] }, { h: 1.15, frame: T(c), seed: 20 })],
  },
  {
    at: "had united every",
    set: () => <Kurultai />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.8, 2.5], 13, 0, 7, 40), orbit([0, 1.8, 2.5], 11.5, 0, 6, 40)],
    actors: (c) => [
      toon(temujinKhan, 0, 3.6, { mood: "happy", mouth: "grin", rArm: A([150, 20]), look: [0, -0.2] }, { frame: T(c), seed: 81 }),
      ...CLANS.slice(1).map((cl, i) => horse([HORSES.white, HORSES.dun, HORSES.bay, HORSES.grey][i], [-6.2, -3.2, 3.2, 6.2][i], 0.8, { frame: T(c), flip: i > 1, rider: { l: clanRider(i + 1, i + 2), a: { mood: "happy", mouth: "grin", rProp: "banner", rArm: A([12, 40]) } } })),
    ],
    labels: (c) => [L("every tribe united", cue("united every", c.start - 1), 90, 170, { size: 72 })],
  },
];

export const PART5_END = cue("Most conquerors would") - 0.3;
export const P5_MUSIC: [number, number, string][] = [
  [cue("Blood brothers became") - 1, cue("When he came back"), "dark"],
  [cue("When he came back"), cue("Great Temujin"), "war"],
  [cue("Great Temujin"), cue("Jamukha refused"), "court"],
  [cue("Jamukha refused"), cue("In the spring of 1206"), "dark"],
  [cue("In the spring of 1206"), cue("Most conquerors would") - 1, "steppe"],
];
export const P5_SFX: [number, string, number, number?][] = [
  [cue("Blood brothers became") + 0.6, "sword-swish-synth.mp3", 0.16],
  [cue("Around 1187"), "gallop-synth1.mp3", 0.18, 4],
  [cue("reportedly boiling"), "fire-synth.mp3", 0.12, 5],
  [cue("After that defeat"), "whoosh-soft-synth2.mp3", 0.14],
  [cue("Some historians"), "wind-synth2.mp3", 0.1, 4],
  [cue("When he came back") + 0.2, "sword-swish-synth.mp3", 0.18],
  [cue("First he wiped"), "fire-synth.mp3", 0.12, 5],
  [cue("Seeing the writing"), "wind-synth.mp3", 0.1, 4],
  [cue("Guards Execute") + 0.4, "sword-swish-synth.mp3", 0.16],
  [cue("They hoisted") + 0.2, "whoosh-soft-synth.mp3", 0.16],
  [cue("Chinggis Khan"), "whoosh-soft-synth1.mp3", 0.16],
];
