// Story 16 (Bed) — Part 2 worlds (Claude, 2026-12-02). Bright, calm, 2–4 hero props each, neon on hero props.
//  LAB (4300 wide): station A "for decades" — a narrow sleep-lab bed with wires · the monitor desk · a trash bin;
//    station B "2016 study" — a wide board (title, 35 volunteers, sessions calendar, MEG/MRI/PSG tiles, a photo frame that
//    is the dive gateway to the brain stage).
//  BRAIN stage (1920): a big top-view brain with live wave lines over each half + a side panel.
import React from "react";
import { INK, O, PAL } from "./cast";
import { T } from "./common";
import { clamp01, lerp } from "./kit";
import { NEO, NeonGroup, NeonProp, circleProp, rectProp } from "./neon";
import { FEET, Floor, Wall } from "./places";
import { L } from "./qa";

type Kids = { readonly children?: React.ReactNode };
const BG: React.FC<Kids> = ({ children }) => <L kind="bg">{children}</L>;

// ================================================================== LAB
export const LAB_W = 4300;
export const LAB = { bed: 560, desk: 1330, bin: 1720, host: 1850, tamaki: 2330, sasaki: 2560, board: 3330 } as const;
/** The monitor on the desk (world rect). */
export const MON = { x: LAB.desk - 230, y: 250, w: 460, h: 300 } as const;
/** The 2016 board (world rect). */
export const BOARD = { x: LAB.board - 680, y: 130, w: 1360, h: 680 } as const;
/** The photo frame on the board (Flow MEG scanner) = the dive gateway to the brain stage. */
export const SCAN_FRAME = { x: LAB.board + 360, y: 560, w: 440, h: 248 } as const;
const LAB_NEON: readonly NeonProp[] = [
  rectProp("monitor", MON.x - 14, MON.y - 14, MON.w + 28, MON.h + 28, 14, NEO.cyan, 3.4),
  rectProp("board", BOARD.x, BOARD.y, BOARD.w, BOARD.h, 22, NEO.orange, 3.8),
  rectProp("labbed", LAB.bed - 300, FEET - 250, 600, 90, 20, NEO.purple, 3.2),
];

