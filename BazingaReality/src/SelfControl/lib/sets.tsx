// Story 14 sets — wide worlds the camera glides through (Story 03 way, no hard cuts inside a place). Each set draws its
// world inside <L kind="bg"> (hidden in the layout-QA renders) and renders `children` on top; feet on y = FEET (905).
// Own setup for this story (none reused from earlier stories):
//   1 APARTMENT   Lena's flat at 11:42 PM: desk · couch · bed · kitchen (Acts 1, 6 Law 1, 8)
//   2 WORKSHOP    Trump's workshop: blueprint board, workbench with a horseshoe magnet, round window (host explainers)
//   3 LAB         the psychology-lab corridor: 1998 cookie lab · 1960s nursery room · 2017 test room (Acts 2–3)
//   4 BRAINSCAPE  inside the head: the amber WANTING highway and the small blue LIKING islands; value desk (Acts 2, 5)
//   5 CASINO      the savanna (one fruit tree) → the feed casino (Act 3)
//   6 CORRIDOR    four numbered doors, one trap behind each (Act 4)
//   7 FACTORY     the impulse factory: CUE · SPIKE · ATTORNEY · ACTION on a conveyor (Act 5)
//   8 BEACH       the craving wave (Act 5, Law 3)
//   9 PARK        the five-laws park: switch track · waiting bench · audit desk · brick tower (Act 6)
//  10 STREET      week two: the quiet front desk · the restaurant · the open workshop (Act 7)
// Calm: 2–4 props per area, light/mid colours (the host's black lines need them), thin 2.2 px outlines, bright colours.
import React from "react";
import { PAL } from "../../core";
import { Divider, FEET, Floor, O, Wall, Window } from "./places";
import { NEO, NeonGroup, NeonProp, circleProp, pathProp, rectProp } from "./neon";
import { CAST_S } from "./cast";
import { L } from "./qa";
import { Txt } from "./ui";
import { useSid } from "./view";

export { FEET };
type Kids = { readonly children?: React.ReactNode };
const INK = PAL.ink;
const BG: React.FC<Kids> = ({ children }) => <L kind="bg">{children}</L>;

/** Soft light pool (radial gradient, no edge) centred at (x, y). */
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

/** SEAT (core Toon): a seated figure's hips are 98 units × scale above the floor. */
export const seatTop = (s: number) => FEET - 98 * s;

const NightCity: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number }> = ({ x, y, w, h }) => (
  <g>
    <circle cx={x + w * 0.78} cy={y + h * 0.22} r={22} fill="#f6f1d3" {...O} />
    {[
      [0, 0.6, 0.2],
      [0.18, 0.45, 0.17],
      [0.34, 0.68, 0.15],
      [0.48, 0.4, 0.2],
      [0.67, 0.56, 0.16],
      [0.82, 0.5, 0.18],
    ].map(([bx, by, bw], i) => (
      <g key={i}>
        <rect x={x + bx * w} y={y + by * h} width={bw * w} height={h * (1 - by)} fill="#2d3870" stroke="none" />
        {[0, 1, 2].map((r) => (
          <rect key={r} x={x + (bx + bw * 0.3) * w} y={y + (by + 0.08 + r * 0.1) * h} width={bw * w * 0.35} height={h * 0.04} fill={(i + r) % 2 ? "#ffd27a" : "#46528a"} stroke="none" />
        ))}
      </g>
    ))}
  </g>
);

// =================================================================== 1. APARTMENT
/** World 4400: STUDY (0–1300: desk 640 with laptop + open book, window 1050) · LIVING (1300–2500: couch 1900, floor lamp
 *  2300) · BEDROOM (2500–3500: nightstand 2650, bed 3050, head left) · KITCHEN (3500–4400: counter + charger 3800,
 *  fridge 4200). `night` 0–1 (Act 8 keeps night); `lamp` 0–1. Wall clocks show `clock`. */
