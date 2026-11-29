// 06 Mongol Empire — PART 21 ("Because when Great Khan" → "Kublai Khan understood"): Kublai vs Ariq Böke + skit 9
// (two Great Khans), the Toluid civil war, Berke vs Hulagu, the split into four khanates, Kublai turns emperor.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { LABEL_FONT, LabelSpec, Snowfall, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, corpse, horse, makeCues, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { clanRider, herder } from "./cast";
import { Kurultai } from "./part5";
import { GerInside, GreatWall, OxCart, Steppe } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const kublai: Look = { ...clanRider(3, 32), hat: "fur", hatColor: "#f2c14e", hatTrim: "#f4efe3", armour: null, coat: "#c8302c", trim: "#f2c14e", sash: "#f2c14e", moustache: "thin", beard: "goatee", cheeks: true };
const kublaiEmperor: Look = { ...kublai, hat: "jin", coat: "#f2c14e", coat2: "#e0b040", trim: "#c8302c", sash: "#c8302c" };
const ariq: Look = { ...clanRider(0, 35), hat: "fur", hatColor: "#3e8c5a", hatTrim: "#d8c19a", armour: null, coat: "#3e8c5a", trim: "#d8c19a", sash: "#f2c14e", moustache: "mongol", beard: undefined, cheeks: true };
const hulagu: Look = { ...clanRider(1, 33), hat: "helm", hatColor: "#8f9aa4", hatTrim: "#c99a2e", plume: "#3a3330", armour: "lamellar", armourColor: "#5b5552", coat: "#3a3330", sash: "#c8302c", moustache: "big", beard: "short" };
const berke: Look = { ...clanRider(2, 37), hat: "turban", hatColor: "#f4efe3", hatTrim: "#3e8c5a", plume: "#f2c14e", armour: null, coat: "#e8a23a", trim: "#3e8c5a", sash: "#3e8c5a", moustache: "big", beard: "full" };
const baibars: Look = { skin: "#d9a07a", hair: "#1f1a17", hairStyle: "short", hat: "helm", hatColor: "#c99a2e", hatTrim: "#f4efe3", plume: "#3e8c5a", garment: "tunic", coat: "#2f7d6a", armour: "lamellar", armourColor: "#8a6a4a", sash: "#f4efe3", moustache: "big", beard: "goatee", scar: true, legs: "#3a2a20" };
const messenger: Look = { ...herder(3), coat: "#e8a23a", sash: "#c8302c", hat: "fur", hatColor: "#c8302c" };
const hordeRider = (i: number): Look => ({ ...clanRider(2, i + 150), coat: "#e8a23a", plume: "#e8a23a", sash: "#3e8c5a" });
const ilkhanRider = (i: number): Look => ({ ...clanRider(1, i + 160), coat: "#3a3330", plume: "#c8302c" });

// ---------- overlays ----------
const Crowns: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={clamp01(k * 3)} style={SH}>
    {[640, 1280].map((x, i) => (
      <g key={i} transform={`translate(${x} 200) scale(${0.7 + 0.3 * clamp01(k * 2)})`}>
        <path d="M -80 40 L -80 -30 L -40 0 L 0 -50 L 40 0 L 80 -30 L 80 40 Z" fill="#f2c14e" stroke="#a87a1e" strokeWidth={6} />
        <circle cx={0} cy={10} r={12} fill="#c8302c" />
      </g>
    ))}
    <text x={960} y={230} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={90} fill="#fff">vs</text>
  </g>
);
const KHANATES: [string, string, string, number, number, number, number][] = [
  ["golden horde", "#e8a23a", "russia · western steppe", 170, 130, 760, 330],
  ["chagatai khanate", "#3e8c5a", "central asia", 990, 130, 760, 330],
  ["ilkhanate", "#7a3f9a", "persia · iraq (hulagu)", 170, 520, 760, 330],
  ["yuan china", "#c8302c", "kublai khan", 990, 520, 760, 330],
];
const FourKhanates: React.FC<{ t: number; at: number[]; hi?: number }> = ({ t, at, hi }) => (
  <g>
    <rect width={1920} height={1080} fill="#bfe3f5" />
    {KHANATES.map(([n, col, sub, x, y, w, h], i) => {
      const on = clamp01((t - at[i]) * 3);
      return (
        <g key={n} opacity={0.25 + 0.75 * on}>
          <rect x={x} y={y} width={w} height={h} rx={40} fill={col} stroke="#fff" strokeWidth={hi === i ? 16 : 8} />
          <text x={x + w / 2} y={y + h / 2} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={52} fill="#fff">{n}</text>
          <text x={x + w / 2} y={y + h / 2 + 60} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={34} fill="#fff6d8">{sub}</text>
        </g>
      );
    })}
    <text x={1880} y={1050} textAnchor="end" fontFamily={LABEL_FONT} fontWeight={800} fontSize={30} fill="#5b4a3e">schematic, not to scale</text>
  </g>
);

