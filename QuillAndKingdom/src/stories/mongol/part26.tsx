// 06 Mongol Empire — PART 26 ("In 1368" → "And Timur's bloodline"): the Ming take Khanbaliq, the Yuan flee north,
// the Ming Great Wall, the Chagatai Khanate falls, Timur rises, skit 11 (Timur's puppet Khan), Güregen.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Box, Cone, Cyl, Dome, Patch } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, corpse, fire, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { clanRider, townsman, townswoman } from "./cast";
import { SkullPile } from "./part10";
import { Khanbaliq } from "./part22";
import { KhanateRow } from "./part25";
import { GerInside, GreatWall, Palace, Steppe } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const redTurban = (i: number): Look => ({ skin: ["#e8bf98", "#e0b088"][i % 2], hair: "#1f1a17", hairStyle: "bun", hat: "wrap", hatColor: "#e0302a", garment: "tunic", coat: ["#7a5a3e", "#5b4a3e", "#8a6a4a"][i % 3], sash: "#e0302a", legs: "#5b4a3e" });
const zhuEmperor: Look = { skin: "#e0b088", hair: "#1f1a17", hairStyle: "bun", hat: "jin", hatColor: "#2b2523", garment: "robe", coat: "#f2c14e", coat2: "#e0b040", trim: "#c8302c", sash: "#c8302c", beard: "short", moustache: "thin", legs: "#c8302c" };
const lastYuan: Look = { ...clanRider(3, 290), hat: "jin", hatColor: "#2b2523", armour: null, coat: "#f2c14e", trim: "#c8302c", sash: "#c8302c", moustache: "thin", beard: undefined, cheeks: true };
const mason = (i: number): Look => ({ skin: ["#e8bf98", "#e0b088"][i % 2], hair: "#1f1a17", hairStyle: "bun", hat: "scarf", hatColor: ["#2f5fa8", "#3e8c5a", "#e8a23a"][i % 3], garment: "tunic", coat: ["#3e8c5a", "#2f5fa8", "#c8302c"][i % 3], sash: "#f2c14e", legs: "#5b4a3e" });
const tourist = (i: number): Look => ({ ...(i % 2 ? townswoman(i + 10) : townsman(i + 10)), hat: "cap", hatColor: ["#e0302a", "#2fa4b5", "#f2c14e"][i % 3], coat: ["#2fa4b5", "#e8a23a", "#7a3f9a"][i % 3] });
const timur: Look = { skin: "#d9a07a", hair: "#3a2a20", hairStyle: "short", hat: "fur", hatColor: "#2b2523", hatTrim: "#f2c14e", plume: "#f4efe3", garment: "robe", coat: "#2f7d6a", coat2: "#1f5f4a", trim: "#f2c14e", sash: "#c8302c", moustache: "big", beard: "full", beardColor: "#3a2a20", scar: true, legs: "#3a2a20" };
const advisor: Look = { skin: "#e0b088", hair: "#1f1a17", hairStyle: "short", hat: "turban", hatColor: "#f4efe3", hatTrim: "#2fa4b5", garment: "robe", coat: "#7a3f9a", trim: "#f2c14e", sash: "#f2c14e", beard: "short", moustache: "thin", legs: "#3a2a20" };
const puppet: Look = { ...clanRider(3, 300), hat: "fur", hatColor: "#f2c14e", hatTrim: "#f4efe3", armour: null, coat: "#e8a23a", trim: "#f4efe3", sash: "#2f5fa8", moustache: undefined, beard: undefined, cheeks: true };
const timurRider = (i: number): Look => ({ ...clanRider(i % 5, i + 310), coat: "#2f7d6a", plume: "#f4efe3", sash: "#c8302c" });

