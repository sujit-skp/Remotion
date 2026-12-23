// Story 17.3 · Part 1 sets (Claude, 2026-12-21). Bright worlds, 2–4 props each, own neon tubes.
//   STORE   2900-px world: a shelf, Ethan's cart, Flow s1 frame, the EXIT door off to the right (gateway, centred before the dive).
//   STAGE   a bright theatre stage: two frames (Flow s2 hypnotist left; the drawn villain → Flow s3 right), a heart on
//           puppet strings in the middle (round gateway).
//   STAIRS  3840-px world: eight big steps rising left → right (LEVEL 1 … 8), Flow s4 frame, the door on step 1 (gateway).
//   STAND   a supermarket tasting stand: Flow s5 → s6 frame at the top (gateway), the stand with sample cups.
//   LAB71   4100-px world, 1971: wood panels; Regan's station (Flow s7) → the rating room (two easels, Flow s8 frame).
import React from "react";
import { Glow, T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, circleProp, rectProp } from "./neon";

export const FEET = 905;

const Floor: React.FC<{ readonly w: number; readonly wall: string; readonly floor: string; readonly feet?: number }> = ({ w, wall, floor, feet = FEET }) => (
  <>
    <rect x={-100} y={-100} width={w + 200} height={feet + 100} fill={wall} />
    <rect x={-100} y={feet} width={w + 200} height={300} fill={floor} />
    <path d={`M -100 ${feet} L ${w + 100} ${feet}`} stroke={INK} strokeWidth={2.4} />
    <rect x={-100} y={feet - 24} width={w + 200} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
  </>
);

/** A door (centre x, top y, width) with a sign panel. */
const Door: React.FC<{ readonly x: number; readonly top: number; readonly w: number; readonly c: string; readonly label: string; readonly feet?: number; readonly labelSize?: number }> = ({ x, top, w, c, label, feet = FEET, labelSize = 40 }) => (
  <>
    <g {...O} strokeWidth={2.6}>
      <rect x={x - w / 2 - 18} y={top - 18} width={w + 36} height={feet - top + 18} rx={10} fill="#f8f3e6" />
      <rect x={x - w / 2} y={top} width={w} height={feet - top} rx={6} fill={c} />
      <rect x={x - w / 2 + 30} y={top + 36} width={w - 60} height={labelSize * 1.9} rx={12} fill="#ffffff" />
      <circle cx={x + w / 2 - 36} cy={top + (feet - top) * 0.58} r={13} fill={PAL.mustard} />
    </g>
    <T x={x} y={top + 36 + labelSize * 1.3} t={label} size={labelSize} c={PAL.navy} />
  </>
);

