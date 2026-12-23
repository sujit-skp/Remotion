// Story 17.2 · ACT 6 = PART 6 ("In nineteen ninety-nine…" → "…dozens of times today.")
// Claude, 2026-12-21. Part 1–5 lessons kept (no wink, nothing on heads, ≥ 60 px edges, centred gateways, no-flash tall
// gateways, neon only round things that are there, no empty sets, FlowPic stills popped in with p, cue levels measured).
//  A  SCREENING ROOM (Part 5's last place, drawn in act5: 1999 + Flow s19 on the screen) → DIVE into the screen →
//  B  HARVARD 1999 — DANIEL SIMONS (no free photo: plain figure + tag) + CHRISTOPHER CHABRIS (real photo, Commons CC BY-SA
//     2.5); the frame: s19 → s20 (six players, two balls; count the white team's passes) → s21 (the gorilla: 9 s in plain
//     sight) → s22 (anything unusual? roughly half had not seen it) → INATTENTIONAL BLINDNESS → push → DIVE →
//  C  SPOT — eyes = HD cameras? no; too much to process (funnel); a ruthless spotlight (Flow s23); what you look for = HD;
//     everything else (the gorilla) quietly DELETED → PULL BACK into the living-room frame →
//  D  HOME — the live test: socks or shoes? easy; the nearest door handle (Flow s24, the handle glows)? the battery ?%?
//     most people have to guess.  (Part 7 continues: the 2013 radiologist study.)
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT5_END, DN, Screening } from "./act5";
import { ARCHIVE } from "./archive";
import { Framed, Pill, Screen } from "./lib/actui";
import { Stamp, cue, mid } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, NameTag, Toon } from "./lib/cast";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { FEET } from "./lib/sets1";
import { Chip } from "./lib/sets3";
import { Label, SCR_SCREEN } from "./lib/sets5";
import { Camcorder, Funnel, HAR, HAR_FRAME, HOME, HOME_FRAME, HarvardBack, HomeBack, SPOT, SpotBack } from "./lib/sets6";
import { crossScene, gateRect } from "./lib/travel";
import { EraBadge } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const A5 = ACT5_END;
export const T6 = {
  simons: at("Daniel Simons", A5),
  chabris: at("Christopher Chabris", A5),
  filmed: at("filmed a short video", A5),
  six: at("of six people", A5),
  white: at("three wearing white shirts", A5),
  passing: at("passing two basketballs", A5),
  asked: at("They asked test subjects", A5),
  count: at("count the exact number of passes", A5),
  ignore: at("ignore the team in the black shirts", A5),
  halfway: at("Halfway through the video", A5),
  turns: at("turns to face the camera", A5),
  thumps: at("thumps their chest", A5),
  nine: at("The gorilla is in plain sight", A5),
  ended: at("When the video ended", A5),
  right: at("Most got the count right", A5),
  unusual: at("Did you notice anything unusual", A5),
  half: at("Roughly half of the people", A5),
  notSeen: at("They had not seen the gorilla", A5),
  direct: at("Even when asked directly", A5),
  called: at("called this Inattentional Blindness", A5),
  terrifying: at("Here is the terrifying part", A5),
  hd: at("high definition video cameras", A5),
  notCam: at("They are not", A5 + 80),
  millions: at("Your brain receives millions", A5),
  spotlight: at("ruthless spotlight of attention", A5),
  looking: at("Whatever you are actively looking for", A5),
  everything: at("Everything else", A5),
  deleted: at("gets quietly deleted", A5),
  live: at("here is the live test", A5),
  socks: at("what color are the socks", A5),
  easy: at("Easy you probably know", A5),
  handle: at("what is the exact shape of the handle", A5),
  battery: at("what is the exact battery percentage", A5),
  guess: at("Most people have to pause and guess", A5),
  doorPast: at("looked right past that door handle", A5),
  batteryPast: at("swept past that battery icon", A5),
};
export const ACT6_END = mid("dozens of times today", "Even more shocking", T6.guess);
/** Part 7 opens in this living room: the camera pushes onto the wall frame and dives through it (DQ). */
export const P7_SHOCK = at("Even more shocking", ACT6_END - 1);
export const DQ = { from: P7_SHOCK + 1.05, to: P7_SHOCK + 2.25 } as const;

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const win = (now: number, a: number, b: number) => ease(now, a - 0.2, a + 0.2) * (1 - ease(now, b - 0.2, b + 0.2)); // cross-fade window

