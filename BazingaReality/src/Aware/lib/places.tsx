// Story 08 sets ("own setup"): drawn for this story only, Story 03 style — a few WIDE worlds the camera glides through
// (SafeShot from ./view, world width below) plus small calm sets (1920 × 1080). Rules: 2–4 props per beat, thin black
// outlines (~2 px), bright walls, core PAL colours (blue vs orange for good/bad), every <text> stroke="none".
// Each set draws its world and renders `children` on top. Feet on y = FEET unless noted.
import React from "react";
import { useCurrentFrame } from "remotion";
import { HAND_FONT } from "../../ExtremeWealth/lib/theme";
import { PAL } from "../../core";
import { FourDoors, RadarDial } from "./panels";
import { GOLD, Txt } from "./ui";

export { Cam04, Stage04 } from "../../core";
export const FEET = 905;
type Kids = { readonly children?: React.ReactNode };
const INK = PAL.ink;
export const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ---------------------------------------------------------------- building blocks
const Wall: React.FC<{ readonly x?: number; readonly w?: number; readonly c: string; readonly y?: number }> = ({ x = 0, w = 1920, c, y = 780 }) => (
  <rect x={x} y={-80} width={w} height={y + 80} fill={c} stroke="none" />
);
const Floor: React.FC<{ readonly x?: number; readonly w?: number; readonly y?: number; readonly c: string }> = ({ x = 0, w = 1920, y = 780, c }) => (
  <>
    <rect x={x} y={y} width={w} height={1160 - y} fill={c} stroke="none" />
    <path d={`M ${x} ${y} L ${x + w} ${y}`} {...O} />
  </>
);
/** A divider between two rooms of a wide set: a wall end with a doorway feel. */
const Divider: React.FC<{ readonly x: number; readonly c?: string }> = ({ x, c = "#e9dcc4" }) => <rect x={x - 22} y={-80} width={44} height={862} fill={c} {...O} />;
export const Window: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly h?: number; readonly sky?: string; readonly frame?: string; readonly children?: React.ReactNode }> = ({
  x,
  y,
  w = 260,
  h = 300,
  sky = PAL.skyLight,
  frame = PAL.paper,
  children,
}) => (
  <g>
    <rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} rx={8} fill={frame} {...O} />
    <rect x={x} y={y} width={w} height={h} fill={sky} {...O} />
    {children}
    <path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h / 2} L ${x + w} ${y + h / 2}`} stroke={frame} strokeWidth={10} />
    <path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h / 2} L ${x + w} ${y + h / 2}`} {...O} strokeWidth={1.4} fill="none" />
  </g>
);
const Sign: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly c?: string; readonly size?: number }> = ({ x, y, t, c = PAL.paper, size = 30 }) => {
  const w = t.length * size * 0.62 + 40;
  return (
    <g>
      <rect x={x - w / 2} y={y - size} width={w} height={size * 1.7} rx={10} fill={c} {...O} />
      <Txt x={x} y={y + size * 0.25} t={t} size={size} />
    </g>
  );
};

