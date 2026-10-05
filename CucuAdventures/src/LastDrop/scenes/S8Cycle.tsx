import React from "react";
import { important } from "../../GoldenGoose/hide";
import { Cue, c, each } from "../cues";
import { ConfusedCloud, FarPeak, LostLand, SkyScreen } from "../kingdom";
import { Burst, CountNumber, CycleArrows, Rain, Ripple, Sparkles, Splash, Steam, Thought, WaterDrop, Word } from "../props";
import { Actors, Cam, Layer, Opts, camAt, drift, stage, walker } from "../stage";
import { P, Pt, bump, colorMix, ease, hold, mix, ol, pop, ramp } from "../theme";
import { L, Name, S, W } from "../timing";
import { Tap } from "../town";
import { DRIP_S, DROPLET_S, FEET, KID_S, WALLY_S, WALLY_Y } from "./S7LostLand";
import { SceneProps } from "./types";

// 8. The Water Cycle — "I didn't steal your water", the huge confused black cloud, Wally's bright water-cycle loop on a
// floating screen (sun → steam → clouds → rain → rivers and lakes, round and round), the join-in arm moves facing the
// camera (point up, big cloud, wiggly rain), "clean water is precious", the Waterfall of Tomorrow far away, and off they go.

const S8 = S(8).start;
const END = S(8).end;
const BUT = L(134, "MR DRIP");
const POINT = W(135, "pointed");
const HUGE = W(135, "huge");
const SPIN = W(135, "spinning");
const PEOPLE = L(136, "MR DRIP");
const WASTED = W(136, "wasted");
const CONF = W(136, "confused");
const WC = L(137, "MAX");
const TRAVELS = L(138, "WALLY");
const WATCH = W(138, "Watch");
const WARM = W(139, "warm");
const SUN = W(139, "sun");
const FLOAT = W(139, "float");
const STEAM = W(139, "invisible");
const HIGH = W(140, "High");
const CLOUDS = W(140, "clouds");
const HEAVY = W(140, "heavy");
const RAIN = W(140, "rain");
const PITTER = W(140, "Pitter");
const PATTER = W(140, "patter");
const FILLS = W(141, "fills");
const ROUND = W(141, "round");
const JOIN = L(142, "NARRATOR");
const POINTUP = W(142, "Point");
const ARMS = W(142, "Make");
const WIGGLE = W(142, "wiggle");
const DISAPPEAR = L(143, "EMMA");
const EXACTLY = L(144, "WALLY");
const PRECIOUS = W(144, "precious");
const WASTE = W(144, "waste");
const DIRTY = W(144, "dirty");
const ENOUGH = W(144, "enough");
const WHATDO = L(145, "MAX");
const POINT2 = W(146, "pointed");
const SPARKLING = W(146, "sparkling");
const REACH = L(147, "MR DRIP");
const WATERFALL = W(147, "Waterfall");
const WHATS = L(148, "EMMA");
const LASTDROP = L(149, "MR DRIP");
const LOOKED = W(150, "looked");
const OTHER = W(150, "other");
const STARTED = W(150, "started");

const SKY_ON = WATCH + 0.45; // the cut up to Wally's sky screen
const SKY_OFF = JOIN.start - 0.05;
// the lineup that does the arm moves (kept for the rest of the scene)
const X = { WALLY: 860, MAX: 1000, EMMA: 1150, DROPLET: 1240, DRIP: 1620 } as const;
const CLOUD_AT: Pt = [1180, 230];
const SCREEN = { x: 1240, y: -290, w: 1300, h: 700 };
const CYC: Pt = [650, 360]; // loop centre inside the screen
const CR = 230; // loop radius
const PEAK_ON = (t: number) => (t > POINT2 + 0.4 && t < WHATS.start - 0.1 ? ramp(t, POINT2 + 0.6, SPARKLING + 0.3) : t > STARTED - 0.25 ? 1 : 0);

