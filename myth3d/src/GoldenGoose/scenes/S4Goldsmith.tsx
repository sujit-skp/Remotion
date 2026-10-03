import React from "react";
import { Sparkle } from "../../GaneshRace/shapes";
import { ol } from "../cast";
import { Cue, c, each, v } from "../cues";
import { Magnifier, SCALES_AT, Scales, Shop } from "../interiors";
import { Burst, Coin, CoinBag, Dust, GoldenEgg, Hearts, NameTag, Question, Twinkles, VegBasket, Word } from "../props";
import { Actors, Cam, Opts, camAt, drift, stage, walker } from "../stage";
import { FONT, G, Pt, bump, clamp01, easeOut, hold, pop, qbez, ramp, track, window4 } from "../theme";
import { L, Name, S, W } from "../timing";
import { FARM_S, Farm, Outdoor, SKY, SPOT, skyAt } from "../world";
import { SceneProps } from "./S1Hook";

// 4. The Goldsmith — Jack wraps the egg in his scarf, hurries to the village; the goldsmith examines it (turns it, taps it — tink,
// tink — weighs it, magnifier); "Pure gold?" … "very, very, very sure!"; Jack nearly falls off his stool; a bag of coins;
// home: the roof fixed, plenty of food, brand new boots with no holes.
const START = S(4).start;
const WRAP = L(33, "NARRATOR");
const WRAPPED = W(33, "wrapped");
const SCARF = W(33, "scarf");
const HURRY = W(33, "hurried");
const SMITH = W(33, "goldsmith");
const GM = L(34, "GOLDSMITH");
const SHOW = L(35, "JACK");
const EXAM = L(36, "NARRATOR");
const TURNED = W(36, "turned");
const TAPPED = W(36, "tapped");
const TINK = [W(36, "Tink"), W(36, "tink")];
const WEIGHED = W(36, "weighed");
const MAG = L(37, "NARRATOR");
const BIG = W(37, "big");
const HMM = W(37, "Hmmm");
const BREATH = L(38, "NARRATOR");
const FINALLY = W(38, "Finally");
const LOOKUP = W(38, "looked");
const PURE = L(39, "GOLDSMITH");
const J1 = L(40, "JACK");
const G1 = L(41, "GOLDSMITH");
const J2 = L(42, "JACK");
const G2 = L(43, "GOLDSMITH");
const J3 = L(44, "JACK");
const G3 = L(45, "GOLDSMITH");
const VERY = [W(45, "very", 0), W(45, "very", 1), W(45, "very", 2)];
const FELL = L(46, "NARRATOR");
const BOUGHT = W(46, "bought");
const BAG = W(46, "bag");
const COINS = W(46, "coins");
const THANKS = L(47, "JACK");
const HOME = L(48, "NARRATOR");
const SMILE = W(48, "smile");
const FIRST = W(48, "For");
const MONEY = W(48, "money");
const ROOF = W(48, "roof");
const FIX = W(48, "fix");
const FOOD = W(48, "food");
const PLENTY = W(48, "buy");
const NEW = W(48, "new");
const BOOTS = W(48, "boots");
const WITH = W(48, "With");
const HOLES = W(48, "holes");

const VILLAGE_AT = HURRY + 0.55; // cut to the village street
const SHOP_AT = WRAP.end; // cut inside the shop

