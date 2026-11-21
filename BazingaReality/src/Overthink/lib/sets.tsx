// Story 12 sets — wide worlds (Story 03 way: the camera glides through them, no hard cuts). Each set draws its world and
// renders `children` on top; feet on y = FEET (905). Spot constants (x positions) are exported per set so scenes can place
// characters and props. Own setup for this story (not reused from earlier films): Noah's flat at night, the Head Room
// with the hamster wheel + projector + UNFINISHED cabinet, Trump's Mind Lab, four lab bays, Dana's office, park vs road.
// Calm: 2–4 props per area; light/mid backgrounds (the host's black lines need them); thin 2.2 px outlines.
import React from "react";
import { PAL } from "../../core";
import { Bed, Books, Desk, Divider, FEET, Floor, O, Table, Tree, Wall, Window } from "./places";
import { NEO, NeonGroup, NeonProp, circleProp, pathProp, rectProp } from "./neon";
import { Txt } from "./ui";
import { useSid } from "./view";

type Kids = { readonly children?: React.ReactNode };
const INK = PAL.ink;

/** Soft warm light pool (radial gradient, no edge) centred at (x, y). */
export const Glow: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly o?: number; readonly c?: string }> = ({ x, y, r, o = 0.5, c = "#fff1b8" }) => {
  const id = `glow${useSid()}`;
  return (
    <g>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={c} stopOpacity={o} />
          <stop offset="55%" stopColor={c} stopOpacity={o * 0.45} />
          <stop offset="100%" stopColor={c} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} stroke="none" />
    </g>
  );
};

/** SEAT (core Toon): a seated figure's hips sit 98 units x scale above the floor. A chair whose seat is at that height for
 *  figure scale `s` (default 1.5), back behind the sitter, side view; `facing` = the way the sitter looks. */
export const SeatChair: React.FC<{ readonly x: number; readonly facing?: 1 | -1; readonly c?: string; readonly s?: number }> = ({ x, facing = 1, c = PAL.woodDark, s = 1.5 }) => {
  const seat = FEET - 98 * s;
  return (
    <g {...O} transform={`translate(${x} 0) scale(${facing} 1)`}>
      <rect x={-70} y={seat - 230} width={22} height={230 + (FEET - seat)} rx={6} fill={c} />
      <rect x={-70} y={seat} width={150} height={20} rx={6} fill={c} />
      <rect x={58} y={seat + 20} width={18} height={FEET - seat - 20} fill={c} />
    </g>
  );
};

// ------------------------------------------------------------------ time of day (Noah's night)
export type Hour = "evening" | "night" | "dawn" | "day";
const SKY: Record<Hour, string> = { evening: "#5d6fae", night: "#3b4a86", dawn: "#f7c59f", day: "#bfe6f5" };
/** Wall colours per room and hour: lit by lamps at night, never navy-dark (the host's lines must read). */
const WALLS: Record<Hour, readonly [string, string, string]> = {
  evening: ["#c9d3f0", "#d6cdee", "#f1dcc0"],
  night: ["#aeb8e3", "#bcb0e0", "#d9c6ad"],
  dawn: ["#f3d8c8", "#efd0d8", "#f6e2c4"],
  day: ["#dbe8f7", "#e6defa", "#f8ead2"],
};

/** City skyline inside a window (lit windows at night, sun at dawn/day). */
const City: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly hour: Hour }> = ({ x, y, w, h, hour }) => {
  const dark = hour === "night" || hour === "evening";
  const blocks = [
    [0, 0.62, 0.18],
    [0.17, 0.48, 0.16],
    [0.32, 0.7, 0.14],
    [0.45, 0.42, 0.2],
    [0.64, 0.58, 0.15],
    [0.78, 0.5, 0.22],
  ];
  return (
    <g>
      {dark ? <circle cx={x + w * 0.76} cy={y + h * 0.22} r={24} fill="#f6f1d3" {...O} /> : <circle cx={x + w * 0.26} cy={y + h * (hour === "dawn" ? 0.6 : 0.24)} r={28} fill={hour === "dawn" ? "#ffb35e" : "#ffd75e"} {...O} />}
      {blocks.map(([bx, by, bw], i) => (
        <g key={i}>
          <rect x={x + bx * w} y={y + by * h} width={bw * w} height={h * (1 - by)} fill={dark ? "#27305a" : "#9fb4c8"} stroke="none" />
          {dark &&
            [0, 1, 2].map((r) => (
              <rect key={r} x={x + (bx + bw * 0.3) * w} y={y + (by + 0.08 + r * 0.1) * h} width={bw * w * 0.35} height={h * 0.04} fill={(i + r) % 2 ? "#ffd27a" : "#3c4778"} stroke="none" />
            ))}
        </g>
      ))}
    </g>
  );
};