export const APT_W = 4400;
export const APT = { desk: 640, chair: 470, win: 1050, couch: 1900, lamp: 2300, stand: 2650, bed: 3050, bedSit: 2860, counter: 3800, fridge: 4200 } as const;
// neon: the study window, the kitchen fridge, the living-room lamp shade (Story 12 rule: one lap per scene)
const APT_NEON: readonly NeonProp[] = [
  rectProp("win", APT.win - 170, 150, 340, 340, 10, NEO.pink),
  rectProp("fridge", APT.fridge - 146, FEET - 656, 292, 650, 22, NEO.cyan),
  pathProp("lamp", `M ${APT.lamp - 80} ${FEET - 464} L ${APT.lamp - 52} ${FEET - 568} L ${APT.lamp + 52} ${FEET - 568} L ${APT.lamp + 80} ${FEET - 464} Z`, [APT.lamp - 80, FEET - 568, APT.lamp + 80, FEET - 464], 480, NEO.orange, 3.4),
];
export const Apartment: React.FC<Kids & { readonly lamp?: number; readonly clock?: string; readonly clocks?: boolean }> = ({ children, lamp = 1, clock = "11:42", clocks = true }) => {
  const mt = seatTop(CAST_S);
  return (
    <g>
      <BG>
        <Wall x={-80} w={1380} c="#c7d0f2" />
        <Wall x={1300} w={1200} c="#d9cdf0" />
        <Wall x={2500} w={1000} c="#c4d9ef" />
        <Wall x={3500} w={980} c="#f2dfc4" />
        <Floor x={-80} w={APT_W + 160} c="#c99f78" />
        <Divider x={1300} c="#efe4d2" />
        <Divider x={2500} c="#efe4d2" />
        <Divider x={3500} c="#efe4d2" />
        <Window x={APT.win - 150} y={170} w={300} h={300} sky="#3b4a86">
          <NightCity x={APT.win - 150} y={170} w={300} h={300} />
        </Window>
        <g {...O}>
          {/* study: desk + chair (seat at the seated-hip height, back on the left, sitter faces right) */}
          <rect x={APT.desk - 230} y={FEET - 300} width={460} height={28} rx={6} fill="#e7c9a0" />
          <rect x={APT.desk - 210} y={FEET - 272} width={22} height={272} fill="#b98d62" />
          <rect x={APT.desk + 188} y={FEET - 272} width={22} height={272} fill="#b98d62" />
          <rect x={APT.chair - 80} y={mt - 240} width={22} height={240 + (FEET - mt)} rx={6} fill="#4a4e69" />
          <rect x={APT.chair - 80} y={mt} width={150} height={20} rx={6} fill="#4a4e69" />
          <rect x={APT.chair + 50} y={mt + 20} width={18} height={FEET - mt - 20} fill="#4a4e69" />
          {/* laptop + open book on the desk */}
          <path d={`M ${APT.desk - 20} ${FEET - 302} L ${APT.desk - 40} ${FEET - 420} L ${APT.desk + 140} ${FEET - 420} L ${APT.desk + 120} ${FEET - 302} Z`} fill="#5c6672" />
          <path d={`M ${APT.desk - 28} ${FEET - 312} L ${APT.desk - 44} ${FEET - 410} L ${APT.desk + 134} ${FEET - 410} L ${APT.desk + 114} ${FEET - 312} Z`} fill="#eef6ff" />
          <path d={`M ${APT.desk + 150} ${FEET - 302} Q ${APT.desk + 180} ${FEET - 318} ${APT.desk + 210} ${FEET - 302} Q ${APT.desk + 180} ${FEET - 312} ${APT.desk + 150} ${FEET - 302} Z`} fill={PAL.paper} />
          {/* living: couch + floor lamp */}
          <rect x={APT.couch - 300} y={FEET - 250} width={600} height={120} rx={30} fill="#5f8fbf" />
          <rect x={APT.couch - 320} y={mt - 6} width={640} height={FEET - mt - 30} rx={20} fill="#6fa0cf" />
          <rect x={APT.couch - 340} y={FEET - 200} width={60} height={170} rx={20} fill="#5f8fbf" />
          <rect x={APT.couch + 280} y={FEET - 200} width={60} height={170} rx={20} fill="#5f8fbf" />
          <rect x={APT.couch - 300} y={FEET - 30} width={18} height={30} fill="#3d405b" />
          <rect x={APT.couch + 282} y={FEET - 30} width={18} height={30} fill="#3d405b" />
          <path d={`M ${APT.lamp} ${FEET} L ${APT.lamp} ${FEET - 470}`} strokeWidth={6} />
          <path d={`M ${APT.lamp - 70} ${FEET - 470} L ${APT.lamp - 46} ${FEET - 560} L ${APT.lamp + 46} ${FEET - 560} L ${APT.lamp + 70} ${FEET - 470} Z`} fill={lamp > 0.5 ? "#f6d28a" : "#d9cfb8"} />
          <ellipse cx={APT.lamp} cy={FEET - 4} rx={50} ry={10} fill="#3d405b" />
          {/* bedroom: nightstand + bed (head left) */}
          <rect x={APT.stand - 80} y={FEET - 230} width={160} height={230} rx={8} fill={PAL.wood} />
          <path d={`M ${APT.stand - 70} ${FEET - 130} L ${APT.stand + 70} ${FEET - 130}`} />
          <rect x={APT.bed - 330} y={FEET - 300} width={36} height={300} rx={8} fill="#8a5a3c" />
          <rect x={APT.bed - 300} y={mt + 4} width={630} height={FEET - mt - 40} rx={12} fill="#8a5a3c" />
          <rect x={APT.bed - 300} y={mt - 30} width={630} height={52} rx={18} fill="#eef1fb" />
          <rect x={APT.bed - 80} y={mt - 34} width={410} height={60} rx={20} fill="#e39bb3" />
          <rect x={APT.bed - 280} y={mt - 70} width={150} height={46} rx={20} fill={PAL.paper} />
          <rect x={APT.bed - 290} y={FEET - 40} width={20} height={40} fill="#6b4a2e" />
          <rect x={APT.bed + 300} y={FEET - 40} width={20} height={40} fill="#6b4a2e" />
          {/* kitchen: counter + fridge */}
          <rect x={APT.counter - 260} y={FEET - 320} width={520} height={320} rx={8} fill="#7fb3c7" />
          <rect x={APT.counter - 280} y={FEET - 340} width={560} height={28} rx={6} fill="#eef1fb" />
          {[APT.counter - 170, APT.counter + 10].map((dx) => (
            <rect key={dx} x={dx} y={FEET - 280} width={160} height={240} rx={8} fill="#8fc0d2" />
          ))}
          <rect x={APT.fridge - 130} y={FEET - 640} width={260} height={640} rx={20} fill="#f4f6fb" />
          <path d={`M ${APT.fridge - 130} ${FEET - 420} L ${APT.fridge + 130} ${FEET - 420}`} />
          <rect x={APT.fridge + 90} y={FEET - 560} width={14} height={90} rx={6} fill="#9aa3ad" />
          <rect x={APT.fridge + 90} y={FEET - 380} width={14} height={110} rx={6} fill="#9aa3ad" />
        </g>
        {/* wall clocks (digital panels) */}
        {/* (no living-room clock: at every held view it would sit cut at a frame edge) */}
        {clocks && [APT.desk + 260, APT.bed + 100].map((cx) => (
          <g key={cx}>
            <rect x={cx - 76} y={180} width={152} height={70} rx={14} fill="#2d3142" {...O} />
            <Txt x={cx} y={230} t={clock} size={40} color="#ffb35e" />
          </g>
        ))}
        {lamp > 0.01 && <Glow x={APT.lamp} y={FEET - 500} r={420} o={0.5 * lamp} />}
        <NeonGroup props={APT_NEON} />
      </BG>
      {children}
    </g>
  );
};

// =================================================================== 2. WORKSHOP (Trump's)
/** World 3600: BLUEPRINT board (BOARD rect) on the left wall; workbench (BENCH, a horseshoe magnet + a small phone on it)
 *  in the middle; a round window + pegboard on the right. Host spots: hostL left of the bench, hostR at the right. */
