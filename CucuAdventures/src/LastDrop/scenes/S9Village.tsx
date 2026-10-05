import React from "react";
import { Drop, BASE, Pose } from "../cast";
import { Cue, c, each, v } from "../cues";
import { FLOWER_SPOT, KITCHEN, LEAKS, Pour, Tap, Village } from "../places";
import { Burst, Cup, Dust, Hearts, Sparkles, Thought, Word, Wrench, Bucket } from "../props";
import { Actors, Cam, Opts, camAt, drift, stage, walker } from "../stage";
import { Pt, blink, bump, easeOut, hold, mix, pop, ramp, track } from "../theme";
import { L, Name, W, WE, talk } from "../timing";
import { SceneProps } from "./types";

// 9. The Leaking Village — water spraying everywhere; "It's only water" (Max blushes); Emma waters the wilting flower;
// Max fixes the pipes with a big wrench; everyone helps; "First lesson!"; a black cloud turns bright blue.

const START = L(151, "NARRATOR").start - 0.5;
const ARRIVE = W(151, "wrong");
const EVERY = W(151, "everywhere");
const ONE = W(152, "one");
const DRIPS = [W(152, "drip", 0), W(152, "drip", 1), W(152, "drip", 2)];
const ANOTHER = W(152, "another");
const SHH = W(152, "street") + 0.3;
const TAPW = W(152, "tap");
const NOBODY = W(152, "nobody");
const WHY = L(153, "MAX");
const SHRUG = W(154, "shrugged");
const GIRL_LINE = L(155, "GIRL");
const STOPPED = W(156, "stopped");
const FAMILIAR = W(156, "familiar");
const SAID = [W(156, "it's"), WE(156, "water")];
const WALLY_LOOK = W(157, "looked", 0);
const AWAY = W(157, "away");
const CHEEKS = W(157, "cheeks");
const NOTICED = W(158, "noticed");
const FLOWER_W = W(158, "flower");
const HANGING = W(158, "hanging");
const PICKED = W(158, "picked");
const CAUGHT = W(158, "caught");
const PIPE_W = W(158, "pipe");
const POURED = W(158, "poured");
const SLOWLY = W(159, "slowly");
const STRAIGHT = W(159, "straight");
const PETALS = W(159, "opened");
const LOOK = L(160, "EMMA");
const NEEDED = L(161, "EMMA");
const GRABBED = W(162, "grabbed");
const CLANK = [W(162, "clank", 0), W(162, "clank", 1), W(162, "clank", 2)];
const TIGHT = W(162, "tightened");
const SPRAYSTOP = W(162, "stopped");
const CHEERED = W(163, "everyone");
const STARTED = W(163, "started");
const DRIP2 = W(163, "drip", 0);
const MAX_RAN = W(163, "ran", 0);
const OVER = W(163, "over");
const ANOTHER2 = W(163, "another", 1);
const DRIP3 = W(163, "drip", 1);
const EMMA_RAN = W(163, "ran", 1);
const THERE = W(163, "there");
const SOON = L(164, "NARRATOR").start;
const FIXED = W(164, "fixed");
const TURNED = W(164, "turned");
const SAVED = W(164, "saved");
const CHANT = L(165, "WALLY").start - 0.25;
const LINES = [L(165, "WALLY"), L(166, "MAX"), L(167, "EMMA"), L(168, "VILLAGE")];
const SUDDEN = L(169, "NARRATOR");
const BLUE = W(169, "turned");
const BLUE_W = W(169, "blue");
const END = L(169).end + 0.6;

const K = { kid: 0.55, emma: 0.56, girl: 0.55, wally: 0.6 };
const FEET = 975;
const CUP_AT: Pt = [440, 872];
// Max's clank stand at leak 1 / leak 2, Emma at leak 3
const M1: Pt = [1222, 842];
const M2: Pt = [1592, 832];
const E3: Pt = [2160, 832];
// the chant line-up (feet)
const LINE_X = { d0: 430, d1: 560, girl: 700, emma: 835, max: 985, wally: 1120, d2: 1260, d3: 1390, d4: 1515 };

// a hand position for a people-rig right arm (shoulder sh, upper/lower arm l1/l2, angle a + elbow e in degrees)
const rad = (d: number) => (d * Math.PI) / 180;
const handAt = (x: number, y: number, s: number, face: number, sh: Pt, l1: number, l2: number, a: number, e: number, drop = 0): Pt => {
  const el: Pt = [sh[0] + Math.sin(rad(a)) * l1, sh[1] + Math.cos(rad(a)) * l1];
  const h: Pt = [el[0] + Math.sin(rad(a + e)) * l2, el[1] + Math.cos(rad(a + e)) * l2];
  return [x + h[0] * s * face, y + (h[1] + drop) * s];
};

