// 06 Mongol Empire — PART 9 ("So they improvised" → "Within months"): the river dam + skit 4, Xia submits, the Jin,
// the edict, 1211 and the "Great Wall" myth-buster, the Khitan guards, Badger's Mouth, recruiting the engineers.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Ball, Box, Cyl, Patch, V3 } from "../../kit3d/prims";
import { Actor, LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, corpse, horse, makeCues, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { CAST, clanRider, herder } from "./cast";
import { ChinaMap } from "./part8";
import { CityWall, CITY_WALL_TOP, GerInside, GreatWall, Steppe } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const genghis: Look = { ...CAST.temujinYoung, beard: "goatee", hatColor: "#c8302c", hatTrim: "#f2c14e", coat: "#2f5fa8", coat2: "#264d8a", trim: "#f2c14e", sash: "#f2c14e" };
const engineer: Look = { ...herder(5), hat: "cap", hatColor: "#e8a23a", coat: "#7a5a3e", sash: "#e8a23a", beard: undefined, moustache: "thin" };
const xiaEmperor: Look = { skin: "#e0b088", hair: "#1f1a17", hairStyle: "short", hat: "crown", hatColor: "#f2c14e", garment: "robe", coat: "#d9542c", coat2: "#b8442a", trim: "#f2c14e", sash: "#f2c14e", moustache: "thin", beard: "goatee", legs: "#3a2a20" };
const princess: Look = { skin: "#e8bf98", hair: "#1f1a17", hairStyle: "bun", hat: "crown", hatColor: "#f2c14e", garment: "robe", coat: "#e0453a", trim: "#f2c14e", sash: "#f2c14e", earring: true, cheeks: true, legs: "#7a2f28" };
const jinOfficial: Look = { skin: "#e8bf98", hair: "#1f1a17", hairStyle: "short", hat: "jin", garment: "robe", coat: "#2fa4b5", coat2: "#268a99", trim: "#f2c14e", sash: "#f2c14e", beard: "long", moustache: "thin", legs: "#3a3a4a" };
const jinSoldier = (i: number): Look => ({ skin: ["#e8bf98", "#e0b088"][i % 2], hair: "#1f1a17", hairStyle: "short", hat: "helm", hatColor: "#2f7d6a", hatTrim: "#f2c14e", garment: "tunic", coat: "#2fa4b5", armour: "lamellar", armourColor: "#c99a2e", sash: "#f2c14e", moustache: i % 2 ? "thin" : undefined, legs: "#3a3a4a" });
const khitan = (i: number): Look => ({ ...herder(50 + i), hat: "fur", hatColor: "#8a5a33", hatTrim: "#f4efe3", coat: ["#a8705a", "#86705a", "#9a7a56"][i % 3], sash: "#3e8c5a", hairStyle: "braids" });
const expert = (i: number): Look => [
  { skin: "#e8bf98", hair: "#1f1a17", hairStyle: "bun", hat: "jin", garment: "robe", coat: "#2f5fa8", trim: "#f4efe3", sash: "#f4efe3", beard: "goatee", legs: "#3a3a4a" } as Look,
  { skin: "#e0b088", hair: "#1f1a17", hairStyle: "short", hat: "cap", hatColor: "#7a5a3e", garment: "tunic", coat: "#a8703a", sash: "#5b3a24", moustache: "thin", legs: "#4a3a30" } as Look,
  { skin: "#e8bf98", hair: "#1f1a17", hairStyle: "bun", hat: "wrap", hatColor: "#c8302c", garment: "tunic", coat: "#3a3330", sash: "#c8302c", beard: "short", legs: "#2b2523" } as Look,
][i];

// ---------- sets ----------
const RIVER_Z9 = 8;
const DamSite: React.FC<{ dam?: number; flood?: number }> = ({ dam = 1, flood = 0 }) => (
  <group>
    <CityWall />
    <Patch p={[0, 0.02, RIVER_Z9]} w={300} d={4} c="#5fb0e8" rough={0.35} metal={0.1} />
    {dam > 0 && <Box p={[6, 0.55 * dam, RIVER_Z9]} s={[2.6, 1.4 * dam, 5]} c="#8a6a44" />}
    {flood > 0 && <Patch p={[0, 0.02 + flood * 0.5, RIVER_Z9 + 10]} rad={22 * flood} seg={24} c="#5fb0e8" rough={0.35} metal={0.1} />}
  </group>
);
const EarthRampart: React.FC<{ open?: number }> = ({ open = 0 }) => (
  <group>
    <Patch p={[0, 0, 0]} rad={220} seg={36} c="#b9b36a" />
    {[-30, -16, 16, 30].map((x, i) => (
      <Box key={x} p={[x, 1.2, -6]} s={[12.6, 2.4 + (i % 2) * 0.5, 3]} c={i % 2 ? "#a8845a" : "#9a7a52"} r={[0, 0, (i % 2 ? 1 : -1) * 0.02]} />
    ))}
    {/* crumbling fort beside the gate */}
    <Box p={[-6.5, 2.4, -6]} s={[3.6, 4.8, 3.6]} c="#b8a07a" />
    <Box p={[-7.4, 5.1, -6]} s={[1.6, 0.8, 3.2]} c="#a8906a" />
    <Box p={[6.5, 1.9, -6]} s={[3.6, 3.8, 3.6]} c="#b8a07a" />
    {[[-4.6, 0.25, -3.8], [5.2, 0.2, -3.4], [8.2, 0.22, -4]].map((p, i) => (
      <Ball key={i} p={p as V3} rad={0.5} sc={[1, 0.5, 0.8]} c="#a8906a" />
    ))}
    {/* timber gate */}
    {[-1, 1].map((s) => (
      <group key={s} position={[s * 2.4, 0, -4.6]} rotation={[0, s * open * 1.3, 0]}>
        <Box p={[-s * 1.2, 1.8, 0]} s={[2.3, 3.6, 0.2]} c="#7a5233" />
      </group>
    ))}
    <Box p={[0, 3.9, -4.6]} s={[5.6, 0.4, 0.4]} c="#5b3a24" />
  </group>
);
// Yehuling ("Badger's Mouth"): a narrow pass between two steep ridges running along x
const PASS_RIDGE_Y = 5.8;
const onRidge = (a: Actor): Actor => ({ ...a, at: [a.at[0], PASS_RIDGE_Y, a.at[2]] });
const Pass: React.FC<{ bones?: boolean }> = ({ bones }) => (
  <group>
    <Patch p={[0, 0, 0]} rad={220} seg={36} c={bones ? "#9a8a6a" : "#8fa858"} />
    <Ball p={[0, 0, -10]} rad={1} detail={1} sc={[60, 9, 8]} c="#7a8a5a" />
    <Ball p={[0, 0, 10]} rad={1} detail={1} sc={[60, 9, 8]} c="#6f8250" />
    <Ball p={[0, 0, -26]} rad={1} detail={1} sc={[70, 18, 10]} c="#8a9a6a" />
    {bones &&
      Array.from({ length: 40 }).map((_, i) => {
        const x = -14 + ((i * 37) % 28);
        const z = -1.6 + ((i * 13) % 32) / 10;
        return i % 3 === 0 ? (
          <Ball key={i} p={[x, 0.16, z]} rad={0.17} c="#f4f0e6" />
        ) : (
          <Cyl key={i} p={[x, 0.06, z]} rt={0.05} rb={0.05} h={0.7} seg={5} c="#efe9dc" r={[Math.PI / 2, 0, i * 0.7]} />
        );
      })}
  </group>
);

// ---------- overlays ----------
const Postcard: React.FC<{ x: number; k: number }> = ({ x, k }) => (
  <g transform={`translate(${960} 520)`} style={SH}>
    <rect x={-700} y={-360} width={1400} height={720} fill="none" stroke="#fffaf0" strokeWidth={30} />
    <g transform="translate(470 -270) rotate(8)">
      <rect x={-110} y={-60} width={220} height={120} fill="#fff" stroke="#c8302c" strokeWidth={6} strokeDasharray="10 6" />
      <text y={16} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={40} fill="#c8302c">
        BROCHURE
      </text>
    </g>
    {x > 0 && (
      <g stroke="#e0453a" strokeWidth={40} strokeLinecap="round">
        <line x1={-560} y1={-280} x2={-560 + 1120 * clamp01(k * 3)} y2={-280 + 560 * clamp01(k * 3)} />
        <line x1={560} y1={-280} x2={560 - 1120 * clamp01(k * 3 - 1)} y2={-280 + 560 * clamp01(k * 3 - 1)} />
      </g>
    )}
  </g>
);

const Water: React.FC<{ k: number; t: number }> = ({ k, t }) => {
  const top = 1080 - 260 * clamp01(k);
  return (
    <path d={`M 0 ${top} ${Array.from({ length: 13 }).map((_, i) => `Q ${i * 160 + 80} ${top + (i % 2 ? 18 : -18) + Math.sin(t * 6 + i) * 6} ${(i + 1) * 160} ${top}`).join(" ")} L 1920 1080 L 0 1080 Z`} fill="#5fb0e8" opacity={0.85} />
  );
};

const Edict: React.FC<{ k: number }> = ({ k }) => (
  <g transform={`translate(1460 520) scale(${0.6 + 0.4 * clamp01(k * 3)})`} opacity={clamp01(k * 3)} style={SH}>
    <rect x={-220} y={-300} width={440} height={600} rx={12} fill="#f7e8c6" stroke="#c99a2e" strokeWidth={10} />
    <rect x={-240} y={-320} width={480} height={40} rx={20} fill="#7a2f28" />
    <rect x={-240} y={280} width={480} height={40} rx={20} fill="#7a2f28" />
    <text y={-160} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={64} fill="#7a2f28">
      EDICT
    </text>
    <text y={-40} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={48} fill="#2a1d12">
      KNEEL,
    </text>
    <text y={40} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={48} fill="#2a1d12">
      VASSAL.
    </text>
    <circle cx={120} cy={180} r={50} fill="#c8302c" opacity={0.85} />
  </g>
);

const Pay: React.FC<{ t: number; at: number[] }> = ({ t, at }) => (
  <g style={SH}>
    {["engineers", "carpenters", "gunpowder experts"].map((n, i) => (
      <g key={n} opacity={clamp01((t - at[i]) * 4)} transform={`translate(${160 + i * 560} 210)`}>
        <rect x={0} y={-70} width={500} height={110} rx={24} fill="#3e8c5a" />
        <text x={250} y={6} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={50} fill="#fff">
          {n} ✓
        </text>
      </g>
    ))}
  </g>
);

// ---------- skit 4: the dam (ENGINEER right, GENGHIS left, on the river bank) ----------
type Ctx = Parameters<NonNullable<ShotDef["actors"]>>[0];
const gk = (c: Ctx, x = -1.1) =>
  toon(genghis, x, RIVER_Z9 + 4, { talk: c.talk("GENGHIS"), mood: c.t > cue("Who designed this") - 0.2 ? "angry" : c.t > cue("Why are my boots") - 0.2 ? "surprised" : "smug", mouth: "flat", rArm: c.t > cue("Who designed this") - 0.2 ? A([140, 20]) : A([30, 30]), look: [0.8, 0] }, { frame: c.frame, seed: 81 });
const en = (c: Ctx, x = 1.1) => {
  const panic = c.t > cue("Opening now") + 1.0;
  return toon(engineer, x, RIVER_Z9 + 4, { talk: c.talk("ENGINEER"), mood: panic ? "worried" : "happy", mouth: "grin", lArm: panic ? A([140, 40]) : A([90, 10]), sweat: panic, rProp: c.t > cue("In my defense") ? null : "scroll", rArm: A([40, 60]), look: [-0.8, 0] }, { frame: c.frame, seed: 820, flip: true });
};
function damSkit(): ShotDef[] {
  const flood = (c: ShotCtx) => clamp01((c.t - cue("Opening now") - 1.2) / 6);
  const base = (c: ShotCtx) => <DamSite flood={flood(c)} />;
  const two = [orbit([0, 1.4, RIVER_Z9 + 4], 7.5, 0, 5, 40), orbit([0, 1.4, RIVER_Z9 + 4], 7, 0, 5, 40)] as ShotDef["cam"];
  const onG = [orbit([-1.1, 1.55, RIVER_Z9 + 4], 2.8, 12, 2, 34), orbit([-1.1, 1.55, RIVER_Z9 + 4], 2.6, 10, 2, 34)] as ShotDef["cam"];
  const onE = [orbit([1.1, 1.55, RIVER_Z9 + 4], 2.8, -12, 2, 34), orbit([1.1, 1.55, RIVER_Z9 + 4], 2.6, -10, 2, 34)] as ShotDef["cam"];
  const wet = (c: ShotCtx) => <Water k={flood(c)} t={c.t} />;
  return [
    { set: base, sky: "day", range: "desert", at: "Great Khan The dam", cam: two, actors: (c) => [gk(c), en(c)], labels: (c) => [L("the dam", c.start + 0.3, 1300, 170, { to: [6, 1.3, RIVER_Z9], from: [1360, 200], size: 70 })] },
    { set: base, sky: "day", range: "desert", at: "Brilliant Open", blur: 3, cam: onG, actors: (c) => [gk(c)] },
    { set: base, sky: "day", range: "desert", at: "Opening now", blur: 3, cam: onE, actors: (c) => [en(c)], over: wet },
    { set: base, sky: "day", range: "desert", at: "Why are my boots", blur: 3, cam: onG, actors: (c) => [gk(c)], over: wet },
    { set: base, sky: "day", range: "desert", at: "Quick engineering", blur: 3, cam: onE, actors: (c) => [en(c)], over: wet, labels: (c) => [L("the dam broke", cue("the dam broke", c.start - 1), 90, 170, { size: 70 })] },
    { set: base, sky: "day", range: "desert", at: "Who designed this", blur: 3, cam: onG, actors: (c) => [gk(c)], over: wet },
    { set: base, sky: "day", range: "desert", at: "In my defense", cam: [orbit([0.6, 1.4, RIVER_Z9 + 4], 9.5, 0, 5, 40), orbit([0.6, 1.4, RIVER_Z9 + 4], 9.5, 0, 5, 40)], actors: (c) => [gk(c), en(c, 1.1 + c.lt * 0.6)], over: wet, labels: (c) => [L("“grab the saddles!”", cue("Grab the saddles", c.start - 1), 90, 170, { size: 66 })] },
  ];
}

export const SHOTS_P9: ShotDef[] = [
  // "So they improvised. A river ran right past the city."
  {
    at: "So they improvised",
    set: () => <DamSite dam={0} />,
    sky: "day",
    range: "desert",
    blur: 3,
    cam: [orbit([0, 1.6, 12], 3.0, 10, 2, 34), orbit([0, 1.6, 12], 2.7, 8, 2, 34)],
    actors: (c) => [toon(genghis, 0, 12, { mood: "sly", mouth: "smirk", rArm: A([100, 140]), look: [0.4, -0.3] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("improvise", c.start + 0.2, 1200, 170, { size: 76 })],
  },
  {
    at: "A river ran",
    set: () => <DamSite dam={0} />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 4, 2], 26, 0, 14, 44), orbit([0, 4, 2], 23, 0, 13, 44)],
    labels: (c) => [L("a river", cue("A river ran", c.start - 1) + 0.2, 1400, 900, { to: [8, 0.2, RIVER_Z9], from: [1440, 870], size: 70 })],
  },
  // "Genghis ordered his horsemen to build a massive earth dam, divert the river, and drown the capital."
  {
    at: "Genghis ordered",
    set: (c) => <DamSite dam={clamp01(c.lt / 2.5)} />,
    sky: "day",
    range: "desert",
    cam: [orbit([5, 1.4, RIVER_Z9 + 1], 10, -20, 8, 40), orbit([5, 1.4, RIVER_Z9 + 1], 9, -15, 8, 40)],
    actors: (c) => [0, 1, 2, 3].map((i) => toon(clanRider(i, i + 10), 2.0 + i * 1.6, RIVER_Z9 + 3.2 + (i % 2) * 0.5, { walk: c.t * 6 + i, mood: "happy", mouth: "grit", lArm: A([150, 60]), rArm: A([150, 60]), sweat: true }, { frame: T(c), seed: 830 + i, flip: i % 2 === 1 })),
    labels: (c) => [L("build a dam", cue("earth dam", c.start - 1), 90, 170, { size: 66 }), L("divert the river", cue("divert the river", c.start - 1), 90, 270, { size: 60 }), L("drown the capital", cue("drown the capital", c.start - 1), 90, 370, { size: 60 })],
  },
  ...damSkit(),
  // "That actually happened. The dike collapsed and washed away the Mongol camp."
  {
    at: "That actually happened",
    set: () => (
      <group>
        <Steppe />
        <Patch p={[0, 0.45, 0]} rad={60} seg={32} c="#5fb0e8" rough={0.35} metal={0.1} />
      </group>
    ),
    sky: "day",
    range: "desert",
    cam: [orbit([0, 1.5, 0], 20, 10, 10, 40), orbit([0, 1.5, 0], 18, 6, 9, 40)],
    actors: (c) => [0, 1, 2].map((i) => horse([HORSES.dun, HORSES.white, HORSES.bay][i], -6 + i * 4 + c.lt * 1.2, 4 + (i % 2) * 1.4, { gait: "walk", phase: c.t * 6 + i, frame: T(c), rider: { l: clanRider(0, i + 2), a: { mood: "scared", mouth: "o", sweat: true } } })),
    labels: (c) => [L("true story", c.start + 0.1, 90, 170, { size: 80 }), L("the camp washed away", cue("washed away", c.start - 1), 90, 280, { size: 62 })],
  },
  // "Yet the Xia emperor was so terrified ... that he surrendered anyway,"
  {
    at: "Yet the Xia emperor",
    set: () => <CityWall flags />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, CITY_WALL_TOP + 1.4, -5.6], 6, 0, -6, 40), orbit([0, CITY_WALL_TOP + 1.4, -5.6], 5.4, 0, -6, 40)],
    actors: (c) => [toon(xiaEmperor, 0, -5.6, { mood: "scared", mouth: "o", sweat: true, lArm: A([150, 30]), rArm: A([150, 30]), look: [0, 0.5] }, { y: CITY_WALL_TOP, frame: T(c), seed: 840 })],
    labels: (c) => [L("the xia emperor", c.start + 0.2, 90, 170, { size: 66 }), L("surrenders anyway", cue("surrendered anyway", c.start - 1), 90, 280, { size: 62 })],
  },
  // "agreeing to pay heavy tribute, supply troops, and send his daughter to marry Genghis Khan."
  {
    at: "agreeing to pay",
    set: () => <CityWall open={1} />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 1.4, 0.5], 10, 0, 5, 40), orbit([0, 1.4, 0.5], 9.2, 0, 5, 40)],
    actors: (c) => [
      toon(genghis, -3.4, 1.2, { mood: "smug", mouth: "smile", look: [0.8, 0] }, { frame: T(c), seed: 81 }),
      ...(c.t > cue("supply troops", c.start - 1) ? [0, 1].map((i) => toon({ ...jinSoldier(i), coat: "#d9542c", hatColor: "#c99a2e" }, 2.6 + i * 1.1, -0.6, { mood: "neutral", mouth: "flat", rProp: "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 850 + i, flip: true })) : []),
      ...(c.t > cue("send his daughter", c.start - 1) ? [toon(princess, 0.4, 0.6, { mood: "worried", mouth: "flat", look: [-0.8, 0] }, { frame: T(c), seed: 855, flip: true })] : []),
    ],
    over: (c) => (
      <g transform="translate(1500 300)" opacity={clamp01((c.t - cue("heavy tribute", c.start - 1)) * 3)} style={SH}>
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} cx={(i - 2) * 64} cy={-Math.abs(i - 2) * 10} r={46} fill="#f2c14e" stroke="#a87a1e" strokeWidth={6} />
        ))}
      </g>
    ),
    labels: (c) => [L("tribute", cue("heavy tribute", c.start - 1), 90, 170, { size: 62 }), L("troops", cue("supply troops", c.start - 1), 90, 260, { size: 62 }), L("a princess bride", cue("send his daughter", c.start - 1), 90, 350, { size: 62 })],
  },
  // "Warm-up complete. Now came the real prize: the Jin Dynasty of Northern China."
  {
    at: "Warm-up complete",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 5.4, -8, 4, 38), orbit([0, 1.4, 3.6], 4.8, -4, 4, 38)],
    actors: (c) => {
      const s = Math.sin(c.lt * 6);
      return [toon(genghis, 0, 3.6, { mood: "smug", mouth: "grin", lArm: A([150, 10]), rArm: A([150, 10]), tilt: s * 5 }, { frame: T(c), seed: 81 })];
    },
    labels: (c) => [L("warm-up: done", c.start + 0.2, 90, 170, { size: 72 })],
  },
  {
    at: "Now came the real prize",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => <ChinaMap show={["mongolia", "xia", "jin", "song"]} hi="jin" t={c.t} />,
    labels: (c) => [L("the real prize: jin", cue("the Jin Dynasty", c.start - 1), 1380, 150, { size: 52 })],
  },
  // "The Jin commanded over fifty million subjects and an army of hundreds of thousands."
  {
    at: "The Jin commanded",
    set: () => <CityWall />,
    sky: "day",
    range: "desert",
    cam: [{ pos: [0, 12, 22], target: [0, 1, 0], fov: 46 }, { pos: [0, 11, 20], target: [0, 1, 0], fov: 46 }],
    actors: (c) => Array.from({ length: 24 }).map((_, i) => toon(jinSoldier(i), -8.4 + (i % 8) * 2.4 + (Math.floor(i / 8) % 2) * 1.2, -1 + Math.floor(i / 8) * 2.2, { mood: "angry", mouth: "flat", rProp: "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 860 + i })),
    labels: (c) => [L("50,000,000+ subjects", cue("fifty million", c.start - 1), 90, 170, { size: 66 }), L("an army of 100,000s", cue("hundreds of thousands", c.start - 1), 90, 280, { size: 60 })],
  },
  // "When the new Jin emperor demanded that Genghis Khan kneel and accept an edict as a lowly vassal,"
  {
    at: "When the new Jin",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: (c) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />,
    cam: [{ pos: [-0.4, 1.6, 4.4], target: [-0.6, 1.1, 0.5], fov: 42 }, { pos: [-0.4, 1.55, 4.0], target: [-0.6, 1.1, 0.5], fov: 42 }],
    actors: (c) => [
      toon(genghis, -1.8, 0.4, { mood: c.lt > 2 ? "angry" : "neutral", mouth: "flat", look: [0.8, 0] }, { frame: T(c), seed: 81 }),
      toon(jinOfficial, 0.2, 0.6, { mood: "smug", mouth: "smirk", rProp: "scroll", rArm: A([80, 30]), look: [-0.8, 0] }, { frame: T(c), seed: 870, flip: true }),
    ],
    over: (c) => <Edict k={c.t - cue("accept an edict", c.start - 1) + 0.3} />,
    labels: (c) => [L("kneel, vassal", cue("kneel", c.start - 1), 90, 170, { size: 70 })],
  },
  // "Genghis reportedly spat on the ground, mounted his horse, and rode north to prepare for war."
  {
    at: "Genghis reportedly spat",
    set: () => <Steppe />,
    sky: "dusk",
    range: "steppe",
    cam: (c) => ({ pos: [-1 + c.lt * 1.6, 1.8, 9], target: [-1 + c.lt * 1.6, 1.4, 2], fov: 40 }),
    actors: (c) => {
      const ride = c.t > cue("mounted his horse", c.start - 1);
      return ride
        ? [horse(HORSES.white, -1 + c.lt * 2.2, 3, { gait: "gallop", phase: c.t * 11, frame: T(c), rider: { l: genghis, a: { mood: "angry", mouth: "grit" } } })]
        : [toon(genghis, -0.4, 3.2, { mood: "angry", mouth: "o", tilt: -10, look: [0.4, 0.6] }, { frame: T(c), seed: 81 }), toon(jinOfficial, 1.6, 3.0, { mood: "surprised", mouth: "o", rProp: "scroll", rArm: A([80, 30]), look: [-0.8, 0] }, { frame: T(c), seed: 870, flip: true })];
    },
    labels: (c) => [L("(reportedly)", c.start + 0.2, 90, 170, { size: 56 }), L("→ war", cue("prepare for war", c.start - 1), 1400, 170, { size: 84 })],
  },
  // "In 1211, the Mongols rode south toward the Great Wall of China."
  {
    at: "In1211",
    set: () => <GreatWall />,
    sky: "day",
    range: "alpine",
    cam: [orbit([0, 6, -8], 30, 8, 6, 42), orbit([0, 6, -8], 27, 4, 6, 42)],
    actors: (c) => Array.from({ length: 6 }).map((_, i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i % 3], -6 + (i % 3) * 3 + c.lt * 0.4, 1 - Math.floor(i / 3) * 2.4 - c.lt * 1.4, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: i === 1 ? genghis : clanRider(i % 5, i), a: { mood: "angry", mouth: "shout" } } })),
    labels: (c) => [L("1211", c.start + 0.1, 90, 170, { size: 110 })],
  },
  // "Quick myth-buster: people imagine ... the iconic stone fortress from tourist brochures. That wall didn't exist yet."
  {
    at: "Quick myth-buster",
    set: () => <GreatWall />,
    sky: "day",
    range: "alpine",
    cam: [orbit([0, 8, -16], 24, 8, 5, 40), orbit([0, 8, -16], 22, 4, 5, 40)],
    over: (c) => <Postcard x={0} k={0} />,
    labels: (c) => [L("myth-buster", c.start + 0.2, 1340, 950, { size: 70 })],
  },
  {
    at: "That wall didn't",
    set: () => <GreatWall />,
    sky: "day",
    range: "alpine",
    cam: [orbit([0, 8, -16], 22, 4, 5, 40), orbit([0, 8, -16], 21, 2, 5, 40)],
    over: (c) => <Postcard x={1} k={c.lt} />,
    labels: (c) => [L("not built yet (that's the later ming wall)", c.start + 0.3, 120, 960, { size: 52 })],
  },
  // "In 1211, the 'Great Wall' was a patchwork of older earthen ramparts and crumbling border forts—"
  {
    at: "In1211 the",
    set: () => <EarthRampart />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 2, -4], 18, 15, 8, 42), orbit([0, 2, -4], 16, 10, 8, 42)],
    labels: (c) => [L("earthen ramparts", cue("earthen ramparts", c.start - 1), 90, 170, { size: 66 }), L("crumbling forts", cue("crumbling border", c.start - 1), 90, 280, { size: 62 })],
  },
  // "and many of the border guards were nomadic Khitan tribes who hated the Jin."
  {
    at: "and many of the border",
    set: () => <EarthRampart />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.4, -2.4], 8, 0, 5, 40), orbit([0, 1.4, -2.4], 7.2, 0, 5, 40)],
    actors: (c) => [0, 1, 2].map((i) => toon(khitan(i), -2.2 + i * 2.2, -2.4 + (i % 2) * 0.4, { mood: "angry", mouth: "grit", rProp: "spear", rArm: A([12, 40]), look: [0.6, 0] }, { frame: T(c), seed: 880 + i })),
    labels: (c) => [L("khitan guards", cue("Khitan", c.start - 1), 90, 170, { size: 70 }), L("they hated the jin", cue("hated the Jin", c.start - 1), 90, 280, { size: 60 })],
  },
  // "When Genghis rode up, they didn't fight him. They swung the gates open and joined his army."
  {
    at: "When Genghis rode up",
    set: (c) => <EarthRampart open={clamp01((c.t - cue("swung the gates", c.start - 1)) / 0.8)} />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.6, -1], 12, -10, 6, 42), orbit([0, 1.6, -1], 11, -6, 6, 42)],
    actors: (c) => {
      const open = c.t > cue("swung the gates", c.start - 1);
      return [
        horse(HORSES.white, -4.2, 1.6, { frame: T(c), rider: { l: genghis, a: { mood: "smug", mouth: "smile" } } }),
        ...[0, 1, 2].map((i) => toon(khitan(i), 1.2 + i * 1.5, -2.6 + (open ? 1.6 : 0), { mood: open ? "happy" : "neutral", mouth: open ? "grin" : "flat", rProp: "spear", rArm: A(open ? [140, 20] : [12, 40]), look: [-0.8, 0] }, { frame: T(c), seed: 880 + i, flip: true })),
      ];
    },
    labels: (c) => [L("gates open", cue("swung the gates", c.start - 1), 90, 170, { size: 70 }), L("→ they join him", cue("joined his army", c.start - 1), 90, 280, { size: 60 })],
  },
  // "Past the wall, a massive Jin army blocked a narrow mountain pass called Yehuling— literally 'Badger's Mouth.'"
  {
    at: "Past the wall",
    set: () => <Pass />,
    sky: "day",
    range: "alpine",
    cam: [{ pos: [-22, 6, 0], target: [0, 1, 0], fov: 40 }, { pos: [-19, 5.5, 0], target: [0, 1, 0], fov: 40 }],
    actors: (c) => Array.from({ length: 15 }).map((_, i) => toon(jinSoldier(i), 2 + Math.floor(i / 5) * 1.6, -2.4 + (i % 5) * 1.2, { mood: "smug", mouth: "flat", rProp: "spear", rArm: A([12, 40]), look: [-0.8, 0] }, { frame: T(c), seed: 900 + i, flip: true })),
    labels: (c) => [L("yehuling pass", cue("Yehuling", c.start - 1), 90, 170, { size: 72 }), L("“badger's mouth”", cue("Badger's Mouth", c.start - 1), 90, 290, { size: 62 })],
  },
  // "The Jin generals thought the cramped terrain would neutralize Mongol horsemen."
  {
    at: "The Jin generals",
    set: () => <Pass />,
    sky: "day",
    range: "alpine",
    blur: 3,
    cam: [orbit([2, 1.55, 0], 3.0, -80, 2, 34), orbit([2, 1.55, 0], 2.7, -80, 2, 34)],
    actors: (c) => [toon({ ...jinSoldier(0), hat: "jin", coat: "#2f7d6a", beard: "long" }, 2, 0, { mood: "smug", mouth: "smirk", rArm: A([100, 40]), look: [-0.6, 0] }, { frame: T(c), seed: 910, flip: true })],
    labels: (c) => [L("“no room for horses!”", cue("neutralize", c.start - 1), 90, 170, { size: 62 })],
  },
  // "Instead, Genghis sent his cavalry clambering over steep mountain ridges to hit the Jin from the flanks and rear."
  {
    at: "Instead Genghis sent",
    set: () => <Pass />,
    sky: "day",
    range: "alpine",
    cam: [{ pos: [-18, 14, 0], target: [2, 2, 0], fov: 46 }, { pos: [-16, 13, 0], target: [2, 2, 0], fov: 46 }],
    actors: (c) => {
      const k = clamp01(c.lt / 3);
      return [
        ...Array.from({ length: 15 }).map((_, i) => toon(jinSoldier(i), 2 + Math.floor(i / 5) * 1.6, -2.4 + (i % 5) * 1.2, { mood: k > 0.6 ? "scared" : "neutral", mouth: k > 0.6 ? "o" : "flat", rProp: "spear", rArm: A([12, 40]), look: [-0.8, 0] }, { frame: T(c), seed: 900 + i, flip: true })),
        ...[0, 1, 2].map((i) => onRidge(horse(HORSES.dun, -6 + k * 10 + i * 2.2, -4.2, { gait: "gallop", phase: c.t * 10 + i, frame: T(c), rider: { l: clanRider(0, i), a: { mood: "angry", mouth: "shout", rProp: "sword", rArm: A([140, 20]) } } }))),
        ...[0, 1, 2].map((i) => onRidge(horse(HORSES.bay, -6 + k * 10 + i * 2.2, 4.2, { gait: "gallop", phase: c.t * 10 + i + 1, frame: T(c), rider: { l: clanRider(0, i + 3), a: { mood: "angry", mouth: "shout", rProp: "spear", rArm: A([140, 20]) } } }))),
      ];
    },
    labels: (c) => [L("over the ridges", c.start + 0.3, 90, 170, { size: 66 }), L("flanks + rear", cue("flanks and rear", c.start - 1), 90, 280, { size: 62 })],
  },
  // "Trapped in a bottleneck, the Jin army panicked and collapsed."
  {
    at: "Trapped in a bottleneck",
    set: () => <Pass />,
    sky: "dusk",
    range: "alpine",
    cam: [{ pos: [-14, 7, 6], target: [2, 0.5, 0], fov: 42 }, { pos: [-12, 6.5, 5], target: [2, 0.5, 0], fov: 42 }],
    actors: (c) => [
      ...Array.from({ length: 8 }).map((_, i) => corpse(jinSoldier(i), 0.5 + (i % 4) * 1.9, -2.2 + Math.floor(i / 4) * 2.6 + (i % 2) * 0.6, { frame: T(c), seed: 920 + i, k: i % 2 ? -1 : 1, arrows: 1 + (i % 2), pool: i % 3 === 0 })),
      ...[0, 1].map((i) => toon(jinSoldier(i + 8), 7.4 + i * 1.2, -0.8 + i * 1.4, { walk: c.t * 9 + i, mood: "scared", mouth: "shout", sweat: true, look: [1, 0] }, { frame: T(c), seed: 930 + i })),
    ],
    labels: (c) => [L("panic. collapse.", cue("panicked", c.start - 1), 90, 170, { size: 72 })],
  },
  // "For years afterward, travelers reported the valley floor was still white with bleached bones."
  {
    at: "For years afterward",
    set: () => <Pass bones />,
    sky: "dusk",
    range: "alpine",
    cam: [{ pos: [-14, 4, 3], target: [0, 0.2, 0], fov: 40 }, { pos: [-11, 3.4, 2.4], target: [0, 0.2, 0], fov: 40 }],
    labels: (c) => [L("years later: white with bones", cue("white with bleached", c.start - 1) - 0.6, 90, 170, { size: 62 }), L("(travelers' reports)", cue("travelers reported", c.start - 1), 90, 270, { size: 50 })],
  },
  // "Then came the real turning point of Mongol history."
  {
    at: "Then came the real turning",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: (c) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />,
    blur: 3,
    cam: [orbit([0, 1.55, 0.5], 2.9, 0, 2, 34), orbit([0, 1.55, 0.5], 2.6, 0, 2, 34)],
    actors: (c) => [toon(genghis, 0, 0.5, { mood: "sly", mouth: "smirk", rArm: A([100, 140]), look: [0.3, -0.2] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("the turning point", c.start + 0.3, 90, 170, { size: 72 })],
  },
  // "Remember how they couldn't crack walled cities in Western Xia?"
  {
    at: "Remember how they",
    set: () => <CityWall />,
    sky: "day",
    range: "desert",
    tint: "rgba(240,200,140,0.18)",
    cam: [orbit([0, 2.4, 1], 11, -12, 2, 44), orbit([0, 2.4, 1], 10, -8, 2, 44)],
    actors: (c) => [0, 1, 2].map((i) => toon(clanRider(0, i + 2), -3 + i * 2.6, 1.6 + (i % 2) * 0.6, { seated: true, mood: "sad", mouth: "frown", look: [0, -0.9] }, { frame: T(c), seed: 800 + i })),
    labels: (c) => [L("remember xia?", c.start + 0.2, 90, 170, { size: 70 })],
  },
  // "This time, Genghis didn't guess— he recruited."
  {
    at: "This time Genghis",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([-0.4, 1.4, 3.6], 6, 0, 4, 38), orbit([-0.4, 1.4, 3.6], 5.4, 0, 4, 38)],
    actors: (c) => [toon(genghis, -1.4, 3.6, { mood: "happy", mouth: "grin", rArm: A([90, 0]), look: [0.8, 0] }, { frame: T(c), seed: 81 }), toon(expert(0), 0.8, 3.6, { mood: "surprised", mouth: "o", lProp: "scroll", lArm: A([40, 90]), look: [-0.8, 0] }, { frame: T(c), seed: 940, flip: true })],
    labels: (c) => [L("he recruited", cue("he recruited", c.start - 1), 90, 170, { size: 76 })],
  },
  // "Every time the Mongols overran a town or took defectors, they spared the engineers, carpenters, and gunpowder specialists and put them on the payroll."
  {
    at: "Every time the Mongols",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 8.5, 0, 5, 40), orbit([0, 1.4, 3.6], 7.8, 0, 5, 40)],
    actors: (c) => [
      ...[0, 1, 2].map((i) => toon(expert(i), -2.4 + i * 2.4, 3.6, { mood: c.t > cue("payroll", c.start - 1) ? "happy" : "worried", mouth: c.t > cue("payroll", c.start - 1) ? "grin" : "flat", rProp: c.t > cue("payroll", c.start - 1) ? "coin" : i === 0 ? "scroll" : null, rArm: A([60, 60]) }, { frame: T(c), seed: 940 + i })),
    ],
    over: (c) => <Pay t={c.t} at={[cue("the engineers", c.start - 1), cue("carpenters", c.start - 1), cue("gunpowder", c.start - 1)]} />,
    labels: (c) => [L("on the payroll", cue("payroll", c.start - 1), 90, 980, { size: 70 })],
  },
];