export const WORK_W = 3600;
export const BOARD = { x: 160, y: 110, w: 1300, h: 640 } as const;
export const WORK = { bench: 2050, hostL: 1680, hostR: 3250, win: 2900 } as const;
const WORK_NEON: readonly NeonProp[] = [
  rectProp("board", BOARD.x - 34, BOARD.y - 34, BOARD.w + 68, BOARD.h + 68, 14, NEO.cyan, 4.4),
  circleProp("win", WORK.win, 330, 186, NEO.orange),
  rectProp("peg", WORK.bench - 276, 224, 552, 292, 12, NEO.pink, 3.6),
];
const WORK_NEON_NOWIN = WORK_NEON.filter((n) => n.id !== "win");
/** `win` false hides the round window (its circle sat behind Lena's head at the five-ton magnet). */
export const Workshop: React.FC<Kids & { readonly magnet?: boolean; readonly win?: boolean }> = ({ children, magnet = true, win = true }) => (
  <g>
    <BG>
      <Wall x={-80} w={WORK_W + 160} c="#f6dcb8" />
      <Floor x={-80} w={WORK_W + 160} c="#b9875e" />
      <g {...O}>
        {/* blueprint board */}
        <rect x={BOARD.x - 20} y={BOARD.y - 20} width={BOARD.w + 40} height={BOARD.h + 40} rx={12} fill={PAL.woodDark} />
        <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} rx={6} fill="#2f6fa8" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={`v${i}`} d={`M ${BOARD.x + (i + 1) * (BOARD.w / 13)} ${BOARD.y + 6} L ${BOARD.x + (i + 1) * (BOARD.w / 13)} ${BOARD.y + BOARD.h - 6}`} stroke="#5d93c4" strokeWidth={1.4} />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <path key={`h${i}`} d={`M ${BOARD.x + 6} ${BOARD.y + (i + 1) * (BOARD.h / 7)} L ${BOARD.x + BOARD.w - 6} ${BOARD.y + (i + 1) * (BOARD.h / 7)}`} stroke="#5d93c4" strokeWidth={1.4} />
        ))}
        {/* workbench */}
        <rect x={WORK.bench - 300} y={FEET - 330} width={600} height={36} rx={6} fill="#d49a62" />
        <rect x={WORK.bench - 280} y={FEET - 294} width={30} height={294} fill={PAL.woodDark} />
        <rect x={WORK.bench + 250} y={FEET - 294} width={30} height={294} fill={PAL.woodDark} />
        <rect x={WORK.bench - 250} y={FEET - 120} width={500} height={20} fill={PAL.woodDark} />
        {/* round window + pegboard */}
        {win && (
          <g>
            <circle cx={WORK.win} cy={330} r={170} fill="#f2dfb4" />
            <circle cx={WORK.win} cy={330} r={150} fill="#bfe6f5" />
            <path d={`M ${WORK.win - 150} 330 L ${WORK.win + 150} 330 M ${WORK.win} 180 L ${WORK.win} 480`} stroke="#f2dfb4" strokeWidth={12} />
          </g>
        )}
        <rect x={WORK.bench - 260} y={240} width={520} height={260} rx={10} fill="#e3c39c" />
        {Array.from({ length: 8 }, (_, i) =>
          Array.from({ length: 4 }, (_, j) => <circle key={`${i}-${j}`} cx={WORK.bench - 220 + i * 62} cy={280 + j * 60} r={5} fill="#b98d62" stroke="none" />),
        )}
        {/* tools on the pegboard */}
        <path d={`M ${WORK.bench - 170} 300 L ${WORK.bench - 170} 440`} stroke="#9aa3ad" strokeWidth={14} />
        <rect x={WORK.bench - 200} y={290} width={60} height={30} rx={6} fill="#5c6672" />
        <path d={`M ${WORK.bench + 120} 300 L ${WORK.bench + 170} 460`} stroke={PAL.coral} strokeWidth={12} />
        <circle cx={WORK.bench + 20} cy={360} r={50} fill="none" stroke={PAL.teal} strokeWidth={10} />
      </g>
      {magnet && (
        <g {...O}>
          {/* horseshoe magnet on the bench */}
          <path d={`M ${WORK.bench - 150} ${FEET - 332} L ${WORK.bench - 150} ${FEET - 420} A 70 70 0 0 1 ${WORK.bench + 0} ${FEET - 420} L ${WORK.bench} ${FEET - 332} L ${WORK.bench - 34} ${FEET - 332} L ${WORK.bench - 34} ${FEET - 420} A 36 36 0 0 0 ${WORK.bench - 116} ${FEET - 420} L ${WORK.bench - 116} ${FEET - 332} Z`} fill="#e2525c" />
          <rect x={WORK.bench - 150} y={FEET - 362} width={34} height={30} fill="#d7dde5" />
          <rect x={WORK.bench - 34} y={FEET - 362} width={34} height={30} fill="#d7dde5" />
        </g>
      )}
      <NeonGroup props={win ? WORK_NEON : WORK_NEON_NOWIN} />
    </BG>
    {children}
  </g>
);

// =================================================================== 3. LAB corridor
/** World 5400, three rooms side by side: COOKIE LAB 1998 (0–1800: oven 300, table 1000), NURSERY 1960s (1800–3600:
 *  small table 2700, one-way mirror 3250), TEST ROOM 2017 (3600–5400: desk 4300, door to the OTHER ROOM 5050).
 *  Each room has a door sign with its year. */