const CAM8: [number, Cam][] = [
  [S8, { x: 1400, y: 600, z: 1.2 }],
  [POINT - 0.1, { x: 1420, y: 600, z: 1.22 }],
  [HUGE + 0.5, { x: 1250, y: 330, z: 1.2 }],
  [PEOPLE.start, { x: 1270, y: 330, z: 1.22 }],
  [PEOPLE.start + 0.8, { x: 1380, y: 520, z: 1.05 }],
  [WC.start, { x: 1400, y: 540, z: 1.08 }],
  [TRAVELS.start + 0.4, { x: 1180, y: 560, z: 1.1 }],
  [WATCH - 0.1, { x: 1180, y: 430, z: 1.05 }],
  [SKY_ON, { x: 1300, y: -250, z: 1.0 }],
  [FLOAT, { x: 1280, y: -258, z: 1.03 }],
  [CLOUDS, { x: 1320, y: -265, z: 1.04 }],
  [RAIN, { x: 1300, y: -250, z: 1.03 }],
  [SKY_OFF, { x: 1300, y: -255, z: 1.0 }],
  [SKY_OFF, { x: 1250, y: 580, z: 1.15 }],
  [DISAPPEAR.start - 0.1, { x: 1250, y: 580, z: 1.15 }],
  [DISAPPEAR.start + 0.6, { x: 1250, y: 620, z: 1.25 }],
  [POINT2, { x: 1260, y: 600, z: 1.2 }],
  [POINT2 + 1.9, { x: 320, y: 450, z: 0.95 }],
  [WHATS.start - 0.1, { x: 340, y: 450, z: 0.97 }],
  [WHATS.start - 0.1, { x: 1150, y: 640, z: 1.3 }],
  [LASTDROP.start - 0.1, { x: 1150, y: 640, z: 1.3 }],
  [LASTDROP.start - 0.1, { x: 1750, y: 620, z: 1.6 }],
  [LOOKED - 0.4, { x: 1750, y: 620, z: 1.65 }],
  [LOOKED - 0.4, { x: 1075, y: 760, z: 1.9 }],
  [STARTED - 0.25, { x: 1075, y: 760, z: 1.95 }],
  [STARTED - 0.25, { x: 320, y: 450, z: 0.95 }],
  [END, { x: 280, y: 450, z: 0.97 }],
];

// A clear glass whose water turns muddy (dirty 0..1) and drains (level 0..1). Origin = bottom centre (~80 tall).
const GlassArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number; readonly level: number; readonly dirty: number }> = ({ x, y, s, t, level, dirty }) => {
  if (s <= 0.01) return null;
  const col = colorMix(P.water, "#9a7a4a", dirty);
  const top = colorMix(P.waterLight, "#c8a874", dirty);
  const lv = -4 - level * 66;
  const half = (yy: number) => mix(24, 30, -yy / 80) - 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30 -80 L30 -80 L24 0 L-24 0Z" fill="#effaff" fillOpacity={0.7} stroke="#8fd3ff" strokeWidth={2.4} strokeLinejoin="round" />
      {level > 0.01 && <path d={`M${-half(lv)} ${lv} L${half(lv)} ${lv} L22 -2 L-22 -2Z`} fill={col} fillOpacity={0.85} />}
      {level > 0.01 && <ellipse cx={0} cy={lv + Math.sin(t * 3) * 0.6} rx={half(lv)} ry={4} fill={top} {...ol(P.waterLight, 1.2)} />}
      {dirty > 0.3 && [-10, 6, 12].map((d, i) => <circle key={i} cx={d} cy={-14 - i * 9} r={3} fill="#7a5a30" opacity={dirty} />)}
      <ellipse cx={0} cy={-80} rx={30} ry={6} fill="none" stroke="#8fd3ff" strokeWidth={2.4} />
      <path d="M-20 -70 L-17 -10" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.85} />
    </g>
  );
};
const Glass = important(GlassArt);