// ---------------------------------------------------------------- furniture + props
/** Sofa, side view from the front. Seat top at y = FEET - 190 (a seated Toon at FEET fits). Centre x. */
export const Couch: React.FC<{ readonly x: number; readonly w?: number; readonly c?: string }> = ({ x, w = 760, c = "#5b7fb8" }) => (
  <g {...O}>
    <rect x={x - w / 2} y={FEET - 360} width={w} height={200} rx={36} fill={c} />
    <rect x={x - w / 2 - 50} y={FEET - 250} width={90} height={210} rx={30} fill={c} />
    <rect x={x + w / 2 - 40} y={FEET - 250} width={90} height={210} rx={30} fill={c} />
    <rect x={x - w / 2 + 30} y={FEET - 200} width={w - 60} height={130} rx={20} fill={c} />
    <path d={`M ${x} ${FEET - 196} L ${x} ${FEET - 74}`} strokeWidth={1.6} />
    <rect x={x - w / 2 - 20} y={FEET - 40} width={20} height={40} fill={PAL.woodDark} />
    <rect x={x + w / 2} y={FEET - 40} width={20} height={40} fill={PAL.woodDark} />
  </g>
);
export const Table: React.FC<{ readonly x: number; readonly top: number; readonly w?: number; readonly c?: string; readonly cloth?: string }> = ({ x, top, w = 420, c = PAL.wood, cloth }) => (
  <g {...O}>
    <rect x={x - w / 2 + 24} y={top + 18} width={18} height={FEET - top - 18} fill={PAL.woodDark} />
    <rect x={x + w / 2 - 42} y={top + 18} width={18} height={FEET - top - 18} fill={PAL.woodDark} />
    <rect x={x - w / 2} y={top} width={w} height={22} rx={6} fill={c} />
    {cloth && <path d={`M ${x - w / 2 - 6} ${top} L ${x + w / 2 + 6} ${top} L ${x + w / 2 + 14} ${top + 70} L ${x - w / 2 - 14} ${top + 70} Z`} fill={cloth} />}
  </g>
);
export const Chair: React.FC<{ readonly x: number; readonly facing?: 1 | -1; readonly c?: string }> = ({ x, facing = 1, c = PAL.woodDark }) => (
  <g {...O} transform={`translate(${x} 0) scale(${facing} 1)`}>
    <rect x={-60} y={FEET - 300} width={20} height={300} fill={c} />
    <rect x={-60} y={FEET - 110} width={130} height={18} fill={c} />
    <rect x={52} y={FEET - 92} width={16} height={92} fill={c} />
  </g>
);
/** Ceiling bulb on a cord; `flicker` toggles a dim frame now and then. */
export const Bulb: React.FC<{ readonly x: number; readonly y?: number; readonly flicker?: boolean }> = ({ x, y = 300, flicker = false }) => {
  const f = useCurrentFrame();
  const dim = flicker && (f % 47 < 3 || f % 113 < 2);
  return (
    <g {...O}>
      <path d={`M ${x} -80 L ${x} ${y - 40}`} />
      <rect x={x - 14} y={y - 44} width={28} height={20} rx={4} fill="#8d949c" />
      {!dim && <circle cx={x} cy={y} r={70} fill="#fff3b0" opacity={0.45} stroke="none" />}
      <circle cx={x} cy={y} r={26} fill={dim ? "#d9d2b8" : "#ffe58a"} />
    </g>
  );
};
export const Lamp: React.FC<{ readonly x: number; readonly c?: string }> = ({ x, c = PAL.mustard }) => (
  <g {...O}>
    <path d={`M ${x} ${FEET} L ${x} ${FEET - 420}`} strokeWidth={6} />
    <path d={`M ${x - 70} ${FEET - 420} L ${x + 70} ${FEET - 420} L ${x + 44} ${FEET - 520} L ${x - 44} ${FEET - 520} Z`} fill={c} />
    <ellipse cx={x} cy={FEET} rx={50} ry={10} fill="#5c6672" />
  </g>
);
/** Espresso machine on a counter top (base at y). */
export const Espresso: React.FC<{ readonly x: number; readonly y: number; readonly steam?: number }> = ({ x, y, steam = 0 }) => (
  <g {...O}>
    <rect x={x - 70} y={y - 150} width={140} height={150} rx={14} fill="#c0c6cf" />
    <rect x={x - 50} y={y - 130} width={100} height={36} rx={6} fill="#5c6672" />
    <path d={`M ${x - 10} ${y - 94} L ${x - 10} ${y - 56} M ${x + 10} ${y - 94} L ${x + 10} ${y - 56}`} strokeWidth={6} />
    <rect x={x - 22} y={y - 34} width={44} height={34} rx={4} fill={PAL.paper} />
    {steam > 0 && <path d={`M ${x + 40} ${y - 160} q -20 -30 0 -60 q 20 -30 0 -60`} fill="none" stroke="#d7dde4" strokeWidth={8} opacity={steam} />}
  </g>
);
export const Bowl: React.FC<{ readonly x: number; readonly y: number; readonly c?: string; readonly food?: string }> = ({ x, y, c = PAL.paper, food = "#8bbf5a" }) => (
  <g {...O}>
    <ellipse cx={x} cy={y - 14} rx={58} ry={18} fill={food} />
    <path d={`M ${x - 62} ${y - 14} Q ${x} ${y + 40} ${x + 62} ${y - 14}`} fill={c} />
  </g>
);
export const Phone: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly glow?: boolean }> = ({ x, y, s = 1, rot = 0, glow = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O}>
    <rect x={-16} y={-28} width={32} height={56} rx={6} fill={PAL.navy} />
    <rect x={-12} y={-23} width={24} height={44} rx={3} fill={glow ? PAL.skyLight : "#2d2f45"} />
  </g>
);
export const Laptop: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly lines?: number }> = ({ x, y, s = 1, lines = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <path d="M -90 0 L 90 0 L 104 14 L -104 14 Z" fill="#9aa3ad" />
    <rect x={-84} y={-120} width={168} height={120} rx={8} fill="#5c6672" />
    <rect x={-74} y={-110} width={148} height={100} rx={4} fill={PAL.paper} />
    {Array.from({ length: lines }, (_, k) => (
      <path key={k} d={`M -60 ${-90 + k * 16} L ${k === lines - 1 ? 0 : 50} ${-90 + k * 16}`} strokeWidth={3} stroke={PAL.navy} />
    ))}
  </g>
);
export const Desk: React.FC<{ readonly x: number; readonly w?: number; readonly top?: number; readonly c?: string }> = ({ x, w = 520, top = FEET - 300, c = "#e7ddcc" }) => (
  <g {...O}>
    <rect x={x - w / 2} y={top} width={w} height={26} rx={6} fill={c} />
    <rect x={x - w / 2 + 20} y={top + 26} width={22} height={FEET - top - 26} fill="#9aa3ad" />
    <rect x={x + w / 2 - 42} y={top + 26} width={22} height={FEET - top - 26} fill="#9aa3ad" />
  </g>
);
export const Bed: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly sheet?: string }> = ({ x, y, w = 760, sheet = "#5b7fb8" }) => (
  <g {...O}>
    <rect x={x - w / 2} y={y - 260} width={36} height={260} rx={8} fill={PAL.woodDark} />
    <rect x={x - w / 2} y={y - 150} width={w} height={110} rx={10} fill={PAL.paper} />
    <rect x={x - w / 2 + 36} y={y - 168} width={w - 36} height={60} rx={18} fill={sheet} />
    <rect x={x - w / 2 + 50} y={y - 210} width={170} height={56} rx={24} fill={PAL.paper} />
    <rect x={x - w / 2} y={y - 40} width={24} height={40} fill={PAL.woodDark} />
    <rect x={x + w / 2 - 24} y={y - 40} width={24} height={40} fill={PAL.woodDark} />
  </g>
);
export const Tree: React.FC<{ readonly x: number; readonly s?: number; readonly c?: string }> = ({ x, s = 1, c = "#6fb07f" }) => (
  <g transform={`translate(${x} ${FEET}) scale(${s})`} {...O}>
    <path d="M -18 0 L -12 -260 L 12 -260 L 18 0 Z" fill={PAL.woodDark} />
    <circle cx={0} cy={-360} r={140} fill={c} />
    <circle cx={-110} cy={-280} r={90} fill={c} />
    <circle cx={110} cy={-290} r={96} fill={c} />
  </g>
);
/** Headphones worn on a Toon's head (head centre at hx, hy in screen units, head radius r). */
export const Headphones: React.FC<{ readonly hx: number; readonly hy: number; readonly r: number; readonly c?: string }> = ({ hx, hy, r, c = PAL.navy }) => (
  <g {...O}>
    <path d={`M ${hx - r - 4} ${hy} Q ${hx - r} ${hy - r * 1.5} ${hx} ${hy - r * 1.5} Q ${hx + r} ${hy - r * 1.5} ${hx + r + 4} ${hy}`} fill="none" strokeWidth={8} stroke={c} />
    <ellipse cx={hx - r - 4} cy={hy} rx={r * 0.28} ry={r * 0.4} fill={c} />
    <ellipse cx={hx + r + 4} cy={hy} rx={r * 0.28} ry={r * 0.4} fill={c} />
  </g>
);
/** EEG cap: a cap of small electrode dots on a Toon's head (head centre hx, hy; radius r). */
export const EegCap: React.FC<{ readonly hx: number; readonly hy: number; readonly r: number }> = ({ hx, hy, r }) => (
  <g {...O}>
    <path d={`M ${hx - r} ${hy - 4} Q ${hx - r} ${hy - r * 1.25} ${hx} ${hy - r * 1.25} Q ${hx + r} ${hy - r * 1.25} ${hx + r} ${hy - 4} Z`} fill={PAL.sky} opacity={0.9} />
    {[-0.7, -0.35, 0, 0.35, 0.7].map((k) => (
      <circle key={k} cx={hx + k * r} cy={hy - r * (0.75 - Math.abs(k) * 0.35)} r={r * 0.09} fill={PAL.mustard} />
    ))}
    <path d={`M ${hx + r} ${hy - 10} Q ${hx + r * 2} ${hy + r} ${hx + r * 2.6} ${hy + r * 0.3}`} fill="none" strokeWidth={3} stroke={PAL.navy} />
  </g>
);
/** Screen on a stand showing a trace or a face card (centre-bottom at x, y). `children` draws on the screen (local 0..w). */
export const Monitor: React.FC<Kids & { readonly x: number; readonly y: number; readonly w?: number; readonly h?: number; readonly screen?: string }> = ({ x, y, w = 360, h = 230, screen = "#1f2b3a", children }) => (
  <g>
    <g {...O}>
      <rect x={x - 14} y={y - 70} width={28} height={70} fill="#9aa3ad" />
      <rect x={x - 70} y={y - 10} width={140} height={14} rx={6} fill="#9aa3ad" />
      <rect x={x - w / 2 - 14} y={y - 70 - h - 28} width={w + 28} height={h + 28} rx={14} fill="#5c6672" />
      <rect x={x - w / 2} y={y - 70 - h - 14} width={w} height={h} rx={6} fill={screen} />
    </g>
    <g transform={`translate(${x - w / 2} ${y - 70 - h - 14})`}>{children}</g>
  </g>
);
/** Scope trace for a monitor (local coordinates 0..w × 0..h). `spikes` = x positions (0–1) of spikes. */
export const Trace: React.FC<{ readonly w: number; readonly h: number; readonly spikes?: readonly number[]; readonly c?: string }> = ({ w, h, spikes = [], c = "#7fe0b0" }) => {
  const pts: string[] = [];
  for (let k = 0; k <= 60; k++) {
    const u = k / 60;
    const sp = spikes.some((s) => Math.abs(s - u) < 0.012);
    pts.push(`${(u * (w - 30) + 15).toFixed(1)} ${(h / 2 + (sp ? -h * 0.36 : Math.sin(k * 1.7) * 6)).toFixed(1)}`);
  }
  return <path d={`M ${pts.join(" L ")}`} fill="none" stroke={c} strokeWidth={4} strokeLinejoin="round" />;
};

