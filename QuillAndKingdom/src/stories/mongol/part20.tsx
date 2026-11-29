// 06 Mongol Empire — PART 20 ("In one week, five centuries" → "Because when Great Khan Mongke died"): Syria falls,
// Egypt's Mamluks and Qutuz, Möngke dies (1259), Kitbuqa left behind, the Mamluk irony and Baibars, Ain Jalut (1260).
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Cone, Patch } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, corpse, fire, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { clanRider, herder } from "./cast";
import { Alamut } from "./part19";
import { CityWall, GerInside, Globe, Palace, Steppe, faceLon } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const hulagu: Look = { ...clanRider(1, 33), hat: "helm", hatColor: "#8f9aa4", hatTrim: "#c99a2e", plume: "#3a3330", armour: "lamellar", armourColor: "#5b5552", coat: "#3a3330", sash: "#c8302c", moustache: "big", beard: "short" };
const mongke: Look = { ...clanRider(0, 31), hat: "fur", hatColor: "#2f5fa8", hatTrim: "#f2c14e", armour: null, coat: "#264d8a", coat2: "#1f3f72", trim: "#f2c14e", sash: "#c8302c", moustache: "mongol", beard: "short" };
const kitbuqa: Look = { ...clanRider(0, 34), hat: "helm", hatColor: "#8f9aa4", hatTrim: "#f4efe3", plume: "#f4efe3", armour: "lamellar", armourColor: "#7a6a5a", coat: "#f4efe3", sash: "#c8302c", moustache: "mongol", beard: "short", beardColor: "#bfb8ae" };
const mamluk = (i: number): Look => ({ skin: ["#c98f66", "#d9a07a"][i % 2], hair: "#1f1a17", hairStyle: "short", hat: "helm", hatColor: "#c99a2e", hatTrim: "#f4efe3", plume: "#f2c14e", garment: "tunic", coat: ["#e8a23a", "#c8302c"][i % 2], armour: "lamellar", armourColor: "#8a6a4a", sash: "#f4efe3", moustache: "big", beard: i % 2 ? "short" : undefined, legs: "#3a2a20" });
const qutuz: Look = { ...mamluk(0), hat: "turban", hatColor: "#f4efe3", hatTrim: "#c99a2e", plume: "#c8302c", coat: "#c8302c", trim: "#f2c14e", beard: "full" };
const baibars: Look = { ...mamluk(1), coat: "#2f7d6a", plume: "#3e8c5a", scar: true, beard: "goatee" };
const kipchakBoy = (i: number): Look => ({ ...herder(120 + i), garment: "rags", coat: ["#9a7a56", "#86705a"][i % 2], hat: "none", beard: undefined, moustache: undefined, cheeks: true });
const envoy = (i: number): Look => ({ ...clanRider(0, 36 + i), hat: "fur", hatColor: "#c8302c", armour: null });

// ---------- sets ----------
const Egypt: React.FC = () => (
  <group>
    <Patch p={[0, 0, 0]} rad={220} seg={36} c="#e8c98a" />
    <Patch p={[0, 0.05, -10]} w={300} d={5} c="#3f9ad0" rough={0.35} metal={0.1} />
    {[[-14, -26, 9], [0, -30, 12], [16, -24, 8]].map(([x, z, h], i) => (
      <Cone key={i} p={[x, h / 2, z]} rad={h * 1.05} h={h} seg={4} c={i % 2 ? "#e0bc78" : "#d9b06a"} r={[0, Math.PI / 4, 0]} />
    ))}
  </group>
);

// ---------- overlays ----------
const SandLetter: React.FC<{ k: number }> = ({ k }) => (
  <g transform={`translate(1380 540) scale(${0.6 + 0.4 * clamp01(k * 3)})`} opacity={clamp01(k * 3)} style={SH}>
    <rect x={-330} y={-260} width={660} height={520} rx={12} fill="#f7e8c6" stroke="#c99a2e" strokeWidth={10} />
    <text y={-160} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={50} fill="#7a2f28">FROM HULAGU</text>
    {["surrender.", "cities crumble", "like sand before me."].map((l, i) => (
      <text key={i} y={-50 + i * 80} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={46} fill="#2a1d12">{l}</text>
    ))}
  </g>
);
const Mirror: React.FC<{ t: number; at: number[] }> = ({ t, at }) => (
  <g style={SH}>
    {["rides like them", "shoots like them", "knows every trick"].map((n, i) => (
      <g key={n} opacity={clamp01((t - at[i]) * 4)} transform={`translate(${120 + i * 590} 900)`}>
        <rect width={540} height={110} rx={24} fill="#2f7d6a" />
        <text x={270} y={74} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={50} fill="#fff">{n}</text>
      </g>
    ))}
  </g>
);

