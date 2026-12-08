// Story 15 v2 (2026-12-01, Claude) — Part 1 worlds + props.
//  HOME (6000 wide): BATHROOM 0–1500 · BEDROOM 1500–3300 · KITCHEN 3300–4700 (front door 4520) · CORRIDOR 4700–6000 (elevator).
//  LAB (6400 wide): the explainer wall — habits board · comic strip · DAYS/MONTHS/YEARS timeline · stopwatch corner.
//  Cloud: a thought cloud SIZED TO ITS CONTENT (v1's fixed cloud let text spill out — user, 2026-12-01).
import React from "react";
import { HAND_FONT, TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { INK, O, PAL } from "./cast";
import { clamp01, lerp } from "./kit";
import { NEO, NeonGroup, NeonProp, rectProp } from "./neon";
import { Divider, FEET, Floor, Wall, Window } from "./places";
import { L, layered } from "./qa";
import { Glow } from "./sets";

type Kids = { readonly children?: React.ReactNode };
const BG: React.FC<Kids> = ({ children }) => <L kind="bg">{children}</L>;

/** Text width estimate (Luckiest Guy caps ≈ 0.66 em, Patrick Hand ≈ 0.48 em) — used to size every box around text. */
export const textW = (t: string, size: number, font: "title" | "hand" = "title") => t.length * size * (font === "title" ? 0.66 : 0.48);
/** Largest size ≤ want so `t` fits in maxW. */
export const fit = (t: string, maxW: number, want: number, font: "title" | "hand" = "title") => Math.min(want, maxW / (t.length * (font === "title" ? 0.66 : 0.48)));

export const T: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size?: number; readonly c?: string; readonly hand?: boolean; readonly anchor?: "start" | "middle" | "end"; readonly o?: number }> = ({
  x,
  y,
  t,
  size = 34,
  c = INK,
  hand,
  anchor = "middle",
  o = 1,
}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={hand ? HAND_FONT : TITLE_FONT} fontSize={size} fill={c} stroke="none" opacity={o}>
    {t}
  </text>
);

