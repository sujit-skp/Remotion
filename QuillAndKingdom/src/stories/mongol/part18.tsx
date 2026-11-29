// 06 Mongol Empire — PART 18 ("Back in Mongolia, five years" → "His warm-up target"): Güyük crowned, Carpini and the
// Pope's letter, skit 8 (the clapback), Güyük's death, the subscribe breather, Möngke, Kublai → Song, Hulagu → west.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, corpse, horse, makeCues, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { clanRider } from "./cast";
import { Trebuchet } from "./part10";
import { Goblet } from "./part15";
import { Kurultai } from "./part5";
import { ChinaMap } from "./part8";
import { GerInside, Globe, Steppe, faceLon } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const guyuk: Look = { ...clanRider(0, 30), hat: "fur", hatColor: "#7a2f28", hatTrim: "#f2c14e", armour: null, coat: "#7a2f28", coat2: "#5b2420", trim: "#f2c14e", sash: "#f2c14e", moustache: "thin", beard: "goatee" };
const carpini: Look = { skin: "#f0c8a8", hair: "#bfb8ae", hairStyle: "tonsure", garment: "robe", coat: "#7a5a3e", trim: "#5b3a24", sash: "#f4efe3", beard: "short", beardColor: "#bfb8ae", legs: "#5b3a24" };
const pope: Look = { skin: "#f0c8a8", hair: "#e8e4dc", hairStyle: "short", hat: "hood", hatColor: "#f4efe3", garment: "robe", coat: "#f4efe3", cloak: "#c8302c", trim: "#f2c14e", sash: "#f2c14e", beard: "short", beardColor: "#e8e4dc", legs: "#f4efe3" };
const mongke: Look = { ...clanRider(0, 31), hat: "fur", hatColor: "#2f5fa8", hatTrim: "#f2c14e", armour: null, coat: "#264d8a", coat2: "#1f3f72", trim: "#f2c14e", sash: "#c8302c", moustache: "mongol", beard: "short" };
const kublai: Look = { ...clanRider(3, 32), hat: "fur", hatColor: "#f2c14e", hatTrim: "#f4efe3", armour: null, coat: "#c8302c", trim: "#f2c14e", sash: "#f2c14e", moustache: "thin", beard: "goatee", cheeks: true };
const hulagu: Look = { ...clanRider(1, 33), hat: "helm", hatColor: "#8f9aa4", hatTrim: "#c99a2e", plume: "#3a3330", armour: "lamellar", armourColor: "#5b5552", coat: "#3a3330", sash: "#c8302c", moustache: "big", beard: "short" };
const artillery: Look = { skin: "#e8bf98", hair: "#1f1a17", hairStyle: "bun", hat: "jin", garment: "tunic", coat: "#2f5fa8", sash: "#f4efe3", legs: "#3a3a4a" };