// ---------------------------------------------------------------- props drawn for this scene
// Jack's red spotted scarf: k = 0 a flat cloth (egg on it), 1 = tied into a bundle. Origin at the bottom centre.
const DOTS: Pt[] = [
  [-22, -30],
  [18, -46],
  [10, -14],
  [-28, -56],
  [32, -22],
  [-4, -62],
];
const Bundle: React.FC<{ readonly k: number; readonly id: string }> = ({ k, id }) => (
  <g>
    {k < 1 && (
      <g opacity={1 - clamp01((k - 0.7) / 0.3)}>
        <path d="M-96 0 L-34 -16 L0 -30 L34 -16 L96 0 L34 14 L0 22 L-34 14Z" fill={G.bandana} {...ol(G.bandana, 2.4)} />
        {[-60, -20, 24, 62, 0].map((x, i) => (
          <circle key={i} cx={x} cy={i === 4 ? 10 : -2 + (i % 2) * 6} r={4} fill="#ffffff" />
        ))}
      </g>
    )}
    {k > 0 && (
      <g>
        <defs>
          <clipPath id={id}>
            <rect x={-80} y={-112 * k + 6} width={160} height={124} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${id})`}>
          <path d="M-46 0 Q-66 -36 -34 -66 Q-22 -74 -14 -74 L-32 -98 Q-14 -98 0 -84 Q14 -98 32 -98 L14 -74 Q22 -74 34 -66 Q66 -36 46 0 Q0 10 -46 0Z" fill={G.bandana} {...ol(G.bandana, 2.4)} />
          {DOTS.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={4.5} fill="#ffffff" />
          ))}
          <circle cx={0} cy={-76} r={10} fill={G.bandana} {...ol(G.bandana, 2)} />
        </g>
      </g>
    )}
  </g>
);

// A tiny jeweller's hammer: handle along +x from the hand, head at the end
const Hammer: React.FC<{ readonly rot: number }> = ({ rot }) => (
  <g transform={`rotate(${rot})`}>
    <rect x={0} y={-5} width={100} height={10} rx={5} fill="#a8764a" {...ol("#a8764a", 1.8)} />
    <rect x={92} y={-20} width={20} height={40} rx={5} fill="#c9ccd6" {...ol("#c9ccd6", 1.8)} />
  </g>
);

// A wooden stool, seat top 58 above the floor (origin at the floor, centre)
const Stool: React.FC = () => (
  <g>
    <path d="M-70 0 L-50 -50 M70 0 L50 -50" stroke="#8b5a2b" strokeWidth={14} strokeLinecap="round" />
    <path d="M-60 -24 L60 -24" stroke="#8b5a2b" strokeWidth={8} strokeLinecap="round" />
    <rect x={-96} y={-66} width={192} height={22} rx={10} fill="#c08a55" {...ol("#c08a55")} />
  </g>
);

// Plenty of food: the vegetable basket with a loaf and apples on top
const FoodBasket: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <VegBasket />
    <ellipse cx={-6} cy={24} rx={42} ry={20} fill="#e9a03b" {...ol("#e9a03b", 2)} />
    <path d="M-30 18 l10 -10 M-12 14 l10 -10 M6 14 l10 -10" stroke="#c97a22" strokeWidth={4} strokeLinecap="round" />
    <circle cx={-56} cy={30} r={16} fill="#ef5a4a" {...ol("#ef5a4a", 1.8)} />
    <circle cx={50} cy={30} r={15} fill="#ef5a4a" {...ol("#ef5a4a", 1.8)} />
    <circle cx={-61} cy={25} r={4} fill="#ffffff" opacity={0.7} />
  </g>
);

// ---------------------------------------------------------------- the village street (houses + the goldsmith's shop)
const HOUSES = [
  { x: -120, w: 360, h: 430, wall: "#ffd9a8", roof: "#e86a4a" },
  { x: 380, w: 330, h: 500, wall: "#cde8c6", roof: "#5f9ec6" },
  { x: 850, w: 360, h: 410, wall: "#fbe3ef", roof: "#c06a9a" },
  { x: 2120, w: 360, h: 450, wall: "#fff1c4", roof: "#d9783a" },
];
const SHOP_X = 1560;
const BASE_Y = 870;
const Street: React.FC<{ readonly t: number; readonly door: number }> = ({ t, door }) => (
  <g>
    {/* cobbled road */}
    <rect x={-1200} y={BASE_Y} width={4800} height={400} fill="#e8d6b0" />
    {new Array(80).fill(true).map((_, i) => {
      const r = i % 4;
      const x = -900 + Math.floor(i / 4) * 170 + r * 40;
      return <ellipse key={i} cx={x} cy={BASE_Y + 30 + r * 50} rx={34 + r * 4} ry={12 + r * 2} fill="#dcc79c" {...ol("#dcc79c", 1.6)} />;
    })}
    {HOUSES.map((h, i) => (
      <g key={i} transform={`translate(${h.x} ${BASE_Y})`}>
        <rect x={-h.w / 2} y={-h.h} width={h.w} height={h.h} fill={h.wall} {...ol(h.wall)} />
        <path d={`M${-h.w / 2 - 40} ${-h.h + 6} L0 ${-h.h - 170} L${h.w / 2 + 40} ${-h.h + 6}Z`} fill={h.roof} {...ol(h.roof)} />
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M${-h.w / 2 + 10 + k * 40} ${-h.h - 20 - k * 40} L${h.w / 2 - 10 - k * 40} ${-h.h - 20 - k * 40}`} stroke="#ffffff" strokeWidth={3} opacity={0.25} />
        ))}
        <rect x={h.w / 4 - 10} y={-h.h - 140} width={36} height={80} fill="#b4aa9b" {...ol("#b4aa9b")} />
        {[-1, 1].map((sd) => (
          <g key={sd} transform={`translate(${sd * h.w * 0.26} ${-h.h + 120})`}>
            <rect x={-40} y={-44} width={80} height={88} rx={8} fill="#cfe9f2" {...ol("#8a6a4c", 3)} />
            <path d="M0 -44 L0 44 M-40 0 L40 0" stroke="#8a6a4c" strokeWidth={5} />
            <rect x={-48} y={44} width={96} height={18} rx={6} fill="#9a6b4a" {...ol("#9a6b4a")} />
            {[-30, -10, 10, 30].map((fx, k) => (
              <circle key={k} cx={fx} cy={42} r={9} fill={["#ff8fa8", "#ffd86b", "#c3a6ff", "#ffb07a"][(k + i) % 4]} {...ol(["#ff8fa8", "#ffd86b", "#c3a6ff", "#ffb07a"][(k + i) % 4], 1.6)} />
            ))}
          </g>
        ))}
        <path d="M-50 0 L-50 -150 Q0 -200 50 -150 L50 0Z" fill="#9a6b4a" {...ol("#9a6b4a")} />
        <circle cx={30} cy={-70} r={6} fill={G.gold} />
      </g>
    ))}
    {/* the goldsmith's shop */}
    <g transform={`translate(${SHOP_X} ${BASE_Y})`}>
      <rect x={-260} y={-540} width={520} height={540} fill="#9d8ce0" {...ol("#9d8ce0")} />
      <path d="M-300 -534 L-240 -640 L240 -640 L300 -534Z" fill="#5f4f9e" {...ol("#5f4f9e")} />
      {/* striped awning */}
      {new Array(8).fill(true).map((_, i) => (
        <path key={i} d={`M${-260 + i * 65} -300 L${-195 + i * 65} -300 L${-195 + i * 65} -250 Q${-227 + i * 65} -228 ${-260 + i * 65} -250Z`} fill={i % 2 ? "#ffffff" : "#e8473c"} {...ol(i % 2 ? "#f1e3e3" : "#e8473c", 2)} />
      ))}
      {/* sign board */}
      <rect x={-210} y={-480} width={420} height={110} rx={18} fill="#5a3a22" {...ol("#5a3a22")} />
      <rect x={-196} y={-466} width={392} height={82} rx={12} fill="none" stroke={G.gold} strokeWidth={4} />
      <text y={-405} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={58} fill={G.gold}>
        GOLDSMITH
      </text>
      {/* hanging ring sign */}
      <path d="M260 -420 L340 -420 M320 -420 L320 -396" stroke="#5a3a22" strokeWidth={8} strokeLinecap="round" />
      <g transform={`translate(320 -340) rotate(${Math.sin(t * 2) * 5} 0 -50)`}>
        <circle r={40} fill="none" stroke={G.gold} strokeWidth={14} />
        <path d="M-14 -50 L0 -70 L14 -50 L0 -38Z" fill="#7fd3ff" {...ol("#7fd3ff", 2)} />
      </g>
      {/* display window with rings */}
      <g transform="translate(110 -130)">
        <rect x={-110} y={-90} width={220} height={170} rx={10} fill="#cfe9f2" {...ol("#8a6a4c", 4)} />
        {[-60, 0, 60].map((x, i) => (
          <g key={i}>
            <rect x={x - 22} y={20} width={44} height={40} rx={6} fill="#6a5acd" {...ol("#6a5acd", 1.6)} />
            <circle cx={x} cy={8} r={14} fill="none" stroke={G.goldMid} strokeWidth={6} />
          </g>
        ))}
      </g>
      {/* door (swings open) with the bell */}
      <path d="M-200 0 L-200 -220 Q-130 -270 -60 -220 L-60 0Z" fill="#3a2418" {...ol("#3a2418")} />
      <g transform={`translate(-200 0) scale(${1 - door * 0.75} 1)`}>
        <path d="M0 0 L0 -220 Q70 -270 140 -220 L140 0Z" fill="#6a4a9a" {...ol("#6a4a9a")} />
        <rect x={30} y={-200} width={80} height={70} rx={8} fill="#cfe9f2" {...ol("#8a6a4c", 2)} />
        <circle cx={118} cy={-110} r={7} fill={G.gold} />
      </g>
      <g transform={`translate(-70 -250) rotate(${Math.sin(t * 18) * 30 * door})`}>
        <path d="M0 0 L0 14" stroke="#8a7a6a" strokeWidth={3} />
        <path d="M-12 34 Q-12 14 0 14 Q12 14 12 34Z" fill={G.gold} {...ol(G.gold)} />
      </g>
    </g>
  </g>
);

