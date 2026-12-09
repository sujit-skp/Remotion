// Story 17 · Part 1 worlds.
//  BOOTH  — the replay booth (opening): a big monitor showing the street, the REPLAY button on the desk with a hand over
//           it, the host's spot left of the monitor, and a cork board to the right (detail + confidence card, the beacon
//           question, the sealed envelope).
//  PENCIL — the account look: a whole world drawn through an SVG filter that turns every colour into one pencil colour
//           on cream paper (Bea = brown, Vic = blue, Neil = green). Places a witness has no information about stay blank
//           paper (dashed outline) — script: "Leave blank paper where each person has no information."
//  BEA SKETCH — Bea's account: the bakery inside (x 0–1920: counter + bread stack, Dad on the stepladder under the
//           optimist's shelf, the window) and the pavement outside (x 1920–3840: van against the car, pharmacy sign).
import React from "react";
import { INK, O, PAL, PENCIL } from "./cast";
import { T } from "./common";
import { L } from "./qa";
import { CAR, STREET_W, Street, StreetState, Van, Y, streetNeon } from "./street";
import { NEO, NeonGroup, NeonProp, rectProp } from "./neon";

// ================================================================== BOOTH
export const BOOTH_W = 1920;
export const MON = { x: 300, y: 70, w: 960, h: 540 } as const;
export const DESK_Y = 760;
export const BTN = { x: 200, y: 722 } as const;
export const BOARD = { x: 1490, y: 110, w: 390, h: 600 } as const;
export const HOST_X = 1395;

/** The REPLAY button (big red dome on a grey base); `press` 0–1 squashes it. */
export const ReplayButton: React.FC<{ readonly x: number; readonly y: number; readonly press?: number; readonly glow?: number }> = ({ x, y, press = 0, glow = 0 }) => (
  <L kind="props">
    <g transform={`translate(${x} ${y})`}>
      {glow > 0.01 && <ellipse cx={0} cy={-34} rx={120} ry={70} fill="#ffcf73" opacity={0.45 * glow} stroke="none" />}
      <rect x={-110} y={-6} width={220} height={44} rx={14} fill="#5b5f6b" {...O} strokeWidth={3} />
      <path d={`M -82 -4 Q -82 ${-74 + 26 * press} 0 ${-74 + 26 * press} Q 82 ${-74 + 26 * press} 82 -4 Z`} fill="#e0402f" {...O} strokeWidth={3} />
      <path d={`M -50 ${-44 + 16 * press} Q -30 ${-62 + 20 * press} 6 ${-64 + 22 * press}`} stroke="#ffffff" strokeWidth={8} opacity={0.55} fill="none" strokeLinecap="round" />
      <T x={0} y={30} t="REPLAY" size={30} c="#ffffff" />
    </g>
  </L>
);

/** A big cartoon hand coming in from the LEFT edge (mirrored), index finger hovering down at (x, y). */
export const HoverHand: React.FC<{ readonly x: number; readonly y: number; readonly o?: number }> = ({ x, y, o = 1 }) =>
  o <= 0.01 ? null : (
    <L kind="cast">
      <g transform={`translate(${x} ${y}) scale(-1 1)`} opacity={o}>
        <path d="M 60 -60 L 700 -120 L 700 30 L 70 10 Z" fill="#f4c7a1" {...O} strokeWidth={3} />
        <path d="M 520 -110 L 700 -126 L 700 36 L 520 22 Z" fill="#5b8fd6" {...O} strokeWidth={3} />
        <ellipse cx={70} cy={-26} rx={70} ry={52} fill="#f4c7a1" {...O} strokeWidth={3} />
        <path d="M 22 -40 L -6 28 Q -12 44 4 46 Q 18 48 22 32 L 44 -20" fill="#f4c7a1" {...O} strokeWidth={3} />
        <path d="M 60 -72 q -30 -10 -36 14 M 96 -74 q -30 -12 -38 12 M 126 -66 q -26 -10 -32 12" fill="none" stroke={INK} strokeWidth={2.4} />
      </g>
    </L>
  );

