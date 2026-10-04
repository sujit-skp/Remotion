import React from "react";
import { Sparkle } from "../../GaneshRace/shapes";
import { Chicken, Goat, ol } from "../cast";
import { c, Cue, each, v } from "../cues";
import { GoldPile, Mansion } from "../interiors";
import { Burst, Coin, Confetti, Dust, GoldenEgg, Grain, HayBundle, Hearts, Question, Thought, Twinkles, WateringCan, Word } from "../props";
import { Actors, Cam, camAt, drift, Opts, stage, walker } from "../stage";
import { FONT, G, Pt, bump, clamp01, easeOut, hold, pop, qbez, ramp, window4 } from "../theme";
import { L, Name, W } from "../timing";
import { BarnInside, FARM_S, Farm, NEST, SKY, skyAt } from "../world";
import { SceneProps } from "./S1Hook";

// 13. A Grateful Heart — Jack lets go of gold and comparing, does his chores, cares for Goldie until she smiles again;
// the kids visit and sit on hay bales for a talk about dreams, nice things and saying thank you.
const CHANGED = W(161, "changed");
const DREAM = W(161, "dreaming");
const GOLD = W(161, "gold");
const COMPARE = W(161, "comparing");
const OTHERS = W(161, "others");
const CHORES = L(162, "NARRATOR");
const ANIMALS = W(162, "animals");
const WATERED = W(162, "watered");
const MENDED = W(162, "mended");
const CARE = L(163, "NARRATOR");
const WATER = W(163, "water");
const FOOD = W(163, "food");
const KEPT = W(163, "kept");
const WARM = W(163, "warm");
const GM = L(164, "JACK");
const GLAD = W(164, "glad");
const LITTLE = L(165, "NARRATOR");
const SMILE = W(165, "smile");
const HONK1 = L(166, "GOLDIE");
const VISIT = L(167, "NARRATOR");
const AFTERNOON = W(167, "afternoon");
const ASK = L(168, "EMMA");
const BECAUSE = L(169, "JACK");
const WHAT = L(170, "KIDS");
const TAUGHT = L(171, "JACK");
const DREAMS = L(172, "NOAH");
const COURSE1 = L(173, "JACK");
const NICE = L(174, "NOAH");
const COURSE2 = L(175, "JACK");
const PROBLEM = L(176, "LILY");
const ANSWER = L(177, "JACK");
const HAPPY = L(178, "LILY");
const EXACTLY = L(179, "JACK");
const EGGS = L(180, "EMMA");
const HAHA = L(181, "JACK");
const HONK2 = L(182, "GOLDIE");
const LAUGHED = L(183, "NARRATOR");
const END = LAUGHED.end + 0.6;
const S0 = L(161).start - 0.6;

