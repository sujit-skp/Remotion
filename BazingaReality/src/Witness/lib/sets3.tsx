// Story 17 · Part 3 worlds (Claude, 2026-12-09).
//  ROOM — a living room at home tonight (warm peach wall): standing lamp + teal sofa left with a framed picture above
//         it, an empty stretch of wall in the middle (story cards, question rows), a TV on a low cabinet with a video
//         player (VCR, blinking 12:00) right. The picture frame and the TV screen take Flow media.
//  HEAD — inside somebody else's head (lavender): a whiteboard left, a filing cabinet right with the source drawers
//         SAW / HEARD / INFERRED / IMAGINED and OLD STORIES at the bottom (the gateway back to the room).
import React from "react";
import { INK, O, PAL } from "./cast";
import { T } from "./common";
import { NEO, NeonGroup, NeonProp, pathProp, rectProp } from "./neon";
import { L } from "./qa";

// ================================================================== ROOM
export const ROOM_W = 1920;
export const ROOM_FLOOR = 862;
/** Picture frame over the sofa: the IMAGE area (the wooden frame sits 14 px outside it). */
export const PIC = { x: 170, y: 180, w: 400, h: 240 } as const;
/** TV screen area. */
export const TV = { x: 1400, y: 425, w: 320, h: 225 } as const;
export const VCR = { x: 1420, y: 716, w: 280, h: 46 } as const;
export const ROOM_HOST = { x: 1250, y: 905 } as const;

/** A drawn picture for the frame when no Flow image is shown: a calm hill landscape. */
const Landscape: React.FC = () => (
  <g>
    <rect x={PIC.x} y={PIC.y} width={PIC.w} height={PIC.h} fill="#bfe3f5" stroke="none" />
    <circle cx={PIC.x + 310} cy={PIC.y + 60} r={26} fill="#ffd166" stroke="none" />
    <path d={`M ${PIC.x} ${PIC.y + 170} Q ${PIC.x + 120} ${PIC.y + 110} ${PIC.x + 230} ${PIC.y + 160} T ${PIC.x + PIC.w} ${PIC.y + 150} V ${PIC.y + PIC.h} H ${PIC.x} Z`} fill="#8cc084" stroke="none" />
    <path d={`M ${PIC.x} ${PIC.y + 205} Q ${PIC.x + 160} ${PIC.y + 170} ${PIC.x + PIC.w} ${PIC.y + 200} V ${PIC.y + PIC.h} H ${PIC.x} Z`} fill="#5fa35a" stroke="none" />
  </g>
);