// ================================================================== STORE (2600 wide)
export const STORE = {
  w: 2900, // wide enough that the camera can CENTRE the EXIT door at zoom 1.25 before the dive
  shelf: { x: 250, top: 400, w: 320 },
  frame: { x: 1180, y: 300, w: 560, h: 315 }, // Flow s1 (centre + size)
  ethanX: 760,
  cartX: 520,
  hostX: 1640,
  door: { x: 2200, top: 340, w: 300 }, // fully off-screen (with its neon) in the opening view
} as const;
const storeNeon = [
  rectProp("store-frame", STORE.frame.x - STORE.frame.w / 2 - 26, STORE.frame.y - STORE.frame.h / 2 - 26, STORE.frame.w + 52, STORE.frame.h + 52, 22, NEO.cyan),
  rectProp("store-door", STORE.door.x - STORE.door.w / 2 - 34, STORE.door.top - 34, STORE.door.w + 68, FEET - STORE.door.top + 10, 18, NEO.pink),
];
const BOX_C = ["#ff6b6b", "#4fc3b0", "#ffb347", "#6aa8ff", "#c39bef", "#7ed957"] as const;
export const StoreBack: React.FC = () => (
  <g>
    <L kind="bg">
      <Floor w={STORE.w} wall="#fff1c9" floor="#9fd8c6" />
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={`M ${-100 + i * 220} ${FEET} L ${-160 + i * 220} 1180`} stroke="#7cc3ad" strokeWidth={3} />
      ))}
      <Glow x={1180} y={260} r={520} o={0.35} c="#fffbe0" />
    </L>
    <L kind="props">
      {/* shelf with plain coloured boxes (no brands, no words) */}
      <g {...O} strokeWidth={2.6}>
        <rect x={STORE.shelf.x - STORE.shelf.w / 2} y={STORE.shelf.top} width={STORE.shelf.w} height={FEET - STORE.shelf.top - 24} rx={8} fill="#c98b5c" />
        {[0, 1, 2].map((r) => (
          <rect key={r} x={STORE.shelf.x - STORE.shelf.w / 2 + 14} y={STORE.shelf.top + 20 + r * 150} width={STORE.shelf.w - 28} height={130} rx={4} fill="#f6e3c8" />
        ))}
        {[0, 1, 2].flatMap((r) =>
          [0, 1].map((k) => (
            <rect key={`${r}-${k}`} x={STORE.shelf.x - 130 + k * 140} y={STORE.shelf.top + 54 + r * 150} width={110} height={96} rx={8} fill={BOX_C[(r * 2 + k) % BOX_C.length]} />
          )),
        )}
      </g>
      <Door x={STORE.door.x} top={STORE.door.top} w={STORE.door.w} c="#5b8def" label="EXIT" />
    </L>
    <NeonGroup props={storeNeon} />
  </g>
);
/** The EXIT door panel (gateway), world rect. */
export const STORE_DOOR = { x: STORE.door.x - STORE.door.w / 2, y: STORE.door.top, w: STORE.door.w, h: FEET - STORE.door.top } as const;

/** A shopping cart (centre x of the basket; wheels on FEET). `box` 0–1 drops a product box into the basket. */
export const Cart: React.FC<{ readonly x: number; readonly box: number }> = ({ x, box }) => (
  <L kind="props">
    {box > 0.01 && (
      <g transform={`translate(0 ${(1 - Math.min(1, box)) * -260})`} opacity={Math.min(1, box * 2)}>
        <g {...O} strokeWidth={2.6}>
          <rect x={x - 70} y={FEET - 300} width={120} height={110} rx={10} fill="#ff6b6b" />
          <rect x={x - 70} y={FEET - 300} width={120} height={30} rx={10} fill="#ffd23f" />
        </g>
      </g>
    )}
    <g {...O} strokeWidth={2.8}>
      <path d={`M ${x - 120} ${FEET - 230} L ${x + 120} ${FEET - 230} L ${x + 100} ${FEET - 110} L ${x - 96} ${FEET - 110} Z`} fill="#dfe8f5" fillOpacity={0.9} />
      {[-60, 0, 60].map((d) => (
        <path key={d} d={`M ${x + d} ${FEET - 228} L ${x + d * 0.85} ${FEET - 112}`} strokeWidth={2} />
      ))}
      <path d={`M ${x + 120} ${FEET - 230} L ${x + 168} ${FEET - 300} L ${x + 196} ${FEET - 300}`} fill="none" strokeWidth={6} stroke="#4a4e69" />
      <path d={`M ${x - 96} ${FEET - 110} L ${x - 96} ${FEET - 60} L ${x + 100} ${FEET - 60}`} fill="none" strokeWidth={5} stroke="#4a4e69" />
      <circle cx={x - 70} cy={FEET - 40} r={16} fill="#4a4e69" />
      <circle cx={x + 76} cy={FEET - 40} r={16} fill="#4a4e69" />
    </g>
  </L>
);

