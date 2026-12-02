// Story 16 · ACT 12 = PART 12 ("By Week Six…" → "…from zero elevation.") — Claude, 2026-12-02.
//  A  (continues Part 11's BODY station) → DIVE into its wall clock →
//  B  RISE world: KITCHEN — Week 6, waiting for coffee (Flow s42): no rusted hinge, no 20 minutes + hot shower; shoulders
//     back; chin less forward in the mirror · hop → WHY (host) — 1 · neutral decompression, no foam hammock; 2 · sharper
//     proprioception (internal GPS; sensors across the back + ribs, honest data all night) · hop → HEIGHTS — the biggest
//     upgrade: the 10 seconds before + after sleep; the bed at 24–30 in (waist height): sit, pivot, flop (Flow s43); morning:
//     knees barely past 90°; then 18-in chairs, car seat, office chair, sofa, a 28-in bed; 6 months — or 6 years — without
//     getting down to the floor · hop → RISE — abolish the bed: every night down to the ground, every morning ankles, knees
//     past 90°, hips, core, full body weight up from zero (Flow s44). Part 13 continues on this RISE station.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT11_END, MEND_KEYS, MendScene } from "./act11";
import { Pill } from "./lib/actui";
import { Stamp, cue, mid } from "./lib/cards";
import { CAST_S, HOST_S, PAL, Theo } from "./lib/cast";
import { MaskedClip } from "./lib/clip";
import { NoSign, T } from "./lib/common";
import { FLOW } from "./lib/flow";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, pop } from "./lib/kit";
import { Chair, FEET } from "./lib/places";
import { mkScene } from "./lib/scene";
import { CarSeat, CoffeeMaker, Hinge, MEND_W, POSES, Pose, PoseFig, RIS, RISE_W, RiseWorld, Ruler, Sofa, WALLCLOCK11, lerpPose } from "./lib/sets10";
import { CapsuleBody, PosCard, Timer, bodyPts } from "./lib/sets6";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT11_END;
export const T12 = {
  week6: at("By Week Six", a0),
  coffee: at("waiting for morning coffee", a0),
  hinge: at("rusted hinge", a0),
  shower: at("a hot shower to loosen", a0),
  shoulders: at("Your shoulders sit further back", a0),
  mirror: at("In the mirror", a0),
  chin: at("your chin isnt jutting forward", a0),
  partOf: at("Part of that comes from neutral decompression", a0),
  proprio: at("sharpened proprioception", a0),
  gps: at("internal GPS", a0),
  plane: at("Lying on a flat horizontal plane", a0),
  millions: at("millions of sensors", a0),
  honest: at("honest spatial data", a0),
  aligned: at("what aligned actually feels like", a0),
  biggest: at("the single biggest physical upgrade", a0),
  tenBefore: at("the ten seconds before you", a0),
  tenAfter: at("the ten seconds after you open them", a0),
  think: at("Think about how you enter and exit", a0),
  inches: at("twenty four to thirty inches", a0),
  waist: at("waist height", a0),
  edge: at("You sit on the edge", a0),
  pivot: at("pivot up and flop sideways", a0),
  morning: at("In the morning you drop your feet", a0),
  knees: at("knees barely bending past ninety degrees", a0),
  chair: at("eighteen inch kitchen chair", a0),
  car: at("car seat office chair", a0),
  sofa: at("and sofa before", a0),
  bed28: at("twenty eight inch bed", a0),
  modern: at("In modern life a healthy adult", a0),
  sixMonths: at("six months", a0),
  sixYears: at("or six years", a0),
  toFloor: at("lowering themselves all the way to the floor", a0),
  abolish: at("Abolish your bed", a0),
  descend: at("Every night you descend", a0),
  ankles: at("Every morning you fold your ankles", a0),
  flex: at("flex your knees deep", a0),
  hips: at("open your hips", a0),
  core: at("fire your core", a0),
  drive: at("drive your full body weight", a0),
  zero: at("from zero elevation", a0),
};
export const ACT12_END = mid("from zero elevation", "That sounds like a minor chore", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const HOST_IN = (now: number, a: number, b: number) => ease(now, a, a + 0.4) * (1 - ease(now, b - 0.4, b));
const D_CLOCK = { from: ACT11_END, to: ACT11_END + 1.0 };
const IN = 7; // px per inch on the HEIGHTS station
const FLOOR_Y = 820;
const BED = { x: RIS.heights - 420, top: FLOOR_Y - 28 * IN, w: 520 } as const;

export const RISE_KEYS: readonly CamKey[] = [
  [D_CLOCK.to, 1.1, RIS.kitchen, 520],
  [T12.partOf - 0.4, 1.1, RIS.kitchen, 520],
  [T12.partOf + 0.3, 1.0, (RIS.kitchen + RIS.why) / 2, 540],
  [T12.partOf + 1.0, 1.1, RIS.why, 520],
  [T12.biggest - 0.4, 1.1, RIS.why, 520],
  [T12.biggest + 0.3, 1.0, (RIS.why + RIS.heights) / 2, 540],
  [T12.biggest + 1.0, 1.0, RIS.heights, 540], // zoom 1.0: the 1800-wide board keeps a 60 px margin
  [T12.abolish - 0.4, 1.0, RIS.heights, 540],
  [T12.abolish + 0.3, 1.0, (RIS.heights + RIS.rise) / 2, 540],
  [T12.abolish + 1.0, 1.1, RIS.rise, 520],
  [ACT12_END, 1.1, RIS.rise, 520],
];
/** seated on the bed edge / lying on the bed (PoseFig units, s 1.15, feet at y 0) */
const S = 1.15;
const SIT: Pose = { head: [-10, -(28 * IN) / S - 210], hip: [0, -(28 * IN) / S], knee: [80, -(28 * IN) / S + 4], foot: [92, 0], hand: [50, -(28 * IN) / S - 30] };
const FLOP: Pose = { head: [-230, -(28 * IN) / S - 40], hip: [0, -(28 * IN) / S - 36], knee: [120, -(28 * IN) / S - 50], foot: [220, -(28 * IN) / S - 20], hand: [-80, -(28 * IN) / S - 20] };
const STAND = POSES.stand;
export const RiseBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const s42 = FLOW.s42;
  const s43 = FLOW.s43;
  const s44 = FLOW.s44;
  const ph0 = box(now, T12.biggest + 0.6, T12.think);
  const ph1 = box(now, T12.think, T12.modern);
  const ph2 = box(now, T12.modern, 1e9);
  // the bed routine: sit → flop (night) → sit → stand (morning)
  const bedPose =
    now < T12.pivot ? SIT : now < T12.morning ? lerpPose(SIT, FLOP, ease(now, T12.pivot, T12.pivot + 0.8)) : now < T12.knees ? lerpPose(FLOP, SIT, ease(now, T12.morning, T12.morning + 0.8)) : lerpPose(SIT, STAND, ease(now, T12.knees, T12.knees + 0.8));
  // the floor rise: lie → kneel → squat → stand
  const rp = ease(now, T12.ankles, T12.zero + 0.4) * 3;
  const risePose = rp < 1 ? lerpPose(POSES.lie, POSES.kneel, rp) : rp < 2 ? lerpPose(POSES.kneel, POSES.squat, rp - 1) : lerpPose(POSES.squat, STAND, rp - 2);
  const hostO = HOST_IN(now, T12.partOf + 1.0, T12.biggest - 0.2);
  return (
    <SafeShot now={now} keys={RISE_KEYS} worldW={RISE_W} shot="bd-rise12">
      <RiseWorld>
        {/* ---------------- KITCHEN */}
        <CoffeeMaker x={RIS.kitchen - 220} y={620} now={now} />
        <Theo x={RIS.kitchen + 120} y={FEET} scale={CAST_S * 0.92} expression={now > T12.shoulders ? "happy" : "neutral"} />
        {s42 && now > T12.week6 && <MaskedClip now={now} at={T12.week6} src={s42} p={box(now, T12.week6, T12.hinge - 0.2)} shape={{ kind: "rect", x: RIS.kitchen - 480, y: 300, w: 400, h: 225, rx: 12 }} rim={PAL.paper} />}
        <Hinge x={RIS.kitchen - 450} y={330} p={box(now, T12.hinge, T12.shoulders)} />
        {now > T12.hinge + 0.5 && now < T12.shoulders + 0.3 && <Mark x={RIS.kitchen - 380} y={270} kind="cross" r={36} />}
        <T x={RIS.kitchen - 480} y={460} t={now > T12.shower && now < T12.shoulders ? "NO 20 MIN + HOT SHOWER" : now > T12.hinge && now < T12.shoulders ? "NO RUSTED HINGE" : ""} size={28} c="#c2560f" />
        <T x={RIS.kitchen + 410} y={420} t={now > T12.chin ? "CHIN:" : ""} size={30} c={PAL.navy} />
        <T x={RIS.kitchen + 410} y={470} t={now > T12.chin ? "LESS FORWARD" : ""} size={30} c="#2f8f4e" />
        <T x={RIS.kitchen + 410} y={690} t={now > T12.shoulders ? "SHOULDERS BACK" : ""} size={30} c="#2f8f4e" />
        {/* ---------------- WHY */}
        <PosCard x={RIS.why - 370} title="1 · NO HAMMOCK" verdict="NEUTRAL DECOMPRESSION" p={pop(now, T12.partOf + 0.8)} v={ease(now, T12.partOf + 1.2, T12.partOf + 1.6)}>
          <rect x={RIS.why - 600} y={560} width={460} height={18} rx={6} fill="#c49d72" stroke="#1f1a17" strokeWidth={2.4} />
          <CapsuleBody x={RIS.why - 380} y={560} s={0.55} pts={bodyPts()} spine={1} c="#9fb4f0" />
        </PosCard>
        <PosCard x={RIS.why + 370} title="2 · PROPRIOCEPTION" verdict={now > T12.aligned ? "CALIBRATES 'ALIGNED'" : "HONEST DATA ALL NIGHT"} p={pop(now, T12.proprio)} v={ease(now, T12.honest, T12.honest + 0.3)}>
          <rect x={RIS.why + 140} y={560} width={460} height={18} rx={6} fill="#c49d72" stroke="#1f1a17" strokeWidth={2.4} />
          <CapsuleBody x={RIS.why + 360} y={560} s={0.55} pts={bodyPts()} c="#9fb4f0" />
          {now > T12.millions &&
            Array.from({ length: 9 }, (_, i) => (
              <circle key={i} cx={RIS.why + 230 + i * 26} cy={530 + (i % 2) * 8} r={6} fill={Math.sin(now * 6 + i) > 0 ? "#ffd23f" : "#f28c28"} stroke="#1f1a17" strokeWidth={1.4} opacity={ease(now, T12.millions, T12.millions + 0.4)} />
            ))}
          <T x={RIS.why + 370} y={400} t={now > T12.gps ? "YOUR INTERNAL GPS" : ""} size={28} c={PAL.blue} />
        </PosCard>
        {/* ---------------- HEIGHTS */}
        <T x={RIS.heights} y={220} t={now > T12.modern ? "YEARS WITHOUT THE FLOOR" : now > T12.think ? "HOW YOU GET IN + OUT OF BED" : "THE BIGGEST UPGRADE"} size={42} c={PAL.navy} o={ease(now, T12.biggest + 0.6, T12.biggest + 1.0)} />
        <g opacity={ph0}>
          <Timer x={RIS.heights - 320} y={460} p={pop(now, T12.biggest + 0.8)} t={now > T12.tenBefore ? "10 S BEFORE" : ""} hand={0.17 * ease(now, T12.tenBefore, T12.tenBefore + 1.5)} />
          <Timer x={RIS.heights + 320} y={460} p={pop(now, T12.biggest + 1.0)} t={now > T12.tenAfter ? "10 S AFTER" : ""} hand={0.17 * ease(now, T12.tenAfter, T12.tenAfter + 1.5)} />
          <T x={RIS.heights - 320} y={700} t={now > T12.tenBefore ? "EYES CLOSING" : ""} size={28} c={PAL.blue} />
          <T x={RIS.heights + 320} y={700} t={now > T12.tenAfter ? "EYES OPENING" : ""} size={28} c="#e0601f" />
        </g>
        <g opacity={ph1}>
          <Ruler x={RIS.heights - 800} floor={FLOOR_Y} pxPerIn={IN} marks={[18, 24, 30]} p={ease(now, T12.inches, T12.inches + 0.4)} />
          <g stroke="#1f1a17" strokeWidth={2.6}>
            <rect x={BED.x - BED.w / 2} y={BED.top} width={BED.w} height={60} rx={20} fill="#f7f0ff" />
            <rect x={BED.x - BED.w / 2} y={BED.top + 60} width={BED.w} height={FLOOR_Y - BED.top - 90} rx={8} fill="#b07c5a" />
          </g>
          <PoseFig x={BED.x + 40 + 360 * ease(now, T12.knees, T12.knees + 0.8)} y={FLOOR_Y} pose={bedPose} s={S} />
          <T x={BED.x} y={300} t={now > T12.knees ? "KNEES BARELY PAST 90°" : now > T12.pivot ? "PIVOT · FLOP SIDEWAYS" : now > T12.waist ? "WAIST HEIGHT" : ""} size={30} c="#c2560f" />
          {s43 && now > T12.edge && <MaskedClip now={now} at={T12.edge} src={s43} p={box(now, T12.edge, T12.chair - 0.3)} shape={{ kind: "rect", x: RIS.heights + 380, y: 420, w: 480, h: 270, rx: 12 }} rim={PAL.paper} />}
          {[
            { t: T12.chair, x: RIS.heights + 210, s: "KITCHEN CHAIR · 18 IN", el: <Chair x={RIS.heights + 210} feet={FLOOR_Y} /> },
            { t: T12.car, x: RIS.heights + 410, s: "CAR SEAT", el: <CarSeat x={RIS.heights + 410} floor={FLOOR_Y} /> },
            { t: T12.car + 0.5, x: RIS.heights + 590, s: "OFFICE CHAIR", el: <Chair x={RIS.heights + 590} feet={FLOOR_Y} c="#3a3f55" /> },
            { t: T12.sofa, x: RIS.heights + 770, s: "SOFA", el: <Sofa x={RIS.heights + 770} floor={FLOOR_Y} /> },
          ].map((f, i) => (
            <g key={f.s} opacity={ease(now, f.t, f.t + 0.3)}>
              {f.el}
              <T x={f.x} y={430 - (i % 2) * 50} t={f.s} size={28} c={PAL.navy} />
            </g>
          ))}
        </g>
        <g opacity={ph2}>
          <T x={RIS.heights} y={340} t={now > T12.sixYears ? "6 MONTHS — OR 6 YEARS" : now > T12.sixMonths ? "6 MONTHS" : ""} size={60} c="#e0601f" />
          <PoseFig x={RIS.heights - 40} y={FLOOR_Y} pose={POSES.kneel} s={0.9} />
          <NoSign x={RIS.heights} y={FLOOR_Y - 170} r={150} p={pop(now, T12.toFloor)} />
          <T x={RIS.heights} y={430} t={now > T12.toFloor ? "WITHOUT GETTING DOWN TO THE FLOOR" : ""} size={30} c={PAL.navy} />
        </g>
        {/* ---------------- RISE */}
        <T x={RIS.rise} y={220} t={now > T12.ankles ? "EVERY MORNING: UP FROM ZERO" : now > T12.descend ? "EVERY NIGHT: DOWN TO THE GROUND" : "ABOLISH THE BED"} size={42} c={PAL.navy} o={ease(now, T12.abolish + 0.6, T12.abolish + 1.0)} />
        <rect x={RIS.rise - 560} y={FLOOR_Y - 14} width={620} height={14} rx={6} fill="#7fc8b6" stroke="#1f1a17" strokeWidth={2.4} />
        <PoseFig x={RIS.rise - 260} y={FLOOR_Y - 14} pose={now < T12.ankles ? lerpPose(STAND, POSES.lie, ease(now, T12.descend, T12.descend + 1.2)) : risePose} s={1.15} />
        {[
          { t: T12.ankles, s: "ANKLES FOLD", y: 330 },
          { t: T12.flex, s: "KNEES PAST 90°", y: 390 },
          { t: T12.hips, s: "HIPS OPEN", y: 450 },
          { t: T12.core, s: "CORE FIRES", y: 510 },
          { t: T12.drive, s: "FULL BODY WEIGHT UP", y: 570 },
        ].map((r) => (
          <T key={r.s} x={RIS.rise + 160} y={r.y} t={r.s} size={30} c="#2f8f4e" anchor="start" o={ease(now, r.t, r.t + 0.3)} />
        ))}
        {s44 && now > T12.zero - 0.2 && <MaskedClip now={now} at={T12.zero - 0.2} src={s44} p={pop(now, T12.zero - 0.2)} shape={{ kind: "rect", x: RIS.rise + 380, y: 700, w: 300, h: 169, rx: 12 }} rim={PAL.paper} />}
        {hostO > 0.01 && (
          <g opacity={hostO}>
            <HostLive now={now} x={RIS.why - 790} y={FEET} scale={HOST_S} pose="free" rightArm={112} pointer="point" />
          </g>
        )}
      </RiseWorld>
    </SafeShot>
  );
};
export const RiseScene: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <RiseBody now={now} />
    <Pill x={960} y={96} t="WEEK 6 · WAITING FOR COFFEE" p={box(now, T12.week6, T12.hinge)} fill="#fff1d6" />
    <Pill x={960} y={96} t="NOT WHILE YOU SLEEP" p={box(now, T12.biggest + 1.0, T12.tenBefore)} fill="#eaf2ff" />
    <Pill x={960} y={1000} t="24–30 IN: WAIST HEIGHT" p={box(now, T12.inches, T12.edge)} fill="#fff1d6" />
    <Pill x={960} y={1000} t="BACK ONTO A 28-IN BED" p={box(now, T12.bed28, T12.modern)} fill="#fff1d6" />
    <Stamp now={now} at={T12.zero + 0.3} x={960} y={960} t="UP FROM ZERO" size={50} rot={-4} c="#2a9d8f" />
  </>
);