/** The room. `pic` / `screen` replace the picture and the (dark) TV screen; `wall` draws on the wall, `front` in front. */
export const Room: React.FC<{ readonly now: number; readonly pic?: React.ReactNode; readonly screen?: React.ReactNode; readonly wall?: React.ReactNode; readonly front?: React.ReactNode }> = ({ now, pic, screen, wall, front }) => {
  const blink = Math.floor(now * 1.6) % 2 === 0;
  return (
    <g>
      <L kind="bg">
        <rect x={-100} y={-100} width={ROOM_W + 200} height={ROOM_FLOOR + 100} fill="#f9dcc4" stroke="none" />
        <rect x={-100} y={ROOM_FLOOR - 14} width={ROOM_W + 200} height={16} fill="#e7b894" stroke="none" />
        <rect x={-100} y={ROOM_FLOOR} width={ROOM_W + 200} height={400} fill="#c98f5b" stroke="none" />
        <rect x={-100} y={ROOM_FLOOR} width={ROOM_W + 200} height={6} fill="#a8733f" stroke="none" />
        <ellipse cx={980} cy={968} rx={520} ry={56} fill="#f4a261" opacity={0.55} stroke="none" />
      </L>
      <L kind="props">
        {/* standing lamp */}
        <rect x={86} y={420} width={10} height={ROOM_FLOOR - 420} fill="#4a4e5a" stroke={INK} strokeWidth={1.6} />
        <ellipse cx={91} cy={ROOM_FLOOR} rx={44} ry={9} fill="#4a4e5a" {...O} strokeWidth={2} />
        <path d="M 44 430 L 64 356 L 118 356 L 138 430 Z" fill="#ffd166" {...O} strokeWidth={2.6} />
        {/* picture frame */}
        <rect x={PIC.x - 14} y={PIC.y - 14} width={PIC.w + 28} height={PIC.h + 28} rx={6} fill="#8d5a3b" {...O} strokeWidth={2.6} />
        {pic ?? <Landscape />}
        <rect x={PIC.x} y={PIC.y} width={PIC.w} height={PIC.h} fill="none" stroke={INK} strokeWidth={2} />
        {/* sofa */}
        <rect x={180} y={604} width={440} height={130} rx={30} fill="#2a9d8f" {...O} strokeWidth={3} />
        <rect x={170} y={700} width={460} height={130} rx={24} fill="#2f9f92" {...O} strokeWidth={3} />
        <rect x={200} y={690} width={200} height={50} rx={18} fill="#43b3a5" {...O} strokeWidth={2.4} />
        <rect x={400} y={690} width={200} height={50} rx={18} fill="#43b3a5" {...O} strokeWidth={2.4} />
        <rect x={140} y={660} width={64} height={172} rx={24} fill="#238a7e" {...O} strokeWidth={3} />
        <rect x={596} y={660} width={64} height={172} rx={24} fill="#238a7e" {...O} strokeWidth={3} />
        <rect x={190} y={830} width={16} height={32} fill="#5a3b2b" stroke="none" />
        <rect x={594} y={830} width={16} height={32} fill="#5a3b2b" stroke="none" />
        {/* TV cabinet + video player */}
        <rect x={1320} y={690} width={480} height={172} rx={10} fill="#a0673f" {...O} strokeWidth={3} />
        <rect x={1338} y={706} width={444} height={66} rx={6} fill="#7d4f2f" stroke={INK} strokeWidth={2} />
        <rect x={1338} y={784} width={444} height={66} rx={6} fill="#7d4f2f" stroke={INK} strokeWidth={2} />
        <rect x={VCR.x} y={VCR.y} width={VCR.w} height={VCR.h} rx={6} fill="#2b2d33" stroke={INK} strokeWidth={2} />
        <rect x={VCR.x + 30} y={VCR.y + 18} width={130} height={9} rx={3} fill="#111" stroke="none" />
        <rect x={VCR.x + 186} y={VCR.y + 10} width={72} height={26} rx={4} fill="#0f2a1e" stroke="none" />
        {blink && <T x={VCR.x + 222} y={VCR.y + 31} t="12:00" size={20} c="#59f28f" />}
        <rect x={1366} y={798} width={110} height={38} rx={4} fill="#1f2026" stroke="none" />
        <rect x={1488} y={798} width={110} height={38} rx={4} fill="#1f2026" stroke="none" />
        {/* TV */}
        <rect x={TV.x - 30} y={TV.y - 26} width={TV.w + 60} height={TV.h + 64} rx={22} fill="#3d405b" {...O} strokeWidth={3} />
        <rect x={TV.x + TV.w / 2 - 40} y={TV.y + TV.h + 38} width={80} height={690 - (TV.y + TV.h + 38)} fill="#2b2d33" stroke="none" />
        {screen ?? <rect x={TV.x} y={TV.y} width={TV.w} height={TV.h} rx={14} fill="#5b6b7d" stroke={INK} strokeWidth={2} />}
        <rect x={TV.x} y={TV.y} width={TV.w} height={TV.h} rx={14} fill="none" stroke={INK} strokeWidth={2} />
        <circle cx={TV.x + TV.w + 14} cy={TV.y + TV.h + 22} r={6} fill="#ff6b6b" stroke="none" />
      </L>
      <NeonGroup props={ROOM_NEON} />
      {wall}
      {front}
    </g>
  );
};
/** Room neon (mandatory): TV bezel, the picture frame, the lamp shade. */
const ROOM_NEON: readonly NeonProp[] = [
  rectProp("tv", TV.x - 38, TV.y - 34, TV.w + 76, TV.h + 80, 26, NEO.cyan, 3.4),
  rectProp("picture", PIC.x - 24, PIC.y - 24, PIC.w + 48, PIC.h + 48, 10, NEO.pink, 3.4),
  pathProp("lamp", "M 36 436 L 58 350 L 124 350 L 146 436 Z", [36, 350, 146, 436], 360, NEO.gold, 3.2),
];

/** A story card on the room wall (centre x, top y): icon + caption, numbered. */
export const StoryCard: React.FC<{ readonly x: number; readonly y: number; readonly n: number; readonly t: string; readonly p: number; readonly dim?: number; readonly children?: React.ReactNode }> = ({ x, y, n, t, p, dim = 0, children }) =>
  p <= 0.01 ? null : (
    <L kind="overlay">
      <g transform={`translate(${x} ${y + 120}) scale(${Math.min(1.05, p)}) translate(${-x} ${-(y + 120)})`} opacity={Math.min(1, p * 1.6) * (1 - 0.7 * dim)}>
        <rect x={x - 100} y={y} width={200} height={240} rx={16} fill="#fffaf0" {...O} strokeWidth={3} />
        <circle cx={x - 70} cy={y + 30} r={20} fill={PAL.navy} stroke="none" />
        <T x={x - 70} y={y + 40} t={String(n)} size={28} c="#ffffff" />
        {children}
        <T x={x} y={y + 214} t={t} size={30} c={PAL.navy} />
      </g>
    </L>
  );