export const LAB_W = 5400;
export const LAB = { oven: 300, table: 1000, nursery: 2700, mirror: 3250, test: 4300, door: 5050 } as const;
export const LAB_TOP = FEET - 250; // table tops
const LAB_NEON: readonly NeonProp[] = [
  rectProp("oven", LAB.oven - 136, FEET - 316, 272, 212, 14, NEO.orange, 3.6),
  rectProp("mirror", LAB.mirror - 176, 224, 352, 332, 10, NEO.purple),
  rectProp("door", LAB.door - 156, FEET - 556, 312, 556, 8, NEO.blue),
];
export const Lab: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={1880} c="#f7e1c9" />
      <Wall x={1800} w={1800} c="#d8ecd9" />
      <Wall x={3600} w={1880} c="#dfe4f5" />
      <Floor x={-80} w={LAB_W + 160} c="#cfd6de" />
      <Divider x={1800} c="#f2f2f2" />
      <Divider x={3600} c="#f2f2f2" />
      <g {...O}>
        {/* cookie lab: oven + table */}
        <rect x={LAB.oven - 150} y={FEET - 360} width={300} height={360} rx={12} fill="#e9eef3" />
        <rect x={LAB.oven - 120} y={FEET - 300} width={240} height={180} rx={10} fill="#3d405b" />
        <rect x={LAB.oven - 100} y={FEET - 280} width={200} height={140} rx={8} fill="#f6b26b" />
        {[-80, -30, 20, 70].map((dx) => (
          <circle key={dx} cx={LAB.oven + dx} cy={FEET - 330} r={10} fill="#9aa3ad" />
        ))}
        <rect x={LAB.table - 330} y={LAB_TOP} width={660} height={26} rx={6} fill="#e7c9a0" />
        <rect x={LAB.table - 300} y={LAB_TOP + 26} width={22} height={FEET - LAB_TOP - 26} fill="#b98d62" />
        <rect x={LAB.table + 278} y={LAB_TOP + 26} width={22} height={FEET - LAB_TOP - 26} fill="#b98d62" />
        {/* nursery: low table + small chair + one-way mirror */}
        <rect x={LAB.nursery - 220} y={FEET - 190} width={440} height={24} rx={6} fill="#f2c76e" />
        <rect x={LAB.nursery - 200} y={FEET - 166} width={20} height={166} fill="#d9a541" />
        <rect x={LAB.nursery + 180} y={FEET - 166} width={20} height={166} fill="#d9a541" />
        <rect x={LAB.mirror - 160} y={240} width={320} height={300} rx={8} fill="#9fb3c8" />
        <path d={`M ${LAB.mirror - 120} 280 L ${LAB.mirror - 40} 360 M ${LAB.mirror - 60} 280 L ${LAB.mirror + 40} 380`} stroke="#d7e3ef" strokeWidth={10} />
        {/* test room: desk + door to another room */}
        <rect x={LAB.test - 300} y={LAB_TOP} width={600} height={26} rx={6} fill="#f4f6fb" />
        <rect x={LAB.test - 280} y={LAB_TOP + 26} width={22} height={FEET - LAB_TOP - 26} fill="#9aa3ad" />
        <rect x={LAB.test + 258} y={LAB_TOP + 26} width={22} height={FEET - LAB_TOP - 26} fill="#9aa3ad" />
        <rect x={LAB.door - 140} y={FEET - 540} width={280} height={540} rx={6} fill="#e9dcc4" />
        <rect x={LAB.door - 116} y={FEET - 516} width={232} height={516} rx={4} fill={PAL.blue} />
        <circle cx={LAB.door + 86} cy={FEET - 270} r={11} fill={PAL.mustard} />
      </g>
      {[
        { x: 900, t: "LAB · 1998" },
        { x: 2700, t: "NURSERY · 1960s" },
        { x: 4500, t: "TEST ROOM · 2017" },
      ].map(({ x, t }) => (
        <g key={x}>
          <rect x={x - t.length * 11 - 30} y={70} width={t.length * 22 + 60} height={66} rx={14} fill={PAL.paper} {...O} />
          <Txt x={x} y={116} t={t} size={36} color={PAL.navy} />
        </g>
      ))}
      <Txt x={LAB.door} y={FEET - 570} t="OTHER ROOM" size={30} color={PAL.navy} />
      <NeonGroup props={LAB_NEON} />
    </BG>
    {children}
  </g>
);

// =================================================================== 4. BRAINSCAPE
/** World 3800 inside the head: a pink-lavender dreamscape. The WANTING highway (amber, wide, glowing — dopamine) sweeps
 *  from the left up to a big neon arrow at the top right; the LIKING islands are three small blue islands low in the
 *  middle-right; at the far right (3300) the VALUE DESK (orbitofrontal cortex) with its ledger. `want` / `like` 0–1. */
