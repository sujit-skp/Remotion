// Story 17.1 · Part 4 sets (Claude, 2026-12-20).
//   MONKEY LAB (Schultz, 1997): pale teal lab; a rhesus monkey seated at a panel with a cue light, a speaker and a juice
//          spout; a big wall monitor plotting one dopamine neuron's firing (neon cyan); Flow s13 framed (neon gold).
//   RPE    the reward-prediction-error board: GOT − EXPECTED and three mini graphs (better ↑ / as expected → / worse ↓).
import React from "react";
import { T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, rectProp } from "./neon";
import { clamp01, lerp } from "./kit";
import { FEET } from "./sets1";

// ================================================================== MONKEY LAB
export const MLAB = {
  mon: { x: 760, y: 70, w: 1060, h: 360 }, // top-left + size of the wall monitor
  panel: { x: 300, y: 560 },
  monkey: { x: 520, y: 905 },
  frame: { x: 330, y: 290, w: 400, h: 225 },
  schultzX: 1690,
} as const;
const mlabNeon = [
  rectProp("mlab-mon", MLAB.mon.x - 16, MLAB.mon.y - 16, MLAB.mon.w + 32, MLAB.mon.h + 32, 22, NEO.cyan),
  rectProp("mlab-frame", MLAB.frame.x - MLAB.frame.w / 2 - 26, MLAB.frame.y - MLAB.frame.h / 2 - 26, MLAB.frame.w + 52, MLAB.frame.h + 52, 22, NEO.gold),
];

export const MlabBack: React.FC<{ readonly light: number; readonly tone: number; readonly drop: number; readonly noJuice: number }> = ({ light, tone, drop, noJuice }) => {
  const P = MLAB.panel;
  return (
    <g>
      <L kind="bg">
        <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#d3eeea" />
        <rect x={-100} y={FEET} width={2120} height={300} fill="#9cc2bb" />
        <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
      </L>
      <L kind="props">
        {/* the cue panel: light, speaker, juice spout */}
        <g {...O} strokeWidth={2.6}>
          <rect x={P.x - 120} y={P.y - 20} width={240} height={340} rx={18} fill="#e9ecf2" />
          <circle cx={P.x} cy={P.y + 50} r={44} fill={light > 0.5 ? "#ffe066" : "#7d7f99"} />
          <rect x={P.x - 50} y={P.y + 130} width={100} height={70} rx={12} fill="#4a4e69" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={P.x - 25 + i * 25} cy={P.y + 165} r={6} fill="#9aa0a6" />
          ))}
          <path d={`M ${P.x + 120} ${P.y + 250} L ${P.x + 190} ${P.y + 250} L ${P.x + 190} ${P.y + 270}`} fill="none" strokeWidth={10} stroke="#8d97a3" />
        </g>
        {light > 0.5 && <circle cx={P.x} cy={P.y + 50} r={90} fill="#fff3a0" opacity={0.45 * light} />}
        {tone > 0.01 && (
          <g fill="none" stroke={PAL.navy} strokeWidth={5} strokeLinecap="round" opacity={tone}>
            <path d={`M ${P.x - 70} ${P.y + 140} Q ${P.x - 92} ${P.y + 165} ${P.x - 70} ${P.y + 190}`} />
            <path d={`M ${P.x - 88} ${P.y + 125} Q ${P.x - 120} ${P.y + 165} ${P.x - 88} ${P.y + 205}`} />
          </g>
        )}
        {drop > 0.01 && drop < 1 && <circle cx={P.x + 190} cy={lerp(P.y + 280, P.y + 330, drop)} r={10} fill="#ff9f43" stroke={INK} strokeWidth={2} />}
        {noJuice > 0.01 && (
          <g opacity={noJuice}>
            <circle cx={P.x + 190} cy={P.y + 300} r={30} fill="#e76f51" stroke={INK} strokeWidth={2.4} />
            <path d={`M ${P.x + 178} ${P.y + 288} L ${P.x + 202} ${P.y + 312} M ${P.x + 202} ${P.y + 288} L ${P.x + 178} ${P.y + 312}`} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
          </g>
        )}
        {/* the monitor frame */}
        <g {...O} strokeWidth={2.6}>
          <rect x={MLAB.mon.x} y={MLAB.mon.y} width={MLAB.mon.w} height={MLAB.mon.h} rx={20} fill="#1f2a3a" />
          <rect x={MLAB.mon.x + MLAB.mon.w / 2 - 40} y={MLAB.mon.y + MLAB.mon.h} width={80} height={40} fill="#4a4e69" />
        </g>
      </L>
      <NeonGroup props={mlabNeon} />
    </g>
  );
};