// ================================================================== HEAD
export const HEAD_W = 1920;
export const HEAD_FLOOR = 872;
export const BOARD3 = { x: 150, y: 130, w: 900, h: 440 } as const;
export const CAB3 = { x: 1240, y: 300, w: 400, h: 572 } as const;
export const DRAWERS = ["SAW", "HEARD", "INFERRED", "IMAGINED", "OLD STORIES"] as const;
/** Drawer i: front rect. */
export const drawerRect = (i: number) => ({ x: CAB3.x + 24, y: CAB3.y + 26 + i * 106, w: CAB3.w - 48, h: 92 });
export const HEAD_HOST = { x: 1790, y: 905 } as const;

/** Inside the head. `labels` 0–1 per drawer label; `open` slides the bottom drawer out (0–1); `board` = board content. */
export const HeadRoom: React.FC<{ readonly labels: readonly number[]; readonly open: number; readonly board?: React.ReactNode; readonly children?: React.ReactNode }> = ({ labels, open, board, children }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={HEAD_W + 200} height={HEAD_FLOOR + 100} fill="#efe0f5" stroke="none" />
      <rect x={-100} y={HEAD_FLOOR} width={HEAD_W + 200} height={400} fill="#c9b3dd" stroke="none" />
      <rect x={-100} y={HEAD_FLOOR} width={HEAD_W + 200} height={6} fill="#a98fc4" stroke="none" />
    </L>
    <L kind="props">
      {/* whiteboard */}
      <rect x={BOARD3.x - 16} y={BOARD3.y - 16} width={BOARD3.w + 32} height={BOARD3.h + 32} rx={14} fill="#6b7a8f" {...O} strokeWidth={3} />
      <rect x={BOARD3.x} y={BOARD3.y} width={BOARD3.w} height={BOARD3.h} rx={8} fill="#ffffff" stroke={INK} strokeWidth={2} />
      <rect x={BOARD3.x + 80} y={BOARD3.y + BOARD3.h + 16} width={BOARD3.w - 160} height={14} rx={6} fill="#8a96a8" stroke={INK} strokeWidth={1.6} />
      <rect x={BOARD3.x + 120} y={BOARD3.y + BOARD3.h + 30} width={12} height={HEAD_FLOOR - (BOARD3.y + BOARD3.h + 30)} fill="#6b7a8f" stroke="none" />
      <rect x={BOARD3.x + BOARD3.w - 132} y={BOARD3.y + BOARD3.h + 30} width={12} height={HEAD_FLOOR - (BOARD3.y + BOARD3.h + 30)} fill="#6b7a8f" stroke="none" />
      {/* filing cabinet */}
      <rect x={CAB3.x} y={CAB3.y} width={CAB3.w} height={CAB3.h} rx={12} fill="#b07d56" {...O} strokeWidth={3} />
      {DRAWERS.map((d, i) => {
        const r = drawerRect(i);
        const dx = i === 4 ? -60 * open : 0;
        return (
          <g key={d} transform={`translate(${dx} 0)`}>
            <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={8} fill={i === 4 ? "#d9a06b" : "#c99467"} stroke={INK} strokeWidth={2.4} />
            <rect x={r.x + r.w / 2 - 40} y={r.y + r.h - 24} width={80} height={12} rx={6} fill="#7a5236" stroke={INK} strokeWidth={1.6} />
            {labels[i] > 0.01 && (
              <g opacity={Math.min(1, labels[i] * 1.6)}>
                <rect x={r.x + 30} y={r.y + 12} width={r.w - 60} height={44} rx={8} fill="#fffaf0" stroke={INK} strokeWidth={2} />
                <T x={r.x + r.w / 2} y={r.y + 45} t={d} size={30} c={i === 4 ? "#b5542c" : PAL.navy} />
              </g>
            )}
          </g>
        );
      })}
    </L>
    <NeonGroup props={HEAD_NEON} />
    {board}
    {children}
  </g>
);
/** Head-room neon (mandatory): whiteboard frame + the filing cabinet. */
const HEAD_NEON: readonly NeonProp[] = [
  rectProp("board3", BOARD3.x - 26, BOARD3.y - 26, BOARD3.w + 52, BOARD3.h + 52, 18, NEO.green, 3.4),
  rectProp("cabinet", CAB3.x - 10, CAB3.y - 10, CAB3.w + 20, CAB3.h + 10, 14, NEO.purple, 3.4),
];