// =================================================================== WIDE SETS
// ---------------------------------------------------------------- 1. the dinner-party apartment (Ch 1–2)
/** World 4400 wide: hallway + front door (0–900) · quiet couch corner (900–1800) · living room with the window couple and
 *  the snack table (1800–3200) · kitchen with the espresso machine (3200–4400). Warm evening colours. */
export const PARTY_W = 4400;
export const PARTY = {
  door: 360,
  bulb: 640,
  couch: 1350,
  window: 2200,
  snacks: 2850,
  kitchen: 3800,
  espresso: 4080,
  counterTop: FEET - 330,
  snackTop: FEET - 290,
} as const;
/** `steam` 0–1 on the espresso machine; `flicker` on the hallway bulb; `doorOpen` 0–1. */
export const Party: React.FC<Kids & { readonly steam?: number; readonly flicker?: boolean; readonly doorOpen?: number; readonly evening?: boolean }> = ({
  children,
  steam = 0,
  flicker = true,
  doorOpen = 0,
  evening = true,
}) => (
  <g>
    {/* walls: hallway cool, rooms warm */}
    <Wall x={-80} w={980} c="#c9d6e8" />
    <Wall x={900} w={900} c="#f6d9b8" />
    <Wall x={1800} w={1400} c="#ffe3c2" />
    <Wall x={3200} w={1280} c="#d8eedd" />
    <Floor x={-80} w={980} c="#9aa3ad" />
    <Floor x={900} w={2300} c="#c99a6c" />
    <Floor x={3200} w={1280} c="#e9e3d6" />
    {[900, 1800, 3200].map((dx) => (
      <Divider key={dx} x={dx} />
    ))}
    {/* hallway: front door + the flickering bulb */}
    <g {...O}>
      <rect x={PARTY.door - 130} y={FEET - 560} width={260} height={560} rx={8} fill="#7a5236" />
      <rect x={PARTY.door - 120} y={FEET - 550} width={240 * (1 - 0.85 * doorOpen)} height={550} rx={6} fill="#a9744f" />
      <circle cx={PARTY.door - 120 + 240 * (1 - 0.85 * doorOpen) - 30} cy={FEET - 280} r={10} fill={GOLD} />
      {doorOpen > 0 && <rect x={PARTY.door - 120 + 240 * (1 - 0.85 * doorOpen)} y={FEET - 550} width={240 * 0.85 * doorOpen} height={550} fill="#3d405b" />}
    </g>
    <Bulb x={PARTY.bulb} y={260} flicker={flicker} />
    {/* couch corner: the quiet sofa + a lamp */}
    <Couch x={PARTY.couch} w={640} c="#5b7fb8" />
    <Lamp x={PARTY.couch + 420} c={PAL.mustard} />
    {/* living room: the window (evening city) + the snack table */}
    <Window x={PARTY.window - 200} y={170} w={400} h={330} sky={evening ? "#f2a37a" : PAL.skyLight} frame={PAL.paper}>
      {[0, 1, 2].map((k) => (
        <rect key={k} x={PARTY.window - 170 + k * 120} y={380 - k * 40} width={70} height={120 + k * 40} fill="#8d6a9f" stroke="none" opacity={0.6} />
      ))}
    </Window>
    <Table x={PARTY.snacks} top={PARTY.snackTop} w={520} cloth={PAL.sand} />
    <Bowl x={PARTY.snacks - 120} y={PARTY.snackTop} food="#8bbf5a" />
    <Bowl x={PARTY.snacks + 40} y={PARTY.snackTop} food="#f2c14e" />
    <g {...O}>
      <rect x={PARTY.snacks + 150} y={PARTY.snackTop - 70} width={36} height={70} rx={6} fill="#cfe7f0" opacity={0.85} />
      <rect x={PARTY.snacks + 196} y={PARTY.snackTop - 60} width={36} height={60} rx={6} fill="#cfe7f0" opacity={0.85} />
    </g>
    {/* kitchen: counter, upper cupboards, the espresso machine */}
    <g {...O}>
      <rect x={3300} y={PARTY.counterTop} width={1080} height={FEET - PARTY.counterTop} fill="#9fc8b0" />
      <rect x={3290} y={PARTY.counterTop - 18} width={1100} height={22} rx={6} fill="#e9e3d6" />
      {[3340, 3600, 3860, 4120].map((cx) => (
        <rect key={cx} x={cx} y={170} width={230} height={200} rx={10} fill="#bfe0cc" />
      ))}
    </g>
    <Espresso x={PARTY.espresso} y={PARTY.counterTop - 18} steam={steam} />
    {children}
  </g>
);

