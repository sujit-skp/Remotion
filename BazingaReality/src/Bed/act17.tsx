// Story 16 · ACT 17 = PART 17 ("The liberating part?…" → "…the deeper every tomorrow begins.") — Claude, 2026-12-02.
//  (continues Part 16's GROUND station) DIVE into the mat → HOME world: SETUP (no dumpster needed; if you test it: skip bare
//  wood ✗, a firm breathable 3–4 in natural mat over tatami or low slats, a thin pillow, Flow s58; stand it upright every
//  morning, Flow s59; 2–3 weeks to recalibrate) · hop → KEEP (keeping your bed: a checklist that ticks itself — medium-firm
//  breathable, pelvis level · flatten the pillow · cool room + light bedding · no screens or worry in bed · every day floor →
//  stand without hands, Flow s60; gravity is still your ally) · hop → TONIGHT (the tall inviting bed; pause one second,
//  Flow s61; "softer, warmer, higher = better?"; cool night air · firm earth · vigilant brainwaves · rising from the floor;
//  THE DEEPER EVERY TOMORROW BEGINS). The film ends here (2 s fade in the last part).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT16_END, MAT16, TRUTH_KEYS, TRUTH_W, TruthScene } from "./act16";
import { Pill } from "./lib/actui";
import { T } from "./lib/common";
import { Stamp, cue } from "./lib/cards";
import { HOST_S, PAL, Theo } from "./lib/cast";
import { FLOW } from "./lib/flow";
import { HostLive } from "./lib/host";
import { Mark, ease } from "./lib/kit";
import { FEET } from "./lib/places";
import { mkScene } from "./lib/scene";
import { POSES, PoseFig } from "./lib/sets10";
import { Beat, Beats, CheckRow, Station, StationWorld, Tatami, hopKeys, sx, worldW } from "./lib/sets13";
import { SoftMattress } from "./lib/sets6";
import { crossScene, gateRect } from "./lib/travel";
import { SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const a0 = ACT16_END;
export const T17 = {
  liberating: at("The liberating part", a0),
  dumpster: at("throw your bed in a dumpster", a0),
  test: at("If you do test abandoning your bed", a0),
  skip: at("skip bare wood", a0),
  gradually: at("Transition gradually onto a firm", a0),
  mat: at("three to four inch natural mat", a0),
  tatami: at("over woven tatami or low slats", a0),
  pillow: at("thin out your pillow", a0),
  upright: at("stand the mat upright every morning", a0),
  weeks: at("two to three weeks to recalibrate", a0),
  keep: at("And even if you decide to keep your bed frame", a0),
  trap: at("beat the comfort trap", a0),
  trade: at("trade sinking foam", a0),
  flatten: at("Flatten your towering pillow", a0),
  cool: at("Keep your room cool", a0),
  ban: at("Ban screens and worry", a0),
  everyDay: at("And every single day", a0),
  down: at("get all the way down onto your floor", a0),
  hands: at("without using your hands", a0),
  ally: at("gravity is still your ally", a0),
  tonight: at("So tonight when you look", a0),
  island: at("inviting island of soft cushions", a0),
  pause: at("pause for one second", a0),
  comfort: at("Comfort feels effortless", a0),
  softer: at("softer warmer and higher off the ground", a0),
  yet: at("Yet beneath your skin", a0),
  air: at("cool night air", a0),
  earth: at("firm earth", a0),
  brain: at("vigilant brainwaves", a0),
  rising: at("the daily strength of rising from the floor", a0),
  closer: at("the closer your nights align", a0),
  deeper: at("the deeper every tomorrow begins", a0),
};
/** the film's end: 2.6 s after the last word, so the 2 s fade to black runs over silence */
export const ACT17_END = endOf("the deeper every tomorrow begins", a0) + 2.6;

const ST: readonly Station[] = [
  { id: "setup17", fill: "#fbf7ea", neon: "#2fbf71" },
  { id: "keep17", fill: "#f4f8ff", neon: "#4d8dff" },
  { id: "tonight17", fill: "#f1eefc", neon: "#9b4dff" },
];
export const HOME_W = worldW(ST.length);
const X = [0, 1, 2].map(sx);
const D_MAT = { from: ACT16_END, to: ACT16_END + 1.0 };
const HOME_KEYS = hopKeys(D_MAT.to, ACT17_END, 0, [
  [T17.keep, 1],
  [T17.tonight, 2],
]);
const HOST_IN = (now: number, a: number, b: number) => ease(now, a, a + 0.4) * (1 - ease(now, b - 0.4, b));
const ROWS: readonly { readonly t: number; readonly s: string }[] = [
  { t: T17.trade, s: "MEDIUM-FIRM + BREATHABLE · PELVIS LEVEL" },
  { t: T17.flatten, s: "FLATTEN THE TOWERING PILLOW" },
  { t: T17.cool, s: "COOL ROOM · LIGHT BEDDING" },
  { t: T17.ban, s: "NO SCREENS OR WORRY IN BED" },
  { t: T17.down, s: "EVERY DAY: FLOOR → STAND, NO HANDS" },
];

const BEATS: readonly Beat[] = [
  // SETUP
  { k: "text", t: D_MAT.to, out: T17.test, x: X[0], y: 220, s: "THE LIBERATING PART", size: 44, c: "#2f8f4e" },
  { k: "chip", t: T17.dumpster, out: T17.test, x: X[0], y: 430, s: "NO DUMPSTER NEEDED", size: 44, fill: "#eaf7ee", c: "#1d6b3a" },
  { k: "text", t: T17.dumpster + 1.2, out: T17.test, x: X[0], y: 580, s: "KEEP NEARLY EVERY BENEFIT", size: 48, c: "#2f8f4e" },
  { k: "text", t: T17.test + 0.35, x: X[0], y: 220, s: "IF YOU TEST IT", size: 44 },
  { k: "chip", t: T17.skip, x: X[0] - 230, y: 330, s: "SKIP BARE WOOD ✗", size: 32, fill: "#ffe1dc" },
  { k: "el", t: T17.mat - 0.2, x: X[0] - 230, y: 720, el: (now) => <Tatami w={600} futon={1.4 * ease(now, T17.mat, T17.mat + 0.6)} /> },
  { k: "el", t: T17.pillow, x: X[0] - 440, y: 660, pop: true, el: () => <rect x={-70} y={-22} width={140} height={24} rx={11} fill="#ffffff" stroke="#1f1a17" strokeWidth={2.6} /> },
  { k: "text", t: T17.mat, x: X[0] - 230, y: 450, s: "FIRM · BREATHABLE · 3–4 IN", size: 32 },
  { k: "text", t: T17.tatami, x: X[0] - 230, y: 510, s: "OVER TATAMI OR LOW SLATS", size: 30, c: "#3a5f4a" },
  { k: "text", t: T17.pillow, x: X[0] - 230, y: 570, s: "+ A THIN PILLOW", size: 30, c: PAL.blue },
  { k: "clip", t: T17.gradually, out: T17.upright - 0.3, src: FLOW.s58, x: X[0] + 380, y: 420, w: 480, h: 270 },
  { k: "clip", t: T17.upright - 0.1, src: FLOW.s59, x: X[0] + 380, y: 420, w: 480, h: 270 },
  { k: "text", t: T17.upright, x: X[0] + 380, y: 670, s: "AIR IT UPRIGHT EVERY MORNING", size: 30, c: "#c2560f" },
  { k: "card", t: T17.weeks, x: X[0] + 380, y: 770, w: 600, h: 90, fill: "#eaf2ff", lines: [{ s: "2–3 WEEKS TO RECALIBRATE", size: 36, c: "#1f6fb2" }] },
  // KEEP
  { k: "text", t: T17.keep + 0.6, out: T17.trap, x: X[1], y: 220, s: "KEEPING YOUR BED?", size: 44 },
  { k: "text", t: T17.trap, x: X[1], y: 220, s: "BEAT THE COMFORT TRAP", size: 44, c: "#c2560f" },
  ...ROWS.map(
    (r, i): Beat => ({ k: "el", t: r.t, x: X[1] - 640, y: 330 + i * 92, el: (now) => <CheckRow s={r.s} done={ease(now, r.t + 0.6, r.t + 0.9)} size={32} /> }),
  ),
  { k: "clip", t: T17.down + 0.3, src: FLOW.s60, x: X[1] + 450, y: 560, w: 440, h: 248 },
  { k: "text", t: T17.ally, x: X[1] + 450, y: 760, s: "GRAVITY IS YOUR ALLY", size: 34, c: "#2f8f4e" },
  // TONIGHT
  { k: "text", t: T17.tonight + 0.6, out: T17.yet, x: X[2], y: 220, s: "TONIGHT", size: 48 },
  { k: "clip", t: T17.pause - 0.2, out: T17.yet, src: FLOW.s61, x: X[2] - 480, y: 400, w: 400, h: 225 },
  { k: "text", t: T17.yet + 0.35, x: X[2], y: 220, s: "AN ANCIENT BODY, BUILT FOR", size: 42 },
  { k: "chip", t: T17.air, x: X[2] + 360, y: 360, s: "COOL NIGHT AIR", size: 36, fill: "#eaf2ff" },
  { k: "chip", t: T17.earth, x: X[2] + 360, y: 470, s: "FIRM EARTH", size: 36, fill: "#f3ecdc" },
  { k: "chip", t: T17.brain, x: X[2] + 360, y: 580, s: "VIGILANT BRAINWAVES", size: 36, fill: "#f3ecff" },
  { k: "chip", t: T17.rising, x: X[2] + 360, y: 690, s: "RISING FROM THE FLOOR", size: 36, fill: "#eaf7ee" },
];

const Zzz: React.FC<{ readonly x: number; readonly y: number; readonly o: number }> = ({ x, y, o }) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => (
      <T key={i} x={x + i * 30} y={y - i * 36} t="Z" size={36 + i * 10} c="#4d6bd6" />
    ))}
  </g>
);
/** the tall, inviting bed on the TONIGHT board */
const TallBed: React.FC = () => (
  <g stroke="#1f1a17" strokeWidth={3}>
    <rect x={0} y={-430} width={60} height={430} rx={14} fill="#8a6a55" />
    <rect x={30} y={-250} width={600} height={140} rx={36} fill="#ffffff" />
    <rect x={30} y={-300} width={600} height={90} rx={40} fill="#f4f1ff" />
    <path d="M 200 -280 Q 200 -320 250 -320 L 610 -320 Q 630 -320 630 -280 L 630 -140 Q 420 -100 200 -140 Z" fill="#4d7fd6" />
    <ellipse cx={120} cy={-320} rx={90} ry={46} fill="#ffffff" />
    <rect x={30} y={-110} width={600} height={50} rx={10} fill="#6b4b39" />
    <rect x={50} y={-60} width={24} height={60} fill="#6b4b39" />
    <rect x={590} y={-60} width={24} height={60} fill="#6b4b39" />
  </g>
);