export const BRAIN_W = 3800;
export const BRAIN = { islands: [1700, 2050, 2380] as readonly number[], islandY: 860, desk: 3300 } as const;
export const WANT_PATH = "M -100 900 C 400 880 700 700 1000 560 S 1500 320 1900 260 S 2600 210 3000 160";
const BRAIN_NEON: readonly NeonProp[] = [
  pathProp("desk", `M ${BRAIN.desk - 236} ${FEET - 276} L ${BRAIN.desk + 236} ${FEET - 276} L ${BRAIN.desk + 236} ${FEET - 216} L ${BRAIN.desk - 236} ${FEET - 216} Z`, [BRAIN.desk - 236, FEET - 276, BRAIN.desk + 236, FEET - 216], 1064, NEO.gold, 3.6),
  ...BRAIN.islands.map((x, i) => circleProp(`isle${i}`, x, BRAIN.islandY - 30, 46, NEO.blue, 3.2)),
];
export const Brainscape: React.FC<Kids & { readonly want?: number; readonly like?: number; readonly now?: number }> = ({ children, want = 0, like = 0, now = 0 }) => (
  <g>
    <BG>
      <rect x={-80} y={-80} width={BRAIN_W + 160} height={1240} fill="#f6d8e4" stroke="none" />
      {[
        "M -80 980 Q 400 860 900 960 T 1900 940 T 2900 960 T 3900 940 L 3900 1200 L -80 1200 Z",
        "M -80 1040 Q 600 980 1300 1040 T 2600 1030 T 3900 1040 L 3900 1200 L -80 1200 Z",
      ].map((d, i) => (
        <path key={i} d={d} fill={i ? "#e7a9c0" : "#efbdd0"} {...O} />
      ))}
      {["M 200 200 Q 260 140 330 200", "M 1200 120 Q 1260 70 1320 120", "M 2600 520 Q 2660 470 2720 520", "M 600 420 Q 660 370 720 420"].map((d) => (
        <path key={d} d={d} fill="none" stroke="#e3a3bb" strokeWidth={6} strokeLinecap="round" />
      ))}
      {/* wanting highway */}
      <path d={WANT_PATH} fill="none" stroke={INK} strokeWidth={128} strokeLinecap="round" />
      <path d={WANT_PATH} fill="none" stroke={want > 0.5 ? "#ffb347" : "#e8b27a"} strokeWidth={122} strokeLinecap="round" />
      <path d={WANT_PATH} fill="none" stroke="#fff3d6" strokeWidth={6} strokeDasharray="40 50" strokeDashoffset={-now * 160 * want} />
      {want > 0.01 && <path d={WANT_PATH} fill="none" stroke="#ffcf6b" strokeWidth={190} strokeLinecap="round" opacity={0.25 * want} />}
      {/* liking islands */}
      {BRAIN.islands.map((x, i) => (
        <g key={x} {...O}>
          <ellipse cx={x} cy={BRAIN.islandY + 20} rx={110 - i * 10} ry={34} fill="#7ab8e0" />
          <ellipse cx={x} cy={BRAIN.islandY} rx={90 - i * 10} ry={26} fill="#a8d4f0" />
          {like > 0.01 && <circle cx={x} cy={BRAIN.islandY - 30} r={26} fill="#d7f0ff" opacity={like} />}
        </g>
      ))}
      {/* value desk (orbitofrontal cortex) */}
      <g {...O}>
        <rect x={BRAIN.desk - 220} y={FEET - 260} width={440} height={30} rx={6} fill="#c99a62" />
        <rect x={BRAIN.desk - 200} y={FEET - 230} width={24} height={230} fill={PAL.woodDark} />
        <rect x={BRAIN.desk + 176} y={FEET - 230} width={24} height={230} fill={PAL.woodDark} />
        <path d={`M ${BRAIN.desk - 120} ${FEET - 262} L ${BRAIN.desk + 120} ${FEET - 262} L ${BRAIN.desk + 100} ${FEET - 300} L ${BRAIN.desk - 100} ${FEET - 300} Z`} fill={PAL.paper} />
      </g>
      <NeonGroup props={BRAIN_NEON} />
    </BG>
    {children}
  </g>
);

// =================================================================== 5. CASINO (savanna → feed casino)
/** World 5200: SAVANNA (0–1900: golden grass, one fruit tree at 900, a big sun) · a stone ARCH (2050) · the FEED CASINO
 *  (2200–5200: bright carpet, arches of glowing screens, a slot-machine phone at 3700). Day-bright, not dark. */
export const CASINO_W = 5200;
export const CASINO = { tree: 900, arch: 2050, slot: 3700, screens: [2600, 3150, 4250, 4800] as readonly number[] } as const;
const CASINO_NEON: readonly NeonProp[] = [
  ...CASINO.screens.map((x, i) => rectProp(`scr${i}`, x - 166, 314, 332, 232, 18, [NEO.pink, NEO.cyan, NEO.purple, NEO.green][i], 3.6)),
  pathProp("arch", `M ${CASINO.arch - 150} 236 L ${CASINO.arch - 150} 200 Q ${CASINO.arch} 50 ${CASINO.arch + 150} 200 L ${CASINO.arch + 150} 236`, [CASINO.arch - 150, 120, CASINO.arch + 150, 236], 560, NEO.gold),
];
export const Casino: React.FC<Kids & { readonly now?: number }> = ({ children, now = 0 }) => (
  <g>
    <BG>
      <rect x={-80} y={-80} width={2130} height={1240} fill="#bfe6f5" stroke="none" />
      <circle cx={420} cy={220} r={90} fill="#ffd75e" {...O} />
      <rect x={-80} y={780} width={2130} height={400} fill="#e8c46a" stroke="none" />
      <path d={`M -80 780 L 2050 780`} {...O} />
      {[120, 380, 1300, 1600].map((gx) => (
        <path key={gx} d={`M ${gx} 800 l 10 -30 l 10 30 l 10 -26 l 10 26`} fill="none" stroke="#b8902e" strokeWidth={4} />
      ))}
      {/* the one fruit tree */}
      <g {...O}>
        <path d={`M ${CASINO.tree - 22} 800 L ${CASINO.tree - 14} 520 L ${CASINO.tree + 14} 520 L ${CASINO.tree + 22} 800 Z`} fill={PAL.woodDark} />
        <ellipse cx={CASINO.tree} cy={440} rx={260} ry={120} fill="#7fb069" />
        <circle cx={CASINO.tree + 60} cy={480} r={22} fill="#f08a4b" />
      </g>
      {/* casino hall */}
      <rect x={2050} y={-80} width={3230} height={860} fill="#ffe3ec" stroke="none" />
      <rect x={2050} y={780} width={3230} height={400} fill="#c44d6e" stroke="none" />
      {Array.from({ length: 16 }, (_, i) => (
        <circle key={i} cx={2120 + i * 200} cy={900 + (i % 2) * 60} r={22} fill="#e07a9a" stroke="none" />
      ))}
      <path d={`M 2050 780 L ${CASINO_W + 80} 780`} {...O} />
      {CASINO.screens.map((x, i) => (
        <g key={x} {...O}>
          <path d={`M ${x - 220} 780 L ${x - 220} 300 Q ${x} 120 ${x + 220} 300 L ${x + 220} 780`} fill="#f9c6d6" />
          <rect x={x - 150} y={330} width={300} height={200} rx={14} fill="#23263a" />
          <rect x={x - 136} y={344} width={272} height={172} rx={8} fill={[PAL.coral, PAL.mustard, PAL.sky, PAL.plum][i]} />
          <circle cx={x + 110} cy={340} r={22} fill="#e2525c" />
          <rect x={x - 100} y={380 + ((now * 40 + i * 30) % 80)} width={200} height={20} rx={8} fill={PAL.paper} stroke="none" />
        </g>
      ))}
      {/* stone arch between the two worlds */}
      <g {...O}>
        <rect x={CASINO.arch - 120} y={180} width={70} height={600} fill="#d9cbb0" />
        <rect x={CASINO.arch + 50} y={180} width={70} height={600} fill="#d9cbb0" />
        <path d={`M ${CASINO.arch - 140} 200 Q ${CASINO.arch} 60 ${CASINO.arch + 140} 200 L ${CASINO.arch + 140} 230 L ${CASINO.arch - 140} 230 Z`} fill="#e9dcc4" />
      </g>
      <NeonGroup props={CASINO_NEON} />
    </BG>
    {children}
  </g>
);