// ---------------------------------------------------------------- small props for scenes 13 and 14
// A hammer: handle along +x from the hand, head at the end
export const Hammer: React.FC<{ readonly rot: number; readonly s?: number }> = ({ rot, s = 1 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <rect x={-10} y={-7} width={96} height={14} rx={6} fill="#b98a5a" {...ol("#b98a5a", 2)} />
    <rect x={78} y={-30} width={30} height={56} rx={6} fill="#8a93a3" {...ol("#8a93a3", 2)} />
  </g>
);
// Rotation that lines a held tool up with the forearm (shoulder + elbow angles of the right arm)
export const alongArm = (arm: number, elbow: number) => 90 - (arm + elbow);
// The hammer arm: up before each hit, down on it
export const swingArm = (t: number, hits: number[]) => Math.max(0, ...hits.map((h) => bump(t, h - 0.42, h)));
// A broom: handle along +x from the hand, bristles at the end
const Broom: React.FC<{ readonly rot: number }> = ({ rot }) => (
  <g transform={`rotate(${rot})`}>
    <rect x={-20} y={-7} width={200} height={14} rx={6} fill="#c08a55" {...ol("#c08a55", 2)} />
    <path d="M176 -12 L176 12 L236 40 L244 -40Z" fill={G.straw} {...ol(G.straw, 2)} strokeLinejoin="round" />
    <path d="M182 -6 L236 -26 M182 6 L236 26 M184 0 L240 0" stroke={G.strawDark} strokeWidth={4} />
  </g>
);
// A bowl (water or food), origin at its bottom middle
const Bowl: React.FC<{ readonly kind: "water" | "food"; readonly t: number; readonly s?: number }> = ({ kind, t, s = 1 }) => {
  const col = kind === "water" ? "#6fb7e8" : "#e8946a";
  return (
    <g transform={`scale(${s})`}>
      {kind === "water" ? (
        <ellipse cx={0} cy={-34} rx={46} ry={10} fill="#bfe8fb" {...ol("#bfe8fb", 1.6)} />
      ) : (
        <g>
          {[-28, -10, 10, 28].map((x, i) => (
            <circle key={i} cx={x} cy={-40 - (i % 2) * 8} r={13} fill={i % 2 ? "#8bd16a" : "#a6e07c"} {...ol("#8bd16a", 1.6)} />
          ))}
          {[-18, 4, 22].map((x, i) => (
            <circle key={i} cx={x} cy={-36} r={5} fill="#f5c542" {...ol("#f5c542", 1)} />
          ))}
        </g>
      )}
      <path d="M-52 -34 L52 -34 L40 0 L-40 0Z" fill={col} {...ol(col, 2)} />
      <path d="M-44 -20 L44 -20" stroke="#ffffff" strokeWidth={4} opacity={0.5} />
      {kind === "water" &&
        [0, 1].map((i) => {
          const u = (t * 0.8 + i / 2) % 1;
          return <ellipse key={i} cx={0} cy={-34} rx={8 + u * 34} ry={2 + u * 7} fill="none" stroke="#ffffff" strokeWidth={2} opacity={0.8 * (1 - u)} />;
        })}
    </g>
  );
};
// A hay bale to sit on: top at y - h
export const HayBale: React.FC<{ readonly x: number; readonly y: number; readonly h: number; readonly w?: number }> = ({ x, y, h, w = 120 }) => (
  <g>
    <rect x={x - w / 2} y={y - h} width={w} height={h + 6} rx={12} fill={G.straw} {...ol(G.straw, 2)} />
    <path d={`M${x - w / 2 + 6} ${y - h * 0.45} L${x + w / 2 - 6} ${y - h * 0.45}`} stroke="#c9963a" strokeWidth={4} />
    {[-0.3, 0, 0.3].map((k) => (
      <path key={k} d={`M${x + k * w} ${y - h + 4} l6 -10`} stroke={G.strawDark} strokeWidth={3} strokeLinecap="round" />
    ))}
  </g>
);
// A round white badge that pops up above a speaker, with an icon inside
export const Badge: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number; readonly r?: number; readonly fill?: string; readonly children?: React.ReactNode }> = ({ x, y, s, t, r = 80, fill = "#fffaf0", children }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y + Math.sin(t * 3) * 6}) scale(${s})`}>
      <circle r={r} fill={fill} {...ol(fill, 3)} />
      <circle r={r - 8} fill="none" stroke="#ffffff" strokeWidth={3} strokeDasharray="10 8" opacity={0.9} />
      {children}
    </g>
  );
export const Star: React.FC<{ readonly s?: number; readonly fill?: string }> = ({ s = 1, fill = G.gold }) => (
  <path
    transform={`scale(${s})`}
    d="M0 -50 L14 -17 L49 -15 L22 8 L31 42 L0 23 L-31 42 L-22 8 L-49 -15 L-14 -17Z"
    fill={fill}
    {...ol(fill, 2.4)}
    strokeLinejoin="round"
  />
);
export const Gift: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-42} y={-24} width={84} height={64} rx={8} fill="#ff6f91" {...ol("#ff6f91", 2)} />
    <rect x={-48} y={-40} width={96} height={22} rx={6} fill="#ff8fa8" {...ol("#ff8fa8", 2)} />
    <rect x={-9} y={-40} width={18} height={80} fill="#ffd23f" {...ol("#ffd23f", 1.6)} />
    <path d="M0 -40 C-30 -70 -46 -46 0 -40 C46 -46 30 -70 0 -40Z" fill="#ffd23f" {...ol("#ffd23f", 1.8)} />
  </g>
);
export const HeartShape: React.FC<{ readonly s?: number; readonly fill?: string }> = ({ s = 1, fill = "#ff5c8a" }) => (
  <path transform={`scale(${s})`} d="M0 44 C-70 0 -60 -56 0 -26 C60 -56 70 0 0 44Z" fill={fill} {...ol(fill, 2.4)} />
);
const Bulb: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    {new Array(8).fill(true).map((_, i) => (
      <path key={i} transform={`rotate(${i * 45 + t * 20})`} d="M0 -48 L0 -62" stroke="#ffd23f" strokeWidth={6} strokeLinecap="round" />
    ))}
    <circle cy={-6} r={32} fill="#fff3a0" {...ol("#ffd23f", 2.4)} />
    <rect x={-14} y={22} width={28} height={20} rx={5} fill="#a9b2c0" {...ol("#a9b2c0", 1.6)} />
  </g>
);
const Check: React.FC = () => <path d="M-40 0 L-12 28 L42 -30" stroke="#4caf50" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
const Smiley: React.FC = () => (
  <g>
    <circle r={50} fill="#ffd23f" {...ol("#ffd23f", 2.4)} />
    <path d="M-18 -14 l0 8 M18 -14 l0 8" stroke="#6b4a1a" strokeWidth={8} strokeLinecap="round" />
    <path d="M-26 10 Q0 36 26 10" stroke="#6b4a1a" strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);
// A big red X stamped over something
export const Cross: React.FC<{ readonly s: number; readonly r?: number }> = ({ s, r = 90 }) =>
  s <= 0.01 ? null : (
    <g transform={`scale(${s})`}>
      <path d={`M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`} stroke="#ff4b4b" strokeWidth={26} strokeLinecap="round" />
    </g>
  );
// Jack's little cottage icon (for the comparison)
const LittleHouse: React.FC = () => (
  <g>
    <rect x={-50} y={-60} width={100} height={60} fill="#f6d7a7" {...ol("#f6d7a7", 2)} />
    <path d="M-62 -56 L0 -100 L62 -56Z" fill="#d9a35f" {...ol("#d9a35f", 2)} />
    <rect x={-12} y={-34} width={24} height={34} rx={4} fill="#a8643f" {...ol("#a8643f", 1.6)} />
  </g>
);

// ---------------------------------------------------------------- 1. Jack changes: no more gold dreams, no more comparing
const J1: Pt = [1180, 990];
const ChangeShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [S0, { x: 1350, y: 600, z: 0.8 }],
      [CHANGED, { x: 1260, y: 720, z: 1.2 }],
      [DREAM - 0.3, { x: 1300, y: 690, z: 1.35 }],
      [OTHERS + 1, { x: 1290, y: 700, z: 1.4 }],
    ]),
    t,
  );
  const dream = hold(t, DREAM - 0.2, DREAM + 0.2, GOLD + 0.7, GOLD + 0.85);
  const swipe = bump(t, GOLD + 0.35, GOLD + 1.0);
  const cmp = hold(t, COMPARE - 0.2, COMPARE + 0.2, OTHERS + 0.75, OTHERS + 0.9);
  const shake = t > OTHERS + 0.1 && t < OTHERS + 0.9 ? Math.sin((t - OTHERS) * 22) * 8 : 0;
  const cast = stage(t, [
    [
      "JACK",
      J1[0],
      J1[1],
      {
        s: FARM_S.JACK,
        newBoots: true,
        hop: bump(t, CHANGED, CHANGED + 0.4) * 30,
        armL: t > CHANGED && t < CHANGED + 1.2 ? 30 : undefined,
        armR: swipe > 0 ? 60 + swipe * 110 : t > CHANGED && t < CHANGED + 1.2 ? 30 : undefined,
        elbowR: swipe > 0 ? 20 : undefined,
        lookAt: dream > 0.2 || cmp > 0.2 ? [0.6, -1] : t > CHANGED - 0.3 && t < DREAM - 0.4 ? "cam" : undefined,
        tilt: shake,
        happy: t > CHANGED && t < CHANGED + 1 ? true : t > OTHERS + 0.9 ? true : undefined,
        expr: dream > 0.3 || cmp > 0.3 ? "flat" : undefined,
      },
    ],
  ]);
  return (
    <Farm
      t={t}
      cam={cam}
      sky={SKY.day}
      fixed={1}
      rich={1}
      children={
        <>
          <Actors list={cast} t={t} />
          <Sparkle x={J1[0] - 90} y={J1[1] - 300} s={window4(t, CHANGED, CHANGED + 0.2, CHANGED + 1, CHANGED + 1.3) * 1.2} rot={t * 120} />
          <Sparkle x={J1[0] + 90} y={J1[1] - 280} s={window4(t, CHANGED + 0.1, CHANGED + 0.3, CHANGED + 1, CHANGED + 1.3)} rot={-t * 120} />
        </>
      }
      front={
        <g>
          {/* "endless gold" — a dream cloud of gold that he waves away */}
          <Thought x={J1[0] + 230} y={J1[1] - 430} s={dream} w={330} h={220} tx={J1[0] + 30} ty={J1[1] - 260}>
            <g transform="translate(0 70)">
              <GoldPile s={0.5} t={t} />
            </g>
            <g transform="translate(-100 -20)">
              <Coin s={0.8} spin={t * 4} />
            </g>
            <g transform="translate(100 -30)">
              <GoldenEgg s={0.6} />
            </g>
          </Thought>
          <Burst x={J1[0] + 230} y={J1[1] - 430} t={t} at={GOLD + 0.75} s={1.4} />
          <Word x={J1[0] + 230} y={J1[1] - 420} s={pop(t, GOLD + 0.75, 0.2) * (1 - ramp(t, GOLD + 1.1, GOLD + 1.3))} text="POP!" size={70} color="#ffd23f" />
          {/* comparing: his little house vs a mansion — crossed out */}
          {cmp > 0.01 && (
            <g transform={`translate(${J1[0] + 240} ${J1[1] - 420}) scale(${cmp})`}>
              <rect x={-190} y={-110} width={380} height={190} rx={30} fill="#fffaf0" {...ol("#fffaf0", 3)} />
              <g transform="translate(-100 40) scale(0.8)">
                <LittleHouse />
              </g>
              <text x={0} y={0} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill="#8a6a4c">
                vs
              </text>
              <g transform="translate(110 50) scale(0.36)">
                <Mansion />
              </g>
              <Cross s={pop(t, OTHERS, 0.3)} r={80} />
            </g>
          )}
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- 2. every morning: animals, garden, fences (a cut each)
const HENS: [number, number, string, number][] = [
  [2440, 905, "#c8743a", 0],
  [2560, 960, "#fff6ea", 1],
  [2650, 920, "#e9a85c", 2],
  [2500, 1010, "#fff6ea", 3],
];
const FEED_X = 2790;
const FLINGS = [W(162, "care"), ANIMALS];
const HAY_AT = ANIMALS + 0.7;
const VEG_X = 930;
const FENCE_X = 2800;
const HITS = [MENDED + 0.05, MENDED + 0.45, MENDED + 0.85, MENDED + 1.25];
const ChoresShot: React.FC<SceneProps> = ({ t }) => {
  const part = t < WATERED - 0.4 ? 0 : t < MENDED - 0.35 ? 1 : 2;
  const cam = drift(
    camAt(t, [
      [CHORES.start - 0.2, { x: 2700, y: 780, z: 1.2 }],
      [WATERED - 0.4, { x: 2860, y: 790, z: 1.35 }],
      [WATERED - 0.4, { x: 1120, y: 790, z: 1.35 }],
      [MENDED - 0.35, { x: 1160, y: 800, z: 1.42 }],
      [MENDED - 0.35, { x: 2900, y: 820, z: 1.5 }],
      [CARE.start, { x: 2920, y: 830, z: 1.6 }],
    ]),
    t,
    0.6,
  );
  const throwArm = Math.max(0, ...FLINGS.map((a) => bump(t, a - 0.2, a + 0.3)));
  const hayU = ramp(t, HAY_AT, HAY_AT + 0.7);
  const tossing = t > HAY_AT - 0.6 && t < HAY_AT + 0.4;
  const tip = part === 1 ? hold(t, WATERED - 0.1, WATERED + 0.3, MENDED - 0.7, MENDED - 0.4) : 0;
  const sw = swingArm(t, HITS);
  const fix = ramp(t, HITS[0], HITS[3]);
  const jx = part === 0 ? FEED_X : part === 1 ? VEG_X : FENCE_X;
  const jy = part === 0 ? 960 : part === 1 ? 1010 : 1030;
  const armR = part === 0 ? (tossing ? 150 - hayU * 60 : 20 + throwArm * 110) : part === 1 ? 62 : 95 + sw * 75;
  const elbowR = part === 0 ? 10 : part === 1 ? 8 : 10 - sw * 30;
  const jack: [Name, number, number, Opts] = [
    "JACK",
    jx,
    jy,
    {
      s: FARM_S.JACK,
      newBoots: true,
      face: part === 0 ? (t > HAY_AT - 0.6 ? 1 : -1) : 1,
      armR,
      elbowR,
      armL: part === 0 && tossing ? 150 - hayU * 60 : undefined,
      elbowL: part === 0 && tossing ? 10 : undefined,
      holdBoth: part === 0 && t > HAY_AT - 0.6 && t < HAY_AT ? <HayBundle s={1.1} /> : undefined,
      holdR:
        part === 1 ? (
          <g transform="translate(26 0) scale(1.9)">
            <WateringCan tip={tip} />
          </g>
        ) : part === 2 ? (
          <Hammer rot={alongArm(armR, elbowR)} s={1.1} />
        ) : undefined,
      lookAt: part === 2 ? { at: [2950, 890] } : part === 1 ? [0.6, 0.6] : undefined,
      happy: part === 0 && t > HAY_AT + 0.6 ? true : undefined,
    },
  ];
  const cast = stage(t, [jack]);
  const hens = HENS.map(([x, y, col, i]) => {
    const peck = Math.max(0, Math.sin(t * (5 + i) + i * 2)) * (0.3 + ramp(t, FLINGS[0] + 0.4, FLINGS[0] + 0.6) * 0.7);
    return (
      <g key={i} transform={`translate(${x + Math.sin(t * 0.7 + i) * 20} ${y}) scale(${(i % 2 ? -1 : 1) * 0.85} 0.85)`}>
        <Chicken t={t} body={col} peck={peck} seed={i} />
      </g>
    );
  });
  const hay = qbez([FEED_X + 60, 820], [3000, 640], [3160, 930], easeOut(hayU));
  const actors = <Actors list={cast} t={t} />;
  return (
    <Farm
      t={t}
      cam={cam}
      sky={SKY.day}
      fixed={1}
      rich={1}
      wet={clamp01(ramp(t, WATERED, WATERED + 2.5))}
      children={
        <>
          {hens}
          {[
            [3130, 900, "#f4efe6", "#b88a5a", 0],
            [3310, 930, "#d9c2a0", "#8b5a2b", 1],
          ].map(([x, y, b, sp, i]) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${i ? 0.78 : -0.8} 0.8)`}>
              <Goat t={t} body={b as string} spot={sp as string} chew={1} seed={i as number} bleat={i === 0 ? hold(t, HAY_AT + 0.7, HAY_AT + 0.8, HAY_AT + 1.4, HAY_AT + 1.6) : 0} />
            </g>
          ))}
          {hayU > 0 && hayU < 1 && (
            <g transform={`translate(${hay[0]} ${hay[1]}) rotate(${hayU * 200}) scale(0.55)`}>
              <HayBundle />
            </g>
          )}
          {t > HAY_AT + 0.7 && part === 0 && (
            <g transform="translate(3160 935) scale(0.55)">
              <HayBundle />
            </g>
          )}
          {FLINGS.map((a, i) => (
            <Grain key={i} from={[FEED_X - 70, 820]} t={t} at={a + 0.05} dir={-1} />
          ))}
          {part === 1 && tip > 0.3 && (
            <g>
              {new Array(6).fill(true).map((_, i) => {
                const u = (t * 2.2 + i / 6) % 1;
                return <circle key={i} cx={VEG_X + 150 + u * 40} cy={850 + u * 80} r={6} fill="#9fdcf5" stroke="#5aa9cf" strokeWidth={1.5} />;
              })}
            </g>
          )}
          {part !== 2 && actors}
        </>
      }
      front={
        part === 2 ? (
          <g>
            {/* the loose rail he nails back in place */}
            <g transform={`rotate(${(1 - fix) * 14} 3040 892)`}>
              <rect x={2930} y={882} width={140} height={20} rx={6} fill="#c9a77a" {...ol("#c9a77a", 2)} />
            </g>
            {HITS.map((h, i) => (
              <g key={i}>
                <Burst x={2960} y={890} t={t} at={h} s={0.45} />
                {t > h && <circle cx={2950 + i * 6} cy={892} r={4} fill="#6a6a7a" />}
              </g>
            ))}
            {actors}
            <Word x={2990} y={790} s={pop(t, HITS[1], 0.2) * (1 - ramp(t, HITS[3] + 0.3, HITS[3] + 0.5))} text="Bonk!" size={56} color="#ffb347" />
          </g>
        ) : undefined
      }
      overlay={
        <g>
          <Word x={420} y={150} s={pop(t, W(162, "Every"), 0.3) * (1 - ramp(t, WATERED - 0.6, WATERED - 0.4))} text="Every morning" size={70} color="#fff6c0" rot={-4} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- 3. caring for Goldie in the barn until she smiles again
const FLOOR = 990;
const GOLDIE_B: Pt = [1520, FLOOR];
const WATER_AT: Pt = [1290, 1040];
const FOOD_AT: Pt = [1400, 1050];
const BROOM_POST: Pt = [610, 980];
const BJX: [number, number][] = [
  [CARE.start, -260],
  [W(163, "Goldie") + 0.2, 1150],
  [WATER + 0.7, 1150],
  [W(163, "brought"), 1260],
  [FOOD + 0.6, 1260],
  [KEPT - 0.2, 680],
  [WARM + 0.5, 960],
  [GM.start + 0.3, 960],
  [W(164, "Goldie") + 0.1, 1330],
];
const SWEEPS = [KEPT, KEPT + 0.5, KEPT + 1.0, KEPT + 1.5];
const CareShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [CARE.start, { x: 1150, y: 640, z: 1.05 }],
      [W(163, "Goldie"), { x: 1300, y: 700, z: 1.25 }],
      [WATER, { x: 1300, y: 760, z: 1.45 }],
      [FOOD + 0.3, { x: 1320, y: 770, z: 1.45 }],
      [KEPT, { x: 1000, y: 650, z: 1.1 }],
      [WARM + 0.6, { x: 1150, y: 640, z: 1.05 }],
      [GLAD, { x: 1420, y: 760, z: 1.75 }],
      [LITTLE.start + 0.6, { x: 1440, y: 770, z: 1.8 }],
      [SMILE, { x: GOLDIE_B[0], y: 800, z: 2.5 }],
      [HONK1.end + 0.3, { x: GOLDIE_B[0] - 40, y: 790, z: 2.3 }],
    ]),
    t,
    0.7,
  );
  const j = walker(t, BJX, 30);
  const setWater = WATER + 0.1;
  const setFood = FOOD + 0.15;
  const crouch = Math.max(hold(t, setWater - 0.4, setWater - 0.1, setWater + 0.3, setWater + 0.6), hold(t, setFood - 0.4, setFood - 0.1, setFood + 0.3, setFood + 0.6)) * 0.75;
  const sweeping = t > KEPT - 0.2 && t < WARM + 0.5;
  const hasBroom = t > KEPT - 0.25 && t < WARM + 0.6;
  const sweepA = 30 + Math.sin((t - KEPT) * Math.PI * 4) * 16;
  const pat = hold(t, GLAD - 0.3, GLAD, GM.end + 0.2, GM.end + 0.5);
  const recover = ramp(t, WARM, SMILE);
  const smiling = t > SMILE - 0.1;
  const broomRest: Pt = t < KEPT - 0.25 ? BROOM_POST : [1000, 980];
  const cast = stage(t, [
    [
      "JACK",
      j.x,
      FLOOR,
      {
        newBoots: true,
        face: t < W(163, "brought") || (t > FOOD + 0.6 && t < KEPT - 0.2) ? j.face : 1,
        walk: j.walk,
        phase: j.phase,
        crouch: crouch + pat * 0.35,
        armL: t < setWater ? -10 : crouch > 0.1 ? 20 : undefined,
        elbowL: t < setWater ? -60 : undefined,
        holdL: t < setWater ? <Bowl kind="water" t={t} s={0.7} /> : undefined,
        armR: t < setFood ? (crouch > 0.1 && t > setFood - 1 ? 30 : 50) : hasBroom ? sweepA : pat > 0 ? 60 + pat * 20 + Math.sin(t * 8) * 6 * pat : undefined,
        elbowR: t < setFood ? -20 : hasBroom ? 4 : pat > 0 ? 20 : undefined,
        holdR: t < setFood ? <Bowl kind="food" t={t} s={0.7} /> : hasBroom ? <Broom rot={alongArm(sweepA, 4)} /> : undefined,
        lookAt: sweeping ? [0.8, 0.9] : t > GM.start || t > W(163, "Goldie") ? "GOLDIE" : undefined,
        happy: t > LITTLE.start && t < HONK1.end + 0.5 ? true : undefined,
      },
    ],
    [
      "GOLDIE",
      GOLDIE_B[0],
      GOLDIE_B[1],
      {
        face: -1,
        droop: 0.55 * (1 - recover),
        neck: -0.5 * (1 - recover) + (smiling ? 0.3 : 0),
        slant: 0.8 * (1 - recover),
        lean: t > setFood + 0.6 && t < KEPT - 0.4 ? Math.max(0, Math.sin((t - setFood) * 7)) * 14 : 0,
        lookAt: t < setFood + 0.6 ? "JACK" : t < KEPT ? { at: [FOOD_AT[0], FOOD_AT[1] - 40] } : smiling && t < HONK1.start ? "cam" : "JACK",
        happy: smiling && !(t > HONK1.start && t < HONK1.end) ? true : undefined,
        puff: hold(t, SMILE, SMILE + 0.4, HONK1.end + 0.2, HONK1.end + 0.6) * 0.6,
      },
    ],
  ]);
  return (
    <BarnInside
      t={t}
      cam={cam}
      light={0.62 + ramp(t, WARM - 0.4, WARM + 0.6) * 0.33}
      glow={ramp(t, WARM - 0.2, WARM + 0.8) * 0.4}
      behind={!hasBroom ? <g transform={`translate(${broomRest[0]} ${broomRest[1]})`}><Broom rot={-74} /></g> : undefined}
      children={<Twinkles x={NEST.x} y={NEST.y - 30} t={t} r={140} n={4} s={ramp(t, WARM - 0.2, WARM + 0.4) * (1 - ramp(t, GM.start + 1, GM.start + 2))} />}
      front={
        <g>
          {t > setWater && (
            <g transform={`translate(${WATER_AT[0]} ${WATER_AT[1]})`}>
              <Bowl kind="water" t={t} s={0.95} />
            </g>
          )}
          {t > setFood && (
            <g transform={`translate(${FOOD_AT[0]} ${FOOD_AT[1]})`}>
              <Bowl kind="food" t={t} s={0.95} />
            </g>
          )}
          <Actors list={cast} t={t} />
          <Dust x={WATER_AT[0]} y={WATER_AT[1]} t={t} at={setWater} s={0.6} color="#d6f0ff" />
          <Dust x={FOOD_AT[0]} y={FOOD_AT[1]} t={t} at={setFood} s={0.6} />
          {SWEEPS.map((a, i) => (
            <Dust key={i} x={j.x + 230} y={FLOOR + 10} t={t} at={a} s={0.9} />
          ))}
          <Burst x={NEST.x} y={NEST.y - 40} t={t} at={WARM} s={1.2} color="#ffe9a6" />
          <Hearts x={GOLDIE_B[0] - 60} y={GOLDIE_B[1] - 260} t={t} on={window4(t, GLAD, GLAD + 0.4, GM.end + 0.6, GM.end + 1)} />
          <Hearts x={GOLDIE_B[0] - 40} y={GOLDIE_B[1] - 270} t={t} on={window4(t, SMILE, SMILE + 0.4, HONK1.end + 0.6, HONK1.end + 1)} />
          {[0, 1, 2].map((i) => (
            <Sparkle key={i} x={GOLDIE_B[0] - 140 + i * 90} y={GOLDIE_B[1] - 290 - (i % 2) * 40} s={hold(t, SMILE + i * 0.12, SMILE + 0.3 + i * 0.12, HONK1.end, HONK1.end + 0.3)} rot={t * 100} />
          ))}
          <Word x={GOLDIE_B[0] - 60} y={GOLDIE_B[1] - 330} s={pop(t, HONK1.start, 0.3) * (1 - ramp(t, HONK1.end + 0.4, HONK1.end + 0.6))} text="Honk!" size={60} color="#fff6c0" />
        </g>
      }
      overlay={
        <g>
          {/* a warm golden wash when the barn is "clean and warm" */}
          <rect x={-10} y={-10} width={1940} height={1100} fill="#ffb347" opacity={hold(t, WARM - 0.2, WARM + 0.4, GM.start, GM.start + 1) * 0.12} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- 4. the kids visit; the talk on the hay bales
const KY = 1000;
const SEATS: Record<Name, number> = { GOLDIE: 2040, JACK: 2180, EMMA: 2400, NOAH: 2530, LILY: 2660, HENRY: 0, GOLDSMITH: 0 };
const KID_IN: [Name, number][] = [
  ["EMMA", W(167, "Emma")],
  ["NOAH", W(167, "Noah")],
  ["LILY", W(167, "Lily")],
];
const SIT_AT = AFTERNOON - 0.3;
const camOn = (x: number, z = 2.0): Cam => ({ x, y: 820, z });
const TALK_CAM: [number, Cam][] = [
  [VISIT.start - 0.3, { x: 2300, y: 720, z: 1.25 }],
  [W(167, "visit"), { x: 2380, y: 760, z: 1.45 }],
  [SIT_AT + 0.6, { x: 2350, y: 800, z: 1.6 }],
  [ASK.start, camOn(2330, 1.85)],
  [BECAUSE.start, camOn(2160, 2.05)],
  [WHAT.start - 0.1, camOn(2380, 1.6)],
  [TAUGHT.start, camOn(2200, 1.85)],
  [DREAMS.start, camOn(2470, 2.05)],
  [COURSE1.start, camOn(2260, 1.85)],
  [NICE.start, camOn(2470, 2.05)],
  [COURSE2.start, camOn(2260, 1.85)],
  [PROBLEM.start, camOn(2580, 2.05)],
  [ANSWER.start, camOn(2200, 1.9)],
  [HAPPY.start, camOn(2580, 2.05)],
  [EXACTLY.start, camOn(2380, 1.6)],
  [EGGS.start, camOn(2400, 2.05)],
  [HAHA.start, camOn(2160, 2.0)],
  [HONK2.start, camOn(2100, 2.1)],
  [LAUGHED.start, { x: 2350, y: 780, z: 1.5 }],
  [END, { x: 2350, y: 760, z: 1.4 }],
];
const TalkShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, TALK_CAM), t, 0.7);
  const sky = skyAt(t, [
    [VISIT.start, SKY.day],
    [AFTERNOON, SKY.noon],
    [LAUGHED.end, SKY.noon],
  ]);
  const laughing = t > LAUGHED.start - 0.2;
  const haha = t > HAHA.start && t < W(181, "Well");
  const wink = t > W(181, "another") - 0.1 && t < HAHA.end + 0.3;
  const seat = (name: Name) => {
    const k = KID_IN.findIndex(([n]) => n === name);
    return name === "JACK" ? 1 : ramp(t, SIT_AT + k * 0.2, SIT_AT + 0.4 + k * 0.2);
  };
  const laughHop = (i: number) => (laughing ? Math.abs(Math.sin((t - LAUGHED.start) * 7 + i)) * 26 : 0);
  const kids: [Name, number, number, Opts][] = KID_IN.map(([name, at], i) => {
    const w = walker(t, [
      [VISIT.start - 0.2 + i * 0.25, SEATS[name] + 520 + i * 60],
      [at + 0.5, SEATS[name]],
    ]);
    const s = seat(name);
    return [
      name,
      w.x,
      KY,
      {
        s: FARM_S[name],
        face: -1,
        walk: w.walk,
        phase: w.phase,
        seat: s,
        hop: bump(t, at, at + 0.35) * 26 * (1 - s) + laughHop(i + 1) + (t > WHAT.start && t < WHAT.end + 0.2 ? bump(t, WHAT.start, WHAT.end + 0.2) * 20 : 0),
        armR: laughing ? 150 + Math.sin(t * 12 + i) * 14 : undefined,
        armL: laughing ? 150 + Math.sin(t * 12 + i + 1) * 14 : undefined,
        happy: laughing || (t > HAHA.start && t < HAHA.end && i === 0) ? true : undefined,
      },
    ];
  });
  const cast = stage(t, [
    [
      "GOLDIE",
      SEATS.GOLDIE,
      KY + 6,
      {
        s: FARM_S.GOLDIE,
        face: 1,
        hop: laughHop(0) * 0.8,
        flap: laughing ? 0.6 : undefined,
        happy: t < HONK2.start || t > HONK2.end ? true : undefined,
        lookAt: t > HONK2.start && t < HONK2.end ? "cam" : undefined,
      },
    ],
    [
      "JACK",
      SEATS.JACK,
      KY,
      {
        s: FARM_S.JACK,
        newBoots: true,
        seat: 1,
        face: t > HONK2.start && t < HONK2.end + 0.2 ? -1 : 1,
        happy: haha || laughing ? true : undefined,
        open: wink ? 0.05 : undefined,
        lookAt: wink ? "cam" : undefined,
        hop: laughHop(4) * 0.6,
        armL: t < VISIT.start + 1.2 ? -20 : laughing ? 150 + Math.sin(t * 12) * 14 : undefined,
        armR: t < VISIT.start + 1.2 ? 150 + Math.sin(t * 12) * 18 : laughing ? 150 + Math.sin(t * 12 + 2) * 14 : undefined,
        elbowR: t < VISIT.start + 1.2 ? 20 : undefined,
      },
    ],
    ...kids,
  ]);
  const above = (name: Name, dy = 0): Pt => [SEATS[name], (name === "JACK" ? 640 : 700) + dy];
  const icon = (line: { start: number; end: number }, at: number) => pop(t, at, 0.35) * (1 - ramp(t, line.end + 0.3, line.end + 0.55));
  const thankful = W(171, "thankful");
  return (
    <Farm
      t={t}
      cam={cam}
      sky={sky}
      fixed={1}
      rich={1}
      barnDoor={1}
      children={
        <>
          {HENS.slice(0, 3).map(([x, y, col, i]) => (
            <g key={i} transform={`translate(${x + 300 + Math.sin(t * 0.7 + i) * 20} ${y - 40}) scale(${(i % 2 ? -1 : 1) * 0.75} 0.75)`}>
              <Chicken t={t} body={col} peck={Math.max(0, Math.sin(t * (4 + i) + i))} seed={i} />
            </g>
          ))}
          <HayBale x={SEATS.JACK - 6} y={KY} h={44} w={130} />
          {KID_IN.map(([name]) => (
            <HayBale key={name} x={SEATS[name] + 4} y={KY} h={31 * seat(name)} w={100} />
          ))}
          <Actors list={cast} t={t} />
        </>
      }
      front={
        <g>
          {/* "something very important" — a light bulb */}
          <Badge x={above("JACK")[0]} y={above("JACK")[1]} s={icon(BECAUSE, W(169, "important"))} t={t}>
            <Bulb t={t} />
          </Badge>
          {KID_IN.map(([name], i) => (
            <Question key={name} x={SEATS[name]} y={760} s={hold(t, WHAT.start + i * 0.08, WHAT.start + 0.25 + i * 0.08, TAUGHT.start + 0.4, TAUGHT.start + 0.6) * 0.7} t={t + i} />
          ))}
          {/* wanting more... vs being thankful */}
          <Thought x={SEATS.JACK - 10} y={600} s={hold(t, W(171, "busy") - 0.2, W(171, "busy") + 0.1, TAUGHT.end + 0.2, TAUGHT.end + 0.5)} w={260} h={180} tx={SEATS.JACK + 10} ty={770}>
            {t < thankful ? (
              <g>
                {[0, 1, 2, 3, 4].map((i) => (
                  <g key={i} transform={`translate(${-40 + (i % 2) * 14} ${50 - i * 22 * (0.6 + ramp(t, W(171, "wanting"), W(171, "more")) * 0.6)})`}>
                    <Coin s={0.8} />
                  </g>
                ))}
                <Word x={60} y={10} s={pop(t, W(171, "more"), 0.3)} text="MORE" size={40} color="#ff4b6e" rot={-10} />
              </g>
            ) : (
              <g transform={`scale(${pop(t, thankful, 0.35)})`}>
                <HeartShape s={1} />
              </g>
            )}
          </Thought>
          <Badge x={above("NOAH")[0]} y={above("NOAH")[1]} s={icon(DREAMS, W(172, "dreams") - 0.1)} t={t}>
            <Star s={1.1} />
          </Badge>
          <Badge x={above("NOAH")[0]} y={above("NOAH")[1]} s={icon(NICE, W(174, "nice") - 0.1)} t={t}>
            <Gift s={1} />
          </Badge>
          {[COURSE1, COURSE2].map((l, i) => (
            <Badge key={i} x={above("JACK")[0]} y={above("JACK")[1]} s={icon(l, l.start)} t={t} r={66}>
              <Check />
            </Badge>
          ))}
          <Question x={SEATS.LILY + 60} y={720} s={hold(t, W(176, "problem"), W(176, "problem") + 0.3, PROBLEM.end + 0.2, PROBLEM.end + 0.4)} t={t} />
          {/* the problem: forgetting to say THANK YOU */}
          {(() => {
            const s = icon(ANSWER, W(177, "thank") - 0.15);
            return s > 0.01 ? (
              <g transform={`translate(${SEATS.JACK + 40} ${600 + Math.sin(t * 3) * 6}) scale(${s * 1.25})`}>
                <HeartShape s={1.9} />
                <text y={8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#ffffff">
                  THANK
                </text>
                <text y={36} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#ffffff">
                  YOU
                </text>
              </g>
            ) : null;
          })()}
          <Badge x={above("LILY")[0]} y={above("LILY")[1]} s={icon(HAPPY, W(178, "happy") - 0.1)} t={t}>
            <Smiley />
          </Badge>
          {[0, 1, 2, 3].map((i) => (
            <Sparkle key={i} x={SEATS.JACK - 120 + i * 140} y={650 - (i % 2) * 50} s={hold(t, EXACTLY.start + i * 0.08, EXACTLY.start + 0.3 + i * 0.08, EXACTLY.end + 0.2, EXACTLY.end + 0.4) * 1.1} rot={t * 120} />
          ))}
          <Badge x={above("EMMA")[0]} y={above("EMMA")[1]} s={icon(EGGS, W(180, "golden") - 0.1)} t={t}>
            <g transform="translate(-10 34)">
              <GoldenEgg s={0.85} glow={0.4} />
            </g>
            <text x={44} y={-6} fontFamily={FONT} fontWeight={800} fontSize={54} fill="#ff6b6b" textAnchor="middle">
              ?
            </text>
          </Badge>
          <Word x={SEATS.JACK + 10} y={640} s={pop(t, HAHA.start, 0.3) * (1 - ramp(t, W(181, "Well") - 0.2, W(181, "Well")))} text="Ha-ha!" size={48} color="#ffd23f" />
          <Sparkle x={SEATS.JACK + 60} y={735} s={hold(t, W(181, "another"), W(181, "another") + 0.2, HAHA.end + 0.2, HAHA.end + 0.4)} rot={t * 140} />
          <Word x={SEATS.GOLDIE + 20} y={720} s={pop(t, HONK2.start, 0.3) * (1 - ramp(t, HONK2.end + 0.3, HONK2.end + 0.5))} text="Honk! Honk!" size={46} color="#fff6c0" />
          <Word x={SEATS.NOAH} y={650} s={pop(t, W(183, "laughed"), 0.3)} text="Ha ha ha!" size={56} color="#ffd23f" rot={-5} />
        </g>
      }
      overlay={<Confetti t={t} at={W(183, "laughed")} n={60} />}
    />
  );
};