const gerSet = () => <GerInside />;
const gerLight = (c: { t: number }) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />;

// skit 9: KUBLAI (left) · MESSENGER (right)
type Ctx = Parameters<NonNullable<ShotDef["actors"]>>[0];
const ku = (c: Ctx) => toon(kublai, -1.0, 0.5, { talk: c.talk("KUBLAI"), mood: c.t > cue("Wait in the same") - 0.1 ? (c.t > cue("What civil war") - 0.1 ? "scared" : "surprised") : "happy", mouth: "grin", rProp: c.t < cue("Wait in the same") ? "cup" : null, rArm: c.t > cue("You can't have") - 0.1 ? A([140, 20]) : A([60, 90]), look: [0.8, 0] }, { frame: c.frame, seed: 2200 });
const me = (c: Ctx) => toon(messenger, 1.0, 0.6, { talk: c.talk("MESSENGER"), mood: c.t > cue("Tiny follow-up") - 0.1 ? "worried" : "happy", mouth: "smile", rProp: "scroll", rArm: A([70, 50]), sweat: c.t > cue("Tiny follow-up"), look: [-0.8, 0] }, { frame: c.frame, seed: 2201, flip: true });
function twoKhansSkit(): ShotDef[] {
  const base: Omit<ShotDef, "at" | "cam" | "actors"> = { set: gerSet, sky: "interior", range: "none", lights: gerLight };
  const two = [{ pos: [0, 1.6, 4.2], target: [0, 1.0, 0.5], fov: 42 }, { pos: [0, 1.55, 3.9], target: [0, 1.0, 0.5], fov: 42 }] as ShotDef["cam"];
  const onK = [orbit([-1.0, 1.55, 0.5], 2.8, 12, 2, 34), orbit([-1.0, 1.55, 0.5], 2.6, 10, 2, 34)] as ShotDef["cam"];
  const onM = [orbit([1.0, 1.55, 0.6], 2.8, -12, 2, 34), orbit([1.0, 1.55, 0.6], 2.6, -10, 2, 34)] as ShotDef["cam"];
  return [
    { ...base, at: "Good news Kublai", cam: two, actors: (c) => [ku(c), me(c)], labels: (c) => [L("“you're great khan!”", cue("elected you", c.start - 1), 90, 170, { size: 62 })] },
    { ...base, at: "Fantastic Break", blur: 3, cam: onK, actors: (c) => [ku(c)] },
    { ...base, at: "Tiny follow-up", blur: 3, cam: onM, actors: (c) => [me(c)], labels: (c) => [L("ariq böke: also great khan", cue("elected him", c.start - 1), 90, 980, { size: 56 })] },
    { ...base, at: "Wait in the same", blur: 3, cam: onK, actors: (c) => [ku(c)] },
    { ...base, at: "Practically the same", blur: 3, cam: onM, actors: (c) => [me(c)] },
    { ...base, at: "You can't have", cam: two, actors: (c) => [ku(c), me(c)] },
    { ...base, at: "Technically it's one", blur: 3, cam: onM, actors: (c) => [me(c)], labels: (c) => [L("“slightly less great khan”", cue("slightly less", c.start - 1), 90, 980, { size: 56 })] },
    { ...base, at: "And which one", blur: 3, cam: onK, actors: (c) => [ku(c)] },
    { ...base, at: "Depends on who", blur: 3, cam: onM, actors: (c) => [me(c)] },
    { ...base, at: "What civil war", blur: 3, cam: onK, actors: (c) => [ku(c)] },
    { ...base, at: "Checks out", cam: two, actors: (c) => [ku(c), me(c)], labels: (c) => [L("“starts tuesday.”", cue("starts Tuesday", c.start - 1), 90, 170, { size: 64 })] },
  ];
}

const khanShot = (hi: number): Omit<ShotDef, "at"> => ({
  set: () => <Steppe camp={false} />,
  sky: "day",
  range: "none",
  cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
  over: (c) => <FourKhanates t={c.t} at={[-1, -1, -1, -1]} hi={hi} />,
});

