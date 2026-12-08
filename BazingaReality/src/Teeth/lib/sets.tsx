// Story 15 (Teeth) — the 10 wide sets (Story 03 way: wide worlds, 2600–7600 px × 1080, calm, 2–4 neon hero props each).
// Every set wraps its background in <L kind="bg"> (hidden in layout-QA renders) and renders `children` on top.
// Feet on y = FEET (905). Bright/mid-toned backgrounds so the host's black lines always read cleanly.
import React from "react";
import { PAL } from "../../core";
import { CAST_S } from "./cast";
import { NEO, NeonGroup, NeonProp, circleProp, pathProp, rectProp } from "./neon";
import { Divider, FEET, Floor, O, Wall, Window } from "./places";
import { L } from "./qa";
import { Txt } from "./ui";
import { useSid } from "./view";

export { FEET };
type Kids = { readonly children?: React.ReactNode };
const INK = PAL.ink;
const BG: React.FC<Kids> = ({ children }) => <L kind="bg">{children}</L>;

export const seatTop = (s: number) => FEET - 98 * s;

export const Glow: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly o?: number; readonly c?: string }> = ({ x, y, r, o = 0.5, c = "#fff1b8" }) => {
  const id = `glow${useSid()}`;
  return (
    <L kind="bg">
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={c} stopOpacity={o} />
          <stop offset="55%" stopColor={c} stopOpacity={o * 0.45} />
          <stop offset="100%" stopColor={c} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} stroke="none" />
    </L>
  );
};

// =================================================================== 1. NIGHT FLAT
/** World 4200: BEDROOM (0–1550: bed, nightstand + clock, lamp, window) · HALLWAY (1550–2600) · BATHROOM (2600–4200: sink, mirror, cup). */
export const FLAT_W = 4200;
export const FLAT = { bed: 640, lamp: 1180, clock: 1180, hall: 2075, sink: 3320, mirror: 3320, cup: 3680 } as const;
const FLAT_NEON: readonly NeonProp[] = [
  circleProp("clock", FLAT.clock, FEET - 285, 58, NEO.orange, 3.2),
  rectProp("mirror", FLAT.mirror - 226, 154, 452, 362, 16, NEO.cyan, 3.8),
  rectProp("cup", FLAT.cup - 48, FEET - 420, 96, 114, 10, NEO.pink, 3.2),
];
export const NightFlat: React.FC<Kids & { readonly lamp?: number; readonly clockText?: string }> = ({ children, lamp = 1, clockText = "11:30" }) => {
  const mt = seatTop(CAST_S);
  return (
    <g>
      <BG>
        <Wall x={-80} w={1630} c="#c4d0ed" />
        <Wall x={1550} w={1050} c="#dbd5ea" />
        <Wall x={2600} w={1680} c="#cfe6e3" />
        <Floor x={-80} w={FLAT_W + 160} c="#c9a47e" />
        <Divider x={1550} c="#efe4d2" />
        <Divider x={2600} c="#efe4d2" />
        {/* bedroom night window */}
        <Window x={260} y={160} w={260} h={280} sky="#44548c">
          <circle cx={440} cy={230} r={28} fill="#f8eab0" stroke="none" />
          <circle cx={452} cy={224} r={24} fill="#44548c" stroke="none" />
        </Window>
        <g {...O}>
          {/* bed */}
          <rect x={FLAT.bed - 340} y={FEET - 290} width={34} height={290} rx={8} fill="#8a5a3c" />
          <rect x={FLAT.bed - 310} y={mt + 4} width={640} height={FEET - mt - 40} rx={12} fill="#8a5a3c" />
          <rect x={FLAT.bed - 310} y={mt - 30} width={640} height={52} rx={18} fill="#eef1fb" />
          <rect x={FLAT.bed - 90} y={mt - 34} width={420} height={60} rx={20} fill="#6ea6a0" />
          <rect x={FLAT.bed - 290} y={mt - 70} width={150} height={46} rx={20} fill={PAL.paper} />
          <rect x={FLAT.bed - 300} y={FEET - 40} width={20} height={40} fill="#6b4a2e" />
          <rect x={FLAT.bed + 300} y={FEET - 40} width={20} height={40} fill="#6b4a2e" />
          {/* nightstand + clock + small lamp */}
          <rect x={FLAT.clock - 86} y={FEET - 230} width={172} height={230} rx={8} fill={PAL.wood} />
          <circle cx={FLAT.clock} cy={FEET - 285} r={46} fill={PAL.coral} />
          <circle cx={FLAT.clock} cy={FEET - 285} r={36} fill={PAL.paper} />
          <Txt x={FLAT.clock} y={FEET - 275} t={clockText} size={22} color={PAL.navy} />
          {/* hallway doorway */}
          <rect x={FLAT.hall - 150} y={FEET - 560} width={300} height={560} rx={10} fill="#efe4d2" />
          <rect x={FLAT.hall - 126} y={FEET - 536} width={252} height={536} rx={6} fill="#b8cbd4" />
          {/* bathroom vanity + sink + mirror + cup */}
          <rect x={FLAT.sink - 320} y={FEET - 310} width={860} height={310} rx={10} fill="#f2efe8" />
          <rect x={FLAT.sink - 340} y={FEET - 332} width={900} height={30} rx={8} fill="#ffffff" />
          <path d={`M ${FLAT.sink - 140} ${FEET - 332} Q ${FLAT.sink} ${FEET - 300} ${FLAT.sink + 140} ${FEET - 332} Z`} fill="#d7eef0" />
          <path d={`M ${FLAT.sink} ${FEET - 332} L ${FLAT.sink} ${FEET - 392} Q ${FLAT.sink} ${FEET - 418} ${FLAT.sink - 32} ${FEET - 410}`} fill="none" stroke="#9aa3ad" strokeWidth={12} />
          <rect x={FLAT.mirror - 210} y={170} width={420} height={330} rx={14} fill="#9fb3c8" />
          <rect x={FLAT.mirror - 196} y={184} width={392} height={302} rx={10} fill="#dff2fa" />
          <path d={`M ${FLAT.mirror - 140} 220 L ${FLAT.mirror - 60} 300 M ${FLAT.mirror - 90} 220 L ${FLAT.mirror + 10} 320`} stroke="#ffffff" strokeWidth={10} opacity={0.65} />
          {/* toothbrush cup */}
          <rect x={FLAT.cup - 32} y={FEET - 406} width={64} height={74} rx={8} fill={PAL.sky} />
        </g>
        {lamp > 0.01 && <Glow x={FLAT.mirror} y={320} r={340} o={0.45 * lamp} c="#e6f9ff" />}
        <NeonGroup props={FLAT_NEON} />
      </BG>
      {children}
    </g>
  );
};