// =================================================================== 6. CORRIDOR of four doors
/** World 7200: a long pastel corridor; DOORS at 900 / 2700 / 4500 / 6300 (numbered plates 1–4). Each trap's vignette
 *  plays in the space right of its door (DOORS[i] + 300 … + 1500). `open` per door 0–1 swings it open. */
export const COR_W = 7200;
export const DOORS = [900, 2700, 4500, 6300] as const;
const DOOR_C = [PAL.blue, PAL.plum, PAL.teal, PAL.orange];
const COR_WALL = ["#e6eefb", "#efe6f8", "#e2f3ef", "#fbeadb"];
const COR_NEON: readonly NeonProp[] = DOORS.map((d, i) => rectProp(`door${i}`, d - 186, FEET - 616, 372, 616, 10, [NEO.blue, NEO.purple, NEO.green, NEO.orange][i]));
export const Corridor: React.FC<Kids & { readonly open?: readonly number[] }> = ({ children, open = [0, 0, 0, 0] }) => (
  <g>
    <BG>
      {DOORS.map((d, i) => (
        <Wall key={d} x={d - 900} w={1800} c={COR_WALL[i]} />
      ))}
      <Floor x={-80} w={COR_W + 160} c="#d9c3a3" />
      {DOORS.map((d, i) => {
        const o = Math.min(1, Math.max(0, open[i] ?? 0));
        return (
          <g key={d} {...O}>
            <rect x={d - 170} y={FEET - 600} width={340} height={600} rx={8} fill="#f2e8d8" />
            <rect x={d - 146} y={FEET - 576} width={292} height={576} fill="#2d3142" />
            {/* the door leaf swings toward the viewer (narrows as it opens) */}
            <rect x={d - 146} y={FEET - 576} width={292 * (1 - 0.8 * o)} height={576} fill={DOOR_C[i]} />
            {o < 0.6 && <circle cx={d - 146 + 292 * (1 - 0.8 * o) - 30} cy={FEET - 290} r={12} fill={PAL.mustard} />}
            <circle cx={d} cy={FEET - 660} r={42} fill={PAL.paper} />
            <Txt x={d} y={FEET - 646} t={String(i + 1)} size={44} color={DOOR_C[i]} />
            {i < 3 && <rect x={d + 860} y={-80} width={80} height={860} fill="#f2e8d8" stroke={INK} strokeWidth={2.2} />}
          </g>
        );
      })}
      <NeonGroup props={COR_NEON} />
    </BG>
    {children}
  </g>
);

// =================================================================== 7. FACTORY (anatomy of an impulse)
/** World 6000: the impulse factory. A conveyor belt along the floor; four stations at STATIONS[i] with a big numbered
 *  sign: 1 CUE (a bell on a post), 2 SPIKE (a voltage meter), 3 ATTORNEY (a judge's bench / podium), 4 ACTION (a big
 *  lever). `lit` = index of the active station (glows). */
export const FAC_W = 6000;
export const STATIONS = [900, 2300, 3700, 5100] as const;
export const STATION_NAMES = ["CUE", "SPIKE", "ATTORNEY", "ACTION"] as const;
const FAC_NEON: readonly NeonProp[] = STATIONS.map((x, i) => rectProp(`sign${i}`, x - 196, 94, 392, 142, 22, [NEO.blue, NEO.orange, NEO.purple, NEO.cyan][i], 3.6));
export const Factory: React.FC<Kids & { readonly lit?: number; readonly now?: number }> = ({ children, lit = -1, now = 0 }) => (
  <g>
    <BG>
      <Wall x={-80} w={FAC_W + 160} c="#d6efe8" />
      <Floor x={-80} w={FAC_W + 160} c="#9fb6c4" />
      <g {...O}>
        <rect x={-80} y={FEET - 60} width={FAC_W + 160} height={44} rx={20} fill="#5c6672" />
        {Array.from({ length: 64 }, (_, i) => (
          <circle key={i} cx={-60 + ((i * 100 + now * 60) % (FAC_W + 120))} cy={FEET - 38} r={12} fill="#9aa3ad" />
        ))}
        {STATIONS.map((x, i) => (
          <g key={x}>
            {lit === i && <ellipse cx={x} cy={FEET - 300} rx={420} ry={330} fill="#fff1b8" opacity={0.55} stroke="none" />}
            <rect x={x - 180} y={110} width={360} height={110} rx={18} fill={PAL.paper} />
            <circle cx={x - 120} cy={165} r={36} fill={[PAL.blue, PAL.orange, PAL.plum, PAL.teal][i]} />
            <Txt x={x - 120} y={180} t={String(i + 1)} size={44} color={PAL.paper} />
            <Txt x={x + 30} y={182} t={STATION_NAMES[i]} size={i === 2 ? 40 : 48} color={PAL.navy} />
          </g>
        ))}
        {/* 1 cue: bell on a post */}
        <rect x={STATIONS[0] + 170} y={FEET - 420} width={20} height={360} fill="#9aa3ad" />
        <path d={`M ${STATIONS[0] + 130} ${FEET - 420} Q ${STATIONS[0] + 130} ${FEET - 500} ${STATIONS[0] + 180} ${FEET - 500} Q ${STATIONS[0] + 230} ${FEET - 500} ${STATIONS[0] + 230} ${FEET - 420} Z`} fill={PAL.mustard} />
        {/* 2 spike: voltage meter */}
        <rect x={STATIONS[1] + 140} y={FEET - 520} width={200} height={460} rx={16} fill="#e9eef3" />
        <rect x={STATIONS[1] + 180} y={FEET - 490} width={120} height={360} rx={10} fill="#2d3142" />
        {/* 3 attorney: podium */}
        <path d={`M ${STATIONS[2] + 120} ${FEET - 60} L ${STATIONS[2] + 140} ${FEET - 330} L ${STATIONS[2] + 330} ${FEET - 330} L ${STATIONS[2] + 350} ${FEET - 60} Z`} fill={PAL.wood} />
        <rect x={STATIONS[2] + 120} y={FEET - 350} width={230} height={26} rx={6} fill={PAL.woodDark} />
        {/* 4 action: big lever */}
        <rect x={STATIONS[3] + 120} y={FEET - 200} width={220} height={140} rx={14} fill="#e9eef3" />
      </g>
      <NeonGroup props={FAC_NEON} />
    </BG>
    {children}
  </g>
);