// ---------------------------------------------------------------- 2. inside Ethan's head: the radar HQ (turn, Ch 1, 3, 5, 7, 8)
/** World 3600 wide, pink: the two-floor MAIL ROOM (0–1200: office desk upstairs, shredder + conveyor in the basement) ·
 *  the RADAR room (1200–2400: big round radar screen + the RADAR dial) · the DOOR wall (2400–3600: the four doors). */
export const HQ_W = 3600;
export const HQ = {
  desk: 600,
  upstairsFloor: 560,
  shredder: 420,
  radar: { x: 1720, y: 430, r: 300 },
  dial: { x: 2200, y: 620 },
  doors: 3000,
} as const;
/** `sweep` 0–1 turns the radar line; `dots` = blips on the radar (polar: angle deg, 0–1 radius); `dial` 0–1; `lock` 0–1
 *  padlock; `shred` 0–1 how well the shredder works (1 = most envelopes shredded); `lit` / `open` for the doors. */
export const HeadHQ: React.FC<
  Kids & {
    readonly sweep?: number;
    readonly dots?: readonly (readonly [number, number])[];
    readonly dial?: number;
    readonly lock?: number;
    readonly shred?: number;
    readonly lit?: readonly number[];
    readonly open?: readonly number[];
  }
> = ({ children, sweep = 0, dots = [], dial = 1, lock = 0, shred = 0.2, lit = [0, 0, 0, 0], open = [0, 0, 0, 0] }) => {
  const f = useCurrentFrame();
  const R = HQ.radar;
  return (
    <g>
      <rect x={-80} y={-80} width={HQ_W + 160} height={1240} fill="#ffe1ef" stroke="none" />
      <path d={`M -80 0 Q ${HQ_W / 2} 140 ${HQ_W + 80} 0 L ${HQ_W + 80} -80 L -80 -80 Z`} fill="#f7c4dc" stroke="none" />
      <Floor x={-80} w={HQ_W + 160} y={FEET} c="#f2b5d1" />
      {/* MAIL ROOM: upstairs office floor, basement below */}
      <g {...O}>
        <rect x={60} y={HQ.upstairsFloor} width={1080} height={22} fill="#e59bbd" />
        <rect x={60} y={HQ.upstairsFloor + 22} width={1080} height={FEET - HQ.upstairsFloor - 22} fill="#f9d0e2" />
        <path d={`M 980 ${HQ.upstairsFloor + 22} L 1100 ${HQ.upstairsFloor + 22} L 1100 ${FEET}`} fill="none" />
        {/* stairs */}
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <path key={k} d={`M ${1100 - k * 20} ${FEET - k * 54} L ${1080 - k * 20} ${FEET - k * 54} L ${1080 - k * 20} ${FEET - (k + 1) * 54}`} fill="none" />
        ))}
        {/* upstairs: the Brain's desk + an envelope pile */}
        <rect x={HQ.desk - 220} y={HQ.upstairsFloor - 190} width={440} height={24} rx={6} fill={PAL.wood} />
        <rect x={HQ.desk - 200} y={HQ.upstairsFloor - 166} width={20} height={166} fill={PAL.woodDark} />
        <rect x={HQ.desk + 180} y={HQ.upstairsFloor - 166} width={20} height={166} fill={PAL.woodDark} />
        {[0, 1, 2, 3].map((k) => (
          <rect key={k} x={HQ.desk + 40 + k * 6} y={HQ.upstairsFloor - 214 - k * 14} width={120} height={22} rx={3} fill={PAL.paper} />
        ))}
        {/* basement: conveyor into the shredder */}
        <rect x={140} y={FEET - 150} width={560} height={30} rx={14} fill="#9aa3ad" />
        {[170, 290, 410, 530, 650].map((cx) => (
          <circle key={cx} cx={cx} cy={FEET - 135} r={11} fill="#5c6672" />
        ))}
        <rect x={HQ.shredder + 300} y={FEET - 260} width={180} height={260} rx={14} fill="#8d949c" />
        <rect x={HQ.shredder + 320} y={FEET - 248} width={140} height={20} rx={6} fill="#2d2f45" />
        <path d={`M ${HQ.shredder + 340} ${FEET - 120} L ${HQ.shredder + 340} ${FEET - 40} M ${HQ.shredder + 370} ${FEET - 120} L ${HQ.shredder + 370} ${FEET - 30} M ${HQ.shredder + 400} ${FEET - 120} L ${HQ.shredder + 400} ${FEET - 44} M ${HQ.shredder + 430} ${FEET - 120} L ${HQ.shredder + 430} ${FEET - 34}`} stroke={PAL.paper} strokeWidth={4} opacity={shred} />
      </g>
      <Sign x={HQ.shredder + 390} y={FEET - 300} t="SHREDDER" size={26} />
      <Sign x={HQ.desk} y={150} t="YOU, AWARE" size={30} c={PAL.mustard} />
      {/* RADAR room */}
      <g {...O}>
        <circle cx={R.x} cy={R.y} r={R.r + 40} fill={PAL.navy} />
        <circle cx={R.x} cy={R.y} r={R.r} fill="#163a2e" />
        {[0.33, 0.66].map((k) => (
          <circle key={k} cx={R.x} cy={R.y} r={R.r * k} fill="none" stroke="#3f8f6a" strokeWidth={2} />
        ))}
        <path d={`M ${R.x - R.r} ${R.y} L ${R.x + R.r} ${R.y} M ${R.x} ${R.y - R.r} L ${R.x} ${R.y + R.r}`} stroke="#3f8f6a" strokeWidth={2} />
      </g>
      <g transform={`rotate(${sweep * 360} ${R.x} ${R.y})`}>
        <path d={`M ${R.x} ${R.y} L ${R.x} ${R.y - R.r} A ${R.r} ${R.r} 0 0 0 ${R.x - R.r * Math.sin(0.7)} ${R.y - R.r * Math.cos(0.7)} Z`} fill="#7fe0b0" opacity={0.28} stroke="none" />
        <path d={`M ${R.x} ${R.y} L ${R.x} ${R.y - R.r}`} stroke="#7fe0b0" strokeWidth={5} />
      </g>
      {dots.map(([deg, rr], k) => {
        const t = (deg * Math.PI) / 180;
        const pulse = 0.6 + 0.4 * Math.sin((f + k * 7) / 6);
        return <circle key={k} cx={R.x + Math.sin(t) * rr * R.r} cy={R.y - Math.cos(t) * rr * R.r} r={10} fill="#b7ffd9" opacity={pulse} stroke="none" />;
      })}
      <RadarDial x={HQ.dial.x} y={HQ.dial.y} v={dial} lock={lock} s={0.95} />
      {/* DOOR wall */}
      <FourDoors x={HQ.doors} y={FEET - 20} lit={lit} open={open} s={0.82} />
      {children}
    </g>
  );
};

