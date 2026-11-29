// 06 Mongol Empire — PART 3 ("When Temujin was about thirteen" → "As a young man"): Begter, the capture and the cangue,
// the river escape, Sorqan Shira and the wool cart (skit 1), loyalty over blood.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Actor, LABEL_FONT, LabelSpec, Snowfall, orbit } from "../../kit3d/stage";
import { Toon } from "../../kit3d/toon";
import { HORSES } from "../../kit3d/horse";
import { ShotDef, Vo, animal, corpse, fire, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { CAST, herder, sibling } from "./cast";
import { Forest, Moon, RiverValley, RIVER_Z, Steppe, STEPPE_FIRE, WoolCart } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

// Only the head above the water line (Temujin hiding in the river)
const submerged = (l: Look, x: number, z: number, frame: number, look: [number, number] = [0, 0]): Actor => ({
  at: [x, 0.03, z],
  draw: (p) => {
    const s = (p.ppm * 1.75) / 290;
    const id = `sub${Math.round(x * 10)}${Math.round(z * 10)}`;
    return (
      <g transform={`translate(${p.x} ${p.y}) scale(${s})`}>
        <clipPath id={id}>
          <rect x={-300} y={-500} width={600} height={500} />
        </clipPath>
        <g clipPath={`url(#${id})`}>
          <g transform="translate(0 196)">
            <Toon l={l} a={{ mood: "scared", mouth: "flat", look }} frame={frame} seed={80} />
          </g>
        </g>
        {[0, 1].map((i) => (
          <ellipse key={i} cx={0} cy={0} rx={70 + i * 30 + Math.sin(frame / 8 + i) * 6} ry={10 + i * 4} fill="none" stroke="#d8eefb" strokeWidth={4} opacity={0.7 - i * 0.3} />
        ))}
      </g>
    );
  },
});

const Stars: React.FC<{ x: number; y: number; t: number; r?: number }> = ({ x, y, t, r = 50 }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const a = t * 4 + (i * Math.PI * 2) / 3;
      return <path key={i} d="M 0 -14 L 4 -4 L 14 -4 L 6 2 L 9 13 L 0 7 L -9 13 L -6 2 L -14 -4 L -4 -4 Z" fill="#f2c14e" transform={`translate(${x + Math.cos(a) * r} ${y + Math.sin(a) * r * 0.35})`} />;
    })}
  </g>
);

const Motto: React.FC<{ k: number }> = ({ k }) => (
  <g>
    <rect x={0} y={380} width={1920} height={320} fill="#1f1a17" opacity={0.45 * clamp01(k * 3)} />
    <text x={960} y={520} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={86} fill="#ffffff" opacity={clamp01(k * 3)}>
      bloodlines mean nothing.
    </text>
    <text x={960} y={630} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={86} fill="#f2c14e" opacity={clamp01(k * 3 - 0.6)}>
      loyalty means everything.
    </text>
  </g>
);

const river = () => <RiverValley />;
const nightRiverLights = (c: { t: number }) => (
  <>
    <pointLight position={[-3, 2, 1.2]} color="#ffa64a" intensity={10 + Math.sin(c.t * 11) * 1.5} distance={10} />
    <pointLight position={[3, 2, 1.0]} color="#ffa64a" intensity={10 + Math.sin(c.t * 13) * 1.5} distance={10} />
  </>
);
const festLights = () => <pointLight position={[0, 1.2, 1.5]} color="#ff9a3c" intensity={16} distance={10} />;
const fest = () => (
  <group>
    <Steppe banners="#7a3f9a" />
    <Moon p={[14, 22, -90]} r={5} />
  </group>
);

