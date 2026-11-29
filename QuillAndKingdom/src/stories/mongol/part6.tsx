// 06 Mongol Empire — PART 6 ("Most conquerors would" → "Now add the weapon"): a new enemy, the rich south and its
// walls, the myth of the endless horde, the war machine: horses, remounts, speed, rations, blood; skit 3 (supply wagons).
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, fire, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { CAST, clanRider, herder } from "./cast";
import { GreatWall, Globe, OxCart, Steppe, STEPPE_FIRE, faceLon } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const genghis: Look = { ...CAST.temujinYoung, beard: "goatee", hatColor: "#c8302c", hatTrim: "#f2c14e", coat: "#2f5fa8", coat2: "#264d8a", trim: "#f2c14e", sash: "#f2c14e" };
const commander: Look = { ...clanRider(0, 1), armour: "lamellar", plume: "#c8302c", moustache: "mongol", beard: "short" };
const jinGeneral: Look = { skin: "#e8bf98", hair: "#1f1a17", hairStyle: "short", hat: "jin", garment: "robe", coat: "#c8302c", coat2: "#a8282a", trim: "#f2c14e", sash: "#f2c14e", armour: "lamellar", armourColor: "#c99a2e", beard: "long", moustache: "thin", legs: "#3a3a4a", boots: "#2b211b" };
const knight: Look = { skin: "#f0c8a8", hair: "#8a5a33", hairStyle: "short", hat: "knight", hatColor: "#a9b3bd", garment: "tunic", coat: "#a9b3bd", armour: "mail", armourColor: "#a9b3bd", surcoat: "#f4efe3", legs: "#7f8a96", boots: "#4a4a4a" };
const kid: Look = { ...CAST.temujinKid, coat: "#2f5fa8", sash: "#f2c14e" };
const enemy = (i: number): Look => ({ ...jinGeneral, hat: "helm", hatColor: "#7a2f28", beard: undefined, moustache: i % 2 ? "thin" : undefined, coat: ["#c8302c", "#a8282a"][i % 2], armourColor: "#8a6a4a" });

// ---------- overlays ----------
const BigX: React.FC<{ k: number }> = ({ k }) => {
  const p = clamp01(k * 3);
  return (
    <g stroke="#e0453a" strokeWidth={46} strokeLinecap="round" style={SH}>
      <line x1={560} y1={200} x2={560 + 800 * p} y2={200 + 680 * p} />
      <line x1={1360} y1={200} x2={1360 - 800 * clamp01(p * 2 - 1)} y2={200 + 680 * clamp01(p * 2 - 1)} />
    </g>
  );
};