// ground heights of the GreatWall set: the hill (Ball at [0,-1.2,-16], scale 48×10×9) and the wall walk on its ridge
const hill = (x: number, z: number) => -1.2 + 10 * Math.sqrt(Math.max(0, 1 - (x / 48) ** 2 - ((z + 16) / 9) ** 2));
const wallTop = (x: number) => 9 * Math.sqrt(Math.max(0, 1 - (x / 46) ** 2)) - 1.2 + 2.4;

// ---------- local sets ----------
const Samarkand: React.FC = () => (
  <group>
    <Patch p={[0, 0, 0]} rad={200} seg={32} c="#dcc08a" />
    <Patch p={[0, 0.02, -2]} w={20} d={14} c="#e9d3a6" />
    <Box p={[0, 4, -9]} s={[12, 8, 3]} c="#e6c995" />
    <Box p={[0, 3.2, -7.42]} s={[4.4, 6.4, 0.2]} c="#1f6f9a" />
    <Box p={[0, 2.6, -7.28]} s={[2.4, 5.2, 0.12]} c="#f2c14e" />
    <Cyl p={[0, 8.6, -9]} rt={2.8} rb={2.8} h={1.2} seg={20} c="#e6c995" />
    <Dome p={[0, 9.1, -9]} rad={2.7} seg={20} sy={1.3} c="#2fa4b5" />
    {[-7.2, 7.2].map((x) => (
      <group key={x}>
        <Cyl p={[x, 6, -8.6]} rt={0.7} rb={0.9} h={12} seg={12} c="#e6c995" />
        <Cyl p={[x, 9, -8.6]} rt={0.76} rb={0.76} h={1.2} seg={12} c="#2fa4b5" />
        <Cone p={[x, 12.6, -8.6]} rad={0.85} h={1.4} seg={12} c="#2fa4b5" />
      </group>
    ))}
  </group>
);

// ---------- overlays ----------
const MingBanner: React.FC<{ k: number }> = ({ k }) => (
  <g transform={`translate(1500 520) scale(${0.6 + 0.4 * clamp01(k * 3)})`} opacity={clamp01(k * 3)} style={SH}>
    <rect x={-190} y={-260} width={380} height={520} rx={18} fill="#c8302c" stroke="#f2c14e" strokeWidth={14} />
    <text y={-40} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={180} fill="#f2c14e">明</text>
    <text y={150} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={70} fill="#fff6d8">ming</text>
  </g>
);
const Ghosts: React.FC<{ t: number; k: number }> = ({ t, k }) => (
  <g opacity={0.45 * clamp01(k * 2)}>
    {[0, 1, 2, 3].map((i) => {
      const x = 1100 + i * 190 - ((t * 120) % 190);
      return (
        <g key={i} transform={`translate(${x} ${300 + (i % 2) * 40})`} fill="#e8eef6">
          <ellipse cx={0} cy={0} rx={70} ry={34} />
          <circle cx={-80} cy={-34} r={22} />
          <rect x={-10} y={-90} width={26} height={64} rx={12} />
          <circle cx={3} cy={-110} r={22} />
          {[-46, -10, 24, 50].map((lx) => (
            <rect key={lx} x={lx} y={20} width={12} height={48} rx={6} />
          ))}
        </g>
      );
    })}
  </g>
);
const Bricks: React.FC<{ t: number; at: number }> = ({ t, at }) => (
  <g style={SH}>
    {Array.from({ length: 12 }).map((_, i) => {
      const k = clamp01((t - at - i * 0.15) * 3);
      if (k <= 0) return null;
      const x = 1290 + (i % 4) * 140 + (Math.floor(i / 4) % 2) * 70;
      const y = 900 - Math.floor(i / 4) * 64 - (1 - k) * 120;
      return <rect key={i} x={x} y={y} width={130} height={56} rx={6} fill={i % 3 ? "#a8463a" : "#8a5a4a"} stroke="#5b3a24" strokeWidth={5} opacity={k} />;
    })}
  </g>
);
const Tree: React.FC<{ k: number; t: number; at: number }> = ({ k, t, at }) => {
  const x = clamp01((t - at) * 2);
  return (
    <g opacity={clamp01(k * 3)} style={SH}>
      <rect x={560} y={230} width={800} height={160} rx={30} fill="#f2c14e" />
      <text x={960} y={330} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={70} fill="#5b3a24">genghis khan</text>
      <path d="M 760 390 L 760 520 M 1160 390 L 1160 520" stroke="#fff" strokeWidth={12} />
      <rect x={560} y={520} width={400} height={130} rx={26} fill="#3e8c5a" />
      <text x={760} y={600} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={48} fill="#fff">his bloodline ✓</text>
      <g opacity={x}>
        <rect x={1000} y={520} width={360} height={130} rx={26} fill="#8f8a84" />
        <text x={1180} y={600} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={52} fill="#fff">timur ✗</text>
      </g>
    </g>
  );
};
const Strings: React.FC<{ from: { x: number; y: number }; to: { x: number; y: number }; k: number }> = ({ from, to, k }) => (
  <g opacity={clamp01(k * 3)} stroke="#fff6d8" strokeWidth={5}>
    {[-24, 0, 24].map((d) => (
      <line key={d} x1={from.x + d * 0.6} y1={from.y} x2={to.x + d} y2={to.y} />
    ))}
    <rect x={from.x - 70} y={from.y - 12} width={140} height={24} rx={8} fill="#7a5233" stroke="none" />
  </g>
);

