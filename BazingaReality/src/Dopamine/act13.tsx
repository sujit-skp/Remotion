// Story 17.1 · ACT 13 = PART 13, the last ("First: Protect the first sixty minutes of your morning." → the end + 2 s fade).
// Claude, 2026-12-21. Part 12 ends in the Day 31 living room (act12 `Day31`, the board says 3 RULES). Then:
//  A  LIVING ROOM → DIVE into the 3 RULES card →
//  B  RULE 1 — BEDROOM, 7:05 AM (morning look): no feed first thing (cloud ✗); a little seesaw card: a 7:05 spike tips it
//     down before his feet touch the floor; Flow s41 framed → DIVE through the window →
//  C  RULE 2 + RULE 3 — THE PARK (act11 set): lunch without a video (card), Ethan walks a dog, no phone (Flow s42 on the
//     notice board); one thing at a time; RULE 3: the hard thing first (a jog) → then genuine rest on the bench; rest ≠ a
//     slot machine → DIVE into Ethan's head →
//  D  THE ENDING — inside his brain: the seesaw level, no gremlins; NOT BROKEN · NOT DESTROYED; pushed too hard one way
//     for too long (a tip and back); 30 DAYS · QUIET · EFFORT · FRICTION; the fog lifts (Flow s43 + clip); host waves.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT12_END, Day31 } from "./act12";
import { FRAME6 } from "./act6";
import { PARK, ParkBack } from "./act11";
import { Pill, Screen } from "./lib/actui";
import { Stamp, cue } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, INK, O, PAL, Phone } from "./lib/cast";
import { Cloud, DayChip, Sparkle, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { BED, BedroomBack, Blanket, ETHAN_BED_Y, FEET } from "./lib/sets1";
import { LIV } from "./lib/sets5";
import { Drops, SAW, Seesaw, SeesawBack, beamAt } from "./lib/sets6";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot, walk } from "./lib/view";
import { WORDS, at } from "./lib/words";

const a0 = ACT12_END;
export const T13 = {
  first: at("First: Protect the first sixty minutes", a0),
  never: at("Never let a variable ratio feed", a0),
  spike: at("If you spike your dopamine in bed", a0),
  sevenOh5: at("seven oh five", a0),
  tilted: at("you have already tilted your seesaw downward", a0),
  feet: at("before your feet even hit the floor", a0),
  second: at("Second: Never stack cheap dopamine", a0),
  lunch: at("Eat your lunch without watching a video", a0),
  dog: at("Walk the dog without scrolling", a0),
  oneThing: at("one thing at a time", a0),
  sensitive: at("your baseline stays sensitive", a0),
  third: at("Third: Put effort before reward", a0),
  hardFirst: at("Let the hard thing come first", a0),
  rest: at("let rest be genuine rest", a0),
  disguised: at("not disguised slot machine stimulation", a0),
  notBroken: at("Your brain is not broken", a0),
  attention: at("Your attention span is not permanently destroyed", a0),
  pushed: at("Your seesaw has simply been pushed too hard", a0),
  give: at("Give it thirty honest days", a0),
  quiet: at("of quiet, effort, and friction", a0),
  stunned: at("you will be stunned", a0),
  fog: at("how fast the fog lifts", a0),
  ordinary: at("how good ordinary life feels", a0),
  again: at("finally feel it again", a0),
};
const LAST_WORD_END = WORDS[WORDS.length - 1].end;
/** The film's end: 2.6 s after the last word (the last 2 s fade to black, picture + audio). */
export const ACT13_END = LAST_WORD_END + 2.6;

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const ST: readonly CamKey[] = [[0, 1, 960, 540]];

// ------------------------------------------------------------------ travels
const DA = { from: T13.first - 0.05, to: T13.first + 0.85 }; // into the 3 RULES card (living-room board)
const DB = { from: T13.second - 0.45, to: T13.second + 0.5 }; // through the bedroom window
const DC = { from: T13.notBroken - 0.5, to: T13.notBroken + 0.4 }; // into Ethan's head on the bench