// =================================================================== 2. MOUTH WORLD
/** World 5600: giant cutaway inside the mouth: realistic tooth shapes (2 incisors + molars with cusps), cutaway roots (dentin, pulp, nerves), gum hills with sulcus trenches, jawbone line, and tongue plain at back. */
export const MOUTH_W = 5600;
export const MOUTH = { tooth1: 700, front: 1100, tooth2: 1550, trench: 2250, molar: 2950, molar4: 3550, tongue: 4450 } as const;
const MOUTH_NEON: readonly NeonProp[] = [
  rectProp("incisor", MOUTH.front - 116, 236, 232, 384, 34, NEO.orange, 3.6),
  rectProp("molar", MOUTH.molar - 190, 226, 380, 396, 48, NEO.cyan, 3.8),
  pathProp("tongue", `M 3750 740 Q 4450 560 5250 740`, [3750, 580, 5250, 740], 1600, NEO.pink, 3.8),
];
export interface MouthWorldProps extends Kids {
  readonly pellicle?: number;
  readonly biofilm?: number;
  readonly acid?: number;
  readonly tartar?: number;
  readonly inflame?: number;
  readonly pocket?: number;
  readonly bone?: number;
  readonly now?: number;
}
const mixHex = (a: string, b: string, k: number) => {
  const c = Math.min(1, Math.max(0, k));
  const p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16);
  const h = (n: number) => Math.round(n).toString(16).padStart(2, "0");
  return `#${h(p(a, 1) + (p(b, 1) - p(a, 1)) * c)}${h(p(a, 3) + (p(b, 3) - p(a, 3)) * c)}${h(p(a, 5) + (p(b, 5) - p(a, 5)) * c)}`;
};
export const MouthWorld: React.FC<MouthWorldProps> = ({
  children,
  pellicle = 0,
  biofilm = 0,
  acid = 0,
  tartar = 0,
  inflame = 0,
  pocket = 0,
  bone = 0,
  now = 0,
}) => {
  const gumFill = mixHex("#f29aa7", "#d94643", inflame);
  const gumRim = mixHex("#e67c8c", "#b82d2d", inflame);
  const boneDrop = bone * 120;
  const trenchDip = pocket * 95;
  const acidGlow = Math.min(1, Math.max(0, acid));
  const i1 = MOUTH.tooth1;
  const i2 = MOUTH.front;
  const m1 = MOUTH.tooth2;
  const m2 = MOUTH.trench;
  const m3 = MOUTH.molar;
  const m4 = MOUTH.molar4;

  // Swelling of gum papillae with inflammation
  const swell = inflame * 18;

  return (
    <g>
      <BG>
        {/* warm pink mucosal interior */}
        <rect x={-80} y={-80} width={MOUTH_W + 160} height={1240} fill="#fad6de" stroke="none" />
        {/* soft upper palate arches */}
        <path d="M -80 180 Q 1200 -40 2600 160 T 5680 140 L 5680 -80 L -80 -80 Z" fill="#f3b6c4" {...O} />
        {acidGlow > 0.01 && (
          <rect x={-80} y={-80} width={3800} height={1240} fill="#d7f25c" opacity={0.14 * acidGlow} stroke="none" />
        )}

        {/* Jawbone cutaway base beneath gums (bone line drops with `bone`) */}
        <rect x={-80} y={840 + boneDrop} width={3880} height={380} fill="#efe3c8" {...O} />
        <path
          d={`M -80 ${840 + boneDrop} Q 800 ${820 + boneDrop} 1700 ${840 + boneDrop} T 3750 ${840 + boneDrop}`}
          fill="none"
          stroke="#c8b896"
          strokeWidth={6}
        />
        {/* trabecular bone stippling / texture */}
        {[300, 600, 950, 1350, 1750, 2150, 2550, 2950, 3350].map((bx) => (
          <g key={bx} opacity={0.35} stroke="#bfa982" strokeWidth={3} fill="none">
            <circle cx={bx} cy={880 + boneDrop} r={8} />
            <circle cx={bx + 70} cy={920 + boneDrop} r={12} />
            <circle cx={bx + 140} cy={890 + boneDrop} r={9} />
          </g>
        ))}

        {/* ========================================================= REAL TOOTH SHAPES (2 Incisors + 4 Molars) */}
        {/* Wide realistic crowns (~220 px incisors, ~360 px molars, ~380 px above gum) with roots planted inside fuller gums */}
        <g>
          <g {...O}>
          {/* ----- INCISOR 1 (i1 = 700): Wide chisel crown (~220 px) + single root cutaway ----- */}
          <g>
            <path
              d={`M ${i1 - 98} 635 L ${i1 - 110} 275 Q ${i1 - 110} 242 ${i1 - 78} 242 L ${i1 + 78} 242 Q ${i1 + 110} 242 ${i1 + 110} 275 L ${i1 + 98} 635 L ${i1 + 66} 805 Q ${i1 + 26} 945 ${i1} 985 Q ${i1 - 26} 945 ${i1 - 66} 805 Z`}
              fill="#ffffff"
              strokeWidth={3}
            />
            <path
              d={`M ${i1 - 70} 625 L ${i1 - 78} 285 L ${i1 + 78} 285 L ${i1 + 70} 625 L ${i1 + 44} 795 Q ${i1 + 16} 915 ${i1} 955 Q ${i1 - 16} 915 ${i1 - 44} 795 Z`}
              fill="#f5dc8a"
              stroke="#dfbe62"
              strokeWidth={2}
            />
            <path
              d={`M ${i1 - 22} 615 L ${i1 - 28} 385 Q ${i1} 345 ${i1 + 28} 385 L ${i1 + 22} 615 L ${i1 + 11} 785 L ${i1} 920 L ${i1 - 11} 785 Z`}
              fill="#ea7e8f"
              stroke="#cc5c6f"
              strokeWidth={1.8}
            />
            <path d={`M ${i1} 375 L ${i1} 920`} stroke="#e53935" strokeWidth={3.5} fill="none" />
            <path d={`M ${i1 + 5} 375 L ${i1 + 5} 920`} stroke="#f8c338" strokeWidth={1.8} fill="none" />
            <path d={`M ${i1 - 80} 265 L ${i1 - 84} 590`} stroke="#edf5fc" strokeWidth={10} fill="none" />
          </g>

          {/* ----- INCISOR 2 (i2 = 1100): Lateral incisor wide chisel crown (~220 px) + root cutaway ----- */}
          <g>
            <path
              d={`M ${i2 - 96} 635 L ${i2 - 108} 278 Q ${i2 - 108} 246 ${i2 - 76} 246 L ${i2 + 76} 246 Q ${i2 + 108} 246 ${i2 + 108} 278 L ${i2 + 96} 635 L ${i2 + 64} 805 Q ${i2 + 24} 945 ${i2} 985 Q ${i2 - 24} 945 ${i2 - 64} 805 Z`}
              fill="#ffffff"
              strokeWidth={3}
            />
            <path
              d={`M ${i2 - 68} 625 L ${i2 - 76} 288 L ${i2 + 76} 288 L ${i2 + 68} 625 L ${i2 + 42} 795 Q ${i2 + 16} 915 ${i2} 955 Q ${i2 - 16} 915 ${i2 - 42} 795 Z`}
              fill="#f5dc8a"
              stroke="#dfbe62"
              strokeWidth={2}
            />
            <path
              d={`M ${i2 - 21} 615 L ${i2 - 26} 388 Q ${i2} 348 ${i2 + 26} 388 L ${i2 + 21} 615 L ${i2 + 10} 785 L ${i2} 920 L ${i2 - 10} 785 Z`}
              fill="#ea7e8f"
              stroke="#cc5c6f"
              strokeWidth={1.8}
            />
            <path d={`M ${i2} 375 L ${i2} 920`} stroke="#e53935" strokeWidth={3.5} fill="none" />
            <path d={`M ${i2 + 5} 375 L ${i2 + 5} 920`} stroke="#f8c338" strokeWidth={1.8} fill="none" />
            <path d={`M ${i2 - 78} 268 L ${i2 - 82} 590`} stroke="#edf5fc" strokeWidth={10} fill="none" />
          </g>

          {/* ----- MOLAR 1 (m1 = 1550): Broad crown (~360 px wide) with cusps + bifurcated roots ----- */}
          <g>
            <path
              d={`M ${m1 - 154} 635 L ${m1 - 178} 440 L ${m1 - 170} 280 Q ${m1 - 170} 236 ${m1 - 118} 232 Q ${m1 - 76} 232 ${m1 - 42} 264 Q ${m1 - 10} 230 ${m1 + 14} 230 Q ${m1 + 48} 230 ${m1 + 76} 264 Q ${m1 + 105} 232 ${m1 + 136} 234 Q ${m1 + 174} 240 ${m1 + 170} 280 L ${m1 + 178} 440 L ${m1 + 154} 635 L ${m1 + 114} 820 Q ${m1 + 106} 945 ${m1 + 84} 990 Q ${m1 + 54} 945 ${m1 + 40} 830 Q ${m1} 755 ${m1 - 40} 830 Q ${m1 - 54} 945 ${m1 - 84} 990 Q ${m1 - 106} 945 ${m1 - 114} 820 Z`}
              fill="#ffffff"
              strokeWidth={3}
            />
            <path d={`M ${m1 - 80} 250 Q ${m1 - 42} 278 ${m1} 264 Q ${m1 + 48} 278 ${m1 + 92} 252`} stroke="#d8e5ee" strokeWidth={5} fill="none" />
            <path
              d={`M ${m1 - 122} 625 L ${m1 - 134} 312 Q ${m1 - 55} 290 ${m1} 290 Q ${m1 + 55} 290 ${m1 + 134} 312 L ${m1 + 122} 625 L ${m1 + 88} 820 Q ${m1 + 84} 925 ${m1 + 68} 965 Q ${m1 + 48} 925 ${m1 + 32} 830 Q ${m1} 780 ${m1 - 32} 830 Q ${m1 - 48} 925 ${m1 - 68} 965 Q ${m1 - 84} 925 ${m1 - 88} 820 Z`}
              fill="#f5dc8a"
              stroke="#dfbe62"
              strokeWidth={2}
            />
            <path
              d={`M ${m1 - 54} 440 Q ${m1 - 74} 380 ${m1 - 68} 355 Q ${m1 - 40} 372 ${m1} 366 Q ${m1 + 40} 372 ${m1 + 68} 355 Q ${m1 + 74} 380 ${m1 + 54} 440 L ${m1 + 34} 615 L ${m1 + 24} 810 L ${m1 + 15} 930 L ${m1 + 8} 810 L ${m1} 685 L ${m1 - 8} 810 L ${m1 - 15} 930 L ${m1 - 24} 810 L ${m1 - 34} 615 Z`}
              fill="#ea7e8f"
              stroke="#cc5c6f"
              strokeWidth={1.8}
            />
            <path d={`M ${m1 - 26} 400 Q ${m1 - 42} 660 ${m1 - 15} 930`} stroke="#e53935" strokeWidth={3.2} fill="none" />
            <path d={`M ${m1 + 26} 400 Q ${m1 + 42} 660 ${m1 + 15} 930`} stroke="#e53935" strokeWidth={3.2} fill="none" />
          </g>

          {/* ----- MOLAR 2 (m2 = 2250): Broad crown (~360 px wide) + pocket trench cutaway ----- */}
          <g>
            <path
              d={`M ${m2 - 154} 635 L ${m2 - 178} 440 L ${m2 - 170} 280 Q ${m2 - 170} 236 ${m2 - 118} 232 Q ${m2 - 76} 232 ${m2 - 42} 264 Q ${m2 - 10} 230 ${m2 + 14} 230 Q ${m2 + 48} 230 ${m2 + 76} 264 Q ${m2 + 105} 232 ${m2 + 136} 234 Q ${m2 + 174} 240 ${m2 + 170} 280 L ${m2 + 178} 440 L ${m2 + 154} 635 L ${m2 + 114} 820 Q ${m2 + 106} 945 ${m2 + 84} 990 Q ${m2 + 54} 945 ${m2 + 40} 830 Q ${m2} 755 ${m2 - 40} 830 Q ${m2 - 54} 945 ${m2 - 84} 990 Q ${m2 - 106} 945 ${m2 - 114} 820 Z`}
              fill="#ffffff"
              strokeWidth={3}
            />
            <path d={`M ${m2 - 80} 250 Q ${m2 - 42} 278 ${m2} 264 Q ${m2 + 48} 278 ${m2 + 92} 252`} stroke="#d8e5ee" strokeWidth={5} fill="none" />
            <path
              d={`M ${m2 - 122} 625 L ${m2 - 134} 312 Q ${m2 - 55} 290 ${m2} 290 Q ${m2 + 55} 290 ${m2 + 134} 312 L ${m2 + 122} 625 L ${m2 + 88} 820 Q ${m2 + 84} 925 ${m2 + 68} 965 Q ${m2 + 48} 925 ${m2 + 32} 830 Q ${m2} 780 ${m2 - 32} 830 Q ${m2 - 48} 925 ${m2 - 68} 965 Q ${m2 - 84} 925 ${m2 - 88} 820 Z`}
              fill="#f5dc8a"
              stroke="#dfbe62"
              strokeWidth={2}
            />
            <path
              d={`M ${m2 - 54} 440 Q ${m2 - 74} 380 ${m2 - 68} 355 Q ${m2 - 40} 372 ${m2} 366 Q ${m2 + 40} 372 ${m2 + 68} 355 Q ${m2 + 74} 380 ${m2 + 54} 440 L ${m2 + 34} 615 L ${m2 + 24} 810 L ${m2 + 15} 930 L ${m2 + 8} 810 L ${m2} 685 L ${m2 - 8} 810 L ${m2 - 15} 930 L ${m2 - 24} 810 L ${m2 - 34} 615 Z`}
              fill="#ea7e8f"
              stroke="#cc5c6f"
              strokeWidth={1.8}
            />
            <path d={`M ${m2 - 26} 400 Q ${m2 - 42} 660 ${m2 - 15} 930`} stroke="#e53935" strokeWidth={3.2} fill="none" />
            <path d={`M ${m2 + 26} 400 Q ${m2 + 42} 660 ${m2 + 15} 930`} stroke="#e53935" strokeWidth={3.2} fill="none" />
          </g>

          {/* ----- MOLAR 3 (m3 = 2950): Giant Molar (~370 px wide) ----- */}
          <g>
            <path
              d={`M ${m3 - 158} 635 L ${m3 - 185} 440 L ${m3 - 176} 276 Q ${m3 - 176} 230 ${m3 - 122} 228 Q ${m3 - 78} 228 ${m3 - 44} 260 Q ${m3 - 10} 226 ${m3 + 16} 226 Q ${m3 + 52} 226 ${m3 + 80} 260 Q ${m3 + 110} 228 ${m3 + 142} 230 Q ${m3 + 180} 236 ${m3 + 176} 276 L ${m3 + 185} 440 L ${m3 + 158} 635 L ${m3 + 118} 820 Q ${m3 + 110} 945 ${m3 + 88} 990 Q ${m3 + 56} 945 ${m3 + 42} 830 Q ${m3} 755 ${m3 - 42} 830 Q ${m3 - 56} 945 ${m3 - 88} 990 Q ${m3 - 110} 945 ${m3 - 118} 820 Z`}
              fill="#ffffff"
              strokeWidth={3}
            />
            <path d={`M ${m3 - 86} 246 Q ${m3 - 44} 276 ${m3} 260 Q ${m3 + 52} 276 ${m3 + 98} 248`} stroke="#d8e5ee" strokeWidth={5} fill="none" />
            <path
              d={`M ${m3 - 126} 625 L ${m3 - 138} 308 Q ${m3 - 58} 286 ${m3} 286 Q ${m3 + 58} 286 ${m3 + 138} 308 L ${m3 + 126} 625 L ${m3 + 92} 820 Q ${m3 + 88} 925 ${m3 + 72} 965 Q ${m3 + 50} 925 ${m3 + 34} 830 Q ${m3} 780 ${m3 - 34} 830 Q ${m3 - 50} 925 ${m3 - 72} 965 Q ${m3 - 88} 925 ${m3 - 92} 820 Z`}
              fill="#f5dc8a"
              stroke="#dfbe62"
              strokeWidth={2}
            />
            <path
              d={`M ${m3 - 58} 436 Q ${m3 - 78} 376 ${m3 - 72} 350 Q ${m3 - 42} 368 ${m3} 362 Q ${m3 + 42} 368 ${m3 + 72} 350 Q ${m3 + 78} 376 ${m3 + 58} 436 L ${m3 + 36} 615 L ${m3 + 26} 810 L ${m3 + 16} 930 L ${m3 + 9} 810 L ${m3} 685 L ${m3 - 9} 810 L ${m3 - 16} 930 L ${m3 - 26} 810 L ${m3 - 36} 615 Z`}
              fill="#ea7e8f"
              stroke="#cc5c6f"
              strokeWidth={1.8}
            />
            <path d={`M ${m3 - 28} 396 Q ${m3 - 44} 660 ${m3 - 16} 930`} stroke="#e53935" strokeWidth={3.2} fill="none" />
            <path d={`M ${m3 + 28} 396 Q ${m3 + 44} 660 ${m3 + 16} 930`} stroke="#e53935" strokeWidth={3.2} fill="none" />
          </g>

          {/* ----- MOLAR 4 (m4 = 3550): Back molar (~340 px wide) before tongue ----- */}
          <g>
            <path
              d={`M ${m4 - 146} 635 L ${m4 - 168} 440 L ${m4 - 160} 284 Q ${m4 - 160} 240 ${m4 - 110} 236 Q ${m4 - 70} 236 ${m4 - 38} 266 Q ${m4 - 10} 234 ${m4 + 14} 234 Q ${m4 + 44} 234 ${m4 + 70} 266 Q ${m4 + 98} 236 ${m4 + 128} 238 Q ${m4 + 164} 244 ${m4 + 160} 284 L ${m4 + 168} 440 L ${m4 + 146} 635 L ${m4 + 108} 820 Q ${m4 + 100} 945 ${m4 + 80} 990 Q ${m4 + 50} 945 ${m4 + 38} 830 Q ${m4} 755 ${m4 - 38} 830 Q ${m4 - 50} 945 ${m4 - 80} 990 Q ${m4 - 100} 945 ${m4 - 108} 820 Z`}
              fill="#ffffff"
              strokeWidth={3}
            />
            <path d={`M ${m4 - 74} 254 Q ${m4 - 38} 280 ${m4} 266 Q ${m4 + 44} 280 ${m4 + 84} 256`} stroke="#d8e5ee" strokeWidth={5} fill="none" />
            <path
              d={`M ${m4 - 116} 625 L ${m4 - 126} 316 Q ${m4 - 52} 294 ${m4} 294 Q ${m4 + 52} 294 ${m4 + 126} 316 L ${m4 + 116} 625 L ${m4 + 84} 820 Q ${m4 + 80} 925 ${m4 + 64} 965 Q ${m4 + 46} 925 ${m4 + 30} 830 Q ${m4} 780 ${m4 - 30} 830 Q ${m4 - 46} 925 ${m4 - 64} 965 Q ${m4 - 80} 925 ${m4 - 84} 820 Z`}
              fill="#f5dc8a"
              stroke="#dfbe62"
              strokeWidth={2}
            />
            <path
              d={`M ${m4 - 50} 440 Q ${m4 - 68} 380 ${m4 - 62} 356 Q ${m4 - 36} 374 ${m4} 368 Q ${m4 + 36} 374 ${m4 + 62} 356 Q ${m4 + 68} 380 ${m4 + 50} 440 L ${m4 + 32} 615 L ${m4 + 22} 810 L ${m4 + 14} 930 L ${m4 + 7} 810 L ${m4} 685 L ${m4 - 7} 810 L ${m4 - 14} 930 L ${m4 - 22} 810 L ${m4 - 32} 615 Z`}
              fill="#ea7e8f"
              stroke="#cc5c6f"
              strokeWidth={1.8}
            />
            <path d={`M ${m4 - 24} 400 Q ${m4 - 38} 660 ${m4 - 14} 930`} stroke="#e53935" strokeWidth={3.2} fill="none" />
            <path d={`M ${m4 + 24} 400 Q ${m4 + 38} 660 ${m4 + 14} 930`} stroke="#e53935" strokeWidth={3.2} fill="none" />
          </g>
        </g>

        {/* ========================================================= PELLICLE GLOSSY GLAZE (0-1) */}
        {pellicle > 0.01 && (
          <g opacity={pellicle * 0.85}>
            <g stroke="#7be0ff" strokeWidth={18} strokeLinecap="round" fill="none">
              <path d={`M ${i1 - 102} 595 L ${i1 - 110} 275 Q ${i1 - 110} 242 ${i1 - 78} 242 L ${i1 + 78} 242 Q ${i1 + 110} 242 ${i1 + 110} 275 L ${i1 + 102} 595`} />
              <path d={`M ${i2 - 100} 595 L ${i2 - 108} 278 Q ${i2 - 108} 246 ${i2 - 76} 246 L ${i2 + 76} 246 Q ${i2 + 108} 246 ${i2 + 108} 278 L ${i2 + 100} 595`} />
              <path d={`M ${m1 - 160} 595 L ${m1 - 178} 440 L ${m1 - 170} 280 Q ${m1 - 170} 236 ${m1 - 118} 232 Q ${m1 - 76} 232 ${m1 - 42} 264 Q ${m1 - 10} 230 ${m1 + 14} 230 Q ${m1 + 48} 230 ${m1 + 76} 264 Q ${m1 + 105} 232 ${m1 + 136} 234 Q ${m1 + 174} 240 ${m1 + 170} 280 L ${m1 + 178} 440 L ${m1 + 160} 595`} />
              <path d={`M ${m2 - 160} 595 L ${m2 - 178} 440 L ${m2 - 170} 280 Q ${m2 - 170} 236 ${m2 - 118} 232 Q ${m2 - 76} 232 ${m2 - 42} 264 Q ${m2 - 10} 230 ${m2 + 14} 230 Q ${m2 + 48} 230 ${m2 + 76} 264 Q ${m2 + 105} 232 ${m2 + 136} 234 Q ${m2 + 174} 240 ${m2 + 170} 280 L ${m2 + 178} 440 L ${m2 + 160} 595`} />
              <path d={`M ${m3 - 164} 595 L ${m3 - 185} 440 L ${m3 - 176} 276 Q ${m3 - 176} 230 ${m3 - 122} 228 Q ${m3 - 78} 228 ${m3 - 44} 260 Q ${m3 - 10} 226 ${m3 + 16} 226 Q ${m3 + 52} 226 ${m3 + 80} 260 Q ${m3 + 110} 228 ${m3 + 142} 230 Q ${m3 + 180} 236 ${m3 + 176} 276 L ${m3 + 185} 440 L ${m3 + 164} 595`} />
              <path d={`M ${m4 - 152} 595 L ${m4 - 168} 440 L ${m4 - 160} 284 Q ${m4 - 160} 240 ${m4 - 110} 236 Q ${m4 - 70} 236 ${m4 - 38} 266 Q ${m4 - 10} 234 ${m4 + 14} 234 Q ${m4 + 44} 234 ${m4 + 70} 266 Q ${m4 + 98} 236 ${m4 + 128} 238 Q ${m4 + 164} 244 ${m4 + 160} 284 L ${m4 + 168} 440 L ${m4 + 152} 595`} />
            </g>
            {/* crisp glossy inner sheen */}
            <g stroke="#e3f9ff" strokeWidth={6} strokeLinecap="round" fill="none">
              <path d={`M ${i1 - 96} 254 L ${i1 + 96} 254`} />
              <path d={`M ${i2 - 94} 258 L ${i2 + 94} 258`} />
              <path d={`M ${m1 - 152} 254 Q ${m1} 238 ${m1 + 152} 254`} />
              <path d={`M ${m2 - 152} 254 Q ${m2} 238 ${m2 + 152} 254`} />
              <path d={`M ${m3 - 158} 250 Q ${m3} 234 ${m3 + 158} 250`} />
              <path d={`M ${m4 - 144} 258 Q ${m4} 242 ${m4 + 144} 258`} />
            </g>
          </g>
        )}
        </g>

        {/* ========================================================= DAY 1 FUZZ + BIOFILM CITY WITH CHANNELS (0-1) */}
        {biofilm > 0.01 && (
          <g opacity={Math.min(1, biofilm * 1.25)} {...O}>
            {[
              { cx: i1, w: 102 },
              { cx: i2, w: 100 },
              { cx: m1, w: 158 },
              { cx: m2, w: 158 },
              { cx: m3, w: 164 },
              { cx: m4, w: 150 },
            ].map(({ cx, w }, i) => {
              const h = 24 + 58 * biofilm;
              const city = biofilm > 0.45;
              return (
                <g key={i}>
                  {/* Outer layered biofilm mound hugging the tooth surface near the gumline */}
                  <path
                    d={`M ${cx - w} 620 Q ${cx - w * 0.72} ${605 - h} ${cx - w * 0.35} ${612 - h * 0.78} Q ${cx} ${595 - h * 1.05} ${cx + w * 0.35} ${610 - h * 0.8} Q ${cx + w * 0.72} ${602 - h} ${cx + w} 620 Q ${cx} ${642 + trenchDip * 0.4} ${cx - w} 620 Z`}
                    fill="#ebd57c"
                    stroke="#a88c34"
                    strokeWidth={2.4}
                  />
                  {/* Day 1 "fuzzy sweater" tufts visible along the tooth margin */}
                  {[-0.78, -0.52, -0.26, 0, 0.26, 0.52, 0.78].map((u, k) => (
                    <path
                      key={k}
                      d={`M ${cx + w * u} ${610 - h * 0.7} L ${cx + w * u + (k % 2 ? 7 : -7)} ${594 - h * 0.88}`}
                      stroke="#c7a948"
                      strokeWidth={3.5}
                      strokeLinecap="round"
                    />
                  ))}
                  {/* Biofilm city layered sub-colonies + fluid/waste channels */}
                  {city && (
                    <g>
                      <path
                        d={`M ${cx - w * 0.78} 622 Q ${cx - w * 0.45} ${614 - h * 0.52} ${cx - w * 0.14} 622 Z`}
                        fill="#d8ba56"
                        stroke="#9a7d28"
                        strokeWidth={2}
                      />
                      <path
                        d={`M ${cx + w * 0.12} 622 Q ${cx + w * 0.45} ${612 - h * 0.56} ${cx + w * 0.8} 622 Z`}
                        fill="#d8ba56"
                        stroke="#9a7d28"
                        strokeWidth={2}
                      />
                      {/* Micro-channels for food & waste */}
                      <path
                        d={`M ${cx - w * 0.28} ${616 - h * 0.85} Q ${cx - w * 0.12} ${616 - h * 0.45} ${cx - w * 0.18} 624 M ${cx + w * 0.24} ${614 - h * 0.88} Q ${cx + w * 0.08} ${618 - h * 0.48} ${cx + w * 0.16} 624`}
                        fill="none"
                        stroke="#6ec4c9"
                        strokeWidth={4.5}
                        strokeLinecap="round"
                      />
                    </g>
                  )}
                </g>
              );
            })}
          </g>
        )}

        {/* ========================================================= TARTAR YELLOW-BROWN CRUST ALONG GUMLINE (0-1) */}
        {tartar > 0.01 && (
          <g opacity={tartar} {...O}>
            {[
              { cx: i1, w: 104 },
              { cx: i2, w: 102 },
              { cx: m1, w: 158 },
              { cx: m2, w: 158 },
              { cx: m3, w: 164 },
              { cx: m4, w: 150 },
            ].map(({ cx, w }, i) => (
              <path
                key={i}
                d={`M ${cx - w} ${630 + trenchDip * 0.4} Q ${cx - w * 0.5} ${580 - 35 * tartar} ${cx} ${610 - 15 * tartar} Q ${cx + w * 0.5} ${575 - 30 * tartar} ${cx + w} ${630 + trenchDip * 0.4} L ${cx + w + 8} 685 L ${cx - w - 8} 685 Z`}
                fill="#c78b2a"
                stroke="#8a5a14"
                strokeWidth={2.5}
              />
            ))}
          </g>
        )}

        {/* ========================================================= TONGUE PLAIN AT THE RIGHT (3550–5600) */}
        {/* Big pink plain with grooves at the right end of the world */}
        <g {...O}>
          <path
            d="M 3550 770 Q 4250 570 4850 620 T 5680 730 L 5680 1160 L 3500 1160 Z"
            fill="#e97e91"
            strokeWidth={3.5}
          />
          {/* Deep median longitudinal groove */}
          <path
            d="M 3720 750 Q 4400 600 5400 700"
            fill="none"
            stroke="#c4566c"
            strokeWidth={7}
          />
          {/* Surface papillae grooves & transverse fissures */}
          {[3850, 4100, 4350, 4600, 4850, 5100, 5350].map((gx, i) => (
            <path
              key={gx}
              d={`M ${gx} ${680 - (i % 3 === 1 ? 30 : 0)} Q ${gx + 80} ${730 - (i % 3 === 1 ? 25 : 0)} ${gx + 160} ${690 - (i % 3 === 1 ? 20 : 0)}`}
              fill="none"
              stroke="#c75e72"
              strokeWidth={5}
            />
          ))}
          {/* subtle taste bud dots */}
          {[3950, 4220, 4480, 4740, 5000, 5260].map((tx, j) => (
            <circle key={tx} cx={tx} cy={660 + (j % 2) * 20} r={4.5} fill="#b8455b" stroke="none" />
          ))}
        </g>

        {/* ========================================================= GUM HILLS + SULCUS TRENCH AT EACH TOOTH BASE */}
        {/* Fuller, higher gum hills (y ~560-630) covering roots with only a faint cutaway outline visible through it */}
        <g {...O}>
          <path
            d={`M -80 650
              Q 340 ${560 - swell} ${i1 - 115} ${615 - swell * 0.5}
              Q ${i1 - 95} ${645 + trenchDip * 0.6} ${i1} ${628 + trenchDip * 0.5}
              Q ${i1 + 95} ${645 + trenchDip * 0.6} ${i1 + 115} ${615 - swell * 0.5}
              Q 900 ${555 - swell} ${i2 - 112} ${615 - swell * 0.5}
              Q ${i2 - 92} ${645 + trenchDip * 0.6} ${i2} ${628 + trenchDip * 0.5}
              Q ${i2 + 92} ${645 + trenchDip * 0.6} ${i2 + 112} ${615 - swell * 0.5}
              Q 1310 ${555 - swell} ${m1 - 165} ${615 - swell * 0.5}
              Q ${m1 - 140} ${650 + trenchDip * 0.8} ${m1} ${632 + trenchDip * 0.6}
              Q ${m1 + 140} ${650 + trenchDip * 0.8} ${m1 + 165} ${615 - swell * 0.5}
              Q 1900 ${545 - swell} ${m2 - 165} ${615 - swell * 0.5}
              Q ${m2 - 140} ${660 + trenchDip} ${m2} ${638 + trenchDip * 0.8}
              Q ${m2 + 140} ${660 + trenchDip} ${m2 + 165} ${615 - swell * 0.5}
              Q 2600 ${545 - swell} ${m3 - 170} ${615 - swell * 0.5}
              Q ${m3 - 145} ${655 + trenchDip * 0.9} ${m3} ${632 + trenchDip * 0.7}
              Q ${m3 + 145} ${655 + trenchDip * 0.9} ${m3 + 170} ${615 - swell * 0.5}
              Q 3250 ${550 - swell} ${m4 - 160} ${615 - swell * 0.5}
              Q ${m4 - 135} ${650 + trenchDip * 0.7} ${m4} ${632 + trenchDip * 0.6}
              Q ${m4 + 135} ${650 + trenchDip * 0.7} ${m4 + 160} ${615 - swell * 0.5}
              Q 3680 ${595 - swell} 3750 720
              L 3750 1160 L -80 1160 Z`}
            fill={gumFill}
            fillOpacity={0.85}
            stroke="none"
          />
          <path
            d={`M -80 650
              Q 340 ${560 - swell} ${i1 - 115} ${615 - swell * 0.5}
              Q ${i1 - 95} ${645 + trenchDip * 0.6} ${i1} ${628 + trenchDip * 0.5}
              Q ${i1 + 95} ${645 + trenchDip * 0.6} ${i1 + 115} ${615 - swell * 0.5}
              Q 900 ${555 - swell} ${i2 - 112} ${615 - swell * 0.5}
              Q ${i2 - 92} ${645 + trenchDip * 0.6} ${i2} ${628 + trenchDip * 0.5}
              Q ${i2 + 92} ${645 + trenchDip * 0.6} ${i2 + 112} ${615 - swell * 0.5}
              Q 1310 ${555 - swell} ${m1 - 165} ${615 - swell * 0.5}
              Q ${m1 - 140} ${650 + trenchDip * 0.8} ${m1} ${632 + trenchDip * 0.6}
              Q ${m1 + 140} ${650 + trenchDip * 0.8} ${m1 + 165} ${615 - swell * 0.5}
              Q 1900 ${545 - swell} ${m2 - 165} ${615 - swell * 0.5}
              Q ${m2 - 140} ${660 + trenchDip} ${m2} ${638 + trenchDip * 0.8}
              Q ${m2 + 140} ${660 + trenchDip} ${m2 + 165} ${615 - swell * 0.5}
              Q 2600 ${545 - swell} ${m3 - 170} ${615 - swell * 0.5}
              Q ${m3 - 145} ${655 + trenchDip * 0.9} ${m3} ${632 + trenchDip * 0.7}
              Q ${m3 + 145} ${655 + trenchDip * 0.9} ${m3 + 170} ${615 - swell * 0.5}
              Q 3250 ${550 - swell} ${m4 - 160} ${615 - swell * 0.5}
              Q ${m4 - 135} ${650 + trenchDip * 0.7} ${m4} ${632 + trenchDip * 0.6}
              Q ${m4 + 135} ${650 + trenchDip * 0.7} ${m4 + 160} ${615 - swell * 0.5}
              Q 3680 ${595 - swell} 3750 720`}
            fill="none"
            stroke={gumRim}
            strokeWidth={5}
          />
          {/* Sulcus collar shading line at tooth margins (showing trench depth) */}
          {[
            { cx: i1, w: 98, dip: trenchDip * 0.6 },
            { cx: i2, w: 96, dip: trenchDip * 0.6 },
            { cx: m1, w: 150, dip: trenchDip * 0.8 },
            { cx: m2, w: 150, dip: trenchDip },
            { cx: m3, w: 156, dip: trenchDip * 0.9 },
            { cx: m4, w: 142, dip: trenchDip * 0.7 },
          ].map(({ cx, w, dip }, k) => (
            <path
              key={k}
              d={`M ${cx - w} 620 Q ${cx} ${640 + dip} ${cx + w} 620`}
              stroke={mixHex("#b84f60", "#7a1616", inflame)}
              strokeWidth={3.5}
              fill="none"
            />
          ))}
          {/* Subtle gum stippling & mucosal fold line */}
          <path d="M -80 905 L 5680 905" stroke={gumRim} strokeWidth={2} opacity={0.35} />
        </g>

        {acidGlow > 0.01 && (
          <g opacity={acidGlow * 0.7}>
            {[0, 1, 2, 3, 4].map((i) => (
              <circle
                key={i}
                cx={i2 + i * 480}
                cy={520 + Math.sin(now * 3 + i) * 18}
                r={14}
                fill="#c9eb34"
                stroke={INK}
                strokeWidth={2}
              />
            ))}
          </g>
        )}
        <NeonGroup props={MOUTH_NEON} />
      </BG>
      {children}
    </g>
  );
};

