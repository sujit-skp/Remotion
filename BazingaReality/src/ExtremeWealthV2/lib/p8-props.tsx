// Props and sets for Part 8 of Extreme Wealth v2 (the invisible decline, the answer, the close)
import React from "react";
import { interpolateColors } from "remotion";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { HandText } from "../../ExtremeWealth/lib/draw";
import { FLOOR_Y, GOLD, H, INK, RED, TITLE_FONT, W, WHITE } from "../../ExtremeWealth/lib/theme";

// Full-frame colour wash (flashes, dimming, warm light)
export const Wash8: React.FC<{ readonly color: string; readonly opacity: number }> = ({ color, opacity }) =>
  opacity <= 0 ? null : <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={color} stroke="none" opacity={opacity} />;

// Bedroom that goes from 3 a.m. (day 0) to bright morning (day 1)
export const Bedroom: React.FC<{ readonly day: number }> = ({ day }) => {
  const top = interpolateColors(day, [0, 1], ["#2b3566", "#fff1cf"]);
  const bottom = interpolateColors(day, [0, 1], ["#1e2549", "#ffd49a"]);
  const glass = interpolateColors(day, [0, 1], ["#0f163a", "#9fdcff"]);
  return (
    <g>
      <Gradient id="ew2p8-room" top={top} bottom={bottom} />
      <rect x={1260} y={170} width={360} height={300} rx={12} fill={glass} strokeWidth={8} />
      {day < 1 && (
        <g opacity={1 - day}>
          <circle cx={1540} cy={240} r={40} fill="#fff4c2" stroke="none" />
          <circle cx={1525} cy={230} r={40} fill={glass} stroke="none" />
          {[
            [1320, 220],
            [1380, 400],
            [1560, 410],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r={5} fill={WHITE} stroke="none" />
          ))}
        </g>
      )}
      {day > 0 && <circle cx={1350} cy={420 - 160 * day} r={46} fill="#ffd43b" stroke="none" opacity={day} />}
      <path d="M 1440 170 L 1440 470 M 1260 320 L 1620 320" strokeWidth={8} />
      <Floor color={interpolateColors(day, [0, 1], ["#3a3050", "#d9a066"])} />
    </g>
  );
};

// Big bed; the sleeper's head on the pillow is optional
export const BigBed: React.FC<{ readonly x: number; readonly s?: number; readonly head?: "awake" | "none"; readonly thrown?: number }> = ({ x, s = 1, head = "awake", thrown = 0 }) => (
  <g transform={`translate(${x} ${FLOOR_Y}) scale(${s})`}>
    <rect x={-350} y={-320} width={44} height={320} rx={10} fill="#8a5a3c" />
    <rect x={320} y={-230} width={40} height={230} rx={10} fill="#8a5a3c" />
    <rect x={-330} y={-160} width={680} height={70} rx={12} fill="#b06a3b" />
    <rect x={-300} y={-240} width={160} height={80} rx={34} fill={WHITE} />
    {head === "awake" && (
      <g>
        <circle cx={-222} cy={-250} r={52} fill={WHITE} />
        <circle cx={-238} cy={-258} r={8} fill={INK} stroke="none" />
        <circle cx={-206} cy={-258} r={8} fill={INK} stroke="none" />
        <path d="M -236 -226 Q -222 -232 -208 -226" />
      </g>
    )}
    <path d={`M ${-170 + thrown * 260} -212 Q ${20 + thrown * 120} ${-270 + thrown * 40} 330 -210 L 330 -160 L ${-170 + thrown * 260} -160 Z`} fill="#7b4bd6" />
  </g>
);

