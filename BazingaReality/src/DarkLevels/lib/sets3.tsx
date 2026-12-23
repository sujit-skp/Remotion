// Story 17.3 · Part 3 sets (Claude, 2026-12-22). Bright worlds, 2–4 props each, own neon tubes.
//   OFFICE  3400-px world: Ethan at his desk, the boss, the weekend calendar, Flow s15; the LEVEL 3 door (off-screen at first).
//   FLIP    2400-px world: the board (Level 2 big → small, Level 3 small → big) and the mirror (round gateway into 1966).
//   STREET  3900-px world, 1966: the researchers, billboard A (Flow s16 → s17), house A + the ghost sign; billboard B
//           (Flow s18), house B with the window sticker, the real sign on its lawn.
//   MIND    inside homeowner B's head: the Brain, the SELF-IMAGE file and its padlock (round gateway).
//   FENCE   a meadow: Ethan, two fence sections closing in → a cage; Flow s19.
import React from "react";
import { Glow, T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, circleProp, rectProp } from "./neon";
import { FEET, STEP_C } from "./sets1";

const Floor: React.FC<{ readonly w: number; readonly wall: string; readonly floor: string }> = ({ w, wall, floor }) => (
  <>
    <rect x={-100} y={-100} width={w + 200} height={FEET + 100} fill={wall} />
    <rect x={-100} y={FEET} width={w + 200} height={300} fill={floor} />
    <path d={`M -100 ${FEET} L ${w + 100} ${FEET}`} stroke={INK} strokeWidth={2.4} />
    <rect x={-100} y={FEET - 24} width={w + 200} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
  </>
);

/** A level door (frame, door, sign) — same look as Part 2's LEVEL 2 door. */
const LevelDoor: React.FC<{ readonly x: number; readonly top: number; readonly w: number; readonly label: string; readonly fill: string }> = ({ x, top, w, label, fill }) => (
  <>
    <g {...O} strokeWidth={2.6}>
      <rect x={x - w / 2 - 18} y={top - 18} width={w + 36} height={FEET - top + 18} rx={10} fill="#f8f3e6" />
      <rect x={x - w / 2} y={top} width={w} height={FEET - top} rx={6} fill={fill} />
      <rect x={x - 90} y={top + 36} width={180} height={84} rx={12} fill="#ffffff" />
      <circle cx={x - w / 2 + 36} cy={top + 320} r={13} fill={PAL.mustard} />
    </g>
    <T x={x} y={top + 94} t={label} size={36} c={PAL.navy} />
  </>
);

// ================================================================== OFFICE (3050)
export const OFF = {
  w: 3400,
  frame: { x: 760, y: 225, w: 340, h: 191 }, // Flow s15, on the wall between the two heads
  ethanX: 470, // seated, facing right
  desk: { x0: 600, x1: 1010, top: 653 },
  bossX: 1170,
  cal: { x: 1665, y: 330, w: 360, h: 300 }, // the weekend calendar
  hostX: 170,
  door: { x: 2700, top: 360, w: 260 }, // far enough right that the calendar is off-screen in the held door shot
} as const;
export const OFF_DOOR = { x: OFF.door.x - OFF.door.w / 2, y: OFF.door.top, w: OFF.door.w, h: FEET - OFF.door.top } as const;
const offNeon = [
  rectProp("off-frame", OFF.frame.x - OFF.frame.w / 2 - 22, OFF.frame.y - OFF.frame.h / 2 - 22, OFF.frame.w + 44, OFF.frame.h + 44, 18, NEO.cyan),
  rectProp("off-cal", OFF.cal.x - OFF.cal.w / 2 - 24, OFF.cal.y - OFF.cal.h / 2 - 24, OFF.cal.w + 48, OFF.cal.h + 48, 20, NEO.pink),
  rectProp("off-door", OFF.door.x - OFF.door.w / 2 - 34, OFF.door.top - 34, OFF.door.w + 68, FEET - OFF.door.top + 10, 18, NEO.gold),
];
export const OfficeBack: React.FC = () => {
  const { desk } = OFF;
  return (
    <g>
      <L kind="bg">
        <Floor w={OFF.w} wall="#e3f0ff" floor="#c9b8e8" />
        <Glow x={OFF.cal.x} y={OFF.cal.y} r={420} o={0.3} c="#ffffff" />
      </L>
      <L kind="props">
        {/* office chair (Ethan sits on it: seat at hip height 98 × 1.85 above the floor) */}
        <g {...O} strokeWidth={2.6}>
          <rect x={OFF.ethanX - 70} y={FEET - 181} width={150} height={20} rx={8} fill="#4a4e69" />
          <rect x={OFF.ethanX - 92} y={FEET - 360} width={26} height={190} rx={10} fill="#4a4e69" />
          <rect x={OFF.ethanX - 6} y={FEET - 161} width={12} height={110} fill="#9aa3b5" />
          <path d={`M ${OFF.ethanX - 70} ${FEET - 30} L ${OFF.ethanX + 70} ${FEET - 30}`} strokeWidth={8} stroke="#9aa3b5" />
          <circle cx={OFF.ethanX - 64} cy={FEET - 14} r={12} fill="#4a4e69" />
          <circle cx={OFF.ethanX + 64} cy={FEET - 14} r={12} fill="#4a4e69" />
        </g>
        {/* the desk + a monitor (back to us) + papers */}
        <g {...O} strokeWidth={2.6}>
          <rect x={desk.x0 + 20} y={desk.top} width={24} height={FEET - desk.top} fill="#a86b42" />
          <rect x={desk.x1 - 44} y={desk.top} width={24} height={FEET - desk.top} fill="#a86b42" />
          <rect x={desk.x0} y={desk.top - 18} width={desk.x1 - desk.x0} height={26} rx={6} fill="#c98b5c" />
          <rect x={desk.x0 + 70} y={desk.top - 150} width={150} height={104} rx={8} fill="#9aa3b5" />
          <rect x={desk.x0 + 136} y={desk.top - 48} width={18} height={30} fill="#9aa3b5" />
          <rect x={desk.x0 + 260} y={desk.top - 26} width={90} height={8} fill="#ffffff" strokeWidth={1.8} />
          <rect x={desk.x0 + 268} y={desk.top - 33} width={90} height={8} fill="#ffffff" strokeWidth={1.8} />
        </g>
        <LevelDoor x={OFF.door.x} top={OFF.door.top} w={OFF.door.w} label="LEVEL 3" fill="#ffa26b" />
      </L>
      <NeonGroup props={offNeon} />
    </g>
  );
};

