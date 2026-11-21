import React from "react";
import { random } from "remotion";
import { Cloud, Draw, HandText, Title } from "./draw";
import { BLUE, FLOOR_Y, GOLD, GREEN, INK, RED, TITLE_FONT, WHITE, ramp } from "./theme";

type Pos = { readonly x: number; readonly y?: number; readonly s?: number };
const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

// Animated money counter: "$1,000,000"
export const Counter: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly value: number;
  readonly size?: number;
  readonly color?: string;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly scale?: number;
}> = ({ x, y, value, size = 110, color = "#2f9e44", prefix = "$", suffix = "", scale = 1 }) => (
  <Title x={x} y={y} text={`${prefix}${Math.round(value).toLocaleString("en-US")}${suffix}`} size={size} color={color} scale={scale} />
);

export const BalanceScale: React.FC<Pos & { readonly tilt?: number }> = ({ x, y = FLOOR_Y, s = 1, tilt = 0 }) => (
  <g transform={at(x, y, s)}>
    <path d="M -120 0 L 120 0 L 60 -40 L -60 -40 Z" fill={GOLD} />
    <path d="M 0 -40 L 0 -380" strokeWidth={14} stroke="#c98f00" />
    <path d="M 0 -40 L 0 -380" strokeWidth={6} />
    <g transform={`rotate(${tilt} 0 -380)`}>
      <path d="M -260 -380 L 260 -380" strokeWidth={12} />
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(${side * 250} -380) rotate(${-tilt})`}>
          <path d="M 0 0 L -70 150 M 0 0 L 70 150" strokeWidth={4} />
          <path d="M -95 150 Q 0 210 95 150 Z" fill={GOLD} />
        </g>
      ))}
      <circle cx={0} cy={-380} r={18} fill={GOLD} />
    </g>
  </g>
);

// One bundle of $100 bills
export const CashBrick: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <rect x={-60} y={-24} width={120} height={48} rx={6} fill="#7bc67b" strokeWidth={4} />
    <rect x={-14} y={-24} width={28} height={48} fill="#f4f1de" strokeWidth={3} />
    <text x={-38} y={9} fontFamily={TITLE_FONT} fontSize={26} fill="#2f7a3a" stroke="none" textAnchor="middle">
      $
    </text>
    <text x={38} y={9} fontFamily={TITLE_FONT} fontSize={26} fill="#2f7a3a" stroke="none" textAnchor="middle">
      $
    </text>
  </g>
);

// A neat pile of cash bundles; base at (x, y)
export const CashStack: React.FC<Pos & { readonly rows: number; readonly cols: number; readonly shown?: number }> = ({ x, y = FLOOR_Y, s = 1, rows, cols, shown = 1 }) => {
  const total = rows * cols;
  const visible = Math.floor(total * shown + 0.001);
  return (
    <g transform={at(x, y, s)}>
      {new Array(total).fill(true).map((_, i) => {
        if (i >= visible) {
          return null;
        }
        const r = Math.floor(i / cols);
        const c = i % cols;
        return <CashBrick key={i} x={(c - (cols - 1) / 2) * 122} y={-26 - r * 50} />;
      })}
    </g>
  );
};

// Platform scale with a digital read-out
export const WeighScale: React.FC<Pos & { readonly reading: string; readonly w?: number }> = ({ x, y = FLOOR_Y, s = 1, reading, w = 420 }) => (
  <g transform={at(x, y, s)}>
    <rect x={-w / 2} y={-36} width={w} height={36} rx={8} fill="#9aa7b5" />
    <rect x={-w / 2 + 20} y={-50} width={w - 40} height={16} rx={6} fill="#c7d0da" />
    <rect x={w / 2 - 190} y={-16} width={170} height={60} rx={8} fill="#1d2b3a" transform="translate(0 40)" />
    <text x={w / 2 - 105} y={66} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill="#ff5a4e" stroke="none">
      {reading}
    </text>
  </g>
);

export const GymBag: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -30 -10 Q 0 -60 30 -10" strokeWidth={6} />
    <rect x={-80} y={-12} width={160} height={80} rx={36} fill={BLUE} />
    <path d="M -80 28 L 80 28" strokeWidth={4} stroke="#15478f" />
    <HandText x={0} y={30} text="$" size={46} color={WHITE} />
  </g>
);

// Forklift facing right; `lift` raises the forks (0–1); `load` is drawn on the forks
export const Forklift: React.FC<Pos & { readonly lift?: number; readonly wheel?: number; readonly load?: React.ReactNode }> = ({
  x,
  y = FLOOR_Y,
  s = 1,
  lift = 0,
  wheel = 0,
  load,
}) => {
  const forkY = -40 - lift * 160;
  return (
    <g transform={at(x, y, s)}>
      <path d="M 150 0 L 150 -420 M 175 0 L 175 -420" strokeWidth={10} stroke="#555" />
      <path d={`M 175 ${forkY} L 330 ${forkY}`} strokeWidth={12} />
      {load && <g transform={`translate(255 ${forkY - 6})`}>{load}</g>}
      <rect x={-150} y={-150} width={300} height={110} rx={16} fill="#ffb703" />
      <path d="M -120 -150 L -110 -330 L 110 -330 L 130 -150" strokeWidth={9} />
      <rect x={-175} y={-120} width={50} height={80} rx={8} fill="#e09b00" />
      {[-90, 90].map((wx) => (
        <g key={wx} transform={`translate(${wx} -40) rotate(${wheel})`}>
          <circle r={42} fill={INK} />
          <circle r={16} fill="#bbb" />
          <path d="M -16 0 L 16 0" stroke={INK} strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};

export const Ship: React.FC<Pos & { readonly cargo?: boolean }> = ({ x, y = 700, s = 1, cargo = true }) => (
  <g transform={at(x, y, s)}>
    {cargo && <rect x={-40} y={-150} width={130} height={70} rx={6} fill="#7bc67b" strokeWidth={5} />}
    {cargo && <HandText x={25} y={-114} text="$$$" size={40} color="#2f7a3a" />}
    <rect x={-110} y={-120} width={70} height={40} rx={5} fill="#9aa7b5" />
    <rect x={-95} y={-160} width={40} height={42} rx={5} fill="#c7d0da" />
    <path d="M -75 -160 L -75 -210" strokeWidth={5} />
    <path d="M -75 -210 L -40 -198 L -75 -186 Z" fill={RED} strokeWidth={3} />
    <path d="M -200 -80 L 200 -80 L 150 0 L -160 0 Z" fill="#6b7a8c" />
    <path d="M -180 -50 L 180 -50" strokeWidth={4} stroke="#4a5666" />
  </g>
);

export const Calendar: React.FC<Pos & { readonly text: string; readonly sub?: string }> = ({ x, y = 500, s = 1, text, sub }) => (
  <g transform={at(x, y, s)}>
    <rect x={-110} y={-120} width={220} height={240} rx={16} fill={WHITE} />
    <rect x={-110} y={-120} width={220} height={60} rx={16} fill={RED} />
    {[-60, 0, 60].map((rx) => (
      <path key={rx} d={`M ${rx} -140 L ${rx} -100`} strokeWidth={10} />
    ))}
    <text x={0} y={48} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={86} fill={INK} stroke="none">
      {text}
    </text>
    {sub && <HandText x={0} y={85} text={sub} size={36} />}
  </g>
);

export const Cake: React.FC<Pos & { readonly label: string }> = ({ x, y = 500, s = 1, label }) => (
  <g transform={at(x, y, s)}>
    <rect x={-100} y={-60} width={200} height={80} rx={10} fill="#ffb3c1" />
    <rect x={-120} y={20} width={240} height={30} rx={10} fill="#fff1c1" />
    {[-60, -20, 20, 60].map((cx) => (
      <g key={cx}>
        <path d={`M ${cx} -60 L ${cx} -100`} strokeWidth={8} stroke="#4aa3ff" />
        <path d={`M ${cx} -104 Q ${cx + 10} -118 ${cx} -130 Q ${cx - 10} -118 ${cx} -104 Z`} fill={GOLD} strokeWidth={3} />
      </g>
    ))}
    <HandText x={0} y={-18} text={label} size={44} color={INK} />
  </g>
);

export const Pyramid: React.FC<Pos> = ({ x, y = 500, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <path d="M -150 0 L 0 -150 L 150 0 Z" fill="#e9c46a" />
    <path d="M -100 -50 L 100 -50 M -50 -100 L 50 -100" strokeWidth={4} stroke="#c9a24a" />
  </g>
);

export const ShoppingCart: React.FC<Pos & { readonly children?: React.ReactNode }> = ({ x, y = FLOOR_Y, s = 1, children }) => (
  <g transform={at(x, y, s)}>
    <g transform="translate(0 -260)">{children}</g>
    <path d="M -230 -290 L -190 -290 L -150 -90 L 150 -90 L 190 -250 L -175 -250" strokeWidth={9} fill="rgba(255,255,255,0.35)" />
    <path d="M -110 -250 L -95 -90 M -30 -250 L -25 -90 M 50 -250 L 45 -90 M 125 -250 L 115 -90 M -165 -185 L 170 -185" strokeWidth={4} />
    <path d="M -150 -90 L -160 -40 L 150 -40" strokeWidth={8} />
    {[-120, 120].map((wx) => (
      <circle key={wx} cx={wx} cy={-20} r={20} fill={INK} />
    ))}
  </g>
);

export const MysteryBox: React.FC<Pos & { readonly now: number }> = ({ x, y = FLOOR_Y, s = 1, now }) => (
  <g transform={at(x, y, s)}>
    {new Array(10).fill(true).map((_, i) => {
      const a = (i / 10) * Math.PI * 2 + now * 0.8;
      return <path key={i} d={`M ${Math.cos(a) * 190} ${-150 + Math.sin(a) * 190} L ${Math.cos(a) * 280} ${-150 + Math.sin(a) * 280}`} stroke={GOLD} strokeWidth={10} />;
    })}
    <rect x={-130} y={-280} width={260} height={260} rx={20} fill="#7b4bd6" />
    <path d="M -130 -200 L 130 -200" strokeWidth={5} />
    <Title x={0} y={-120} text="?" size={170} color={GOLD} />
  </g>
);

export const PriceTag: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly s?: number; readonly rotate?: number; readonly color?: string }> = ({
  x,
  y,
  text,
  s = 1,
  rotate = -10,
  color = RED,
}) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <path d="M -120 -50 L 90 -50 L 140 0 L 90 50 L -120 50 Z" fill={WHITE} strokeWidth={6} />
      <circle cx={100} cy={0} r={10} fill={WHITE} />
      <text x={-20} y={14} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={48} fill={color} stroke="none">
        {text}
      </text>
    </g>
  );

export const Trophy: React.FC<Pos & { readonly label?: string }> = ({ x, y = FLOOR_Y, s = 1, label }) => (
  <g transform={at(x, y, s)}>
    <rect x={-110} y={-60} width={220} height={60} rx={8} fill="#8a5a3c" />
    <path d="M -30 -60 L -20 -140 L 20 -140 L 30 -60 Z" fill={GOLD} />
    <path d="M -120 -380 L 120 -380 Q 110 -170 0 -150 Q -110 -170 -120 -380 Z" fill={GOLD} />
    <path d="M -118 -340 Q -200 -330 -170 -260 Q -150 -220 -95 -230" strokeWidth={9} />
    <path d="M 118 -340 Q 200 -330 170 -260 Q 150 -220 95 -230" strokeWidth={9} />
    <path d="M -60 -350 Q -70 -250 -20 -200" stroke="#fff3b0" strokeWidth={10} />
    {label && <HandText x={0} y={-30} text={label} size={36} color={WHITE} />}
  </g>
);

// Stick figure lying in bed, eyes wide open
export const Bed: React.FC<Pos & { readonly awake?: boolean }> = ({ x, y = FLOOR_Y, s = 1, awake = true }) => (
  <g transform={at(x, y, s)}>
    <rect x={-330} y={-150} width={660} height={60} rx={12} fill="#b06a3b" />
    <rect x={-350} y={-300} width={40} height={300} rx={10} fill="#8a5a3c" />
    <rect x={310} y={-230} width={40} height={230} rx={10} fill="#8a5a3c" />
    <rect x={-300} y={-230} width={150} height={70} rx={30} fill={WHITE} />
    <circle cx={-225} cy={-235} r={50} fill={WHITE} />
    {awake ? (
      <>
        <circle cx={-240} cy={-245} r={8} fill={INK} stroke="none" />
        <circle cx={-208} cy={-245} r={8} fill={INK} stroke="none" />
        <path d="M -238 -215 L -210 -215" />
      </>
    ) : (
      <path d="M -248 -245 L -234 -245 M -216 -245 L -202 -245" />
    )}
    <path d="M -175 -205 Q 0 -260 300 -200 L 300 -150 L -175 -150 Z" fill="#4aa3ff" />
  </g>
);

export const WallClock: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly hour: number; readonly minute: number }> = ({ x, y, r = 90, hour, minute }) => {
  const ha = ((hour % 12) + minute / 60) * 30 - 90;
  const ma = minute * 6 - 90;
  const p = (a: number, l: number) => `${x + Math.cos((a * Math.PI) / 180) * l} ${y + Math.sin((a * Math.PI) / 180) * l}`;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={WHITE} strokeWidth={8} />
      {new Array(12).fill(true).map((_, i) => (
        <path key={i} d={`M ${p(i * 30, r * 0.8)} L ${p(i * 30, r * 0.92)}`} strokeWidth={4} />
      ))}
      <path d={`M ${x} ${y} L ${p(ha, r * 0.5)}`} strokeWidth={9} />
      <path d={`M ${x} ${y} L ${p(ma, r * 0.75)}`} strokeWidth={6} />
      <circle cx={x} cy={y} r={7} fill={INK} />
    </g>
  );
};

export const StormCloud: React.FC<Pos & { readonly now: number; readonly rain?: boolean; readonly label?: string }> = ({ x, y = 250, s = 1, now, rain = true, label }) => (
  <g transform={at(x, y, s)}>
    {rain &&
      new Array(14).fill(true).map((_, i) => {
        const dx = -150 + (i % 7) * 50 + (i > 6 ? 25 : 0);
        const t = ((now * 1.6 + random(`r${i}`)) % 1 + 1) % 1;
        return <path key={i} d={`M ${dx} ${60 + t * 380} l -10 34`} stroke="#6fb8ff" strokeWidth={6} opacity={1 - t * 0.6} />;
      })}
    <Cloud x={0} y={0} scale={1.1} fill="#5d6675" />
    {label && <HandText x={0} y={10} text={label} size={46} color={WHITE} />}
  </g>
);

export const Bill: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rotate?: number; readonly label?: string }> = ({
  x,
  y,
  s = 1,
  rotate = 0,
  label = "BILL",
}) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <rect x={-70} y={-90} width={140} height={180} rx={8} fill={WHITE} strokeWidth={5} />
      <text x={0} y={-45} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={RED} stroke="none">
        {label}
      </text>
      {[-10, 15, 40].map((ly) => (
        <path key={ly} d={`M -45 ${ly} L 45 ${ly}`} strokeWidth={4} stroke="#bdbdbd" />
      ))}
      <text x={0} y={78} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={INK} stroke="none">
        $$$
      </text>
    </g>
  );

// Horizontal battery meter
export const Battery: React.FC<{ readonly x: number; readonly y: number; readonly level: number; readonly label?: string; readonly s?: number }> = ({ x, y, level, label, s = 1 }) => {
  const color = level > 0.5 ? GREEN : level > 0.2 ? GOLD : RED;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-160} y={-55} width={320} height={110} rx={18} fill={WHITE} strokeWidth={8} />
      <rect x={160} y={-25} width={24} height={50} rx={6} fill={INK} />
      <rect x={-145} y={-40} width={290 * Math.max(0, Math.min(1, level))} height={80} rx={10} fill={color} stroke="none" />
      {label && <HandText x={0} y={100} text={label} size={46} />}
    </g>
  );
};

export const Weight: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly label?: string }> = ({ x, y, s = 1, label = "PAIN" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -40 -150 Q 0 -200 40 -150" strokeWidth={16} />
    <path d="M -110 0 L -80 -150 L 80 -150 L 110 0 Z" fill="#3a3a44" />
    <text x={0} y={-55} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={WHITE} stroke="none">
      {label}
    </text>
  </g>
);

export const Confetti: React.FC<{ readonly now: number; readonly start: number; readonly count?: number }> = ({ now, start, count = 40 }) => {
  if (now < start) {
    return null;
  }
  const colors = [RED, GOLD, BLUE, GREEN, "#ff8fb1", "#7b4bd6"];
  return (
    <g>
      {new Array(count).fill(true).map((_, i) => {
        const t = now - start;
        const x = random(`cx${i}`) * 1920 + Math.sin(t * 3 + i) * 30;
        const y = -40 + t * (260 + random(`cv${i}`) * 260) - random(`cd${i}`) * 200;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={16}
            height={26}
            fill={colors[i % colors.length]}
            stroke="none"
            transform={`rotate(${t * 300 + i * 40} ${x + 8} ${y + 13})`}
          />
        );
      })}
    </g>
  );
};

// Happiness-vs-money chart: rises steeply then flattens. `progress` draws the line.
export const MoneyChart: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w?: number;
  readonly h?: number;
  readonly progress: number;
  readonly flatHighlight?: number;
}> = ({ x, y, w = 900, h = 520, progress, flatHighlight = 0 }) => {
  const curve = `M 0 0 C ${w * 0.18} ${-h * 0.75} ${w * 0.32} ${-h * 0.86} ${w * 0.5} ${-h * 0.88} L ${w * 0.95} ${-h * 0.9}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-60} y={-h - 60} width={w + 120} height={h + 150} rx={24} fill={WHITE} strokeWidth={6} />
      <path d={`M 0 0 L ${w} 0 M 0 0 L 0 ${-h}`} strokeWidth={7} />
      <path d={`M ${w - 20} -14 L ${w} 0 L ${w - 20} 14 M -14 ${-h + 20} L 0 ${-h} L 14 ${-h + 20}`} strokeWidth={7} />
      <HandText x={w / 2} y={50} text="money →" size={42} />
      <HandText x={-30} y={-h / 2} text="happiness →" size={42} rotate={-90} />
      <Draw d={curve} progress={progress} stroke={GREEN} strokeWidth={14} />
      {flatHighlight > 0 && (
        <rect x={w * 0.5} y={-h * 0.98} width={w * 0.47} height={h * 0.17} rx={16} fill="none" stroke={RED} strokeWidth={7} strokeDasharray="20 14" opacity={flatHighlight} />
      )}
    </g>
  );
};

