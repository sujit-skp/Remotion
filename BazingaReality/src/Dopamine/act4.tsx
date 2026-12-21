// Story 17.1 · ACT 4 = PART 4 ("That is why you can scroll for two hours…" → "…frustration, restlessness, and emptiness.")
// Claude, 2026-12-20. Part 3 ends in the 11:45 bedroom (Bed3); this part opens on that frame (lead layer = act3 Bed3).
//  A  BEDROOM — the clock jumps to 1:45 (two hours); the LIKING dial drops to zero (CHECKED OUT 1H 40M AGO) while
//     WANTING stays maxed (STILL AT 100 MPH); IN REAL TIME → DIVE into the wall frame →
//  B  SCHULTZ'S LAB, 1997 — name tag only (no free photo); source chip SCHULTZ, DAYAN & MONTAGUE · SCIENCE · 1997;
//     a monkey at the cue panel (light, tone, juice spout), Flow s13 framed; the big monitor plots one dopamine neuron:
//     BEFORE LEARNING the burst is at JUICE; AFTER LEARNING it slides back to LIGHT; JUICE WITHHELD → the trace dips
//     BELOW BASELINE → DIVE into the cue light →
//  C  RPE BOARD (host) — REWARD PREDICTION ERROR; GOT − EXPECTED; BETTER = SPIKE · AS EXPECTED = FLAT · WORSE = DIP;
//     FRUSTRATION · RESTLESSNESS · EMPTINESS.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { EthanInBed, FRAME_SHAPE } from "./act1";
import { ACT3_END, Bed3 } from "./act3";
import { Pill, Screen, SrcChip } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { HOST_S, NameTag, PAL, Toon } from "./lib/cast";
import { DayChip, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { BED, BedroomBack, Blanket, FEET } from "./lib/sets1";
import { Gauge } from "./lib/sets3";
import { MLAB, MiniGraph, MlabBack, Monkey, RPE, RpeBack, Trace } from "./lib/sets4";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT3_END;
export const T4 = {
  scroll: at("That is why you can scroll for two hours", a0),
  miserable: at("feel miserable", a0),
  unable: at("unable to put the phone down", a0),
  likingOut: at("liking system checked out", a0),
  wantingFloor: at("wanting system is still floored", a0),
  mph: at("a hundred miles an hour", a0),
  interesting: at("And it gets even more interesting", a0),
  realTime: at("fires in real time", a0),
  y1997: at("In nineteen ninety-seven", a0),
  schultz: at("Wolfram Schultz", a0),
  science: at("in the journal Science", a0),
  recorded: at("Schultz recorded the electrical activity", a0),
  primates: at("in primates", a0),
  light: at("a light flashes", a0),
  tone: at("a tone plays", a0),
  juice: at("a drop of fruit juice", a0),
  beginning: at("At the very beginning", a0),
  quiet: at("stayed quiet when the light flashed", a0),
  spiked: at("then spiked sharply", a0),
  learned: at("But once the animal learned", a0),
  predicted: at("light predicted the juice", a0),
  remarkable: at("something remarkable happened", a0),
  backward: at("The dopamine spike moved backward in time", a0),
  stopped: at("The neurons stopped firing", a0),
  instead: at("Instead they fired the exact millisecond", a0),
  boring: at("The reward itself became boring", a0),
  high: at("The anticipation became the high", a0),
  important: at("the most important part", a0),
  whatHappened: at("What happened when the light flashed", a0),
  withheld: at("researchers withheld the juice", a0),
  notNormal: at("did not just return to normal", a0),
  crashed: at("They crashed sharply below baseline", a0),
  rpe: at("Schultz called this Reward Prediction Error", a0),
  constantly: at("Your brain is constantly calculating", a0),
  expected: at("what it expected and what it got", a0),
  beats: at("When reality beats your expectation", a0),
  matches: at("When reality matches your expectation", a0),
  short: at("when reality falls short", a0),
  frustration: at("stab of frustration", a0),
};
export const ACT4_END = mid("and emptiness", "Now look at the device", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const D1 = { from: T4.y1997 - 0.5, to: T4.y1997 + 0.45 }; // dive into the wall frame
const D2 = { from: T4.rpe - 0.45, to: T4.rpe + 0.4 }; // dive into the cue light

// ================================================================== A · BEDROOM, 1:45 AM
const GW = { x: 760, y: 210 } as const;
const GL = { x: 1010, y: 210 } as const;
const Bed4: React.FC<{ readonly now: number }> = ({ now }) => {
  const lead = 1 - ease(now, a0, a0 + 0.5);
  const later = now > T4.scroll + 1.0;
  const g = ease(now, T4.unable - 0.2, T4.unable + 0.3);
  const liking = 0.75 * (1 - ease(now, T4.likingOut + 0.3, T4.likingOut + 1.4));
  return (
    <>
      <SafeShot now={now} keys={[[0, 1, 960, 540]]} worldW={1920} shot="rd-bed4">
        <BedroomBack clock={later ? "1:45" : "11:45"} />
        <FlowPic n={1} now={now} at={-100} shape={FRAME_SHAPE} clip={false} />
        <EthanInBed now={now} second={false} />
        <Blanket />
        {g > 0.01 && (
          <L kind="overlay">
            <g opacity={g}>
              <Gauge x={GW.x} y={GW.y} v={0.98} label="WANTING" c={PAL.blue} />
              <Gauge x={GL.x} y={GL.y} v={liking} label="LIKING" c={PAL.orange} />
            </g>
          </L>
        )}
      </SafeShot>
      {lead > 0.01 && (
        <g opacity={lead}>
          <Bed3 now={a0} />
        </g>
      )}
      <Screen>
        <DayChip t="1:45 AM" p={box(now, T4.scroll + 1.1, D1.from)} />
        <Pill x={960} y={1000} t="TWO HOURS · MISERABLE" p={box(now, T4.miserable, T4.likingOut - 0.1)} size={42} />
        <Pill x={960} y={1000} t="LIKING: CHECKED OUT 1H 40M AGO" p={box(now, T4.likingOut + 0.2, T4.wantingFloor - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1000} t="WANTING: STILL AT 100 MPH" p={box(now, T4.mph, T4.interesting - 0.1)} size={40} />
        <Pill x={960} y={1000} t="DOPAMINE IN REAL TIME" p={box(now, T4.realTime, D1.from)} size={42} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== B · SCHULTZ'S LAB, 1997
const MLAB_FRAME = { kind: "rect" as const, x: MLAB.frame.x, y: MLAB.frame.y, w: MLAB.frame.w, h: MLAB.frame.h, rx: 12 };
const LIGHTS = [T4.light, T4.quiet, T4.instead, T4.whatHappened];
const DROPS = [T4.juice, T4.spiked + 0.1, T4.stopped];
const Mlab: React.FC<{ readonly now: number }> = ({ now }) => {
  const light = LIGHTS.some((t) => now > t && now < t + 1.0) ? 1 : 0;
  const tone = now > T4.tone && now < T4.tone + 1.0 ? 1 - (now - T4.tone) : 0;
  const dropT = DROPS.find((t) => now > t && now < t + 0.7);
  const drop = dropT !== undefined ? (now - dropT) / 0.7 : 0;
  const lick = DROPS.some((t) => now > t + 0.4 && now < t + 1.4) ? Math.abs(Math.sin((now - 0.4) * 9)) : 0;
  const noJuice = ease(now, T4.withheld + 0.2, T4.withheld + 0.5);
  const amp = now < T4.beginning ? 0.35 * ease(now, T4.recorded, T4.recorded + 0.6) : ease(now, T4.spiked, T4.spiked + 0.3);
  const peak = now < T4.beginning ? 0.5 : 1 - ease(now, T4.backward + 0.3, T4.backward + 2.0);
  const dip = ease(now, T4.crashed - 0.2, T4.crashed + 0.5);
  const label = now < T4.beginning ? "ONE DOPAMINE NEURON" : now < T4.learned ? "BEFORE LEARNING" : now < T4.whatHappened ? "AFTER LEARNING" : "JUICE WITHHELD";
  return (
    <>
      <SafeShot now={now} keys={[[0, 1, 960, 540]]} worldW={1920} shot="rd-mlab">
        <MlabBack light={light} tone={tone} drop={drop} noJuice={noJuice * (1 - ease(now, D2.from - 0.3, D2.from))} />
        <FlowPic n={13} now={now} at={D1.to} shape={MLAB_FRAME} />
        <Monkey x={MLAB.monkey.x + 40} y={FEET} s={1.0} lick={lick} happy={lick > 0 ? 1 : 0} />
        <Trace amp={amp} peak={peak} dip={dip} label={label} lp={ease(now, T4.recorded, T4.recorded + 0.4)} marks={ease(now, T4.light - 0.2, T4.light + 0.2)} />
        <Toon x={MLAB.schultzX} y={FEET} scale={1.4} body="shirt" labcoat color="#8aa1b1" trousers="#3d405b" hair="short" hairColor="#9a9086" glasses headShape="oval" facing={-1} expression="neutral" />
        {now > T4.schultz - 0.1 && now < T4.light && <NameTag x={MLAB.schultzX - 190} y={520} name="SCHULTZ" sub="1997" />}
      </SafeShot>
      <Screen>
        <DayChip t="1997" p={box(now, D1.to - 0.1, T4.recorded)} />
        <SrcChip x={960} y={1010} t="SCHULTZ, DAYAN & MONTAGUE · SCIENCE · 1997" p={box(now, T4.science, T4.recorded + 1.5)} />
        <Pill x={1290} y={1000} t="THE REWARD BECAME BORING" p={box(now, T4.boring, T4.high - 0.1)} size={40} />
        <Pill x={1290} y={1000} t="THE ANTICIPATION BECAME THE HIGH" p={box(now, T4.high, T4.important - 0.1)} size={38} fill="#fff2a8" />
        <Pill x={1290} y={1000} t="NO JUICE?" p={box(now, T4.withheld + 0.2, T4.crashed - 0.2)} size={42} />
        <Pill x={1290} y={1000} t="A CRASH BELOW BASELINE" p={box(now, T4.crashed, D2.from)} size={40} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== C · RPE BOARD
const RB = RPE.board;
export const Rpe: React.FC<{ readonly now: number }> = ({ now }) => {
  const hostO = ease(now, D2.to, D2.to + 0.4);
  return (
    <>
      <SafeShot now={now} keys={[[0, 1, 960, 540]]} worldW={1920} shot="rd-rpe">
        <RpeBack />
        <L kind="props">
          <T x={RB.x + RB.w / 2} y={RB.y + 80} t="REWARD PREDICTION ERROR" size={56} c={PAL.navy} o={ease(now, D2.to, D2.to + 0.3)} />
          <g opacity={ease(now, T4.expected, T4.expected + 0.4)}>
            <T x={RB.x + RB.w / 2} y={RB.y + 160} t="WHAT YOU GOT  −  WHAT YOU EXPECTED" size={42} c={PAL.coral} />
          </g>
        </L>
        <L kind="overlay">
          <MiniGraph x={RB.x + 240} y={RB.y + 400} kind={1} p={box(now, T4.beats + 0.2)} c={PAL.blue} title="BETTER" sub="SPIKE" />
          <MiniGraph x={RB.x + RB.w / 2} y={RB.y + 400} kind={0} p={box(now, T4.matches + 0.2)} c="#6c737c" title="AS EXPECTED" sub="FLAT" />
          <MiniGraph x={RB.x + RB.w - 240} y={RB.y + 400} kind={-1} p={box(now, T4.short + 0.2)} c={PAL.bad} title="WORSE" sub="DIP" />
        </L>
        {hostO > 0.01 && <HostLive now={now} x={RPE.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T4.short ? "worried" : "happy"} opacity={hostO} />}
      </SafeShot>
      <Screen>
        <Pill x={860} y={1000} t="FRUSTRATION · RESTLESSNESS · EMPTINESS" p={box(now, T4.frustration)} size={40} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const framePortal = gateRect([[0, 1, 960, 540]], D1.from, 1920, BED.frame.x - BED.frame.w / 2, BED.frame.y - BED.frame.h / 2, BED.frame.w, BED.frame.h, 14);
const lightPortal = gateCircle([[0, 1, 960, 540]], D2.from, 1920, MLAB.panel.x, MLAB.panel.y + 50, 44);

export const ACT4_SCENES = [
  mkScene("rd-bed4", a0, D1.from, Bed4),
  crossScene("rd-dive-frame4", D1.from, D1.to, { outer: Bed4, inner: Mlab, portal: framePortal }),
  mkScene("rd-mlab", D1.to, D2.from, Mlab),
  crossScene("rd-dive-light", D2.from, D2.to, { outer: Mlab, inner: Rpe, portal: lightPortal, innerBg: "#fde2c4" }),
  mkScene("rd-rpe", D2.to, ACT4_END, Rpe),
];

export const ACT4_SFX: SfxCue[] = [
  cue(T4.scroll + 1.0, "clock-tick", 0.7),
  cue(T4.miserable, "pop-small"),
  cue(T4.unable - 0.2, "pop"),
  cue(T4.likingOut + 0.3, "power-down", 0.45),
  cue(T4.mph, "whoosh-soft"),
  cue(T4.realTime, "pop-small"),
  cue(D1.from + 0.05, "whoosh"),
  cue(T4.schultz, "pop-small"),
  cue(T4.science, "camera-shutter", 0.6),
  cue(T4.recorded, "neuron-zap", 0.45),
  cue(T4.light, "ding", 0.6),
  cue(T4.tone, "dingdong", 0.07), // QC part04: 2.2 dB under the voice at 0.5 → −17 dB
  cue(T4.juice, "drip", 0.6),
  cue(T4.quiet, "click"),
  cue(T4.spiked + 0.1, "drip", 0.6),
  cue(T4.learned, "marker"),
  cue(T4.backward + 0.3, "whoosh-soft"),
  cue(T4.stopped, "drip", 0.6),
  cue(T4.instead, "click"),
  cue(T4.boring, "pop-small"),
  cue(T4.high, "pop"),
  cue(T4.whatHappened, "click"),
  cue(T4.withheld + 0.2, "pop-small"),
  cue(T4.crashed, "power-down", 0.45),
  cue(D2.from + 0.05, "whoosh"),
  cue(T4.expected, "marker"),
  cue(T4.beats + 0.2, "pop"),
  cue(T4.matches + 0.2, "pop"),
  cue(T4.short + 0.2, "pop"),
  cue(T4.frustration, "pop-small"),
];