/** The weekend calendar. `ask` fills both days red ("ALL DAY"), `cross` strikes them, `three` puts "3 HRS" on Saturday,
 *  `erase` 0–1 rubs the anchor out again. */
export const WeekendCal: React.FC<{ readonly ask: number; readonly cross: number; readonly three: number; readonly erase: number }> = ({ ask, cross, three, erase }) => {
  const { x, y, w, h } = OFF.cal;
  const x0 = x - w / 2;
  const y0 = y - h / 2;
  const red = ask * (1 - erase);
  const day = (i: number, label: string) => {
    const bx = x0 + 24 + i * ((w - 60) / 2 + 12);
    const bw = (w - 60) / 2;
    return (
      <g key={label}>
        <rect x={bx} y={y0 + 84} width={bw} height={h - 108} rx={10} fill="#ffffff" {...O} strokeWidth={2.4} />
        {red > 0.01 && <rect x={bx} y={y0 + 84} width={bw} height={h - 108} rx={10} fill="#ff8c8c" opacity={red} stroke="none" />}
        <T x={bx + bw / 2} y={y0 + 130} t={label} size={38} c={PAL.navy} />
        {red > 0.01 && (
          <g opacity={red}>
            <T x={bx + bw / 2} y={y0 + 200} t="ALL" size={34} c="#8a1c1c" />
            <T x={bx + bw / 2} y={y0 + 238} t="DAY" size={34} c="#8a1c1c" />
          </g>
        )}
      </g>
    );
  };
  return (
    <L kind="props">
      <g {...O} strokeWidth={2.8}>
        <rect x={x0} y={y0} width={w} height={h} rx={14} fill="#fffaf0" />
        <rect x={x0} y={y0} width={w} height={64} rx={14} fill={PAL.coral} />
        <circle cx={x0 + 80} cy={y0} r={9} fill="#ffffff" />
        <circle cx={x0 + w - 80} cy={y0} r={9} fill="#ffffff" />
      </g>
      <T x={x} y={y0 + 45} t="THIS WEEKEND" size={32} c="#ffffff" />
      {day(0, "SAT")}
      {day(1, "SUN")}
      {cross > 0.01 && (1 - erase) > 0.01 && (
        <path
          d={`M ${x0 + 36} ${y0 + 100} L ${x0 + 36 + (w - 72) * Math.min(1, cross)} ${y0 + 100 + (h - 130) * Math.min(1, cross)} M ${x0 + w - 36} ${y0 + 100} L ${x0 + w - 36 - (w - 72) * Math.min(1, cross)} ${y0 + 100 + (h - 130) * Math.min(1, cross)}`}
          stroke="#d8342c"
          strokeWidth={12}
          strokeLinecap="round"
          opacity={1 - erase}
        />
      )}
      {three > 0.01 && (
        <g transform={`translate(${x0 + 24 + (w - 60) / 4} ${y0 + 222}) scale(${Math.min(1.08, three)})`} opacity={Math.min(1, three * 1.5)}>
          <rect x={-66} y={-30} width={132} height={56} rx={14} fill="#ffe27a" {...O} strokeWidth={2.4} />
          <T x={0} y={10} t="3 HRS" size={32} c={PAL.navy} />
        </g>
      )}
    </L>
  );
};