/** The booth: wall, floor, monitor (content drawn by `screen` inside the 1920×1080 viewBox), desk, cork board. */
export const BoothWorld: React.FC<{ readonly screen: React.ReactNode; readonly photo?: boolean; readonly children?: React.ReactNode }> = ({ screen, photo = false, children }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={BOOTH_W + 200} height={DESK_Y + 160} fill="#d9cbe6" stroke="none" />
      <rect x={-100} y={-100} width={BOOTH_W + 200} height={60} fill="#c9b8dc" stroke="none" />
      <rect x={-100} y={905} width={BOOTH_W + 200} height={300} fill="#b48a64" stroke="none" />
      <rect x={-100} y={905} width={BOOTH_W + 200} height={10} fill="#8f6a48" stroke="none" />
    </L>
    {/* monitor */}
    <L kind="props">
      <rect x={MON.x - 26} y={MON.y - 26} width={MON.w + 52} height={MON.h + 52} rx={22} fill="#2b2d33" {...O} strokeWidth={3} />
      <rect x={MON.x + MON.w / 2 - 60} y={MON.y + MON.h + 26} width={120} height={DESK_Y - (MON.y + MON.h + 26)} fill="#4a4e5a" stroke={INK} strokeWidth={2} />
    </L>
    <svg x={MON.x} y={MON.y} width={MON.w} height={MON.h} viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" overflow="hidden">
      {screen}
    </svg>
    {/* desk */}
    <L kind="props">
      <rect x={90} y={DESK_Y} width={1280} height={40} rx={10} fill="#a9744f" {...O} strokeWidth={3} />
      <rect x={130} y={DESK_Y + 40} width={30} height={905 - DESK_Y - 40} fill="#7a5236" stroke={INK} strokeWidth={2} />
      <rect x={1310} y={DESK_Y + 40} width={30} height={905 - DESK_Y - 40} fill="#7a5236" stroke={INK} strokeWidth={2} />
    </L>
    {/* cork board */}
    <L kind="props">
      <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} rx={18} fill="#d9b07a" {...O} strokeWidth={3} />
      <rect x={BOARD.x + 18} y={BOARD.y + 18} width={BOARD.w - 36} height={BOARD.h - 36} rx={10} fill="#e6c08c" stroke="none" />
      {Array.from({ length: 24 }, (_, i) => (
        <circle key={i} cx={BOARD.x + 40 + ((i * 197) % (BOARD.w - 80))} cy={BOARD.y + 40 + ((i * 131) % (BOARD.h - 80))} r={3} fill="#c79a62" stroke="none" />
      ))}
    </L>
    <NeonGroup props={photo ? BOOTH_NEON : BOOTH_NEON.filter((p) => p.id !== "photo")} />
    {children}
  </g>
);
/** Booth neon (mandatory, user 2026-12-09): monitor bezel, cork board, desk edge. */
const BOOTH_NEON: readonly NeonProp[] = [
  rectProp("monitor", MON.x - 32, MON.y - 32, MON.w + 64, MON.h + 64, 26, NEO.cyan, 3.4),
  rectProp("board", BOARD.x - 10, BOARD.y - 10, BOARD.w + 20, BOARD.h + 20, 22, NEO.pink, 3.4),
  rectProp("desk", 86, DESK_Y - 4, 1288, 48, 12, NEO.orange, 3.2),
  // a frame round the board photo (Part 1 opening only; the REPLAY-button ring was dropped: it showed as an edge sliver
  // in the monitor close-up and the booth's 2–4 s holds are too short for a lap anyway)
  rectProp("photo", BOARD.x + 12, BOARD.y + 142, BOARD.w - 24, Math.round(((BOARD.w - 40) * 9) / 16) + 16, 12, NEO.purple, 3.2),
];

