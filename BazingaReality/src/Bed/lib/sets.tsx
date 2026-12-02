// Story 16 (Bed) — Part 1 worlds (Claude, 2026-12-02). Bright, calm sets (2–4 hero props each), neon on hero props.
//  BEDROOM (4400 wide): door + light switch · wall frame (gateway to the history hall) · the big BED "island" · nightstand
//    + alarm clock · window with an amber streetlamp · thin floor mat beside the bed.
//  HISTORY hall (1920): the real Louis XIV bed photo framed on the left, a wealthy sleeper on a mound of cushions vs a
//    commoner on a straw mat on the right.
//  OUTCOMES (1920): two framed panels inside a thought cloud (crippled by morning · warrior sleep by day three).
//  EXPLAINER wall (6400 wide): stage track · BRAIN station · BODY station · TRAP station · COMMENT corner.
import React from "react";
import { HAND_FONT } from "../../ExtremeWealth/lib/theme";
import { INK, O, PAL } from "./cast";
import { Glow, T, fit, textW } from "./common";
import { clamp01, lerp } from "./kit";
import { NEO, NeonGroup, NeonProp, circleProp, rectProp } from "./neon";
import { FEET, Floor, Wall, Window } from "./places";
import { L } from "./qa";

type Kids = { readonly children?: React.ReactNode };
const BG: React.FC<Kids> = ({ children }) => <L kind="bg">{children}</L>;

// ================================================================== BEDROOM
export const ROOM_W = 4400;
export const ROOM = {
  door: 330,
  switchX: 560,
  frame: 980,
  bedL: 1380,
  bedR: 2480,
  stand: 2700,
  window: 3180,
  matL: 2850,
  matR: 3650,
} as const;
/** Bed geometry: frame top, mattress layers, pillow top. The bed is waist-high ("three feet"). */
export const BED = { frameTop: FEET - 150, foamTop: FEET - 270, quiltTop: FEET - 300, top: FEET - 312 } as const;
/** The floor mat surface (Theo lies on it). */
export const MAT_Y = FEET + 46;
/** Wall frame: a drawn little canopy bed, the dive gateway into the history hall. */
export const FRAME = { x: ROOM.frame, y: 380, w: 230, h: 300 } as const;

const ROOM_NEON: readonly NeonProp[] = [
  rectProp("bed", ROOM.bedL, BED.quiltTop, ROOM.bedR - ROOM.bedL, BED.frameTop - BED.quiltTop + 6, 22, NEO.purple, 3.8),
  rectProp("window", ROOM.window - 172, 168, 344, 344, 10, NEO.orange, 3.4),
  rectProp("frame", FRAME.x - FRAME.w / 2 - 16, FRAME.y - FRAME.h / 2 - 16, FRAME.w + 32, FRAME.h + 32, 8, NEO.gold, 3.2),
];

/** Stacked pillows at the headboard (n = how many are showing, may be fractional while popping). */
const Pillows: React.FC<{ readonly n: number }> = ({ n }) => (
  <g {...O} strokeWidth={2.6}>
    {[0, 1, 2].map((i) => {
      const k = clamp01(n - i);
      if (k <= 0.01) return null;
      const y = BED.top - 46 - i * 54;
      return (
        <g key={i} opacity={k} transform={`translate(${ROOM.bedL + 260} ${y + (1 - k) * -40})`}>
          <rect x={-120} y={-34} width={240} height={68} rx={30} fill={i === 1 ? "#f6e7ff" : PAL.paper} />
          <path d="M -80 -10 Q -60 0 -80 10 M 80 -10 Q 60 0 80 10" fill="none" stroke="#c9b8e0" strokeWidth={2} />
        </g>
      );
    })}
  </g>
);

export type RoomState = {
  /** 0 = lights on (warm evening) … 1 = lights off (blue night). */
  readonly dark: number;
  /** Foam layer stripes visible 0–1, quilt diamonds 0–1, pillows 0–3. */
  readonly layers: number;
  readonly quilt: number;
  readonly pillows: number;
  /** Island ripples around the bed 0–1. */
  readonly island: number;
  /** Floor mat: 0 = rolled up by the wall … 1 = unrolled on the floor. */
  readonly mat: number;
  readonly clock: string;
};