// ---------- overlays ----------
const Letter: React.FC<{ k: number; title: string; lines: string[]; x?: number }> = ({ k, title, lines, x = 1380 }) => (
  <g transform={`translate(${x} 540) scale(${0.6 + 0.4 * clamp01(k * 3)})`} opacity={clamp01(k * 3)} style={SH}>
    <rect x={-330} y={-300} width={660} height={600} rx={12} fill="#f7e8c6" stroke="#c99a2e" strokeWidth={10} />
    <text y={-200} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={52} fill="#7a2f28">{title}</text>
    {lines.map((l, i) => (
      <text key={i} y={-90 + i * 80} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={44} fill="#2a1d12">{l}</text>
    ))}
    <circle cx={200} cy={210} r={56} fill="#c8302c" opacity={0.9} />
  </g>
);
const Subscribe: React.FC<{ k: number; t: number }> = ({ k, t }) => (
  <g transform={`translate(960 860) scale(${0.6 + 0.4 * clamp01(k * 3)})`} opacity={clamp01(k * 3)} style={SH}>
    <rect x={-300} y={-70} width={600} height={140} rx={30} fill="#e0302a" />
    <text y={24} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={72} fill="#fff">SUBSCRIBE</text>
    <g transform={`translate(390 0) rotate(${Math.sin(t * 10) * 18})`}>
      <path d="M -40 30 Q -40 -40 0 -44 Q 40 -40 40 30 L 50 42 L -50 42 Z" fill="#f2c14e" stroke="#a87a1e" strokeWidth={6} />
      <circle cx={0} cy={56} r={12} fill="#a87a1e" />
    </g>
  </g>
);
const Tree: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const k = clamp01((t - at) / 1.2);
  const node = (x: number, y: number, n: string, col: string, dim = false) => (
    <g opacity={dim ? 0.35 : 1}>
      <rect x={x - 150} y={y - 44} width={300} height={88} rx={18} fill={col} stroke="#fff" strokeWidth={5} />
      <text x={x} y={y + 16} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={44} fill="#fff">{n}</text>
    </g>
  );
  return (
    <g style={SH}>
      <rect x={160} y={140} width={1600} height={800} rx={30} fill="rgba(255,250,240,0.93)" />
      <path d="M 960 290 L 960 360 M 560 360 L 1360 360 M 560 360 L 560 430 M 1360 360 L 1360 430" stroke="#5b4a3e" strokeWidth={8} fill="none" />
      {node(960, 250, "genghis", "#2f5fa8")}
      {node(560, 480, "ögedei's line", "#e8a23a", k > 0.3)}
      {node(1360, 480, "tolui's line", "#3e8c5a")}
      {k > 0.3 && <path d={`M 400 480 L ${400 + 320 * clamp01(k * 2 - 0.6)} 480`} stroke="#c8302c" strokeWidth={14} strokeLinecap="round" />}
      <g opacity={clamp01(k * 2 - 1)}>
        <path d="M 1360 524 L 1360 600" stroke="#5b4a3e" strokeWidth={8} />
        {node(1360, 650, "möngke", "#264d8a")}
      </g>
      <text x={960} y={880} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={42} fill="#5b4a3e">1251: power moves to tolui's sons</text>
    </g>
  );
};

// ---------- sets / lights ----------
const gerSet = () => <GerInside />;
const gerLight = (c: { t: number }) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />;
const SPACE = () => (
  <>
    <directionalLight position={[-12, 8, 20]} intensity={2.6} color="#ffffff" />
    <ambientLight intensity={0.9} />
  </>
);

