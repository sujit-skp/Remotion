// Story 17.2 · ACT 5 = PART 5 ("And ten cents is completely wrong…" → "…happening to you right this second.")
// Claude, 2026-12-21. Part 1–4 lessons kept (no wink, nothing on heads, ≥ 60 px edges, centred gateways, no-flash tall
// gateways, neon only round things that are there, FlowPic stills popped in with p, cue levels measured).
//  A  SHOP (Part 4's last place, drawn in act4: the slow maths on the maths card) → push onto the card → DIVE →
//  B  SYSTEMS — DANIEL KAHNEMAN (real photo, Commons CC BY-SA 2.0) → SYSTEM 1 (Flow s16: fast, lazy autopilot; $1.10 chops
//     into $1 + 10¢) → SYSTEM 2 (Flow s17 clip: slow calculator) → the 10¢ slides across and gets RUBBER-STAMPED →
//     push onto SYSTEM 2 → DIVE →
//  C  MIND — the pink brain sweats: "THE WORDING WAS UNFAIR!" ✗; Flow s18: it was a mirror; PEOPLE · MONEY · RISKS;
//     pause to wake up System 2 → PULL BACK into the hall frame →
//  D  HALL (TEST 4 door) — check your score ? / 3; TEST 4 · THE BLIND SPOT YOU SWEAR YOU DON'T HAVE → DIVE →
//  E  SCREENING ROOM — no maths this time; an experiment almost nobody believes; it's happening to you right now.
//     (Part 6 continues here: Simons & Chabris, 1999.)
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT4_END, DJ, SHOP_KEYS, Shop, T4B } from "./act4";
import { ARCHIVE } from "./archive";
import { Framed, Pill, Screen } from "./lib/actui";
import { Speech } from "./lib/bits";
import { Stamp, cue, mid } from "./lib/cards";
import { Brain, CAST_S, Ethan, HOST_S } from "./lib/cast";
import { T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { FEET, Trophy } from "./lib/sets1";
import { HALL, HALL_DOOR, HALL_FRAME, HallBack, TrophyCrack } from "./lib/sets2";
import { Chip } from "./lib/sets3";
import { SHOP } from "./lib/sets4";
import { BrainSweat, Label, MIND, MindBack, PlaySymbol, SCR, SYS, SYS_S2, ScreenBack, SystemsBack } from "./lib/sets5";
import { crossScene, gateRect } from "./lib/travel";
import { EraBadge } from "./lib/ui";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

const A4 = ACT4_END;
export const T5 = {
  why: T4B.why,
  nobel: at("Nobel Prize winning psychologist", A4),
  kahneman: at("Daniel Kahneman", A4),
  systems: at("what he called System One and System Two", A4),
  s1: at("System One is your fast", A4),
  hears: at("It hears", A4),
  chops: at("immediately chops the number", A4),
  confidence: at("with total confidence", A4),
  s2: at("System Two is your slow", A4),
  effort: at("Checking the math takes", A4),
  because: at("And because System One delivered", A4),
  shrugged: at("just shrugged", A4),
  stamped: at("rubber stamped it", A4),
  inside: at("Inside Ethans head", A4),
  unfair: at("insisting that the wording", A4),
  notUnfair: at("It was not unfair", A4),
  mirror: at("It was a mirror", A4),
  every: at("Every single day System One", A4),
  people: at("about people money and risks", A4),
  pauseW: at("deliberately pause to wake up", A4),
  signOff: at("you sign off on them", A4),
  check: at("Check your score", A4),
  three: at("We are three tests in", A4),
  howMany: at("How many have you actually passed", A4),
  ready: at("Now get ready for Test Number Four", A4),
  test4: at("Test Number Four", A4),
  noMath: at("I am not going to give you a math problem", A4),
  experiment: at("an experiment that almost nobody believes", A4),
  rightNow: at("happening to you right this second", A4),
};
export const ACT5_END = mid("right this second", "In nineteen ninety nine", T5.rightNow - 1);
/** Part 6 opens in this screening room: 1999 + Flow s19 (Harvard) on the screen, then the camera dives into it (DN). */
export const P6_1999 = at("In nineteen ninety nine", ACT5_END - 1);
export const DN = { from: at("psychologists Daniel Simons", ACT5_END) - 0.35, to: at("psychologists Daniel Simons", ACT5_END) + 0.85 } as const;

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const DK = { from: T5.inside - 0.35, to: T5.inside + 0.85 }; // into SYSTEM 2's frame
const DL = { from: T5.check - 0.55, to: T5.check + 0.65 }; // pull back into the hall frame
const DM = { from: endOf("you swear you dont have", A4) - 0.1, to: endOf("you swear you dont have", A4) + 1.1 }; // TEST 4 door

// ================================================================== B · SYSTEMS
const SYS_KEYS: readonly CamKey[] = [
  [DJ.to, 1.0, 960, 540],
  [DK.from - 1.2, 1.0, 960, 540],
  [DK.from, 1.5, SYS.s2.x, SYS.s2.y], // SYSTEM 2 centred (within ~60 px) before the dive
];
const PASS = { from: T5.shrugged - 0.6, to: T5.shrugged + 0.4 };
const Systems: React.FC<{ readonly now: number }> = ({ now }) => {
  const kp = box(now, T5.kahneman - 0.3, T5.s1 - 0.35);
  const s1o = Math.min(1, pop(now, T5.s1 - 0.1));
  const s2o = Math.min(1, pop(now, T5.s2 - 0.1));
  const split = ease(now, T5.chops, T5.chops + 0.5);
  const pass = ease(now, PASS.from, PASS.to);
  const tenX = SYS.s1.x + 110 * split + (SYS.s2.x - (SYS.s1.x + 110)) * pass;
  return (
    <>
      <SafeShot now={now} keys={SYS_KEYS} worldW={1920} shot="lt-systems">
        <SystemsBack s1o={s1o} s2o={s2o} />
        {/* the question fills the room until Kahneman appears (no empty set after the dive) */}
        <Label x={960} y={330} t="HALF OF HARVARD & MIT" fill="#e0312b" size={60} p={box(now, DJ.to - 0.35, T5.kahneman - 0.7)} />
        <Label x={960} y={460} t="GOT BASIC SUBTRACTION WRONG?" fill="#4a4e69" size={40} p={box(now, DJ.to + 0.4, T5.kahneman - 0.7)} />
        <HostLive now={now} x={120} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" />
        {kp > 0.01 && <Framed item={ARCHIVE.kahneman} x={SYS.photo.x} y={SYS.photo.y} w={SYS.photo.w} h={SYS.photo.h} p={kp} t={(now - T5.kahneman) / 8} label="DANIEL KAHNEMAN (REAL)" />}
        {s1o > 0.01 && <FlowPic n={16} now={now} at={T5.s1 - 0.1} shape={{ kind: "rect", x: SYS.s1.x, y: SYS.s1.y, w: SYS.s1.w, h: SYS.s1.h, rx: 12 }} p={s1o} />}
        {s2o > 0.01 && <FlowPic n={17} now={now} at={T5.stamped - 4} shape={{ kind: "rect", x: SYS.s2.x, y: SYS.s2.y, w: SYS.s2.w, h: SYS.s2.h, rx: 12 }} p={s2o} zoom={1.3} />}
        <Label x={SYS.s1.x} y={SYS.labelY} t="SYSTEM 1" fill="#f08a24" size={46} p={s1o} />
        <Label x={SYS.s1.x} y={SYS.subY} t="FAST · LAZY · AUTOPILOT" fill="#4a4e69" size={26} p={pop(now, T5.s1 + 0.4)} />
        <Label x={SYS.s2.x} y={SYS.labelY} t="SYSTEM 2" fill="#2563eb" size={46} p={s2o} />
        <Label x={SYS.s2.x} y={SYS.subY} t="SLOW · EFFORTFUL · CALCULATOR" fill="#4a4e69" size={26} p={pop(now, T5.s2 + 0.4)} />
        {/* $1.10 chopped into $1.00 + 10¢; the 10¢ slides across and is rubber-stamped */}
        {now > T5.hears && now < T5.chops + 0.05 && <Chip x={SYS.s1.x} y={SYS.rowY} t="$1.10" fill="#4a4e69" p={pop(now, T5.hears)} size={36} />}
        {now >= T5.chops && <Chip x={SYS.s1.x - 110 * split} y={SYS.rowY} t="$1.00" fill="#4a4e69" p={1} size={36} />}
        {now >= T5.chops && <Chip x={tenX} y={SYS.rowY} t="10¢" fill={now > T5.confidence ? "#f08a24" : "#4a4e69"} p={1} size={36} />}
        <Chip x={SYS.s2.x} y={SYS.rowY} t="TAKES EFFORT" fill="#2563eb" p={box(now, T5.effort, PASS.from - 0.2)} size={30} />
        <Stamp now={now} at={T5.stamped + 0.1} x={SYS.s2.x + 10} y={SYS.rowY - 6} t="APPROVED" rot={-8} size={40} out={DK.from - 1.25} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="WHY DID HALF OF HARVARD & MIT GET IT WRONG?" p={box(now, DJ.to - 0.05, T5.nobel - 0.1)} size={38} />
        <Pill x={960} y={1000} t="NOBEL PRIZE-WINNING PSYCHOLOGIST" p={box(now, T5.nobel, T5.systems - 0.1)} size={42} />
        <Pill x={960} y={1000} t="SYSTEM 1 AND SYSTEM 2" p={box(now, T5.systems, T5.s1 - 0.1)} size={46} fill="#fff2a8" />
        <Pill x={960} y={1000} t="FAST, LAZY, INTUITIVE" p={box(now, T5.s1, T5.chops - 0.1)} size={44} />
        <Pill x={960} y={1000} t="$1.10 → $1 + 10¢" p={box(now, T5.chops, T5.confidence - 0.1)} size={46} />
        <Pill x={960} y={1000} t="TOTAL CONFIDENCE" p={box(now, T5.confidence, T5.s2 - 0.1)} size={46} fill="#ffe2c4" />
        <Pill x={960} y={1000} t="SLOW, ANALYTICAL, EFFORTFUL" p={box(now, T5.s2, T5.effort - 0.1)} size={44} />
        <Pill x={960} y={1000} t="CHECKING TAKES A LITTLE EFFORT" p={box(now, T5.effort, T5.because - 0.1)} size={42} />
        <Pill x={960} y={1000} t="10¢ ARRIVED FAST AND SMOOTH" p={box(now, T5.because, T5.stamped - 0.1)} size={42} />
        <Pill x={960} y={1000} t="RUBBER-STAMPED, NOT CHECKED" p={box(now, T5.stamped, DK.from - 1.3)} size={42} fill="#ffd9d2" />
      </Screen>
    </>
  );
};

// ================================================================== C · MIND (inside Ethan's head)
const MIND_KEYS: readonly CamKey[] = [[DK.to, 1.0, 960, 540]];
const BRAIN_S = 2.0; // top of the brain ≈ FEET − 290 × 2 = 325
const UNFAIR_BUBBLE = { x: MIND.brainX, y: 200, tx: MIND.brainX, ty: 318 } as const; // above the brain, ≥ 60 px from the top
const WRONG3 = ["PEOPLE", "MONEY", "RISKS"] as const;
const Mind: React.FC<{ readonly now: number }> = ({ now }) => {
  const mirrorO = Math.min(1, pop(now, T5.mirror - 0.2));
  const wave = Math.sin(now * 6);
  return (
    <>
      <SafeShot now={now} keys={MIND_KEYS} worldW={1920} shot="lt-mind">
        <MindBack mirrorO={mirrorO} />
        <Brain x={MIND.brainX} y={FEET} scale={BRAIN_S} mood={now > T5.mirror ? "shock" : "worried"} rightArm={125 + 18 * wave} leftArm={125 - 18 * wave} />
        <BrainSweat x={MIND.brainX} y={FEET} s={BRAIN_S} now={now} on={1 - ease(now, T5.mirror, T5.mirror + 0.6)} />
        {mirrorO > 0.01 && <FlowPic n={18} now={now} at={T5.mirror - 0.2} shape={{ kind: "rect", x: MIND.mirror.x, y: MIND.mirror.y, w: MIND.mirror.w, h: MIND.mirror.h, rx: 12 }} p={mirrorO} />}
        <Speech x={UNFAIR_BUBBLE.x} y={UNFAIR_BUBBLE.y} lines={["THE WORDING", "WAS UNFAIR!"]} tx={UNFAIR_BUBBLE.tx} ty={UNFAIR_BUBBLE.ty} p={box(now, T5.unfair, T5.mirror - 0.2)} size={40} />
        <L kind="overlay">{now > T5.notUnfair && now < T5.mirror - 0.2 && <Mark x={UNFAIR_BUBBLE.x + 170} y={UNFAIR_BUBBLE.y - 60} kind="cross" r={38 * Math.min(1, pop(now, T5.notUnfair))} />}</L>
        {WRONG3.map((w, i) => (
          <Chip key={w} x={MIND.mirror.x - 200 + i * 200} y={MIND.chipsY} t={w} fill="#e0312b" p={box(now, T5.people + i * 0.35)} size={30} />
        ))}
        <Chip x={MIND.mirror.x} y={MIND.chipsY + 100} t="PAUSE · WAKE UP SYSTEM 2" fill="#16a34a" p={box(now, T5.pauseW + 0.3)} size={30} />
        <HostLive now={now} x={MIND.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T5.mirror && now < T5.mirror + 1.2 ? "surprised" : "happy"} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="INSIDE ETHAN'S HEAD" p={box(now, DK.to - 0.05, T5.unfair - 0.1)} size={44} />
        <Pill x={960} y={1000} t="SWEATING · BLAMING THE QUESTION" p={box(now, T5.unfair, T5.notUnfair - 0.1)} size={42} />
        <Pill x={960} y={1000} t="IT WAS NOT UNFAIR" p={box(now, T5.notUnfair, T5.mirror - 0.1)} size={46} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="IT WAS A MIRROR" p={box(now, T5.mirror, T5.every - 0.1)} size={50} fill="#fff2a8" />
        <Pill x={960} y={1000} t="FAST, EFFORTLESS, WRONG" p={box(now, T5.every, T5.pauseW - 0.1)} size={44} />
        <Pill x={960} y={1000} t="UNLESS YOU PAUSE" p={box(now, T5.pauseW, T5.signOff - 0.1)} size={46} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="YOU SIGN OFF WITHOUT NOTICING" p={box(now, T5.signOff, DL.from - 0.35)} size={42} />
      </Screen>
    </>
  );
};

// ================================================================== D · HALL (TEST 4)
const HALL5_KEYS: readonly CamKey[] = [
  [DL.to, 1.0, 960, 540],
  [T5.ready + 0.2, 1.0, 960, 540],
  [DM.from, 1.2, HALL.door.x, 600], // the TEST 4 door CENTRED; Ethan beside it
];
const SysArt: React.FC = () => (
  <L kind="props">
    <g>
      <rect x={HALL.frame.x - 270} y={HALL.frame.y - 60} width={250} height={120} rx={24} fill="#f08a24" stroke="#1b1b1b" strokeWidth={3} />
      <T x={HALL.frame.x - 145} y={HALL.frame.y + 14} t="SYSTEM 1" size={40} c="#ffffff" />
      <rect x={HALL.frame.x + 20} y={HALL.frame.y - 60} width={250} height={120} rx={24} fill="#2563eb" stroke="#1b1b1b" strokeWidth={3} />
      <T x={HALL.frame.x + 145} y={HALL.frame.y + 14} t="SYSTEM 2" size={40} c="#ffffff" />
    </g>
  </L>
);
const Hall5: React.FC<{ readonly now: number }> = ({ now }) => {
  const w = walk(now, T5.ready + 0.4, DM.from - 0.3, HALL.ethanX, HALL.door.x - HALL.door.w / 2 - 190);
  return (
    <>
      <SafeShot now={now} keys={HALL5_KEYS} worldW={HALL.w} shot="lt-hall5">
        <HallBack door={{ label: "TEST 4", color: "#0ea5a4" }} frameArt={<SysArt />} />
        <L kind="props">
          <Trophy x={HALL.shelf.x} y={HALL.shelf.y} s={1} />
          <TrophyCrack x={HALL.shelf.x} y={HALL.shelf.y} s={1} p={1} />
        </L>
        <L kind="overlay">
          <T x={HALL.board.x} y={HALL.board.y - 6} t="TESTS 1 – 3" size={34} c="#ffd23f" />
          <T x={HALL.board.x} y={HALL.board.y + 96} t="? / 3" size={92} c="#ffffff" />
        </L>
        <Ethan x={w.x} y={FEET} scale={CAST_S} facing={1} walkPhase={w.walkPhase} expression="worried" sweat={1} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="CHECK YOUR SCORE" p={box(now, DL.to - 0.1, T5.three - 0.1)} size={46} />
        <Pill x={960} y={1000} t="THREE TESTS IN" p={box(now, T5.three, T5.howMany - 0.1)} size={44} />
        <Pill x={960} y={1000} t="HOW MANY HAVE YOU PASSED?" p={box(now, T5.howMany, T5.test4 - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="TEST 4 · THE BLIND SPOT YOU SWEAR YOU DON'T HAVE" p={box(now, T5.test4, DM.from - 0.4)} size={38} fill="#cdf3f1" />
      </Screen>
    </>
  );
};

// ================================================================== E · SCREENING ROOM
const SCR_KEYS: readonly CamKey[] = [[DM.to, 1.0, 960, 540]];
export const Screening: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <SafeShot now={now} keys={SCR_KEYS} worldW={1920} shot="lt-screen">
      <ScreenBack />
      <PlaySymbol pulse={0.5 + 0.5 * Math.sin(now * 3)} o={1 - ease(now, ACT5_END + 0.4, ACT5_END + 0.9)} />
      {now > ACT5_END + 0.3 && <FlowPic n={19} now={now} at={ACT5_END + 0.4} shape={{ kind: "rect", x: SCR.screen.x, y: SCR.screen.y, w: 900, h: 506, rx: 8 }} p={pop(now, ACT5_END + 0.4)} />}
      <HostLive now={now} x={SCR.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" />
      <Ethan x={SCR.ethanX} y={FEET} scale={CAST_S} facing={-1} expression="worried" />
    </SafeShot>
    <Screen>
      <Pill x={960} y={1000} t="NO MATH PROBLEM THIS TIME" p={box(now, Math.max(DM.to - 0.05, T5.noMath), T5.experiment - 0.1)} size={44} />
      <Pill x={960} y={1000} t="AN EXPERIMENT ALMOST NOBODY BELIEVES" p={box(now, T5.experiment, T5.rightNow - 0.1)} size={40} fill="#fff2a8" />
      <Pill x={960} y={1000} t="IT'S HAPPENING TO YOU RIGHT NOW" p={box(now, T5.rightNow, ACT5_END + 0.4)} size={42} fill="#ffd9d2" />
      <EraBadge text="1999" pop={box(now, P6_1999 - 0.1)} />
    </Screen>
  </>
);

// ------------------------------------------------------------------ scene list
const mathPortal = gateRect(SHOP_KEYS, DJ.from, 1920, SHOP.pic.x - SHOP.pic.w / 2, SHOP.pic.y - SHOP.pic.h / 2, SHOP.pic.w, SHOP.pic.h, 12);
const s2Portal = gateRect(SYS_KEYS, DK.from, 1920, SYS_S2.x, SYS_S2.y, SYS_S2.w, SYS_S2.h, 12);
const hallFrame5 = gateRect(HALL5_KEYS, DL.to, HALL.w, HALL_FRAME.x, HALL_FRAME.y, HALL_FRAME.w, HALL_FRAME.h, 6);
const test4Portal = gateRect(HALL5_KEYS, DM.from, HALL.w, HALL_DOOR.x, HALL_DOOR.y, HALL_DOOR.w, HALL_DOOR.h, 6);

export const ACT5_SCENES = [
  mkScene("lt-shop-b", A4, DJ.from, Shop),
  crossScene("lt-dive-math", DJ.from, DJ.to, { outer: Shop, inner: Systems, portal: mathPortal, openAt: 0.7, flash: null }),
  mkScene("lt-systems", DJ.to, DK.from, Systems),
  crossScene("lt-dive-s2", DK.from, DK.to, { outer: Systems, inner: Mind, portal: s2Portal, openAt: 0.7, flash: null }),
  mkScene("lt-mind", DK.to, DL.from, Mind),
  crossScene("lt-pull-frame5", DL.from, DL.to, { outer: Hall5, inner: Mind, portal: hallFrame5, reverse: true, flash: null }),
  mkScene("lt-hall5", DL.to, DM.from, Hall5),
  crossScene("lt-dive-test4", DM.from, DM.to, { outer: Hall5, inner: Screening, portal: test4Portal, openAt: 0.6, flash: null }),
  mkScene("lt-screen", DM.to, ACT5_END, Screening),
];

export const ACT5_SFX: SfxCue[] = [
  // shop (drawn in act4): the slow maths
  cue(T4B.wrong, "pop", 0.6), // Part 5 v1: 9.4 dB under the voice at part05 0:00.4 (rule ≥ 10) — code fix only
  cue(T4B.slowly, "click"),
  cue(T4B.if10, "pop-small"),
  cue(T4B.add, "marker"),
  cue(T4B.tooHigh, "boing", 0.35),
  cue(T4B.five, "sparkle-twinkle", 0.5),
  cue(T4B.if5, "pop-small"),
  cue(T4B.sum, "pop"),
  cue(DJ.from - 1.4, "whoosh-soft"),
  cue(DJ.from + 0.05, "whoosh", 0.7),
  // systems
  cue(T5.kahneman - 0.3, "camera-shutter", 0.6),
  cue(T5.s1 - 0.1, "pop"),
  cue(T5.hears, "pop-small"),
  cue(T5.chops, "swipe"),
  cue(T5.confidence, "pop-small"),
  cue(T5.s2 - 0.1, "pop"),
  cue(T5.effort, "click"),
  cue(PASS.from, "whoosh-soft"),
  cue(T5.stamped + 0.1, "slam", 0.35),
  cue(DK.from - 1.2, "whoosh-soft"),
  cue(DK.from + 0.05, "whoosh", 0.7),
  // mind
  cue(T5.unfair, "pop"),
  cue(T5.notUnfair, "marker"),
  cue(T5.mirror - 0.2, "camera-shutter", 0.6),
  cue(T5.people, "pop-small"),
  cue(T5.people + 0.35, "pop-small"),
  cue(T5.people + 0.7, "pop-small"),
  cue(T5.pauseW + 0.3, "sparkle-twinkle", 0.5),
  cue(DL.from + 0.05, "whoosh", 0.7),
  // hall
  cue(T5.check, "click"),
  cue(T5.ready + 0.2, "whoosh-soft"),
  cue(T5.test4, "pop"),
  cue(DM.from + 0.05, "whoosh", 0.7),
  // screening room
  cue(T5.experiment, "pop"),
  cue(T5.rightNow, "neuron-zap", 0.4),
];