export const BedroomWorld: React.FC<Kids & { readonly s: RoomState; readonly now: number; readonly frameArt?: React.ReactNode; readonly front?: React.ReactNode }> = ({ s, now, children, frameArt, front }) => {
  const matW = lerp(90, ROOM.matR - ROOM.matL, clamp01(s.mat));
  return (
    <g>
      <BG>
        <Wall x={-80} w={ROOM_W + 160} c="#cdd8f6" />
        <Floor x={-80} w={ROOM_W + 160} c="#d8b48a" />
        {/* floorboards */}
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d={`M ${-80 + i * 200} 780 L ${-160 + i * 215} 1160`} stroke="#c49d72" strokeWidth={3} />
        ))}
        <rect x={-80} y={738} width={ROOM_W + 160} height={42} fill="#f3ead9" {...O} />
        <g {...O}>
          {/* door + light switch */}
          <rect x={ROOM.door - 130} y={FEET - 590} width={260} height={590} rx={6} fill="#f3ead9" />
          <rect x={ROOM.door - 108} y={FEET - 570} width={216} height={570} rx={4} fill="#8fb8de" />
          <rect x={ROOM.door - 80} y={FEET - 520} width={160} height={200} rx={6} fill="#a6c7e6" />
          <rect x={ROOM.door - 80} y={FEET - 280} width={160} height={200} rx={6} fill="#a6c7e6" />
          <circle cx={ROOM.door + 78} cy={FEET - 290} r={11} fill={PAL.mustard} />
          <rect x={ROOM.switchX - 26} y={430} width={52} height={80} rx={8} fill={PAL.paper} />
          <rect x={ROOM.switchX - 9} y={s.dark > 0.5 ? 470 : 444} width={18} height={26} rx={4} fill="#c9ced9" />
          {/* wall frame (gateway) */}
          <rect x={FRAME.x - FRAME.w / 2 - 14} y={FRAME.y - FRAME.h / 2 - 14} width={FRAME.w + 28} height={FRAME.h + 28} rx={6} fill="#c9973a" />
          <rect x={FRAME.x - FRAME.w / 2} y={FRAME.y - FRAME.h / 2} width={FRAME.w} height={FRAME.h} fill="#fff1d6" />
        </g>
        {frameArt ?? <CanopyIcon x={FRAME.x} y={FRAME.y + 40} s={0.9} />}
        <g {...O}>
          {/* nightstand + lamp */}
          <rect x={ROOM.stand - 100} y={FEET - 250} width={200} height={250} rx={8} fill={PAL.wood} />
          <path d={`M ${ROOM.stand - 100} ${FEET - 170} L ${ROOM.stand + 100} ${FEET - 170}`} />
          <circle cx={ROOM.stand} cy={FEET - 128} r={7} fill={PAL.mustard} />
          <path d={`M ${ROOM.stand + 55} ${FEET - 250} L ${ROOM.stand + 55} ${FEET - 350}`} strokeWidth={5} />
          <path d={`M ${ROOM.stand + 15} ${FEET - 350} L ${ROOM.stand + 95} ${FEET - 350} L ${ROOM.stand + 80} ${FEET - 410} L ${ROOM.stand + 30} ${FEET - 410} Z`} fill={s.dark > 0.5 ? "#e9dcbf" : "#ffe08a"} />
        </g>
        {/* window + streetlamp outside */}
        <Window x={ROOM.window - 160} y={180} w={320} h={320} sky={s.dark > 0.5 ? "#2f3f7a" : "#5d6fb3"}>
          <g>
            <circle cx={ROOM.window + 90} cy={250} r={24} fill="#f8eab0" stroke="none" />
            <path d={`M ${ROOM.window - 70} 500 L ${ROOM.window - 70} 300`} stroke="#2a2f40" strokeWidth={10} />
            <path d={`M ${ROOM.window - 70} 300 Q ${ROOM.window - 70} 270 ${ROOM.window - 30} 272`} stroke="#2a2f40" strokeWidth={8} fill="none" />
            <ellipse cx={ROOM.window - 24} cy={282} rx={22} ry={12} fill="#ffb347" stroke={INK} strokeWidth={2} />
          </g>
        </Window>
        <Glow x={ROOM.window - 24} y={290} r={220} o={0.55} c="#ffb347" />
        {/* the BED island */}
        <g {...O} strokeWidth={2.6}>
          <rect x={ROOM.bedL - 44} y={FEET - 520} width={60} height={520} rx={14} fill="#7a5236" />
          <rect x={ROOM.bedR - 10} y={FEET - 300} width={48} height={300} rx={12} fill="#7a5236" />
          <rect x={ROOM.bedL} y={BED.frameTop} width={ROOM.bedR - ROOM.bedL} height={110} rx={12} fill="#9a6b45" />
          <rect x={ROOM.bedL + 14} y={FEET - 40} width={26} height={40} fill="#5b3c25" />
          <rect x={ROOM.bedR - 44} y={FEET - 40} width={26} height={40} fill="#5b3c25" />
          {/* mattress block */}
          <rect x={ROOM.bedL} y={BED.quiltTop} width={ROOM.bedR - ROOM.bedL} height={BED.frameTop - BED.quiltTop + 6} rx={22} fill="#eef1fb" />
        </g>
        {s.layers > 0.01 && (
          <g opacity={s.layers} stroke="none">
            <rect x={ROOM.bedL + 10} y={BED.foamTop + 22} width={(ROOM.bedR - ROOM.bedL - 20) * clamp01(s.layers * 1.2)} height={36} rx={6} fill="#ffd8a8" />
            <rect x={ROOM.bedL + 10} y={BED.foamTop + 66} width={(ROOM.bedR - ROOM.bedL - 20) * clamp01(s.layers * 1.2 - 0.1)} height={36} rx={6} fill="#b9e3f5" />
            <rect x={ROOM.bedL + 10} y={BED.foamTop + 110} width={(ROOM.bedR - ROOM.bedL - 20) * clamp01(s.layers * 1.2 - 0.2)} height={14} rx={6} fill="#d9cbe6" />
          </g>
        )}
        {s.quilt > 0.01 && (
          <g opacity={s.quilt} stroke="#b8a9d6" strokeWidth={2.4} fill="none">
            <rect x={ROOM.bedL + 4} y={BED.top} width={ROOM.bedR - ROOM.bedL - 8} height={44} rx={20} fill="#f7f0ff" stroke={INK} />
            {Array.from({ length: 16 }, (_, i) => (
              <path key={i} d={`M ${ROOM.bedL + 40 + i * 66} ${BED.top + 6} l 22 16 l -22 16 l -22 -16 Z`} />
            ))}
          </g>
        )}
        <Pillows n={s.pillows} />
        {s.island > 0.01 && (
          <g opacity={s.island} fill="none" stroke="#5aa9e6" strokeWidth={5} strokeLinecap="round">
            {[0, 1, 2].map((i) => {
              const k = (now * 0.5 + i / 3) % 1;
              return <ellipse key={i} cx={(ROOM.bedL + ROOM.bedR) / 2} cy={FEET + 6} rx={640 + k * 260} ry={40 + k * 30} opacity={1 - k} />;
            })}
          </g>
        )}
        {/* floor mat (rolled → unrolled) */}
        <g {...O} strokeWidth={2.6}>
          <rect x={ROOM.matL} y={MAT_Y - 10} width={matW} height={26} rx={10} fill="#7fc8b6" />
          {s.mat < 0.98 && <ellipse cx={ROOM.matL + matW} cy={MAT_Y - 24} rx={34} ry={40} fill="#9ad8c8" />}
          {s.mat < 0.98 && <ellipse cx={ROOM.matL + matW} cy={MAT_Y - 24} rx={14} ry={16} fill="#7fc8b6" />}
        </g>
        <NeonGroup props={ROOM_NEON} />
        {/* night tint */}
        <rect x={-80} y={-80} width={ROOM_W + 160} height={1240} fill="#1d2a66" opacity={0.22 * clamp01(s.dark)} stroke="none" />
        <AlarmClock x={ROOM.stand - 30} y={FEET - 296} t={s.clock} />
      </BG>
      {children}
      {front}
    </g>
  );
};