// ================================================================== B · RULE 1, BEDROOM 7:05
const SAWCARD = { x: 1000, y: 150, w: 300, h: 169 } as const;
const MiniTip: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const spike = ease(now, T13.spike + 0.3, T13.spike + 0.9);
  const tip = ease(now, T13.tilted, T13.tilted + 0.8);
  const tilt = lerp(lerp(0, -10, spike), 14, tip);
  const pl = beamAt(-SAW.seat, tilt, 40);
  return (
    <L kind="overlay">
      <g transform={`translate(${SAWCARD.x} ${SAWCARD.y}) scale(${Math.min(1.04, p)}) translate(${-SAWCARD.x} ${-SAWCARD.y})`} opacity={clamp01(p * 1.6)}>
        <rect x={SAWCARD.x - SAWCARD.w / 2 - 12} y={SAWCARD.y - SAWCARD.h / 2 - 12} width={SAWCARD.w + 24} height={SAWCARD.h + 24} rx={14} fill="#ffffff" stroke={INK} strokeWidth={2.6} />
        <svg x={SAWCARD.x - SAWCARD.w / 2} y={SAWCARD.y - SAWCARD.h / 2} width={SAWCARD.w} height={SAWCARD.h} viewBox="260 300 1360 765" preserveAspectRatio="xMidYMid slice" overflow="hidden">
          <rect x={0} y={0} width={1920} height={1080} fill="#bfe6ff" />
          <path d={`M -100 ${FEET - 40} Q 200 600 600 640 Q 900 560 1200 630 Q 1600 600 2020 ${FEET - 60} L 2020 1200 L -100 1200 Z`} fill="#f7b8cc" stroke={INK} strokeWidth={4} />
          <Seesaw tilt={tilt} labels={1} plDrop={Math.max(0, tilt - 6) * 5} />
          {now > T13.spike + 0.1 && now < T13.spike + 1.4 && <Drops x={pl.x} y={pl.y} p={(now - T13.spike - 0.1) / 1.3} />}
        </svg>
        <T x={SAWCARD.x} y={SAWCARD.y - SAWCARD.h / 2 + 34} t="7:05 SPIKE" size={28} c={PAL.coral} o={ease(now, T13.sevenOh5, T13.sevenOh5 + 0.3)} />
      </g>
    </L>
  );
};
const HEADB = { x: BED.ex, y: ETHAN_BED_Y + BED.s * (-270 + 42) } as const;
const Rule1: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <SafeShot now={now} keys={ST} worldW={1920} shot="rd-rule1">
      <BedroomBack clock="7:05" morning />
      <FlowPic n={41} now={now} at={DA.to} shape={{ kind: "rect", x: BED.frame.x, y: BED.frame.y, w: BED.frame.w, h: BED.frame.h, rx: 12 }} p={box(now, DA.to - 0.3)} />
      <Ethan x={BED.ex} y={ETHAN_BED_Y} scale={BED.s} sitting facing={1} expression={now > T13.tilted ? "worried" : "happy"} rightArm={-30} leftArm={20} />
      <Blanket />
      <Cloud x={990} y={185} w={330} h={200} p={box(now, T13.never, T13.spike - 0.2)} from={{ x: HEADB.x + 60, y: HEADB.y - 90 }}>
        <Phone x={930} y={180} s={1.5} glow={1} />
        <T x={1045} y={190} t="FEED" size={40} c={PAL.navy} />
        <Mark x={1100} y={110} kind="cross" r={24} />
      </Cloud>
      <MiniTip now={now} p={box(now, T13.spike, DB.from - 0.2)} />
    </SafeShot>
    <Screen>
      <DayChip t="RULE 1 · 7:05 AM" p={box(now, DA.to - 0.1)} />
      <Pill x={960} y={1005} t="PROTECT THE FIRST 60 MINUTES" p={box(now, DA.to, T13.never - 0.1)} size={42} fill="#fff2a8" />
      <Pill x={960} y={1005} t="NO FEED FIRST THING" p={box(now, T13.never, T13.spike - 0.1)} size={42} />
      <Pill x={960} y={1005} t="TILTED BEFORE YOUR FEET HIT THE FLOOR" p={box(now, T13.tilted, DB.from)} size={36} />
    </Screen>
  </>
);

