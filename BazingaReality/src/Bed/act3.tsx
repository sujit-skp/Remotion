// Story 16 · ACT 3 = PART 3 ("Tamaki and Sasaki tested…" → "…We are not in the nest.") — Claude, 2026-12-02.
//  A  BRAIN STAGE + EARS (continues Part 2's last frame: its brain/panel fade under the new layer): A REAL ALARM? · beeps
//     into one ear, the odd tone = a snapping twig (Flow s13) · LEFT EAR → asleep right half: slept through · RIGHT EAR →
//     watchful left half: JOLT · finger-tap test: woke more often + faster than Night Two · one week later: safe, both
//     halves deep and in sync → DIVE into the brain →
//  B  SEASIDE: unihemispheric sleep · a dolphin resting at the surface, one half awake (Flow s14) → hop → mallard ducks in a
//     row, the middle ones asleep, the edge duck's outward eye open, a fox in the reeds (Flow s15) · humans can't do full
//     half-brain sleep · a miniature ghost of the circuit → DIVE into the edge duck's open eye →
//  C  BEDROOM, Night One: 3 FT lower · not your street address · a sensory mosaic (hippocampus, amygdala) · geometry flips
//     (Flow s16) · sound off the floorboards, fridge + traffic sharper · cool air pools · ribs, hips, skull feel foreign ·
//     threat detection → WE ARE NOT IN THE NEST.  Part 4 continues on this bedroom shot.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT2_END, BrainBody } from "./act2";
import { Pill } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { CAST_S, HOST_S, INK, Lying, O, PAL, Theo } from "./lib/cast";
import { MaskedClip } from "./lib/clip";
import { Cloud, T, textW } from "./lib/common";
import { FLOW } from "./lib/flow";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { FEET } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { BED, BedroomWorld, MAT_Y, ROOM, ROOM_W } from "./lib/sets";
import { BRAIN_C, BRAIN_W, BrainStage, PANEL, WaveBrain } from "./lib/sets2";
import { Dolphin, Duck, Ear, Fox, NAT, NATURE_W, NatureWorld, SoundArcs } from "./lib/sets3";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT2_END;
export const T3 = {
  tested: at("Tamaki and Sasaki tested", a0),
  alarm: at("like a real alarm", a0),
  slept: at("While volunteers slept", a0),
  beeps: at("soft repetitive beeps", a0),
  oneEar: at("into one ear at a time", a0),
  deviant: at("occasional deviant tones", a0),
  pitch: at("a shifted pitch", a0),
  twig: at("snapping twig in the dark", a0),
  leftEar: at("played into the left ear", a0),
  routing: at("routing primarily to the deeply asleep", a0),
  stirred: at("barely stirred", a0),
  through: at("slept right through them", a0),
  rightEar: at("played into the right ear", a0),
  feeding: at("feeding straight into the vigilant", a0),
  spiked: at("spiked with sharp arousal", a0),
  followup: at("In a follow up test", a0),
  tapped: at("tapped a finger", a0),
  routed: at("sounds routed to the left hemisphere", a0),
  oftener: at("woke them more often", a0),
  faster: at("snapped them awake faster", a0),
  night2: at("than on Night Two", a0),
  second: at("By the second session", a0),
  safe: at("logged the room as safe", a0),
  vanished: at("the asymmetry vanished", a0),
  together: at("Both hemispheres sank together", a0),
  biologists: at("Biologists already knew", a0),
  uni: at("unihemispheric", a0),
  dolphins: at("Bottlenose dolphins", a0),
  breathe: at("awake to breathe", a0),
  sharks: at("watch for sharks", a0),
  rests: at("while the other rests", a0),
  mallards: at("Mallard ducks lined up", a0),
  middle: at("ducks tucked in the middle", a0),
  shut: at("both eyes shut", a0),
  edges: at("ducks on the exposed edges", a0),
  outward: at("outward eye open", a0),
  foxes: at("scanning for foxes", a0),
  humans: at("Humans cannot pull off", a0),
  yet: at("Yet Tamakis team proved", a0),
  ghost: at("miniature ghost", a0),
  bring: at("Now bring that back", a0),
  dropping: at("Why does dropping three feet", a0),
  trip: at("trip this alarm", a0),
  address: at("street address", a0),
  mosaic: at("unconscious sensory mosaic", a0),
  hippo: at("hippocampus", a0),
  amyg: at("amygdala", a0),
  flips: at("spatial geometry flips", a0),
  ceiling: at("The ceiling looks distant", a0),
  doorway: at("the doorway looms overhead", a0),
  sound: at("Sound bounces off floorboards", a0),
  fridge: at("fridge hum", a0),
  traffic: at("traffic sound sharper", a0),
  cooler: at("Cooler air pools below", a0),
  gravity: at("gravitys tactile map", a0),
  ribs: at("ribs hips and skull", a0),
  foreign: at("feels foreign", a0),
  threat: at("Your threat detection system", a0),
  verdict: at("one instant verdict", a0),
  nest: at("We are not in the nest", a0),
};
export const ACT3_END = mid("not in the nest", "So on Night One off the bed", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const D_BRAIN = { from: T3.biologists - 0.6, to: T3.biologists + 0.5 };
const D_EYE = { from: T3.bring - 0.55, to: T3.bring + 0.6 };

const Stamp: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly p: number; readonly rot?: number; readonly c?: string }> = ({ x, y, t, size, p, rot = -6, c = "#d8342c" }) => {
  if (p <= 0.01) return null;
  const w = textW(t, size) + 70;
  const k = p < 1 ? 1.6 - 0.6 * p : 1;
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={clamp01(p * 2)}>
        <rect x={-w / 2} y={-size * 0.82} width={w} height={size * 1.42} rx={14} fill="#fff4f2" opacity={0.92} stroke={c} strokeWidth={8} />
        <T x={0} y={size * 0.34} t={t} size={size} c={c} />
      </g>
    </L>
  );
};
// ================================================================== A · EARS on the brain stage
const EAR_L = { x: BRAIN_C.x - 440, y: 540 };
const EAR_R = { x: BRAIN_C.x + 440, y: 540 };
const EAR_KEYS: readonly CamKey[] = [
  [ACT2_END, 1.04, 960, 540],
  [T3.tested + 1.0, 1.0, 960, 540],
  [D_BRAIN.from, 1.0, 960, 540],
];

const EarBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const lead = 1 - ease(now, ACT2_END, ACT2_END + 0.7);
  const sym = ease(now, T3.together - 0.3, T3.together + 1.2);
  const lc = `rgb(${Math.round(lerp(255, 120, sym))},${Math.round(lerp(196, 140, sym))},${Math.round(lerp(80, 230, sym))})`;
  const leftActive = now > T3.leftEar && now < T3.rightEar;
  const rightActive = now > T3.rightEar && now < T3.second;
  const jolt = now > T3.spiked && now < T3.spiked + 1.6 ? Math.abs(Math.sin((now - T3.spiked) * 9)) * (1 - (now - T3.spiked) / 1.6) : 0;
  const s13 = FLOW.s13;
  const ph = now < T3.leftEar ? 0 : now < T3.followup ? 1 : now < T3.second ? 2 : 3;
  const phO = (a: number, b: number) => ease(now, a, a + 0.4) * (1 - ease(now, b - 0.35, b));
  return (
    <>
      <SafeShot now={now} keys={EAR_KEYS} worldW={BRAIN_W} shot="bd-ears">
        <BrainStage>
          <g transform={`translate(${BRAIN_C.x} ${BRAIN_C.y}) translate(${jolt * 8 * Math.sin(now * 60)} 0) translate(${-BRAIN_C.x} ${-BRAIN_C.y})`}>
            <WaveBrain x={BRAIN_C.x} y={BRAIN_C.y} s={BRAIN_C.s} now={now} lc={lc} rc="rgb(120,140,230)" la={lerp(14, 40, sym) + jolt * 30} ra={40} lf={lerp(1.5, 0.3, sym) + jolt * 3} rf={0.3} eye={1 - sym} zz={1} />
          </g>
          {jolt > 0.01 && <T x={BRAIN_C.x - 200} y={250} t="!" size={150} c="#e0301e" o={clamp01(jolt * 2)} />}
          {/* ears */}
          <g opacity={ease(now, T3.oneEar - 0.3, T3.oneEar + 0.2)}>
            <Ear x={EAR_L.x} y={EAR_L.y} side={-1} s={1.1} hot={leftActive ? 0.6 + 0.4 * Math.sin(now * 6) : 0} />
            <Ear x={EAR_R.x} y={EAR_R.y} side={1} s={1.1} hot={rightActive ? 0.6 + 0.4 * Math.sin(now * 6) : 0} />
          </g>
          <SoundArcs x={EAR_L.x - 40} y={EAR_L.y} side={-1} now={now} odd={now > T3.deviant} o={now > T3.beeps && now < T3.rightEar ? ease(now, T3.beeps, T3.beeps + 0.3) * (1 - ease(now, T3.rightEar - 0.3, T3.rightEar)) : 0} />
          <SoundArcs x={EAR_R.x + 40} y={EAR_R.y} side={1} now={now} odd o={rightActive ? ease(now, T3.rightEar, T3.rightEar + 0.3) * (1 - ease(now, T3.followup - 0.3, T3.followup)) : 0} />
          {/* routes: left ear → right half (over the top); right ear → left half (underneath) */}
          {now > T3.routing - 0.1 && now < T3.second && (
            <path d={`M ${EAR_L.x + 30} ${EAR_L.y - 60} Q ${BRAIN_C.x} ${BRAIN_C.y - 420} ${BRAIN_C.x + 180} ${BRAIN_C.y - 60}`} fill="none" stroke={PAL.blue} strokeWidth={8} strokeDasharray="22 14" opacity={ease(now, T3.routing - 0.1, T3.routing + 0.5)} />
          )}
          {now > T3.feeding - 0.1 && now < T3.second && (
            <path d={`M ${EAR_R.x - 30} ${EAR_R.y + 60} Q ${BRAIN_C.x} ${BRAIN_C.y + 440} ${BRAIN_C.x - 180} ${BRAIN_C.y + 70}`} fill="none" stroke="#e0601f" strokeWidth={8} strokeDasharray="22 14" opacity={ease(now, T3.feeding - 0.1, T3.feeding + 0.5)} />
          )}
          {/* side panel, four phases */}
          <g opacity={ph === 0 ? phO(ACT2_END + 0.2, T3.leftEar) : 0}>
            <T x={PANEL.x + PANEL.w / 2} y={PANEL.y + 80} t="THE ALARM TEST" size={46} c={PAL.navy} />
            {s13 ? (
              now > T3.slept - 0.3 && <MaskedClip now={now} at={T3.slept - 0.3} src={s13} p={pop(now, T3.slept - 0.3)} shape={{ kind: "rect", x: PANEL.x + PANEL.w / 2, y: PANEL.y + 250, w: 440, h: 248, rx: 12 }} rim={PAL.paper} />
            ) : (
              <T x={PANEL.x + PANEL.w / 2} y={PANEL.y + 250} t="ZZZ…" size={70} c="#3d58c9" o={ease(now, T3.slept, T3.slept + 0.4)} />
            )}
            <T x={PANEL.x + PANEL.w / 2} y={PANEL.y + 478} t={now > T3.beeps ? "BEEP · BEEP · BEEP" : ""} size={38} c={PAL.blue} />
            <T x={PANEL.x + PANEL.w / 2} y={PANEL.y + 540} t={now > T3.deviant ? "+ AN ODD TONE" : ""} size={38} c="#e0301e" />
            {now > T3.twig && (
              <g opacity={ease(now, T3.twig, T3.twig + 0.3)} transform={`translate(${PANEL.x + PANEL.w / 2} ${PANEL.y + 596})`}>
                <path d="M -110 0 L -10 -6 M 10 -6 L 110 0" stroke={PAL.woodDark} strokeWidth={14} strokeLinecap="round" />
                <path d="M -6 -30 L 0 -14 L 8 -32 M -14 18 L 0 4 L 14 20" stroke="#e0301e" strokeWidth={5} fill="none" strokeLinecap="round" />
              </g>
            )}
          </g>
          <g opacity={ph === 1 ? phO(T3.leftEar, T3.followup) : 0}>
            <T x={PANEL.x + PANEL.w / 2} y={PANEL.y + 80} t="WHERE THE ODD TONE GOES" size={38} c={PAL.navy} />
            <T x={PANEL.x + 40} y={PANEL.y + 200} t="LEFT EAR → RIGHT HALF" size={36} c={PAL.blue} anchor="start" o={ease(now, T3.routing, T3.routing + 0.4)} />
            <T x={PANEL.x + 40} y={PANEL.y + 260} t={now > T3.through ? "SLEPT RIGHT THROUGH" : now > T3.stirred ? "BARELY STIRRED" : ""} size={34} c={PAL.navy} anchor="start" />
            {now > T3.through && <Mark x={PANEL.x + PANEL.w - 70} y={PANEL.y + 240} kind="tick" r={30} />}
            <T x={PANEL.x + 140} y={PANEL.y + 380} t="RIGHT EAR → LEFT HALF" size={31} c="#c2560f" anchor="start" o={ease(now, T3.feeding, T3.feeding + 0.4)} />
            <T x={PANEL.x + 140} y={PANEL.y + 440} t={now > T3.spiked ? "SHARP JOLT OF AROUSAL" : ""} size={31} c="#e0301e" anchor="start" />
          </g>
          <g opacity={ph === 2 ? phO(T3.followup, T3.second) : 0}>
            <T x={PANEL.x + PANEL.w / 2} y={PANEL.y + 80} t="FINGER-TAP TEST" size={46} c={PAL.navy} />
            {now > T3.tapped && (
              <g transform={`translate(${PANEL.x + PANEL.w / 2} ${PANEL.y + 190 + Math.abs(Math.sin(now * 8)) * 10})`} {...O} strokeWidth={2.6}>
                <rect x={-24} y={-70} width={48} height={110} rx={24} fill="#ffd9c0" />
                <rect x={-90} y={44} width={180} height={20} rx={8} fill={PAL.navy} />
              </g>
            )}
            {[
              { t: T3.oftener, s: "WOKE MORE OFTEN", y: 340, v: 0.8 },
              { t: T3.faster, s: "WOKE FASTER", y: 450, v: 0.85 },
            ].map((r) => (
              <g key={r.s} opacity={ease(now, r.t, r.t + 0.4)}>
                <T x={PANEL.x + 50} y={PANEL.y + r.y - 14} t={r.s} size={32} c={PAL.navy} anchor="start" />
                <rect x={PANEL.x + 50} y={PANEL.y + r.y} width={PANEL.w - 100} height={40} rx={12} fill="#eef1f7" {...O} strokeWidth={2.2} />
                <rect x={PANEL.x + 54} y={PANEL.y + r.y + 4} width={(PANEL.w - 108) * r.v * ease(now, r.t, r.t + 0.8)} height={32} rx={10} fill="#f08a24" stroke="none" />
              </g>
            ))}
            <T x={PANEL.x + PANEL.w / 2} y={PANEL.y + 570} t={now > T3.night2 ? "NIGHT 1 vs NIGHT 2" : ""} size={34} c="#c2560f" />
          </g>
          <g opacity={ph === 3 ? phO(T3.second, D_BRAIN.from + 0.4) : 0}>
            <T x={PANEL.x + PANEL.w / 2} y={PANEL.y + 80} t="ONE WEEK LATER" size={46} c={PAL.navy} />
            <T x={PANEL.x + 40} y={PANEL.y + 210} t={now > T3.safe ? "ROOM LOGGED AS SAFE" : ""} size={36} c={PAL.blue} anchor="start" />
            {now > T3.safe + 0.3 && <Mark x={PANEL.x + PANEL.w - 60} y={PANEL.y + 196} kind="tick" r={28} />}
            <T x={PANEL.x + 40} y={PANEL.y + 320} t={now > T3.vanished ? "LOPSIDED → GONE" : ""} size={36} c={PAL.navy} anchor="start" />
            <T x={PANEL.x + 40} y={PANEL.y + 430} t={now > T3.together ? "BOTH HALVES DEEP" : ""} size={36} c={PAL.blue} anchor="start" />
          </g>
          {/* host in front of the panel's lower-left corner (the panel keeps that corner empty) */}
          <HostLive now={now} x={1290} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={115} pointer="point" />
        </BrainStage>
      </SafeShot>
      {lead > 0.01 && (
        <g opacity={lead}>
          <BrainBody now={ACT2_END} />
        </g>
      )}
      <Pill x={700} y={96} t="A REAL ALARM?" p={box(now, T3.alarm, T3.slept + 1.2)} size={46} />
      <Pill x={700} y={96} t="ONE EAR AT A TIME" p={box(now, T3.oneEar, T3.deviant)} />
      <Pill x={700} y={96} t="ODD TONE = SNAPPING TWIG" p={box(now, T3.twig, T3.leftEar)} fill="#ffe1dc" />
      <Pill x={700} y={96} t="ONE WEEK LATER: IN SYNC" p={box(now, T3.together, D_BRAIN.from)} fill="#eaf2ff" />
    </>
  );
};

