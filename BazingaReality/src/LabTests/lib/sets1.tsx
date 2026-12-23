// Story 17.2 · Part 1 sets (Claude, 2026-12-21). Bright worlds, 2–4 props each, own neon tubes.
//   LAB      one wide 3840-px world the camera travels across: STAGE (left half: the brain on a pedestal + a lie
//            detector, host) → LAB (right half: Flow s1 frame, five numbered test flasks, the SCORE board, the TEST ROOM door).
//   ROOM     Ethan's test room — peach wall, Flow s2 frame (left), the "TEST 1" door (right).
//   ARCHIVE  1935 — cream wall, Flow s3 → s4 frame (right), a lectern with the journal (gateway), a head-profile card.
//   BOARD    the colour-word board — mint wall, a big whiteboard in the middle, host left, Ethan right.
import React from "react";
import { Glow, T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, rectProp } from "./neon";
import { clamp01 } from "./kit";

export const FEET = 905;

/** The ink colours of the Stroop words (bright, readable on white). */
export const INKC = { red: "#e0312b", blue: "#2563eb", green: "#16a34a", yellow: "#f2b705" } as const;

// ================================================================== LAB (3840 wide)
export const LAB = {
  w: 3840,
  pedestal: { x: 470, top: 640 },
  poly: { x: 1450, y: 560, w: 420, h: 250 }, // lie detector (centre x, top y)
  hostX: 960,
  frame: { x: 2330, y: 330, w: 560, h: 315 }, // Flow s1
  shelf: { x: 2330, y: 700 },
  door: { x: 2960, top: 330, w: 300 },
  board: { x: 3440, y: 330, w: 560, h: 360 }, // centre + size
  hostX2: 3000,
} as const;
const labNeon = [
  rectProp("lab-poly", LAB.poly.x - LAB.poly.w / 2 - 22, LAB.poly.y - 22, LAB.poly.w + 44, LAB.poly.h + 44, 22, NEO.pink),
  rectProp("lab-frame", LAB.frame.x - LAB.frame.w / 2 - 26, LAB.frame.y - LAB.frame.h / 2 - 26, LAB.frame.w + 52, LAB.frame.h + 52, 22, NEO.cyan),
  rectProp("lab-board", LAB.board.x - LAB.board.w / 2 - 22, LAB.board.y - LAB.board.h / 2 - 22, LAB.board.w + 44, LAB.board.h + 44, 24, NEO.gold),
];
export const LAB_FLASK_C = ["#ff6b6b", "#ffb347", "#4fc3b0", "#6aa8ff", "#c39bef"] as const;

