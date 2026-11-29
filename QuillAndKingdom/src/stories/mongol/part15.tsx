// 06 Mongol Empire — PART 15 ("His two eldest sons" → "In 1236"): Jochi vs Chagatai, Ögedei chosen, the cup oath +
// skit 6 (the horse-trough cup), Rashid al-Din's goblets, Ögedei's reign, Karakorum and the silver fountain tree.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Ball, Box, Cone, Cyl, Dome, Patch } from "../../kit3d/prims";
import { LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, horse, makeCues, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { CAST, clanRider, herder } from "./cast";
import { ChinaMap } from "./part8";
import { CityWall, Ger, GerInside, Steppe } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const genghisOld: Look = { ...CAST.temujinYoung, hair: "#8a8278", beard: "short", beardColor: "#bfb8ae", moustache: "mongol", hatColor: "#c8302c", hatTrim: "#f2c14e", coat: "#2f5fa8", coat2: "#264d8a", trim: "#f2c14e", sash: "#f2c14e" };
const jochi: Look = { ...clanRider(2, 21), hat: "fur", hatColor: "#3e8c5a", hatTrim: "#d8c19a", armour: null, coat: "#3e8c5a", trim: "#d8c19a", sash: "#f2c14e", moustache: "thin", beard: undefined };
const chagatai: Look = { ...clanRider(1, 22), hat: "fur", hatColor: "#3a3330", hatTrim: "#c8302c", armour: null, coat: "#7a2f28", trim: "#c8302c", sash: "#3a3330", moustache: "big", beard: "short" };
const ogedei: Look = { ...clanRider(0, 23), hat: "fur", hatColor: "#e8a23a", hatTrim: "#f4efe3", armour: null, coat: "#e8a23a", coat2: "#c98a26", trim: "#f4efe3", sash: "#2f5fa8", moustache: "mongol", beard: "goatee", cheeks: true };
const attendant: Look = { ...herder(90), hat: "cap", hatColor: "#2fa4b5", coat: "#2fa4b5", sash: "#f4efe3", beard: undefined, moustache: undefined };
const friar: Look = { skin: "#f0c8a8", hair: "#8a5a33", hairStyle: "tonsure", garment: "robe", coat: "#7a5a3e", trim: "#5b3a24", sash: "#f4efe3", legs: "#5b3a24" };
const boucher: Look = { skin: "#f0c8a8", hair: "#8a5a33", hairStyle: "short", hat: "cap", hatColor: "#2f5fa8", garment: "tunic", coat: "#6b3fa0", sash: "#f2c14e", moustache: "curl", legs: "#3a3a4a" };

// ---------- sets ----------
const Karakorum: React.FC = () => (
  <group>
    <Steppe camp={false} />
    {/* low earthen wall */}
    {[[0, -14, 40, 1, 2.2], [0, 14, 40, 1, 2.2], [-20, 0, 1, 28.6, 2.36], [20, 0, 1, 28.6, 2.36]].map(([x, z, w, d, h], i) => (
      <Box key={i} p={[x, h / 2, z]} s={[w, h, d]} c="#b8a07a" />
    ))}
    {/* Buddhist temple */}
    <Box p={[-8, 1.6, -5]} s={[5, 3.2, 4]} c="#e8dcc2" />
    <Cone p={[-8, 4.3, -5]} rad={4.2} h={2.4} seg={4} c="#c8302c" r={[0, Math.PI / 4, 0]} />
    <Cone p={[-8, 6.1, -5]} rad={2.4} h={1.6} seg={4} c="#c8302c" r={[0, Math.PI / 4, 0]} />
    {/* mosque */}
    <Box p={[0, 1.8, -6]} s={[5, 3.6, 4]} c="#f4efe3" />
    <Dome p={[0, 3.55, -6]} rad={1.8} c="#2fa4b5" />
    <Cyl p={[3.2, 3.4, -6.6]} rt={0.35} rb={0.45} h={6.8} seg={8} c="#f4efe3" />
    <Cone p={[3.2, 7.2, -6.6]} rad={0.5} h={1} seg={8} c="#2fa4b5" />
    {/* church */}
    <Box p={[8, 1.6, -5]} s={[4, 3.2, 5]} c="#d8c8a8" />
    <Cone p={[8, 3.9, -5]} rad={3.2} h={1.6} seg={4} c="#7a5233" r={[0, Math.PI / 4, 0]} />
    <Box p={[8, 5.6, -5]} s={[0.25, 1.8, 0.25]} c="#f2c14e" />
    <Box p={[8, 6.0, -5]} s={[1.0, 0.25, 0.25]} c="#f2c14e" />
    {/* the palace + gers */}
    <Box p={[0, 2.4, -11]} s={[10, 4.8, 4]} c="#f4efe3" />
    <Cone p={[0, 6.0, -11]} rad={7.4} h={2.6} seg={4} c="#2f7d6a" r={[0, Math.PI / 4, 0]} />
    {[[-14, 4], [13, 5], [-13, -10], [14, -10]].map(([x, z], i) => (
      <Ger key={i} p={[x, 0, z]} r={2} face={0.3} />
    ))}
    <Patch p={[0, 0.05, 0]} w={4} d={26} c="#c8b27f" />
  </group>
);
const SilverTree: React.FC<{ p: [number, number, number] }> = ({ p }) => (
  <group position={p}>
    <Cyl p={[0, 0.95, 0]} rt={0.14} rb={0.22} h={1.8} seg={10} c="#d8dde3" />
    {[[-0.5, 1.85, 0.2], [0.5, 1.95, -0.15], [0, 2.25, 0], [-0.3, 2.35, -0.25], [0.35, 2.35, 0.25]].map(([x, y, z], i) => (
      <Ball key={i} p={[x, y, z]} rad={0.42} detail={1} c={i % 2 ? "#e8edf2" : "#c9d0d8"} />
    ))}
    {[[-0.4, 1.4], [0.4, 1.4], [-0.4, 0.9], [0.4, 0.9]].map(([x, y], i) => (
      <Ball key={`l${i}`} p={[x * 0.55, y, 0.2]} rad={0.1} c="#f2c14e" />
    ))}
    <Cyl p={[0, 0.1, 0]} rt={0.8} rb={0.9} h={0.16} seg={16} c="#b8c0c8" />
  </group>
);

// ---------- overlays ----------
const Trough: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.6 + 0.4 * clamp01(k * 3))})`} opacity={clamp01(k * 4)} style={SH}>
    <path d="M -220 -60 L 220 -60 L 180 80 L -180 80 Z" fill="#8a5a33" stroke="#5b3a24" strokeWidth={10} />
    <rect x={-210} y={-70} width={420} height={24} rx={8} fill="#c8302c" opacity={0.85} />
    <path d="M 210 -40 Q 320 -40 300 40 Q 280 80 190 60" stroke="#7f8a96" strokeWidth={22} fill="none" strokeLinecap="round" />
    <circle cx={-120} cy={20} r={10} fill="#5b3a24" />
    <circle cx={120} cy={20} r={10} fill="#5b3a24" />
  </g>
);
export const Goblet: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.4 + 0.6 * clamp01(k * 2))})`} opacity={clamp01(k * 4)} style={SH}>
    <path d="M -150 -200 L 150 -200 Q 140 0 0 40 Q -140 0 -150 -200 Z" fill="#f2c14e" stroke="#a87a1e" strokeWidth={10} />
    <rect x={-16} y={40} width={32} height={120} fill="#f2c14e" />
    <ellipse cx={0} cy={170} rx={110} ry={24} fill="#f2c14e" stroke="#a87a1e" strokeWidth={8} />
    <ellipse cx={0} cy={-200} rx={150} ry={26} fill="#7a2f28" />
  </g>
);
const Streams: React.FC<{ from: { x: number; y: number }; s: number; t: number; k: number; at: number[] }> = ({ from, s, t, k, at }) => {
  const cols = ["#8a1f3a", "#f4efe3", "#e8c24a", "#d9a03a"];
  return (
    <g>
      {cols.map((c, i) => {
        const on = clamp01((t - at[i]) * 3);
        const dx = (i - 1.5) * 90 * s;
        return on > 0 ? <path key={i} d={`M ${from.x + dx * 0.3} ${from.y} Q ${from.x + dx} ${from.y + 40 * s} ${from.x + dx * 1.4} ${from.y + 220 * s}`} stroke={c} strokeWidth={14 * s} fill="none" strokeLinecap="round" opacity={on} strokeDasharray={`${20 * s} ${10 * s}`} strokeDashoffset={-t * 80} /> : null;
      })}
      <g transform={`translate(${from.x} ${from.y - 210 * s}) scale(${s})`} opacity={clamp01(k)}>
        <circle r={22} fill="#e8edf2" />
        <path d="M -40 10 Q 0 -30 40 10 L 30 60 L -30 60 Z" fill="#d8dde3" />
        <path d="M 20 -6 L 90 -30 L 96 -10 L 26 6 Z" fill="#f2c14e" />
      </g>
    </g>
  );
};