// ------------------------------------------------------------------ Cloud (auto-sized)
const Cloud0: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly p: number;
  readonly from?: { readonly x: number; readonly y: number };
  readonly fill?: string;
  readonly children?: React.ReactNode;
}> = ({ x, y, w, h, p, from, fill = PAL.paper, children }) => {
  if (p <= 0.01) return null;
  const rx = w / 2;
  const ry = h / 2;
  const n = Math.max(8, Math.round((Math.PI * (rx + ry)) / 92));
  const br = Math.min(70, 0.27 * Math.min(w, h));
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)}) translate(${-x} ${-y})`} opacity={clamp01(p * 1.6)}>
      {from &&
        [0.28, 0.52, 0.74].map((k, i) => (
          <circle key={k} cx={lerp(from.x, x - rx * 0.35, k)} cy={lerp(from.y, y + ry * 0.9, k)} r={7 + i * 6} fill={fill} {...O} strokeWidth={2.4} />
        ))}
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        return <circle key={i} cx={x + Math.cos(a) * (rx - br * 0.55)} cy={y + Math.sin(a) * (ry - br * 0.5)} r={br * (i % 2 ? 0.92 : 1.06)} fill={fill} {...O} strokeWidth={2.6} />;
      })}
      <ellipse cx={x} cy={y} rx={rx - br * 0.45} ry={ry - br * 0.42} fill={fill} stroke="none" />
      {children}
    </g>
  );
};
export const Cloud = layered("overlay", Cloud0);

// ------------------------------------------------------------------ NoSign (red ring + slash, like the user's reference)
const NoSign0: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly p?: number }> = ({ x, y, r, p = 1 }) => {
  if (p <= 0.01) return null;
  const k = Math.min(1.1, p);
  const sw = r * 0.2;
  const d = (r - sw / 2) * 0.72;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} opacity={clamp01(p * 1.6)}>
      <circle r={r} fill="none" stroke="#e01b1b" strokeWidth={sw} />
      <path d={`M ${d} ${-d} L ${-d} ${d}`} stroke="#e01b1b" strokeWidth={sw} strokeLinecap="butt" />
    </g>
  );
};
export const NoSign = layered("overlay", NoSign0);

// ------------------------------------------------------------------ TeethRow (front view of a smile: gums + upper/lower teeth)
const TeethRow0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly tone?: "white" | "yellow"; readonly cavity?: boolean; readonly stone?: number }> = ({
  x,
  y,
  s = 1,
  tone = "white",
  cavity = false,
  stone = 0,
}) => {
  const tooth = tone === "yellow" ? "#f1d77a" : "#ffffff";
  const xs = [-125, -75, -25, 25, 75, 125];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4 / s}>
      <path d="M -170 -70 Q 0 -110 170 -70 L 170 -40 Q 0 -78 -170 -40 Z" fill="#f08a96" />
      <path d="M -170 70 Q 0 110 170 70 L 170 40 Q 0 78 -170 40 Z" fill="#f08a96" />
      {xs.map((dx, i) => {
        const top = -64 + Math.abs(dx) * 0.12;
        return <rect key={`u${i}`} x={dx - 23} y={top} width={46} height={62 - Math.abs(dx) * 0.06} rx={10} fill={tooth} />;
      })}
      {xs.map((dx, i) => {
        const bot = 64 - Math.abs(dx) * 0.12;
        return <rect key={`l${i}`} x={dx - 22} y={4 + Math.abs(dx) * 0.04} width={44} height={bot - 4 - Math.abs(dx) * 0.04} rx={10} fill={tooth} />;
      })}
      {cavity && <ellipse cx={-25} cy={-30} rx={10} ry={13} fill="#3a2b25" />}
      {stone > 0.01 && (
        <g opacity={clamp01(stone)} fill="#b8ad97" strokeWidth={1.8 / s}>
          {xs.map((dx, i) => (
            <path key={`s${i}`} d={`M ${dx - 23} ${-12 + Math.abs(dx) * 0.04} q 12 ${-10 * stone} 23 0 q 12 ${-9 * stone} 23 0 l 0 6 l -46 0 Z`} />
          ))}
        </g>
      )}
    </g>
  );
};
export const TeethRow = layered("props", TeethRow0);

// ------------------------------------------------------------------ small props
const Mug0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly steam?: number }> = ({ x, y, s = 1, steam = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4 / s}>
    <path d="M -26 -30 L 26 -30 L 22 28 Q 0 34 -22 28 Z" fill={PAL.coral} />
    <path d="M 24 -18 Q 44 -18 42 0 Q 40 16 22 14" fill="none" strokeWidth={6 / s} stroke={INK} />
    <path d="M 24 -18 Q 44 -18 42 0 Q 40 16 22 14" fill="none" strokeWidth={3 / s} stroke={PAL.coral} />
    <ellipse cx={0} cy={-30} rx={26} ry={6} fill="#6b4226" />
    {steam > 0.01 && <path d="M -8 -44 Q -16 -58 -6 -70 M 8 -44 Q 0 -58 10 -70" fill="none" stroke="#8d97a3" strokeWidth={3.2 / s} opacity={steam} />}
  </g>
);
export const Mug = layered("props", Mug0);

const AlarmClock0: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly red?: boolean; readonly s?: number }> = ({ x, y, t, red, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4 / s}>
    <rect x={-74} y={-50} width={148} height={78} rx={16} fill={PAL.navy} />
    <rect x={-60} y={-38} width={120} height={50} rx={8} fill="#1d2433" />
    <rect x={-50} y={-60} width={40} height={12} rx={5} fill={PAL.coral} />
    <T x={0} y={2} t={t} size={36} c={red ? "#ff5a4f" : "#7cf2c3"} />
  </g>
);
export const AlarmClock = layered("props", AlarmClock0);

const ZZZ0: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p <= 0.01 ? null : (
    <g opacity={clamp01(p * 1.5)}>
      {[0, 1, 2].map((i) => (
        <T key={i} x={x + i * 34} y={y - i * 40 - p * 12} t="Z" size={34 + i * 10} c={PAL.navy} />
      ))}
    </g>
  );
export const ZZZ = layered("overlay", ZZZ0);

/** Little sparkle star (freshness / gleam). */
export const Sparkle: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly p: number; readonly c?: string }> = ({ x, y, r, p, c = "#ffffff" }) =>
  p <= 0.01 ? null : (
    <path
      transform={`translate(${x} ${y}) scale(${Math.min(1, p)}) rotate(${p * 40})`}
      d={`M 0 ${-r} Q 0 0 ${r} 0 Q 0 0 0 ${r} Q 0 0 ${-r} 0 Q 0 0 0 ${-r} Z`}
      fill={c}
      stroke={INK}
      strokeWidth={1.6}
      opacity={clamp01(p * 2) * (p > 1.6 ? clamp01(2.4 - p) : 1)}
    />
  );

/** Day chip (screen space): e.g. "THU · 11:30 PM". Width from the text. */
const DayChip0: React.FC<{ readonly t: string; readonly p: number; readonly x?: number; readonly y?: number }> = ({ t, p, x = 60, y = 52 }) => {
  if (p <= 0.01) return null;
  const size = 40;
  const w = textW(t, size) + 56;
  return (
    <g opacity={clamp01(p)} transform={`translate(${x} ${y})`}>
      <rect x={6} y={6} width={w} height={70} rx={20} fill={INK} opacity={0.16} stroke="none" />
      <rect x={0} y={0} width={w} height={70} rx={20} fill={PAL.paper} {...O} strokeWidth={3} />
      <T x={w / 2} y={50} t={t} size={size} c={PAL.navy} />
    </g>
  );
};
export const DayChip = layered("overlay", DayChip0);

// ------------------------------------------------------------------ HOME world
export const HOME_W = 6000;
export const HOME = {
  mirror: 640,
  sink: 640,
  cup: 1030,
  stand: 1830,
  bedL: 1960,
  bedR: 2760,
  owenBed: 2130,
  window: 2360,
  coffee: 3760,
  door: 4520,
  elev: 5330,
} as const;
export const MATTRESS = FEET - 181; // seatTop(1.85)
const HOME_NEON: readonly NeonProp[] = [
  rectProp("mirror", HOME.mirror - 214, 196, 428, 316, 14, NEO.cyan, 3.6),
  rectProp("clock", HOME.stand - 80, FEET - 352, 160, 90, 16, NEO.green, 3.2),
  rectProp("elev", HOME.elev - 340, 196, 680, 709, 10, NEO.pink, 3.8),
];

/** day 0 = night … 1 = bright day; bathLight 0–1 = the light bar above the mirror; lamp 0–1 = bedside lamp;
 *  elev 0 = doors shut … 1 = open; floorNo = elevator indicator; frost 0–1 = cold bathroom floor. */
export const HomeWorld: React.FC<Kids & { readonly day: number; readonly bathLight: number; readonly lamp: number; readonly elev: number; readonly floorNo: string; readonly frost?: number; readonly clock: string; readonly clockRed?: boolean; readonly front?: React.ReactNode }> = ({
  children,
  day,
  bathLight,
  lamp,
  elev,
  floorNo,
  frost = 0,
  clock,
  clockRed,
  front,
}) => {
  const sky = day > 0.5 ? "#9fd6f5" : "#3f4f8a";
  const skyMix = clamp01(day);
  const e = clamp01(elev);
  return (
    <g>
      <BG>
        {/* walls + floors */}
        <Wall x={-80} w={1580} c="#cfeae6" />
        <Wall x={1500} w={1800} c="#c9d3f0" />
        <Wall x={3300} w={1400} c="#f6dfc2" />
        <Wall x={4700} w={1380} c="#ddd5ee" />
        <Floor x={-80} w={1580} c="#dbe7ef" />
        <Floor x={1500} w={1800} c="#c99f78" />
        <Floor x={3300} w={1400} c="#d9b98e" />
        <Floor x={4700} w={1380} c="#a9a2c9" />
        {/* bathroom floor tiles */}
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M ${-60 + i * 180} 780 L ${-120 + i * 200} 1160`} stroke="#b9cbd8" strokeWidth={3} />
        ))}
        <path d="M -80 880 L 1500 880 M -80 1000 L 1500 1000" stroke="#b9cbd8" strokeWidth={3} />
        {frost > 0.01 && (
          <g opacity={frost}>
            <rect x={-80} y={781} width={1580} height={380} fill="#e8f7ff" opacity={0.55} stroke="none" />
            {[120, 380, 640, 900, 1160, 1380].map((fx, i) => (
              <path key={fx} transform={`translate(${fx} ${850 + (i % 2) * 90})`} d="M -26 0 L 26 0 M 0 -26 L 0 26 M -18 -18 L 18 18 M -18 18 L 18 -18" stroke="#8fd3ff" strokeWidth={5} strokeLinecap="round" />
            ))}
          </g>
        )}
        <Divider x={1500} c="#f3ead9" />
        <Divider x={3300} c="#f3ead9" />
        <Divider x={4700} c="#f3ead9" />
        <g {...O}>
          {/* ---------------- BATHROOM */}
          <rect x={HOME.sink - 300} y={FEET - 310} width={760} height={310} rx={10} fill="#ffffff" />
          <rect x={HOME.sink - 320} y={FEET - 334} width={800} height={30} rx={8} fill="#f4f7fa" />
          <path d={`M ${HOME.sink - 120} ${FEET - 334} Q ${HOME.sink} ${FEET - 300} ${HOME.sink + 120} ${FEET - 334} Z`} fill="#d7eef0" />
          <path d={`M ${HOME.sink + 70} ${FEET - 334} L ${HOME.sink + 70} ${FEET - 378} Q ${HOME.sink + 70} ${FEET - 398} ${HOME.sink + 30} ${FEET - 392}`} fill="none" stroke="#8d97a3" strokeWidth={12} />
          <rect x={HOME.sink - 230} y={FEET - 250} width={200} height={200} rx={8} fill="#eef3f6" />
          <rect x={HOME.sink + 30} y={FEET - 250} width={200} height={200} rx={8} fill="#eef3f6" />
          <rect x={HOME.mirror - 200} y={210} width={400} height={290} rx={12} fill="#9fb3c8" />
          <rect x={HOME.mirror - 186} y={224} width={372} height={262} rx={8} fill="#dff2fa" />
          <path d={`M ${HOME.mirror - 130} 250 L ${HOME.mirror - 60} 320 M ${HOME.mirror - 80} 250 L ${HOME.mirror + 10} 340`} stroke="#ffffff" strokeWidth={10} opacity={0.7} />
          {/* light bar above the mirror */}
          <rect x={HOME.mirror - 170} y={168} width={340} height={26} rx={12} fill={bathLight > 0.5 ? "#fff8cf" : "#cfd6de"} />
          {/* cup */}
          <rect x={HOME.cup - 34} y={FEET - 412} width={68} height={78} rx={8} fill={PAL.sky} />
          {/* ---------------- BEDROOM */}
          <rect x={HOME.stand - 90} y={FEET - 240} width={180} height={240} rx={8} fill={PAL.wood} />
          <path d={`M ${HOME.stand - 90} ${FEET - 160} L ${HOME.stand + 90} ${FEET - 160}`} />
          <circle cx={HOME.stand} cy={FEET - 120} r={7} fill={PAL.mustard} />
          {/* lamp */}
          <path d={`M ${HOME.stand + 40} ${FEET - 240} L ${HOME.stand + 40} ${FEET - 330}`} strokeWidth={5} />
          <path d={`M ${HOME.stand + 4} ${FEET - 330} L ${HOME.stand + 76} ${FEET - 330} L ${HOME.stand + 62} ${FEET - 384} L ${HOME.stand + 18} ${FEET - 384} Z`} fill={lamp > 0.5 ? "#ffe08a" : "#e9dcbf"} />
          {/* bed: headboard, frame, mattress, pillow */}
          <rect x={HOME.bedL - 30} y={FEET - 430} width={46} height={430} rx={10} fill="#8a5a3c" />
          <rect x={HOME.bedL} y={MATTRESS + 40} width={HOME.bedR - HOME.bedL} height={FEET - MATTRESS - 80} rx={12} fill="#8a5a3c" />
          <rect x={HOME.bedR - 16} y={FEET - 260} width={40} height={260} rx={10} fill="#8a5a3c" />
          <rect x={HOME.bedL} y={MATTRESS} width={HOME.bedR - HOME.bedL} height={50} rx={16} fill="#eef1fb" />
          <rect x={HOME.bedL + 20} y={MATTRESS - 64} width={150} height={70} rx={26} fill={PAL.paper} />
          <rect x={HOME.bedL + 10} y={FEET - 40} width={22} height={40} fill="#6b4a2e" />
          <rect x={HOME.bedR - 40} y={FEET - 40} width={22} height={40} fill="#6b4a2e" />
          {/* ---------------- KITCHEN */}
          <rect x={3440} y={FEET - 330} width={820} height={330} rx={8} fill="#e9eef1" />
          <rect x={3420} y={FEET - 352} width={860} height={28} rx={8} fill="#9e7a5a" />
          <rect x={3440} y={190} width={820} height={170} rx={10} fill="#bfe0d6" />
          <path d="M 3713 190 L 3713 360 M 3986 190 L 3986 360" />
          <rect x={3460} y={FEET - 300} width={260} height={270} rx={8} fill="#f6f8fa" />
          <rect x={3740} y={FEET - 300} width={250} height={270} rx={8} fill="#f6f8fa" />
          <rect x={4010} y={FEET - 300} width={230} height={270} rx={8} fill="#f6f8fa" />
          {/* coffee machine */}
          <rect x={HOME.coffee - 70} y={FEET - 520} width={140} height={168} rx={14} fill={PAL.navy} />
          <rect x={HOME.coffee - 44} y={FEET - 440} width={88} height={70} rx={6} fill="#2a2f40" />
          <circle cx={HOME.coffee + 40} cy={FEET - 494} r={9} fill="#ff6b5b" />
          {/* front door */}
          <rect x={HOME.door - 120} y={FEET - 560} width={240} height={560} rx={6} fill="#f3ead9" />
          <rect x={HOME.door - 100} y={FEET - 540} width={200} height={540} rx={4} fill="#3f8f87" />
          <circle cx={HOME.door + 70} cy={FEET - 270} r={10} fill={PAL.mustard} />
          {/* ---------------- CORRIDOR + ELEVATOR */}
          <rect x={HOME.elev - 360} y={176} width={720} height={729} rx={10} fill="#b9bfcf" />
          <rect x={HOME.elev - 320} y={216} width={640} height={689} fill="#f1e2c4" />
          <path d={`M ${HOME.elev - 320} ${FEET - 6} L ${HOME.elev + 320} ${FEET - 6}`} strokeWidth={4} />
          <rect x={HOME.elev - 290} y={300} width={22} height={300} rx={10} fill="#d9c49d" />
          <rect x={HOME.elev - 120} y={70} width={240} height={86} rx={14} fill="#1d2433" />
          <T x={HOME.elev} y={136} t={floorNo} size={56} c="#ffb14a" />
          <rect x={HOME.elev + 400} y={480} width={56} height={110} rx={10} fill="#d0d5e0" />
          <circle cx={HOME.elev + 428} cy={515} r={13} fill="#ffcf5a" />
          <circle cx={HOME.elev + 428} cy={556} r={13} fill="#ffffff" />
        </g>
        {/* night tint behind the lamps */}
        <rect x={-80} y={-80} width={HOME_W + 160} height={1240} fill="#1d2552" opacity={0.2 * (1 - skyMix)} stroke="none" />
        {/* bedroom window (sky) — drawn after the tint so the night sky stays deep blue */}
        <Window x={HOME.window - 150} y={170} w={300} h={300} sky={sky}>
          {day > 0.5 ? (
            <g opacity={clamp01((day - 0.5) * 2)}>
              <circle cx={HOME.window + 80} cy={240} r={36} fill="#ffd75e" stroke={INK} strokeWidth={2} />
              <ellipse cx={HOME.window - 60} cy={380} rx={70} ry={26} fill="#ffffff" stroke="none" />
            </g>
          ) : (
            <g opacity={clamp01((0.5 - day) * 2)}>
              <circle cx={HOME.window + 70} cy={250} r={30} fill="#f8eab0" stroke="none" />
              <circle cx={HOME.window + 84} cy={242} r={26} fill={sky} stroke="none" />
              <circle cx={HOME.window - 80} cy={230} r={4} fill="#fff" stroke="none" />
              <circle cx={HOME.window - 30} cy={330} r={3} fill="#fff" stroke="none" />
            </g>
          )}
        </Window>
        {lamp > 0.01 && <Glow x={HOME.stand + 40} y={FEET - 360} r={260} o={0.55 * lamp} c="#ffe9a8" />}
        {bathLight > 0.01 && <Glow x={HOME.mirror} y={182} r={520} o={0.75 * bathLight} c="#ffffff" />}
        <NeonGroup props={HOME_NEON} />
        <AlarmClock x={HOME.stand} y={FEET - 286} t={clock} red={clockRed} s={1} />
      </BG>
      {children}
      {/* elevator doors in front of whoever is inside */}
      <L kind="bg">
        <g {...O}>
          <rect x={HOME.elev - 320} y={216} width={320 * (1 - e)} height={689} fill="#c9ced9" />
          <rect x={HOME.elev + 320 * e} y={216} width={320 * (1 - e)} height={689} fill="#c9ced9" />
          <rect x={HOME.elev - 360} y={176} width={40} height={729} fill="#b9bfcf" />
          <rect x={HOME.elev + 320} y={176} width={40} height={729} fill="#b9bfcf" />
        </g>
      </L>
      {front}
    </g>
  );
};

