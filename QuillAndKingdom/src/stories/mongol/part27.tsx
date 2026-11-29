// 06 Mongol Empire — PART 27 ("And Timur's bloodline" → "Back in Mongolia"): Babur and the Mughals, the Taj Mahal,
// the Golden Horde fades (1480, 1783), the last domino: Columbus, Marco Polo's book, skit 12 (Columbus lands).
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Box, Cone, Cyl, Dome, Patch } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, animal, horse, makeCues, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { clanRider } from "./cast";
import { Beach, Book } from "./part23";
import { KhanateRow } from "./part25";
import { Globe, Ocean, Palace, RiverValley, Steppe, Study, faceLon } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const babur: Look = { skin: "#d9a07a", hair: "#3a2a20", hairStyle: "short", hat: "turban", hatColor: "#f4efe3", hatTrim: "#f2c14e", plume: "#c8302c", garment: "robe", coat: "#3e8c5a", trim: "#f2c14e", sash: "#f2c14e", moustache: "big", beard: "short", legs: "#3a2a20" };
const shahJahan: Look = { skin: "#d9a07a", hair: "#1f1a17", hairStyle: "short", hat: "turban", hatColor: "#f2c14e", hatTrim: "#c8302c", plume: "#f4efe3", garment: "robe", coat: "#f4efe3", coat2: "#e8dcc2", trim: "#f2c14e", sash: "#c8302c", beard: "full", beardColor: "#e8e4dc", legs: "#c8302c" };
const mughalRider = (i: number): Look => ({ ...clanRider(i % 5, i + 330), hat: "turban", hatColor: ["#f4efe3", "#e8a23a"][i % 2], armour: "mail", coat: "#3e8c5a", sash: "#f2c14e" });
const ivan: Look = { skin: "#f0c8a8", hair: "#8a5a33", hairStyle: "long", hat: "fur", hatColor: "#c8302c", hatTrim: "#f4efe3", garment: "robe", coat: "#2f5fa8", trim: "#f2c14e", sash: "#f2c14e", beard: "long", beardColor: "#8a5a33", legs: "#2b2523" };
const russian = (i: number): Look => ({ skin: "#f0c8a8", hair: ["#8a5a33", "#3a2a20"][i % 2], hairStyle: "short", hat: "helm", hatColor: "#8f9aa4", plume: "#c8302c", garment: "tunic", coat: "#c8302c", armour: "mail", armourColor: "#8f9aa4", sash: "#f2c14e", beard: "short", legs: "#2b2523" });
const hordeRider = (i: number): Look => ({ ...clanRider(2, i + 340), coat: "#e8a23a", plume: "#e8a23a", sash: "#3e8c5a" });
const crimeanKhan: Look = { ...clanRider(2, 350), hat: "fur", hatColor: "#3e8c5a", hatTrim: "#f4efe3", armour: null, coat: "#3e8c5a", trim: "#f2c14e", sash: "#f2c14e", moustache: "big", beard: "short" };
const columbus: Look = { skin: "#f0c8a8", hair: "#e8e4dc", hairStyle: "long", hat: "cap", hatColor: "#2b2523", garment: "robe", coat: "#2b2523", coat2: "#c8302c", trim: "#f2c14e", sash: "#c8302c", legs: "#2b2523", boots: "#5b3a24" };
const sailor: Look = { skin: "#e8bf98", hair: "#3a2a20", hairStyle: "short", hat: "scarf", hatColor: "#c8302c", garment: "tunic", coat: "#f4efe3", coat2: "#2f5fa8", sash: "#2f5fa8", beard: "short", legs: "#2f5fa8", boots: "#5b3a24" };