// ---------- sets / lights ----------
const gerSet = () => <GerInside />;
const gerLight = (c: { t: number }) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />;
const tintPast = "rgba(240,200,140,0.18)";

// skit 6: OGEDEI (left, seated) · CHAGATAI (right) · ATTENDANT (right, later)
type Ctx = Parameters<NonNullable<ShotDef["actors"]>>[0];
const og = (c: Ctx) => toon(ogedei, -1.2, 0.5, { seated: true, talk: c.talk("OGEDEI"), mood: c.t > cue("Tell Chagatai") - 0.1 ? "sly" : "happy", mouth: "grin", rProp: "cup", rArm: A([60, 90]), look: [0.8, 0], tilt: Math.sin(c.t * 3) * 3 }, { frame: c.frame, seed: 1600 });
const ch = (c: Ctx) => toon(chagatai, 1.0, 0.5, { talk: c.talk("CHAGATAI"), mood: "angry", mouth: "flat", rArm: A([110, 20]), look: [-0.8, 0] }, { frame: c.frame, seed: 1601, flip: true });
const at = (c: Ctx) => toon(attendant, 1.0, 0.6, { talk: c.talk("ATTENDANT"), mood: c.t > cue("Sire that is not") - 0.1 ? "surprised" : "worried", mouth: "flat", sweat: true, lArm: A([60, 110]), look: [-0.8, 0] }, { frame: c.frame, seed: 1602, flip: true });
function cupSkit(): ShotDef[] {
  const base: Omit<ShotDef, "at" | "cam" | "actors"> = { set: gerSet, sky: "interior", range: "none", lights: gerLight };
  const two = [{ pos: [0, 1.6, 4.2], target: [0, 1.0, 0.5], fov: 42 }, { pos: [0, 1.55, 3.9], target: [0, 1.0, 0.5], fov: 42 }] as ShotDef["cam"];
  const onOg = [orbit([-1.2, 1.1, 0.5], 2.8, 12, 2, 34), orbit([-1.2, 1.1, 0.5], 2.6, 10, 2, 34)] as ShotDef["cam"];
  const onR = [orbit([1.0, 1.55, 0.5], 2.8, -12, 2, 34), orbit([1.0, 1.55, 0.5], 2.6, -10, 2, 34)] as ShotDef["cam"];
  return [
    { ...base, at: "Brother you are", cam: two, actors: (c) => [og(c), ch(c)], labels: (c) => [L("“max 3 cups a day”", cue("maximum three cups", c.start - 1), 90, 170, { size: 62 })] },
    { ...base, at: "Fine Three cups", blur: 3, cam: onOg, actors: (c) => [og(c)] },
    { ...base, at: "Your Majesty you've", blur: 3, cam: onR, actors: (c) => [at(c)], labels: (c) => [L("cups so far: 2", c.start + 0.2, 90, 170, { size: 62 })] },
    { ...base, at: "Relax Bring me", blur: 3, cam: onOg, actors: (c) => [og(c)] },
    { ...base, at: "Sire that is not", cam: two, actors: (c) => [og(c), at(c)], over: (c, project) => { const p = project([-0.1, 0.9, 1.0]); return <Trough x={p.x} y={p.y} k={c.t - cue("horse trough", c.start - 1) + 0.2} s={p.ppm / 300} />; }, labels: (c) => [L("cup #3", cue("horse trough", c.start - 1), 1300, 170, { size: 72 })] },
    { ...base, at: "Tell Chagatai", blur: 3, cam: onOg, actors: (c) => [og(c)], labels: (c) => [L("“technically under my limit”", cue("technically", c.start - 1), 90, 980, { size: 58 })] },
  ];
}