// ---------------------------------------------------------------- shot 1: on the farm, Jack wraps the egg in his scarf and hurries off
const WrapShot: React.FC<SceneProps> = ({ t }) => {
  const j = walker(t, [
    [HURRY - 0.05, 880],
    [VILLAGE_AT + 0.3, 1500],
  ]);
  const cam = drift(
    camAt(t, [
      [START, { x: 880, y: 760, z: 2.0 }],
      [WRAPPED, { x: 880, y: 780, z: 2.35 }],
      [HURRY, { x: 900, y: 770, z: 2.2 }],
      [VILLAGE_AT, { x: 1080, y: 740, z: 1.7 }],
    ]),
    t,
    0.6,
  );
  const k = easeOut(ramp(t, WRAPPED, WRAPPED + 0.7));
  const running = t > HURRY - 0.05;
  const held = (
    <g transform="translate(0 30) scale(0.8)">
      {k < 0.95 && (
        <g transform="translate(0 -4)">
          <GoldenEgg s={0.95} glow={0.6 * (1 - k)} t={t} rays={(1 - k) * 0.5} />
        </g>
      )}
      <Bundle k={k} id="ggWrapA" />
    </g>
  );
  const cast = stage(t, [
    [
      "JACK",
      j.x,
      935,
      {
        s: FARM_S.JACK,
        face: running ? 1 : 1,
        walk: j.walk,
        phase: j.phase * 1.4,
        armL: -10,
        armR: -10,
        elbowL: running ? -60 : -100,
        elbowR: running ? -60 : -100,
        holdBoth: held,
        lean: running ? 8 : 0,
        lookAt: running ? [1, 0] : { at: [880, 790] },
        happy: t > SCARF && t < HURRY ? true : undefined,
      },
    ],
  ]);
  return (
    <Farm
      t={t}
      cam={cam}
      sky={SKY.day}
      children={
        <>
          <Actors list={cast} t={t} />
          <Burst x={880} y={800} t={t} at={WRAPPED + 0.65} s={0.5} />
          <Dust x={j.x - 40} y={935} t={t} at={HURRY + 0.05} s={0.6} />
        </>
      }
    />
  );
};

// ---------------------------------------------------------------- shot 2: the village street, Jack runs to the goldsmith's door
const VillageShot: React.FC<SceneProps> = ({ t }) => {
  const DOOR_X = SHOP_X - 130;
  const j = walker(t, [
    [VILLAGE_AT, 60],
    [SMITH - 0.1, DOOR_X],
  ]);
  const cam = drift(
    camAt(t, [
      [VILLAGE_AT, { x: 620, y: 620, z: 1.0 }],
      [SMITH - 0.3, { x: 1380, y: 600, z: 1.05 }],
      [SHOP_AT, { x: 1440, y: 590, z: 1.2 }],
    ]),
    t,
    0.6,
  );
  const door = ramp(t, SMITH + 0.3, SMITH + 0.6);
  const cast = stage(t, [
    [
      "JACK",
      j.x,
      990,
      {
        s: 0.62,
        face: 1,
        walk: j.walk,
        phase: j.phase * 1.3,
        armL: -10,
        armR: -10,
        elbowL: -60,
        elbowR: -60,
        holdBoth: (
          <g transform="translate(0 30) scale(0.8)">
            <Bundle k={1} id="ggWrapB" />
          </g>
        ),
        lean: j.walk > 0.3 ? 8 : 0,
        lookAt: t > SMITH - 0.3 ? { at: [SHOP_X, 450] } : [1, 0],
        happy: j.walk > 0.3 && Math.sin(t * 9) > 0 ? true : undefined,
        expr: "grin",
      },
    ],
  ]);
  return (
    <Outdoor
      t={t}
      cam={cam}
      sky={SKY.day}
      behind={<Street t={t} door={door} />}
      children={
        <>
          <Actors list={cast} t={t} />
          <Twinkles x={SHOP_X} y={BASE_Y - 430} t={t} r={240} n={5} s={ramp(t, SMITH - 0.2, SMITH + 0.2)} />
          <Sparkle x={SHOP_X + 320} y={BASE_Y - 400} s={window4(t, SMITH - 0.1, SMITH + 0.1, SMITH + 0.6, SMITH + 0.8) * 1.2} rot={t * 120} />
        </>
      }
    />
  );
};

// ---------------------------------------------------------------- shot 3: inside the shop
const STOOL: Pt = [500, 990];
const GS: Pt = [1200, 960];
const COUNTER_Y = 778; // top of the counter
const CLOTH_AT: Pt = [890, COUNTER_Y];
const BAG_AT: Pt = [960, COUNTER_Y - 70];
const LENS: Pt = [1370, 655];
const PUT = SHOW.start + 0.6; // the bundle goes on the counter
const OPEN = W(35, "show");
const TAKE = EXAM.start + 0.15; // the goldsmith takes the egg
const SIT = EXAM.start + 0.8;
const ON_PAN = WEIGHED + 0.2;
const MAG_IN = BIG - 0.4;
const MAG_OUT = LOOKUP - 0.1;
const UP = FELL.start + 1.85; // Jack is back on his feet
const OFF_PAN = BOUGHT;
const BAG_DROP = BAG;
const BAG_TAKE = THANKS.start - 0.2;
const HITS = [TAPPED + 0.18, W(36, "it", 1) + 0.05, TINK[0], TINK[1]];

const JX: [number, number][] = [
  [SHOP_AT, 140],
  [GM.start + 1.1, 620],
  [PUT - 0.5, 620],
  [PUT - 0.2, 700],
  [TAKE, 700],
  [SIT, STOOL[0]],
  [UP + 0.3, STOOL[0]],
  [BOUGHT, 660],
];