// ---------- local sets ----------
export const Taj: React.FC = () => (
  <group>
    <Patch p={[0, 0, 0]} rad={200} seg={32} c="#8fc46a" />
    <Patch p={[0, 0.02, -4]} w={16} d={30} c="#e9dfcc" />
    <Patch p={[0, 0.05, 1]} w={2.2} d={16} c="#4fb0e0" rough={0.3} metal={0.1} />
    <Box p={[0, 0.7, -16]} s={[16, 1.4, 16]} c="#f4f1ea" />
    <Box p={[0, 4.4, -16]} s={[8, 6, 8]} c="#fbf9f4" />
    <Box p={[0, 4.0, -11.92]} s={[3.2, 5.0, 0.2]} c="#e2ddd2" />
    <Cyl p={[0, 7.8, -16]} rt={2.6} rb={2.6} h={0.9} seg={20} c="#fbf9f4" />
    <Dome p={[0, 8.2, -16]} rad={2.8} seg={22} sy={1.35} c="#ffffff" />
    <Cone p={[0, 12.3, -16]} rad={0.18} h={1.2} seg={8} c="#f2c14e" />
    {[[-6.6, -9.4], [6.6, -9.4], [-6.6, -22.6], [6.6, -22.6]].map(([x, z], i) => (
      <group key={i}>
        <Cyl p={[x, 5.4, z]} rt={0.42} rb={0.55} h={8} seg={10} c="#fbf9f4" />
        <Dome p={[x, 9.4, z]} rad={0.62} seg={10} c="#ffffff" />
      </group>
    ))}
    {[-5, -2.6, 2.6, 5].map((x) => (
      <Cone key={x} p={[x, 1.6, 4 + Math.abs(x) * 0.2]} rad={0.6} h={3.2} seg={6} c="#2f7d4a" />
    ))}
  </group>
);

// ---------- overlays ----------
const Word: React.FC<{ k: number; t: number; at: number }> = ({ k, t, at }) => {
  const m = clamp01((t - at) * 2.5);
  return (
    <g opacity={clamp01(k * 3)} style={SH}>
      <rect x={360} y={380} width={1200} height={320} rx={40} fill="rgba(255,250,240,0.95)" />
      <text x={960} y={470} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={44} fill="#7a5a3e">in persian, “mongol” =</text>
      <text x={960} y={620} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={120} fill="#3e8c5a" opacity={m}>mughal</text>
    </g>
  );
};
const Heart: React.FC<{ k: number; t: number }> = ({ k, t }) => (
  <g transform={`translate(1560 300) scale(${(0.8 + 0.06 * Math.sin(t * 5)) * clamp01(k * 3)})`} style={SH}>
    <path d="M 0 60 C -120 -20 -90 -120 0 -60 C 90 -120 120 -20 0 60 Z" fill="#e0302a" />
  </g>
);
const Years: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={clamp01(k * 3)} style={SH}>
    <rect x={260} y={820} width={1400} height={12} rx={6} fill="#fff" />
    {[[260, "1227", "genghis dies"], [1660, "1783", "crimea annexed"]].map(([x, y, s]) => (
      <g key={y as string} transform={`translate(${x} 826)`}>
        <circle r={26} fill="#f2c14e" stroke="#fff" strokeWidth={6} />
        <text y={-50} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={58} fill="#fff">{y}</text>
        <text y={80} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={36} fill="#fff6d8">{s}</text>
      </g>
    ))}
    <text x={960} y={790} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={64} fill="#f2c14e" opacity={clamp01(k * 2 - 0.6)}>556 years</text>
  </g>
);
const Dominoes: React.FC<{ k: number }> = ({ k }) => (
  <g style={SH}>
    {Array.from({ length: 9 }).map((_, i) => {
      const fall = clamp01(k * 3 - i * 0.28);
      return (
        <g key={i} transform={`translate(${380 + i * 140} 820) rotate(${fall * 70})`}>
          <rect x={-26} y={-240} width={52} height={240} rx={8} fill={i === 8 ? "#c8302c" : "#2b2523"} stroke="#fff" strokeWidth={5} />
          {[0, 1].map((d) => (
            <circle key={d} cx={0} cy={-180 + d * 100} r={9} fill="#fff" />
          ))}
        </g>
      );
    })}
  </g>
);
const Margins: React.FC<{ t: number; at: number[] }> = ({ t, at }) => (
  <g style={SH}>
    <rect x={1060} y={180} width={700} height={760} rx={16} fill="#f6ecd2" />
    {Array.from({ length: 12 }).map((_, i) => (
      <rect key={i} x={1130} y={240 + i * 54} width={i % 4 === 3 ? 380 : 560} height={14} rx={7} fill="#b5a68a" />
    ))}
    {(["spices", "gold", "the great khan"] as const).map((w, i) => {
      const k = clamp01((t - at[i]) * 3);
      const y = 240 + (2 + i * 4) * 54;
      return (
        <g key={w} opacity={k}>
          <rect x={1126} y={y - 10} width={560 * k} height={34} rx={8} fill="#f2c14e" opacity={0.55} />
          <line x1={1130} y1={y + 26} x2={1130 + 560 * k} y2={y + 26} stroke="#c8302c" strokeWidth={8} />
          <text x={1040} y={y + 22} textAnchor="end" fontFamily={LABEL_FONT} fontWeight={800} fontSize={42} fill="#c8302c">{w} ←</text>
        </g>
      );
    })}
  </g>
);
const Letter: React.FC<{ k: number }> = ({ k }) => (
  <g transform={`translate(1420 540) rotate(-4) scale(${0.6 + 0.4 * clamp01(k * 3)})`} opacity={clamp01(k * 3)} style={SH}>
    <rect x={-300} y={-220} width={600} height={440} rx={14} fill="#f6ecd2" stroke="#a87a1e" strokeWidth={8} />
    <text y={-110} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={44} fill="#7a5a3e">to:</text>
    <text y={-20} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={72} fill="#c8302c">the great khan</text>
    <text y={70} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={34} fill="#7a5a3e">from: the king & queen of spain</text>
    <circle cx={200} cy={150} r={46} fill="#c8302c" />
  </g>
);