// =================================================================== 3. AD AGENCY 1920s
/** World 4000: corner 1920s bathroom shelf · Hopkins' desk + dental books · 2 wall frames + big billboard frame. */
export const AD_W = 4000;
export const AD = { shelf: 460, desk: 1450, frame0: 1120, frame1: 1840, billboard: 3150 } as const;
export const AD_FRAMES = {
  wall0: { x: AD.frame0 - 190, y: 150, w: 380, h: 280 },
  wall1: { x: AD.frame1 - 190, y: 150, w: 380, h: 280 },
  billboard: { x: AD.billboard - 480, y: 130, w: 960, h: 560 },
} as const;
const AD_NEON: readonly NeonProp[] = [
  rectProp("billboard", AD_FRAMES.billboard.x - 24, AD_FRAMES.billboard.y - 24, AD_FRAMES.billboard.w + 48, AD_FRAMES.billboard.h + 48, 14, NEO.gold, 4.2),
  rectProp("wall0", AD_FRAMES.wall0.x - 16, AD_FRAMES.wall0.y - 16, AD_FRAMES.wall0.w + 32, AD_FRAMES.wall0.h + 32, 10, NEO.pink, 3.4),
  pathProp("lamp", `M ${AD.desk + 130} ${FEET - 360} L ${AD.desk + 160} ${FEET - 430} L ${AD.desk + 260} ${FEET - 430} L ${AD.desk + 290} ${FEET - 360} Z`, [AD.desk + 130, FEET - 430, AD.desk + 290, FEET - 360], 360, NEO.green, 3.2),
];
export const AdAgency: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={AD_W + 160} c="#f4e3c3" />
      <Floor x={-80} w={AD_W + 160} c="#b8885e" />
      <rect x={-80} y={660} width={AD_W + 160} height={120} fill="#dfc397" {...O} />
      <g {...O}>
        {/* 1920s bathroom shelf corner */}
        <rect x={AD.shelf - 200} y={420} width={400} height={22} rx={6} fill={PAL.woodDark} />
        <rect x={AD.shelf - 140} y={340} width={54} height={80} rx={8} fill="#76b5b0" />
        <rect x={AD.shelf - 50} y={356} width={70} height={64} rx={8} fill={PAL.paper} />
        <rect x={AD.shelf + 60} y={326} width={50} height={94} rx={12} fill="#e9c46a" />
        {/* Hopkins' desk + books + banker's lamp */}
        <rect x={AD.desk - 320} y={FEET - 300} width={640} height={32} rx={6} fill={PAL.woodDark} />
        <rect x={AD.desk - 290} y={FEET - 268} width={28} height={268} fill={PAL.woodDark} />
        <rect x={AD.desk + 262} y={FEET - 268} width={28} height={268} fill={PAL.woodDark} />
        {/* stacked dental books */}
        <rect x={AD.desk - 220} y={FEET - 344} width={150} height={44} rx={4} fill={PAL.blue} />
        <rect x={AD.desk - 200} y={FEET - 384} width={130} height={40} rx={4} fill={PAL.coral} />
        {/* banker's lamp */}
        <rect x={AD.desk + 185} y={FEET - 318} width={50} height={18} rx={4} fill={PAL.mustard} />
        <path d={`M ${AD.desk + 210} ${FEET - 318} L ${AD.desk + 210} ${FEET - 365}`} strokeWidth={8} />
        <path d={`M ${AD.desk + 140} ${FEET - 365} L ${AD.desk + 165} ${FEET - 425} L ${AD.desk + 255} ${FEET - 425} L ${AD.desk + 280} ${FEET - 365} Z`} fill={PAL.teal} />
        {/* two wall frames */}
        {[AD_FRAMES.wall0, AD_FRAMES.wall1].map((f, i) => (
          <g key={i}>
            <rect x={f.x - 12} y={f.y - 12} width={f.w + 24} height={f.h + 24} rx={8} fill={PAL.woodDark} />
            <rect x={f.x} y={f.y} width={f.w} height={f.h} fill={PAL.paper} />
          </g>
        ))}
        {/* huge billboard frame */}
        <rect x={AD_FRAMES.billboard.x - 20} y={AD_FRAMES.billboard.y - 20} width={AD_FRAMES.billboard.w + 40} height={AD_FRAMES.billboard.h + 40} rx={12} fill={PAL.woodDark} />
        <rect x={AD_FRAMES.billboard.x} y={AD_FRAMES.billboard.y} width={AD_FRAMES.billboard.w} height={AD_FRAMES.billboard.h} fill={PAL.paper} />
        <rect x={AD.billboard - 380} y={AD_FRAMES.billboard.y + AD_FRAMES.billboard.h + 20} width={28} height={FEET - (AD_FRAMES.billboard.y + AD_FRAMES.billboard.h + 20)} fill={PAL.woodDark} />
        <rect x={AD.billboard + 352} y={AD_FRAMES.billboard.y + AD_FRAMES.billboard.h + 20} width={28} height={FEET - (AD_FRAMES.billboard.y + AD_FRAMES.billboard.h + 20)} fill={PAL.woodDark} />
      </g>
      <NeonGroup props={AD_NEON} />
    </BG>
    {children}
  </g>
);

