// Story 17.3 · ACT 8 = PART 8, the LAST part ("When darvo is paired…" → "…it loses its power." + the 2 s fade).
// Claude, 2026-12-22. Opens in act7's OFFICE2 (the scene continues after the cut, Part 7 frames unchanged), then:
//  A  OFFICE2: chronic gaslighting (contradicted memory, hidden facts, dismissed emotions), the brain hands its REALITY
//     CHECK to the manipulator; Ethan stops trusting his eyes and ears → dive into the report on the desk →
//  B  JOURNAL: COUNTER-MOVE Level 8 — externalize your reality (WRITE IT DOWN: dates, exact quotes, facts; Flow s40),
//     refuse the bait ("DEFEND YOUR TONE?"), the core fact like a broken record, step out → through the EXIT door →
//  C  LOOKBACK: the eight levels on a ladder as spoken, one red thread through all of them, no magic / mind control /
//     superhuman intelligence, they work best when you are rushed (stopwatch), the chessboard (Flow s41) → dive →
//  D  SPEED: the ultimate shield is speed control — the dial swings to SLOW, the checklist (24 hours, facts outside the
//     room, gift ≠ ask, uniform ≠ logic, relief ≠ love), Flow s42 (+ clip); name the tactic → the strings on Ethan's
//     heart (Part 1's puppet heart) become visible and fall. The film fades to black (FILM_COMPLETE).
import React from "react";
import { ACT7_END, Office2 } from "./act7";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Pill, Screen } from "./lib/actui";
import { cue } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, PAL } from "./lib/cast";
import { Cloud, Sparkle, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { FEET, Shield } from "./lib/sets1";
import { OFF2 } from "./lib/sets7";
import {
  Bait,
  CheckBoard,
  FreeHeart,
  JRN,
  JRN_DOOR,
  JournalBack,
  LB,
  LB_GATE,
  LookbackBack,
  NotChips,
  Pad,
  Record,
  SPD,
  SpeedBack,
  SpeedDial,
  Stopwatch,
  TacticChips,
  Thread,
} from "./lib/sets8";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = 1019;
export const T8 = {
  gaslight: at("When darvo is paired", A),
  chronic: at("chronic gaslighting", A),
  contradict: at("contradicting your memory", A),
  hiding: at("hiding facts", A),
  dismissing: at("dismissing your emotions", A),
  outsource: at("outsource its own reality check", A),
  stopTrust: at("You stop trusting", A),
  eyes: at("eyes and ears", A),
  relying: at("relying on the manipulator", A),
  happenedEnd: endOf("what actually happened", A),
  counter8: at("The counter-move for Level Eight", A),
  habit: at("most important habit", A),
  externalize: at("externalize your reality", A),
  writeDown: at("Write things down", A),
  flip: at("flip the script", A),
  tone: at("defend your tone", A),
  bait: at("refuse to take the bait", A),
  repeat: at("Repeat the single core fact", A),
  record: at("broken record", A),
  stepOut: at("step out of the conversation", A),
  refuseEnd: endOf("refuse to engage with reality", A),
  lookBack: at("Look back down", A),
  soda: at("From a free", A),
  anchors: at("rigged anchors", A),
  yeses: at("tiny yeses", A),
  lies: at("repeated lies", A),
  uniforms: at("borrowed uniforms", A),
  crowds: at("manufactured crowds", A),
  bonding: at("intermittent bonding", A),
  darvo: at("darvo at Level Eight", A),
  thread: at("single thread", A),
  notOne: at("Not one of these tactics", A),
  almost: at("Almost every one", A),
  rushed: at("when you are rushed", A),
  pfc: at("prefrontal cortex", A),
  chessEnd: endOf("look at the chessboard", A),
  ultimate: at("So the ultimate shield", A),
  paranoia: at("is not paranoia", A),
  speed: at("It is speed control", A),
  slow: at("Slow the moment down", A),
  because: at("Because the exact second", A),
  name: at("name the tactic", A),
  invisible: at("stops being invisible", A),
  visible: at("becomes visible", A),
  power: at("loses its power", A),
};
const T8B = {
  dates: at("dates", T8.writeDown),
  quotes: at("exact quotes", T8.writeDown),
  facts: at("facts", at("exact quotes", T8.writeDown)),
  magic: at("magic", T8.notOne),
  mind: at("mind control", T8.notOne),
  superh: at("superhuman intelligence", T8.notOne),
  h24: at("Ask for", T8.slow),
  outside: at("Check the facts outside", T8.slow),
  gift: at("Separate the gift", T8.slow),
  uniform: at("the uniform from the logic", T8.slow),
  relief: at("the relief from the love", T8.slow),
};
const VO_END = endOf("loses its power", A);
export const ACT8_END = VO_END + 2.4; // the last 2 s fade to black (compositions FadeOut)

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const DV1 = { from: T8.happenedEnd - 0.15, to: T8.counter8 + 0.3 }; // into the report on the desk
const DV2 = { from: T8.refuseEnd - 0.1, to: T8.lookBack + 0.45 }; // through the EXIT door
const DV3 = { from: T8.chessEnd - 0.05, to: T8.ultimate + 0.3 }; // into the chessboard (Flow s41)

// ================================================================== A · OFFICE2 continued (gaslighting)
const REPORT = { x: 840, y: OFF2.desk.top - 90, w: 160, h: 96 } as const; // the report on the desk (world)
const OFF2B_KEYS: readonly CamKey[] = [
  [ACT7_END, 1.0, 960, 540],
  [DV1.from - 1.1, 1.0, 960, 540],
  [DV1.from, 1.6, REPORT.x + REPORT.w / 2, REPORT.y + REPORT.h / 2], // the report centred for the dive
];
const GAS = ["CONTRADICTED MEMORY", "HIDDEN FACTS", "DISMISSED EMOTIONS"] as const;
const Office2B: React.FC<{ readonly now: number }> = ({ now }) => {
  const fade = ease(now, T8.gaslight, T8.gaslight + 0.5);
  const coverIn = ease(now, T8.hiding - 0.1, T8.hiding + 0.5);
  const cover = coverIn * (1 - ease(now, DV1.from - 1.3, DV1.from - 0.8)); // slides in, fades out in place
  const gp = [pop(now, T8.contradict), pop(now, T8.hiding), pop(now, T8.dismissing)];
  const go = 1 - ease(now, DV1.from - 1.2, DV1.from - 0.8);
  const chipK = ease(now, T8.outsource + 0.7, T8.outsource + 1.9);
  const cx = 760 + (1010 - 760) * chipK;
  const rot = `rotate(-6 ${(OFF2.desk.x0 + OFF2.desk.x1) / 2} ${OFF2.desk.top - 40})`;
  return (
    <>
      <Office2 now={now} keys={OFF2B_KEYS} fade={fade}>
        {cover > 0.01 && (
          <L kind="props">
            <g transform={rot} opacity={Math.min(1, cover * 1.4)}>
              <rect x={REPORT.x - 10 + 220 * (1 - coverIn)} y={REPORT.y - 10} width={REPORT.w + 20} height={REPORT.h + 20} rx={8} fill="#8d99ae" stroke="#1f2430" strokeWidth={2.6} />
              <rect x={REPORT.x + 40 + 220 * (1 - coverIn)} y={REPORT.y - 24} width={70} height={18} rx={5} fill="#8d99ae" stroke="#1f2430" strokeWidth={2.2} />
            </g>
          </L>
        )}
        {go > 0.01 && (
          <L kind="overlay">
            <g opacity={go}>
              {GAS.map((t, i) =>
                gp[i] > 0.01 ? (
                  <g key={t} transform={`translate(${OFF2.steps.x} ${OFF2.steps.y0 + i * OFF2.steps.dy}) scale(${Math.min(1.06, gp[i])})`} opacity={Math.min(1, gp[i] * 1.5)}>
                    <rect x={-OFF2.steps.w / 2} y={-40} width={OFF2.steps.w} height={80} rx={16} fill="#ffe1dc" stroke="#1f2430" strokeWidth={2.6} />
                    <T x={0} y={11} t={t} size={30} c={PAL.navy} />
                  </g>
                ) : null,
              )}
            </g>
          </L>
        )}
        {/* the brain hands its reality check over: the chip floats from Ethan's side to the coworker's */}
        {now > T8.outsource - 0.1 && go > 0.01 && (
          <L kind="overlay">
            <g transform={`translate(${cx} 150) scale(${Math.min(1.06, pop(now, T8.outsource))})`} opacity={go}>
              <rect x={-165} y={-34} width={330} height={68} rx={14} fill={PAL.paper} stroke="#1f2430" strokeWidth={2.4} />
              <Mark x={-126} y={0} kind="tick" r={22} />
              <T x={22} y={11} t="REALITY CHECK" size={30} c={PAL.navy} />
            </g>
          </L>
        )}
        <Cloud x={280} y={168} w={250} h={140} p={box(now, T8.stopTrust, DV1.from - 1.0)} from={{ x: OFF2.ethanX - 50, y: 250 }}>
          {/* an eye and an ear, each with a question mark */}
          <g stroke="#1f2430" strokeWidth={3} fill="none">
            <path d="M 178 168 Q 212 140 246 168 Q 212 196 178 168 Z" fill="#ffffff" />
            <circle cx={212} cy={168} r={10} fill="#1f2430" />
            <path d="M 318 146 Q 346 140 350 166 Q 352 184 336 192 Q 328 196 330 206" />
            <path d="M 328 160 Q 338 160 336 172" />
          </g>
          <T x={262} y={160} t="?" size={34} c="#b23a2a" />
          <T x={378} y={160} t="?" size={34} c="#b23a2a" />
        </Cloud>
      </Office2>
      <Screen>
        <Pill x={960} y={1000} t="DARVO + CHRONIC GASLIGHTING" p={box(now, T8.gaslight + 0.35, T8.contradict - 0.1)} size={44} fill="#e9dcff" />
        <Pill x={960} y={1000} t="CONTRADICTING YOUR MEMORY" p={box(now, T8.contradict, T8.hiding - 0.1)} size={44} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="HIDING FACTS" p={box(now, T8.hiding, T8.dismissing - 0.1)} size={46} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="DISMISSING YOUR EMOTIONS" p={box(now, T8.dismissing, T8.outsource - 0.1)} size={44} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="YOUR BRAIN OUTSOURCES ITS REALITY CHECK" p={box(now, T8.outsource, T8.stopTrust - 0.1)} size={38} />
        <Pill x={960} y={1000} t="YOU STOP TRUSTING YOUR OWN EYES AND EARS" p={box(now, T8.stopTrust, T8.relying - 0.1)} size={36} />
        <Pill x={960} y={1000} t="THE MANIPULATOR TELLS YOU WHAT HAPPENED" p={box(now, T8.relying, DV1.from - 0.45)} size={36} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== B · JOURNAL (counter-move)
const WALK = { t0: T8.stepOut + 0.1, t1: DV2.from - 0.45 };
const JRN_KEYS: readonly CamKey[] = [
  [DV1.to, 1.0, 960, 540],
  [WALK.t0 + 0.1, 1.0, 960, 540],
  [DV2.from - 0.5, 1.15, 1900, 600],
  [DV2.from, 1.3, JRN.door.x, (JRN.door.top + FEET) / 2], // the EXIT door centred; Ethan already through it
];
const Journal: React.FC<{ readonly now: number }> = ({ now }) => {
  const w = walk(now, WALK.t0, WALK.t1, JRN.ethanX, JRN.door.x - 60);
  const walking = now > WALK.t0;
  const ethanO = 1 - ease(now, WALK.t1 - 0.3, WALK.t1 + 0.1);
  const open = ease(now, WALK.t1 - 0.7, WALK.t1 - 0.3);
  const rows = [ease(now, T8B.dates - 0.1, T8B.dates + 0.9), ease(now, T8B.quotes - 0.1, T8B.quotes + 0.9), ease(now, T8B.facts - 0.1, T8B.facts + 0.9)];
  const down = ease(now, T8.flip, T8.flip + 0.8) * (1 - ease(now, T8.bait + 1.3, T8.bait + 2.1));
  const arrow = box(now, T8.externalize, T8.writeDown + 1.2);
  const mood = now < T8.externalize ? "neutral" : now < T8.flip ? "happy" : now < T8.bait ? "worried" : "smug";
  const pulse = now > T8.repeat ? 1 + 0.05 * Math.max(0, Math.sin((now - T8.repeat) * 5.2)) : 1;
  return (
    <>
      <SafeShot now={now} keys={JRN_KEYS} worldW={JRN.w} shot="dl-journal">
        <JournalBack open={open} />
        <Pad rows={rows} />
        <FlowPic n={40} now={now} at={T8.writeDown} p={box(now, T8.writeDown - 0.2, T8.repeat - 0.4)} shape={{ kind: "rect", x: JRN.frame.x, y: JRN.frame.y, w: JRN.frame.w, h: JRN.frame.h, rx: 12 }} />
        <Record p={box(now, T8.repeat, WALK.t0 + 0.6)} spin={(now - T8.repeat) * 200} />
        {now > T8.repeat && now < WALK.t0 + 1.0 && (
          <L kind="overlay">
            <g transform={`translate(${JRN.disc.x} 125) scale(${Math.min(1.06, pop(now, T8.repeat + 0.3)) * pulse})`} opacity={Math.min(1, box(now, T8.repeat + 0.3, WALK.t0 + 0.6) * 1.5)}>
              <rect x={-200} y={-34} width={400} height={68} rx={14} fill="#d8ecff" stroke="#1f2430" strokeWidth={2.4} />
              <T x={0} y={11} t="THE REPORT IS MINE." size={30} c={PAL.navy} />
            </g>
          </L>
        )}
        {arrow > 0.01 && (
          <L kind="overlay">
            <path
              d={`M ${JRN.ethanX - 80} 300 Q ${(JRN.ethanX + JRN.pad.x + JRN.pad.w / 2) / 2 - 20} 210 ${JRN.pad.x + JRN.pad.w / 2 + 24} 300`}
              fill="none"
              stroke="#2563eb"
              strokeWidth={6}
              strokeDasharray="14 12"
              strokeDashoffset={-now * 60}
              opacity={Math.min(1, arrow * 1.5)}
            />
          </L>
        )}
        <Bait down={down} no={pop(now, T8.bait)} />
        {ethanO > 0.01 && (
          <Ethan x={w.x} y={FEET} scale={CAST_S} facing={walking ? 1 : -1} walkPhase={w.walkPhase} expression={mood} crossedArms={!walking && now > T8.bait} leftArm={!walking && now > T8.externalize && now < T8.flip ? 60 : undefined} opacity={ethanO} />
        )}
        <Shield x={JRN.ethanX} y={115} p={box(now, T8.counter8 + 0.3, T8.externalize - 0.2)} s={0.8} />
        <HostLive now={now} x={JRN.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="COUNTER-MOVE FOR LEVEL 8" p={box(now, DV1.to, T8.externalize - 0.1)} size={44} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="EXTERNALIZE YOUR REALITY" p={box(now, T8.externalize, T8.writeDown - 0.1)} size={46} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="WRITE IT DOWN RIGHT AFTER THE TALK" p={box(now, T8.writeDown, T8.flip - 0.1)} size={40} />
        <Pill x={960} y={1000} t="THEY FLIP THE SCRIPT ONTO YOUR TONE" p={box(now, T8.flip, T8.bait - 0.1)} size={40} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="REFUSE TO TAKE THE BAIT" p={box(now, T8.bait, T8.repeat - 0.1)} size={46} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="REPEAT THE ONE CORE FACT, LIKE A BROKEN RECORD" p={box(now, T8.repeat, T8.stepOut - 0.1)} size={34} fill="#d8ecff" />
        <Pill x={960} y={1000} t="…THEN STEP OUT OF THE CONVERSATION" p={box(now, T8.stepOut, DV2.from - 0.45)} size={40} />
      </Screen>
    </>
  );
};

// ================================================================== C · LOOKBACK (the eight levels)
const LB_KEYS: readonly CamKey[] = [
  [DV2.to, 1.0, 960, 540],
  [DV3.from - 0.9, 1.0, 960, 540],
  [DV3.from, 1.5, LB.frame.x, LB.frame.y], // the chessboard centred for the dive
];
const Lookback: React.FC<{ readonly now: number }> = ({ now }) => {
  const tp = [T8.soda, T8.anchors, T8.yeses, T8.lies, T8.uniforms, T8.crowds, T8.bonding, T8.darvo].map((t) => pop(now, t));
  const hideNot = T8.almost - 0.2;
  const mood = now < T8.thread ? "neutral" : now < T8.rushed ? "smug" : now < T8.pfc ? "worried" : "neutral";
  return (
    <>
      <SafeShot now={now} keys={LB_KEYS} worldW={LB.w} shot="dl-lookback">
        <LookbackBack />
        <TacticChips p={tp} />
        <Thread k={ease(now, T8.thread, T8.thread + 1.6)} glow={ease(now, T8.rushed, T8.rushed + 0.5)} />
        {/* Part 1's staircase still (the eight levels) holds the right column until the ✗ chips */}
        <FlowPic n={4} now={now} at={DV2.to} p={box(now, DV2.from + 0.4, T8.notOne - 0.4)} shape={{ kind: "rect", x: LB.frame.x, y: LB.frame.y, w: LB.frame.w, h: LB.frame.h, rx: 12 }} />
        <NotChips p={[box(now, T8B.magic, hideNot), box(now, T8B.mind, hideNot), box(now, T8B.superh, hideNot)]} />
        <Stopwatch p={box(now, T8.rushed - 0.3, T8.pfc - 0.25)} a={now * 900} />
        <FlowPic n={41} now={now} at={T8.pfc} p={ease(now, T8.pfc - 0.2, T8.pfc + 0.4)} shape={{ kind: "rect", x: LB.frame.x, y: LB.frame.y, w: LB.frame.w, h: LB.frame.h, rx: 12 }} />
        <Ethan x={LB.ethanX} y={FEET} scale={CAST_S} facing={-1} expression={mood} />
        <HostLive now={now} x={LB.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="LOOK BACK DOWN THE EIGHT LEVELS" p={box(now, DV2.to, T8.soda - 0.1)} size={44} />
        <Pill x={960} y={1000} t="LEVEL 1 → LEVEL 8" p={box(now, T8.soda, T8.thread - 0.1)} size={44} />
        <Pill x={960} y={1000} t="ONE THREAD CONNECTS ALL EIGHT" p={box(now, T8.thread, T8.notOne - 0.1)} size={44} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="NONE OF THEM NEEDS MAGIC" p={box(now, T8.notOne, T8.almost - 0.1)} size={44} />
        <Pill x={960} y={1000} t="THEY WORK BEST WHEN YOU ARE RUSHED" p={box(now, T8.almost, T8.pfc - 0.1)} size={42} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="…BEFORE YOUR PREFRONTAL CORTEX CAN STEP BACK" p={box(now, T8.pfc, DV3.from - 0.45)} size={36} />
      </Screen>
    </>
  );
};

// ================================================================== D · SPEED (finale)
const Speed: React.FC<{ readonly now: number }> = ({ now }) => {
  const dialO = 1 - ease(now, T8B.outside - 0.4, T8B.outside);
  const s42 = box(now, T8B.outside - 0.2, T8.because - 0.3);
  const fall = ease(now, T8.power, T8.power + 1.0);
  const free = ease(now, T8.power + 0.2, T8.power + 1.2);
  const mood = now < T8.speed ? "neutral" : now < T8.power ? "smug" : "happy";
  const tagO = pop(now, T8.name) * (1 - fall);
  return (
    <>
      <SafeShot now={now} keys={[[DV3.to, 1.0, 960, 540]]} worldW={1920} shot="dl-speed">
        <SpeedBack />
        <CheckBoard p={[pop(now, T8B.h24), pop(now, T8B.outside), pop(now, T8B.gift), pop(now, T8B.uniform), pop(now, T8B.relief)]} />
        {dialO > 0.01 && (
          <g opacity={dialO}>
            <SpeedDial p={ease(now, DV3.from + 0.3, DV3.to)} k={ease(now, T8.slow, T8.slow + 1.0)} label={pop(now, T8.speed - 0.1)} />
          </g>
        )}
        <FlowPic n={42} now={now} at={T8B.outside} p={s42} shape={{ kind: "rect", x: SPD.frame.x, y: SPD.frame.y, w: SPD.frame.w, h: SPD.frame.h, rx: 14 }} />
        <FreeHeart p={pop(now, T8.because)} str={ease(now, T8.invisible, T8.invisible + 0.8)} fall={fall} free={free} />
        {tagO > 0.01 && (
          <L kind="overlay">
            <g transform={`translate(${SPD.heart.x} 150) scale(${Math.min(1.06, tagO)})`} opacity={Math.min(1, tagO * 1.5)}>
              <rect x={-150} y={-34} width={300} height={68} rx={14} fill="#fff2a8" stroke="#1f2430" strokeWidth={2.4} />
              <T x={0} y={11} t="NAMED: DARVO" size={32} c={PAL.navy} />
            </g>
          </L>
        )}
        {[0, 1, 2, 3].map((k) => (
          <Sparkle key={k} x={SPD.heart.x + [-150, 150, -110, 120][k]} y={SPD.heart.y + [-90, -70, 60, 70][k]} r={22} p={box(now, T8.power + 0.4 + k * 0.12, ACT8_END)} c="#ff8fb1" />
        ))}
        <Ethan x={SPD.ethanX} y={FEET} scale={CAST_S} facing={1} expression={mood} />
        <Shield x={SPD.ethanX} y={115} p={box(now, T8.ultimate + 0.1, T8.because - 0.3)} s={0.8} />
        <HostLive now={now} x={SPD.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="THE ULTIMATE SHIELD, AT EVERY LEVEL…" p={box(now, DV3.to, T8.paranoia - 0.1)} size={42} />
        <Pill x={960} y={1000} t="…IS NOT PARANOIA" p={box(now, T8.paranoia, T8.speed - 0.1)} size={46} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="IT IS SPEED CONTROL" p={box(now, T8.speed, T8.slow - 0.1)} size={48} fill="#d8ecff" />
        <Pill x={960} y={1000} t="SLOW THE MOMENT DOWN" p={box(now, T8.slow, T8B.h24 - 0.1)} size={48} fill="#d8ecff" />
        <Pill x={960} y={1000} t="NAME THE TACTIC…" p={box(now, T8.name, T8.visible - 0.1)} size={46} fill="#fff2a8" />
        <Pill x={960} y={1000} t="…AND IT LOSES ITS POWER" p={box(now, T8.visible, ACT8_END + 1)} size={46} fill="#d8f5e6" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const reportPortal = gateRect(OFF2B_KEYS, DV1.from, 1920, REPORT.x, REPORT.y, REPORT.w, REPORT.h, 6);
const exitPortal = gateRect(JRN_KEYS, DV2.from, JRN.w, JRN_DOOR.x, JRN_DOOR.y, JRN_DOOR.w, JRN_DOOR.h, 6);
const chessPortal = gateRect(LB_KEYS, DV3.from, LB.w, LB_GATE.x, LB_GATE.y, LB_GATE.w, LB_GATE.h, 12);

export const ACT8_SCENES = [
  mkScene("dl-office2-b", ACT7_END, DV1.from, Office2B), // act7's office continues after the cut
  crossScene("dl-dive-report", DV1.from, DV1.to, { outer: Office2B, inner: Journal, portal: reportPortal }),
  mkScene("dl-journal", DV1.to, DV2.from, Journal),
  crossScene("dl-dive-exit", DV2.from, DV2.to, { outer: Journal, inner: Lookback, portal: exitPortal, openAt: 0.6, flash: null }),
  mkScene("dl-lookback", DV2.to, DV3.from, Lookback),
  crossScene("dl-dive-chess", DV3.from, DV3.to, { outer: Lookback, inner: Speed, portal: chessPortal }),
  mkScene("dl-speed", DV3.to, ACT8_END, Speed),
];

export const ACT8_SFX: SfxCue[] = [
  // A · office (gaslighting)
  cue(T8.gaslight + 0.35, "swipe", 0.5),
  cue(T8.contradict, "pop"),
  cue(T8.hiding, "swipe", 0.5),
  cue(T8.dismissing, "pop"),
  cue(T8.outsource, "pop-small"),
  cue(T8.outsource + 0.7, "whoosh-soft", 0.45),
  cue(T8.stopTrust, "pop-small"),
  cue(T8.relying, "click"),
  cue(DV1.from - 1.2, "swipe", 0.45),
  cue(DV1.from + 0.05, "whoosh-soft", 0.5),
  // B · journal
  cue(T8.counter8 + 0.3, "sparkle-twinkle", 0.45),
  cue(T8.externalize, "ding", 0.5),
  cue(T8B.dates - 0.1, "marker"),
  cue(T8B.quotes - 0.1, "marker"),
  cue(T8B.facts - 0.1, "marker"),
  cue(T8.writeDown - 0.2, "camera-shutter", 0.5),
  cue(T8.flip, "whoosh-soft", 0.45),
  cue(T8.bait, "pop"),
  cue(T8.repeat, "pop-small"),
  cue(T8.record, "click"),
  cue(T8.stepOut, "pop-small"),
  cue(DV2.from + 0.05, "whoosh-soft", 0.5),
  // C · lookback
  cue(T8.soda, "pop-small"),
  cue(T8.anchors, "click"),
  cue(T8.yeses, "pop-small"),
  cue(T8.lies, "click"),
  cue(T8.uniforms, "pop-small"),
  cue(T8.crowds, "click"),
  cue(T8.bonding, "pop-small"),
  cue(T8.darvo, "pop"),
  cue(T8.thread, "sparkle-twinkle", 0.45),
  cue(T8B.magic, "click"),
  cue(T8B.mind, "click"),
  cue(T8B.superh, "click"),
  cue(T8.rushed - 0.3, "clock-tick", 0.6),
  cue(T8.pfc - 0.2, "camera-shutter", 0.5),
  cue(DV3.from + 0.05, "whoosh-soft", 0.5),
  // D · speed (finale)
  cue(T8.ultimate + 0.1, "sparkle-twinkle", 0.45),
  cue(T8.paranoia, "pop-small"),
  cue(T8.speed - 0.1, "pop"),
  cue(T8.slow, "swipe", 0.45),
  cue(T8B.h24, "ding", 0.5),
  cue(T8B.outside, "notification", 0.5),
  cue(T8B.gift, "pop-small"),
  cue(T8B.uniform, "click"),
  cue(T8B.relief, "ding", 0.5),
  cue(T8.because, "pop"),
  cue(T8.name, "pop-small"),
  cue(T8.invisible, "neuron-zap", 0.35),
  cue(T8.power, "swipe", 0.5),
  cue(T8.power + 0.4, "heavenly-shimmer", 0.4),
];