const Ration: React.FC<{ kind: "meat" | "curd" | "milk"; x: number; y: number; k: number }> = ({ kind, x, y, k }) => (
  <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * clamp01(k * 4)})`} opacity={clamp01(k * 4)} style={SH}>
    <circle r={110} fill="#fffaf0" stroke="#2b211b" strokeWidth={6} />
    {kind === "meat" && (
      <g>
        <path d="M -60 -20 Q -40 -60 10 -50 Q 70 -40 60 10 Q 50 60 -10 50 Q -70 40 -60 -20 Z" fill="#9a3a2a" stroke="#5a1f14" strokeWidth={6} />
        <path d="M -30 -20 Q 0 -30 30 -10 M -30 10 Q 0 0 30 20" stroke="#d98a6a" strokeWidth={6} fill="none" />
      </g>
    )}
    {kind === "curd" &&
      [[-40, 20], [10, 30], [40, -10], [-15, -30]].map(([cx, cy], i) => <rect key={i} x={cx - 24} y={cy - 20} width={48} height={40} rx={10} fill="#f4ecd2" stroke="#a8946a" strokeWidth={5} transform={`rotate(${i * 20} ${cx} ${cy})`} />)}
    {kind === "milk" && (
      <g>
        <path d="M -40 -50 L 40 -50 L 50 50 Q 0 70 -50 50 Z" fill="#a8703a" stroke="#5b3a24" strokeWidth={6} />
        <path d="M -20 -50 L -16 -76 L 16 -76 L 20 -50" fill="#7a5233" stroke="#5b3a24" strokeWidth={5} />
        <ellipse cx={0} cy={-6} rx={22} ry={14} fill="#fffaf0" />
      </g>
    )}
  </g>
);

const Speed: React.FC<{ a: string; b: string; ka: number; kb: number }> = ({ a, b, ka, kb }) => (
  <g style={SH}>
    <g opacity={clamp01(ka * 4)}>
      <rect x={100} y={150} width={500} height={110} rx={22} fill="#7a6a5a" />
      <text x={350} y={228} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={62} fill="#fff">
        {a}
      </text>
    </g>
    <g opacity={clamp01(kb * 4)}>
      <rect x={100} y={290} width={500 + 500 * clamp01(kb * 2)} height={110} rx={22} fill="#2f5fa8" />
      <text x={350} y={368} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={62} fill="#fff">
        {b}
      </text>
    </g>
  </g>
);

// ---------- sets / lights ----------
const camp = () => <Steppe />;
const openSteppe = () => <Steppe camp={false} />;
const nightish = (c: { t: number }) => <pointLight position={[0, 1.2, 1.5]} color="#ff9a3c" intensity={12 + Math.sin(c.t * 9)} distance={9} />;

// skit 3: the Jin GENERAL (left) and the Mongol COMMANDER (right), facing each other under the wall
type Ctx = Parameters<NonNullable<ShotDef["actors"]>>[0];
const gen = (c: Ctx) => {
  const t = c.t;
  const exasperated = t > cue("And if all five") - 0.1;
  return toon(jinGeneral, -1.3, 7.2, { talk: c.talk("GENERAL"), mood: exasperated ? "angry" : t > cue("What if the mare") - 0.1 ? "worried" : "neutral", mouth: "flat", lArm: exasperated ? A([140, 30]) : A([40, 60]), rArm: exasperated ? A([140, 30]) : undefined, sweat: exasperated, look: [0.8, 0] }, { frame: c.frame, seed: 400 });
};
const com = (c: Ctx) =>
  toon(commander, 1.3, 7.2, { talk: c.talk("COMMANDER"), mood: c.t > cue("Then we ride") - 0.1 ? "smug" : "happy", mouth: "smile", rArm: A([40, 90]), look: [-0.8, 0] }, { frame: c.frame, seed: 401, flip: true });

function wagonSkit(): ShotDef[] {
  const base: Omit<ShotDef, "at" | "cam" | "actors"> = { set: () => <GreatWall />, sky: "day", range: "alpine" };
  const two = [orbit([0, 1.4, 7.2], 6.5, 0, 4, 38), orbit([0, 1.4, 7.2], 6.0, 0, 4, 38)] as ShotDef["cam"];
  const onGen = [orbit([-1.3, 1.55, 7.2], 2.9, 14, 2, 34), orbit([-1.3, 1.55, 7.2], 2.7, 12, 2, 34)] as ShotDef["cam"];
  const onCom = [orbit([1.3, 1.55, 7.2], 2.9, -14, 2, 34), orbit([1.3, 1.55, 7.2], 2.7, -12, 2, 34)] as ShotDef["cam"];
  return [
    { ...base, at: "Alright I give up", cam: two, actors: (c) => [gen(c), com(c)], labels: (c) => [L("“where are your supply wagons?”", cue("supply wagons", c.start - 1), 90, 170, { size: 58 })] },
    { ...base, at: "Wagons Don't", blur: 3, cam: onCom, actors: (c) => [com(c)] },
    { ...base, at: "Then what do", blur: 3, cam: onGen, actors: (c) => [gen(c)] },
    { ...base, at: "Dried mutton", blur: 3, cam: onCom, actors: (c) => [com(c)], over: (c) => <g><Ration kind="meat" x={300} y={300} k={c.lt} /><Ration kind="curd" x={300} y={560} k={c.lt - 0.6} /></g> },
    { ...base, at: "And when the saddlebags", blur: 3, cam: onGen, actors: (c) => [gen(c)] },
    { ...base, at: "You drink milk", blur: 3, cam: onCom, actors: (c) => [com(c)], over: (c) => <Ration kind="milk" x={300} y={360} k={c.lt} /> },
    { ...base, at: "What if the mare", blur: 3, cam: onGen, actors: (c) => [gen(c)] },
    { ...base, at: "That's why you", cam: [orbit([2.6, 1.3, 6.6], 7.5, -10, 5, 40), orbit([2.6, 1.3, 6.6], 7.0, -8, 5, 40)], actors: (c) => [com(c), ...[0, 1, 2, 3, 4].map((i) => horse([HORSES.dun, HORSES.bay, HORSES.white, HORSES.grey, HORSES.black][i], 3.4 + (i % 3) * 1.5, 5.0 - Math.floor(i / 3) * 1.6, { frame: c.frame, flip: true, headDown: i % 2 ? 25 : 0 }))], labels: (c) => [L("five horses", cue("five horses", c.start - 1), 90, 170, { size: 72 })] },
    { ...base, at: "And if all five", cam: onGen, actors: (c) => [gen(c)] },
    { ...base, at: "Then we ride", cam: two, actors: (c) => [gen(c), com(c)], labels: (c) => [L("“…and eat your lunch.”", cue("eat your lunch", c.start - 1), 90, 170, { size: 62 })] },
  ];
}

export const SHOTS_P6: ShotDef[] = [
  // "Most conquerors would have retired right there. Genghis Khan was just warming up."
  {
    at: "Most conquerors would",
    set: camp,
    sky: "dusk",
    range: "steppe",
    lights: nightish,
    cam: [orbit([0, 1.0, 3], 6.5, 15, 6, 38), orbit([0, 1.0, 3], 5.8, 10, 6, 38)],
    actors: (c) => [fire(STEPPE_FIRE, c.t, 0.9), smoke([0, 0.9, 1.5], c.t, 0, 0.7), toon(genghis, -0.4, 3.4, { seated: true, mood: "happy", mouth: "smile", rProp: "cup", rArm: A([50, 90]), look: [0.4, 0] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("retire?", cue("retired", c.start - 1), 1300, 200, { size: 80 })],
  },
  {
    at: "Genghis Khan was just",
    set: camp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 3.6], 5.4, -8, 4, 38), orbit([0, 1.4, 3.6], 4.8, -4, 4, 38)],
    actors: (c) => {
      const s = Math.sin(c.lt * 5);
      return [toon(genghis, 0, 3.6, { mood: "smug", mouth: "grin", lArm: A([120 + s * 30, 40 + s * 20]), rArm: A([120 - s * 30, 40 - s * 20]), tilt: s * 6, look: [0, -0.2] }, { frame: T(c), seed: 81 })];
    },
    labels: (c) => [L("just warming up", c.start + 0.3, 90, 170, { size: 76 })],
  },
  // "Because unifying the steppe created a massive problem: if these warriors stopped fighting each other, they needed a new enemy— fast."
  {
    at: "Because unifying",
    set: camp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.3, 3.6], 9, 0, 5, 40), orbit([0, 1.3, 3.6], 8.2, 0, 5, 40)],
    actors: (c) => [0, 1, 2, 3].map((i) => toon(clanRider(i, i + 2), -2.6 + i * 1.7, 3.6 + (i % 2) * 0.4, { mood: "angry", mouth: "grit", rProp: i % 2 ? "spear" : "sword", rArm: A([60 + Math.sin(c.t * 6 + i) * 20, 30]), look: [i % 2 ? -0.8 : 0.8, 0] }, { frame: T(c), seed: 410 + i, flip: i % 2 === 1 })),
    labels: (c) => [L("a massive problem", cue("massive problem", c.start - 1), 90, 170, { size: 72 })],
  },
  {
    at: "if these warriors",
    set: camp,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.3, 3.6], 8, 10, 5, 40), orbit([0, 1.3, 3.6], 7.4, 6, 5, 40)],
    actors: (c) => [0, 1, 2, 3].map((i) => toon(clanRider(i, i + 2), -2.6 + i * 1.7, 3.6 + (i % 2) * 0.4, { mood: "neutral", mouth: "flat", rProp: i % 2 ? "spear" : "sword", rArm: A([12, 30]), look: [0, -0.7] }, { frame: T(c), seed: 410 + i, flip: i % 2 === 1 })),
    labels: (c) => [L("a new enemy. fast.", cue("new enemy", c.start - 1), 90, 170, { size: 76 })],
  },
  // "And right south of the border sat the richest civilization on Earth."
  {
    at: "And right south",
    set: () => <GreatWall />,
    sky: "day",
    range: "alpine",
    cam: [orbit([0, 8, -16], 24, 8, 5, 40), orbit([0, 8, -16], 21, 3, 5, 40)],
    over: (c) => (
      <g transform="translate(1560 860)" opacity={clamp01((c.t - cue("richest civilization", c.start - 1)) * 3)} style={SH}>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(${(i - 2) * 60} ${-Math.abs(i - 2) * -10 - i * 6})`}>
            <circle r={44} fill="#f2c14e" stroke="#a87a1e" strokeWidth={6} />
            <rect x={-10} y={-10} width={20} height={20} fill="#a87a1e" />
          </g>
        ))}
      </g>
    ),
    labels: (c) => [L("china, south of the border", c.start + 0.3, 90, 170, { size: 66 }), L("the richest civilization", cue("richest civilization", c.start - 1), 90, 280, { size: 58 })],
  },
  // "There was just one catch: how does an army of nomads with zero siege weapons conquer giant cities hidden behind forty-foot stone walls?"
  {
    at: "There was just one catch",
    set: () => <GreatWall />,
    sky: "day",
    range: "alpine",
    blur: 3,
    cam: [orbit([0, 1.6, 6], 3.0, 10, 2, 34), orbit([0, 1.6, 6], 2.7, 8, 2, 34)],
    actors: (c) => [toon(genghis, 0, 6, { mood: "worried", mouth: "flat", rArm: A([100, 140]), look: [0.4, -0.5] }, { frame: T(c), seed: 81 })],
    labels: (c) => [L("one catch", cue("one catch", c.start - 1), 1260, 200, { size: 72 })],
  },
  {
    at: "how does an army",
    set: () => <GreatWall />,
    sky: "day",
    range: "alpine",
    cam: [orbit([0, 2.4, 2], 12, 0, -6, 44), orbit([0, 2.6, 2], 11, 0, -8, 44)],
    actors: (c) => [0, 1, 2].map((i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i], -2.6 + i * 2.6, 4 + (i % 2) * 0.8, { frame: T(c), rider: { l: i === 1 ? genghis : clanRider(0, i), a: { mood: "worried", mouth: "o", look: [0, -0.9] } } })),
    labels: (c) => [L("0 siege weapons", cue("zero siege", c.start - 1), 90, 170, { size: 66 }), L("40-foot stone walls", cue("forty-foot", c.start - 1), 1180, 170, { size: 58 })],
  },
  // "Before we watch Genghis Khan unleash hell on Asia, you need to understand why nobody could stop him."
  {
    at: "Before we watch",
    set: (c) => <Globe spin={faceLon(100 - c.k * 20)} empire={0.15} />,
    sky: "night",
    range: "none",
    lights: () => (
      <>
        <directionalLight position={[-12, 8, 20]} intensity={2.6} color="#ffffff" />
        <ambientLight intensity={0.9} />
      </>
    ),
    cam: [{ pos: [0, 2, 20], target: [0, 1.5, 0], fov: 34 }, { pos: [0, 2, 18], target: [0, 1.5, 0], fov: 34 }],
    labels: (c) => [L("asia", cue("on Asia", c.start - 1), 1300, 300, { size: 80 }), L("why nobody could stop him", cue("nobody could stop", c.start - 1), 90, 980, { size: 62 })],
  },
  // "People assume the Mongols won because they had an endless horde of millions of riders."
  {
    at: "People assume",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [{ pos: [0, 9, 26], target: [0, 0.5, -2], fov: 44 }, { pos: [0, 8, 23], target: [0, 0.5, -2], fov: 44 }],
    actors: (c) =>
      Array.from({ length: 30 }).map((_, i) => {
        const col = i % 6;
        const row = Math.floor(i / 6);
        return horse([HORSES.bay, HORSES.dun, HORSES.white, HORSES.grey, HORSES.black][i % 5], -7.5 + col * 3 + (row % 2) * 1.4, -6 + row * 2.6, { gait: "gallop", phase: c.t * 10 + i * 0.7, frame: T(c), scale: 0.95, rider: { l: herder(i), a: { mood: "angry", mouth: "shout", rProp: i % 2 ? "bow" : "spear", rArm: A([60, 30]) } } });
      }),
    labels: (c) => [L("millions of riders?", cue("millions", c.start - 1), 90, 170, { size: 76 })],
  },
  // "Wrong. In almost every major war they fought, the Mongols were outnumbered— sometimes five to one."
  {
    at: "Wrong",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [{ pos: [0, 8, 23], target: [0, 0.5, -2], fov: 44 }, { pos: [0, 8, 22.5], target: [0, 0.5, -2], fov: 44 }],
    actors: (c) =>
      Array.from({ length: 30 }).map((_, i) => {
        const col = i % 6;
        const row = Math.floor(i / 6);
        return horse([HORSES.bay, HORSES.dun, HORSES.white, HORSES.grey, HORSES.black][i % 5], -7.5 + col * 3 + (row % 2) * 1.4, -6 + row * 2.6, { frame: T(c), scale: 0.95, rider: { l: herder(i), a: { mood: "surprised", mouth: "o" } } });
      }),
    over: (c) => <BigX k={c.lt} />,
    labels: (c) => [L("wrong.", c.start + 0.1, 90, 170, { size: 110 })],
  },
  {
    at: "In almost every",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.3, 3], 11, 0, 5, 40), orbit([0, 1.3, 3], 10, 0, 5, 40)],
    actors: (c) => [
      horse(HORSES.white, -3.6, 3.4, { frame: T(c), rider: { l: commander, a: { mood: "smug", mouth: "smirk", rProp: "bow", rArm: A([20, 30]) } } }),
      ...[0, 1, 2, 3, 4].map((i) => toon(enemy(i), 0.4 + i * 1.15, 3.0 + (i % 2) * 0.6, { mood: "angry", mouth: "grit", rProp: "spear", rArm: A([12, 40]), look: [-0.8, 0] }, { frame: T(c), seed: 420 + i, flip: true })),
    ],
    labels: (c) => [L("outnumbered", cue("outnumbered", c.start - 1), 90, 170, { size: 76 }), L("1 : 5", cue("five to one", c.start - 1), 1360, 170, { size: 100 })],
  },
  // "They didn't win with size. They won because they built the first modern, mobile, merit-based war machine in human history."
  {
    at: "They didn't win",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-4 + c.lt * 4, 2.2, 13], target: [-4 + c.lt * 4, 1.3, 2], fov: 42 }),
    actors: (c) => {
      const x = -6 + c.lt * 4.2;
      return Array.from({ length: 6 }).map((_, i) =>
        horse([HORSES.white, HORSES.dun, HORSES.bay][i % 3], x + (i % 3) * 2.8, 2.6 + Math.floor(i / 3) * 1.8, { gait: "gallop", phase: c.t * 11 + i, frame: T(c), rider: { l: clanRider(i % 5, i), a: { mood: "angry", mouth: "shout", rProp: i % 2 ? "bow" : "spear", rArm: A([60, 30]) } } }),
      );
    },
    labels: (c) => [
      L("modern", cue("modern", c.start - 1), 120, 170, { size: 70 }),
      L("mobile", cue("mobile", c.start - 1), 120, 270, { size: 70 }),
      L("merit-based", cue("merit-based", c.start - 1), 120, 370, { size: 70 }),
      L("war machine", cue("war machine", c.start - 1), 120, 980, { size: 76 }),
    ],
  },
  // "Start with the horses. Mongol children were tied into saddles at age three."
  {
    at: "Start with the horses",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.2, 2], 14, 15, 6, 40), orbit([0, 1.2, 2], 12.5, 10, 6, 40)],
    actors: (c) => [0, 1, 2, 3, 4, 5].map((i) => horse([HORSES.dun, HORSES.bay, HORSES.white, HORSES.grey, HORSES.black, HORSES.dun][i], -5 + i * 2, 1 + (i % 2) * 1.8, { gait: "walk", phase: c.t * 6 + i, frame: T(c), flip: i % 3 === 0, headDown: i % 2 ? 25 : 0 })),
    labels: (c) => [L("the horses", c.start + 0.2, 90, 170, { size: 84 })],
  },
  {
    at: "Mongol children were",
    set: camp,
    sky: "day",
    range: "steppe",
    cam: [orbit([4.5, 1.0, 5.6], 5.2, 15, 5, 38), orbit([4.5, 1.0, 5.6], 4.6, 10, 5, 38)],
    actors: (c) => [horse(HORSES.grey, 4.5, 5.6, { frame: T(c), scale: 0.75, rider: { l: kid, a: { mood: "happy", mouth: "grin", tied: true, look: [0.4, -0.2] } } }), toon(herder(2, { hairStyle: "long", hat: "wrap", hatColor: "#2fa4b5", moustache: undefined, beard: undefined, cheeks: true }), 2.6, 5.8, { mood: "happy", mouth: "smile", lArm: A([60, 30]), look: [0.8, 0] }, { frame: T(c), seed: 430 })],
    labels: (c) => [L("age 3", cue("age three", c.start - 1), 1260, 170, { size: 100 }), L("tied into the saddle", cue("tied into", c.start - 1), 1260, 300, { size: 58 })],
  },
  // "By the time a Mongol boy hit puberty, he wasn't riding a horse— he was fused to it."
  {
    at: "By the time",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-2 + c.lt * 6, 1.6, 8], target: [-2 + c.lt * 6, 1.4, 2], fov: 38 }),
    actors: (c) => [horse(HORSES.bay, -2 + c.lt * 6, 2.4, { gait: "gallop", phase: c.t * 12, frame: T(c), rider: { l: { ...CAST.temujinTeen, coat: "#2f5fa8" }, a: { mood: "happy", mouth: "grin", lArm: A([150, 20]), rProp: "bow", rArm: A([60, 30]) } } })],
    labels: (c) => [L("fused to it", cue("fused", c.start - 1), 90, 170, { size: 84 })],
  },
  // "And unlike European knights who rode one massive, slow warhorse that needed tons of grain hauled in wagons,"
  {
    at: "And unlike European",
    set: () => (
      <group>
        <Steppe camp={false} />
        <OxCart p={[4.4, 0, 2.4]} face={0} />
        <OxCart p={[8.2, 0, 1.6]} face={0} />
      </group>
    ),
    sky: "day",
    range: "hills",
    cam: [orbit([2.4, 1.6, 3], 11, 0, 5, 40), orbit([2.4, 1.6, 3], 10, 0, 5, 40)],
    actors: (c) => [horse({ coat: "#5b4636", mane: "#2a1c14", socks: "#f4efe3", saddle: "#c8302c", cloth: "#f4efe3" }, -1.0 + c.lt * 0.3, 3.4, { gait: "walk", phase: c.t * 3, frame: T(c), scale: 1.3, rider: { l: knight, a: { mood: "smug", mouth: "flat", rProp: "spear", rArm: A([12, 40]) } } })],
    labels: (c) => [L("european knight", c.start + 0.2, 1160, 170, { size: 70 }), L("1 big, slow warhorse", cue("massive slow", c.start - 1), 1160, 280, { size: 56 }), L("tons of grain", cue("tons of grain", c.start - 1), 1160, 380, { size: 58 })],
  },
  // "every Mongol soldier brought a string of three to five tough, compact steppe ponies."
  {
    at: "every Mongol soldier",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-1 + c.lt * 2, 1.9, 11], target: [-1 + c.lt * 2, 1.2, 2], fov: 40 }),
    actors: (c) => {
      const x = -1 + c.lt * 2.2;
      return [
        horse(HORSES.white, x + 2.6, 3, { gait: "walk", phase: c.t * 7, frame: T(c), rider: { l: commander, a: { mood: "happy", mouth: "smile", rArm: A([30, 40]) } } }),
        ...[0, 1, 2, 3].map((i) => horse([HORSES.dun, HORSES.bay, HORSES.grey, HORSES.black][i], x - 0.2 - i * 2.4, 3 + (i % 2) * 0.9, { gait: "walk", phase: c.t * 7 + i + 1, frame: T(c), scale: 0.9 })),
      ];
    },
    labels: (c) => [L("3–5 ponies per soldier", cue("three to five", c.start - 1), 90, 170, { size: 68 })],
  },
  // "When one horse got winded, the rider literally vaulted onto a fresh one at a gallop without breaking stride."
  {
    at: "When one horse",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [c.lt * 7, 1.9, 10.5], target: [c.lt * 7, 1.6, 2], fov: 42 }),
    actors: (c) => {
      const x = c.lt * 7;
      const jumpAt = cue("vaulted onto", c.start - 1) - c.start;
      const j = clamp01((c.lt - jumpAt) / 0.6);
      const rider: Look = commander;
      const out = [
        horse(HORSES.dun, x - 0.4, 2.0, { gait: "gallop", phase: c.t * 12, frame: T(c), rider: j <= 0 ? { l: rider, a: { mood: "worried", mouth: "flat", sweat: true } } : undefined }),
        horse(HORSES.white, x + 0.4, 3.1, { gait: "gallop", phase: c.t * 12 + 2, frame: T(c), rider: j >= 1 ? { l: rider, a: { mood: "happy", mouth: "grin", lArm: A([140, 20]) } } : undefined }),
      ];
      if (j > 0 && j < 1) out.push(toon(rider, x - 0.4 + j * 0.8, 2.0 + j * 1.1, { mood: "surprised", mouth: "o", lArm: A([150, 20]), rArm: A([150, 20]) }, { y: 1.15 + Math.sin(j * Math.PI) * 0.35, frame: T(c), seed: 401 }));
      return out;
    },
    labels: (c) => [L("winded", cue("winded", c.start - 1), 90, 170, { size: 70 }), L("vault onto a fresh horse", cue("vaulted", c.start - 1), 90, 280, { size: 58 })],
  },
  // "While European or Chinese armies crawled along at fifteen kilometers a day tethered to slow supply trains,"
  {
    at: "While European",
    set: () => (
      <group>
        <Steppe camp={false} />
        <OxCart p={[-2.0, 0, 2.4]} face={0} />
        <OxCart p={[2.2, 0, 2.4]} face={0} />
      </group>
    ),
    sky: "day",
    range: "hills",
    cam: (c) => ({ pos: [0.2 + c.lt * 0.25, 2.2, 12.5], target: [0.2 + c.lt * 0.25, 1.1, 2], fov: 42 }),
    actors: (c) => [
      ...[0, 1, 2].map((i) => toon(enemy(i), -3.7 + i * 0.9 + c.lt * 0.25, 4.0 + (i % 2) * 0.4, { walk: c.t * 3 + i, mood: "sad", mouth: "frown", rProp: "spear", rArm: A([12, 40]), sweat: true }, { frame: T(c), seed: 440 + i })),
      ...[0, 1].map((i) => toon(knight, 3.0 + i * 1.0 + c.lt * 0.25, 4.0 + (i % 2) * 0.4, { walk: c.t * 3 + i, mood: "worried", mouth: "flat", rProp: "spear", rArm: A([12, 40]) }, { frame: T(c), seed: 445 + i })),
    ],
    over: (c) => <Speed a="15 km/day" b="" ka={c.lt} kb={0} />,
    labels: (c) => [L("slow supply trains", cue("supply trains", c.start - 1), 1220, 170, { size: 58 })],
  },
  // "a Mongol army could cover a hundred kilometers a day— and their horses ate grass straight off the ground."
  {
    at: "a Mongol army could",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-4 + c.lt * 7, 2.2, 13], target: [-4 + c.lt * 7, 1.3, 2], fov: 42 }),
    actors: (c) => {
      const x = -6 + c.lt * 7.4;
      return Array.from({ length: 6 }).map((_, i) => horse([HORSES.white, HORSES.dun, HORSES.bay][i % 3], x + (i % 3) * 2.6, 2.4 + Math.floor(i / 3) * 1.8, { gait: "gallop", phase: c.t * 13 + i, frame: T(c), rider: { l: clanRider(i % 5, i + 3), a: { mood: "happy", mouth: "grin" } } }));
    },
    over: (c) => <Speed a="15 km/day" b="100 km/day" ka={1} kb={c.lt - 0.2} />,
  },
  {
    at: "and their horses ate",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.0, 3], 7, 15, 5, 38), orbit([0, 1.0, 3], 6.3, 10, 5, 38)],
    actors: (c) => [0, 1, 2].map((i) => horse([HORSES.dun, HORSES.white, HORSES.bay][i], -2.4 + i * 2.4, 3 + (i % 2) * 0.8, { frame: T(c), flip: i === 1, headDown: 34 })),
    labels: (c) => [L("grass = fuel", c.start + 0.3, 90, 170, { size: 76 })],
  },
  // "And the riders? They carried dried meat, hardened milk curds, and fermented mare's milk."
  {
    at: "And the riders",
    set: openSteppe,
    sky: "day",
    range: "steppe",
    cam: [orbit([1.6, 1.6, 3], 7, -10, 4, 38), orbit([1.6, 1.6, 3], 6.4, -6, 4, 38)],
    actors: (c) => [horse(HORSES.white, 2.4, 3, { frame: T(c), rider: { l: commander, a: { mood: "happy", mouth: "smile", rArm: A([60, 90]) } } })],
    over: (c) => (
      <g>
        <Ration kind="meat" x={260} y={330} k={c.t - cue("dried meat", c.start - 1)} />
        <Ration kind="curd" x={260} y={600} k={c.t - cue("milk curds", c.start - 1)} />
        <Ration kind="milk" x={260} y={870} k={c.t - cue("fermented", c.start - 1)} />
      </g>
    ),
    labels: (c) => [L("dried meat", cue("dried meat", c.start - 1), 400, 350, { size: 54 }), L("milk curds", cue("milk curds", c.start - 1), 400, 620, { size: 54 }), L("fermented mare's milk", cue("fermented", c.start - 1), 400, 890, { size: 54 })],
  },
  // "If rations ran out during a forced march, a warrior simply nicked a tiny vein in his horse's neck, drank a few sips ..."
  {
    at: "If rations ran out",
    set: openSteppe,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0.4, 1.4, 3], 4.6, -10, 3, 36), orbit([0.4, 1.4, 3], 4.2, -6, 3, 36)],
    actors: (c) => {
      const sip = c.t > cue("drank a few", c.start - 1);
      return [
        horse(HORSES.dun, 1.2, 3, { frame: T(c), flip: true }),
        toon(commander, -0.5, 3.4, { mood: sip ? "happy" : "neutral", mouth: sip ? "smile" : "flat", rProp: "cup", rArm: A(sip ? [70, 120] : [60, 40]), look: [0.8, -0.2] }, { frame: T(c), seed: 401 }),
      ];
    },
    labels: (c) => [L("rations ran out", c.start + 0.2, 90, 170, { size: 66 }), L("a few sips of horse blood", cue("drank a few", c.start - 1), 90, 980, { size: 60 }), L("plug with mud", cue("plugged the vein", c.start - 1), 1300, 170, { size: 58 })],
  },
  {
    at: "and kept riding",
    set: openSteppe,
    sky: "dusk",
    range: "steppe",
    cam: (c) => ({ pos: [-2 + c.lt * 5, 1.7, 8.5], target: [-2 + c.lt * 5, 1.4, 2], fov: 38 }),
    actors: (c) => [horse(HORSES.dun, -2 + c.lt * 5, 2.4, { gait: "gallop", phase: c.t * 12, frame: T(c), rider: { l: commander, a: { mood: "happy", mouth: "grin" } } })],
  },
  ...wagonSkit(),
];

export const PART6_END = cue("Now add the weapon") - 0.3;
export const P6_MUSIC: [number, number, string][] = [
  [cue("Most conquerors would") - 1, cue("Alright I give up"), "war"],
  [cue("Alright I give up"), cue("Now add the weapon") - 1, "court"],
];
export const P6_SFX: [number, string, number, number?][] = [
  [cue("Before we watch"), "whoosh-soft-synth2.mp3", 0.14],
  [cue("People assume"), "gallop-synth2.mp3", 0.16, 4],
  [cue("Wrong") + 0.1, "pop-synth.mp3", 0.2],
  [cue("They didn't win"), "gallop-synth.mp3", 0.16, 4],
  [cue("By the time"), "gallop-synth1.mp3", 0.14, 3],
  [cue("vaulted onto"), "whoosh-soft-synth.mp3", 0.16],
  [cue("a Mongol army could"), "gallop-synth2.mp3", 0.16, 4],
  [cue("and kept riding"), "gallop-synth.mp3", 0.14, 3],
];
