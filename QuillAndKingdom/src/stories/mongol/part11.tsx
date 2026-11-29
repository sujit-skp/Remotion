// 06 Mongol Empire — PART 11 ("West of Mongolia" → "In 1219"): the Khwarazmian Empire, the trade caravan, the Otrar
// massacre, the three envoys, skit 5 (the Shah and his advisor — the cold open's insult), the three-day prayer.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, animal, corpse, horse, makeCues, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { CAST, clanRider, shaved, townsman } from "./cast";
import { CityWall, GraveMountain, Globe, Palace, Steppe, faceLon } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const genghis: Look = { ...CAST.temujinYoung, beard: "goatee", hatColor: "#c8302c", hatTrim: "#f2c14e", coat: "#2f5fa8", coat2: "#264d8a", trim: "#f2c14e", sash: "#f2c14e" };
const advisor: Look = { skin: "#c98f66", hair: "#8a8278", hairStyle: "short", hat: "turban", hatColor: "#2f7d6a", hatTrim: "#f2c14e", garment: "robe", coat: "#2f7d6a", coat2: "#256a5a", trim: "#f2c14e", sash: "#f2c14e", beard: "long", beardColor: "#8a8278", moustache: "big", legs: "#3a2a20" };
const inalchuq: Look = { skin: "#d9a07a", hair: "#1f1a17", hairStyle: "short", hat: "turban", hatColor: "#e8a23a", hatTrim: "#c8302c", plume: "#c8302c", garment: "robe", coat: "#b8342e", trim: "#f2c14e", sash: "#f2c14e", beard: "short", moustache: "curl", legs: "#4a3a30" };
const merchant = (i: number): Look => townsman(i + 2, { hatColor: ["#f4efe3", "#e8a23a", "#2fa4b5"][i % 3], coat: ["#3f6fb0", "#8a5a33", "#2f7d6a", "#b8862e"][i % 4] });
const kSoldier = (i: number): Look => ({ ...CAST.guard, coat: ["#2fa4b5", "#268a99"][i % 2], moustache: i % 2 ? "big" : "thin" });

// ---------- overlays ----------
const Letter: React.FC<{ k: number; t: number; a: number; b: number }> = ({ k, t, a, b }) => (
  <g transform={`translate(1380 540) scale(${0.6 + 0.4 * clamp01(k * 3)})`} opacity={clamp01(k * 3)} style={SH}>
    <rect x={-360} y={-260} width={720} height={520} rx={14} fill="#f7e8c6" stroke="#c99a2e" strokeWidth={10} />
    <g opacity={clamp01((t - a) * 3)} transform="translate(-170 -40)">
      <circle r={70} fill="#ffcf3a" />
      <path d="M -110 30 L 110 30" stroke="#e8a23a" strokeWidth={12} />
      <text y={140} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={40} fill="#2a1d12">
        rising sun:
      </text>
      <text y={190} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={40} fill="#2f5fa8">
        genghis
      </text>
    </g>
    <g opacity={clamp01((t - b) * 3)} transform="translate(170 -40)">
      <circle r={70} fill="#ff8a4a" />
      <rect x={-90} y={0} width={180} height={80} fill="#f7e8c6" />
      <path d="M -110 0 L 110 0" stroke="#e8a23a" strokeWidth={12} />
      <text y={140} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={40} fill="#2a1d12">
        setting sun:
      </text>
      <text y={190} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={40} fill="#b8342e">
        the shah
      </text>
    </g>
  </g>
);