export const Goldfish: React.FC<Pos & { readonly flip?: boolean }> = ({ x, y = 600, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <path d="M 60 0 L 120 -45 L 120 45 Z" fill="#ff8a3d" />
    <ellipse cx={0} cy={0} rx={80} ry={52} fill="#ffa24d" />
    <circle cx={-40} cy={-12} r={9} fill={INK} stroke="none" />
    <path d="M -10 -50 Q 20 -80 50 -45" fill="#ff8a3d" />
  </g>
);

export const Whale: React.FC<Pos & { readonly now: number }> = ({ x, y = 600, s = 1, now }) => (
  <g transform={at(x, y, s)}>
    <path d="M 380 -40 Q 470 -150 520 -120 Q 470 -60 440 0 Q 480 60 520 110 Q 460 120 380 40 Z" fill="#3d6fd6" />
    <path d="M -420 0 Q -420 -220 -60 -230 Q 300 -230 400 -20 Q 330 150 -60 150 Q -420 150 -420 0 Z" fill="#4a84ee" />
    <path d="M -400 40 Q -60 170 380 10 Q 300 150 -60 150 Q -380 150 -400 40 Z" fill="#cfe3ff" strokeWidth={5} />
    <circle cx={-280} cy={-60} r={16} fill={INK} stroke="none" />
    <path d="M -380 30 Q -330 55 -280 35" strokeWidth={6} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M -150 -230 Q ${-190 + i * 40} ${-310 - Math.sin(now * 6 + i) * 10} ${-220 + i * 60} -330`} stroke="#8fd3ff" strokeWidth={8} />
    ))}
  </g>
);

export const Factory: React.FC<Pos & { readonly now: number; readonly sign?: string }> = ({ x, y = FLOOR_Y, s = 1, now, sign = "CAR CO." }) => (
  <g transform={at(x, y, s)}>
    <path d="M 120 -330 L 120 -520 L 190 -520 L 190 -330" fill="#b5543c" />
    {[0, 1, 2].map((i) => {
      const t = ((now * 0.6 + i / 3) % 1 + 1) % 1;
      return <circle key={i} cx={155 + t * 60} cy={-540 - t * 160} r={26 + t * 34} fill="#e8e8e8" strokeWidth={4} opacity={1 - t} />;
    })}
    <path d="M -300 0 L -300 -300 L -200 -380 L -200 -300 L -100 -380 L -100 -300 L 0 -380 L 0 -300 L 100 -380 L 100 -300 L 300 -300 L 300 0 Z" fill="#d9d9d9" />
    {[-230, -130, -30, 70, 170].map((wx) => (
      <rect key={wx} x={wx} y={-240} width={60} height={60} rx={6} fill="#cdeaff" strokeWidth={4} />
    ))}
    <rect x={-70} y={-120} width={140} height={120} fill="#8d5a3b" />
    <rect x={-140} y={-300} width={280} height={60} rx={10} fill={WHITE} transform="translate(0 -110)" />
    <HandText x={0} y={-380} text={sign} size={46} color={RED} />
  </g>
);

export const Lightbulb: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly on?: number }> = ({ x, y, s = 1, on = 1 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {on > 0 &&
        new Array(8).fill(true).map((_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return <path key={i} d={`M ${Math.cos(a) * 95} ${-20 + Math.sin(a) * 95} L ${Math.cos(a) * 130} ${-20 + Math.sin(a) * 130}`} stroke={GOLD} strokeWidth={9} opacity={on} />;
        })}
      <circle cx={0} cy={-20} r={70} fill={on > 0 ? "#fff3a0" : WHITE} />
      <rect x={-34} y={46} width={68} height={50} rx={8} fill="#9aa7b5" />
      <path d="M -34 62 L 34 62 M -34 80 L 34 80" strokeWidth={4} />
    </g>
  );

export const GlassBubble: React.FC<{ readonly x: number; readonly y: number; readonly r: number }> = ({ x, y, r }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="#cfefff" fillOpacity={0.35} stroke="#6fb8ff" strokeWidth={8} />
    <path d={`M ${x - r * 0.6} ${y - r * 0.35} Q ${x - r * 0.5} ${y - r * 0.7} ${x - r * 0.15} ${y - r * 0.8}`} stroke={WHITE} strokeWidth={14} />
  </g>
);

export const inRange = (now: number, a: number, b: number) => now >= a && now < b;
export const fadeIn = (now: number, a: number, d = 0.3) => ramp(now, a, a + d);