// ================================================================== STAGE (1920)
export const STAGE = {
  frameL: { x: 620, y: 380, w: 760, h: 428 }, // Flow s2 hypnotist (+ clip)
  frameR: { x: 1400, y: 300, w: 600, h: 338 }, // drawn villain → Flow s3
  heart: { x: 1050, y: 770, r: 72 },
  hostX: 1500,
} as const;
const stageNeon = [
  rectProp("stage-frameL", STAGE.frameL.x - STAGE.frameL.w / 2 - 26, STAGE.frameL.y - STAGE.frameL.h / 2 - 26, STAGE.frameL.w + 52, STAGE.frameL.h + 52, 22, NEO.gold),
  rectProp("stage-frameR", STAGE.frameR.x - STAGE.frameR.w / 2 - 26, STAGE.frameR.y - STAGE.frameR.h / 2 - 26, STAGE.frameR.w + 52, STAGE.frameR.h + 52, 22, NEO.cyan),
  circleProp("stage-heart", STAGE.heart.x, STAGE.heart.y + 4, STAGE.heart.r + 40, NEO.pink),
];
export const StageBack: React.FC = () => (
  <g>
    <L kind="bg">
      <Floor w={1920} wall="#ffe3ec" floor="#e8a368" />
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M ${-100 + i * 230} ${FEET} L ${-140 + i * 230} 1180`} stroke="#c98552" strokeWidth={3} />
      ))}
      <path d={`M 860 -20 L 1240 -20 L 1440 ${FEET} L 660 ${FEET} Z`} fill="#fff7c2" opacity={0.45} />
    </L>
    <L kind="props">
      {/* curtains (left and right) + a valance */}
      <g {...O} strokeWidth={2.6}>
        <path d={`M -100 -40 L 150 -40 Q 120 300 170 ${FEET} L -100 ${FEET} Z`} fill="#e0414f" />
        <path d={`M 2020 -40 L 1770 -40 Q 1800 300 1750 ${FEET} L 2020 ${FEET} Z`} fill="#e0414f" />
        <path d={`M 40 0 Q 60 400 90 ${FEET} M 1880 0 Q 1860 400 1830 ${FEET}`} fill="none" stroke="#b62e3b" strokeWidth={4} />
        <path d="M -100 -40 L 2020 -40 L 2020 40 Q 1440 90 960 50 Q 480 90 -100 40 Z" fill="#c9303e" />
      </g>
    </L>
    <NeonGroup props={stageNeon} />
  </g>
);

/** The drawn "movie villain" (top hat + twirled moustache) shown in the right frame before Flow s3 takes it. */
export const VillainArt: React.FC = () => {
  const { x, y } = STAGE.frameR;
  return (
    <g>
      <rect x={x - 320} y={y - 190} width={640} height={380} fill="#3d2a4f" />
      <g {...O} strokeWidth={3}>
        <circle cx={x} cy={y + 40} r={96} fill="#ffe3c8" />
        <rect x={x - 74} y={y - 160} width={148} height={130} rx={8} fill="#1f1a1c" />
        <rect x={x - 120} y={y - 40} width={240} height={26} rx={10} fill="#1f1a1c" />
        <rect x={x - 74} y={y - 72} width={148} height={20} fill="#c9303e" />
        <path d={`M ${x - 8} ${y + 70} q -50 -26 -90 8 q -14 22 8 26 M ${x + 8} ${y + 70} q 50 -26 90 8 q 14 22 -8 26`} fill="none" strokeWidth={9} stroke="#1f1a1c" />
        <path d={`M ${x - 50} ${y + 10} l 30 12 M ${x + 50} ${y + 10} l -30 12`} strokeWidth={6} />
        <circle cx={x - 34} cy={y + 34} r={7} fill={INK} />
        <circle cx={x + 34} cy={y + 34} r={7} fill={INK} />
      </g>
    </g>
  );
};

/** A heart hanging on three puppet strings (centre x, y). `pull` 0–1 tugs it. */
export const PuppetHeart: React.FC<{ readonly p: number; readonly strings: number; readonly pull: number }> = ({ p, strings, pull }) => {
  if (p <= 0.01) return null;
  const { x, r } = STAGE.heart;
  const y = STAGE.heart.y - 14 * pull;
  return (
    <L kind="props">
      {strings > 0.01 &&
        [-40, 0, 40].map((d, i) => (
          <path key={d} d={`M ${x + d * 0.6} 40 L ${x + d} ${y - r * 0.55 + (i === 1 ? -6 : 0)}`} stroke="#4a4e69" strokeWidth={3} strokeDasharray={`${900 * strings} 900`} />
        ))}
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} {...O} strokeWidth={3}>
        <path d={`M 0 ${r * 0.9} C ${-r * 1.6} ${-r * 0.1} ${-r * 0.7} ${-r * 1.15} 0 ${-r * 0.42} C ${r * 0.7} ${-r * 1.15} ${r * 1.6} ${-r * 0.1} 0 ${r * 0.9} Z`} fill="#ff5d7a" />
        <path d={`M ${-r * 0.55} ${-r * 0.4} q 10 -14 26 -12`} fill="none" stroke="#ffffff" strokeWidth={6} />
      </g>
    </L>
  );
};

// ================================================================== STAIRS (3840 wide) — eight levels
export const STAIRS = {
  w: 3840,
  x0: 260,
  stepW: 420,
  top0: 800,
  rise: 70,
  frame: { x: 1060, y: 290, w: 600, h: 338 }, // Flow s4 (clear of the step-1 door's neon)
  door: { x: 590, top: 380, w: 170 }, // on step 1 (gateway into Level 1)
  ethanX: 320, // his hand stays clear of the door's neon
  hostX: 1700, // on step 4
  trapX: 890, // on step 2
} as const;
export const stepTop = (i: number) => STAIRS.top0 - i * STAIRS.rise;
export const stepX = (i: number) => STAIRS.x0 + i * STAIRS.stepW;
/** step colours: warm yellow (everyday) → deep violet (psychological warfare), all bright */
export const STEP_C = ["#ffe27a", "#ffc46b", "#ffa26b", "#ff8c8c", "#f07bb4", "#c68ae6", "#9d8cf2", "#7186f0"] as const;
const stairsNeon = [
  rectProp("stairs-frame", STAIRS.frame.x - STAIRS.frame.w / 2 - 26, STAIRS.frame.y - STAIRS.frame.h / 2 - 26, STAIRS.frame.w + 52, STAIRS.frame.h + 52, 22, NEO.purple),
  rectProp("stairs-door", STAIRS.door.x - STAIRS.door.w / 2 - 30, STAIRS.door.top - 30, STAIRS.door.w + 60, stepTop(0) - STAIRS.door.top + 8, 16, NEO.green),
  rectProp("stairs-top", stepX(7) - 10, stepTop(7) - 20, STAIRS.stepW + 20, FEET - stepTop(7) + 10, 14, NEO.gold),
];
export const StairsBack: React.FC<{ readonly nums: (i: number) => number }> = ({ nums }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={STAIRS.w + 200} height={1300} fill="#dff1ff" />
      <rect x={1900} y={-100} width={STAIRS.w - 1800} height={1300} fill="#e8e3ff" />
      <Glow x={stepX(7) + 210} y={160} r={520} o={0.35} c="#f3e8ff" />
      <rect x={-100} y={FEET} width={STAIRS.w + 200} height={300} fill="#b8d98f" />
      <path d={`M -100 ${FEET} L ${STAIRS.w + 100} ${FEET}`} stroke={INK} strokeWidth={2.4} />
    </L>
    <L kind="props">
      {STEP_C.map((c, i) => (
        <g key={i} {...O} strokeWidth={2.6}>
          <rect x={stepX(i)} y={stepTop(i)} width={STAIRS.stepW} height={FEET - stepTop(i)} fill={c} />
          <rect x={stepX(i)} y={stepTop(i)} width={STAIRS.stepW} height={18} fill="#ffffff" opacity={0.55} />
        </g>
      ))}
      {STEP_C.map((_, i) => {
        const k = nums(i);
        return k > 0.01 ? (
          <g key={`n${i}`} opacity={Math.min(1, k)} transform={`translate(${stepX(i) + 210} ${stepTop(i) + 80}) scale(${Math.min(1.1, k)})`}>
            <T x={0} y={0} t={String(i + 1)} size={66} c={i < 4 ? PAL.navy : "#ffffff"} />
          </g>
        ) : null;
      })}
      <Door x={STAIRS.door.x} top={STAIRS.door.top} w={STAIRS.door.w} c="#ef6f6c" label="1" feet={stepTop(0)} labelSize={44} />
    </L>
    <NeonGroup props={stairsNeon} />
  </g>
);
/** The step-1 door panel (gateway into Level 1), world rect. */
export const STAIRS_DOOR = { x: STAIRS.door.x - STAIRS.door.w / 2, y: STAIRS.door.top, w: STAIRS.door.w, h: stepTop(0) - STAIRS.door.top } as const;

/** A classic box trap (a crate propped on a stick, bait under it). Bottom centre (x, y). */
export const BoxTrap: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p > 0.01 ? (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)} {...O} strokeWidth={2.6}>
        <path d="M -40 0 L -20 -78" strokeWidth={7} stroke="#8a5434" />
        <g transform="rotate(-16 70 -10)">
          <rect x={-60} y={-160} width={170} height={130} rx={8} fill="#c98b5c" />
          <path d="M -60 -116 L 110 -116 M -60 -74 L 110 -74 M -2 -160 L -2 -30 M 52 -160 L 52 -30" fill="none" strokeWidth={3} />
        </g>
        <circle cx={40} cy={-14} r={16} fill="#ffd23f" />
        <path d="M 30 -26 l 8 -14 l 8 14" fill="#7ed957" strokeWidth={2} />
      </g>
    </L>
  ) : null;

/** A shield with a tick (the counter-move). Centre (x, y). */
export const Shield: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly s?: number }> = ({ x, y, p, s = 1 }) =>
  p > 0.01 ? (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p) * s})`} opacity={Math.min(1, p * 1.5)} {...O} strokeWidth={3}>
        <path d="M 0 -62 L 52 -42 Q 54 22 0 64 Q -54 22 -52 -42 Z" fill="#4fc3b0" />
        <path d="M -22 0 L -6 18 L 26 -20" fill="none" stroke="#ffffff" strokeWidth={9} />
      </g>
    </L>
  ) : null;

