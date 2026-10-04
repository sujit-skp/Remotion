import React from "react";
import { Sparkle } from "../../GaneshRace/shapes";
import type { Sky } from "../../RedHen/world";
import { Chicken, Goat, ol } from "../cast";
import { Cue, c, each, v } from "../cues";
import { GoldPile, GoldenCar, Kitchen, Mansion, Paper, Pencil, TABLE } from "../interiors";
import { Burst, Coin, Confetti, GoldenEgg, Hearts, Thought, Twinkles, VegBasket, Word } from "../props";
import { Actors, Cam, Opts, camAt, drift, stage, walker } from "../stage";
import { FONT, G, Pt, bump, clamp01, easeOut, hold, pop, ramp, track, window4 } from "../theme";
import { L, Name, W } from "../timing";
import { FARM_S, Farm, SKY, skyAt } from "../world";
import { SceneProps } from "./S1Hook";

// 8. More, More, More — the rich, happy farm… then one evening Jack counts his coins, does the sums,
// dreams of mountains of gold, and decides Goldie must be full of eggs. The thought won't leave him.
const HAPPY = L(83, "NARRATOR");
const CHANGE = L(84, "NARRATOR");
const EVENING = L(85, "NARRATOR");
L(86, "JACK");
const HUNDRED = [W(86, "hundred", 0), W(86, "hundred", 1), W(86, "hundred", 2)];
const SMILED = W(87, "smiled");
const LOOKED = W(87, "looked");
const LAYS = L(88, "JACK");
const SEVEN = W(88, "seven");
const GRAB = W(89, "grabbed");
const PAPER = W(89, "paper");
const THIRTY = W(90, "thirty");
const THREE = W(90, "three");
const LEAN = W(91, "leaned");
const CREPT = W(91, "crept");
const MORE = L(92, "JACK");
const DREAM = L(93, "NARRATOR");
const D = {
  gold: W(93, "mountains"),
  mansion: W(93, "mansion"),
  garden: W(93, "giant"),
  car: W(93, "golden"),
  land: W(93, "land"),
  animals: W(93, "animals"),
  all: W(93, "everything"),
};
const WAIT = L(94, "JACK");
const STOOD = W(95, "stood");
const INSIDE = L(96, "JACK");
const JUST = W(96, "Just");
const STUCK = L(97, "NARRATOR");

const KITCHEN_AT = EVENING.start - 0.25;
const COOL: Sky = { top: "#7e8fc0", mid: "#c9c6d6", bot: "#e9d6b8", sun: 0.45, night: 0.12, warm: 0.12 };

// ---------------------------------------------------------------- small props for this scene
// A side-on stack of n coins (origin at the bottom centre)
const CoinStack: React.FC<{ readonly n: number }> = ({ n }) => (
  <g>
    {new Array(Math.max(0, n)).fill(true).map((_, i) => (
      <g key={i}>
        <ellipse cx={0} cy={-i * 11 - 6} rx={30} ry={10} fill={G.goldMid} {...ol(G.goldMid, 1.8)} />
        <ellipse cx={0} cy={-i * 11 - 10} rx={30} ry={9} fill={G.gold} {...ol(G.gold, 1.6)} />
      </g>
    ))}
  </g>
);

// A wall clock with a swinging pendulum (origin at the clock face centre)
const WallClock: React.FC<{ readonly t: number; readonly s?: number }> = ({ t, s = 1 }) => {
  const sec = Math.floor(t * 1.2);
  return (
    <g transform={`scale(${s})`}>
      <rect x={-46} y={-60} width={92} height={190} rx={18} fill="#a8743f" {...ol("#a8743f")} />
      <g transform={`rotate(${Math.sin(t * Math.PI * 1.2) * 16} 0 40)`}>
        <path d="M0 40 L0 100" stroke="#8b5a2b" strokeWidth={4} />
        <circle cx={0} cy={104} r={13} fill={G.gold} {...ol(G.gold, 1.6)} />
      </g>
      <circle r={40} fill="#fff8e6" {...ol("#e0cfa8", 2.4)} />
      {new Array(12).fill(true).map((_, i) => (
        <circle key={i} cx={Math.sin((i * Math.PI) / 6) * 31} cy={-Math.cos((i * Math.PI) / 6) * 31} r={2.6} fill="#8b5a2b" />
      ))}
      <path d={`M0 0 L${Math.sin(sec * 0.105) * 28} ${-Math.cos(sec * 0.105) * 28}`} stroke="#5a3a22" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M0 0 L12 -16" stroke="#5a3a22" strokeWidth={5} strokeLinecap="round" />
      <circle r={4} fill="#e8473c" />
    </g>
  );
};

// A kitchen chair seen from behind Jack (origin at the floor centre); push slides it back, tip tilts it
const Chair: React.FC<{ readonly push?: number }> = ({ push = 0 }) => (
  <g transform={`translate(${push * 70} 0) rotate(${push * 6} 0 0)`}>
    <rect x={-96} y={-330} width={20} height={330} rx={7} fill="#9a6438" {...ol("#9a6438")} />
    <rect x={76} y={-330} width={20} height={330} rx={7} fill="#9a6438" {...ol("#9a6438")} />
    <rect x={-104} y={-346} width={208} height={30} rx={12} fill="#c08a55" {...ol("#c08a55")} />
    <rect x={-96} y={-280} width={192} height={16} rx={6} fill="#b07a48" {...ol("#b07a48")} />
  </g>
);