const SPACE = () => (
  <>
    <directionalLight position={[-12, 8, 20]} intensity={2.6} color="#ffffff" />
    <ambientLight intensity={0.9} />
  </>
);
const gerLight = (c: { t: number }) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />;
const egypt = () => <Egypt />;

export const SHOTS_P20: ShotDef[] = [
  // "In one week, five centuries of the Islamic Golden Age went dark."
  {
    at: "In one week five",
    set: () => <Palace burned />,
    sky: "night",
    range: "desert",
    lights: (c) => <pointLight position={[0, 4, -2]} color="#ff8a3c" intensity={30 + Math.sin(c.t * 9) * 4} distance={30} />,
    cam: [orbit([0, 5, -6], 26, 0, 10, 40), orbit([0, 5, -6], 23, 0, 9, 40)],
    actors: (c) => [fire([-4, 0.3, 2], c.t, 1.4, 1), fire([5, 0.3, -1], c.t, 1.6, 2), smoke([0, 10, -9], c.t, 3, 3.4, "#3f3a36", 0.6)],
    labels: (c) => [L("5 centuries — gone dark", c.start + 0.2, 90, 170, { size: 64 })],
  },
  // "Hulagu pushed on into Syria. Aleppo fell. Damascus surrendered without a fight."
  {
    at: "Hulagu pushed on",
    set: () => <Steppe camp={false} />,
    sky: "desert",
    range: "desert",
    cam: (c) => ({ pos: [-2 + c.lt * 3, 2.4, 14], target: [-2 + c.lt * 3, 1.2, 1], fov: 42 }),
    actors: (c) => Array.from({ length: 6 }).map((_, i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i % 3], -6 + c.lt * 3.4 + (i % 3) * 2.6, 1.4 + Math.floor(i / 3) * 2, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: i === 1 ? hulagu : clanRider(i % 5, i + 120), a: { mood: "angry", mouth: "shout", rProp: "spear", rArm: A([60, 30]) } } })),
    labels: (c) => [L("into syria", c.start + 0.2, 90, 170, { size: 72 })],
  },
  {
    at: "Aleppo fell",
    set: () => <CityWall burned open={1} />,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 5, -4], 24, 15, 7, 44), orbit([0, 5, -4], 22, 10, 7, 44)],
    actors: (c) => [fire([-8, 12.5, -6], c.t, 2, 1), fire([7, 12.5, -6], c.t, 1.8, 2), smoke([0, 16, -12], c.t, 3, 3, "#3f3a36", 0.55)],
    labels: (c) => [L("aleppo falls", c.start + 0.1, 90, 170, { size: 72 }), L("damascus surrenders", cue("Damascus", c.start - 1), 90, 280, { size: 62 })],
  },
  // "Only one major Muslim power remained standing between the Mongols and North Africa: Egypt, ruled by ... the Mamluks."
  {
    at: "Only one major",
    set: egypt,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 6, -14], 32, 0, 8, 44), orbit([0, 6, -14], 28, 0, 7, 44)],
    labels: (c) => [L("egypt", cue("Egypt", c.start - 1), 90, 170, { size: 90 }), L("the last wall before africa", c.start + 0.3, 90, 290, { size: 56 })],
  },
  {
    at: "ruled by a fierce",
    set: egypt,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.5, 3], 9, 0, 5, 40), orbit([0, 1.5, 3], 8.2, 0, 5, 40)],
    actors: (c) => [0, 1, 2, 3].map((i) => toon(mamluk(i), -2.7 + i * 1.8, 3 + (i % 2) * 0.4, { mood: "angry", mouth: "grit", rProp: i % 2 ? "bow" : "sword", rArm: A([40, 30]) }, { frame: T(c), seed: 2100 + i })),
    labels: (c) => [L("the mamluks", cue("Mamluks", c.start - 1), 90, 170, { size: 80 }), L("a warrior caste", cue("military warriors", c.start - 1), 90, 290, { size: 56 })],
  },
  // "Hulagu sent the standard surrender letter to the Mamluk Sultan Qutuz, bragging that cities crumbled like sand before him."
  {
    at: "Hulagu sent the standard",
    set: egypt,
    sky: "desert",
    range: "desert",
    cam: [orbit([-1.2, 1.5, 3.6], 5, 10, 3, 36), orbit([-1.2, 1.5, 3.6], 4.6, 6, 3, 36)],
    actors: (c) => [toon(qutuz, -1.6, 3.6, { mood: "neutral", mouth: "flat", rProp: "scroll", rArm: A([80, 40]), look: [0.8, 0] }, { frame: T(c), seed: 2110 })],
    over: (c) => <SandLetter k={c.t - cue("surrender letter", c.start - 1) + 0.3} />,
    labels: (c) => [L("sultan qutuz", cue("Qutuz", c.start - 1), 90, 170, { size: 66 })],
  },
  // "Qutuz didn't blink. He sliced the Mongol ambassadors in half and nailed their heads to the main gate of Cairo. There was no turning back."
  {
    at: "Qutuz didn't blink",
    set: egypt,
    sky: "desert",
    range: "desert",
    blur: 3,
    cam: [orbit([0, 1.55, 3.6], 2.8, 0, 2, 34), orbit([0, 1.55, 3.6], 2.5, 0, 2, 34)],
    actors: (c) => [toon(qutuz, 0, 3.6, { mood: "angry", mouth: "grit", look: [0, -0.1] }, { frame: T(c), seed: 2110 })],
    labels: (c) => [L("he didn't blink", c.start + 0.1, 1180, 170, { size: 62 })],
  },
  {
    at: "He sliced the Mongol",
    set: () => <CityWall />,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 2.2, 0], 12, 10, 6, 42), orbit([0, 2.2, 0], 11, 6, 6, 42)],
    actors: (c) => [...[0, 1, 2].map((i) => corpse(envoy(i), -2.6 + i * 2.6, 1.4 + (i % 2) * 0.8, { frame: T(c), seed: 2120 + i, k: i % 2 ? -1 : 1, pool: true })), toon(mamluk(2), 3.8, 0.2, { mood: "angry", mouth: "flat", rProp: "sword", rArm: A([30, 30]), look: [-0.6, 0.3] }, { frame: T(c), seed: 2125, flip: true })],
    labels: (c) => [L("the envoys: executed", c.start + 0.2, 90, 170, { size: 62 }), L("heads on cairo's gate", cue("main gate of Cairo", c.start - 1), 90, 280, { size: 56 }), L("no turning back", cue("no turning back", c.start - 1), 90, 980, { size: 62 })],
  },
  // "Then, once again, history threw the defenders an impossible lifeline from six thousand kilometers away."
  {
    at: "Then once again",
    set: (c) => <Globe spin={faceLon(50 + c.k * 50)} empire={0.75} />,
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 3, 19], target: [0, 2.6, 0], fov: 34 }, { pos: [0, 3, 18], target: [0, 2.6, 0], fov: 34 }],
    labels: (c) => [L("a lifeline from 6,000 km away", cue("six thousand", c.start - 1), 90, 980, { size: 58 })],
  },
  // "In August 1259, while personally besieging a rugged mountain fortress in southern China, Great Khan Mongke died of dysentery."
  {
    at: "In August1259",
    set: () => <Alamut />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 13, -16], 44, 0, 6, 42), orbit([0, 13.5, -17], 40, 0, 6, 42)],
    actors: (c) => [0, 1, 2].map((i) => horse(HORSES.dun, -4 + i * 4, 9, { frame: T(c), rider: { l: i === 1 ? mongke : clanRider(0, i + 124), a: { mood: "neutral", mouth: "flat", rProp: "banner", rArm: A([12, 40]) } } })),
    labels: (c) => [L("august 1259", c.start + 0.1, 90, 170, { size: 70 }), L("a mountain fort in southern china", cue("mountain fortress", c.start - 1), 90, 280, { size: 52 })],
  },
  {
    at: "Great Khan Mongke died",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0.2, 2.5, 4.6], target: [0, 0.9, 0.3], fov: 44 }, { pos: [0.2, 2.45, 4.3], target: [0, 0.9, 0.3], fov: 44 }],
    actors: (c) => [corpse(mongke, -0.6, 0.8, { frame: T(c), seed: 2130, y: 0.05 })],
    labels: (c) => [L("möngke dies — dysentery", c.start + 0.2, 90, 170, { size: 60 })],
  },
  // "Just like in Europe eighteen years earlier, the death of the Great Khan slammed the brakes on the conquest."
  {
    at: "Just like in Europe",
    set: () => <Steppe camp={false} />,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.4, 2], 11, 0, 5, 40), orbit([0, 1.4, 2], 10, 0, 5, 40)],
    actors: (c) => [0, 1, 2, 3].map((i) => horse([HORSES.white, HORSES.dun, HORSES.bay, HORSES.grey][i], -4 + i * 2.6, 2 + (i % 2) * 1.2, { gait: c.lt < 1 ? "gallop" : "stand", phase: c.t * 10 + i, frame: T(c), rider: { l: clanRider(i, i + 126), a: { mood: "surprised", mouth: "o" } } })),
    labels: (c) => [L("like europe, 18 years earlier", c.start + 0.2, 90, 170, { size: 58 }), L("the brakes slam on", cue("slammed the brakes", c.start - 1), 90, 280, { size: 60 })],
  },
  // "Hulagu pulled the massive bulk of his army back east to influence the succession,"
  {
    at: "Hulagu pulled",
    set: () => <Steppe camp={false} />,
    sky: "desert",
    range: "desert",
    cam: (c) => ({ pos: [2 + c.lt * 3, 3, 16], target: [2 + c.lt * 3, 1.2, 0], fov: 44 }),
    actors: (c) => Array.from({ length: 9 }).map((_, i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i % 3], -2 + c.lt * 3.4 + (i % 3) * 2.6, -1 + Math.floor(i / 3) * 2.2, { gait: "walk", phase: c.t * 6 + i, frame: T(c), rider: { l: i === 4 ? hulagu : clanRider(i % 5, i + 128), a: { mood: "neutral", mouth: "flat" } } })),
    labels: (c) => [L("hulagu turns back east", c.start + 0.2, 90, 170, { size: 62 })],
  },
  // "leaving behind a small holding force of maybe 15,000 to 20,000 men under his trusted Christian general, Kitbuqa."
  {
    at: "leaving behind",
    set: () => <Steppe camp={false} />,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.4, 3], 9, 0, 5, 40), orbit([0, 1.4, 3], 8.2, 0, 5, 40)],
    actors: (c) => [toon(kitbuqa, 0, 3.6, { mood: "smug", mouth: "smile", rProp: "banner", rArm: A([12, 40]) }, { frame: T(c), seed: 2140 }), ...[0, 1, 2].map((i) => horse(HORSES.dun, -3.6 + i * 3.6 + (i === 1 ? 1.6 : 0), 1.2, { frame: T(c), rider: { l: clanRider(0, i + 132), a: { mood: "neutral", mouth: "flat", rProp: "bow", rArm: A([20, 30]) } } }))],
    labels: (c) => [L("~15–20,000 left behind", cue("small holding force", c.start - 1), 90, 170, { size: 58 }), L("kitbuqa — a christian general", cue("Kitbuqa", c.start - 1), 90, 980, { size: 56 })],
  },
  // "And here is the greatest irony of the entire Mongol era: who were the Mamluks? They were former steppe slave-soldiers— mostly Kipchak Turks— ..."
  {
    at: "And here is the greatest irony",
    set: egypt,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.5, 3], 9, 0, 5, 40), orbit([0, 1.5, 3], 8.2, 0, 5, 40)],
    actors: (c) => [0, 1, 2].map((i) => toon(mamluk(i), -2 + i * 2, 3, { mood: "sly", mouth: "smirk", rProp: "bow", rArm: A([20, 30]) }, { frame: T(c), seed: 2100 + i })),
    labels: (c) => [L("the greatest irony", c.start + 0.2, 90, 170, { size: 66 }), L("who were the mamluks?", cue("who were the Mamluks", c.start - 1), 90, 280, { size: 60 })],
  },
  {
    at: "They were former steppe",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "steppe",
    cam: (c) => ({ pos: [-1 + c.lt * 0.8, 1.8, 10], target: [-1 + c.lt * 0.8, 1.2, 2], fov: 40 }),
    actors: (c) => [horse(HORSES.black, 2 + c.lt * 0.9, 2.6, { gait: "walk", phase: c.t * 4, frame: T(c), rider: { l: herder(130), a: { mood: "smug", mouth: "flat" } } }), ...[0, 1, 2].map((i) => toon(kipchakBoy(i), -0.6 - i * 1.2 + c.lt * 0.9, 3.0 + (i % 2) * 0.4, { walk: c.t * 4 + i, mood: "sad", mouth: "frown", tied: true }, { h: 1.25, frame: T(c), seed: 2150 + i }))],
    labels: (c) => [L("kipchak boys, captured", cue("Kipchak Turks", c.start - 1), 90, 170, { size: 60 }), L("sold in egypt's slave markets", cue("slave markets", c.start - 1), 90, 280, { size: 54 })],
  },
  // "Their deadliest field commander, a brilliant general named Baibars, had literally been captured from the steppe as a boy."
  {
    at: "Their deadliest",
    set: egypt,
    sky: "desert",
    range: "desert",
    blur: 3,
    cam: [orbit([0, 1.55, 3.6], 3.0, 8, 2, 34), orbit([0, 1.55, 3.6], 2.7, 6, 2, 34)],
    actors: (c) => [toon(baibars, 0, 3.6, { mood: "smug", mouth: "smirk", rProp: "bow", rArm: A([20, 30]) }, { frame: T(c), seed: 2160 })],
    labels: (c) => [L("baibars", cue("Baibars", c.start - 1), 1240, 170, { size: 84 }), L("captured from the steppe as a boy", cue("as a boy", c.start - 1), 1060, 980, { size: 50 })],
  },
  // "The Mongols had accidentally manufactured the one army on Earth that rode just like them, shot bows just like them, and knew every single trick in their playbook."
  {
    at: "The Mongols had accidentally",
    set: egypt,
    sky: "desert",
    range: "desert",
    cam: (c) => ({ pos: [-1.2 + c.lt * 3.4, 2.4, 15], target: [-1.2 + c.lt * 3.4, 1.3, 2], fov: 44 }),
    actors: (c) => Array.from({ length: 5 }).map((_, i) => horse([HORSES.white, HORSES.black, HORSES.dun][i % 3], -6 + c.lt * 3.4 + i * 2.4, 1.6 + (i % 2) * 1.2, { gait: "gallop", phase: c.t * 12 + i, frame: T(c), rider: { l: i === 2 ? baibars : mamluk(i), a: { mood: "angry", mouth: "grit", lProp: "bow", lArm: A([90, 0]), rArm: A([85, 130]) } } })),
    over: (c) => <Mirror t={c.t} at={[cue("rode just like", c.start - 1), cue("shot bows", c.start - 1), cue("every single trick", c.start - 1)]} />,
    labels: (c) => [L("made by the mongols", c.start + 0.2, 90, 170, { size: 62 })],
  },
  // "On September 3, 1260, the two armies collided at Ain Jalut— the 'Spring of Goliath'— in modern northern Israel."
  {
    at: "On September31260",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "hills",
    cam: [{ pos: [0, 9, 20], target: [0, 1, 0], fov: 46 }, { pos: [0, 8, 18], target: [0, 1, 0], fov: 46 }],
    actors: (c) => [...[0, 1, 2, 3].map((i) => horse(HORSES.dun, -8 + i * 1.6, -1 + i * 1.2, { frame: T(c), rider: { l: i === 1 ? kitbuqa : clanRider(0, i + 136), a: { mood: "smug", mouth: "smirk", rProp: "bow", rArm: A([20, 30]) } } })), ...[0, 1, 2, 3].map((i) => horse([HORSES.black, HORSES.white][i % 2], 3 + i * 1.6, -1 + i * 1.2, { frame: T(c), flip: true, rider: { l: i === 1 ? baibars : mamluk(i), a: { mood: "angry", mouth: "flat", rProp: "sword", rArm: A([40, 30]) } } }))],
    labels: (c) => [L("september 3, 1260", c.start + 0.1, 90, 170, { size: 66 }), L("ain jalut — “spring of goliath”", cue("Ain Jalut", c.start - 1), 90, 280, { size: 56 }), L("(northern israel today)", cue("northern Israel", c.start - 1), 90, 980, { size: 50 })],
  },
  // "Baibars beat the Mongols with their own signature move. He lured Kitbuqa's overconfident cavalry into a textbook feigned retreat,"
  {
    at: "Baibars beat",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "hills",
    cam: (c) => ({ pos: [2 + c.lt * 4, 2.4, 16], target: [4 + c.lt * 4, 1.3, 2], fov: 44 }),
    actors: (c) => [
      ...[0, 1, 2].map((i) => horse([HORSES.black, HORSES.white, HORSES.dun][i], 6 + c.lt * 4.6 + i * 2, 2 + i * 0.9, { gait: "gallop", phase: c.t * 12 + i, frame: T(c), rider: { l: i === 1 ? baibars : mamluk(i), a: { mood: "sly", mouth: "grin", look: [-1, 0] } } })),
      ...[0, 1, 2].map((i) => horse(HORSES.dun, -1 + c.lt * 4.2 + i * 2.4, 1.6 + (i % 2) * 1.4, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: i === 0 ? kitbuqa : clanRider(0, i + 140), a: { mood: "happy", mouth: "shout", rProp: "sword", rArm: A([150, 20]) } } })),
    ],
    labels: (c) => [L("the mongols' own trick", c.start + 0.2, 90, 170, { size: 62 }), L("a feigned retreat", cue("feigned retreat", c.start - 1), 90, 280, { size: 60 })],
  },
  // "drew them straight into a hidden valley packed with waiting Mamluk horsemen, and slammed the trap shut."
  {
    at: "drew them straight",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "hills",
    cam: [{ pos: [-1, 16, 12], target: [-1, 0, 0], fov: 46 }, { pos: [-1, 15, 11], target: [-1, 0, 0], fov: 46 }],
    actors: (c) => {
      const k = clamp01(c.lt / 2.4);
      return [
        ...[0, 1, 2, 3].map((i) => horse(HORSES.dun, -1.8 + (i % 2) * 3.0, -1 + Math.floor(i / 2) * 2.4, { frame: T(c), flip: true, rider: { l: i === 0 ? kitbuqa : clanRider(0, i + 144), a: { mood: "scared", mouth: "o" } } })),
        ...[0, 1, 2].map((i) => horse(HORSES.black, -6 + i * 2.4, -7 + k * 3.4, { gait: "gallop", phase: c.t * 10 + i, frame: T(c), rider: { l: mamluk(i), a: { mood: "angry", mouth: "shout", rProp: "bow", rArm: A([80, 10]) } } })),
        ...[0, 1, 2].map((i) => horse(HORSES.white, -6 + i * 2.4, 7 - k * 3.4, { gait: "gallop", phase: c.t * 10 + i + 2, frame: T(c), rider: { l: mamluk(i + 1), a: { mood: "angry", mouth: "shout", rProp: "sword", rArm: A([80, 10]) } } })),
      ];
    },
    labels: (c) => [L("the trap snaps shut", cue("slammed the trap", c.start - 1), 90, 170, { size: 64 })],
  },
  // "Kitbuqa was captured and executed."
  {
    at: "Kitbuqa was captured",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 1.2, 3], 7, 0, 6, 38), orbit([0, 1.2, 3], 6.4, 0, 6, 38)],
    actors: (c) => (c.t > cue("and executed", c.start - 1) + 0.3 ? [corpse(kitbuqa, 0, 3.2, { frame: T(c), seed: 2170, pool: true }), toon(mamluk(1), 2.2, 2.6, { mood: "angry", mouth: "flat", rProp: "sword", rArm: A([30, 30]) }, { frame: T(c), seed: 2171, flip: true })] : [toon(kitbuqa, 0, 3.2, { mood: "scared", mouth: "o", tied: true }, { frame: T(c), seed: 2140 }), toon(mamluk(1), 2.2, 2.6, { mood: "angry", mouth: "flat", rProp: "sword", rArm: A([60, 30]) }, { frame: T(c), seed: 2171, flip: true })]),
    labels: (c) => [L("kitbuqa: captured, executed", c.start + 0.2, 90, 170, { size: 60 })],
  },
  // "For the first time in fifty years, a major Mongol army had been defeated head-on in open battle. The myth of invincibility died at Ain Jalut."
  {
    at: "For the first time in fifty",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 1.0, 3], 10, 10, 10, 40), orbit([0, 1.0, 3], 9, 6, 10, 40)],
    actors: (c) => [...Array.from({ length: 6 }).map((_, i) => corpse(clanRider(i % 5, i + 148), -3.6 + (i % 3) * 3.4 + Math.floor(i / 3) * 0.8, 2 + Math.floor(i / 3) * 2.6, { frame: T(c), seed: 2180 + i, k: i % 2 ? -1 : 1, arrows: 1 + (i % 2), pool: i % 2 === 0 })), horse(HORSES.black, 4.6, 0.4, { frame: T(c), flip: true, rider: { l: baibars, a: { mood: "smug", mouth: "smirk", rProp: "bow", rArm: A([20, 30]) } } })],
    labels: (c) => [L("first defeat in 50 years", c.start + 0.2, 90, 170, { size: 62 }), L("the myth dies", cue("myth of invincibility", c.start - 1), 90, 280, { size: 64 })],
  },
  // "Egypt stayed free, and the Mongol advance into Africa stopped forever."
  {
    at: "Egypt stayed free",
    set: egypt,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.6, 3], 10, 0, 5, 42), orbit([0, 1.6, 3], 9, 0, 5, 42)],
    actors: (c) => [0, 1, 2, 3].map((i) => toon(i === 1 ? baibars : i === 2 ? qutuz : mamluk(i), -2.7 + i * 1.8, 3 + (i % 2) * 0.4, { mood: "happy", mouth: "grin", lArm: A([150, 20]), rArm: A([150, 20]), tilt: Math.sin(c.t * 8 + i) * 5 }, { frame: T(c), seed: 2190 + i })),
    labels: (c) => [L("egypt stays free", c.start + 0.2, 90, 170, { size: 66 }), L("africa: never reached", cue("stopped forever", c.start - 1), 90, 280, { size: 60 })],
  },
  // "Yet the true killer of the unified Mongol Empire wasn't waiting in Egypt. It was waiting back home in Mongolia."
  {
    at: "Yet the true killer",
    set: () => <Steppe />,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.5, 0], 20, 0, 10, 40), orbit([0, 1.5, 0], 16, 0, 8, 40)],
    actors: (c) => [fire([0, 0, 1.5], c.t, 0.9), smoke([0, 0.9, 1.5], c.t, 0, 0.8)],
    labels: (c) => [L("the real threat:", c.start + 0.2, 90, 170, { size: 64 }), L("back home", cue("back home in Mongolia", c.start - 1), 90, 280, { size: 72 })],
  },
];