/** A small closed book (published research). Bottom centre (x, y). */
export const Book: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly c: string }> = ({ x, y, p, c }) =>
  p > 0.01 ? (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.1, p)})`} opacity={Math.min(1, p * 1.5)} {...O} strokeWidth={2.4}>
        <rect x={-34} y={-62} width={68} height={62} rx={5} fill={c} />
        <rect x={-34} y={-62} width={12} height={62} rx={3} fill="#ffffff" opacity={0.6} />
        <path d="M -12 -44 L 22 -44 M -12 -32 L 18 -32" stroke="#ffffff" strokeWidth={4} />
      </g>
    </L>
  ) : null;

// ================================================================== STAND (tasting stand, 1920)
export const STAND = {
  frame: { x: 1030, y: 235, w: 480, h: 270 }, // Flow s5 → s6 (gateway); its neon ≥ 60 px under the top edge
  table: { x: 1050, top: 640, w: 440 },
  ethanX: 560,
  promoX: 1470,
  hostX: 1800,
} as const;
const standNeon = [
  rectProp("stand-frame", STAND.frame.x - STAND.frame.w / 2 - 24, STAND.frame.y - STAND.frame.h / 2 - 24, STAND.frame.w + 48, STAND.frame.h + 48, 20, NEO.orange),
  rectProp("stand-table", STAND.table.x - STAND.table.w / 2 - 20, STAND.table.top - 20, STAND.table.w + 40, FEET - STAND.table.top - 4, 16, NEO.blue),
];
export const StandBack: React.FC = () => (
  <g>
    <L kind="bg">
      <Floor w={1920} wall="#c9f3ef" floor="#ffd9a8" />
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M ${-100 + i * 230} ${FEET} L ${-150 + i * 230} 1180`} stroke="#f0bd85" strokeWidth={3} />
      ))}
      <Glow x={STAND.frame.x} y={STAND.frame.y} r={460} o={0.3} c="#ffffff" />
    </L>
    <NeonGroup props={standNeon} />
  </g>
);
/** The tasting table with a tray of sample cups (drawn in front of the cast). `taken` hides one cup (Ethan has it). */
export const StandTable: React.FC<{ readonly taken: boolean }> = ({ taken }) => {
  const { x, top, w } = STAND.table;
  return (
    <L kind="props">
      <g {...O} strokeWidth={2.6}>
        <rect x={x - w / 2} y={top} width={w} height={26} rx={8} fill="#ffffff" />
        <rect x={x - w / 2 + 14} y={top + 26} width={w - 28} height={FEET - top - 50} fill="#ff8fa3" />
        <path d={`M ${x - w / 2 + 14} ${top + 70} L ${x + w / 2 - 14} ${top + 70}`} stroke="#ffffff" strokeWidth={10} />
        <rect x={x - 150} y={top - 12} width={300} height={14} rx={6} fill="#c0c7d4" />
      </g>
      {[-110, -55, 0, 55, 110].map((d, i) => (taken && i === 0 ? null : <SampleCup key={d} x={x + d} y={top - 12} />))}
    </L>
  );
};
/** A small paper sample cup, bottom centre (x, y). */
export const SampleCup: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <path d="M -15 -34 L 15 -34 L 11 0 L -11 0 Z" fill="#ffffff" />
    <path d="M -14 -26 L 14 -26" stroke="#e0414f" strokeWidth={4 / s} />
    <ellipse cx={0} cy={-34} rx={15} ry={4} fill="#9b5b34" />
  </g>
);
/** The "much bigger" product box with a $$$ tag, on the table (pops by `p`). */
export const BigProduct: React.FC<{ readonly p: number }> = ({ p }) => {
  if (p <= 0.01) return null;
  const { x, top } = STAND.table;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${top - 14}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)} {...O} strokeWidth={2.8}>
        <rect x={-120} y={-150} width={240} height={150} rx={12} fill="#6aa8ff" />
        <rect x={-120} y={-150} width={240} height={40} rx={12} fill="#ffd23f" />
        <path d="M 0 -140 L 0 0" stroke="#ffd23f" strokeWidth={20} strokeLinecap="butt" />
        <g transform="translate(120 -112) rotate(14)">
          <path d="M 0 0 L 30 -22 L 128 -22 L 128 22 L 30 22 Z" fill="#ffffff" />
          <circle cx={26} cy={0} r={6} fill={INK} />
        </g>
      </g>
      <g opacity={Math.min(1, p * 1.5)}>
        <T x={x + 120 + 82} y={top - 14 - 112 + 34} t="$$$" size={36} c={PAL.coral} />
      </g>
    </L>
  );
};

