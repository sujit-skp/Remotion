// Story 17.2 · Part 2 sets (Claude, 2026-12-21). Bright worlds, own neon tubes, every gateway centred by its camera.
//   SIGNAL   one 3840-px world: S1 (left) = Flow s7 "automatic highway" frame; S2 (right) = the race diagram panel:
//            the word card → a fast READING HIGHWAY and a slow COLOR-NAMING PATH → a MOUTH; between the lanes the conflict
//            detector (Flow s8 fire alarm); a barrier that drops across the highway.
//   HALL     3000 px (so the camera can centre the TEST 2 door): a wall frame (the gateway we pull back into, shows the four
//            mismatched words), Ethan's trophy on a shelf, YOUR SCORE board, the TEST 2 door.
//   LECTURE  1966 — soft green wall, Flow s9 frame, a chalkboard with ten student icons.
import React from "react";
import { Glow, T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, rectProp } from "./neon";
import { FEET, INKC } from "./sets1";

// ================================================================== SIGNAL (3840 wide)
export const SIG = {
  w: 3840,
  photo: { x: 1100, y: 360, w: 880, h: 495 }, // Flow s7 (centre + size)
  hostX1: 300,
  hostX2: 2050,
  panel: { x: 2150, y: 100, w: 1600, h: 690 }, // top-left + size
  card: { x: 2320, y: 445, w: 200, h: 120 }, // the word card (centre + size)
  hwY: 275, // highway centre line
  pathY: 620, // colour-naming path centre line
  laneX0: 2520,
  laneX1: 3180,
  mouth: { x: 3560, y: 450, r: 115 },
  acc: { x: 2825, y: 430, w: 320, h: 180 }, // Flow s8 between the lanes (centre + size; caption clears the RED pill on the path)
  barX: 3120,
} as const;
/** Way-points of the two signal routes (card → mouth). */
export const HW_PTS: readonly (readonly [number, number])[] = [
  [2420, 420],
  [2470, 300],
  [2540, SIG.hwY],
  [3180, SIG.hwY],
  [3330, 330],
  [3440, 440],
];
export const PATH_PTS: readonly (readonly [number, number])[] = [
  [2420, 470],
  [2470, 590],
  [2540, SIG.pathY],
  [3180, SIG.pathY],
  [3330, 560],
  [3440, 460],
];
/** Point at fraction k (0–1, by length) along a way-point route. */
export const along = (pts: readonly (readonly [number, number])[], k: number) => {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  let d = Math.max(0, Math.min(1, k)) * total;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const f = seg[i] > 0 ? Math.min(1, d / seg[i]) : 0;
      return { x: pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, y: pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f };
    }
    d -= seg[i];
  }
  return { x: pts[pts.length - 1][0], y: pts[pts.length - 1][1] };
};
const curve = (pts: readonly (readonly [number, number])[]) =>
  `M ${pts[0][0]} ${pts[0][1]} Q ${pts[1][0]} ${pts[1][1] + (pts[1][1] < pts[0][1] ? -40 : 40)} ${pts[2][0]} ${pts[2][1]} L ${pts[3][0]} ${pts[3][1]} Q ${pts[4][0] + 60} ${pts[3][1]} ${pts[5][0]} ${pts[5][1]}`;

