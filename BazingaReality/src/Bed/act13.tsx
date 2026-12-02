// Story 16 · ACT 13 = PART 13 ("That sounds like a minor chore…" → "…realities of floor sleeping arrive.") — Claude, 2026-12-02.
//  A  (continues Part 12's RISE station) "a minor chore?" · "one of the sharpest health signals" → DIVE into the s44 frame →
//  B  SRT world: STUDY (journal + name card: Claudio Gil Soares de Araújo, no free photo · 2,002 adults aged 51–80 · the
//     Sitting-Rising Test) · hop → TEST (stand → cross-legged → stand, Flow s45; 10 points = 5 down + 5 up; −1 per support,
//     −½ per wobble; median 6+ years) · hop → RESULTS (adjusted for age, sex, BMI; score 0–3 vs 8–10: >5× as likely to die;
//     each +1 point → 21% lower all-cause mortality) · hop → WHY (Flow s46; the integrated symphony: 6 chips; raised
//     furniture: a 90° box, hip flexors shorten, glutes weaken, stabilizers forget) · hop → MONTH 3 (≈90 floor-to-standing
//     transfers, no gym; sleep inertia shrinks; wake cooler → stretch (Flow s47) → one knee → rise; "an ancient miracle?";
//     HOLD ON: a warning sign, Month 6 → Year 1). Part 14 continues on the warning sign (its gateway).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT12_END, RISE_KEYS, RiseScene } from "./act12";
import { Pill } from "./lib/actui";
import { Seat, Stamp, cue, mid } from "./lib/cards";
import { HOST_S, PAL, Theo } from "./lib/cast";
import { FLOW } from "./lib/flow";
import { HostLive } from "./lib/host";
import { ease } from "./lib/kit";
import { FEET } from "./lib/places";
import { mkScene } from "./lib/scene";
import { POSES, PoseFig, RIS, RISE_W } from "./lib/sets10";
import { BarPair, Beat, Beats, CROSS, Journal, Station, StationWorld, hopKeys, poseSeq, sx, worldW } from "./lib/sets13";
import { crossScene, gateRect } from "./lib/travel";
import { SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT12_END;
export const T13 = {
  chore: at("That sounds like a minor chore", a0),
  sharpest: at("sharpest health signals", a0),
  study: at("In a landmark study", a0),
  journal: at("European Journal of Preventive Cardiology", a0),
  brazilian: at("Brazilian physician", a0),
  tested: at("tested two thousand and two adults", a0),
  aged: at("aged 51 to 80", a0),
  srt: at("using the Sitting Rising Test", a0),
  participants: at("Participants stood barefoot", a0),
  lowered: at("lowered themselves into a cross legged seat", a0),
  stoodUp: at("and stood back up", a0),
  ten: at("Everyone started with ten points", a0),
  five: at("five going down", a0),
  every: at("Every hand forearm knee", a0),
  wobble: at("every wobble cost half a point", a0),
  tracked: at("Researchers tracked those two thousand adults", a0),
  median: at("median of over six years", a0),
  results: at("The results stunned cardiologists", a0),
  controlling: at("Even after controlling", a0),
  zeroThree: at("people scoring zero to three", a0),
  fiveTimes: at("more than five times as likely", a0),
  eightTen: at("scoring eight to ten", a0),
  each: at("Each one point improvement", a0),
  why: at("Why would rising off the floor", a0),
  symphony: at("integrated symphony", a0),
  power: at("lower body power to weight", a0),
  ankle: at("ankle mobility", a0),
  hip: at("hip flexibility", a0),
  spinal: at("spinal control", a0),
  core: at("core stability", a0),
  ear: at("inner ear balance", a0),
  raised: at("When raised furniture erases the floor", a0),
  rust: at("joints rust into a ninety degree box", a0),
  flexors: at("Hip flexors shorten", a0),
  glutes: at("Glutes weaken", a0),
  stabilizers: at("Stabilizers forget", a0),
  month3: at("By Month Three of floor sleeping", a0),
  ninety: at("about ninety floor to standing transfers", a0),
  gym: at("without stepping inside a gym", a0),
  inertia: at("morning sleep inertia", a0),
  shrinks: at("often shrinks too", a0),
  wake: at("You wake cooler", a0),
  stretch: at("stretch across the floor", a0),
  knee: at("roll onto one knee", a0),
  rise: at("and rise cleanly into the day", a0),
  miracle: at("ancient miracle", a0),
  hold: at("Hold on", a0),
  six: at("between Month Six and Year One", a0),
  risks: at("hidden risks and hard clinical realities", a0),
};
export const ACT13_END = mid("floor sleeping arrive", "Browse extreme floor sleeping forums", a0);

// ---------------------------------------------------------------- the SRT world
const ST: readonly Station[] = [
  { id: "study13", fill: "#fff8ee", neon: "#ff9d3a" },
  { id: "test13", fill: "#f4f8ff", neon: "#4d8dff" },
  { id: "results13", fill: "#ffffff", neon: "#9b4dff" },
  { id: "why13", fill: "#f6fff9", neon: "#2fbf71" },
  { id: "month13", fill: "#fff6e3", neon: "#ffc23a" },
];
export const SRT_W = worldW(ST.length);
const X = [0, 1, 2, 3, 4].map(sx);
/** the warning sign on the MONTH 3 board = the gateway into Part 14 */
export const WARN13 = { x: X[4], y: 470, r: 150 } as const;
const D_STUDY = { from: T13.study - 0.5, to: T13.study + 0.5 };
export const SRT_KEYS = hopKeys(D_STUDY.to, ACT13_END, 0, [
  [T13.participants, 1],
  [T13.results, 2],
  [T13.why, 3],
  [T13.month3, 4],
]);
const HOST_IN = (now: number, a: number, b: number) => ease(now, a, a + 0.4) * (1 - ease(now, b - 0.4, b));
const FLR = 800; // the mat line on the boards

const BEATS: readonly Beat[] = [
  // STUDY
  { k: "text", t: D_STUDY.to, out: T13.srt, x: X[0], y: 220, s: "A LANDMARK STUDY", size: 44 },
  { k: "text", t: T13.srt + 0.35, x: X[0], y: 220, s: "THE SITTING-RISING TEST", size: 44, c: "#c2560f" },
  { k: "el", t: T13.journal, x: X[0] - 440, y: 520, pop: true, el: () => <Journal head={["EUROPEAN JOURNAL", "OF PREVENTIVE", "CARDIOLOGY"]} year="" c="#2f6f9f" /> },
  {
    k: "card",
    t: T13.brazilian,
    x: X[0] + 260,
    y: 360,
    w: 820,
    h: 150,
    lines: [
      { s: "CLAUDIO GIL SOARES DE ARAÚJO", size: 38 },
      { s: "BRAZILIAN PHYSICIAN + TEAM", size: 30, c: "#c2560f" },
    ],
  },
  {
    k: "card",
    t: T13.tested,
    x: X[0] + 260,
    y: 600,
    w: 560,
    h: 170,
    fill: "#eaf2ff",
    lines: [
      { s: "2,002 ADULTS", size: 56, c: PAL.blue },
      { s: "AGED 51–80", size: 36 },
    ],
  },
  // TEST
  { k: "text", t: T13.participants + 0.6, x: X[1], y: 220, s: "DOWN TO THE FLOOR · BACK UP", size: 42 },
  { k: "clip", t: T13.participants + 0.6, out: T13.ten - 0.3, src: FLOW.s45, x: X[1] + 330, y: 420, w: 480, h: 270 },
  { k: "text", t: T13.participants + 0.8, out: T13.ten - 0.3, x: X[1] + 330, y: 640, s: "BAREFOOT · FLAT FLOOR", size: 30, c: "#2f8f4e" },
  { k: "card", t: T13.ten, x: X[1] + 300, y: 335, w: 480, h: 110, lines: [{ s: "10 POINTS", size: 64, c: "#2f8f4e" }] },
  { k: "text", t: T13.five, x: X[1] + 300, y: 440, s: "5 GOING DOWN + 5 RISING UP", size: 32 },
  { k: "chip", t: T13.every, x: X[1] + 300, y: 520, s: "−1 · EACH HAND, FOREARM, KNEE, LEG SIDE", size: 28, fill: "#ffe1dc" },
  { k: "chip", t: T13.wobble, x: X[1] + 300, y: 610, s: "−½ · EVERY WOBBLE", size: 30, fill: "#fff1d6" },
  { k: "chip", t: T13.median, x: X[1] + 300, y: 720, s: "TRACKED FOR A MEDIAN OF 6+ YEARS", size: 30, fill: "#eaf2ff" },
  // RESULTS
  { k: "text", t: T13.results + 0.6, x: X[2], y: 220, s: "THE RESULTS", size: 44 },
  { k: "chip", t: T13.controlling, x: X[2], y: 320, s: "ADJUSTED FOR AGE · SEX · BMI", size: 30, fill: "#f3ecff" },
  {
    k: "el",
    t: T13.zeroThree,
    x: X[2] - 560,
    y: 450,
    el: (now) => (
      <BarPair
        w={640}
        k={ease(now, T13.fiveTimes, T13.eightTen + 1.0)}
        a={{ label: "SCORE 0–3", v: 1, c: "#e0301e", tag: ">5× AS LIKELY TO DIE" }}
        b={{ label: "SCORE 8–10", v: 0.19, c: "#2f8f4e", tag: "1×" }}
      />
    ),
  },
  { k: "chip", t: T13.each, x: X[2], y: 760, s: "EACH +1 POINT → 21% LOWER ALL-CAUSE MORTALITY", size: 30, fill: "#eaf7ee", c: "#1d6b3a" },
  // WHY
  { k: "text", t: T13.why + 0.6, x: X[3], y: 220, s: "WHY WOULD RISING PREDICT LIFESPAN?", size: 40 },
  { k: "clip", t: T13.why + 0.6, out: T13.raised - 0.3, src: FLOW.s46, x: X[3] - 410, y: 430, w: 480, h: 270 },
  ...(
    [
      [T13.power, "LOWER-BODY POWER-TO-WEIGHT"],
      [T13.ankle, "ANKLE MOBILITY"],
      [T13.hip, "HIP FLEXIBILITY"],
      [T13.spinal, "SPINAL CONTROL"],
      [T13.core, "CORE STABILITY"],
      [T13.ear, "INNER-EAR BALANCE"],
    ] as const
  ).map(([t, s], i): Beat => ({ k: "chip", t, out: T13.raised - 0.3, x: X[3] + 320, y: 320 + i * 76, s, size: 28, fill: i % 2 ? "#eaf7ee" : "#eaf2ff" })),
  { k: "text", t: T13.rust, x: X[3] + 300, y: 360, s: "JOINTS RUST INTO A 90° BOX", size: 38, c: "#e0301e" },
  { k: "text", t: T13.flexors, x: X[3] + 300, y: 470, s: "HIP FLEXORS SHORTEN", size: 32, c: "#c2560f" },
  { k: "text", t: T13.glutes, x: X[3] + 300, y: 540, s: "GLUTES WEAKEN", size: 32, c: "#c2560f" },
  { k: "text", t: T13.stabilizers, x: X[3] + 300, y: 610, s: "STABILIZERS FORGET THE FULL RISE", size: 32, c: "#c2560f" },
  // MONTH 3
  { k: "text", t: T13.month3 + 0.6, out: T13.hold, x: X[4], y: 220, s: "MONTH 3 ON THE FLOOR", size: 44 },
  { k: "text", t: T13.ninety, out: T13.hold, x: X[4] - 420, y: 400, s: "≈ 90", size: 110, c: "#2f8f4e" },
  { k: "text", t: T13.ninety, out: T13.hold, x: X[4] - 420, y: 460, s: "FLOOR-TO-STANDING TRANSFERS", size: 30 },
  { k: "chip", t: T13.gym, out: T13.stretch - 0.3, x: X[4] - 420, y: 560, s: "NO GYM NEEDED", size: 30, fill: "#eaf7ee" },
  { k: "clip", t: T13.stretch - 0.2, out: T13.hold, src: FLOW.s47, x: X[4] - 420, y: 640, w: 400, h: 225 },
  { k: "chip", t: T13.inertia, out: T13.hold, x: X[4] + 430, y: 330, s: "MORNING SLEEP INERTIA ↓", size: 32, fill: "#eaf2ff" },
  { k: "text", t: T13.inertia + 1.2, out: T13.hold, x: X[4] + 430, y: 410, s: "THE SYRUPY FOG SHRINKS", size: 30, c: PAL.blue },
  // HOLD ON
  {
    k: "el",
    t: T13.hold,
    x: WARN13.x,
    y: WARN13.y,
    pop: true,
    el: () => (
      <g>
        <path d={`M 0 ${-WARN13.r} L ${WARN13.r * 1.05} ${WARN13.r * 0.8} L ${-WARN13.r * 1.05} ${WARN13.r * 0.8} Z`} fill="#ffd23f" stroke="#1f1a17" strokeWidth={6} strokeLinejoin="round" />
        <path d="M 0 -60 L 0 40" stroke="#1f1a17" strokeWidth={22} strokeLinecap="round" />
        <circle cx={0} cy={86} r={14} fill="#1f1a17" />
      </g>
    ),
  },
  { k: "text", t: T13.six, x: X[4], y: 700, s: "MONTH 6 → YEAR 1", size: 44, c: "#e0301e" },
  { k: "text", t: T13.risks, x: X[4], y: 760, s: "HIDDEN RISKS · CLINICAL REALITIES", size: 32 },
];

export const SrtBody: React.FC<{ readonly now: number }> = ({ now }) => {
  // the test figure: stand → cross-legged → stand
  const testPose = poseSeq(now, [
    [0, POSES.stand],
    [T13.lowered, CROSS],
    [T13.stoodUp, POSES.stand],
  ]);
  // month 3: lying → stretch → one knee → standing
  const m3 = poseSeq(now, [
    [0, POSES.lie],
    [T13.knee, POSES.kneel],
    [T13.rise, POSES.stand],
  ]);
  const m3o = 1 - ease(now, T13.hold, T13.hold + 0.35);
  const sitO = ease(now, T13.raised, T13.raised + 0.4);
  const hostO = now < T13.participants ? HOST_IN(now, D_STUDY.to + 0.2, T13.participants - 0.2) : now < T13.why ? 0 : now < T13.month3 ? HOST_IN(now, T13.raised, T13.month3 - 0.2) : HOST_IN(now, T13.month3 + 1.0, T13.hold - 0.2);
  const hostX = now < T13.participants ? X[0] - 760 : now < T13.month3 ? X[3] - 760 : X[4] + 760;
  return (
    <SafeShot now={now} keys={SRT_KEYS} worldW={SRT_W} shot="bd-srt13">
      <StationWorld stations={ST} wall="#eaf3ee" floor="#c6d8cc">
        {/* TEST: the figure on a mat */}
        <rect x={X[1] - 700} y={FLR} width={460} height={16} rx={6} fill="#7fc8b6" stroke="#1f1a17" strokeWidth={2.4} />
        <PoseFig x={X[1] - 470} y={FLR} pose={testPose} s={1.05} />
        {/* WHY: the 90° box — a man on a kitchen chair */}
        {sitO > 0.01 && (
          <g opacity={sitO}>
            <Seat x={X[3] - 430} s={1.3} feet={FEET} />
            <Theo x={X[3] - 430} y={FEET} scale={1.3} sitting expression="neutral" />
          </g>
        )}
        {/* MONTH 3: the floor rise */}
        <g opacity={m3o}>
          <rect x={X[4] - 90} y={FLR} width={560} height={16} rx={6} fill="#7fc8b6" stroke="#1f1a17" strokeWidth={2.4} />
          <PoseFig x={X[4] + 80} y={FLR} pose={m3} s={0.95} />
        </g>
        <Beats now={now} beats={BEATS} />
        {hostO > 0.01 && (
          <g opacity={hostO}>
            <HostLive now={now} x={hostX} y={FEET} scale={HOST_S} facing={hostX > X[4] ? -1 : 1} pose="free" rightArm={112} pointer="point" />
          </g>
        )}
      </StationWorld>
    </SafeShot>
  );
};
export const SrtScene: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <SrtBody now={now} />
    <Stamp now={now} at={T13.miracle} x={960} y={965} t="AN ANCIENT MIRACLE?" size={46} rot={-4} c="#2a9d8f" out={T13.hold - 0.2} />
  </>
);
/** Part 12's RISE station while the narrator says it is no minor chore (before the dive). */
const RiseTail: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <RiseScene now={now} />
    <Pill x={960} y={96} t="A MINOR CHORE?" p={vis2(now, T13.chore, T13.sharpest - 0.2)} fill="#fff1d6" />
    <Pill x={960} y={96} t="ONE OF THE SHARPEST HEALTH SIGNALS" p={vis2(now, T13.sharpest, D_STUDY.from)} size={36} fill="#eaf7ee" />
  </>
);
const vis2 = (now: number, a: number, b: number) => ease(now, a, a + 0.3) * (1 - ease(now, b - 0.3, b));
// the s44 frame on the RISE station (act12: x RIS.rise + 380, y 700, 300 × 169)
const RISE_FRAME = { x: RIS.rise + 380 - 150, y: 700 - 84.5, w: 300, h: 169 } as const;

