// Story 17.1 · Part 8–9 sets (Claude, 2026-12-21).
//   PLAN   a wide two-room wall (3840; host spots x 1840 / 2010): left (mint) = Lembke's 30 DAYS — her real photo, a 30-day calendar board,
//          Ethan's seesaw board; right (peach) = "be realistic" — Flow s24 framed, the four things you still need,
//          a big board (A REAL RESET: CUT / KEEP, then the 30-day road map).
//   HALL   Ethan's hallway at night-into-day (Phase One, Day Zero): the bedroom door (left, open), a cork plan board
//          (middle), a hallway table with a charger (right).
// Neon on fixtures that are on screen the whole time (calendar, seesaw board, Flow frame, big board; hall: board, door).
import React from "react";
import { T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, rectProp } from "./neon";
import { clamp01 } from "./kit";
import { FEET } from "./sets1";

export const PLAN_W = 3840;
export const PLAN = {
  photo: { x: 330, y: 380, w: 300, h: 338 },
  cal: { x: 700, y: 150, w: 600, h: 590 },
  saw: { x: 1560, y: 380, w: 400, h: 225 },
  hostX: 1840,
  frame: { x: 2350, y: 330, w: 520, h: 293 },
  needsY: 720,
  needsX: [2200, 2420, 2640, 2860] as const,
  board: { x: 3000, y: 140, w: 760, h: 620 },
} as const;
export const CAL_CELL = (i: number) => ({ x: PLAN.cal.x + 40 + (i % 6) * 92 + 42, y: PLAN.cal.y + 120 + Math.floor(i / 6) * 92 + 40 });

const planNeon = [
  rectProp("plan-cal", PLAN.cal.x - 18, PLAN.cal.y - 18, PLAN.cal.w + 36, PLAN.cal.h + 36, 26, NEO.gold),
  rectProp("plan-saw", PLAN.saw.x - PLAN.saw.w / 2 - 24, PLAN.saw.y - PLAN.saw.h / 2 - 24, PLAN.saw.w + 48, PLAN.saw.h + 48, 22, NEO.cyan),
  rectProp("plan-frame", PLAN.frame.x - PLAN.frame.w / 2 - 26, PLAN.frame.y - PLAN.frame.h / 2 - 26, PLAN.frame.w + 52, PLAN.frame.h + 52, 22, NEO.pink),
  rectProp("plan-board", PLAN.board.x - 18, PLAN.board.y - 18, PLAN.board.w + 36, PLAN.board.h + 36, 26, NEO.gold),
];

export const PlanBack: React.FC = () => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2020} height={FEET + 100} fill="#cdeedd" />
      <rect x={1920} y={-100} width={2020} height={FEET + 100} fill="#ffe2bf" />
      <rect x={-100} y={FEET} width={PLAN_W + 200} height={300} fill="#c9a27c" />
      <path d={`M -100 ${FEET} L ${PLAN_W + 100} ${FEET}`} stroke={INK} strokeWidth={2.4} />
      {/* a pillar between the two rooms */}
      <rect x={1895} y={-100} width={50} height={FEET + 100} fill="#f4f1ea" stroke={INK} strokeWidth={2.4} />
      {/* the calendar board */}
      <g {...O} strokeWidth={2.6}>
        <rect x={PLAN.cal.x} y={PLAN.cal.y} width={PLAN.cal.w} height={PLAN.cal.h} rx={22} fill="#fffaf0" />
        <rect x={PLAN.cal.x} y={PLAN.cal.y} width={PLAN.cal.w} height={92} rx={22} fill={PAL.coral} />
        <rect x={PLAN.cal.x + 2} y={PLAN.cal.y + 60} width={PLAN.cal.w - 4} height={32} fill={PAL.coral} stroke="none" />
        {Array.from({ length: 30 }, (_, i) => {
          const c = CAL_CELL(i);
          return <rect key={i} x={c.x - 40} y={c.y - 40} width={80} height={80} rx={10} fill="#eef6ff" strokeWidth={2} />;
        })}
      </g>
      <T x={PLAN.cal.x + PLAN.cal.w / 2} y={PLAN.cal.y + 64} t="30 DAYS" size={52} c="#fffaf0" />
      {Array.from({ length: 30 }, (_, i) => {
        const c = CAL_CELL(i);
        return <T key={i} x={c.x - 22} y={c.y - 14} t={String(i + 1)} size={22} c="#6b7790" />;
      })}
      {/* the seesaw board (its picture is drawn by the act) */}
      <rect x={PLAN.saw.x - PLAN.saw.w / 2 - 12} y={PLAN.saw.y - PLAN.saw.h / 2 - 12} width={PLAN.saw.w + 24} height={PLAN.saw.h + 24} rx={14} fill="#ffffff" stroke={INK} strokeWidth={2.6} />
      {/* the big board, right room */}
      <rect x={PLAN.board.x} y={PLAN.board.y} width={PLAN.board.w} height={PLAN.board.h} rx={24} fill="#fffaf0" stroke={INK} strokeWidth={2.8} />
    </L>
    <NeonGroup props={planNeon} />
  </g>
);

