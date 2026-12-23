// Story 17.3 · ACT 7 = PART 7 ("During the cold phase…" → "…to calm down the person who wronged him.")
// Claude, 2026-12-22. Opens at act6's slot machine (cold phase, scrap of warmth, hooked on the cycle), then:
//  A  dive into the reels → PATTERN: COUNTER-MOVE — the chart's rare highs vs consistency, "not love, a hook" (Flow s36);
//     LEVEL 8 door → dive →
//  B  LADDER: the top rung, trust in your own mind cracks; Freyd 1997 (plain figure, photo not searched), Flow s37, DARVO
//     → dive into the board →
//  C  OFFICE2: the coworker who took credit (report "by ETHAN"), Flow s38; DENY / ATTACK / REVERSE (his quoted lines);
//     Ethan's working memory floods (guilt, confusion, adrenaline); Ethan apologizes (Flow s39).
//     (Part 8 continues here: "When darvo is paired with chronic gaslighting…")
import React from "react";
import { ACT6_END, SLOT_KEYS, SLOT_OUT, Slot, T6B } from "./act6";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Pill, Screen } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue, mid } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, NameTag, PAL, Toon } from "./lib/cast";
import { Cloud, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { mkScene } from "./lib/scene";
import { FEET, STEP_C, Shield } from "./lib/sets1";
import { SLOT } from "./lib/sets6";
import { DarvoBoard, LAD, LAD_GATE, Ladder, LadderBack, OFF2, Office2Back, PATT, PATT_DOOR, PatternBack, PatternChart, StepCards } from "./lib/sets7";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = 905;
export const T7 = {
  counter7: at("The counter-move for Level Seven", A),
  highs: at("rare highs", A),
  pattern: at("by its pattern", A),
  consistency: at("Consistency is the baseline", A),
  kindness: at("kindness only shows up", A),
  hook: at("that is a hook", A),
  finally: at("Finally, we arrive", A),
  level8: at("Level Eight", A),
  erosionEnd: endOf("Reality Erosion", A),
  ladder: at("top of the ladder", A),
  oneArg: at("win one argument", A),
  trustMind: at("trust in your own mind", A),
  y1997: at("nineteen ninety-seven", A),
  freyd: at("Jennifer Freyd", A),
  threeStep: at("three-step defense", A),
  redHanded: at("caught red-handed", A),
  named: at("She named it", A),
  denyAttack: at("Deny, Attack", A),
  reverse: at("Reverse Victim and Offender", A),
  watch: at("Watch how it plays out", A),
  lie: at("undeniable lie", A),
  credit: at("took credit for his work", A),
  promise: at("broke a major promise", A),
  calmly: at("Ethan calmly brings it up", A),
  step1: at("Step one", A),
  deadEye: at("dead in the eye", A),
  never: at("I never said that", A),
  step2: at("Step two", A),
  credib: at("attacks his credibility", A),
  paranoid: at("always so paranoid", A),
  step3: at("Step three", A),
  cracks: at("voice cracks", A),
  cantBelieve: at("I can't believe you", A),
  hurting: at("You're the one hurting me", A),
  memory: at("working memory", A),
  grievance: at("legitimate grievance", A),
  guilt: at("guilt, confusion", A),
  apologizing: at("the one apologizing", A),
};
export const ACT7_END = mid("person who wronged him", "When darvo is paired", 1010);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const D1 = SLOT_OUT; // into the reels
const D2 = { from: T7.erosionEnd - 0.1, to: T7.erosionEnd + 1.0 }; // through the LEVEL 8 door
const D3 = { from: T7.watch - 0.55, to: T7.watch + 0.55 }; // into the DARVO board

// ================================================================== A · PATTERN
const PATT_KEYS: readonly CamKey[] = [
  [D1.to, 1.0, 960, 540],
  [T7.finally - 0.1, 1.0, 960, 540],
  [D2.from, 1.25, PATT.door.x, 600], // the LEVEL 8 door centred; nobody in front of it
];
const Pattern: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <SafeShot now={now} keys={PATT_KEYS} worldW={PATT.w} shot="dl-pattern">
      <PatternBack />
      <PatternChart a={ease(now, D1.to, T7.highs + 0.6)} b={ease(now, T7.consistency, T7.consistency + 1.2)} hi={pop(now, T7.highs)} />
      <FlowPic n={36} now={now} at={D1.to} p={ease(now, D1.from + 0.3, D1.to)} shape={{ kind: "rect", x: PATT.frame.x, y: PATT.frame.y, w: PATT.frame.w, h: PATT.frame.h, rx: 12 }} />
      <Ethan x={PATT.ethanX} y={FEET} scale={CAST_S} facing={-1} expression={now < T7.consistency ? "neutral" : "smug"} crossedArms={now > T7.hook} />
      <Shield x={PATT.ethanX} y={115} p={box(now, T7.counter7 + 0.3, T7.finally - 0.3)} s={0.8} />
    </SafeShot>
    <Screen>
      <Pill x={960} y={1000} t="COUNTER-MOVE: JUDGE THE PATTERN…" p={box(now, D1.to, T7.highs - 0.1)} size={42} fill="#d8f5e6" />
      <Pill x={960} y={1000} t="…NOT THE RARE HIGHS" p={box(now, T7.highs, T7.consistency - 0.1)} size={44} />
      <Pill x={960} y={1000} t="CONSISTENCY IS THE BASELINE OF SAFETY" p={box(now, T7.consistency, T7.kindness - 0.1)} size={40} fill="#d8ecff" />
      <Pill x={960} y={1000} t="KINDNESS ONLY AFTER THE HURT?" p={box(now, T7.kindness, T7.hook - 0.1)} size={42} />
      <Pill x={960} y={1000} t="THAT IS NOT LOVE. THAT IS A HOOK." p={box(now, T7.hook, T7.finally - 0.1)} size={42} fill="#ffd9d2" />
      <Pill x={960} y={1000} t="LEVEL 8 · REALITY EROSION" p={box(now, T7.finally, D2.from - 0.45)} size={48} fill={STEP_C[7]} />
    </Screen>
  </>
);