const SPACE = () => (
  <>
    <directionalLight position={[-12, 8, 20]} intensity={2.6} color="#ffffff" />
    <ambientLight intensity={0.9} />
  </>
);
const TAJ_CAM = [{ pos: [0, 3.2, 14], target: [0, 5.4, -14], fov: 46 }, { pos: [0, 3.0, 12], target: [0, 5.4, -14], fov: 46 }] as ShotDef["cam"];

// skit 12: COLUMBUS (left) · SAILOR (right) on a Caribbean beach
type Ctx = Parameters<NonNullable<ShotDef["actors"]>>[0];
const co = (c: Ctx) =>
  toon(columbus, -1.1, 0.4, { talk: c.talk("COLUMBUS"), mood: c.t > cue("Empires like that") - 0.1 ? "worried" : "happy", mouth: "grin", rProp: "scroll", rArm: c.t < cue("Uh Captain") ? A([140, 30]) : A([70, 50]), look: [0.8, 0] }, { frame: c.frame, seed: 2900 });
const sa = (c: Ctx) =>
  toon(sailor, 1.1, 0.5, { talk: c.talk("SAILOR"), mood: c.t > cue("Uh Captain") - 0.1 ? "worried" : "happy", mouth: "smile", sweat: c.t > cue("Captain when did"), look: [-0.8, 0] }, { frame: c.frame, seed: 2901, flip: true });
