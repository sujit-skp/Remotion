// Story 17 · Part 2 worlds.
//  WALL — the accounts wall (booth colours): Bea's sheet (brown) left, Vic's sheet (blue) right, three chips under each
//         (SEQUENCE / SPEED / HANDS), a colour polaroid of the street pinned top-right (gateway back to the street), the
//         host's spot under it.
//  VIC SKETCH — Vic's account in blue pencil, seen from HIS side of the road: everything mirrored (the van drives LEFT
//         into the parked car), the cyclist rides in the lane BEHIND the van (hidden while passing), Vic big in the
//         foreground at the bus-stop pole, the far side of the road = blank paper.
import React from "react";
import { INK, O, PAL, PENCIL } from "./cast";
import { T } from "./common";
import { NEO, NeonGroup, NeonProp, circleProp, pathProp, rectProp } from "./neon";
import { L } from "./qa";
import { CAR, Hatchback, StreetState, Van } from "./street";

// ================================================================== WALL
export const WALL_W = 1920;
export const SHEET_B = { x: 120, y: 150, w: 680, h: 382 } as const;
export const SHEET_V = { x: 880, y: 150, w: 680, h: 382 } as const;
export const POLA = { x: 1612, y: 120, w: 250, h: 150 } as const; // photo area of the polaroid
export const WALL_HOST_X = 1735;

/** The wall: lavender wall + floor, two pinned sheets (content drawn by bea/vic in a 1920×1080 viewBox), polaroid. */
export const AccountsWall: React.FC<{ readonly bea: React.ReactNode; readonly vic: React.ReactNode; readonly photo: React.ReactNode; readonly children?: React.ReactNode }> = ({ bea, vic, photo, children }) => {
  const sheet = (r: { x: number; y: number; w: number; h: number }, c: string, content: React.ReactNode, rot: number) => (
    <g transform={`rotate(${rot} ${r.x + r.w / 2} ${r.y + r.h / 2})`}>
      <rect x={r.x - 14 + 8} y={r.y - 14 + 10} width={r.w + 28} height={r.h + 28} rx={6} fill="#000" opacity={0.14} stroke="none" />
      <rect x={r.x - 14} y={r.y - 14} width={r.w + 28} height={r.h + 28} rx={6} fill={PENCIL.paper} stroke={c} strokeWidth={4} />
      <svg x={r.x} y={r.y} width={r.w} height={r.h} viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" overflow="hidden">
        {content}
      </svg>
      <circle cx={r.x + r.w / 2} cy={r.y - 2} r={13} fill="#e0402f" stroke={INK} strokeWidth={2} />
    </g>
  );
  return (
    <g>
      <L kind="bg">
        <rect x={-100} y={-100} width={WALL_W + 200} height={1020} fill="#d9cbe6" stroke="none" />
        <rect x={-100} y={-100} width={WALL_W + 200} height={60} fill="#c9b8dc" stroke="none" />
        <rect x={-100} y={905} width={WALL_W + 200} height={300} fill="#b48a64" stroke="none" />
        <rect x={-100} y={905} width={WALL_W + 200} height={10} fill="#8f6a48" stroke="none" />
      </L>
      <NeonGroup props={WALL_NEON} />
      <L kind="props">
        {sheet(SHEET_B, PENCIL.bea, bea, 0)}
        {sheet(SHEET_V, PENCIL.vic, vic, 0)}
        {/* polaroid of the street (colour) */}
        <g transform={`rotate(3 ${POLA.x + POLA.w / 2} ${POLA.y + POLA.h / 2})`}>
          <rect x={POLA.x - 14} y={POLA.y - 14} width={POLA.w + 28} height={POLA.h + 58} rx={4} fill="#ffffff" {...O} strokeWidth={2.4} />
          <svg x={POLA.x} y={POLA.y} width={POLA.w} height={POLA.h} viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" overflow="hidden">
            {photo}
          </svg>
          <rect x={POLA.x} y={POLA.y} width={POLA.w} height={POLA.h} fill="none" stroke={INK} strokeWidth={2} />
          <circle cx={POLA.x + POLA.w / 2} cy={POLA.y - 6} r={11} fill={PAL.blue} stroke={INK} strokeWidth={2} />
        </g>
      </L>
      {children}
    </g>
  );
};

/** A rectangle rotated by `deg` round its centre, as a neon path (the polaroid hangs at 3°). */
const rotRectProp = (id: string, x: number, y: number, w: number, h: number, deg: number, color: string, tube: number): NeonProp => {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const a = (deg * Math.PI) / 180;
  const pt = (px: number, py: number) => [cx + (px - cx) * Math.cos(a) - (py - cy) * Math.sin(a), cy + (px - cx) * Math.sin(a) + (py - cy) * Math.cos(a)];
  const c = [pt(x, y), pt(x + w, y), pt(x + w, y + h), pt(x, y + h)];
  const xs = c.map((q) => q[0]);
  const ys = c.map((q) => q[1]);
  const d = `M ${c.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" L ")} Z`;
  return pathProp(id, d, [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], 2 * (w + h), color, tube);
};
/** Wall neon (mandatory, user 2026-12-09): a tube round each pinned sheet (the witness's colour family) + the polaroid. */
const WALL_NEON: readonly NeonProp[] = [
  rectProp("sheet-bea", SHEET_B.x - 24, SHEET_B.y - 24, SHEET_B.w + 48, SHEET_B.h + 48, 12, NEO.orange, 3.4),
  rectProp("sheet-vic", SHEET_V.x - 24, SHEET_V.y - 24, SHEET_V.w + 48, SHEET_V.h + 48, 12, NEO.blue, 3.4),
  rotRectProp("polaroid", POLA.x - 22, POLA.y - 22, POLA.w + 44, POLA.h + 74, 3, NEO.pink, 3.2),
];

