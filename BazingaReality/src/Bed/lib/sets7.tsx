// Story 16 (Bed) — Part 7 pieces (Claude, 2026-12-02).
//  FOAM LAB (5400): SENSORS station (skin + pressure sensors on a foam block; even pressure numbs them) · TRENCH station
//  (memory foam like wet sand, a body-shaped trench; the half-twisted sleeper frozen for hours) · STUDY station (2021: a
//  night camera over a bed, two groups, relative bars — no numbers). TETLEY world (5600): JOURNAL station (BMJ 2000 card,
//  name card, primates + nomads) · NEST station (a mountain gorilla in a leafy nest, head on its forearm; NO down pillow) ·
//  FLOOR vs FOAM station (a ground sleeper seen from above; ribs + floor counter-pressure vs ribs sinking into foam).
import React from "react";
import { INK, O, PAL } from "./cast";
import { T } from "./common";
import { clamp01 } from "./kit";
import { NEO, NeonGroup, NeonProp, circleProp, rectProp } from "./neon";
import { Floor, Wall } from "./places";
import { L } from "./qa";

type Kids = { readonly children?: React.ReactNode };
const BG: React.FC<Kids> = ({ children }) => <L kind="bg">{children}</L>;
const SKIN = "#ffd9c0";

// ================================================================== FOAM LAB
export const FOAM_W = 5400;
// stations spaced so a held shot (zoom 1.1 → 1745 px) never shows a sliver of the neighbouring board
export const FOAM = { sensors: 900, trench: 2600, study: 4300 } as const;
const FOAM_NEON: readonly NeonProp[] = [
  rectProp("sensors", FOAM.sensors - 700, 140, 1400, 700, 24, NEO.blue, 3.6),
  rectProp("trench", FOAM.trench - 760, 140, 1520, 700, 24, NEO.orange, 3.6),
  rectProp("study-screen", FOAM.study - 250, 220, 500, 300, 16, NEO.pink, 3.6),
];
export const FoamLab: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={FOAM_W + 160} c="#fdf3e7" />
      <Floor x={-80} w={FOAM_W + 160} c="#e3cdb0" />
      <g {...O} strokeWidth={2.8}>
        <rect x={FOAM.sensors - 700} y={140} width={1400} height={700} rx={24} fill="#ffffff" />
        <rect x={FOAM.trench - 760} y={140} width={1520} height={700} rx={24} fill="#fff6ea" />
        <rect x={FOAM.study - 760} y={140} width={1520} height={700} rx={24} fill="#f1f4fb" />
        {/* the study's monitor screen (gateway to the Tetley world) */}
        <rect x={FOAM.study - 250} y={220} width={500} height={300} rx={16} fill="#2a2f40" />
      </g>
      <NeonGroup props={FOAM_NEON} />
    </BG>
    {children}
  </g>
);
/** Skin (pink band) over a foam block with sensor dots; `numb` 0–1 greys them, `even` 0–1 spreads the pressure arrows. */
export const SkinSensors: React.FC<{ readonly x: number; readonly y: number; readonly numb: number; readonly even: number; readonly now: number }> = ({ x, y, numb, even, now }) => (
  <g {...O} strokeWidth={2.6}>
    <rect x={x - 460} y={y + 70} width={920} height={130} rx={18} fill="#f7f0ff" />
    {Array.from({ length: 9 }, (_, i) => (
      <path key={`f${i}`} d={`M ${x - 420 + i * 105} ${y + 110} q 20 18 40 0 q 20 -18 40 0`} fill="none" stroke="#d8c8f0" strokeWidth={5} />
    ))}
    <rect x={x - 460} y={y} width={920} height={70} rx={20} fill="#f6c6a8" />
    {Array.from({ length: 7 }, (_, i) => {
      const sx = x - 360 + i * 120;
      const lit = numb < 0.5 ? (Math.sin(now * 5 + i) > 0 ? 1 : 0.6) : 0;
      return (
        <g key={i}>
          <circle cx={sx} cy={y + 36} r={16} fill={lit ? "#ffd23f" : "#c9ccd6"} opacity={lit ? 1 : 0.8} />
          {/* pressure arrows: uneven (one big) → even (all small) */}
          <path d={`M ${sx} ${y - 110 + (i === 3 ? 0 : 50 * (1 - even))} L ${sx} ${y - 20}`} stroke={PAL.coral} strokeWidth={i === 3 ? 12 - 6 * even : 6} strokeLinecap="round" />
          <path d={`M ${sx - 14} ${y - 36} L ${sx} ${y - 16} L ${sx + 14} ${y - 36}`} stroke={PAL.coral} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);
/** A memory-foam block with a body-shaped trench pressed into it; `depth` 0–1. */
export const FoamTrench: React.FC<{ readonly x: number; readonly y: number; readonly depth: number }> = ({ x, y, depth }) => {
  const d = 80 * clamp01(depth);
  return (
    <g {...O} strokeWidth={3}>
      <path
        d={`M ${x - 560} ${y} L ${x - 420} ${y} Q ${x - 400} ${y + d} ${x - 300} ${y + d} L ${x + 300} ${y + d * 0.9} Q ${x + 420} ${y + d * 0.8} ${x + 440} ${y} L ${x + 560} ${y} L ${x + 560} ${y + 180} L ${x - 560} ${y + 180} Z`}
        fill="#f2e3c6"
      />
      {Array.from({ length: 14 }, (_, i) => (
        <circle key={i} cx={x - 520 + i * 80} cy={y + 140 + (i % 2) * 14} r={5} fill="#d9c49c" stroke="none" />
      ))}
    </g>
  );
};
/** A night camera on a stand (overnight video monitoring). */
export const NightCam: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly now: number }> = ({ x, y, p, now }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={3}>
      <path d="M 0 40 L 0 220 M -50 220 L 50 220" strokeWidth={8} />
      <rect x={-70} y={-30} width={130} height={70} rx={12} fill="#5a5f73" />
      <circle cx={60} cy={5} r={26} fill="#2a2f40" />
      <circle cx={60} cy={5} r={12} fill="#7fd1ff" />
      <circle cx={-46} cy={-12} r={7} fill={Math.sin(now * 4) > 0 ? "#ff4d4d" : "#7a2020"} stroke="none" />
    </g>
  );
/** A relative bar pair (no numbers): label on top, two bars with their group names. */
export const RelBars: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly a: number; readonly b: number; readonly p: number }> = ({ x, y, t, a, b, p }) =>
  p <= 0.01 ? null : (
    <g opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.4}>
      <T x={x} y={y} t={t} size={30} c={PAL.navy} />
      <rect x={x - 300} y={y + 24} width={600} height={34} rx={10} fill="#eef1f7" />
      <rect x={x - 296} y={y + 28} width={592 * clamp01(a)} height={26} rx={8} fill="#e0601f" stroke="none" />
      <rect x={x - 300} y={y + 70} width={600} height={34} rx={10} fill="#eef1f7" />
      <rect x={x - 296} y={y + 74} width={592 * clamp01(b)} height={26} rx={8} fill={PAL.blue} stroke="none" />
    </g>
  );

// ================================================================== TETLEY world
export const TET_W = 5600;
// spaced so held shots never overlap; wall-colour borders at 1800 / 3600 sit outside every held shot
export const TET = { journal: 900, nest: 2700, floor: 4500 } as const;
const TET_NEON: readonly NeonProp[] = [
  rectProp("journal", TET.journal - 700, 140, 1400, 700, 24, NEO.gold, 3.6),
  circleProp("moon", TET.nest + 520, 260, 70, NEO.blue, 3.6),
  rectProp("floor", TET.floor - 780, 140, 1560, 700, 24, NEO.purple, 3.6),
];
export const TetleyWorld: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={TET.journal + 980} c="#f4efe6" />
      <Floor x={-80} w={TET.journal + 980} c="#d9c7aa" />
      {/* forest night for the nest station */}
      <Wall x={TET.journal + 900} w={1800} c="#cfe3d2" />
      <Floor x={TET.journal + 900} w={1800} c="#8fb67f" />
      <Wall x={TET.nest + 900} w={TET_W - TET.nest - 820} c="#efeaf7" />
      <Floor x={TET.nest + 900} w={TET_W - TET.nest - 820} c="#cbbfd9" />
      <g {...O} strokeWidth={2.8}>
        <rect x={TET.journal - 700} y={140} width={1400} height={700} rx={24} fill="#ffffff" />
        <rect x={TET.floor - 780} y={140} width={1560} height={700} rx={24} fill="#ffffff" />
        {[-560, -260, 300, 600].map((dx, i) => (
          <g key={dx}>
            <rect x={TET.nest + dx - 18} y={140 + (i % 2) * 60} width={36} height={680 - (i % 2) * 60} fill="#7a5a3a" />
            <circle cx={TET.nest + dx} cy={150 + (i % 2) * 60} r={110} fill="#5fa548" />
          </g>
        ))}
        <circle cx={TET.nest + 520} cy={260} r={70} fill="#fff6c4" />
      </g>
      <NeonGroup props={TET_NEON} />
    </BG>
    {children}
  </g>
);
/** The journal card: "BRITISH MEDICAL JOURNAL · 2000" (a plain card, no masthead copy). */
export const JournalCard: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={3}>
      <rect x={-170} y={-220} width={340} height={440} rx={14} fill="#fdfbf6" />
      <rect x={-170} y={-220} width={340} height={90} rx={14} fill="#3d58c9" />
      <T x={0} y={-160} t="BRITISH" size={30} c="#ffffff" />
      <T x={0} y={-60} t="MEDICAL" size={38} c={PAL.navy} />
      <T x={0} y={-10} t="JOURNAL" size={38} c={PAL.navy} />
      {[40, 80, 120, 160].map((dy) => (
        <path key={dy} d={`M -120 ${dy} L 120 ${dy}`} stroke="#c9ccd6" strokeWidth={8} strokeLinecap="round" />
      ))}
      <T x={0} y={205} t="2000" size={34} c="#e0601f" />
    </g>
  );