// =================================================================== 1. NOAH'S FLAT (Hook, Ch 1–7)
/** World 5400 wide: LIVING (0–1800: window + city, sofa, floor lamp) · BEDROOM (1800–3600: bed with the head on the
 *  left, nightstand + lamp + clock, window) · KITCHEN (3600–5400: round table + 2 chairs under a pendant lamp, an empty
 *  wall above the table for the "IF SHE SAYS…" tree, fridge). `clock` = the nightstand clock text. */
export const FLAT_W = 5400;
export const FLAT = { livWin: 560, sofa: 1150, lamp: 1580, stand: 2060, bed: 2620, bedWin: 3230, table: 4300, chairL: 4110, chairR: 4490, wall: 4300, fridge: 5120 } as const;
// neon (user, 2026-11-21): one glowing prop per room; one slow lap per scene (lib/neon.tsx)
const FLAT_NEON: readonly NeonProp[] = [
  rectProp("livwin", FLAT.livWin - 212, 138, 424, 384, 8, NEO.pink),
  rectProp("clock", FLAT.stand + 6, FEET - 318, 80, 56, 10, NEO.orange, 3),
  rectProp("bedwin", FLAT.bedWin - 182, 158, 364, 344, 8, NEO.cyan),
  pathProp("pendant", `M ${FLAT.table - 70} 180 Q ${FLAT.table} 100 ${FLAT.table + 70} 180 Z`, [FLAT.table - 70, 130, FLAT.table + 70, 180], 330, NEO.pink, 3.6),
];
export const Flat: React.FC<Kids & { readonly hour?: Hour; readonly clock?: string; readonly lamps?: number }> = ({ children, hour = "night", clock = "10:47", lamps }) => {
  const [w1, w2, w3] = WALLS[hour];
  const lampOn = lamps ?? (hour === "night" || hour === "evening" ? 1 : 0);
  return (
    <g>
      <Wall x={-80} w={1880} c={w1} />
      <Wall x={1800} w={1800} c={w2} />
      <Wall x={3600} w={1880} c={w3} />
      <Floor x={-80} w={FLAT_W + 160} c="#c9a27a" />
      <Divider x={1800} c="#efe4d2" />
      <Divider x={3600} c="#efe4d2" />
      {/* living room */}
      <Window x={FLAT.livWin - 200} y={150} w={400} h={360} sky={SKY[hour]}>
        <City x={FLAT.livWin - 200} y={150} w={400} h={360} hour={hour} />
      </Window>
      <g {...O}>
        <rect x={FLAT.sofa - 290} y={FEET - 210} width={580} height={170} rx={30} fill={PAL.teal} />
        <rect x={FLAT.sofa - 290} y={FEET - 330} width={580} height={140} rx={30} fill={PAL.teal} />
        <rect x={FLAT.sofa - 320} y={FEET - 250} width={70} height={210} rx={24} fill="#1f7f74" />
        <rect x={FLAT.sofa + 250} y={FEET - 250} width={70} height={210} rx={24} fill="#1f7f74" />
        <rect x={FLAT.sofa - 280} y={FEET - 40} width={20} height={40} fill={PAL.woodDark} />
        <rect x={FLAT.sofa + 260} y={FEET - 40} width={20} height={40} fill={PAL.woodDark} />
        <rect x={FLAT.sofa - 200} y={FEET - 312} width={120} height={90} rx={20} fill={PAL.mustard} transform={`rotate(-8 ${FLAT.sofa - 140} ${FEET - 270})`} />
        {/* floor lamp */}
        <path d={`M ${FLAT.lamp} ${FEET} L ${FLAT.lamp} ${FEET - 520}`} strokeWidth={6} />
        <ellipse cx={FLAT.lamp} cy={FEET - 6} rx={60} ry={12} fill="#5c6672" />
        <path d={`M ${FLAT.lamp - 70} ${FEET - 520} L ${FLAT.lamp - 40} ${FEET - 620} L ${FLAT.lamp + 40} ${FEET - 620} L ${FLAT.lamp + 70} ${FEET - 520} Z`} fill="#f6d28a" />
      </g>
      {lampOn > 0 && <Glow x={FLAT.lamp} y={FEET - 560} r={420} o={0.55 * lampOn} />}
      {/* bedroom */}
      <Window x={FLAT.bedWin - 170} y={170} w={340} h={320} sky={SKY[hour]}>
        <City x={FLAT.bedWin - 170} y={170} w={340} h={320} hour={hour} />
      </Window>
      <Bed x={FLAT.bed} y={FEET} w={860} sheet="#7b8fd6" frame="#8a5a3c" />
      <g {...O}>
        <rect x={FLAT.bed - 400} y={FEET - 196} width={150} height={44} rx={20} fill={PAL.paper} />
        <rect x={FLAT.stand - 80} y={FEET - 260} width={160} height={260} rx={8} fill={PAL.wood} />
        <path d={`M ${FLAT.stand - 70} ${FEET - 150} L ${FLAT.stand + 70} ${FEET - 150}`} />
        <circle cx={FLAT.stand} cy={FEET - 120} r={6} fill={INK} />
        {/* bedside lamp */}
        <path d={`M ${FLAT.stand - 40} ${FEET - 262} L ${FLAT.stand - 30} ${FEET - 300} L ${FLAT.stand - 50} ${FEET - 300}`} />
        <path d={`M ${FLAT.stand - 90} ${FEET - 300} L ${FLAT.stand - 70} ${FEET - 370} L ${FLAT.stand - 10} ${FEET - 370} L ${FLAT.stand + 10} ${FEET - 300} Z`} fill="#f6d28a" />
        {/* digital clock */}
        <rect x={FLAT.stand + 6} y={FEET - 318} width={80} height={56} rx={10} fill={PAL.navy} />
        <rect x={FLAT.stand + 14} y={FEET - 310} width={64} height={40} rx={6} fill="#1d2433" />
      </g>
      <Txt x={FLAT.stand + 46} y={FEET - 279} t={clock} size={26} color="#ffb35e" />
      {lampOn > 0 && <Glow x={FLAT.stand - 40} y={FEET - 330} r={260} o={0.5 * lampOn} />}
      {/* kitchen */}
      <g {...O}>
        <path d={`M ${FLAT.table} -80 L ${FLAT.table} 120`} />
        <path d={`M ${FLAT.table - 70} 180 Q ${FLAT.table} 100 ${FLAT.table + 70} 180 Z`} fill={PAL.coral} />
      </g>
      {lampOn > 0 && <Glow x={FLAT.table} y={230} r={380} o={0.45 * lampOn} />}
      <SeatChair x={FLAT.chairL} facing={1} c="#8a5a3c" />
      <SeatChair x={FLAT.chairR} facing={-1} c="#8a5a3c" />
      <Table x={FLAT.table} top={FEET - 270} w={380} c="#e7c9a0" />
      <g {...O}>
        <rect x={FLAT.fridge - 130} y={FEET - 640} width={260} height={640} rx={22} fill="#eef4f8" />
        <path d={`M ${FLAT.fridge - 130} ${FEET - 420} L ${FLAT.fridge + 130} ${FEET - 420} M ${FLAT.fridge + 90} ${FEET - 580} L ${FLAT.fridge + 90} ${FEET - 470} M ${FLAT.fridge + 90} ${FEET - 360} L ${FLAT.fridge + 90} ${FEET - 240}`} strokeWidth={5} />
        <rect x={FLAT.fridge - 70} y={FEET - 600} width={50} height={60} fill={PAL.mustard} transform={`rotate(-6 ${FLAT.fridge - 45} ${FEET - 570})`} />
      </g>
      <NeonGroup props={FLAT_NEON} />
      {children}
    </g>
  );
};