/** A sheet of paper pinned to the board (centre x, top y). */
export const PinnedCard: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly p: number; readonly rot?: number; readonly fill?: string; readonly children?: React.ReactNode }> = ({ x, y, w, h, p, rot = -2, fill = PAL.paper, children }) =>
  p <= 0.01 ? null : (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${Math.min(1.04, p)})`} opacity={Math.min(1, p * 1.6)}>
        <rect x={-w / 2 + 8} y={8} width={w} height={h} rx={8} fill="#000" opacity={0.15} stroke="none" />
        <rect x={-w / 2} y={0} width={w} height={h} rx={8} fill={fill} {...O} strokeWidth={2.6} />
        <circle cx={0} cy={18} r={11} fill="#e0402f" stroke={INK} strokeWidth={2} />
        <g transform={`translate(${-w / 2} 0)`}>{children}</g>
      </g>
    </L>
  );

// ================================================================== PENCIL look
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
const table = (ink: number, paper: number) => {
  // luminance 0 → pencil colour, mid tones → mostly paper (light tints), 1 → paper
  const at = (k: number) => (ink + (paper - ink) * k).toFixed(3);
  return [at(0), at(0.4), at(0.7), at(0.9), at(1)].join(" ");
};
export const pencilId = (who: keyof typeof PENCIL) => `w17pencil-${who}`;
export const PencilDefs: React.FC = () => {
  const paper = hex(PENCIL.paper);
  return (
    <defs>
      {(["bea", "vic", "neil"] as const).map((who) => {
        const ink = hex(PENCIL[who]);
        return (
          <filter key={who} id={pencilId(who)} colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
            <feColorMatrix type="matrix" values="0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0.3 0.59 0.11 0 0  0 0 0 1 0" />
            <feComponentTransfer>
              <feFuncR type="table" tableValues={table(ink[0], paper[0])} />
              <feFuncG type="table" tableValues={table(ink[1], paper[1])} />
              <feFuncB type="table" tableValues={table(ink[2], paper[2])} />
            </feComponentTransfer>
          </filter>
        );
      })}
    </defs>
  );
};

/** Cream paper with faint grain lines, `w` wide (world units). */
export const Paper: React.FC<{ readonly w: number; readonly who: keyof typeof PENCIL }> = ({ w, who }) => (
  <L kind="bg">
    <rect x={-100} y={-100} width={w + 200} height={1300} fill={PENCIL.paper} stroke="none" />
    {Array.from({ length: Math.ceil(w / 90) }, (_, i) => (
      <path key={i} d={`M ${i * 90 - 40} -100 l 60 1300`} stroke={PENCIL[who]} strokeWidth={1} opacity={0.05} />
    ))}
  </L>
);

/** A dashed "no information" patch: blank paper with a dashed outline and a small "?". */
export const Blank: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly c: string; readonly rx?: number; readonly q?: boolean }> = ({ x, y, w, h, c, rx = 10, q = true }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={rx} fill={PENCIL.paper} stroke={c} strokeWidth={3} strokeDasharray="12 9" />
    {q && <T x={x + w / 2} y={y + h / 2 + 18} t="?" size={Math.min(56, h * 0.6)} c={c} />}
  </g>
);

/** Whose account this is: a thick rounded border in the witness's pencil colour around the whole frame (screen space).
 *  User, 2026-12-09 ("what is this colour?"): the one-colour pencil filter looked dull — accounts are now drawn in full
 *  bright colour on cream paper, and only this border + the label carry the witness's colour. */
export const AccountFrame: React.FC<{ readonly who: keyof typeof PENCIL }> = ({ who }) => (
  <L kind="overlay">
    <rect x={14} y={14} width={1892} height={1052} rx={28} fill="none" stroke={PENCIL[who]} strokeWidth={14} />
    <rect x={30} y={30} width={1860} height={1020} rx={20} fill="none" stroke={PENCIL[who]} strokeWidth={3} opacity={0.6} />
  </L>
);

// ================================================================== BEA SKETCH (drawn in plain colours; the act wraps it in the brown pencil filter)
export const BEA_W = 3840;
export const BEA = {
  floor: 905,
  shelf: { x: 230, y: 212, w: 420 },
  ladder: 440,
  counter: { x: 760, y: 640, w: 560 },
  win: { x: 1380, y: 170, w: 440, h: 470 },
  /** outside: van front, car rear, pharmacy sign */
  vanFront: 3060,
  carRear: 3060,
  pharm: 3420,
} as const;

/** Stepladder (A-frame), feet on the floor at x, top step at y. */
export const Ladder: React.FC<{ readonly x: number; readonly top: number; readonly floor: number }> = ({ x, top, floor }) => (
  <L kind="props">
    <g>
      <path d={`M ${x - 70} ${floor} L ${x - 20} ${top} M ${x + 70} ${floor} L ${x + 20} ${top}`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      {[0.25, 0.5, 0.75].map((k) => (
        <path key={k} d={`M ${x - 70 + 50 * k} ${floor - (floor - top) * k} L ${x - 20 + 0 * k} ${floor - (floor - top) * k}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      ))}
      <rect x={x - 34} y={top - 12} width={68} height={16} rx={4} fill="#c9ccd2" {...O} strokeWidth={2.4} />
    </g>
  </L>
);

