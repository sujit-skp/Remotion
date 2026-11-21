// SHORT 2 · "Eyes Open, Brain Asleep" (local sleep). Script: Stories/10 …/shorts/s2/script.txt.
// Word indexes = s2-words.json (lines start at 0, 24, 38, 58, 74; CTA 89).
//   A  a huge wide-open eye; above it a grid of brain lights where patches go dark; NEVER NOTICE; WHY?
//   B  2011 · WISCONSIN: a lab bench, a rat with a tiny electrode cap, RATS · NOT PEOPLE, a scope trace
//   C  the rat runs on a wheel while lights in its brain grid blink off, one patch then the next
//   D  the sugar pellet: the paw reaches, the MOVE patch goes dark, a whisker-close miss
//   E  2017 · PEOPLE TOO: a person's head with the same grid; LOCAL SLEEP in big letters
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { Person, Rat } from "../NoSleep/lib/cast";
import { EndCard, Era, FadeEnd, FlyingHost, Layer, Svg, cutAt, punchAt } from "./common";
import { ColorFilters, Flash, Glitch, Grain, HEAD, Light, P, Ring, Rise, Shake, UI, W, lerp, pop, total } from "./kit";

const O = { stroke: P.navy, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** A grid of brain lights; `off(i)` 0–1. */
const Grid: React.FC<{ x: number; y: number; cols: number; rows: number; gap: number; r: number; off: (i: number) => number; label?: Record<number, string> }> = ({ x, y, cols, rows, gap, r, off, label = {} }) => (
  <g>
    {Array.from({ length: cols * rows }, (_, i) => {
      const cx = x + (i % cols) * gap;
      const cy = y + Math.floor(i / cols) * gap;
      const d = Math.min(1, Math.max(0, off(i)));
      return (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r * 1.7} fill={P.yellow} opacity={0.25 * (1 - d)} />
          <circle cx={cx} cy={cy} r={r} fill={d > 0.5 ? "#3a4258" : P.yellow} stroke="#fff" strokeWidth={3} />
          {label[i] && <text x={cx} y={cy + r + 34} textAnchor="middle" fontFamily={UI} fontWeight={700} fontSize={26} fill="#fff">{label[i]}</text>}
        </g>
      );
    })}
  </g>
);
const blink = (f: number, start: number, set: number[], period = 26) => (i: number) => {
  const k = set.indexOf(i);
  if (k < 0 || f < start) return 0;
  return ((f - start + k * 9) % period) < 11 ? 1 : 0;
};