const SHOP_CAM: [number, Cam][] = [
  [SHOP_AT, { x: 760, y: 600, z: 1.0 }],
  [GM.start + 1.2, { x: 860, y: 600, z: 1.05 }],
  [SHOW.start, { x: 880, y: 610, z: 1.1 }],
  [PUT + 0.1, { x: 900, y: 640, z: 1.35 }],
  [EXAM.start, { x: 910, y: 650, z: 1.4 }],
  [TAKE + 0.7, { x: 1120, y: 620, z: 1.6 }],
  [TURNED - 0.3, { x: 1170, y: 640, z: 1.85 }],
  [TAPPED - 0.5, { x: 1170, y: 640, z: 1.9 }],
  [TAPPED, { x: 1180, y: 660, z: 2.3 }],
  [WEIGHED - 0.3, { x: 1180, y: 660, z: 2.35 }],
  [ON_PAN + 0.2, { x: 1330, y: 640, z: 2.0 }],
  [MAG.start, { x: 1340, y: 640, z: 2.05 }],
  [BIG + 0.3, { x: 1330, y: 630, z: 2.3 }],
  [BREATH.start - 0.1, { x: 1320, y: 625, z: 2.5 }],
  // cut: Jack holds his breath
  [BREATH.start - 0.1, { x: 520, y: 650, z: 2.3 }],
  [FINALLY, { x: 520, y: 650, z: 2.45 }],
  [LOOKUP, { x: 860, y: 620, z: 1.15 }],
  [PURE.start - 0.1, { x: 860, y: 620, z: 1.15 }],
  // the "pure gold?" back-and-forth: cuts between the two faces, each a little closer
  [PURE.start - 0.1, { x: 1170, y: 620, z: 1.9 }],
  [J1.start - 0.1, { x: 1170, y: 615, z: 2.1 }],
  [J1.start - 0.1, { x: 530, y: 650, z: 2.0 }],
  [G1.start - 0.1, { x: 530, y: 650, z: 2.1 }],
  [G1.start - 0.1, { x: 1170, y: 620, z: 2.1 }],
  [J2.start - 0.1, { x: 1170, y: 615, z: 2.2 }],
  [J2.start - 0.1, { x: 535, y: 650, z: 2.3 }],
  [G2.start - 0.1, { x: 535, y: 650, z: 2.4 }],
  [G2.start - 0.1, { x: 1170, y: 620, z: 2.3 }],
  [J3.start - 0.1, { x: 1170, y: 615, z: 2.4 }],
  [J3.start - 0.1, { x: 540, y: 655, z: 2.6 }],
  [G3.start - 0.1, { x: 540, y: 655, z: 2.8 }],
  [G3.start - 0.1, { x: 1150, y: 580, z: 1.8 }],
  [VERY[0], { x: 1160, y: 590, z: 1.95 }],
  [VERY[1], { x: 1165, y: 595, z: 2.1 }],
  [VERY[2], { x: 1170, y: 600, z: 2.3 }],
  [FELL.start - 0.1, { x: 1170, y: 600, z: 2.4 }],
  // wide: Jack nearly falls off his stool
  [FELL.start - 0.1, { x: 760, y: 620, z: 1.15 }],
  [BOUGHT - 0.3, { x: 780, y: 620, z: 1.15 }],
  [BAG - 0.4, { x: 900, y: 620, z: 1.35 }],
  [COINS + 0.2, { x: 920, y: 610, z: 1.45 }],
  [THANKS.start, { x: 820, y: 620, z: 1.4 }],
  [HOME.start, { x: 780, y: 620, z: 1.3 }],
];

const ShopShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, SHOP_CAM), t, 0.6);
  const j = walker(t, JX, 30);
  const seated = t > SIT && t < UP;
  // the near-fall: Jack and his stool tip back about the back leg, then swing upright
  const fall = track(t, [
    [FELL.start + 0.15, 0],
    [W(46, "nearly"), -10],
    [W(46, "fell") + 0.05, -48],
    [W(46, "chair"), -56],
    [UP - 0.25, 6],
    [UP, 0],
  ]);
  const wobble = t > FELL.start && t < W(46, "nearly") ? Math.sin(t * 30) * 4 : 0;
  const tipA = fall + wobble;
  const breath = hold(t, BREATH.start - 0.1, BREATH.start, FINALLY, FINALLY + 0.3);
  const bagHeld = t > BAG_TAKE;
  const thanksHop = Math.max(bump(t, W(47, "Thank", 0), W(47, "Thank", 0) + 0.35), bump(t, W(47, "Thank", 1), W(47, "Thank", 1) + 0.35));
  const flail = t > W(46, "nearly") && t < UP - 0.2;
  const asking = (t > J1.start && t < J1.end + 0.3) || (t > J2.start && t < J2.end + 0.3) || (t > J3.start && t < J3.end + 0.3);
  const plead = t > J3.start - 0.1 && t < J3.end + 0.3;
  const presenting = t > OPEN && t < EXAM.start;
  const carrying = t < PUT - 0.3;
  const placing = t >= PUT - 0.3 && t < PUT;

  // the goldsmith's hands through the examination
  const inHands = t > TAKE + 0.5 && t < TAPPED - 0.3; // holdBoth: examine + turn over
  const tapping = t >= TAPPED - 0.3 && t < WEIGHED;
  const toScales = t > WEIGHED - 0.2 && t < LOOKUP;
  const magnifying = t > MAG.start && t < MAG_OUT + 0.1;
  const eggHeldG = t > OFF_PAN; // bought: he keeps the egg
  const giving = t > BAG - 0.6 && t < BAG_DROP;
  const waving = t > THANKS.start && t < HOME.start + 0.5;
  const turnRot = 360 * easeOut(ramp(t, TURNED, TURNED + 0.9));
  const swing = 26 * (1 - Math.max(...HITS.map((h) => bump(t, h - 0.16, h + 0.1))));
  const smallEgg = (rot = 0) => (
    <g transform="translate(0 8)">
      <GoldenEgg s={0.8} rot={rot} glow={0.4} t={t} />
    </g>
  );

  const gsOpts: Opts = {
    face: toScales ? 1 : -1,
    lookAt: inHands || tapping ? { at: [GS[0] - 5, 720] } : magnifying ? { at: LENS } : toScales ? { at: [1360, 690] } : t > TAKE - 0.4 && t < TAKE + 0.5 ? { at: CLOTH_AT } : undefined,
    armL: inHands ? -10 : tapping ? 10 : eggHeldG ? -10 : undefined,
    elbowL: inHands ? -100 : tapping ? -100 : eggHeldG ? -100 : undefined,
    armR: inHands ? -10 : tapping ? 10 : t > TAKE - 0.4 && t <= TAKE + 0.5 ? 70 : t > WEIGHED - 0.2 && t < ON_PAN + 0.2 ? 75 : magnifying ? 40 : giving ? 70 : waving ? 150 + Math.sin(t * 10) * 18 : undefined,
    elbowR: inHands ? -100 : tapping ? -40 : t > TAKE - 0.4 && t <= TAKE + 0.5 ? 10 : t > WEIGHED - 0.2 && t < ON_PAN + 0.2 ? 10 : magnifying ? -90 : giving ? 10 : waving ? 10 : undefined,
    holdBoth: inHands ? smallEgg(turnRot) : undefined,
    holdL: tapping || eggHeldG ? smallEgg(0) : undefined,
    holdR: tapping ? (
      <g transform="translate(0 -4)">
        <Hammer rot={-127 + swing} />
      </g>
    ) : giving ? (
      <g transform="translate(0 40) scale(0.8)">
        <CoinBag />
      </g>
    ) : undefined,
    big: magnifying ? 0.45 : t > PURE.start && t < PURE.end ? 0.2 : undefined,
    brow: t > LOOKUP && t < PURE.start + 0.5 ? 0.8 : undefined,
    tilt: t > HMM - 0.1 && t < BREATH.start ? Math.sin(t * 5) * 8 : undefined,
    hop: Math.max(...VERY.map((a) => bump(t, a, a + 0.3))) * 22,
    happy: t > COINS && t < HOME.start ? true : undefined,
  };
  const jackOpts: Opts = {
    face: 1,
    walk: seated ? 0 : j.walk,
    phase: j.phase,
    seat: seated ? 1 : 0,
    armL: carrying ? -10 : presenting ? 70 : flail ? 150 + Math.sin(t * 14) * 25 : bagHeld ? -10 : plead ? -30 : seated ? -20 : undefined,
    elbowL: carrying ? -60 : presenting ? 10 : flail ? 10 : bagHeld ? -60 : plead ? -110 : seated ? -40 : undefined,
    armR: carrying ? -10 : placing ? 72 : presenting ? 70 : flail ? 150 + Math.sin(t * 14 + 1) * 25 : bagHeld ? -10 : plead ? -30 : seated ? -20 : undefined,
    elbowR: carrying ? -60 : placing ? 8 : presenting ? 10 : flail ? 10 : bagHeld ? -60 : plead ? -110 : seated ? -40 : undefined,
    holdBoth: carrying ? (
      <g transform="translate(0 30) scale(0.8)">
        <Bundle k={1} id="ggWrapC" />
      </g>
    ) : bagHeld ? (
      <g transform="translate(0 40)">
        <CoinBag s={0.95} />
      </g>
    ) : undefined,
    holdR: placing ? (
      <g transform="translate(0 30) scale(0.8)">
        <Bundle k={1} id="ggWrapD" />
      </g>
    ) : undefined,
    lean: breath > 0.1 || flail ? 0 : seated && t > TAKE ? (plead ? 12 : asking ? 8 : 5) : 0,
    lookAt: breath > 0.1 ? "GOLDSMITH" : seated && t < LOOKUP ? { at: t > ON_PAN ? [1360, 680] : [GS[0], 720] } : undefined,
    wide: breath > 0.1 ? 1 : flail ? 1 : asking ? 0.7 : t > OPEN && t < OPEN + 1 ? 0.5 : undefined,
    big: t > PURE.end - 0.6 && t < J1.end + 0.2 ? 0.7 : plead ? 0.5 : undefined,
    expr: breath > 0.1 ? "flat" : flail ? "o" : t > J1.start && t < J1.end ? "o" : bagHeld || (t > UP && t < BAG_TAKE) ? "grin" : undefined,
    mouth: breath > 0.1 ? 0 : undefined,
    hop: (t > J1.start && t < J1.start + 0.4 ? bump(t, J1.start, J1.start + 0.4) * 30 : 0) + thanksHop * 45 + (t > UP - 0.3 && t < UP + 0.2 ? bump(t, UP - 0.3, UP + 0.2) * 40 : 0),
    happy: bagHeld && Math.sin(t * 6) > 0 ? true : t > COINS && t < BAG_TAKE ? true : undefined,
  };

  const list: [Name, number, number, Opts][] = [
    ["GOLDSMITH", GS[0], GS[1], gsOpts],
    ["JACK", seated ? STOOL[0] : j.x, STOOL[1], jackOpts],
  ];
  const cast = stage(t, list);
  const gsList = cast.filter((a) => a.name === "GOLDSMITH");
  const jackList = cast.filter((a) => a.name === "JACK");

  // the egg on the counter (out of the opened scarf), then flying to the goldsmith's hands
  const eggOnCloth = t > OPEN - 0.05 && t < TAKE + 0.5;
  const flyU = easeOut(ramp(t, TAKE, TAKE + 0.5));
  const eggFly = qbez([CLOTH_AT[0], CLOTH_AT[1] - 4], [1060, 640], [GS[0], 740], flyU);
  const clothK = t < OPEN ? 1 : 1 - easeOut(ramp(t, OPEN, OPEN + 0.35));
  // scales
  const onPan = t > ON_PAN - 0.25 && t < OFF_PAN;
  const panDrop = 1 - easeOut(ramp(t, ON_PAN - 0.25, ON_PAN));
  const tip = onPan ? 0.5 * ramp(t, ON_PAN - 0.05, ON_PAN) + (t > ON_PAN ? 0.45 * Math.exp(-(t - ON_PAN) * 3) * Math.cos((t - ON_PAN) * 13) : 0) : t > OFF_PAN ? 0.4 * Math.exp(-(t - OFF_PAN) * 3) * Math.cos((t - OFF_PAN) * 13) : 0;
  const magS = window4(t, MAG_IN, MAG_IN + 0.3, MAG_OUT - 0.2, MAG_OUT + 0.1);
  const bagOn = t > BAG_DROP && t < BAG_TAKE;
  const bagSquash = 1 + bump(t, BAG_DROP, BAG_DROP + 0.25) * 0.15;

  // Jack's head (seated) for the held-breath cheeks
  const cheekY = STOOL[1] + (-398 + 66) * 0.9;

  return (
    <Shop
      t={t}
      cam={cam}
      bell={hold(t, SHOP_AT, SHOP_AT + 0.1, SHOP_AT + 1.2, SHOP_AT + 1.6)}
      behind={<Actors list={gsList} t={t} />}
      onCounter={
        <g>
          <g transform={`translate(${SCALES_AT[0]} ${SCALES_AT[1]})`}>
            <Scales
              tip={tip}
              left={
                onPan ? (
                  <g transform={`translate(0 ${-panDrop * 60})`}>
                    <GoldenEgg s={0.62} glow={0.4} t={t} />
                  </g>
                ) : undefined
              }
            />
          </g>
          {t > PUT && t < TAKE + 0.5 && (
            <g transform={`translate(${CLOTH_AT[0]} ${CLOTH_AT[1]}) scale(0.8)`}>
              {eggOnCloth && (
                <g transform="translate(0 -4)">
                  <GoldenEgg s={0.95} glow={0.7} rays={window4(t, OPEN, OPEN + 0.3, TAKE - 0.3, TAKE)} t={t} />
                </g>
              )}
              {t < OPEN + 0.4 && <Bundle k={clothK} id="ggWrapE" />}
            </g>
          )}
          {t > PUT && t >= TAKE + 0.5 && t < UP && (
            <g transform={`translate(${CLOTH_AT[0]} ${CLOTH_AT[1]}) scale(0.8)`}>
              <Bundle k={0} id="ggWrapF" />
            </g>
          )}
          {flyU > 0 && flyU < 1 && (
            <g transform={`translate(${eggFly[0]} ${eggFly[1]})`}>
              <GoldenEgg s={0.72} glow={0.5} rot={flyU * 200} t={t} />
            </g>
          )}
          {bagOn && (
            <g transform={`translate(${BAG_AT[0]} ${BAG_AT[1] + 70}) scale(${bagSquash} ${2 - bagSquash}) translate(0 -70)`}>
              <CoinBag />
            </g>
          )}
        </g>
      }
      overlay={null}
      children={
        <>
          <g transform={`rotate(${tipA} ${STOOL[0] - 80} ${STOOL[1]})`}>
            <g transform={`translate(${STOOL[0]} ${STOOL[1]})`}><Stool /></g>
            <Actors list={jackList} t={t} />
          </g>
          {/* puffed cheeks: Jack holds his breath */}
          {breath > 0.05 &&
            [-36, 70].map((dx, i) => (
              <g key={i} transform={`translate(${STOOL[0] + dx * 0.9 + (i ? 8 : -8)} ${cheekY + 4}) scale(${breath})`}>
                <circle r={26} fill={G.skin} {...ol(G.skin, 2)} />
                <ellipse cx={0} cy={4} rx={15} ry={9} fill={G.cheek} opacity={0.7} />
              </g>
            ))}
          {breath > 0.05 && (
            <g opacity={breath}>
              <path d={`M${STOOL[0] + 110} ${cheekY - 140} q-14 22 0 30 q14 -8 0 -30Z`} fill="#9fdcf5" {...ol("#9fdcf5", 2)} />
            </g>
          )}
          {/* the big magnifying glass over the egg on the scales */}
          {magS > 0.01 && (
            <g transform={`translate(${LENS[0]} ${LENS[1]}) scale(${magS}) translate(${-LENS[0]} ${-LENS[1]})`}>
              <g transform={`translate(${LENS[0] - 75} ${LENS[1] + 130})`}>
                <Magnifier
                  s={1.5}
                  rot={30}
                  inside={
                    <g transform="translate(0 -150) rotate(-30)">
                      <circle r={60} fill="#fff6d8" />
                      <g transform="translate(0 46)">
                        <GoldenEgg s={1.3} glow={0.8} t={t} rays={0.5} />
                      </g>
                    </g>
                  }
                />
              </g>
              <Twinkles x={LENS[0]} y={LENS[1]} t={t} r={110} n={4} s={ramp(t, BIG, BIG + 0.4)} />
            </g>
          )}
          {/* sparks + words */}
          {HITS.map((h, i) => (
            <Burst key={i} x={GS[0] - 4} y={GS[1] - 238 * 0.9} t={t} at={h} s={i < 2 ? 0.35 : 0.5} />
          ))}
          <Sparkle x={GS[0] - 30} y={GS[1] - 400} s={window4(t, W(36, "carefully"), W(36, "carefully") + 0.15, W(36, "carefully") + 0.6, W(36, "carefully") + 0.8)} rot={t * 140} />
          <Word x={1060} y={560} s={pop(t, TINK[0], 0.3) * (1 - ramp(t, WEIGHED - 0.4, WEIGHED - 0.2))} text="Tink!" size={64} color="#dff3ff" rot={-10} />
          <Word x={1300} y={520} s={pop(t, TINK[1], 0.3) * (1 - ramp(t, WEIGHED - 0.4, WEIGHED - 0.2))} text="tink!" size={58} color="#dff3ff" rot={8} />
          <Word x={1230} y={470} s={pop(t, HMM, 0.4) * (1 - ramp(t, BREATH.start - 0.3, BREATH.start - 0.1))} text="Hmmm…" size={60} color="#c9b8ff" rot={-4} />
          <Word x={STOOL[0] + 10} y={cheekY - 170} s={pop(t, W(38, "breath"), 0.3) * (1 - ramp(t, FINALLY, FINALLY + 0.2))} text="…!" size={56} color="#ffffff" rot={6} />
          <Word x={1180} y={420} s={pop(t, W(39, "gold"), 0.35) * (1 - ramp(t, J1.start - 0.15, J1.start - 0.1))} text="PURE GOLD!" size={70} color={G.gold} rot={-6} />
          <Question x={STOOL[0] + 130} y={480} s={hold(t, J1.start, J1.start + 0.2, G1.start - 0.15, G1.start - 0.1) + hold(t, J2.start, J2.start + 0.2, G2.start - 0.15, G2.start - 0.1)} t={t} />
          <Word x={STOOL[0] + 30} y={430} s={pop(t, W(44, "very", 0), 0.3) * (1 - ramp(t, G3.start - 0.15, G3.start - 0.1))} text="??" size={70} color="#ffcf3f" rot={8} />
          {VERY.map((a, i) => (
            <Word key={i} x={1000 + i * 110} y={420 - i * 40} s={pop(t, a, 0.3) * (1 - ramp(t, FELL.start - 0.15, FELL.start - 0.1))} text="VERY" size={52 + i * 10} color={["#ffd23f", "#ff8a3d", "#ff5c8a"][i]} rot={-10 + i * 9} />
          ))}
          <Word x={420} y={560} s={pop(t, W(46, "fell"), 0.3) * (1 - ramp(t, UP, UP + 0.2))} text="WHOA!" size={70} color="#7fd3ff" rot={-14} />
          <Dust x={STOOL[0]} y={STOOL[1]} t={t} at={UP - 0.1} s={0.7} />
          {/* coins burst out of the bag */}
          {t > COINS && t < COINS + 1.3 &&
            new Array(9).fill(true).map((_, i) => {
              const u = t - COINS;
              const vx = (i - 4) * 70;
              const x = BAG_AT[0] + vx * u;
              const y = BAG_AT[1] - 60 - 520 * u + 700 * u * u;
              return (
                <g key={i} transform={`translate(${x} ${Math.min(y, COUNTER_Y - 20)})`} opacity={1 - ramp(u, 1, 1.3)}>
                  <Coin s={0.7} spin={t * 7 + i} />
                </g>
              );
            })}
          <Twinkles x={BAG_AT[0]} y={BAG_AT[1] - 20} t={t} r={110} n={5} s={bagOn ? ramp(t, COINS - 0.2, COINS + 0.2) : 0} />
          <Burst x={CLOTH_AT[0]} y={CLOTH_AT[1] - 30} t={t} at={OPEN} s={0.8} />
          <Burst x={BAG_AT[0]} y={BAG_AT[1] - 10} t={t} at={COINS} s={0.9} />
          <Hearts x={j.x + 30} y={560} t={t} on={bagHeld ? 1 : 0} />
          <NameTag x={GS[0]} y={430} s={hold(t, GM.start + 0.1, GM.start + 0.4, SHOW.start - 0.2, SHOW.start + 0.1)} text="Goldsmith" color="#d9ccff" />
        </>
      }
    />
  );
};