// ================================================================== HALL (Phase One, Day Zero)
export const HALL = {
  door: { x: 150, y: 300, w: 300, h: FEET - 300 },
  board: { x: 620, y: 130, w: 700, h: 480 },
  table: { x: 1540, w: 300, top: 700 },
  ethanX: 1420,
  hostX: 560,
} as const;
const hallNeon = [
  rectProp("hall-board", HALL.board.x - 18, HALL.board.y - 18, HALL.board.w + 36, HALL.board.h + 36, 24, NEO.cyan),
  rectProp("hall-door", HALL.door.x - 22, HALL.door.y - 22, HALL.door.w + 44, HALL.door.h + 22, 18, NEO.gold),
];
export const HallBack: React.FC<{ readonly dark?: number }> = ({ dark = 0 }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#d6ecff" />
      <rect x={-100} y={FEET} width={2120} height={300} fill="#c9a27c" />
      <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
      {/* the bedroom door, open: a glimpse of the bed */}
      <g {...O} strokeWidth={2.4}>
        <rect x={HALL.door.x} y={HALL.door.y} width={HALL.door.w} height={HALL.door.h} fill="#5d6f9e" />
        <rect x={HALL.door.x + 20} y={FEET - 170} width={HALL.door.w - 20} height={120} rx={14} fill="#f6f1e7" />
        <rect x={HALL.door.x + 20} y={FEET - 190} width={110} height={44} rx={14} fill="#ffffff" />
        <path d={`M ${HALL.door.x + HALL.door.w} ${HALL.door.y} L ${HALL.door.x + HALL.door.w + 60} ${HALL.door.y + 40} L ${HALL.door.x + HALL.door.w + 60} ${FEET + 10} L ${HALL.door.x + HALL.door.w} ${FEET}`} fill="#e9c99a" />
        <circle cx={HALL.door.x + HALL.door.w + 46} cy={(HALL.door.y + FEET) / 2 + 40} r={8} fill="#ffd23f" />
      </g>
      <rect x={HALL.door.x - 12} y={HALL.door.y - 12} width={HALL.door.w + 24} height={HALL.door.h + 12} fill="none" stroke="#fffaf0" strokeWidth={14} />
      <rect x={HALL.door.x - 19} y={HALL.door.y - 19} width={HALL.door.w + 38} height={HALL.door.h + 19} fill="none" stroke={INK} strokeWidth={2.4} />
      <T x={HALL.door.x + HALL.door.w / 2} y={HALL.door.y + 70} t="BEDROOM" size={34} c="#fffaf0" />
      {/* the cork plan board */}
      <rect x={HALL.board.x} y={HALL.board.y} width={HALL.board.w} height={HALL.board.h} rx={18} fill="#e8c39e" stroke={INK} strokeWidth={2.8} />
      <rect x={HALL.board.x + 16} y={HALL.board.y + 16} width={HALL.board.w - 32} height={HALL.board.h - 32} rx={12} fill="#f3d9b8" stroke="none" />
      {/* the hallway table */}
      <g {...O} strokeWidth={2.4}>
        <rect x={HALL.table.x} y={HALL.table.top} width={HALL.table.w} height={24} rx={8} fill="#8a5a3c" />
        <rect x={HALL.table.x + 20} y={HALL.table.top + 24} width={18} height={FEET - HALL.table.top - 24} fill="#6e4630" />
        <rect x={HALL.table.x + HALL.table.w - 38} y={HALL.table.top + 24} width={18} height={FEET - HALL.table.top - 24} fill="#6e4630" />
        <rect x={HALL.table.x + 60} y={HALL.table.top + 40} width={HALL.table.w - 120} height={60} rx={8} fill="#a06d4c" />
      </g>
      {/* the wall socket + charger cable under the table */}
      <g {...O} strokeWidth={2}>
        <rect x={HALL.table.x + HALL.table.w - 80} y={FEET - 120} width={40} height={52} rx={6} fill="#ffffff" />
        <circle cx={HALL.table.x + HALL.table.w - 66} cy={FEET - 100} r={4} fill={INK} />
        <circle cx={HALL.table.x + HALL.table.w - 54} cy={FEET - 100} r={4} fill={INK} />
      </g>
      {dark > 0.01 && <rect x={-100} y={-100} width={2120} height={1300} fill="#1d2a5a" opacity={0.35 * clamp01(dark)} stroke="none" />}
    </L>
    <NeonGroup props={hallNeon} />
  </g>
);