/** A seated rhesus monkey (original cartoon), feet at (x, y), facing left (toward the panel). `lick` 0–1 opens the mouth. */
export const Monkey: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly lick?: number; readonly happy?: number }> = ({ x, y, s = 1, lick = 0, happy = 0 }) => (
  <L kind="cast">
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4 / s}>
      {/* chair */}
      <rect x={-40} y={-150} width={170} height={22} rx={8} fill="#8d97a3" />
      <rect x={100} y={-330} width={22} height={200} rx={8} fill="#8d97a3" />
      <rect x={-30} y={-128} width={16} height={128} fill="#6c737c" />
      <rect x={100} y={-128} width={16} height={128} fill="#6c737c" />
      {/* tail, legs, body, arms */}
      <path d="M 90 -170 Q 160 -150 150 -80 Q 140 -40 170 -20" fill="none" stroke="#9c6b43" strokeWidth={10 / s} />
      <path d="M -10 -160 Q -50 -150 -60 -120 L -40 -116 Q -30 -138 0 -140 Z" fill="#b07b4f" />
      <ellipse cx={30} cy={-220} rx={62} ry={82} fill="#b07b4f" />
      <path d="M -10 -250 Q -60 -230 -80 -200" fill="none" stroke="#b07b4f" strokeWidth={20 / s} />
      <circle cx={-82} cy={-198} r={13} fill="#d9b08c" />
      {/* head */}
      <circle cx={-6} cy={-340} r={66} fill="#b07b4f" />
      <circle cx={-66} cy={-350} r={20} fill="#d9b08c" />
      <circle cx={54} cy={-352} r={20} fill="#d9b08c" />
      <ellipse cx={-14} cy={-326} rx={46} ry={40} fill="#f0cfa8" />
      <circle cx={-30} cy={-342} r={5.5} fill={INK} stroke="none" />
      <circle cx={2} cy={-342} r={5.5} fill={INK} stroke="none" />
      {lick > 0.05 ? (
        <ellipse cx={-16} cy={-306} rx={10} ry={8 * clamp01(lick) + 3} fill="#c0392b" />
      ) : (
        <path d={happy > 0.5 ? "M -30 -310 Q -16 -298 -2 -310" : "M -28 -306 L -4 -306"} fill="none" strokeWidth={3 / s} />
      )}
    </g>
  </L>
);

/** The neuron trace on the monitor: baseline, LIGHT and JUICE markers, a burst at `peak` (0 = at LIGHT … 1 = at JUICE)
 *  with height `amp`, an optional dip below baseline at JUICE (`dip` 0–1), and a phase label. */