// A little puffy cloud (drawn on the sky screen)
const Puff: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly c?: string }> = ({ x, y, s, c = "#ffffff" }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[
        [-50, 6, 34],
        [-14, -14, 44],
        [30, -4, 38],
        [58, 12, 26],
        [0, 14, 36],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill={c} {...ol(c, 2.4)} />
      ))}
      <rect x={-70} y={4} width={140} height={34} rx={17} fill={c} />
    </g>
  );

// Wally's water-cycle picture (inside the screen: 0..w × 0..h)
const CyclePicture: React.FC<{ readonly t: number }> = ({ t }) => {
  const { w, h } = SCREEN;
  const step = ramp(t, SUN - 0.3, SUN + 0.3) + ramp(t, FLOAT - 0.2, FLOAT + 0.4) + ramp(t, CLOUDS - 0.3, CLOUDS + 0.3) + ramp(t, RAIN - 0.3, RAIN + 0.3);
  const at = (deg: number, r = CR): Pt => [CYC[0] + Math.cos((deg * Math.PI) / 180) * r, CYC[1] + Math.sin((deg * Math.PI) / 180) * r];
  // the hero drop's journey round the loop: lake → sun → up as steam → cloud → rain → back into the lake
  let hero: Pt = [CYC[0], CYC[1] + 18];
  let alpha = 1;
  let hs = 1;
  if (t < WARM) hero = [CYC[0], CYC[1] + 18];
  else if (t < FLOAT - 0.1) hero = [mix(CYC[0], CYC[0] - CR * 0.45, ease(ramp(t, WARM, WARM + 0.8))), CYC[1] + 18];
  else if (t < STEAM + 0.8) {
    const u = ease(ramp(t, FLOAT - 0.1, STEAM + 0.8));
    hero = at(180 + u * 90, CR * mix(0.55, 1, Math.min(1, u * 3)));
    alpha = mix(1, 0.45, Math.min(1, u * 2));
    hs = mix(1, 0.75, u);
  } else if (t < CLOUDS + 0.3) {
    const u = ease(ramp(t, HIGH, CLOUDS + 0.3));
    hero = at(270 + u * 90);
    alpha = mix(0.45, 1, u);
    hs = mix(0.75, 1, u);
  } else if (t < RAIN) hero = at(360);
  else if (t < PATTER + 0.6) hero = at(360 + ease(ramp(t, RAIN, PATTER + 0.6)) * 90);
  else hero = [mix(at(90)[0], CYC[0], ease(ramp(t, FILLS - 0.3, FILLS + 0.6))), mix(at(90)[1], CYC[1] + 18, ease(ramp(t, FILLS - 0.3, FILLS + 0.6)))];
  const racing = ramp(t, ROUND - 0.2, ROUND + 0.2);
  const fill = ramp(t, FILLS, FILLS + 1.2);
  const label = (txt: string, x: number, y: number, at0: number, col: string, rot = -5) => <Word x={x} y={y} s={pop(t, at0, 0.35)} text={txt} size={50} color={col} rot={rot} />;
  return (
    <g>
      <defs>
        <linearGradient id="ld8sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7fd6ff" />
          <stop offset="1" stopColor="#dff6ff" />
        </linearGradient>
      </defs>
      <rect x={0} y={0} width={w} height={h} fill="url(#ld8sky)" />
      <path d={`M0 ${h - 120} C200 ${h - 190} 380 ${h - 150} 560 ${h - 120} C760 ${h - 190} 980 ${h - 170} ${w} ${h - 130} L${w} ${h} L0 ${h}Z`} fill="#7be38a" {...ol("#7be38a")} />
      <path d={`M0 ${h - 60} C300 ${h - 100} 700 ${h - 70} ${w} ${h - 90} L${w} ${h} L0 ${h}Z`} fill="#5fd36e" />
      <Puff x={160} y={110} s={0.7} />
      <Puff x={1150} y={90} s={0.6} c="#fff4fb" />
      {/* the warm sun glows */}
      <circle cx={at(180)[0]} cy={at(180)[1]} r={110 + Math.sin(t * 4) * 8} fill="#ffe46b" opacity={0.35 * hold(t, SUN - 0.3, SUN + 0.2, FLOAT, FLOAT + 0.5)} />
      <CycleArrows x={CYC[0]} y={CYC[1]} s={1} t={t} step={step} r={CR} />
      {/* the lake fills up again */}
      <ellipse cx={CYC[0]} cy={CYC[1] + 20} rx={CR * 0.42 + fill * 26} ry={CR * 0.17 + fill * 10} fill={P.water} opacity={fill} {...ol(P.water, 2)} />
      <Ripple x={CYC[0]} y={CYC[1] + 20} t={t} at={FILLS} r={80} n={3} />
      <Splash x={CYC[0]} y={CYC[1] + 18} t={t} at={FILLS + 0.5} s={0.5} />
      {/* invisible steam floating up */}
      <Steam x={CYC[0] - 30} y={CYC[1]} t={t} on={hold(t, FLOAT - 0.2, FLOAT + 0.3, HIGH + 0.5, HIGH + 1)} h={190} w={110} />
      {/* clouds gather and get heavy */}
      <Puff x={at(0)[0] + 110} y={at(0)[1] - 70} s={0.5 * pop(t, CLOUDS - 0.2, 0.4) * (1 + 0.25 * ramp(t, HEAVY - 0.4, HEAVY + 0.2))} c={colorMix("#ffffff", "#c9d6f0", ramp(t, HEAVY - 0.4, HEAVY + 0.2))} />
      {/* pitter patter */}
      <g opacity={hold(t, RAIN - 0.2, RAIN + 0.2, FILLS + 0.3, FILLS + 0.7)}>
        <Rain t={t} on={1} x0={720} y0={420} w={300} h={180} n={40} slant={0.1} color="#5cc6ff" />
      </g>
      {label("SUN", 270, 400, SUN, "#ffb81f")}
      {label("STEAM", 880, 120, FLOAT, "#ff8fc7", 5)}
      {label("CLOUDS", 1100, 420, CLOUDS, "#38b6ff")}
      {label("RAIN", 420, 660, RAIN, "#2ed3c6", 4)}
      <Word x={980} y={590} s={hold(t, PITTER, PITTER + 0.15, FILLS, FILLS + 0.2)} text="pitter!" size={46} color="#7fd0ff" rot={-8} />
      <Word x={1130} y={660} s={hold(t, PATTER, PATTER + 0.15, FILLS, FILLS + 0.2)} text="patter!" size={46} color="#7fd0ff" rot={6} />
      {/* round and round: a ring of drops racing the loop */}
      {racing > 0.01 &&
        Array.from({ length: 8 }, (_, i) => {
          const a = 180 + i * 45 + (t - ROUND) * 300;
          const [x, y] = at(a);
          return <WaterDrop key={i} x={x} y={y} r={18} face color={["#38b6ff", "#3fe6d6", "#7fd0ff", "#b49cff"][i % 4]} s={racing} />;
        })}
      {racing < 0.99 && t > WARM - 0.5 && <WaterDrop x={hero[0]} y={hero[1]} r={24 * hs} face happy alpha={alpha} color="#3fb4ff" s={pop(t, WARM - 0.5, 0.4)} />}
      <Word x={w / 2} y={h - 30} s={hold(t, ROUND, ROUND + 0.2, SKY_OFF + 1, SKY_OFF + 1.2)} text="ROUND AND ROUND!" size={62} color="#ffd23f" rot={0} t={t} />
    </g>
  );
};