/* ---------------------------------------------------------------- A · the open eye (hook) */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const PATCH = W(7);
  const NEVER = W(18);
  const WHY = W(20);
  const tag = 1 - lerp(f, W(5) - 6, W(5), 0, 1);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #172B4D 0%, #2a3f73 100%)", overflow: "hidden" }}>
      <Svg>
        <Grid x={240} y={560} cols={6} rows={3} gap={120} r={30} off={blink(f, PATCH, [2, 7, 9, 14, 16])} />
        {/* the big open eye */}
        <g transform="translate(540 1250)">
          <path d="M -420 0 Q 0 -300 420 0 Q 0 300 -420 0 Z" fill="#fff" stroke={P.navy} strokeWidth={10} />
          <circle cx={Math.sin(f / 20) * 30} cy={0} r={150} fill="#5aa9d6" stroke={P.navy} strokeWidth={8} />
          <circle cx={Math.sin(f / 20) * 30} cy={0} r={70} fill={P.navy} />
          <circle cx={Math.sin(f / 20) * 30 + 40} cy={-40} r={24} fill="#fff" />
          {[-300, -150, 0, 150, 300].map((dx) => <path key={dx} d={`M ${dx} ${-220 + Math.abs(dx) * 0.25} l ${dx * 0.1} -50`} stroke={P.navy} strokeWidth={8} />)}
          <path d="M -380 60 Q -300 110 -200 120" stroke="#e05a4f" strokeWidth={4} fill="none" opacity={0.7} />
          <path d="M 380 60 Q 300 110 210 118" stroke="#e05a4f" strokeWidth={4} fill="none" opacity={0.7} />
        </g>
      </Svg>
      <div style={{ position: "absolute", top: 150, left: 50, right: 50 }}>
        <Rise text="One night awake:" at={[W(1), W(2), W(3)]} size={88} color="#fff" font={HEAD} highlight={{ "awake:": P.yellow }} />
        <Rise text="patches of your brain fall asleep" at={[PATCH, W(8), W(9), W(10), W(11), W(12)]} size={66} color="#fff" font={HEAD} highlight={{ "asleep": P.cyan }} />
      </div>
      <div style={{ position: "absolute", top: 860, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: tag }}>
        <div style={{ padding: "12px 26px", borderRadius: 28, background: P.yellow, border: `5px solid ${P.navy}`, fontFamily: HEAD, fontWeight: 800, fontSize: 54, color: P.navy, transform: `rotate(-3deg) scale(${0.97 + 0.03 * Math.sin(f / 5)})` }}>EYES OPEN. ASLEEP?</div>
      </div>
      <div style={{ position: "absolute", top: 1560, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: f < NEVER ? 0 : 1 - lerp(f, WHY - 4, WHY, 0, 1) }}>
        <div style={{ padding: "14px 30px", borderRadius: 999, background: P.coral, border: "4px solid #fff", fontFamily: UI, fontWeight: 800, fontSize: 52, color: "#fff", transform: `scale(${pop(f, NEVER)})` }}>YOU NEVER NOTICE</div>
      </div>
      <Shake hits={[WHY]} amp={20}>
        <Glitch at={[WHY]} len={6}>
          <div style={{ position: "absolute", top: 1540, left: 0, right: 0, textAlign: "center", opacity: f < WHY ? 0 : 1, transform: `scale(${pop(f, WHY, { damping: 9 })})` }}>
            <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 210, color: P.yellow, WebkitTextStroke: `9px ${P.navy}`, paintOrder: "stroke fill" }}>WHY?</span>
          </div>
        </Glitch>
      </Shake>
      <div style={{ position: "absolute", top: 1800, left: 60, right: 60, opacity: f < W(21) ? 0 : 1 }}>
        <Rise text="What breaks first?" at={W(21)} stagger={3} size={56} color="#fff" font={HEAD} highlight={{ "first?": P.cyan }} />
      </div>
      <Flash at={WHY} len={6} color={P.yellow} peak={0.3} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- B · Wisconsin 2011 */