// =================================================================== 8. BEACH (the craving wave)
/** World 3200: a bright beach — sand on the left (0–900), the sea from 900 to the right, sky + sun, a beach hut at 300.
 *  The wave itself is a prop (props.Wave) drawn by the scene. SEA_Y = sea level. */
export const BEACH_W = 3200;
export const SEA_Y = 760;
export const BEACH = { hut: 320, shore: 900 } as const;
const BEACH_NEON: readonly NeonProp[] = [
  pathProp("roof", `M ${BEACH.hut - 186} ${FEET - 412} L ${BEACH.hut} ${FEET - 556} L ${BEACH.hut + 186} ${FEET - 412} Z`, [BEACH.hut - 186, FEET - 556, BEACH.hut + 186, FEET - 412], 840, NEO.pink),
  circleProp("sun", 2700, 200, 108, NEO.orange),
];
export const Beach: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <rect x={-80} y={-80} width={BEACH_W + 160} height={1240} fill="#bfe8f7" stroke="none" />
      <circle cx={2700} cy={200} r={90} fill="#ffd75e" {...O} />
      {[600, 1500, 2200].map((cx, i) => (
        <g key={cx} {...O}>
          <ellipse cx={cx} cy={160 + i * 30} rx={120} ry={40} fill={PAL.paper} />
        </g>
      ))}
      <rect x={BEACH.shore} y={SEA_Y} width={BEACH_W + 80 - BEACH.shore} height={500} fill="#5bb8d6" stroke="none" />
      <path d={`M ${BEACH.shore} ${SEA_Y} L ${BEACH_W + 80} ${SEA_Y}`} {...O} />
      <path d={`M -80 ${FEET - 110} Q 500 ${FEET - 140} ${BEACH.shore + 140} ${SEA_Y + 40} L ${BEACH.shore + 260} 1200 L -80 1200 Z`} fill="#f3d9a4" {...O} />
      <g {...O}>
        <rect x={BEACH.hut - 130} y={FEET - 420} width={260} height={240} fill="#f4a261" />
        <path d={`M ${BEACH.hut - 170} ${FEET - 420} L ${BEACH.hut} ${FEET - 540} L ${BEACH.hut + 170} ${FEET - 420} Z`} fill={PAL.coral} />
        <rect x={BEACH.hut - 40} y={FEET - 330} width={80} height={150} fill="#fdf3dc" />
        {[-100, 100].map((dx) => (
          <rect key={dx} x={BEACH.hut + dx - 8} y={FEET - 180} width={16} height={60} fill={PAL.woodDark} />
        ))}
      </g>
      <NeonGroup props={BEACH_NEON} />
    </BG>
    {children}
  </g>
);

// =================================================================== 9. PARK (the five laws)
/** World 7400, a sunny park path. LAWS[i] = the station x of law i+1: 1 the radius ring (a fenced phone on a plinth,
 *  900), 2 the rail switch (2300), 3 the waiting-room bench + timer (3800), 4 the audit desk + magnifier (5200), 5 the
 *  brick tower (6600). Each station has a numbered post sign. */