const AlarmClock: React.FC<{ readonly x: number; readonly y: number; readonly t: string }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`} {...O} strokeWidth={2.4}>
    <rect x={-62} y={-42} width={124} height={66} rx={14} fill={PAL.navy} />
    <rect x={-50} y={-32} width={100} height={44} rx={8} fill="#1d2433" />
    <T x={0} y={2} t={t} size={30} c="#7cf2c3" />
  </g>
);

/** A drawn royal canopy bed (wall-frame art + history hall). */
export const CanopyIcon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4 / s}>
    <rect x={-90} y={-170} width={180} height={34} rx={4} fill="#c0392b" />
    <path d="M -90 -136 L -90 30 M 90 -136 L 90 30" stroke="#c9973a" strokeWidth={8 / s} />
    <path d="M -90 -136 Q -70 -40 -86 30 L -60 30 Q -50 -60 -60 -136 Z" fill="#e05a4e" />
    <path d="M 90 -136 Q 70 -40 86 30 L 60 30 Q 50 -60 60 -136 Z" fill="#e05a4e" />
    <rect x={-80} y={-10} width={160} height={40} rx={10} fill={PAL.mustard} />
    <rect x={-80} y={-34} width={160} height={30} rx={12} fill="#fff1d6" />
    <path d="M -30 -186 L -20 -200 L -10 -186 L 0 -204 L 10 -186 L 20 -200 L 30 -186 Z" fill="#ffd23f" />
  </g>
);

// ================================================================== HISTORY hall (inside the wall frame)
export const HistoryWorld: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={2080} c="#f6e3c6" y={800} />
      <Floor x={-80} w={2080} y={800} c="#c98f62" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M ${-60 + i * 180} 800 L ${-120 + i * 200} 1160`} stroke="#b37a50" strokeWidth={3} />
      ))}
      {/* tall arched window + rope barrier: a palace room */}
      <g {...O}>
        <path d="M 1620 700 L 1620 260 Q 1720 160 1820 260 L 1820 700 Z" fill="#cfe6f7" />
        <path d="M 1720 190 L 1720 700 M 1620 450 L 1820 450" stroke={PAL.paper} strokeWidth={8} />
      </g>
    </BG>
    {children}
  </g>
);

