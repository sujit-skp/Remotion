// Story 17.3 · Part 8 sets (Claude, 2026-12-22). Bright worlds, 2–4 props each, own neon tubes.
//   JOURNAL  2850-px world: the big WRITE IT DOWN pad (dates / exact quotes / facts), Flow s40, the bait hook, the
//            broken-record disc + core fact, the EXIT door (gateway, off-screen in the first shot).
//   LOOKBACK 2400-px world: the 8-rung ladder with the eight tactics as spoken, the red thread, the ✗ chips, the
//            racing stopwatch, Flow s41 (chessboard, gateway).
//   SPEED    1920-px world: Ethan + shield, the speed dial (FAST → SLOW), Flow s42 + clip, the SPEED CONTROL checklist,
//            the heart on strings (Part 1 callback) whose strings show, then fall.
import React from "react";
import { Glow, T } from "./common";
import { INK, O, PAL } from "./cast";
import { Mark } from "./kit";
import { L } from "./qa";
import { NEO, NeonGroup, rectProp } from "./neon";
import { FEET, STEP_C } from "./sets1";
import { Door, Floor } from "./sets7";

// ================================================================== JOURNAL (2850)
export const JRN = {
  w: 2850,
  hostX: 170,
  pad: { x: 700, y: 420, w: 560, h: 600 },
  ethanX: 1380,
  frame: { x: 1660, y: 300, w: 340, h: 191 }, // Flow s40
  hook: { x: 1150 }, // card 1028–1272: clear of the pad's neon (1006) and Ethan's hair (1310)
  disc: { x: 1660, y: 340, r: 130 }, // the core-fact chip sits above it (y 125), clear of Ethan's head and arms
  door: { x: 2200, top: 360, w: 260 }, // held door shot clamps at focus 2192 (z 1.3)
} as const;
export const JRN_DOOR = { x: JRN.door.x - JRN.door.w / 2, y: JRN.door.top, w: JRN.door.w, h: FEET - JRN.door.top } as const;
const jrnNeon = [
  rectProp("jrn-pad", JRN.pad.x - JRN.pad.w / 2 - 26, JRN.pad.y - JRN.pad.h / 2 - 26, JRN.pad.w + 52, JRN.pad.h + 52, 22, NEO.cyan),
  rectProp("jrn-door", JRN.door.x - JRN.door.w / 2 - 34, JRN.door.top - 34, JRN.door.w + 68, FEET - JRN.door.top + 10, 18, NEO.gold),
];
export const JournalBack: React.FC<{ readonly open: number }> = ({ open }) => (
  <g>
    <L kind="bg">
      <Floor w={JRN.w} wall="#eafaf1" floor="#c9b79c" />
    </L>
    <L kind="props">
      <Door x={JRN.door.x} top={JRN.door.top} w={JRN.door.w} label="EXIT" fill="#4fc3b0" />
      {open > 0.01 && <rect x={JRN_DOOR.x} y={JRN_DOOR.y} width={JRN_DOOR.w} height={JRN_DOOR.h} rx={6} fill="#2c3e50" opacity={open} stroke="none" />}
    </L>
    <NeonGroup props={jrnNeon} />
  </g>
);
/** The WRITE IT DOWN pad; `rows[i]` 0–1 writes row i (DATES / EXACT QUOTES / FACTS + its scribble line). */
export const Pad: React.FC<{ readonly rows: readonly number[] }> = ({ rows }) => {
  const { x, y, w, h } = JRN.pad;
  const x0 = x - w / 2;
  const y0 = y - h / 2;
  const labels = ["DATES", "EXACT QUOTES", "FACTS"] as const;
  return (
    <L kind="props">
      <rect x={x0} y={y0} width={w} height={h} rx={10} fill="#fffdf2" {...O} strokeWidth={2.8} />
      <rect x={x0} y={y0} width={w} height={70} rx={10} fill="#ffd23f" {...O} strokeWidth={2.4} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={x0 + 60 + i * 88} cy={y0} r={9} fill="#9aa5b1" {...O} strokeWidth={2} />
      ))}
      <T x={x} y={y0 + 50} t="WRITE IT DOWN" size={40} c={PAL.navy} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={`l${i}`} d={`M ${x0 + 30} ${y0 + 150 + i * 66} L ${x0 + w - 30} ${y0 + 150 + i * 66}`} stroke="#b9d3ee" strokeWidth={2} />
      ))}
      {labels.map((t, i) => {
        const k = rows[i] ?? 0;
        if (k <= 0.01) return null;
        const ly = y0 + 140 + i * 150;
        const len = (w - 80) * Math.min(1, Math.max(0, (k - 0.35) / 0.65));
        return (
          <g key={t}>
            <g opacity={Math.min(1, k * 3)}>
              <T x={x0 + 40} y={ly} t={`${t}:`} size={46} c="#2563eb" hand anchor="start" />
            </g>
            {len > 1 && (
              <path
                d={`M ${x0 + 40} ${ly + 52} q 20 -16 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0`}
                fill="none"
                stroke={PAL.navy}
                strokeWidth={4}
                strokeLinecap="round"
                strokeDasharray={`${len * 1.25} 2000`}
              />
            )}
          </g>
        );
      })}
    </L>
  );
};
/** The bait: a fishing line from the top with a hook and the card "DEFEND YOUR TONE?"; `down` 0–1 lowers it, `x` crosses it. */
export const Bait: React.FC<{ readonly down: number; readonly no: number }> = ({ down, no }) => {
  if (down <= 0.01) return null;
  const x = JRN.hook.x;
  const y = -120 + 450 * down; // hook bottom
  return (
    <L kind="overlay">
      <path d={`M ${x} -20 L ${x} ${y - 40}`} stroke="#4a4e69" strokeWidth={3} />
      <path d={`M ${x} ${y - 42} L ${x} ${y - 8} Q ${x} ${y + 14} ${x - 18} ${y + 8} L ${x - 22} ${y - 4}`} fill="none" stroke="#6b7280" strokeWidth={6} strokeLinecap="round" />
      <g transform={`translate(${x} ${y + 70})`}>
        <rect x={-122} y={-50} width={244} height={100} rx={14} fill="#ffd9d2" {...O} strokeWidth={2.6} />
        <T x={0} y={-10} t="DEFEND" size={32} c={PAL.navy} />
        <T x={0} y={30} t="YOUR TONE?" size={32} c={PAL.navy} />
        {no > 0.01 && (
          <g opacity={Math.min(1, no * 1.5)}>
            <Mark x={104} y={-46} kind="cross" r={30 * Math.min(1.08, no)} />
          </g>
        )}
      </g>
    </L>
  );
};
/** The broken record: a spinning vinyl disc (centre x, y). */
export const Record: React.FC<{ readonly p: number; readonly spin: number }> = ({ p, spin }) => {
  if (p <= 0.01) return null;
  const { x, y, r } = JRN.disc;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.5)}>
        <circle r={r} fill="#22252e" {...O} strokeWidth={3} />
        {[0.82, 0.66, 0.5].map((k) => (
          <circle key={k} r={r * k} fill="none" stroke="#4b5060" strokeWidth={2} />
        ))}
        <g transform={`rotate(${spin})`}>
          <circle r={r * 0.34} fill="#ff6b6b" {...O} strokeWidth={2.4} />
          <path d={`M ${-r * 0.2} ${-r * 0.08} L ${r * 0.2} ${-r * 0.08}`} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
          <path d={`M ${r * 0.55} ${-r * 0.55} A ${r * 0.78} ${r * 0.78} 0 0 1 ${r * 0.75} ${-r * 0.2}`} fill="none" stroke="#9aa0ad" strokeWidth={4} strokeLinecap="round" />
        </g>
        <circle r={7} fill="#f8f3e6" {...O} strokeWidth={2} />
      </g>
    </L>
  );
};