function columbusSkit(): ShotDef[] {
  const base: Omit<ShotDef, "at" | "cam" | "actors"> = { set: () => <Beach />, sky: "day", range: "sea" };
  const two = [{ pos: [0, 1.6, 5.0], target: [0, 1.1, 0.4], fov: 42 }, { pos: [0, 1.55, 4.7], target: [0, 1.1, 0.4], fov: 42 }] as ShotDef["cam"];
  const onC = [orbit([-1.1, 1.55, 0.4], 2.8, 12, 2, 34), orbit([-1.1, 1.55, 0.4], 2.6, 10, 2, 34)] as ShotDef["cam"];
  const onS = [orbit([1.1, 1.55, 0.5], 2.8, -12, 2, 34), orbit([1.1, 1.55, 0.5], 2.6, -10, 2, 34)] as ShotDef["cam"];
  const duo = (c: Ctx) => [co(c), sa(c)];
  return [
    { ...base, at: "Land ho", cam: two, actors: duo, labels: (c) => [L("“we made it to asia!”", cue("made it to Asia", c.start - 1), 90, 170, { size: 60 })] },
    { ...base, at: "Uh Captain", blur: 3, cam: onS, actors: (c) => [sa(c)] },
    { ...base, at: "Must be further", blur: 3, cam: onC, actors: (c) => [co(c)] },
    { ...base, at: "Captain when did", blur: 3, cam: onS, actors: (c) => [sa(c)] },
    { ...base, at: "Oh about two hundred", blur: 3, cam: onC, actors: (c) => [co(c)], labels: (c) => [L("“about 200 years ago”", c.start + 0.3, 90, 170, { size: 60 })] },
    { ...base, at: "And you didn't think", blur: 3, cam: onS, actors: (c) => [sa(c)] },
    { ...base, at: "Empires like that", cam: two, actors: duo },
  ];
}