export const S13Grateful: React.FC<SceneProps> = ({ t }) => {
  if (t < CHORES.start - 0.15) return <ChangeShot t={t} />;
  if (t < CARE.start - 0.15) return <ChoresShot t={t} />;
  if (t < VISIT.start - 0.15) return <CareShot t={t} />;
  return <TalkShot t={t} />;
};

export const S13_CUES: Cue[] = [
  c(CHANGED - 0.1, "ding", 1.5, 0.6),
  c(CHANGED, "boing", 0.6, 0.5),
  c(DREAM - 0.15, "pop"),
  c(DREAM + 0.1, "coins", 1.4, 0.5),
  c(GOLD + 0.35, "whoosh-soft", 0.6, 0.6),
  c(GOLD + 0.75, "pop"),
  c(COMPARE - 0.15, "pop-small"),
  c(OTHERS, "buzzer-wrong", 0.9, 0.35),
  c(OTHERS + 0.8, "pop"),
  c(CHORES.start - 0.15, "swipe", 0.5, 0.6),
  c(CHORES.start + 0.2, v("rooster", 2), 2.2, 0.6),
  ...each(FLINGS, "whoosh-soft", 0.5, 0.4),
  c(ANIMALS + 0.2, v("cluck", 2), 1.2, 1),
  c(HAY_AT, "whoosh", 0.7, 0.5),
  c(HAY_AT + 0.75, v("bleat", 2), 1.2, 1),
  c(WATERED - 0.4, "swipe", 0.5, 0.6),
  c(WATERED + 0.15, "whoosh-soft", 2.2, 0.35),
  c(MENDED - 0.35, "swipe", 0.5, 0.6),
  ...HITS.map((h) => c(h, "bonk", 0.5, 0.6)),
  c(CARE.start + 0.2, "footsteps", 2, 0.5),
  c(W(163, "Goldie"), "pop-small"),
  c(WATER + 0.1, "pop-small"),
  c(WATER + 0.2, "whoosh-soft", 0.8, 0.3),
  c(FOOD + 0.15, "pop-small"),
  c(FOOD + 0.7, v("honk-ask", 3), 0.7, 0.4),
  ...each(SWEEPS, "swipe", 0.5, 0.35),
  c(WARM, "heavenly-shimmer", 3, 0.6),
  c(GM.start + 0.2, "footsteps", 1.4, 0.4),
  c(GLAD, "pop-small"),
  c(W(165, "little", 1), "ding", 1.5, 0.4),
  c(SMILE, "heavenly-shimmer1", 3, 0.8),
  c(SMILE + 0.1, "pop"),
  c(VISIT.start - 0.15, "swipe", 0.5, 0.6),
  c(VISIT.start + 0.1, "footsteps", 2.6, 0.5),
  ...each(KID_IN.map(([, a]) => a), "pop-small", 0.6, 0.6),
  c(SIT_AT + 0.2, "boing", 0.6, 0.3),
  c(ASK.start - 0.2, "whoosh-soft", 0.6, 0.4),
  c(W(169, "important"), "ding"),
  c(WHAT.start, "pop-small"),
  c(W(171, "busy") - 0.2, "pop"),
  c(W(171, "more"), "coins", 1.2, 0.5),
  c(W(171, "thankful"), "heavenly-shimmer2", 2.5, 0.6),
  c(W(172, "dreams") - 0.1, "pop"),
  c(W(172, "dreams"), "ding", 1.2, 0.5),
  c(COURSE1.start, "pop-small"),
  c(W(174, "nice") - 0.1, "pop"),
  c(COURSE2.start, "pop-small"),
  c(W(176, "problem"), "boing", 0.6, 0.4),
  c(W(177, "thank") - 0.15, "pop"),
  c(W(177, "thank"), "heavenly-shimmer", 2.5, 0.6),
  c(W(178, "happy") - 0.1, "pop"),
  c(EXACTLY.start, "ding"),
  c(W(180, "golden") - 0.1, "pop"),
  c(W(180, "golden"), "heavenly-shimmer1", 2, 0.5),
  c(HAHA.start, "pop-small"),
  c(W(181, "another"), "ding", 1.2, 0.4),
  c(W(183, "laughed"), "jackpot", 2.5, 0.45),
  ...[0, 1, 2, 3].map((i) => c(W(183, "laughed") + 0.2 + i * 0.45, "boing", 0.5, 0.3)),
];