const STEP_WORDS: { at: number; end: number; text: string; n: number; col: string }[] = [
  { at: POINTUP, end: ARMS - 0.15, text: "POINT UP!", n: 1, col: "#ffb81f" },
  { at: ARMS, end: WIGGLE - 0.15, text: "BIG CLOUD!", n: 2, col: "#7fd0ff" },
  { at: WIGGLE, end: JOIN.end + 0.4, text: "RAIN!", n: 3, col: "#2ed3c6" },
];

export const S8Cycle: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM8), t, 0.6);
  const join = t > JOIN.start - 0.1 && t < JOIN.end + 0.4;
  const pointUp = t > POINTUP - 0.1 && t < ARMS - 0.1;
  const cloudArms = t > ARMS - 0.1 && t < WIGGLE - 0.1;
  const rainArms = t > WIGGLE - 0.1 && t < JOIN.end + 0.4;
  const rainA = 150 - 110 * ease(ramp(t, WIGGLE, WIGGLE + 1.8)) + Math.sin(t * 22) * 7;
  const moves = (): Opts =>
    pointUp
      ? { armR: 172 + Math.sin(t * 8) * 4, elbowR: 0, armL: 12, hop: bump(t, W(142, "up", 1), W(142, "up", 1) + 0.35) * 16 }
      : cloudArms
        ? { armL: 150, armR: 150, elbowL: 72, elbowR: 72, lean: Math.sin(t * 3) * 4 }
        : rainArms
          ? { armL: rainA, armR: rainA + Math.sin(t * 22 + 1) * 6, elbowL: 20 + Math.sin(t * 20) * 12, elbowR: 20 + Math.sin(t * 20 + 2) * 12 }
          : {};
  const peakShot = t > POINT2 + 0.4 && t < WHATS.start - 0.1;
  const walking = t > STARTED - 0.3;
  const wk = (x0: number, dist: number) =>
    walker(
      t,
      [
        [STARTED - 0.3, x0],
        [END + 0.8, x0 - dist],
      ],
      28,
    );
  const mW = wk(X.MAX, 640);
  const eW = wk(X.EMMA, 640);
  const wW = wk(X.WALLY, 700);
  const dW = wk(X.DROPLET, 640);
  const lookPeak: Opts["lookAt"] = peakShot || walking ? [-0.8, -0.5] : undefined;
  const lookEach = t > LOOKED - 0.1 && t < STARTED - 0.3;
  const nod = bump(t, OTHER, OTHER + 0.5);
  const kidsFace = peakShot || walking ? -1 : 1;
  const camLook = join && t < JOIN.end + 0.3 ? ("cam" as const) : undefined;
  const wallyRise = hold(t, TRAVELS.start, TRAVELS.start + 0.8, SKY_OFF - 0.1, SKY_OFF) * 140;
  const confused = bump(t, CONF, CONF + 0.6);

  const list: [Name, number, number, Opts][] = [
    [
      "MAX",
      walking ? mW.x : X.MAX,
      FEET,
      {
        s: KID_S,
        face: lookEach ? 1 : walking ? mW.face : kidsFace,
        walk: walking ? mW.walk : 0,
        phase: mW.phase,
        ...(t > WC.start && t < WC.end + 0.3 ? { armR: 150, elbowR: 115, brow: 0.9 } : {}),
        ...(t > WHATDO.start && t < WHATDO.end + 0.2 ? { armL: 45, elbowL: 80, armR: 45, elbowR: 80, brow: 0.8 } : {}),
        ...(join ? moves() : {}),
        tilt: nod * 10,
        lookAt: camLook ?? (lookEach ? "EMMA" : lookPeak),
      },
    ],
    [
      "EMMA",
      walking ? eW.x : X.EMMA,
      FEET,
      {
        s: KID_S,
        face: lookEach ? -1 : walking ? eW.face : kidsFace,
        walk: walking ? eW.walk : 0,
        phase: eW.phase,
        ...(t > DISAPPEAR.start && t < DISAPPEAR.end + 0.2 ? { armR: 60, elbowR: 40, brow: 0.6 } : {}),
        ...(join ? moves() : {}),
        tilt: -nod * 10,
        lookAt: camLook ?? (lookEach ? "MAX" : lookPeak),
      },
    ],
    [
      "DROPLET",
      walking ? dW.x : X.DROPLET,
      FEET + 10,
      {
        s: DROPLET_S,
        face: walking ? dW.face : kidsFace,
        walk: walking ? dW.walk : 0,
        phase: dW.phase,
        hop: walking ? Math.abs(Math.sin(t * 7)) * 16 : 0,
        ...(join ? moves() : {}),
        lookAt: camLook ?? lookPeak,
      },
    ],
    [
      "WALLY",
      walking ? wW.x : X.WALLY,
      WALLY_Y - wallyRise,
      {
        s: WALLY_S,
        face: walking ? wW.face : kidsFace,
        walk: walking ? wW.walk * 0.5 : 0,
        phase: wW.phase,
        glow: hold(t, EXACTLY.start, EXACTLY.start + 0.3, PRECIOUS + 1, PRECIOUS + 1.5) * 0.8,
        ...(t > TRAVELS.start && t < SKY_ON ? { armR: 120 + Math.sin(t * 6) * 15, elbowR: 20 } : {}),
        ...(join ? moves() : {}),
        lookAt: camLook ?? lookPeak,
      },
    ],
    [
      "MR DRIP",
      X.DRIP,
      930,
      {
        s: DRIP_S,
        face: -1,
        slant: t < POINT ? 0.5 : t > PEOPLE.start && t < PEOPLE.end ? 0.6 : undefined,
        expr: t < POINT ? "worried" : undefined,
        // "I didn't steal it": open hands; then he points at the cloud / at the far mountain
        ...(t < POINT - 0.1 ? { armL: 55, elbowL: 30, armR: 55, elbowR: 30 } : {}),
        ...(t > POINT - 0.1 && t < PEOPLE.start + 0.6 ? { armR: 165, elbowR: -5 } : {}),
        ...(t > POINT2 - 0.1 && t < REACH.end ? { armR: 125, elbowR: -8 } : {}),
        ...(join ? moves() : {}),
        lean: t > LASTDROP.start - 0.1 && t < LASTDROP.end + 0.5 ? 9 : 0,
        lookAt: camLook ?? (t > POINT && t < PEOPLE.start + 0.6 ? { at: CLOUD_AT } : t > POINT2 && t < REACH.end ? [-0.8, -0.6] : undefined),
      },
    ],
  ];
  const cast = stage(t, list);
  const glassOn = hold(t, EXACTLY.start + 0.2, EXACTLY.start + 0.6, WHATDO.start, WHATDO.start + 0.3);
  const cloudS = t < SKY_ON ? 0.75 * pop(t, HUGE - 0.15, 0.6) * (1 + confused * 0.12) : 0;

  return (
    <LostLand
      t={t}
      cam={cam}
      cloud={0}
      behind={
        <g>
          {cloudS > 0.01 && (
            <g transform={`rotate(${(Math.sin(t * 1.8) * 14 + (t > SPIN ? Math.sin(t * 5) * 6 : 0)).toFixed(1)} ${CLOUD_AT[0]} ${CLOUD_AT[1]})`}>
              <ConfusedCloud x={CLOUD_AT[0]} y={CLOUD_AT[1]} s={cloudS} t={t * (t > SPIN ? 1.6 : 1)} />
            </g>
          )}
        </g>
      }
      children={
        <g>
          {/* Wally's sky screen with the water cycle */}
          <SkyScreen t={t} x={SCREEN.x} y={SCREEN.y} w={SCREEN.w} h={SCREEN.h} open={t < SKY_OFF + 0.3 ? pop(t, WATCH + 0.3, 0.5) : 0} bg="#dff6ff">
            <CyclePicture t={t} />
          </SkyScreen>
          {t > SKY_ON - 0.2 && t < SKY_OFF + 0.2 && (
            <g>
              <Actors list={stage(t, [["WALLY", 2075, -40, { s: 0.95, face: -1, armR: 100 + Math.sin(t * 3) * 8, elbowR: -5, lookAt: { at: [1240, -300] } }]])} t={t} />
            </g>
          )}
        </g>
      }
      front={
        <g>
          <Actors list={cast} t={t} only={() => t < SKY_ON - 0.2 || t > SKY_OFF - 0.1} />
          {/* "the people of Sunnyville wasted so much water" */}
          <Thought x={2090} y={190} s={hold(t, WASTED - 0.3, WASTED, CONF + 0.2, CONF + 0.5)} w={280} h={200} tx={1810} ty={330} t={t}>
            <g transform="translate(-10 34)">
              <Tap t={t} turn={1} flow={1} fall={50} s={0.6} />
            </g>
          </Thought>
          <Word x={1250} y={590} s={hold(t, WC.start, WC.start + 0.2, WC.end + 0.3, WC.end + 0.5)} text="?" size={110} color="#ff6f9a" rot={8} />
          <Burst x={X.WALLY + 10} y={WALLY_Y - 140 - 80} t={t} at={WATCH} s={0.9} />
          {/* join in! */}
          <Word x={1150} y={290} s={hold(t, JOIN.start, JOIN.start + 0.3, POINTUP - 0.3, POINTUP - 0.1)} text="JOIN IN!" size={100} color="#ff8fc7" t={t} rot={-4} />
          {STEP_WORDS.map((s, i) => (
            <g key={i}>
              <CountNumber x={650} y={240} s={hold(t, s.at, s.at + 0.05, s.end - 0.15, s.end)} t={t} n={s.n} at={s.at} size={110} />
              <Word x={1150} y={300} s={hold(t, s.at, s.at + 0.3, s.end - 0.15, s.end)} text={s.text} size={96} color={s.col} t={t} rot={i % 2 ? 4 : -4} />
            </g>
          ))}
          <Sparkles x={1150} y={250} t={t} r={360} n={8} on={join ? 1 : 0} />
          {/* fingers wiggle down like rain */}
          {rainArms &&
            [X.MAX, X.EMMA, X.WALLY, X.DRIP].map((x, i) =>
              [0, 1, 2].map((k) => {
                const u = (t * 1.2 + k / 3 + i * 0.17) % 1;
                return <WaterDrop key={`${i}-${k}`} x={x + (k - 1) * 40} y={i === 3 ? 520 + u * 360 : 760 + u * 180} r={9} color="#5cc6ff" alpha={1 - u} />;
              }),
            )}
          {/* clean water is precious */}
          <Glass x={X.WALLY} y={700} s={1.6 * glassOn} t={t} level={1 - 0.8 * ramp(t, ENOUGH - 0.2, ENOUGH + 0.8)} dirty={ramp(t, DIRTY - 0.2, DIRTY + 0.4)} />
          <Sparkles x={X.WALLY} y={630} t={t} r={110} n={6} on={hold(t, PRECIOUS - 0.6, PRECIOUS, WASTE, WASTE + 0.3)} color="#ffffff" />
          <Word x={860} y={520} s={hold(t, PRECIOUS, PRECIOUS + 0.25, WASTE - 0.2, WASTE)} text="PRECIOUS!" size={70} color="#7fe8ff" t={t} rot={-5} />
          <Burst x={X.DRIP - 140} y={455} t={t} at={LASTDROP.start + 0.1} s={0.8} />
          <Sparkles x={X.DRIP - 60} y={470} t={t} r={120} n={6} on={hold(t, LASTDROP.start, LASTDROP.start + 0.3, LOOKED - 0.5, LOOKED - 0.4)} />
        </g>
      }
      overlay={
        PEAK_ON(t) > 0.01 ? (
          // the Waterfall of Tomorrow, far away (its own far parallax layer, drawn only in the shots looking that way)
          <Layer cam={cam} p={0.2}>
            <g opacity={PEAK_ON(t)}>
              <FarPeak x={388} y={640} s={0.75} t={t} />
              {[-260, -120, 40, 200, 320].map((dx, i) => (
                <ellipse key={i} cx={388 + dx} cy={612 + (i % 2) * 14} rx={110 - (i % 3) * 20} ry={30} fill="#ffffff" opacity={0.75} />
              ))}
              <Sparkles x={388} y={180} t={t} r={160} n={8} />
              <Word x={388} y={735} s={hold(t, WATERFALL - 0.1, WATERFALL + 0.25, WHATS.start - 0.3, WHATS.start - 0.1)} text="Waterfall of Tomorrow" size={50} color="#fff27a" rot={-3} t={t} />
            </g>
          </Layer>
        ) : null
      }
    />
  );
};