const sigNeon = [
  rectProp("sig-photo", SIG.photo.x - SIG.photo.w / 2 - 26, SIG.photo.y - SIG.photo.h / 2 - 26, SIG.photo.w + 52, SIG.photo.h + 52, 22, NEO.orange),
  rectProp("sig-panel", SIG.panel.x - 20, SIG.panel.y - 20, SIG.panel.w + 40, SIG.panel.h + 40, 30, NEO.purple),
];
export const SignalBack: React.FC = () => {
  const P = SIG.panel;
  return (
    <g>
      <L kind="bg">
        <rect x={-100} y={-100} width={SIG.w + 200} height={FEET + 100} fill="#efe6ff" />
        {Array.from({ length: 20 }, (_, i) => (
          <circle key={i} cx={100 + i * 200} cy={70 + (i % 3) * 18} r={5} fill="#ddcdfb" stroke="none" />
        ))}
        <rect x={-100} y={FEET} width={SIG.w + 200} height={300} fill="#f3d7b0" />
        <path d={`M -100 ${FEET} L ${SIG.w + 100} ${FEET}`} stroke={INK} strokeWidth={2.4} />
        <rect x={-100} y={FEET - 24} width={SIG.w + 200} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
        <Glow x={1100} y={360} r={520} o={0.3} c="#fff7d6" />
      </L>
      <L kind="props">
        {/* the diagram panel */}
        <g {...O} strokeWidth={2.8}>
          <rect x={P.x} y={P.y} width={P.w} height={P.h} rx={30} fill="#fffdf6" />
        </g>
        {/* lanes: highway (asphalt, dashed) and the colour-naming path (dirt, pebbles) */}
        <path d={curve(HW_PTS)} fill="none" stroke={INK} strokeWidth={92} strokeLinecap="round" strokeLinejoin="round" />
        <path d={curve(HW_PTS)} fill="none" stroke="#5b6172" strokeWidth={86} strokeLinecap="round" strokeLinejoin="round" />
        <path d={curve(HW_PTS)} fill="none" stroke="#ffffff" strokeWidth={6} strokeDasharray="30 26" />
        <path d={curve(PATH_PTS)} fill="none" stroke={INK} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" />
        <path d={curve(PATH_PTS)} fill="none" stroke="#e0ab6e" strokeWidth={32} strokeLinecap="round" strokeLinejoin="round" />
        {Array.from({ length: 12 }, (_, i) => (
          <circle key={i} cx={2600 + i * 50} cy={SIG.pathY + ((i * 7) % 3) * 6 - 6} r={4} fill="#a8743e" stroke="none" />
        ))}
        {/* the word card on its stand */}
        <g {...O} strokeWidth={2.6}>
          <rect x={SIG.card.x - SIG.card.w / 2} y={SIG.card.y - SIG.card.h / 2} width={SIG.card.w} height={SIG.card.h} rx={12} fill="#ffffff" />
        </g>
        <T x={SIG.card.x} y={SIG.card.y + 20} t="BLUE" size={58} c={INKC.red} />
        <T x={SIG.card.x} y={SIG.card.y - SIG.card.h / 2 - 18} t="YOU SEE" size={28} c={PAL.navy} />
        {/* the mouth */}
        <g {...O} strokeWidth={2.8}>
          <circle cx={SIG.mouth.x} cy={SIG.mouth.y} r={SIG.mouth.r} fill="#ffb3c6" />
          <path d={`M ${SIG.mouth.x - 66} ${SIG.mouth.y - 8} Q ${SIG.mouth.x} ${SIG.mouth.y - 30} ${SIG.mouth.x + 66} ${SIG.mouth.y - 8} Q ${SIG.mouth.x} ${SIG.mouth.y + 62} ${SIG.mouth.x - 66} ${SIG.mouth.y - 8} Z`} fill="#8c2340" />
          <path d={`M ${SIG.mouth.x - 46} ${SIG.mouth.y - 14} L ${SIG.mouth.x + 46} ${SIG.mouth.y - 14} L ${SIG.mouth.x + 40} ${SIG.mouth.y} L ${SIG.mouth.x - 40} ${SIG.mouth.y} Z`} fill="#ffffff" strokeWidth={2} />
        </g>
        <T x={SIG.mouth.x} y={SIG.mouth.y + SIG.mouth.r + 46} t="YOUR MOUTH" size={30} c={PAL.navy} />
        {/* barrier post (the arm drops later) */}
        <g {...O} strokeWidth={2.4}>
          <rect x={SIG.barX - 10} y={SIG.hwY + 50} width={20} height={70} rx={4} fill="#9aa3b5" />
        </g>
      </L>
      <NeonGroup props={sigNeon} />
    </g>
  );
};

/** Lane labels (props layer, popped in by the act). */
export const LaneLabel: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly c: string; readonly o: number }> = ({ x, y, t, c, o }) =>
  o > 0.01 ? (
    <L kind="props">
      <g opacity={o}>
        <T x={x} y={y} t={t} size={32} c={c} />
      </g>
    </L>
  ) : null;

/** The red/white barrier arm across the highway; `down` 0 (up, hidden above) → 1 (across the lane). */
export const Barrier: React.FC<{ readonly down: number }> = ({ down }) => {
  if (down <= 0.01) return null;
  const y1 = SIG.hwY + 56;
  const len = 150;
  const y0 = y1 - len * Math.min(1, down);
  return (
    <L kind="props">
      <g {...O} strokeWidth={2.4}>
        <rect x={SIG.barX - 12} y={y0} width={24} height={y1 - y0} rx={6} fill="#ffffff" />
        {Array.from({ length: 5 }, (_, i) => {
          const sy = y0 + i * 30 + 4;
          return sy + 16 < y1 ? <rect key={i} x={SIG.barX - 12} y={sy} width={24} height={16} fill={INKC.red} strokeWidth={0} /> : null;
        })}
      </g>
    </L>
  );
};