export const Trace: React.FC<{ readonly amp: number; readonly peak: number; readonly dip: number; readonly label: string; readonly lp: number; readonly marks: number }> = ({ amp, peak, dip, label, lp, marks }) => {
  const M = MLAB.mon;
  const x0 = M.x + 60;
  const x1 = M.x + M.w - 60;
  const base = M.y + M.h - 110;
  const xl = lerp(x0, x1, 0.3);
  const xj = lerp(x0, x1, 0.72);
  const xp = lerp(xl, xj, peak);
  const pts: string[] = [];
  for (let i = 0; i <= 200; i++) {
    const x = lerp(x0, x1, i / 200);
    const burst = amp * 200 * Math.exp(-(((x - xp) / 26) ** 2));
    const hole = dip * 70 * Math.exp(-(((x - xj - 30) / 60) ** 2));
    const jitter = 6 * Math.sin(i * 1.7) * Math.sin(i * 0.37);
    pts.push(`${i ? "L" : "M"} ${x.toFixed(1)} ${(base - burst + hole + jitter).toFixed(1)}`);
  }
  return (
    <L kind="props">
      <g>
        <path d={`M ${x0} ${base} L ${x1} ${base}`} stroke="#5f7a8f" strokeWidth={3} strokeDasharray="10 10" />
        {marks > 0.01 && (
          <g opacity={marks}>
            <path d={`M ${xl} ${M.y + 40} L ${xl} ${base + 40}`} stroke="#ffe066" strokeWidth={4} />
            <path d={`M ${xj} ${M.y + 40} L ${xj} ${base + 40}`} stroke="#ff9f43" strokeWidth={4} />
            <T x={xl} y={base + 84} t="LIGHT" size={34} c="#ffe066" />
            <T x={xj} y={base + 84} t="JUICE" size={34} c="#ff9f43" />
          </g>
        )}
        <path d={pts.join(" ")} fill="none" stroke="#7cf2c3" strokeWidth={5} strokeLinejoin="round" />
        {dip > 0.3 && <T x={xj + 170} y={base - 40} t="BELOW BASELINE" size={30} c="#ff6b6b" o={clamp01((dip - 0.3) * 2)} />}
        {lp > 0.01 && <T x={M.x + M.w / 2} y={M.y + 64} t={label} size={40} c="#ffffff" o={lp} />}
      </g>
    </L>
  );
};

// ================================================================== RPE BOARD
export const RPE = { board: { x: 200, y: 90, w: 1300, h: 640 }, hostX: 1700 } as const;
const rpeNeon = [rectProp("rpe-board", RPE.board.x - 16, RPE.board.y - 16, RPE.board.w + 32, RPE.board.h + 32, 26, NEO.purple)];
export const RpeBack: React.FC = () => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#fde2c4" />
      <rect x={-100} y={FEET} width={2120} height={300} fill="#e0b98c" />
      <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
    </L>
    <L kind="props">
      <rect x={RPE.board.x} y={RPE.board.y} width={RPE.board.w} height={RPE.board.h} rx={22} fill="#fffaf0" stroke={INK} strokeWidth={2.6} />
    </L>
    <NeonGroup props={rpeNeon} />
  </g>
);

/** One mini graph: baseline + a line that goes up / stays flat / dips at its middle. kind: 1 up, 0 flat, -1 down. */
export const MiniGraph: React.FC<{ readonly x: number; readonly y: number; readonly kind: 1 | 0 | -1; readonly p: number; readonly c: string; readonly title: string; readonly sub: string }> = ({ x, y, kind, p, c, title, sub }) => {
  if (p <= 0.01) return null;
  const w = 340;
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const k = i / 60;
    const bump = kind * 75 * Math.exp(-(((k - 0.55) / 0.09) ** 2));
    pts.push(`${i ? "L" : "M"} ${x - w / 2 + k * w} ${y - bump}`);
  }
  return (
    <g opacity={clamp01(p * 1.6)} transform={`translate(${x} ${y}) scale(${Math.min(1.05, 0.8 + 0.2 * p)}) translate(${-x} ${-y})`}>
      <rect x={x - w / 2 - 20} y={y - 140} width={w + 40} height={340} rx={18} fill="#ffffff" stroke={INK} strokeWidth={2.4} />
      <path d={`M ${x - w / 2} ${y} L ${x + w / 2} ${y}`} stroke="#b9c7d6" strokeWidth={3} strokeDasharray="8 8" />
      <path d={pts.join(" ")} fill="none" stroke={c} strokeWidth={7} strokeLinejoin="round" />
      <T x={x} y={y + 118} t={title} size={32} c={PAL.navy} />
      <T x={x} y={y + 160} t={sub} size={30} c={c} />
    </g>
  );
};