const GreedEyes: React.FC<{ x: number; y: number; k: number; s: number }> = ({ x, y, k, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={clamp01(k * 4)}>
    {[-34, 34].map((dx) => (
      <text key={dx} x={dx} y={14} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={52} fill="#3e8c5a" stroke="#fff" strokeWidth={4} paintOrder="stroke">
        $
      </text>
    ))}
  </g>
);

const Halo: React.FC<{ x: number; y: number; k: number; s: number }> = ({ x, y, k, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={clamp01(k * 3) * 0.9}>
    <ellipse rx={235} ry={330} fill="none" stroke="#ffe68a" strokeWidth={14} />
    <ellipse rx={260} ry={355} fill="none" stroke="#fff6c8" strokeWidth={6} opacity={0.7} />
  </g>
);

// ---------- sets / lights ----------
const SPACE = () => (
  <>
    <directionalLight position={[-12, 8, 20]} intensity={2.6} color="#ffffff" />
    <ambientLight intensity={0.9} />
  </>
);
const palace = () => <Palace />;
const desertCity = () => <CityWall />;
const ENVOYS = [CAST.envoy1, CAST.envoy2, CAST.envoy3];

// ---------- skit 5: SHAH (on the throne) and ADVISOR (beside him); the envoys wait below ----------
type Ctx = Parameters<NonNullable<ShotDef["actors"]>>[0];
const shah = (c: Ctx) =>
  toon(CAST.shah, 0, -6.0, { talk: c.talk("SHAH"), mood: c.t > cue("Relax What's") - 0.1 ? "happy" : c.t > cue("I rule the richest") ? "smug" : "neutral", mouth: "smirk", rArm: c.t > cue("Execute the main") && c.t < cue("Your Majesty maybe") ? A([90, 0]) : A([20, 30]), tilt: c.t > cue("Relax What's") ? Math.sin(c.t * 9) * 5 : 0, look: [0.5, 0] }, { y: 0.8, frame: c.frame, seed: 1 });
const adv = (c: Ctx) =>
  toon(advisor, 1.9, -5.6, { talk: c.talk("ADVISOR"), mood: c.t > cue("Your Majesty maybe") - 0.1 ? "worried" : "neutral", mouth: "flat", sweat: c.t > cue("Sure sure Hey") - 0.1, lArm: A([40, 90]), look: [-0.8, 0] }, { y: 0.6, frame: c.frame, seed: 1150, flip: true });
const envoysAt = (c: Ctx) => {
  const shaved2 = c.t > cue("Shave the beards") + 0.8;
  return [
    toon(CAST.envoy1, -1.4, -0.9, { mood: c.t > cue("Execute the main") ? "scared" : "neutral", mouth: c.t > cue("Execute the main") ? "o" : "flat", look: [0, -0.4], sweat: c.t > cue("Execute the main") }, { frame: c.frame, seed: 10 }),
    toon(shaved2 ? shaved(CAST.envoy2) : CAST.envoy2, 0, -1.3, { mood: "worried", mouth: "flat", rProp: "scroll", rArm: A([30, 70]), look: [0, -0.4] }, { frame: c.frame, seed: 11 }),
    toon(shaved2 ? shaved(CAST.envoy3) : CAST.envoy3, 1.4, -0.9, { mood: "worried", mouth: "flat", look: [0, -0.4] }, { frame: c.frame, seed: 12 }),
  ];
};
function shahSkit(): ShotDef[] {
  const base: Omit<ShotDef, "at" | "cam" | "actors"> = { set: palace, sky: "desert", range: "desert" };
  const wide = [orbit([0, 1.8, -3.5], 11, 0, 7, 40), orbit([0, 1.8, -3.5], 10, 0, 7, 40)] as ShotDef["cam"];
  const onShah = [orbit([0, 2.25, -6], 2.6, -6, 2, 32), orbit([0, 2.25, -6], 2.4, -4, 2, 32)] as ShotDef["cam"];
  const onAdv = [orbit([1.9, 2.0, -5.6], 2.6, -14, 2, 32), orbit([1.9, 2.0, -5.6], 2.4, -12, 2, 32)] as ShotDef["cam"];
  const onEnvoys = [orbit([0, 1.4, -1.1], 5.4, 0, 3, 36), orbit([0, 1.4, -1.1], 5.0, 0, 3, 36)] as ShotDef["cam"];
  return [
    { ...base, at: "Your Majesty the Mongol", cam: wide, actors: (c) => [shah(c), adv(c), ...envoysAt(c)] },
    { ...base, at: "Remind me", blur: 4, cam: onShah, actors: (c) => [shah(c)] },
    { ...base, at: "Nomads from the east", blur: 4, cam: onAdv, actors: (c) => [adv(c)], labels: (c) => [L("“very enthusiastic about horses”", cue("enthusiastic about horses", c.start - 1), 90, 980, { size: 56 })] },
    { ...base, at: "I rule the richest", blur: 4, cam: onShah, actors: (c) => [shah(c)] },
    { ...base, at: "Execute the main", cam: onEnvoys, actors: (c) => [...envoysAt(c), toon(CAST.guard, 2.6, -1.8, { mood: "angry", mouth: "grit", rProp: "sword", rArm: A([60, 20]), look: [-0.6, 0] }, { frame: c.frame, seed: 2, flip: true })], labels: (c) => [L("execute one. shave two.", cue("Execute the main", c.start - 1), 90, 170, { size: 64 })] },
    { ...base, at: "Your Majesty maybe", blur: 4, cam: onAdv, actors: (c) => [adv(c)] },
    { ...base, at: "Relax What's", blur: 4, cam: onShah, actors: (c) => [shah(c)], labels: (c) => [L("“what's the worst they can do?”", cue("the worst", c.start - 1), 90, 990, { size: 60 })] },
    { ...base, at: "Sure sure Hey", blur: 4, cam: onAdv, actors: (c) => [adv(c)], labels: (c) => [L("caspian sea islands?", cue("Caspian Sea", c.start - 1), 90, 980, { size: 60 })] },
  ];
}

export const SHOTS_P11: ShotDef[] = [
  // "West of Mongolia stretched the glittering Khwarazmian Empire— covering modern Iran, Uzbekistan, Turkmenistan, and Afghanistan."
  {
    at: "West of Mongolia",
    set: (c) => <Globe spin={faceLon(80 - c.k * 20)} empire={0} />,
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 4.6, 18], target: [0, 3.6, 0], fov: 34 }, { pos: [0, 4.6, 16.5], target: [0, 3.6, 0], fov: 34 }],
    labels: (c) => [
      L("the khwarazmian empire", cue("Khwarazmian Empire", c.start - 1), 90, 170, { size: 66 }),
      L("iran", cue("Iran", c.start - 1), 90, 820, { size: 54 }),
      L("uzbekistan", cue("Uzbekistan", c.start - 1), 90, 900, { size: 54 }),
      L("turkmenistan", cue("Turkmenistan", c.start - 1), 90, 980, { size: 54 }),
      L("afghanistan", cue("Afghanistan", c.start - 1), 500, 980, { size: 54 }),
    ],
  },
  // "It controlled the jewel cities of the Silk Road: Bukhara, Samarkand, Merv, and Nishapur."
  {
    at: "It controlled the jewel",
    set: palace,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 6, -6], 28, 15, 10, 40), orbit([0, 6, -6], 24, 10, 9, 40)],
    actors: (c) => [0, 1].map((i) => animal("camel", -6 + i * 2.4 + c.lt * 0.8, 6 + i, { walking: true, phase: c.t * 5 + i, frame: T(c), load: i ? "#2fa4b5" : "#d9542c" })),
    labels: (c) => [
      L("silk road jewels:", c.start + 0.2, 90, 170, { size: 62 }),
      L("bukhara", cue("Bukhara", c.start - 1), 90, 270, { size: 56 }),
      L("samarkand", cue("Samarkand", c.start - 1), 90, 350, { size: 56 }),
      L("merv", cue("Merv", c.start - 1), 90, 430, { size: 56 }),
      L("nishapur", cue("Nishapur", c.start - 1), 90, 510, { size: 56 }),
    ],
  },
  // "Its ruler, Shah Muhammad the Second, sat atop an army of four hundred thousand men"
  {
    at: "Its ruler",
    set: palace,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 3.5, -4], 20, 0, 10, 42), orbit([0, 3.5, -4], 18, 0, 9, 42)],
    actors: (c) => [
      toon(CAST.shah, 0, -6.0, { mood: "smug", mouth: "smirk", lArm: A([20, 40]) }, { y: 0.8, frame: T(c), seed: 1 }),
      ...Array.from({ length: 12 }).map((_, i) => toon(kSoldier(i), -6.6 + (i % 6) * 2.64, -1.8 + Math.floor(i / 6) * 1.6, { mood: "neutral", mouth: "flat", rProp: "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 1160 + i })),
    ],
    labels: (c) => [L("shah muhammad ii", c.start + 0.3, 90, 170, { size: 66 }), L("400,000 troops", cue("four hundred thousand", c.start - 1), 90, 280, { size: 66 })],
  },
  // "and considered himself the second Alexander the Great."
  {
    at: "and considered himself",
    set: palace,
    sky: "desert",
    range: "desert",
    blur: 5,
    cam: [orbit([0, 2.25, -6], 2.4, -6, 2, 32), orbit([0, 2.25, -6], 2.1, -3, 2, 32)],
    actors: (c) => [toon(CAST.shah, 0, -6.0, { mood: "smug", mouth: "grin", rArm: A([120, 60]), tilt: -4, look: [0.3, -0.3] }, { y: 0.8, frame: T(c), seed: 1 })],
    labels: (c) => [L("“alexander the great, part 2”", cue("Alexander the Great", c.start - 1) - 0.3, 90, 170, { size: 60 })],
  },
  // "Believe it or not, Genghis Khan didn't want a war with him. He wanted trade."
  {
    at: "Believe it or not",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 6, 0, 4, 38), orbit([0, 1.4, 3.6], 5.4, 0, 4, 38)],
    actors: (c) => [toon(genghis, -1.0, 3.6, { mood: "happy", mouth: "smile", rProp: "coin", rArm: A([70, 60]), look: [0.8, 0] }, { frame: T(c), seed: 81 }), animal("camel", 1.8, 3.4, { frame: T(c), flip: true, load: "#d9542c" })],
    labels: (c) => [L("no war — trade", cue("He wanted trade", c.start - 1), 90, 170, { size: 72 })],
  },
  // "In 1218, Genghis sent a peaceful caravan of 450 Muslim merchants loaded with gold, silver, jade, and furs,"
  {
    at: "In1218 Genghis",
    set: () => <Steppe camp={false} />,
    sky: "desert",
    range: "desert",
    cam: (c) => ({ pos: [-2 + c.lt * 1.2, 2.2, 13], target: [-2 + c.lt * 1.2, 1.3, 2], fov: 42 }),
    actors: (c) => {
      const x = -8 + c.lt * 1.3;
      return [
        ...[0, 1, 2, 3].map((i) => animal("camel", x + i * 2.8, 2.6 + (i % 2) * 0.8, { walking: true, phase: c.t * 5 + i, frame: T(c), load: ["#d9542c", "#2fa4b5", "#e8a23a", "#7a3f9a"][i] })),
        ...[0, 1, 2].map((i) => toon(merchant(i), x + 1.4 + i * 2.8, 4.2, { walk: c.t * 5 + i, mood: "happy", mouth: "smile" }, { frame: T(c), seed: 1170 + i })),
      ];
    },
    labels: (c) => [L("1218: 450 merchants", c.start + 0.2, 90, 170, { size: 66 }), L("gold · silver · jade · furs", cue("gold silver", c.start - 1), 90, 280, { size: 56 })],
  },
  // "carrying a diplomatic letter that literally called himself 'lord of the lands of the rising sun' and the Shah 'lord of the lands of the setting sun.'"
  {
    at: "carrying a diplomatic",
    set: () => <Steppe camp={false} />,
    sky: "desert",
    range: "desert",
    blur: 3,
    cam: [orbit([-1.4, 1.5, 3.6], 4.4, 10, 3, 36), orbit([-1.4, 1.5, 3.6], 4.0, 6, 3, 36)],
    actors: (c) => [toon(merchant(0), -1.6, 3.6, { mood: "happy", mouth: "smile", rProp: "scroll", rArm: A([80, 50]), look: [0.8, 0] }, { frame: T(c), seed: 1170 })],
    over: (c) => <Letter k={c.lt} t={c.t} a={cue("rising sun", c.start - 1)} b={cue("setting sun", c.start - 1)} />,
    labels: (c) => [L("a friendly letter", c.start + 0.2, 90, 170, { size: 66 })],
  },
  // "When the caravan reached the Khwarazmian border city of Otrar, the local governor— ... Inalchuq— saw a walking treasure chest."
  {
    at: "When the caravan reached",
    set: desertCity,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 3, -1], 18, 10, 6, 42), orbit([0, 3, -1], 16, 6, 6, 42)],
    actors: (c) => [...[0, 1].map((i) => animal("camel", -3 + i * 3, 2 + i * 0.8, { frame: T(c), load: ["#d9542c", "#2fa4b5"][i] })), ...[0, 1].map((i) => toon(merchant(i), 3 + i * 1.4, 2.4, { mood: "happy", mouth: "smile" }, { frame: T(c), seed: 1170 + i }))],
    labels: (c) => [L("otrar", cue("Otrar", c.start - 1), 90, 170, { size: 84 })],
  },
  {
    at: "the local governor",
    set: desertCity,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.6, 0], 4.6, -8, 3, 36), orbit([0, 1.6, 0], 4.2, -4, 3, 36)],
    actors: (c) => [toon(inalchuq, 0, 0, { mood: "sly", mouth: "grin", lArm: A([60, 120]), rArm: A([60, 120]), look: [0.8, 0] }, { frame: T(c), seed: 1180 })],
    over: (c, project) => {
      const p = project([0.05, 1.47, 0]);
      return <GreedEyes x={p.x} y={p.y} k={c.t - cue("treasure chest", c.start - 1) + 0.3} s={p.ppm / 300} />;
    },
    labels: (c) => [L("governor inalchuq", cue("Inalchuq", c.start - 1), 90, 170, { size: 66 }), L("the shah's greedy relative", cue("greedy relative", c.start - 1), 90, 280, { size: 56 })],
  },
  // "He accused the merchants of being spies, executed nearly all 450 of them, and pocketed the cargo."
  {
    at: "He accused",
    set: desertCity,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.4, 1.5], 8, 0, 5, 40), orbit([0, 1.4, 1.5], 7.4, 0, 5, 40)],
    actors: (c) => [toon(inalchuq, -2.2, 1.2, { mood: "angry", mouth: "shout", rArm: A([90, 0]), look: [0.8, 0] }, { frame: T(c), seed: 1180 }), ...[0, 1, 2].map((i) => toon(merchant(i), 0.4 + i * 1.3, 1.6 + (i % 2) * 0.3, { mood: "scared", mouth: "o", sweat: true, look: [-0.8, 0] }, { frame: T(c), seed: 1170 + i, flip: true }))],
    labels: (c) => [L("“spies!”", cue("being spies", c.start - 1), 1300, 170, { size: 84 })],
  },
  {
    at: "executed nearly all",
    set: desertCity,
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 1.0, 2], 10, 10, 10, 40), orbit([0, 1.0, 2], 9, 6, 10, 40)],
    actors: (c) => [
      ...Array.from({ length: 5 }).map((_, i) => corpse(merchant(i), -3.6 + (i % 3) * 3.0 + Math.floor(i / 3) * 1.4, 1.2 + Math.floor(i / 3) * 2.4, { frame: T(c), seed: 1190 + i, k: i % 2 ? -1 : 1, pool: true })),
      toon(inalchuq, 3.8, -0.4, { mood: "happy", mouth: "grin", rProp: "coin", rArm: A([80, 60]), look: [-0.6, 0.3] }, { frame: T(c), seed: 1180, flip: true }),
    ],
    labels: (c) => [L("~450 merchants killed", c.start + 0.2, 90, 170, { size: 64 }), L("cargo pocketed", cue("pocketed the cargo", c.start - 1), 90, 280, { size: 58 })],
  },
  // "A single camel driver escaped to tell Genghis what happened."
  {
    at: "A single camel",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "desert",
    cam: (c) => ({ pos: [-1 - c.lt * 1.4, 1.8, 10], target: [-2 - c.lt * 1.4, 1.3, 2], fov: 40 }),
    actors: (c) => [animal("camel", -1 - c.lt * 1.6, 3, { walking: true, phase: c.t * 8, frame: T(c), flip: true }), toon(merchant(3), 0.4 - c.lt * 1.6, 3.6, { walk: c.t * 9, mood: "scared", mouth: "o", sweat: true, look: [-1, 0] }, { frame: T(c), seed: 1195, flip: true })],
    labels: (c) => [L("one survivor", c.start + 0.2, 90, 170, { size: 72 })],
  },
  // "Genghis was livid, yet he showed shocking restraint. He assumed the Shah hadn't ordered the theft."
  {
    at: "Genghis was livid",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    blur: 3,
    cam: [orbit([0, 1.55, 3.6], 3.0, 0, 2, 34), orbit([0, 1.55, 3.6], 2.7, 0, 2, 34)],
    actors: (c) => {
      const calm = c.t > cue("shocking restraint", c.start - 1);
      return [toon(genghis, 0, 3.6, { mood: calm ? "neutral" : "angry", mouth: calm ? "flat" : "grit", look: [0, -0.1] }, { frame: T(c), seed: 81 })];
    },
    labels: (c) => [L("livid", c.start + 0.2, 90, 170, { size: 80 }), L("…but restrained", cue("shocking restraint", c.start - 1), 90, 280, { size: 62 })],
  },
  // "So he sent three envoys— one Muslim and two Mongols— directly to the Shah's court, demanding only that Governor Inalchuq be handed over for justice."
  {
    at: "So he sent three",
    set: palace,
    sky: "desert",
    range: "desert",
    cam: [orbit([0, 1.6, -2], 15, 35, 10, 40), orbit([0, 1.6, -2.5], 13, 30, 9, 40)],
    actors: (c) => {
      const k = Math.min(1, c.lt / 3);
      return [
        toon(CAST.shah, 0, -6.0, { mood: "smug", mouth: "smirk" }, { y: 0.8, frame: T(c), seed: 1 }),
        ...ENVOYS.map((l, i) => toon(l, -1.4 + i * 1.4, 4 - 4.5 * k + (i === 1 ? -0.4 : 0), { walk: k < 1 ? c.lt * 8 + i : undefined, mood: "neutral", mouth: "flat", look: [0, -0.5], rProp: i === 1 ? "scroll" : null, rArm: i === 1 ? A([30, 70]) : undefined }, { frame: T(c), seed: 10 + i })),
      ];
    },
    labels: (c) => [L("3 envoys: 1 muslim, 2 mongols", cue("three envoys", c.start - 1), 90, 170, { size: 58 }), L("“hand over inalchuq”", cue("handed over for justice", c.start - 1), 90, 280, { size: 58 })],
  },
  ...shahSkit(),
  // "To the Mongols, an ambassador was sacred— untouchable under the Yassa."
  {
    at: "To the Mongols an ambassador",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.5, 3.6], 4.6, 0, 3, 36), orbit([0, 1.5, 3.6], 4.2, 0, 3, 36)],
    actors: (c) => [toon(CAST.envoy2, 0, 3.6, { mood: "happy", mouth: "smile", rProp: "scroll", rArm: A([30, 70]) }, { frame: T(c), seed: 11 })],
    over: (c, project) => {
      const p = project([0, 1.0, 3.6]);
      return <Halo x={p.x} y={p.y} k={c.lt} s={p.ppm / 260} />;
    },
    labels: (c) => [L("envoys: sacred", cue("sacred", c.start - 1), 90, 170, { size: 72 }), L("untouchable (yassa)", cue("untouchable", c.start - 1), 90, 280, { size: 58 })],
  },
  // "Killing one wasn't a diplomatic snub; it was a declaration of total annihilation."
  {
    at: "Killing one",
    set: () => <Steppe />,
    sky: "dusk",
    range: "steppe",
    blur: 3,
    cam: [orbit([0, 1.55, 3.6], 2.8, 0, 2, 34), orbit([0, 1.55, 3.6], 2.5, 0, 2, 34)],
    actors: (c) => [toon(genghis, 0, 3.6, { mood: "angry", mouth: "grit", look: [0, -0.1] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("total annihilation", cue("total annihilation", c.start - 1), 90, 170, { size: 76 })],
  },
  // "Persian chroniclers say Genghis Khan climbed a mountain alone, removed his hat, draped his belt around his neck, and prayed to the Eternal Blue Sky for three days straight."
  {
    at: "Persian chroniclers",
    set: () => <GraveMountain />,
    sky: "day",
    range: "alpine",
    fog: [30, 160],
    cam: [orbit([0, 2, -4], 18, 0, 6, 40), orbit([0, 2, -4], 15, 0, 5, 40)],
    actors: (c) => [toon(genghis, 0 + c.lt * 0.1, 2 - c.lt * 0.6, { walk: c.t * 4, mood: "neutral", mouth: "flat", look: [0, -0.4] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("persian chroniclers say…", c.start + 0.2, 90, 170, { size: 60 }), L("alone, up a mountain", cue("climbed a mountain", c.start - 1), 90, 270, { size: 58 })],
  },
  {
    at: "removed his hat",
    set: () => <GraveMountain />,
    sky: "day",
    range: "alpine",
    fog: [30, 160],
    cam: [orbit([0, 1.4, -0.6], 5.6, 0, 3, 38), orbit([0, 1.4, -0.6], 5.0, 0, 3, 38)],
    actors: (c) => [toon({ ...genghis, hat: "none" }, 0, -0.6, { mood: "sad", mouth: "flat", lArm: A([150, 20]), rArm: A([150, 20]), look: [0, -1] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("hat off · belt round his neck", cue("removed his hat", c.start - 1) + 0.2, 90, 170, { size: 56 }), L("3 days of prayer", cue("three days", c.start - 1), 90, 270, { size: 62 }), L("to the eternal blue sky", cue("Eternal Blue", c.start - 1), 90, 980, { size: 58 })],
  },
  // "When he came down, he wasn't coming for taxes. He was coming to erase Khwarazm from human memory."
  {
    at: "When he came down",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "alpine",
    cam: [orbit([0, 1.5, 3], 11, 0, 4, 42), orbit([0, 1.5, 3], 9.5, 0, 4, 42)],
    actors: (c) => [
      horse(HORSES.white, 0, 4, { frame: T(c), rider: { l: genghis, a: { mood: "angry", mouth: "grit", rProp: "sword", rArm: A([120, 20]) } } }),
      ...[0, 1, 2, 3].map((i) => horse([HORSES.dun, HORSES.bay, HORSES.grey, HORSES.black][i], -4.5 + (i % 2 ? 9 : 0) + (i > 1 ? (i % 2 ? -2.4 : 2.4) : 0), 1.8 + (i > 1 ? -1.4 : 0), { frame: T(c), flip: i % 2 === 1, rider: { l: clanRider(i, i + 2), a: { mood: "angry", mouth: "flat", rProp: i % 2 ? "bow" : "spear", rArm: A([12, 40]) } } })),
    ],
    labels: (c) => [L("not for taxes", cue("coming for taxes", c.start - 1), 90, 170, { size: 66 }), L("erase khwarazm", cue("erase Khwarazm", c.start - 1), 90, 280, { size: 76 })],
  },
];

export const PART11_END = cue("In1219") - 0.3;
export const P11_MUSIC: [number, number, string][] = [
  [cue("West of Mongolia") - 1, cue("When the caravan reached"), "court"],
  [cue("When the caravan reached"), cue("Your Majesty the Mongol"), "dark"],
  [cue("Your Majesty the Mongol"), cue("To the Mongols an ambassador"), "court"],
  [cue("To the Mongols an ambassador"), cue("In1219") - 1, "dark"],
];
export const P11_SFX: [number, string, number, number?][] = [
  [cue("West of Mongolia"), "whoosh-soft-synth.mp3", 0.14],
  [cue("In1218 Genghis"), "wind-synth1.mp3", 0.1, 5],
  [cue("executed nearly all"), "sword-swish-synth.mp3", 0.16],
  [cue("A single camel"), "wind-synth2.mp3", 0.1, 4],
  [cue("Execute the main") + 0.3, "sword-swish-synth.mp3", 0.14],
  [cue("Shave the beards") + 0.7, "pop-synth.mp3", 0.16],
  [cue("Persian chroniclers"), "wind-synth.mp3", 0.12, 5],
  [cue("When he came down"), "gallop-synth2.mp3", 0.14, 4],
];