/** A signal pill riding a lane: coloured capsule with the word in white. Centre (x, y). */
export const SignalPill: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly c: string; readonly s?: number; readonly grey?: number }> = ({ x, y, t, c, s = 1, grey = 0 }) => {
  if (s <= 0.01) return null;
  const w = t.length * 26 + 44;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - 0.55 * grey}>
        <rect x={-w / 2} y={-30} width={w} height={60} rx={30} fill={grey > 0.5 ? "#9aa3b5" : c} {...O} strokeWidth={2.6} />
        <T x={0} y={14} t={t} size={38} c="#ffffff" />
      </g>
    </L>
  );
};

// ================================================================== HALL (3000 wide)
export const HALL = {
  w: 3000,
  frame: { x: 420, y: 330, w: 600, h: 338 }, // the wall frame we pull back into (centre + size)
  ethanX: 1500, // right of the score column, so his walk to the door never passes in front of the board
  shelf: { x: 1060, y: 650 }, // trophy under the score board
  board: { x: 1060, y: 300, w: 420, h: 300 }, // YOUR SCORE (centre + size)
  door: { x: 2150, top: 330, w: 300 },
} as const;
const hallNeon = [
  rectProp("hall-frame", HALL.frame.x - HALL.frame.w / 2 - 26, HALL.frame.y - HALL.frame.h / 2 - 26, HALL.frame.w + 52, HALL.frame.h + 52, 22, NEO.pink),
  rectProp("hall-board", HALL.board.x - HALL.board.w / 2 - 22, HALL.board.y - HALL.board.h / 2 - 22, HALL.board.w + 44, HALL.board.h + 44, 24, NEO.gold),
  rectProp("hall-door", HALL.door.x - HALL.door.w / 2 - 34, HALL.door.top - 34, HALL.door.w + 68, FEET - HALL.door.top + 10, 18, NEO.cyan),
];
const MIX4 = [
  { w: "BLUE", c: INKC.red },
  { w: "GREEN", c: INKC.yellow },
  { w: "RED", c: INKC.blue },
  { w: "YELLOW", c: INKC.green },
] as const;
/** The hall. Defaults = Part 2 (TEST 2 door, the four mismatched words in the frame); Part 4 passes TEST 3 + its own frame art. */
export const HallBack: React.FC<{ readonly door?: { readonly label: string; readonly color: string }; readonly frameArt?: React.ReactNode }> = ({ door = { label: "TEST 2", color: "#7c5cd6" }, frameArt }) => {
  const F = HALL.frame;
  const B = HALL.board;
  const D = HALL.door;
  return (
    <g>
      <L kind="bg">
        <rect x={-100} y={-100} width={HALL.w + 200} height={FEET + 100} fill="#ffe3ea" />
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d={`M ${i * 200} 0 L ${i * 200} ${FEET}`} stroke="#ffd2dd" strokeWidth={4} />
        ))}
        <rect x={-100} y={FEET} width={HALL.w + 200} height={300} fill="#cfe6a8" />
        <path d={`M -100 ${FEET} L ${HALL.w + 100} ${FEET}`} stroke={INK} strokeWidth={2.4} />
        <rect x={-100} y={FEET - 24} width={HALL.w + 200} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
      </L>
      <L kind="props">
        {/* wall frame with the four mismatched words */}
        <g {...O} strokeWidth={2.8}>
          <rect x={F.x - F.w / 2 - 14} y={F.y - F.h / 2 - 14} width={F.w + 28} height={F.h + 28} rx={14} fill="#c98b5c" />
          <rect x={F.x - F.w / 2} y={F.y - F.h / 2} width={F.w} height={F.h} rx={6} fill="#ffffff" />
        </g>
        {frameArt ??
          MIX4.map((m, i) => (
            <T key={m.w} x={F.x + (i % 2 ? 140 : -140)} y={F.y - 40 + Math.floor(i / 2) * 110} t={m.w} size={62} c={m.c} />
          ))}
        {/* trophy shelf */}
        <g {...O} strokeWidth={2.4}>
          <rect x={HALL.shelf.x - 110} y={HALL.shelf.y} width={220} height={20} rx={6} fill="#c98b5c" />
          <path d={`M ${HALL.shelf.x - 80} ${HALL.shelf.y + 20} l 24 34 M ${HALL.shelf.x + 80} ${HALL.shelf.y + 20} l -24 34`} strokeWidth={7} stroke="#9a6440" />
        </g>
        {/* score board */}
        <g {...O} strokeWidth={2.6}>
          <rect x={B.x - B.w / 2} y={B.y - B.h / 2} width={B.w} height={B.h} rx={20} fill="#1f3a5f" />
          <rect x={B.x - B.w / 2} y={B.y - B.h / 2} width={B.w} height={72} rx={20} fill="#ffd23f" />
        </g>
        <T x={B.x} y={B.y - B.h / 2 + 50} t="YOUR SCORE" size={38} c={PAL.navy} />
        {/* TEST 2 door */}
        <g {...O} strokeWidth={2.6}>
          <rect x={D.x - D.w / 2 - 18} y={D.top - 18} width={D.w + 36} height={FEET - D.top + 18} rx={10} fill="#f8f3e6" />
          <rect x={D.x - D.w / 2} y={D.top} width={D.w} height={FEET - D.top} rx={6} fill={door.color} />
          <rect x={D.x - 110} y={D.top + 40} width={220} height={84} rx={12} fill="#ffffff" />
          <circle cx={D.x - D.w / 2 + 40} cy={D.top + 320} r={14} fill={PAL.mustard} />
        </g>
        <T x={D.x} y={D.top + 98} t={door.label} size={44} c={PAL.navy} />
      </L>
      <NeonGroup props={hallNeon} />
    </g>
  );
};
/** Gateways, world rects. */
export const HALL_FRAME = { x: HALL.frame.x - HALL.frame.w / 2, y: HALL.frame.y - HALL.frame.h / 2, w: HALL.frame.w, h: HALL.frame.h } as const;
export const HALL_DOOR = { x: HALL.door.x - HALL.door.w / 2, y: HALL.door.top, w: HALL.door.w, h: FEET - HALL.door.top } as const;