export const LabBack: React.FC = () => (
  <g>
    <L kind="bg">
      {/* stage half: lilac wall; lab half: sky-blue wall with tiles */}
      <rect x={-100} y={-100} width={2020} height={FEET + 100} fill="#e3dcff" />
      <rect x={1920} y={-100} width={2020} height={FEET + 100} fill="#cdeeff" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M ${1980 + i * 220} 0 L ${1980 + i * 220} ${FEET}`} stroke="#b7e0f5" strokeWidth={3} />
      ))}
      <rect x={1900} y={-100} width={40} height={FEET + 100} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
      <rect x={-100} y={FEET} width={4040} height={300} fill="#f2d6a8" />
      <path d={`M -100 ${FEET} L 3940 ${FEET}`} stroke={INK} strokeWidth={2.4} />
      <rect x={-100} y={FEET - 24} width={4040} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
      {/* spotlight on the pedestal */}
      <path d={`M ${LAB.pedestal.x - 60} -20 L ${LAB.pedestal.x + 60} -20 L ${LAB.pedestal.x + 300} ${FEET} L ${LAB.pedestal.x - 300} ${FEET} Z`} fill="#fff7c2" opacity={0.55} />
      <Glow x={LAB.pedestal.x} y={LAB.pedestal.top - 120} r={330} o={0.45} c="#fff1b8" />
    </L>
    <L kind="props">
      {/* pedestal */}
      <g {...O} strokeWidth={2.6}>
        <rect x={LAB.pedestal.x - 150} y={LAB.pedestal.top} width={300} height={36} rx={10} fill="#ffffff" />
        <rect x={LAB.pedestal.x - 110} y={LAB.pedestal.top + 36} width={220} height={FEET - LAB.pedestal.top - 60} fill="#f7efe0" />
        <rect x={LAB.pedestal.x - 150} y={FEET - 60} width={300} height={36} rx={10} fill="#ffffff" />
      </g>
      {/* lie detector table */}
      <g {...O} strokeWidth={2.6}>
        <rect x={LAB.poly.x - 260} y={LAB.poly.y + LAB.poly.h} width={520} height={26} rx={8} fill="#c98b5c" />
        <rect x={LAB.poly.x - 230} y={LAB.poly.y + LAB.poly.h + 26} width={22} height={FEET - LAB.poly.y - LAB.poly.h - 50} fill="#9a6440" />
        <rect x={LAB.poly.x + 208} y={LAB.poly.y + LAB.poly.h + 26} width={22} height={FEET - LAB.poly.y - LAB.poly.h - 50} fill="#9a6440" />
      </g>
      {/* the lab half: shelf for the five flasks */}
      <g {...O} strokeWidth={2.4}>
        <rect x={LAB.shelf.x - 330} y={LAB.shelf.y} width={660} height={22} rx={8} fill="#c98b5c" />
        <path d={`M ${LAB.shelf.x - 290} ${LAB.shelf.y + 22} l 30 40 M ${LAB.shelf.x + 290} ${LAB.shelf.y + 22} l -30 40`} strokeWidth={8} stroke="#9a6440" />
      </g>
      {/* door: TEST ROOM */}
      <g {...O} strokeWidth={2.6}>
        <rect x={LAB.door.x - LAB.door.w / 2 - 18} y={LAB.door.top - 18} width={LAB.door.w + 36} height={FEET - LAB.door.top + 18} rx={10} fill="#f8f3e6" />
        <rect x={LAB.door.x - LAB.door.w / 2} y={LAB.door.top} width={LAB.door.w} height={FEET - LAB.door.top} rx={6} fill="#5b8def" />
        <rect x={LAB.door.x - 100} y={LAB.door.top + 40} width={200} height={70} rx={10} fill="#ffffff" />
        <circle cx={LAB.door.x + LAB.door.w / 2 - 40} cy={LAB.door.top + 320} r={14} fill={PAL.mustard} />
      </g>
      <T x={LAB.door.x} y={LAB.door.top + 70} t="TEST" size={30} c={PAL.navy} />
      <T x={LAB.door.x} y={LAB.door.top + 100} t="ROOM" size={30} c={PAL.navy} />
      {/* score board */}
      <g {...O} strokeWidth={2.6}>
        <rect x={LAB.board.x - LAB.board.w / 2} y={LAB.board.y - LAB.board.h / 2} width={LAB.board.w} height={LAB.board.h} rx={20} fill="#1f3a5f" />
        <rect x={LAB.board.x - LAB.board.w / 2} y={LAB.board.y - LAB.board.h / 2} width={LAB.board.w} height={78} rx={20} fill="#ffd23f" />
      </g>
      <T x={LAB.board.x} y={LAB.board.y - LAB.board.h / 2 + 54} t="YOUR SCORE" size={42} c={PAL.navy} />
    </L>
    <NeonGroup props={labNeon} />
  </g>
);

/** The lie detector: a box with a paper strip and a pen. `wild` 0–1 = how hard the needle swings; `lie` lights the lamp. */
export const Polygraph: React.FC<{ readonly now: number; readonly wild: number; readonly lie: number }> = ({ now, wild, lie }) => {
  const { x, y, w, h } = LAB.poly;
  const amp = 8 + 70 * clamp01(wild);
  const pts = Array.from({ length: 34 }, (_, i) => {
    const px = x - w / 2 + 30 + i * 10.5;
    const tt = now * 6 - i * 0.55;
    const py = y + 150 + Math.sin(tt) * amp * 0.6 + Math.sin(tt * 2.7) * amp * 0.4;
    return `${px.toFixed(1)},${py.toFixed(1)}`;
  }).join(" ");
  return (
    <L kind="props">
      <g {...O} strokeWidth={2.6}>
        <rect x={x - w / 2} y={y} width={w} height={h} rx={18} fill="#4a4e69" />
        <rect x={x - w / 2 + 20} y={y + 60} width={w - 40} height={170} rx={8} fill="#ffffff" />
        <polyline points={pts} fill="none" stroke={INKC.red} strokeWidth={4} />
        <circle cx={x + w / 2 - 50} cy={y + 32} r={20} fill={lie > 0.5 ? "#ff3b30" : "#7a2a26"} />
        <circle cx={x - w / 2 + 50} cy={y + 32} r={20} fill={lie > 0.5 ? "#3b4a3b" : "#38d36b"} />
      </g>
      {lie > 0.5 && <circle cx={x + w / 2 - 50} cy={y + 32} r={46} fill="#ff3b30" opacity={0.3 + 0.2 * Math.sin(now * 14)} stroke="none" />}
      <T x={x} y={y + 42} t="LIE DETECTOR" size={28} c="#ffffff" />
    </L>
  );
};

/** A numbered lab flask (bottom centre x, y). */
export const Flask: React.FC<{ readonly x: number; readonly y: number; readonly n: number; readonly c: string; readonly s?: number }> = ({ x, y, n, c, s = 1 }) => {
  if (s <= 0.01) return null;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.6}>
        <path d="M -16 -130 L -16 -80 L -52 -10 Q -58 0 -46 0 L 46 0 Q 58 0 52 -10 L 16 -80 L 16 -130 Z" fill="#ffffff" />
        <path d="M -38 -38 L 38 -38 L 52 -10 Q 58 0 46 0 L -46 0 Q -58 0 -52 -10 Z" fill={c} />
        <rect x={-22} y={-140} width={44} height={14} rx={5} fill="#f8f3e6" />
        <circle cx={-12} cy={-56} r={5} fill={c} strokeWidth={1.6} />
        <circle cx={8} cy={-70} r={4} fill={c} strokeWidth={1.6} />
      </g>
      <T x={x} y={y - 12 * s} t={String(n)} size={34 * s} c="#ffffff" />
    </L>
  );
};

// ================================================================== ROOM (Ethan's test room)
export const ROOM = {
  w: 2400, // wider than the screen so the camera can centre the TEST 1 door before the dive (user 2026-12-21: 1:24 not smooth)
  frame: { x: 380, y: 320, w: 520, h: 292 }, // Flow s2
  door: { x: 1620, top: 330, w: 300 },
  ethanX: 960,
} as const;
const roomNeon = [
  rectProp("room-frame", ROOM.frame.x - ROOM.frame.w / 2 - 26, ROOM.frame.y - ROOM.frame.h / 2 - 26, ROOM.frame.w + 52, ROOM.frame.h + 52, 22, NEO.purple),
  rectProp("room-door", ROOM.door.x - ROOM.door.w / 2 - 34, ROOM.door.top - 34, ROOM.door.w + 68, FEET - ROOM.door.top + 10, 18, NEO.green),
];
export const RoomBack: React.FC = () => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={ROOM.w + 200} height={FEET + 100} fill="#ffd9c2" />
      <rect x={-100} y={FEET} width={ROOM.w + 200} height={300} fill="#b8d98f" />
      <path d={`M -100 ${FEET} L ${ROOM.w + 100} ${FEET}`} stroke={INK} strokeWidth={2.4} />
      <rect x={-100} y={FEET - 24} width={ROOM.w + 200} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
      <Glow x={960} y={300} r={420} o={0.3} c="#fff7d6" />
    </L>
    <L kind="props">
      <g {...O} strokeWidth={2.6}>
        <rect x={ROOM.door.x - ROOM.door.w / 2 - 18} y={ROOM.door.top - 18} width={ROOM.door.w + 36} height={FEET - ROOM.door.top + 18} rx={10} fill="#f8f3e6" />
        <rect x={ROOM.door.x - ROOM.door.w / 2} y={ROOM.door.top} width={ROOM.door.w} height={FEET - ROOM.door.top} rx={6} fill="#ef6f6c" />
        <rect x={ROOM.door.x - 110} y={ROOM.door.top + 40} width={220} height={84} rx={12} fill="#ffffff" />
        <circle cx={ROOM.door.x - ROOM.door.w / 2 + 40} cy={ROOM.door.top + 320} r={14} fill={PAL.mustard} />
      </g>
      <T x={ROOM.door.x} y={ROOM.door.top + 98} t="TEST 1" size={44} c={PAL.navy} />
    </L>
    <NeonGroup props={roomNeon} />
  </g>
);
/** The door panel (the gateway into Test 1), world rect. */
export const ROOM_DOOR = { x: ROOM.door.x - ROOM.door.w / 2, y: ROOM.door.top, w: ROOM.door.w, h: FEET - ROOM.door.top } as const;

/** A gold trophy (base centre x, y). `wob` tilts it (degrees). */
export const Trophy: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly wob?: number; readonly shine?: number }> = ({ x, y, s = 1, wob = 0, shine = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${wob}) scale(${s})`} {...O} strokeWidth={2.6 / s}>
    <path d="M -46 -150 L 46 -150 L 40 -96 Q 30 -62 0 -58 Q -30 -62 -40 -96 Z" fill="#ffc83d" />
    <path d="M -44 -138 Q -78 -136 -70 -108 Q -64 -90 -38 -92" fill="none" strokeWidth={6 / s} stroke="#e0a100" />
    <path d="M 44 -138 Q 78 -136 70 -108 Q 64 -90 38 -92" fill="none" strokeWidth={6 / s} stroke="#e0a100" />
    <rect x={-10} y={-58} width={20} height={30} fill="#e0a100" />
    <rect x={-40} y={-28} width={80} height={28} rx={6} fill="#7a5236" />
    {shine > 0.01 && <path d="M -26 -136 L -18 -100" stroke="#ffffff" strokeWidth={6 / s} opacity={shine} />}
  </g>
);