// ================================================================== B · LADDER + FREYD
const LAD_KEYS: readonly CamKey[] = [
  [D2.to, 1.0, 960, 540],
  [T7.y1997 - 0.3, 1.0, 960, 540],
  [T7.y1997 + 1.1, 1.0, LAD.camB, 540],
  [T7.reverse + 0.4, 1.0, LAD.camB, 540],
  [D3.from, 1.35, LAD.board.x, LAD.board.y], // the DARVO board centred for the dive
];
const CLX = 630; // the MY OWN MEMORY? cloud, clear of the ladder (x 220–380)
const LadderScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const crack = ease(now, T7.trustMind, T7.trustMind + 0.8);
  return (
    <>
      <SafeShot now={now} keys={LAD_KEYS} worldW={LAD.w} shot="dl-ladder">
        <LadderBack />
        <Ladder top={pop(now, T7.ladder)} />
        <FlowPic n={37} now={now} at={D2.to} p={ease(now, D2.from + 0.5, D2.to)} shape={{ kind: "rect", x: LAD.frame.x, y: LAD.frame.y, w: LAD.frame.w, h: LAD.frame.h, rx: 12 }} />
        <Ethan x={LAD.ethanX} y={FEET} scale={CAST_S} facing={1} expression={now < T7.trustMind ? "worried" : "shock"} />
        <Cloud x={CLX} y={200} w={330} h={150} p={box(now, T7.oneArg, T7.y1997 - 0.4)} from={{ x: LAD.ethanX - 40, y: 250 }}>
          <T x={CLX} y={192} t="MY OWN" size={30} c={PAL.navy} />
          <T x={CLX} y={230} t="MEMORY?" size={30} c={PAL.navy} />
          {crack > 0.01 && <path d={`M ${CLX - 70} ${150} L ${CLX - 70 + 60 * crack} ${190} L ${CLX - 30 + 30 * crack} ${215} L ${CLX + 20 + 60 * crack} ${260}`} fill="none" stroke="#b23a2a" strokeWidth={5} strokeLinecap="round" />}
        </Cloud>
        <Toon x={LAD.freydX} y={FEET} scale={CAST_S * Math.min(1.04, pop(now, T7.freyd - 0.2))} facing={1} body="dress" color="#ff9fb2" hair="bangs" hairColor="#c08a4a" glasses headShape="oval" expression="neutral" rightArm={40} blinkOffset={27} />
        {now > T7.freyd - 0.1 && now < T7.denyAttack && <NameTag x={LAD.freydX} y={130} name="JENNIFER FREYD" sub="UNIVERSITY OF OREGON · 1997" />}
        <DarvoBoard p={[ease(now, T7.denyAttack - 0.2, T7.denyAttack + 0.3), ease(now, T7.denyAttack + 0.8, T7.denyAttack + 1.3), ease(now, T7.reverse - 0.1, T7.reverse + 0.4)]} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="THE TOP OF THE LADDER" p={box(now, D2.to, T7.oneArg - 0.1)} size={44} />
        <Pill x={960} y={1000} t="NOT ONE ARGUMENT: YOUR TRUST IN YOUR OWN MIND" p={box(now, T7.oneArg, T7.y1997 - 0.1)} size={36} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="A 3-STEP DEFENSE WHEN CAUGHT RED-HANDED" p={box(now, T7.threeStep, T7.named - 0.1)} size={38} />
        <Pill x={960} y={1000} t="DENY · ATTACK · REVERSE VICTIM AND OFFENDER" p={box(now, T7.named, D3.from - 0.45)} size={36} fill="#e9dcff" />
      </Screen>
    </>
  );
};