// skit 8: GUYUK (seated, left) · FRIAR (right)
type Ctx = Parameters<NonNullable<ShotDef["actors"]>>[0];
const gu = (c: Ctx) => toon(guyuk, -1.1, 0.4, { seated: true, talk: c.talk("GUYUK"), mood: c.t > cue("Then tell him") - 0.1 ? "smug" : "neutral", mouth: "flat", rArm: c.t > cue("walk over here") ? A([90, 0]) : A([30, 60]), look: [0.8, 0] }, { frame: c.frame, seed: 1900 });
const fr = (c: Ctx) => toon(carpini, 1.0, 0.6, { talk: c.talk("FRIAR"), mood: c.t > cue("Well technically") - 0.1 ? "worried" : "happy", mouth: "smile", rProp: "scroll", rArm: A([70, 50]), sweat: c.t > cue("Well technically") - 0.1, look: [-0.8, 0] }, { frame: c.frame, seed: 1901, flip: true });
function clapSkit(): ShotDef[] {
  const base: Omit<ShotDef, "at" | "cam" | "actors"> = { set: gerSet, sky: "interior", range: "none", lights: gerLight };
  const two = [{ pos: [0, 1.6, 4.2], target: [0, 1.0, 0.5], fov: 42 }, { pos: [0, 1.55, 3.9], target: [0, 1.0, 0.5], fov: 42 }] as ShotDef["cam"];
  const onG = [orbit([-1.1, 1.1, 0.4], 2.8, 12, 2, 34), orbit([-1.1, 1.1, 0.4], 2.6, 10, 2, 34)] as ShotDef["cam"];
  const onF = [orbit([1.0, 1.55, 0.6], 2.8, -12, 2, 34), orbit([1.0, 1.55, 0.6], 2.6, -10, 2, 34)] as ShotDef["cam"];
  return [
    { ...base, at: "Great Khan I bring", cam: two, actors: (c) => [gu(c), fr(c)] },
    { ...base, at: "Hold on Who", blur: 3, cam: onG, actors: (c) => [gu(c)], labels: (c) => [L("“who is this pope?”", c.start + 0.2, 1200, 170, { size: 60 })] },
    { ...base, at: "The spiritual leader", blur: 3, cam: onF, actors: (c) => [fr(c)] },
    { ...base, at: "Does he own", blur: 3, cam: onG, actors: (c) => [gu(c)] },
    { ...base, at: "Well technically", blur: 3, cam: onF, actors: (c) => [fr(c)] },
    { ...base, at: "Then tell him", cam: two, actors: (c) => [gu(c), fr(c)], labels: (c) => [L("“come here and kneel”", cue("kneel in front", c.start - 1), 90, 170, { size: 62 })] },
    { ...base, at: "I really don't", blur: 3, cam: onF, actors: (c) => [fr(c)] },
    { ...base, at: "Then he'll find", blur: 3, cam: onG, actors: (c) => [gu(c)], labels: (c) => [L("“safe trip home!”", cue("Safe trip", c.start - 1), 1200, 170, { size: 62 })] },
  ];
}