// ================================================================== C · RULES 2 + 3, THE PARK
const Dog: React.FC<{ readonly x: number; readonly y: number; readonly ph: number }> = ({ x, y, ph }) => {
  const leg = Math.sin(ph) * 10;
  return (
    <g transform={`translate(${x} ${y})`} {...O} strokeWidth={2.4}>
      <path d={`M -40 -40 L ${-40 + leg} 0 M -20 -40 L ${-20 - leg} 0 M 30 -40 L ${30 + leg} 0 M 46 -40 L ${46 - leg} 0`} strokeWidth={8} stroke="#8a5a3c" />
      <ellipse cx={0} cy={-56} rx={62} ry={30} fill="#c98b5c" />
      <path d="M -58 -66 Q -84 -86 -80 -60" fill="none" strokeWidth={7} stroke="#8a5a3c" />
      <circle cx={70} cy={-82} r={28} fill="#c98b5c" />
      <path d="M 60 -104 Q 50 -124 72 -116 Z" fill="#8a5a3c" />
      <circle cx={80} cy={-88} r={4} fill={INK} />
      <circle cx={98} cy={-76} r={6} fill={INK} />
    </g>
  );
};
const Lunch: React.FC<{ readonly p: number }> = ({ p }) =>
  p <= 0.01 ? null : (
    <L kind="overlay">
      <g transform={`translate(900 250) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.6}>
        <rect x={-200} y={-120} width={400} height={240} rx={24} fill="#fffaf0" />
        <path d="M -150 20 L -40 -40 L 70 20 Z" fill="#f2a541" />
        <rect x={-150} y={20} width={220} height={30} rx={8} fill="#5bc06b" />
        <rect x={-150} y={50} width={220} height={20} rx={6} fill="#f2a541" />
        <rect x={100} y={-40} width={80} height={56} rx={12} fill="#ff3b5c" />
        <path d="M 128 -24 L 152 -12 L 128 0 Z" fill="#ffffff" />
        <Mark x={170} y={-60} kind="cross" r={22} />
        <T x={0} y={104} t="LUNCH, NO VIDEO" size={28} c={PAL.navy} />
      </g>
    </L>
  );
const Rule23: React.FC<{ readonly now: number }> = ({ now }) => {
  const w = walk(now, T13.dog - 0.2, T13.third, 470, 1000);
  const jog = walk(now, T13.hardFirst, T13.rest - 0.3, 1000, PARK.bench.x + 140);
  const resting = now > T13.rest - 0.3;
  const x = now < T13.third ? w.x : jog.x;
  const s42 = box(now, DB.to - 0.3);
  return (
    <>
      <SafeShot now={now} keys={ST} worldW={1920} shot="rd-rule23">
        <ParkBack />
        <FlowPic n={42} now={now} at={DB.to} shape={{ kind: "rect", x: PARK.board.x, y: PARK.board.y, w: PARK.board.w, h: PARK.board.h, rx: 8 }} p={s42} />
        <Lunch p={box(now, T13.lunch, T13.dog - 0.2)} />
        {resting ? (
          <Ethan x={PARK.bench.x} y={FEET} scale={CAST_S} facing={1} sitting expression="blissful" />
        ) : (
          <Ethan x={x} y={FEET} scale={CAST_S} facing={now < T13.third ? 1 : -1} walkPhase={now < T13.third ? w.walkPhase : jog.walkPhase !== undefined ? jog.walkPhase * 1.6 : undefined} expression={now > T13.hardFirst ? "grin" : "happy"} sweat={now > T13.hardFirst ? 1 : 0} />
        )}
        {now > T13.dog - 0.2 && now < T13.third && <Dog x={x + 230} y={FEET} ph={(now - T13.dog) * 9} />}
        {now > T13.dog - 0.2 && now < T13.third && <path d={`M ${x + 40} ${FEET - 230} Q ${x + 140} ${FEET - 160} ${x + 290} ${FEET - 88}`} fill="none" stroke="#e63946" strokeWidth={4} />}
        {/* rule 3: effort → rest, and rest is not a slot machine */}
        {now > T13.third && (
          <L kind="overlay">
            <g opacity={box(now, T13.third + 0.1)} transform="translate(290 300)" {...O} strokeWidth={2.6}>
              <rect x={-240} y={-130} width={480} height={260} rx={24} fill="#fffaf0" />
              <T x={0} y={-74} t="1. THE HARD THING" size={36} c={PAL.navy} />
              <path d="M 0 -56 L 0 -22 M -12 -34 L 0 -20 L 12 -34" fill="none" strokeWidth={6} />
              <T x={0} y={14} t="2. REST" size={40} c={PAL.teal} o={ease(now, T13.rest, T13.rest + 0.3)} />
              <g opacity={ease(now, T13.disguised, T13.disguised + 0.3)}>
                <Mark x={-190} y={78} kind="cross" r={22} />
                <T x={20} y={90} t="NOT A SLOT MACHINE" size={30} c={PAL.bad} />
              </g>
            </g>
          </L>
        )}
      </SafeShot>
      <Screen>
        <DayChip t={now < T13.third ? "RULE 2" : "RULE 3"} p={box(now, DB.to - 0.1)} />
        <Pill x={960} y={1005} t="NEVER STACK CHEAP DOPAMINE ON REAL LIFE" p={box(now, DB.to, T13.lunch - 0.1)} size={36} fill="#fff2a8" />
        <Pill x={960} y={1005} t="WALK THE DOG · NO SCROLLING" p={box(now, T13.dog, T13.oneThing - 0.1)} size={40} />
        <Pill x={960} y={1005} t="ONE THING AT A TIME" p={box(now, T13.oneThing, T13.third - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1005} t="EFFORT BEFORE REWARD" p={box(now, T13.third, T13.rest - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1005} t="GENUINE REST" p={box(now, T13.rest, DC.from)} size={42} />
      </Screen>
    </>
  );
};

// ================================================================== D · THE ENDING
const ENDING_TILT: readonly (readonly [number, number])[] = [
  [T13.pushed + 0.6, 0],
  [T13.pushed + 1.4, -16],
  [T13.give - 0.4, -16],
  [T13.give + 1.2, 0],
];
const tiltEnd = (now: number) => {
  if (now < ENDING_TILT[0][0]) return 0;
  for (let i = 0; i < ENDING_TILT.length - 1; i++) {
    const [ta, va] = ENDING_TILT[i];
    const [tb, vb] = ENDING_TILT[i + 1];
    if (now < tb) return now < ta ? va : lerp(va, vb, ease(now, ta, tb));
  }
  return 0;
};
const Ending: React.FC<{ readonly now: number }> = ({ now }) => {
  const tilt = tiltEnd(now);
  const fog = 0.62 * (1 - ease(now, T13.fog, T13.fog + 2.2));
  const s43 = box(now, DC.to - 0.3);
  const chips = [
    { t: "30 DAYS", at: T13.give },
    { t: "QUIET", at: T13.quiet },
    { t: "EFFORT", at: T13.quiet + 0.5 },
    { t: "FRICTION", at: T13.quiet + 1.0 },
  ];
  return (
    <>
      <SafeShot now={now} keys={ST} worldW={1920} shot="rd-ending">
        <SeesawBack sign={ease(now, T13.ordinary, T13.ordinary + 0.5)} />
        <FlowPic n={43} now={now} at={T13.stunned - 0.4} shape={FRAME6} p={s43} />
        <Seesaw tilt={tilt} labels={1} />
        {chips.map((c, i) => (
          <Pill key={c.t} x={330 + (i % 2) * 260} y={330 + Math.floor(i / 2) * 110} t={c.t} p={box(now, c.at)} size={40} fill={i === 0 ? "#fff2a8" : PAL.paper} />
        ))}
        {/* the fog over everything, lifting */}
        {fog > 0.01 && (
          <L kind="overlay">
            <g opacity={fog}>
              <rect x={-100} y={-100} width={2120} height={1300} fill="#d9dde6" stroke="none" />
              {Array.from({ length: 9 }, (_, i) => (
                <circle key={i} cx={(i * 260 + now * 30) % 2200 - 140} cy={300 + (i % 3) * 220} r={170} fill="#eef0f4" stroke="none" />
              ))}
            </g>
          </L>
        )}
        {now > T13.fog + 1.2 &&
          [0, 1, 2, 3, 4].map((k) => <Sparkle key={k} x={[600, 900, 1200, 760, 1060][k]} y={[230, 180, 240, 520, 520][k]} r={26} p={pop(now, T13.fog + 1.2 + k * 0.15)} c="#ffd23f" />)}
        <HostLive now={now} x={1760} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={now > T13.ordinary ? 150 + 20 * Math.sin(now * 6) : 112} leftArm={22} pointer="point" mood="happy" opacity={ease(now, DC.to, DC.to + 0.4)} />
        <Stamp now={now} at={T13.notBroken + 0.4} x={700} y={190} t="NOT BROKEN" out={T13.pushed - 0.2} size={56} c={PAL.teal} />
        <Stamp now={now} at={T13.attention + 0.6} x={1140} y={190} t="NOT DESTROYED" out={T13.pushed - 0.2} size={56} c={PAL.teal} rot={6} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1005} t="PUSHED TOO HARD, FOR TOO LONG" p={box(now, T13.pushed, T13.give - 0.1)} size={40} />
        <Pill x={960} y={1005} t="THE FOG LIFTS" p={box(now, T13.fog, T13.ordinary - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1005} t="ORDINARY LIFE FEELS GOOD AGAIN" p={box(now, T13.ordinary, 1e9)} size={40} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const rulesPortal = gateRect(ST, DA.from, 1920, LIV.board.x + LIV.board.w / 2 - 200, LIV.board.y + 410 - 46, 400, 92, 20);
const windowPortal = gateRect(ST, DB.from, 1920, BED.win.x, BED.win.y, BED.win.w, BED.win.h, 10);
const headPortal = gateCircle(ST, DC.from, 1920, PARK.bench.x, FEET + CAST_S * (-270 + 42), 100);

export const ACT13_SCENES = [
  mkScene("rd-day31b", a0, DA.from, Day31),
  crossScene("rd-dive-rules", DA.from, DA.to, { outer: Day31, inner: Rule1, portal: rulesPortal, innerBg: "#ffe0b8" }),
  mkScene("rd-rule1", DA.to, DB.from, Rule1),
  crossScene("rd-dive-window", DB.from, DB.to, { outer: Rule1, inner: Rule23, portal: windowPortal, innerBg: "#a8dcff" }),
  mkScene("rd-rule23", DB.to, DC.from, Rule23),
  crossScene("rd-dive-head13", DC.from, DC.to, { outer: Rule23, inner: Ending, portal: headPortal, innerBg: "#8ecdf5" }),
  mkScene("rd-ending", DC.to, ACT13_END, Ending),
];

export const ACT13_SFX: SfxCue[] = [
  cue(DA.from + 0.05, "whoosh"),
  cue(T13.never, "pop"),
  cue(T13.spike + 0.3, "drip", 0.6),
  cue(T13.sevenOh5, "clock-tick", 0.6),
  cue(T13.tilted + 0.3, "clank", 0.4),
  cue(DB.from + 0.05, "whoosh"),
  cue(T13.lunch, "pop"),
  cue(T13.dog, "footsteps", 0.4),
  cue(T13.oneThing, "ding", 0.4),
  cue(T13.third, "pop"),
  cue(T13.rest, "whoosh-soft"),
  cue(T13.disguised, "marker"),
  cue(DC.from + 0.05, "whoosh"),
  cue(T13.notBroken + 0.4, "pop"),
  cue(T13.attention + 0.6, "pop"),
  cue(T13.pushed + 0.7, "squeak", 0.4),
  cue(T13.give + 0.6, "click"),
  cue(T13.quiet, "pop-small"),
  cue(T13.fog, "heavenly-shimmer", 0.35),
  cue(T13.ordinary, "sparkle-twinkle", 0.4),
];