// =================================================================== 2. THE HEAD ROOM (inside Noah's head)
/** World 5400: PROJECTOR (0–1800: projector on a stand at 420 → the SCREEN 900–1600) · WHEEL (1800–3600: the hamster
 *  wheel at 2700, two round "eye" windows above it looking out) · CABINET + DESK (3600–5400: the UNFINISHED filing cabinet
 *  at 4000, Loop's worry desk at 4850). Warm pink walls, a domed ceiling line. `wheel` = wheel angle (deg); `drawers` =
 *  how far each of the 4 drawers is open (0–1); `outside` = what the eye windows show. Scenes draw the screen content
 *  inside SCREEN (world coords). */
export const HEAD_W = 5400;
export const HEAD = { projector: 420, screen: 1250, wheel: 2700, eyeL: 2420, eyeR: 2980, cabinet: 4000, desk: 4850 } as const;
export const SCREEN = { x: 900, y: 150, w: 700, h: 420 } as const;
export const WHEEL = { x: 2700, y: FEET - 300, r: 290 } as const;
const HEAD_NEON: readonly NeonProp[] = [
  rectProp("screen", SCREEN.x - 20, SCREEN.y - 20, SCREEN.w + 40, SCREEN.h + 40, 12, NEO.cyan, 4.2),
  circleProp("wheel", WHEEL.x, WHEEL.y, WHEEL.r + 13, NEO.orange),
  rectProp("plate", HEAD.cabinet - 170, FEET - 700, 340, 64, 10, NEO.pink, 3.4),
];
export const Headroom: React.FC<Kids & { readonly wheel?: number; readonly drawers?: readonly number[]; readonly outside?: Hour; readonly beam?: number; readonly screenOn?: boolean }> = ({
  children,
  wheel = 0,
  drawers = [0, 0, 0, 0],
  outside = "night",
  beam = 1,
  screenOn = true,
}) => {
  const sid = useSid();
  return (
  <g>
    <defs>
      {[HEAD.eyeL, HEAD.eyeR].map((x) => (
        <clipPath key={x} id={`eye${sid}${x}`}>
          <circle cx={x} cy={250} r={110} />
        </clipPath>
      ))}
    </defs>
    <Wall x={-80} w={HEAD_W + 160} c="#f7dfe9" />
    {/* domed ceiling + soft "skull" arches */}
    <path d={`M -80 120 Q ${HEAD_W / 4} -20 ${HEAD_W / 2} 60 Q ${(HEAD_W * 3) / 4} -20 ${HEAD_W + 80} 120 L ${HEAD_W + 80} -80 L -80 -80 Z`} fill="#e9c6d8" {...O} />
    {[900, 1800, 3600, 4500].map((x) => (
      <path key={x} d={`M ${x} 780 L ${x} 150`} stroke="#ecc9da" strokeWidth={26} />
    ))}
    <Floor x={-80} w={HEAD_W + 160} c="#cdb6e0" />
    {/* projector + beam + screen */}
    <g {...O}>
      <path d={`M ${HEAD.projector - 50} ${FEET} L ${HEAD.projector} ${FEET - 300} L ${HEAD.projector + 50} ${FEET}`} strokeWidth={5} />
      <rect x={HEAD.projector - 90} y={FEET - 400} width={180} height={110} rx={16} fill={PAL.navy} />
      <circle cx={HEAD.projector - 40} cy={FEET - 430} r={38} fill="#5c6672" />
      <circle cx={HEAD.projector + 40} cy={FEET - 430} r={38} fill="#5c6672" />
      <circle cx={HEAD.projector + 100} cy={FEET - 345} r={22} fill="#fff6c8" />
    </g>
    {beam > 0 && screenOn && <path d={`M ${HEAD.projector + 100} ${FEET - 345} L ${SCREEN.x} ${SCREEN.y + 20} L ${SCREEN.x} ${SCREEN.y + SCREEN.h - 20} Z`} fill="#fff6c8" opacity={0.35 * beam} stroke="none" />}
    <g {...O}>
      <rect x={SCREEN.x - 20} y={SCREEN.y - 20} width={SCREEN.w + 40} height={SCREEN.h + 40} rx={12} fill="#7d6aa6" />
      <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx={6} fill={screenOn ? "#fffaf0" : "#d9d2e6"} />
      <path d={`M ${SCREEN.x + SCREEN.w / 2} ${SCREEN.y + SCREEN.h + 20} L ${SCREEN.x + SCREEN.w / 2} 780`} strokeWidth={8} stroke="#7d6aa6" />
    </g>
    {/* eye windows looking out */}
    {[HEAD.eyeL, HEAD.eyeR].map((x) => (
      <g key={x}>
        <circle cx={x} cy={250} r={118} fill={SKY[outside]} {...O} strokeWidth={8} stroke="#7d6aa6" />
        <g clipPath={`url(#eye${sid}${x})`}>
          <City x={x - 118} y={140} w={236} h={230} hour={outside} />
        </g>
        <circle cx={x} cy={250} r={118} fill="none" {...O} />
      </g>
    ))}
    {/* the hamster wheel */}
    <g {...O}>
      <path d={`M ${WHEEL.x - 180} ${FEET} L ${WHEEL.x} ${WHEEL.y} L ${WHEEL.x + 180} ${FEET}`} strokeWidth={14} stroke="#8d6a9f" />
      <path d={`M ${WHEEL.x - 180} ${FEET} L ${WHEEL.x} ${WHEEL.y} L ${WHEEL.x + 180} ${FEET}`} strokeWidth={2.2} fill="none" />
      <circle cx={WHEEL.x} cy={WHEEL.y} r={WHEEL.r} fill="none" strokeWidth={22} stroke="#f2b84b" />
      <circle cx={WHEEL.x} cy={WHEEL.y} r={WHEEL.r + 11} fill="none" />
      <circle cx={WHEEL.x} cy={WHEEL.y} r={WHEEL.r - 11} fill="none" />
      <g transform={`rotate(${wheel} ${WHEEL.x} ${WHEEL.y})`}>
        {Array.from({ length: 12 }, (_, k) => {
          const a = (k / 12) * 2 * Math.PI;
          return <path key={k} d={`M ${WHEEL.x} ${WHEEL.y} L ${WHEEL.x + Math.cos(a) * (WHEEL.r - 12)} ${WHEEL.y + Math.sin(a) * (WHEEL.r - 12)}`} strokeWidth={4} stroke="#b88a2a" />;
        })}
      </g>
      <circle cx={WHEEL.x} cy={WHEEL.y} r={26} fill="#f2b84b" />
    </g>
    {/* UNFINISHED cabinet */}
    <g {...O}>
      <rect x={HEAD.cabinet - 180} y={FEET - 620} width={360} height={620} rx={12} fill="#9fb3cf" />
      {[0, 1, 2, 3].map((k) => {
        const open = drawers[k] ?? 0;
        const y = FEET - 600 + k * 148;
        return (
          <g key={k}>
            <rect x={HEAD.cabinet - 160} y={y} width={320} height={132} rx={8} fill="#7f96b8" />
            <g transform={`translate(${open * 60} ${-open * 6})`}>
              <rect x={HEAD.cabinet - 160} y={y} width={320} height={132} rx={8} fill="#b9c9de" />
              <rect x={HEAD.cabinet - 40} y={y + 50} width={80} height={22} rx={8} fill="#5c6672" />
            </g>
          </g>
        );
      })}
      <rect x={HEAD.cabinet - 170} y={FEET - 700} width={340} height={64} rx={10} fill={PAL.paper} />
    </g>
    <Txt x={HEAD.cabinet} y={FEET - 656} t="UNFINISHED" size={36} color={PAL.navy} />
    {/* Loop's worry desk + lamp */}
    <Desk x={HEAD.desk} w={560} top={FEET - 300} c="#e7ddcc" />
    <g {...O}>
      <path d={`M ${HEAD.desk + 180} ${FEET - 300} L ${HEAD.desk + 200} ${FEET - 420} L ${HEAD.desk + 150} ${FEET - 470}`} strokeWidth={5} />
      <path d={`M ${HEAD.desk + 110} ${FEET - 470} L ${HEAD.desk + 150} ${FEET - 510} L ${HEAD.desk + 200} ${FEET - 460} Z`} fill={PAL.coral} />
    </g>
    <Books x={HEAD.desk - 240} y={FEET - 300} n={5} />
    <NeonGroup props={HEAD_NEON} />
    {children}
  </g>
  );
};