// ================================================================== ARCHIVE 1935
export const ARC = {
  frame: { x: 1360, y: 350, w: 720, h: 405 }, // Flow s3 → s4
  lectern: { x: 640, top: 600 },
  journal: { x: 640, y: 560, w: 250, h: 160 }, // centre + size (lying open on the lectern, tilted toward us)
  stroopX: 300,
  head: { x: 330, y: 340 },
} as const;
const arcNeon = [
  rectProp("arc-frame", ARC.frame.x - ARC.frame.w / 2 - 26, ARC.frame.y - ARC.frame.h / 2 - 26, ARC.frame.w + 52, ARC.frame.h + 52, 22, NEO.orange),
];
export const ArchiveBack: React.FC = () => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#fff0c2" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={-100 + i * 180} y={-100} width={90} height={FEET + 100} fill="#ffe7a8" opacity={0.6} />
      ))}
      <rect x={-100} y={FEET} width={2120} height={300} fill="#c98b5c" />
      <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
      <rect x={-100} y={FEET - 24} width={2120} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
    </L>
    <L kind="props">
      {/* lectern */}
      <g {...O} strokeWidth={2.6}>
        <path d={`M ${ARC.lectern.x - 170} ${ARC.lectern.top} L ${ARC.lectern.x + 170} ${ARC.lectern.top} L ${ARC.lectern.x + 120} ${ARC.lectern.top + 60} L ${ARC.lectern.x - 120} ${ARC.lectern.top + 60} Z`} fill="#a86b42" />
        <rect x={ARC.lectern.x - 50} y={ARC.lectern.top + 60} width={100} height={FEET - ARC.lectern.top - 90} fill="#8a5434" />
        <rect x={ARC.lectern.x - 130} y={FEET - 36} width={260} height={34} rx={8} fill="#a86b42" />
      </g>
    </L>
    <NeonGroup props={arcNeon} />
  </g>
);