// ---------------------------------------------------------------- 3. the open-plan office (Ch 2 Monday, Ch 3 "Thanks.")
/** World 2800 wide: Ethan's desk (left) · the typing coworker three desks away · the corridor the manager walks down ·
 *  the boss's glass office (right). Cool, light colours. */
export const OFFICE_W = 2800;
export const OFFICE = { ethan: 520, coworker: 1380, corridor: 1900, boss: 2420, deskTop: FEET - 300 } as const;
export const Office: React.FC<Kids & { readonly lines?: number; readonly clock?: string }> = ({ children, lines = 1, clock = "9:00" }) => (
  <g>
    <Wall x={-80} w={OFFICE_W + 160} c="#dcebf5" />
    <Floor x={-80} w={OFFICE_W + 160} c="#b8c4cf" />
    <Window x={700} y={150} w={520} h={300} sky={PAL.skyLight} />
    <g {...O}>
      <circle cx={1650} cy={240} r={70} fill={PAL.paper} />
      <path d="M 1650 240 L 1650 196 M 1650 240 L 1680 252" strokeWidth={4} />
    </g>
    <Txt x={1650} y={360} t={clock} size={30} color={PAL.navy} />
    {[OFFICE.ethan, 940, OFFICE.coworker].map((dx, k) => (
      <g key={dx}>
        <Desk x={dx} w={480} top={OFFICE.deskTop} />
        <Laptop x={dx + (k === 0 ? 30 : 0)} y={OFFICE.deskTop} s={1} lines={k === 0 ? lines : 3} />
        <rect x={dx - 250} y={OFFICE.deskTop - 140} width={16} height={FEET - OFFICE.deskTop + 140} fill="#c9d3dc" {...O} />
      </g>
    ))}
    {/* boss's glass office */}
    <g {...O}>
      <rect x={2140} y={120} width={600} height={FEET - 120} fill="#e9f3fa" opacity={0.85} />
      <path d="M 2140 120 L 2140 905 M 2440 120 L 2440 905" strokeWidth={1.6} />
    </g>
    <Desk x={OFFICE.boss + 60} w={420} top={OFFICE.deskTop} c="#d6c3a5" />
    <Sign x={OFFICE.boss + 60} y={200} t="MANAGER" size={26} />
    {children}
  </g>
);