export const PART9_END = cue("Within months") - 0.3;
export const P9_MUSIC: [number, number, string][] = [
  [cue("So they improvised") - 1, cue("Great Khan The dam"), "war"],
  [cue("Great Khan The dam"), cue("Yet the Xia emperor"), "court"],
  [cue("Yet the Xia emperor"), cue("Past the wall"), "steppe"],
  [cue("Past the wall"), cue("Then came the real turning"), "war"],
  [cue("Then came the real turning"), cue("Within months") - 1, "court"],
];
export const P9_SFX: [number, string, number, number?][] = [
  [cue("A river ran"), "sea-waves-synth.mp3", 0.12, 5],
  [cue("Opening now") + 1.2, "splash.mp3", 0.18],
  [cue("Why are my boots"), "sea-waves-synth1.mp3", 0.12, 5],
  [cue("That actually happened"), "splash.mp3", 0.14],
  [cue("Genghis reportedly spat") + 2.0, "gallop-synth.mp3", 0.14, 3],
  [cue("In1211"), "gallop-synth1.mp3", 0.16, 4],
  [cue("That wall didn't"), "pop-synth.mp3", 0.18],
  [cue("swung the gates"), "creak.mp3", 0.16],
  [cue("Instead Genghis sent"), "gallop-synth2.mp3", 0.16, 4],
  [cue("Trapped in a bottleneck"), "sword-swish-synth.mp3", 0.16],
  [cue("For years afterward"), "wind-synth.mp3", 0.12, 5],
];