// ================================================================== OUTCOMES (inside Theo's thought cloud)
export const OutcomesWorld: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <rect x={-80} y={-80} width={2080} height={1240} fill="#e9f3ff" stroke="none" />
      {Array.from({ length: 14 }, (_, i) => (
        <circle key={i} cx={(i * 263) % 1920} cy={80 + ((i * 397) % 920)} r={30 + (i % 3) * 18} fill="#ffffff" opacity={0.7} stroke="none" />
      ))}
      <g {...O} strokeWidth={3}>
        <rect x={130} y={150} width={780} height={700} rx={26} fill="#fff4ec" />
        <rect x={1010} y={150} width={780} height={700} rx={26} fill="#fff8de" />
      </g>
    </BG>
    {children}
  </g>
);

// ================================================================== EXPLAINER wall
export const WALL_W = 8400;
export const WALL = { screen: 430, host: 760, track: 1600, brain: 3100, body: 4600, trap: 6000, comment: 7500 } as const;
/** The wall TV (16:9) that the OUTCOMES cloud pulls back into. */
export const SCREEN = { x: WALL.screen - 250, y: 200, w: 500, h: 281 } as const;
/** Small "MONTH 1+" calendar on the body station: the dive gateway to the trap station. */
export const CAL = { x: WALL.body + 400, y: 200, w: 130, h: 120 } as const;
/** The stage track's three markers (world x), y = TRACK_Y. */
export const TRACK_Y = 300;
export const MARKS = [
  { x: WALL.track - 480, t: "HOUR 1" },
  { x: WALL.track, t: "WEEK 1" },
  { x: WALL.track + 480, t: "MONTH 1+" },
] as const;
const WALL_NEON: readonly NeonProp[] = [
  rectProp("tv", SCREEN.x - 18, SCREEN.y - 18, SCREEN.w + 36, SCREEN.h + 36, 16, NEO.cyan, 3.4),
  rectProp("track", WALL.track - 700, 150, 1400, 300, 24, NEO.blue, 3.6),
  circleProp("brain", WALL.brain, 500, 300, NEO.purple, 3.6),
  rectProp("body", WALL.body - 560, 170, 1120, 600, 24, NEO.orange, 3.6),
  rectProp("trap", WALL.trap - 560, 170, 1120, 600, 24, NEO.pink, 3.6),
];

