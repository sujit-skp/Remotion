// Story 17.1 · Part 2 sets (Claude, 2026-12-20).
//   KITCHEN  right of the Jan 2 desk room (one 3400-wide HOME world): mint tiles, a tall fridge whose door swings open on a
//            mustard jar, Flow s6 in a wall frame (neon green), the fridge outline (neon cyan).
//   HEAD     inside Ethan's head: a pink "control room" — a dark alert bulb, a silent bell, an empty "next hit" tray.
//   LAB      McGill, 1954: cream walls, a bench, a wire cage with a lever + food bowl + water bottle and a grid floor,
//            the stimulator box, Flow s8 in a wall frame (neon gold), the cage (neon cyan).
import React from "react";
import { T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, circleProp, rectProp } from "./neon";
import { clamp01, lerp } from "./kit";
import { FEET } from "./sets1";

export const HOME_W = 3400;

// ================================================================== KITCHEN (x 1920 … 3400 of the HOME world)
export const KIT = {
  x0: 1990,
  fridge: { x: 2900, w: 300, h: 560 }, // centre x; stands on the floor
  frame: { x: 2240, y: 270, w: 440, h: 248 },
  ethanX: 2690,
} as const;
const FR = { x: KIT.fridge.x - KIT.fridge.w / 2, y: FEET - KIT.fridge.h, w: KIT.fridge.w, h: KIT.fridge.h };
const kitNeon = [
  rectProp("kit-fridge", FR.x - 14, FR.y - 14, FR.w + 28, FR.h + 14, 24, NEO.cyan),
  rectProp("kit-frame", KIT.frame.x - KIT.frame.w / 2 - 26, KIT.frame.y - KIT.frame.h / 2 - 26, KIT.frame.w + 52, KIT.frame.h + 52, 22, NEO.green),
];