// ---------------------------------------------------------------- 4. the restaurant (Ch 4)
/** World 3200 wide: Ethan + Lena's table (left) · tables in between · the crouton eater "six tables away" (right) ·
 *  a coffee machine on the bar and a TV on the wall. Warm, low light. */
export const REST_W = 3200;
export const REST = { date: 620, crouton: 2560, coffee: 1740, tv: 2120, tableTop: FEET - 250 } as const;
export const Restaurant: React.FC<Kids & { readonly steam?: number }> = ({ children, steam = 0 }) => (
  <g>
    <Wall x={-80} w={REST_W + 160} c="#f3c9a8" />
    <rect x={-80} y={560} width={REST_W + 160} height={220} fill="#e3a982" stroke="none" />
    <Floor x={-80} w={REST_W + 160} c="#8a5a3a" />
    {[300, 1100, 1900, 2700].map((lx) => (
      <g key={lx} {...O}>
        <path d={`M ${lx} -80 L ${lx} 180`} />
        <path d={`M ${lx - 50} 230 L ${lx + 50} 230 L ${lx + 30} 180 L ${lx - 30} 180 Z`} fill={PAL.mustard} />
      </g>
    ))}
    {[REST.date, 1220, REST.crouton].map((tx) => (
      <g key={tx}>
        <Table x={tx} top={REST.tableTop} w={360} cloth={PAL.paper} />
        <g {...O}>
          <ellipse cx={tx - 60} cy={REST.tableTop - 6} rx={46} ry={10} fill={PAL.paper} />
          <ellipse cx={tx + 60} cy={REST.tableTop - 6} rx={46} ry={10} fill={PAL.paper} />
        </g>
      </g>
    ))}
    {/* the bar with the coffee machine */}
    <g {...O}>
      <rect x={1560} y={FEET - 320} width={420} height={320} fill="#7a5236" />
      <rect x={1550} y={FEET - 338} width={440} height={22} rx={6} fill="#a9744f" />
    </g>
    <Espresso x={REST.coffee} y={FEET - 338} steam={steam} />
    {/* TV on the wall */}
    <g {...O}>
      <rect x={REST.tv - 150} y={120} width={300} height={180} rx={10} fill="#2d2f45" />
      <rect x={REST.tv - 136} y={134} width={272} height={152} rx={4} fill={PAL.sky} />
      <path d={`M ${REST.tv - 100} 250 L ${REST.tv - 40} 190 L ${REST.tv + 10} 230 L ${REST.tv + 90} 170`} fill="none" stroke={PAL.navy} strokeWidth={4} />
    </g>
    {children}
  </g>
);

// =================================================================== SMALL SETS (1920 × 1080)
// ---------------------------------------------------------------- 5. Ethan + Nora's kitchen at home (Ch 2 "I'm fine")
export const HOME = { counterTop: FEET - 330, toaster: 1460 } as const;
export const HomeKitchen: React.FC<Kids> = ({ children }) => (
  <g>
    <Wall c="#fde8c8" />
    <Floor c="#d9c3a5" />
    <Window x={300} y={160} w={340} h={280} sky={PAL.skyLight} />
    <g {...O}>
      <rect x={1000} y={HOME.counterTop} width={860} height={FEET - HOME.counterTop} fill="#e6a77a" />
      <rect x={990} y={HOME.counterTop - 18} width={880} height={22} rx={6} fill={PAL.paper} />
      {[1030, 1300, 1570].map((cx) => (
        <rect key={cx} x={cx} y={160} width={250} height={220} rx={10} fill="#f2c39c" />
      ))}
      {/* toaster */}
      <rect x={HOME.toaster - 70} y={HOME.counterTop - 110} width={140} height={92} rx={18} fill="#c0c6cf" />
      <path d={`M ${HOME.toaster - 40} ${HOME.counterTop - 110} L ${HOME.toaster - 40} ${HOME.counterTop - 96} M ${HOME.toaster + 20} ${HOME.counterTop - 110} L ${HOME.toaster + 20} ${HOME.counterTop - 96}`} strokeWidth={6} />
    </g>
    {children}
  </g>
);