/** A mountain gorilla lying on its side in a leaf nest, head resting on its forearm (generic drawing). */
export const GorillaNest: React.FC<{ readonly x: number; readonly y: number; readonly now: number }> = ({ x, y, now }) => {
  const br = 1 + 0.02 * Math.sin(now * 1.6);
  return (
    <g {...O} strokeWidth={3}>
      {/* nest */}
      <ellipse cx={x} cy={y + 40} rx={360} ry={70} fill="#6fa64f" />
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} d={`M ${x - 330 + i * 44} ${y + 50} q 14 -60 34 -40`} fill="#7fc25a" strokeWidth={2.4} />
      ))}
      {/* body */}
      <g transform={`translate(${x + 20} ${y - 30}) scale(1 ${br})`}>
        <ellipse cx={0} cy={0} rx={210} ry={95} fill="#3b3a3f" />
        <ellipse cx={170} cy={30} rx={90} ry={60} fill="#3b3a3f" />
      </g>
      {/* forearm under the head */}
      <path d={`M ${x - 120} ${y + 20} L ${x - 290} ${y + 26}`} stroke={INK} strokeWidth={58} strokeLinecap="round" />
      <path d={`M ${x - 120} ${y + 20} L ${x - 290} ${y + 26}`} stroke="#3b3a3f" strokeWidth={52} strokeLinecap="round" />
      {/* head */}
      <circle cx={x - 250} cy={y - 50} r={74} fill="#3b3a3f" />
      <ellipse cx={x - 266} cy={y - 34} rx={46} ry={38} fill="#8a7d74" />
      <path d={`M ${x - 290} ${y - 62} q 10 6 20 0 M ${x - 252} ${y - 62} q 10 6 20 0`} fill="none" stroke={INK} strokeWidth={3} />
      <path d={`M ${x - 278} ${y - 22} q 12 6 24 0`} fill="none" stroke={INK} strokeWidth={3} />
    </g>
  );
};
/** A down pillow icon. */
export const DownPillow: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={3}>
      <path d="M -110 -30 Q -120 -64 -80 -66 Q 0 -80 80 -66 Q 120 -64 110 -30 Q 126 10 110 40 Q 0 62 -110 40 Q -126 10 -110 -30 Z" fill="#ffffff" />
      <path d="M -60 -10 q 10 -14 20 0 M 20 6 q 10 -14 20 0" fill="none" stroke="#c9d3dd" strokeWidth={3} />
    </g>
  );