// ================================================================== C · OFFICE2 (the DARVO skit)
export const OFF2_KEYS: readonly CamKey[] = [[D3.to, 1.0, 960, 540]];
/** Part 8 continues this scene after the cut: `keys` (camera), `fade` (0–1 hides the DARVO cards + Flow s39) and
 *  `children` (extra world-space layers) default to Part 7's picture. */
export const Office2: React.FC<{ readonly now: number; readonly keys?: readonly CamKey[]; readonly fade?: number; readonly children?: React.ReactNode }> = ({ now, keys = OFF2_KEYS, fade = 0, children }) => {
  const on = now < T7.step1 ? -1 : now < T7.step2 ? 0 : now < T7.step3 ? 1 : now < T7.memory ? 2 : -1;
  const eMood = now < T7.step1 ? "neutral" : now < T7.step3 ? "worried" : now < T7.apologizing ? "shock" : "sad";
  const cMood = now < T7.step2 ? "smug" : now < T7.step3 ? "angry" : now < T7.memory ? "sad" : "smug";
  const s38 = box(now, T7.calmly - 0.3, T7.memory - 0.6);
  return (
    <>
      <SafeShot now={now} keys={keys} worldW={1920} shot="dl-office2">
        <Office2Back />
        <FlowPic n={38} now={now} at={T7.calmly} p={s38} shape={{ kind: "rect", x: OFF2.frame.x, y: OFF2.frame.y, w: OFF2.frame.w, h: OFF2.frame.h, rx: 12 }} />
        <FlowPic n={39} now={now} at={T7.apologizing} p={ease(now, T7.apologizing, T7.apologizing + 0.5) * (1 - fade)} shape={{ kind: "rect", x: OFF2.frame.x, y: OFF2.frame.y, w: OFF2.frame.w, h: OFF2.frame.h, rx: 12 }} />
        <Ethan x={OFF2.ethanX} y={FEET} scale={CAST_S} facing={1} expression={eMood} sweat={now > T7.step3 ? 1 : 0} />
        <Toon x={OFF2.coworkerX} y={FEET} scale={CAST_S} facing={-1} body="shirt" color="#2b2d42" trousers="#4a4e69" hair="messy" hairColor="#1f1f1f" headShape="square" expression={cMood} rightArm={now > T7.step2 && now < T7.step3 ? 70 : 20} blinkOffset={19} />
        {fade < 0.99 && (
          <g opacity={1 - fade}>
            <StepCards p={[pop(now, T7.step1), pop(now, T7.step2), pop(now, T7.step3)]} on={on} />
          </g>
        )}
        <HostLive now={now} x={OFF2.steps.x + 160} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T7.step3 ? "surprised" : "happy"} />
        <Speech x={OFF2.coworkerX} y={120} lines={["I never said that.", "You're remembering it wrong."]} tx={OFF2.coworkerX - 10} ty={190} p={box(now, T7.never - 0.2, T7.step2 - 0.1)} size={28} />
        <Speech x={OFF2.coworkerX} y={120} lines={["You're always so paranoid.", "You twist everything I say."]} tx={OFF2.coworkerX - 10} ty={190} p={box(now, T7.paranoid - 0.3, T7.step3 - 0.1)} size={28} />
        <Speech x={OFF2.coworkerX} y={120} lines={["I can't believe you would accuse me", "after everything I've done for you."]} tx={OFF2.coworkerX - 10} ty={190} p={box(now, T7.cantBelieve - 0.2, T7.hurting - 0.1)} size={26} />
        <Speech x={OFF2.coworkerX} y={120} lines={["You're the one", "hurting me right now!"]} tx={OFF2.coworkerX - 10} ty={190} p={box(now, T7.hurting, T7.memory - 0.2)} size={30} />
        <Cloud x={900} y={192} w={420} h={190} p={box(now, T7.memory - 0.2, T7.apologizing - 0.2)} from={{ x: OFF2.ethanX + 60, y: 250 }}>
          <g opacity={1 - ease(now, T7.guilt - 0.6, T7.guilt)}>
            <T x={900} y={184} t="MY GRIEVANCE:" size={30} c={PAL.navy} />
            <T x={900} y={226} t="THE REPORT IS MINE" size={30} c="#2563eb" />
          </g>
          <g opacity={ease(now, T7.guilt - 0.3, T7.guilt + 0.3)}>
            <T x={900} y={184} t="GUILT · CONFUSION" size={30} c="#b23a2a" />
            <T x={900} y={226} t="ADRENALINE" size={30} c="#b23a2a" />
          </g>
        </Cloud>
        <Speech x={OFF2.ethanX - 40} y={118} lines={["I'm sorry…"]} tx={OFF2.ethanX} ty={190} p={box(now, T7.apologizing + 0.2, ACT7_END + 1.2)} size={32} />
        {children}
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="WATCH IT PLAY OUT ON ETHAN" p={box(now, D3.to, T7.lie - 0.1)} size={44} />
        <Pill x={960} y={1000} t="A COWORKER TOOK CREDIT FOR HIS WORK" p={box(now, T7.lie, T7.calmly - 0.1)} size={40} />
        <Pill x={960} y={1000} t="ETHAN CALMLY BRINGS IT UP" p={box(now, T7.calmly, T7.step1 - 0.1)} size={42} />
        <Pill x={960} y={1000} t="STEP 1 · DENY" p={box(now, T7.step1, T7.step2 - 0.1)} size={46} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="STEP 2 · ATTACK HIS CREDIBILITY" p={box(now, T7.step2, T7.step3 - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="STEP 3 · REVERSE VICTIM AND OFFENDER" p={box(now, T7.step3, T7.memory - 0.1)} size={40} fill="#e9dcff" />
        <Pill x={960} y={1000} t="FIVE SECONDS AGO: A LEGITIMATE GRIEVANCE" p={box(now, T7.memory, T7.guilt - 0.1)} size={38} />
        <Pill x={960} y={1000} t="NOW: GUILT, CONFUSION, ADRENALINE" p={box(now, T7.guilt, T7.apologizing - 0.1)} size={40} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="…AND ETHAN IS THE ONE APOLOGIZING" p={box(now, T7.apologizing, ACT7_END + 0.3)} size={40} />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const reelPortal = gateRect(SLOT_KEYS, D1.from, 1920, SLOT.machine.x - 240, SLOT.machine.y - 70, 480, 180, 12);
const door8Portal = gateRect(PATT_KEYS, D2.from, PATT.w, PATT_DOOR.x, PATT_DOOR.y, PATT_DOOR.w, PATT_DOOR.h, 6);
const darvoPortal = gateRect(LAD_KEYS, D3.from, LAD.w, LAD_GATE.x, LAD_GATE.y, LAD_GATE.w, LAD_GATE.h, 14);

export const ACT7_SCENES = [
  mkScene("dl-slot-b", ACT6_END, D1.from, Slot), // act6's slot machine continues after the cut
  crossScene("dl-dive-reels", D1.from, D1.to, { outer: Slot, inner: Pattern, portal: reelPortal }),
  mkScene("dl-pattern", D1.to, D2.from, Pattern),
  crossScene("dl-dive-level8", D2.from, D2.to, { outer: Pattern, inner: LadderScene, portal: door8Portal, openAt: 0.6, flash: null }),
  mkScene("dl-ladder", D2.to, D3.from, LadderScene),
  crossScene("dl-dive-darvo", D3.from, D3.to, { outer: LadderScene, inner: Office2, portal: darvoPortal }),
  mkScene("dl-office2", D3.to, ACT7_END, Office2),
];

export const ACT7_SFX: SfxCue[] = [
  // act6's slot, after the cut (Part 7)
  cue(T6B.cold + 0.1, "whoosh-soft", 0.5),
  cue(T6B.spike - 0.2, "clock-tick", 0.6),
  cue(T6B.desperate, "pop-small"),
  cue(T6B.warmth, "sparkle-twinkle", 0.45),
  cue(T6B.endPain, "pop-small"),
  cue(T6B.hooked, "click"),
  cue(D1.from + 0.05, "whoosh-soft", 0.6),
  cue(T7.highs, "pop"),
  cue(T7.consistency, "ding", 0.5),
  cue(T7.kindness - 0.2, "camera-shutter", 0.5),
  cue(T7.hook, "pop"),
  cue(T7.finally, "pop"),
  cue(D2.from + 0.05, "whoosh-soft", 0.6),
  cue(T7.ladder, "sparkle-twinkle", 0.45),
  cue(T7.trustMind, "marker"),
  cue(T7.y1997 + 0.1, "whoosh-soft", 0.55),
  cue(T7.freyd - 0.2, "pop-small"),
  cue(T7.denyAttack - 0.2, "pop-small"),
  cue(T7.denyAttack + 0.8, "pop-small"),
  cue(T7.reverse - 0.1, "pop"),
  cue(D3.from + 0.05, "whoosh-soft", 0.6),
  cue(T7.credit, "click"),
  cue(T7.calmly - 0.3, "camera-shutter", 0.5),
  cue(T7.step1, "pop"),
  cue(T7.never - 0.2, "pop-small"),
  cue(T7.step2, "pop"),
  cue(T7.paranoid - 0.3, "pop-small"),
  cue(T7.step3, "pop"),
  cue(T7.cantBelieve - 0.2, "pop-small"),
  cue(T7.hurting, "boing", 0.3),
  cue(T7.memory - 0.2, "pop"),
  cue(T7.guilt, "neuron-zap", 0.4),
  cue(T7.apologizing + 0.2, "pop-small"),
];
