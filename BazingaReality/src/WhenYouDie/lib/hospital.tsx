// Hospital set for "When You Die": ER room, bed, heart monitor, patient and medics
import React from "react";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { HandText, Sparkle } from "../../ExtremeWealth/lib/draw";
import { Figure, FigureProps } from "../../ExtremeWealth/lib/Figure";
import { BLUE, FLOOR_Y, H, RED, TITLE_FONT, W, WHITE } from "../../ExtremeWealth/lib/theme";

type Pos = { readonly x: number; readonly y?: number; readonly s?: number };
const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

// Cold teal night ER. `alarm` (0–1) pulses the room red.
export const HospitalRoom: React.FC<{ readonly now: number; readonly alarm?: number }> = ({ now, alarm = 0 }) => (
  <g>
    <Gradient id="er-wall" top="#8fd6cf" bottom="#62b6b0" />
    <rect x={-80} y={560} width={W + 160} height={24} fill="#4f9f9a" stroke="none" />
    {/* Night window */}
    <rect x={130} y={150} width={380} height={300} rx={10} fill="#1d2a5a" strokeWidth={7} />
    <circle cx={420} cy={225} r={38} fill="#fff4c9" stroke="none" />
    <circle cx={438} cy={214} r={34} fill="#1d2a5a" stroke="none" />
    {[
      [190, 210],
      [270, 320],
      [350, 190],
      [460, 380],
      [220, 400],
    ].map(([sx, sy], i) => (
      <Sparkle key={i} x={sx} y={sy} size={10} now={now} phase={i * 2} />
    ))}
    <path d="M 320 150 L 320 450 M 130 300 L 510 300" strokeWidth={6} />
    {/* Ceiling lamp */}
    <path d={`M ${W / 2} -80 L ${W / 2} 40`} strokeWidth={6} />
    <path d={`M ${W / 2 - 150} 70 Q ${W / 2} -10 ${W / 2 + 150} 70 Z`} fill="#dfe9ea" />
    <ellipse cx={W / 2} cy={72} rx={120} ry={12} fill="#fffbe0" stroke="none" />
    {/* Privacy curtain */}
    <path d="M 1560 60 L 1990 60" strokeWidth={8} />
    <path d={`M 1600 66 Q 1640 ${400 + Math.sin(now) * 6} 1610 ${FLOOR_Y - 60} L 1990 ${FLOOR_Y - 60} L 1990 66 Z`} fill="#b7e4a8" strokeWidth={6} />
    {[1680, 1780, 1880].map((cx) => (
      <path key={cx} d={`M ${cx} 70 Q ${cx + 18} 460 ${cx - 6} ${FLOOR_Y - 64}`} stroke="#8cc97a" strokeWidth={6} />
    ))}
    <Floor color="#d6e6e3" stripe="#b9d3cf" />
    {alarm > 0 && (
      <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={RED} stroke="none" opacity={alarm * (0.1 + 0.1 * Math.max(0, Math.sin(now * 9)))} />
    )}
  </g>
);

// Side view of a hospital bed; the mattress top sits at y - 210*s. Head end on the right.
export const BED_TOP = 210;
export const HospitalBed: React.FC<Pos & { readonly children?: React.ReactNode }> = ({ x, y = FLOOR_Y, s = 1, children }) => (
  <g transform={at(x, y, s)}>
    {[-250, 250].map((lx) => (
      <g key={lx}>
        <path d={`M ${lx} -150 L ${lx} -40`} strokeWidth={10} />
        <circle cx={lx} cy={-24} r={22} fill="#5b6472" />
      </g>
    ))}
    <rect x={-320} y={-170} width={640} height={30} rx={8} fill="#9aa7b4" />
    <rect x={300} y={-360} width={30} height={220} rx={10} fill="#9aa7b4" />
    <rect x={-330} y={-250} width={24} height={110} rx={8} fill="#9aa7b4" />
    <rect x={-306} y={-BED_TOP} width={600} height={62} rx={20} fill={WHITE} />
    <ellipse cx={200} cy={-BED_TOP - 14} rx={80} ry={28} fill="#eef6ff" />
    {children}
  </g>
);

// A figure lying on its back on a bed of scale 1 (use inside HospitalBed); head on the right
export const Lying: React.FC<{ readonly x?: number; readonly s?: number; readonly children: React.ReactNode }> = ({ x = -140, s = 1, children }) => (
  <g transform={`translate(${x} ${-BED_TOP - 48 * s}) rotate(90)`}>{children}</g>
);

// Everyman on his back (eyes shut), his blue cap hung on the bedpost. `jolt` bounces him off the mattress.
export const Patient: React.FC<{ readonly s?: number; readonly jolt?: number; readonly blanket?: boolean; readonly cap?: boolean } & Partial<FigureProps>> = ({
  s = 1.05,
  jolt = 0,
  blanket = true,
  cap = true,
  expression = "asleep",
  ...p
}) => (
  <g transform={`translate(0 ${-jolt * 40})`}>
    <Lying s={s}>
      <Figure x={0} y={0} scale={s} shirt={BLUE} facing={-1} expression={expression} leftArm={4} rightArm={4} {...p} />
    </Lying>
    {cap && (
      <g transform="translate(315 -372) rotate(-12)">
        <path d="M -40 10 Q -40 -36 0 -38 Q 40 -36 40 10 Z" fill={BLUE} strokeWidth={5} />
        <path d="M 20 6 L 74 8 Q 76 16 68 18 L 20 14 Z" fill={BLUE} strokeWidth={5} />
      </g>
    )}
    {blanket && <path d="M -190 -206 L -190 -306 Q -80 -338 34 -314 L 44 -206 Z" fill="#8fb8ff" strokeWidth={6} />}
  </g>
);