/** A ground sleeper SEEN FROM ABOVE on a mat: lying on the side, cheek on a forearm, lower shoulder forward, hips + knees
 *  bent. `tags` 0–1 shows the highlight rings. */
export const GroundSleeper: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly now: number; readonly shirt?: string }> = ({ x, y, s = 1, now, shirt = "#e07a5f" }) => {
  const br = 1 + 0.025 * Math.sin(now * 1.6);
  const seg = (d: string, w: number, c: string) => (
    <g>
      <path d={d} fill="none" stroke={INK} strokeWidth={w + 6} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-460} y={-170} width={920} height={340} rx={30} fill="#e9d8b4" stroke={INK} strokeWidth={3} />
      {/* thighs bent forward (down = the front), shins back */}
      {seg("M 90 -10 L 260 110 L 400 20", 74, PAL.navy)}
      {/* torso */}
      <g transform={`scale(1 ${br})`}>{seg("M -200 -20 L 90 -10", 120, shirt)}</g>
      {/* lower arm forward under the head, upper arm resting */}
      {seg("M -190 30 L -330 70 L -380 -10", 40, shirt)}
      {seg("M -170 -60 L -40 40", 40, shirt)}
      {/* head on the forearm */}
      <circle cx={-350} cy={-40} r={64} fill={SKIN} stroke={INK} strokeWidth={3} />
      <path d="M -404 -70 Q -380 -116 -320 -100 Q -290 -84 -296 -60 Q -340 -84 -404 -70 Z" fill="#3b2a20" stroke={INK} strokeWidth={2.4} />
      <path d="M -372 -36 q 8 5 16 0" fill="none" stroke={INK} strokeWidth={3} />
    </g>
  );
};
/** Ribs against a surface: firm floor (counter-pressure arrows up into the spine) or soft foam (ribs sink, nothing pushes
 *  back). `breath` = the breathing phase 0–1. */
