// Story 16 · ACT 16 = PART 16 ("And be candid about who should skip…" → "…decades of independent health.") — Claude, 2026-12-02.
//  (continues Part 15's COLD station) DIVE through the door → TRUTHS world: SKIP (who should skip abrupt floor sleeping:
//  pregnant women, 2nd–3rd trimester, pressure relief + safe bed exits, Flow s55 · older adults, fragile joints, fall
//  risks, Flow s56 · acute disc herniation, severe sciatica, advanced arthritis) · hop → LESSON (both extremes ✗: the
//  $4,000 memory-foam cloud and macho bare concrete; strip away marketing + nostalgia → 3 truths about your biology) · hop →
//  SENTRY (1 · the brain is an ancient sentry, Flow s57: a new place → the left hemisphere keeps a night watch until
//  repetition convinces the hippocampus; Night 1 feels awful; judge nothing before Night 7) · hop → SUPPORT (2 · not maximum
//  softness: cool, breathable, responsive support; plush foam fools the nerves for 5 minutes, then bills you all night:
//  sagging hips, twisted stillness, a heat pocket when the brain needs to cool for slow-wave + REM) · hop → GROUND (3 · built
//  to meet the ground: furniture edits the floor out; hip mobility, proprioception, floor-to-standing power ↓; predicts
//  decades of independent health). Part 17 continues on the GROUND station (the mat = its gateway).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT15_END, DOOR15, TRAD_KEYS, TRAD_W, TradScene } from "./act15";
import { cue, mid } from "./lib/cards";
import { HOST_S, PAL } from "./lib/cast";
import { FLOW } from "./lib/flow";
import { HostLive } from "./lib/host";
import { Mark, ease } from "./lib/kit";
import { FEET } from "./lib/places";
import { mkScene } from "./lib/scene";
import { POSES, PoseFig } from "./lib/sets10";
import { Beat, Beats, Concrete, FoamCloud, Station, StationWorld, hopKeys, poseSeq, sx, worldW } from "./lib/sets13";
import { CapsuleBody, SoftMattress, bodyPts } from "./lib/sets6";
import { crossScene, gateRect } from "./lib/travel";
import { SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT15_END;
export const T16 = {
  candid: at("And be candid about who should skip", a0),
  pregnant: at("pregnant women", a0),
  trimesters: at("second and third trimesters", a0),
  relief: at("require pressure relief and safe bed exits", a0),
  older: at("older adults with fragile joints", a0),
  falls: at("facing real fall risks", a0),
  disc: at("acute disc herniations", a0),
  sciatica: at("severe sciatica", a0),
  arthritis: at("or advanced arthritis", a0),
  extremes: at("Once you step past both internet extremes", a0),
  foam: at("four thousand dollar memory foam clouds", a0),
  macho: at("macho bare concrete challenges", a0),
  lesson: at("you uncover the real lesson", a0),
  strip: at("Strip away mattress marketing", a0),
  truths: at("comes down to three truths", a0),
  first: at("First your brain is still wired like an ancient sentry", a0),
  change: at("Change where or how you sleep", a0),
  watch: at("your left hemisphere runs a quiet night watch", a0),
  hippo: at("until repetition convinces your hippocampus", a0),
  night1: at("That is why Night One on a floor mat", a0),
  awful: at("feels awful", a0),
  night7: at("before Night Seven misleads you", a0),
  second: at("Second human sleep architecture", a0),
  wants: at("it wants cool breathable responsive support", a0),
  fools: at("fools your nerves for five minutes", a0),
  bills: at("quietly bills you all night", a0),
  sagging: at("sagging under your hips", a0),
  frozen: at("freezing you in twisted stillness", a0),
  pocket: at("insulating heat pocket", a0),
  cool: at("needs to cool down", a0),
  third: at("Third your body is built to meet the ground", a0),
  edits: at("silently edits the floor out", a0),
  hipMob: at("shrinking hip mobility", a0),
  proprio: at("dulling proprioception", a0),
  power: at("draining the floor to standing power", a0),
  decades: at("predicts decades of independent health", a0),
};
export const ACT16_END = mid("decades of independent health", "The liberating part", a0);

const ST: readonly Station[] = [
  { id: "skip16", fill: "#fff6f3", neon: "#ff5d5d" },
  { id: "lesson16", fill: "#fbfaff", neon: "#9b4dff" },
  { id: "sentry16", fill: "#f4f6ff", neon: "#4d8dff" },
  { id: "support16", fill: "#f4fbff", neon: "#2fbfd1" },
  { id: "ground16", fill: "#f6fff6", neon: "#2fbf71" },
];
export const TRUTH_W = worldW(ST.length);
const X = [0, 1, 2, 3, 4].map(sx);
const D_DOOR = { from: ACT15_END, to: ACT15_END + 1.0 };
export const TRUTH_KEYS = hopKeys(D_DOOR.to, ACT16_END, 0, [
  [T16.extremes, 1],
  [T16.first, 2],
  [T16.second, 3],
  [T16.third, 4],
]);
/** the floor mat + figure area on the GROUND station = the gateway into Part 17 */
export const MAT16 = { x: X[4] - 640, y: 380, w: 500, h: 436 } as const;
const HOST_IN = (now: number, a: number, b: number) => ease(now, a, a + 0.4) * (1 - ease(now, b - 0.4, b));
const cross = (x: number, y: number) => (now: number) => <Mark x={x} y={y} kind="cross" r={42 * Math.min(1, ease(now, 0, 1) + 1)} />;

const BEATS: readonly Beat[] = [
  // SKIP
  { k: "text", t: D_DOOR.to, x: X[0], y: 220, s: "WHO SHOULD SKIP ABRUPT FLOOR SLEEPING", size: 40, c: "#c0392b" },
  { k: "clip", t: D_DOOR.to + 0.5, src: FLOW.s55, x: X[0] - 500, y: 390, w: 400, h: 225 },
  { k: "text", t: T16.pregnant, x: X[0] - 500, y: 600, s: "PREGNANT WOMEN", size: 36 },
  { k: "text", t: T16.trimesters, x: X[0] - 500, y: 650, s: "2ND–3RD TRIMESTER", size: 30, c: "#c2560f" },
  { k: "text", t: T16.relief, x: X[0] - 500, y: 720, s: "PRESSURE RELIEF", size: 30, c: PAL.blue },
  { k: "text", t: T16.relief + 0.6, x: X[0] - 500, y: 770, s: "SAFE BED EXITS", size: 30, c: PAL.blue },
  { k: "clip", t: T16.older - 0.2, src: FLOW.s56, x: X[0], y: 390, w: 400, h: 225 },
  { k: "text", t: T16.older, x: X[0], y: 600, s: "OLDER ADULTS", size: 36 },
  { k: "text", t: T16.older + 0.6, x: X[0], y: 650, s: "FRAGILE JOINTS · BALANCE", size: 30, c: "#c2560f" },
  { k: "text", t: T16.falls, x: X[0], y: 720, s: "REAL FALL RISKS", size: 30, c: "#e0301e" },
  { k: "chip", t: T16.disc, x: X[0] + 500, y: 400, s: "ACUTE DISC HERNIATION", size: 28, fill: "#ffe1dc" },
  { k: "chip", t: T16.sciatica, x: X[0] + 500, y: 490, s: "SEVERE SCIATICA", size: 28, fill: "#ffe1dc" },
  { k: "chip", t: T16.arthritis, x: X[0] + 500, y: 580, s: "ADVANCED ARTHRITIS", size: 28, fill: "#ffe1dc" },
  // LESSON
  { k: "text", t: T16.extremes + 0.6, x: X[1], y: 220, s: "PAST BOTH EXTREMES", size: 44 },
  { k: "el", t: T16.foam, x: X[1] - 450, y: 700, pop: true, el: () => <FoamCloud w={520} /> },
  { k: "text", t: T16.foam, x: X[1] - 450, y: 760, s: "$4,000 MEMORY-FOAM CLOUD", size: 30, c: "#7b3fa0" },
  { k: "el", t: T16.foam + 0.6, x: X[1] - 210, y: 650, el: cross(0, 0) },
  { k: "el", t: T16.macho, x: X[1] + 450, y: 700, pop: true, el: () => <Concrete w={520} /> },
  { k: "text", t: T16.macho, x: X[1] + 450, y: 760, s: "MACHO BARE CONCRETE", size: 30, c: "#5f6670" },
  { k: "el", t: T16.macho + 0.6, x: X[1] + 690, y: 650, el: cross(0, 0) },
  { k: "text", t: T16.lesson, x: X[1], y: 330, s: "THE REAL LESSON", size: 40, c: "#2f8f4e" },
  { k: "chip", t: T16.strip, x: X[1], y: 420, s: "NO MARKETING · NO NOSTALGIA", size: 30, fill: "#f3ecff" },
  { k: "text", t: T16.truths, x: X[1], y: 530, s: "3 TRUTHS ABOUT YOUR BIOLOGY", size: 46, c: PAL.navy },
  // SENTRY
  { k: "text", t: T16.first + 0.6, x: X[2], y: 220, s: "1 · YOUR BRAIN IS AN ANCIENT SENTRY", size: 40, c: PAL.blue },
  { k: "clip", t: T16.first + 0.6, src: FLOW.s57, x: X[2] - 380, y: 440, w: 480, h: 270 },
  { k: "text", t: T16.change, x: X[2] + 330, y: 330, s: "A NEW PLACE OR SURFACE →", size: 30 },
  { k: "text", t: T16.watch, x: X[2] + 330, y: 400, s: "LEFT HEMISPHERE: NIGHT WATCH", size: 32, c: "#c2560f" },
  { k: "text", t: T16.hippo, x: X[2] + 330, y: 470, s: "UNTIL THE HIPPOCAMPUS FEELS SAFE", size: 30, c: "#2f8f4e" },
  { k: "chip", t: T16.night1, x: X[2] + 330, y: 580, s: "NIGHT 1: MAT · HOTEL · NEW MATTRESS", size: 28, fill: "#fff1d6" },
  { k: "text", t: T16.awful, x: X[2] + 330, y: 650, s: "FEELS AWFUL", size: 32, c: "#e0301e" },
  { k: "card", t: T16.night7, x: X[2] + 330, y: 750, w: 640, h: 90, fill: "#eaf7ee", lines: [{ s: "JUDGE NOTHING BEFORE NIGHT 7", size: 34, c: "#1d6b3a" }] },
  // SUPPORT
  { k: "text", t: T16.second + 0.6, out: T16.wants, x: X[3], y: 220, s: "2 · NOT MAXIMUM SOFTNESS", size: 42, c: "#1f8fa0" },
  { k: "text", t: T16.wants, x: X[3], y: 220, s: "2 · COOL · BREATHABLE · RESPONSIVE", size: 42, c: "#1f8fa0" },
  { k: "chip", t: T16.second + 0.9, out: T16.wants - 0.2, x: X[3] + 330, y: 400, s: "MAXIMUM SOFTNESS ✗", size: 36, fill: "#ffe1dc" },
  ...(["COOL ✓", "BREATHABLE ✓", "RESPONSIVE ✓"] as const).map((c, i): Beat => ({ k: "chip", t: T16.wants + 0.5 + i * 0.45, out: T16.fools - 0.3, x: X[3] + 330, y: 340 + i * 100, s: c, size: 36, fill: "#eaf7ee" })),
  { k: "chip", t: T16.fools, x: X[3] + 330, y: 330, s: "FOOLS YOUR NERVES · 5 MIN", size: 30, fill: "#fff1d6" },
  { k: "text", t: T16.bills, x: X[3] + 330, y: 420, s: "THEN BILLS YOU ALL NIGHT:", size: 32, c: "#e0301e" },
  { k: "text", t: T16.sagging, x: X[3] + 330, y: 490, s: "SAGGING UNDER THE HIPS", size: 30, c: "#c2560f" },
  { k: "text", t: T16.frozen, x: X[3] + 330, y: 550, s: "FROZEN IN TWISTED STILLNESS", size: 30, c: "#c2560f" },
  { k: "text", t: T16.pocket, x: X[3] + 330, y: 610, s: "A HEAT POCKET AROUND YOUR CORE", size: 30, c: "#c2560f" },
  { k: "text", t: T16.cool, x: X[3] + 330, y: 690, s: "…WHEN YOUR BRAIN NEEDS TO COOL", size: 30, c: PAL.blue },
  // GROUND
  { k: "text", t: T16.third + 0.6, x: X[4], y: 220, s: "3 · BUILT TO MEET THE GROUND", size: 42, c: "#2f8f4e" },
  { k: "text", t: T16.edits, x: X[4] + 330, y: 330, s: "FURNITURE EDITS THE FLOOR OUT", size: 30 },
  { k: "text", t: T16.hipMob, x: X[4] + 330, y: 410, s: "HIP MOBILITY ↓", size: 32, c: "#c2560f" },
  { k: "text", t: T16.proprio, x: X[4] + 330, y: 470, s: "PROPRIOCEPTION ↓", size: 32, c: "#c2560f" },
  { k: "text", t: T16.power, x: X[4] + 330, y: 530, s: "FLOOR-TO-STANDING POWER ↓", size: 32, c: "#c2560f" },
  {
    k: "card",
    t: T16.decades,
    x: X[4] + 330,
    y: 680,
    w: 640,
    h: 130,
    fill: "#eaf7ee",
    lines: [
      { s: "PREDICTS DECADES OF", size: 32, c: "#1d6b3a" },
      { s: "INDEPENDENT HEALTH", size: 32, c: "#1d6b3a" },
    ],
  },
];

export const TruthBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const sink = ease(now, T16.sagging, T16.sagging + 0.8);
  const groundPose = poseSeq(now, [
    [0, POSES.lie],
    [T16.edits, POSES.kneel],
    [T16.hipMob + 1.0, POSES.squat],
    [T16.power, POSES.stand],
  ]);
  const hostO = now < T16.extremes ? 0 : now < T16.first ? HOST_IN(now, T16.extremes + 1.0, T16.first - 0.2) : now < T16.second ? HOST_IN(now, T16.first + 1.0, T16.second - 0.2) : 0;
  const hostX = now < T16.first ? X[1] : X[2] - 780;
  return (
    <SafeShot now={now} keys={TRUTH_KEYS} worldW={TRUTH_W} shot="bd-truth16">
      <StationWorld stations={ST} wall="#eef0f6" floor="#cfd3e2">
        {/* SUPPORT: plush foam sagging under the hips */}
        <g opacity={ease(now, T16.second + 0.6, T16.second + 1.0)}>
          <SoftMattress x={X[3] - 360} y={640} w={620} h={130} dip={70 * sink} dipX={10} />
          <CapsuleBody x={X[3] - 380} y={640} s={0.8} pts={bodyPts(80 * sink, 0, 0)} spine={ease(now, T16.frozen, T16.frozen + 0.4)} bad={ease(now, T16.frozen, T16.frozen + 0.4)} />
          {now > T16.pocket && <ellipse cx={X[3] - 380} cy={560} rx={300} ry={90} fill="#ff7a3d" opacity={0.18 * ease(now, T16.pocket, T16.pocket + 0.6)} />}
        </g>
        {/* GROUND: the rise from the floor */}
        <rect x={MAT16.x} y={800} width={MAT16.w} height={16} rx={6} fill="#7fc8b6" stroke="#1f1a17" strokeWidth={2.4} />
        <PoseFig x={X[4] - 420} y={800} pose={groundPose} s={1.0} />
        <Beats now={now} beats={BEATS} />
        {hostO > 0.01 && (
          <g opacity={hostO}>
            <HostLive now={now} x={hostX} y={FEET} scale={HOST_S} pose="free" rightArm={112} pointer="point" />
          </g>
        )}
      </StationWorld>
    </SafeShot>
  );
};
export const TruthScene: React.FC<{ readonly now: number }> = ({ now }) => <TruthBody now={now} />;

