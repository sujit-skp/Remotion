// Story 17.2 · ACT 2 = PART 2 ("Even just imagining it…" → "…get it wrong on their first try.")
// Claude, 2026-12-21. Every line its own picture on its words; places change through centred gateways (Part 1 lessons:
// no host wink, tags beside heads, colour words in colour, bubbles clear of heads, smooth dives).
//  A  BOARD (continues Part 1's last frame) — the last quiz word; at full speed the words flash; the brain STUTTERS;
//     Flow s5 (Ethan at his laptop); Ethan blurts "blue – no, red!" / "yellow – wait, green!"; Flow s6 (a four-year-old)
//     → DIVE into the board →
//  B  SIGNAL — S1: Flow s7 (the automatic highway), AUTOMATICITY; pan to S2: the race diagram — BLUE races down the
//     READING highway, RED crawls along the COLOR-NAMING path; BLUE screams first; Flow s8 (the conflict detector's fire
//     alarm); the barrier slams down; the prefrontal cortex pushes RED out of the mouth → PULL BACK into the hall frame →
//  C  HALL — STROOP INTERFERENCE EFFECT; score 0 / 1, Ethan's trophy cracks; TEST 2 · THE NINE-OUT-OF-TEN FAILURE;
//     Ethan stops beside the door → DIVE through the TEST 2 door →
//  D  LECTURE 1966 — Flow s9; 1966 badge; PETER WASON (no free photo exists: plain figure + tag beside his head);
//     THE WASON SELECTION TASK; ten students on the chalkboard, nine marked wrong.  (Part 3 continues here.)
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT1_END, QUIZ, Word } from "./act1";
import { Pill, Screen } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue, mid } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, NameTag, PAL, Toon } from "./lib/cast";
import { Glow, Sparkle, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { BOARD, BoardBack, FEET, INKC, Trophy } from "./lib/sets1";
import {
  Barrier,
  HALL,
  HALL_DOOR,
  HALL_FRAME,
  HW_PTS,
  HallBack,
  LEC,
  LaneLabel,
  LectureBack,
  PATH_PTS,
  SIG,
  SignalBack,
  SignalPill,
  StudentIcon,
  TrophyCrack,
  along,
} from "./lib/sets2";
import { crossScene, gateRect } from "./lib/travel";
import { EraBadge } from "./lib/ui";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

const A0 = ACT1_END;
export const T2 = {
  imagining: at("Even just imagining it", A0 - 1),
  full: at("full speed", A0),
  stutter: at("unmistakable stutter", A0),
  friction: at("A microsecond of friction", A0),
  breeze: at("Ethan tries to breeze through it", A0),
  blueNo: at("blue no red", A0),
  yellowWait: at("yellow wait green", A0),
  grown: at("grown adult", A0),
  kid: at("four year old", A0),
  phenomenon: at("a phenomenon called", A0),
  automaticity: at("automaticity", A0),
  reading: at("Reading is not something", A0),
  once: at("Once your brain spent years", A0),
  highway: at("fast automatic highway", A0),
  naming: at("Naming a color", A0),
  deliberate: at("deliberate conscious attention", A0),
  whenBlue: at("When the word blue appears", A0),
  two: at("two neural signals", A0),
  screams: at("The automatic reading highway screams", A0),
  finish: at("finish shouting", A0),
  skull: at("Inside your skull", A0),
  acc: at("anterior cingulate cortex", A0),
  detector: at("conflict detector", A0),
  alarm: at("lights up like a fire alarm", A0),
  brakes: at("slam the brakes", A0),
  pfc: at("prefrontal cortex", A0),
  force: at("force the right word out", A0),
  pause: at("That tiny pause you felt", A0),
  wrestle: at("wrestle control away", A0),
  honest: at("Now be honest", A0),
  hesitated: at("if you hesitated", A0),
  effect: at("Stroop interference effect", A0),
  point: at("Give yourself a point", A0),
  nobody: at("almost nobody does", A0),
  zero: at("zero out of one", A0),
  warmed: at("only just warmed up", A0),
  move: at("Let us move immediately", A0),
  test2: at("Test Number Two", A0),
  humbling: at("the most humbling", A0),
  y1966: at("nineteen sixty six", A0),
  wason: at("Peter Wason", A0),
  task: at("Wason Selection Task", A0),
  bright: at("Even bright university students", A0),
  study: at("in study after study", A0),
  ninety: at("roughly ninety percent", A0),
  wrong: at("get it wrong on their first try", A0),
};
export const ACT2_END = mid("first try", "Listen carefully", T2.study);
/** Part 3 opens in this lecture: the camera pushes onto the chalkboard and dives through it (window DD, used by act3). */
export const P3_PICTURE = at("Picture four cards", ACT2_END - 1);
export const DD = { from: P3_PICTURE - 0.2, to: P3_PICTURE + 1.0 } as const;

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const DA = { from: T2.phenomenon - 0.1, to: T2.phenomenon + 1.1 }; // dive into the board (landscape, centred)
const DB = { from: T2.honest - 0.55, to: T2.honest + 0.65 }; // pull back out of SIGNAL into the hall frame
const DC = { from: endOf("nine out of ten failure", A0) - 0.1, to: endOf("nine out of ten failure", A0) + 1.1 }; // TEST 2 door

// ================================================================== A · BOARD (continued)
const BOARD2_KEYS: readonly CamKey[] = [
  [A0, 1.05, 1000, 520], // = Part 1's last camera
  [T2.imagining + 0.4, 1.05, 1000, 520],
  [T2.full - 0.2, 1.0, 960, 540],
];
const FAST = [
  { w: "BLUE", c: INKC.red },
  { w: "GREEN", c: INKC.yellow },
  { w: "RED", c: INKC.blue },
  { w: "YELLOW", c: INKC.green },
] as const;
const BW = { x: BOARD.x, y: BOARD.y - 40 }; // big single word on the board
const BOARD_PIC = { kind: "rect" as const, x: BOARD.x, y: BOARD.y - 15, w: 836, h: 470, rx: 10 };
const ETHAN_BUBBLE = { x: 1675, y: 122, tx: BOARD.ethanX - 10, ty: 189, size: 32 } as const; // right of the board neon, ≥ 60 px from the edges, tail above his hair

const Board2: React.FC<{ readonly now: number }> = ({ now }) => {
  const last = QUIZ[QUIZ.length - 1];
  const chipO = 1 - ease(now, T2.imagining + 0.3, T2.imagining + 0.7);
  const flow5 = T2.breeze - 0.3;
  const kidAt = T2.kid - 0.3;
  const jitter = now > T2.stutter && now < T2.stutter + 0.9 ? Math.sin(now * 70) * 9 : 0;
  const ethanMood = now < T2.full ? "happy" : now > T2.blueNo && now < T2.blueNo + 1.4 ? "shock" : "worried";
  let word: { w: string; c: string } | null = null;
  if (now < T2.full) word = { w: last.w, c: last.c };
  else if (now < T2.stutter) word = FAST[Math.floor((now - T2.full) / 0.3) % 4];
  else if (now < flow5) word = FAST[1];
  else if (now >= T2.blueNo && now < T2.yellowWait) word = FAST[0];
  else if (now >= T2.yellowWait && now < kidAt) word = FAST[3];
  return (
    <>
      <SafeShot now={now} keys={BOARD2_KEYS} worldW={1920} shot="lt-board2">
        <BoardBack />
        <HostLive now={now} x={BOARD.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T2.stutter && now < T2.stutter + 1.2 ? "surprised" : "happy"} />
        <Ethan x={BOARD.ethanX} y={FEET} scale={CAST_S} facing={-1} expression={ethanMood} sweat={2} />
        <L kind="overlay">
          {word && now < T2.full && (
            <g>
              <Word x={BOARD.x} y={BOARD.y - 70} w={word.w} c={word.c} size={200} p={1} />
              {chipO > 0.01 && (
                <g opacity={chipO}>
                  <g transform={`translate(${BOARD.x} ${BOARD.y + 160})`}>
                    <rect x={-170} y={-52} width={340} height={104} rx={52} fill={last.c} stroke="#1b1b1b" strokeWidth={3} />
                    <T x={0} y={18} t={last.a} size={60} c="#ffffff" />
                  </g>
                  <Mark x={BOARD.x + 240} y={BOARD.y + 130} kind="tick" r={40} />
                </g>
              )}
            </g>
          )}
          {word && now >= T2.full && (
            <g transform={`translate(${jitter.toFixed(1)} 0)`}>
              <Word x={BW.x} y={BW.y} w={word.w} c={word.c} size={200} p={now < T2.stutter ? 1 : now < flow5 ? 1 : pop(now, now < T2.yellowWait ? T2.blueNo : T2.yellowWait)} />
              {jitter !== 0 &&
                [0, 1, 2].map((k) => (
                  <rect key={k} x={BW.x - 300 + k * 90} y={BW.y - 90 + k * 60} width={420} height={14} fill={[INKC.red, INKC.blue, INKC.green][k]} opacity={0.45} stroke="none" transform={`translate(${(-jitter * (k + 1)).toFixed(1)} 0)`} />
                ))}
            </g>
          )}
          {now > T2.friction && now < flow5 &&
            [0, 1, 2, 3].map((k) => <Sparkle key={k} x={BW.x + [-330, 330, -300, 300][k]} y={BW.y + [-80, -70, 90, 100][k]} r={22} p={box(now, T2.friction + 0.1 + k * 0.08, flow5 - 0.4)} c="#ffb800" />)}
        </L>
        {now > flow5 - 0.1 && now < T2.blueNo + 0.3 && (
          <g opacity={1 - ease(now, T2.blueNo - 0.15, T2.blueNo + 0.15)}>
            <FlowPic n={5} now={now} at={flow5} shape={BOARD_PIC} p={pop(now, flow5)} />
          </g>
        )}
        {now > kidAt - 0.1 && <FlowPic n={6} now={now} at={kidAt} shape={BOARD_PIC} p={pop(now, kidAt)} />}
        <Speech x={ETHAN_BUBBLE.x} y={ETHAN_BUBBLE.y} lines={["blue – no,", "red!"]} tx={ETHAN_BUBBLE.tx} ty={ETHAN_BUBBLE.ty} p={box(now, T2.blueNo, T2.yellowWait - 0.2)} size={ETHAN_BUBBLE.size} />
        <Speech x={ETHAN_BUBBLE.x} y={ETHAN_BUBBLE.y} lines={["yellow – wait,", "green!"]} tx={ETHAN_BUBBLE.tx} ty={ETHAN_BUBBLE.ty} p={box(now, T2.yellowWait, T2.grown - 0.1)} size={ETHAN_BUBBLE.size} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="EVEN JUST IMAGINING IT" p={box(now, T2.imagining + 0.3, T2.full - 0.1)} size={42} />
        <Pill x={960} y={1000} t="AT FULL SPEED" p={box(now, T2.full, T2.stutter - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="A TINY STUTTER" p={box(now, T2.stutter, T2.friction - 0.1)} size={44} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="A MICROSECOND OF FRICTION" p={box(now, T2.friction, T2.breeze - 0.1)} size={42} />
        <Pill x={960} y={1000} t="ETHAN TRIES TO BREEZE THROUGH" p={box(now, T2.breeze, T2.blueNo - 0.1)} size={40} />
        <Pill x={960} y={1000} t="GROWN ADULT: STUMBLES" p={box(now, T2.grown, T2.kid - 0.1)} size={42} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="A 4-YEAR-OLD: EFFORTLESS" p={box(now, T2.kid, DA.from - 0.35)} size={42} fill="#d8f5e6" />
      </Screen>
    </>
  );
};

// ================================================================== B · SIGNAL (automaticity → the race → the brakes)
const PAN0 = T2.naming - 0.6;
const PAN1 = T2.naming + 0.7;
const SIG_KEYS: readonly CamKey[] = [
  [DA.to, 1.0, 960, 540],
  [PAN0, 1.0, 960, 540],
  [PAN1, 1.0, 2880, 540],
];
const RACE = T2.two + 0.6;
const BRAKE = T2.brakes + 0.15;
const K_STOP = 0.62; // BLUE stops just before the barrier (x ≈ 3060)
const K_RED = 0.22; // RED has only just set off when BLUE screams (waits left of the alarm photo caption)
const MOUTH_BUBBLE = { x: SIG.mouth.x, y: 210, tx: SIG.mouth.x, ty: SIG.mouth.y - SIG.mouth.r - 4 } as const;
const Signal: React.FC<{ readonly now: number }> = ({ now }) => {
  const host1 = 1 - ease(now, PAN0, PAN0 + 0.4);
  const host2 = ease(now, PAN1 - 0.3, PAN1 + 0.1);
  const show = now > RACE - 0.05;
  const kBlue = ease(now, RACE, T2.screams + 0.6) * K_STOP - ease(now, BRAKE + 0.1, BRAKE + 0.6) * 0.07;
  const kRed = now < T2.pfc + 0.3 ? ease(now, RACE, BRAKE) * K_RED : K_RED + (1 - K_RED) * ease(now, T2.pfc + 0.3, T2.force + 0.5);
  const pb = along(HW_PTS, kBlue);
  const pr = along(PATH_PTS, kRed);
  const redIn = kRed > 0.96 ? clamp01(1 - (kRed - 0.96) / 0.04) : 1;
  const alarm = now > T2.alarm - 0.2 && now < BRAKE + 1.2 ? 0.5 + 0.5 * Math.sin(now * 16) : 0;
  return (
    <>
      <SafeShot now={now} keys={SIG_KEYS} worldW={SIG.w} shot="lt-signal">
        <SignalBack />
        <FlowPic n={7} now={now} at={DA.from + 0.3} shape={{ kind: "rect", x: SIG.photo.x, y: SIG.photo.y, w: SIG.photo.w, h: SIG.photo.h, rx: 12 }} />
        {host1 > 0.01 && <HostLive now={now} x={SIG.hostX1} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" opacity={host1} />}
        {host2 > 0.01 && <HostLive now={now} x={SIG.hostX2} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T2.alarm && now < BRAKE ? "surprised" : "happy"} opacity={host2} />}
        <LaneLabel x={SIG.laneX0 + 230} y={SIG.hwY - 62} t="READING · AUTOMATIC HIGHWAY" c={PAL.navy} o={ease(now, PAN1 - 0.3, PAN1 + 0.1)} />
        <LaneLabel x={(SIG.laneX0 + SIG.laneX1) / 2} y={SIG.pathY + 70} t="COLOR NAMING · TAKES EFFORT" c="#8a4b12" o={ease(now, T2.deliberate - 0.2, T2.deliberate + 0.2)} />
        {/* the word card lights up */}
        {now > T2.whenBlue && <Glow x={SIG.card.x} y={SIG.card.y} r={150} o={0.6 * ease(now, T2.whenBlue, T2.whenBlue + 0.4) * (1 - ease(now, RACE + 1.5, RACE + 2.2))} c="#ffe066" />}
        {/* the conflict detector: Flow s8 + a pulsing red alarm glow */}
        {alarm > 0 && <Glow x={SIG.acc.x} y={SIG.acc.y} r={230} o={0.55 * alarm} c="#ff5a4f" />}
        {now > T2.acc - 0.35 && <FlowPic n={8} now={now} at={T2.acc - 0.3} shape={{ kind: "rect", x: SIG.acc.x, y: SIG.acc.y, w: SIG.acc.w, h: SIG.acc.h, rx: 10 }} p={pop(now, T2.acc - 0.3)} />}
        <Barrier down={ease(now, BRAKE, BRAKE + 0.22)} />
        {show && <SignalPill x={pb.x} y={pb.y} t="BLUE" c={INKC.blue} s={Math.min(1, pop(now, RACE))} grey={ease(now, BRAKE + 0.1, BRAKE + 0.4)} />}
        {show && redIn > 0.01 && <SignalPill x={pr.x} y={pr.y} t="RED" c={INKC.red} s={Math.min(1, pop(now, RACE)) * redIn} />}
        {now > T2.pfc + 0.3 && now < T2.force + 0.4 &&
          [0, 1, 2].map((k) => <Sparkle key={k} x={pr.x - 60 - k * 46} y={pr.y + (k % 2 ? 36 : 28)} r={16} p={pop(now, T2.pfc + 0.3 + k * 0.1)} c="#ffb800" />)}
        <Speech x={pb.x + 40} y={150} lines={["BLUE!"]} tx={pb.x} ty={SIG.hwY - 48} p={box(now, T2.screams + 0.6, T2.skull - 0.2)} size={40} />
        <Speech x={MOUTH_BUBBLE.x} y={MOUTH_BUBBLE.y} lines={["RED!"]} tx={MOUTH_BUBBLE.tx} ty={MOUTH_BUBBLE.ty} p={box(now, T2.force + 0.5, DB.from - 0.2)} size={44} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="AUTOMATICITY" p={box(now, DA.to - 0.05, T2.reading - 0.05)} size={50} fill="#fff2a8" />
        <Pill x={960} y={1000} t="YOU DON'T CHOOSE TO READ" p={box(now, T2.reading, T2.once - 0.05)} size={42} />
        <Pill x={960} y={1000} t="YEARS OF PRACTICE" p={box(now, T2.once, T2.highway - 0.05)} size={42} />
        <Pill x={960} y={1000} t="A FAST, AUTOMATIC HIGHWAY" p={box(now, T2.highway, PAN0 + 0.2)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="NAMING A COLOR = CONSCIOUS EFFORT" p={box(now, PAN1 - 0.2, T2.whenBlue - 0.1)} size={40} />
        <Pill x={960} y={1000} t="BLUE, IN RED INK" p={box(now, T2.whenBlue + 0.3, T2.two - 0.1)} size={42} />
        <Pill x={960} y={1000} t="TWO SIGNALS RACE" p={box(now, T2.two, T2.screams - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="READING WINS BY MILLISECONDS" p={box(now, T2.screams + 0.6, T2.skull - 0.1)} size={40} />
        <Pill x={960} y={1000} t="ANTERIOR CINGULATE CORTEX" p={box(now, T2.acc, T2.detector - 0.1)} size={42} />
        <Pill x={960} y={1000} t="YOUR CONFLICT DETECTOR" p={box(now, T2.detector, T2.brakes - 0.1)} size={44} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="SLAM THE BRAKES" p={box(now, T2.brakes, T2.pfc - 0.1)} size={44} />
        <Pill x={960} y={1000} t="PREFRONTAL CORTEX STEPS IN" p={box(now, T2.pfc, T2.pause - 0.1)} size={42} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="THE PAUSE YOU FELT" p={box(now, T2.pause, T2.wrestle - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="CONSCIOUS MIND vs AUTOPILOT" p={box(now, T2.wrestle, DB.from - 0.35)} size={42} />
      </Screen>
    </>
  );
};

// ================================================================== C · HALL (score, trophy, TEST 2 door)
const HALL_KEYS: readonly CamKey[] = [
  [DB.to, 1.0, 960, 540],
  [T2.move + 0.2, 1.0, 960, 540],
  [DC.from, 1.2, HALL.door.x, 600], // the door CENTRED before the dive; Ethan beside it, feet above the pill row
];
const ETHAN_DOOR_X2 = HALL.door.x - HALL.door.w / 2 - 190;
const Hall: React.FC<{ readonly now: number }> = ({ now }) => {
  const w = walk(now, T2.move + 0.5, DC.from - 0.3, HALL.ethanX, ETHAN_DOOR_X2);
  const crack = ease(now, T2.zero + 0.3, T2.zero + 0.7);
  const wob = now > T2.zero + 0.3 && now < T2.zero + 1.3 ? 6 * Math.sin((now - T2.zero) * 22) * (1 - clamp01((now - T2.zero - 0.3) / 1.0)) : 0;
  const score = now < T2.zero ? "? / 1" : "0 / 1";
  return (
    <>
      <SafeShot now={now} keys={HALL_KEYS} worldW={HALL.w} shot="lt-hall">
        <HallBack />
        <L kind="props">
          <Trophy x={HALL.shelf.x} y={HALL.shelf.y} s={1} wob={wob} />
          <TrophyCrack x={HALL.shelf.x} y={HALL.shelf.y} s={1} p={crack} />
        </L>
        {now > T2.point - 0.1 && (
          <L kind="overlay">
            <g opacity={Math.min(1, pop(now, T2.point))}>
              <T x={HALL.board.x} y={HALL.board.y - 6} t="TEST 1" size={34} c="#ffd23f" />
              <T x={HALL.board.x} y={HALL.board.y + 96} t={score} size={92} c={now < T2.zero ? "#ffffff" : "#ff8a80"} />
            </g>
          </L>
        )}
        <Ethan x={w.x} y={FEET} scale={CAST_S} facing={1} walkPhase={w.walkPhase} expression="worried" sweat={1} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="BE HONEST" p={box(now, DB.to - 0.1, T2.hesitated - 0.05)} size={42} />
        <Pill x={960} y={1000} t="HESITATED? STUMBLED?" p={box(now, T2.hesitated, T2.effect - 0.1)} size={42} />
        <Pill x={960} y={1000} t="THE STROOP INTERFERENCE EFFECT" p={box(now, T2.effect, T2.point - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="ZERO FRICTION = 1 POINT" p={box(now, T2.point, T2.nobody - 0.1)} size={42} />
        <Pill x={960} y={1000} t="ALMOST NOBODY DOES" p={box(now, T2.nobody, T2.zero - 0.1)} size={42} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="JUST WARMED UP" p={box(now, T2.warmed, T2.test2 - 0.1)} size={42} />
        <Pill x={960} y={1000} t="TEST 2 · THE NINE-OUT-OF-TEN FAILURE" p={box(now, T2.test2, DC.from - 0.4)} size={44} fill="#e4dbff" />
      </Screen>
    </>
  );
};

// ================================================================== D · LECTURE 1966 (Wason)
export const LEC_W = 2020; // LectureBack is drawn to x 2020: room to centre the chalkboard at 1.45 (Part 3's dive)
export const LEC_KEYS: readonly CamKey[] = [
  [DC.to, 1.0, 960, 540],
  [ACT2_END + 0.1, 1.0, 960, 540],
  [DD.from, 1.45, LEC.chalk.x, LEC.chalk.y], // the chalkboard CENTRED before the dive
];
const WASON_TAG = { x: LEC.wasonX + 250, y: 270 }; // beside his head (head top ≈ y 225), clear of the 1966 badge
const ICON_X = (i: number) => LEC.chalk.x - 342 + i * 76;
export const Lecture: React.FC<{ readonly now: number }> = ({ now }) => {
  const wasonO = pop(now, T2.wason - 0.2);
  return (
    <>
      <SafeShot now={now} keys={LEC_KEYS} worldW={LEC_W} shot="lt-lecture">
        <LectureBack />
        <FlowPic n={9} now={now} at={DC.from + 0.3} shape={{ kind: "rect", x: LEC.frame.x, y: LEC.frame.y, w: LEC.frame.w, h: LEC.frame.h, rx: 12 }} />
        {wasonO > 0.01 && (
          <g opacity={Math.min(1, wasonO)}>
            <Toon x={LEC.wasonX} y={FEET} scale={CAST_S} facing={1} body="shirt" color="#8a6a4a" trousers="#3d405b" hair="short" hairColor="#3b2f2a" glasses expression="neutral" rightArm={40} />
            <NameTag x={WASON_TAG.x} y={WASON_TAG.y} name="PETER WASON" sub="PSYCHOLOGIST" />
          </g>
        )}
        {Array.from({ length: 10 }, (_, i) => (
          <StudentIcon key={i} x={ICON_X(i)} y={LEC.chalk.y + 70} s={Math.min(1, pop(now, T2.study + i * 0.09))} state={now > T2.ninety + 0.4 + i * 0.1 ? (i < 9 ? 1 : 2) : 0} />
        ))}
      </SafeShot>
      <Screen>
        <EraBadge text="1966" pop={box(now, T2.y1966 - 0.1, ACT2_END + 0.1)} />
        <Pill x={960} y={1000} t="A HUMBLING LOGIC PUZZLE" p={box(now, DC.to - 0.1, T2.y1966 - 0.1)} size={42} />
        <Pill x={960} y={1000} t="THE WASON SELECTION TASK" p={box(now, T2.task, T2.bright - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="EVEN BRIGHT STUDENTS FALL FOR IT" p={box(now, T2.bright, T2.wrong - 0.1)} size={40} />
        <Pill x={960} y={1000} t="ROUGHLY 9 IN 10 GET IT WRONG" p={box(now, T2.wrong, ACT2_END + 0.1)} size={42} fill="#ffd9d2" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const boardPortal = gateRect(BOARD2_KEYS, DA.from, 1920, BOARD.x - BOARD.w / 2, BOARD.y - BOARD.h / 2, BOARD.w, BOARD.h, 10);
const hallFramePortal = gateRect(HALL_KEYS, DB.to, HALL.w, HALL_FRAME.x, HALL_FRAME.y, HALL_FRAME.w, HALL_FRAME.h, 6);
const test2Portal = gateRect(HALL_KEYS, DC.from, HALL.w, HALL_DOOR.x, HALL_DOOR.y, HALL_DOOR.w, HALL_DOOR.h, 6);

export const ACT2_SCENES = [
  mkScene("lt-board2", A0, DA.from, Board2),
  crossScene("lt-dive-board", DA.from, DA.to, { outer: Board2, inner: Signal, portal: boardPortal, flash: null }),
  mkScene("lt-signal", DA.to, DB.from, Signal),
  crossScene("lt-pull-frame", DB.from, DB.to, { outer: Hall, inner: Signal, portal: hallFramePortal, reverse: true, flash: null }),
  mkScene("lt-hall", DB.to, DC.from, Hall),
  crossScene("lt-dive-test2", DC.from, DC.to, { outer: Hall, inner: Lecture, portal: test2Portal, openAt: 0.6, flash: null }), // tall door: slow opening
  mkScene("lt-lecture", DC.to, ACT2_END, Lecture),
];

export const ACT2_SFX: SfxCue[] = [
  cue(T2.imagining + 0.3, "pop-small"),
  cue(T2.full, "whoosh-soft"),
  cue(T2.stutter, "glitch", 0.28),
  cue(T2.friction + 0.1, "sparkle-twinkle", 0.55),
  cue(T2.breeze - 0.3, "camera-shutter", 0.6),
  cue(T2.blueNo, "pop"),
  cue(T2.yellowWait, "pop"),
  cue(T2.grown, "pop-small"),
  cue(T2.kid - 0.3, "camera-shutter", 0.6),
  cue(DA.from + 0.05, "whoosh"),
  cue(DA.to - 0.05, "pop"),
  cue(T2.reading, "click"),
  cue(T2.highway, "pop-small"),
  cue(PAN0 + 0.1, "whoosh-soft"),
  cue(T2.deliberate, "marker"),
  cue(T2.whenBlue + 0.2, "click"),
  cue(RACE, "car-zoom", 0.35),
  cue(T2.screams + 0.6, "pop"),
  cue(T2.acc - 0.3, "camera-shutter", 0.6),
  cue(T2.detector, "neuron-zap", 0.5),
  cue(T2.alarm, "siren-synth", 0.22),
  cue(BRAKE, "slam", 0.4),
  cue(T2.pfc + 0.3, "sparkle-twinkle", 0.55),
  cue(T2.force + 0.5, "pop"),
  cue(T2.pause, "pop-small"),
  cue(DB.from + 0.05, "whoosh"),
  cue(T2.effect, "pop"),
  cue(T2.point, "click"),
  cue(T2.zero, "marker"),
  cue(T2.zero + 0.3, "boing", 0.38),
  cue(T2.warmed, "pop-small"),
  cue(T2.move + 0.2, "whoosh-soft"),
  cue(T2.test2, "pop"),
  cue(DC.from + 0.05, "whoosh"),
  cue(T2.y1966 - 0.1, "pop"),
  cue(T2.wason - 0.2, "pop-small"),
  cue(T2.task, "click"),
  cue(T2.study, "pop-small"),
  cue(T2.ninety + 0.4, "swipe"),
  cue(T2.wrong, "pop"),
];