export const SHOTS_P21: ShotDef[] = [
  // "Because when Great Khan Mongke died in 1259, his two surviving younger brothers— Kublai in China, and the youngest brother Ariq Boke in the Mongolian homeland— both wanted the crown."
  {
    at: "Because when Great Khan",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.5, 3.6], 6.2, 0, 3, 38), orbit([0, 1.5, 3.6], 5.6, 0, 3, 38)],
    actors: (c) => [toon(kublai, -1.1, 3.6, { mood: "smug", mouth: "smirk", look: [0.8, 0] }, { frame: T(c), seed: 2200 }), toon(ariq, 1.1, 3.6, { mood: "smug", mouth: "smirk", look: [-0.8, 0] }, { frame: T(c), seed: 2210, flip: true })],
    over: (c) => <Crowns k={c.t - cue("both wanted", c.start - 1) + 0.3} />,
    labels: (c) => [L("kublai (china)", cue("Kublai in China", c.start - 1), 120, 980, { size: 56 }), L("ariq böke (mongolia)", cue("Ariq Boke", c.start - 1), 1240, 980, { size: 56 })],
  },
  ...twoKhansSkit(),
  // "In 1260, two rival assemblies genuinely crowned two Great Khans at once."
  {
    at: "In1260",
    set: () => <Kurultai />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.6, 3], 10, 0, 6, 40), orbit([0, 1.6, 3], 9, 0, 6, 40)],
    actors: (c) => [toon(kublai, -2.4, 3.4, { mood: "happy", mouth: "grin", lArm: A([140, 20]), rArm: A([140, 20]) }, { frame: T(c), seed: 2200 }), toon(ariq, 2.4, 3.4, { mood: "happy", mouth: "grin", lArm: A([140, 20]), rArm: A([140, 20]) }, { frame: T(c), seed: 2210, flip: true })],
    over: (c) => <Crowns k={c.lt} />,
    labels: (c) => [L("1260: two great khans", c.start + 0.1, 90, 980, { size: 62 })],
  },
  // "For four brutal years, brother fought brother in the Toluid Civil War."
  {
    at: "For four brutal",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.4, 3], 11, 0, 5, 40), orbit([0, 1.4, 3], 10, 0, 5, 40)],
    actors: (c) => [...[0, 1, 2].map((i) => horse(HORSES.dun, -4.8 + i * 1.5 + Math.sin(c.t * 2) * 0.3, 2 + i, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: i === 1 ? kublai : clanRider(3, i + 170), a: { mood: "angry", mouth: "shout", rProp: "sword", rArm: A([140, 20]) } } })), ...[0, 1, 2].map((i) => horse(HORSES.black, 1.6 + i * 1.5 - Math.sin(c.t * 2) * 0.3, 2 + i, { gait: "gallop", phase: c.t * 11 + i + 2, frame: T(c), flip: true, rider: { l: i === 1 ? ariq : clanRider(2, i + 175), a: { mood: "angry", mouth: "shout", rProp: "spear", rArm: A([140, 20]) } } }))],
    labels: (c) => [L("the toluid civil war", cue("Toluid Civil War", c.start - 1), 90, 170, { size: 64 }), L("4 years · brother vs brother", c.start + 0.3, 90, 280, { size: 54 })],
  },
  // "Kublai— backed by the staggering wealth and grain of northern China— simply starved his brother's steppe heartland into surrendering in 1264."
  {
    at: "Kublai backed",
    set: (c) => (
      <group>
        <GreatWall />
        <OxCart p={[-4 + c.lt * 1.2, 0, 4]} face={0} />
        <OxCart p={[0 + c.lt * 1.2, 0, 4.6]} face={0} />
      </group>
    ),
    sky: "day",
    range: "alpine",
    cam: [orbit([0, 1.6, 4], 11, 0, 5, 40), orbit([0, 1.6, 4], 10, 0, 5, 40)],
    actors: (c) => [toon(kublai, 4.2, 4.2, { mood: "smug", mouth: "smile", rArm: A([90, 0]), look: [-0.8, 0] }, { frame: T(c), seed: 2200, flip: true })],
    labels: (c) => [L("china's wealth & grain", cue("wealth and grain", c.start - 1), 90, 170, { size: 60 })],
  },
  {
    at: "simply starved",
    set: () => <Steppe winter />,
    sky: "snow",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 6.4, 0, 4, 38), orbit([0, 1.4, 3.6], 5.8, 0, 4, 38)],
    actors: (c) => [toon(ariq, 0, 3.6, { seated: c.t > cue("surrendering", c.start - 1), mood: "sad", mouth: "frown", lArm: A([30, 130]), rArm: A([30, 130]), sweat: true, look: [0, 0.4] }, { frame: T(c), seed: 2210 })],
    over: (c) => <Snowfall t={c.t} n={60} />,
    labels: (c) => [L("starved into surrender", c.start + 0.2, 90, 170, { size: 62 }), L("1264", cue("in1264", c.start - 1), 90, 290, { size: 100 })],
  },
  // "Worse still, at the exact same moment, a second Mongol civil war exploded in the West."
  {
    at: "Worse still",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "alpine",
    cam: [orbit([0, 1.4, 3], 10, 0, 5, 40), orbit([0, 1.4, 3], 9, 0, 5, 40)],
    actors: (c) => [...[0, 1].map((i) => toon(hordeRider(i), -3 + i * 1.4, 3, { mood: "angry", mouth: "shout", rProp: "sword", rArm: A([140, 20]), look: [0.8, 0] }, { frame: T(c), seed: 2220 + i })), ...[0, 1].map((i) => toon(ilkhanRider(i), 1.6 + i * 1.4, 3, { mood: "angry", mouth: "shout", rProp: "spear", rArm: A([140, 20]), look: [-0.8, 0] }, { frame: T(c), seed: 2225 + i, flip: true }))],
    labels: (c) => [L("a second civil war — in the west", cue("second Mongol civil war", c.start - 1), 90, 170, { size: 56 })],
  },
  // "Berke, the new Khan of the Golden Horde in Russia, had converted to Islam—"
  {
    at: "Berke the new Khan",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    blur: 3,
    cam: [orbit([0, 1.55, 3.6], 3.0, 8, 2, 34), orbit([0, 1.55, 3.6], 2.7, 6, 2, 34)],
    actors: (c) => [toon(berke, 0, 3.6, { mood: "neutral", mouth: "flat", lArm: A([40, 120]), rArm: A([40, 120]), look: [0, 0.3] }, { frame: T(c), seed: 2230 })],
    labels: (c) => [L("berke, golden horde", c.start + 0.2, 1180, 170, { size: 60 }), L("a convert to islam", cue("converted to Islam", c.start - 1), 1180, 270, { size: 56 })],
  },
  // "and he was incandescent with rage that his cousin Hulagu had butchered Baghdad and murdered the Caliph."
  {
    at: "and he was incandescent",
    set: () => <Steppe />,
    sky: "dusk",
    range: "steppe",
    blur: 3,
    cam: [orbit([0, 1.55, 3.6], 2.8, 8, 2, 34), orbit([0, 1.55, 3.6], 2.5, 6, 2, 34)],
    actors: (c) => [toon(berke, 0, 3.6, { mood: "angry", mouth: "shout", rArm: A([150, 10]), tilt: Math.sin(c.t * 12) * 4, look: [0, -0.1] }, { frame: T(c), seed: 2230 })],
    labels: (c) => [L("furious about baghdad", c.start + 0.3, 1160, 170, { size: 58 })],
  },
  // "In 1262, Berke actually forged an alliance with the Egyptian Mamluks— the exact enemies who had just beaten Hulagu at Ain Jalut—"
  {
    at: "In1262",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 1.5, 3.6], 5.6, 0, 3, 38), orbit([0, 1.5, 3.6], 5.0, 0, 3, 38)],
    actors: (c) => [toon(berke, -0.6, 3.6, { mood: "happy", mouth: "smile", rArm: A([75, 5]), look: [0.8, 0] }, { frame: T(c), seed: 2230 }), toon(baibars, 0.6, 3.6, { mood: "sly", mouth: "smirk", lArm: A([75, 5]), look: [-0.8, 0] }, { frame: T(c), seed: 2235, flip: true })],
    labels: (c) => [L("1262: mongols + mamluks", c.start + 0.1, 90, 170, { size: 60 }), L("(hulagu's conquerors!)", cue("beaten Hulagu", c.start - 1), 90, 280, { size: 54 })],
  },
  // "and sent Mongol armies crashing into Hulagu's Mongol armies in the Caucasus Mountains."
  {
    at: "and sent Mongol armies",
    set: () => <Steppe camp={false} winter />,
    sky: "snow",
    range: "alpine",
    cam: [orbit([0, 1.4, 3], 12, 0, 5, 42), orbit([0, 1.4, 3], 11, 0, 5, 42)],
    actors: (c) => {
      const k = clamp01(c.lt / 2);
      return [...[0, 1, 2].map((i) => horse(HORSES.dun, -7 + k * 3 + i * 1.6, 1.6 + i * 0.9, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: hordeRider(i), a: { mood: "angry", mouth: "shout", rProp: "sword", rArm: A([150, 20]) } } })), ...[0, 1, 2].map((i) => horse(HORSES.black, 7 - k * 3 - i * 1.6, 1.6 + i * 0.9, { gait: "gallop", phase: c.t * 11 + i + 2, frame: T(c), flip: true, rider: { l: i === 1 ? hulagu : ilkhanRider(i), a: { mood: "angry", mouth: "shout", rProp: "spear", rArm: A([150, 20]) } } }))];
    },
    over: (c) => <Snowfall t={c.t} n={70} />,
    labels: (c) => [L("mongols vs mongols", c.start + 0.2, 90, 170, { size: 64 }), L("the caucasus", cue("Caucasus Mountains", c.start - 1), 90, 280, { size: 56 })],
  },
  // "Genghis Khan's grandsons were now slaughtering each other."
  {
    at: "Genghis Khan's grandsons",
    set: () => <Steppe camp={false} winter />,
    sky: "snow",
    range: "alpine",
    cam: [orbit([0, 1.0, 3], 9, 10, 10, 40), orbit([0, 1.0, 3], 8.2, 6, 10, 40)],
    actors: (c) => Array.from({ length: 6 }).map((_, i) => corpse(i % 2 ? ilkhanRider(i) : hordeRider(i), -3.2 + (i % 3) * 2.8 + Math.floor(i / 3) * 0.8, 2 + Math.floor(i / 3) * 2.6, { frame: T(c), seed: 2240 + i, k: i % 2 ? -1 : 1, arrows: 1 + (i % 2), pool: i % 2 === 0 })),
    labels: (c) => [L("grandsons killing grandsons", c.start + 0.1, 90, 170, { size: 62 })],
  },
  // "After 1264, the unified Mongol Empire never existed again. It permanently fractured into four ... successor states:"
  {
    at: "After1264",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "none",
    cam: [orbit([0, 1, 0], 10, 0, 4, 40), orbit([0, 1, 0], 10, 0, 4, 40)],
    over: (c) => <FourKhanates t={c.t} at={[c.start + 1.5, c.start + 2.0, c.start + 2.5, c.start + 3.0]} />,
    labels: (c) => [L("after 1264: four khanates", c.start + 0.2, 90, 1010, { size: 60 })],
  },
  // "1. The Golden Horde in Russia and the western steppe. 2. The Chagatai Khanate in Central Asia. 3. The Ilkhanate in Persia and Iraq (founded by Hulagu). 4. And the richest ... China, ruled by ... Kublai Khan."
  { ...khanShot(0), at: "The Golden Horde in" },
  { ...khanShot(1), at: "The Chagatai Khanate" },
  { ...khanShot(2), at: "The Ilkhanate in" },
  { ...khanShot(3), at: "And the richest grandest" },
  // "And Kublai was about to attempt something his grandfather had never even imagined: turning horse-riding nomads into Chinese emperors."
  {
    at: "And Kublai was about",
    set: () => <GreatWall />,
    sky: "day",
    range: "alpine",
    cam: [orbit([0, 1.55, 6], 3.2, 0, 2, 34), orbit([0, 1.55, 6], 2.9, 0, 2, 34)],
    actors: (c) => [toon(c.t > cue("Chinese emperors", c.start - 1) - 0.3 ? kublaiEmperor : kublai, 0, 6, { mood: "smug", mouth: "smile", lArm: A([40, 30]) }, { frame: T(c), seed: 2200 })],
    labels: (c) => [L("nomad → chinese emperor", cue("Chinese emperors", c.start - 1), 1120, 170, { size: 58 })],
  },
];

export const PART21_END = cue("Kublai Khan understood") - 0.3;
export const P21_MUSIC: [number, number, string][] = [
  [cue("Because when Great Khan") - 1, cue("Good news Kublai"), "dark"],
  [cue("Good news Kublai"), cue("In1260"), "court"],
  [cue("In1260"), cue("After1264"), "war"],
  [cue("After1264"), cue("Kublai Khan understood") - 1, "court"],
];
export const P21_SFX: [number, string, number, number?][] = [
  [cue("both wanted"), "pop-synth.mp3", 0.14],
  [cue("For four brutal"), "sword-swish-synth.mp3", 0.14],
  [cue("and sent Mongol armies"), "gallop-synth.mp3", 0.16, 4],
  [cue("After1264") + 1.5, "whoosh-soft-synth.mp3", 0.14],
  [cue("Chinese emperors") - 0.3, "whoosh-soft-synth1.mp3", 0.14],
];