/** A metal baking tray (side view), centre (x, y), rotation. */
export const Tray: React.FC<{ readonly x: number; readonly y: number; readonly rot?: number; readonly s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <L kind="props">
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M -90 -8 L 90 -8 L 80 8 L -80 8 Z" fill="#c9ccd2" {...O} strokeWidth={2.6} />
      {[-50, 0, 50].map((cx) => (
        <ellipse key={cx} cx={cx} cy={-16} rx={20} ry={10} fill="#d99b55" stroke={INK} strokeWidth={1.8} />
      ))}
    </g>
  </L>
);

/** Bea's sketch: bakery inside + the pavement outside. `s` = the street state (van/car/umbrella) seen outside. */
export const BeaWorld: React.FC<{ readonly s: StreetState; readonly shelfTilt: number; readonly children?: React.ReactNode }> = ({ s, shelfTilt, children }) => {
  const off = BEA.carRear - CAR.rear; // the outside view = the street shifted so the car sits at BEA.carRear
  const W_ = BEA.win;
  return (
    <g>
      <Paper w={BEA_W} who="bea" />
      {/* inside: back wall, floor line, shelf, counter, window */}
      <L kind="props">
        <path d={`M -100 ${BEA.floor} L 1920 ${BEA.floor}`} stroke={INK} strokeWidth={3} />
        <g transform={`rotate(${shelfTilt} ${BEA.shelf.x} ${BEA.shelf.y})`}>
          <rect x={BEA.shelf.x} y={BEA.shelf.y} width={BEA.shelf.w} height={18} rx={4} fill="#a9744f" {...O} strokeWidth={2.6} />
          <path d={`M ${BEA.shelf.x + 40} ${BEA.shelf.y + 18} l 30 40 M ${BEA.shelf.x + BEA.shelf.w - 60} ${BEA.shelf.y + 18} l 30 40`} stroke={INK} strokeWidth={4} />
          <circle cx={BEA.shelf.x + 60} cy={BEA.shelf.y + 40} r={5} fill={INK} />
        </g>
        <rect x={BEA.counter.x} y={BEA.counter.y} width={BEA.counter.w} height={BEA.floor - BEA.counter.y} fill="#e8c89a" {...O} strokeWidth={3} />
        <rect x={BEA.counter.x - 20} y={BEA.counter.y - 14} width={BEA.counter.w + 40} height={18} rx={5} fill="#a9744f" {...O} strokeWidth={2.6} />
        {/* window frame onto the street; outside = blank paper except what she saw (the van coming past) */}
        <rect x={W_.x} y={W_.y} width={W_.w} height={W_.h} fill={PAL.paper} stroke={INK} strokeWidth={6} />
        <clipPath id="w17beawin">
          <rect x={W_.x} y={W_.y} width={W_.w} height={W_.h} />
        </clipPath>
        <g clipPath="url(#w17beawin)">
          <g transform={`translate(${W_.x - 120} ${W_.y + 40}) scale(0.42)`}>
            <Van fx={s.van} y={720} blankCab />
          </g>
        </g>
        <path d={`M ${W_.x + W_.w / 2} ${W_.y} L ${W_.x + W_.w / 2} ${W_.y + W_.h} M ${W_.x} ${W_.y + W_.h / 2} L ${W_.x + W_.w} ${W_.y + W_.h / 2}`} stroke={INK} strokeWidth={5} />
        {/* bread stack on the counter (Bea's eye level is just above it) */}
        {Array.from({ length: 3 }, (_, row) =>
          Array.from({ length: 4 - row }, (_, i) => (
            <g key={`${row}-${i}`} transform={`translate(${BEA.counter.x + 330 + row * 46 + i * 92} ${BEA.counter.y - 40 - row * 46})`}>
              <ellipse cx={0} cy={0} rx={48} ry={26} fill="#d99b55" {...O} strokeWidth={2.2} />
              <path d="M -22 -10 q 6 8 0 16 M 0 -14 q 6 10 0 20 M 22 -10 q 6 8 0 16" fill="none" stroke="#a5652c" strokeWidth={2.4} />
            </g>
          )),
        )}
      </L>
      {/* outside (x 1920–3840): the same street as the master behind the van (user, 2026-12-09: "in the background we
          need to show bakery and pharmacy"), shifted so the parked car sits at BEA.carRear; the strip left of the
          bakery continues the sky, pavements and road */}
      <g transform={`translate(${off} 3)`}>
        <L kind="bg">
          <rect x={1900 - off} y={-100} width={off - 1900 + 60} height={Y.pave + 100} fill="url(#w17sky)" stroke="none" />
          <rect x={1900 - off} y={Y.pave} width={off - 1900 + 60} height={Y.kerb - Y.pave} fill="#e3ddd2" stroke="none" />
          <rect x={1900 - off} y={Y.kerb} width={off - 1900 + 60} height={Y.road - Y.kerb} fill="#b9b1a4" stroke="none" />
          <rect x={1900 - off} y={Y.road} width={off - 1900 + 60} height={Y.near - Y.road} fill="#8c919c" stroke="none" />
          <rect x={1900 - off} y={Y.near} width={off - 1900 + 60} height={300} fill="#e3ddd2" stroke="none" />
        </L>
        <Street s={{ ...s, rider: null }} now={0} o={{ bea: false, vic: null, hideVan: true, neon: false }} />
      </g>
      <L kind="props">
      </L>
      <NeonGroup props={BEA_NEON} />
      {children}
    </g>
  );
};
/** Bea's account neon: inside the window frame + the counter; outside the bakery + pharmacy signs (shifted street). */
const BEA_NEON: readonly NeonProp[] = [
  rectProp("bea-win", BEA.win.x - 14, BEA.win.y - 14, BEA.win.w + 28, BEA.win.h + 28, 8, NEO.cyan, 3.4),
  rectProp("counter", BEA.counter.x - 24, BEA.counter.y - 18, BEA.counter.w + 48, 26, 8, NEO.orange, 3.2),
  ...streetNeon(["bakery-sign", "pharm-sign"], BEA.carRear - CAR.rear, 3),
];
export const STREET_SHIFT_Y = BEA.floor - 120 - 862 + 80;
export { STREET_W };
