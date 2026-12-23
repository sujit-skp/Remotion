// Story 17.2 · ACT 9 = PART 9, the last ("Now tally up your final score…" → "…how easily it can be fooled." + 2 s fade)
// Claude, 2026-12-21. Part 1–8 lessons kept (no wink, nothing on heads, ≥ 60 px edges, centred gateways, neon only round
// things that are there, no empty sets or blank boards, FlowPic stills popped in with p, cue levels measured).
//  A  WEB (Part 8's last place, drawn in act8) → push onto the SLEEP hub → round DIVE →
//  B  SCORE — YOUR FINAL SCORE: the five tests row by row; 0–2 of 5 = Harvard, MIT and expert radiologists; Ethan 0 / 5,
//     Flow s33 (the trophy goes back in the closet) → DIVE into the board →
//  C  TAKE — the real takeaway: not weak, built for speed; five cards (automaticity, confirmation bias, System One,
//     selective attention, associative memory); Flow s34 (forest) + s35 (city) → push onto the city → DIVE →
//  D  FINALE — the 5¢ ball, the 7 card, "sleep" struck out; Flow s36: pause for two seconds, wake up System 2; the last
//     line; the film fades to black (FILM_COMPLETE).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT8_END, DU, WEB_KEYS, Web } from "./act8";
import { Pill, Screen } from "./lib/actui";
import { cue } from "./lib/cards";
import { CAST_S, Ethan, HOST_S } from "./lib/cast";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { FEET, INKC } from "./lib/sets1";
import { Card, Chip } from "./lib/sets3";
import { Ball, PriceTag } from "./lib/sets4";
import { Label } from "./lib/sets5";
import { WEB } from "./lib/sets8";
import { BenefitCard, FIN, FinBack, SCORE, ScoreBack, TAKE, TakeBack } from "./lib/sets9";
import { T } from "./lib/common";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A8 = ACT8_END;
export const T9 = {
  tally: at("Now tally up your final score", A8),
  t1: at("Test One", A8),
  t2: at("Test Two", A8),
  t3: at("Test Three", A8),
  t4: at("Test Four", A8),
  t5: at("Test Five", A8),
  zero: at("If you scored zero one or two", A8),
  harvard: at("right alongside Harvard and MIT students", A8),
  radiologists: at("and expert radiologists", A8),
  ethan0: at("Ethan scored a solid zero", A8),
  closet: at("back in the closet", A8),
  takeaway: at("And here is the real takeaway", A8),
  notWeak: at("None of these failures mean your brain is weak", A8),
  fast: at("a side effect of a brain that evolved", A8),
  auto: at("Automaticity lets you read", A8),
  conf: at("Confirmation bias lets you", A8),
  sys1: at("System One saves energy", A8),
  sel: at("Selective attention keeps you", A8),
  assoc: at("Associative memory lets you", A8),
  forest: at("In a prehistoric forest", A8),
  modern: at("In the modern world", A8),
  cliff: at("steer you off a cliff", A8),
  nextTime: at("So the next time you feel", A8),
  saw: at("saw something clearly", A8),
  convo: at("remembered a conversation", A8),
  solved: at("solved a problem in two seconds", A8),
  ball: at("remember the five cent ball", A8),
  card7: at("remember the number seven card", A8),
  sleepNever: at("remember the word sleep that was never spoken", A8),
  pause: at("Pause for two seconds", A8),
  wake: at("Wake up System Two", A8),
  smartest: at("Because the smartest thing", A8),
};
const VO_END = endOf("how easily it can be fooled", A8);
export const ACT9_END = VO_END + 2.4; // the last 2 s fade to black (compositions FadeOut)

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const DV = { from: T9.takeaway - 0.3, to: T9.takeaway + 0.9 }; // into the score board
const DW = { from: T9.nextTime - 0.2, to: T9.nextTime + 1.0 }; // into the city frame