const gerLight = (c: { t: number }) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />;
const rowShot = (fallen: number[], hi?: number): Omit<ShotDef, "at"> => ({
  set: () => <Steppe camp={false} />,
  sky: "day",
  range: "none",
  blur: 8,
  cam: [orbit([0, 1.4, 3], 7, 0, 3, 38), orbit([0, 1.4, 3], 7, 0, 3, 38)],
  over: (c) => <KhanateRow t={c.t} k={c.lt} fallen={fallen} hi={hi} crossAt={c.start + 0.6} />,
});

// skit 11: TIMUR (left) · ADVISOR (right) · PUPPET (enters, centre)
type Ctx = Parameters<NonNullable<ShotDef["actors"]>>[0];
const PUP_IN = () => cue("Here's one");
const ti = (c: Ctx) =>
  toon(timur, -1.3, 0.4, { talk: c.talk("TIMUR"), mood: c.t > cue("Ooh slight") - 0.1 && c.t < cue("Fine Go find") + 1.2 ? "angry" : c.t > cue("I'm marrying") - 0.1 ? "sly" : "smug", mouth: "grin", rProp: "staff", rArm: A([20, 30]), lArm: c.t < cue("Ooh slight") ? A([140, 20]) : A([60, 50]), look: [0.8, 0] }, { frame: c.frame, seed: 2800 });
const ad = (c: Ctx) =>
  toon(advisor, 1.3, 0.5, { talk: c.talk("ADVISOR"), mood: c.t > PUP_IN() - 0.1 ? "happy" : "worried", mouth: "smile", sweat: c.t > cue("Ooh slight") && c.t < PUP_IN(), rProp: "scroll", rArm: A([70, 50]), look: [-0.8, 0] }, { frame: c.frame, seed: 2801, flip: true });
const pu = (c: Ctx) =>
  toon(puppet, 0.2 + Math.max(0, 1 - (c.t - PUP_IN()) / 0.8) * 1.6, 0.9, { talk: c.talk("PUPPET"), mood: c.t > cue("Sit in that tent") - 0.1 ? "worried" : "happy", mouth: "grin", lProp: c.t > cue("Sit in that tent") + 1.4 ? "cup" : null, lArm: A([60, 70]), look: [-0.6, 0] }, { frame: c.frame, seed: 2802, h: 1.55 });