const CAM: [number, Cam][] = [
  [START, { x: 760, y: 560, z: 1.0 }],
  [ARRIVE, { x: 1060, y: 580, z: 1.02 }],
  [EVERY + 0.2, { x: 1000, y: 600, z: 1.08 }],
  [ONE - 0.1, { x: 1000, y: 600, z: 1.08 }],
  [ONE + 0.9, { x: 500, y: 650, z: 1.5 }],
  [ANOTHER - 0.2, { x: 510, y: 650, z: 1.55 }],
  [ANOTHER + 0.8, { x: 1460, y: 720, z: 1.45 }],
  [TAPW - 0.5, { x: 1430, y: 720, z: 1.5 }],
  [TAPW + 0.5, { x: 1060, y: 560, z: 2.6 }],
  [NOBODY + 0.8, { x: 1060, y: 560, z: 2.7 }],
  [WHY.start - 0.1, { x: 780, y: 700, z: 1.4 }],
  [SHRUG - 1.2, { x: 860, y: 700, z: 1.38 }],
  [GIRL_LINE.end + 0.2, { x: 840, y: 700, z: 1.42 }],
  [STOPPED, { x: 700, y: 640, z: 1.55 }],
  [WALLY_LOOK - 0.3, { x: 700, y: 640, z: 1.55 }],
  [WALLY_LOOK + 0.6, { x: 620, y: 700, z: 1.75 }],
  [NOTICED - 0.1, { x: 600, y: 710, z: 1.65 }],
  [FLOWER_W + 0.4, { x: 590, y: 730, z: 1.9 }],
  [HANGING, { x: 610, y: 750, z: 2.25 }],
  [PICKED - 0.5, { x: 520, y: 720, z: 1.85 }],
  [CAUGHT, { x: 420, y: 710, z: 1.9 }],
  [PIPE_W + 0.4, { x: 450, y: 720, z: 1.85 }],
  [POURED, { x: 580, y: 720, z: 1.75 }],
  [SLOWLY + 0.6, { x: 570, y: 700, z: 1.6 }],
  [LOOK.start - 0.2, { x: 580, y: 700, z: 1.6 }],
  [LOOK.start + 0.6, { x: 700, y: 700, z: 1.5 }],
  [NEEDED.end, { x: 720, y: 700, z: 1.45 }],
  [GRABBED + 0.3, { x: 820, y: 690, z: 1.35 }],
  [CLANK[0] - 0.3, { x: 1260, y: 720, z: 1.7 }],
  [SPRAYSTOP, { x: 1290, y: 730, z: 1.8 }],
  [CHEERED, { x: 1420, y: 730, z: 1.3 }],
  [STARTED - 0.2, { x: 1450, y: 730, z: 1.3 }],
  [DRIP2, { x: 1620, y: 700, z: 1.6 }],
  [OVER + 1.2, { x: 1620, y: 700, z: 1.6 }],
  [DRIP3 - 0.3, { x: 1920, y: 720, z: 1.25 }],
  [THERE + 0.4, { x: 1960, y: 720, z: 1.3 }],
  [SOON + 0.4, { x: 1250, y: 640, z: 1.0 }],
  [FIXED - 0.5, { x: 820, y: 660, z: 1.15 }],
  [SAVED + 0.6, { x: 900, y: 650, z: 1.1 }],
  [CHANT, { x: 900, y: 650, z: 1.1 }],
  [CHANT, { x: 970, y: 630, z: 1.35 }],
  [SUDDEN.start, { x: 970, y: 625, z: 1.32 }],
  [BLUE - 0.4, { x: 970, y: 560, z: 1.0 }],
  [END, { x: 970, y: 550, z: 1.02 }],
];

// a crowd villager (a water drop, ~100 tall at s 1.1), origin at its bottom
const VDrop: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly face?: number; readonly t: number; readonly seed: number; readonly p?: Partial<Pose>; readonly holdR?: React.ReactNode }> = ({
  x,
  y,
  s = 1.15,
  face = 1,
  t,
  seed,
  p = {},
  holdR,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={3} rx={34 * s} ry={6 * s} fill="#1d3a5a" opacity={0.15} />
    <g transform={`scale(${s * face} ${s})`}>
      <Drop t={t} seed={seed} p={{ ...BASE, open: blink(t, 20 + seed), look: [0, 0.1], ...p, holdR }} />
    </g>
  </g>
);

// scale a villager about its feet (pop-in)
const popAt = (x: number, y: number, k: number) => `translate(${x} ${y}) scale(${Math.max(0.001, k)}) translate(${-x} ${-y})`;

// a bobbing "?" for the empty kitchen
const QMark: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number }> = ({ x, y, s, t }) =>
  s <= 0.01 ? null : <Word x={x} y={y + Math.sin(t * 4) * 6} s={s} text="?" size={90} color="#ff7fc8" rot={8} t={t} />;