// =================================================================== 4. MICROSCOPE STUDY 1683
/** World 3600: Leeuwenhoek's Delft study: leaded window, oak table + tiny microscope, wall frame, big round lens-view circle. */
export const STUDY_W = 3600;
export const STUDY = { window: 460, desk: 1080, scope: 1180, frame: 1850, lens: 2850 } as const;
export const STUDY_FRAME = { x: STUDY.frame - 210, y: 160, w: 420, h: 320 } as const;
export const STUDY_LENS = { x: STUDY.lens, y: 490, r: 340 } as const;
const STUDY_NEON: readonly NeonProp[] = [
  rectProp("win", STUDY.window - 166, 144, 332, 372, 10, NEO.cyan, 3.4),
  rectProp("frame", STUDY_FRAME.x - 18, STUDY_FRAME.y - 18, STUDY_FRAME.w + 36, STUDY_FRAME.h + 36, 10, NEO.gold, 3.4),
  circleProp("lens", STUDY_LENS.x, STUDY_LENS.y, STUDY_LENS.r + 18, NEO.green, 4.4),
];
export const MicroscopeStudy: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={STUDY_W + 160} c="#e7dfc4" />
      <Floor x={-80} w={STUDY_W + 160} c="#b38862" />
      <Window x={STUDY.window - 150} y={160} w={300} h={340} sky="#bfe2f2" frame="#d4c2a1" />
      <g {...O}>
        {/* oak table */}
        <rect x={STUDY.desk - 300} y={FEET - 290} width={600} height={32} rx={6} fill="#9e6d44" />
        <rect x={STUDY.desk - 270} y={FEET - 258} width={28} height={258} fill={PAL.woodDark} />
        <rect x={STUDY.desk + 242} y={FEET - 258} width={28} height={258} fill={PAL.woodDark} />
        {/* wall frame */}
        <rect x={STUDY_FRAME.x - 14} y={STUDY_FRAME.y - 14} width={STUDY_FRAME.w + 28} height={STUDY_FRAME.h + 28} rx={8} fill={PAL.woodDark} />
        <rect x={STUDY_FRAME.x} y={STUDY_FRAME.y} width={STUDY_FRAME.w} height={STUDY_FRAME.h} fill={PAL.paper} />
        {/* big round lens view */}
        <circle cx={STUDY_LENS.x} cy={STUDY_LENS.y} r={STUDY_LENS.r + 22} fill="#3d405b" />
        <circle cx={STUDY_LENS.x} cy={STUDY_LENS.y} r={STUDY_LENS.r} fill="#dff4f2" />
      </g>
      <Glow x={STUDY.window} y={340} r={400} o={0.35} c="#fff6cf" />
      <NeonGroup props={STUDY_NEON} />
    </BG>
    {children}
  </g>
);