function puppetSkit(): ShotDef[] {
  const base: Omit<ShotDef, "at" | "cam" | "actors"> = { set: () => <GerInside />, sky: "interior", range: "none", lights: gerLight };
  const two = [{ pos: [0, 1.6, 4.4], target: [0, 1.0, 0.5], fov: 44 }, { pos: [0, 1.55, 4.1], target: [0, 1.0, 0.5], fov: 44 }] as ShotDef["cam"];
  const onT = [orbit([-1.3, 1.55, 0.4], 2.8, 12, 2, 34), orbit([-1.3, 1.55, 0.4], 2.6, 10, 2, 34)] as ShotDef["cam"];
  const onA = [orbit([1.3, 1.55, 0.5], 2.8, -12, 2, 34), orbit([1.3, 1.55, 0.5], 2.6, -10, 2, 34)] as ShotDef["cam"];
  const onP = [orbit([0.2, 1.35, 0.9], 2.6, -4, 2, 34), orbit([0.2, 1.35, 0.9], 2.4, -2, 2, 34)] as ShotDef["cam"];
  const duo = (c: Ctx) => [ti(c), ad(c)];
  const trio = (c: Ctx) => [ti(c), ad(c), pu(c)];
  return [
    { ...base, at: "Alright boys", cam: two, actors: duo, labels: (c) => [L("persia · iraq · north india", cue("conquered Persia", c.start - 1), 90, 170, { size: 56 })] },
    { ...base, at: "Ooh slight", blur: 3, cam: onA, actors: (c) => [ad(c)], labels: (c) => [L("“slight hr issue”", c.start + 0.3, 90, 170, { size: 60 })] },
    { ...base, at: "Fine Go find", blur: 3, cam: onT, actors: (c) => [ti(c)] },
    { ...base, at: "Here's one", cam: two, actors: trio, labels: (c) => [L("“certified genghisid”", cue("Certified", c.start - 1), 90, 170, { size: 60 })] },
    { ...base, at: "Awesome Congratulations", blur: 3, cam: onT, actors: (c) => [ti(c)] },
    { ...base, at: "Wait really", blur: 3, cam: onP, actors: (c) => [pu(c)] },
    { ...base, at: "Sit in that tent", cam: two, actors: trio, labels: (c) => [L("army · taxes · conquests: timur", cue("I'll run the army", c.start - 1), 90, 170, { size: 54 })] },
    { ...base, at: "Then what do I call", blur: 3, cam: onP, actors: (c) => [pu(c)] },
    { ...base, at: "I'm marrying", blur: 3, cam: onT, actors: (c) => [ti(c)], labels: (c) => [L("“royal son-in-law”", cue("royal son-in-law", c.start - 1), 90, 170, { size: 62 })] },
  ];
}