const Lab: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(1);
  const RATS = W(33);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #e3f0ee 0%, #cfe3df 100%)", overflow: "hidden" }}>
      <Light glows={[[540, 900, P.cyan], [800, 1500, P.yellow]]} />
      <Svg>
        <rect x={60} y={1320} width={960} height={40} rx={12} fill="#9aa8b8" stroke={P.navy} strokeWidth={5} />
        <rect x={110} y={1360} width={30} height={420} fill="#8a96a6" />
        <rect x={940} y={1360} width={30} height={420} fill="#8a96a6" />
        {/* scope with a trace */}
        <g transform="translate(760 1080)" {...O} strokeWidth={5}>
          <rect x={-170} y={-130} width={340} height={240} rx={18} fill="#2d2f45" />
          <path d={`M -140 0 ${Array.from({ length: 14 }, (_, k) => `L ${-140 + k * 20} ${Math.sin(f / 3 + k) * (f > RATS + 20 && k % 5 === 0 ? 4 : 40)}`).join(" ")}`} stroke="#7fe0b0" strokeWidth={4} fill="none" />
        </g>
        <g transform={`translate(320 1320) scale(${f < A + 6 ? 0 : pop(f, A + 6)})`}>
          <Rat x={0} y={0} s={2.4} />
          <g {...O} strokeWidth={3}>
            <rect x={60} y={-210} width={70} height={30} rx={10} fill="#c9ced6" />
            <path d="M 95 -210 Q 220 -320 440 -260" fill="none" stroke={P.navy} strokeWidth={4} />
          </g>
        </g>
      </Svg>
      <Era text="2011 · WISCONSIN" at={A + 4} />
      <div style={{ position: "absolute", top: 270, left: 50, right: 50 }}>
        <Rise text="Listening to single brain cells" at={[W(28), W(29), W(30), W(31), W(31)]} size={86} color={P.navy} font={HEAD} highlight={{ "cells": P.indigo }} />
      </div>
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "12px 28px", borderRadius: 999, background: P.coral, border: `4px solid ${P.navy}`, fontFamily: UI, fontWeight: 800, fontSize: 42, color: "#fff", opacity: f < RATS ? 0 : 1, transform: `scale(${pop(f, RATS)})` }}>RATS · KEPT AWAKE · NOT PEOPLE</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- C+D · patches go dark, the pellet */
const MOVE = 10;
const Patches: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(2);
  const SILENT = W(49);
  const P2 = cutAt(3);
  const REACH = W(67);
  const MISS = W(73);
  const reach = lerp(f, REACH - 4, REACH + 10, 0, 1) * (1 - lerp(f, MISS + 10, MISS + 24, 0, 1));
  const off = (i: number) => {
    if (i === MOVE) return f >= REACH - 2 && f < MISS + 20 ? 1 : 0;
    return blink(f, SILENT, [2, 5, 13, 16, 20, 22])(i);
  };
  const wheel = f < P2 ? f * 6 : 0;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #172B4D 0%, #24407a 100%)", overflow: "hidden" }}>
      <Svg>
        <Grid x={200} y={520} cols={6} rows={4} gap={136} r={30} off={off} label={{ [MOVE]: "MOVE" }} />
        <rect x={0} y={1420} width={1080} height={500} fill="#e3d6c2" />
        {f < P2 ? (
          <g>
            <g transform={`translate(540 1300) rotate(${wheel})`} {...O} strokeWidth={6}>
              <circle r={220} fill="none" stroke="#9aa8b8" strokeWidth={14} />
              {[0, 45, 90, 135].map((a) => <path key={a} d={`M ${Math.cos((a * Math.PI) / 180) * 220} ${Math.sin((a * Math.PI) / 180) * 220} L ${-Math.cos((a * Math.PI) / 180) * 220} ${-Math.sin((a * Math.PI) / 180) * 220}`} stroke="#9aa8b8" strokeWidth={4} />)}
            </g>
            <Rat x={500} y={1518} s={2} />
          </g>
        ) : (
          <g>
            <Rat x={420} y={1560} s={2.6} reach={reach} />
            <circle cx={790} cy={1544} r={20} fill="#fff3b0" stroke={P.navy} strokeWidth={4} />
            {f > MISS && <text x={820} y={1460} fontFamily={HEAD} fontWeight={800} fontSize={72} fill={P.coral}>miss!</text>}
          </g>
        )}
        {Array.from({ length: 10 }, (_, k) => (
          <circle key={k} cx={(random(`s${k}`) * 1080 + f * 2) % 1080} cy={200 + random(`t${k}`) * 260} r={3} fill="#fff" opacity={0.5} />
        ))}
      </Svg>
      <div style={{ position: "absolute", top: 150, left: 50, right: 50 }}>
        {f < P2 ? (
          <Rise text="Up and moving. Patches silent." at={[W(41), W(42), W(43), W(45), SILENT]} size={80} color="#fff" font={HEAD} highlight={{ "silent.": P.cyan }} />
        ) : (
          <Rise text="Wrong spot, wrong moment." at={[W(58), W(63), W(64), W(65)]} size={80} color="#fff" font={HEAD} highlight={{ "spot,": P.coral }} />
        )}
      </div>
      <Ring x={540} y={520 + 136} at={SILENT} color={P.cyan} size={1000} />
      <Flash at={MISS} len={5} color={P.coral} peak={0.25} />
      <Era text="AS IF THOSE SPOTS FELL ASLEEP" at={W(52)} top={1830} dark />
      {void A}
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- E · people too: local sleep */
const People: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(4);
  const LOCAL = W(87);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #f7f8f2 0%, #e6f9fb 100%)", overflow: "hidden" }}>
      <Light glows={[[540, 700, P.cyan], [300, 1500, P.yellow]]} />
      <Svg>
        <Person n={2} x={540} y={1700} scale={2.1} expression="neutral" leftArm={14} rightArm={14} />
        <g transform="translate(540 960)">
          <ellipse cx={0} cy={0} rx={300} ry={190} fill="#2a3f73" stroke={P.navy} strokeWidth={6} opacity={0.92} />
          <Grid x={-200} y={-90} cols={5} rows={3} gap={100} r={24} off={blink(f, A + 10, [1, 7, 11])} />
        </g>
      </Svg>
      <Era text="2017 · PEOPLE TOO" at={A + 4} />
      <div style={{ position: "absolute", top: 1380, left: 0, right: 0, textAlign: "center", opacity: f < LOCAL ? 0 : 1, transform: `scale(${pop(f, LOCAL, { damping: 10 })})` }}>
        <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 150, color: P.indigo, WebkitTextStroke: `7px #fff`, paintOrder: "stroke fill" }}>LOCAL SLEEP</span>
      </div>
      <div style={{ position: "absolute", top: 280, left: 50, right: 50 }}>
        <Rise text="Signs of the same thing" at={[W(80), W(81), W(82), W(83), W(84)]} size={84} color={P.navy} font={HEAD} highlight={{ same: P.coral }} />
      </div>
      <Ring x={540} y={960} at={LOCAL} color={P.indigo} size={900} />
    </AbsoluteFill>
  );
};