// =================================================================== 5. SOCIAL SPACES
/** World 6200: MEETING ROOM (0–1850) · DINNER TABLE (1850–3550) · HALLWAY (3550–4750) · GROUP PHOTO SPOT (4750–6200). */
export const SOCIAL_W = 6200;
export const SOCIAL = { board: 850, meeting: 950, table: 2700, hall: 4150, photo: 5450 } as const;
const SOCIAL_NEON: readonly NeonProp[] = [
  rectProp("board", SOCIAL.board - 316, 134, 632, 342, 14, NEO.blue, 3.6),
  pathProp("lamp", `M ${SOCIAL.table - 84} 230 L ${SOCIAL.table - 46} 145 L ${SOCIAL.table + 46} 145 L ${SOCIAL.table + 84} 230 Z`, [SOCIAL.table - 84, 145, SOCIAL.table + 84, 230], 420, NEO.orange, 3.2),
  rectProp("door", SOCIAL.hall - 156, FEET - 566, 312, 566, 8, NEO.cyan, 3.4),
  rectProp("photo", SOCIAL.photo - 306, 94, 612, 472, 24, NEO.pink, 3.8),
];
export const SocialSpaces: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={1930} c="#dde9f7" />
      <Wall x={1850} w={1700} c="#fae0ca" />
      <Wall x={3550} w={1200} c="#e5ece8" />
      <Wall x={4750} w={1530} c="#f6e7f0" />
      <Floor x={-80} w={SOCIAL_W + 160} c="#d4be9e" />
      <Divider x={1850} c="#efe4d2" />
      <Divider x={3550} c="#efe4d2" />
      <Divider x={4750} c="#efe4d2" />
      <g {...O}>
        {/* meeting room: whiteboard + long table */}
        <rect x={SOCIAL.board - 300} y={150} width={600} height={310} rx={10} fill={PAL.paper} />
        <rect x={SOCIAL.meeting - 360} y={FEET - 280} width={720} height={28} rx={6} fill="#e7ddcc" />
        <rect x={SOCIAL.meeting - 330} y={FEET - 252} width={22} height={252} fill="#9aa3ad" />
        <rect x={SOCIAL.meeting + 308} y={FEET - 252} width={22} height={252} fill="#9aa3ad" />
        {/* dinner: table + pendant lamp */}
        <rect x={SOCIAL.table - 380} y={FEET - 270} width={760} height={28} rx={6} fill="#fdf3dc" />
        <rect x={SOCIAL.table - 340} y={FEET - 242} width={22} height={242} fill={PAL.woodDark} />
        <rect x={SOCIAL.table + 318} y={FEET - 242} width={22} height={242} fill={PAL.woodDark} />
        <path d={`M ${SOCIAL.table} -80 L ${SOCIAL.table} 150`} />
        <path d={`M ${SOCIAL.table - 72} 224 L ${SOCIAL.table - 38} 150 L ${SOCIAL.table + 38} 150 L ${SOCIAL.table + 72} 224 Z`} fill={PAL.mustard} />
        {/* hallway door */}
        <rect x={SOCIAL.hall - 140} y={FEET - 550} width={280} height={550} rx={6} fill="#f2e8d8" />
        <rect x={SOCIAL.hall - 116} y={FEET - 526} width={232} height={526} rx={4} fill="#88b8d0" />
        <circle cx={SOCIAL.hall + 80} cy={FEET - 270} r={10} fill={PAL.mustard} />
        {/* group photo spot: backdrop banner + camera tripod */}
        <rect x={SOCIAL.photo - 290} y={110} width={580} height={440} rx={20} fill={PAL.paper} />
      </g>
      <NeonGroup props={SOCIAL_NEON} />
    </BG>
    {children}
  </g>
);

