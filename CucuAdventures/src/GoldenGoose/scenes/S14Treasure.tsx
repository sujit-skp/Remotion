import React from "react";
import { AbsoluteFill, random } from "remotion";
import { Sparkle } from "../../GaneshRace/shapes";
import { Sky } from "../../RedHen/world";
import { ol } from "../cast";
import { c, Cue, each, v } from "../cues";
import { Kitchen, TABLE } from "../interiors";
import { Burst, Coin, Confetti, Dust, GoldenEgg, Hearts, Thought, Twinkles, Word } from "../props";
import { Actors, camAt, drift, Opts, stage, useView, walker } from "../stage";
import { FONT, G, Pt, bump, easeOut, hold, lerpPt, pop, qbez, ramp, window4 } from "../theme";
import { L, Name, W } from "../timing";
import { AppleTree, BarnInside, Bench, FARM_S, Farm, HILL_TOP, HenryCottage, Hilltop, NEST, Outdoor, SKY, Swing, skyAt } from "../world";
import { SceneProps } from "./S1Hook";
import { Badge, Cross, Hammer, HeartShape, Star, alongArm, swingArm } from "./S13Grateful";

// 14. The Greatest Treasure — the seasons pass, simple joys, the hilltop at sunset, one more golden egg shared with
// Henry and the village children, the moral, "happily ever after", the call to action and The End.
const YEARS = L(184, "NARRATOR");
const WORKED = W(184, "worked");
const DREAMS = W(184, "dreams");
const GREED = W(184, "greed");
const CHARGE = W(184, "charge");
const JOYS = L(185, "NARRATOR");
const MEAL = W(185, "warm");
const SUNSET = W(185, "beautiful");
const TALK = W(185, "good");
const KIDS_LAUGH = W(185, "Children");
const GOOSE = W(185, "And");
const HILL = L(186, "NARRATOR");
const SAT = W(186, "sat", 0);
const ABOVE = W(186, "above");
const SKYW = W(186, "sky");
const GSAT = W(186, "Goldie");
const YOUKNOW = L(187, "JACK");
const HONKQ = L(188, "GOLDIE");
const WRONG = L(189, "JACK");
const FRIEND = W(189, "wonderful");
const HONKS = L(190, "GOLDIE");
const NEXT = L(191, "NARRATOR");
const GUESS = W(191, "guess");
const NESTW = W(191, "nest");
const ONE = L(192, "NARRATOR");
const THANKS = L(193, "JACK");
const KNOW = W(193, "know");
const SHARED = L(194, "NARRATOR");
const HELPED = W(194, "helped");
const FIX = W(194, "fix");
const BUILT = W(194, "built");
const SWINGW = W(194, "swing");
const KIDS = L(195, "KIDS");
const MORAL = L(196, "NARRATOR");
const GREED2 = W(196, "Greed");
const BUT = W(196, "But");
const EVER = L(197, "NARRATOR");
const CTA = L(198, "NARRATOR");
// Made-for-kids videos have comments off, so the ending asks to subscribe instead
const COMMENTS = W(198, "If"); // "If you liked this story…": the subscribe button pops in
const THUMBS = W(198, "subscribe"); // the little hand taps it
const BIGHONK = W(198, "Goldie");
const HONKEND = L(199, "GOLDIE");
const THE_END = L(200, "NARRATOR");

// ---------------------------------------------------------------- small props
const Hoe: React.FC<{ readonly rot: number }> = ({ rot }) => (
  <g transform={`rotate(${rot})`}>
    <rect x={-30} y={-7} width={190} height={14} rx={6} fill="#c08a55" {...ol("#c08a55", 2)} />
    <path d="M150 -8 L176 -8 L186 40 L160 44Z" fill="#a9b2c0" {...ol("#a9b2c0", 2)} strokeLinejoin="round" />
  </g>
);
const Crown: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-60 20 L-66 -40 L-32 -10 L0 -56 L32 -10 L66 -40 L60 20Z" fill={G.gold} {...ol(G.gold, 2.4)} strokeLinejoin="round" />
    <rect x={-62} y={14} width={124} height={22} rx={6} fill={G.goldMid} {...ol(G.goldMid, 2)} />
    {[-36, 0, 36].map((x, i) => (
      <circle key={x} cx={x} cy={25} r={7} fill={["#ff5c8a", "#4fc3f7", "#7ed957"][i]} {...ol(["#ff5c8a", "#4fc3f7", "#7ed957"][i], 1.4)} />
    ))}
    {[-66, 0, 66].map((x) => (
      <circle key={x} cx={x} cy={x === 0 ? -58 : -42} r={8} fill={G.goldHi} {...ol(G.gold, 1.4)} />
    ))}
  </g>
);
const SoupBowl: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const u = (t * 0.6 + i / 3) % 1;
      return <path key={i} d={`M${-30 + i * 30} ${-50 - u * 90} q12 -16 0 -32 q-12 -16 0 -32`} stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(u * Math.PI) * 0.8} />;
    })}
    <ellipse cx={0} cy={-46} rx={70} ry={14} fill="#f5a623" {...ol("#f5a623", 2)} />
    <circle cx={-20} cy={-48} r={6} fill="#ff8c2b" />
    <circle cx={18} cy={-44} r={6} fill="#8bd16a" />
    <path d="M-76 -46 Q-70 0 0 0 Q70 0 76 -46Z" fill="#7fb8e8" {...ol("#7fb8e8", 2)} />
    <rect x={60} y={-92} width={12} height={70} rx={6} transform="rotate(28 66 -57)" fill="#c9ccd6" {...ol("#c9ccd6", 1.6)} />
  </g>
);
// A big red SUBSCRIBE button with a bell; press 0..1 squashes it as the hand taps, done turns it to "SUBSCRIBED"
const SubscribeButton: React.FC<{ readonly t: number; readonly press: number; readonly done: boolean }> = ({ t, press, done }) => {
  const fill = done ? "#8a8f98" : "#ff3b30";
  return (
    <g transform={`scale(${1 - press * 0.08})`}>
      <rect x={-250} y={-62} width={500} height={124} rx={62} fill={fill} {...ol(fill, 3)} />
      <text x={done ? -10 : -30} y={20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={done ? 54 : 62} fill="#ffffff">
        {done ? "SUBSCRIBED ✓" : "SUBSCRIBE"}
      </text>
      {/* bell */}
      <g transform={`translate(${done ? 205 : 190} -4) rotate(${done ? Math.sin(t * 14) * 18 : 0})`}>
        <path d="M-22 14 Q-22 -26 0 -28 Q22 -26 22 14 L28 22 L-28 22Z" fill="#ffd23f" {...ol("#ffd23f", 2.4)} />
        <circle cy={28} r={7} fill="#ffd23f" {...ol("#ffd23f", 2)} />
      </g>
    </g>
  );
};
// A cartoon hand that taps (tap 0..1 = down)
const TapHand: React.FC<{ readonly tap: number }> = ({ tap }) => (
  <g transform={`translate(${-tap * 10} ${tap * 26}) rotate(-20)`}>
    <rect x={-16} y={-120} width={32} height={90} rx={16} fill="#f6c29a" {...ol("#f6c29a", 2.4)} />
    <path d="M-36 -40 Q-40 30 0 40 Q40 30 36 -40 Q20 -50 0 -46 Q-20 -50 -36 -40Z" fill="#f6c29a" {...ol("#f6c29a", 2.4)} />
    <rect x={-40} y={36} width={80} height={36} rx={10} fill="#ffc93c" {...ol("#ffc93c", 2.4)} />
  </g>
);
// A rail fence (Henry's): loose planks swing up into place as fix goes 0 → 1
const OldFence: React.FC<{ readonly x0: number; readonly x1: number; readonly y: number; readonly fix: number }> = ({ x0, x1, y, fix }) => {
  const wood = fix > 0.99 ? "#c9a77a" : "#a9967e";
  const n = 4;
  return (
    <g>
      {new Array(n).fill(true).map((_, i) => {
        const x = x0 + (i * (x1 - x0)) / (n - 1);
        return <rect key={i} x={x - 11} y={y - 120} width={22} height={120} rx={4} fill="#a9967e" {...ol("#a9967e", 2)} transform={`rotate(${(1 - fix) * (i % 2 ? 6 : -5)} ${x} ${y})`} />;
      })}
      <rect x={x0 - 20} y={y - 96} width={x1 - x0 + 40} height={16} rx={6} fill={wood} {...ol(wood, 2)} transform={`rotate(${(1 - fix) * 18} ${x0} ${y - 88})`} />
      <rect x={x0 - 20} y={y - 52} width={x1 - x0 + 40} height={16} rx={6} fill={wood} {...ol(wood, 2)} transform={`rotate(${(1 - fix) * -10} ${x1} ${y - 44})`} />
    </g>
  );
};

// Seasons: autumn → winter → spring → summer while the years pass
const AUTUMN: Sky = { top: "#8fb8d0", mid: "#f3d9b0", bot: "#ffe2a8", sun: 0.7, night: 0, warm: 0.14 };
const WINTER: Sky = { top: "#a9bcd4", mid: "#dfe8f0", bot: "#f2f4f6", sun: 0.45, night: 0, warm: 0 };
const SEASONS = [YEARS.start - 0.3, W(184, "lesson") - 0.2, W(184, "had") - 0.6, W(184, "But") - 0.3];
const seasonW = (t: number, i: number) => {
  const a = SEASONS[i];
  const b = SEASONS[i + 1] ?? 9999;
  return ramp(t, a - 0.4, a + 0.4) * (1 - ramp(t, b - 0.4, b + 0.4));
};
const Particles: React.FC<{ readonly t: number; readonly kind: "leaf" | "snow" | "petal"; readonly on: number }> = ({ t, kind, on }) => {
  const v = useView();
  if (on <= 0.01) return null;
  const n = kind === "snow" ? 70 : 34;
  return (
    <g opacity={on}>
      {new Array(n).fill(true).map((_, i) => {
        const sp = kind === "snow" ? 0.12 + random(`sv${i}`) * 0.1 : 0.09 + random(`lv${i}`) * 0.08;
        const u = (t * sp + random(`su${i}`)) % 1;
        const x = random(`sx${i}`) * v.w + Math.sin(t * 1.3 + i) * 40;
        const y = -40 + u * (v.h + 80);
        if (kind === "snow") return <circle key={i} cx={x} cy={y} r={5 + random(`sr${i}`) * 7} fill="#ffffff" opacity={0.9} />;
        const col = kind === "leaf" ? ["#e8743a", "#f5b82e", "#c94a2a"][i % 3] : ["#ffb3c7", "#ffd1dc", "#ffffff"][i % 3];
        return <ellipse key={i} cx={0} cy={0} rx={kind === "leaf" ? 16 : 10} ry={kind === "leaf" ? 8 : 6} fill={col} {...ol(col, 1.2)} transform={`translate(${x} ${y}) rotate(${t * 140 + i * 40})`} />;
      })}
    </g>
  );
};
const SeasonIcon: React.FC<{ readonly i: number }> = ({ i }) =>
  i === 0 ? (
    <path d="M0 -50 C30 -30 40 10 0 50 C-40 10 -30 -30 0 -50Z M0 -40 L0 56" fill="#e8743a" {...ol("#e8743a", 2.4)} />
  ) : i === 1 ? (
    <g stroke="#7fb8e8" strokeWidth={9} strokeLinecap="round">
      {[0, 60, 120].map((a) => (
        <path key={a} transform={`rotate(${a})`} d="M0 -50 L0 50 M-14 -36 L0 -24 L14 -36 M-14 36 L0 24 L14 36" fill="none" />
      ))}
    </g>
  ) : i === 2 ? (
    <g>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} transform={`rotate(${a}) translate(0 -24)`} rx={18} ry={24} fill="#ffb3c7" {...ol("#ffb3c7", 2)} />
      ))}
      <circle r={16} fill="#ffd23f" {...ol("#ffd23f", 2)} />
    </g>
  ) : (
    <g>
      {new Array(8).fill(true).map((_, k) => (
        <path key={k} transform={`rotate(${k * 45})`} d="M0 -38 L0 -54" stroke="#ffb02e" strokeWidth={8} strokeLinecap="round" />
      ))}
      <circle r={30} fill="#ffd23f" {...ol("#ffd23f", 2.4)} />
    </g>
  );