export const PART20_END = cue("Because when Great Khan") - 0.3;
export const P20_MUSIC: [number, number, string][] = [
  [cue("In one week five") - 1, cue("Then once again"), "dark"],
  [cue("Then once again"), cue("And here is the greatest irony"), "court"],
  [cue("And here is the greatest irony"), cue("Yet the true killer"), "war"],
  [cue("Yet the true killer"), cue("Because when Great Khan") - 1, "dark"],
];
export const P20_SFX: [number, string, number, number?][] = [
  [cue("Hulagu pushed on"), "gallop-synth.mp3", 0.14, 3],
  [cue("Aleppo fell"), "fire-synth.mp3", 0.12, 4],
  [cue("He sliced the Mongol"), "sword-swish-synth.mp3", 0.14],
  [cue("Then once again"), "whoosh-soft-synth.mp3", 0.14],
  [cue("Hulagu pulled"), "gallop-synth1.mp3", 0.12, 3],
  [cue("The Mongols had accidentally"), "gallop-synth2.mp3", 0.14, 4],
  [cue("Baibars beat"), "gallop-synth.mp3", 0.16, 4],
  [cue("drew them straight"), "arrow.mp3", 0.16],
  [cue("Kitbuqa was captured") + 1.0, "sword-swish-synth.mp3", 0.14],
];