// =================================================================== 6. AARHUS LAB 1965
/** World 4800: 2 dental chairs · lab microscope bench · wall chart "DAY 1 … DAY 21" · easel frame for clinical photos. */
export const AARHUS_W = 4800;
export const AARHUS = { chair1: 720, chair2: 1580, bench: 2450, chart: 3350, easel: 4250 } as const;
export const AARHUS_EASEL = { x: AARHUS.easel - 210, y: 200, w: 420, h: 330 } as const;
const AARHUS_NEON: readonly NeonProp[] = [
  circleProp("lamp1", AARHUS.chair1 - 30, 290, 56, NEO.cyan, 3.2),
  rectProp("chart", AARHUS.chart - 336, 134, 672, 342, 16, NEO.orange, 3.6),
  rectProp("easel", AARHUS_EASEL.x - 18, AARHUS_EASEL.y - 18, AARHUS_EASEL.w + 36, AARHUS_EASEL.h + 36, 12, NEO.blue, 3.6),
];
const DentalChair: React.FC<{ readonly x: number }> = ({ x }) => (
  <g {...O}>
    {/* base + hydraulic column */}
    <rect x={x - 90} y={FEET - 28} width={180} height={28} rx={10} fill="#9aa3ad" />
    <rect x={x - 24} y={FEET - 170} width={48} height={142} fill="#cfd6de" />
    {/* reclined seat + headrest */}
    <path d={`M ${x - 130} ${FEET - 310} L ${x - 50} ${FEET - 180} L ${x + 110} ${FEET - 180} L ${x + 150} ${FEET - 110} L ${x + 120} ${FEET - 94} L ${x + 86} ${FEET - 150} L ${x - 70} ${FEET - 150} L ${x - 156} ${FEET - 294} Z`} fill={PAL.teal} />
    <rect x={x - 166} y={FEET - 340} width={54} height={36} rx={12} fill="#76c4ba" />
    {/* overhead dental lamp arm */}
    <path d={`M ${x - 170} ${FEET} L ${x - 170} 290 L ${x - 70} 290`} fill="none" stroke="#9aa3ad" strokeWidth={12} />
    <circle cx={x - 30} cy={290} r={42} fill={PAL.paper} />
    <circle cx={x - 30} cy={290} r={24} fill="#fff3b0" />
  </g>
);
export const AarhusLab: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={AARHUS_W + 160} c="#dff0ea" />
      <Floor x={-80} w={AARHUS_W + 160} c="#cfd6de" />
      <DentalChair x={AARHUS.chair1} />
      <DentalChair x={AARHUS.chair2} />
      <g {...O}>
        {/* lab bench */}
        <rect x={AARHUS.bench - 260} y={FEET - 290} width={520} height={26} rx={6} fill="#f4f6fb" />
        <rect x={AARHUS.bench - 240} y={FEET - 264} width={22} height={264} fill="#9aa3ad" />
        <rect x={AARHUS.bench + 218} y={FEET - 264} width={22} height={264} fill="#9aa3ad" />
        {/* wall chart: DAY 1 ... DAY 21 */}
        <rect x={AARHUS.chart - 320} y={150} width={640} height={310} rx={12} fill={PAL.paper} />
        <Txt x={AARHUS.chart} y={214} t="AARHUS STUDY · 1965" size={32} color={PAL.navy} />
        <Txt x={AARHUS.chart - 240} y={420} t="DAY 1" size={28} color={PAL.blue} />
        <Txt x={AARHUS.chart + 230} y={420} t="DAY 21" size={28} color={PAL.coral} />
        <path d={`M ${AARHUS.chart - 240} 370 L ${AARHUS.chart + 240} 370`} stroke={PAL.navy} strokeWidth={4} />
        {Array.from({ length: 7 }, (_, i) => (
          <circle key={i} cx={AARHUS.chart - 240 + i * 80} cy={370} r={10} fill={i > 3 ? PAL.coral : PAL.blue} />
        ))}
        {/* easel frame */}
        <path d={`M ${AARHUS.easel} 170 L ${AARHUS.easel - 140} ${FEET} M ${AARHUS.easel} 170 L ${AARHUS.easel + 140} ${FEET}`} stroke={PAL.woodDark} strokeWidth={16} />
        <rect x={AARHUS_EASEL.x - 10} y={AARHUS_EASEL.y - 10} width={AARHUS_EASEL.w + 20} height={AARHUS_EASEL.h + 20} rx={8} fill={PAL.wood} />
        <rect x={AARHUS_EASEL.x} y={AARHUS_EASEL.y} width={AARHUS_EASEL.w} height={AARHUS_EASEL.h} fill={PAL.paper} />
      </g>
      <NeonGroup props={AARHUS_NEON} />
    </BG>
    {children}
  </g>
);