// ---------------------------------------------------------------- 6. the childhood house at night (Ch 3)
/** A cutaway house: young Ethan's bedroom upstairs (left), the stairs, the front door downstairs (right). Dusk blue. */
export const HOUSE = { kidX: 600, upFloor: 480, door: 1500, porchLight: 1700 } as const;
export const ChildHouse: React.FC<Kids & { readonly keyTurn?: number; readonly rings?: number }> = ({ children, keyTurn = 0, rings = 0 }) => (
  <g>
    <rect x={-80} y={-80} width={2080} height={1240} fill="#2b3157" stroke="none" />
    {[[180, 90], [420, 60], [1320, 110], [1780, 70]].map(([sx, sy]) => (
      <circle key={sx} cx={sx} cy={sy} r={4} fill="#fff3b0" stroke="none" />
    ))}
    <g {...O}>
      {/* house body + roof */}
      <path d="M 120 220 L 960 40 L 1800 220 Z" fill="#7a5236" />
      <rect x={160} y={220} width={1600} height={FEET - 220} fill="#f6e3c4" />
      {/* upstairs floor (young Ethan's room) */}
      <rect x={160} y={HOUSE.upFloor} width={1100} height={20} fill="#c99a6c" />
      <rect x={160} y={220} width={1100} height={HOUSE.upFloor - 220} fill="#cfe0f2" />
      <rect x={240} y={270} width={150} height={130} rx={6} fill="#1f2238" />
      {/* stairs down to the hall */}
      {[0, 1, 2, 3, 4, 5, 6].map((k) => (
        <path key={k} d={`M 1260 ${HOUSE.upFloor + 20 + k * 58} L ${1260 + (k + 1) * 30} ${HOUSE.upFloor + 20 + k * 58}`} fill="none" />
      ))}
      {/* downstairs hall + the front door */}
      <rect x={HOUSE.door - 90} y={FEET - 360} width={180} height={360} rx={6} fill="#7a5236" />
      <circle cx={HOUSE.door - 50} cy={FEET - 180} r={9} fill={GOLD} />
      <rect x={HOUSE.door - 60} y={FEET - 200} width={22} height={34} rx={4} fill="#c0c6cf" transform={`rotate(${keyTurn * 80} ${HOUSE.door - 49} ${FEET - 183})`} />
      <Floor x={160} w={1600} c="#c99a6c" />
    </g>
    <Bulb x={HOUSE.porchLight} y={FEET - 420} />
    {/* sound rings rising from the door to the bedroom */}
    {rings > 0 &&
      [0, 1, 2].map((k) => {
        const r = 60 + ((rings * 3 + k) % 3) * 110;
        return <circle key={k} cx={HOUSE.door} cy={FEET - 200} r={r} fill="none" stroke={PAL.orange} strokeWidth={6} opacity={0.8 - (r - 60) / 400} />;
      })}
    {children}
  </g>
);

// ---------------------------------------------------------------- 7. the lab (Carson 2003 / Parma 1992 / P50 EEG / ice water)
/** One bright lab room; `mode` swaps the 2–4 props: "listen" (two volunteers' screens + headphone stands), "monkey"
 *  (lab chair + scope), "eeg" (EEG chair + two-peak trace), "ice" (EEG chair + ice bucket). */
export const LAB = { left: 620, right: 1300, monitor: 1600, chair: 900 } as const;
export const Lab: React.FC<Kids & { readonly mode: "listen" | "monkey" | "eeg" | "ice"; readonly spike?: number; readonly second?: number }> = ({ children, mode, spike = 0, second = 0.3 }) => (
  <g>
    <Wall c={mode === "monkey" ? "#e3efe0" : "#e6eefb"} />
    <Floor c="#c9ced8" />
    <Window x={130} y={150} w={260} h={260} sky={PAL.skyLight} />
    {mode === "listen" &&
      [LAB.left, LAB.right].map((dx) => (
        <g key={dx}>
          <Desk x={dx} w={420} />
          <Monitor x={dx} y={FEET - 300} w={260} h={170} screen={PAL.paper}>
            <g {...O}>
              <rect x={40} y={50} width={60} height={60} fill={PAL.sky} />
              <circle cx={190} cy={80} r={32} fill={PAL.mustard} />
            </g>
          </Monitor>
        </g>
      ))}
    {mode === "monkey" && (
      <g>
        <g {...O}>
          <rect x={LAB.chair - 160} y={FEET - 330} width={320} height={26} rx={8} fill="#9aa3ad" />
          <rect x={LAB.chair - 150} y={FEET - 304} width={20} height={304} fill="#8d949c" />
          <rect x={LAB.chair + 130} y={FEET - 304} width={20} height={304} fill="#8d949c" />
        </g>
        <Monitor x={LAB.monitor} y={FEET} w={380} h={240}>
          <Trace w={380} h={240} spikes={spike > 0 ? [0.55] : []} />
        </Monitor>
        <Desk x={LAB.monitor} w={460} top={FEET - 70} />
      </g>
    )}
    {(mode === "eeg" || mode === "ice") && (
      <g>
        <Chair x={LAB.chair} facing={1} c="#5c6672" />
        <Monitor x={LAB.monitor} y={FEET} w={420} h={250}>
          {/* two clicks, two P50 peaks; `second` sets the second peak's height (gate) */}
          <g>
            <path d={`M 20 170 L 110 170 L 140 ${170 - 110} L 170 170 L 240 170 L 270 ${170 - 110 * second} L 300 170 L 400 170`} fill="none" stroke="#7fe0b0" strokeWidth={5} />
            <Txt x={140} y={225} t="click 1" size={24} color={PAL.paper} font={HAND_FONT} />
            <Txt x={270} y={225} t="click 2" size={24} color={PAL.paper} font={HAND_FONT} />
          </g>
        </Monitor>
        <Desk x={LAB.monitor} w={480} top={FEET - 70} />
        {mode === "ice" && (
          <g {...O}>
            <path d={`M ${LAB.chair + 170} ${FEET - 240} L ${LAB.chair + 330} ${FEET - 240} L ${LAB.chair + 310} ${FEET} L ${LAB.chair + 190} ${FEET} Z`} fill="#c9d3dc" />
            <rect x={LAB.chair + 180} y={FEET - 250} width={140} height={30} fill="#d7eef0" />
            {[0, 1, 2].map((k) => (
              <rect key={k} x={LAB.chair + 196 + k * 38} y={FEET - 272 + (k % 2) * 8} width={30} height={30} rx={6} fill={PAL.paper} transform={`rotate(${k * 14 - 10} ${LAB.chair + 211 + k * 38} ${FEET - 257})`} />
            ))}
          </g>
        )}
      </g>
    )}
    {children}
  </g>
);