export const PARK_W = 7400;
export const LAWS = [900, 2300, 3800, 5200, 6600] as const;
export const LAW_C = [PAL.blue, PAL.orange, PAL.teal, PAL.plum, PAL.coral] as const;
const PARK_NEON: readonly NeonProp[] = LAWS.map((x, i) => rectProp(`post${i}`, x - 544, FEET - 394, 162, 118, 16, [NEO.blue, NEO.orange, NEO.green, NEO.purple, NEO.pink][i], 3.4));
export const Park: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <rect x={-80} y={-80} width={PARK_W + 160} height={1240} fill="#cfeaf7" stroke="none" />
      {[500, 2000, 3500, 5000, 6500].map((cx, i) => (
        <ellipse key={cx} cx={cx} cy={150 + (i % 2) * 40} rx={130} ry={40} fill={PAL.paper} {...O} />
      ))}
      <rect x={-80} y={720} width={PARK_W + 160} height={480} fill="#9fd08a" stroke="none" />
      <path d={`M -80 720 L ${PARK_W + 80} 720`} {...O} />
      <path d={`M -80 ${FEET + 10} Q ${PARK_W / 2} ${FEET - 40} ${PARK_W + 80} ${FEET + 10} L ${PARK_W + 80} ${FEET + 90} Q ${PARK_W / 2} ${FEET + 40} -80 ${FEET + 90} Z`} fill="#ecd9b4" {...O} />
      {[1600, 3050, 4500, 5900].map((tx) => (
        <g key={tx} {...O}>
          <path d={`M ${tx - 12} 720 L ${tx - 8} 560 L ${tx + 8} 560 L ${tx + 12} 720 Z`} fill={PAL.woodDark} />
          <circle cx={tx} cy={500} r={90} fill="#6fb07f" />
        </g>
      ))}
      {LAWS.map((x, i) => (
        <g key={x} {...O}>
          <rect x={x - 470} y={FEET - 300} width={14} height={300} fill={PAL.woodDark} />
          <rect x={x - 530} y={FEET - 380} width={134} height={90} rx={12} fill={PAL.paper} />
          <circle cx={x - 463} cy={FEET - 335} r={30} fill={LAW_C[i]} />
          <Txt x={x - 463} y={FEET - 322} t={String(i + 1)} size={38} color={PAL.paper} />
        </g>
      ))}
      {/* law 3: the waiting-room bench */}
      <g {...O}>
        <rect x={LAWS[2] - 60} y={seatTop(CAST_S) - 10} width={420} height={24} rx={6} fill={PAL.wood} />
        <rect x={LAWS[2] - 40} y={seatTop(CAST_S) + 14} width={18} height={FEET - seatTop(CAST_S) - 14} fill={PAL.woodDark} />
        <rect x={LAWS[2] + 320} y={seatTop(CAST_S) + 14} width={18} height={FEET - seatTop(CAST_S) - 14} fill={PAL.woodDark} />
        <rect x={LAWS[2] - 60} y={seatTop(CAST_S) - 150} width={420} height={22} rx={6} fill={PAL.wood} />
        <rect x={LAWS[2] + 40} y={seatTop(CAST_S) - 130} width={14} height={120} fill={PAL.woodDark} />
        <rect x={LAWS[2] + 260} y={seatTop(CAST_S) - 130} width={14} height={120} fill={PAL.woodDark} />
      </g>
      {/* law 4: the audit desk */}
      <g {...O}>
        <rect x={LAWS[3] - 40} y={FEET - 300} width={460} height={28} rx={6} fill="#e7c9a0" />
        <rect x={LAWS[3] - 20} y={FEET - 272} width={22} height={272} fill="#b98d62" />
        <rect x={LAWS[3] + 378} y={FEET - 272} width={22} height={272} fill="#b98d62" />
      </g>
      <NeonGroup props={PARK_NEON} />
    </BG>
    {children}
  </g>
);

// =================================================================== 10. STREET (week two)
/** World 5400: the QUIET ROOM (0–1700: a front desk at 1000 where postponed thoughts queue, white and empty) · the
 *  RESTAURANT (1700–3600: a table at 2650 with four chairs, warm wall, hanging lamps) · the OPEN WORKSHOP (3600–5400:
 *  a bare workbench at 4500 with an unbuilt project, a big open door of daylight at 5100). */
export const STREET_W = 5400;
export const STREET = { desk: 1000, table: 2650, bench: 4500, door: 5100 } as const;
const STREET_NEON: readonly NeonProp[] = [
  rectProp("desk", STREET.desk - 296, FEET - 366, 592, 366, 12, NEO.cyan),
  rectProp("door", STREET.door - 186, FEET - 636, 372, 636, 10, NEO.gold),
  ...[STREET.table - 220, STREET.table + 220].map((lx, i) => pathProp(`lamp${i}`, `M ${lx - 72} 228 L ${lx - 38} 150 L ${lx + 38} 150 L ${lx + 72} 228 Z`, [lx - 72, 150, lx + 72, 228], 380, NEO.pink, 3.2)),
];
export const Street: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={1780} c="#f8f6f1" />
      <Wall x={1700} w={1900} c="#f6d2b4" />
      <Wall x={3600} w={1880} c="#dff0e2" />
      <Floor x={-80} w={STREET_W + 160} c="#d8cbb8" />
      <Divider x={1700} c="#efe4d2" />
      <Divider x={3600} c="#efe4d2" />
      <g {...O}>
        {/* front desk */}
        <rect x={STREET.desk - 260} y={FEET - 330} width={520} height={330} rx={10} fill="#e9eef3" />
        <rect x={STREET.desk - 280} y={FEET - 350} width={560} height={30} rx={8} fill="#cfd6de" />
        <rect x={STREET.desk - 40} y={FEET - 400} width={80} height={50} rx={8} fill={PAL.mustard} />
        {/* restaurant: table + lamps */}
        <rect x={STREET.table - 360} y={FEET - 270} width={720} height={28} rx={6} fill="#fdf3dc" />
        <rect x={STREET.table - 330} y={FEET - 242} width={22} height={242} fill={PAL.woodDark} />
        <rect x={STREET.table + 308} y={FEET - 242} width={22} height={242} fill={PAL.woodDark} />
        {[STREET.table - 220, STREET.table + 220].map((lx) => (
          <g key={lx}>
            <path d={`M ${lx} -80 L ${lx} 160`} />
            <path d={`M ${lx - 60} 220 L ${lx - 30} 160 L ${lx + 30} 160 L ${lx + 60} 220 Z`} fill={PAL.mustard} />
          </g>
        ))}
        {/* open workshop: bare bench + unbuilt frame + daylight door */}
        <rect x={STREET.bench - 280} y={FEET - 320} width={560} height={30} rx={6} fill="#d49a62" />
        <rect x={STREET.bench - 260} y={FEET - 290} width={24} height={290} fill={PAL.woodDark} />
        <rect x={STREET.bench + 236} y={FEET - 290} width={24} height={290} fill={PAL.woodDark} />
        <path d={`M ${STREET.bench - 150} ${FEET - 322} L ${STREET.bench - 150} ${FEET - 520} L ${STREET.bench + 150} ${FEET - 520} L ${STREET.bench + 150} ${FEET - 322}`} fill="none" stroke={PAL.woodDark} strokeWidth={10} strokeDasharray="30 18" />
        <rect x={STREET.door - 170} y={FEET - 620} width={340} height={620} rx={8} fill="#f2e8d8" />
        <rect x={STREET.door - 146} y={FEET - 596} width={292} height={596} fill="#fff7d6" />
      </g>
      <Glow x={STREET.door} y={FEET - 300} r={380} o={0.6} />
      <NeonGroup props={STREET_NEON} />
    </BG>
    {children}
  </g>
);