export const S9Village: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t, 0.8);
  const chant = t >= CHANT;

  // ---------------- water state
  const leak0 = 1 - ramp(t, FIXED, FIXED + 0.6);
  const leak1 = 1 - easeOut(ramp(t, TIGHT, SPRAYSTOP));
  const leak2 = ramp(t, STARTED, STARTED + 0.5) * (1 - ramp(t, ANOTHER2 - 0.3, ANOTHER2 + 0.3));
  const leak3 = ramp(t, W(163, "one", 0) - 0.2, W(163, "one", 0) + 0.3) * (1 - ramp(t, SOON + 0.6, SOON + 1.4));
  const kitchenTap = 1 - ramp(t, TURNED, TURNED + 0.5);
  const puddles = 1 - 0.75 * ramp(t, SAVED, SAVED + 1.0);
  const flower = easeOut(ramp(t, SLOWLY, STRAIGHT + 0.3));
  const blueClouds = ramp(t, BLUE, BLUE_W + 0.3);

  // ---------------- Max
  const mx = walker(t, [
    [START, -260],
    // Max and Wally stand to the right, clear of the roadside flower (FLOWER_SPOT x 600) — user, 2026-10-06
    [ARRIVE, 830],
    [GRABBED + 0.25, 830],
    [CLANK[0] - 0.25, M1[0]],
    [MAX_RAN - 0.2, M1[0]],
    [OVER + 0.2, M2[0]],
    [SOON + 0.6, M2[0]],
    [FIXED + 1.5, 1180],
    [CHANT - 0.01, 1180],
    [CHANT, LINE_X.max],
  ]);
  const my = track(t, [
    [GRABBED + 0.25, FEET],
    [CLANK[0] - 0.25, M1[1]],
    [MAX_RAN - 0.2, M1[1]],
    [OVER + 0.2, M2[1]],
    [SOON + 0.6, M2[1]],
    [FIXED + 1.5, 990],
    [CHANT - 0.01, 990],
    [CHANT, 990],
  ]);
  const atLeak1 = t > CLANK[0] - 0.4 && t < SPRAYSTOP + 0.4;
  const atLeak2 = t > OVER + 0.1 && t < ANOTHER2 + 0.6;
  const hasWrench = t > GRABBED + 0.15 && t < FIXED + 1.5;
  const clanks2 = [OVER + 0.35, OVER + 0.75, OVER + 1.15, ANOTHER2 - 0.2];
  const clankHit = (times: number[]) => Math.max(0, ...times.map((k) => bump(t, k - 0.12, k + 0.18)));
  const hit1 = clankHit(CLANK);
  const hit2 = clankHit(clanks2);
  const blush = hold(t, CHEEKS - 0.2, W(157, "pink"), WALLY_LOOK + 4.9, NOTICED + 0.6);
  const thinking = t > STOPPED && t < WALLY_LOOK;
  const wrench = <Wrench s={1.25} rot={atLeak1 ? 100 + hit1 * 18 : atLeak2 ? 200 - hit2 * 18 : -60} />;

  // ---------------- Emma
  const ex = walker(t, [
    [START, -420],
    [ARRIVE + 0.2, 420],
    [NOTICED + 0.2, 420],
    [FLOWER_W + 0.4, 500],
    [PICKED - 0.3, CUP_AT[0] + 20],
    [CAUGHT - 0.2, 282],
    [PIPE_W + 0.3, 282],
    [POURED - 0.15, 468],
    [ANOTHER2, 468],
    [EMMA_RAN + 0.4, E3[0]],
    [SOON + 2.2, E3[0]],
    [FIXED + 1.6, 1500],
    [CHANT - 0.01, 1500],
    [CHANT, LINE_X.emma],
  ]);
  const ey = track(t, [
    [NOTICED + 0.2, 985],
    [FLOWER_W + 0.4, 872],
    [ANOTHER2, 872],
    [EMMA_RAN + 0.4, E3[1]],
    [SOON + 2.2, E3[1]],
    [FIXED + 1.6, 1000],
    [CHANT - 0.01, 1000],
    [CHANT, 1000],
  ]);
  const crouchE = hold(t, PICKED - 0.25, PICKED + 0.05, PICKED + 0.35, PICKED + 0.6) * 0.7;
  const hasCup = t > PICKED + 0.05 && t < ANOTHER2 - 0.4;
  const catching = t > CAUGHT - 0.2 && t < PIPE_W + 0.35;
  const pouring = hold(t, POURED - 0.1, POURED + 0.3, SLOWLY + 0.6, SLOWLY + 1.0);
  const cupWater = t < CAUGHT ? 0 : t < POURED ? 0.15 + 0.65 * ramp(t, CAUGHT, PIPE_W) : 0.8 * (1 - ramp(t, POURED + 0.2, SLOWLY + 0.6));
  const emmaFix = t > EMMA_RAN + 0.4 && t < SOON + 2.0;
  const emmaArmA = catching ? 82 : pouring > 0 ? 70 : hasCup ? 30 : emmaFix ? 150 + Math.sin(t * 14) * 10 : undefined;
  const emmaElbow = catching ? 8 : pouring > 0 ? 10 : hasCup ? 60 : emmaFix ? 10 : undefined;
  const cupNode = hasCup ? <Cup s={1.3} rot={pouring * 105} water={cupWater} t={t} color="#ff6fb1" /> : undefined;

  // ---------------- Girl
  const gx = walker(t, [
    [SHRUG - 2.4, 1680],
    [SHRUG - 0.3, 1140],
    [CHEERED - 0.6, 1140],
    [CHEERED + 0.6, 1330],
    [CHANT - 0.01, 1330],
    [CHANT, LINE_X.girl],
  ]);
  const shrug = hold(t, SHRUG - 0.1, SHRUG + 0.25, GIRL_LINE.end, GIRL_LINE.end + 0.4);

  // ---------------- Wally
  const wx = track(t, [
    [START, -150],
    [ARRIVE + 0.4, 990],
    [GRABBED, 990],
    [CHEERED, 1080],
    [SOON + 0.5, 1080],
    [FIXED + 1.0, 1020],
    [CHANT - 0.01, 1020],
    [CHANT, LINE_X.wally],
  ]);
  const wy = chant ? 820 : 800;

  // ---------------- cheering + lessons
  const cheer = t > CHEERED && t < STARTED - 0.2;
  const chantLine = LINES.find((l) => t >= l.start - 0.1 && t <= l.end + 0.5);
  const lookUp = t > BLUE - 0.6;
  const yay = t > BLUE_W - 0.2;
  const jumpy = (k: number) => Math.abs(Math.sin(t * 7 + k)) * 26;
  const chantArms = (who: Name): Opts => {
    if (!chant) return {};
    const speaking = chantLine && (chantLine.speaker === who || chantLine.speaker === "VILLAGE");
    return {
      lookAt: lookUp ? [0.15, -1] : "cam",
      armL: yay ? 160 : speaking ? 140 : 20,
      armR: yay ? 160 : speaking ? 150 : 20,
      elbowL: yay ? 10 : speaking ? 10 : 8,
      elbowR: yay ? 10 : speaking ? 10 : 8,
      hop: yay ? jumpy(who.length) : speaking ? bump(t, chantLine.start, chantLine.start + 0.4) * 24 : 0,
      happy: yay ? true : undefined,
    };
  };

  const list: [Name, number, number, Opts][] = [
    [
      "MAX",
      mx.x,
      my,
      {
        s: K.kid,
        face: chant ? 1 : t > AWAY - 0.1 && t < NOTICED ? -1 : atLeak1 || atLeak2 ? 1 : mx.face,
        walk: chant ? 0 : mx.walk,
        phase: mx.phase,
        lean: mx.walk > 0.5 ? 8 : 0,
        hop: t > WHY.start && t < WHY.end ? bump(t, WHY.start, WHY.start + 0.4) * 18 : cheer ? jumpy(1) : undefined,
        armR: atLeak1 ? 72 - hit1 * 14 : atLeak2 ? 128 - hit2 * 14 : hasWrench ? 40 : t > WHY.start && t < WHY.end ? 110 : cheer ? 160 : undefined,
        elbowR: atLeak1 ? 12 : atLeak2 ? 4 : hasWrench ? 50 : t > WHY.start && t < WHY.end ? 10 : cheer ? 10 : undefined,
        armL: t > WHY.start && t < WHY.end ? 110 : cheer ? 160 : undefined,
        elbowL: t > WHY.start && t < WHY.end ? 10 : undefined,
        holdR: hasWrench ? wrench : undefined,
        wide: thinking ? 0.7 : undefined,
        brow: thinking ? 0.6 : undefined,
        expr: thinking ? "o" : blush > 0.3 ? "worried" : undefined,
        blush,
        lookAt: t > AWAY - 0.1 && t < NOTICED ? [0.9, 0.5] : t > ONE && t < WHY.start ? { at: t < ANOTHER ? [LEAKS[0].x, 660] : t < TAPW ? [1500, 860] : [KITCHEN.tap[0], KITCHEN.tap[1]] } : atLeak1 ? { at: [LEAKS[1].x, LEAKS[1].y] } : atLeak2 ? { at: [LEAKS[2].x, LEAKS[2].y] } : undefined,
        ...chantArms("MAX"),
      },
    ],
    [
      "EMMA",
      ex.x,
      ey,
      {
        s: K.emma,
        face: chant ? 1 : catching || pouring > 0 || emmaFix ? 1 : ex.face,
        walk: chant ? 0 : ex.walk,
        phase: ex.phase,
        lean: ex.walk > 0.6 && t > EMMA_RAN - 1 && t < EMMA_RAN + 0.5 ? 12 : 0,
        crouch: crouchE + pouring * 0.25 + (catching ? 0.05 : 0),
        armR: emmaArmA,
        elbowR: emmaElbow,
        armL: emmaFix ? 150 + Math.cos(t * 14) * 10 : t > LOOK.start && t < LOOK.end + 0.4 ? 120 : undefined,
        elbowL: emmaFix ? 10 : undefined,
        holdR: cupNode,
        hop: cheer ? jumpy(2) : undefined,
        tilt: t > HANGING - 0.6 && t < PICKED ? -10 : undefined,
        slant: t > HANGING - 0.6 && t < PICKED ? 0.7 : undefined,
        expr: t > HANGING - 0.6 && t < PICKED ? "worried" : undefined,
        happy: t > PETALS && t < LOOK.start ? true : undefined,
        lookAt:
          t > NOTICED && t < CAUGHT - 0.3
            ? { at: [FLOWER_SPOT.x + 40, FLOWER_SPOT.y - 60] }
            : catching
              ? { at: [LEAKS[0].x, 740] }
              : t > POURED - 0.3 && t < PETALS
                ? { at: [FLOWER_SPOT.x + 30, FLOWER_SPOT.y - 70] }
                : t > LOOK.start && t < NEEDED.end
                  ? "cam"
                  : emmaFix
                    ? { at: [LEAKS[3].x, LEAKS[3].y] }
                    : undefined,
        ...chantArms("EMMA"),
      },
    ],
    [
      "WALLY",
      wx,
      wy,
      {
        s: K.wally,
        face: t > AWAY - 0.1 && t < NOTICED ? -1 : 1,
        lookAt: t > WALLY_LOOK && t < NOTICED ? "MAX" : undefined,
        brow: t > WALLY_LOOK && t < NOTICED ? 0.5 : undefined,
        hop: cheer ? jumpy(3) : undefined,
        ...chantArms("WALLY"),
      },
    ],
  ];
  if (t > SHRUG - 2.5) {
    list.push([
      "GIRL",
      gx.x,
      chant ? 995 : 968,
      {
        s: K.girl,
        face: chant ? 1 : gx.walk > 0.1 ? gx.face : -1,
        walk: chant ? 0 : gx.walk,
        phase: gx.phase,
        armL: shrug > 0 ? 30 * shrug + 10 : cheer ? 160 : undefined,
        armR: shrug > 0 ? 30 * shrug + 10 : cheer ? 160 : undefined,
        elbowL: shrug > 0 ? 8 + shrug * 100 : undefined,
        elbowR: shrug > 0 ? 8 + shrug * 100 : undefined,
        tilt: shrug * 10,
        brow: shrug * 0.6,
        expr: shrug > 0.3 ? "flat" : undefined,
        hop: cheer ? jumpy(4) : shrug > 0 ? bump(t, SHRUG, SHRUG + 0.3) * 10 : undefined,
        ...chantArms("GIRL"),
      },
    ]);
  }
  const cast = stage(t, list);
  const maxA = cast.find((a) => a.name === "MAX");
  const maxHead: Pt = maxA ? [maxA.x, maxA.y - 470 * K.kid] : [760, 700];

  // the cup position in the world while catching / pouring (for the stream onto the flower)
  const eHand = handAt(ex.x, ey, K.emma, 1, [50, -212], 50, 48, emmaArmA ?? 10, emmaElbow ?? 8, crouchE * 40 + pouring * 10);

  // ---------------- villagers (drops)
  const villagersOn = t > CHEERED - 0.2;
  const vPop = (k: number) => pop(t, CHEERED - 0.1 + k * 0.15, 0.45);
  type V = { x: number; y: number; face: number; seed: number; p?: Partial<Pose>; hold?: React.ReactNode; s?: number };
  const villagers: V[] = [];
  if (villagersOn && !chant) {
    const helpers = t > SOON - 0.3;
    // drop 0: fixes the first leak (hops up to the joint and twists it)
    const d0x = track(t, [
      [SOON, 1000],
      [FIXED - 0.4, LEAKS[0].x - 40],
    ]);
    const twist = t > FIXED - 0.5 && t < FIXED + 0.8;
    villagers.push({
      x: helpers ? d0x : 1000,
      y: helpers ? track(t, [[SOON, 1000], [FIXED - 0.4, 830]]) : 1000,
      face: 1,
      seed: 1,
      p: { hop: twist ? 140 + Math.sin(t * 16) * 6 : cheer ? jumpy(5) : 0, armR: twist ? 150 : cheer ? 150 : 20, armL: twist ? 150 : cheer ? 150 : 20, expr: "grin", walk: helpers && t < FIXED - 0.4 ? 1 : 0, phase: t * 12 },
    });
    // drop 1: turns off the kitchen tap
    const tapHop = hold(t, TURNED - 0.5, TURNED - 0.2, TURNED + 0.6, TURNED + 0.9);
    villagers.push({
      x: helpers ? track(t, [[SOON, 1400], [TURNED - 0.6, KITCHEN.stand[0] - 30]]) : 1400,
      y: helpers ? track(t, [[SOON, 1010], [TURNED - 0.6, KITCHEN.stand[1]]]) : 1010,
      face: helpers && t > TURNED - 0.6 ? 1 : -1,
      seed: 2,
      p: { hop: tapHop * 120, armR: tapHop > 0.2 ? 150 : cheer ? 150 : 20, armL: cheer ? 150 : 20, expr: "grin", walk: helpers && t < TURNED - 0.6 ? 1 : 0, phase: t * 12 },
    });
    // drops 2–4: cheering in the street, then carrying a bucket to the puddle
    villagers.push({ x: track(t, [[SOON, 1560], [SAVED, 880]]), y: 1040, face: t > SOON && t < SAVED ? -1 : 1, seed: 3, p: { hop: cheer || t > SAVED + 0.2 ? jumpy(6) : 0, armR: cheer || t > SAVED ? 150 : -20, armL: cheer || t > SAVED ? 150 : -20, elbowR: -50, elbowL: -50, walk: t > SOON && t < SAVED ? 1 : 0, phase: t * 12, expr: "grin" }, hold: t > SOON && t < SAVED + 0.2 ? <Bucket s={0.6} water={0.5} t={t} /> : undefined });
    villagers.push({ x: 1720, y: 1020, face: -1, seed: 4, p: { hop: cheer || t > SAVED ? jumpy(7) : 0, armR: cheer || t > SAVED ? 150 : 30, armL: cheer || t > SAVED ? 150 : 30, expr: "grin" } });
    villagers.push({ x: 1880, y: 1000, face: -1, seed: 5, p: { hop: cheer || t > SAVED ? jumpy(8) : 0, armR: cheer ? 150 : 30, armL: cheer ? 150 : 30, expr: "grin" } });
  }
  if (chant) {
    const vm = talk("GIRL", t) * (t > LINES[3].start - 0.05 ? 1 : 0);
    const chantDrop = (x: number, seed: number, face: number): V => ({
      x,
      y: 1000,
      face,
      seed,
      s: 1.25,
      p: {
        mouth: vm,
        expr: "grin",
        happy: yay ? true : undefined,
        look: lookUp ? [0.1, -1] : [0, 0.1],
        hop: yay ? jumpy(seed) : t > LINES[3].start ? bump(t, LINES[3].start, LINES[3].start + 0.4) * 24 : 0,
        armR: yay || t > LINES[3].start ? 150 : 25,
        armL: yay || t > LINES[3].start ? 150 : 25,
      },
    });
    villagers.push(chantDrop(LINE_X.d0, 1, 1), chantDrop(LINE_X.d1, 2, 1), chantDrop(LINE_X.d2, 3, -1), chantDrop(LINE_X.d3, 4, -1), chantDrop(LINE_X.d4, 5, -1));
  }

  // ---------------- the empty-kitchen / thought / words
  const thought = hold(t, FAMILIAR - 0.2, FAMILIAR + 0.3, WALLY_LOOK - 0.3, WALLY_LOOK + 0.1);
  const miniTalk = t > SAID[0] && t < SAID[1] ? 0.4 + 0.6 * Math.abs(Math.sin((t - SAID[0]) * 14)) : 0;
  const mini = stage(t, [["MAX", -110, 100, { s: 0.3, auto: false, armR: 60, elbowR: 40, armL: 20, mouth: miniTalk, lookAt: "cam", expr: "smile", brow: 0.3 }]]);
  const word = (at: number, out: number, k = 0.3) => pop(t, at, k) * (1 - ramp(t, out, out + 0.25));

  return (
    <Village
      t={t}
      cam={cam}
      leaks={[leak0, leak1, leak2, leak3]}
      kitchenTap={kitchenTap}
      puddles={puddles}
      blueClouds={blueClouds}
      flower={flower}
      children={
        <>
          {/* the cup waiting on the doorstep */}
          {t < PICKED + 0.05 && <Cup x={CUP_AT[0]} y={CUP_AT[1]} s={0.7} t={t} color="#ff6fb1" />}
          {/* the wrench lying by the road until Max grabs it */}
          {t < GRABBED + 0.15 && <Wrench x={660} y={1000} s={0.65} rot={-8} />}
          {villagers
            .filter((d) => d.y < 960)
            .map((d, i) => (
              <g key={`b${i}`} transform={popAt(d.x, d.y, chant ? 1 : vPop(i))}>
                <VDrop x={d.x} y={d.y} face={d.face} t={t} seed={d.seed} p={d.p} s={d.s} holdR={d.hold} />
              </g>
            ))}
          <Actors list={cast} t={t} />
          {villagers
            .filter((d) => d.y >= 960)
            .map((d, i) => (
              <g key={`f${i}`} transform={popAt(d.x, d.y, chant ? 1 : vPop(i + 2))}>
                <VDrop x={d.x} y={d.y} face={d.face} t={t} seed={d.seed} p={d.p} s={d.s} holdR={d.hold} />
              </g>
            ))}
          {/* the cup pours onto the flower */}
          {pouring > 0.5 && t < SLOWLY + 0.8 && <Pour x={eHand[0] + 26} y={eHand[1] - 10} y1={FLOWER_SPOT.y - 40} flow={0.5 * (1 - ramp(t, SLOWLY + 0.2, SLOWLY + 0.8))} t={t} w={10} splash={false} />}
        </>
      }
      front={
        <g>
          {/* "Water was spraying everywhere!" */}
          <Word x={700} y={360} s={word(EVERY, ONE - 0.2)} text="SPLISH!" size={80} color="#5fd0ff" rot={-10} t={t} />
          <Word x={1460} y={380} s={word(EVERY + 0.3, ONE - 0.2)} text="SPLOSH!" size={80} color="#7cf2b6" rot={8} t={t} />
          {DRIPS.map((d, i) => (
            <Word key={i} x={490 + i * 70} y={560 - i * 46} s={word(d, ANOTHER - 0.3, 0.25)} text="DRIP!" size={44} color={["#5fd0ff", "#7fc8ff", "#38a0ff"][i]} rot={-8 + i * 8} t={t} />
          ))}
          <Word x={1560} y={600} s={word(SHH, TAPW - 0.3)} text="SHHHHHH!" size={70} color="#5fd0ff" rot={-6} t={t} />
          <QMark x={1110} y={560} s={word(NOBODY, WHY.start - 0.3) * 0.55} t={t} />
          {/* "Why isn't anyone turning them off?" */}
          <Word x={mx.x + 40} y={maxHead[1] - 60} s={word(WHY.start + 0.1, WHY.end + 0.3) * 0.6} text="?!" size={90} color="#ff5c5c" rot={6} t={t} />
          {/* "It's only water." — a full-colour memory of Max saying it himself */}
          <Thought x={mx.x + 330} y={maxHead[1] - 230} s={thought} w={460} h={280} tx={maxHead[0] + 70} ty={maxHead[1] - 20} t={t}>
            <Tap x={-20} y={-30} s={0.55} t={t} flow={1} fallTo={110} />
            <Actors list={mini} t={t} />
            <Word x={95} y={-50} s={1} text="It's only" size={36} color="#ff8a1f" rot={-4} />
            <Word x={110} y={-8} s={1} text="water!" size={36} color="#ff8a1f" rot={-4} />
          </Thought>
          {/* a little embarrassed sweat drop */}
          {blush > 0.3 && t < NOTICED && (
            <path d="M0 -24 C6 -14 12 -6 12 2 A12 12 0 0 1 -12 2 C-12 -6 -6 -14 0 -24Z" transform={`translate(${mx.x - 70} ${maxHead[1] + 30 + Math.sin(t * 3) * 3})`} fill="#9fe0ff" stroke="#38b6ff" strokeWidth={2.4} opacity={blush} />
          )}
          {/* the flower: a pointer of sparkles when noticed, then it stands up */}
          <Sparkles x={FLOWER_SPOT.x + 30} y={FLOWER_SPOT.y - 90} t={t} on={hold(t, PETALS - 0.2, PETALS + 0.2, NEEDED.end, NEEDED.end + 0.4)} r={90} n={7} />
          <Burst x={FLOWER_SPOT.x + 10} y={FLOWER_SPOT.y - 110} t={t} at={W(159, "petals")} s={0.7} color="#ff7fc8" />
          <Hearts x={FLOWER_SPOT.x + 10} y={FLOWER_SPOT.y - 130} t={t} on={hold(t, LOOK.start, LOOK.start + 0.3, NEEDED.end - 0.4, NEEDED.end)} s={0.6} />
          <Word x={eHand[0] + 30} y={eHand[1] - 160} s={word(LOOK.start, LOOK.end + 0.6) * 0.5} text="Look!" size={80} color="#ffd23f" rot={-6} t={t} />
          {/* clank clank clank */}
          {CLANK.map((k, i) => (
            <Word key={i} x={LEAKS[1].x + 40 + i * 130} y={LEAKS[1].y - 120 - i * 64} s={word(k, TIGHT + 0.4, 0.22) * 0.55} text="CLANK!" size={80} color={["#ffd23f", "#ffa53d", "#ff7fc8"][i]} rot={-10 + i * 10} t={t} />
          ))}
          {CLANK.map((k) => (
            <Burst key={k} x={LEAKS[1].x} y={LEAKS[1].y} t={t} at={k} s={0.5} />
          ))}
          <Sparkles x={LEAKS[1].x} y={LEAKS[1].y} t={t} on={hold(t, SPRAYSTOP - 0.2, SPRAYSTOP + 0.1, CHEERED + 0.5, CHEERED + 0.9)} r={50} n={5} />
          <Word x={1480} y={480} s={word(CHEERED, STARTED - 0.3) * 0.7} text="YAAAY!" size={90} color="#ffd23f" rot={-6} t={t} />
          <Word x={LEAKS[2].x + 70} y={LEAKS[2].y - 70} s={word(DRIP2, MAX_RAN, 0.25) * 0.6} text="DRIP!" size={70} color="#5fd0ff" rot={8} t={t} />
          {clanks2.map((k, i) => (
            <Burst key={i} x={LEAKS[2].x} y={LEAKS[2].y} t={t} at={k} s={0.45} />
          ))}
          <Word x={LEAKS[2].x + 60} y={LEAKS[2].y - 90} s={word(clanks2[0], ANOTHER2, 0.22) * 0.5} text="CLANK!" size={80} color="#ffa53d" rot={-8} t={t} />
          <Word x={LEAKS[3].x - 40} y={LEAKS[3].y - 80} s={word(DRIP3, THERE, 0.25) * 0.6} text="DRIP!" size={70} color="#7fc8ff" rot={-8} t={t} />
          {t > EMMA_RAN && t < EMMA_RAN + 0.6 && <Dust x={ex.x - 40} y={ey} t={t} at={EMMA_RAN} s={0.6} />}
          {t > MAX_RAN && t < MAX_RAN + 0.8 && <Dust x={mx.x - 40} y={my} t={t} at={MAX_RAN} s={0.6} />}
          <Sparkles x={LEAKS[3].x} y={LEAKS[3].y} t={t} on={hold(t, SOON + 1.2, SOON + 1.5, SOON + 2.4, SOON + 2.8)} r={50} n={5} />
          <Burst x={LEAKS[0].x} y={LEAKS[0].y} t={t} at={FIXED + 0.3} s={0.6} />
          <Burst x={KITCHEN.tap[0]} y={KITCHEN.tap[1]} t={t} at={TURNED + 0.3} s={0.5} />
          <Sparkles x={880} y={1040} t={t} on={hold(t, SAVED, SAVED + 0.3, CHANT - 0.3, CHANT)} r={120} n={8} />
          {/* "First lesson! Fix the leak! Turn off the tap! Every drop counts!" — one big word at a time */}
          {(
            [
              ["FIRST LESSON!", LINES[0], "#3fb4ff", 110],
              ["FIX THE LEAK!", LINES[1], "#ffa53d", 110],
              ["TURN OFF THE TAP!", LINES[2], "#ff7fc8", 104],
              ["EVERY DROP COUNTS!", LINES[3], "#ffd23f", 112],
            ] as const
          ).map(([text, l, col, size], i) => (
            <Word key={text} x={970} y={500} s={pop(t, l.start - 0.05, 0.35) * (1 - ramp(t, i < 3 ? LINES[i + 1].start - 0.2 : SUDDEN.start + 0.3, i < 3 ? LINES[i + 1].start - 0.05 : SUDDEN.start + 0.6))} text={text} size={size} color={col} rot={i % 2 ? 4 : -4} t={t} />
          ))}
          {/* the cloud turns bright blue */}
          <Sparkles x={480} y={160} t={t} on={hold(t, BLUE, BLUE + 0.3, END - 0.6, END)} r={170} n={12} color="#ffffff" />
          <Burst x={480} y={150} t={t} at={BLUE_W} s={1.4} color="#9fe0ff" />
          <Word x={1300} y={300} s={word(BLUE_W, END + 1) * 0.8} text="WOW!" size={110} color="#3fb8ff" rot={6} t={t} />
        </g>
      }
    />
  );
};