/** The kitchen back wall + floor + fridge. `open` 0–1 swings the fridge door (hinge on the right). */
export const Kitchen: React.FC<{ readonly open: number }> = ({ open }) => {
  const k = clamp01(open);
  const doorW = lerp(FR.w, 60, k);
  return (
    <g>
      <L kind="bg">
        <rect x={1920} y={-100} width={HOME_W - 1920 + 200} height={FEET + 100} fill="#c9ecdf" />
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M ${KIT.x0 + i * 130} 520 L ${KIT.x0 + i * 130} ${FEET}`} stroke="#a9d8c6" strokeWidth={3} />
        ))}
        {[600, 700, 800].map((y) => (
          <path key={y} d={`M 1920 ${y} L ${HOME_W + 100} ${y}`} stroke="#a9d8c6" strokeWidth={3} />
        ))}
        <rect x={1920} y={FEET} width={HOME_W - 1920 + 200} height={300} fill="#c99a6e" />
        <path d={`M 1920 ${FEET} L ${HOME_W + 100} ${FEET}`} stroke={INK} strokeWidth={2.4} />
        {/* the doorway between the rooms */}
        <rect x={1900} y={260} width={60} height={FEET - 260} fill="#e9c98f" stroke={INK} strokeWidth={2.4} />
        {/* counter left of the fridge */}
        <g {...O} strokeWidth={2.4}>
          <rect x={2120} y={640} width={520} height={FEET - 640} fill="#f4f1ea" />
          <rect x={2100} y={620} width={560} height={28} rx={8} fill="#7fb3a3" />
          <rect x={2160} y={700} width={200} height={150} rx={8} fill="#ffffff" />
          <rect x={2400} y={700} width={200} height={150} rx={8} fill="#ffffff" />
        </g>
      </L>
      <L kind="props">
        <g {...O} strokeWidth={2.6}>
          {/* fridge body + inside */}
          <rect x={FR.x} y={FR.y} width={FR.w} height={FR.h} rx={22} fill="#f2f6fb" />
          <rect x={FR.x + 14} y={FR.y + 14} width={FR.w - 28} height={FR.h - 28} rx={14} fill={k > 0.02 ? "#fff9e0" : "#f2f6fb"} />
          {k > 0.02 && (
            <g>
              {[0.3, 0.55, 0.8].map((f) => (
                <path key={f} d={`M ${FR.x + 18} ${FR.y + FR.h * f} L ${FR.x + FR.w - 18} ${FR.y + FR.h * f}`} stroke="#b9c7d6" strokeWidth={4} />
              ))}
              {/* the mustard jar (no label text) */}
              <rect x={FR.x + 120} y={FR.y + FR.h * 0.55 - 92} width={64} height={86} rx={12} fill={PAL.mustard} />
              <rect x={FR.x + 116} y={FR.y + FR.h * 0.55 - 108} width={72} height={20} rx={6} fill="#d9534f" />
              <rect x={FR.x + 40} y={FR.y + FR.h * 0.3 - 60} width={70} height={54} rx={8} fill="#a8dadc" />
              <circle cx={FR.x + 220} cy={FR.y + FR.h * 0.8 - 30} r={26} fill="#f4a261" />
            </g>
          )}
          {/* the door, hinged on the right edge */}
          <rect x={FR.x + FR.w - doorW} y={FR.y} width={doorW} height={FR.h} rx={22} fill={k > 0.5 ? "#dfe7f1" : "#f2f6fb"} />
          {k < 0.5 && <rect x={FR.x + 26} y={FR.y + 120} width={16} height={160} rx={8} fill="#8d97a3" />}
          <path d={`M ${FR.x} ${FR.y + 190} L ${FR.x + FR.w} ${FR.y + 190}`} opacity={1 - k} />
        </g>
      </L>
      <NeonGroup props={kitNeon} />
    </g>
  );
};

/** The fridge light on Ethan's face while the door is open. */
export const FridgeGlow: React.FC<{ readonly open: number }> = ({ open }) =>
  open <= 0.02 ? null : <circle cx={FR.x + FR.w / 2} cy={FR.y + FR.h / 2} r={420} fill="#fff6c9" opacity={0.28 * clamp01(open)} />;

// ================================================================== HEAD (control room)
export const HEADROOM = {
  bulb: { x: 460, y: 300 },
  bell: { x: 960, y: 270 },
  tray: { x: 1460, y: 330 },
  floor: 900,
} as const;
const headNeon = [
  circleProp("head-bulb", HEADROOM.bulb.x, HEADROOM.bulb.y - 10, 120, NEO.gold),
  circleProp("head-bell", HEADROOM.bell.x, HEADROOM.bell.y, 130, NEO.purple),
  rectProp("head-tray", HEADROOM.tray.x - 150, HEADROOM.tray.y - 150, 300, 300, 30, NEO.cyan),
];
/** `lit` 0–1 per device: bulb flash, bell ring, tray full (all stay dark in Part 2). `q` 0–1 per device: its "?" mark. */
export const HeadRoom: React.FC<{ readonly q: readonly number[] }> = ({ q }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={1280} fill="#f9c5d5" />
      {/* soft folds of the brain wall */}
      {["M 80 160 Q 200 90 320 170", "M 1580 140 Q 1700 70 1820 150", "M 160 620 Q 300 560 420 640", "M 1500 650 Q 1640 590 1780 660", "M 700 90 Q 820 40 940 100"].map((d) => (
        <path key={d} d={d} fill="none" stroke="#e79ab3" strokeWidth={8} strokeLinecap="round" />
      ))}
      <rect x={-100} y={HEADROOM.floor} width={2120} height={300} fill="#eba6bd" />
      <path d={`M -100 ${HEADROOM.floor} L 2020 ${HEADROOM.floor}`} stroke={INK} strokeWidth={2.4} />
    </L>
    <L kind="props">
      <g {...O} strokeWidth={2.6}>
        {/* the alert bulb (dark) */}
        <circle cx={HEADROOM.bulb.x} cy={HEADROOM.bulb.y - 10} r={80} fill="#7d7f99" />
        <rect x={HEADROOM.bulb.x - 40} y={HEADROOM.bulb.y + 60} width={80} height={46} rx={8} fill="#4a4e69" />
        <path d={`M ${HEADROOM.bulb.x - 20} ${HEADROOM.bulb.y + 10} L ${HEADROOM.bulb.x} ${HEADROOM.bulb.y - 30} L ${HEADROOM.bulb.x + 20} ${HEADROOM.bulb.y + 10}`} fill="none" stroke="#b9bccf" strokeWidth={4} />
        {/* the bell (silent) */}
        <path d={`M ${HEADROOM.bell.x - 90} ${HEADROOM.bell.y + 70} Q ${HEADROOM.bell.x - 80} ${HEADROOM.bell.y - 90} ${HEADROOM.bell.x} ${HEADROOM.bell.y - 92} Q ${HEADROOM.bell.x + 80} ${HEADROOM.bell.y - 90} ${HEADROOM.bell.x + 90} ${HEADROOM.bell.y + 70} Z`} fill="#c8b25a" />
        <circle cx={HEADROOM.bell.x} cy={HEADROOM.bell.y + 86} r={20} fill="#8a7a3a" />
        {/* the "next hit" tray (empty) */}
        <rect x={HEADROOM.tray.x - 110} y={HEADROOM.tray.y - 110} width={220} height={220} rx={24} fill="#6c6f8f" />
        <rect x={HEADROOM.tray.x - 70} y={HEADROOM.tray.y + 20} width={140} height={60} rx={10} fill="#2d2f45" />
        <path d={`M ${HEADROOM.tray.x - 40} ${HEADROOM.tray.y - 60} L ${HEADROOM.tray.x + 40} ${HEADROOM.tray.y - 60}`} stroke="#b9bccf" strokeWidth={8} />
      </g>
      {[HEADROOM.bulb, HEADROOM.bell, HEADROOM.tray].map((d, i) =>
        (q[i] ?? 0) > 0.01 ? (
          <g key={i} opacity={clamp01((q[i] ?? 0) * 1.6)}>
            <circle cx={d.x + 120} cy={d.y - 120} r={42} fill="#ffffff" stroke={INK} strokeWidth={2.6} />
            <T x={d.x + 120} y={d.y - 100} t="?" size={60} c={PAL.coral} />
          </g>
        ) : null,
      )}
    </L>
    <NeonGroup props={headNeon} />
  </g>
);

// ================================================================== LAB (McGill, 1954)
export const LAB = {
  cage: { x: 300, y: 470, w: 780, h: 380 }, // top-left + size (stands on the bench top at y 850)
  bench: 850,
  lever: { x: 960, y: 760 },
  box: { x: 1210, y: 700 },
  frame: { x: 1210, y: 230, w: 440, h: 248 },
  sciX: [1360, 1640] as const,
} as const;
const labNeon = [
  rectProp("lab-cage", LAB.cage.x - 14, LAB.cage.y - 14, LAB.cage.w + 28, LAB.cage.h + 28, 18, NEO.cyan),
  rectProp("lab-frame", LAB.frame.x - LAB.frame.w / 2 - 26, LAB.frame.y - LAB.frame.h / 2 - 26, LAB.frame.w + 52, LAB.frame.h + 52, 22, NEO.gold),
];

export const LabBack: React.FC<{ readonly grid: number; readonly pressed: number; readonly dial: number }> = ({ grid, pressed, dial }) => {
  const C = LAB.cage;
  return (
    <g>
      <L kind="bg">
        <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#f3e6c4" />
        <rect x={-100} y={FEET} width={2120} height={300} fill="#b98c5e" />
        <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
        {/* lab bench */}
        <g {...O} strokeWidth={2.4}>
          <rect x={200} y={LAB.bench} width={1180} height={26} rx={6} fill="#6b8f71" />
          <rect x={230} y={LAB.bench + 26} width={24} height={FEET - LAB.bench - 26} fill="#4f6a54" />
          <rect x={1330} y={LAB.bench + 26} width={24} height={FEET - LAB.bench - 26} fill="#4f6a54" />
        </g>
        {/* a 1950s wall clock (no numbers) */}
        <g {...O} strokeWidth={2.4}>
          <circle cx={200} cy={200} r={70} fill="#fffaf0" />
          <path d="M 200 200 L 200 150 M 200 200 L 235 215" strokeWidth={5} />
        </g>
      </L>
      <L kind="props">
        <g {...O} strokeWidth={2.4}>
          {/* cage floor: a grid (electrified when `grid` > 0) */}
          <rect x={C.x} y={C.y + C.h - 30} width={C.w} height={30} fill={grid > 0.01 ? "#ffe08a" : "#c9ccd6"} />
          {Array.from({ length: 19 }, (_, i) => (
            <path key={i} d={`M ${C.x + 20 + i * 40} ${C.y + C.h - 30} L ${C.x + 20 + i * 40} ${C.y + C.h}`} strokeWidth={2} />
          ))}
          {/* food bowl + water bottle */}
          <path d={`M ${C.x + 60} ${C.y + C.h - 30} Q ${C.x + 60} ${C.y + C.h - 80} ${C.x + 130} ${C.y + C.h - 80} Q ${C.x + 200} ${C.y + C.h - 80} ${C.x + 200} ${C.y + C.h - 30} Z`} fill="#e07a5f" />
          <circle cx={C.x + 105} cy={C.y + C.h - 88} r={10} fill="#d9a066" />
          <circle cx={C.x + 140} cy={C.y + C.h - 92} r={10} fill="#d9a066" />
          <rect x={C.x + 250} y={C.y + 40} width={56} height={160} rx={20} fill="#cfefff" />
          <path d={`M ${C.x + 278} ${C.y + 200} L ${C.x + 278} ${C.y + 240}`} strokeWidth={5} />
          {/* the lever on the right wall */}
          <rect x={LAB.lever.x + 40} y={LAB.lever.y - 80} width={30} height={110} rx={6} fill="#8d97a3" />
          <g transform={`rotate(${lerp(-8, 18, clamp01(pressed))} ${LAB.lever.x + 55} ${LAB.lever.y - 20})`}>
            <rect x={LAB.lever.x - 50} y={LAB.lever.y - 30} width={110} height={18} rx={9} fill="#e63946" />
          </g>
        </g>
        {/* the mesh (drawn over the inside) */}
        <g fill="none" stroke="#7b8494" strokeWidth={2}>
          {Array.from({ length: 16 }, (_, i) => (
            <path key={`v${i}`} d={`M ${C.x + i * 52} ${C.y} L ${C.x + i * 52} ${C.y + C.h - 30}`} opacity={0.55} />
          ))}
          {Array.from({ length: 7 }, (_, i) => (
            <path key={`h${i}`} d={`M ${C.x} ${C.y + i * 52} L ${C.x + C.w} ${C.y + i * 52}`} opacity={0.55} />
          ))}
        </g>
        <rect x={C.x} y={C.y} width={C.w} height={C.h} fill="none" stroke={INK} strokeWidth={3} />
        {/* stimulator box with a dial + the wire to the cage top */}
        <g {...O} strokeWidth={2.4}>
          <rect x={LAB.box.x - 90} y={LAB.box.y - 30} width={180} height={150} rx={14} fill="#8a6f4e" />
          <circle cx={LAB.box.x - 30} cy={LAB.box.y + 40} r={30} fill="#f3e6c4" />
          <path d={`M ${LAB.box.x - 30} ${LAB.box.y + 40} L ${LAB.box.x - 30 + Math.cos(dial) * 24} ${LAB.box.y + 40 + Math.sin(dial) * 24}`} strokeWidth={4} />
          <circle cx={LAB.box.x + 45} cy={LAB.box.y + 10} r={12} fill={pressed > 0.5 ? "#ffd23f" : "#5b6070"} />
        </g>
      </L>
      <NeonGroup props={labNeon} />
    </g>
  );
};

/** A white lab rat facing right, feet on y; `rear` 0–1 lifts it onto its hind legs (to press the lever); `cap` = the tiny
 *  electrode cap + its wire to (wx, wy); `tired` droops it. */
export const Rat: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rear?: number; readonly wire?: { readonly x: number; readonly y: number } | null; readonly tired?: number; readonly facing?: 1 | -1; readonly bliss?: number }> = ({
  x,
  y,
  s = 1,
  rear = 0,
  wire,
  tired = 0,
  facing = 1,
  bliss = 0,
}) => {
  const tilt = lerp(0, -32, clamp01(rear)) + tired * 6;
  const headX = 92;
  const headY = -62;
  return (
    <g>
      <L kind="cast">
        <g transform={`translate(${x} ${y}) scale(${s * facing} ${s}) rotate(${tilt} -40 0)`} {...O} strokeWidth={2.4 / s}>
          <path d="M -86 -30 Q -150 -10 -190 -46" fill="none" stroke="#f4a0b5" strokeWidth={7 / s} />
          <ellipse cx={-20} cy={-44} rx={78} ry={46} fill="#ffffff" />
          <ellipse cx={headX - 20} cy={headY + 6} rx={46} ry={36} fill="#ffffff" />
          <path d={`M ${headX + 16} ${headY + 4} L ${headX + 42} ${headY + 16} L ${headX + 14} ${headY + 26} Z`} fill="#ffffff" />
          <circle cx={headX + 42} cy={headY + 16} r={6} fill="#f4a0b5" />
          <circle cx={headX - 36} cy={headY - 26} r={20} fill="#fbd3dc" />
          <circle cx={headX + 6} cy={headY - 2} r={4.5} fill={INK} stroke="none" opacity={tired > 0.6 || bliss > 0.5 ? 0 : 1} />
          {bliss > 0.5 && <path d={`M ${headX - 2} ${headY} Q ${headX + 6} ${headY - 10} ${headX + 14} ${headY}`} fill="none" strokeWidth={3 / s} />}
          {bliss > 0.5 && <path d={`M ${headX + 30} ${headY + 22} Q ${headX + 22} ${headY + 34} ${headX + 12} ${headY + 28}`} fill="none" strokeWidth={3 / s} />}
          {tired > 0.6 && <path d={`M ${headX} ${headY - 2} L ${headX + 12} ${headY - 2}`} strokeWidth={3 / s} />}
          <path d="M -60 -4 L -64 2 M 10 -6 L 14 2" strokeWidth={4 / s} />
          {wire !== undefined && wire !== null && <rect x={headX - 40} y={headY - 44} width={18} height={14} rx={4} fill="#8d97a3" />}
        </g>
      </L>
      {wire && (
        <L kind="props">
          <path d={`M ${x + (headX - 31) * s * facing} ${y + (headY - 44) * s} Q ${(x + wire.x) / 2} ${Math.min(y, wire.y) - 140} ${wire.x} ${wire.y}`} fill="none" stroke="#3d405b" strokeWidth={3} />
        </L>
      )}
    </g>
  );
};

/** An open textbook on the bench; `title` on the left page. */
export const Textbook: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly title: string; readonly strike?: number }> = ({ x, y, p, title, strike = 0 }) =>
  p <= 0.01 ? null : (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)}>
        <g {...O} strokeWidth={2.6}>
          <path d="M -300 0 L -290 -200 L 0 -186 L 0 0 Z" fill="#fffaf0" />
          <path d="M 300 0 L 290 -200 L 0 -186 L 0 0 Z" fill="#fffaf0" />
          <path d="M -310 6 L 310 6" stroke="#7a5236" strokeWidth={10} />
        </g>
        <T x={-148} y={-130} t={title} size={34} c={PAL.navy} />
        <path d="M -260 -84 L -40 -80 M -260 -54 L -40 -50 M 40 -150 L 260 -154 M 40 -120 L 260 -124 M 40 -90 L 260 -94" stroke="#b9c7d6" strokeWidth={4} />
        <g transform="translate(150 -40)" {...O} strokeWidth={2.4}>
          <ellipse cx={0} cy={0} rx={70} ry={42} fill="#f7b8cc" />
          <circle cx={-10} cy={-6} r={12} fill="#ffd23f" />
        </g>
        {strike > 0.01 && <path d={`M -280 -140 L ${-280 + 270 * clamp01(strike)} -112`} stroke="#d8342c" strokeWidth={8} strokeLinecap="round" />}
      </g>
    </L>
  );