// =================================================================== 3. TRUMP'S MIND LAB (the HQ: explainer beats)
/** World 4200: BOARD (big teal board 300–1500, Trump's spot at 160 or 1650) · FRAME (an empty gilt frame at 2200 for
 *  archival photos / PersonCards, 760 × 520) · SCANNER (a brain scanner at 3650; scenes put a monitor at 3160). Warm mint walls, wood floor.
 *  Scenes draw board content inside BOARD (world coords). */
export const LAB_W = 4200;
export const LAB = { board: 900, hostL: 170, hostR: 1660, frame: 2200, scanner: 3650, monitor: 3160 } as const;
export const BOARD = { x: 300, y: 110, w: 1200, h: 640 } as const;
export const FRAME = { x: 2200 - 380, y: 140, w: 760, h: 520 } as const;
const LAB_NEON: readonly NeonProp[] = [
  rectProp("board", BOARD.x - 26, BOARD.y - 26, BOARD.w + 52, BOARD.h + 52, 14, NEO.cyan, 4.4),
  rectProp("frame", FRAME.x - 30, FRAME.y - 30, FRAME.w + 60, FRAME.h + 60, 10, NEO.purple),
  circleProp("scanner", LAB.scanner + 120, FEET - 300, 222, NEO.blue),
];
export const MindLab: React.FC<Kids & { readonly frameEmpty?: boolean }> = ({ children, frameEmpty = true }) => (
  <g>
    <Wall x={-80} w={LAB_W + 160} c="#dff1e7" />
    <rect x={-80} y={600} width={LAB_W + 160} height={180} fill="#cbe6d6" stroke="none" />
    <path d={`M -80 600 L ${LAB_W + 80} 600`} {...O} />
    <Floor x={-80} w={LAB_W + 160} c="#d9b98f" />
    {/* the board */}
    <g {...O}>
      <rect x={BOARD.x - 26} y={BOARD.y - 26} width={BOARD.w + 52} height={BOARD.h + 52} rx={14} fill={PAL.wood} />
      <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} rx={8} fill="#2f6f66" />
      <rect x={BOARD.x + 40} y={BOARD.y + BOARD.h + 26} width={BOARD.w - 80} height={18} rx={6} fill={PAL.woodDark} />
    </g>
    {/* the frame */}
    <g {...O}>
      <rect x={FRAME.x - 30} y={FRAME.y - 30} width={FRAME.w + 60} height={FRAME.h + 60} rx={10} fill="#d9a441" strokeWidth={3} />
      <rect x={FRAME.x - 12} y={FRAME.y - 12} width={FRAME.w + 24} height={FRAME.h + 24} rx={6} fill="#b8862c" />
      {frameEmpty && <rect x={FRAME.x} y={FRAME.y} width={FRAME.w} height={FRAME.h} fill="#f3ead6" />}
    </g>
    {/* scanner */}
    <g {...O}>
      <rect x={LAB.scanner - 330} y={FEET - 170} width={560} height={70} rx={20} fill="#e6edf3" />
      <rect x={LAB.scanner - 300} y={FEET - 100} width={30} height={100} fill="#9aa3ad" />
      <rect x={LAB.scanner + 170} y={FEET - 100} width={30} height={100} fill="#9aa3ad" />
      <circle cx={LAB.scanner + 120} cy={FEET - 300} r={220} fill="#eef3f8" strokeWidth={3} />
      <circle cx={LAB.scanner + 120} cy={FEET - 300} r={110} fill="#5c6e86" />
      <circle cx={LAB.scanner + 120} cy={FEET - 300} r={150} fill="none" stroke="#a8b8cc" strokeWidth={10} />
      <circle cx={LAB.scanner + 120} cy={FEET - 300} r={150} fill="none" />
    </g>
    <NeonGroup props={LAB_NEON} />
    {children}
  </g>
);