/** A crack across the trophy cup (drawn over Trophy at the same x, y, s). */
export const TrophyCrack: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly p: number }> = ({ x, y, s = 1, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -6 -150 L 4 -132 L -8 -116 L 6 -100 L -2 -84 L 8 -70" fill="none" stroke={INK} strokeWidth={4 / s} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${120 * Math.min(1, p)} 200`} />
    </g>
  ) : null;

// ================================================================== LECTURE 1966
export const LEC = {
  frame: { x: 1300, y: 300, w: 640, h: 360 }, // Flow s9 (centre + size)
  chalk: { x: 1300, y: 700, w: 760, h: 180 }, // chalkboard (centre + size)
  wasonX: 380,
} as const;
const lecNeon = [
  rectProp("lec-frame", LEC.frame.x - LEC.frame.w / 2 - 26, LEC.frame.y - LEC.frame.h / 2 - 26, LEC.frame.w + 52, LEC.frame.h + 52, 22, NEO.cyan),
  rectProp("lec-chalk", LEC.chalk.x - LEC.chalk.w / 2 - 30, LEC.chalk.y - LEC.chalk.h / 2 - 30, LEC.chalk.w + 60, LEC.chalk.h + 60, 22, NEO.green),
];
export const LectureBack: React.FC = () => {
  const C = LEC.chalk;
  return (
    <g>
      <L kind="bg">
        <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#e3f2d6" />
        {Array.from({ length: 11 }, (_, i) => (
          <rect key={i} x={-100 + i * 200} y={-100} width={100} height={FEET + 100} fill="#d6ecc4" opacity={0.6} />
        ))}
        <rect x={-100} y={FEET} width={2120} height={300} fill="#d9b48a" />
        <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
        <rect x={-100} y={FEET - 24} width={2120} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
      </L>
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          <rect x={C.x - C.w / 2 - 16} y={C.y - C.h / 2 - 16} width={C.w + 32} height={C.h + 32} rx={10} fill="#a86b42" />
          <rect x={C.x - C.w / 2} y={C.y - C.h / 2} width={C.w} height={C.h} rx={4} fill="#2f5d50" />
        </g>
      </L>
      <NeonGroup props={lecNeon} />
    </g>
  );
};

/** A small student icon on the chalkboard (chalk-white; red ✗ / green ✓ state). Centre-bottom (x, y). */
export const StudentIcon: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly state: 0 | 1 | 2 }> = ({ x, y, s, state }) => {
  if (s <= 0.01) return null;
  const c = state === 1 ? "#ff6b6b" : state === 2 ? "#4ade80" : "#f5f5f0";
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={c} strokeWidth={6} strokeLinecap="round">
        <circle cx={0} cy={-96} r={17} fill={c} stroke="none" />
        <path d="M 0 -78 L 0 -34 M 0 -66 L -20 -46 M 0 -66 L 20 -46 M 0 -34 L -14 0 M 0 -34 L 14 0" />
      </g>
    </L>
  );
};
