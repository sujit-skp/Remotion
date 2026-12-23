// Story 17.2 · ACT 8 = PART 8 ("Word five: Yawn…" → "…and stamped it as a real memory.")
// Claude, 2026-12-21. Part 1–7 lessons kept (no wink, nothing on heads, ≥ 60 px edges, centred gateways, neon only round
// things that are there, no empty sets or blank boards, FlowPic stills popped in with p, cue levels measured).
//  A  DRM LAB (Part 7's last place, drawn in act7): YAWN yes; back to word 4: SLEEP — a FALSE MEMORY; never said, struck
//     out; the fifteen words again → push onto the board → DIVE →
//  B  WEB — Roediger & McDermott 1995: roughly 40–55 % wrote "sleep", up to 70–80 % "recognized" it; Flow s31 (memory is
//     not a video recorder) → s32 (a web of associations); the fifteen words orbit an empty hub; activation spreads down
//     every path; the hub fills with SLEEP, glows red, and is STAMPED: REAL MEMORY.  (Part 9: the score and the takeaway.)
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT7_END, DRM_KEYS, DT, Drm, T7B } from "./act7";
import { Pill, Screen } from "./lib/actui";
import { Stamp, cue, mid } from "./lib/cards";
import { HOST_S } from "./lib/cast";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { FEET } from "./lib/sets1";
import { Label } from "./lib/sets5";
import { DRM, LIST15 } from "./lib/sets7";
import { Hub, Node, WEB, WebBack, nodePos } from "./lib/sets8";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const A7 = ACT7_END;
export const T8 = {
  study: at("In Roediger and McDermotts", A7),
  recall: at("falsely recalled the missing word", A7),
  recog: at("on recognition tests like the one", A7),
  rate: at("as high as seventy to eighty percent", A7),
  clearly: at("many people said they clearly remembered", A7),
  why: at("Why did your brain just invent", A7),
  recorder: at("Because human memory is not a video recorder", A7),
  web: at("It is a web of associations", A7),
  heard: at("When you heard bed", A7),
  spread: at("electrical activation spread outward", A7),
  converged: at("converged directly onto the central hub", A7),
  sleepHub: at("sleep", at("converged directly onto the central hub", A7)),
  fired: at("That hub node fired so strongly", A7),
  checked: at("your brain checked the strength", A7),
  red: at("saw it glowing bright red", A7),
  stamped: at("stamped it as a real memory", A7),
};
export const ACT8_END = mid("stamped it as a real memory", "Now tally up your final score", T8.stamped);
/** Part 9 opens on this web: the camera pushes onto the SLEEP hub and dives through it (DU, a round gateway). */
export const DU = { from: ACT8_END + 1.25, to: ACT8_END + 2.45 } as const;

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ================================================================== B · WEB
export const WEB_KEYS: readonly CamKey[] = [
  [DT.to, 1.0, 960, 540],
  [ACT8_END + 0.05, 1.0, 960, 540],
  [DU.from, 1.4, WEB.hub.x, WEB.hub.y], // the hub centred before the round dive (Part 9)
];
const WPIC = { kind: "rect" as const, x: WEB.frame.x, y: WEB.frame.y, w: WEB.frame.w, h: WEB.frame.h, rx: 12 };
const LINE_T = (i: number) => T8.spread + i * ((T8.converged + 0.3 - T8.spread) / LIST15.length); // each path lights in turn
export const Web: React.FC<{ readonly now: number }> = ({ now }) => {
  const spin = 0.06 * (Math.min(now, T8.heard) - DT.from); // slow orbit until the activation starts
  const frameO = Math.min(1, pop(now, T8.recorder - 0.3));
  const s32 = ease(now, T8.web - 0.3, T8.web + 0.2);
  const statsOff = T8.recorder - 0.5;
  const red = ease(now, T8.red - 0.2, T8.red + 0.4);
  return (
    <>
      <SafeShot now={now} keys={WEB_KEYS} worldW={1920} shot="lt-web">
        <WebBack frameO={frameO} />
        {/* paths: drawn word → hub, one after another, with a travelling spark */}
        <L kind="props">
          {LIST15.map((w, i) => {
            const k = ease(now, LINE_T(i), LINE_T(i) + 0.6);
            if (k <= 0.01) return null;
            const p = nodePos(i, spin);
            const ex = p.x + (WEB.hub.x - p.x) * k;
            const ey = p.y + (WEB.hub.y - p.y) * k;
            const s = ((now * 0.9 + i * 0.13) % 1);
            return (
              <g key={w}>
                <path d={`M ${p.x} ${p.y} L ${ex} ${ey}`} stroke={red > 0.5 ? "#ef4444" : "#f59e0b"} strokeWidth={5} strokeLinecap="round" opacity={0.85} />
                {k > 0.99 && <circle cx={p.x + (WEB.hub.x - p.x) * s} cy={p.y + (WEB.hub.y - p.y) * s} r={8} fill="#fde047" stroke="none" />}
              </g>
            );
          })}
        </L>
        {LIST15.map((w, i) => {
          const p = nodePos(i, spin);
          return <Node key={w} x={p.x} y={p.y} t={w} p={pop(now, DT.from + 0.2 + i * 0.04)} lit={ease(now, LINE_T(i) + 0.5, LINE_T(i) + 0.7)} />;
        })}
        <Hub fill={ease(now, T8.sleepHub - 0.1, T8.sleepHub + 0.3)} red={red} now={now} />
        <Stamp now={now} at={T8.stamped + 0.3} x={WEB.hub.x} y={WEB.hub.y + 150} t="REAL MEMORY" rot={-7} size={54} out={ACT8_END + 3} />
        {/* the 1995 study, where the photo frame will be */}
        <Label x={440} y={220} t="ROEDIGER & McDERMOTT · 1995" fill="#4a4e69" size={30} p={box(now, DT.to - 0.1, statsOff)} />
        <Label x={440} y={330} t="ROUGHLY 40–55% WROTE 'SLEEP'" fill="#7c3aed" size={32} p={box(now, T8.recall, statsOff)} />
        <Label x={440} y={430} t="UP TO 70–80% 'RECOGNIZED' IT" fill="#e0312b" size={32} p={box(now, T8.rate, statsOff)} />
        {frameO > 0.01 && (
          <g opacity={1 - s32}>
            <FlowPic n={31} now={now} at={T8.recorder - 0.3} shape={WPIC} p={frameO} />
          </g>
        )}
        {s32 > 0.01 && (
          <g opacity={s32}>
            <FlowPic n={32} now={now} at={T8.web - 0.3} shape={WPIC} zoom={1.3} />
          </g>
        )}
        <HostLive now={now} x={WEB.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T8.red && now < T8.red + 1.2 ? "surprised" : "happy"} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="THE 1995 LAB STUDY" p={box(now, DT.to - 0.05, T8.recall - 0.1)} size={44} />
        <Pill x={960} y={1000} t="WROTE THE MISSING WORD" p={box(now, T8.recall, T8.recog - 0.1)} size={42} />
        <Pill x={960} y={1000} t="ON RECOGNITION TESTS…" p={box(now, T8.recog, T8.rate - 0.1)} size={42} />
        <Pill x={960} y={1000} t="UP TO 70–80%" p={box(now, T8.rate, T8.clearly - 0.1)} size={48} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="'I CLEARLY HEARD IT'" p={box(now, T8.clearly, T8.why - 0.1)} size={44} />
        <Pill x={960} y={1000} t="WHY INVENT A WORD?" p={box(now, T8.why, T8.recorder - 0.1)} size={46} fill="#fff2a8" />
        <Pill x={960} y={1000} t="MEMORY IS NOT A VIDEO RECORDER" p={box(now, T8.recorder, T8.web - 0.1)} size={42} />
        <Pill x={960} y={1000} t="A WEB OF ASSOCIATIONS" p={box(now, T8.web, T8.spread - 0.1)} size={46} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="ACTIVATION SPREADS" p={box(now, T8.spread, T8.converged - 0.1)} size={44} />
        <Pill x={960} y={1000} t="EVERY PATH LEADS TO 'SLEEP'" p={box(now, T8.converged, T8.fired - 0.1)} size={42} fill="#e4dbff" />
        <Pill x={960} y={1000} t="THE HUB FIRES HARD" p={box(now, T8.fired, T8.red - 0.1)} size={44} />
        <Pill x={960} y={1000} t="GLOWING BRIGHT RED" p={box(now, T8.red, T8.stamped - 0.1)} size={44} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="STAMPED: REAL MEMORY" p={box(now, T8.stamped, ACT8_END + 0.4)} size={48} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const boardPortal = gateRect(DRM_KEYS, DT.from, 1920, DRM.board.x - DRM.board.w / 2, DRM.board.y - DRM.board.h / 2, DRM.board.w, DRM.board.h, 10);

export const ACT8_SCENES = [
  mkScene("lt-drm-b", A7, DT.from, Drm),
  crossScene("lt-dive-drm", DT.from, DT.to, { outer: Drm, inner: Web, portal: boardPortal, flash: null }),
  mkScene("lt-web", DT.to, ACT8_END, Web),
];

export const ACT8_SFX: SfxCue[] = [
  // DRM lab (drawn in act7)
  cue(T7B.yawn, "pop"),
  cue(T7B.a5 + 0.1, "marker"),
  cue(T7B.w5 - 0.3, "camera-shutter", 0.6),
  cue(T7B.rewind, "whoosh-soft"),
  cue(T7B.sleep2, "pop"),
  cue(T7B.falseMem + 0.4, "slam", 0.35),
  cue(T7B.never + 0.1, "swipe"),
  ...T7B.words2.map((t, i) => cue(t, (["pop-small", "click", "pop", "swipe"] as const)[i % 4], 0.55)),
  cue(T7B.orbited, "neuron-zap", 0.35),
  cue(DT.from - 1.4, "whoosh-soft"),
  cue(DT.from + 0.05, "whoosh", 0.7),
  // web
  cue(T8.recall, "pop"),
  cue(T8.rate, "marker"),
  cue(T8.clearly, "pop-small"),
  cue(T8.recorder - 0.3, "camera-shutter", 0.6),
  cue(T8.web - 0.3, "camera-shutter", 0.6),
  cue(T8.spread, "neuron-zap", 0.35),
  cue(T8.sleepHub - 0.1, "pop"),
  cue(T8.fired, "heartbeat", 0.4),
  cue(T8.red, "power-down", 0.5),
  cue(T8.stamped + 0.3, "slam", 0.35),
];
