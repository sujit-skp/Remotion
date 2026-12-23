// Story 17.3 · Part 7 sets (Claude, 2026-12-22). Bright worlds, 2–4 props each, own neon tubes.
//   PATTERN 3600-px world: the chart (rare highs vs consistency), Ethan, Flow s36, the LEVEL 8 door (off-screen first).
//   LADDER  3000-px world: the 8-rung ladder (rung 8 glows), Ethan's cracking memory cloud, Flow s37, Freyd (plain
//           figure), the DARVO board (gateway into the skit).
//   OFFICE2 1920-px world: Ethan, the coworker, the report on the desk, Flow s38 → s39, the three DARVO step cards.
import React from "react";
import { Glow, T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, circleProp, rectProp } from "./neon";
import { FEET, STEP_C } from "./sets1";

export const Floor: React.FC<{ readonly w: number; readonly wall: string; readonly floor: string }> = ({ w, wall, floor }) => (
  <>
    <rect x={-100} y={-100} width={w + 200} height={FEET + 100} fill={wall} />
    <rect x={-100} y={FEET} width={w + 200} height={300} fill={floor} />
    <path d={`M -100 ${FEET} L ${w + 100} ${FEET}`} stroke={INK} strokeWidth={2.4} />
    <rect x={-100} y={FEET - 24} width={w + 200} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
  </>
);
export const Door: React.FC<{ readonly x: number; readonly top: number; readonly w: number; readonly label: string; readonly fill: string }> = ({ x, top, w, label, fill }) => (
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

// ================================================================== PATTERN (3400)
export const PATT = {
  w: 3600,
  chart: { x: 760, y: 420, w: 820, h: 460 },
  ethanX: 1340,
  frame: { x: 1680, y: 450, w: 300, h: 169 }, // Flow s36
  door: { x: 2850, top: 360, w: 260 }, // held door shot clamps at focus 2832: the s36 frame stays out of the pan's end
} as const;
export const PATT_DOOR = { x: PATT.door.x - PATT.door.w / 2, y: PATT.door.top, w: PATT.door.w, h: FEET - PATT.door.top } as const;
const pattNeon = [
  rectProp("patt-chart", PATT.chart.x - PATT.chart.w / 2 - 26, PATT.chart.y - PATT.chart.h / 2 - 26, PATT.chart.w + 52, PATT.chart.h + 52, 22, NEO.cyan),
  rectProp("patt-frame", PATT.frame.x - PATT.frame.w / 2 - 22, PATT.frame.y - PATT.frame.h / 2 - 22, PATT.frame.w + 44, PATT.frame.h + 44, 18, NEO.pink),
  rectProp("patt-door", PATT.door.x - PATT.door.w / 2 - 34, PATT.door.top - 34, PATT.door.w + 68, FEET - PATT.door.top + 10, 18, NEO.gold),
];
export const PatternBack: React.FC = () => (
  <g>
    <L kind="bg">
      <Floor w={PATT.w} wall="#e9f5ff" floor="#d6c2a8" />
    </L>
    <L kind="props">
      <Door x={PATT.door.x} top={PATT.door.top} w={PATT.door.w} label="LEVEL 8" fill={STEP_C[7]} />
    </L>
    <NeonGroup props={pattNeon} />
  </g>
);
/** The chart: the jagged line (mostly low, rare spikes) drawn by `a`, the steady line by `b`. */
export const PatternChart: React.FC<{ readonly a: number; readonly b: number; readonly hi: number }> = ({ a, b, hi }) => {
  const { x, y, w, h } = PATT.chart;
  const x0 = x - w / 2 + 60;
  const y0 = y - h / 2;
  const base = y0 + h - 70;
  const vals = [0.15, 0.1, 0.2, 0.9, 0.1, 0.05, 0.15, 0.1, 0.85, 0.1, 0.15, 0.05];
  const pts = vals.map((v, i) => [x0 + i * ((w - 120) / (vals.length - 1)), base - v * (h - 160)] as const);
  const n = Math.max(2, Math.round(pts.length * Math.min(1, a)));
  return (
    <L kind="props">
      <rect x={x - w / 2} y={y0} width={w} height={h} rx={14} fill="#ffffff" {...O} strokeWidth={2.8} />
      <path d={`M ${x0} ${base} L ${x0 + w - 120} ${base}`} stroke="#c6c6c6" strokeWidth={3} />
      {a > 0.01 && <path d={pts.slice(0, n).map((p, i) => `${i ? "L" : "M"} ${p[0]} ${p[1]}`).join(" ")} fill="none" stroke="#e0414f" strokeWidth={7} strokeLinejoin="round" />}
      {hi > 0.01 &&
        [3, 8].map((i) => (
          <g key={i} opacity={Math.min(1, hi)}>
            <circle cx={pts[i][0]} cy={pts[i][1]} r={20} fill="#ffd23f" {...O} strokeWidth={2} />
          </g>
        ))}
      {hi > 0.01 && (
        <g opacity={Math.min(1, hi)}>
          <T x={x - w / 2 + 40} y={y0 + 46} t="RARE HIGHS" size={28} c="#b23a2a" anchor="start" />
        </g>
      )}
      {b > 0.01 && (
        <g opacity={Math.min(1, b * 1.5)}>
          <path d={`M ${x0} ${base - 0.55 * (h - 160)} L ${x0 + (w - 120) * Math.min(1, b)} ${base - 0.55 * (h - 160)}`} stroke="#2563eb" strokeWidth={8} strokeLinecap="round" />
          <T x={x + w / 2 - 40} y={y0 + 46} t="CONSISTENT" size={28} c="#2563eb" anchor="end" />
        </g>
      )}
    </L>
  );
};

// ================================================================== LADDER (2800)
export const LAD = {
  w: 3000,
  ladderX: 300,
  ethanX: 900,
  frame: { x: 1180, y: 200, w: 300, h: 169 }, // Flow s37
  freydX: 1560,
  board: { x: 2260, y: 420, w: 540, h: 380 }, // DARVO (gateway); its neon stays off the first (x 0–1920) shot
  camB: 1640,
} as const;
const ladNeon = [
  rectProp("lad-board", LAD.board.x - LAD.board.w / 2 - 26, LAD.board.y - LAD.board.h / 2 - 26, LAD.board.w + 52, LAD.board.h + 52, 22, NEO.purple),
  rectProp("lad-frame", LAD.frame.x - LAD.frame.w / 2 - 22, LAD.frame.y - LAD.frame.h / 2 - 22, LAD.frame.w + 44, LAD.frame.h + 44, 18, NEO.cyan),
];
export const LadderBack: React.FC = () => (
  <g>
    <L kind="bg">
      <Floor w={LAD.w} wall="#efe9ff" floor="#b9b0d8" />
    </L>
    <NeonGroup props={ladNeon} />
  </g>
);
/** The eight-rung ladder; `top` 0–1 lights rung 8. */
export const Ladder: React.FC<{ readonly top: number }> = ({ top }) => {
  const x = LAD.ladderX;
  const y0 = 110;
  const step = (FEET - 40 - y0) / 8;
  return (
    <L kind="props">
      <g {...O} strokeWidth={2.8}>
        <rect x={x - 80} y={y0 - 20} width={20} height={FEET - y0 + 20} fill="#c98b5c" />
        <rect x={x + 60} y={y0 - 20} width={20} height={FEET - y0 + 20} fill="#c98b5c" />
        {Array.from({ length: 8 }, (_, i) => {
          const ry = FEET - 40 - i * step;
          return <rect key={i} x={x - 70} y={ry - 10} width={140} height={20} rx={6} fill={i === 7 && top > 0.01 ? "#ffd23f" : STEP_C[i]} />;
        })}
      </g>
      {top > 0.01 && <Glow x={x} y={FEET - 40 - 7 * step} r={120} o={0.6 * top} c="#ffd23f" />}
      {Array.from({ length: 8 }, (_, i) => (
        <T key={i} x={x} y={FEET - 40 - i * step + 9} t={String(i + 1)} size={22} c={PAL.navy} />
      ))}
    </L>
  );
};
/** The DARVO board; `p[0..2]` reveal DENY / ATTACK / REVERSE VICTIM & OFFENDER. */
export const DarvoBoard: React.FC<{ readonly p: readonly number[] }> = ({ p }) => {
  const { x, y, w, h } = LAD.board;
  const x0 = x - w / 2;
  const y0 = y - h / 2;
  const rows: readonly (readonly [string, string, string])[] = [
    ["D", "DENY", "#ff8c8c"],
    ["A", "ATTACK", "#ffc46b"],
    ["RVO", "REVERSE VICTIM & OFFENDER", "#c39bef"],
  ];
  return (
    <L kind="props">
      <rect x={x0} y={y0} width={w} height={h} rx={16} fill="#ffffff" {...O} strokeWidth={2.8} />
      <T x={x} y={y0 + 70} t="DARVO" size={64} c={PAL.navy} />
      {rows.map(([k, t, c], i) =>
        p[i] > 0.01 ? (
          <g key={k} opacity={Math.min(1, p[i] * 1.5)}>
            <rect x={x0 + 24} y={y0 + 110 + i * 84} width={i === 2 ? 90 : 64} height={60} rx={10} fill={c} {...O} strokeWidth={2.2} />
            <T x={x0 + 24 + (i === 2 ? 45 : 32)} y={y0 + 151 + i * 84} t={k} size={i === 2 ? 28 : 36} c={PAL.navy} />
            {i < 2 ? (
              <T x={x0 + 110} y={y0 + 151 + i * 84} t={t} size={34} c={PAL.navy} anchor="start" />
            ) : (
              <>
                <T x={x0 + 134} y={y0 + 300} t="REVERSE VICTIM" size={30} c={PAL.navy} anchor="start" />
                <T x={x0 + 134} y={y0 + 334} t="& OFFENDER" size={30} c={PAL.navy} anchor="start" />
              </>
            )}
          </g>
        ) : null,
      )}
    </L>
  );
};
export const LAD_GATE = { x: LAD.board.x - LAD.board.w / 2, y: LAD.board.y - LAD.board.h / 2, w: LAD.board.w, h: LAD.board.h } as const;

// ================================================================== OFFICE2 (1920): the DARVO skit
export const OFF2 = {
  ethanX: 520,
  coworkerX: 1250,
  frame: { x: 800, y: 200, w: 280, h: 158 }, // Flow s38 → s39, between the heads
  desk: { x0: 760, x1: 1080, top: 700 },
  steps: { x: 1630, y0: 300, dy: 120, w: 420 },
} as const;
const off2Neon = [circleProp("off2-lamp", 1650, 160, 56, NEO.gold)];
export const Office2Back: React.FC = () => {
  const { desk } = OFF2;
  return (
    <g>
      <L kind="bg">
        <Floor w={1920} wall="#fff1e6" floor="#a9c7e3" />
        <circle cx={1650} cy={160} r={40} fill="#fff6c9" stroke={INK} strokeWidth={2.4} />
      </L>
      <L kind="props">
        <g {...O} strokeWidth={2.6}>
          <rect x={desk.x0} y={desk.top} width={desk.x1 - desk.x0} height={24} rx={6} fill="#c98b5c" />
          <rect x={desk.x0 + 20} y={desk.top + 24} width={22} height={FEET - desk.top - 48} fill="#a86b42" />
          <rect x={desk.x1 - 42} y={desk.top + 24} width={22} height={FEET - desk.top - 48} fill="#a86b42" />
          {/* the report on the desk */}
          <rect x={(desk.x0 + desk.x1) / 2 - 80} y={desk.top - 90} width={160} height={96} rx={6} fill="#ffffff" transform={`rotate(-6 ${(desk.x0 + desk.x1) / 2} ${desk.top - 40})`} />
        </g>
        <g transform={`rotate(-6 ${(desk.x0 + desk.x1) / 2} ${desk.top - 40})`}>
          <T x={(desk.x0 + desk.x1) / 2} y={desk.top - 54} t="REPORT" size={24} c={PAL.navy} />
          <T x={(desk.x0 + desk.x1) / 2} y={desk.top - 24} t="by ETHAN" size={20} c="#2563eb" hand />
        </g>
      </L>
      <NeonGroup props={off2Neon} />
    </g>
  );
};
/** The three DARVO step cards on the right wall; `p[i]` shows card i, `on` highlights the active one. */
export const StepCards: React.FC<{ readonly p: readonly number[]; readonly on: number }> = ({ p, on }) => {
  const { x, y0, dy, w } = OFF2.steps;
  const cards = ["1 · DENY", "2 · ATTACK", "3 · REVERSE THE ROLES"] as const;
  return (
    <L kind="overlay">
      {cards.map((t, i) =>
        p[i] > 0.01 ? (
          <g key={t} transform={`translate(${x} ${y0 + i * dy}) scale(${Math.min(1.06, p[i])})`} opacity={Math.min(1, p[i] * 1.5)}>
            <rect x={-w / 2} y={-40} width={w} height={80} rx={16} fill={on === i ? "#ffd9d2" : PAL.paper} {...O} strokeWidth={on === i ? 4 : 2.6} />
            <T x={0} y={14} t={t} size={36} c={PAL.navy} />
          </g>
        ) : null,
      )}
    </L>
  );
};