/** A chip under a sheet: label + a pencil ✗ (blank) or a "!" (an opinion arrived). */
export const RowChip: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly c: string; readonly p: number; readonly mark: "x" | "!"; readonly hi?: number }> = ({ x, y, t, c, p, mark, hi = 0 }) => {
  if (p <= 0.01) return null;
  const w = 300;
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)})`} opacity={Math.min(1, p * 1.6)}>
        {hi > 0.01 && <rect x={-w / 2 - 10} y={-40} width={w + 20} height={80} rx={20} fill="#ffd23f" opacity={0.5 * hi} stroke="none" />}
        <rect x={-w / 2} y={-30} width={w} height={60} rx={14} fill={PENCIL.paper} stroke={c} strokeWidth={3} />
        <T x={-w / 2 + 24} y={12} t={t} size={32} c={c} anchor="start" />
        <rect x={w / 2 - 62} y={-20} width={40} height={40} rx={6} fill="#ffffff" stroke={c} strokeWidth={3} strokeDasharray={mark === "x" ? "6 5" : undefined} />
        {mark === "x" ? <T x={w / 2 - 42} y={12} t="?" size={30} c={c} /> : <T x={w / 2 - 42} y={14} t="!" size={36} c="#e0601f" />}
      </g>
    </L>
  );
};

// ================================================================== VIC SKETCH (plain colours; the act wraps it in the blue pencil filter)
export const VIC = {
  lane: 740, // van wheels
  far: 680, // cyclist's lane (behind the van, from Vic's side)
  car: { front: 330 }, // mirrored car: front (left end) at 330, rear at 330 + CAR.len
  vic: 1560,
  pole: 1780,
  feet: 1000,
} as const;
export const VIC_CAR_REAR = VIC.car.front + CAR.len;

/** The van seen from the other side: drives LEFT; `x` = its front (left end). */
export const VanMirror: React.FC<{ readonly x: number; readonly y: number; readonly spin?: number }> = ({ x, y, spin = 0 }) => (
  <g transform={`translate(${x} 0) scale(-1 1)`}>
    <Van fx={0} y={y} spin={spin} driver={false} blankCab />
  </g>
);
/** The parked car seen from the other side: front at x, rear (where the van touches) at x + CAR.len. */
export const CarMirror: React.FC<{ readonly x: number; readonly y: number; readonly s: StreetState }> = ({ x, y, s }) => (
  <g transform={`translate(${x + CAR.len + CAR.rear} 0) scale(-1 1)`}>
    <Hatchback rear={CAR.rear} y={y} hub={{ ...s.hubcap, on: true }} dent={1} />
  </g>
);

/** The far side of the road as Vic has it: nothing but paper + a dashed edge. */
export const VicGround: React.FC = () => (
  <L kind="props">
    <g>
      <path d={`M -100 ${VIC.far - 150} L 2020 ${VIC.far - 150}`} stroke={INK} strokeWidth={3} strokeDasharray="16 12" />
      <path d={`M -100 ${VIC.lane + 30} L 2020 ${VIC.lane + 30}`} stroke={INK} strokeWidth={3} />
      <path d={`M -100 ${VIC.feet - 60} L 2020 ${VIC.feet - 60}`} stroke={INK} strokeWidth={3} />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={i * 210} y={VIC.lane - 104} width={110} height={8} rx={4} fill={INK} opacity={0.5} stroke="none" />
      ))}
      {/* bus-stop pole + sign beside Vic */}
      <rect x={VIC.pole - 6} y={360} width={12} height={VIC.feet - 360} fill={INK} stroke="none" />
      <circle cx={VIC.pole} cy={350} r={46} fill="#ffffff" stroke={INK} strokeWidth={3} />
      <T x={VIC.pole} y={364} t="BUS" size={34} c={INK} />
    </g>
    <NeonGroup props={VIC_NEON} />
  </L>
);
/** Vic's account neon: a ring round his bus sign + a strip along the pavement edge (behind his feet). */
const VIC_NEON: readonly NeonProp[] = [
  circleProp("vic-bus", VIC.pole, 350, 58, NEO.pink, 3.4),
  pathProp("vic-kerb", `M 40 ${VIC.feet - 60} L 1300 ${VIC.feet - 60}`, [40, VIC.feet - 66, 1300, VIC.feet - 54], 1260, NEO.cyan, 3.2),
];

/** An egg carton, one egg cracked (the afternoon's only serious injury). Centre (x, y). */
export const EggCarton: React.FC<{ readonly x: number; readonly y: number; readonly crack: number }> = ({ x, y, crack }) => (
  <L kind="props">
    <g transform={`translate(${x} ${y})`}>
      <rect x={-170} y={-10} width={340} height={80} rx={14} fill="#e8d9b5" {...O} strokeWidth={3} />
      {[-120, -40, 40, 120].map((cx, i) => (
        <g key={cx}>
          <ellipse cx={cx} cy={-6} rx={34} ry={40} fill="#fff8ea" {...O} strokeWidth={2.6} />
          {i === 2 && crack > 0.01 && (
            <g opacity={crack}>
              <path d={`M ${cx - 30} -14 l 14 10 l 10 -14 l 12 12 l 12 -10 l 10 8`} fill="none" stroke={INK} strokeWidth={3} />
              <path d={`M ${cx + 8} 30 q 6 ${20 * crack} 2 ${36 * crack}`} stroke="#e9c46a" strokeWidth={8} strokeLinecap="round" fill="none" />
            </g>
          )}
        </g>
      ))}
    </g>
  </L>
);