// =================================================================== 4. LAB BAYS (study re-enactments)
/** World 7200 = four bays of 1800, each a calm room with its own wall colour, a soft ceiling lamp and a small number
 *  plate top-left. Scenes drop the props each study needs (bell desk, jam table, putting green, sleep beds…). */
export const BAYS_W = 7200;
export const BAY = (k: number) => 900 + k * 1800; // centre x of bay k (0–3)
const BAYS_NEON: readonly NeonProp[] = [0, 1, 2, 3].map((k) =>
  pathProp(`bay${k}`, `M ${BAY(k) - 80} 90 Q ${BAY(k)} 20 ${BAY(k) + 80} 90 Z`, [BAY(k) - 80, 50, BAY(k) + 80, 90], 330, [NEO.cyan, NEO.pink, NEO.green, NEO.purple][k], 3.6),
);
const BAY_WALLS = ["#d5e8f7", "#fde2cf", "#dcf0dc", "#e9def5"];
export const LabBays: React.FC<Kids & { readonly walls?: readonly string[] }> = ({ children, walls = BAY_WALLS }) => (
  <g>
    {[0, 1, 2, 3].map((k) => (
      <Wall key={k} x={k * 1800 - (k === 0 ? 80 : 0)} w={1800 + (k === 0 || k === 3 ? 80 : 0)} c={walls[k] ?? BAY_WALLS[k]} />
    ))}
    <Floor x={-80} w={BAYS_W + 160} c="#d8d2c6" />
    {[1800, 3600, 5400].map((x) => (
      <Divider key={x} x={x} c="#f4efe6" />
    ))}
    {[0, 1, 2, 3].map((k) => (
      <g key={k} {...O}>
        <path d={`M ${BAY(k)} -80 L ${BAY(k)} 40`} />
        <path d={`M ${BAY(k) - 80} 90 Q ${BAY(k)} 20 ${BAY(k) + 80} 90 Z`} fill="#f6f1e8" />
        <Glow x={BAY(k)} y={120} r={520} o={0.45} />
      </g>
    ))}
    <NeonGroup props={BAYS_NEON} />
    {children}
  </g>
);