// The billionaire's top hat hanging on the bedpost
export const HangingHat: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(12)`}>
    <rect x={-36} y={-100} width={72} height={100} fill={INK} />
    <rect x={-36} y={-26} width={72} height={14} fill={RED} stroke="none" />
    <path d="M -62 -2 L 62 -2" strokeWidth={12} />
  </g>
);

// Tall sea set: sky above y 560, water down to about y 2200 (the camera can tilt below the waterline)
export const DeepSea: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <defs>
      <linearGradient id="ew2p8-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#b9e3ff" />
        <stop offset="100%" stopColor="#e9f6ff" />
      </linearGradient>
      <linearGradient id="ew2p8-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#3d8fc4" />
        <stop offset="45%" stopColor="#1f5b8f" />
        <stop offset="100%" stopColor="#0c2447" />
      </linearGradient>
    </defs>
    <rect x={-80} y={-80} width={W + 160} height={640} fill="url(#ew2p8-sky)" stroke="none" />
    <rect x={-80} y={560} width={W + 160} height={1700} fill="url(#ew2p8-water)" stroke="none" />
    <path d={`M -80 560 ${new Array(22).fill(0).map((_, i) => `Q ${-40 + i * 96} ${560 + (i % 2 ? 10 : -10) * Math.sin(now * 2)} ${i * 96 + 16} 560`).join(" ")}`} stroke={WHITE} strokeWidth={6} />
    {new Array(14).fill(0).map((_, i) => {
      const t = (((now * 0.25 + i * 0.137) % 1) + 1) % 1;
      return <circle key={i} cx={(i * 263) % 1900 + 20} cy={2150 - t * 1500} r={8 + (i % 3) * 5} fill="none" stroke="#bfe6ff" strokeWidth={4} opacity={0.6 * (1 - t)} />;
    })}
  </g>
);

// Plain muted room (the grey world of "every step feels normal")
export const MutedRoom: React.FC<{ readonly id: string; readonly top?: string; readonly bottom?: string; readonly floor?: string }> = ({
  id,
  top = "#e2dcef",
  bottom = "#bdb3d4",
  floor = "#948ab0",
}) => (
  <g>
    <Gradient id={id} top={top} bottom={bottom} />
    <Floor color={floor} />
  </g>
);

// Heavy crate of friction, tied to the brain
export const FrictionBlock: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rotate?: number }> = ({ x, y, s = 1, rotate = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
    <rect x={-150} y={-180} width={300} height={180} rx={10} fill="#b5774a" strokeWidth={7} />
    <path d="M -150 -120 L 150 -120 M -150 -60 L 150 -60" stroke="#8a5530" strokeWidth={5} />
    <text x={0} y={-78} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={50} fill={WHITE} stroke={INK} strokeWidth={6} paintOrder="stroke">
      FRICTION
    </text>
  </g>
);

// Gold $ magnet that swings down and lifts the friction away
export const MoneyMagnet: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -900 L 0 -150" strokeWidth={8} />
    <path d="M -110 -150 L -110 -20 Q -110 60 0 60 Q 110 60 110 -20 L 110 -150 L 60 -150 L 60 -20 Q 60 14 0 14 Q -60 14 -60 -20 L -60 -150 Z" fill={GOLD} strokeWidth={6} />
    <rect x={-110} y={-150} width={50} height={40} fill={RED} strokeWidth={5} />
    <rect x={60} y={-150} width={50} height={40} fill={RED} strokeWidth={5} />
    <text x={0} y={-60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={60} fill="#b8860b" stroke="none">
      $
    </text>
  </g>
);

// ---------- The "day" strip: four little places side by side (queue, traffic, the "no", the airport) ----------
export const DAY_W = 7680;

export const ShopFront: React.FC<{ readonly x: number }> = ({ x }) => (
  <g transform={`translate(${x} ${FLOOR_Y})`}>
    <rect x={-220} y={-560} width={440} height={560} fill="#ffd6a5" strokeWidth={6} />
    <path d="M -250 -560 L 250 -560 L 220 -480 L -220 -480 Z" fill={RED} strokeWidth={6} />
    {[-160, -80, 0, 80, 160].map((sx) => (
      <path key={sx} d={`M ${sx} -560 L ${sx - 6} -480`} stroke={WHITE} strokeWidth={14} />
    ))}
    <rect x={-80} y={-340} width={160} height={340} fill="#8a5a3c" strokeWidth={6} />
    <circle cx={50} cy={-170} r={8} fill={GOLD} />
    <text x={0} y={-400} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill={INK} stroke="none">
      SHOP
    </text>
  </g>
);

export const ClerkWindow: React.FC<{ readonly x: number }> = ({ x }) => (
  <g transform={`translate(${x} ${FLOOR_Y})`}>
    <rect x={-300} y={-640} width={600} height={640} fill="#cfd8e6" strokeWidth={6} />
    <rect x={-240} y={-560} width={480} height={300} rx={10} fill="#eaf4ff" strokeWidth={6} />
    <rect x={-320} y={-260} width={640} height={60} rx={8} fill="#8a9bb5" strokeWidth={6} />
    <text x={0} y={-590} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={INK} stroke="none">
      SERVICE DESK
    </text>
  </g>
);

export const Crossing: React.FC<{ readonly x: number }> = ({ x }) => (
  <g>
    {new Array(7).fill(0).map((_, i) => (
      <rect key={i} x={x - 420 + i * 120} y={FLOOR_Y + 30} width={70} height={36} fill={WHITE} stroke="none" opacity={0.85} />
    ))}
    <g transform={`translate(${x + 520} ${FLOOR_Y})`}>
      <path d="M 0 0 L 0 -420" strokeWidth={12} stroke="#6b7078" />
      <rect x={-50} y={-600} width={100} height={200} rx={16} fill={INK} />
      <circle cx={0} cy={-550} r={30} fill={RED} strokeWidth={4} />
      <circle cx={0} cy={-450} r={30} fill="#3a3a3a" strokeWidth={4} />
    </g>
  </g>
);

// Airport hall: big windows, a row of seats
export const AirportHall: React.FC<{ readonly x: number; readonly now: number }> = ({ x, now }) => (
  <g>
    <rect x={x - 900} y={120} width={1800} height={360} rx={12} fill="#9fd3ff" strokeWidth={6} />
    {[-450, 0, 450].map((dx) => (
      <path key={dx} d={`M ${x + dx} 120 L ${x + dx} 480`} strokeWidth={8} />
    ))}
    <g transform={`translate(${x - 900 + ((now * 90) % 2100)} 300) scale(0.3)`}>
      <path d="M -380 -20 Q -380 -80 -260 -80 L 300 -80 Q 420 -70 440 0 Q 420 60 300 60 L -260 60 Q -380 50 -380 -20 Z" fill={WHITE} />
      <path d="M -300 -80 L -380 -220 L -300 -220 L -170 -80 Z" fill={RED} />
    </g>
  </g>
);

export const SeatRow: React.FC<{ readonly x: number; readonly n: number; readonly gap?: number }> = ({ x, n, gap = 190 }) => (
  <g>
    {new Array(n).fill(0).map((_, i) => (
      <g key={i} transform={`translate(${x + i * gap} ${FLOOR_Y})`}>
        <rect x={-85} y={-250} width={170} height={140} rx={16} fill="#3f5f92" strokeWidth={5} />
        <rect x={-90} y={-110} width={180} height={32} rx={10} fill="#4a6fa5" strokeWidth={5} />
        <path d="M -60 -78 L -60 0 M 60 -78 L 60 0" strokeWidth={6} />
      </g>
    ))}
  </g>
);

// Two islands joined by a rope bridge; `split` 0 → 1 snaps the bridge and pushes them apart
export const RopeBridge: React.FC<{ readonly x1: number; readonly x2: number; readonly y: number; readonly snap: number }> = ({ x1, x2, y, snap }) => {
  const mid = (x1 + x2) / 2;
  if (snap <= 0) {
    return (
      <g>
        <path d={`M ${x1} ${y} Q ${mid} ${y + 70} ${x2} ${y}`} stroke="#8a5a3c" strokeWidth={8} />
        {new Array(7).fill(0).map((_, i) => {
          const t = (i + 1) / 8;
          const px = x1 + (x2 - x1) * t;
          const py = y + 70 * 4 * t * (1 - t) * 0.5 + 10;
          return <rect key={i} x={px - 14} y={py - 6} width={28} height={16} rx={3} fill="#c68a52" strokeWidth={3} />;
        })}
      </g>
    );
  }
  const hang = 60 + 120 * snap;
  return (
    <g>
      <path d={`M ${x1} ${y} Q ${x1 + 30} ${y + hang * 0.6} ${x1 + 10} ${y + hang}`} stroke="#8a5a3c" strokeWidth={8} />
      <path d={`M ${x2} ${y} Q ${x2 - 30} ${y + hang * 0.6} ${x2 - 10} ${y + hang}`} stroke="#8a5a3c" strokeWidth={8} />
    </g>
  );
};

// Sunset sea for the close
export const SunsetSea: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Gradient id="ew2p8-sunset" top="#ff9a5c" bottom="#ffd89a" />
    <circle cx={960} cy={700} r={170} fill="#fff1b8" stroke="none" opacity={0.85} />
    <rect x={-80} y={720} width={W + 160} height={440} fill="#3d6f9e" stroke="none" />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${-80 + ((now * 30 + i * 300) % 400)} ${800 + i * 90} l 180 0`} stroke="#8fc0e8" strokeWidth={6} opacity={0.7} />
    ))}
    <path d={`M -80 720 L ${W + 80} 720`} strokeWidth={6} />
  </g>
);

export const DayLabel: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly opacity: number }> = ({ x, y, text, opacity }) => (
  <HandText x={x} y={y} text={text} size={50} color={WHITE} outline={INK} opacity={opacity} />
);