// ================================================================== LOOKBACK (2400)
export const LB = {
  w: 2400,
  ladderX: 330,
  rung0: 830,
  rungDy: 100,
  chipX: 470,
  hostX: 1100,
  ethanX: 1250,
  col: 1640, // right column: ✗ chips → stopwatch → Flow s41
  frame: { x: 1640, y: 330, w: 400, h: 225 }, // Flow s41 (gateway)
} as const;
export const LB_GATE = { x: LB.frame.x - LB.frame.w / 2, y: LB.frame.y - LB.frame.h / 2, w: LB.frame.w, h: LB.frame.h } as const;
export const rungY = (i: number) => LB.rung0 - i * LB.rungDy;
const lbNeon = [rectProp("lb-ladder", LB.ladderX - 112, rungY(7) - 70, 224, FEET - rungY(7) + 64, 18, NEO.gold)];
export const LookbackBack: React.FC = () => (
  <g>
    <L kind="bg">
      <Floor w={LB.w} wall="#fff4e0" floor="#e7c58f" />
    </L>
    <L kind="props">
      <g {...O} strokeWidth={2.8}>
        <rect x={LB.ladderX - 80} y={rungY(7) - 50} width={20} height={FEET - rungY(7) + 50} fill="#c98b5c" />
        <rect x={LB.ladderX + 60} y={rungY(7) - 50} width={20} height={FEET - rungY(7) + 50} fill="#c98b5c" />
        {STEP_C.map((c, i) => (
          <rect key={i} x={LB.ladderX - 70} y={rungY(i) - 11} width={140} height={22} rx={6} fill={c} />
        ))}
      </g>
      {STEP_C.map((_, i) => (
        <T key={`n${i}`} x={LB.ladderX} y={rungY(i) + 9} t={String(i + 1)} size={22} c={PAL.navy} />
      ))}
    </L>
    <NeonGroup props={lbNeon} />
  </g>
);
export const TACTICS = ["A FREE 10¢ SODA", "RIGGED ANCHORS", "TINY YESES", "REPEATED LIES", "BORROWED UNIFORMS", "MANUFACTURED CROWDS", "INTERMITTENT BONDING", "DARVO"] as const;
/** Chip i beside rung i: a level-coloured dot + the tactic as spoken. `p[i]` pops it. */
export const TacticChips: React.FC<{ readonly p: readonly number[] }> = ({ p }) => (
  <L kind="overlay">
    {TACTICS.map((t, i) => {
      const k = p[i] ?? 0;
      if (k <= 0.01) return null;
      const w = 96 + t.length * 32 * 0.66;
      return (
        <g key={t} transform={`translate(${LB.chipX} ${rungY(i)}) scale(${Math.min(1.06, k)})`} opacity={Math.min(1, k * 1.5)}>
          <rect x={0} y={-32} width={w} height={64} rx={14} fill={PAL.paper} {...O} strokeWidth={2.4} />
          <circle cx={34} cy={0} r={18} fill={STEP_C[i]} {...O} strokeWidth={2.2} />
          <T x={64} y={11} t={t} size={32} c={PAL.navy} anchor="start" />
        </g>
      );
    })}
  </L>
);
/** The single red thread through all eight chip dots (drawn bottom → top by `k`), glowing with `glow`. */
export const Thread: React.FC<{ readonly k: number; readonly glow: number }> = ({ k, glow }) => {
  if (k <= 0.01) return null;
  const x = LB.chipX + 34;
  const pts = Array.from({ length: 8 }, (_, i) => [x, rungY(i)] as const);
  const d = pts.map((pt, i) => (i ? `Q ${x + (i % 2 ? 30 : -30)} ${(pts[i - 1][1] + pt[1]) / 2} ${pt[0]} ${pt[1]}` : `M ${pt[0]} ${pt[1] + 60}`)).join(" ");
  const len = 8 * LB.rungDy + 120;
  return (
    <L kind="overlay">
      {glow > 0.01 && <path d={d} fill="none" stroke="#ff8a8a" strokeWidth={16} opacity={0.45 * glow} strokeDasharray={`${len * k * 1.1} 3000`} strokeLinecap="round" />}
      <path d={d} fill="none" stroke="#d62839" strokeWidth={6} strokeDasharray={`${len * k * 1.1} 3000`} strokeLinecap="round" />
    </L>
  );
};
/** ✗ chips in the right column: MAGIC / MIND CONTROL / SUPERHUMAN INTELLIGENCE. */
export const NotChips: React.FC<{ readonly p: readonly number[] }> = ({ p }) => {
  const rows: readonly (readonly string[])[] = [["MAGIC"], ["MIND CONTROL"], ["SUPERHUMAN", "INTELLIGENCE"]];
  const ys = [170, 280, 410];
  return (
    <L kind="overlay">
      {rows.map((lines, i) => {
        const k = p[i] ?? 0;
        if (k <= 0.01) return null;
        const h = lines.length === 2 ? 104 : 70;
        return (
          <g key={lines[0]} transform={`translate(${LB.col} ${ys[i]}) scale(${Math.min(1.06, k)})`} opacity={Math.min(1, k * 1.5)}>
            <rect x={-170} y={-h / 2} width={340} height={h} rx={14} fill={PAL.paper} {...O} strokeWidth={2.4} />
            <Mark x={-122} y={0} kind="cross" r={24} />
            {lines.map((t, j) => (
              <T key={t} x={22} y={11 + (lines.length === 2 ? (j ? 20 : -20) : 0)} t={t} size={30} c={PAL.navy} />
            ))}
          </g>
        );
      })}
    </L>
  );
};
/** A stopwatch whose hand races (angle `a` degrees). */
export const Stopwatch: React.FC<{ readonly p: number; readonly a: number }> = ({ p, a }) => {
  if (p <= 0.01) return null;
  const x = LB.col;
  const y = 300;
  const r = 120;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.5)} {...O} strokeWidth={3}>
        <rect x={-22} y={-r - 34} width={44} height={26} rx={6} fill={PAL.coral} />
        <circle r={r} fill="#ffffff" />
        <circle r={r - 14} fill="#fff6e0" strokeWidth={2} />
        {Array.from({ length: 12 }, (_, i) => {
          const t = (i * Math.PI) / 6;
          return <path key={i} d={`M ${Math.cos(t) * (r - 30)} ${Math.sin(t) * (r - 30)} L ${Math.cos(t) * (r - 18)} ${Math.sin(t) * (r - 18)}`} strokeWidth={4} />;
        })}
        <g transform={`rotate(${a})`}>
          <path d={`M 0 12 L 0 ${-(r - 30)}`} stroke="#d62839" strokeWidth={6} strokeLinecap="round" />
        </g>
        <circle r={9} fill={INK} />
      </g>
    </L>
  );
};