// =================================================================== 5. DANA'S OFFICE (Ch 8)
/** World 3600: CORRIDOR (0–1100, Noah's door at 950) · OFFICE (1100–3600: plant 1400, Dana's desk 2300 + her chair,
 *  window 3000 with morning sun, a shelf). */
export const OFFICE_W = 3600;
export const OFFICE = { door: 950, plant: 1420, desk: 2300, dana: 2470, win: 3040, shelf: 1800 } as const;
const OFFICE_NEON: readonly NeonProp[] = [
  pathProp("door", `M ${OFFICE.door - 150} ${FEET} L ${OFFICE.door - 150} ${FEET - 554} Q ${OFFICE.door - 150} ${FEET - 560} ${OFFICE.door - 144} ${FEET - 560} L ${OFFICE.door + 144} ${FEET - 560} Q ${OFFICE.door + 150} ${FEET - 560} ${OFFICE.door + 150} ${FEET - 554} L ${OFFICE.door + 150} ${FEET}`, [OFFICE.door - 150, FEET - 560, OFFICE.door + 150, FEET], 1420, NEO.purple),
  rectProp("officewin", OFFICE.win - 222, 158, 444, 364, 8, NEO.cyan),
];
export const DanaOffice: React.FC<Kids> = ({ children }) => (
  <g>
    <Wall x={-80} w={1180} c="#d3dbe8" />
    <Wall x={1100} w={2580} c="#fbeedd" />
    <Floor x={-80} w={1180} c="#b7bfc9" />
    <Floor x={1100} w={2580} c="#caa57c" />
    <g {...O}>
      <rect x={OFFICE.door - 150} y={FEET - 560} width={300} height={560} rx={6} fill="#efe4d2" />
      <rect x={OFFICE.door - 130} y={FEET - 540} width={260} height={540} rx={4} fill="#a5c4e0" opacity={0.45} />
      <circle cx={OFFICE.door + 100} cy={FEET - 280} r={10} fill={PAL.mustard} />
    </g>
    <Divider x={1100} c="#efe4d2" />
    <Window x={OFFICE.win - 210} y={170} w={420} h={340} sky={SKY.day}>
      <City x={OFFICE.win - 210} y={170} w={420} h={340} hour="day" />
    </Window>
    <g {...O}>
      <rect x={OFFICE.plant - 60} y={FEET - 130} width={120} height={130} rx={12} fill={PAL.coral} />
      <path d={`M ${OFFICE.plant} ${FEET - 130} Q ${OFFICE.plant - 90} ${FEET - 300} ${OFFICE.plant - 40} ${FEET - 360} M ${OFFICE.plant} ${FEET - 130} Q ${OFFICE.plant + 80} ${FEET - 280} ${OFFICE.plant + 50} ${FEET - 380} M ${OFFICE.plant} ${FEET - 130} L ${OFFICE.plant} ${FEET - 400}`} stroke="#4f8a5b" strokeWidth={10} />
    </g>
    <g {...O}>
      <rect x={OFFICE.shelf - 160} y={250} width={320} height={16} fill={PAL.wood} />
    </g>
    <Books x={OFFICE.shelf - 140} y={250} n={8} />
    <SeatChair x={OFFICE.dana + 40} facing={-1} c="#4a5262" />
    <Desk x={OFFICE.desk} w={640} top={FEET - 270} c="#e7d3b6" />
    <g {...O}>
      <rect x={OFFICE.desk - 40} y={FEET - 300} width={150} height={30} rx={6} fill={PAL.paper} />
      <rect x={OFFICE.desk - 280} y={FEET - 400} width={150} height={110} rx={8} fill="#5c6672" />
      <rect x={OFFICE.desk - 270} y={FEET - 390} width={130} height={86} rx={4} fill={PAL.skyLight} />
      <rect x={OFFICE.desk - 225} y={FEET - 290} width={40} height={20} fill="#5c6672" />
    </g>
    <NeonGroup props={OFFICE_NEON} />
    {children}
  </g>
);