// ------------------------------------------------------------------ LAB world (explainer wall)
export const LAB_W = 9500;
export const LAB = { board: 1000, owen: 1820, comic: 2850, hostMid: 3560, days: 4300, months: 5450, years: 6700, faces: 7950, hostEnd: 8550, watch: 8900 } as const;
const LAB_NEON: readonly NeonProp[] = [
  rectProp("board", LAB.board - 600, 120, 1200, 700, 22, NEO.cyan, 4),
  rectProp("comic", LAB.comic - 660, 200, 1320, 420, 18, NEO.orange, 3.6),
];
export const LabWall: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={LAB_W + 160} c="#f9e9c8" />
      <Floor x={-80} w={LAB_W + 160} c="#e3c497" />
      <g {...O}>
        <rect x={LAB.board - 600} y={120} width={1200} height={700} rx={22} fill="#ffffff" />
        <rect x={LAB.comic - 660} y={200} width={1320} height={420} rx={18} fill="#fff6e3" />
        <rect x={LAB.days - 400} y={150} width={LAB.years + 500 - (LAB.days - 400)} height={640} rx={22} fill="#eaf4fb" />
        <rect x={LAB.faces - 420} y={200} width={840} height={540} rx={22} fill="#f3e9fb" />
      </g>
      <NeonGroup props={LAB_NEON} />
    </BG>
    {children}
  </g>
);

/** A labelled icon tile (habit board). */
export const Tile: React.FC<{ readonly x: number; readonly y: number; readonly label: string; readonly p: number; readonly children: React.ReactNode }> = ({ x, y, label, p, children }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={clamp01(p * 1.6)}>
      <rect x={-92} y={-92} width={184} height={184} rx={22} fill={PAL.paper} {...O} strokeWidth={2.6} />
      {children}
      <T x={0} y={136} t={label} size={fit(label, 200, 30)} c={PAL.navy} />
    </g>
  );