// =================================================================== 7. BODY HIGHWAY
/** World 5400: gums gateway → blood vessel corridor → heart (artery with plaque) → blood–brain barrier wall → brain zone. */
export const BODY_W = 5400;
export const BODY = { gumGate: 560, vessel: 1750, heart: 3050, bbb: 4100, brain: 4850 } as const;
const BODY_NEON: readonly NeonProp[] = [
  rectProp("gum", BODY.gumGate - 190, 260, 380, 410, 24, NEO.pink, 3.6),
  circleProp("heart", BODY.heart, 430, 175, NEO.orange, 3.8),
  rectProp("bbb", BODY.bbb - 66, 170, 132, 620, 14, NEO.cyan, 3.6),
];
export const BodyHighway: React.FC<Kids & { readonly plaque?: number; readonly bbbOpen?: number }> = ({ children, plaque = 0.6, bbbOpen = 0 }) => (
  <g>
    <BG>
      {/* warm light cream-blush canvas so the black-lined host shows clearly */}
      <rect x={-80} y={-80} width={BODY_W + 160} height={1240} fill="#faece8" stroke="none" />
      <Floor x={-80} w={BODY_W + 160} c="#edd5d0" />
      <g {...O}>
        {/* gum-capillary gateway */}
        <path d="M -80 280 Q 450 260 900 390 L 900 660 Q 450 680 -80 650 Z" fill="#f29aa7" />
        {/* main blood vessel highway */}
        <path d="M 860 400 L 2900 400 Q 3500 400 3950 380 L 4400 380" fill="none" stroke={INK} strokeWidth={230} />
        <path d="M 860 400 L 2900 400 Q 3500 400 3950 380 L 4400 380" fill="none" stroke="#e46666" strokeWidth={222} />
        <path d="M 920 400 L 4340 385" fill="none" stroke="#f59898" strokeWidth={12} strokeDasharray="36 30" opacity={0.55} />
        {/* cholesterol/artery plaque bulge near heart */}
        {plaque > 0.01 && (
          <path
            d={`M ${BODY.heart - 480} 508 Q ${BODY.heart - 360} ${508 - 76 * plaque} ${BODY.heart - 220} 508 Z`}
            fill="#ecc95d"
          />
        )}
        {/* stylised heart */}
        <path
          d={`M ${BODY.heart} 570 C ${BODY.heart - 220} 440 ${BODY.heart - 200} 230 ${BODY.heart - 75} 230 C ${BODY.heart - 15} 230 ${BODY.heart} 280 ${BODY.heart} 310 C ${BODY.heart} 280 ${BODY.heart + 15} 230 ${BODY.heart + 75} 230 C ${BODY.heart + 200} 230 ${BODY.heart + 220} 440 ${BODY.heart} 570 Z`}
          fill="#d95252"
          strokeWidth={3}
        />
        {/* blood–brain barrier wall */}
        <g>
          {[0, 1, 2, 3, 4].map((r) => (
            <rect
              key={r}
              x={BODY.bbb - 52}
              y={184 + r * 120 + (r === 2 ? bbbOpen * 50 : 0)}
              width={104}
              height={112}
              rx={10}
              fill="#7ab8d8"
            />
          ))}
        </g>
        {/* brain zone soft backdrop */}
        <ellipse cx={BODY.brain} cy={430} rx={520} ry={320} fill="#f2d5e3" stroke="#d8a2bb" strokeWidth={4} />
      </g>
      <Txt x={BODY.gumGate} y={130} t="GUM WOUND" size={34} color={PAL.coral} />
      <Txt x={BODY.heart} y={130} t="HEART & ARTERIES" size={34} color={PAL.navy} />
      <Txt x={BODY.bbb} y={130} t="BLOOD–BRAIN BARRIER" size={30} color={PAL.blue} />
      <Txt x={BODY.brain} y={130} t="BRAIN" size={34} color={PAL.plum} />
      <NeonGroup props={BODY_NEON} />
    </BG>
    {children}
  </g>
);