export const HomeBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const nightO = 1 - ease(now, T17.yet, T17.yet + 0.4);
  const hostO = now < T17.keep ? HOST_IN(now, D_MAT.to + 0.4, T17.keep - 0.2) : 0;
  return (
    <SafeShot now={now} keys={HOME_KEYS} worldW={HOME_W} shot="bd-home17">
      <StationWorld stations={ST} wall="#eceaf6" floor="#cfcbe2">
        {/* TONIGHT: Theo at the tall bed, pausing */}
        <g opacity={ease(now, T17.tonight + 0.4, T17.tonight + 0.8)}>
          <g transform={`translate(${X[2] + 60} 820)`} opacity={1 - ease(now, T17.air - 0.5, T17.air)}>
            <TallBed />
          </g>
          <g opacity={nightO}>
            <Theo x={X[2] - 120} y={820} scale={1.45} expression={now > T17.pause ? "neutral" : "happy"} pj />
          </g>
          {now > T17.yet && (
            <g opacity={ease(now, T17.yet, T17.yet + 0.4)}>
              <rect x={X[2] - 520} y={800} width={520} height={18} rx={6} fill="#7fc8b6" stroke="#1f1a17" strokeWidth={2.4} />
              <Theo x={X[2] - 260} y={804} scale={1.45} expression={now > T17.deeper ? "blissful" : "happy"} pj />
              <g opacity={ease(now, T17.softer + 1.0, T17.softer + 1.4) * (1 - ease(now, T17.air - 0.5, T17.air))}>
                <Mark x={X[2] + 600} y={420} kind="cross" r={46} />
              </g>
            </g>
          )}
        </g>
        {/* KEEP: your bed, made right (medium-firm, a thin pillow) — gives way to the s60 photo */}
        <g opacity={ease(now, T17.keep + 0.6, T17.keep + 1.0) * (1 - ease(now, T17.down, T17.down + 0.4))}>
          <SoftMattress x={X[1] + 420} y={640} w={560} h={110} dip={10} dipX={0} c="#eef6ff" />
          <rect x={X[1] + 170} y={612} width={130} height={26} rx={12} fill="#ffffff" stroke="#1f1a17" strokeWidth={2.6} />
          <PoseFig x={X[1] + 470} y={640} pose={POSES.lie} s={0.75} />
          {now > T17.cool && <Zzz x={X[1] + 300} y={520} o={ease(now, T17.cool, T17.cool + 0.4)} />}
        </g>
        <Beats now={now} beats={BEATS} />
        {hostO > 0.01 && (
          <g opacity={hostO}>
            <HostLive now={now} x={X[0] - 760} y={FEET} scale={HOST_S} pose="free" rightArm={112} pointer="point" />
          </g>
        )}
      </StationWorld>
    </SafeShot>
  );
};
export const HomeScene: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <HomeBody now={now} />
    <Pill x={960} y={1000} t="PAUSE ONE SECOND" p={ease(now, T17.pause, T17.pause + 0.3) * (1 - ease(now, T17.comfort - 0.3, T17.comfort))} fill="#f3ecff" />
    <Pill x={960} y={1000} t="SOFTER · WARMER · HIGHER = BETTER?" p={ease(now, T17.softer, T17.softer + 0.3) * (1 - ease(now, T17.yet - 0.3, T17.yet))} size={36} fill="#ffe1dc" />
    <Stamp now={now} at={T17.deeper} x={960} y={960} t="THE DEEPER EVERY TOMORROW BEGINS" size={44} rot={-3} c="#2a9d8f" />
  </>
);