// ================================================================== B · SEASIDE (dolphin + ducks)
const DUCK_Y = 700;
const DUCKS = [0, 1, 2, 3, 4].map((i) => NAT.duck0 + i * NAT.duckStep);
const EDGE_EYE = { x: DUCKS[4] + 80 * 1.3, y: DUCK_Y - 116 * 1.3, r: 14 };
const NAT_KEYS: readonly CamKey[] = [
  [D_BRAIN.to, 1.15, 1000, 560],
  [T3.mallards - 0.4, 1.15, 1000, 560],
  [T3.mallards + 0.3, 1.0, 2100, 540],
  [T3.mallards + 1.1, 1.15, 3180, 560],
  [D_EYE.from - 1.5, 1.15, 3180, 560],
  [D_EYE.from - 0.6, 2.4, EDGE_EYE.x - 20, EDGE_EYE.y + 30],
  [D_EYE.from, 2.4, EDGE_EYE.x - 20, EDGE_EYE.y + 30],
];
const NatureBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const s14 = FLOW.s14;
  const s15 = FLOW.s15;
  return (
    <>
      <SafeShot now={now} keys={NAT_KEYS} worldW={NATURE_W} shot="bd-nature">
        <NatureWorld>
          {/* dolphin: one half of its brain awake */}
          <Dolphin x={NAT.dolphin} y={SEA_Y_DOLPHIN} s={1.25} now={now} eye={1} />
          <g opacity={ease(now, T3.breathe - 0.2, T3.breathe + 0.3)} transform={`translate(${NAT.dolphin - 40} 400)`}>
            <WaveBrain x={0} y={0} s={0.42} now={now} lc="#ffc44a" rc="rgb(120,140,230)" la={10} ra={22} lf={1.4} rf={0.3} eye={1} zz={ease(now, T3.rests, T3.rests + 0.4)} />
          </g>
          {now > T3.sharks - 0.1 && (
            <path d={`M 1700 ${SEA_Y_DOLPHIN + 40} l 40 -90 l 40 90 Z`} fill="#5c7189" stroke={INK} strokeWidth={3} opacity={ease(now, T3.sharks - 0.1, T3.sharks + 0.3)} transform={`translate(${-((now - T3.sharks) * 30)} 0)`} />
          )}
          {s14 && now > T3.dolphins - 0.2 && now < T3.mallards + 0.4 && <MaskedClip now={now} at={T3.dolphins - 0.2} src={s14} p={box(now, T3.dolphins - 0.2, T3.mallards)} shape={{ kind: "rect", x: 1500, y: 300, w: 440, h: 248, rx: 14 }} rim={PAL.paper} />}
          {/* ducks in a row on the bank; the edge ones keep their outward eye open */}
          {DUCKS.map((x, i) => {
            const edge = i === 0 || i === 4;
            const o = ease(now, T3.mallards + 0.4 + i * 0.12, T3.mallards + 0.8 + i * 0.12);
            return (
              <g key={i} opacity={o}>
                <Duck x={x} y={DUCK_Y} s={1.3} tucked={!edge && now > T3.middle} eye={edge && now > T3.outward ? 1 : 0} facing={i === 0 ? -1 : 1} />
              </g>
            );
          })}
          {now > T3.outward && (
            <g opacity={ease(now, T3.outward, T3.outward + 0.4)} fill="none" stroke="#ffd23f" strokeWidth={6} strokeLinecap="round">
              <path d={`M ${DUCKS[4] + 150} ${DUCK_Y - 150} L ${DUCKS[4] + 260} ${DUCK_Y - 170} M ${DUCKS[4] + 150} ${DUCK_Y - 130} L ${DUCKS[4] + 260} ${DUCK_Y - 120}`} />
              <path d={`M ${DUCKS[0] - 150} ${DUCK_Y - 150} L ${DUCKS[0] - 260} ${DUCK_Y - 170} M ${DUCKS[0] - 150} ${DUCK_Y - 130} L ${DUCKS[0] - 260} ${DUCK_Y - 120}`} />
            </g>
          )}
          <Fox x={NAT.fox - 60} y={680} s={1.1} o={ease(now, T3.foxes - 0.1, T3.foxes + 0.4)} />
          {s15 && now > T3.mallards + 1.0 && now < T3.humans + 0.3 && <MaskedClip now={now} at={T3.mallards + 1.0} src={s15} p={box(now, T3.mallards + 1.0, T3.humans)} shape={{ kind: "rect", x: 3150, y: 300, w: 440, h: 248, rx: 14 }} rim={PAL.paper} />}
          {/* humans: a miniature ghost of the circuit */}
          {now > T3.yet - 0.2 && (
            <g opacity={ease(now, T3.yet - 0.2, T3.yet + 0.3) * (1 - ease(now, D_EYE.from - 1.9, D_EYE.from - 1.5))} transform="translate(3150 300)">
              <circle cx={0} cy={0} r={120} fill="#ffffff" stroke={INK} strokeWidth={3} />
              <WaveBrain x={0} y={0} s={0.42} now={now} lc="#f0b0c4" rc="#f0b0c4" la={8} ra={8} lf={0.5} rf={0.5} />
              <g opacity={0.35 + 0.25 * Math.sin(now * 3)} transform="translate(-40 10) scale(0.35)">
                <Duck x={0} y={0} eye={1} facing={-1} />
              </g>
            </g>
          )}
        </NatureWorld>
      </SafeShot>
      <Pill x={960} y={96} t="HALF-BRAIN SLEEP" p={box(now, T3.uni, T3.dolphins + 0.4)} size={46} />
      <Pill x={960} y={1000} t="ONE HALF BREATHES + WATCHES" p={box(now, T3.breathe, T3.mallards)} />
      <Pill x={960} y={1000} t="THE EDGES KEEP WATCH" p={box(now, T3.edges, T3.humans)} fill="#fff1d6" />
      <Pill x={960} y={96} t="HUMANS: NOT FULL HALF-BRAIN SLEEP" p={box(now, T3.humans, T3.yet)} strike={now > T3.humans + 1.2} />
      <Pill x={960} y={96} t="A MINIATURE GHOST OF IT" p={box(now, T3.ghost, D_EYE.from - 1.5)} fill="#f3ecff" />
    </>
  );
};
const SEA_Y_DOLPHIN = 690;