// =================================================================== 8. MUSEUM OF EVIDENCE
/** World 7600: gallery hall with 8 empty wall frames (exported in MUSEUM_FRAMES) + an easel + a TV. */
export const MUSEUM_W = 7600;
export const MUSEUM_FRAMES = Array.from({ length: 8 }, (_, i) => ({
  x: 340 + i * 700,
  y: 160,
  w: 440,
  h: 340,
})) as readonly { readonly x: number; readonly y: number; readonly w: number; readonly h: number }[];
export const MUSEUM_EASEL = { x: 6080, y: 190, w: 420, h: 320 } as const;
export const MUSEUM_TV = { x: 6780, y: 210, w: 480, h: 300 } as const;
export const MUSEUM = {
  frames: MUSEUM_FRAMES.map((f) => f.x + f.w / 2),
  easel: MUSEUM_EASEL.x + MUSEUM_EASEL.w / 2,
  tv: MUSEUM_TV.x + MUSEUM_TV.w / 2,
} as const;
const MUSEUM_NEON: readonly NeonProp[] = [
  rectProp("frame0", MUSEUM_FRAMES[0].x - 20, MUSEUM_FRAMES[0].y - 20, MUSEUM_FRAMES[0].w + 40, MUSEUM_FRAMES[0].h + 40, 10, NEO.gold, 3.6),
  rectProp("frame3", MUSEUM_FRAMES[3].x - 20, MUSEUM_FRAMES[3].y - 20, MUSEUM_FRAMES[3].w + 40, MUSEUM_FRAMES[3].h + 40, 10, NEO.cyan, 3.6),
  rectProp("frame6", MUSEUM_FRAMES[6].x - 20, MUSEUM_FRAMES[6].y - 20, MUSEUM_FRAMES[6].w + 40, MUSEUM_FRAMES[6].h + 40, 10, NEO.pink, 3.6),
  rectProp("tv", MUSEUM_TV.x - 22, MUSEUM_TV.y - 22, MUSEUM_TV.w + 44, MUSEUM_TV.h + 44, 18, NEO.blue, 3.8),
];
export const Museum: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={MUSEUM_W + 160} c="#f4ede0" />
      <Floor x={-80} w={MUSEUM_W + 160} c="#d5c4a8" />
      <rect x={-80} y={670} width={MUSEUM_W + 160} height={110} fill="#e8decb" {...O} />
      <g {...O}>
        {MUSEUM_FRAMES.map((f, i) => (
          <g key={i}>
            <rect x={f.x - 16} y={f.y - 16} width={f.w + 32} height={f.h + 32} rx={8} fill="#9e7442" />
            <rect x={f.x} y={f.y} width={f.w} height={f.h} fill={PAL.paper} />
          </g>
        ))}
        {/* museum easel */}
        <path d={`M ${MUSEUM.easel} 165 L ${MUSEUM.easel - 150} ${FEET} M ${MUSEUM.easel} 165 L ${MUSEUM.easel + 150} ${FEET}`} stroke={PAL.woodDark} strokeWidth={16} />
        <rect x={MUSEUM_EASEL.x - 12} y={MUSEUM_EASEL.y - 12} width={MUSEUM_EASEL.w + 24} height={MUSEUM_EASEL.h + 24} rx={8} fill={PAL.wood} />
        <rect x={MUSEUM_EASEL.x} y={MUSEUM_EASEL.y} width={MUSEUM_EASEL.w} height={MUSEUM_EASEL.h} fill={PAL.paper} />
        {/* gallery TV on stand */}
        <rect x={MUSEUM.tv - 18} y={MUSEUM_TV.y + MUSEUM_TV.h + 16} width={36} height={FEET - (MUSEUM_TV.y + MUSEUM_TV.h + 16)} fill="#5c6672" />
        <rect x={MUSEUM.tv - 110} y={FEET - 22} width={220} height={22} rx={8} fill="#5c6672" />
        <rect x={MUSEUM_TV.x - 16} y={MUSEUM_TV.y - 16} width={MUSEUM_TV.w + 32} height={MUSEUM_TV.h + 32} rx={16} fill="#23263a" />
        <rect x={MUSEUM_TV.x} y={MUSEUM_TV.y} width={MUSEUM_TV.w} height={MUSEUM_TV.h} rx={6} fill="#1f2b3a" />
      </g>
      <NeonGroup props={MUSEUM_NEON} />
    </BG>
    {children}
  </g>
);

// =================================================================== 9. TAFORALT CAVE
/** World 3800: dusk cave mouth (left) → campfire & grinding stone → rock shelf for skulls → framed cave photo. */
export const CAVE_W = 3800;
export const CAVE = { mouth: 580, fire: 1650, rock: 2050, shelf: 2650, frame: 3300 } as const;
export const CAVE_FRAME = { x: CAVE.frame - 220, y: 170, w: 440, h: 320 } as const;
const CAVE_NEON: readonly NeonProp[] = [
  pathProp("mouth", `M 140 780 Q 160 150 580 150 Q 980 150 1000 780`, [140, 150, 1000, 780], 1700, NEO.orange, 3.6),
  circleProp("fire", CAVE.fire, FEET - 120, 96, NEO.gold, 3.4),
  rectProp("frame", CAVE_FRAME.x - 18, CAVE_FRAME.y - 18, CAVE_FRAME.w + 36, CAVE_FRAME.h + 36, 10, NEO.cyan, 3.6),
];
export const TaforaltCave: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      {/* dusk sky behind cave mouth */}
      <rect x={-80} y={-80} width={1200} height={900} fill="#9bb0d4" stroke="none" />
      <rect x={-80} y={480} width={1200} height={340} fill="#f2c48c" stroke="none" />
      {/* warm mid-tone cave rock wall */}
      <path d={`M -80 -80 L ${CAVE_W + 80} -80 L ${CAVE_W + 80} 820 L 980 820 Q 960 170 580 170 Q 180 170 160 820 L -80 820 Z`} fill="#d8bc98" {...O} />
      <Floor x={-80} w={CAVE_W + 160} c="#b89872" />
      <g {...O}>
        {/* campfire */}
        <rect x={CAVE.fire - 70} y={FEET - 24} width={140} height={22} rx={8} fill={PAL.woodDark} />
        <path d={`M ${CAVE.fire - 54} ${FEET - 20} Q ${CAVE.fire - 30} ${FEET - 140} ${CAVE.fire} ${FEET - 170} Q ${CAVE.fire + 40} ${FEET - 130} ${CAVE.fire + 54} ${FEET - 20} Z`} fill={PAL.orange} />
        <path d={`M ${CAVE.fire - 28} ${FEET - 20} Q ${CAVE.fire} ${FEET - 110} ${CAVE.fire + 28} ${FEET - 20} Z`} fill={PAL.mustard} />
        {/* grinding stone */}
        <ellipse cx={CAVE.rock} cy={FEET - 40} rx={120} ry={46} fill="#9aa3ad" />
        {/* rock shelf for skulls */}
        <path d={`M ${CAVE.shelf - 260} 540 L ${CAVE.shelf + 260} 540 L ${CAVE.shelf + 240} 585 L ${CAVE.shelf - 240} 585 Z`} fill="#b0916d" />
        {/* framed cave photo */}
        <rect x={CAVE_FRAME.x - 12} y={CAVE_FRAME.y - 12} width={CAVE_FRAME.w + 24} height={CAVE_FRAME.h + 24} rx={8} fill={PAL.woodDark} />
        <rect x={CAVE_FRAME.x} y={CAVE_FRAME.y} width={CAVE_FRAME.w} height={CAVE_FRAME.h} fill={PAL.paper} />
      </g>
      <Glow x={CAVE.fire} y={FEET - 110} r={340} o={0.5} c="#ffd98c" />
      <NeonGroup props={CAVE_NEON} />
    </BG>
    {children}
  </g>
);

// =================================================================== 10. BATHROOM CLOSE
/** World 2800: close-up vanity sink + wide mirror + counter for Act 8's three mistakes. */
export const BATH_W = 2800;
export const BATH = { sink: 760, mirror: 1400, counter: 1960, cup: 2320 } as const;
const BATH_NEON: readonly NeonProp[] = [
  rectProp("mirror", BATH.mirror - 496, 94, 992, 412, 18, NEO.cyan, 4.0),
  rectProp("cup", BATH.cup - 54, FEET - 420, 108, 120, 10, NEO.green, 3.4),
  pathProp("faucet", `M ${BATH.sink - 30} ${FEET - 310} L ${BATH.sink - 30} ${FEET - 430} Q ${BATH.sink} ${FEET - 470} ${BATH.sink + 46} ${FEET - 420}`, [BATH.sink - 30, FEET - 470, BATH.sink + 46, FEET - 310], 260, NEO.blue, 3.2),
];
export const BathroomClose: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={BATH_W + 160} c="#d6ecea" />
      <Floor x={-80} w={BATH_W + 160} c="#bfd2d4" />
      <g {...O}>
        {/* wide mirror */}
        <rect x={BATH.mirror - 480} y={110} width={960} height={380} rx={16} fill="#9fb3c8" />
        <rect x={BATH.mirror - 462} y={128} width={924} height={344} rx={10} fill="#e3f5fc" />
        <path d={`M ${BATH.mirror - 340} 170 L ${BATH.mirror - 220} 290 M ${BATH.mirror - 280} 170 L ${BATH.mirror - 140} 310`} stroke="#ffffff" strokeWidth={12} opacity={0.65} />
        {/* vanity counter & sink */}
        <rect x={320} y={FEET - 300} width={2160} height={300} rx={12} fill="#eef1f4" />
        <rect x={280} y={FEET - 324} width={2240} height={32} rx={8} fill="#ffffff" />
        <path d={`M ${BATH.sink - 180} ${FEET - 324} Q ${BATH.sink} ${FEET - 280} ${BATH.sink + 180} ${FEET - 324} Z`} fill="#d7eef0" />
        <path d={`M ${BATH.sink} ${FEET - 324} L ${BATH.sink} ${FEET - 418} Q ${BATH.sink + 10} ${FEET - 450} ${BATH.sink + 42} ${FEET - 416}`} fill="none" stroke="#9aa3ad" strokeWidth={14} />
        {/* cup */}
        <rect x={BATH.cup - 36} y={FEET - 404} width={72} height={80} rx={8} fill={PAL.sky} />
      </g>
      <Glow x={BATH.mirror} y={290} r={420} o={0.35} c="#ffffff" />
      <NeonGroup props={BATH_NEON} />
    </BG>
    {children}
  </g>
);