/** One anchor chip on the office wall (counter-move): text in a rounded box, optional strike. */
export const AnchorChip: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly fill: string; readonly c?: string; readonly strike?: boolean; readonly size?: number }> = ({ x, y, t, p, fill, c = PAL.navy, strike, size = 40 }) => {
  if (p <= 0.01) return null;
  const w = t.length * size * 0.66 + 56;
  const h = size * 1.75;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.5)}>
        <rect x={-w / 2} y={-h / 2 - 3} width={w} height={h} rx={16} fill={fill} {...O} strokeWidth={2.6} />
        <T x={0} y={size * 0.35} t={t} size={size} c={c} />
        {strike && <path d={`M ${-w / 2 + 16} ${size * 0.1} L ${w / 2 - 16} ${-size * 0.3}`} stroke="#d8342c" strokeWidth={8} strokeLinecap="round" />}
      </g>
    </L>
  );
};

/** A blackboard eraser (felt down), centre (x, y). */
export const Eraser: React.FC<{ readonly x: number; readonly y: number; readonly o: number }> = ({ x, y, o }) =>
  o > 0.01 ? (
    <L kind="props">
      <g opacity={Math.min(1, o)} transform={`translate(${x} ${y}) rotate(-12)`} {...O} strokeWidth={2.6}>
        <rect x={-70} y={-26} width={140} height={34} rx={8} fill="#c98b5c" />
        <rect x={-70} y={8} width={140} height={18} rx={6} fill="#f4f1ea" />
      </g>
    </L>
  ) : null;

// ================================================================== FLIP (2400): the board + the mirror
export const FLIP = {
  w: 2400,
  board: { x: 620, y: 400, w: 760, h: 460 },
  hostX: 1110,
  ethanX: 1390,
  mirror: { x: 1720, y: 400, r: 160 },
} as const;
const flipNeon = [
  rectProp("flip-board", FLIP.board.x - FLIP.board.w / 2 - 26, FLIP.board.y - FLIP.board.h / 2 - 26, FLIP.board.w + 52, FLIP.board.h + 52, 22, NEO.gold),
  circleProp("flip-mirror", FLIP.mirror.x, FLIP.mirror.y, FLIP.mirror.r + 34, NEO.purple),
];
export const FlipBack: React.FC = () => {
  const { board: b, mirror: m } = FLIP;
  return (
    <g>
      <L kind="bg">
        <Floor w={FLIP.w} wall="#fff1c9" floor="#9fd3c7" />
        <Glow x={b.x} y={b.y} r={560} o={0.3} c="#ffffff" />
      </L>
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          <rect x={b.x - b.w / 2 - 14} y={b.y - b.h / 2 - 14} width={b.w + 28} height={b.h + 28} rx={18} fill="#9aa3b5" />
          <rect x={b.x - b.w / 2} y={b.y - b.h / 2} width={b.w} height={b.h} rx={10} fill="#ffffff" />
          <path d={`M ${b.x - b.w / 2 + 30} ${b.y} L ${b.x + b.w / 2 - 30} ${b.y}`} strokeWidth={2} strokeDasharray="10 8" />
          {/* the mirror stand + gold frame */}
          <rect x={m.x - 14} y={m.y + m.r} width={28} height={FEET - m.y - m.r - 40} fill="#c98b5c" />
          <path d={`M ${m.x - 110} ${FEET - 24} L ${m.x + 110} ${FEET - 24} L ${m.x + 60} ${FEET - 56} L ${m.x - 60} ${FEET - 56} Z`} fill="#c98b5c" />
          <circle cx={m.x} cy={m.y} r={m.r + 14} fill="#e9b949" />
        </g>
      </L>
      <NeonGroup props={flipNeon} />
    </g>
  );
};
/** One block of the board's rows (bottom-left at x, base), size s. */
const Block: React.FC<{ readonly x: number; readonly base: number; readonly s: number; readonly c: string; readonly o?: number }> = ({ x, base, s, c, o = 1 }) =>
  o > 0.01 ? <rect x={x} y={base - s} width={s} height={s} rx={8} fill={c} opacity={Math.min(1, o)} {...O} strokeWidth={2.6} /> : null;