export const ExplainerWorld: React.FC<Kids> = ({ children }) => (
  <g>
    <BG>
      <Wall x={-80} w={WALL_W + 160} c="#fbeccd" />
      <Floor x={-80} w={WALL_W + 160} c="#e6c899" />
      <g {...O} strokeWidth={2.8}>
        <rect x={WALL.track - 700} y={150} width={1400} height={300} rx={24} fill="#ffffff" />
        <circle cx={WALL.brain} cy={500} r={300} fill="#f3ecff" />
        <rect x={WALL.body - 560} y={170} width={1120} height={600} rx={24} fill="#eef7ee" />
        <rect x={WALL.trap - 560} y={170} width={1120} height={600} rx={24} fill="#fdeef3" />
        <rect x={WALL.comment - 620} y={150} width={1240} height={620} rx={24} fill="#eaf3fb" />
        {/* wall TV */}
        <rect x={SCREEN.x - 18} y={SCREEN.y - 18} width={SCREEN.w + 36} height={SCREEN.h + 36} rx={16} fill="#2a2f40" />
        <path d={`M ${WALL.screen} ${SCREEN.y + SCREEN.h + 18} L ${WALL.screen} ${SCREEN.y + SCREEN.h + 60} M ${WALL.screen - 70} ${SCREEN.y + SCREEN.h + 60} L ${WALL.screen + 70} ${SCREEN.y + SCREEN.h + 60}`} strokeWidth={8} />
        {/* MONTH 1+ calendar (gateway) */}
        <rect x={CAL.x} y={CAL.y} width={CAL.w} height={CAL.h} rx={10} fill={PAL.paper} />
        <rect x={CAL.x} y={CAL.y} width={CAL.w} height={34} rx={10} fill={PAL.coral} />
        <path d={`M ${CAL.x + 30} ${CAL.y - 12} L ${CAL.x + 30} ${CAL.y + 12} M ${CAL.x + CAL.w - 30} ${CAL.y - 12} L ${CAL.x + CAL.w - 30} ${CAL.y + 12}`} strokeWidth={6} />
      </g>
      <T x={CAL.x + CAL.w / 2} y={CAL.y + 92} t="M1+" size={44} c={PAL.navy} />
      <NeonGroup props={WALL_NEON} />
    </BG>
    {children}
  </g>
);

// ------------------------------------------------------------------ explainer props
/** Top view of a brain: left hemisphere on the left. `watch` 0–1 lights the left half (awake, eye open);
 *  the right half sleeps (blue, Zs). */
export const SplitBrain: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly watch: number; readonly now: number }> = ({ x, y, s = 1, watch, now }) => {
  const lit = clamp01(watch);
  const left = lit > 0.01 ? `rgb(${Math.round(lerp(240, 255, lit))},${Math.round(lerp(176, 214, lit))},${Math.round(lerp(196, 92, lit))})` : "#f0b0c4";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={3 / s}>
      <path d="M -6 -170 Q -120 -190 -190 -110 Q -240 -30 -200 70 Q -150 170 -6 160 Z" fill={left} />
      <path d="M 6 -170 Q 120 -190 190 -110 Q 240 -30 200 70 Q 150 170 6 160 Z" fill={lit > 0.01 ? "#a9b8f0" : "#f0b0c4"} />
      <g fill="none" strokeWidth={3 / s} stroke="#8a4a63" opacity={0.7}>
        <path d="M -150 -90 Q -110 -60 -150 -30 Q -110 0 -150 40 M -70 -130 Q -40 -80 -80 -40 Q -40 10 -80 60 Q -50 100 -90 130" />
        <path d="M 150 -90 Q 110 -60 150 -30 Q 110 0 150 40 M 70 -130 Q 40 -80 80 -40 Q 40 10 80 60 Q 50 100 90 130" />
      </g>
      {lit > 0.01 && (
        <g opacity={lit}>
          <ellipse cx={-100} cy={0} rx={46} ry={28} fill="#ffffff" />
          <circle cx={-100 + 10 * Math.sin(now * 2)} cy={0} r={15} fill={INK} stroke="none" />
          {[0, 1, 2].map((i) => {
            const a = -2.2 + i * 0.6;
            return <path key={i} d={`M ${-100 + Math.cos(a) * 70} ${Math.sin(a) * 52} L ${-100 + Math.cos(a) * 92} ${Math.sin(a) * 70}`} stroke="#e07a1f" strokeWidth={5 / s} />;
          })}
          {[0, 1, 2].map((i) => (
            <T key={`z${i}`} x={110 + i * 30} y={-30 - i * 36 - ((now * 20) % 20)} t="Z" size={34 + i * 8} c="#3d58c9" />
          ))}
        </g>
      )}
    </g>
  );
};