export const LabWorld: React.FC<Kids & { readonly front?: React.ReactNode }> = ({ children, front }) => (
  <g>
    <BG>
      <Wall x={-80} w={LAB_W + 160} c="#d8ecf2" />
      <Floor x={-80} w={LAB_W + 160} c="#c9d6de" />
      {Array.from({ length: 24 }, (_, i) => (
        <path key={i} d={`M ${-80 + i * 190} 780 L ${-140 + i * 205} 1160`} stroke="#b7c6d0" strokeWidth={3} />
      ))}
      <rect x={-80} y={738} width={LAB_W + 160} height={42} fill="#f3f6f8" {...O} />
      <g {...O} strokeWidth={2.6}>
        {/* station A: narrow lab bed + wire box, red standby light */}
        <rect x={LAB.bed - 300} y={FEET - 250} width={600} height={90} rx={20} fill="#ffffff" />
        <rect x={LAB.bed - 300} y={FEET - 170} width={600} height={60} rx={10} fill="#9fb3c8" />
        <rect x={LAB.bed - 280} y={FEET - 110} width={24} height={110} fill="#7d8b99" />
        <rect x={LAB.bed + 256} y={FEET - 110} width={24} height={110} fill="#7d8b99" />
        <rect x={LAB.bed - 300} y={FEET - 330} width={40} height={180} rx={10} fill="#9fb3c8" />
        <rect x={LAB.bed + 330} y={FEET - 300} width={90} height={70} rx={10} fill={PAL.navy} />
        <circle cx={LAB.bed + 360} cy={FEET - 265} r={8} fill="#7cf2c3" />
        <circle cx={LAB.bed + 390} cy={FEET - 265} r={8} fill="#ff6b5b" />
        <path d={`M ${LAB.bed + 375} ${FEET - 230} L ${LAB.bed + 375} ${FEET}`} strokeWidth={6} />
        {/* desk + monitor */}
        <rect x={LAB.desk - 300} y={FEET - 300} width={600} height={34} rx={8} fill={PAL.wood} />
        <rect x={LAB.desk - 280} y={FEET - 266} width={30} height={266} fill={PAL.woodDark} />
        <rect x={LAB.desk + 250} y={FEET - 266} width={30} height={266} fill={PAL.woodDark} />
        <rect x={MON.x - 14} y={MON.y - 14} width={MON.w + 28} height={MON.h + 28} rx={14} fill="#2a2f40" />
        <rect x={MON.x} y={MON.y} width={MON.w} height={MON.h} rx={6} fill="#eef7ff" />
        <path d={`M ${LAB.desk} ${MON.y + MON.h + 14} L ${LAB.desk} ${FEET - 300}`} strokeWidth={10} />
        {/* trash bin */}
        <path d={`M ${LAB.bin - 70} ${FEET - 170} L ${LAB.bin + 70} ${FEET - 170} L ${LAB.bin + 56} ${FEET} L ${LAB.bin - 56} ${FEET} Z`} fill="#8fb8de" />
        <rect x={LAB.bin - 80} y={FEET - 186} width={160} height={22} rx={8} fill="#6f9bc4" />
        {/* station B: the 2016 board */}
        <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} rx={22} fill="#ffffff" />
        <rect x={SCAN_FRAME.x - SCAN_FRAME.w / 2 - 14} y={SCAN_FRAME.y - SCAN_FRAME.h / 2 - 14} width={SCAN_FRAME.w + 28} height={SCAN_FRAME.h + 28} rx={12} fill="#e8eef5" />
      </g>
      <NeonGroup props={LAB_NEON} />
    </BG>
    {children}
    {front}
  </g>
);

/** A sheet of paper (Night One data). */
export const DataSheet: React.FC<{ readonly x: number; readonly y: number; readonly rot?: number; readonly s?: number; readonly o?: number; readonly label?: string }> = ({ x, y, rot = 0, s = 1, o = 1, label = "NIGHT 1" }) =>
  o <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o} {...O} strokeWidth={2.4 / s}>
      <rect x={-60} y={-78} width={120} height={156} rx={6} fill="#ffffff" />
      <path d="M -40 -30 L 40 -30 M -40 -6 L 40 -6 M -40 18 L 24 18" stroke="#9fb3c8" strokeWidth={5 / s} />
      <path d="M -44 50 L -24 34 L -8 46 L 12 26 L 30 40 L 44 30" fill="none" stroke={PAL.coral} strokeWidth={4 / s} />
      <T x={0} y={-48} t={label} size={22} c={PAL.navy} />
    </g>
  );

// ================================================================== BRAIN stage
export const BRAIN_W = 1920;
export const BRAIN_C = { x: 700, y: 520, s: 1.35 } as const;
/** Side panel (wave meters, Flow clip). */
export const PANEL = { x: 1210, y: 150, w: 620, h: 640 } as const;
const BRAIN_NEON: readonly NeonProp[] = [circleProp("stage", BRAIN_C.x, BRAIN_C.y, 380, NEO.purple, 3.8), rectProp("panel", PANEL.x, PANEL.y, PANEL.w, PANEL.h, 24, NEO.cyan, 3.4)];

export const BrainStage: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={BRAIN_W + 160} c="#ece7ff" />
      <Floor x={-80} w={BRAIN_W + 160} c="#d9cfee" />
      <g {...O} strokeWidth={2.6}>
        <circle cx={BRAIN_C.x} cy={BRAIN_C.y} r={380} fill="#faf8ff" />
        <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx={24} fill="#ffffff" />
      </g>
      <NeonGroup props={BRAIN_NEON} />
    </BG>
    {children}
  </g>
);