/** The two rows: Level 2 (a big block → a small one) and Level 3 (small → bigger → biggest). `r2`, `r3` 0–1 build them. */
export const FlipBoard: React.FC<{ readonly r2: number; readonly r3: number }> = ({ r2, r3 }) => {
  const { x, y, w } = FLIP.board;
  const x0 = x - w / 2;
  const base2 = y - 40;
  const base3 = y + 190;
  const arrow = (ax: number, ay: number, k: number, up: boolean) =>
    k > 0.01 ? (
      <g opacity={Math.min(1, k)}>
        <path d={`M ${ax} ${ay} L ${ax + 90} ${ay + (up ? -30 : 30)}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d={`M ${ax + 90} ${ay + (up ? -30 : 30)} l -26 ${up ? -4 : 22} M ${ax + 90} ${ay + (up ? -30 : 30)} l -12 ${up ? 22 : -26}`} stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none" />
      </g>
    ) : null;
  return (
    <L kind="props">
      {r2 > 0.01 && (
        <g opacity={Math.min(1, r2 * 1.5)}>
          <rect x={x0 + 24} y={base2 - 150} width={150} height={56} rx={12} fill="#ffc46b" {...O} strokeWidth={2.4} />
          <T x={x0 + 99} y={base2 - 110} t="LEVEL 2" size={30} c={PAL.navy} />
          <Block x={x0 + 230} base={base2} s={150} c="#ff8c8c" />
          {arrow(x0 + 400, base2 - 100, (r2 - 0.4) / 0.3, false)}
          <Block x={x0 + 520} base={base2} s={60} c="#ff8c8c" o={(r2 - 0.6) / 0.3} />
          <g opacity={Math.min(1, Math.max(0, (r2 - 0.7) / 0.3))}>
            <T x={x0 + 660} y={base2 - 20} t="BIG → SMALL" size={30} c="#8a1c1c" />
          </g>
        </g>
      )}
      {r3 > 0.01 && (
        <g opacity={Math.min(1, r3 * 1.5)}>
          <rect x={x0 + 24} y={base3 - 170} width={150} height={56} rx={12} fill="#ffa26b" {...O} strokeWidth={2.4} />
          <T x={x0 + 99} y={base3 - 130} t="LEVEL 3" size={30} c={PAL.navy} />
          <Block x={x0 + 230} base={base3} s={44} c="#4fc3b0" />
          <Block x={x0 + 300} base={base3} s={84} c="#4fc3b0" o={(r3 - 0.25) / 0.25} />
          <Block x={x0 + 410} base={base3} s={140} c="#4fc3b0" o={(r3 - 0.5) / 0.25} />
          <g opacity={Math.min(1, Math.max(0, (r3 - 0.75) / 0.25))}>
            <T x={x0 + 660} y={base3 - 20} t="SMALL → BIG" size={30} c="#1f6f63" />
          </g>
        </g>
      )}
    </L>
  );
};
export const FLIP_GATE = FLIP.mirror;

// ================================================================== STREET 1966 (3900)
// Two house FRONTS sized to the cast (doors as tall as a person at CAST_S), the lawn in front; billboards between.
export const ST = {
  w: 3900,
  freedmanX: 230,
  fraserX: 470,
  fraserDoorX: 1075, // beside door A, clear of the billboard
  bbA: { x: 780, y: 290, w: 400, h: 225 }, // Flow s16 → s17
  houseA: { x0: 1080, x1: 1820, door: 1320, win: 1640 },
  signA: { x: 1620, w: 380, h: 220 },
  bbB: { x: 2170, y: 290, w: 400, h: 225 }, // Flow s18 (its neon stays off-screen in house A's shots)
  hostX: 2170,
  houseB: { x0: 2460, x1: 3240, door: 2700, win: 3060 },
  volunteerX: 2470,
  signB: { x: 3480, w: 420, h: 230 },
  lens: { x: 3480, y: 300, r: 100 },
  camB: 2830, // house A's eave stays off-screen on the left // camera x at house B (billboard B and sign B both ≥ 60 px inside)
} as const;
const stNeon = [
  rectProp("st-bbA", ST.bbA.x - ST.bbA.w / 2 - 24, ST.bbA.y - ST.bbA.h / 2 - 24, ST.bbA.w + 48, ST.bbA.h + 48, 20, NEO.orange),
  rectProp("st-bbB", ST.bbB.x - ST.bbB.w / 2 - 24, ST.bbB.y - ST.bbB.h / 2 - 24, ST.bbB.w + 48, ST.bbB.h + 48, 20, NEO.cyan),
  rectProp("st-winB", ST.houseB.win - 128, 302, 256, 276, 14, NEO.gold),
];
const DOOR_TOP = 225;
const House: React.FC<{ readonly x0: number; readonly x1: number; readonly door: number; readonly win: number; readonly wall: string; readonly roof: string; readonly doorC: string; readonly open?: number }> = ({ x0, x1, door, win, wall, roof, doorC, open = 0 }) => {
  const dw = 230 * (1 - 0.82 * Math.min(1, open)); // the door panel swings in (narrows) as it opens
  return (
    <g {...O} strokeWidth={2.8}>
      <path d={`M ${x0 - 30} 205 L ${x0 + 140} 75 L ${x1 - 140} 75 L ${x1 + 30} 205 Z`} fill={roof} />
      <rect x={x0} y={195} width={x1 - x0} height={FEET - 195} fill={wall} />
      <rect x={x0 - 30} y={190} width={x1 - x0 + 60} height={22} rx={6} fill="#f8f3e6" />
      {/* doorway (dark inside) + door panel + knob */}
      <rect x={door - 115} y={DOOR_TOP} width={230} height={FEET - DOOR_TOP} fill="#4a3b33" />
      <rect x={door - 115} y={DOOR_TOP} width={dw} height={FEET - DOOR_TOP} fill={doorC} />
      {open < 0.5 && <circle cx={door - 115 + dw - 26} cy={FEET - 300} r={11} fill={PAL.mustard} />}
      <rect x={door - 150} y={FEET - 18} width={300} height={18} fill="#d8d2c4" />
      {/* window */}
      <rect x={win - 110} y={320} width={220} height={240} fill="#cfeeff" />
      <path d={`M ${win} 320 L ${win} 560 M ${win - 110} 440 L ${win + 110} 440`} strokeWidth={2.4} />
      <rect x={win - 126} y={560} width={252} height={18} fill="#f8f3e6" />
    </g>
  );
};
export const StreetBack: React.FC<{ readonly doorA: number; readonly doorB: number }> = ({ doorA, doorB }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={ST.w + 200} height={1300} fill="#bfe6ff" />
      <path d={`M -100 640 Q 500 560 1100 620 T 2300 610 T 3500 620 T ${ST.w + 100} 610 L ${ST.w + 100} ${FEET} L -100 ${FEET} Z`} fill="#c8e6a0" />
      <rect x={-100} y={FEET - 60} width={ST.w + 200} height={60} fill="#9fd36f" />
      <rect x={-100} y={FEET} width={ST.w + 200} height={300} fill="#d8d2c4" />
      <path d={`M -100 ${FEET} L ${ST.w + 100} ${FEET}`} stroke={INK} strokeWidth={2.4} />
      <path d={`M -100 ${FEET + 70} L ${ST.w + 100} ${FEET + 70}`} stroke="#b8b0a0" strokeWidth={6} strokeDasharray="60 40" />
    </L>
    <L kind="props">
      <House {...ST.houseA} wall="#ffe0b8" roof="#e07a5f" doorC="#4fc3b0" open={doorA} />
      <House {...ST.houseB} wall="#dff3e4" roof="#6a8caf" doorC="#ff9f6b" open={doorB} />
      {/* billboard posts */}
      <g {...O} strokeWidth={2.6}>
        {[ST.bbA, ST.bbB].map((b) => (
          <g key={b.x}>
            <rect x={b.x - b.w / 2 + 40} y={b.y + b.h / 2} width={22} height={FEET - 50 - b.y - b.h / 2} fill="#a86b42" />
            <rect x={b.x + b.w / 2 - 62} y={b.y + b.h / 2} width={22} height={FEET - 50 - b.y - b.h / 2} fill="#a86b42" />
          </g>
        ))}
      </g>
    </L>
    <NeonGroup props={stNeon} />
  </g>
);
/** The huge, badly lettered DRIVE CAREFULLY sign on its posts (bottom centre on the lawn). `ghost` = dashed proposal. */
export const DriveSign: React.FC<{ readonly x: number; readonly w: number; readonly h: number; readonly p: number; readonly ghost?: boolean }> = ({ x, w, h, p, ghost }) => {
  if (p <= 0.01) return null;
  const base = FEET - 40;
  const top = base - 120 - h;
  return (
    <L kind="props">
      <g opacity={Math.min(1, p * 1.5) * (ghost ? 0.8 : 1)} transform={`translate(${x} ${base}) scale(${Math.min(1.05, p)}) translate(${-x} ${-base})`}>
        <g {...O} strokeWidth={2.6} strokeDasharray={ghost ? "14 10" : undefined}>
          <rect x={x - w / 2 + 50} y={top + h - 10} width={20} height={base - top - h + 10} fill={ghost ? "#ffffff" : "#a86b42"} fillOpacity={ghost ? 0.4 : 1} />
          <rect x={x + w / 2 - 70} y={top + h - 10} width={20} height={base - top - h + 10} fill={ghost ? "#ffffff" : "#a86b42"} fillOpacity={ghost ? 0.4 : 1} />
          <path d={`M ${x - w / 2} ${top + 8} L ${x + w / 2 - 6} ${top} L ${x + w / 2} ${top + h} L ${x - w / 2 + 8} ${top + h - 6} Z`} fill={ghost ? "#ffffff" : "#e8d3a8"} fillOpacity={ghost ? 0.55 : 1} />
        </g>
        {/* badly lettered: uneven sizes, tilted lines */}
        <g transform={`rotate(-3 ${x} ${top + h * 0.38})`}>
          <T x={x} y={top + h * 0.42} t="DRIVE" size={h * 0.3} c="#2b2b2b" hand />
        </g>
        <g transform={`rotate(2 ${x} ${top + h * 0.78})`}>
          <T x={x + 6} y={top + h * 0.8} t="CAREFULLY" size={h * 0.24} c="#2b2b2b" hand />
        </g>
      </g>
    </L>
  );
};
/** Top edge of a DriveSign of height h (for chips sitting on it). */
export const signTop = (h: number) => FEET - 160 - h;
/** The tiny "BE A SAFE DRIVER" sticker in house B's window + the magnifier that shows it big. */
export const Sticker: React.FC<{ readonly p: number; readonly lens: number }> = ({ p, lens }) => {
  if (p <= 0.01) return null;
  const sx = ST.houseB.win + 60;
  const sy = 370;
  const { x, y, r } = ST.lens;
  return (
    <>
      <L kind="props">
        <rect x={sx - 15} y={sy - 11} width={30} height={22} rx={3} fill="#ffe27a" opacity={Math.min(1, p * 1.5)} {...O} strokeWidth={1.6} />
      </L>
      {lens > 0.01 && (
        <L kind="overlay">
          <g opacity={Math.min(1, lens * 1.5)}>
            <path d={`M ${sx + 16} ${sy - 4} L ${x - r * 0.85} ${y + r * 0.4}`} stroke={INK} strokeWidth={2.4} strokeDasharray="8 6" />
            <circle cx={x} cy={y} r={r * Math.min(1.05, lens)} fill="#ffffff" {...O} strokeWidth={4} />
            <rect x={x - 78} y={y - 50} width={156} height={100} rx={8} fill="#ffe27a" {...O} strokeWidth={2.2} />
            <T x={x} y={y - 8} t="BE A SAFE" size={28} c={PAL.navy} />
            <T x={x} y={y + 30} t="DRIVER" size={28} c={PAL.navy} />
          </g>
        </L>
      )}
    </>
  );
};

// ================================================================== MIND (1920)
export const MIND = {
  brain: { x: 450, y: 800 },
  card: { x: 1150, y: 600, w: 660, h: 420 },
  lock: { x: 1150, y: 330 },
} as const;
const mindNeon = [
  rectProp("mind-card", MIND.card.x - MIND.card.w / 2 - 26, MIND.card.y - MIND.card.h / 2 - 26, MIND.card.w + 52, MIND.card.h + 52, 22, NEO.pink),
  circleProp("mind-lock", MIND.lock.x, MIND.lock.y, 96, NEO.gold),
];
export const MindBack: React.FC = () => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={1300} fill="#fbe7f1" />
      <Glow x={MIND.card.x} y={MIND.card.y} r={620} o={0.35} c="#ffffff" />
      {[
        [180, 220, 120],
        [1700, 200, 150],
        [1780, 820, 120],
        [260, 960, 140],
      ].map(([cx, cy, r]) => (
        <path key={cx} d={`M ${cx - r} ${cy} Q ${cx - r / 2} ${cy - r / 2} ${cx} ${cy} T ${cx + r} ${cy}`} fill="none" stroke="#f3c6dc" strokeWidth={10} strokeLinecap="round" />
      ))}
    </L>
    <NeonGroup props={mindNeon} />
  </g>
);
/** The SELF-IMAGE file: two old lines + the new line typed as spoken (`typed` 0–1); `lock` 0–1 shuts the padlock. */
export const SelfImage: React.FC<{ readonly typed: number; readonly lock: number; readonly shake: number }> = ({ typed, lock, shake }) => {
  const { x, y, w, h } = MIND.card;
  const x0 = x - w / 2;
  const y0 = y - h / 2;
  const l1 = "I'M THE KIND OF PERSON";
  const l2 = "WHO CARES ABOUT SAFE DRIVING";
  const n = Math.round((l1.length + l2.length) * Math.min(1, typed));
  const dx = shake > 0.01 ? Math.sin(shake * 40) * 10 * (1 - shake) : 0;
  const { x: lx, y: ly } = MIND.lock;
  const sh = 36 * (1 - lock); // shackle lifted while open
  return (
    <g transform={`translate(${dx} 0)`}>
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          <rect x={x0} y={y0} width={w} height={h} rx={18} fill="#ffffff" />
          <rect x={x0} y={y0} width={w} height={74} rx={18} fill={PAL.navy} />
        </g>
        <T x={x} y={y0 + 52} t="MY SELF-IMAGE" size={40} c="#ffffff" />
        <T x={x0 + 40} y={y0 + 140} t="• GOOD NEIGHBOR" size={36} c={PAL.navy} anchor="start" />
        <T x={x0 + 40} y={y0 + 200} t="• LOVES MY GARDEN" size={36} c={PAL.navy} anchor="start" />
        {n > 0 && <T x={x0 + 40} y={y0 + 290} t={"• " + l1.slice(0, n)} size={42} c="#2563eb" hand anchor="start" />}
        {n > l1.length && <T x={x0 + 70} y={y0 + 352} t={l2.slice(0, n - l1.length)} size={42} c="#2563eb" hand anchor="start" />}
        {/* the padlock on the file */}
        <g {...O} strokeWidth={3}>
          <path d={`M ${lx - 34} ${ly - 20 - sh} L ${lx - 34} ${ly - 52 - sh} A 34 34 0 0 1 ${lx + 34} ${ly - 52 - sh} L ${lx + 34} ${ly - 20 - (lock > 0.5 ? 0 : sh)}`} fill="none" stroke="#9aa3b5" strokeWidth={14} />
          <rect x={lx - 56} y={ly - 24} width={112} height={92} rx={14} fill="#e9b949" />
          <circle cx={lx} cy={ly + 14} r={11} fill={INK} />
          <rect x={lx - 4} y={ly + 16} width={8} height={26} fill={INK} />
        </g>
      </L>
    </g>
  );
};
export const MIND_GATE = { x: MIND.lock.x, y: MIND.lock.y + 20, r: 78 } as const;

// ================================================================== FENCE (1920)
export const FENCE = {
  w: 3400, // Part 4 pans right to the LEVEL 4 door (off-screen in Part 3; far enough that frame + fence stay off-screen)
  door: { x: 2700, top: 360, w: 260 },
  ethanX: 960,
  frame: { x: 1580, y: 235, w: 400, h: 225 }, // Flow s19, shows on "a cage"
  sun: { x: 1260, y: 150, r: 70 }, // clear of the request bubbles (left) and Ethan's head
} as const;
// (no tube on the Flow frame: the picture only appears on "a cage", an empty neon frame before it looks broken)
const fenceNeon = [
  circleProp("fence-sun", FENCE.sun.x, FENCE.sun.y, FENCE.sun.r + 28, NEO.gold),
  rectProp("fence-door", FENCE.door.x - FENCE.door.w / 2 - 34, FENCE.door.top - 34, FENCE.door.w + 68, FEET - FENCE.door.top + 10, 18, NEO.gold),
];
export const FENCE_DOOR = { x: FENCE.door.x - FENCE.door.w / 2, y: FENCE.door.top, w: FENCE.door.w, h: FEET - FENCE.door.top } as const;
export const FenceBack: React.FC = () => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={FENCE.w + 200} height={1300} fill="#ffe1b0" />
      <circle cx={FENCE.sun.x} cy={FENCE.sun.y} r={FENCE.sun.r} fill="#fff6c9" />
      <path d={`M -100 640 Q 400 560 900 620 T 2020 600 T 3500 610 L 3500 ${FEET} L -100 ${FEET} Z`} fill="#b9e08c" />
      <rect x={-100} y={FEET} width={FENCE.w + 200} height={300} fill="#8fcf63" />
      <path d={`M -100 ${FEET} L ${FENCE.w + 100} ${FEET}`} stroke={INK} strokeWidth={2.4} />
    </L>
    <L kind="props">
      <LevelDoor x={FENCE.door.x} top={FENCE.door.top} w={FENCE.door.w} label="LEVEL 4" fill={STEP_C[3]} />
    </L>
    <NeonGroup props={fenceNeon} />
  </g>
);
/** Two picket fence sections (3 pointed posts, 3 rails), `d` px either side of Ethan; `cage` 0–1 adds the bars and the
 *  roof (bars at ± d/3 and ± 2d/3: none crosses his face). */
export const Fence: React.FC<{ readonly d: number; readonly cage: number }> = ({ d, cage }) => {
  const cx = FENCE.ethanX;
  const top = FEET - 320;
  const post = (x: number) => <path key={x} d={`M ${x - 14} ${FEET} L ${x - 14} ${top + 22} L ${x} ${top} L ${x + 14} ${top + 22} L ${x + 14} ${FEET} Z`} fill="#b07a4c" {...O} strokeWidth={2.6} />;
  const section = (xa: number, dir: 1 | -1) => {
    const xs = [xa, xa + dir * 140, xa + dir * 280];
    const x0 = Math.min(xs[0], xs[2]);
    return (
      <g>
        {[70, 160, 250].map((ry) => (
          <rect key={ry} x={x0} y={top + ry} width={280} height={20} fill="#c98b5c" {...O} strokeWidth={2.2} />
        ))}
        {xs.map(post)}
      </g>
    );
  };
  const ctop = 175;
  const k = Math.min(1, cage);
  return (
    <L kind="props">
      {section(cx - d, -1)}
      {section(cx + d, 1)}
      {cage > 0.01 && (
        <g opacity={Math.min(1, cage * 1.4)}>
          {[-2, -1, 1, 2].map((i) => (
            <rect key={i} x={cx + (i * d) / 3 - 5} y={ctop + (FEET - ctop) * (1 - k)} width={10} height={(FEET - ctop) * k} fill="#5b4636" {...O} strokeWidth={1.6} />
          ))}
          {[-1, 1].map((i) => (
            <rect key={`p${i}`} x={cx + i * d - 7} y={ctop + (FEET - ctop) * (1 - k)} width={14} height={(top - ctop) * k + 4} fill="#5b4636" {...O} strokeWidth={1.6} />
          ))}
          <rect x={cx - d - 20} y={ctop - 16} width={2 * d + 40} height={24} rx={6} fill="#5b4636" {...O} strokeWidth={2.4} />
        </g>
      )}
    </L>
  );
};

/** The "LIFETIME CONTRACT" that one yes seems to sign; `tear` 0–1 rips it in two. Centre (x, y). */
export const Contract: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly tear: number }> = ({ x, y, p, tear }) => {
  if (p <= 0.01) return null;
  const half = (side: -1 | 1) => (
    <g transform={`translate(${side * 60 * tear} ${30 * tear}) rotate(${side * 14 * tear} ${x} ${y})`}>
      <clipPath id={`dl-contract-${side}`}>
        <path d={side < 0 ? `M ${x - 200} ${y - 160} L ${x + 8} ${y - 160} L ${x - 10} ${y - 60} L ${x + 12} ${y + 30} L ${x - 6} ${y + 160} L ${x - 200} ${y + 160} Z` : `M ${x + 200} ${y - 160} L ${x + 8} ${y - 160} L ${x - 10} ${y - 60} L ${x + 12} ${y + 30} L ${x - 6} ${y + 160} L ${x + 200} ${y + 160} Z`} />
      </clipPath>
      <g clipPath={`url(#dl-contract-${side})`}>
        <rect x={x - 150} y={y - 115} width={300} height={230} rx={10} fill="#fffaf0" {...O} strokeWidth={2.8} />
        <T x={x} y={y - 62} t="LIFETIME" size={34} c={PAL.navy} />
        <T x={x} y={y - 24} t="CONTRACT" size={34} c={PAL.navy} />
        {[14, 40, 66].map((dy) => (
          <path key={dy} d={`M ${x - 110} ${y + dy} L ${x + 110} ${y + dy}`} stroke="#c6c6c6" strokeWidth={4} />
        ))}
        <T x={x + 40} y={y + 100} t="yes ✓" size={30} c="#2563eb" hand />
      </g>
    </g>
  );
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)}) translate(${-x} ${-y})`} opacity={Math.min(1, p * 1.5) * (1 - Math.max(0, tear - 0.6) / 0.4)}>
        {half(-1)}
        {half(1)}
      </g>
    </L>
  );
};