const mid = (a: number, b: number, u = 0.5) => mix(a, b, u);
export const S9_CUES: Cue[] = [
  c(START + 0.6, "footsteps", 2.2, 0.5),
  c(W(151, "village"), "tweet", 2, 0.5),
  c(W(151, "beautiful"), v("heavenly-shimmer", 3), 2, 0.5),
  c(W(151, "wrong") - 0.1, "record-scratch", 1.2, 0.6),
  c(W(151, "spraying"), "spray", 2.4, 0.7),
  c(EVERY + 0.2, "splash", 1.5, 0.6),
  ...DRIPS.map((d, i) => c(d, `drip${i ? i : ""}`, 1, 0.9)),
  c(ANOTHER + 0.4, "whoosh-soft", 0.8, 0.5),
  c(W(152, "spraying"), "spray", 3.4, 0.8),
  c(SHH, "spray", 1.8, 0.8),
  c(TAPW - 0.3, "whoosh-soft", 0.8, 0.5),
  c(W(152, "running"), "tap-run", 3.6, 0.7),
  c(NOBODY, "crickets", 1.6, 0.6),
  c(WHY.start, "boing", 0.8, 0.5),
  c(L(154).start + 0.1, "footsteps", 1.4, 0.5),
  c(SHRUG, "swipe", 0.8, 0.5),
  c(GIRL_LINE.end + 0.1, "drip1", 1, 0.6),
  c(STOPPED, "record-scratch", 1.2, 0.6),
  c(FAMILIAR - 0.2, "pop", 0.8, 0.7),
  c(W(156, "times"), "tap-run", 2.2, 0.4),
  c(WALLY_LOOK, "click", 0.5, 0.6),
  c(AWAY, "whoosh-soft", 0.7, 0.4),
  c(CHEEKS, "boing", 0.8, 0.4),
  c(NOTICED, v("heavenly-shimmer", 3), 2, 0.4),
  c(HANGING, "sad-trombone", 1.8, 0.35),
  c(PICKED + 0.05, "clink", 0.6, 0.7),
  c(CAUGHT, "drip2", 1, 0.9),
  c(mid(CAUGHT, PIPE_W, 0.6), "drip", 1, 0.9),
  c(PIPE_W, "drip1", 1, 0.9),
  c(POURED, "pour", 2, 0.7),
  c(SLOWLY + 0.3, "tension-riser", 2.2, 0.35),
  c(STRAIGHT, v("heavenly-shimmer", 3), 2.2, 0.7),
  c(W(159, "petals"), "ding", 1.2, 0.6),
  c(LOOK.start, "pop", 0.6, 0.6),
  c(W(161, "needed"), "tweet", 1.6, 0.5),
  c(GRABBED + 0.1, "clink1", 0.6, 0.8),
  c(GRABBED + 0.4, "whoosh", 0.8, 0.5),
  ...CLANK.map((k, i) => c(k, i % 2 ? "clank1" : "clank", 1, 0.9)),
  c(TIGHT, "squeak", 0.8, 0.7),
  c(SPRAYSTOP, "ding", 1, 0.6),
  c(CHEERED, "cheer", 2.4, 0.8),
  c(CHEERED + 0.1, "pop-small", 0.5, 0.6),
  c(STARTED, "spray", 1.2, 0.5),
  c(DRIP2, "drip", 1, 0.9),
  c(MAX_RAN, "whoosh", 0.8, 0.6),
  ...each([OVER + 0.35, OVER + 1.15], "clank", 0.9, 0.8),
  ...each([OVER + 0.75, ANOTHER2 - 0.2], "clank1", 0.9, 0.8),
  c(DRIP3, "drip2", 1, 0.9),
  c(EMMA_RAN, "whoosh", 0.8, 0.6),
  c(THERE + 0.2, "squeak1", 0.8, 0.7),
  c(SOON + 1.4, "ding", 1, 0.5),
  c(W(164, "helping"), "footsteps", 1.6, 0.4),
  c(FIXED + 0.2, "clank", 0.9, 0.7),
  c(TURNED, "squeak", 0.8, 0.8),
  c(SAVED, v("heavenly-shimmer", 3), 2, 0.6),
  ...LINES.map((l, i) => c(l.start - 0.05, i === 3 ? "boing" : "pop", 0.7, 0.6)),
  c(LINES[3].end, "cheer1", 2.2, 0.7),
  c(W(169, "suddenly"), "tension-riser", 2.4, 0.4),
  c(BLUE, "heavenly-shimmer2", 2.4, 0.9),
  c(BLUE_W, "jackpot", 1.6, 0.5),
  c(BLUE_W + 0.4, "cheer", 2, 0.6),
];