export const Short2: React.FC = () => {
  const f = useCurrentFrame();
  const CUTS = { lab: cutAt(1), pat: cutAt(2), ppl: cutAt(4), end: cutAt(5) };
  const punch = [W(20), W(73), W(87)];
  return (
    <AbsoluteFill style={{ background: "#172B4D" }}>
      <ColorFilters />
      <AbsoluteFill style={{ transform: `scale(${1 + punchAt(f, punch)})` }}>
        <Layer id="hook" a={0} b={CUTS.lab + 12} exit="fade"><Hook /></Layer>
        <Layer id="lab" a={CUTS.lab} b={CUTS.pat + 12} enter="fade"><Lab /></Layer>
        <Layer id="pat" a={CUTS.pat} b={CUTS.ppl + 12} enter="fade"><Patches /></Layer>
        <Layer id="ppl" a={CUTS.ppl} b={CUTS.end} enter="fade" exit="up"><People /></Layer>
        <Layer id="end" a={CUTS.end} b={99999} enter="up"><EndCard host={false} /></Layer>
        <FlyingHost keys={[
          { at: -16, x: 1300, y: 1000, face: -1, mood: "happy", ra: 60, wand: "up" },
          { at: 10, x: 930, y: 1640, s: 0.5, face: -1, mood: "surprised", ra: 60, wand: "up" },
          { at: CUTS.lab + 16, x: 940, y: 1820, s: 0.5, face: -1, mood: "thinking", ra: 120 },
          { at: CUTS.pat + 18, x: 940, y: 1380, s: 0.5, face: -1, mood: "surprised", ra: 125 },
          { at: CUTS.ppl + 18, x: 180, y: 1300, s: 0.55, face: 1, mood: "thinking", ra: 120 },
          { at: CUTS.end + 10, x: 180, y: 1830, face: 1, mood: "happy", ra: 40 },
          { at: W(97) + 10, x: 180, y: 1830, face: 1, mood: "happy", wave: true },
        ]} />
      </AbsoluteFill>
      <Grain opacity={0.035} />
      <FadeEnd total={total(2)} />
    </AbsoluteFill>
  );
};