// Heart monitor on a stand. The trace scrolls; it runs flat from `flatAt`, and `rate` speeds it up.
const beat = (t: number, period: number) => {
  const p = (((t % period) + period) % period) / period;
  if (p < 0.28) return 0;
  if (p < 0.32) return -18;
  if (p < 0.35) return 70;
  if (p < 0.39) return -30;
  if (p < 0.42) return 0;
  if (p < 0.55) return Math.sin(((p - 0.42) / 0.13) * Math.PI) * 14;
  return 0;
};
export const HeartMonitor: React.FC<Pos & {
  readonly now: number;
  readonly flatAt?: number;
  readonly rate?: number;
  readonly bpm?: string;
  readonly label?: string;
  // Optional brief spikes (absolute times) drawn on an otherwise flat trace — e.g. gamma bursts
  readonly spikes?: readonly number[];
}> = ({ x, y = FLOOR_Y, s = 1, now, flatAt = Infinity, rate = 1, bpm, label = "HEART", spikes = [] }) => {
  const flat = now >= flatAt;
  const pts = new Array(80).fill(true).map((_, i) => {
    const u = i / 79;
    const t = now - 2.4 * (1 - u);
    const spike = spikes.some((sp) => Math.abs(t - sp) < 0.12) ? Math.sin(t * 90) * 60 : 0;
    const v = (t >= flatAt ? 0 : beat(t * rate, 0.9) * 0.8) + spike;
    return `${-150 + u * 300} ${-555 - v}`;
  });
  const shown = bpm ?? (flat ? "0" : `${Math.round(72 * rate)}`);
  return (
    <g transform={at(x, y, s)}>
      <path d="M 0 0 L 0 -420 M -90 0 L 90 0" strokeWidth={12} stroke="#5b6472" />
      <rect x={-190} y={-700} width={380} height={290} rx={24} fill="#3a4450" strokeWidth={7} />
      <rect x={-165} y={-675} width={330} height={200} rx={10} fill="#0e2320" strokeWidth={4} />
      <path d={`M ${pts.join(" L ")}`} stroke={flat ? "#ff5a4f" : "#56f59a"} strokeWidth={5} />
      <text x={150} y={-646} textAnchor="end" fontFamily={TITLE_FONT} fontSize={30} fill={flat ? "#ff5a4f" : "#56f59a"} stroke="none" opacity={flat ? 0.55 + 0.45 * Math.sin(now * 12) : 1}>
        {shown}
      </text>
      <circle cx={-130} cy={-445} r={12} fill={flat ? RED : "#56f59a"} stroke="none" opacity={flat ? 0.5 + 0.5 * Math.sin(now * 12) : 0.8} />
      <HandText x={40} y={-444} text={label} size={30} color="#c8d3de" />
    </g>
  );
};

// Doctor / nurse in scrubs with a cap and mask
export const Medic: React.FC<Omit<FigureProps, "outfit" | "hat"> & { readonly color?: string }> = ({ color = "#2f8f83", ...p }) => (
  <Figure outfit="scrubs" shirt={color} hat="surgical" hatColor={color} mask {...p} />
);

// Defibrillator paddle, held in a hand
export const Paddle: React.FC<{ readonly flip?: boolean }> = ({ flip = false }) => (
  <g transform={`scale(${flip ? -1 : 1} 1) rotate(-20)`}>
    <rect x={-14} y={-10} width={28} height={40} rx={8} fill="#f5b700" strokeWidth={4} />
    <rect x={-34} y={26} width={68} height={22} rx={8} fill="#5b6472" strokeWidth={4} />
  </g>
);

// Operating table with a single pedestal; same mattress height as HospitalBed so Lying/Patient work on it
export const OpTable: React.FC<Pos & { readonly children?: React.ReactNode }> = ({ x, y = FLOOR_Y, s = 1, children }) => (
  <g transform={at(x, y, s)}>
    <rect x={-60} y={-150} width={120} height={150} fill="#9aa7b4" />
    <rect x={-160} y={-20} width={320} height={20} rx={8} fill="#5b6472" />
    <rect x={-320} y={-170} width={640} height={30} rx={8} fill="#9aa7b4" />
    <rect x={-306} y={-BED_TOP} width={600} height={62} rx={20} fill="#9fd3c7" />
    {children}
  </g>
);

// Big round operating lamp hanging from the ceiling
export const SurgicalLamp: React.FC<{ readonly x: number; readonly y?: number; readonly s?: number; readonly on?: number }> = ({ x, y = 200, s = 1, on = 1 }) => (
  <g transform={at(x, y, s)}>
    <path d="M 0 -300 L 0 -60" strokeWidth={10} />
    <path d="M -200 20 Q 0 -120 200 20 Z" fill="#dfe9ea" strokeWidth={7} />
    {[-110, 0, 110].map((lx) => (
      <circle key={lx} cx={lx} cy={4} r={34} fill={on > 0 ? "#fffbe0" : "#c9d3d6"} strokeWidth={5} />
    ))}
    {on > 0 && <path d="M -200 20 L -420 820 L 420 820 L 200 20 Z" fill="#fffbe0" stroke="none" opacity={0.18 * on} />}
  </g>
);