export const ACT13_SCENES = [
  mkScene("B13-RiseTail", ACT12_END, D_STUDY.from, RiseTail),
  crossScene("B13-FrameDive", D_STUDY.from, D_STUDY.to, {
    outer: RiseTail,
    inner: SrtScene,
    portal: gateRect(RISE_KEYS, D_STUDY.from, RISE_W, RISE_FRAME.x, RISE_FRAME.y, RISE_FRAME.w, RISE_FRAME.h, 12),
    innerBg: "#eaf3ee",
  }),
  mkScene("B13-Srt", D_STUDY.to, ACT13_END, SrtScene),
];

export const ACT13_SFX: SfxCue[] = [
  cue(T13.chore, "pop-small"),
  cue(T13.sharpest, "ding"),
  cue(D_STUDY.from + 0.05, "whoosh"),
  cue(T13.journal, "pop"),
  cue(T13.brazilian, "pop-small"),
  cue(T13.tested, "ding"),
  cue(T13.srt, "click"),
  cue(T13.participants + 0.3, "whoosh-soft"),
  cue(T13.lowered, "swipe"),
  cue(T13.stoodUp, "click"),
  cue(T13.ten, "ding"),
  cue(T13.every, "click"),
  cue(T13.wobble, "boing"),
  cue(T13.median, "clock-tick"),
  cue(T13.results + 0.3, "whoosh-soft"),
  cue(T13.controlling, "click"),
  cue(T13.fiveTimes, "swipe"),
  cue(T13.each, "ding"),
  cue(T13.why + 0.3, "whoosh-soft"),
  cue(T13.power, "pop-small"),
  cue(T13.ankle, "click"),
  cue(T13.hip, "pop"),
  cue(T13.spinal, "swipe"),
  cue(T13.core, "click"),
  cue(T13.ear, "pop"),
  cue(T13.rust, "click"),
  cue(T13.flexors, "click"),
  cue(T13.glutes, "pop"),
  cue(T13.stabilizers, "swipe"),
  cue(T13.month3 + 0.3, "whoosh-soft"),
  cue(T13.ninety, "ding"),
  cue(T13.inertia, "pop"),
  cue(T13.knee, "swipe"),
  cue(T13.rise, "sparkle-twinkle"),
  cue(T13.miracle, "slam", 0.35),
  cue(T13.hold, "click"),
  cue(T13.six, "pop"),
];