// ---------------------------------------------------------------- shot 4: home — the roof fixed, plenty of food, new boots
const HX = 980; // where Jack stands in front of his cottage
const PATCHES: Pt[] = [
  [SPOT.house - 60 * 1.35, 790 - 330 * 1.35],
  [SPOT.house + 90 * 1.35, 790 - 303 * 1.35],
];
const KNOCKS = [FIX + 0.15, FIX + 0.45, ROOF + 0.05, ROOF + 0.4];
const HomeShot: React.FC<SceneProps> = ({ t }) => {
  const j = walker(t, [
    [HOME.start, 1780],
    [FIRST - 0.2, HX],
  ]);
  const cam = drift(
    camAt(t, [
      [HOME.start, { x: 1650, y: 720, z: 1.35 }],
      [SMILE - 0.2, { x: 1350, y: 740, z: 1.6 }],
      [FIRST - 0.2, { x: 1000, y: 720, z: 1.35 }],
      [MONEY + 0.2, { x: 980, y: 680, z: 1.3 }],
      [FIX + 0.1, { x: 700, y: 520, z: 1.15 }],
      [ROOF + 0.6, { x: 700, y: 520, z: 1.15 }],
      [FOOD - 0.2, { x: 960, y: 720, z: 1.5 }],
      [W(48, "and") + 0.1, { x: 980, y: 720, z: 1.5 }],
      [BOOTS - 0.3, { x: HX, y: 905, z: 3.1 }],
      [WITH - 0.1, { x: HX, y: 900, z: 3.2 }],
      [HOLES - 0.2, { x: HX, y: 790, z: 1.75 }],
      [S(5).start, { x: HX - 30, y: 760, z: 1.6 }],
    ]),
    t,
    0.7,
  );
  const sky = skyAt(t, [
    [HOME.start, SKY.day],
    [WITH, SKY.day],
    [S(5).start + 0.5, SKY.sunset],
  ]);
  const fixed = easeOut(ramp(t, FIX + 0.1, ROOF + 0.6));
  const newBoots = t > NEW + 0.25;
  const bagDown = t > FIX - 0.1;
  const basket = t > PLENTY + 0.1 && t < W(48, "and") + 0.1;
  const basketDown = t >= W(48, "and") + 0.1;
  const lift = hold(t, MONEY - 0.3, MONEY, FIX - 0.4, FIX - 0.1);
  const cheer = t > HOLES - 0.1;
  const hammerAt = KNOCKS.findIndex((k, i) => t > k - 0.3 && t < (KNOCKS[i + 1] ?? k + 0.6));
  const cast = stage(t, [
    [
      "JACK",
      j.x,
      935,
      {
        s: FARM_S.JACK,
        face: j.walk > 0.1 ? -1 : 1,
        walk: j.walk,
        phase: j.phase * 1.3,
        armL: basket ? -10 : cheer ? 160 : lift > 0.05 ? -10 + lift * 170 : !bagDown ? -10 : undefined,
        armR: basket ? -10 : cheer ? 160 : lift > 0.05 ? -10 + lift * 170 : !bagDown ? -10 : undefined,
        elbowL: basket ? -60 : cheer ? 10 : lift > 0.05 ? -60 + lift * 60 : !bagDown ? -60 : undefined,
        elbowR: basket ? -60 : cheer ? 10 : lift > 0.05 ? -60 + lift * 60 : !bagDown ? -60 : undefined,
        holdBoth: !bagDown ? (
          <g transform="translate(0 40)">
            <CoinBag s={0.95} />
          </g>
        ) : basket ? (
          <g transform="translate(0 -10)">
            <FoodBasket s={1.05} />
          </g>
        ) : undefined,
        expr: "grin",
        happy: (t < FIRST && Math.sin(t * 5) > 0) || (t > FOOD && t < FOOD + 0.6) || cheer ? true : undefined,
        lookAt: t > FIX && t < PLENTY ? [-0.4, -1] : t > NEW && t < WITH ? [0.1, 1] : undefined,
        newBoots,
        toes: newBoots ? 0 : hold(t, NEW - 0.6, NEW - 0.4, NEW + 0.1, NEW + 0.25),
        hop: bump(t, HOLES - 0.1, HOLES + 0.45) * 60 + bump(t, HOLES + 0.5, HOLES + 0.95) * 40,
      },
    ],
  ]);
  const hp = hammerAt >= 0 ? PATCHES[hammerAt < 2 ? 0 : 1] : PATCHES[0];
  const hk = hammerAt >= 0 ? KNOCKS[hammerAt] : 0;
  const hammerRot = hammerAt >= 0 ? -60 + 60 * easeOut(ramp(t, hk - 0.25, hk)) : 0;
  return (
    <Farm
      t={t}
      cam={cam}
      sky={sky}
      fixed={fixed}
      children={
        <>
          {bagDown && (
            <g transform={`translate(${HX + 110} 900)`}>
              <CoinBag s={0.5} />
            </g>
          )}
          {basketDown && (
            <g transform={`translate(${HX - 120} 880) scale(0.55)`}>
              <FoodBasket />
            </g>
          )}
          <Actors list={cast} t={t} />
          <Hearts x={j.x} y={640} t={t} on={window4(t, SMILE - 0.3, SMILE, FIRST - 0.3, FIRST)} />
          {/* coins showering out of the lifted bag */}
          {t > MONEY && t < MONEY + 1.2 &&
            new Array(8).fill(true).map((_, i) => {
              const u = t - MONEY;
              const x = HX + (i - 3.5) * 60 * u * 2;
              const y = 600 - 300 * u + 520 * u * u;
              return (
                <g key={i} transform={`translate(${x} ${y})`} opacity={1 - ramp(u, 0.9, 1.2)}>
                  <Coin s={0.45} spin={t * 7 + i} />
                </g>
              );
            })}
          <Burst x={HX} y={620} t={t} at={MONEY} s={0.7} />
          <Burst x={HX} y={820} t={t} at={PLENTY + 0.1} s={0.6} />
          {/* the roof repair: a busy little hammer, puffs of straw dust */}
          {hammerAt >= 0 && fixed < 1 && (
            <g transform={`translate(${hp[0] + 40} ${hp[1] - 30}) rotate(${hammerRot})`}>
              <rect x={-6} y={-90} width={12} height={90} rx={5} fill="#a8764a" {...ol("#a8764a", 1.8)} />
              <rect x={-30} y={-104} width={42} height={26} rx={5} fill="#9aa3b4" {...ol("#9aa3b4", 1.8)} />
            </g>
          )}
          {KNOCKS.map((k, i) => (
            <Dust key={i} x={PATCHES[i < 2 ? 0 : 1][0]} y={PATCHES[i < 2 ? 0 : 1][1] + 20} t={t} at={k} s={0.5} />
          ))}
          <Burst x={SPOT.house} y={420} t={t} at={ROOF + 0.6} s={1.2} />
          <Twinkles x={SPOT.house} y={380} t={t} r={260} n={6} s={window4(t, ROOF + 0.5, ROOF + 0.8, FOOD, FOOD + 0.3)} />
          {/* new boots */}
          <Burst x={HX} y={925} t={t} at={NEW + 0.25} s={0.6} />
          {[-16, 16].map((dx, i) => (
            <Sparkle key={i} x={HX + dx + (i ? 10 : -10)} y={915 - i * 10} s={window4(t, NEW + 0.3 + i * 0.15, NEW + 0.5 + i * 0.15, WITH + 0.4, WITH + 0.7) * 0.45} rot={t * 120} />
          ))}
          <Twinkles x={HX} y={920} t={t} r={50} n={4} s={window4(t, NEW + 0.3, NEW + 0.6, HOLES + 1, HOLES + 1.3) * 0.5} />
        </>
      }
      front={
        <g>
          <Word x={SPOT.house + 300} y={300} s={pop(t, KNOCKS[0], 0.3) * (1 - ramp(t, ROOF + 0.6, ROOF + 0.8))} text="Tap! Tap!" size={60} color="#ffb347" rot={-8} />
          <Word x={HX + 30} y={880} s={pop(t, BOOTS, 0.3) * (1 - ramp(t, WITH - 0.3, WITH - 0.1))} text="NEW!" size={30} color="#ff5c5c" rot={-8} />
          <Word x={HX + 20} y={600} s={pop(t, HOLES, 0.35)} text="No holes!" size={58} color="#ffd23f" rot={-6} />
        </g>
      }
    />
  );
};