// ================================================================== LAB 1971 (3700 wide)
export const LAB71 = {
  w: 4100, // Part 2: wide enough to centre frame B before the dive (Part 1 framing unchanged)
  frameA: { x: 1150, y: 330, w: 680, h: 383 }, // Flow s7
  reganX: 380,
  hostX: 1720,
  subjX: 2060, // his arm stays off the right edge of the opening view (no sliver)
  easelA: 2330,
  easelB: 2620,
  joeX: 2900,
  frameB: { x: 3330, y: 330, w: 520, h: 292 }, // Flow s8 (+ clip)
} as const;
const lab71Neon = [
  rectProp("lab71-frameA", LAB71.frameA.x - LAB71.frameA.w / 2 - 26, LAB71.frameA.y - LAB71.frameA.h / 2 - 26, LAB71.frameA.w + 52, LAB71.frameA.h + 52, 22, NEO.orange),
  rectProp("lab71-easelB", LAB71.easelB - 122, 418, 244, 184, 12, NEO.pink),
];
export const Lab71Back: React.FC = () => (
  <g>
    <L kind="bg">
      <Floor w={LAB71.w} wall="#ffe0b8" floor="#c98b5c" />
      {Array.from({ length: 25 }, (_, i) => (
        <rect key={i} x={-100 + i * 180} y={-100} width={80} height={FEET + 76} fill="#ffd29a" opacity={0.7} />
      ))}
      <rect x={-100} y={560} width={LAB71.w + 200} height={20} fill="#e8a35f" />
    </L>
    <L kind="props">
      <Easel x={LAB71.easelA} art={0} />
      <Easel x={LAB71.easelB} art={1} />
    </L>
    <NeonGroup props={lab71Neon} />
  </g>
);
/** A wooden easel with an abstract painting (art 0 / 1). Painting centre (x, 510). */
const Easel: React.FC<{ readonly x: number; readonly art: 0 | 1 }> = ({ x, art }) => (
  <g {...O} strokeWidth={2.6}>
    <path d={`M ${x - 70} ${FEET - 26} L ${x - 10} 430 M ${x + 70} ${FEET - 26} L ${x + 10} 430 M ${x} 430 L ${x + 30} ${FEET - 40}`} fill="none" stroke="#8a5434" strokeWidth={10} />
    <rect x={x - 110} y={600} width={220} height={16} rx={4} fill="#a86b42" />
    <rect x={x - 100} y={430} width={200} height={160} rx={4} fill="#fffaf0" />
    {art === 0 ? (
      <>
        <circle cx={x - 30} cy={490} r={38} fill="#ff6b6b" strokeWidth={2} />
        <rect x={x + 4} y={470} width={70} height={90} fill="#6aa8ff" strokeWidth={2} />
        <path d={`M ${x - 86} 570 Q ${x - 20} 520 ${x + 40} 572`} fill="none" stroke="#ffb347" strokeWidth={10} />
      </>
    ) : (
      <>
        <path d={`M ${x - 80} 560 L ${x - 20} 450 L ${x + 30} 560 Z`} fill="#7ed957" strokeWidth={2} />
        <circle cx={x + 50} cy={480} r={30} fill="#ffd23f" strokeWidth={2} />
        <path d={`M ${x - 90} 470 Q ${x} 440 ${x + 86} 520`} fill="none" stroke="#c39bef" strokeWidth={10} />
      </>
    )}
  </g>
);
/** An unlabelled glass cola bottle, origin = centre (for a Toon `hold`). */
export const ColaBottle: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <path d="M -6 -40 L 6 -40 L 7 -22 Q 14 -12 14 0 L 14 30 Q 14 38 6 38 L -6 38 Q -14 38 -14 30 L -14 0 Q -14 -12 -7 -22 Z" fill="#6b2f1e" />
    <rect x={-7} y={-46} width={14} height={8} rx={2} fill="#c0c7d4" />
    <path d="M -8 -6 L -8 26" stroke="#ffffff" strokeWidth={3 / s} opacity={0.5} />
  </g>
);
/** A paper price tag with a big price (centre x, y). */
export const PriceTag: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number }> = ({ x, y, t, p }) =>
  p > 0.01 ? (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) rotate(-8) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)}>
        <path d="M -80 -40 L 56 -40 L 90 0 L 56 40 L -80 40 Z" fill="#fff2a8" {...O} strokeWidth={3} />
        <circle cx={58} cy={0} r={7} fill="#ffffff" {...O} strokeWidth={2} />
        <T x={-14} y={18} t={t} size={50} c={PAL.coral} />
      </g>
    </L>
  ) : null;

/** A strip of plain red raffle tickets, origin = centre (for a Toon `hold`). No printing. */
export const Tickets: React.FC = () => (
  <g {...O} strokeWidth={2}>
    <rect x={-30} y={-16} width={60} height={32} rx={3} fill="#e0414f" transform="rotate(-8)" />
    <path d="M -10 -18 L -8 14 M 10 -20 L 12 12" stroke="#ffd9d2" strokeWidth={2} strokeDasharray="4 3" transform="rotate(-8)" />
  </g>
);
