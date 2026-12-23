// Story 17.2 · ACT 1 = PART 1 ("Right now, without moving…" → "…what color is the ink? Blue.")
// Claude, 2026-12-21. Story 15/17/17.1 pattern: every line its own picture on its words; places change through gateways.
//  A  LAB (one 3840-px world, the camera travels) — STAGE: the brain on a pedestal, the LIE DETECTOR goes wild; MOVIE PLOT
//     ✗; QUIET · CONFIDENT · CONVINCING; the PROOF folder; "I SAW IT!" stamped NEVER HAPPENED → pan right to the LAB:
//     20 MIN; five numbered flasks; NO MEDICAL CLAIMS / HOROSCOPES / RIDDLES struck; Flow s1 (a real university lab);
//     the SCORE board 0/5 → 1–2/5 → 4–5/5 gold → DIVE through the TEST ROOM door →
//  B  ROOM — ETHAN pops in, confident; his pink brain polishes the trophy in a thought cloud; Flow s2 (+ Veo clip);
//     TEST 1 · THE CONFLICT TRAP → DIVE through the TEST 1 door →
//  C  ARCHIVE 1935 — 1935 badge; Flow s3; J. R. STROOP (no free photo exists: plain figure + name tag); the journal;
//     1935 → TODAY: Flow s4 (scanner) + a head with the frontal lobe flickering → DIVE into the journal page →
//  D  BOARD — RED BLUE GREEN YELLOW; DON'T READ / SAY THE INK; RED in red ✓ (Ethan: "red!"); the board flips: the four
//     mismatched words; YOUR TURN; three quiz words, each answer on its word.  (Part 2 continues here.)
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Pill, Screen } from "./lib/actui";
import { Speech } from "./lib/bits";
import { Stamp, cue, mid } from "./lib/cards";
import { Brain, CAST_S, Ethan, HOST_S, INK, NameTag, PAL, Toon } from "./lib/cast";
import { Cloud, DayChip, Sparkle, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import {
  ARC,
  ArchiveBack,
  BOARD,
  BoardBack,
  FEET,
  Flask,
  HeadProfile,
  INKC,
  Journal,
  LAB,
  LAB_FLASK_C,
  LabBack,
  Polygraph,
  ROOM,
  ROOM_DOOR,
  RoomBack,
  Trophy,
} from "./lib/sets1";
import { crossScene, gateRect } from "./lib/travel";
import { EraBadge } from "./lib/ui";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

const ink = (after: number) => endOf("what color is the ink", after);

export const T1 = (() => {
  const q1 = at("Picture the word blue written in red letters");
  const q2 = at("Picture the word yellow written in green letters");
  const q3 = at("Picture the word red written in blue letters");
  return {
    lie: at("lie to you"),
    movie: at("Not in a dramatic"),
    quiet: at("In a quiet"),
    confident: at("confident", 8),
    convincing: at("completely convincing"),
    proof: at("after I show you the proof"),
    swear: at("part of you is going to swear"),
    never: at("never actually happened"),
    twenty: at("Over the next twenty minutes"),
    five: at("five real"),
    peer: at("peer-reviewed"),
    directly: at("directly on your brain"),
    noMed: at("No medical claims"),
    horo: at("no personality horoscopes"),
    riddles: at("no trick riddles"),
    every: at("Every single one of these five tests"),
    uni: at("real university lab"),
    repeated: at("repeated in labs around the world"),
    shortcut: at("hidden shortcut"),
    score: at("Keep track of your score"),
    zero: at("You start with zero"),
    plenty: at("Plenty of people"),
    oneTwo: at("score a one or a two"),
    pass: at("If you actually pass four or five"),
    beating: at("genuinely beating"),
    ethan: at("Let us bring in Ethan"),
    confident2: at("Ethan is feeling very confident"),
    inside: at("Inside his head"),
    polishing: at("polishing a little trophy"),
    above: at("Definitely Above Average"),
    survives: at("Let us see how long that trophy survives"),
    test1: at("Test Number One"),
    conflict: at("The Conflict Trap"),
    pub: at("This test was first published"),
    y1935: at("nineteen thirty-five"),
    stroop: at("John Ridley Stroop"),
    journal: at("Journal of Experimental Psychology"),
    century: at("nearly a century later"),
    scanners: at("brain scanners"),
    frontal: at("frontal lobe struggle"),
    how: at("Here is how it works"),
    list: at("Imagine a list of color words"),
    wRed: at("red", at("words like red")),
    wBlue: at("blue", at("words like red")),
    wGreen: at("green", at("words like red")),
    wYellow: at("yellow", at("words like red")),
    job: at("Your job is extraordinarily simple"),
    dont: at("Do not read the word"),
    say: at("Just say out loud"),
    easy: at("Easy, right"),
    ifRed: at("If the word red is printed in red ink"),
    fraction: at("fraction of a second"),
    sw: at("Now, switch it"),
    m1: at("Imagine the word blue printed in bright red ink"),
    m2: at("The word green printed in yellow ink"),
    m3: at("The word red printed in blue ink"),
    m4: at("The word yellow printed in green ink"),
    tryIt: at("Try it right now in your head"),
    q1,
    a1: at("red", ink(q1)),
    q2,
    a2: at("green", ink(q2)),
    q3,
    a3: at("blue", ink(q3)),
  };
})();
export const ACT1_END = mid("blue", "Even just imagining it", T1.a3 - 0.1);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const D1 = { from: T1.ethan - 0.65, to: T1.ethan + 0.55 }; // through the TEST ROOM door (1.2 s)
const D2 = { from: endOf("The Conflict Trap") - 0.44, to: endOf("The Conflict Trap") + 0.76 }; // through the TEST 1 door (1.2 s: calm)
const D3 = { from: T1.how - 0.45, to: T1.how + 0.45 }; // into the journal page

// ================================================================== A · LAB (stage → lab)
const LAB_KEYS: readonly CamKey[] = [
  [0, 1.12, 920, 560], // lie-detector table ≥ 60 px from the right edge
  [T1.movie - 0.3, 1.0, 960, 540],
  [T1.twenty - 0.5, 1.0, 960, 540],
  [T1.twenty + 1.0, 1.0, 2880, 540],
  [T1.score - 0.3, 1.0, 2880, 540],
  [T1.score + 0.4, 1.0, 2880, 540], // no push: a 1.1 push cut flask 1 at the left edge (layout QA R5)
  [T1.beating + 2.0, 1.0, 2880, 540],
  [D1.from - 0.7, 1.0, 2880, 540],
  [D1.from, 1.7, LAB.door.x, 610],
];
const STAGE_CLOUD = { x: 1000, y: 230, w: 440, h: 250 } as const;
const BRAIN_TOP = LAB.pedestal.top;
const FLASK_X = (i: number) => LAB.shelf.x - 260 + i * 130;
const HOST_STAGE = LAB.hostX;

const Lab: React.FC<{ readonly now: number }> = ({ now }) => {
  const wild = ease(now, T1.lie - 0.1, T1.lie + 0.4) * (1 - ease(now, T1.movie, T1.movie + 0.8)) + ease(now, T1.swear, T1.swear + 0.5) * 0.8;
  const lie = (now > T1.lie && now < T1.movie + 0.3) || (now > T1.never && now < T1.twenty) ? 1 : 0;
  const host1 = 1 - ease(now, T1.twenty, T1.twenty + 0.4);
  const host2 = ease(now, T1.twenty + 1.0, T1.twenty + 1.4);
  const cloudP = box(now, T1.swear + 0.1, T1.twenty);
  const score = now < T1.oneTwo ? "0 / 5" : now < T1.pass ? "1 – 2 / 5" : "4 – 5 / 5";
  const gold = now > T1.pass;
  const scoreP = pop(now, T1.zero - 0.1);
  return (
    <>
      <SafeShot now={now} keys={LAB_KEYS} worldW={LAB.w} shot="lt-lab">
        <LabBack />
        <Polygraph now={now} wild={wild} lie={lie} />
        {/* the brain on the pedestal: smug while it lies */}
        <Brain x={LAB.pedestal.x} y={BRAIN_TOP} scale={1.5} mood={now > T1.lie && now < T1.movie ? "happy" : now > T1.never ? "happy" : "neutral"} rightArm={now > T1.lie ? 40 : 0} />
        {/* cable from the brain to the lie detector */}
        <L kind="props">
          <path d={`M ${LAB.pedestal.x + 110} ${BRAIN_TOP - 120} C ${LAB.pedestal.x + 400} ${BRAIN_TOP - 300}, ${LAB.poly.x - 420} ${LAB.poly.y - 120}, ${LAB.poly.x - LAB.poly.w / 2} ${LAB.poly.y + 60}`} fill="none" stroke={PAL.navy} strokeWidth={6} strokeDasharray="2 0" />
        </L>
        {host1 > 0.01 && <HostLive now={now} x={HOST_STAGE} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T1.lie && now < T1.movie ? "surprised" : "happy"} opacity={host1} />}
        <Cloud x={STAGE_CLOUD.x} y={STAGE_CLOUD.y} w={STAGE_CLOUD.w} h={STAGE_CLOUD.h} p={cloudP} from={{ x: LAB.pedestal.x + 250, y: BRAIN_TOP - 330 }}>
          <T x={STAGE_CLOUD.x} y={STAGE_CLOUD.y - 20} t="I SAW IT!" size={50} c={PAL.navy} />
          <T x={STAGE_CLOUD.x} y={STAGE_CLOUD.y + 40} t="I REMEMBER IT!" size={34} c={PAL.blue} />
        </Cloud>
        <Stamp now={now} at={T1.never + 0.1} x={STAGE_CLOUD.x} y={STAGE_CLOUD.y + 10} t="NEVER HAPPENED" rot={-10} size={44} out={T1.twenty} />
        {/* the lab half */}
        <FlowPic n={1} now={now} at={T1.every - 0.2} shape={{ kind: "rect", x: LAB.frame.x, y: LAB.frame.y, w: LAB.frame.w, h: LAB.frame.h, rx: 12 }} />
        {LAB_FLASK_C.map((c, i) => (
          <Flask key={i} x={FLASK_X(i)} y={LAB.shelf.y} n={i + 1} c={c} s={pop(now, T1.five + 0.15 + i * 0.22)} />
        ))}
        {now > T1.repeated + 0.2 &&
          [0, 1, 2, 3, 4].map((i) => <Sparkle key={i} x={FLASK_X(i) + 56} y={LAB.shelf.y - 96} r={18} p={pop(now, T1.repeated + 0.2 + i * 0.15)} c="#ffd23f" />)}
        {scoreP > 0.01 && (
          <L kind="overlay">
            <g opacity={Math.min(1, scoreP)}>
              <T x={LAB.board.x} y={LAB.board.y + 70} t={score} size={score.length > 5 ? 92 : 120} c={gold ? "#ffd23f" : "#ffffff"} />
              {gold && [0, 1, 2].map((k) => <Sparkle key={k} x={LAB.board.x + [-220, 220, 180][k]} y={LAB.board.y + [-10, -20, 120][k]} r={24} p={pop(now, T1.pass + 0.3 + k * 0.15)} c="#ffd23f" />)}
            </g>
          </L>
        )}
        {host2 > 0.01 && <HostLive now={now} x={LAB.hostX2 + 380} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" opacity={host2 * (1 - ease(now, D1.from - 0.6, D1.from - 0.2))} />}
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="YOUR BRAIN WILL LIE" p={box(now, T1.lie, T1.movie - 0.1)} size={44} fill="#fff2a8" />
        {now > T1.movie - 0.05 && now < T1.quiet + 0.4 && (
          <g>
            <Pill x={960} y={1000} t="MOVIE PLOT" p={box(now, T1.movie, T1.quiet - 0.05)} size={44} />
            {now > T1.movie + 1.0 && now < T1.quiet - 0.05 && <Mark x={960 + 150} y={970} kind="cross" r={34 * Math.min(1, pop(now, T1.movie + 1.0))} />}
          </g>
        )}
        <Pill x={560} y={1000} t="QUIET" p={box(now, T1.quiet + 0.3, T1.proof - 0.2)} size={40} />
        <Pill x={960} y={1000} t="CONFIDENT" p={box(now, T1.confident, T1.proof - 0.2)} size={40} />
        <Pill x={1380} y={1000} t="CONVINCING" p={box(now, T1.convincing, T1.proof - 0.2)} size={40} />
        <Pill x={960} y={1000} t="EVEN AFTER THE PROOF" p={box(now, T1.proof, T1.twenty - 0.1)} size={42} fill="#fff2a8" />
        <DayChip t="20 MIN · 5 REAL TESTS" p={box(now, T1.twenty + 0.6, T1.score - 0.2)} />
        <Pill x={960} y={1000} t="PEER-REVIEWED" p={box(now, T1.peer, T1.noMed - 0.1)} size={42} fill="#d8f5e6" />
        <Pill x={480} y={1000} t="MEDICAL CLAIMS" p={box(now, T1.noMed, T1.every - 0.1)} size={36} strike={now > T1.noMed + 0.6} />
        <Pill x={960} y={1000} t="HOROSCOPES" p={box(now, T1.horo, T1.every - 0.1)} size={36} strike={now > T1.horo + 0.6} />
        <Pill x={1420} y={1000} t="TRICK RIDDLES" p={box(now, T1.riddles, T1.every - 0.1)} size={36} strike={now > T1.riddles + 0.6} />
        <Pill x={960} y={1000} t="REAL UNIVERSITY LABS" p={box(now, T1.uni, T1.repeated - 0.05)} size={42} />
        <Pill x={960} y={1000} t="REPEATED WORLDWIDE" p={box(now, T1.repeated, T1.shortcut - 0.05)} size={42} />
        <Pill x={960} y={1000} t="A HIDDEN SHORTCUT IN YOUR SKULL" p={box(now, T1.shortcut, T1.score - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1000} t="SHARP? LOGICAL? OBSERVANT?" p={box(now, T1.plenty, T1.oneTwo + 1.0)} size={40} />
        <Pill x={960} y={1000} t="BEATING THE STRONGEST ILLUSIONS" p={box(now, T1.beating, D1.from - 0.2)} size={40} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== B · ROOM (Ethan)
const ROOM_KEYS: readonly CamKey[] = [
  [D1.to, 1.0, 960, 540],
  [T1.test1 + 0.2, 1.0, 960, 540],
  [D2.from, 1.2, ROOM.door.x, 600], // pan + push until the door is CENTRED: the dive then goes straight in (Ethan beside it, whole; feet above the pill)
];
// Ethan pops in on the spot (a walk-in would pass in front of the Flow frame)
const IN_AT = D1.to + 0.15;
const ETHAN_DOOR_X = ROOM.door.x - ROOM.door.w / 2 - 190; // body + hand clear of the door frame at CAST_S
const STOP = IN_AT + 0.6;
const RCLOUD = { x: 1330, y: 180, w: 420, h: 160 } as const; // beside his head, ≥ 60 px under the top edge, above the TEST 1 door frame
const Room: React.FC<{ readonly now: number }> = ({ now }) => {
  const inP = Math.min(1.04, pop(now, IN_AT));
  // he walks up BESIDE the door (never in front of it: the dive zooms into the doorway)
  const w = walk(now, T1.test1 + 0.3, D2.from - 0.3, ROOM.ethanX, ETHAN_DOOR_X);
  const cloudP = box(now, T1.inside + 0.05, T1.test1 - 0.3);
  const wob = now > T1.survives ? 9 * Math.sin((now - T1.survives) * 7) * clamp01((now - T1.survives) / 0.5) : 0;
  const polish = now > T1.polishing ? Math.sin(now * 9) : 0;
  return (
    <>
      <SafeShot now={now} keys={ROOM_KEYS} worldW={ROOM.w} shot="lt-room">
        <RoomBack />
        <FlowPic n={2} now={now} at={T1.above - 0.3} shape={{ kind: "rect", x: ROOM.frame.x, y: ROOM.frame.y, w: ROOM.frame.w, h: ROOM.frame.h, rx: 12 }} />
        {inP > 0.01 && <Ethan x={w.x} y={FEET} scale={CAST_S * inP} facing={1} walkPhase={w.walkPhase} expression={now > T1.survives + 0.6 ? "worried" : now > T1.confident2 ? "smug" : "happy"} crossedArms={now > STOP + 0.3 && now < T1.survives} />}
        {[0, 1, 2, 3].map((k) => (
          <Sparkle key={k} x={ROOM.ethanX + [-170, 170, -140, 160][k]} y={[420, 400, 700, 680][k]} r={22} p={box(now, IN_AT + 0.1 + k * 0.1, IN_AT + 1.2)} c="#ffd23f" />
        ))}
        {now > STOP && now < T1.inside && <NameTag x={ROOM.ethanX} y={118} name="ETHAN" sub="TODAY'S TEST-TAKER" />}
        <Cloud x={RCLOUD.x} y={RCLOUD.y} w={RCLOUD.w} h={RCLOUD.h} p={cloudP} from={{ x: ROOM.ethanX + 115, y: 255 }}>
          <Brain x={RCLOUD.x - 88} y={RCLOUD.y + 66} scale={0.48} mood="happy" rightArm={60 + 25 * polish} leftArm={20} />
          <Trophy x={RCLOUD.x + 92} y={RCLOUD.y + 62} s={0.8} wob={wob} shine={now > T1.polishing ? 0.5 + 0.5 * polish : 0} />
        </Cloud>
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="CONFIDENCE: MAXIMUM" p={box(now, T1.confident2 + 0.2, T1.inside - 0.05)} size={42} />
        <Pill x={960} y={1000} t="DEFINITELY ABOVE AVERAGE" p={box(now, T1.above, T1.survives - 0.05)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="HOW LONG WILL IT LAST?" p={box(now, T1.survives + 0.3, T1.test1 - 0.1)} size={42} />
        <Pill x={960} y={1000} t="TEST 1 · THE CONFLICT TRAP" p={box(now, T1.test1, D2.from - 0.4)} size={50} fill="#ffd9d2" />
      </Screen>
    </>
  );
};

// ================================================================== C · ARCHIVE 1935
const ARC_KEYS: readonly CamKey[] = [
  [D2.to, 1.0, 960, 540],
  [D3.from - 0.7, 1.0, 960, 540],
  [D3.from, 1.9, ARC.journal.x, ARC.journal.y],
];
const STROOP_TAG = { x: ARC.stroopX + 250, y: 270 }; // beside his head on the empty wall (the 1935 badge owns the top-left), never on the forehead
const ARC_SHAPE = { kind: "rect" as const, x: ARC.frame.x, y: ARC.frame.y, w: ARC.frame.w, h: ARC.frame.h, rx: 12 }; // centre + size
const Archive: React.FC<{ readonly now: number }> = ({ now }) => {
  const s4 = ease(now, T1.century + 0.3, T1.century + 0.9);
  const stroopO = pop(now, T1.stroop - 0.2) * (1 - ease(now, T1.century, T1.century + 0.4));
  return (
    <>
      <SafeShot now={now} keys={ARC_KEYS} worldW={1920} shot="lt-arc">
        <ArchiveBack />
        <g opacity={1 - s4}>
          <FlowPic n={3} now={now} at={D2.to - 0.2} shape={ARC_SHAPE} />
        </g>
        {s4 > 0.01 && (
          <g opacity={s4}>
            <FlowPic n={4} now={now} at={T1.century + 0.3} shape={ARC_SHAPE} />
          </g>
        )}
        {stroopO > 0.01 && (
          <g opacity={Math.min(1, stroopO)}>
            <Toon x={ARC.stroopX} y={FEET} scale={CAST_S} facing={1} body="shirt" color="#8d99ae" trousers="#4a4e69" hair="short" hairColor="#6b5b4b" expression="neutral" rightArm={40} />
            <NameTag x={STROOP_TAG.x} y={STROOP_TAG.y} name="J. R. STROOP" sub="PSYCHOLOGIST" />
          </g>
        )}
        <Journal />
        <L kind="overlay">
          <g opacity={ease(now, T1.frontal - 0.2, T1.frontal + 0.3)}>
            <HeadProfile x={ARC.head.x} y={ARC.head.y} s={0.95} lobe={ease(now, T1.frontal, T1.frontal + 0.4)} now={now} />
            <T x={ARC.head.x + 10} y={ARC.head.y + 220} t="FRONTAL LOBE" size={38} c={PAL.navy} />
          </g>
        </L>
      </SafeShot>
      <Screen>
        <EraBadge text="1935" pop={box(now, T1.y1935 - 0.1, T1.century - 0.1)} />
        <EraBadge text="1935 → TODAY" pop={box(now, T1.century + 0.1, D3.from - 1.1)} />
        <Pill x={960} y={1000} t="JOURNAL OF EXPERIMENTAL PSYCHOLOGY" p={box(now, T1.journal, T1.century - 0.1)} size={38} />
        <Pill x={960} y={1000} t="STILL USED IN BRAIN SCANNERS" p={box(now, T1.scanners - 0.1, D3.from - 1.1)} size={40} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== D · BOARD (colour words)
const BOARD_KEYS: readonly CamKey[] = [
  [D3.to, 1.0, 960, 540],
  [T1.tryIt, 1.0, 960, 540],
  [T1.q1, 1.05, 1000, 520], // Ethan's hand stays ≥ 60 px from the right edge
];
type W = { readonly w: string; readonly c: string; readonly at: number };
const PLAIN: readonly W[] = [
  { w: "RED", c: INKC.red, at: T1.wRed }, // each word in its own colour (user 2026-12-21: not all black)
  { w: "BLUE", c: INKC.blue, at: T1.wBlue },
  { w: "GREEN", c: INKC.green, at: T1.wGreen },
  { w: "YELLOW", c: INKC.yellow, at: T1.wYellow },
];
const MIXED: readonly W[] = [
  { w: "BLUE", c: INKC.red, at: T1.m1 + 0.4 },
  { w: "GREEN", c: INKC.yellow, at: T1.m2 + 0.4 },
  { w: "RED", c: INKC.blue, at: T1.m3 + 0.4 },
  { w: "YELLOW", c: INKC.green, at: T1.m4 + 0.4 },
];
export const QUIZ = [
  { w: "BLUE", c: INKC.red, a: "RED", q: T1.q1, at: T1.a1 },
  { w: "YELLOW", c: INKC.green, a: "GREEN", q: T1.q2, at: T1.a2 },
  { w: "RED", c: INKC.blue, a: "BLUE", q: T1.q3, at: T1.a3 },
] as const;
const cell = (i: number) => ({ x: BOARD.x + (i % 2 ? 230 : -230), y: BOARD.y - 70 + Math.floor(i / 2) * 200 });

/** Big word on the board; yellow ink gets a thin dark edge so it reads on white. */
export const Word: React.FC<{ readonly x: number; readonly y: number; readonly w: string; readonly c: string; readonly size: number; readonly p: number }> = ({ x, y, w, c, size, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p)}>
      <text x={0} y={size * 0.35} textAnchor="middle" fontFamily="'Luckiest Guy', 'Arial Black', sans-serif" fontSize={size} fill={c} stroke={c === INKC.yellow ? "#9a6b00" : "none"} strokeWidth={c === INKC.yellow ? 2 : 0} letterSpacing={2}>
        {w}
      </text>
    </g>
  ) : null;

const Board: React.FC<{ readonly now: number }> = ({ now }) => {
  const phase = now < T1.easy ? 0 : now < T1.sw ? 1 : now < T1.q1 - 0.2 ? 2 : 3;
  // board flip on "switch it": squash to 0 and back
  const flip = now > T1.sw - 0.1 && now < T1.sw + 0.5 ? Math.abs(Math.cos(((now - (T1.sw - 0.1)) / 0.6) * Math.PI)) : 1;
  const qi = QUIZ.findIndex((q, i) => now >= q.q - 0.2 && (i === QUIZ.length - 1 || now < QUIZ[i + 1].q - 0.2));
  const ethanMood = now < T1.sw ? (now > T1.fraction ? "happy" : "neutral") : now < T1.q1 ? "worried" : now > (qi >= 0 ? QUIZ[qi].at : 1e9) ? "happy" : "worried";
  return (
    <>
      <SafeShot now={now} keys={BOARD_KEYS} worldW={1920} shot="lt-board">
        <BoardBack />
        <HostLive now={now} x={BOARD.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T1.sw && now < T1.sw + 1.2 ? "surprised" : "happy"} />
        <Ethan
          x={BOARD.ethanX}
          y={FEET}
          scale={CAST_S}
          facing={-1}
          expression={ethanMood}
          sweat={now > T1.m1 ? Math.min(2, 1 + Math.floor((now - T1.m1) / 6)) : 0}
        />
        <L kind="overlay">
          <g transform={`translate(${BOARD.x} ${BOARD.y}) scale(1 ${flip.toFixed(3)}) translate(${-BOARD.x} ${-BOARD.y})`}>
            {phase === 0 && PLAIN.map((wd, i) => <Word key={wd.w} x={cell(i).x} y={cell(i).y} w={wd.w} c={wd.c} size={110} p={pop(now, wd.at)} />)}
            {phase === 0 && now > T1.dont && (
              <g opacity={ease(now, T1.dont, T1.dont + 0.3)}>
                <T x={BOARD.x} y={BOARD.y + 240} t="SAY THE INK COLOR — NOT THE WORD" size={40} c={PAL.coral} />
              </g>
            )}
            {phase === 1 && (
              <g>
                <Word x={BOARD.x} y={BOARD.y - 40} w="RED" c={INKC.red} size={190} p={pop(now, T1.ifRed + 0.6)} />
                {now > T1.fraction + 0.6 && <Mark x={BOARD.x + 300} y={BOARD.y - 80} kind="tick" r={50 * Math.min(1, pop(now, T1.fraction + 0.6))} />}
                <T x={BOARD.x} y={BOARD.y + 190} t="WORD + INK AGREE" size={44} c={INKC.green} o={ease(now, T1.ifRed + 1.4, T1.ifRed + 1.8)} />
              </g>
            )}
            {phase === 2 && now > T1.sw + 0.2 && MIXED.map((wd, i) => <Word key={wd.w} x={cell(i).x} y={cell(i).y} w={wd.w} c={wd.c} size={110} p={pop(now, wd.at)} />)}
            {phase === 2 && now > T1.sw + 0.2 && <T x={BOARD.x} y={BOARD.y + 240} t="WORD + INK FIGHT" size={44} c={PAL.coral} o={ease(now, T1.sw + 0.2, T1.sw + 0.5)} />}
            {phase === 3 && qi >= 0 && (
              <g key={qi}>
                <Word x={BOARD.x} y={BOARD.y - 70} w={QUIZ[qi].w} c={QUIZ[qi].c} size={200} p={pop(now, QUIZ[qi].q + 0.5)} />
                {now < QUIZ[qi].at && <T x={BOARD.x} y={BOARD.y + 160} t="INK COLOR?" size={56} c={PAL.navy} o={ease(now, QUIZ[qi].q + 1.4, QUIZ[qi].q + 1.8)} />}
                {now >= QUIZ[qi].at - 0.05 && (
                  <g transform={`translate(${BOARD.x} ${BOARD.y + 160}) scale(${Math.min(1.1, pop(now, QUIZ[qi].at - 0.05))})`}>
                    <rect x={-170} y={-52} width={340} height={104} rx={52} fill={QUIZ[qi].c} stroke={INK} strokeWidth={3} />
                    <T x={0} y={18} t={QUIZ[qi].a} size={60} c="#ffffff" />
                  </g>
                )}
                {now > QUIZ[qi].at + 0.1 && <Mark x={BOARD.x + 240} y={BOARD.y + 130} kind="tick" r={40 * Math.min(1, pop(now, QUIZ[qi].at + 0.1))} />}
              </g>
            )}
          </g>
        </L>
        <Speech x={BOARD.ethanX - 40} y={120} lines={["red!"]} tx={BOARD.ethanX - 40} ty={186} p={box(now, T1.fraction - 0.2, T1.sw - 0.2)} size={52} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="COLOR WORDS" p={box(now, T1.list + 0.3, T1.job - 0.1)} size={42} />
        <Pill x={960} y={1000} t="EXTRAORDINARILY SIMPLE" p={box(now, T1.job, T1.dont - 0.1)} size={42} />
        <Pill x={960} y={1000} t="DON'T READ THE WORD" p={box(now, T1.dont, T1.say - 0.05)} size={42} fill={PAL.paper} strike={now > T1.dont + 0.7} />
        <Pill x={960} y={1000} t="SAY THE INK COLOR · FAST" p={box(now, T1.say, T1.easy - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="EASY, RIGHT?" p={box(now, T1.easy, T1.ifRed + 1.0)} size={42} />
        <Pill x={960} y={1000} t="A FRACTION OF A SECOND" p={box(now, T1.fraction, T1.sw - 0.1)} size={42} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="NOW SWITCH IT" p={box(now, T1.sw, T1.m1 + 0.2)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="YOUR TURN · IN YOUR HEAD" p={box(now, T1.tryIt, T1.q1 + 0.3)} size={42} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const doorPortal = gateRect(LAB_KEYS, D1.from, LAB.w, LAB.door.x - LAB.door.w / 2, LAB.door.top, LAB.door.w, FEET - LAB.door.top, 6);
const test1Portal = gateRect(ROOM_KEYS, D2.from, ROOM.w, ROOM_DOOR.x, ROOM_DOOR.y, ROOM_DOOR.w, ROOM_DOOR.h, 6);
const journalPortal = gateRect(ARC_KEYS, D3.from, 1920, ARC.journal.x - ARC.journal.w / 2, ARC.journal.y - ARC.journal.h / 2, ARC.journal.w, ARC.journal.h, 4);

export const ACT1_SCENES = [
  mkScene("lt-lab", 0, D1.from, Lab),
  crossScene("lt-dive-door", D1.from, D1.to, { outer: Lab, inner: Room, portal: doorPortal, openAt: 0.6, flash: null }), // tall door: slow opening, no flash
  mkScene("lt-room", D1.to, D2.from, Room),
  crossScene("lt-dive-test1", D2.from, D2.to, { outer: Room, inner: Archive, portal: test1Portal, openAt: 0.6, flash: null }), // slow opening, no white wash over Ethan
  mkScene("lt-arc", D2.to, D3.from, Archive),
  crossScene("lt-dive-journal", D3.from, D3.to, { outer: Archive, inner: Board, portal: journalPortal }),
  mkScene("lt-board", D3.to, ACT1_END, Board),
];

export const ACT1_SFX: SfxCue[] = [
  cue(T1.lie, "buzzer-wrong", 0.45),
  cue(T1.movie + 0.1, "pop"),
  cue(T1.movie + 1.0, "marker"),
  cue(T1.quiet + 0.3, "pop-small"),
  cue(T1.confident, "pop-small"),
  cue(T1.convincing, "pop-small"),
  cue(T1.proof, "pop"),
  cue(T1.swear + 0.1, "pop"),
  cue(T1.never + 0.1, "slam", 0.5),
  cue(T1.twenty - 0.3, "whoosh-soft"),
  cue(T1.twenty + 0.6, "clock-tick", 0.7),
  cue(T1.five + 0.15, "clink-v", 0.6),
  cue(T1.five + 0.6, "clink-v1", 0.6),
  cue(T1.five + 1.05, "clink-v2", 0.6),
  cue(T1.peer, "pop"),
  cue(T1.noMed + 0.6, "swipe"),
  cue(T1.horo + 0.6, "swipe"),
  cue(T1.riddles + 0.6, "swipe"),
  cue(T1.every - 0.2, "camera-shutter", 0.6),
  cue(T1.repeated + 0.2, "sparkle-twinkle", 0.6),
  cue(T1.shortcut, "neuron-zap", 0.5),
  cue(T1.score + 0.1, "whoosh-soft"),
  cue(T1.zero, "ding", 0.6),
  cue(T1.plenty, "pop-small"),
  cue(T1.oneTwo, "click"),
  cue(T1.pass, "pop"),
  cue(T1.pass + 0.3, "sparkle-twinkle", 0.6),
  cue(T1.beating, "pop-small"),
  cue(D1.from + 0.05, "whoosh"),
  cue(IN_AT, "sparkle-twinkle", 0.6),
  cue(T1.confident2 + 0.2, "pop"),
  cue(T1.inside + 0.05, "pop"),
  cue(T1.polishing, "squeak", 0.45),
  cue(T1.above, "ding", 0.6),
  cue(T1.survives + 0.2, "boing", 0.55),
  cue(T1.test1, "pop"), // was dingdong 0.6: only 0.5 dB under the voice in the Part 1 QC
  cue(D2.from + 0.05, "whoosh"),
  cue(T1.y1935 - 0.1, "pop"),
  cue(T1.stroop - 0.2, "pop-small"),
  cue(T1.journal, "click"),
  cue(T1.century, "whoosh-soft"),
  cue(T1.scanners - 0.1, "beep-monitor", 0.45),
  cue(T1.frontal, "neuron-zap", 0.5),
  cue(D3.from + 0.05, "whoosh"),
  cue(T1.wRed, "marker"),
  cue(T1.wBlue, "marker"),
  cue(T1.wGreen, "marker"),
  cue(T1.wYellow, "marker"),
  cue(T1.dont + 0.7, "swipe"),
  cue(T1.say, "pop"),
  cue(T1.ifRed + 0.6, "pop"),
  cue(T1.fraction + 0.6, "ding", 0.6),
  cue(T1.sw - 0.1, "swipe"),
  cue(T1.m1 + 0.4, "pop"),
  cue(T1.m2 + 0.4, "pop"),
  cue(T1.m3 + 0.4, "pop"),
  cue(T1.m4 + 0.4, "pop"),
  cue(T1.tryIt, "pop-small"),
  cue(T1.q1 + 0.5, "pop"),
  cue(T1.a1 + 0.1, "ding", 0.6),
  cue(T1.q2 + 0.5, "pop"),
  cue(T1.a2 + 0.1, "ding", 0.6),
  cue(T1.q3 + 0.5, "pop"),
  cue(T1.a3 + 0.1, "ding", 0.6),
];