export const S4Goldsmith: React.FC<SceneProps> = ({ t }) => {
  if (t < VILLAGE_AT) return <WrapShot t={t} />;
  if (t < SHOP_AT) return <VillageShot t={t} />;
  if (t < HOME.start - 0.05) return <ShopShot t={t} />;
  return <HomeShot t={t} />;
};

export const S4_CUES: Cue[] = [
  c(WRAPPED - 0.1, "swipe", 0.5, 0.6),
  c(WRAPPED + 0.6, "pop"),
  c(SCARF + 0.1, "pop-small"),
  c(HURRY - 0.05, "whoosh", 0.9, 0.6),
  c(HURRY, "footsteps", 2.8, 0.6),
  c(VILLAGE_AT, "whoosh-soft", 0.8, 0.5),
  c(SMITH, "heavenly-shimmer", 2.5, 0.6),
  c(SMITH + 0.3, "door-light", 1.2, 0.7),
  c(SHOP_AT + 0.05, "ding", 1.5, 0.8),
  c(GM.start + 0.15, "pop-small"),
  c(GM.start + 0.2, "footsteps", 1.2, 0.4),
  c(SHOW.start, "pop-small"),
  c(PUT, "click", 0.6, 0.8),
  c(OPEN, "heavenly-shimmer1", 2.5, 0.8),
  c(OPEN, "pop"),
  c(TAKE, "swipe", 0.5, 0.6),
  c(SIT - 0.05, "creak", 1, 0.5),
  c(W(36, "carefully"), "ding", 1.2, 0.5),
  c(TURNED, "whoosh-soft", 0.8, 0.6),
  c(TURNED + 0.9, "pop-small"),
  ...each(HITS.slice(0, 2), "clink1", 1, 0.6),
  c(HITS[2], "clink", 1.2, 1),
  c(HITS[3], "clink1", 1.2, 1),
  c(WEIGHED - 0.2, "swipe", 0.5, 0.6),
  c(ON_PAN, "clink", 0.8, 0.5),
  c(ON_PAN + 0.1, "boing", 0.6, 0.35),
  c(MAG.start, "whoosh-soft", 0.8, 0.5),
  c(MAG_IN, "pop"),
  c(W(37, "glass"), "heavenly-shimmer2", 2.5, 0.6),
  c(HMM, "clock-tick", 1.9, 0.5),
  c(BREATH.start - 0.1, "swipe", 0.4, 0.6),
  c(BREATH.start, "heartbeat", 2.4, 0.8),
  c(FINALLY, "tension-riser", 1.6, 0.4),
  c(LOOKUP, "pop-small"),
  c(W(39, "gold"), "jackpot", 2.2, 0.5),
  c(J1.start - 0.1, "swipe", 0.4, 0.5),
  c(J1.start, "boing", 0.6, 0.5),
  c(G1.start - 0.1, "swipe", 0.4, 0.5),
  c(J2.start - 0.1, "swipe", 0.4, 0.5),
  c(G2.start - 0.1, "swipe", 0.4, 0.5),
  c(J3.start - 0.1, "swipe", 0.4, 0.5),
  c(G3.start - 0.1, "swipe", 0.4, 0.5),
  ...each(VERY, "pop"),
  c(W(45, "sure"), "ding"),
  c(FELL.start, "creak1", 1, 0.8),
  c(W(46, "fell"), "whoosh", 0.8, 0.6),
  c(W(46, "chair"), "boing", 0.8, 0.7),
  c(UP - 0.1, "pop"),
  c(BOUGHT, "cash-register", 1.6, 0.7),
  c(BAG_DROP, "bonk", 0.6, 0.5),
  c(COINS, "coins", 1.6, 0.9),
  c(COINS + 0.1, "jackpot", 2, 0.4),
  c(W(47, "Thank", 0), "pop-small"),
  c(W(47, "Thank", 1), "boing", 0.6, 0.4),
  c(W(47, "much"), "heavenly-shimmer", 2, 0.5),
  c(HOME.start - 0.05, "whoosh", 0.9, 0.5),
  c(HOME.start, "footsteps", 3.2, 0.6),
  c(SMILE, "ding", 1.2, 0.5),
  c(FIRST, "pop-small"),
  c(MONEY, "coins", 1.4, 0.8),
  c(FIX, "whoosh-soft", 0.8, 0.5),
  ...KNOCKS.map((k, i) => c(k, i % 2 ? "click" : "bonk", 0.5, 0.55)),
  c(ROOF + 0.6, "heavenly-shimmer1", 2, 0.6),
  c(PLENTY + 0.1, "pop"),
  c(FOOD, "ding", 1.2, 0.5),
  c(W(48, "and"), "whoosh", 0.8, 0.5),
  c(NEW - 0.5, "boing", 0.6, 0.4),
  c(NEW + 0.25, "pop"),
  c(NEW + 0.3, "heavenly-shimmer2", 2.5, 0.8),
  c(HOLES - 0.1, "boing", 0.6, 0.6),
  c(HOLES, "jackpot", 2.2, 0.5),
  c(HOLES + 0.5, v("pop-small", 1), 0.5, 0.6),
];