/** Top view of a brain with a coloured half each side and a live wave line over each half.
 *  lc/rc = hemisphere colours; la/ra = wave amplitude (px), lf/rf = waves per second, sync 1 = both waves in phase. */
export const WaveBrain: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly now: number; readonly lc: string; readonly rc: string; readonly la: number; readonly ra: number; readonly lf: number; readonly rf: number; readonly eye?: number; readonly zz?: number }> = ({
  x,
  y,
  s,
  now,
  lc,
  rc,
  la,
  ra,
  lf,
  rf,
  eye = 0,
  zz = 0,
}) => {
  const wave = (x0: number, x1: number, amp: number, f: number, ph: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const xx = lerp(x0, x1, i / 40);
      pts.push(`${i ? "L" : "M"} ${xx.toFixed(1)} ${(Math.sin((i / 40) * Math.PI * 2 * 1.5 - now * f * Math.PI * 2 + ph) * amp).toFixed(1)}`);
    }
    return pts.join(" ");
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={3 / s}>
      <path d="M -6 -170 Q -120 -190 -190 -110 Q -240 -30 -200 70 Q -150 170 -6 160 Z" fill={lc} />
      <path d="M 6 -170 Q 120 -190 190 -110 Q 240 -30 200 70 Q 150 170 6 160 Z" fill={rc} />
      <g fill="none" strokeWidth={3 / s} stroke="#8a4a63" opacity={0.45}>
        <path d="M -150 -90 Q -110 -60 -150 -30 Q -110 0 -150 40 M -70 -130 Q -40 -80 -80 -40 Q -40 10 -80 60 Q -50 100 -90 130" />
        <path d="M 150 -90 Q 110 -60 150 -30 Q 110 0 150 40 M 70 -130 Q 40 -80 80 -40 Q 40 10 80 60 Q 50 100 90 130" />
      </g>
      <path d={wave(-190, -20, la, lf, 0)} fill="none" stroke="#ffffff" strokeWidth={9 / s} strokeLinecap="round" />
      <path d={wave(-190, -20, la, lf, 0)} fill="none" stroke={PAL.navy} strokeWidth={4.5 / s} strokeLinecap="round" />
      <path d={wave(20, 190, ra, rf, 0)} fill="none" stroke="#ffffff" strokeWidth={9 / s} strokeLinecap="round" />
      <path d={wave(20, 190, ra, rf, 0)} fill="none" stroke={PAL.navy} strokeWidth={4.5 / s} strokeLinecap="round" />
      {eye > 0.01 && (
        <g opacity={clamp01(eye)}>
          <ellipse cx={-100} cy={-95} rx={40} ry={24} fill="#ffffff" />
          <circle cx={-100 + 8 * Math.sin(now * 2)} cy={-95} r={13} fill={INK} stroke="none" />
        </g>
      )}
      {zz > 0.01 &&
        [0, 1, 2].map((i) => <T key={i} x={110 + i * 28} y={-100 - i * 32 - ((now * 18) % 18)} t="Z" size={30 + i * 8} c="#3d58c9" o={clamp01(zz)} />)}
    </g>
  );
};

/** A horizontal depth meter: how deep a hemisphere sleeps (0–1). */
export const DepthMeter: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly v: number; readonly c: string; readonly label: string; readonly o?: number }> = ({ x, y, w, v, c, label, o = 1 }) =>
  o <= 0.01 ? null : (
    <g opacity={o}>
      <T x={x} y={y - 18} t={label} size={32} c={PAL.navy} anchor="start" />
      <rect x={x} y={y} width={w} height={44} rx={14} fill="#eef1f7" {...O} strokeWidth={2.4} />
      <rect x={x + 4} y={y + 4} width={Math.max(0, (w - 8) * clamp01(v))} height={36} rx={11} fill={c} stroke="none" />
    </g>
  );