// ================================================================== C · BEDROOM, Night One (again)
const ROOM3_KEYS: readonly CamKey[] = [
  [D_EYE.to, 1.22, 3250, 600],
  [T3.dropping - 0.2, 1.22, 3250, 600],
  [T3.dropping + 0.5, 1.0, 2650, 560],
  [T3.address + 1.0, 1.0, 2650, 560],
  [T3.mosaic + 0.3, 1.15, 3100, 560],
  [T3.cooler - 0.3, 1.15, 3100, 560],
  [T3.cooler + 0.4, 1.3, 3100, 640],
  [T3.threat, 1.3, 3100, 640],
  [T3.threat + 0.6, 1.15, 3150, 580],
  [ACT3_END, 1.15, 3150, 580],
];
const MOSAIC_C = { x: 2720, y: 330 };
export const Bedroom3: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = { dark: 1, layers: 1, quilt: 1, pillows: 3, island: 0, mat: 1, clock: "11:00" };
  const s16 = FLOW.s16;
  const dot = (x: number, y: number, t: number, label: string, ly = 60, lx = 0) => (
    <g opacity={box(now, t, T3.threat)}>
      <circle cx={x} cy={y} r={30 + 6 * Math.sin(now * 6)} fill="#ffd23f" opacity={0.5} stroke="none" />
      <circle cx={x} cy={y} r={12} fill="#e0601f" stroke={INK} strokeWidth={2.4} />
      <T x={x + lx} y={y - ly} t={label} size={34} c={PAL.navy} />
    </g>
  );
  return (
    <>
      <SafeShot now={now} keys={ROOM3_KEYS} worldW={ROOM_W} shot="bd-room3">
        <BedroomWorld s={s} now={now}>
          <Lying x={3170} floor={MAT_Y} scale={CAST_S} head={-1}>
            {(p) => <Theo x={p.x} y={p.y} scale={p.scale} pj expression={now < T3.threat ? "wired" : "worried"} />}
          </Lying>
          {/* 3 FT: mattress → floor */}
          {now > T3.dropping && (
            <g opacity={ease(now, T3.dropping, T3.dropping + 0.4) * (1 - ease(now, T3.mosaic, T3.mosaic + 0.4))}>
              <path d={`M ${ROOM.bedR + 70} ${BED.top} L ${ROOM.bedR + 70} ${MAT_Y - 20}`} stroke={PAL.coral} strokeWidth={9} strokeLinecap="round" />
              <path d={`M ${ROOM.bedR + 50} ${MAT_Y - 44} L ${ROOM.bedR + 70} ${MAT_Y - 20} L ${ROOM.bedR + 90} ${MAT_Y - 44}`} stroke={PAL.coral} strokeWidth={9} fill="none" strokeLinecap="round" />
              <T x={ROOM.bedR + 175} y={BED.top + 110} t="3 FT" size={60} c={PAL.coral} />
            </g>
          )}
          {/* sound bounces off the floorboards beside his ear */}
          {now > T3.sound - 0.1 && now < T3.cooler + 0.4 && (
            <g opacity={ease(now, T3.sound - 0.1, T3.sound + 0.3) * (1 - ease(now, T3.cooler, T3.cooler + 0.4))}>
              <SoundArcs x={2860} y={MAT_Y - 90} side={-1} now={now} />
            </g>
          )}
          {/* cool air pools along the floor */}
          {now > T3.cooler - 0.1 && now < T3.threat + 0.5 &&
            [0, 1, 2, 3].map((i) => (
              <path key={i} d={`M ${2700 + i * 240 + ((now * 70) % 120)} ${MAT_Y + 40} q 40 -20 80 0 q 40 20 80 0`} fill="none" stroke="#5aa9e6" strokeWidth={7} strokeLinecap="round" opacity={ease(now, T3.cooler - 0.1, T3.cooler + 0.4) * (1 - ease(now, T3.threat, T3.threat + 0.5))} />
            ))}
          {/* ribs, hips, skull: the touch map feels foreign */}
          {dot(3010, MAT_Y - 85, T3.ribs, "RIBS", 120)}
          {dot(3200, MAT_Y - 85, T3.ribs + 0.35, "HIPS", 150, 90)}
          {dot(2785, MAT_Y - 95, T3.ribs + 0.7, "SKULL", 195, 75)}
          {/* Flow s16: the room from the floor (geometry flips) */}
          {s16 && now > T3.flips - 0.3 && now < T3.sound + 0.4 && <MaskedClip now={now} at={T3.flips - 0.3} src={s16} p={box(now, T3.flips - 0.3, T3.sound)} shape={{ kind: "rect", x: 2700, y: 320, w: 440, h: 248, rx: 14 }} rim={PAL.paper} />}
        </BedroomWorld>
        {/* sensory mosaic → hippocampus + amygdala */}
        <Cloud x={MOSAIC_C.x} y={MOSAIC_C.y} w={560} h={300} p={box(now, T3.mosaic, T3.flips - 0.3)} from={{ x: 2900, y: MAT_Y - 170 }}>
          {Array.from({ length: 12 }, (_, i) => (
            <rect key={i} x={MOSAIC_C.x - 190 + (i % 6) * 62} y={MOSAIC_C.y - 110 + Math.floor(i / 6) * 62} width={56} height={56} rx={8} fill={[PAL.sky, PAL.mustard, PAL.coral, PAL.sage, PAL.lavender, PAL.orange][i % 6]} stroke={INK} strokeWidth={2} opacity={ease(now, T3.mosaic + i * 0.05, T3.mosaic + 0.3 + i * 0.05)} />
          ))}
          <T x={MOSAIC_C.x - 120} y={MOSAIC_C.y + 90} t="HIPPOCAMPUS" size={34} c={PAL.blue} o={ease(now, T3.hippo, T3.hippo + 0.3)} />
          <T x={MOSAIC_C.x + 150} y={MOSAIC_C.y + 90} t="AMYGDALA" size={34} c="#c2560f" o={ease(now, T3.amyg, T3.amyg + 0.3)} />
        </Cloud>
        {/* threat detection → NOT IN THE NEST */}
        <Cloud x={MOSAIC_C.x} y={MOSAIC_C.y + 20} w={420} h={260} p={box(now, T3.verdict, ACT3_END + 1)} from={{ x: 2900, y: MAT_Y - 170 }}>
          <g transform={`translate(${MOSAIC_C.x} ${MOSAIC_C.y + 40})`}>
            <ellipse cx={0} cy={0} rx={120} ry={46} fill="#b08968" stroke={INK} strokeWidth={3} />
            <ellipse cx={0} cy={-12} rx={84} ry={26} fill="#8d6e53" stroke={INK} strokeWidth={2.4} />
            {[-90, -50, 0, 50, 90].map((dx, i) => (
              <path key={i} d={`M ${dx - 20} ${-10 + (i % 2) * 18} l 40 ${i % 2 ? -14 : 14}`} stroke="#6b4e36" strokeWidth={4} />
            ))}
          </g>
          {now > T3.nest + 0.3 && <Mark x={MOSAIC_C.x + 140} y={MOSAIC_C.y - 50} kind="cross" r={40 * Math.min(1, pop(now, T3.nest + 0.3))} />}
        </Cloud>
      </SafeShot>
      <Pill x={960} y={96} t="ALARM TRIPPED" p={box(now, T3.trip, T3.address)} fill="#ffe1dc" />
      <Pill x={600} y={96} t="YOUR STREET ADDRESS" p={box(now, T3.address, T3.mosaic)} strike={now > T3.address + 0.9} />
      <Pill x={1590} y={96} t="THE GEOMETRY FLIPS" p={box(now, T3.flips, T3.ceiling)} />
      <Pill x={1590} y={96} t="CEILING: FAR AWAY" p={box(now, T3.ceiling, T3.sound)} size={36} />
      <Pill x={1590} y={180} t="DOORWAY: LOOMING" p={box(now, T3.doorway, T3.sound)} size={36} />
      <Pill x={1590} y={96} t="FRIDGE HUM: SHARPER" p={box(now, T3.fridge, T3.cooler)} size={34} />
      <Pill x={1590} y={180} t="TRAFFIC: SHARPER" p={box(now, T3.traffic, T3.cooler)} size={34} />
      <Pill x={1600} y={96} t="COOL AIR POOLS LOW" p={box(now, T3.cooler, T3.gravity)} size={38} fill="#eaf2ff" />
      <Pill x={440} y={96} t="THE TOUCH MAP FEELS FOREIGN" p={box(now, T3.foreign, T3.threat)} size={34} />
      <Pill x={1570} y={96} t="THREAT DETECTION: ON" p={box(now, T3.threat, T3.nest)} size={38} fill="#ffe1dc" />
      <Stamp x={1440} y={112} t="WE ARE NOT IN THE NEST" size={44} p={pop(now, T3.nest + 0.2)} rot={-4} />
    </>
  );
};