// ---------------------------------------------------------------- 1. the years pass (seasons); work, dreams, no greed
const JY: Pt = [1060, 1010];
const HOE_HITS = [WORKED - 0.1, WORKED + 0.35, WORKED + 0.8, WORKED + 1.25];
const YearsShot: React.FC<SceneProps> = ({ t }) => {
  const sky = skyAt(t, [
    [SEASONS[0], AUTUMN],
    [SEASONS[1] - 0.4, AUTUMN],
    [SEASONS[1] + 0.4, WINTER],
    [SEASONS[2] - 0.4, WINTER],
    [SEASONS[2] + 0.4, SKY.day],
    [SEASONS[3] - 0.4, SKY.day],
    [SEASONS[3] + 0.4, SKY.noon],
  ]);
  const cam = drift(
    camAt(t, [
      [YEARS.start - 0.3, { x: 1500, y: 560, z: 0.72 }],
      [W(184, "Jack"), { x: 1300, y: 640, z: 0.85 }],
      [W(184, "He", 0) - 0.3, { x: 1150, y: 770, z: 1.35 }],
      [DREAMS, { x: 1180, y: 720, z: 1.3 }],
      [GREED - 0.4, { x: 1180, y: 740, z: 1.35 }],
      [YEARS.end + 0.5, { x: 1160, y: 760, z: 1.45 }],
    ]),
    t,
  );
  const hoe = swingArm(t, HOE_HITS);
  const hoeing = t > HOE_HITS[0] - 0.5 && t < HOE_HITS[3] + 0.4;
  const armR = hoeing ? 50 + hoe * 90 : undefined;
  const elbowR = hoeing ? 10 : undefined;
  const crownU = ramp(t, GREED - 0.3, GREED + 0.3);
  const away = ramp(t, CHARGE + 0.1, CHARGE + 1.1);
  const swipe = bump(t, CHARGE - 0.2, CHARGE + 0.5);
  const crownPos: Pt = away > 0 ? qbez([JY[0] + 160, JY[1] - 360], [JY[0] + 500, JY[1] - 560], [JY[0] + 900, JY[1] - 900], easeOut(away)) : lerpPt([JY[0] + 600, JY[1] - 520], [JY[0] + 160, JY[1] - 360], easeOut(crownU));
  const dream = hold(t, DREAMS - 0.6, DREAMS - 0.2, GREED - 0.8, GREED - 0.5);
  const shake = t > CHARGE + 0.2 && t < CHARGE + 1.2 ? Math.sin((t - CHARGE) * 20) * 8 : 0;
  const cast = stage(t, [
    [
      "JACK",
      JY[0],
      JY[1],
      {
        s: FARM_S.JACK,
        newBoots: true,
        face: 1,
        armR: swipe > 0 ? 60 + swipe * 100 : armR,
        elbowR: swipe > 0 ? 20 : elbowR,
        holdR: hoeing ? <Hoe rot={alongArm(armR ?? 50, elbowR ?? 10)} /> : undefined,
        lookAt: hoeing ? [0.7, 0.8] : crownU > 0.2 && away < 0.8 ? { at: crownPos } : dream > 0.2 ? [0.6, -1] : undefined,
        tilt: shake,
        happy: dream > 0.5 || (t > CHARGE + 1.2 && t < YEARS.end + 1) ? true : undefined,
        expr: crownU > 0.5 && t < CHARGE ? "flat" : undefined,
      },
    ],
  ]);
  const winter = seasonW(t, 1);
  return (
    <Farm
      t={t}
      cam={cam}
      sky={sky}
      fixed={1}
      rich={1}
      wet={0.5}
      children={
        <>
          <Actors list={cast} t={t} />
          {HOE_HITS.map((h) => (
            <Dust key={h} x={JY[0] + 200} y={JY[1] + 4} t={t} at={h} s={0.6} color="#c9a27a" />
          ))}
        </>
      }
      front={
        <g>
          {/* snow drifts in winter */}
          {winter > 0.01 && (
            <g opacity={winter}>
              {new Array(16).fill(true).map((_, i) => (
                <ellipse key={i} cx={-200 + i * 260} cy={1040 + (i % 3) * 30} rx={220} ry={34} fill="#ffffff" opacity={0.85} />
              ))}
            </g>
          )}
          <Thought x={JY[0] + 220} y={JY[1] - 420} s={dream} w={300} h={200} tx={JY[0] + 30} ty={JY[1] - 260}>
            <g transform={`rotate(${Math.sin(t * 2) * 8})`}>
              <Star s={1.2} />
            </g>
            <g transform="translate(90 30) scale(0.45)">
              <HeartShape />
            </g>
            <g transform="translate(-90 30) scale(0.5)">
              <Star fill="#7fd3ff" />
            </g>
          </Thought>
          {crownU > 0.01 && away < 1 && (
            <g transform={`translate(${crownPos[0]} ${crownPos[1] + Math.sin(t * 3) * 8}) rotate(${away * 400}) scale(${0.7 * (1 - away * 0.5)})`}>
              <Crown />
            </g>
          )}
          {crownU > 0.01 && away < 0.3 && <Twinkles x={crownPos[0]} y={crownPos[1]} t={t} r={70} n={4} s={1 - away * 3} />}
          <Word x={JY[0] + 40} y={JY[1] - 380} s={pop(t, CHARGE + 0.15, 0.25) * (1 - ramp(t, CHARGE + 1.2, CHARGE + 1.4))} text="No thanks!" size={44} color="#7ed957" />
        </g>
      }
      overlay={
        <g>
          <rect x={-10} y={-10} width={1940} height={1100} fill="#ff9a3d" opacity={seasonW(t, 0) * 0.1} />
          <rect x={-10} y={-10} width={1940} height={1100} fill="#eaf4ff" opacity={winter * 0.22} />
          <Particles t={t} kind="leaf" on={seasonW(t, 0)} />
          <Particles t={t} kind="snow" on={winter} />
          <Particles t={t} kind="petal" on={seasonW(t, 2)} />
          {SEASONS.map((a, i) => {
            const s = pop(t, a + 0.1, 0.35) * (1 - ramp(t, (SEASONS[i + 1] ?? YEARS.end + 1) - 0.4, (SEASONS[i + 1] ?? YEARS.end + 1) - 0.1));
            return (
              <Badge key={i} x={150} y={150} s={s} t={t} r={78}>
                <SeasonIcon i={i} />
              </Badge>
            );
          })}
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- 2. simple joys (a cut each)
const JoyFarm: React.FC<SceneProps> = ({ t }) => {
  // "He learned to enjoy simple things" — a rest on a bench by the cottage with Goldie
  const cam = drift(camAt(t, [[JOYS.start - 0.2, { x: 900, y: 760, z: 1.3 }], [MEAL - 0.2, { x: 930, y: 790, z: 1.5 }]]), t);
  const cast = stage(t, [
    ["JACK", 900, 1000, { s: FARM_S.JACK, newBoots: true, seat: 1, happy: true, armL: 30, armR: 30, lookAt: [0.3, -0.6] }],
    ["GOLDIE", 1060, 1004, { s: FARM_S.GOLDIE, face: -1, happy: true, sit: 0, lookAt: "JACK" }],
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
          <g transform="translate(910 1000) scale(0.6)">
            <Bench x={0} y={0} w={300} />
          </g>
          <Actors list={cast} t={t} />
          <Hearts x={980} y={760} t={t} on={ramp(t, W(185, "simple"), W(185, "simple") + 0.4)} />
          {[0, 1].map((i) => {
            const u = (t * 0.25 + i * 0.5) % 1;
            const bx = 700 + u * 500;
            const by = 820 - Math.sin(u * 9 + i) * 40;
            const wv = Math.abs(Math.sin(t * 18 + i));
            const col = i ? "#ffb3c7" : "#7fd3ff";
            return (
              <g key={i} transform={`translate(${bx} ${by})`}>
                <ellipse cx={-9} cy={0} rx={12} ry={9 * wv + 2} fill={col} {...ol(col, 1.2)} />
                <ellipse cx={9} cy={0} rx={12} ry={9 * wv + 2} fill={col} {...ol(col, 1.2)} />
              </g>
            );
          })}
        </>
      }
    />
  );
};
const JoyMeal: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[MEAL - 0.2, { x: 960, y: 640, z: 1.25 }], [SUNSET - 0.2, { x: 960, y: 660, z: 1.45 }]]), t);
  const spoon = Math.sin((t - MEAL) * 6);
  const cast = stage(t, [["JACK", 960, 960, { seat: 1, newBoots: true, happy: true, armR: 30 + Math.max(0, spoon) * 50, elbowR: -40 - Math.max(0, spoon) * 40, armL: -20, elbowL: -40, lookAt: [0.5, 0.8] }]]);
  return (
    <Kitchen
      t={t}
      cam={cam}
      night={0.35}
      rich={1}
      behind={<Actors list={cast} t={t} />}
      onTable={
        <g>
          <g transform={`translate(1060 ${TABLE.top})`}>
            <SoupBowl t={t} />
          </g>
          <g transform={`translate(800 ${TABLE.top})`}>
            <ellipse cx={0} cy={-26} rx={60} ry={26} fill="#e9a03b" {...ol("#e9a03b", 2)} />
            <path d="M-30 -36 L-20 -18 M0 -40 L6 -20 M28 -36 L24 -18" stroke="#c97a22" strokeWidth={4} strokeLinecap="round" />
          </g>
        </g>
      }
      front={<Hearts x={980} y={500} t={t} on={ramp(t, MEAL + 0.3, MEAL + 0.6)} />}
    />
  );
};
const JoySunset: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[SUNSET - 0.2, { x: 1300, y: 520, z: 0.8 }], [TALK - 0.2, { x: 1300, y: 450, z: 0.85 }]]), t);
  const cast = stage(t, [
    ["JACK", 1240, 990, { s: FARM_S.JACK, newBoots: true, face: 1, happy: true, lookAt: [0.4, -1], armL: 20 }],
    ["GOLDIE", 1380, 995, { s: FARM_S.GOLDIE, face: 1, happy: true, lookAt: [0.4, -1] }],
  ]);
  return (
    <Farm
      t={t}
      cam={cam}
      sky={SKY.sunset}
      fixed={1}
      rich={1}
      lit={1}
      children={
        <>
          <Actors list={cast} t={t} />
          <Hearts x={1310} y={760} t={t} on={ramp(t, SUNSET + 0.6, SUNSET + 1)} />
        </>
      }
    />
  );
};
const JoyTalk: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[TALK - 0.2, { x: 1170, y: 700, z: 1.2 }], [KIDS_LAUGH - 0.2, { x: 1170, y: 720, z: 1.35 }]]), t);
  const laugh = Math.max(0, Math.sin((t - TALK) * 3));
  const cast = stage(t, [
    ["HENRY", 1030, 990, { seat: 1, happy: laugh > 0.5, mouth: Math.abs(Math.sin(t * 9)) * 0.5 * (1 - laugh), lookAt: "JACK", armR: 30 + laugh * 30, hop: laugh * 6 }],
    ["JACK", 1300, 990, { seat: 1, newBoots: true, face: -1, happy: laugh > 0.3, mouth: laugh > 0.5 ? 0.6 : 0, lookAt: "HENRY", armR: 40 + Math.sin(t * 4) * 15, elbowR: 30 }],
  ]);
  return (
    <Outdoor
      t={t}
      cam={cam}
      sky={SKY.day}
      behind={
        <>
          <HenryCottage x={1750} />
          <AppleTree x={880} y={880} t={t} s={1.3} />
          <Bench x={1165} y={990} w={560} />
        </>
      }
      children={
        <>
          <Actors list={cast} t={t} />
          <Word x={1165} y={560} s={pop(t, TALK + 0.6, 0.3)} text="Ha ha!" size={56} color="#ffd23f" rot={-6} />
        </>
      }
    />
  );
};
const KID_LOOP: [Name, number, number][] = [
  ["EMMA", 1100, 0],
  ["NOAH", 1350, 1.7],
  ["LILY", 1600, 3.4],
];
const JoyKids: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[KIDS_LAUGH - 0.2, { x: 1350, y: 760, z: 1.3 }], [GOOSE - 0.2, { x: 1400, y: 780, z: 1.4 }]]), t);
  const kids: [Name, number, number, Opts][] = KID_LOOP.map(([name, cx, ph], i) => {
    const x = cx + Math.sin(t * 2.2 + ph) * 170;
    const vel = Math.cos(t * 2.2 + ph);
    return [
      name,
      x,
      990 + i * 14,
      {
        s: FARM_S[name],
        face: vel > 0 ? 1 : -1,
        walk: 1,
        phase: t * 12 + i,
        hop: Math.abs(Math.sin(t * 6 + i)) * 24,
        happy: true,
        armL: 120 + Math.sin(t * 10 + i) * 30,
        armR: 120 + Math.sin(t * 10 + i + 1) * 30,
      },
    ];
  });
  const cast = stage(t, [["JACK", 880, 1000, { s: FARM_S.JACK, newBoots: true, happy: true, lookAt: "NOAH", hop: Math.abs(Math.sin(t * 5)) * 6, armL: 40, armR: 40 }], ...kids]);
  return (
    <Farm
      t={t}
      cam={cam}
      sky={SKY.noon}
      fixed={1}
      rich={1}
      children={<Actors list={cast} t={t} />}
      front={<Word x={1350} y={680} s={pop(t, W(185, "laughing"), 0.3)} text="Hee hee!" size={52} color="#ff8fa8" rot={5} />}
      overlay={<Confetti t={t} at={KIDS_LAUGH + 0.2} n={30} />}
    />
  );
};
const JoyGoose: React.FC<SceneProps> = ({ t }) => {
  const g = walker(t, [
    [GOOSE - 0.3, 600],
    [HILL.start, 1500],
  ]);
  const cam = drift(camAt(t, [[GOOSE - 0.2, { x: 800, y: 760, z: 1.45 }], [HILL.start, { x: 1350, y: 760, z: 1.45 }]]), t);
  const cast = stage(t, [["GOLDIE", g.x, 1000, { face: 1, walk: 1, phase: t * 9, happy: true, flap: bump((t - GOOSE) % 1.4, 0, 0.5) * 0.4, hop: Math.abs(Math.sin(t * 4.5)) * 8 }]]);
  return (
    <Outdoor
      t={t}
      cam={cam}
      sky={SKY.day}
      behind={
        <g>
          {new Array(14).fill(true).map((_, i) => {
            const x = 300 + i * 110;
            const y = 900 + (i % 3) * 60;
            const col = ["#ff8fa8", "#ffd23f", "#c3a6ff", "#ffffff"][i % 4];
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(t * 2 + i) * 6})`}>
                <path d="M0 0 L0 -40" stroke="#5f9e4a" strokeWidth={5} />
                {[0, 72, 144, 216, 288].map((a) => (
                  <circle key={a} cx={Math.sin((a * Math.PI) / 180) * 12} cy={-40 - Math.cos((a * Math.PI) / 180) * 12} r={9} fill={col} {...ol(col, 1.2)} />
                ))}
                <circle cx={0} cy={-40} r={7} fill="#ffb02e" />
              </g>
            );
          })}
        </g>
      }
      children={
        <>
          <Actors list={cast} t={t} />
          <Hearts x={g.x + 40} y={760} t={t} on={1} />
        </>
      }
    />
  );
};

// ---------------------------------------------------------------- 3. the hilltop at sunset
const JH: Pt = [HILL_TOP[0] - 120, HILL_TOP[1]];
const GH: Pt = [HILL_TOP[0] + 140, HILL_TOP[1]];
const HillShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [HILL.start - 0.2, { x: 800, y: 700, z: 1.2 }],
      [SAT + 0.2, { x: 880, y: 680, z: 1.15 }],
      [ABOVE + 0.2, { x: 960, y: 640, z: 0.85 }],
      [SKYW - 0.3, { x: 960, y: 600, z: 0.85 }],
      [W(186, "pink"), { x: 1100, y: 420, z: 0.85 }],
      [GSAT - 0.4, { x: 1000, y: 640, z: 1.0 }],
      [YOUKNOW.start + 0.2, { x: 970, y: 690, z: 1.45 }],
      [HONKQ.start, { x: 1010, y: 720, z: 1.65 }],
      [FRIEND, { x: 970, y: 700, z: 1.6 }],
      [HONKS.end + 0.4, { x: 960, y: 660, z: 1.3 }],
    ]),
    t,
    0.6,
  );
  const j = walker(t, [
    [HILL.start - 0.3, 420],
    [SAT - 0.05, JH[0]],
  ]);
  const g = walker(t, [
    [W(186, "pink"), 1560],
    [GSAT + 0.3, GH[0]],
  ]);
  const jSeat = ramp(t, SAT, SAT + 0.35);
  const gSit = ramp(t, W(186, "beside"), W(186, "beside") + 0.4);
  const pat = hold(t, FRIEND - 0.2, FRIEND + 0.2, WRONG.end, WRONG.end + 0.4);
  const cast = stage(t, [
    [
      "JACK",
      j.x,
      JH[1],
      {
        s: 0.8,
        newBoots: true,
        face: 1,
        walk: j.walk,
        phase: j.phase,
        seat: jSeat,
        lookAt: t > GSAT - 0.3 ? "GOLDIE" : t > SKYW - 0.3 ? [0.4, -1] : undefined,
        armR: pat > 0 ? 40 + pat * 50 + Math.sin(t * 7) * 6 * pat : undefined,
        elbowR: pat > 0 ? 10 : undefined,
        happy: (t > HONKS.start && t < HONKS.end + 0.6) || (t > SKYW && t < GSAT) ? true : undefined,
      },
    ],
    [
      "GOLDIE",
      g.x,
      GH[1],
      {
        s: 0.85,
        face: -1,
        walk: g.walk,
        phase: t * 9,
        sit: gSit,
        lookAt: "JACK",
        happy: t > FRIEND && !(t > HONKS.start && t < HONKS.end) ? true : undefined,
        puff: hold(t, FRIEND, FRIEND + 0.4, HONKS.end, HONKS.end + 0.4) * 0.5,
      },
    ],
  ]);
  return (
    <Hilltop
      t={t}
      cam={cam}
      sky={SKY.sunset}
      children={
        <>
          <Actors list={cast} t={t} />
          <Hearts x={(JH[0] + GH[0]) / 2} y={JH[1] - 380} t={t} on={window4(t, FRIEND, FRIEND + 0.4, HONKS.end + 0.4, HONKS.end + 0.8)} />
          <Twinkles x={(JH[0] + GH[0]) / 2} y={JH[1] - 300} t={t} r={180} n={5} s={window4(t, W(189, "treasure"), W(189, "treasure") + 0.4, HONKS.end, HONKS.end + 0.4)} />
          {/* "the golden eggs were the greatest treasure" — a little glowing egg in a thought */}
          <Thought x={JH[0] - 250} y={JH[1] - 330} s={hold(t, W(187, "golden"), W(187, "golden") + 0.3, HONKQ.start, HONKQ.start + 0.3)} w={260} h={180} tx={JH[0] - 20} ty={JH[1] - 360}>
            <g transform="translate(0 40)">
              <GoldenEgg s={1.1} glow={0.6} rays={0.5} t={t} />
            </g>
          </Thought>
          <Word x={GH[0] + 40} y={GH[1] - 290} s={pop(t, HONKQ.start, 0.3) * (1 - ramp(t, HONKQ.end + 0.4, HONKQ.end + 0.6))} text="Honk?" size={56} color="#fff6c0" />
          <Word x={GH[0] + 40} y={GH[1] - 300} s={pop(t, HONKS.start, 0.3) * (1 - ramp(t, HONKS.end + 0.3, HONKS.end + 0.5))} text="Honk! Honk!" size={56} color="#fff6c0" />
        </>
      }
    />
  );
};

// ---------------------------------------------------------------- 4. the next morning: one shiny golden egg
const FLOOR = 990;
const EggShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [NEXT.start - 0.2, { x: NEST.x, y: 760, z: 1.7 }],
      [GUESS, { x: 1050, y: 680, z: 1.2 }],
      [NESTW + 0.2, { x: NEST.x, y: 780, z: 1.6 }],
      [ONE.start + 0.2, { x: NEST.x, y: 820, z: 2.3 }],
      [ONE.end, { x: NEST.x - 20, y: 810, z: 2.2 }],
      [THANKS.start + 0.3, { x: 1150, y: 680, z: 1.4 }],
      [SHARED.start, { x: 1150, y: 660, z: 1.35 }],
    ]),
    t,
    0.6,
  );
  const j = walker(t, [
    [GUESS - 0.3, -240],
    [NESTW + 0.3, 1000],
  ]);
  const rise = ramp(t, NESTW, NESTW + 0.5);
  const g = walker(t, [
    [NESTW + 0.2, NEST.x],
    [ONE.start, NEST.x + 300],
  ]);
  const pickA = THANKS.start - 0.4;
  const pickU = ramp(t, pickA, pickA + 0.4);
  const held = t > pickA + 0.3;
  const egg = <GoldenEgg s={1.1} glow={0.6} t={t} rays={0.4} />;
  const cast = stage(t, [
    [
      "JACK",
      j.x,
      FLOOR,
      {
        newBoots: true,
        face: 1,
        walk: j.walk,
        phase: j.phase,
        crouch: hold(t, pickA - 0.2, pickA + 0.1, pickA + 0.3, pickA + 0.6) * 0.7,
        wide: t > ONE.start && t < THANKS.start ? 0.7 : undefined,
        expr: t > ONE.start && t < THANKS.start - 0.4 ? "o" : undefined,
        armR: held ? (t > THANKS.start && t < W(193, "And") ? 160 : 70) : pickU > 0 ? 50 : undefined,
        elbowR: held ? 20 : undefined,
        holdR: held ? <g transform="translate(0 30)">{egg}</g> : undefined,
        hop: bump(t, W(193, "Goldie"), W(193, "Goldie") + 0.4) * 40,
        open: t > KNOW && t < KNOW + 0.5 ? 0.05 : undefined,
        lookAt: t > KNOW - 0.2 && t < KNOW + 0.6 ? "cam" : held ? "GOLDIE" : t > NESTW - 0.5 ? { at: [NEST.x, NEST.y - 30] } : undefined,
        happy: t > THANKS.start && t < W(193, "And") ? true : undefined,
      },
    ],
    [
      "GOLDIE",
      rise < 1 ? NEST.x : g.x,
      rise < 1 ? NEST.y + 20 - rise * 0 : FLOOR,
      {
        face: rise < 1 ? 1 : g.walk > 0.1 ? 1 : -1,
        walk: g.walk,
        phase: t * 9,
        sit: 1 - rise,
        lookAt: t > ONE.start ? "JACK" : t < GUESS ? "cam" : "JACK",
        happy: t > ONE.start ? true : undefined,
        puff: hold(t, ONE.start, ONE.start + 0.4, THANKS.end, THANKS.end + 0.4) * 0.6,
        open: t < GUESS - 0.4 && t > NEXT.start + 0.5 ? 0.05 : undefined,
        shadow: rise > 0.9,
      },
    ],
  ]);
  const eggPos = lerpPt([NEST.x, NEST.y + 14], [j.x + 140, FLOOR - 180], easeOut(pickU));
  const showEgg = t > NESTW + 0.1 && !held;
  const goldie = cast.filter((a) => a.name === "GOLDIE");
  const jack = cast.filter((a) => a.name === "JACK");
  return (
    <BarnInside
      t={t}
      cam={cam}
      light={0.55 + ramp(t, NEXT.start, GUESS) * 0.35}
      glow={0.3 + ramp(t, NESTW, ONE.start) * 0.7}
      children={
        <>
          {rise < 1 && <Actors list={goldie} t={t} />}
          {showEgg && (
            <g transform={`translate(${eggPos[0]} ${eggPos[1]}) scale(${pop(t, NESTW + 0.1, 0.4)})`}>
              <GoldenEgg s={1.2} glow={0.9} rays={window4(t, ONE.start - 0.1, ONE.start + 0.3, THANKS.start - 0.6, THANKS.start - 0.3) + 0.3} t={t} />
            </g>
          )}
          <Twinkles x={NEST.x} y={NEST.y - 40} t={t} r={130} n={6} s={ramp(t, ONE.start - 0.2, ONE.start + 0.2) * (1 - ramp(t, THANKS.start, THANKS.start + 0.4))} />
        </>
      }
      front={
        <g>
          {rise >= 1 && <Actors list={goldie} t={t} />}
          <Actors list={jack} t={t} />
          <Burst x={NEST.x} y={NEST.y - 30} t={t} at={ONE.start} s={1.4} />
          <Word x={NEST.x} y={NEST.y - 300} s={pop(t, W(192, "egg"), 0.3) * (1 - ramp(t, THANKS.start - 0.2, THANKS.start))} text="WOW!" size={100} color="#ffd23f" rot={-4} />
          <Thought x={j.x + 280} y={360} s={hold(t, W(193, "this") - 0.1, W(193, "this") + 0.3, SHARED.start - 0.3, SHARED.start)} w={360} h={220} tx={j.x + 60} ty={FLOOR - 470}>
            {/* a fence and a swing: what he'll do with it */}
            <g transform="translate(-80 40)">
              {[-50, 0, 50].map((x) => (
                <rect key={x} x={x - 7} y={-70} width={14} height={70} rx={3} fill="#c9a77a" {...ol("#c9a77a", 1.6)} />
              ))}
              <rect x={-66} y={-56} width={132} height={12} rx={4} fill="#c9a77a" {...ol("#c9a77a", 1.6)} />
              <rect x={-66} y={-28} width={132} height={12} rx={4} fill="#c9a77a" {...ol("#c9a77a", 1.6)} />
            </g>
            <g transform={`translate(80 -70) rotate(${Math.sin(t * 3) * 14})`}>
              <path d="M-26 0 L-26 90 M26 0 L26 90" stroke="#8b6a4a" strokeWidth={4} />
              <rect x={-36} y={86} width={72} height={12} rx={5} fill="#e8634a" {...ol("#e8634a", 1.6)} />
            </g>
            <g transform="translate(0 -60) scale(0.3)">
              <HeartShape />
            </g>
          </Thought>
        </g>
      }
      overlay={<Confetti t={t} at={W(192, "egg")} n={40} />}
    />
  );
};

// ---------------------------------------------------------------- 5. sharing: Henry's fence, then a swing for the village children
const FENCE = { x0: 1180, x1: 1560, y: 960 };
const FIX_HITS = [FIX - 0.1, FIX + 0.3, FIX + 0.7, FIX + 1.1];
const FenceShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[SHARED.start - 0.2, { x: 1250, y: 700, z: 1.15 }], [HELPED, { x: 1300, y: 720, z: 1.25 }], [BUILT, { x: 1320, y: 720, z: 1.3 }]]), t);
  const j = walker(t, [
    [SHARED.start - 0.2, 300],
    [HELPED - 0.1, 1040],
  ]);
  const hammering = t > FIX_HITS[0] - 0.5;
  const sw = swingArm(t, FIX_HITS);
  const armR = hammering ? 95 + sw * 75 : -10;
  const elbowR = hammering ? 10 - sw * 30 : -60;
  const fix = ramp(t, FIX_HITS[0], FIX_HITS[3]);
  const cast = stage(t, [
    [
      "JACK",
      j.x,
      1000,
      {
        newBoots: true,
        face: 1,
        walk: j.walk,
        phase: j.phase,
        armR,
        elbowR,
        armL: hammering ? undefined : -10,
        elbowL: hammering ? undefined : -60,
        holdR: hammering ? <Hammer rot={alongArm(armR, elbowR)} s={1.1} /> : undefined,
        holdBoth: hammering ? undefined : (
          <g transform="translate(0 10) rotate(-6)">
            <rect x={-120} y={-12} width={240} height={18} rx={6} fill="#e0bf8a" {...ol("#e0bf8a", 2)} />
            <rect x={-110} y={8} width={240} height={18} rx={6} fill="#d8b37a" {...ol("#d8b37a", 2)} />
          </g>
        ),
        lookAt: hammering ? { at: [FENCE.x0, FENCE.y - 90] } : undefined,
        happy: t > FIX_HITS[3] + 0.2 ? true : undefined,
      },
    ],
    ["HENRY", 1780, 1000, { face: -1, lookAt: "JACK", happy: t > FIX_HITS[3] ? true : undefined, armR: t > FIX_HITS[3] ? 150 + Math.sin(t * 12) * 15 : 20, armL: t > FIX_HITS[3] ? 150 + Math.sin(t * 12 + 1) * 15 : undefined, hop: t > FIX_HITS[3] ? Math.abs(Math.sin(t * 8)) * 14 : 0 }],
  ]);
  return (
    <Outdoor
      t={t}
      cam={cam}
      sky={SKY.day}
      behind={
        <>
          <HenryCottage x={1500} />
          <AppleTree x={500} y={880} t={t} s={1.1} />
          <OldFence x0={FENCE.x0} x1={FENCE.x1} y={FENCE.y} fix={fix} />
        </>
      }
      children={
        <>
          <Actors list={cast} t={t} />
          {FIX_HITS.map((h) => (
            <Burst key={h} x={FENCE.x0 + 10} y={FENCE.y - 90} t={t} at={h} s={0.6} />
          ))}
          <Word x={FENCE.x0 + 80} y={FENCE.y - 240} s={pop(t, FIX_HITS[1], 0.2) * (1 - ramp(t, FIX_HITS[3] + 0.2, FIX_HITS[3] + 0.4))} text="Bonk! Bonk!" size={54} color="#ffb347" />
          <Sparkle x={FENCE.x0 + 120} y={FENCE.y - 150} s={window4(t, FIX_HITS[3] + 0.1, FIX_HITS[3] + 0.3, BUILT - 0.4, BUILT - 0.2) * 1.2} rot={t * 120} />
          <Sparkle x={FENCE.x1 - 60} y={FENCE.y - 120} s={window4(t, FIX_HITS[3] + 0.2, FIX_HITS[3] + 0.4, BUILT - 0.4, BUILT - 0.2)} rot={-t * 120} />
        </>
      }
    />
  );
};
const PIVOT: Pt = [1160, 520];
const SwingShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[BUILT - 0.4, { x: 1100, y: 620, z: 1.0 }], [W(194, "children"), { x: 1150, y: 640, z: 1.05 }], [KIDS.end + 0.3, { x: 1150, y: 660, z: 1.15 }]]), t);
  const hits = [BUILT, BUILT + 0.4];
  const sw = swingArm(t, hits);
  const armR = t < SWINGW + 0.3 ? 95 + sw * 70 : t > KIDS.start ? 150 + Math.sin(t * 10) * 16 : 30;
  const elbowR = t < SWINGW + 0.3 ? 10 - sw * 30 : 20;
  const swingIn = pop(t, SWINGW - 0.1, 0.45);
  const onSwing = t > W(194, "children");
  const a = onSwing ? Math.sin((t - W(194, "children")) * 2.6) * 22 * ramp(t, W(194, "children"), W(194, "children") + 0.6) : 0;
  const cheer = t > KIDS.start - 0.1;
  const lily = stage(t, [["LILY", 0, 0, { seat: 1, happy: true, shadow: false, armL: 160, armR: 160, elbowL: 10, elbowR: 10 }]]);
  const cast = stage(t, [
    ["JACK", 760, 1000, { newBoots: true, face: 1, armR, elbowR, holdR: t < SWINGW + 0.3 ? <Hammer rot={alongArm(armR, elbowR)} s={1.1} /> : undefined, happy: cheer || onSwing ? true : undefined, lookAt: onSwing ? "LILY" : { at: [PIVOT[0], 800] } }],
    ...((onSwing ? [] : [["LILY", 1380, 1000, { face: -1, happy: true, hop: bump(t, SWINGW, SWINGW + 0.4) * 30 }]]) as [Name, number, number, Opts][]),
    ["EMMA", 1500, 1005, { face: -1, happy: cheer ? true : undefined, hop: cheer ? Math.abs(Math.sin(t * 8)) * 26 : bump(t, SWINGW, SWINGW + 0.4) * 24, armL: cheer ? 160 : undefined, armR: cheer ? 160 : undefined }],
    ["NOAH", 1650, 1000, { face: -1, happy: cheer ? true : undefined, hop: cheer ? Math.abs(Math.sin(t * 8 + 1)) * 26 : bump(t, SWINGW + 0.1, SWINGW + 0.5) * 24, armL: cheer ? 160 : undefined, armR: cheer ? 160 : undefined }],
  ]);
  return (
    <Outdoor
      t={t}
      cam={cam}
      sky={SKY.day}
      behind={<AppleTree x={960} y={900} t={t} s={1.4} />}
      children={
        <>
          {swingIn > 0.01 && (
            <g transform={`translate(${PIVOT[0]} ${PIVOT[1]}) scale(${swingIn}) translate(${-PIVOT[0]} ${-PIVOT[1]})`}>
              <Swing x={PIVOT[0]} y={PIVOT[1]} a={a} rider={onSwing ? <g transform="translate(0 -6) scale(0.85)"><Actors list={lily} t={t} /></g> : undefined} />
            </g>
          )}
          <Actors list={cast} t={t} />
          {hits.map((h) => (
            <Burst key={h} x={PIVOT[0] - 60} y={PIVOT[1] + 300} t={t} at={h} s={0.5} />
          ))}
          <Burst x={PIVOT[0]} y={PIVOT[1] + 200} t={t} at={SWINGW} s={1.5} />
          <Word x={PIVOT[0]} y={PIVOT[1] - 40} s={pop(t, SWINGW, 0.3) * (1 - ramp(t, KIDS.start - 0.4, KIDS.start - 0.2))} text="Ta-da!" size={70} color="#ffd23f" />
          <Word x={1570} y={680} s={pop(t, KIDS.start, 0.3)} text="Thank you!" size={64} color="#7ed957" rot={-5} />
          <Hearts x={1580} y={700} t={t} on={ramp(t, KIDS.start + 0.3, KIDS.start + 0.6)} />
        </>
      }
      overlay={<Confetti t={t} at={KIDS.start} n={60} />}
    />
  );
};

// ---------------------------------------------------------------- 6. the moral over a golden sunset
const TitleText: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly size: number; readonly text: string }> = ({ x, y, s, size, text }) =>
  s <= 0.01 ? null : (
    <text
      transform={`translate(${x} ${y}) scale(${s})`}
      textAnchor="middle"
      fontFamily={FONT}
      fontWeight={800}
      fontSize={size}
      fill="#fff8e6"
      stroke={G.goldDark}
      strokeWidth={size * 0.07}
      strokeLinejoin="round"
      paintOrder="stroke"
      style={{ filter: "drop-shadow(0 6px 0 #c98a2a)" }}
    >
      {text}
    </text>
  );
const MoralShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[MORAL.start - 0.2, { x: 960, y: 640, z: 1.15 }], [GREED2 - 0.3, { x: 960, y: 560, z: 0.95 }], [EVER.start, { x: 960, y: 540, z: 0.9 }]]), t, 0.5);
  const cast = stage(t, [
    ["JACK", JH[0], JH[1], { s: 0.8, newBoots: true, seat: 1, lookAt: [0.6, -0.8], happy: t > BUT ? true : undefined, armR: 40, elbowR: 20 }],
    ["GOLDIE", GH[0], GH[1], { s: 0.85, face: -1, sit: 1, happy: true, lookAt: "JACK" }],
  ]);
  const l1 = pop(t, GREED2 - 0.1, 0.45);
  const l2 = pop(t, BUT - 0.1, 0.45);
  const band = ramp(t, GREED2 - 0.4, GREED2 + 0.2);
  return (
    <Hilltop
      t={t}
      cam={cam}
      sky={SKY.sunset}
      children={
        <>
          <Actors list={cast} t={t} />
          <Hearts x={HILL_TOP[0] + 10} y={HILL_TOP[1] - 330} t={t} on={window4(t, W(196, "learned"), W(196, "learned") + 0.5, GREED2 - 0.5, GREED2)} />
          {/* "something gold could never teach him" — a coin that fades away */}
          {(() => {
            const s = hold(t, W(196, "gold") - 0.1, W(196, "gold") + 0.2, W(196, "teach"), W(196, "him") + 0.3);
            return s > 0.01 ? (
              <g transform={`translate(${HILL_TOP[0] + 10} ${HILL_TOP[1] - 440}) scale(${s * 2})`}>
                <Coin s={1} spin={t * 3} />
                <Cross s={pop(t, W(196, "never"), 0.3) * 0.45} r={60} />
              </g>
            ) : null;
          })()}
        </>
      }
      overlay={
        <g>
          <rect x={-10} y={-10} width={1940} height={480} fill="url(#ggMoralBand)" opacity={band} />
          <defs>
            <linearGradient id="ggMoralBand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5a2e4a" stopOpacity="0.45" />
              <stop offset="1" stopColor="#5a2e4a" stopOpacity="0" />
            </linearGradient>
          </defs>
          <TitleText x={960} y={170} s={l1} size={92} text="Greed makes us want more and more." />
          <TitleText x={960} y={320} s={l2} size={84} text="But gratitude helps us love" />
          <TitleText x={960} y={420} s={l2} size={84} text="what we already have." />
          {[0, 1, 2, 3, 4].map((i) => (
            <Sparkle key={i} x={300 + i * 330} y={250 + (i % 2) * 120} s={window4(t, BUT + i * 0.1, BUT + 0.3 + i * 0.1, 99999, 99999) * (0.8 + Math.sin(t * 3 + i) * 0.3)} rot={t * 90} />
          ))}
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- 7. happily ever after: everyone on the farm waving
const EVERYONE: [Name, number][] = [
  ["HENRY", 980],
  ["JACK", 1120],
  ["GOLDIE", 1260],
  ["EMMA", 1400],
  ["NOAH", 1510],
  ["LILY", 1620],
];
const EverShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[EVER.start - 0.2, { x: 1300, y: 640, z: 0.85 }], [W(197, "happily"), { x: 1300, y: 760, z: 1.3 }], [CTA.start, { x: 1300, y: 780, z: 1.45 }]]), t);
  const wave = t > W(197, "happily") - 0.2;
  const cast = stage(
    t,
    EVERYONE.map(([name, x], i) => [
      name,
      x,
      1000 + (i % 2) * 10,
      name === "GOLDIE"
        ? { s: FARM_S.GOLDIE, happy: true, flap: wave ? 0.6 : 0, hop: wave ? Math.abs(Math.sin(t * 6)) * 20 : 0, lookAt: "cam" }
        : {
            s: FARM_S[name],
            newBoots: name === "JACK" ? true : undefined,
            face: x > 1260 ? -1 : 1,
            happy: wave,
            lookAt: "cam",
            armR: wave ? 150 + Math.sin(t * 11 + i) * 20 : undefined,
            elbowR: wave ? 20 : undefined,
            hop: wave ? bump((t * 1.4 + i * 0.3) % 1.4, 0, 0.5) * 22 : 0,
          },
    ]),
  );
  return (
    <Farm
      t={t}
      cam={cam}
      sky={skyAt(t, [
        [EVER.start, SKY.day],
        [CTA.start, { ...SKY.day, warm: 0.12 }],
      ])}
      fixed={1}
      rich={1}
      children={
        <>
          <Actors list={cast} t={t} />
          <Hearts x={1120} y={760} t={t} on={ramp(t, W(197, "happily"), W(197, "happily") + 0.4)} />
          <Hearts x={1400} y={780} t={t + 0.7} on={ramp(t, W(197, "wonderful"), W(197, "wonderful") + 0.4)} />
          <Twinkles x={1260} y={850} t={t} r={110} n={4} s={ramp(t, W(197, "Goldie") - 0.2, W(197, "Goldie") + 0.2)} />
        </>
      }
      overlay={
        <g>
          <TitleText x={960} y={170} s={pop(t, W(197, "happily") - 0.1, 0.45)} size={110} text="Happily ever after!" />
          <Confetti t={t} at={W(197, "happily")} n={50} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- 8. the call to action, on a soft comic panel
const Panel: React.FC<{ readonly t: number; readonly children?: React.ReactNode }> = ({ t, children }) => {
  const v = useView();
  return (
    <AbsoluteFill style={{ backgroundColor: "#f6d98c" }}>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="ggCtaPanel" cx="0.5" cy="0.45" r="0.75">
            <stop offset="0" stopColor="#fff6d8" />
            <stop offset="1" stopColor="#f6d98c" />
          </radialGradient>
        </defs>
        <rect x={-10} y={-10} width={v.w + 20} height={v.h + 20} fill="url(#ggCtaPanel)" />
        {new Array(11).fill(true).map((_, r) =>
          new Array(18).fill(true).map((__, k) => {
            const x = ((k * 120 + (r % 2) * 60 + t * 18) % (v.w + 240)) - 120;
            const y = (((r * 120 - t * 10) % (v.h + 240)) + v.h + 240) % (v.h + 240) - 120;
            return <circle key={`${r}-${k}`} cx={x} cy={y} r={9 + Math.sin(t * 2 + r + k) * 3} fill="#ffe9a6" opacity={0.55} />;
          }),
        )}
        {children}
      </svg>
    </AbsoluteFill>
  );
};
const CtaShot: React.FC<SceneProps> = ({ t }) => {
  const thumbs = pop(t, THUMBS - 0.1, 0.45);
  const honk = t > HONKEND.start && t < HONKEND.end + 0.2;
  const cast = stage(t, [
    [
      "JACK",
      470,
      1150,
      {
        s: 1.45,
        newBoots: true,
        lookAt: "cam",
        shadow: false,
        armR: t > THUMBS - 0.2 && t < BIGHONK ? 120 : t > COMMENTS && t < THUMBS - 0.3 ? 70 : 30,
        elbowR: t > THUMBS - 0.2 && t < BIGHONK ? 40 : 20,
        happy: t > THUMBS || t < W(198, "today") ? true : undefined,
        tilt: Math.sin(t * 2) * 4,
      },
    ],
    ["GOLDIE", 1480, 1130, { s: 1.7, face: -1, lookAt: "cam", shadow: false, puff: hold(t, BIGHONK, BIGHONK + 0.4, HONKEND.end, HONKEND.end + 0.3) * 0.7, flap: honk ? 1 : 0, happy: t > BIGHONK && !honk ? true : undefined, hop: honk ? Math.abs(Math.sin(t * 9)) * 30 : 0 }],
  ]);
  const q = pop(t, CTA.start, 0.4) * (1 - ramp(t, COMMENTS - 0.3, COMMENTS - 0.1));
  const btn = pop(t, COMMENTS - 0.1, 0.45) * (1 - ramp(t, HONKEND.end + 0.2, HONKEND.end + 0.5));
  const tap = bump(t, THUMBS - 0.05, THUMBS + 0.35);
  const hand = hold(t, COMMENTS + 0.3, COMMENTS + 0.7, THUMBS + 0.9, THUMBS + 1.3);
  return (
    <Panel t={t}>
      <Actors list={cast} t={t} />
      {q > 0.01 && (
        <g transform={`translate(960 ${330 + Math.sin(t * 3) * 8}) scale(${q})`}>
          <HeartShape s={2.6} />
          <text y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={110} fill="#ffffff">
            ?
          </text>
        </g>
      )}
      {btn > 0.01 && (
        <g transform={`translate(1150 ${330 + Math.sin(t * 3) * 6}) scale(${btn * 1.1 * (1 + thumbs * 0.04)})`}>
          <SubscribeButton t={t} press={tap} done={t > THUMBS + 0.2} />
          {hand > 0.01 && (
            <g transform={`translate(150 ${60 + (1 - hand) * 260})`} opacity={hand}>
              <TapHand tap={tap} />
            </g>
          )}
        </g>
      )}
      <Burst x={1150} y={330} t={t} at={THUMBS + 0.15} s={2.2} />
      <Word x={960} y={130} s={pop(t, CTA.start, 0.4) * (1 - ramp(t, COMMENTS - 0.3, COMMENTS - 0.1))} text="Thankful for...?" size={84} color="#ff8fa8" rot={-3} />
      <Word x={960} y={130} s={pop(t, COMMENTS, 0.4) * (1 - ramp(t, HONKEND.start - 0.3, HONKEND.start - 0.1))} text="Please subscribe!" size={92} color="#ff5c5c" rot={-3} />
      <Word x={1420} y={330} s={pop(t, HONKEND.start, 0.3)} text="HONK! HONK!" size={100} color="#ffd23f" rot={6} />
    </Panel>
  );
};

// ---------------------------------------------------------------- 9. The End
const EndCard: React.FC<SceneProps> = ({ t }) => {
  const v = useView();
  const s = pop(t, THE_END.start - 0.05, 0.5);
  const cast = stage(t, [
    ["JACK", 1580, 1000, { s: 0.62, newBoots: true, lookAt: "cam", armR: 150 + Math.sin(t * 10) * 16, elbowR: 20, auto: false, happy: true }],
    ["GOLDIE", 1800, 1005, { s: 0.75, face: -1, lookAt: "cam", hop: bump((t * 1.6) % 2, 0.2, 0.6) * 20, flap: 0.4, happy: true }],
  ]);
  return (
    <>
      <Farm
        t={t}
        cam={{ x: 1640 - ramp(t, THE_END.start - 0.2, THE_END.end + 3) * 60, y: 560, z: 0.95 }}
        sky={SKY.sunset}
        fixed={1}
        rich={1}
        glow={1}
        lit={1}
        children={
          <>
            <Actors list={cast} t={t} />
            <Hearts x={1690} y={720} t={t} on={1} />
          </>
        }
      />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: v.h > v.w ? 300 : 140, textAlign: "center" }}>
        <div style={{ transform: `scale(${s}) rotate(${Math.sin(t * 2) * 1.5}deg)`, fontFamily: FONT, fontWeight: 800, fontSize: 200, lineHeight: 1, color: "#fff8e6", WebkitTextStroke: `5px ${G.goldDark}`, paintOrder: "stroke fill", textShadow: "0 8px 0 #c98a2a, 0 14px 24px rgba(90,58,34,0.35)" }}>
          The End!
        </div>
      </AbsoluteFill>
    </>
  );
};

export const S14Treasure: React.FC<SceneProps> = ({ t }) => {
  if (t < JOYS.start - 0.15) return <YearsShot t={t} />;
  if (t < MEAL - 0.2) return <JoyFarm t={t} />;
  if (t < SUNSET - 0.2) return <JoyMeal t={t} />;
  if (t < TALK - 0.2) return <JoySunset t={t} />;
  if (t < KIDS_LAUGH - 0.2) return <JoyTalk t={t} />;
  if (t < GOOSE - 0.2) return <JoyKids t={t} />;
  if (t < HILL.start - 0.15) return <JoyGoose t={t} />;
  if (t < NEXT.start - 0.15) return <HillShot t={t} />;
  if (t < SHARED.start - 0.15) return <EggShot t={t} />;
  if (t < BUILT - 0.4) return <FenceShot t={t} />;
  if (t < MORAL.start - 0.15) return <SwingShot t={t} />;
  if (t < EVER.start - 0.15) return <MoralShot t={t} />;
  if (t < CTA.start - 0.15) return <EverShot t={t} />;
  if (t < THE_END.start - 0.15) return <CtaShot t={t} />;
  return <EndCard t={t} />;
};

export const S14_CUES: Cue[] = [
  c(YEARS.start, "whoosh-soft", 1.5, 0.5),
  c(SEASONS[0] + 0.1, "pop-small"),
  c(SEASONS[1] + 0.1, "pop-small"),
  c(SEASONS[1], "tunnel-wind", 2.5, 0.35),
  c(SEASONS[2] + 0.1, "pop-small"),
  c(SEASONS[2] + 0.2, "heavenly-shimmer", 2.5, 0.4),
  c(SEASONS[3] + 0.1, "pop-small"),
  ...each(HOE_HITS, "bonk", 0.4, 0.35),
  c(DREAMS - 0.5, "pop"),
  c(DREAMS, "ding", 1.2, 0.5),
  c(GREED - 0.3, "heavenly-shimmer2", 2, 0.5),
  c(CHARGE + 0.1, "whoosh", 1, 0.6),
  c(CHARGE + 0.15, "pop"),
  c(JOYS.start - 0.15, "swipe", 0.5, 0.6),
  c(W(185, "simple"), "ding", 1.2, 0.4),
  c(MEAL - 0.2, "swipe", 0.5, 0.6),
  c(MEAL + 0.3, "pop-small"),
  c(SUNSET - 0.2, "swipe", 0.5, 0.6),
  c(SUNSET + 0.3, "heavenly-shimmer1", 2.5, 0.5),
  c(TALK - 0.2, "swipe", 0.5, 0.6),
  c(TALK + 0.6, "pop-small"),
  c(KIDS_LAUGH - 0.2, "swipe", 0.5, 0.6),
  c(KIDS_LAUGH + 0.2, "boing", 0.6, 0.4),
  c(W(185, "laughing"), "pop"),
  c(GOOSE - 0.2, "swipe", 0.5, 0.6),
  c(W(185, "waddling"), v("honk", 3), 0.7, 0.6),
  c(HILL.start, "footsteps", 1.4, 0.4),
  c(SAT + 0.1, "pop-small"),
  c(ABOVE, "whoosh-soft", 1, 0.4),
  c(SKYW, "heavenly-shimmer", 3, 0.5),
  c(GSAT, "footsteps", 1, 0.3),
  c(W(186, "beside"), "pop-small"),
  c(W(187, "golden"), "pop"),
  c(W(189, "treasure"), "heavenly-shimmer2", 2.5, 0.5),
  c(FRIEND, "pop-small"),
  c(NEXT.start, v("rooster", 2), 2, 0.4),
  c(GUESS, "footsteps", 1.6, 0.4),
  c(NESTW, "tension-riser", 1.2, 0.3),
  c(ONE.start, "jackpot", 3, 0.6),
  c(ONE.start, "heavenly-shimmer", 3),
  c(W(192, "egg"), "pop"),
  c(THANKS.start - 0.4, "pop-small"),
  c(W(193, "Goldie"), "boing", 0.6, 0.5),
  c(W(193, "this") - 0.1, "pop"),
  c(KNOW, "ding", 1.2, 0.4),
  c(SHARED.start - 0.15, "swipe", 0.5, 0.6),
  c(SHARED.start, "footsteps", 1.6, 0.4),
  ...FIX_HITS.map((h) => c(h, "bonk", 0.5, 0.6)),
  c(FIX_HITS[3] + 0.3, "ding", 1.2, 0.4),
  c(BUILT - 0.4, "swipe", 0.5, 0.6),
  ...[BUILT, BUILT + 0.4].map((h) => c(h, "bonk", 0.5, 0.5)),
  c(SWINGW, "pop"),
  c(SWINGW + 0.05, "heavenly-shimmer1", 2, 0.5),
  c(W(194, "children"), "creak", 1.4, 0.5),
  c(KIDS.start, "jackpot", 2.5, 0.4),
  c(KIDS.start + 0.3, "creak1", 1.2, 0.4),
  c(MORAL.start - 0.15, "whoosh-soft", 1, 0.5),
  c(W(196, "gold"), "coins", 1.2, 0.4),
  c(W(196, "never"), "pop-small"),
  c(GREED2 - 0.1, "pop"),
  c(BUT - 0.1, "pop"),
  c(BUT, "heavenly-shimmer2", 3, 0.6),
  c(EVER.start - 0.15, "swipe", 0.5, 0.6),
  c(W(197, "happily") - 0.1, "pop"),
  c(W(197, "happily"), "jackpot", 2.5, 0.45),
  c(W(197, "Goldie"), v("honk", 3), 0.7, 0.6),
  c(CTA.start - 0.15, "swipe", 0.5, 0.6),
  c(CTA.start, "pop"),
  c(COMMENTS - 0.1, "pop"),
  c(THUMBS, "click"),
  c(THUMBS + 0.15, "ding"),
  c(THUMBS + 0.3, "notification", 1.2, 0.6),
  c(BIGHONK, "boing", 0.6, 0.4),
  c(THE_END.start - 0.15, "whoosh-soft", 0.8, 0.5),
  c(THE_END.start, "heavenly-shimmer", 3, 0.7),
  c(THE_END.start + 0.1, "pop"),
];