export const SHOTS_P15: ShotDef[] = [
  // "His two eldest sons couldn't stand each other."
  {
    at: "His two eldest",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.5, 3.6], 5.6, 0, 3, 38), orbit([0, 1.5, 3.6], 5.0, 0, 3, 38)],
    actors: (c) => [toon(jochi, -0.9, 3.6, { mood: "angry", mouth: "grit", look: [0.8, 0] }, { frame: T(c), seed: 1610 }), toon(chagatai, 0.9, 3.6, { mood: "angry", mouth: "grit", look: [-0.8, 0] }, { frame: T(c), seed: 1601, flip: true })],
    labels: (c) => [L("jochi", c.start + 0.3, 400, 260, { to: [-0.9, 2.0, 3.6], from: [460, 290], size: 64 }), L("chagatai", c.start + 0.3, 1300, 260, { to: [0.9, 2.0, 3.6], from: [1360, 290], size: 64 })],
  },
  // "Remember the old whisper that the eldest son, Jochi, might have been fathered by a Merkit kidnapper?"
  {
    at: "Remember the old whisper",
    set: () => <Steppe />,
    sky: "dusk",
    range: "steppe",
    tint: tintPast,
    cam: [orbit([-1, 1.5, 4], 5, 10, 4, 36), orbit([-1, 1.5, 4], 4.5, 8, 4, 36)],
    actors: (c) => [toon(herder(7), -1.6, 4, { mood: "sly", mouth: "smirk", rArm: A([100, 140]), look: [0.8, 0], tilt: 8 }, { frame: T(c), seed: 171 }), toon(herder(8, { hairStyle: "long", hat: "wrap", hatColor: "#e8a23a", moustache: undefined, beard: undefined, cheeks: true }), -0.5, 4, { mood: "surprised", mouth: "o", look: [-0.8, 0] }, { frame: T(c), seed: 172, flip: true })],
    labels: (c) => [L("the old whisper: a merkit father?", c.start + 0.2, 90, 170, { size: 58 })],
  },
  // "During a heated family council, the second son, Chagatai, actually snapped and called Jochi a 'Merkit bastard' to his face."
  {
    at: "During a heated",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0, 1.6, 4.4], target: [0, 1.1, 0.4], fov: 44 }, { pos: [0, 1.55, 4.0], target: [0, 1.1, 0.4], fov: 44 }],
    actors: (c) => {
      const snap = c.t > cue("Merkit bastard", c.start - 1) - 0.3;
      return [
        toon(genghisOld, 0, -0.4, { seated: true, mood: "worried", mouth: "flat", look: [0, 0.2] }, { frame: T(c), seed: 81 }),
        toon(jochi, -1.6, 0.6, { mood: snap ? "angry" : "neutral", mouth: snap ? "grit" : "flat", look: [0.8, 0] }, { frame: T(c), seed: 1610 }),
        toon(chagatai, 1.6, 0.6, { mood: "angry", mouth: snap ? "shout" : "flat", rArm: snap ? A([90, 0]) : A([20, 30]), look: [-0.8, 0] }, { frame: T(c), seed: 1601, flip: true }),
      ];
    },
    labels: (c) => [L("family council", c.start + 0.2, 90, 170, { size: 62 }), L("“merkit bastard!”", cue("Merkit bastard", c.start - 1), 1200, 170, { size: 66 })],
  },
  // "The two brothers nearly tore each other's throats out right in front of their father."
  {
    at: "The two brothers",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [orbit([0, 1.4, 0.6], 4.6, 0, 3, 38), orbit([0, 1.4, 0.6], 4.2, 0, 3, 38)],
    actors: (c) => {
      const w = Math.sin(c.t * 12) * 0.08;
      return [
        toon(jochi, -0.55 + w, 0.6, { mood: "angry", mouth: "shout", lArm: A([110, 30]), rArm: A([110, 30]), tilt: 8, look: [0.8, 0] }, { frame: T(c), seed: 1610 }),
        toon(chagatai, 0.55 - w, 0.6, { mood: "angry", mouth: "shout", lArm: A([110, 30]), rArm: A([110, 30]), tilt: -8, look: [-0.8, 0] }, { frame: T(c), seed: 1601, flip: true }),
      ];
    },
    labels: (c) => [L("in front of their father", cue("in front of their father", c.start - 1), 90, 170, { size: 60 })],
  },
  // "Genghis knew picking either one meant instant civil war."
  {
    at: "Genghis knew picking",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    blur: 3,
    cam: [orbit([0, 1.2, -0.4], 2.8, 0, 2, 34), orbit([0, 1.2, -0.4], 2.5, 0, 2, 34)],
    actors: (c) => [toon(genghisOld, 0, -0.4, { seated: true, mood: "worried", mouth: "frown", look: [0, 0.2] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("pick one = civil war", cue("civil war", c.start - 1), 1180, 170, { size: 62 })],
  },
  // "So he bypassed both and picked his third son, Ogedei— a warm, generous, politically savvy diplomat whom everyone liked."
  {
    at: "So he bypassed",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 7.5, 0, 4, 40), orbit([0, 1.4, 3.6], 6.8, 0, 4, 40)],
    actors: (c) => [toon(jochi, -2.2, 3.6, { mood: "sad", mouth: "frown" }, { frame: T(c), seed: 1610 }), toon(ogedei, 0, 3.8, { mood: "happy", mouth: "grin", lArm: A([140, 20]), rArm: A([140, 20]) }, { frame: T(c), seed: 1600 }), toon(chagatai, 2.2, 3.6, { mood: "sad", mouth: "frown" }, { frame: T(c), seed: 1601, flip: true })],
    labels: (c) => [L("ögedei, the third son", cue("third son", c.start - 1), 90, 170, { size: 64 }), L("warm · generous · liked by all", cue("warm generous", c.start - 1), 90, 980, { size: 56 })],
  },
  // "Ogedei had just one tiny flaw: he loved alcohol almost as much as he loved conquering."
  {
    at: "Ogedei had just one",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    blur: 3,
    cam: [orbit([-0.2, 1.55, 0.5], 2.9, 8, 2, 34), orbit([-0.2, 1.55, 0.5], 2.6, 6, 2, 34)],
    actors: (c) => [toon(ogedei, -0.2, 0.5, { mood: "happy", mouth: "grin", rProp: "cup", rArm: A([100, 120]), tilt: Math.sin(c.t * 3) * 4, look: [0.3, -0.2] }, { frame: T(c), seed: 1600 })],
    labels: (c) => [L("one tiny flaw", c.start + 0.2, 1240, 170, { size: 64 })],
  },
  // "His strict brother Chagatai grew so worried about Ogedei's binge drinking that he forced the Great Khan to swear an oath ..."
  {
    at: "His strict brother",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0, 1.6, 4.2], target: [0, 1.0, 0.5], fov: 42 }, { pos: [0, 1.55, 3.9], target: [0, 1.0, 0.5], fov: 42 }],
    actors: (c) => [og(c), ch(c)],
    labels: (c) => [L("an oath: a cup limit", cue("swear an oath", c.start - 1), 90, 170, { size: 62 })],
  },
  ...cupSkit(),
  // "According to the Persian historian Rashid al-Din, Ogedei genuinely pulled that exact loophole— obeying the cup count by simply commissioning giant goblets."
  {
    at: "According to the Persian historian Rashid",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [-0.6, 1.5, 3.8], target: [-0.8, 1.1, 0.5], fov: 42 }, { pos: [-0.6, 1.45, 3.5], target: [-0.8, 1.1, 0.5], fov: 42 }],
    actors: (c) => [toon(ogedei, -1.6, 0.5, { seated: true, mood: "smug", mouth: "grin", look: [0.8, -0.3] }, { frame: T(c), seed: 1600 })],
    over: (c) => <Goblet x={1300} y={560} k={c.t - cue("giant goblets", c.start - 1) + 0.3} s={1.1} />,
    labels: (c) => [L("source: rashid al-din", c.start + 0.2, 90, 170, { size: 54 }), L("giant goblets", cue("giant goblets", c.start - 1), 90, 980, { size: 66 })],
  },
  // "Don't let the drinking fool you, though: Ogedei was a powerhouse ruler. In 1234, he finally finished off the Jin Dynasty in Northern China."
  {
    at: "Don't let the drinking",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.55, 3.6], 3.2, 0, 2, 34), orbit([0, 1.55, 3.6], 2.9, 0, 2, 34)],
    actors: (c) => [toon({ ...ogedei, hat: "helm", hatColor: "#8f9aa4", hatTrim: "#c99a2e", plume: "#e8a23a", armour: "lamellar", armourColor: "#7a6a5a" }, 0, 3.6, { mood: "smug", mouth: "smile", rProp: "sword", rArm: A([120, 20]) }, { frame: T(c), seed: 1600 })],
    labels: (c) => [L("a powerhouse ruler", cue("powerhouse ruler", c.start - 1), 1180, 170, { size: 62 })],
  },
  {
    at: "In1234",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => (
      <g>
        <ChinaMap show={["mongolia", "xia", "jin", "song"]} hi="jin" t={c.t} />
        <path d="M 900 340 L 1560 620 M 1560 340 L 900 620" stroke="#2f5fa8" strokeWidth={30} strokeLinecap="round" opacity={clamp01((c.t - cue("finished off", c.start - 1)) * 3)} />
      </g>
    ),
    labels: (c) => [L("1234: the jin, finished", c.start + 0.2, 1340, 150, { size: 52 })],
  },
  // "He massively expanded the Yam postal highway."
  {
    at: "He massively expanded",
    set: () => (
      <group>
        <Steppe camp={false} />
        {[-24, -12, 0, 12, 24].map((x, i) => (
          <Ger key={i} p={[x, 0, -6 - i * 2]} r={1.6} face={0.2} />
        ))}
      </group>
    ),
    sky: "day",
    range: "steppe",
    cam: [{ pos: [0, 22, 20], target: [0, 0, -10], fov: 52 }, { pos: [0, 20, 18], target: [0, 0, -10], fov: 52 }],
    actors: (c) => [horse(HORSES.bay, -20 + c.lt * 8, -4, { gait: "gallop", phase: c.t * 12, frame: T(c), rider: { l: { ...herder(3), coat: "#e8a23a" }, a: { mood: "happy", mouth: "grin" } } })],
    labels: (c) => [L("the yam, expanded", c.start + 0.2, 90, 170, { size: 66 })],
  },
  // "And he built the Mongols their first true capital city— Karakorum— right in the middle of the grassland."
  {
    at: "And he built the Mongols",
    set: () => <Karakorum />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 2, -2], 34, 15, 18, 44), orbit([0, 2, -2], 29, 10, 16, 44)],
    labels: (c) => [L("karakorum", cue("Karakorum", c.start - 1), 90, 170, { size: 90 }), L("the first true capital", cue("first true capital", c.start - 1), 90, 290, { size: 58 })],
  },
  // "It became a bizarre medieval boomtown where Buddhist temples, mosques, and Christian churches stood on the same street."
  {
    at: "It became a bizarre",
    set: () => <Karakorum />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 2.6, -4], 16, 0, 6, 44), orbit([0, 2.6, -4], 15, 0, 6, 44)],
    actors: (c) => [0, 1, 2, 3].map((i) => toon(herder(95 + i), -4.5 + i * 3, 2 + (i % 2) * 0.6, { walk: c.t * 5 + i, mood: "happy", mouth: "smile" }, { frame: T(c), seed: 1620 + i, flip: i % 2 === 1 })),
    labels: (c) => [L("temple", cue("Buddhist temples", c.start - 1), 200, 980, { size: 56 }), L("mosque", cue("mosques", c.start - 1), 820, 980, { size: 56 }), L("church", cue("Christian churches", c.start - 1), 1420, 980, { size: 56 }), L("on the same street", cue("same street", c.start - 1), 90, 170, { size: 62 })],
  },
  // "Years later, a stunned European friar visiting the palace described its centerpiece:"
  {
    at: "Years later a stunned",
    set: () => (
      <group>
        <GerInside />
        <SilverTree p={[-2.0, 0, -1.4]} />
      </group>
    ),
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0.2, 1.6, 4.4], target: [-1.0, 1.4, -0.6], fov: 46 }, { pos: [0.2, 1.55, 4.0], target: [-1.0, 1.4, -0.6], fov: 46 }],
    actors: (c) => [toon(friar, 0.6, 1.0, { mood: "surprised", mouth: "o", lArm: A([140, 30]), rArm: A([140, 30]), look: [0.6, -0.6] }, { frame: T(c), seed: 1630 })],
    labels: (c) => [L("a european friar", c.start + 0.2, 90, 170, { size: 62 })],
  },
  // "a giant silver tree crafted by a kidnapped Parisian goldsmith named Guillaume Boucher."
  {
    at: "a giant silver tree",
    set: () => (
      <group>
        <GerInside />
        <SilverTree p={[-2.0, 0, -1.4]} />
      </group>
    ),
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [-1.2, 1.6, 3.4], target: [-1.6, 1.4, -1.2], fov: 48 }, { pos: [-1.2, 1.55, 3.1], target: [-1.6, 1.4, -1.2], fov: 48 }],
    actors: (c) => (c.t > cue("Parisian goldsmith", c.start - 1) - 0.3 ? [toon(boucher, -0.4, 0.8, { mood: "smug", mouth: "smile", rArm: A([80, 30]), look: [-0.8, -0.3] }, { frame: T(c), seed: 1631, flip: true })] : []),
    labels: (c) => [L("a giant silver tree", c.start + 0.2, 90, 170, { size: 64 }), L("guillaume boucher, parisian goldsmith", cue("Guillaume Boucher", c.start - 1), 90, 980, { size: 52 })],
  },
  // "Hidden pipes ran up the trunk from the cellar, pouring four different kinds of booze— wine, fermented mare's milk, rice beer, and honey mead— ..."
  {
    at: "Hidden pipes",
    set: () => (
      <group>
        <GerInside />
        <SilverTree p={[-2.0, 0, -1.4]} />
      </group>
    ),
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [-1.4, 1.6, 2.8], target: [-1.9, 1.5, -1.2], fov: 50 }, { pos: [-1.4, 1.55, 2.6], target: [-1.9, 1.5, -1.2], fov: 50 }],
    over: (c, project) => {
      const p = project([-2.0, 1.6, -1.2]);
      return <Streams from={p} s={p.ppm / 220} t={c.t} k={(c.t - cue("silver angel", c.start - 1)) * 2} at={[cue("wine", c.start - 1), cue("mare's milk", c.start - 1), cue("rice beer", c.start - 1), cue("honey mead", c.start - 1)]} />;
    },
    labels: (c) => [
      L("wine", cue("wine", c.start - 1), 90, 300, { size: 52 }),
      L("mare's milk", cue("mare's milk", c.start - 1), 90, 380, { size: 52 }),
      L("rice beer", cue("rice beer", c.start - 1), 90, 460, { size: 52 }),
      L("honey mead", cue("honey mead", c.start - 1), 90, 540, { size: 52 }),
      L("a mechanical angel's trumpet", cue("silver angel", c.start - 1), 90, 980, { size: 54 }),
    ],
  },
  // "And while Ogedei threw lavish parties in Karakorum, he greenlit the campaign Europe had been dreading— well, if Europe had known it was coming."
  {
    at: "And while Ogedei",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0, 1.6, 4.4], target: [0, 1.1, 0.4], fov: 44 }, { pos: [0, 1.55, 4.0], target: [0, 1.1, 0.4], fov: 44 }],
    actors: (c) => [toon(ogedei, 0, 0.3, { seated: true, mood: "happy", mouth: "grin", rProp: "cup", rArm: A([140, 60]), look: [0, -0.2] }, { frame: T(c), seed: 1600 }), ...[0, 1].map((i) => toon(clanRider(i, i + 60), -1.8 + i * 3.6, 0.6, { mood: "happy", mouth: "grin", rProp: "cup", rArm: A([140, 60]), tilt: Math.sin(c.t * 6 + i) * 6 }, { frame: T(c), seed: 1640 + i, flip: i === 1 }))],
    labels: (c) => [L("party in karakorum…", c.start + 0.2, 90, 170, { size: 62 }), L("…war on europe: approved", cue("greenlit", c.start - 1), 90, 280, { size: 60 })],
  },
  {
    at: "well if Europe",
    set: () => <CityWall />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.4, 1], 8, 0, 4, 40), orbit([0, 1.4, 1], 7.4, 0, 4, 40)],
    actors: (c) => [0, 1, 2].map((i) => toon({ skin: "#f0c8a8", hair: ["#c99a5b", "#8a5a33", "#3a2a20"][i], hairStyle: i === 1 ? "long" : "short", hat: i === 1 ? "scarf" : "cap", hatColor: ["#2f5fa8", "#c8302c", "#3e8c5a"][i], garment: "tunic", coat: ["#3e8c5a", "#e8a23a", "#7a3f9a"][i], sash: "#5b3a24", legs: "#4a3a30" }, -2 + i * 2, 1, { mood: "happy", mouth: "smile", look: [0, -0.2] }, { frame: T(c), seed: 1650 + i })),
    labels: (c) => [L("europe: no idea", c.start + 0.2, 90, 170, { size: 66 })],
  },
];

export const PART15_END = cue("In1236") - 0.3;
export const P15_MUSIC: [number, number, string][] = [
  [cue("His two eldest") - 1, cue("So he bypassed"), "dark"],
  [cue("So he bypassed"), cue("Don't let the drinking"), "court"],
  [cue("Don't let the drinking"), cue("It became a bizarre"), "steppe"],
  [cue("It became a bizarre"), cue("In1236") - 1, "court"],
];
export const P15_SFX: [number, string, number, number?][] = [
  [cue("Merkit bastard") , "pop-synth.mp3", 0.14],
  [cue("The two brothers"), "sword-swish-synth.mp3", 0.12],
  [cue("horse trough") + 0.1, "pop-synth.mp3", 0.16],
  [cue("giant goblets"), "whoosh-soft-synth.mp3", 0.14],
  [cue("He massively expanded"), "gallop-synth.mp3", 0.12, 3],
  [cue("And he built the Mongols"), "whoosh-soft-synth1.mp3", 0.14],
  [cue("Hidden pipes") + 0.5, "drip.mp3", 0.18],
  [cue("silver angel") + 0.3, "whoosh-soft-synth2.mp3", 0.12],
];