/** Hip cross-section sandwich: bone over muscle/fascia/fat/skin pressed on the floor; nerves (yellow) light with `nerves`,
 *  capillaries (red dots) squeeze with `press`. */
export const HipSandwich: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly nerves: number; readonly press: number; readonly fascia: number; readonly now: number }> = ({ x, y, s = 1, nerves, press, fascia, now }) => {
  const sq = 1 - 0.55 * clamp01(press);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.6 / s}>
      <rect x={-420} y={140} width={840} height={60} rx={8} fill="#c49d72" />
      <rect x={-400} y={90} width={800} height={50} rx={18} fill="#ffd9c0" />
      <rect x={-400} y={44} width={800} height={46} rx={14} fill="#ffe69a" />
      <rect x={-400} y={26} width={800} height={18} rx={8} fill={fascia > 0.01 ? `rgba(255,255,255,${0.6 + 0.4 * fascia})` : "#f4f4f4"} />
      <rect x={-400} y={-80} width={800} height={106} rx={20} fill="#e98b8b" />
      <ellipse cx={0} cy={-110} rx={220} ry={80} fill="#fffaf0" />
      <ellipse cx={0} cy={-110} rx={120} ry={40} fill="#f2e6cf" stroke="none" />
      <T x={0} y={-98} t="HIP BONE" size={36} c={PAL.navy} />
      <T x={0} y={184} t="FLOOR" size={34} c="#5b3c25" />
      {[-300, -180, -60, 60, 180, 300].map((cx, i) => (
        <ellipse key={i} cx={cx} cy={-26 + (i % 2) * 22} rx={16} ry={16 * (Math.abs(cx) < 200 ? sq : 1)} fill="#d8342c" />
      ))}
      {nerves > 0.01 && (
        <g opacity={clamp01(nerves)} fill="none" strokeWidth={5 / s}>
          {[-260, 20, 260].map((nx, i) => (
            <path key={i} d={`M ${nx} 70 l 20 -20 l -20 -20 l 20 -20 l -20 -20 l 20 -20`} stroke={Math.sin(now * 10 + i) > 0 ? "#ffd23f" : "#f2a900"} />
          ))}
        </g>
      )}
    </g>
  );
};

/** Luxury bed with a crown: the comfort trap. */
export const LuxuryBed: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.6 / s}>
    <rect x={-260} y={-170} width={36} height={190} rx={10} fill="#7a5236" />
    <rect x={-240} y={-60} width={480} height={80} rx={14} fill="#9a6b45" />
    <rect x={-240} y={-140} width={480} height={86} rx={30} fill="#f7f0ff" />
    <rect x={-210} y={-182} width={140} height={52} rx={22} fill={PAL.paper} />
    <rect x={-200} y={-222} width={130} height={46} rx={20} fill="#f6e7ff" />
    <path d="M -60 -230 L -40 -262 L -20 -236 L 0 -270 L 20 -236 L 40 -262 L 60 -230 Z" fill="#ffd23f" />
  </g>
);

/** Little icon card (comment corner). */
export const IconCard: React.FC<{ readonly x: number; readonly y: number; readonly label: string; readonly p: number; readonly children: React.ReactNode; readonly w?: number }> = ({ x, y, label, p, children, w = 300 }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)}>
      <rect x={-w / 2} y={-120} width={w} height={240} rx={22} fill={PAL.paper} {...O} strokeWidth={2.6} />
      {children}
      <T x={0} y={170} t={label} size={fit(label, w + 20, 34)} c={PAL.navy} />
    </g>
  );

/** A hand-written caption line (Patrick Hand). */
export const Hand: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size?: number; readonly c?: string; readonly o?: number }> = ({ x, y, t, size = 40, c = PAL.navy, o = 1 }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={HAND_FONT} fontSize={size} fill={c} stroke="none" opacity={o}>
    {t}
  </text>
);

export { textW };