export const SHOTS_P26: ShotDef[] = [
  // "In 1368, his rebel armies stormed Khanbaliq."
  {
    at: "In1368",
    set: () => (
      <group>
        <Khanbaliq />
      </group>
    ),
    sky: "day",
    range: "hills",
    cam: [{ pos: [0, 5, 24], target: [0, 5, -4], fov: 46 }, { pos: [1.5, 5, 22], target: [0, 5, -4], fov: 46 }],
    actors: (c) => [...[0, 1, 2, 3, 4].map((i) => toon(redTurban(i), -6 + i * 3, 6 + (i % 2) * 1.5, { walk: c.t * 8 + i, mood: "angry", mouth: "shout", rProp: i % 2 ? "torch" : "spear", rArm: A([150, 20]), look: [0, -1] }, { frame: T(c), seed: 2810 + i })), fire([-12, 12, -6], c.t, 2.2, 1), smoke([-12, 15, -6], c.t, 5, 2.4), fire([16, 0.4, -4.6], c.t, 2.4, 3), smoke([16, 4, -4.6], c.t, 9, 2.4)],
    labels: (c) => [L("1368: khanbaliq stormed", c.start + 0.1, 90, 170, { size: 64 })],
  },
  // "The last Mongol emperor fled north into the open grasslands his ancestors had come from a century and a half earlier."
  {
    at: "The last Mongol emperor",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "steppe",
    cam: (c) => ({ pos: [-c.lt * 3, 1.9, 10], target: [-c.lt * 3, 1.3, 2], fov: 40 }),
    actors: (c) => [horse(HORSES.white, -c.lt * 3.2, 2.4, { gait: "gallop", phase: c.t * 11, frame: T(c), flip: true, rider: { l: lastYuan, a: { mood: "scared", mouth: "o", sweat: true } } }), horse(HORSES.dun, 2.6 - c.lt * 3.2, 3.6, { gait: "gallop", phase: c.t * 11 + 2, frame: T(c), flip: true, rider: { l: clanRider(3, 295), a: { mood: "worried", mouth: "frown" } } })],
    labels: (c) => [L("the last yuan emperor flees north", c.start + 0.2, 90, 170, { size: 56 }), L("back to the grasslands", cue("open grasslands", c.start - 1), 90, 280, { size: 56 })],
  },
  // "Zhu Yuanzhang proclaimed a brand-new Chinese dynasty: the Ming."
  {
    at: "Zhu Yuanzhang proclaimed",
    set: () => <Palace />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 2.25, -6], 3.0, -6, 2, 34), orbit([0, 2.25, -6], 2.7, -3, 2, 34)],
    actors: (c) => [toon(zhuEmperor, -0.4, -6.0, { mood: "smug", mouth: "smile", rArm: A([60, 40]), look: [0.4, 0] }, { y: 0.8, frame: T(c), seed: 2820 })],
    over: (c) => <MingBanner k={c.t - cue("the Ming", c.start - 1) + 0.3} />,
    labels: (c) => [L("emperor zhu yuanzhang", c.start + 0.2, 90, 170, { size: 58 })],
  },
  // "And remember how the crumbled old Great Wall failed to stop Genghis Khan back in 1211?"
  {
    at: "And remember how the crumbled",
    set: () => <GreatWall />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 8, -16], 24, 8, 5, 40), orbit([0, 8, -16], 21, 3, 5, 40)],
    labels: (c) => [L("1211: the old wall failed", c.start + 0.3, 90, 170, { size: 60 })],
  },
  // "The Ming emperors were traumatized by the memory of Mongol horsemen riding back south."
  {
    at: "The Ming emperors",
    set: () => <Palace />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 2.25, -6], 3.0, 6, 2, 34), orbit([0, 2.25, -6], 2.8, 3, 2, 34)],
    actors: (c) => [toon(zhuEmperor, -0.4, -6.0, { mood: "scared", mouth: "o", sweat: true, lArm: A([40, 120]), rArm: A([40, 120]), look: [0.6, -0.4] }, { y: 0.8, frame: T(c), seed: 2820 })],
    over: (c) => <Ghosts t={c.t} k={c.t - cue("Mongol horsemen", c.start - 1)} />,
    labels: (c) => [L("traumatized", c.start + 0.3, 90, 170, { size: 66 })],
  },
  // "So over the next two centuries, they poured staggering fortunes into building a colossal, brick-and-stone fortress stretching thousands of kilometers across the northern mountains."
  {
    at: "So over the next two",
    set: () => <GreatWall />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 9.4, -14.5], 10, 10, 7, 40), orbit([0, 9.4, -14.5], 9, 6, 7, 40)],
    actors: (c) => [0, 1, 2, 3].map((i) => toon(mason(i), -3.6 + i * 2.4, -12.6 + (i % 2) * 0.5, { walk: i % 2 ? c.t * 5 : undefined, mood: "happy", mouth: "grit", lArm: A([150, 20]), rArm: A([150, 20]), sweat: true }, { y: hill(-3.6 + i * 2.4, -12.6 + (i % 2) * 0.5), frame: T(c), seed: 2830 + i })),
    over: (c) => <Bricks t={c.t} at={cue("brick-and-stone", c.start - 1)} />,
    labels: (c) => [L("two centuries of building", c.start + 0.3, 90, 170, { size: 58 }), L("brick & stone · thousands of km", cue("brick-and-stone", c.start - 1), 90, 280, { size: 54 })],
  },
  // "Nearly every kilometer of the famous Great Wall tourists walk on today was built specifically because China was still terrified of the Mongols."
  {
    at: "Nearly every kilometer",
    set: () => <GreatWall />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 11.2, -16], 7.5, -14, 8, 40), orbit([0, 11.2, -16], 6.8, -10, 8, 40)],
    actors: (c) => [0, 1, 2].map((i) => toon(tourist(i), -2.2 + i * 2.2, -16, { mood: "happy", mouth: "grin", lArm: i === 1 ? A([140, 30]) : A([20, 20]), look: [0, -0.6] }, { y: wallTop(-2.2 + i * 2.2), frame: T(c), seed: 2840 + i })),
    labels: (c) => [L("today's great wall = ming", c.start + 0.3, 90, 170, { size: 60 }), L("built out of fear of the mongols", cue("still terrified", c.start - 1), 90, 280, { size: 54 })],
  },
  // "Third: Central Asia's Chagatai Khanate."
  { ...rowShot([2, 3], 1), at: "Third Central", labels: (c) => [L("third to fall", c.start + 0.2, 90, 170, { size: 66 })] },
  // "As the khanate fractured, a ruthless, brilliant Turkic-Mongol warlord with a limp rose from the rubble in Samarkand: Timur, known in Europe as Tamerlane."
  {
    at: "As the khanate fractured",
    set: () => <Samarkand />,
    sky: "desert",
    range: "desert",
    cam: [{ pos: [0, 3.2, 12], target: [0, 6.2, -9], fov: 52 }, { pos: [0, 3.0, 10.5], target: [0, 6.2, -9], fov: 52 }],
    actors: (c) => [toon(timur, -2.4, -3.2, { walk: c.t * 3, mood: "smug", mouth: "smirk", rProp: "staff", rArm: A([20, 30]), look: [0, 0] }, { frame: T(c), seed: 2800 })],
    labels: (c) => [L("samarkand", cue("Samarkand", c.start - 1), 90, 170, { size: 64 }), L("timur “the lame” = tamerlane", cue("Timur known", c.start - 1), 90, 280, { size: 54 })],
  },
  // "Timur conquered everything from Turkey to Delhi,"
  {
    at: "Timur conquered everything",
    set: () => <Steppe camp={false} />,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.4, 2], 12, 0, 5, 40), orbit([0, 1.4, 2], 11, 0, 5, 40)],
    actors: (c) => Array.from({ length: 6 }).map((_, i) => horse([HORSES.black, HORSES.dun, HORSES.bay][i % 3], -5 + (i % 3) * 3.2 + ((c.lt * 2) % 1.4), 1 + Math.floor(i / 3) * 2.4, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: i === 1 ? timur : timurRider(i), a: { mood: "angry", mouth: "shout", rProp: i === 1 ? "staff" : "sword", rArm: A([140, 20]) } } })),
    labels: (c) => [L("turkey → delhi", c.start + 0.3, 90, 170, { size: 66 })],
  },
  // "building towers out of tens of thousands of skulls in an attempt to resurrect Genghis's glory."
  {
    at: "building towers out of",
    set: () => (
      <group>
        <Steppe camp={false} />
        <SkullPile p={[-3.4, 0, -1.6]} n={5} />
        <SkullPile p={[3.6, 0, -2.2]} n={5} />
      </group>
    ),
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 1.6, 0], 10, 0, 6, 40), orbit([0, 1.6, 0], 9.2, 0, 6, 40)],
    actors: (c) => [toon(timur, 0.4, 1.4, { mood: "smug", mouth: "smirk", rProp: "staff", rArm: A([20, 30]), lArm: A([110, 30]), look: [-0.6, -0.2] }, { frame: T(c), seed: 2800 }), corpse(timurRider(9), -1.6, 3.2, { frame: T(c), seed: 2850, arrows: 2 }), corpse(clanRider(2, 320), 2.6, 3.4, { frame: T(c), seed: 2851, k: -1, pool: true })],
    labels: (c) => [L("towers of skulls", c.start + 0.2, 90, 170, { size: 66 }), L("“genghis's glory”", cue("Genghis's glory", c.start - 1), 90, 280, { size: 58 })],
  },
  // "He had just one awkward legal problem: he wasn't a direct male-line descendant of Genghis Khan. And on the steppe, only Genghis's bloodline could legally wear the title of Khan."
  {
    at: "He had just one awkward",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    blur: 8,
    cam: [orbit([0, 1.4, 3], 7, 0, 3, 38), orbit([0, 1.4, 3], 7, 0, 3, 38)],
    over: (c) => <Tree k={c.lt} t={c.t} at={cue("male-line", c.start - 1)} />,
    labels: (c) => [L("one awkward legal problem", c.start + 0.2, 90, 170, { size: 60 }), L("only genghis's bloodline = khan", cue("only Genghis's", c.start - 1), 90, 960, { size: 56 })],
  },
  ...puppetSkit(),
  // "Timur genuinely ruled his terrifying empire behind powerless puppet Khans, proudly using the title Guregen— 'Royal Son-in-Law.'"
  {
    at: "Timur genuinely ruled",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0, 1.7, 4.6], target: [0, 1.2, 0.4], fov: 44 }, { pos: [0, 1.65, 4.3], target: [0, 1.2, 0.4], fov: 44 }],
    actors: (c) => [toon(puppet, -1.0, 0.8, { mood: "worried", mouth: "flat", lProp: "cup", lArm: A([60, 70]), rArm: A([90, 10]) }, { frame: T(c), seed: 2802, h: 1.55 }), toon(timur, 1.2, 0.2, { mood: "sly", mouth: "smirk", rProp: "staff", rArm: A([20, 30]), lArm: A([150, 30]), look: [-0.8, 0] }, { frame: T(c), seed: 2800, flip: true })],
    over: (c, project) => <Strings from={project([0.62, 2.3, 0.2])} to={project([-0.45, 0.95, 0.8])} k={c.t - cue("puppet Khans", c.start - 1)} />,
    labels: (c) => [L("puppet khans", cue("puppet Khans", c.start - 1), 90, 170, { size: 62 }), L("güregen = “royal son-in-law”", cue("Guregen", c.start - 1), 90, 960, { size: 56 })],
  },
];

export const PART26_END = cue("And Timur's bloodline") - 0.3;
export const P26_MUSIC: [number, number, string][] = [
  [cue("In1368") - 1, cue("And remember how the crumbled"), "war"],
  [cue("And remember how the crumbled"), cue("Third Central"), "court"],
  [cue("Third Central"), cue("Alright boys") - 0.5, "war"],
  [cue("Alright boys") - 0.5, cue("And Timur's bloodline") - 1, "court"],
];
export const P26_SFX: [number, string, number, number?][] = [
  [cue("In1368"), "fire-synth.mp3", 0.08, 4],
  [cue("The last Mongol emperor"), "gallop-synth2.mp3", 0.1, 3],
  [cue("Zhu Yuanzhang proclaimed") + 1.5, "pop-small-v3.mp3", 0.12],
  [cue("So over the next two") + 2, "pop-small-v.mp3", 0.1],
  [cue("Timur conquered everything"), "gallop-synth.mp3", 0.1, 3],
  [cue("building towers out of"), "wind-synth2.mp3", 0.08, 4],
  [cue("Here's one"), "whoosh-soft-synth.mp3", 0.12],
  [cue("Timur genuinely ruled"), "creak.mp3", 0.12],
];