// ================================================================== SPEED (1920)
export const SPD = {
  ethanX: 330,
  hostX: 1080,
  dial: { x: 800, y: 420, r: 190 },
  frame: { x: 800, y: 380, w: 480, h: 270 }, // Flow s42 (+ clip)
  heart: { x: 800, y: 470, r: 80 },
  board: { x: 1500, y: 420, w: 660, h: 600 },
} as const;
const spdNeon = [rectProp("spd-board", SPD.board.x - SPD.board.w / 2 - 26, SPD.board.y - SPD.board.h / 2 - 26, SPD.board.w + 52, SPD.board.h + 52, 22, NEO.cyan)];
export const SpeedBack: React.FC = () => (
  <g>
    <L kind="bg">
      <Floor w={1920} wall="#e8f1ff" floor="#9fd3b5" />
    </L>
    <NeonGroup props={spdNeon} />
  </g>
);
/** The speed dial: FAST (orange, right) → SLOW (blue, left); `k` 0 = FAST, 1 = SLOW. */
export const SpeedDial: React.FC<{ readonly p: number; readonly k: number; readonly label: number }> = ({ p, k, label }) => {
  if (p <= 0.01) return null;
  const { x, y, r } = SPD.dial;
  const ang = (-30 - 120 * k) * (Math.PI / 180);
  const arc = (a0: number, a1: number) => {
    const t0 = (a0 * Math.PI) / 180;
    const t1 = (a1 * Math.PI) / 180;
    return `M ${Math.cos(t0) * (r - 26)} ${Math.sin(t0) * (r - 26)} A ${r - 26} ${r - 26} 0 0 1 ${Math.cos(t1) * (r - 26)} ${Math.sin(t1) * (r - 26)}`;
  };
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.5)}>
        <path d={`M ${-r} 0 A ${r} ${r} 0 0 1 ${r} 0 Z`} fill="#ffffff" {...O} strokeWidth={3} />
        <path d={arc(-180, -100)} fill="none" stroke="#2563eb" strokeWidth={26} />
        <path d={arc(-100, -80)} fill="none" stroke="#c6c6c6" strokeWidth={26} />
        <path d={arc(-80, 0)} fill="none" stroke="#f08a24" strokeWidth={26} />
        <T x={-r + 96} y={-14} t="SLOW" size={30} c="#2563eb" />
        <T x={r - 96} y={-14} t="FAST" size={30} c="#c2410c" />
        <path d={`M 0 0 L ${Math.cos(ang) * (r - 50)} ${Math.sin(ang) * (r - 50)}`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <circle r={16} fill={INK} />
        {label > 0.01 && (
          <g transform={`scale(${Math.min(1.06, label)})`} opacity={Math.min(1, label * 1.5)}>
            <rect x={-170} y={22} width={340} height={58} rx={12} fill={PAL.paper} {...O} strokeWidth={2.4} />
            <T x={0} y={63} t="SPEED CONTROL" size={34} c={PAL.navy} />
          </g>
        )}
      </g>
    </L>
  );
};
export const CHECKS = ["24 HOURS BEFORE YES", "CHECK FACTS OUTSIDE THE ROOM", "SEPARATE GIFT FROM ASK", "SEPARATE UNIFORM FROM LOGIC", "SEPARATE RELIEF FROM LOVE"] as const;
/** The SPEED CONTROL checklist board; `p[i]` writes row i. */
export const CheckBoard: React.FC<{ readonly p: readonly number[] }> = ({ p }) => {
  const { x, y, w, h } = SPD.board;
  const x0 = x - w / 2;
  const y0 = y - h / 2;
  return (
    <L kind="props">
      <rect x={x0} y={y0} width={w} height={h} rx={16} fill="#ffffff" {...O} strokeWidth={2.8} />
      <T x={x} y={y0 + 70} t="SLOW IT DOWN" size={52} c={PAL.navy} />
      {CHECKS.map((t, i) => {
        const k = p[i] ?? 0;
        if (k <= 0.01) return null;
        const ry = y0 + 160 + i * 96;
        return (
          <g key={t} opacity={Math.min(1, k * 1.5)}>
            <Mark x={x0 + 52} y={ry} kind="tick" r={24 * Math.min(1.08, k)} />
            <T x={x0 + 92} y={ry + 11} t={t} size={30} c={PAL.navy} anchor="start" />
          </g>
        );
      })}
    </L>
  );
};
/** The heart on puppet strings (Part 1 callback). `str` 0–1 shows the strings, `fall` 0–1 drops them, `free` lifts the heart. */
export const FreeHeart: React.FC<{ readonly p: number; readonly str: number; readonly fall: number; readonly free: number }> = ({ p, str, fall, free }) => {
  if (p <= 0.01) return null;
  const { x, r } = SPD.heart;
  const y = SPD.heart.y - 30 * free;
  return (
    <L kind="props">
      {free > 0.01 && <Glow x={x} y={y} r={170} o={0.5 * free} c="#ffd1dc" />}
      {str > 0.01 &&
        [-46, 0, 46].map((d) => (
          <g key={d} opacity={str * (1 - fall)} transform={`translate(0 ${fall * 160}) rotate(${fall * (d > 0 ? 14 : d < 0 ? -14 : 4)} ${x + d} ${y - r * 0.6})`}>
            <path d={`M ${x + d * 0.6} 70 L ${x + d} ${y - r * 0.55}`} stroke="#ff2e88" strokeWidth={9} opacity={0.35} />
            <path d={`M ${x + d * 0.6} 70 L ${x + d} ${y - r * 0.55}`} stroke="#4a4e69" strokeWidth={3.5} />
          </g>
        ))}
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p) * (1 + 0.08 * free)})`} {...O} strokeWidth={3}>
        <path d={`M 0 ${r * 0.9} C ${-r * 1.6} ${-r * 0.1} ${-r * 0.7} ${-r * 1.15} 0 ${-r * 0.42} C ${r * 0.7} ${-r * 1.15} ${r * 1.6} ${-r * 0.1} 0 ${r * 0.9} Z`} fill="#ff5d7a" />
        <path d={`M ${-r * 0.55} ${-r * 0.4} q 10 -14 26 -12`} fill="none" stroke="#ffffff" strokeWidth={6} />
      </g>
    </L>
  );
};