export const SHOTS_P3: ShotDef[] = [
  // "When Temujin was about thirteen, his older half-brother Begter stole a fish and a lark ..."
  {
    at: "When Temujin was about",
    set: river,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 0.9, 0.6], 7, 10, 5, 38), orbit([0, 0.9, 0.6], 6.2, 6, 5, 38)],
    actors: (c) => {
      const grab = c.t > cue("stole a fish") + 0.3;
      return [
        toon(CAST.temujinTeen, -1.4, 0.6, { mood: grab ? "angry" : "happy", mouth: grab ? "grit" : "grin", lProp: grab ? null : "fish", lArm: A([60, 80]), look: [0.8, 0] }, { h: 1.3, frame: c.frame, seed: 80 }),
        toon(sibling(2), -0.2, 1.0, { mood: grab ? "sad" : "happy", mouth: grab ? "frown" : "smile", look: [0.8, 0] }, { h: 1.1, frame: c.frame, seed: 92 }),
        toon(CAST.begter, 1.4, 0.5, { mood: "smug", mouth: "smirk", rProp: grab ? "fish" : null, rArm: A([grab ? 120 : 20, 30]), look: [-0.8, 0] }, { h: 1.45, frame: c.frame, seed: 100, flip: true }),
      ];
    },
    labels: () => [L("begter (half-brother)", cue("half-brother Begter"), 1160, 220, { to: [1.4, 1.6, 0.5], from: [1300, 250], size: 60 }), L("13", cue("about thirteen"), 90, 170, { size: 110 })],
  },
  {
    at: "On the steppe stealing",
    set: river,
    sky: "day",
    range: "hills",
    blur: 4,
    cam: [orbit([1.4, 1.3, 0.5], 3.0, -8, 3, 34), orbit([1.4, 1.3, 0.5], 2.6, -5, 3, 34)],
    actors: (c) => [toon(CAST.begter, 1.4, 0.5, { mood: "smug", mouth: "grin", rProp: "fish", rArm: A([100, 60]), look: [-0.4, 0] }, { h: 1.45, frame: c.frame, seed: 100, flip: true })],
    labels: () => [L("a death sentence", cue("death sentence") , 90, 200, { size: 76 }), L("next in line to rule", cue("stood to inherit"), 90, 300, { size: 62 })],
  },
  // "Temujin didn't argue. He and his younger brother Qasar grabbed their bows ..."
  {
    at: "Temujin didn't argue",
    set: river,
    sky: "dusk",
    range: "hills",
    cam: (c) => ({ pos: [-3 + c.lt * 0.8, 1.2, 7], target: [-1 + c.lt * 0.8, 0.9, 0], fov: 40 }),
    actors: (c) => [
      toon(CAST.temujinTeen, -2 + c.lt * 0.7, 1.4, { walk: c.t * 4, mood: "angry", mouth: "grit", rProp: "bow", rArm: A([30, 40]), look: [0.8, 0] }, { h: 1.3, frame: c.frame, seed: 80 }),
      toon(sibling(2), -3.4 + c.lt * 0.7, 2.0, { walk: c.t * 4 + 1, mood: "angry", mouth: "flat", rProp: "bow", rArm: A([30, 40]), look: [0.8, 0] }, { h: 1.15, frame: c.frame, seed: 92 }),
    ],
    labels: (c) => [L("qasar", cue("brother Qasar"), 330, 300, { to: [-3.4 + c.lt * 0.7, 1.25, 2.0], from: [400, 330], size: 64 })],
  },
  {
    at: "and shot him dead",
    set: river,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0.4, 0.4, 0.8], 5, 20, 12, 38), orbit([0.4, 0.4, 0.8], 4.4, 15, 12, 38)],
    actors: (c) => [corpse(CAST.begter, 0.1, 0.8, { frame: c.frame, seed: 100, arrows: 2, pool: true })],
  },
  {
    at: "When Hoelun found out",
    set: river,
    sky: "dusk",
    range: "hills",
    cam: [orbit([0, 1.0, 1.6], 6.5, 0, 4, 38), orbit([0, 1.0, 1.6], 5.8, 0, 4, 38)],
    actors: (c) => [
      toon(CAST.hoelun, -1.2, 1.4, { mood: "angry", mouth: "shout", lArm: A([110, 40]), rArm: A([60, 90]), look: [0.8, 0] }, { frame: c.frame, seed: 40 }),
      toon(CAST.temujinTeen, 0.6, 1.8, { mood: "sad", mouth: "flat", rProp: "bow", rArm: A([12, 30]), look: [-0.6, 0.3] }, { h: 1.3, frame: c.frame, seed: 80, flip: true }),
      toon(sibling(2), 1.6, 2.0, { mood: "sad", mouth: "frown", rProp: "bow", rArm: A([12, 30]), look: [-0.6, 0.3] }, { h: 1.15, frame: c.frame, seed: 92, flip: true }),
    ],
    labels: () => [L("“like wild beasts”", cue("wild beasts"), 1180, 220, { size: 70 })],
  },
  {
    at: "She was terrified",
    set: river,
    sky: "dusk",
    range: "hills",
    blur: 5,
    cam: [orbit([-1.2, 1.4, 1.4], 2.4, 5, 2, 34), orbit([-1.2, 1.4, 1.4], 2.1, 3, 2, 34)],
    actors: (c) => [toon(CAST.hoelun, -1.2, 1.4, { mood: "scared", mouth: "o", look: [0.5, 0], sweat: true }, { frame: c.frame, seed: 40 })],
  },
  // "A few years later, the tribe that had abandoned them — the Tayichi'ud — heard that Yesugei's boys hadn't died ..."
  {
    at: "She wasn't the only",
    set: () => <Steppe banners="#7a3f9a" />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.3, 3], 12, -15, 6, 40), orbit([0, 1.3, 3], 10.5, -10, 6, 40)],
    actors: (c) => [0, 1, 2, 3].map((i) => horse([HORSES.black, HORSES.bay, HORSES.grey, HORSES.dun][i], -4 + i * 2.6, 3 + (i % 2) * 1.2, { frame: c.frame, flip: i > 1, rider: { l: CAST.tayichiud, a: { mood: "angry", mouth: "flat", rProp: i % 2 ? "spear" : "bow", rArm: A([20, 40]) } } })),
    labels: () => [L("the tayichi'ud", cue("abandoned them") + 0.4, 90, 170, { size: 80 }), L("a few years later", cue("A few years"), 90, 270, { size: 56 })],
  },
  {
    at: "Worse Temujin",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.3, 2], 5.5, 0, 0, 36), orbit([0, 1.4, 2], 4.8, 0, -2, 36)],
    actors: (c) => [toon(CAST.temujinYoung, 0, 2, { mood: "angry", mouth: "flat", rProp: "bow", rArm: A([20, 30]), look: [0.4, -0.2] }, { h: 1.8, frame: c.frame, seed: 81 })],
    labels: () => [L("tall", cue("growing tall"), 1280, 260, { size: 70 }), L("sharp", cue("sharp and") , 1280, 350, { size: 70 }), L("dangerous", cue("dangerous"), 1280, 440, { size: 70 })],
  },
  {
    at: "They raided the family's",
    set: () => <Forest />,
    sky: "day",
    range: "alpine",
    cam: (c) => ({ pos: [0, 2.0, 7.2 - c.lt * 2.5], target: [0, 1.2, -4 - c.lt * 2.5], fov: 52 }),
    actors: (c) => {
      const z = 1 - c.lt * 2.6;
      return [
        toon(CAST.temujinYoung, 0.2, z - 3.5, { walk: c.t * 12, mood: "scared", mouth: "o", look: [0, -0.4] }, { h: 1.8, frame: c.frame, seed: 81 }),
        horse(HORSES.black, -0.8, z, { gait: "gallop", phase: c.t * 10, frame: c.frame, rider: { l: CAST.tayichiud, a: { mood: "angry", mouth: "shout", rProp: "spear", rArm: A([60, 40]) } } }),
        horse(HORSES.bay, 1.0, z + 1.8, { gait: "gallop", phase: c.t * 10 + 1, frame: c.frame, flip: true, rider: { l: CAST.tayichiud, a: { mood: "angry", mouth: "grit", rProp: "bow", rArm: A([80, 10]) } } }),
      ];
    },
  },
  {
    at: "and dragged him back",
    set: () => <Steppe banners="#7a3f9a" />,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-3 + c.lt * 1, 1.8, 11], target: [-1 + c.lt * 1, 1.1, 2], fov: 40 }),
    actors: (c) => [
      horse(HORSES.black, 1 + c.lt * 1.1, 3, { gait: "walk", phase: c.t * 6, frame: c.frame, rider: { l: CAST.tayichiud, a: { mood: "smug", mouth: "smirk", rProp: "spear", rArm: A([20, 40]) } } }),
      toon(CAST.temujinYoung, -1.6 + c.lt * 1.1, 3.4, { walk: c.t * 6, tied: true, mood: "angry", mouth: "grit", lArm: A([4, 0]), rArm: A([4, 0]), look: [0.8, 0] }, { h: 1.8, frame: c.frame, seed: 81 }),
    ],
    labels: () => [L("in chains", cue("in chains"), 90, 170, { size: 80 })],
  },
  // "They locked his neck and wrists into a cangue ..."
  {
    at: "They locked his neck",
    set: () => <Steppe banners="#7a3f9a" />,
    sky: "day",
    range: "steppe",
    blur: 3,
    cam: [orbit([0, 1.4, 3], 4.2, 0, 2, 36), orbit([0, 1.4, 3], 3.7, 0, 2, 36)],
    actors: (c) => [toon(CAST.temujinYoung, 0, 3, { cangue: true, mood: "angry", mouth: "grit", look: [0.2, 0] }, { h: 1.8, frame: c.frame, seed: 81 })],
    labels: () => [L("a cangue", cue("into a cangue"), 90, 200, { size: 90 }), L("can't run · can't fight · can't eat", cue("couldn't run"), 90, 940, { size: 56 })],
  },
  {
    at: "They paraded him",
    set: () => <Steppe banners="#7a3f9a" />,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-4 + c.lt * 0.9, 1.8, 12], target: [-2 + c.lt * 0.9, 1.1, 2], fov: 40 }),
    actors: (c) => [
      toon(CAST.temujinYoung, -2 + c.lt * 0.9, 3.5, { cangue: true, walk: c.t * 5, mood: "sad", mouth: "frown" }, { h: 1.8, frame: c.frame, seed: 81 }),
      toon(CAST.tayichiud, -0.4 + c.lt * 0.9, 3.2, { walk: c.t * 5, mood: "smug", mouth: "grin", rProp: "spear", rArm: A([12, 40]) }, { frame: c.frame, seed: 101 }),
      ...[0, 1, 2].map((i) => toon(herder(i + 3), 1.5 + i * 1.6, 1.5 + (i % 2) * 0.6, { mood: "happy", mouth: "grin", lArm: A([140, 30]), tilt: Math.sin(c.t * 9 + i) * 5, look: [-0.6, 0] }, { frame: c.frame, seed: 102 + i, flip: true })),
    ],
    labels: () => [L("a trophy", cue("humiliated trophy"), 1280, 200, { size: 80 })],
  },
  // "Until one night during a full-moon festival, when the camp got drunk ..."
  {
    at: "Until one night",
    set: fest,
    sky: "night",
    range: "steppe",
    fog: [20, 140],
    cam: [orbit([0, 2, 0], 16, 10, 8, 40), orbit([0, 2, 0], 14, 6, 7, 40)],
    lights: festLights,
    actors: (c) => [
      fire(STEPPE_FIRE, c.t, 1.3),
      smoke([0, 1, 1.5], c.t, 0, 1),
      ...[0, 1, 2, 3, 4].map((i) => toon(i % 2 ? CAST.tayichiud : herder(i), -3.5 + i * 1.8, 3.4 + (i % 2) * 0.8, { mood: "happy", mouth: i % 2 ? "grin" : "open", rProp: "cup", rArm: A([130 + Math.sin(c.t * 6 + i) * 20, 30]), tilt: Math.sin(c.t * 5 + i) * 9 }, { frame: c.frame, seed: 110 + i })),
    ],
    labels: () => [L("full-moon festival", cue("full-moon") , 90, 170, { size: 76 })],
  },
  {
    at: "and left a single",
    set: fest,
    sky: "night",
    range: "steppe",
    fog: [20, 140],
    cam: [orbit([5, 1.3, 4], 6, -20, 4, 38), orbit([5, 1.3, 4], 5.2, -15, 4, 38)],
    lights: festLights,
    actors: (c) => [
      toon(CAST.temujinYoung, 4.0, 4, { cangue: true, mood: "sly", mouth: "flat", look: [0.6, 0] }, { h: 1.8, frame: c.frame, seed: 81 }),
      toon(CAST.teenGuard, 6.0, 4.2, { mood: "neutral", mouth: "flat", rProp: "spear", rArm: A([12, 40]), look: [-0.4, -0.6], blink: Math.sin(c.t * 3) > 0.6 ? 0.6 : 0 }, { h: 1.6, frame: c.frame, seed: 115, flip: true }),
    ],
    labels: () => [L("one teenage guard", cue("teenage guard"), 1200, 200, { size: 64 })],
  },
  // "Temujin waited until the boy looked away, swung the heavy wooden board straight into his skull ..."
  {
    at: "Temujin waited",
    set: fest,
    sky: "night",
    range: "steppe",
    fog: [20, 140],
    cam: [orbit([5, 1.3, 4], 5, -10, 4, 38), orbit([5, 1.3, 4], 4.6, -8, 4, 38)],
    lights: festLights,
    actors: (c) => {
      const hit = c.t > cue("swung the heavy") + 0.4;
      return hit
        ? [toon(CAST.temujinYoung, 4.6, 4, { cangue: true, mood: "angry", mouth: "grit", tilt: 10, look: [0.6, 0.4] }, { h: 1.8, frame: c.frame, seed: 81 }), corpse(CAST.teenGuard, 6.5, 3.0, { frame: c.frame, seed: 115, k: -1 })]
        : [
            toon(CAST.temujinYoung, 4.2, 4, { cangue: true, mood: "sly", mouth: "flat", look: [0.8, 0] }, { h: 1.8, frame: c.frame, seed: 81 }),
            toon(CAST.teenGuard, 5.8, 4.2, { mood: "neutral", mouth: "flat", rProp: "spear", rArm: A([12, 40]), look: [0.9, -0.3] }, { h: 1.6, frame: c.frame, seed: 115, flip: true }),
          ];
    },
    over: (c, project) => {
      if (c.t < cue("swung the heavy") + 0.4) return null;
      const p = project([6.4 + 0.75, 0.45, 4.4]);
      return <Stars x={p.x} y={p.y - 30} t={c.t} r={p.ppm * 0.35} />;
    },
  },
  {
    at: "and bolted into",
    set: river,
    sky: "night",
    range: "hills",
    fog: [15, 110],
    cam: (c) => ({ pos: [-2 + c.lt * 1.4, 1.8, 9], target: [-1 + c.lt * 1.4, 0.8, 0], fov: 40 }),
    actors: (c) => [toon(CAST.temujinYoung, -1.5 + c.lt * 2.2, 1.0 - c.lt * 0.5, { cangue: true, walk: c.t * 12, mood: "scared", mouth: "o" }, { h: 1.8, frame: c.frame, seed: 81 })],
  },
  {
    at: "He submerged",
    set: river,
    sky: "night",
    range: "hills",
    fog: [15, 110],
    cam: [orbit([0, 0.5, RIVER_Z + 0.6], 4.5, 0, 6, 36), orbit([0, 0.5, RIVER_Z + 0.6], 3.8, 0, 6, 36)],
    actors: (c) => [submerged(CAST.temujinYoung, 0, RIVER_Z + 0.6, c.frame)],
    labels: () => [L("only his nose and mouth", cue("nose and mouth"), 90, 200, { size: 66 })],
  },
  // "Search parties combed the banks with torches. One man ... spotted Temujin's eyes gleaming in the water."
  {
    at: "Search parties",
    set: river,
    sky: "night",
    range: "hills",
    fog: [15, 110],
    cam: [orbit([0, 1.2, 0], 10, 15, 8, 40), orbit([0, 1.2, 0], 9, 10, 8, 40)],
    lights: nightRiverLights,
    actors: (c) => [
      ...[-3, 3, 6].map((x, i) => toon(CAST.tayichiud, x + Math.sin(c.t + i) * 0.4, 1.2 + (i % 2) * 0.5, { walk: c.t * 4 + i, mood: "angry", mouth: "flat", rProp: "torch", rArm: A([60, 50]), glow: Math.sin(c.t * 9 + i), look: [0, 0.6] }, { frame: c.frame, seed: 120 + i, flip: i === 1 })),
      submerged(CAST.temujinYoung, -0.6, RIVER_Z + 0.4, c.frame, [0, -0.4]),
    ],
  },
  {
    at: "One man",
    set: river,
    sky: "night",
    range: "hills",
    fog: [15, 110],
    cam: [orbit([0.8, 1.2, -0.2], 5.5, -12, 6, 38), orbit([0.8, 1.2, -0.2], 4.8, -8, 6, 38)],
    lights: nightRiverLights,
    actors: (c) => [
      toon(CAST.sorqan, 1.6, 0.4, { mood: "surprised", mouth: "o", rProp: "torch", rArm: A([60, 50]), look: [-0.6, 0.6] }, { frame: c.frame, seed: 125, flip: true }),
      submerged(CAST.temujinYoung, -0.6, RIVER_Z + 0.4, c.frame, [0.6, -0.4]),
    ],
    labels: () => [L("sorqan shira", cue("named Sorqan"), 1220, 230, { to: [1.6, 2.1, 0.4], from: [1300, 260], size: 68 })],
  },
  {
    at: "Instead of shouting",
    set: river,
    sky: "night",
    range: "hills",
    fog: [15, 110],
    blur: 4,
    cam: [orbit([1.6, 1.6, 0.4], 2.4, -8, 2, 34), orbit([1.6, 1.6, 0.4], 2.2, -6, 2, 34)],
    lights: nightRiverLights,
    actors: (c) => [toon(CAST.sorqan, 1.6, 0.4, { mood: "worried", mouth: "o", lArm: A([40, 150]), rProp: "torch", rArm: A([40, 60]), look: [-0.7, 0.4] }, { frame: c.frame, seed: 125, flip: true })],
    labels: () => [L("“stay still”", cue("whispered to") + 0.2, 1240, 220, { size: 70 })],
  },
  {
    at: "smashed the wooden",
    set: river,
    sky: "night",
    range: "hills",
    fog: [15, 110],
    cam: [orbit([0.2, 1.2, 0.8], 5, 10, 4, 38), orbit([0.2, 1.2, 0.8], 4.4, 6, 4, 38)],
    lights: nightRiverLights,
    actors: (c) => {
      const free = c.lt > 0.7;
      return [
        toon(CAST.sorqan, 1.4, 0.8, { mood: "angry", mouth: "grit", lArm: A([free ? 40 : 140, 30]), rArm: A([free ? 40 : 140, 30]), look: [-0.6, 0] }, { frame: c.frame, seed: 125, flip: true }),
        toon(CAST.temujinYoung, -0.6, 0.8, { cangue: !free, mood: free ? "happy" : "worried", mouth: free ? "grin" : "flat", look: [0.6, 0] }, { h: 1.8, frame: c.frame, seed: 81 }),
      ];
    },
  },
  {
    at: "and buried Temujin",
    set: () => (
      <group>
        <Steppe banners="#7a3f9a" />
        <WoolCart p={[2, 0, 2]} />
      </group>
    ),
    sky: "night",
    range: "steppe",
    fog: [20, 140],
    cam: [orbit([2, 1.4, 2], 7, 15, 6, 38), orbit([2, 1.4, 2], 6, 10, 6, 38)],
    lights: festLights,
    actors: (c) => [toon(CAST.sorqan, -0.4, 2.8, { mood: "sly", mouth: "smirk", lArm: A([60, 40]), look: [0.8, 0] }, { frame: c.frame, seed: 125 })],
    labels: () => [L("raw sheep's wool", cue("raw sheep's") , 1220, 220, { to: [2, 2.4, 2], from: [1300, 250], size: 64 })],
  },
  // SKIT 1: THE WOOL CART
  ...woolSkit(),
  // "Temujin survived. And he walked away from that river with the core philosophy ..."
  {
    at: "Temujin survived",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "steppe",
    cam: (c) => ({ pos: [-4 + c.lt * 1.5, 1.8, 11], target: [-2 + c.lt * 1.5, 1.2, 0], fov: 40 }),
    actors: (c) => [horse(HORSES.white, -3 + c.lt * 1.6, 2.6, { gait: "walk", phase: c.t * 6, frame: c.frame, rider: { l: CAST.temujinYoung, a: { mood: "smug", mouth: "smile" } } })],
  },
  {
    at: "bloodlines mean",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "steppe",
    blur: 6,
    cam: [{ pos: [0, 2, 12], target: [0, 1.4, 0], fov: 40 }, { pos: [0, 2, 11], target: [0, 1.4, 0], fov: 40 }],
    over: (c) => <Motto k={c.lt} />,
  },
  {
    at: "Your own clan",
    set: () => <Steppe banners="#7a3f9a" />,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.2, 3], 9, 0, 5, 40), orbit([0, 1.2, 3], 8, 0, 5, 40)],
    actors: (c) => {
      const stranger = c.t > cue("total stranger") - 0.1;
      return [
        toon(CAST.temujinYoung, 0, 3.4, { mood: stranger ? "happy" : "sad", mouth: stranger ? "smile" : "frown", look: stranger ? [0.8, 0] : [-0.8, 0] }, { h: 1.8, frame: c.frame, seed: 81 }),
        ...[0, 1].map((i) => toon(CAST.tayichiud, -3.4 - i * 1.3, 2.8 + i * 0.4, { mood: "smug", mouth: "flat", look: [-1, 0] }, { frame: c.frame, seed: 130 + i, flip: true })),
        toon(CAST.sorqan, 3.0, 3.0, { mood: "happy", mouth: "smile", lArm: A(stranger ? [80, 10] : [10, 8]), look: [-0.8, 0] }, { frame: c.frame, seed: 125, flip: true }),
      ];
    },
    labels: () => [L("your own clan: leaves you", cue("Your own clan"), 90, 170, { size: 56 }), L("a stranger: saves you", cue("total stranger"), 1060, 170, { size: 56 })],
  },
];