export const ACT16_SCENES = [
  crossScene("B16-DoorDive", D_DOOR.from, D_DOOR.to, {
    outer: TradScene,
    inner: TruthScene,
    portal: gateRect(TRAD_KEYS, D_DOOR.from, TRAD_W, DOOR15.x - 90, DOOR15.y - 420, 180, 410, 6),
    innerBg: "#eef0f6",
  }),
  mkScene("B16-Truth", D_DOOR.to, ACT16_END, TruthScene),
];

export const ACT16_SFX: SfxCue[] = [
  cue(D_DOOR.from + 0.05, "whoosh"),
  cue(T16.pregnant, "pop"),
  cue(T16.relief, "click"),
  cue(T16.older, "pop"),
  cue(T16.falls, "click"),
  cue(T16.disc, "pop-small"),
  cue(T16.sciatica, "pop-small"),
  cue(T16.arthritis, "pop-small"),
  cue(T16.extremes + 0.3, "whoosh-soft"),
  cue(T16.foam, "boing"),
  cue(T16.macho, "click"),
  cue(T16.lesson, "ding"),
  cue(T16.strip, "swipe"),
  cue(T16.truths, "sparkle-twinkle"),
  cue(T16.first + 0.3, "whoosh-soft"),
  cue(T16.watch, "pop"),
  cue(T16.hippo, "click"),
  cue(T16.night1, "pop-small"),
  cue(T16.night7, "ding"),
  cue(T16.second + 0.3, "whoosh-soft"),
  cue(T16.wants, "pop"),
  cue(T16.fools, "click"),
  cue(T16.bills, "swipe"),
  cue(T16.sagging, "boing"),
  cue(T16.pocket, "pop-small"),
  cue(T16.third + 0.3, "whoosh-soft"),
  cue(T16.hipMob, "click"),
  cue(T16.proprio, "pop"),
  cue(T16.power, "swipe"),
  cue(T16.decades, "ding"),
];