/** The 1935 journal, open (world centre ARC.journal). */
export const Journal: React.FC = () => {
  const { x, y, w, h } = ARC.journal;
  return (
    <L kind="props">
      <g {...O} strokeWidth={2.4}>
        <rect x={x - w / 2 - 8} y={y - h / 2 - 8} width={w + 16} height={h + 16} rx={8} fill="#2f5d50" />
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={4} fill="#fffaf0" />
        <path d={`M ${x} ${y - h / 2} L ${x} ${y + h / 2}`} />
      </g>
      <T x={x - w / 4} y={y - 40} t="JOURNAL" size={20} c={PAL.navy} />
      <T x={x - w / 4} y={y - 16} t="OF EXP." size={20} c={PAL.navy} />
      <T x={x - w / 4} y={y + 8} t="PSYCH." size={20} c={PAL.navy} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M ${x + 16} ${y - 50 + i * 30} l ${w / 2 - 34} 0`} stroke={[INKC.red, INKC.blue, INKC.green, INKC.yellow][i]} strokeWidth={8} strokeLinecap="round" />
      ))}
      <T x={x - w / 4} y={y + 50} t="1935" size={26} c={INKC.red} />
    </L>
  );
};

/** A head in profile (facing right) with the frontal lobe glowing (`lobe` 0–1, flicker by `now`). Centre (x, y). */
export const HeadProfile: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly lobe: number; readonly now: number }> = ({ x, y, s = 1, lobe, now }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.6 / s}>
    <path d="M -110 60 Q -150 -40 -90 -110 Q -20 -170 70 -120 Q 130 -80 120 -10 L 146 30 Q 150 40 132 44 L 124 46 L 128 70 Q 126 90 100 88 L 90 96 Q 86 130 40 128 L 30 170 L -70 170 L -60 110 Q -90 95 -110 60 Z" fill="#ffe3c8" />
    <path d="M -80 -20 Q -90 -100 -10 -116 Q 70 -126 92 -50 Q 96 0 60 12 Q 0 30 -50 16 Q -80 6 -80 -20 Z" fill="#ff9fb8" />
    <path d="M 30 -112 Q 92 -96 94 -40 Q 92 0 58 10 Q 34 -30 30 -112 Z" fill="#ffd23f" opacity={clamp01(lobe) * (0.75 + 0.25 * Math.sin(now * 12))} />
    <path d="M -40 -70 q 20 -10 30 6 M -10 -30 q 24 -6 30 12 M -60 -6 q 14 -16 30 -4" fill="none" strokeWidth={2 / s} />
  </g>
);

// ================================================================== BOARD (colour words)
export const BOARD = {
  x: 960,
  y: 400,
  w: 980,
  h: 560,
  hostX: 250,
  ethanX: 1700,
} as const;
const boardNeon = [rectProp("board-frame", BOARD.x - BOARD.w / 2 - 28, BOARD.y - BOARD.h / 2 - 28, BOARD.w + 56, BOARD.h + 56, 26, NEO.blue)];
export const BoardBack: React.FC = () => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#c8f0dc" />
      <rect x={-100} y={FEET} width={2120} height={300} fill="#f3c9a0" />
      <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
      <rect x={-100} y={FEET - 24} width={2120} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
    </L>
    <L kind="props">
      <g {...O} strokeWidth={2.8}>
        <rect x={BOARD.x - BOARD.w / 2 - 14} y={BOARD.y - BOARD.h / 2 - 14} width={BOARD.w + 28} height={BOARD.h + 28} rx={18} fill="#9aa3b5" />
        <rect x={BOARD.x - BOARD.w / 2} y={BOARD.y - BOARD.h / 2} width={BOARD.w} height={BOARD.h} rx={10} fill="#ffffff" />
        <rect x={BOARD.x - 260} y={BOARD.y + BOARD.h / 2 + 14} width={520} height={18} rx={6} fill="#9aa3b5" />
      </g>
    </L>
    <NeonGroup props={boardNeon} />
  </g>
);