export const SHOTS_P27: ShotDef[] = [
  // "And Timur's bloodline left a legacy standing in pure white marble today."
  {
    at: "And Timur's bloodline",
    set: () => <Taj />,
    sky: "day",
    range: "hills",
    cam: TAJ_CAM,
    labels: (c) => [L("a legacy in white marble", c.start + 0.3, 90, 170, { size: 60 })],
  },
  // "In 1526, his great-great-great-grandson Babur— who also carried Genghis Khan's blood through his mother— invaded northern India and founded a dazzling dynasty."
  {
    at: "In1526",
    set: () => <Steppe camp={false} />,
    sky: "desert",
    range: "hills",
    cam: [orbit([0, 1.8, 1.5], 11, 0, 6, 40), orbit([0, 1.8, 1.5], 10, 0, 6, 40)],
    actors: (c) => [
      ...[0, 1, 2].map((i) => horse([HORSES.white, HORSES.bay, HORSES.dun][i], -4.4 + i * 2.6 + c.lt * 0.4, 1.2 + (i % 2) * 1.2, { gait: "walk", phase: c.t * 6 + i, frame: T(c), rider: { l: i === 1 ? babur : mughalRider(i), a: { mood: i === 1 ? "smug" : "happy", mouth: "grin", rProp: i === 1 ? "sword" : "banner", rArm: A([130, 20]) } } })),
      animal("elephant", 4.8, -0.6, { frame: T(c), walking: true, phase: c.t * 3, flip: true }),
    ],
    labels: (c) => [L("1526: babur invades india", c.start + 0.1, 90, 170, { size: 60 }), L("timur's descendant + genghis's (via his mother)", cue("through his mother", c.start - 1), 90, 280, { size: 46 })],
  },
  // "In Persian, the word for 'Mongol' is Mughal. That's where the Mughal Empire got its name."
  {
    at: "In Persian the word",
    set: () => <Taj />,
    sky: "day",
    range: "hills",
    blur: 8,
    cam: TAJ_CAM,
    over: (c) => <Word k={c.lt} t={c.t} at={cue("is Mughal", c.start - 1)} />,
    labels: (c) => [L("the mughal empire", cue("the Mughal Empire", c.start - 1), 90, 960, { size: 64 })],
  },
  // "A century later, Babur's great-great-grandson built the Taj Mahal."
  {
    at: "A century later Babur's",
    set: () => <Taj />,
    sky: "day",
    range: "hills",
    cam: [{ pos: [-1.6, 2.6, 10], target: [0, 5.0, -14], fov: 46 }, { pos: [-1.2, 2.5, 9], target: [0, 5.0, -14], fov: 46 }],
    actors: (c) => [toon(shahJahan, -3.4, -2.0, { mood: "happy", mouth: "smile", rArm: A([110, 20]), look: [0.6, -0.6] }, { frame: T(c), seed: 2910 })],
    labels: (c) => [L("shah jahan", c.start + 0.3, 90, 170, { size: 62 }), L("the taj mahal", cue("Taj Mahal", c.start - 1), 90, 280, { size: 66 })],
  },
  // "In a bizarre twist of history, the empire born from blood clots and burning cities ended up leaving behind the most famous monument to love on Earth."
  {
    at: "In a bizarre twist",
    set: () => <Taj />,
    sky: "dusk",
    range: "hills",
    cam: [{ pos: [0, 3.2, 12], target: [0, 5.4, -14], fov: 46 }, { pos: [0, 3.4, 15], target: [0, 5.4, -14], fov: 46 }],
    over: (c) => <Heart k={c.t - cue("monument to love", c.start - 1)} t={c.t} />,
    labels: (c) => [L("born from blood & fire…", cue("blood clots", c.start - 1), 90, 170, { size: 58 }), L("…a monument to love", cue("monument to love", c.start - 1), 90, 280, { size: 58 })],
  },
  // "Fourth and last: The Golden Horde in Russia."
  { set: () => <Steppe camp={false} />, sky: "day", range: "none", blur: 8, cam: [orbit([0, 1.4, 3], 7, 0, 3, 38), orbit([0, 1.4, 3], 7, 0, 3, 38)], at: "Fourth and last", over: (c) => <KhanateRow t={c.t} k={c.lt} fallen={[1, 2, 3]} hi={0} crossAt={c.start + 0.8} />, labels: (c) => [L("fourth and last", c.start + 0.2, 90, 170, { size: 66 })] },
  // "Slowly splintering into rival khanates, it lost its grip in 1480 when the Grand Prince of Moscow— a tiny town the Mongols had once burned to ash— simply stood across a river and refused to pay tribute anymore."
  {
    at: "Slowly splintering",
    set: () => <RiverValley />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.2, 0], 13, 0, 9, 42), orbit([0, 1.2, 0], 12, 0, 9, 42)],
    actors: (c) => [
      ...[0, 1, 2].map((i) => toon(i === 1 ? ivan : russian(i), -2.6 + i * 2.6, 4.2 + (i % 2) * 0.6, { mood: i === 1 ? "smug" : "neutral", mouth: i === 1 ? "smirk" : "flat", lArm: i === 1 ? A([30, 100]) : A([12, 40]), rArm: i === 1 ? A([30, 100]) : A([12, 40]), rProp: i === 1 ? null : "spear", look: [0, -1] }, { frame: T(c), seed: 2920 + i })),
      ...[0, 1, 2].map((i) => horse(HORSES.dun, -3.4 + i * 3.4, -5.2, { gait: "walk", phase: i, frame: T(c), rider: { l: hordeRider(i), a: { mood: "angry", mouth: "shout", rProp: "bow", rArm: A([40, 40]) } } })),
    ],
    labels: (c) => [L("1480: the stand on the ugra river", cue("in1480", c.start - 1), 90, 170, { size: 56 }), L("ivan iii of moscow: “no more tribute”", cue("refused to pay", c.start - 1), 90, 280, { size: 50 })],
  },
  // "Yet the very last direct descendant-ruled remnant of Genghis's empire, the Crimean Khanate, hung on until Russia finally annexed it in 1783— more than five and a half centuries after Genghis Khan died."
  {
    at: "Yet the very last",
    set: () => <Palace />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 2.25, -6], 3.2, -6, 2, 34), orbit([0, 2.25, -6], 2.9, -3, 2, 34)],
    actors: (c) => [toon(crimeanKhan, -0.4, -6.0, { mood: c.t > cue("annexed it", c.start - 1) ? "sad" : "smug", mouth: c.t > cue("annexed it", c.start - 1) ? "frown" : "smile", rArm: A([60, 40]), look: [0.4, 0] }, { y: 0.8, frame: T(c), seed: 2930 })],
    labels: (c) => [L("the crimean khanate", cue("Crimean Khanate", c.start - 1), 90, 170, { size: 62 }), L("annexed by russia, 1783", cue("annexed it", c.start - 1), 90, 280, { size: 58 })],
  },
  {
    at: "more than five and a half",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "steppe",
    blur: 6,
    cam: [orbit([0, 1.4, 3], 8, 0, 3, 38), orbit([0, 1.4, 3], 8, 0, 3, 38)],
    over: (c) => <Years k={c.lt} />,
    labels: (c) => [L("the very last remnant", c.start + 0.2, 90, 170, { size: 60 })],
  },
  // "And before we wrap up, there is one final, mind-bending domino the Mongols knocked over— more than a century after they left China."
  {
    at: "And before we wrap up",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    blur: 8,
    cam: [orbit([0, 1.4, 3], 7, 0, 3, 38), orbit([0, 1.4, 3], 7, 0, 3, 38)],
    over: (c) => <Dominoes k={(c.t - cue("domino", c.start - 1) + 0.4) / 2.5} />,
    labels: (c) => [L("one final domino", c.start + 0.3, 90, 170, { size: 64 })],
  },
  // "Remember Marco Polo's prison bestseller? In the 1400s, an ambitious Italian navigator named Christopher Columbus obsessed over that book."
  {
    at: "Remember Marco Polo's prison",
    set: () => <Study />,
    sky: "interior",
    range: "none",
    lights: () => <pointLight position={[1, 3, 2]} color="#fff0d0" intensity={20} distance={12} />,
    cam: [{ pos: [-1.2, 1.6, 4.2], target: [-0.9, 1.2, 0], fov: 42 }, { pos: [-1.1, 1.55, 3.9], target: [-0.9, 1.2, 0], fov: 42 }],
    actors: (c) => [toon(columbus, -1.8, 0.4, { mood: c.t > cue("Christopher Columbus", c.start - 1) ? "happy" : "neutral", mouth: "grin", lProp: "book", lArm: A([40, 100]), look: [0.6, 0.2] }, { frame: T(c), seed: 2900 })],
    over: (c) => <Book k={c.lt} />,
    labels: (c) => [L("the 1400s: christopher columbus", cue("Christopher Columbus", c.start - 1), 90, 170, { size: 56 }), L("obsessed with this book", cue("obsessed over", c.start - 1), 90, 960, { size: 56 })],
  },
  // "His personal copy still survives in Seville today, covered in hundreds of his own handwritten notes in the margins— underlining passages about spices, gold, and the palace of the Great Khan."
  {
    at: "His personal copy",
    set: () => <Study />,
    sky: "interior",
    range: "none",
    lights: () => <pointLight position={[1, 3, 2]} color="#fff0d0" intensity={20} distance={12} />,
    blur: 6,
    cam: [{ pos: [0, 1.6, 4.2], target: [0, 1.2, 0], fov: 42 }, { pos: [0, 1.6, 4.2], target: [0, 1.2, 0], fov: 42 }],
    over: (c) => <Margins t={c.t} at={[cue("spices", c.start - 1), cue("gold and", c.start - 1), cue("the Great Khan", c.start - 1)]} />,
    labels: (c) => [L("his copy: seville, today", c.start + 0.3, 90, 170, { size: 56 }), L("hundreds of notes", cue("hundreds of his", c.start - 1), 90, 270, { size: 56 })],
  },
  // "When Columbus sailed west across the Atlantic in 1492, he wasn't looking for a 'New World.'"
  {
    at: "When Columbus sailed",
    set: (c) => <Ocean t={c.t} />,
    sky: "day",
    range: "sea",
    fog: [50, 260],
    cam: [orbit([0, 4, 0], 26, -30, 8, 38), orbit([0, 4, 0], 22, -22, 7, 38)],
    labels: (c) => [L("1492: west across the atlantic", cue("in1492", c.start - 1), 90, 170, { size: 58 }), L("not looking for a “new world”", cue("wasn't looking", c.start - 1), 90, 280, { size: 54 })],
  },
  // "He was literally carrying diplomatic letters of introduction from the King and Queen of Spain addressed directly to the Great Khan!"
  {
    at: "He was literally carrying",
    set: (c) => <Ocean t={c.t} />,
    sky: "day",
    range: "sea",
    blur: 6,
    fog: [50, 260],
    cam: [orbit([0, 4, 0], 18, -20, 8, 38), orbit([0, 4, 0], 17, -16, 8, 38)],
    over: (c) => <Letter k={c.t - cue("letters of introduction", c.start - 1)} />,
    labels: (c) => [L("letters for the great khan", cue("letters of introduction", c.start - 1), 90, 170, { size: 58 })],
  },
  ...columbusSkit(),
  // "Except it had vanished— over 120 years earlier. Columbus sailed across an ocean chasing the ghost of Kublai Khan, and accidentally bumped into the Americas instead."
  {
    at: "Except it had vanished",
    set: () => <Beach />,
    sky: "dusk",
    range: "sea",
    cam: [{ pos: [0, 1.6, 5.0], target: [0, 1.1, 0.4], fov: 42 }, { pos: [0, 1.7, 6.0], target: [0, 1.1, 0.4], fov: 42 }],
    actors: (c) => [toon(columbus, -1.1, 0.4, { mood: "sad", mouth: "frown", rProp: "scroll", rArm: A([20, 30]), look: [0.4, 0.4] }, { frame: T(c), seed: 2900 }), toon(sailor, 1.1, 0.5, { mood: "smug", mouth: "smirk", look: [-0.8, 0] }, { frame: T(c), seed: 2901, flip: true })],
    labels: (c) => [L("the yuan fell in 1368", c.start + 0.2, 90, 170, { size: 60 }), L("120+ years earlier", cue("over 120years", c.start - 1), 90, 280, { size: 60 })],
  },
  {
    at: "Columbus sailed across an ocean",
    set: (c) => <Globe spin={faceLon(-40 - c.k * 30)} />,
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 3, 19], target: [0, 2.6, 0], fov: 34 }, { pos: [0, 3, 18], target: [0, 2.6, 0], fov: 34 }],
    labels: (c) => [L("chasing kublai's ghost…", c.start + 0.3, 90, 170, { size: 58 }), L("…found the americas", cue("the Americas", c.start - 1), 90, 280, { size: 60 })],
  },
];

export const PART27_END = cue("Back in Mongolia itself") - 0.3;
export const P27_MUSIC: [number, number, string][] = [
  [cue("And Timur's bloodline") - 1, cue("Fourth and last"), "court"],
  [cue("Fourth and last"), cue("And before we wrap up"), "steppe"],
  [cue("And before we wrap up"), cue("Back in Mongolia itself") - 1, "court"],
];
export const P27_SFX: [number, string, number, number?][] = [
  [cue("In1526"), "gallop-synth1.mp3", 0.08, 3],
  [cue("In Persian the word") + 1.2, "pop-small-v1.mp3", 0.12],
  [cue("Fourth and last") + 0.8, "whoosh-soft-synth.mp3", 0.1],
  [cue("Slowly splintering"), "wind-synth.mp3", 0.08, 4],
  [cue("And before we wrap up") + 2, "pop-small-v2.mp3", 0.1],
  [cue("When Columbus sailed"), "sea-waves-synth1.mp3", 0.1, 5],
  [cue("Land ho"), "sea-waves-synth.mp3", 0.06, 4],
  [cue("Columbus sailed across an ocean"), "whoosh-soft-synth2.mp3", 0.1],
];
