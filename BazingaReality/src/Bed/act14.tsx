// Story 16 · ACT 14 = PART 14 ("Browse extreme floor-sleeping forums…" → "…stubborn shoulder impingement.") — Claude, 2026-12-02.
//  (continues Part 13's warning sign) DIVE into it → CLINIC world: FORUMS (the extreme: bare hardwood, cold concrete + a
//  sheet, Flow s48; "clinical science tells a sharper story") · hop → TRIAL (2003 · The Lancet; name card Francisco Kovacs,
//  no free photo; 313 adults, chronic nonspecific low back pain; randomized · double-blind · multicenter; the folk wisdom:
//  hardest surface + a board under the mattress) · hop → SCALE (Flow s49; firmness 1 rock-hard … 10 marshmallow: 2.3 firm vs
//  5.6 medium-firm; neither patients nor doctors knew; 90 days: medium-firm better for pain in bed, pain on rising, daytime
//  disability) · hop → SPINE (not a straight dowel: the double S-curve, Flow s50; side-lying on zero-give wood: shoulder + hip
//  pinpoint pressure, the waist dangles, the spine kinks; 6–12 months: trochanteric bursitis, pinched nerves, shoulder
//  impingement). Part 15 continues on the SPINE station (the bare board = its gateway).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT13_END, SRT_KEYS, SRT_W, SrtScene, WARN13 } from "./act13";
import { Pill } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { HOST_S, PAL } from "./lib/cast";
import { FLOW } from "./lib/flow";
import { HostLive } from "./lib/host";
import { ease } from "./lib/kit";
import { FEET } from "./lib/places";
import { mkScene } from "./lib/scene";
import { POSES, PoseFig } from "./lib/sets10";
import { Beat, Beats, Concrete, HScale, SideOnBoard, SpineS, Station, StationWorld, hopKeys, sx, worldW } from "./lib/sets13";
import { crossScene, gateCircle } from "./lib/travel";
import { SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT13_END;
export const T14 = {
  browse: at("Browse extreme floor sleeping forums", a0),
  hardwood: at("bare hardwood", a0),
  concrete: at("cold concrete with nothing but a sheet", a0),
  clinical: at("Clinical science tells a sharper story", a0),
  y2003: at("In 2003", a0),
  spanish: at("Spanish physician Francisco Kovacs", a0),
  lancet: at("in The Lancet", a0),
  randomized: at("a randomized", a0),
  blind: at("double blind", a0),
  multi: at("multicenter trial", a0),
  adults: at("313 adults", a0),
  decades: at("For decades doctors gave", a0),
  folk: at("one piece of folk wisdom", a0),
  board: at("even slip a board under your mattress", a0),
  tested: at("Kovacs tested whether rock hard", a0),
  half: at("Half the patients received", a0),
  firm23: at("2 3 on the European scale", a0),
  rock: at("where 1 is rock hard", a0),
  soft10: at("10 is marshmallow soft", a0),
  medium: at("received medium firm mattresses scoring", a0),
  s56: at("scoring 5 6", a0),
  neither: at("Neither patients nor evaluating doctors", a0),
  ninety: at("Ninety days later", a0),
  collapsed: at("myth collapsed", a0),
  greater: at("significantly greater improvements", a0),
  lose: at("Why did rock hard lose", a0),
  dowel: at("straight wooden dowel", a0),
  side: at("From the side a healthy spine", a0),
  scurve: at("double S curve", a0),
  neck: at("inward at the neck", a0),
  sleepOn: at("Sleep directly on zero give wood", a0),
  broad: at("especially with broad shoulders", a0),
  cannot: at("cannot accommodate those curves", a0),
  pinpoint: at("brutal pinpoint pressure", a0),
  dangles: at("your waist dangles in midair", a0),
  kinking: at("kinking your lower spine sideways", a0),
  months: at("Over six to twelve months", a0),
  bursitis: at("trochanteric bursitis", a0),
  pinched: at("pinched nerves", a0),
  impinge: at("stubborn shoulder impingement", a0),
};
export const ACT14_END = mid("stubborn shoulder impingement", "That is why across cultures", a0);

const ST: readonly Station[] = [
  { id: "forums14", fill: "#f7f3ee", neon: "#ff5d5d" },
  { id: "trial14", fill: "#fff8ee", neon: "#ff9d3a" },
  { id: "scale14", fill: "#ffffff", neon: "#4d8dff" },
  { id: "spine14", fill: "#f6fff9", neon: "#9b4dff" },
];
export const CLINIC_W = worldW(ST.length);
const X = [0, 1, 2, 3].map(sx);
const D_WARN = { from: ACT13_END, to: ACT13_END + 1.0 };
export const CLINIC_KEYS = hopKeys(D_WARN.to, ACT14_END, 0, [
  [T14.y2003, 1],
  [T14.half, 2],
  [T14.lose, 3],
]);
/** the bare board on the SPINE station = the gateway into Part 15 */
export const BOARD14 = { x: X[3] + 300, y: 560, w: 760, h: 46 } as const;
const HOST_IN = (now: number, a: number, b: number) => ease(now, a, a + 0.4) * (1 - ease(now, b - 0.4, b));

const BEATS: readonly Beat[] = [
  // FORUMS
  { k: "text", t: D_WARN.to, x: X[0], y: 220, s: "THE INTERNET EXTREME", size: 44, c: "#c0392b" },
  { k: "chip", t: T14.hardwood, x: X[0] - 300, y: 330, s: "BARE HARDWOOD", size: 32, fill: "#fff1d6" },
  { k: "chip", t: T14.concrete, x: X[0] - 300, y: 420, s: "COLD CONCRETE + A SHEET", size: 32, fill: "#eef0f3" },
  { k: "clip", t: T14.browse + 0.6, src: FLOW.s48, x: X[0] + 380, y: 440, w: 480, h: 270 },
  // TRIAL
  { k: "text", t: T14.y2003 + 0.6, x: X[1], y: 220, s: "2003 · THE LANCET", size: 44 },
  { k: "card", t: T14.spanish, x: X[1] - 320, y: 350, w: 620, h: 150, lines: [{ s: "FRANCISCO KOVACS", size: 42 }, { s: "SPANISH PHYSICIAN + TEAM", size: 30, c: "#c2560f" }] },
  { k: "card", t: T14.adults, x: X[1] + 350, y: 350, w: 560, h: 150, fill: "#eaf2ff", lines: [{ s: "313 ADULTS", size: 52, c: PAL.blue }, { s: "CHRONIC LOW BACK PAIN", size: 30 }] },
  { k: "chip", t: T14.randomized, x: X[1] - 440, y: 500, s: "RANDOMIZED", size: 30, fill: "#eaf7ee" },
  { k: "chip", t: T14.blind, x: X[1] - 40, y: 500, s: "DOUBLE-BLIND", size: 30, fill: "#eaf7ee" },
  { k: "chip", t: T14.multi, x: X[1] + 380, y: 500, s: "MULTICENTER", size: 30, fill: "#eaf7ee" },
  {
    k: "card",
    t: T14.folk,
    x: X[1],
    y: 650,
    w: 1120,
    h: 140,
    fill: "#ffe1dc",
    lines: [
      { s: "FOLK WISDOM: SLEEP ON THE HARDEST SURFACE", size: 34, c: "#b23a2a" },
      { s: "+ SLIP A BOARD UNDER YOUR MATTRESS", size: 30 },
    ],
  },
  { k: "text", t: T14.tested, x: X[1], y: 780, s: "DID ROCK-HARD ACTUALLY WIN?", size: 34, c: "#c2560f" },
  // SCALE
  { k: "text", t: T14.half + 0.6, x: X[2], y: 220, s: "FIRM vs MEDIUM-FIRM", size: 44 },
  {
    k: "el",
    t: T14.firm23 - 0.3,
    x: X[2] - 540,
    y: 400,
    el: (now) => (
      <HScale
        w={1080}
        marks={[
          { v: 2.3, t: "2.3 · FIRM", c: "#c0392b", o: ease(now, T14.firm23, T14.firm23 + 0.3) },
          { v: 5.6, t: "5.6 · MEDIUM-FIRM", c: "#1f6fb2", o: ease(now, T14.s56, T14.s56 + 0.3) },
        ]}
      />
    ),
  },
  { k: "clip", t: T14.half + 0.6, out: T14.firm23 - 0.4, src: FLOW.s49, x: X[2], y: 500, w: 560, h: 315 },
  { k: "chip", t: T14.neither, out: T14.ninety, x: X[2], y: 640, s: "NEITHER PATIENTS NOR DOCTORS KNEW", size: 32, fill: "#f3ecff" },
  { k: "text", t: T14.ninety, x: X[2], y: 610, s: "90 DAYS LATER", size: 40, c: "#c2560f" },
  {
    k: "card",
    t: T14.greater,
    x: X[2],
    y: 730,
    w: 1060,
    h: 140,
    fill: "#eaf7ee",
    lines: [
      { s: "MEDIUM-FIRM: GREATER IMPROVEMENT IN", size: 30 },
      { s: "PAIN IN BED · PAIN ON RISING · DAYTIME DISABILITY", size: 32, c: "#1d6b3a" },
    ],
  },
  // SPINE
  { k: "text", t: T14.lose + 0.6, x: X[3], y: 220, s: "WHY DID ROCK-HARD LOSE?", size: 44 },
  { k: "el", t: T14.dowel - 0.2, x: X[3] - 500, y: 500, el: (now) => <SpineS k={ease(now, T14.dowel, T14.scurve + 1.0)} labels={ease(now, T14.neck, T14.neck + 0.4)} /> },
  { k: "text", t: T14.dowel, x: X[3] - 500, y: 800, s: "NOT A STRAIGHT DOWEL", size: 32, c: "#c2560f" },
  { k: "clip", t: T14.side - 0.2, out: T14.sleepOn - 0.3, src: FLOW.s50, x: BOARD14.x, y: 440, w: 480, h: 270 },
  { k: "chip", t: T14.broad, x: BOARD14.x, y: 300, s: "BROAD SHOULDERS · WIDE HIPS · LOW BODY FAT", size: 28, fill: "#fff1d6" },
  { k: "el", t: T14.sleepOn, x: BOARD14.x, y: BOARD14.y, el: (now) => <SideOnBoard w={BOARD14.w} press={ease(now, T14.pinpoint, T14.pinpoint + 0.4)} kink={ease(now, T14.dangles, T14.kinking + 0.6)} now={now} /> },
  { k: "text", t: T14.pinpoint, out: T14.months - 0.2, x: BOARD14.x - 140, y: 660, s: "PINPOINT PRESSURE", size: 30, c: "#e0301e" },
  { k: "text", t: T14.dangles, out: T14.months - 0.2, x: BOARD14.x + 180, y: 660, s: "WAIST DANGLES", size: 30, c: "#1f6fb2" },
  {
    k: "card",
    t: T14.months,
    x: BOARD14.x,
    y: 750,
    w: 780,
    h: 140,
    fill: "#ffe1dc",
    lines: [
      { s: "6–12 MONTHS ON BARE FLOORS", size: 28, c: "#b23a2a" },
      { s: "BURSITIS · PINCHED NERVES · IMPINGEMENT", size: 30 },
    ],
  },
];

export const ClinicBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const hostO = now < T14.y2003 ? HOST_IN(now, D_WARN.to + 0.2, T14.y2003 - 0.2) : now < T14.half ? 0 : now < T14.lose ? HOST_IN(now, T14.half + 1.0, T14.lose - 0.2) : 0;
  const hostX = now < T14.y2003 ? X[0] - 760 : X[2] - 760;
  return (
    <SafeShot now={now} keys={CLINIC_KEYS} worldW={CLINIC_W} shot="bd-clinic14">
      <StationWorld stations={ST} wall="#efeaf2" floor="#d3c9da">
        {/* FORUMS: the bare concrete sleeper */}
        <g opacity={ease(now, T14.concrete, T14.concrete + 0.4)}>
          <g transform={`translate(${X[0] - 180} 760)`}>
            <Concrete w={620} />
          </g>
          <PoseFig x={X[0] - 300} y={710} pose={POSES.lie} s={0.9} />
          <rect x={X[0] - 400} y={680} width={380} height={18} rx={8} fill="#ffffff" stroke="#1f1a17" strokeWidth={2} opacity={0.9} />
        </g>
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
export const ClinicScene: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <ClinicBody now={now} />
    <Pill x={960} y={1000} t="CLINICAL SCIENCE: A SHARPER STORY" p={ease(now, T14.clinical, T14.clinical + 0.3) * (1 - ease(now, T14.y2003 - 0.3, T14.y2003))} size={34} fill="#eaf2ff" />
    <Pill x={960} y={96} t={`"HARDER IS ALWAYS BETTER" — COLLAPSED`} p={ease(now, T14.collapsed, T14.collapsed + 0.3) * (1 - ease(now, T14.lose - 0.3, T14.lose))} size={34} fill="#ffe1dc" />
  </>
);

export const ACT14_SCENES = [
  crossScene("B14-WarnDive", D_WARN.from, D_WARN.to, {
    outer: SrtScene,
    inner: ClinicScene,
    portal: gateCircle(SRT_KEYS, D_WARN.from, SRT_W, WARN13.x, WARN13.y + 20, WARN13.r),
    rim: "#ffd23f",
    flash: "#ffffff",
    innerBg: "#efeaf2",
    lines: true,
  }),
  mkScene("B14-Clinic", D_WARN.to, ACT14_END, ClinicScene),
];

export const ACT14_SFX: SfxCue[] = [
  cue(D_WARN.from + 0.05, "whoosh"),
  cue(T14.hardwood, "click"),
  cue(T14.concrete, "pop"),
  cue(T14.clinical, "ding"),
  cue(T14.y2003 + 0.3, "whoosh-soft"),
  cue(T14.spanish, "pop-small"),
  cue(T14.adults, "pop"),
  cue(T14.randomized, "click"),
  cue(T14.blind, "click"),
  cue(T14.multi, "click"),
  cue(T14.folk, "swipe"),
  cue(T14.tested, "pop-small"),
  cue(T14.half + 0.3, "whoosh-soft"),
  cue(T14.firm23, "pop"),
  cue(T14.s56, "pop"),
  cue(T14.neither, "swipe"),
  cue(T14.ninety, "clock-tick"),
  cue(T14.collapsed, "slam", 0.35),
  cue(T14.greater, "ding"),
  cue(T14.lose + 0.3, "whoosh-soft"),
  cue(T14.scurve, "sparkle-twinkle"),
  cue(T14.sleepOn, "pop-small"),
  cue(T14.pinpoint, "click"),
  cue(T14.dangles, "swipe"),
  cue(T14.months, "pop"),
];