// ---------------------------------------------------------------- 8. the brain-scanner room (Acevedo, McCrory, Critchley, Lieberman, Waters)
export const SCAN = { bore: 760, bedTop: FEET - 250, screen: 1480 } as const;
export const ScannerRoom: React.FC<Kids & { readonly screen?: React.ReactNode }> = ({ children, screen }) => (
  <g>
    <Wall c="#e4f1f4" />
    <Floor c="#c4d3d9" />
    <g {...O}>
      {/* scanner ring + bed */}
      <rect x={SCAN.bore - 300} y={FEET - 640} width={600} height={640} rx={60} fill={PAL.paper} />
      <circle cx={SCAN.bore} cy={FEET - 340} r={190} fill="#2d2f45" />
      <circle cx={SCAN.bore} cy={FEET - 340} r={150} fill="#3d4566" />
      <rect x={SCAN.bore - 40} y={SCAN.bedTop} width={720} height={44} rx={16} fill={PAL.sky} />
      <rect x={SCAN.bore + 300} y={SCAN.bedTop + 44} width={60} height={FEET - SCAN.bedTop - 44} fill="#9aa3ad" />
    </g>
    <Monitor x={SCAN.screen} y={FEET - 360} w={420} h={260} screen={PAL.paper}>
      {screen}
    </Monitor>
    <Desk x={SCAN.screen} w={480} top={FEET - 360} />
    {children}
  </g>
);

// ---------------------------------------------------------------- 9. Ethan's bedroom at night (Ch 5–6)
export const BEDROOM = { bed: 860, clock: 1420 } as const;
export const Bedroom: React.FC<Kids & { readonly time?: string }> = ({ children, time = "10:30" }) => (
  <g>
    <Wall c="#3e4470" />
    <Floor c="#2f3456" />
    <Window x={240} y={170} w={340} h={280} sky="#1f2238" frame="#59608c">
      <circle cx={500} cy={240} r={30} fill="#fff3b0" stroke="none" />
    </Window>
    <Bed x={BEDROOM.bed} y={FEET} w={820} sheet="#6f8fd0" />
    <g {...O}>
      <rect x={BEDROOM.clock - 90} y={FEET - 200} width={180} height={200} fill="#59608c" />
      <rect x={BEDROOM.clock - 70} y={FEET - 248} width={140} height={48} rx={8} fill="#232640" />
    </g>
    <Txt x={BEDROOM.clock} y={FEET - 212} t={time} size={32} color="#ffb48a" />
    {children}
  </g>
);

// ---------------------------------------------------------------- 10. the park path (Ch 8 quiet refill; Berman's arboretum)
export const Park: React.FC<Kids & { readonly dusk?: boolean }> = ({ children, dusk = false }) => (
  <g>
    <rect x={-80} y={-80} width={2080} height={900} fill={dusk ? "#f6c7a0" : "#cfeaf4"} stroke="none" />
    <rect x={-80} y={600} width={2080} height={200} fill="#a8d5a0" stroke="none" />
    <Floor c="#8fc485" />
    <path d="M 700 1160 Q 900 900 960 780 Q 1020 900 1260 1160 Z" fill="#e9d9b4" {...O} />
    <Tree x={260} s={1.1} />
    <Tree x={1640} s={1.2} c="#5fa36f" />
    <Tree x={560} s={0.75} c="#7fbf8a" />
    {children}
  </g>
);

// ---------------------------------------------------------------- 11. the flat skit set (deadpan two-shot)
export const SkitSet: React.FC<Kids> = ({ children }) => (
  <g>
    <rect x={-80} y={-80} width={2080} height={1240} fill="#c9ccd3" stroke="none" />
    <rect x={-80} y={780} width={2080} height={380} fill="#b8bec7" stroke="none" />
    <path d="M -80 780 L 2000 780" {...O} strokeWidth={1.6} />
    {children}
  </g>
);

export const PLACES = ["Party", "HeadHQ", "Office", "Restaurant", "HomeKitchen", "ChildHouse", "LabListen", "LabMonkey", "LabEeg", "ScannerRoom", "Bedroom", "Park", "SkitSet"] as const;