// ================================================================== B · SCORE
const SCORE_KEYS: readonly CamKey[] = [[DU.to, 1.0, 960, 540]];
const ROWS = [
  { t: "TEST 1 · THE STROOP STUTTER", at: T9.t1 },
  { t: "TEST 2 · WASON'S CARDS · E AND 7", at: T9.t2 },
  { t: "TEST 3 · BAT AND BALL · 5¢", at: T9.t3 },
  { t: "TEST 4 · INATTENTIONAL BLINDNESS", at: T9.t4 },
  { t: "TEST 5 · DRM · 'SLEEP'", at: T9.t5 },
] as const;
const ETHAN_CHIP = { x: SCORE.ethanX, y: 130 } as const; // above his hair (top ≈ 200), ≥ 60 px from the top edge
const Score: React.FC<{ readonly now: number }> = ({ now }) => {
  const s33 = ease(now, T9.ethan0 + 0.8, T9.ethan0 + 1.3);
  const B = SCORE.board;
  const ethanO = pop(now, T9.ethan0 - 0.2);
  return (
    <>
      <SafeShot now={now} keys={SCORE_KEYS} worldW={1920} shot="lt-score">
        <ScoreBack />
        <L kind="overlay">
          <g opacity={1 - s33}>
            {ROWS.map((r, i) => {
              const p = pop(now, r.at);
              return p > 0.01 ? (
                <g key={r.t} opacity={Math.min(1, p)}>
                  <T x={B.x - B.w / 2 + 50} y={SCORE.rowY(i) + 12} t={r.t} size={34} c="#ffffff" anchor="start" />
                  <rect x={B.x + B.w / 2 - 100} y={SCORE.rowY(i) - 26} width={52} height={52} rx={10} fill="#ffffff" stroke="#ffd23f" strokeWidth={4} />
                  <T x={B.x + B.w / 2 - 74} y={SCORE.rowY(i) + 14} t="?" size={36} c="#1f3a5f" />
                </g>
              ) : null;
            })}
          </g>
        </L>
        {s33 > 0.01 && (
          <g opacity={s33}>
            <FlowPic n={33} now={now} at={T9.ethan0 + 0.8} shape={{ kind: "rect", x: B.x, y: B.y + 40, w: 880, h: 495, rx: 12 }} />
          </g>
        )}
        <Label x={B.x} y={800} t="0, 1 OR 2 OUT OF 5?" fill="#4a4e69" size={34} p={box(now, T9.zero, T9.harvard - 0.1)} />
        <Label x={B.x} y={800} t="SAME AS HARVARD & MIT STUDENTS" fill="#2563eb" size={32} p={box(now, T9.harvard, T9.radiologists - 0.1)} />
        <Label x={B.x} y={800} t="AND EXPERT RADIOLOGISTS" fill="#16a34a" size={34} p={box(now, T9.radiologists, T9.ethan0 - 0.1)} />
        <HostLive now={now} x={SCORE.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" />
        {ethanO > 0.01 && <Ethan x={SCORE.ethanX} y={FEET} scale={CAST_S * Math.min(1.04, ethanO)} facing={-1} expression="worried" sweat={1} />}
        <Chip x={ETHAN_CHIP.x} y={ETHAN_CHIP.y} t="ETHAN: 0 / 5" fill="#e0312b" p={box(now, T9.ethan0 + 0.3)} size={32} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="TALLY YOUR FINAL SCORE" p={box(now, DU.to - 0.05, T9.t1 - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="OUT OF FIVE" p={box(now, T9.t1, T9.zero - 0.1)} size={44} />
        <Pill x={960} y={1000} t="DON'T FEEL BAD" p={box(now, T9.zero, T9.ethan0 - 0.1)} size={44} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="THE TROPHY GOES BACK IN THE CLOSET" p={box(now, T9.ethan0 + 0.8, DV.from - 0.35)} size={40} />
      </Screen>
    </>
  );
};

// ================================================================== C · TAKE (the takeaway)
const TAKE_KEYS: readonly CamKey[] = [
  [DV.to, 1.0, 960, 540],
  [DW.from - 1.2, 1.0, 960, 540],
  [DW.from, 1.6, TAKE.pic(1).x, TAKE.pic(1).y], // the city frame centred before the dive
];
const CARDS = [
  { name: ["AUTOMATICITY"], good: ["READ WITHOUT", "THINKING"], c: "#f08a24", at: T9.auto },
  { name: ["CONFIRMATION", "BIAS"], good: ["QUICK", "DECISIONS"], c: "#d98e00", at: T9.conf },
  { name: ["SYSTEM ONE"], good: ["SAVES", "ENERGY"], c: "#2563eb", at: T9.sys1 },
  { name: ["SELECTIVE", "ATTENTION"], good: ["NO SENSORY", "OVERLOAD"], c: "#7c3aed", at: T9.sel },
  { name: ["ASSOCIATIVE", "MEMORY"], good: ["IDEAS IN", "MILLISECONDS"], c: "#0ea5a4", at: T9.assoc },
] as const;
const Take: React.FC<{ readonly now: number }> = ({ now }) => {
  const cityO = Math.min(1, pop(now, T9.modern - 0.2));
  return (
    <>
      <SafeShot now={now} keys={TAKE_KEYS} worldW={1920} shot="lt-take">
        <TakeBack cityO={cityO} />
        <Label x={960} y={TAKE.cardY} t="THE REAL TAKEAWAY" fill="#7c3aed" size={52} p={box(now, DV.to - 0.3, T9.notWeak - 0.1)} />
        <Label x={960} y={TAKE.cardY - 50} t="YOUR BRAIN IS NOT WEAK" fill="#16a34a" size={50} p={box(now, T9.notWeak, T9.auto - 0.3)} />
        <Label x={960} y={TAKE.cardY + 60} t="IT'S BUILT FOR SPEED, NOT ACCURACY" fill="#4a4e69" size={34} p={box(now, T9.fast, T9.auto - 0.3)} />
        {CARDS.map((c, i) => (
          <BenefitCard key={c.c} x={TAKE.cardX(i)} y={TAKE.cardY} name={c.name} good={c.good} c={c.c} p={pop(now, c.at)} />
        ))}
        {now > T9.forest - 0.3 && <FlowPic n={34} now={now} at={T9.forest - 0.2} shape={{ kind: "rect", ...TAKE.pic(0), rx: 12 }} p={pop(now, T9.forest - 0.2)} />}
        {cityO > 0.01 && <FlowPic n={35} now={now} at={T9.modern - 0.2} shape={{ kind: "rect", ...TAKE.pic(1), rx: 12 }} p={cityO} />}
        <HostLive now={now} x={TAKE.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="NONE OF THIS MEANS YOUR BRAIN IS WEAK" p={box(now, T9.notWeak, T9.fast - 0.1)} size={40} />
        <Pill x={960} y={1000} t="FAST RATHER THAN ACCURATE" p={box(now, T9.fast, T9.auto - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="EVERY SHORTCUT HAS AN UPSIDE" p={box(now, T9.auto, T9.forest - 0.1)} size={42} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="FAST AND MOSTLY RIGHT KEPT YOU ALIVE" p={box(now, T9.forest, T9.modern - 0.1)} size={40} />
        <Pill x={960} y={1000} t="TODAY: HEADLINES, ARGUMENTS, BIG DECISIONS" p={box(now, T9.modern, T9.cliff - 0.1)} size={38} />
        <Pill x={960} y={1000} t="UNQUESTIONED, THEY STEER YOU OFF A CLIFF" p={box(now, T9.cliff, DW.from - 1.3)} size={38} fill="#ffd9d2" />
      </Screen>
    </>
  );
};

// ================================================================== D · FINALE
const FIN_KEYS: readonly CamKey[] = [[DW.to, 1.0, 960, 540]];
const Finale: React.FC<{ readonly now: number }> = ({ now }) => {
  const picO = Math.min(1, pop(now, T9.pause - 0.2));
  const down = ease(now, T9.pause - 0.5, T9.pause + 0.3); // the reminders step down to make room for s36
  const iy = 420 + (800 - 420) * down;
  const is = 1 - 0.4 * down;
  const sleepP = pop(now, T9.sleepNever);
  return (
    <>
      <SafeShot now={now} keys={FIN_KEYS} worldW={1920} shot="lt-finale">
        <FinBack picO={picO} />
        {/* the three kinds of certainty fill the room first (no empty set after the dive) */}
        <Label x={960} y={300} t="YOU SAW IT CLEARLY" fill="#2563eb" size={44} p={box(now, DW.from + 0.3, T9.ball - 0.4)} />
        <Label x={960} y={420} t="YOU REMEMBER IT WORD FOR WORD" fill="#7c3aed" size={40} p={box(now, T9.convo, T9.ball - 0.4)} />
        <Label x={960} y={540} t="YOU SOLVED IT IN TWO SECONDS" fill="#d98e00" size={40} p={box(now, T9.solved, T9.ball - 0.4)} />
        {/* the three reminders */}
        <g transform={`translate(${FIN.items[0]} ${iy}) scale(${is.toFixed(3)})`}>
          {pop(now, T9.ball) > 0.01 && (
            <g opacity={Math.min(1, pop(now, T9.ball))}>
              <Ball x={0} y={0} r={80} />
              <PriceTag x={0} y={-150} t="5¢" p={1} fill="#c9f2d6" size={50} />
            </g>
          )}
        </g>
        <g transform={`translate(${FIN.items[1]} ${iy}) scale(${is.toFixed(3)})`}>
          <Card x={0} y={0} w={170} h={240} face="7" s={Math.min(1, pop(now, T9.card7))} ring="#16a34a" />
        </g>
        {sleepP > 0.01 && (
          <L kind="props">
            <g transform={`translate(${FIN.items[2]} ${iy}) scale(${(is * Math.min(1.06, sleepP)).toFixed(3)})`} opacity={Math.min(1, sleepP)}>
              <rect x={-170} y={-70} width={340} height={140} rx={24} fill="#ffffff" stroke="#1b1b1b" strokeWidth={3} />
              <T x={0} y={24} t="SLEEP" size={70} c="#3d405b" />
              <path d={`M -150 -4 L ${-150 + 300 * ease(now, T9.sleepNever + 0.6, T9.sleepNever + 1.0)} -4`} stroke={INKC.red} strokeWidth={12} strokeLinecap="round" />
            </g>
          </L>
        )}
        {picO > 0.01 && <FlowPic n={36} now={now} at={T9.pause - 0.2} shape={{ kind: "rect", x: FIN.pic.x, y: FIN.pic.y, w: FIN.pic.w, h: FIN.pic.h, rx: 12 }} p={picO} />}
        <Label x={960} y={650} t="WAKE UP SYSTEM 2" fill="#2563eb" size={46} p={box(now, T9.wake, T9.smartest - 0.1)} />
        <Label x={960} y={650} t="REALIZE HOW EASILY YOU CAN BE FOOLED" fill="#7c3aed" size={36} p={box(now, T9.smartest + 0.4)} />
        <HostLive now={now} x={FIN.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="100% CERTAIN?" p={box(now, DW.to - 0.05, T9.ball - 0.1)} size={46} fill="#fff2a8" />
        <Pill x={960} y={1000} t="REMEMBER THE 5¢ BALL" p={box(now, T9.ball, T9.card7 - 0.1)} size={44} />
        <Pill x={960} y={1000} t="THE NUMBER 7 CARD" p={box(now, T9.card7, T9.sleepNever - 0.1)} size={44} />
        <Pill x={960} y={1000} t="THE WORD THAT WAS NEVER SPOKEN" p={box(now, T9.sleepNever, T9.pause - 0.1)} size={42} />
        <Pill x={960} y={1000} t="PAUSE FOR TWO SECONDS" p={box(now, T9.pause, T9.wake - 0.1)} size={46} fill="#d8f5e6" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const hubPortal = gateCircle(WEB_KEYS, DU.from, 1920, WEB.hub.x, WEB.hub.y, WEB.hub.r);
const scorePortal = gateRect(SCORE_KEYS, DV.from, 1920, SCORE.board.x - SCORE.board.w / 2, SCORE.board.y - SCORE.board.h / 2, SCORE.board.w, SCORE.board.h, 22);
const cityPortal = gateRect(TAKE_KEYS, DW.from, 1920, TAKE.pic(1).x - 240, TAKE.pic(1).y - 135, 480, 270, 12);

export const ACT9_SCENES = [
  mkScene("lt-web-b", A8, DU.from, Web),
  crossScene("lt-dive-hub", DU.from, DU.to, { outer: Web, inner: Score, portal: hubPortal }),
  mkScene("lt-score", DU.to, DV.from, Score),
  crossScene("lt-dive-score", DV.from, DV.to, { outer: Score, inner: Take, portal: scorePortal, flash: null }),
  mkScene("lt-take", DV.to, DW.from, Take),
  crossScene("lt-dive-city", DW.from, DW.to, { outer: Take, inner: Finale, portal: cityPortal, flash: null }),
  mkScene("lt-finale", DW.to, ACT9_END, Finale),
];

export const ACT9_SFX: SfxCue[] = [
  cue(A8 + 0.05, "whoosh-soft"),
  cue(DU.from + 0.05, "whoosh", 0.7),
  ...[T9.t1, T9.t2, T9.t3, T9.t4, T9.t5].map((t, i) => cue(t, (["pop-small", "click", "pop", "marker", "pop-small"] as const)[i], 0.65)),
  cue(T9.harvard, "pop"),
  cue(T9.ethan0 - 0.2, "pop"),
  cue(T9.ethan0 + 0.8, "camera-shutter", 0.6),
  cue(T9.closet, "boing", 0.35),
  cue(DV.from + 0.05, "whoosh", 0.7),
  cue(T9.notWeak, "pop"),
  cue(T9.fast, "pop-small"),
  cue(T9.auto, "click"),
  cue(T9.conf, "pop-small"),
  cue(T9.sys1, "click"),
  cue(T9.sel, "pop-small"),
  cue(T9.assoc, "click"),
  cue(T9.forest - 0.2, "camera-shutter", 0.6),
  cue(T9.modern - 0.2, "camera-shutter", 0.6),
  cue(T9.cliff, "swipe"),
  cue(DW.from - 1.2, "whoosh-soft"),
  cue(DW.from + 0.05, "whoosh", 0.7),
  cue(T9.ball, "pop"),
  cue(T9.card7, "pop"),
  cue(T9.sleepNever, "pop"),
  cue(T9.sleepNever + 0.6, "swipe"),
  cue(T9.pause - 0.2, "camera-shutter", 0.6),
  cue(T9.wake, "sparkle-twinkle", 0.5),
  cue(T9.smartest + 0.4, "pop-small"),
];