// =================================================================== 6. PARK vs ROAD (Ch 7, Bratman 2015)
/** World 3600: PARK (0–1800: green hills, oaks, a winding path) · ROAD (1800–3600: a busy street, buildings, cars).
 *  `drive` moves the cars (seconds). */
export const WALK_W = 3600;
export const WALK = { park: 900, road: 2700, path: 900 } as const;
const WALK_NEON: readonly NeonProp[] = [pathProp("building", "M 2160 780 L 2160 330 L 2460 330 L 2460 780", [2160, 330, 2460, 780], 1200, NEO.pink)];
export const ParkRoad: React.FC<Kids & { readonly drive?: number }> = ({ children, drive = 0 }) => {
  const carX = (base: number, v: number) => 1800 + ((((base + drive * v) % 1900) + 1900) % 1900) - 60;
  return (
    <g>
      <Wall x={-80} w={1880} c="#cdeefb" />
      <Wall x={1800} w={1880} c="#dfe3ea" />
      {/* park */}
      <path d="M -80 640 Q 400 520 900 600 Q 1400 680 1880 580 L 1880 1160 L -80 1160 Z" fill="#9fd38c" {...O} />
      <path d="M -80 760 Q 500 690 1000 740 Q 1500 790 1880 720 L 1880 1160 L -80 1160 Z" fill="#7fc37a" {...O} />
      <path d="M 200 1160 Q 600 900 900 860 Q 1200 820 1700 760" fill="none" stroke="#efdcb4" strokeWidth={70} />
      <path d="M 200 1160 Q 600 900 900 860 Q 1200 820 1700 760" fill="none" {...O} strokeWidth={1.6} />
      <Tree x={300} s={1.05} c="#5fae6b" feet={760} />
      <Tree x={1450} s={0.9} c="#6fb07f" feet={720} />
      <Tree x={820} s={0.6} c="#86c27d" feet={640} />
      {/* road side */}
      <g {...O}>
        {[1880, 2160, 2520, 2860, 3200].map((x, i) => (
          <rect key={x} x={x} y={260 + (i % 3) * 70} width={300} height={520 - (i % 3) * 70} fill={["#c9b6a5", "#a8b8cc", "#d6c39a", "#b7a6c9", "#c4ccd6"][i]} />
        ))}
        {[1880, 2160, 2520, 2860, 3200].map((x, i) =>
          [0, 1, 2].map((r) => <rect key={`${x}-${r}`} x={x + 50} y={320 + (i % 3) * 70 + r * 120} width={200} height={60} fill="#e8f2fa" />),
        )}
      </g>
      <rect x={1800} y={780} width={1880} height={380} fill="#6b7280" stroke="none" />
      <path d="M 1800 780 L 3680 780" {...O} />
      {[1860, 2160, 2460, 2760, 3060, 3360].map((x) => (
        <rect key={x} x={x} y={900} width={150} height={14} fill="#f2e6b8" stroke="none" />
      ))}
      {[0, 640, 1260].map((b, i) => {
        const x = carX(b, 260);
        return (
          <g key={b} {...O}>
            <rect x={x} y={960} width={240} height={70} rx={20} fill={[PAL.coral, PAL.blue, PAL.mustard][i]} />
            <path d={`M ${x + 40} 960 L ${x + 70} 915 L ${x + 170} 915 L ${x + 200} 960 Z`} fill="#dce9f2" />
            <circle cx={x + 55} cy={1030} r={20} fill={INK} />
            <circle cx={x + 185} cy={1030} r={20} fill={INK} />
          </g>
        );
      })}
      <Divider x={1800} c="#f4efe6" top={-80} />
      <NeonGroup props={WALK_NEON} />
      {children}
    </g>
  );
};