// ================================================================== scenes
export const ACT3_SCENES = [
  mkScene("B3-Ears", ACT2_END, D_BRAIN.from, EarBody),
  crossScene("B3-BrainDive", D_BRAIN.from, D_BRAIN.to, {
    outer: EarBody,
    inner: NatureBody,
    portal: gateCircle(EAR_KEYS, D_BRAIN.from, BRAIN_W, BRAIN_C.x, BRAIN_C.y, 300),
    rim: "#9B4DFF",
    flash: "#f3ecff",
    innerBg: "#7fb8f0",
    lines: true,
  }),
  mkScene("B3-Seaside", D_BRAIN.to, D_EYE.from, NatureBody),
  crossScene("B3-EyeDive", D_EYE.from, D_EYE.to, {
    outer: NatureBody,
    inner: Bedroom3,
    portal: gateCircle(NAT_KEYS, D_EYE.from, NATURE_W, EDGE_EYE.x, EDGE_EYE.y, EDGE_EYE.r),
    rim: "#2f8f4e",
    flash: "#eef6ff",
    innerBg: "#2f3f7a",
    lines: true,
  }),
  mkScene("B3-Room", D_EYE.to, ACT3_END, Bedroom3),
];

export const ACT3_SFX: SfxCue[] = [
  cue(T3.alarm, "pop"),
  cue(T3.beeps, "notification"),
  cue(T3.oneEar, "pop-small"),
  cue(T3.deviant, "ding"),
  cue(T3.twig, "click"),
  cue(T3.leftEar, "swipe"),
  cue(T3.through, "ding"),
  cue(T3.rightEar, "swipe"),
  cue(T3.spiked, "neuron-zap", 0.5),
  cue(T3.tapped, "knock", 0.5),
  cue(T3.oftener, "pop-small"),
  cue(T3.faster, "pop-small"),
  cue(T3.second, "whoosh-soft"),
  cue(T3.safe, "ding"),
  cue(T3.together, "heavenly-shimmer", 0.5),
  cue(D_BRAIN.from + 0.05, "whoosh"),
  cue(T3.uni, "pop"),
  cue(T3.dolphins, "splash", 0.4),
  cue(T3.breathe, "pop-small"),
  cue(T3.sharks, "click"),
  cue(T3.rests, "sparkle-twinkle"),
  cue(T3.mallards + 0.3, "whoosh-soft"),
  cue(T3.middle, "pop-small"),
  cue(T3.outward, "pop"),
  cue(T3.foxes, "squeak", 0.5),
  cue(T3.humans, "pop-small"),
  cue(T3.ghost, "aura-hum", 0.5),
  cue(D_EYE.from + 0.05, "whoosh"),
  cue(T3.dropping + 0.3, "swipe"),
  cue(T3.trip, "deskbell", 0.5),
  cue(T3.address + 0.9, "click"),
  cue(T3.mosaic, "pop"),
  cue(T3.hippo, "pop-small"),
  cue(T3.amyg, "pop-small"),
  cue(T3.flips, "whoosh-soft"),
  cue(T3.ceiling, "click"),
  cue(T3.doorway, "click"),
  cue(T3.sound, "knock", 0.5),
  cue(T3.fridge, "pop-small"),
  cue(T3.traffic, "pop-small"),
  cue(T3.cooler, "whoosh-soft"),
  cue(T3.ribs, "pop-small"),
  cue(T3.threat, "neuron-zap", 0.5),
  cue(T3.nest + 0.2, "slam", 0.4),
];