// A giant dream garden: huge flowers and a round topiary
const DreamGarden: React.FC<{ readonly t: number; readonly s?: number }> = ({ t, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-20 0 L-20 -60 L20 -60 L20 0Z" fill="#8b6240" {...ol("#8b6240")} />
    <circle cx={0} cy={-120} r={70} fill="#5aa66a" {...ol("#5aa66a")} />
    <circle cx={-20} cy={-140} r={14} fill="#ef5a4a" {...ol("#ef5a4a", 1.6)} />
    <circle cx={24} cy={-104} r={14} fill="#ef5a4a" {...ol("#ef5a4a", 1.6)} />
    {[
      [-120, "#ff8fa8", 0],
      [110, "#ffd23f", 1],
      [-60, "#c3a6ff", 2],
    ].map(([x, col, i]) => {
      const sway = Math.sin(t * 2 + (i as number)) * 5;
      const h = 150 + (i as number) * 30;
      return (
        <g key={i as number} transform={`translate(${x as number} 0) rotate(${sway})`}>
          <path d={`M0 0 Q-10 ${-h / 2} 0 ${-h}`} stroke="#4f9a4a" strokeWidth={9} fill="none" />
          <path d={`M0 ${-h * 0.4} q-40 -20 -50 10 q30 10 50 -10`} fill="#6cb878" {...ol("#6cb878", 1.6)} />
          {new Array(6).fill(true).map((_, k) => (
            <circle key={k} cx={Math.cos((k * Math.PI) / 3) * 26} cy={-h + Math.sin((k * Math.PI) / 3) * 26} r={20} fill={col as string} {...ol(col as string, 1.6)} />
          ))}
          <circle cx={0} cy={-h} r={16} fill="#fff4b0" {...ol("#fff4b0", 1.6)} />
        </g>
      );
    })}
  </g>
);

// Goldie in "x-ray" view, full of golden eggs (kid-funny). Origin at her feet. jiggle 0..1 makes the eggs wiggle.
export const XrayGoldie: React.FC<{ readonly t: number; readonly s?: number; readonly jiggle?: number; readonly n?: number }> = ({ t, s = 1, jiggle = 0, n = 1 }) => {
  const cast = stage(t, [["GOLDIE", 0, 0, { s: 1, face: 1, shadow: false, lookAt: [1, -0.2], wide: 0.4 }]]);
  const eggs: Pt[] = [];
  for (let r = 0; r < 3; r++) for (let k = 0; k < 6 - (r === 2 ? 2 : 0); k++) eggs.push([-78 + k * 28 + (r % 2) * 14 + (r === 2 ? 28 : 0), -50 - r * 30]);
  const shown = Math.round(eggs.length * clamp01(n));
  return (
    <g transform={`scale(${s})`}>
      <Actors list={cast} t={t} />
      <defs>
        <clipPath id="s8xray">
          <ellipse cx={-8} cy={-88} rx={84} ry={52} />
        </clipPath>
      </defs>
      <ellipse cx={-8} cy={-88} rx={84} ry={52} fill="#bfe9ff" opacity={0.85} {...ol("#8fd0f0", 2.4)} />
      <g clipPath="url(#s8xray)">
        {new Array(7).fill(true).map((_, i) => (
          <path key={i} d={`M${-100 + i * 30} -150 L${-100 + i * 30} -30`} stroke="#ffffff" strokeWidth={2} opacity={0.5} />
        ))}
        {eggs.slice(0, shown).map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y + Math.sin(t * 14 + i * 1.7) * 4 * jiggle}) rotate(${Math.sin(t * 11 + i) * 10 * jiggle})`}>
            <GoldenEgg s={0.36} />
          </g>
        ))}
      </g>
    </g>
  );
};

// Where Jack's two eyes are in the world (for the greedy gold glints)
const jackEyes = (x: number, y: number, s: number, face: number, seat: number, lean: number): Pt[] => {
  const drop = seat * 66;
  const d = 440 - 150;
  const r = (lean * Math.PI) / 180;
  return [-14, 46].map((ex) => [x + s * face * (ex + Math.sin(r) * d), y + s * (-440 + drop + (1 - Math.cos(r)) * d)] as Pt);
};

// ---------------------------------------------------------------- shot A: the happy rich farm, then the first chill
const FX: [number, number][] = [
  [HAPPY.start - 1, 900],
  [W(83, "Plenty") - 0.9, 900],
  [W(83, "food") - 0.1, 1180],
  [W(83, "beautiful") + 0.5, 1180],
  [W(83, "And") + 0.2, 1380],
];
const GX: [number, number][] = [
  [W(83, "beautiful") + 0.9, 1960],
  [W(83, "goose") + 0.3, 1560],
];
const FCAM: [number, Cam][] = [
  [HAPPY.start - 0.5, { x: 1100, y: 560, z: 0.72 }],
  [W(83, "happy"), { x: 950, y: 650, z: 1.05 }],
  [W(83, "comfortable") - 0.3, { x: 900, y: 610, z: 1.0 }],
  [W(83, "house"), { x: 740, y: 560, z: 0.95 }],
  [W(83, "Plenty") - 0.2, { x: 900, y: 600, z: 1.0 }],
  [W(83, "food"), { x: 1160, y: 710, z: 1.35 }],
  [W(83, "beautiful") - 0.4, { x: 1180, y: 700, z: 1.3 }],
  [W(83, "farm") + 0.2, { x: 1250, y: 520, z: 0.64 }],
  [W(83, "And") - 0.3, { x: 1260, y: 540, z: 0.7 }],
  [W(83, "goose"), { x: 1460, y: 720, z: 1.35 }],
  [CHANGE.start, { x: 1460, y: 720, z: 1.4 }],
  [KITCHEN_AT, { x: 1395, y: 700, z: 2.05 }],
];

const FarmShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, FCAM), t, 0.8);
  const chill = ramp(t, CHANGE.start, W(84, "change") + 0.5);
  const sky = skyAt(t, [
    [CHANGE.start, SKY.day],
    [W(84, "change") + 0.4, COOL],
  ]);
  const j = walker(t, FX, 30);
  const pick = hold(t, W(83, "food") - 0.1, W(83, "food") + 0.2, W(83, "food") + 0.4, W(83, "food") + 0.7);
  const hasBasket = t > W(83, "food") + 0.3;
  const g = walker(t, GX, 22);
  const gIn = t > GX[0][0];
  const egg = (
    <g>
      <VegBasket s={1.1} />
      <g transform="translate(-4 46)">
        <GoldenEgg s={0.6} glow={0.4 + chill * 0.4} t={t} />
      </g>
    </g>
  );
  const cheer = t > W(83, "happy") - 0.1 && t < W(83, "everything") + 1.2;
  const showHouse = hold(t, W(83, "comfortable") - 0.2, W(83, "house"), W(83, "Plenty") - 1.1, W(83, "Plenty") - 0.9);
  const cast = stage(t, [
    [
      "JACK",
      j.x,
      935,
      {
        s: FARM_S.JACK,
        newBoots: true,
        face: showHouse > 0.3 ? -1 : t > W(83, "goose") + 0.3 ? 1 : j.face,
        walk: j.walk,
        phase: j.phase,
        hop: bump(t, W(83, "happy") - 0.1, W(83, "happy") + 0.4) * 40 + bump(t, W(83, "everything"), W(83, "everything") + 0.4) * 26,
        crouch: pick * 0.8,
        armL: hasBasket ? -10 : cheer ? 150 + Math.sin(t * 9) * 10 : showHouse > 0 ? 20 + showHouse * 70 : undefined,
        armR: hasBasket ? -10 : cheer ? 150 - Math.sin(t * 9) * 10 : undefined,
        elbowL: hasBasket ? -60 : cheer ? 10 : undefined,
        elbowR: hasBasket ? -60 : cheer ? 10 : undefined,
        holdBoth: hasBasket ? egg : undefined,
        happy: cheer || (t > W(83, "wonderful") && t < CHANGE.start + 0.6),
        expr: chill > 0.4 ? "flat" : undefined,
        slant: chill > 0.6 ? -0.4 * ramp(t, W(84, "change"), W(84, "change") + 0.5) : undefined,
        lookAt: chill > 0.3 ? [0.1, 1] : t > W(83, "wonderful") - 0.4 ? "GOLDIE" : showHouse > 0.3 ? [1, -0.3] : undefined,
      },
    ],
    ...(gIn
      ? ([
          [
            "GOLDIE",
            g.x,
            960,
            {
              s: FARM_S.GOLDIE,
              face: -1,
              walk: g.walk,
              phase: t * 9,
              happy: t > W(83, "goose") + 0.3 && t < CHANGE.start + 0.5,
              flap: t > W(83, "goose") + 0.3 && t < W(83, "goose") + 1 ? 0.6 : undefined,
              lookAt: "JACK",
              tilt: chill > 0.5 ? -16 : undefined,
            },
          ],
        ] satisfies [Name, number, number, Opts][])
      : []),
  ]);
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
          {t < W(83, "food") + 0.3 && (
            <g transform="translate(1250 872) scale(0.52)">
              <VegBasket s={1.1} />
              <g transform="translate(-4 46)">
                <GoldenEgg s={0.6} glow={0.4} t={t} />
              </g>
            </g>
          )}
          <Actors list={cast} t={t} />
          <Hearts x={760} y={420} t={t} on={showHouse} />
          <Twinkles x={1180} y={760} t={t} r={90} n={4} s={hold(t, W(83, "food"), W(83, "food") + 0.3, W(83, "beautiful"), W(83, "beautiful") + 0.3)} />
          <Hearts x={1470} y={700} t={t} on={hold(t, W(83, "wonderful"), W(83, "wonderful") + 0.3, CHANGE.start, CHANGE.start + 0.4)} />
          <Twinkles x={j.x - 2} y={830} t={t} r={44} n={3} s={chill * 0.7} />
        </>
      }
      front={
        <g>
          <Word x={900} y={560} s={pop(t, W(83, "happy"), 0.3) * (1 - ramp(t, W(83, "comfortable") - 0.6, W(83, "comfortable") - 0.3))} text="Happy!" size={70} color="#ffd23f" />
        </g>
      }
      overlay={<rect x={0} y={0} width={1920} height={1080} fill="#3a4a8a" opacity={chill * 0.16} style={{ mixBlendMode: "multiply" }} />}
    />
  );
};

// ---------------------------------------------------------------- shot B: the kitchen at night
const SX = 960; // Jack's seat
const SY = 960;
const KCAM: [number, Cam][] = [
  [KITCHEN_AT, { x: 960, y: 560, z: 1.0 }],
  [W(85, "counting") - 0.3, { x: 920, y: 660, z: 1.35 }],
  [SMILED, { x: 960, y: 640, z: 1.45 }],
  [LOOKED - 0.2, { x: 950, y: 630, z: 1.4 }],
  [LOOKED + 0.6, { x: 640, y: 500, z: 1.25 }],
  [LAYS.start + 0.3, { x: 1240, y: 600, z: 1.2 }],
  [LEAN - 0.4, { x: 1240, y: 600, z: 1.2 }],
  [LEAN + 0.4, { x: 960, y: 600, z: 1.3 }],
  [CREPT - 0.3, { x: 965, y: 640, z: 1.6 }],
  [MORE.start, { x: 975, y: 640, z: 2.3 }],
  [DREAM.start - 0.1, { x: 980, y: 640, z: 2.4 }],
  [DREAM.start + 0.5, { x: 1200, y: 300, z: 1.0 }],
  [D.all, { x: 1200, y: 300, z: 1.0 }],
  [WAIT.start - 0.1, { x: 1200, y: 320, z: 1.05 }],
  [WAIT.start + 0.4, { x: 1080, y: 560, z: 1.35 }],
  [STOOD - 0.3, { x: 1080, y: 560, z: 1.35 }],
  [STOOD + 0.4, { x: 1000, y: 560, z: 1.15 }],
  [INSIDE.start + 0.4, { x: 1150, y: 540, z: 1.15 }],
  [STUCK.start, { x: 1150, y: 540, z: 1.15 }],
  [STUCK.end + 0.6, { x: 820, y: 540, z: 1.15 }],
];
// Jack paces as the thought follows him
const KX: [number, number][] = [
  [STUCK.start, SX],
  [STUCK.end + 0.5, 560],
];

const Notepad: React.FC<{ readonly t: number }> = ({ t }) => {
  const inU = easeOut(ramp(t, LAYS.start - 0.1, LAYS.start + 0.4)) * (1 - easeOut(ramp(t, LEAN - 0.1, LEAN + 0.4)));
  if (inU <= 0.01) return null;
  const rows: { at: number; n: string; label: string; eggs: number; c: string }[] = [
    { at: W(88, "one"), n: "1", label: "every day", eggs: 1, c: "#ff8a3d" },
    { at: SEVEN, n: "7", label: "every week", eggs: 7, c: "#3f9bd6" },
    { at: THIRTY, n: "30", label: "every month", eggs: 10, c: "#4caf50" },
    { at: THREE, n: "300+", label: "every year!", eggs: 0, c: "#e8473c" },
  ];
  return (
    <g transform={`translate(${1220 + (1 - inU) * 800} 110) rotate(2)`}>
      <rect x={0} y={0} width={640} height={720} rx={18} fill="#fffdf5" {...ol("#e6dccb", 3)} />
      {new Array(9).fill(true).map((_, i) => (
        <path key={i} d={`M24 ${110 + i * 70} L616 ${110 + i * 70}`} stroke="#cfe0f2" strokeWidth={3} />
      ))}
      <path d="M90 0 L90 720" stroke="#ff9f9f" strokeWidth={3} />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={60 + i * 130} cy={-6} r={12} fill="#c9c0b0" {...ol("#c9c0b0", 1.6)} />
      ))}
      <text x={320} y={78} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={48} fill="#8b5a2b">
        Goldie&apos;s eggs
      </text>
      {rows.map((r, i) => {
        const s = pop(t, r.at - 0.1, 0.35);
        if (s <= 0.01) return null;
        const y = 180 + i * 140;
        return (
          <g key={i} transform={`translate(110 ${y})`}>
            <g transform={`scale(${s})`}>
              <text x={0} y={30} fontFamily={FONT} fontWeight={800} fontSize={i === 3 ? 92 : 84} fill={r.c} stroke="#ffffff" strokeWidth={4} paintOrder="stroke">
                {r.n}
              </text>
              <text x={i === 3 ? 230 : i === 2 ? 120 : 70} y={22} fontFamily={FONT} fontWeight={600} fontSize={40} fill="#6a5a7a">
                {r.label}
              </text>
            </g>
            {new Array(r.eggs).fill(true).map((_, k) => (
              <g key={k} transform={`translate(${30 + k * 40} ${100}) scale(${pop(t, r.at + 0.1 + k * 0.06, 0.3)})`}>
                <GoldenEgg s={0.5} />
              </g>
            ))}
            {i === 2 && (
              <text x={440} y={100} fontFamily={FONT} fontWeight={800} fontSize={44} fill="#4caf50" opacity={pop(t, r.at + 0.8, 0.3)}>
                ×3
              </text>
            )}
            {i === 3 && (
              <g transform={`translate(300 30) scale(${pop(t, W(90, "year") - 0.1, 0.4)})`}>
                {new Array(10).fill(true).map((_, k) => {
                  const row = k < 4 ? 0 : k < 7 ? 1 : k < 9 ? 2 : 3;
                  const col = k < 4 ? k : k < 7 ? k - 4 : k < 9 ? k - 7 : 0;
                  return (
                    <g key={k} transform={`translate(${-66 + col * 44 + row * 22} ${70 - row * 30})`}>
                      <GoldenEgg s={0.5} />
                    </g>
                  );
                })}
                <Twinkles x={0} y={0} t={t} r={80} n={4} s={1} />
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};

const KitchenShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, KCAM), t, 0.7);
  const stand = easeOut(ramp(t, STOOD, STOOD + 0.4));
  const pacing = t > STUCK.start;
  const k = walker(t, KX, 30);
  const jx = pacing ? k.x : SX;
  const seat = 1 - stand;
  const counting = t > W(85, "counting") - 0.2 && t < HUNDRED[2] + 0.6;
  const writing = t > PAPER && t < LEAN - 0.2;
  const leanBack = hold(t, LEAN - 0.1, LEAN + 0.5, CREPT - 0.2, CREPT + 0.4);
  const rub = t > CREPT + 0.3 && t < DREAM.start;
  const greedy = ramp(t, CREPT, CREPT + 0.8);
  const dreaming = t > DREAM.start && t < WAIT.start - 0.1;
  const excited = t > INSIDE.start && t < INSIDE.end + 0.2;
  const lean = -9 * leanBack;
  const eyes = jackEyes(jx, SY, 0.9, pacing ? k.face : 1, seat, lean);
  const glint = (greedy > 0 ? greedy : 0) * (1 - window4(t, WAIT.start - 0.4, WAIT.start - 0.1, STOOD - 0.3, STOOD)) * 0.85;

  const cast = stage(t, [
    [
      "JACK",
      jx,
      SY,
      {
        seat,
        newBoots: true,
        face: pacing ? k.face : 1,
        walk: pacing ? k.walk : 0,
        phase: k.phase,
        lean,
        hop: bump(t, STOOD, STOOD + 0.4) * 30 + (excited ? bump(t, JUST, JUST + 0.4) * 24 : 0),
        armL: leanBack > 0.3 ? 150 : rub ? -14 + Math.sin(t * 16) * 5 : counting || writing ? -20 : excited ? 140 + Math.sin(t * 8) * 10 : undefined,
        elbowL: leanBack > 0.3 ? 30 : rub ? -64 : counting || writing ? -40 : excited ? 20 : undefined,
        armR: leanBack > 0.3 ? 150 : rub ? -14 - Math.sin(t * 16) * 5 : counting ? -20 + Math.abs(Math.sin(t * 7)) * 14 : writing ? -18 + Math.sin(t * 14) * 4 : excited ? 140 - Math.sin(t * 8) * 10 : undefined,
        elbowR: leanBack > 0.3 ? 30 : rub ? -64 : counting ? -40 : writing ? -38 : excited ? 20 : undefined,
        holdR: writing ? (
          <g transform="translate(0 4) scale(0.9)">
            <Pencil />
          </g>
        ) : undefined,
        happy: (t > SMILED - 0.1 && t < LOOKED) || dreaming,
        expr: greedy > 0.5 && !dreaming ? "grin" : undefined,
        slant: greedy > 0.3 ? -0.55 : undefined,
        wide: excited ? 0.6 : t > THREE && t < LEAN ? 0.5 : undefined,
        big: excited ? hold(t, W(96, "hundreds") - 0.2, W(96, "hundreds") + 0.2, JUST, JUST + 0.4) * 0.6 : undefined,
        lookAt:
          t > LOOKED - 0.2 && t < LAYS.start + 0.6
            ? { at: [300, 330] }
            : counting
              ? { at: [780, 760] }
              : writing
                ? { at: [1080, 780] }
                : dreaming
                  ? [0.4, -1]
                  : t > MORE.start - 0.3 && t < MORE.end + 0.2
                    ? "cam"
                    : excited
                      ? [0.8, -0.6]
                      : pacing
                        ? { at: [300, 330] }
                        : undefined,
      },
    ],
  ]);

  // coins: a loose pile shrinks as the three stacks grow, one per "hundred"
  const stackN = HUNDRED.map((h) => Math.round(ramp(t, h - 0.8, h + 0.1) * 7));
  const loose = 12 - Math.round(stackN.reduce((a, b) => a + b, 0) / 2);
  const paperIn = pop(t, PAPER - 0.1, 0.35);

  // the dream cloud above Jack, growing with every wish
  const cloudS = track(t, [
    [DREAM.start - 0.1, 0],
    [DREAM.start + 0.4, 0.45],
    [D.gold + 0.3, 0.7],
    [D.mansion + 0.3, 0.88],
    [D.garden + 0.3, 1],
  ]) * (1 - ramp(t, WAIT.start - 0.15, WAIT.start + 0.1)) + bump(t, D.all, D.all + 0.4) * 0.04;
  const it = (at: number) => pop(t, at - 0.1, 0.4);

  // the x-ray thought: Goldie full of eggs, following his head as he paces
  const headX = jx + 20;
  const xrayS = pop(t, W(96, "hundreds") - 0.3, 0.45) * (1 - ramp(t, STUCK.end + 0.8, STUCK.end + 1.1));
  const xrayX = pacing ? jx + 400 : 1420;

  return (
    <Kitchen
      t={t}
      cam={cam}
      night={1}
      rich={1}
      behind={
        <g>
          {/* the barn, seen through the window, glowing gold */}
          <defs>
            <clipPath id="s8win">
              <rect x={150} y={170} width={300} height={260} rx={14} />
            </clipPath>
          </defs>
          <g clipPath="url(#s8win)">
            <path d="M150 380 Q260 350 330 372 Q400 392 450 360 L450 430 L150 430Z" fill="#2b3d63" />
            <g transform="translate(230 400)">
              <path d="M-50 0 L-50 -50 L0 -86 L50 -50 L50 0Z" fill="#6a3a4a" {...ol("#6a3a4a", 1.6)} />
              <rect x={-16} y={-36} width={32} height={36} fill={G.gold} opacity={0.7 + 0.3 * Math.sin(t * 3)} />
              <circle cx={0} cy={-18} r={50} fill="url(#ggLamp)" opacity={0.5 + hold(t, LOOKED, LOOKED + 0.5, LAYS.end, LAYS.end + 0.5) * 0.5} />
            </g>
          </g>
          <path d="M150 300 L450 300 M300 170 L300 430" stroke="#8a6a4c" strokeWidth={8} />
          <g transform="translate(1260 330)">
            <WallClock t={t} s={1 + bump(t, W(94, "wait") - 0.1, W(94, "wait") + 0.6) * 0.15} />
          </g>
          <g transform={`translate(${SX} ${SY})`}>
            <Chair push={stand} />
          </g>
          <Actors list={cast} t={t} />
        </g>
      }
      onTable={
        <g>
          {stackN.map((n, i) => (
            <g key={i} transform={`translate(${690 + i * 80} ${TABLE.top + 6})`}>
              <CoinStack n={n} />
            </g>
          ))}
          {new Array(Math.max(0, loose)).fill(true).map((_, i) => (
            <g key={i} transform={`translate(${1150 + ((i * 37) % 110)} ${TABLE.top + 2 - (i % 3) * 8})`}>
              <ellipse rx={24} ry={8} fill={G.gold} {...ol(G.gold, 1.6)} />
            </g>
          ))}
          {paperIn > 0.01 && (
            <g transform={`translate(1070 ${TABLE.top - 4}) scale(${paperIn} ${paperIn * 0.45})`}>
              <Paper s={1.4} lines={Math.min(4, 1 + Math.floor(ramp(t, PAPER, THREE + 0.5) * 4))} />
            </g>
          )}
        </g>
      }
      front={
        <g>
          {HUNDRED.map((h, i) => (
            <Word key={i} x={690 + i * 80} y={TABLE.top - 120 - i * 12} s={pop(t, h, 0.3) * (1 - ramp(t, SMILED, SMILED + 0.3))} text={`${i + 1}00`} size={44} color="#ffd23f" rot={-8 + i * 6} />
          ))}
          {HUNDRED.map((h, i) => (
            <Burst key={i} x={690 + i * 80} y={TABLE.top - 70} t={t} at={h + 0.05} s={0.35} />
          ))}
          <Twinkles x={770} y={TABLE.top - 60} t={t} r={110} n={4} s={hold(t, HUNDRED[0], HUNDRED[0] + 0.3, LOOKED, LOOKED + 0.4)} />
          {/* greedy gold glints in his eyes */}
          {glint > 0.01 &&
            eyes.map(([x, y], i) => <Sparkle key={i} x={x + 8} y={y - 8} s={glint * (0.8 + 0.25 * Math.sin(t * 9 + i))} rot={t * 140 + i * 40} color={G.gold} />)}
          {/* a golden wisp of a thought, creeping in through the window to his head */}
          {(() => {
            const u = ramp(t, CREPT - 0.6, W(91, "mind") + 0.2);
            const fade = 1 - ramp(t, MORE.start, MORE.start + 0.4);
            if (u <= 0 || fade <= 0) return null;
            const pts = new Array(24).fill(true).map((_, i) => {
              const a = (i / 23) * u;
              return [380 + a * (eyes[0][0] - 330) + Math.sin(a * 12 + t * 3) * 40 * (1 - a), 330 + a * (eyes[0][1] - 380) - Math.sin(a * Math.PI) * 90] as Pt;
            });
            return (
              <path
                d={`M${pts.map((p) => p.join(" ")).join(" L")}`}
                stroke={G.gold}
                strokeWidth={10}
                fill="none"
                strokeLinecap="round"
                opacity={0.75 * fade}
                strokeDasharray="2 18"
              />
            );
          })()}
          <Word x={eyes[1][0] + 120} y={eyes[1][1] - 110} s={pop(t, W(92, "more"), 0.3) * (1 - ramp(t, MORE.end + 0.3, MORE.end + 0.5))} text="more?" size={40} color="#ffd23f" rot={8} />

          {/* the dream */}
          <Thought x={1330} y={260} s={cloudS} w={1500} h={540} tx={headX + 30} ty={SY - 470}>
            <defs>
              <clipPath id="s8dream">
                <ellipse rx={700} ry={238} />
              </clipPath>
            </defs>
            <g clipPath="url(#s8dream)">
              <g transform={`translate(0 ${(1 - it(D.land)) * 300})`}>
                <path d="M-760 150 Q-500 60 -200 130 Q100 190 400 110 Q600 60 760 130 L760 300 L-760 300Z" fill="#8fd16a" {...ol("#8fd16a")} />
                {new Array(9).fill(true).map((_, i) => (
                  <path key={i} d={`M${-680 + i * 170} 200 l0 -30 M${-680 + i * 170} 186 l170 0`} stroke="#c08a55" strokeWidth={5} />
                ))}
              </g>
              <g transform={`translate(-470 150) scale(${it(D.gold) * 0.72})`}>
                <GoldPile t={t} />
              </g>
              <g transform={`translate(-80 140) scale(${it(D.mansion) * 0.72})`}>
                <Mansion />
              </g>
              <g transform={`translate(270 150) scale(${it(D.garden) * 0.75})`}>
                <DreamGarden t={t} />
              </g>
              <g transform={`translate(${520 + (1 - easeOut(ramp(t, D.car - 0.1, D.car + 0.6))) * 300} 170) scale(${it(D.car) * 0.55})`}>
                <GoldenCar t={t} />
              </g>
              {[
                [-280, 215, 0, "#fff6ea"],
                [110, 225, 1, "#c8743a"],
                [420, 230, 2, "#e9a85c"],
              ].map(([x, y, i, col]) => (
                <g key={i as number} transform={`translate(${x as number} ${(y as number) - bump(t + (i as number) * 0.2, D.animals, D.animals + 0.4) * 30}) scale(${it(D.animals + (i as number) * 0.12) * 0.42})`}>
                  {i === 1 ? <Goat t={t} body="#f4efe6" spot="#b88a5a" chew={1} seed={2} /> : <Chicken t={t} body={col as string} peck={Math.max(0, Math.sin(t * 4 + (i as number)))} seed={i as number} />}
                </g>
              ))}
            </g>
            <Twinkles x={-470} y={40} t={t} r={110} n={4} s={it(D.gold)} />
            <Twinkles x={520} y={90} t={t} r={90} n={3} s={it(D.car)} />
            {[0, 1, 2].map((i) => (
              <Word key={i} x={-380 + i * 380} y={-150 + (i % 2) * 40} s={pop(t, D.all + i * 0.12, 0.3)} text="MORE!" size={74} color={["#ffd23f", "#ff8a3d", "#ff5c8a"][i]} rot={-10 + i * 10} />
            ))}
          </Thought>

          {/* "hundreds of golden eggs inside Goldie right now" */}
          <Thought x={xrayX} y={300} s={xrayS * (1 + bump(t, JUST, JUST + 0.4) * 0.06)} w={520} h={400} tx={headX + 30 * (pacing ? k.face : 1)} ty={SY - 480}>
            <g transform="translate(-10 140)">
              <XrayGoldie t={t} s={1.15} jiggle={t > JUST - 0.2 ? 1 : 0.3} n={ramp(t, W(96, "hundreds") - 0.1, W(96, "Goldie") + 0.3)} />
            </g>
            <text x={150} y={-110} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={64} fill="#ff6b6b" stroke="#c94545" strokeWidth={3} paintOrder="stroke" opacity={pop(t, W(96, "now"), 0.3)}>
              ?!
            </text>
          </Thought>
        </g>
      }
      overlay={
        <g>
          <Notepad t={t} />
          {/* coins raining on "More everything!" */}
          {t > D.all - 0.1 &&
            t < WAIT.start + 0.3 &&
            new Array(14).fill(true).map((_, i) => {
              const u = (t - D.all) * 1.3 + (i % 5) * 0.12;
              return (
                <g key={i} transform={`translate(${200 + ((i * 137) % 1520)} ${-60 + u * 900})`} opacity={1 - ramp(t, WAIT.start - 0.1, WAIT.start + 0.3)}>
                  <Coin s={1.1} spin={t * 6 + i} />
                </g>
              );
            })}
          <Confetti t={t} at={D.all} n={50} />
          {/* a dark vignette as the thought takes hold */}
          <rect x={0} y={0} width={1920} height={1080} fill="url(#s8vig)" opacity={ramp(t, STUCK.start - 0.4, STUCK.start + 0.6) * 0.7} />
          <defs>
            <radialGradient id="s8vig" cx="0.5" cy="0.5" r="0.75">
              <stop offset="0.55" stopColor="#0c1230" stopOpacity="0" />
              <stop offset="1" stopColor="#0c1230" stopOpacity="0.85" />
            </radialGradient>
          </defs>
        </g>
      }
    />
  );
};

export const S8More: React.FC<SceneProps> = ({ t }) => (t < KITCHEN_AT ? <FarmShot t={t} /> : <KitchenShot t={t} />);

export const S8_CUES: Cue[] = [
  // the happy rich farm
  c(W(83, "happy") - 0.1, "boing", 0.7, 0.6),
  c(W(83, "happy"), "ding", 1.5, 0.5),
  c(W(83, "everything"), "pop-small"),
  c(W(83, "comfortable") - 0.2, "whoosh-soft", 0.8, 0.5),
  c(W(83, "house"), "heavenly-shimmer", 2.5, 0.5),
  c(W(83, "Plenty") - 0.9, "footsteps", 1.2, 0.5),
  c(W(83, "food"), "pop"),
  c(W(83, "beautiful"), "whoosh-soft", 1, 0.5),
  c(W(83, "farm"), v("cluck", 2), 1, 0.6),
  c(W(83, "farm") + 0.7, v("bleat", 2), 1.2, 0.5),
  c(W(83, "And"), "footsteps", 1.4, 0.45),
  c(W(83, "goose"), "heavenly-shimmer1", 2.5, 0.6),
  c(W(83, "goose") + 0.2, "pop-small"),
  // the first chill
  c(W(84, "slowly"), "whoosh-soft", 2, 0.4),
  c(W(84, "change"), "tension-riser", 2.2, 0.35),
  // the kitchen
  c(KITCHEN_AT + 0.1, "crickets", 4.5, 0.35),
  c(W(85, "counting"), "coins", 1.5, 0.6),
  ...each(HUNDRED, "money-count", 0.8, 0.7),
  ...each(HUNDRED.map((h) => h + 0.05), "pop-small", 0.5, 0.6),
  c(SMILED, "ding", 1.2, 0.4),
  c(LOOKED - 0.2, "whoosh-soft", 0.9, 0.5),
  c(W(87, "barn"), "heavenly-shimmer2", 2.5, 0.45),
  c(LAYS.start - 0.1, "swipe", 0.5, 0.6),
  c(W(88, "one"), "pop"),
  c(SEVEN, "pop"),
  c(W(88, "week"), "ding", 1, 0.45),
  c(GRAB, "swipe", 0.5, 0.6),
  c(PAPER, "pop-small"),
  c(PAPER + 0.3, "marker", 2.5, 0.5),
  c(THIRTY, "pop"),
  c(W(90, "month"), "marker", 1, 0.5),
  c(THREE, "pop"),
  c(W(90, "year"), "cash-register", 1.5, 0.6),
  c(LEAN - 0.1, "swipe", 0.5, 0.5),
  c(LEAN, "creak", 1, 0.6),
  c(CREPT - 0.4, "tension-riser", 3, 0.4),
  c(MORE.start, "heartbeat", 2, 0.5),
  // the dream
  c(DREAM.start + 0.1, "heavenly-shimmer", 3, 0.7),
  c(D.gold, "pop"),
  c(D.gold + 0.2, "coins", 1.4, 0.6),
  c(D.mansion, "pop"),
  c(W(93, "windows"), "ding", 1, 0.4),
  c(D.garden, "pop"),
  c(D.garden + 0.3, "heavenly-shimmer1", 2, 0.4),
  c(D.car - 0.1, "whoosh", 0.9, 0.5),
  c(D.car + 0.4, "car-horn", 1, 0.5),
  c(D.land, "whoosh-soft", 0.8, 0.6),
  c(D.land + 0.1, "pop-small"),
  c(D.animals, v("cluck", 2), 1, 0.7),
  c(D.animals + 0.3, v("bleat", 2), 1.2, 0.6),
  c(D.all, "jackpot", 2.5, 0.6),
  // why should I wait?
  c(WAIT.start - 0.15, "pop"),
  c(WAIT.start - 0.1, "record-scratch", 1, 0.35),
  c(W(94, "wait") - 0.1, "clock-tick", 2, 0.7),
  c(STOOD, "creak", 0.8, 0.9),
  c(STOOD + 0.15, "bonk", 0.5, 0.35),
  c(INSIDE.start, "tension-riser", 3.5, 0.5),
  c(W(96, "hundreds") - 0.3, "pop"),
  c(W(96, "Goldie"), "heavenly-shimmer2", 2, 0.5),
  c(JUST, "boing", 0.7, 0.5),
  c(STUCK.start, "heartbeat", 2.6, 0.6),
  c(STUCK.start + 0.2, "footsteps", 2.2, 0.4),
];