export const RibsOnSurface: React.FC<{ readonly x: number; readonly y: number; readonly soft: boolean; readonly breath: number; readonly arrows: number }> = ({ x, y, soft, breath, arrows }) => {
  const sink = soft ? 46 + 14 * breath : 0;
  const push = soft ? 0 : 10 * breath;
  return (
    <g {...O} strokeWidth={3}>
      {soft ? (
        <path d={`M ${x - 300} ${y} L ${x - 190} ${y} Q ${x} ${y + sink * 1.6} ${x + 190} ${y} L ${x + 300} ${y} L ${x + 300} ${y + 150} L ${x - 300} ${y + 150} Z`} fill="#f7f0ff" />
      ) : (
        <rect x={x - 300} y={y} width={600} height={60} rx={8} fill="#c49d72" />
      )}
      <g transform={`translate(${x} ${y - 120 + sink - push})`}>
        {/* spine (vertebrae) across the top, ribs arching down to the surface */}
        {[-150, -100, -50, 0, 50, 100, 150].map((dx) => (
          <rect key={dx} x={dx - 20} y={-30} width={40} height={30} rx={8} fill="#fff3e2" />
        ))}
        {[-120, -60, 0, 60, 120].map((dx) => (
          <path key={`r${dx}`} d={`M ${dx} 0 Q ${dx - 30} 70 ${dx - 6} ${116 * (1 + 0.03 * breath)}`} fill="none" stroke="#f0e2c8" strokeWidth={14} />
        ))}
      </g>
      {!soft &&
        arrows > 0.01 &&
        [-120, 0, 120].map((dx) => (
          <g key={`a${dx}`} opacity={clamp01(arrows) * (0.5 + 0.5 * breath)}>
            <path d={`M ${x + dx + 40} ${y - 10} L ${x + dx + 40} ${y - 120}`} stroke={PAL.blue} strokeWidth={8} strokeLinecap="round" />
            <path d={`M ${x + dx + 24} ${y - 100} L ${x + dx + 40} ${y - 124} L ${x + dx + 56} ${y - 100}`} stroke={PAL.blue} strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
        ))}
    </g>
  );
};
