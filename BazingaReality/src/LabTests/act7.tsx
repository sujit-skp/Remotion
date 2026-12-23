// Story 17.2 · ACT 7 = PART 7 ("Even more shocking…" → "…Did you hear the word sleep on that list?")
// Claude, 2026-12-21. Part 1–6 lessons kept (no wink, nothing on heads, ≥ 60 px edges, centred gateways, no-flash tall
// gateways, neon only round things that are there, no empty sets, FlowPic stills popped in with p, cue levels measured).
//  A  HOME (Part 6's last place, drawn in act6) → push onto the wall frame → DIVE →
//  B  RAD 2013 — Flow s25; a CT monitor with a small white gorilla in the lung: 48× a nodule; 24 expert radiologists;
//     83 % MISSED IT; eye-tracking: they looked right at it; Flow s26 (clip): looking is not seeing → PULL BACK →
//  C  HALL (TEST 5) — Ethan glued to his phone while the room fades out (edited out); TEST 5 · THE GRAND FINALE; a false
//     memory in 30 seconds → DIVE through the TEST 5 door →
//  D  DRM LAB — Flow s27; JAMES DEESE 1959 (plain figure + tag: no free photo), ROEDIGER & McDERMOTT 1995 (name cards: no
//     free photos); the 15-word list word by word (Flow s28); hold them; clear your echo (Flow s29); five words, yes or no:
//     BED yes, TABLE no, BLANKET yes, SLEEP …?  (Part 8 opens on the answer.)
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT6_END, DQ, HOME_KEYS, Home, P7_SHOCK } from "./act6";
import { Pill, Screen } from "./lib/actui";
import { Stamp, cue, mid } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, NameTag, Toon } from "./lib/cast";
import { T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { FEET, Trophy } from "./lib/sets1";
import { HALL, HALL_DOOR, HALL_FRAME, HallBack, TrophyCrack } from "./lib/sets2";
import { Label } from "./lib/sets5";
import { HOME_FRAME } from "./lib/sets6";
import { DRM, DrmBack, Eye, Gorilla, LIST15, RAD, RadBack, listPos } from "./lib/sets7";
import { crossScene, gateRect } from "./lib/travel";
import { EraBadge } from "./lib/ui";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

const A6 = ACT6_END;
const here = at("Here is the list", A6);
const w1 = at("Word one", A6);
const w2 = at("Word two", A6);
const w3 = at("Word three", A6);
const w4 = at("Word four", A6);
export const T7 = {
  y2013: at("in twenty thirteen", A6),
  embedded: at("researchers embedded", A6),
  larger: at("forty eight times larger", A6),
  real: at("inside real lung CT scans", A6),
  experts: at("twenty four expert radiologists", A6),
  missed: at("Eighty three percent", A6),
  eye: at("eye tracking showed", A6),
  lookedAt: at("had looked right at it", A6),
  looking: at("Looking is not the same as seeing", A6),
  focus: at("When Ethan is hyper focused", A6),
  edits: at("edits out massive", A6),
  test5: at("That brings us to Test Number Five", A6),
  warning: at("I am warning you right now", A6),
  falseMem: at("plant a false memory", A6),
  drm: at("This test is called the DRM Paradigm", A6),
  deese: at("James Deese", A6),
  y1959: at("in nineteen fifty nine", A6),
  rm: at("Henry Roediger and Kathleen McDermott", A6),
  y1995: at("nineteen ninety five study", A6),
  wash: at("Washington University", A6),
  noWrite: at("Do not write anything down", A6 + 60),
  listen: at("Just listen carefully to the list", A6),
  remember: at("Try to remember as many", A6),
  here,
  words: LIST15.map((w) => at(w, here)),
  hold: at("Hold those words in your mind", A6),
  clear: at("Let us clear your short term echo", A6),
  breakfast: at("think about what you ate for breakfast", A6),
  door: at("picture the color of your front door", A6),
  five: at("I am going to read you five words", A6),
  w1,
  bed: at("Bed", w1),
  yn1: at("Yes or no", w1),
  a1: at("bed was the very first word", w1),
  w2,
  table: at("Table", w2),
  yn2: at("Yes or no", w2),
  a2: at("table was not on the list", w2),
  w3,
  blanket: at("Blanket", w3),
  yn3: at("Yes or no", w3),
  a3: at("blanket was on the list", w3),
  w4,
  sleep: at("Sleep", w4),
  yn4: at("Yes or no", w4),
  honest: at("Be completely honest", w4),
  hear: at("Did you hear the word sleep", w4),
};
export const ACT7_END = mid("Did you hear the word sleep on that list", "Word five", T7.honest);
/** Part 8 opens here: word five, the reveal, the list again; then the camera pushes onto the board and dives (DT). */
const A7 = ACT7_END;
const w5 = at("Word five", A7);
const check = at("Go back and check the fifteen words", A7);
export const T7B = {
  w5,
  yawn: at("Yawn", w5),
  yn5: at("Yes or no", w5),
  a5: at("yawn was near the end", w5),
  rewind: at("rewind your memory back to word four", A7),
  sleep2: at("Sleep", at("rewind your memory back to word four", A7)),
  ifYes: at("If you said yes", A7),
  flash: at("a strong warm flash of familiarity", A7),
  falseMem: at("a live lab induced false memory", A7),
  never: at("I never said the word sleep", A7),
  check,
  words2: LIST15.map((w) => at(w, check)),
  orbited: at("Every single word orbited", A7),
  without: at("without ever speaking the word itself", A7),
};
export const DT = { from: T7B.without + 0.6, to: T7B.without + 1.8 } as const;

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const DR = { from: T7.focus - 0.55, to: T7.focus + 0.65 }; // pull back into the hall frame
const DS = { from: endOf("in the next thirty seconds", A6) - 0.1, to: endOf("in the next thirty seconds", A6) + 1.1 }; // TEST 5 door

// ================================================================== B · RAD 2013
const RAD_KEYS: readonly CamKey[] = [[DQ.to, 1.0, 960, 540]];
const RPIC = { kind: "rect" as const, x: RAD.frame.x, y: RAD.frame.y, w: RAD.frame.w, h: RAD.frame.h, rx: 12 };
const EYE = { x: RAD.mon.x - 260, y: RAD.mon.y - 170 };
const Rad: React.FC<{ readonly now: number }> = ({ now }) => {
  const s26 = ease(now, T7.looking - 0.3, T7.looking + 0.2);
  const gaze = ease(now, T7.eye + 0.3, T7.eye + 1.0);
  return (
    <>
      <SafeShot now={now} keys={RAD_KEYS} worldW={1920} shot="lt-rad">
        <RadBack />
        <g opacity={1 - s26}>
          <FlowPic n={25} now={now} at={DQ.from + 0.3} shape={RPIC} p={pop(now, DQ.from + 0.3)} />
        </g>
        {s26 > 0.01 && (
          <g opacity={s26}>
            <FlowPic n={26} now={now} at={T7.looking - 0.3} shape={RPIC} zoom={1.3} />
          </g>
        )}
        {now > T7.embedded && <Gorilla x={RAD.gor.x} y={RAD.gor.y} s={0.9 * Math.min(1, pop(now, T7.embedded + 0.3))} />}
        <Eye x={EYE.x} y={EYE.y} o={Math.min(1, pop(now, T7.eye))} />
        {gaze > 0.01 && (
          <L kind="overlay">
            <path d={`M ${EYE.x + 60} ${EYE.y + 10} L ${EYE.x + 60 + (RAD.gor.x - 40 - EYE.x - 60) * gaze} ${EYE.y + 10 + (RAD.gor.y - EYE.y - 10) * gaze}`} stroke="#facc15" strokeWidth={6} strokeDasharray="14 10" fill="none" />
            <circle cx={RAD.gor.x} cy={RAD.gor.y} r={58} fill="none" stroke="#facc15" strokeWidth={5} strokeDasharray="12 8" opacity={gaze} />
          </L>
        )}
        <Label x={RAD.mon.x} y={RAD.labelY} t="48× BIGGER THAN A NODULE" fill="#4a4e69" size={32} p={box(now, T7.larger, T7.experts - 0.1)} />
        <Label x={RAD.mon.x} y={RAD.labelY} t="24 EXPERT RADIOLOGISTS" fill="#2563eb" size={34} p={box(now, T7.experts, T7.missed - 0.1)} />
        <Label x={RAD.mon.x} y={RAD.labelY} t="83% MISSED THE GORILLA" fill="#e0312b" size={36} p={box(now, T7.missed, T7.lookedAt - 0.1)} />
        <Label x={RAD.mon.x} y={RAD.labelY} t="THEY LOOKED RIGHT AT IT" fill="#d98e00" size={34} p={box(now, T7.lookedAt, DR.from - 0.3)} />
        <HostLive now={now} x={RAD.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T7.missed && now < T7.missed + 1.2 ? "surprised" : "happy"} />
      </SafeShot>
      <Screen>
        <EraBadge text="2013" pop={box(now, T7.y2013 - 0.1, DR.from - 1)} />
        <Pill x={960} y={1000} t="A FOLLOW-UP STUDY" p={box(now, DQ.to - 0.05, T7.embedded - 0.1)} size={44} />
        <Pill x={960} y={1000} t="A GORILLA INSIDE REAL LUNG SCANS" p={box(now, T7.embedded, T7.experts - 0.1)} size={40} />
        <Pill x={960} y={1000} t="FIND THE NODULES" p={box(now, T7.experts, T7.missed - 0.1)} size={44} />
        <Pill x={960} y={1000} t="83% MISSED IT COMPLETELY" p={box(now, T7.missed, T7.eye - 0.1)} size={44} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="EYE-TRACKING" p={box(now, T7.eye, T7.looking - 0.1)} size={44} />
        <Pill x={960} y={1000} t="LOOKING IS NOT SEEING" p={box(now, T7.looking, DR.from - 0.35)} size={48} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== C · HALL (TEST 5)
const HALL7_KEYS: readonly CamKey[] = [
  [DR.to, 1.0, 960, 540],
  [T7.warning, 1.0, 960, 540],
  [DS.from, 1.2, HALL.door.x, 600], // the TEST 5 door CENTRED; Ethan beside it
];
const ScanArt: React.FC = () => (
  <L kind="props">
    <g>
      <rect x={HALL.frame.x - 280} y={HALL.frame.y - 150} width={560} height={300} rx={6} fill="#111827" stroke="none" />
      <ellipse cx={HALL.frame.x} cy={HALL.frame.y} rx={190} ry={120} fill="#4b5563" stroke="#9ca3af" strokeWidth={3} />
    </g>
  </L>
);
const Phone: React.FC = () => <rect x={-22} y={-38} width={44} height={76} rx={8} fill="#2b2d42" stroke="#1b1b1b" strokeWidth={2.4} />;
const Hall7: React.FC<{ readonly now: number }> = ({ now }) => {
  const w = walk(now, T7.warning + 0.2, DS.from - 0.3, HALL.ethanX, HALL.door.x - HALL.door.w / 2 - 190);
  const veil = 0.6 * ease(now, T7.edits, T7.edits + 0.8) * (1 - ease(now, T7.test5, T7.test5 + 0.6));
  const onPhone = now < T7.test5 + 0.3;
  return (
    <>
      <SafeShot now={now} keys={HALL7_KEYS} worldW={HALL.w} shot="lt-hall7">
        <HallBack door={{ label: "TEST 5", color: "#e0473b" }} frameArt={<ScanArt />} />
        <Gorilla x={HALL.frame.x + 90} y={HALL.frame.y - 30} s={0.7} />
        <L kind="props">
          <Trophy x={HALL.shelf.x} y={HALL.shelf.y} s={1} />
          <TrophyCrack x={HALL.shelf.x} y={HALL.shelf.y} s={1} p={1} />
        </L>
        <L kind="overlay">
          <T x={HALL.board.x} y={HALL.board.y - 6} t="TESTS 1 – 4" size={34} c="#ffd23f" />
          <T x={HALL.board.x} y={HALL.board.y + 96} t="? / 4" size={92} c="#ffffff" />
        </L>
        {veil > 0.01 && (
          <L kind="bg">
            <rect x={-100} y={-100} width={HALL.w + 200} height={1400} fill="#ffffff" opacity={veil} stroke="none" />
          </L>
        )}
        <Ethan x={w.x} y={FEET} scale={CAST_S} facing={1} walkPhase={w.walkPhase} expression={onPhone ? "neutral" : "worried"} hold={onPhone ? <Phone /> : undefined} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="ONE PROBLEM · ONE WORRY · ONE SCREEN" p={box(now, DR.to - 0.05, T7.edits - 0.1)} size={40} />
        <Pill x={960} y={1000} t="OBVIOUS REALITY: EDITED OUT" p={box(now, T7.edits, T7.test5 - 0.1)} size={42} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="TEST 5 · THE GRAND FINALE" p={box(now, T7.test5, T7.warning - 0.1)} size={46} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="THE MOST UNSETTLING TEST" p={box(now, T7.warning, T7.falseMem - 0.1)} size={44} />
        <Pill x={960} y={1000} t="A FALSE MEMORY IN 30 SECONDS" p={box(now, T7.falseMem, DS.from - 0.4)} size={44} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== D · DRM LAB
export const DRM_KEYS: readonly CamKey[] = [
  [DS.to, 1.0, 960, 540],
  [DT.from - 1.4, 1.0, 960, 540],
  [DT.from, 1.5, DRM.board.x, DRM.board.y], // the board centred (camera limits keep it within ~60 px) before the dive (Part 8)
];
const BPIC = { kind: "rect" as const, x: DRM.board.x, y: DRM.board.y, w: 800, h: 450, rx: 10 };
const FPIC = { kind: "rect" as const, x: DRM.frame.x, y: DRM.frame.y, w: DRM.frame.w, h: DRM.frame.h, rx: 12 };
type Q = { readonly w: string; readonly at: number; readonly yn: number; readonly ans: number; readonly yes: boolean | null; readonly h: string };
const QUIZ5: readonly Q[] = [
  { w: "BED", at: T7.bed, yn: T7.yn1, ans: T7.a1, yes: true, h: "WORD 1" },
  { w: "TABLE", at: T7.table, yn: T7.yn2, ans: T7.a2, yes: false, h: "WORD 2" },
  { w: "BLANKET", at: T7.blanket, yn: T7.yn3, ans: T7.a3, yes: true, h: "WORD 3" },
  { w: "SLEEP", at: T7.sleep, yn: T7.yn4, ans: 1e9, yes: null, h: "WORD 4" },
  { w: "YAWN", at: T7B.yawn, yn: T7B.yn5, ans: T7B.a5, yes: true, h: "WORD 5" }, // Part 8
  { w: "SLEEP", at: T7B.rewind + 0.4, yn: 1e9, ans: 1e9, yes: null, h: "BACK TO WORD 4" }, // Part 8: the reveal (word up at once: no empty board)
];
const QSTART = [T7.w1, T7.w2, T7.w3, T7.w4, T7B.w5, T7B.rewind];
const QEND = T7B.check - 0.2; // the quiz board clears for the list replay (Part 8)
const YesNo: React.FC<{ readonly now: number; readonly q: Q }> = ({ now, q }) => {
  const shown = pop(now, q.yn);
  const decided = now > q.ans;
  return (
    <g>
      {[true, false].map((v) => {
        const lit = decided && q.yes === v;
        const x = DRM.board.x + (v ? -150 : 150);
        return (
          <g key={String(v)} opacity={decided && !lit ? 0.35 : 1}>
            <Label x={x} y={DRM.board.y + 150} t={v ? "YES" : "NO"} fill={lit ? (v ? "#16a34a" : "#e0312b") : "#4a4e69"} size={44} p={shown} />
          </g>
        );
      })}
    </g>
  );
};
export const Drm: React.FC<{ readonly now: number }> = ({ now }) => {
  const s27 = pop(now, DS.from + 0.3) * (1 - ease(now, T7.here - 0.5, T7.here - 0.1)); // stays until the list starts (no blank board)
  const listO = 1 - ease(now, T7.hold + 0.4, T7.hold + 1.0);
  const toDoor = ease(now, T7.door - 0.3, T7.door + 0.2);
  const qi = now >= QEND ? -1 : QSTART.findIndex((t, i) => now >= t - 0.1 && (i === QSTART.length - 1 || now < QSTART[i + 1] - 0.1));
  const toCat = ease(now, T7B.w5 - 0.3, T7B.w5 + 0.2); // Part 8: Flow s30 (cat yawning) replaces the front door
  const replay = now > T7B.check - 0.1; // Part 8: the fifteen words come back
  const deeseO = box(now, T7.deese - 0.2, T7.rm - 0.3);
  const clearK = clamp01((now - T7.clear) / Math.max(0.1, T7.five - T7.clear - 0.3));
  return (
    <>
      <SafeShot now={now} keys={DRM_KEYS} worldW={1920} shot="lt-drm">
        <DrmBack />
        {s27 > 0.01 && <FlowPic n={27} now={now} at={DS.from + 0.3} shape={BPIC} p={s27} />}
        {deeseO > 0.01 && (
          <g opacity={Math.min(1, deeseO)}>
            <Toon x={DRM.deeseX} y={FEET} scale={CAST_S} facing={1} body="shirt" color="#7d8597" trousers="#3d405b" hair="short" hairColor="#3b2a20" glasses expression="neutral" rightArm={40} />
            <NameTag x={DRM.deeseX + 250} y={270} name="JAMES DEESE" sub="PSYCHOLOGIST" />
          </g>
        )}
        <Label x={DRM.frame.x} y={260} t="HENRY ROEDIGER" fill="#2563eb" size={40} p={box(now, T7.rm, T7.noWrite - 0.1)} />
        <Label x={DRM.frame.x} y={370} t="KATHLEEN McDERMOTT" fill="#7c3aed" size={40} p={box(now, T7.rm + 0.6, T7.noWrite - 0.1)} />
        <Label x={DRM.frame.x} y={480} t="WASHINGTON UNIVERSITY IN ST. LOUIS" fill="#4a4e69" size={26} p={box(now, T7.wash, T7.noWrite - 0.1)} />
        {/* the list (left frame: Flow s28 bed → s29 front door) */}
        {now > T7.noWrite - 0.2 && (
          <g opacity={1 - toDoor}>
            <FlowPic n={28} now={now} at={T7.noWrite} shape={FPIC} p={pop(now, T7.noWrite)} />
          </g>
        )}
        {toDoor > 0.01 && toCat < 0.99 && (
          <g opacity={toDoor * (1 - toCat)}>
            <FlowPic n={29} now={now} at={T7.door - 0.3} shape={FPIC} />
          </g>
        )}
        {toCat > 0.01 && (
          <g opacity={toCat}>
            <FlowPic n={30} now={now} at={T7B.w5 - 0.3} shape={FPIC} />
          </g>
        )}
        {(listO > 0.01 || replay) &&
          LIST15.map((w, i) => {
            const p = pop(now, replay ? T7B.words2[i] : T7.words[i]);
            const pos = listPos(i);
            return p > 0.01 ? (
              <L key={w} kind="overlay">
                <g transform={`translate(${pos.x} ${pos.y}) scale(${Math.min(1.08, p).toFixed(3)})`} opacity={Math.min(1, p) * (replay ? 1 : listO)}>
                  <T x={0} y={18} t={w} size={50} c="#3d405b" />
                </g>
              </L>
            ) : null;
          })}
        <Label x={DRM.board.x} y={DRM.board.y - 238} t="THE FIFTEEN WORDS" fill="#7c3aed" size={26} p={box(now, T7B.check, DT.from - 1.5)} />
        <Label x={DRM.board.x} y={DRM.board.y - 30} t="HOLD THEM IN YOUR MIND" fill="#7c3aed" size={40} p={box(now, T7.hold + 0.8, T7.clear - 0.1)} />
        {now > T7.clear - 0.1 && now < T7.five + 0.2 && (
          <L kind="overlay">
            <g opacity={box(now, T7.clear, T7.five - 0.2)}>
              <T x={DRM.board.x} y={DRM.board.y - 60} t="CLEARING YOUR ECHO…" size={46} c="#3d405b" />
              <rect x={DRM.board.x - 300} y={DRM.board.y + 10} width={600} height={40} rx={20} fill="#e5e7eb" stroke="#1b1b1b" strokeWidth={2.4} />
              <rect x={DRM.board.x - 300} y={DRM.board.y + 10} width={600 * clearK} height={40} rx={20} fill="#7c3aed" stroke="none" />
              {now > T7.breakfast && <T x={DRM.board.x} y={DRM.board.y + 130} t="BREAKFAST YESTERDAY?" size={34} c="#d98e00" o={ease(now, T7.breakfast, T7.breakfast + 0.3)} />}
              {now > T7.door && <T x={DRM.board.x} y={DRM.board.y + 190} t="YOUR FRONT DOOR'S COLOR?" size={34} c="#0ea5a4" o={ease(now, T7.door, T7.door + 0.3)} />}
            </g>
          </L>
        )}
        {/* between the echo-clear and word one: the instructions fill the board */}
        <Label x={DRM.board.x} y={DRM.board.y - 80} t="FIVE WORDS" fill="#7c3aed" size={56} p={box(now, T7.five, T7.w1 - 0.15)} />
        <Label x={DRM.board.x} y={DRM.board.y + 40} t="YES OR NO?" fill="#4a4e69" size={46} p={box(now, T7.five + 0.6, T7.w1 - 0.15)} />
        <Label x={DRM.board.x} y={DRM.board.y + 150} t="ANSWER IMMEDIATELY" fill="#d98e00" size={34} p={box(now, at("tell me immediately", T7.five), T7.w1 - 0.15)} />
        {qi >= 0 && (
          <g key={qi}>
            <L kind="overlay">
              <T x={DRM.board.x} y={DRM.board.y - 200} t={QUIZ5[qi].h} size={40} c="#7c3aed" o={Math.min(1, pop(now, QSTART[qi]))} />
              <g transform={`translate(${DRM.board.x} ${DRM.board.y - 40}) scale(${Math.min(1.08, pop(now, QUIZ5[qi].at)).toFixed(3)})`} opacity={Math.min(1, pop(now, QUIZ5[qi].at))}>
                <T x={0} y={40} t={QUIZ5[qi].w} size={120} c="#1f2937" />
              </g>
              {now > QUIZ5[qi].ans + 0.1 && <Mark x={DRM.board.x + 330} y={DRM.board.y - 70} kind={QUIZ5[qi].yes ? "tick" : "cross"} r={44 * Math.min(1, pop(now, QUIZ5[qi].ans + 0.1))} />}
              {qi === 5 && now > T7B.never && (
                <path d={`M ${DRM.board.x - 230} ${DRM.board.y - 20} L ${DRM.board.x + 230 * ease(now, T7B.never, T7B.never + 0.4) * 2 - 230} ${DRM.board.y - 20}`} stroke="#e0312b" strokeWidth={14} strokeLinecap="round" />
              )}
            </L>
            {qi === 5 && <Stamp now={now} at={T7B.falseMem + 0.4} x={DRM.board.x} y={DRM.board.y + 140} t="FALSE MEMORY" rot={-6} size={56} out={T7B.check - 0.3} />}
            <YesNo now={now} q={QUIZ5[qi]} />
          </g>
        )}
        <HostLive now={now} x={DRM.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" />
      </SafeShot>
      <Screen>
        <EraBadge text="1959" pop={box(now, T7.y1959 - 0.1, T7.rm - 0.2)} />
        <EraBadge text="1995" pop={box(now, T7.y1995 - 0.1, T7.noWrite - 0.1)} />
        <Pill x={960} y={1000} t="THE DRM PARADIGM" p={box(now, DS.to - 0.05, T7.deese - 0.1)} size={46} fill="#e4dbff" />
        <Pill x={960} y={1000} t="DON'T WRITE ANYTHING DOWN" p={box(now, T7.noWrite, T7.listen - 0.1)} size={42} />
        <Pill x={960} y={1000} t="LISTEN: FIFTEEN WORDS" p={box(now, T7.listen, T7.remember - 0.1)} size={44} />
        <Pill x={960} y={1000} t="REMEMBER AS MANY AS YOU CAN" p={box(now, T7.remember, T7.here - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="HOLD THEM IN YOUR MIND" p={box(now, T7.hold, T7.clear - 0.1)} size={44} />
        <Pill x={960} y={1000} t="FIVE WORDS · YES OR NO?" p={box(now, T7.five, T7.w1 - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="BED WAS THE FIRST WORD" p={box(now, T7.a1, T7.w2 - 0.1)} size={42} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="TABLE WAS NOT ON THE LIST" p={box(now, T7.a2, T7.w3 - 0.1)} size={42} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="BLANKET WAS ON THE LIST" p={box(now, T7.a3, T7.w4 - 0.1)} size={42} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="BE COMPLETELY HONEST" p={box(now, T7.honest, T7.hear - 0.1)} size={44} />
        <Pill x={960} y={1000} t="DID YOU HEAR 'SLEEP'?" p={box(now, T7.hear, ACT7_END + 0.4)} size={48} fill="#fff2a8" />
        <Pill x={960} y={1000} t="YAWN WAS NEAR THE END" p={box(now, T7B.a5, T7B.rewind - 0.1)} size={42} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="REWIND TO WORD 4" p={box(now, T7B.rewind, T7B.ifYes - 0.1)} size={44} />
        <Pill x={960} y={1000} t="A WARM FLASH OF FAMILIARITY?" p={box(now, T7B.ifYes, T7B.falseMem - 0.1)} size={42} fill="#ffe2c4" />
        <Pill x={960} y={1000} t="A LAB-INDUCED FALSE MEMORY" p={box(now, T7B.falseMem, T7B.never - 0.1)} size={44} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="I NEVER SAID 'SLEEP' · NOT ONCE" p={box(now, T7B.never, T7B.check - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="CHECK THE FIFTEEN WORDS" p={box(now, T7B.check, T7B.orbited - 0.1)} size={44} />
        <Pill x={960} y={1000} t="ALL AROUND SLEEP · NEVER SLEEP" p={box(now, T7B.orbited, DT.from - 1.5)} size={42} fill="#e4dbff" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const wallPortal = gateRect(HOME_KEYS, DQ.from, 1920, HOME_FRAME.x, HOME_FRAME.y, HOME_FRAME.w, HOME_FRAME.h, 12);
const hallFrame7 = gateRect(HALL7_KEYS, DR.to, HALL.w, HALL_FRAME.x, HALL_FRAME.y, HALL_FRAME.w, HALL_FRAME.h, 6);
const test5Portal = gateRect(HALL7_KEYS, DS.from, HALL.w, HALL_DOOR.x, HALL_DOOR.y, HALL_DOOR.w, HALL_DOOR.h, 6);

export const ACT7_SCENES = [
  mkScene("lt-home-b", A6, DQ.from, Home),
  crossScene("lt-dive-wall", DQ.from, DQ.to, { outer: Home, inner: Rad, portal: wallPortal, openAt: 0.7, flash: null }),
  mkScene("lt-rad", DQ.to, DR.from, Rad),
  crossScene("lt-pull-frame7", DR.from, DR.to, { outer: Hall7, inner: Rad, portal: hallFrame7, reverse: true, flash: null }),
  mkScene("lt-hall7", DR.to, DS.from, Hall7),
  crossScene("lt-dive-test5", DS.from, DS.to, { outer: Hall7, inner: Drm, portal: test5Portal, openAt: 0.6, flash: null }),
  mkScene("lt-drm", DS.to, ACT7_END, Drm),
];

export const ACT7_SFX: SfxCue[] = [
  cue(P7_SHOCK, "pop-small"),
  cue(DQ.from - 1.2, "whoosh-soft"),
  cue(DQ.from + 0.05, "whoosh", 0.7),
  cue(T7.y2013 - 0.1, "pop"),
  cue(T7.embedded + 0.3, "pop-small"),
  cue(T7.larger, "click"),
  cue(T7.experts, "pop"),
  cue(T7.missed, "marker"),
  cue(T7.eye, "pop-small"),
  cue(T7.eye + 0.3, "swipe"),
  cue(T7.lookedAt, "click"),
  cue(T7.looking - 0.3, "camera-shutter", 0.6),
  cue(DR.from + 0.05, "whoosh", 0.7),
  cue(T7.edits, "power-down", 0.5),
  cue(T7.test5, "pop"),
  cue(T7.warning, "whoosh-soft"),
  cue(T7.falseMem, "neuron-zap", 0.35),
  cue(DS.from + 0.05, "whoosh", 0.7),
  cue(T7.drm, "camera-shutter", 0.6),
  cue(T7.deese - 0.2, "pop-small"),
  cue(T7.y1959 - 0.1, "pop"),
  cue(T7.rm, "pop-small"),
  cue(T7.y1995 - 0.1, "pop"),
  cue(T7.noWrite, "click"),
  cue(T7.here - 0.2, "camera-shutter", 0.6),
  ...T7.words.map((t, i) => cue(t, (["pop-small", "click", "pop", "swipe"] as const)[i % 4], 0.6)), // one cue per word: the FILLER would add 15 more
  cue(T7.hold + 0.4, "whoosh-soft"),
  cue(T7.clear, "clock-tick", 0.6),
  cue(T7.door - 0.3, "camera-shutter", 0.6),
  cue(T7.five, "pop"),
  cue(T7.bed, "pop"),
  cue(T7.a1 + 0.1, "marker"),
  cue(T7.table, "pop"),
  cue(T7.a2 + 0.1, "swipe"),
  cue(T7.blanket, "pop"),
  cue(T7.a3 + 0.1, "marker"),
  cue(T7.sleep, "pop"),
  cue(T7.hear, "heartbeat", 0.4),
];