export const S8_CUES: Cue[] = [
  c(BUT.start, "pop-small", 0.6, 0.5),
  c(HUGE, "whoosh", 0.8, 0.6),
  c(HUGE + 0.3, "tension-riser", 1.4, 0.3),
  c(SPIN, "tunnel-wind", 2.2, 0.5),
  c(WASTED - 0.2, "pop-small", 0.6, 0.5),
  c(WASTED, "tap-run", 2.2, 0.4),
  c(CONF, "boing", 0.8, 0.6),
  c(WC.start, "pop-small", 0.6, 0.4),
  c(TRAVELS.start, "heavenly-shimmer", 2, 0.5),
  c(WATCH, "whoosh", 0.8, 0.6),
  c(WATCH + 0.4, "pop", 0.6, 0.6),
  c(SUN, "ding", 1.5, 0.6),
  c(SUN + 1.4, "heavenly-shimmer1", 1.6, 0.35),
  c(FLOAT, "bubbles", 2, 0.5),
  c(STEAM, "whoosh-soft", 1, 0.5),
  c(HIGH, "pop-small", 0.6, 0.5),
  c(CLOUDS, "pop", 0.6, 0.6),
  c(HEAVY, "boing", 0.8, 0.4),
  c(RAIN - 0.1, "rain", 3, 0.5),
  c(PITTER, "drip", 0.8, 0.8),
  c(PATTER, "drip1", 0.8, 0.8),
  c(FILLS + 0.5, "splash", 1, 0.6),
  c(FILLS + 1.2, "drip2", 0.8, 0.6),
  c(ROUND, "whoosh", 0.8, 0.5),
  c(ROUND + 0.6, "whoosh-soft", 0.8, 0.5),
  c(JOIN.start, "cheer", 1.6, 0.5),
  c(POINTUP, "pop", 0.6, 0.6),
  c(W(142, "sky"), "ding", 1, 0.6),
  c(ARMS, "pop", 0.6, 0.6),
  c(W(142, "arms"), "ding", 1, 0.6),
  c(WIGGLE, "rain", 2.4, 0.4),
  c(W(142, "rain") + 0.2, "drip", 0.8, 0.6),
  c(DISAPPEAR.start, "pop-small", 0.6, 0.4),
  c(EXACTLY.start, "ding", 1.2, 0.5),
  c(EXACTLY.start + 0.4, "heavenly-shimmer2", 1.8, 0.4),
  c(PRECIOUS, "clink", 0.8, 0.6),
  c(DIRTY, "splat", 0.8, 0.5),
  c(ENOUGH, "gurgle", 1.4, 0.5),
  c(WHATDO.start, "pop-small", 0.6, 0.4),
  c(POINT2, "whoosh", 1, 0.5),
  c(SPARKLING, "heavenly-shimmer", 2.2, 0.6),
  c(WATERFALL, "ding", 1.5, 0.5),
  c(WHATS.start - 0.1, "whoosh-soft", 0.6, 0.4),
  c(LASTDROP.start, "heavenly-shimmer1", 1.8, 0.6),
  c(OTHER, "pop-small", 0.6, 0.4),
  ...each([STARTED, STARTED + 0.5], "footsteps", 1.2, 0.4),
];