// The wool-cart skit: GUARD pokes the cart, SORQAN bluffs, the wool says thanks. Lip-synced to the voice lines.
function woolSkit(): ShotDef[] {
  const cartSet = (c: { talk: (s: string) => number }) => (
    <group>
      <Steppe banners="#7a3f9a" />
      <WoolCart p={[0.4, 0, 1.6]} poke={c.talk("TEMUJIN")} />
    </group>
  );
  const guard = (c: Parameters<NonNullable<ShotDef["actors"]>>[0], x = -1.8, z = 3.0) =>
    toon(CAST.tayichiud, x, z, { talk: c.talk("GUARD"), mood: c.t > cue("Did your wool") ? "surprised" : "angry", mouth: "flat", rProp: "spear", rArm: A([70 + Math.sin(c.t * 7) * 10, 50]), look: [0.8, 0] }, { frame: c.frame, seed: 135 });
  const sorq = (c: Parameters<NonNullable<ShotDef["actors"]>>[0], x = 2.6, z = 3.0) =>
    toon(CAST.sorqan, x, z, { talk: c.talk("SORQAN"), mood: "smug", mouth: "smile", lArm: A([40, 120]), look: [-0.8, 0] }, { frame: c.frame, seed: 125, flip: true });
  const base: Omit<ShotDef, "at" | "cam" | "actors"> = { set: cartSet, sky: "dusk", range: "steppe" };
  return [
    { ...base, at: "Search every tent", cam: [orbit([0.4, 1.3, 2.4], 8, 0, 5, 40), orbit([0.4, 1.3, 2.4], 7.4, 0, 5, 40)], actors: (c) => [guard(c), sorq(c)] },
    { ...base, at: "Nobody over here", blur: 3, cam: [orbit([2.6, 1.55, 3.0], 3.0, -10, 2, 34), orbit([2.6, 1.55, 3.0], 2.8, -8, 2, 34)], actors: (c) => [sorq(c)] },
    { ...base, at: "That's an awful", blur: 3, cam: [orbit([-1.8, 1.55, 3.0], 3.0, 10, 2, 34), orbit([-1.8, 1.55, 3.0], 2.8, 8, 2, 34)], actors: (c) => [guard(c)] },
    { ...base, at: "Big winter", blur: 3, cam: [orbit([2.6, 1.55, 3.0], 2.8, -8, 2, 34), orbit([2.6, 1.55, 3.0], 2.7, -8, 2, 34)], actors: (c) => [sorq(c)] },
    { ...base, at: "It's July", blur: 3, cam: [orbit([-1.8, 1.55, 3.0], 2.6, 8, 2, 34), orbit([-1.8, 1.55, 3.0], 2.5, 8, 2, 34)], actors: (c) => [guard(c)] },
    { ...base, at: "I'm a planner", blur: 3, cam: [orbit([2.6, 1.55, 3.0], 2.6, -8, 2, 34), orbit([2.6, 1.55, 3.0], 2.5, -8, 2, 34)], actors: (c) => [sorq(c)] },
    { ...base, at: "Alright fine", cam: [orbit([0.4, 1.3, 2.4], 7.4, 0, 5, 40), orbit([0.4, 1.3, 2.4], 7.0, 0, 5, 40)], actors: (c) => [guard(c), sorq(c)] },
    { ...base, at: "thanks man", cam: [orbit([0.4, 1.6, 1.6], 4.0, 0, 6, 36), orbit([0.4, 1.6, 1.6], 3.6, 0, 6, 36)], actors: (c) => [guard(c, -1.8, 3.0)], labels: () => [L("“thanks, man.”", cue("thanks man"), 760, 200, { size: 70 })] },
    { ...base, at: "Did your wool", blur: 3, cam: [orbit([-1.8, 1.55, 3.0], 2.6, 8, 2, 34), orbit([-1.8, 1.55, 3.0], 2.4, 8, 2, 34)], actors: (c) => [guard(c)] },
    { ...base, at: "Must be the sheep", blur: 3, cam: [orbit([2.6, 1.55, 3.0], 2.8, -8, 2, 34), orbit([2.6, 1.55, 3.0], 2.6, -8, 2, 34)], actors: (c) => [sorq(c)] },
  ];
}

export const PART3_END = cue("As a young man") - 0.3;
export const P3_MUSIC: [number, number, string][] = [];
void Snowfall;
void animal;