// ------------------------------------------------------------------ travel windows
const DO = { from: T6.terrifying - 0.3, to: T6.terrifying + 0.9 }; // into the Harvard frame
const DP = { from: T6.live - 0.75, to: T6.live + 0.45 }; // pull back into the living-room frame

// ================================================================== B · HARVARD 1999
const HAR_KEYS: readonly CamKey[] = [
  [DN.to, 1.0, 960, 540],
  [DO.from - 1.3, 1.0, 960, 540],
  [DO.from, 1.5, HAR.frame.x, HAR.frame.y], // the frame centred (camera limits keep it within ~60 px)
];
const HPIC = { kind: "rect" as const, x: HAR.frame.x, y: HAR.frame.y, w: HAR.frame.w, h: HAR.frame.h, rx: 12 };
const Harvard: React.FC<{ readonly now: number }> = ({ now }) => {
  const simO = pop(now, T6.simons - 0.2);
  const passes = now > T6.count + 0.8 && now < T6.halfway ? Math.min(5, 1 + Math.floor((now - T6.count - 0.8) / 1.3)) : 0;
  return (
    <>
      <SafeShot now={now} keys={HAR_KEYS} worldW={1920} shot="lt-harvard">
        <HarvardBack />
        {simO > 0.01 && (
          <g opacity={Math.min(1, simO)}>
            <Toon x={HAR.simonsX} y={FEET} scale={CAST_S} facing={1} body="shirt" color="#6c8ebf" trousers="#3d405b" hair="short" hairColor="#4a3b30" expression="neutral" rightArm={40} />
            <NameTag x={HAR.tag.x} y={HAR.tag.y} name="DANIEL SIMONS" sub="PSYCHOLOGIST" />
          </g>
        )}
        <Framed item={ARCHIVE.chabris} x={HAR.photo.x} y={HAR.photo.y} w={HAR.photo.w} h={HAR.photo.h} p={pop(now, T6.chabris - 0.2)} t={(now - T6.chabris) / 10} label="CHRISTOPHER CHABRIS (REAL)" />
        <g opacity={win(now, -1, T6.six)}>
          <FlowPic n={19} now={now} at={A5 + 0.4} shape={HPIC} />
        </g>
        {now > T6.six - 0.3 && (
          <g opacity={win(now, T6.six, T6.halfway + 0.3)}>
            <FlowPic n={20} now={now} at={T6.six} shape={HPIC} />
          </g>
        )}
        {now > T6.halfway && (
          <g opacity={win(now, T6.halfway + 0.3, T6.unusual)}>
            <FlowPic n={21} now={now} at={T6.halfway + 0.3} shape={HPIC} />
          </g>
        )}
        {now > T6.unusual - 0.3 && (
          <g opacity={win(now, T6.unusual, 1e9)}>
            <FlowPic n={22} now={now} at={T6.unusual} shape={HPIC} />
          </g>
        )}
        {/* one label at a time under the frame */}
        <Label x={HAR.frame.x} y={HAR.counterY} t="SIX PLAYERS" fill="#4a4e69" size={32} p={box(now, T6.six, T6.white - 0.1)} />
        <Label x={HAR.frame.x} y={HAR.counterY} t="3 WHITE SHIRTS · 3 BLACK SHIRTS" fill="#4a4e69" size={26} p={box(now, T6.white, T6.passing - 0.1)} />
        <Label x={HAR.frame.x} y={HAR.counterY} t="TWO BASKETBALLS" fill="#f08a24" size={32} p={box(now, T6.passing, T6.count + 0.7)} />
        {passes > 0 && <Label key={passes} x={HAR.frame.x} y={HAR.counterY} t={`WHITE-TEAM PASSES: ${passes}`} fill="#2563eb" size={32} p={box(now, T6.count + 0.8 + (passes - 1) * 1.3, T6.halfway - 0.1)} />}
        <Label x={HAR.frame.x} y={HAR.chipsY} t="IGNORE THE BLACK SHIRTS" fill="#1f2937" size={28} p={box(now, T6.ignore, T6.halfway - 0.1)} />
        <Label x={HAR.frame.x} y={HAR.counterY} t="TURNS TO FACE THE CAMERA" fill="#4a4e69" size={30} p={box(now, T6.turns, T6.thumps - 0.1)} />
        <Label x={HAR.frame.x} y={HAR.counterY} t="THUMPS ITS CHEST" fill="#4a4e69" size={32} p={box(now, T6.thumps, T6.nine - 0.1)} />
        <Label x={HAR.frame.x} y={HAR.counterY} t="9 SECONDS IN PLAIN SIGHT" fill="#e0312b" size={34} p={box(now, T6.nine, T6.ended - 0.1)} />
        <Label x={HAR.frame.x} y={HAR.counterY} t="HOW MANY PASSES?" fill="#2563eb" size={34} p={box(now, T6.ended, T6.right - 0.1)} />
        <Label x={HAR.frame.x} y={HAR.counterY} t="MOST COUNTED RIGHT" fill="#16a34a" size={34} p={box(now, T6.right, T6.half - 0.1)} />
        <Label x={HAR.frame.x} y={HAR.counterY} t="ROUGHLY HALF MISSED THE GORILLA" fill="#e0312b" size={28} p={box(now, T6.half, T6.called - 0.1)} />
        <Label x={HAR.frame.x} y={HAR.counterY} t="INATTENTIONAL BLINDNESS" fill="#7c3aed" size={34} p={box(now, T6.called, DO.from - 1.4)} />
      </SafeShot>
      <Screen>
        <EraBadge text="1999" pop={box(now, DN.to - 1, DO.from - 1.6)} />
        <Pill x={960} y={1000} t="HARVARD UNIVERSITY" p={box(now, DN.to - 0.05, T6.filmed - 0.1)} size={44} />
        <Pill x={960} y={1000} t="A SHORT VIDEO, JUST OVER A MINUTE" p={box(now, T6.filmed, T6.asked - 0.1)} size={40} />
        <Pill x={960} y={1000} t="COUNT THE WHITE TEAM'S PASSES" p={box(now, T6.asked, T6.halfway - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="HALFWAY THROUGH: A GORILLA" p={box(now, T6.halfway, T6.nine - 0.1)} size={42} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="IN PLAIN SIGHT" p={box(now, T6.nine, T6.ended - 0.1)} size={44} />
        <Pill x={960} y={1000} t="HOW MANY PASSES?" p={box(now, T6.ended, T6.unusual - 0.1)} size={44} />
        <Pill x={960} y={1000} t="ANYTHING UNUSUAL?" p={box(now, T6.unusual, T6.half - 0.1)} size={46} fill="#fff2a8" />
        <Pill x={960} y={1000} t="THEY HAD NOT SEEN THE GORILLA" p={box(now, T6.notSeen, T6.direct - 0.1)} size={42} />
        <Pill x={960} y={1000} t="SURE THERE WAS NO GORILLA" p={box(now, T6.direct, T6.called - 0.1)} size={42} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="INATTENTIONAL BLINDNESS" p={box(now, T6.called, DO.from - 1.4)} size={50} fill="#e4dbff" />
      </Screen>
    </>
  );
};

// ================================================================== C · SPOT (attention)
const SPOT_KEYS: readonly CamKey[] = [[DO.to, 1.0, 960, 540]];
const Spot: React.FC<{ readonly now: number }> = ({ now }) => {
  const frameO = Math.min(1, pop(now, T6.spotlight - 0.2));
  const camO = box(now, DO.from + 0.1, T6.millions - 0.3); // already there while the dive opens (no empty room)
  const funO = box(now, T6.millions, T6.everything - 0.35);
  const gorO = pop(now, T6.everything);
  const grey = ease(now, T6.deleted, T6.deleted + 0.6);
  // camcorder + funnel fill the centre while the room is otherwise empty; the funnel slides left when the spotlight frame comes
  const lx = 960 - (960 - SPOT.left.x) * ease(now, T6.spotlight - 0.7, T6.spotlight - 0.1);
  return (
    <>
      <SafeShot now={now} keys={SPOT_KEYS} worldW={1920} shot="lt-spot">
        <SpotBack frameO={frameO} />
        <g transform="translate(960 420) scale(1.35) translate(-960 -420)">
          <Camcorder x={960} y={420} o={Math.min(1, camO)} />
        </g>
        <L kind="overlay">{now > T6.notCam && now < T6.millions - 0.3 && <Mark x={960 + 170} y={420 - 140} kind="cross" r={56 * Math.min(1, pop(now, T6.notCam))} />}</L>
        <g transform={`translate(${lx} 440) scale(1.25) translate(${-lx} -440)`}>
          <Funnel x={lx} y={440} o={Math.min(1, funO)} t={now} />
        </g>
        {frameO > 0.01 && <FlowPic n={23} now={now} at={T6.spotlight - 0.2} shape={{ kind: "rect", x: SPOT.frame.x, y: SPOT.frame.y, w: SPOT.frame.w, h: SPOT.frame.h, rx: 12 }} p={frameO} />}
        <Label x={SPOT.frame.x} y={620} t="WHAT YOU LOOK FOR: HD" fill="#d98e00" size={34} p={pop(now, T6.looking)} />
        {gorO > 0.01 && (
          <g opacity={1 - 0.6 * grey}>
            <FlowPic n={21} now={now} at={T6.everything} shape={{ kind: "rect", x: SPOT.left.x, y: SPOT.left.y - 20, w: 480, h: 270, rx: 12 }} p={gorO} clip={false} />
          </g>
        )}
        <Stamp now={now} at={T6.deleted + 0.2} x={SPOT.left.x} y={SPOT.left.y - 20} t="DELETED" rot={-10} size={60} out={DP.from - 0.2} />
        <HostLive now={now} x={SPOT.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T6.terrifying && now < T6.terrifying + 1.4 ? "surprised" : "happy"} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="THE TERRIFYING PART" p={box(now, DO.to - 0.05, T6.hd - 0.1)} size={44} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="YOUR EYES = HD CAMERAS?" p={box(now, T6.hd, T6.notCam - 0.1)} size={44} />
        <Pill x={960} y={1000} t="THEY ARE NOT" p={box(now, T6.notCam, T6.millions - 0.1)} size={46} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="MORE THAN YOUR BRAIN CAN PROCESS" p={box(now, T6.millions, T6.spotlight - 0.1)} size={40} />
        <Pill x={960} y={1000} t="A RUTHLESS SPOTLIGHT" p={box(now, T6.spotlight, T6.looking - 0.1)} size={46} fill="#fff2a8" />
        <Pill x={960} y={1000} t="WHAT YOU LOOK FOR: HIGH DEFINITION" p={box(now, T6.looking, T6.everything - 0.1)} size={40} />
        <Pill x={960} y={1000} t="EVERYTHING ELSE…" p={box(now, T6.everything, T6.deleted - 0.1)} size={44} />
        <Pill x={960} y={1000} t="QUIETLY DELETED" p={box(now, T6.deleted, DP.from - 0.35)} size={46} fill="#ffd9d2" />
      </Screen>
    </>
  );
};

// ================================================================== D · HOME (the live test)
export const HOME_KEYS: readonly CamKey[] = [
  [DP.to, 1.0, 960, 540],
  [DQ.from - 1.2, 1.0, 960, 540],
  [DQ.from, 1.8, HOME.frame.x, HOME.frame.y], // the wall frame centred before the dive (Part 7)
];
const HFRAME = { kind: "rect" as const, x: HOME.frame.x, y: HOME.frame.y, w: HOME.frame.w, h: HOME.frame.h, rx: 12 };
export const Home: React.FC<{ readonly now: number }> = ({ now }) => {
  const toHandle = ease(now, T6.handle - 0.2, T6.handle + 0.3);
  return (
    <>
      <SafeShot now={now} keys={HOME_KEYS} worldW={1920} shot="lt-home">
        <HomeBack handleGlow={win(now, T6.handle, T6.battery) + win(now, T6.doorPast, T6.batteryPast) * 0.8} />
        <g opacity={1 - toHandle}>
          <FlowPic n={21} now={now} at={DP.from} shape={HFRAME} clip={false} />
        </g>
        {toHandle > 0.01 && (
          <g opacity={toHandle}>
            <FlowPic n={24} now={now} at={T6.handle} shape={HFRAME} />
          </g>
        )}
        <Chip x={HOME.table.x} y={HOME.table.top - 70} t="BATTERY ?%" fill="#2563eb" p={box(now, T6.battery + 0.3)} size={28} />
        <HostLive now={now} x={HOME.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" />
        <Ethan x={HOME.ethanX} y={FEET} scale={CAST_S} facing={1} expression={now > T6.guess ? "worried" : now > T6.easy && now < T6.handle ? "happy" : "neutral"} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="A LIVE TEST · RIGHT NOW" p={box(now, DP.to - 0.05, T6.socks - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="YOUR SOCKS OR SHOES: WHAT COLOR?" p={box(now, T6.socks, T6.easy - 0.1)} size={42} />
        <Pill x={960} y={1000} t="EASY" p={box(now, T6.easy, T6.handle - 0.1)} size={48} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="THE NEAREST DOOR HANDLE: WHAT SHAPE?" p={box(now, T6.handle, T6.battery - 0.1)} size={40} />
        <Pill x={960} y={1000} t="YOUR BATTERY: WHAT PERCENT?" p={box(now, T6.battery, T6.guess - 0.1)} size={42} />
        <Pill x={960} y={1000} t="MOST PEOPLE HAVE TO GUESS" p={box(now, T6.guess, T6.doorPast - 0.1)} size={44} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="LOOKED PAST IT A THOUSAND TIMES" p={box(now, T6.doorPast, T6.batteryPast - 0.1)} size={42} />
        <Pill x={960} y={1000} t="SEEN ALL DAY · NEVER NOTICED" p={box(now, T6.batteryPast, ACT6_END + 0.4)} size={42} />
        <Pill x={960} y={1000} t="EVEN MORE SHOCKING" p={box(now, Math.max(ACT6_END + 0.5, P7_SHOCK), DQ.from - 0.35)} size={44} fill="#ffd9d2" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const screenPortal = gateRect([[0, 1.0, 960, 540]], DN.from, 1920, SCR_SCREEN.x, SCR_SCREEN.y, SCR_SCREEN.w, SCR_SCREEN.h, 8);
const harPortal = gateRect(HAR_KEYS, DO.from, 1920, HAR_FRAME.x, HAR_FRAME.y, HAR_FRAME.w, HAR_FRAME.h, 12);
const homeFrame = gateRect(HOME_KEYS, DP.to, 1920, HOME_FRAME.x, HOME_FRAME.y, HOME_FRAME.w, HOME_FRAME.h, 12);

export const ACT6_SCENES = [
  mkScene("lt-screen-b", A5, DN.from, Screening),
  crossScene("lt-dive-screen", DN.from, DN.to, { outer: Screening, inner: Harvard, portal: screenPortal, flash: null }),
  mkScene("lt-harvard", DN.to, DO.from, Harvard),
  crossScene("lt-dive-har", DO.from, DO.to, { outer: Harvard, inner: Spot, portal: harPortal, openAt: 0.7, flash: null }),
  mkScene("lt-spot", DO.to, DP.from, Spot),
  crossScene("lt-pull-home", DP.from, DP.to, { outer: Home, inner: Spot, portal: homeFrame, reverse: true, flash: null }),
  mkScene("lt-home", DP.to, ACT6_END, Home),
];

export const ACT6_SFX: SfxCue[] = [
  cue(A5 + 0.4, "camera-shutter", 0.6),
  cue(DN.from + 0.05, "whoosh", 0.7),
  cue(T6.simons - 0.2, "pop-small"),
  cue(T6.chabris - 0.2, "pop"),
  cue(T6.six, "camera-shutter", 0.6),
  cue(T6.white, "pop-small"),
  cue(T6.passing, "pop-small"),
  cue(T6.count + 0.8, "click"),
  cue(T6.count + 2.1, "click"),
  cue(T6.count + 3.4, "click"),
  cue(T6.halfway + 0.3, "camera-shutter", 0.6),
  cue(T6.thumps, "boing", 0.35),
  cue(T6.nine, "clock-tick", 0.7),
  cue(T6.right, "pop"),
  cue(T6.unusual, "camera-shutter", 0.6),
  cue(T6.half, "marker"),
  cue(T6.direct, "click", 0.5), // part06 v1: the FILLER pop here measured 9.7 dB under the voice (1:05.2) — code fix only
  cue(T6.called, "neuron-zap", 0.4),
  cue(DO.from - 1.3, "whoosh-soft"),
  cue(DO.from + 0.05, "whoosh", 0.7),
  cue(T6.notCam, "swipe"),
  cue(T6.millions, "pop"),
  cue(T6.spotlight - 0.2, "camera-shutter", 0.6),
  cue(T6.looking, "sparkle-twinkle", 0.5),
  cue(T6.everything, "pop-small"),
  cue(T6.deleted + 0.2, "power-down", 0.6),
  cue(DP.from + 0.05, "whoosh", 0.7),
  cue(T6.socks, "pop"),
  cue(T6.easy, "pop-small"),
  cue(T6.handle - 0.2, "camera-shutter", 0.6),
  cue(T6.battery + 0.3, "click"),
  cue(T6.guess, "marker"),
  cue(T6.doorPast, "pop-small"),
];