// ================================================================== scenes
export const ACT12_SCENES = [
  crossScene("B12-ClockDive", D_CLOCK.from, D_CLOCK.to, {
    outer: MendScene,
    inner: RiseScene,
    portal: gateCircle(MEND_KEYS, D_CLOCK.from, MEND_W, WALLCLOCK11.x, WALLCLOCK11.y, WALLCLOCK11.r),
    rim: "#ffd23f",
    flash: "#ffffff",
    innerBg: "#fff3df",
    lines: true,
  }),
  mkScene("B12-Rise", D_CLOCK.to, ACT12_END, RiseScene),
];

export const ACT12_SFX: SfxCue[] = [
  cue(D_CLOCK.from + 0.05, "whoosh"),
  cue(T12.coffee, "drip"),
  cue(T12.hinge, "clank", 0.5),
  cue(T12.hinge + 0.5, "click"),
  cue(T12.shoulders, "sparkle-twinkle"),
  cue(T12.chin, "pop-small"),
  cue(T12.partOf + 0.3, "whoosh-soft"),
  cue(T12.proprio, "pop"),
  cue(T12.gps, "ding"),
  cue(T12.millions, "pop-small"),
  cue(T12.honest, "pop-small"),
  cue(T12.biggest + 0.3, "whoosh-soft"),
  cue(T12.tenBefore, "clock-tick"),
  cue(T12.tenAfter, "clock-tick"),
  cue(T12.inches, "swipe"),
  cue(T12.edge, "pop-small"),
  cue(T12.pivot, "boing"),
  cue(T12.knees, "pop-small"),
  cue(T12.chair, "pop-small"),
  cue(T12.car, "pop-small"),
  cue(T12.sofa, "pop-small"),
  cue(T12.bed28, "pop"),
  cue(T12.sixYears, "ding"),
  cue(T12.toFloor, "click"),
  cue(T12.abolish + 0.3, "whoosh-soft"),
  cue(T12.descend, "swipe"),
  cue(T12.ankles, "pop-small"),
  cue(T12.flex, "pop-small"),
  cue(T12.hips, "pop-small"),
  cue(T12.core, "pop-small"),
  cue(T12.drive, "whoosh-soft"),
  cue(T12.zero + 0.3, "slam", 0.35),
];