export const SHOTS_P18: ShotDef[] = [
  // "Back in Mongolia, five years of bitter family bickering finally put Ogedei's son Guyuk on the throne in 1246."
  {
    at: "Back in Mongolia five",
    set: () => <Kurultai />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.6, 3], 10, 0, 6, 40), orbit([0, 1.6, 3], 9, 0, 6, 40)],
    actors: (c) => [toon(guyuk, 1.6, 3.4, { mood: "smug", mouth: "smile", lArm: A([140, 20]), rArm: A([140, 20]) }, { frame: T(c), seed: 1900 }), ...[0, 1, 2, 3].map((i) => toon(clanRider(i, i + 100), -4.4 + i * 2.2 + (i > 1 ? 4.6 : 0), 2.4, { mood: i % 2 ? "angry" : "neutral", mouth: "flat", look: [0, -0.2] }, { frame: T(c), seed: 1910 + i }))],
    labels: (c) => [L("5 years of family feuding", c.start + 0.2, 90, 170, { size: 58 }), L("güyük, 1246", cue("Guyuk on the throne", c.start - 1), 90, 280, { size: 66 })],
  },
  // "Sitting in the crowd at his coronation was a brave, exhausted sixty-year-old Italian friar named Giovanni da Pian del Carpine,"
  {
    at: "Sitting in the crowd",
    set: () => <Kurultai />,
    sky: "day",
    range: "hills",
    cam: [orbit([2.4, 1.5, 3.6], 4.6, -10, 3, 36), orbit([2.4, 1.5, 3.6], 4.2, -6, 3, 36)],
    actors: (c) => [toon(carpini, 2.4, 3.6, { mood: "worried", mouth: "flat", sweat: true, look: [-0.6, -0.3] }, { frame: T(c), seed: 1901 }), toon(clanRider(2, 104), 0.6, 3.2, { mood: "neutral", mouth: "flat" }, { frame: T(c), seed: 1915 })],
    labels: (c) => [L("an italian friar, ~60", cue("Italian friar", c.start - 1), 90, 170, { size: 60 }), L("giovanni da pian del carpine", cue("Giovanni", c.start - 1), 90, 980, { size: 54 })],
  },
  // "sent overland by Pope Innocent the Fourth with a formal letter politely asking the Mongols to stop slaughtering Christians and get baptized."
  {
    at: "sent overland",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "hills",
    tint: "rgba(240,200,140,0.16)",
    cam: [orbit([-1.2, 1.5, 3.6], 4.8, 10, 3, 36), orbit([-1.2, 1.5, 3.6], 4.4, 6, 3, 36)],
    actors: (c) => [toon(pope, -1.6, 3.6, { mood: "happy", mouth: "smile", rProp: "scroll", rArm: A([80, 40]), look: [0.8, 0] }, { frame: T(c), seed: 1920 })],
    over: (c) => <Letter k={c.t - cue("formal letter", c.start - 1) + 0.3} title="FROM THE POPE" lines={["please stop", "killing christians.", "and get baptized."]} />,
    labels: (c) => [L("pope innocent iv", c.start + 0.2, 90, 170, { size: 60 })],
  },
  // "Guyuk's actual written reply is still preserved in the Vatican Archives today— and it might be the most savage clapback in diplomatic history."
  {
    at: "Guyuk's actual written",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "hills",
    blur: 8,
    cam: [orbit([0, 1.4, 3], 6, 0, 3, 38), orbit([0, 1.4, 3], 5.8, 0, 3, 38)],
    over: (c) => <Letter k={c.lt} x={960} title="GÜYÜK'S REPLY" lines={["kept in the", "vatican archives"]} />,
    labels: (c) => [L("the most savage reply ever?", cue("savage clapback", c.start - 1), 90, 170, { size: 60 })],
  },
  ...clapSkit(),
  // "Guyuk's letter literally told the Pope that Heaven had handed the planet to the Mongols, and if the Pope didn't show up personally to bow, the Mongols would consider him an enemy."
  {
    at: "Guyuk's letter literally",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "hills",
    cam: [orbit([-1.4, 1.5, 3.6], 5, 10, 3, 36), orbit([-1.4, 1.5, 3.6], 4.6, 6, 3, 36)],
    actors: (c) => [toon(pope, -1.8, 3.6, { mood: c.lt > 2 ? "surprised" : "worried", mouth: "o", rProp: "scroll", rArm: A([80, 40]), sweat: true, look: [0.8, 0] }, { frame: T(c), seed: 1920 })],
    over: (c) => <Letter k={c.lt} title="FROM THE KHAN" lines={["heaven gave us", "the world.", "come and bow —", "or be our enemy."]} />,
  },
  // "Luckily for Europe, Guyuk died just two years later— probably also from drinking, or possibly poisoned by rivals."
  {
    at: "Luckily for Europe",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0.2, 2.5, 4.6], target: [0, 0.9, 0.3], fov: 44 }, { pos: [0.2, 2.45, 4.3], target: [0, 0.9, 0.3], fov: 44 }],
    actors: (c) => [corpse(guyuk, -0.6, 0.8, { frame: T(c), seed: 1930, y: 0.05 })],
    over: (c) => (
      <g>
        <Goblet x={1380} y={600} k={c.t - cue("from drinking", c.start - 1) + 0.3} s={0.6} />
        <text x={1640} y={520} fontFamily={LABEL_FONT} fontWeight={800} fontSize={200} fill="#fff" opacity={clamp01((c.t - cue("poisoned", c.start - 1)) * 3)} style={SH}>?</text>
      </g>
    ),
    labels: (c) => [L("güyük dies, 2 years later", c.start + 0.2, 90, 170, { size: 60 }), L("drink — or poison?", cue("drinking", c.start - 1), 90, 280, { size: 58 })],
  },
  // "Quick breather: if you're still riding along halfway through ..., hit subscribe right now— because the Mongols haven't even reached Baghdad yet."
  {
    at: "Quick breather",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-1 + c.lt * 3, 2.0, 12], target: [-1 + c.lt * 3, 1.3, 2], fov: 42 }),
    actors: (c) => [0, 1, 2].map((i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i], -3 + c.lt * 3.2 + i * 2.4, 1.6 + (i % 2) * 1.2, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: clanRider(i, i + 106), a: { mood: "happy", mouth: "grin", lArm: A([140, 20]) } } })),
    over: (c) => <Subscribe k={c.t - cue("hit subscribe", c.start - 1) + 0.2} t={c.t} />,
    labels: (c) => [L("halfway there", c.start + 0.2, 90, 170, { size: 66 }), L("baghdad is still to come", cue("Baghdad", c.start - 1), 90, 280, { size: 56 })],
  },
  // "And the next Great Khan wasn't aiming at Europe at all. He was aiming straight at the beating heart of the Islamic Golden Age."
  {
    at: "And the next Great Khan",
    set: (c) => <Globe spin={faceLon(60 - c.k * 15)} empire={0.7} />,
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 3, 19], target: [0, 2.6, 0], fov: 34 }, { pos: [0, 3, 17.5], target: [0, 2.6, 0], fov: 34 }],
    labels: (c) => [L("not europe…", c.start + 0.2, 90, 170, { size: 66 }), L("the islamic golden age", cue("Islamic Golden Age", c.start - 1), 90, 980, { size: 62 })],
  },
  // "In 1251, a massive palace coup shifted power away from Ogedei's children to the sons of Genghis's youngest son, Tolui."
  {
    at: "In1251",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    blur: 6,
    cam: [orbit([0, 1.4, 3], 7, 0, 3, 38), orbit([0, 1.4, 3], 7, 0, 3, 38)],
    over: (c) => <Tree t={c.t} at={cue("shifted power", c.start - 1)} />,
    labels: (c) => [L("a palace coup", cue("palace coup", c.start - 1), 90, 110, { size: 60 })],
  },
  // "The new Great Khan, Mongke, was nothing like his party-loving uncle Ogedei. He was sober, laser-focused, and deeply committed to his grandfather's unfinished business."
  {
    at: "The new Great Khan",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    blur: 3,
    cam: [orbit([0, 1.55, 0.5], 2.9, 0, 2, 34), orbit([0, 1.55, 0.5], 2.6, 0, 2, 34)],
    actors: (c) => [toon(mongke, 0, 0.5, { mood: "neutral", mouth: "flat", look: [0, -0.1] }, { frame: T(c), seed: 1940 })],
    labels: (c) => [L("möngke", cue("Mongke", c.start - 1), 1240, 170, { size: 84 }), L("sober", cue("sober", c.start - 1), 1240, 290, { size: 56 }), L("laser-focused", cue("laser-focused", c.start - 1), 1240, 370, { size: 56 }), L("unfinished business", cue("unfinished business", c.start - 1), 1240, 450, { size: 56 })],
  },
  // "Mongke looked at the world map and handed his two younger brothers the biggest assignments in history:"
  {
    at: "Mongke looked",
    set: gerSet,
    sky: "interior",
    range: "none",
    lights: gerLight,
    cam: [{ pos: [0, 1.6, 4.4], target: [0, 1.1, 0.4], fov: 44 }, { pos: [0, 1.55, 4.0], target: [0, 1.1, 0.4], fov: 44 }],
    actors: (c) => [toon(kublai, -1.7, 0.6, { mood: "happy", mouth: "smile", look: [0.8, 0] }, { frame: T(c), seed: 1950 }), toon(mongke, 0, 0.3, { mood: "neutral", mouth: "flat", lArm: A([90, 0]), rArm: A([90, 0]) }, { frame: T(c), seed: 1940 }), toon(hulagu, 1.7, 0.6, { mood: "smug", mouth: "smirk", look: [-0.8, 0] }, { frame: T(c), seed: 1960, flip: true })],
    labels: (c) => [L("kublai", c.start + 0.5, 120, 1000, { to: [-1.7, 0.9, 0.6], from: [200, 960], size: 60 }), L("hulagu", c.start + 0.8, 1560, 1000, { to: [1.7, 0.9, 0.6], from: [1620, 960], size: 60 })],
  },
  // "1. To Kublai, he gave the richest, hardest prize on Earth: finishing off Southern China's Song Dynasty."
  {
    at: "To Kublai",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => <ChinaMap show={["mongolia", "xia", "jin", "song"]} hi="song" t={c.t} />,
    labels: (c) => [L("kublai → the song", c.start + 0.2, 1380, 150, { size: 52 }), L("richest, hardest prize", cue("richest hardest", c.start - 1), 1380, 240, { size: 44 })],
  },
  // "2. To Hulagu, he gave the entire Middle East."
  {
    at: "To Hulagu",
    set: (c) => <Globe spin={faceLon(50 - c.k * 10)} empire={0.7} />,
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 3, 18], target: [0, 2.6, 0], fov: 34 }, { pos: [0, 3, 17], target: [0, 2.6, 0], fov: 34 }],
    labels: (c) => [L("hulagu → the middle east", c.start + 0.2, 90, 170, { size: 64 })],
  },
  // "In 1253, Hulagu marched west with one of the most technologically advanced armies ever assembled— Mongol horse archers paired with a thousand elite Chinese siege-artillery crews."
  {
    at: "In1253",
    set: (c) => (
      <group>
        <Steppe camp={false} />
        {[-6, 0, 6].map((x, i) => (
          <Trebuchet key={i} p={[x + c.lt * 1.2, 0, -5]} a={-0.6} face={Math.PI / 2} />
        ))}
      </group>
    ),
    sky: "day",
    range: "desert",
    cam: (c) => ({ pos: [-2 + c.lt * 1.2, 4, 18], target: [-2 + c.lt * 1.2, 1.6, -1], fov: 44 }),
    actors: (c) => [
      ...Array.from({ length: 6 }).map((_, i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i % 3], -8 + c.lt * 1.4 + (i % 3) * 2.6, 2 + Math.floor(i / 3) * 2.0, { gait: "walk", phase: c.t * 6 + i, frame: T(c), rider: { l: i === 1 ? hulagu : clanRider(i % 5, i + 108), a: { mood: "angry", mouth: "flat", rProp: "bow", rArm: A([20, 30]) } } })),
      ...[0, 1, 2].map((i) => toon(artillery, -5 + i * 6 + c.lt * 1.2, -2.6, { walk: c.t * 5 + i, mood: "neutral", mouth: "flat", lProp: "scroll", lArm: A([40, 90]) }, { frame: T(c), seed: 1970 + i })),
    ],
    labels: (c) => [L("1253: hulagu marches west", c.start + 0.2, 90, 170, { size: 62 }), L("+ 1,000 chinese artillery crews", cue("a thousand elite", c.start - 1), 90, 280, { size: 54 })],
  },
];

export const PART18_END = cue("His warm-up target") - 0.3;
export const P18_MUSIC: [number, number, string][] = [
  [cue("Back in Mongolia five") - 1, cue("Great Khan I bring"), "court"],
  [cue("Great Khan I bring"), cue("Luckily for Europe"), "court"],
  [cue("Luckily for Europe"), cue("In1251"), "steppe"],
  [cue("In1251"), cue("His warm-up target") - 1, "war"],
];
export const P18_SFX: [number, string, number, number?][] = [
  [cue("Guyuk's actual written"), "whoosh-soft-synth.mp3", 0.12],
  [cue("Then tell him") + 0.4, "pop-synth.mp3", 0.12],
  [cue("hit subscribe"), "pop-synth.mp3", 0.16],
  [cue("Quick breather"), "gallop-synth.mp3", 0.12, 3],
  [cue("And the next Great Khan"), "whoosh-soft-synth1.mp3", 0.14],
  [cue("In1253"), "gallop-synth1.mp3", 0.14, 4],
];
