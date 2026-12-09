// Story 17 · Part 5 worlds (Claude, 2026-12-09).
//  RESULTS — a teal results hall: one big white board with three dot trays (50 dots each: SMASHED / HIT / NO SPEED
//            QUESTION), a wall clock right, host right. The trays are the "unlit dots" beat ("look at the other dots").
import React from "react";
import { INK, O, PAL } from "./cast";
import { T } from "./common";
import { NEO, NeonGroup, NeonProp, circleProp, rectProp } from "./neon";
import { L } from "./qa";

export const RES_W = 1920;
export const RES_FLOOR = 872;
export const RBOARD = { x: 110, y: 150, w: 1620, h: 640 } as const;
export const TRAY_X = [440, 920, 1400] as const; // tray centres
export const TRAY = { y: 330, w: 400, h: 280 } as const;
export const RES_HOST = { x: 1830, y: 905 } as const;
const CLOCK = { x: 1830, y: 250, r: 56 } as const;

/** Dot (col c, row r) centre in tray i. */
export const dotAt = (i: number, k: number) => ({ x: TRAY_X[i] - 180 + (k % 10) * 40, y: TRAY.y + 45 + Math.floor(k / 10) * 48 });

export const ResultsHall: React.FC<{ readonly now: number; readonly children?: React.ReactNode }> = ({ now, children }) => {
  const a = (now * 6) % 360; // the wall clock's second hand
  return (
    <g>
      <L kind="bg">
        <rect x={-100} y={-100} width={RES_W + 200} height={RES_FLOOR + 100} fill="#d3eef0" stroke="none" />
        <rect x={-100} y={RES_FLOOR} width={RES_W + 200} height={400} fill="#86b9bf" stroke="none" />
        <rect x={-100} y={RES_FLOOR} width={RES_W + 200} height={6} fill="#679aa0" stroke="none" />
      </L>
      <L kind="props">
        <rect x={RBOARD.x - 14} y={RBOARD.y - 14} width={RBOARD.w + 28} height={RBOARD.h + 28} rx={18} fill="#3d405b" {...O} strokeWidth={3} />
        <rect x={RBOARD.x} y={RBOARD.y} width={RBOARD.w} height={RBOARD.h} rx={10} fill="#ffffff" stroke={INK} strokeWidth={2} />
        <circle cx={CLOCK.x} cy={CLOCK.y} r={CLOCK.r} fill="#fffaf0" {...O} strokeWidth={3} />
        <path d={`M ${CLOCK.x} ${CLOCK.y} L ${CLOCK.x} ${CLOCK.y - 34} M ${CLOCK.x} ${CLOCK.y} L ${CLOCK.x + 24} ${CLOCK.y + 8}`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <path d={`M ${CLOCK.x} ${CLOCK.y} L ${CLOCK.x + 44 * Math.sin((a * Math.PI) / 180)} ${CLOCK.y - 44 * Math.cos((a * Math.PI) / 180)}`} stroke="#e0402f" strokeWidth={2} />
      </L>
      <NeonGroup props={RES_NEON} />
      {children}
    </g>
  );
};
const RES_NEON: readonly NeonProp[] = [
  rectProp("rboard", RBOARD.x - 24, RBOARD.y - 24, RBOARD.w + 48, RBOARD.h + 48, 20, NEO.cyan, 3.4),
  circleProp("clock", CLOCK.x, CLOCK.y, CLOCK.r + 12, NEO.pink, 3.4),
];

/** One tray of 50 dots: `lit` dots in red (the yeses), the rest grey, or blue once `others` > 0 ("most said no"). */
export const DotTray: React.FC<{ readonly i: number; readonly title: string; readonly p: number; readonly lit: number; readonly others: number; readonly count?: string; readonly countP?: number; readonly hi?: number }> = ({
  i,
  title,
  p,
  lit,
  others,
  count,
  countP = 0,
  hi = 0,
}) => {
  if (p <= 0.01) return null;
  const cx = TRAY_X[i];
  return (
    <L kind="overlay">
      <g opacity={Math.min(1, p * 1.6)}>
        {hi > 0.01 && <rect x={cx - TRAY.w / 2 - 14} y={TRAY.y - 14} width={TRAY.w + 28} height={TRAY.h + 28} rx={24} fill="#ffd23f" opacity={0.45 * hi} stroke="none" />}
        <rect x={cx - TRAY.w / 2} y={TRAY.y} width={TRAY.w} height={TRAY.h} rx={16} fill="#f6f7f9" stroke={INK} strokeWidth={2.4} />
        <T x={cx} y={TRAY.y - 24} t={title} size={34} c={PAL.navy} />
        {Array.from({ length: 50 }, (_, k) => {
          const d = dotAt(i, k);
          const on = k < Math.floor(lit + 1e-6);
          const fill = on ? "#e0402f" : others > 0.01 ? "#3b6fd8" : "#c9ccd2";
          return <circle key={k} cx={d.x} cy={d.y} r={14} fill={fill} opacity={on ? 1 : others > 0.01 ? 0.35 + 0.65 * others : 1} stroke={INK} strokeWidth={1.4} />;
        })}
        {count && countP > 0.01 && (
          <g transform={`translate(${cx} ${TRAY.y + TRAY.h + 60}) scale(${Math.min(1.05, countP)})`} opacity={Math.min(1, countP * 1.6)}>
            <rect x={-130} y={-34} width={260} height={68} rx={16} fill="#ffe1dc" stroke="#e0402f" strokeWidth={3} />
            <T x={0} y={14} t={count} size={38} c="#c0392b" />
          </g>
        )}
      </g>
    </L>
  );
};