export const ACT17_SCENES = [
  crossScene("B17-MatDive", D_MAT.from, D_MAT.to, {
    outer: TruthScene,
    inner: HomeScene,
    portal: gateRect(TRUTH_KEYS, D_MAT.from, TRUTH_W, MAT16.x, MAT16.y, MAT16.w, MAT16.h, 12),
    innerBg: "#eceaf6",
  }),
  mkScene("B17-Home", D_MAT.to, ACT17_END, HomeScene),
];

export const ACT17_SFX: SfxCue[] = [
  cue(D_MAT.from + 0.05, "whoosh"),
  cue(T17.liberating, "sparkle-twinkle"),
  cue(T17.dumpster, "pop"),
  cue(T17.skip, "click"),
  cue(T17.mat, "pop-small"),
  cue(T17.pillow, "pop"),
  cue(T17.upright, "swipe"),
  cue(T17.weeks, "ding"),
  cue(T17.keep + 0.3, "whoosh-soft"),
  cue(T17.trade + 0.6, "click"),
  cue(T17.flatten + 0.6, "click"),
  cue(T17.cool + 0.6, "click"),
  cue(T17.ban + 0.6, "click"),
  cue(T17.down + 0.6, "ding"),
  cue(T17.ally, "sparkle-twinkle"),
  cue(T17.tonight + 0.3, "whoosh-soft"),
  cue(T17.pause, "clock-tick"),
  cue(T17.softer, "pop-small"),
  cue(T17.air, "pop"),
  cue(T17.earth, "pop-small"),
  cue(T17.brain, "pop"),
  cue(T17.rising, "ding"),
];