/** Small need icons (WORK, MAPS, BANKING, FAMILY), centre (0, 0) ~ 100 wide. */
export const NeedArt: React.FC<{ readonly k: 0 | 1 | 2 | 3 }> = ({ k }) => {
  switch (k) {
    case 0:
      return (
        <g {...O} strokeWidth={2.4}>
          <rect x={-42} y={-32} width={84} height={54} rx={6} fill="#2d2f45" />
          <rect x={-36} y={-26} width={72} height={42} rx={3} fill="#c9f1ff" />
          <path d="M -54 22 L 54 22 L 46 34 L -46 34 Z" fill="#8d99ae" />
        </g>
      );
    case 1:
      return (
        <g {...O} strokeWidth={2.4}>
          <path d="M -46 -30 L -16 -38 L 16 -30 L 46 -38 L 46 30 L 16 38 L -16 30 L -46 38 Z" fill="#bde5b0" />
          <path d="M -16 -38 L -16 30 M 16 -30 L 16 38" />
          <path d="M 0 -22 Q 14 -22 14 -8 Q 14 4 0 20 Q -14 4 -14 -8 Q -14 -22 0 -22 Z" fill="#e63946" />
          <circle cx={0} cy={-8} r={5} fill="#ffffff" />
        </g>
      );
    case 2:
      return (
        <g {...O} strokeWidth={2.4}>
          <path d="M -48 -16 L 0 -42 L 48 -16 Z" fill="#9aa6b8" />
          {[-34, -12, 10, 32].map((x) => (
            <rect key={x} x={x - 5} y={-12} width={10} height={36} fill="#ffffff" />
          ))}
          <rect x={-50} y={24} width={100} height={12} rx={3} fill="#9aa6b8" />
        </g>
      );
    case 3:
      return (
        <g {...O} strokeWidth={2.4}>
          {[
            [-26, 0, 18, "#3d7dd8"],
            [26, 0, 18, "#e07a9f"],
            [0, 12, 13, "#f2a541"],
          ].map(([x, y, r, c], i) => (
            <g key={i}>
              <circle cx={x as number} cy={(y as number) - (r as number) - 10} r={(r as number) * 0.7} fill="#f6d2b8" />
              <path d={`M ${(x as number) - (r as number)} ${(y as number) + 30} Q ${(x as number) - (r as number)} ${(y as number) - 8} ${x as number} ${(y as number) - 8} Q ${(x as number) + (r as number)} ${(y as number) - 8} ${(x as number) + (r as number)} ${(y as number) + 30} Z`} fill={c as string} />
            </g>
          ))}
        </g>
      );
  }
};
