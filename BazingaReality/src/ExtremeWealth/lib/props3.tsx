import React from "react";
import { random } from "remotion";
import { Floor, Gradient } from "./backgrounds";
import { Cloud, HandText, Title } from "./draw";
import { BLUE, FLOOR_Y, GOLD, GREEN, INK, RED, TITLE_FONT, W, WHITE } from "./theme";

type Pos = { readonly x: number; readonly y?: number; readonly s?: number };
const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

// ---------- Backgrounds ----------

export const Carnival: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Gradient id="carn-bg" top="#ff9ed8" bottom="#b86bff" />
    {new Array(16).fill(true).map((_, i) => (
      <circle key={i} cx={60 + i * 120} cy={70 + (i % 2) * 18} r={14} fill={i % 3 === Math.floor(now * 4) % 3 ? "#fff3a0" : "#ffd0f0"} strokeWidth={4} />
    ))}
    <path d={`M 0 60 Q 480 110 960 60 T 1920 60`} strokeWidth={5} />
    <Floor color="#6b3fb3" stripe="#5a32a0" />
  </g>
);

export const Gym: React.FC = () => (
  <g>
    <Gradient id="gym-bg" top="#9d8cff" bottom="#6c5ce7" />
    {[240, 1680].map((x) => (
      <g key={x}>
        <rect x={x - 90} y={260} width={180} height={300} rx={12} fill="#cfd8ff" strokeWidth={6} />
        <path d={`M ${x - 60} 330 L ${x + 60} 330 M ${x - 60} 400 L ${x + 60} 400 M ${x - 60} 470 L ${x + 60} 470`} strokeWidth={5} />
      </g>
    ))}
    <Floor color="#3d3563" stripe="#4a4178" />
  </g>
);

export const SkyClouds: React.FC<{ readonly now: number; readonly speed?: number }> = ({ now, speed = 120 }) => (
  <g>
    <Gradient id="sky-bg" top="#5fb4ff" bottom="#d6efff" />
    {new Array(7).fill(true).map((_, i) => {
      const x = ((random(`cl${i}`) * (W + 600) - now * speed * (0.6 + (i % 3) * 0.3)) % (W + 600) + (W + 600)) % (W + 600) - 300;
      return <Cloud key={i} x={x} y={120 + random(`cy${i}`) * 700} scale={0.35 + (i % 3) * 0.15} stroke="none" />;
    })}
  </g>
);

// ---------- Props ----------

export const GiantCheck: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly amount?: string }> = ({ x, y, s = 1, amount = "$10,000,000" }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(-4) scale(${s})`}>
      <rect x={-260} y={-110} width={520} height={220} rx={12} fill="#e9ffe6" strokeWidth={7} />
      <HandText x={-150} y={-70} text="PAY TO: YOU" size={30} anchor="start" />
      <text x={0} y={25} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={62} fill={GREEN} stroke="none">
        {amount}
      </text>
      <path d="M 60 80 L 220 80" strokeWidth={4} />
      <HandText x={140} y={60} text="Lotto" size={28} />
    </g>
  );

export const Wheelchair: React.FC<Pos> = ({ x, y = FLOOR_Y, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <circle cx={-10} cy={-95} r={95} fill="none" strokeWidth={10} />
    <circle cx={-10} cy={-95} r={14} fill={INK} />
    <circle cx={110} cy={-24} r={24} fill="none" strokeWidth={8} />
    <path d="M -70 -300 L -60 -150 L 90 -150 L 110 -50" strokeWidth={10} />
    <path d="M -60 -150 L -40 -95" strokeWidth={8} />
    <path d="M -70 -300 L -110 -300" strokeWidth={10} />
  </g>
);

// A seated stick figure (for the wheelchair) — draws body/head only; legs bent forward
export const SeatedFigure: React.FC<Pos & { readonly shirt?: string; readonly mood?: "happy" | "neutral" | "sad" }> = ({ x, y = FLOOR_Y, s = 1, shirt = "#2f9e44", mood = "neutral" }) => {
  const mouth = mood === "happy" ? "M -20 -390 Q 0 -366 20 -390" : mood === "sad" ? "M -18 -374 Q 0 -392 18 -374" : "M -16 -384 L 16 -384";
  return (
    <g transform={at(x, y, s)}>
      <path d="M -20 -160 L 100 -160 L 110 -40 M 0 -160 L 110 -150 L 120 -40" strokeWidth={6} />
      <path d="M -20 -330 L -60 -230 M 40 -330 L 90 -220" strokeWidth={6} />
      <rect x={-48} y={-350} width={96} height={190} rx={6} fill={shirt} strokeWidth={6} />
      <circle cx={0} cy={-405} r={48} fill={WHITE} strokeWidth={6} />
      <circle cx={-16} cy={-413} r={6} fill={INK} stroke="none" />
      <circle cx={16} cy={-413} r={6} fill={INK} stroke="none" />
      <path d={mouth} strokeWidth={6} />
    </g>
  );
};

// Semicircle gauge; value 0 (left, sad) → 1 (right, happy)
export const HappyMeter: React.FC<{ readonly x: number; readonly y: number; readonly value: number; readonly s?: number; readonly label?: string; readonly baseline?: number }> = ({
  x,
  y,
  value,
  s = 1,
  label,
  baseline,
}) => {
  const a = Math.PI + Math.max(0, Math.min(1, value)) * Math.PI;
  const seg = (from: number, to: number, color: string) => {
    const a1 = Math.PI + from * Math.PI;
    const a2 = Math.PI + to * Math.PI;
    return (
      <path
        d={`M ${Math.cos(a1) * 160} ${Math.sin(a1) * 160} A 160 160 0 0 1 ${Math.cos(a2) * 160} ${Math.sin(a2) * 160} L ${Math.cos(a2) * 100} ${Math.sin(a2) * 100} A 100 100 0 0 0 ${Math.cos(a1) * 100} ${Math.sin(a1) * 100} Z`}
        fill={color}
        strokeWidth={5}
      />
    );
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {seg(0, 0.33, "#ff6b6b")}
      {seg(0.33, 0.66, "#ffd43b")}
      {seg(0.66, 1, "#51cf66")}
      {baseline !== undefined && (
        <path
          d={`M ${Math.cos(Math.PI + baseline * Math.PI) * 90} ${Math.sin(Math.PI + baseline * Math.PI) * 90} L ${Math.cos(Math.PI + baseline * Math.PI) * 185} ${Math.sin(Math.PI + baseline * Math.PI) * 185}`}
          stroke={BLUE}
          strokeWidth={6}
          strokeDasharray="12 10"
        />
      )}
      <path d={`M 0 0 L ${Math.cos(a) * 140} ${Math.sin(a) * 140}`} strokeWidth={12} />
      <circle r={20} fill={INK} />
      {label && <HandText x={0} y={60} text={label} size={40} />}
    </g>
  );
};

export const Coffee: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly now: number }> = ({ x, y, s = 1, now }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1].map((i) => (
      <path key={i} d={`M ${-15 + i * 30} -70 q ${10 + Math.sin(now * 4 + i) * 6} -25 0 -50`} stroke="#bbb" strokeWidth={6} />
    ))}
    <path d="M -45 -60 L 45 -60 L 35 20 L -35 20 Z" fill={WHITE} />
    <path d="M 45 -40 Q 80 -35 72 -10 Q 65 10 40 5" strokeWidth={7} />
    <rect x={-45} y={-38} width={90} height={22} fill="#b5754a" stroke="none" />
  </g>
);

export const JackpotSign: React.FC<Pos & { readonly now: number }> = ({ x, y = FLOOR_Y, s = 1, now }) => (
  <g transform={at(x, y, s)}>
    <rect x={-230} y={-560} width={460} height={560} rx={30} fill="#e8372c" />
    <rect x={-190} y={-500} width={380} height={130} rx={16} fill="#1b1b1b" />
    <Title x={0} y={-434} text="JACKPOT" size={70} color={GOLD} />
    <rect x={-190} y={-340} width={380} height={150} rx={16} fill={WHITE} />
    {[-120, 0, 120].map((cx, i) => (
      <text key={cx} x={cx} y={-240} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={90} fill={[RED, GOLD, GREEN][i]} stroke="none">
        7
      </text>
    ))}
    {new Array(12).fill(true).map((_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <circle key={i} cx={Math.cos(a) * 250} cy={-300 + Math.sin(a) * 300} r={14} fill={(i + Math.floor(now * 6)) % 2 ? "#fff3a0" : GOLD} strokeWidth={3} />;
    })}
    <path d="M 230 -420 L 290 -420 L 290 -300" strokeWidth={10} />
    <circle cx={290} cy={-440} r={26} fill={RED} />
  </g>
);

export const Treadmill: React.FC<Pos & { readonly now: number; readonly label?: string }> = ({ x, y = FLOOR_Y, s = 1, now, label }) => (
  <g transform={at(x, y, s)}>
    <path d="M 240 -60 L 300 -380 M 300 -380 L 380 -380" strokeWidth={14} />
    <rect x={290} y={-430} width={120} height={70} rx={10} fill="#1b1b1b" />
    <rect x={-300} y={-70} width={560} height={50} rx={25} fill="#3a3a44" />
    {new Array(10).fill(true).map((_, i) => (
      <path key={i} d={`M ${-280 + (((i * 56 - now * 300) % 560) + 560) % 560} -58 l 0 26`} stroke="#8a8a96" strokeWidth={5} />
    ))}
    <path d="M -280 -20 L -300 0 M 240 -20 L 260 0" strokeWidth={10} />
    {label && <HandText x={-20} y={40} text={label} size={40} />}
  </g>
);

// Round thermostat dial; needle angle from value 0–1, with an optional face
export const Thermostat: React.FC<{ readonly x: number; readonly y: number; readonly value: number; readonly s?: number; readonly angry?: boolean; readonly setpoint?: number }> = ({
  x,
  y,
  value,
  s = 1,
  angry = false,
  setpoint,
}) => {
  const ang = (v: number) => -225 + v * 270;
  const p = (a: number, r: number) => `${Math.cos((a * Math.PI) / 180) * r} ${Math.sin((a * Math.PI) / 180) * r}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={210} fill="#e9eef5" strokeWidth={9} />
      <circle r={170} fill={WHITE} strokeWidth={5} />
      {new Array(10).fill(true).map((_, i) => (
        <path key={i} d={`M ${p(ang(i / 9), 140)} L ${p(ang(i / 9), 165)}`} strokeWidth={5} stroke={i < 3 ? BLUE : i > 6 ? RED : INK} />
      ))}
      {setpoint !== undefined && <path d={`M ${p(ang(setpoint), 120)} L ${p(ang(setpoint), 190)}`} stroke={GREEN} strokeWidth={10} />}
      <path d={`M 0 0 L ${p(ang(value), 125)}`} strokeWidth={12} stroke={RED} />
      <circle r={22} fill={INK} />
      {angry && (
        <g transform="translate(0 70)">
          <path d="M -60 -30 L -20 -15 M 60 -30 L 20 -15" strokeWidth={8} />
          <path d="M -30 25 Q 0 5 30 25" strokeWidth={8} />
        </g>
      )}
    </g>
  );
};

export const ACUnit: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly on: boolean; readonly now: number }> = ({ x, y, s = 1, on, now }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-220} y={-70} width={440} height={140} rx={24} fill={WHITE} strokeWidth={7} />
    <path d="M -180 30 L 180 30 M -180 48 L 180 48" strokeWidth={4} stroke="#9aa7b5" />
    <circle cx={170} cy={-30} r={10} fill={on ? GREEN : "#bbb"} />
    {on &&
      new Array(9).fill(true).map((_, i) => {
        const t = ((now * 0.9 + i / 9) % 1 + 1) % 1;
        const bx = -160 + (i % 3) * 160 + Math.sin(now * 3 + i) * 20;
        return (
          <g key={i} transform={`translate(${bx} ${80 + t * 420})`} opacity={1 - t}>
            <path d="M -14 0 L 14 0 M 0 -14 L 0 14 M -10 -10 L 10 10 M 10 -10 L -10 10" stroke="#8fd3ff" strokeWidth={5} />
          </g>
        );
      })}
  </g>
);

export const Jet: React.FC<Pos & { readonly now: number }> = ({ x, y = 500, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <path d="M -380 -20 Q -380 -80 -260 -80 L 300 -80 Q 420 -70 440 0 Q 420 60 300 60 L -260 60 Q -380 50 -380 -20 Z" fill={WHITE} />
    <path d="M -300 -80 L -380 -220 L -300 -220 L -170 -80 Z" fill="#e8372c" />
    <path d="M -40 40 L -160 200 L -60 200 L 120 40 Z" fill="#d9e2ec" />
    {[-160, -70, 20, 110, 200].map((wx) => (
      <circle key={wx} cx={wx} cy={-20} r={20} fill="#6fb8ff" strokeWidth={5} />
    ))}
    <path d="M 330 -50 Q 400 -40 410 -10 L 330 -10 Z" fill="#6fb8ff" strokeWidth={5} />
    <path d="M -260 20 L 300 20" stroke={GOLD} strokeWidth={10} />
  </g>
);

export const FlyingBus: React.FC<Pos & { readonly now: number }> = ({ x, y = 500, s = 1, now }) => (
  <g transform={at(x, y, s)}>
    <path d={`M -60 -110 Q -180 ${-260 - Math.sin(now * 12) * 40} -260 -150 Q -150 -140 -60 -110 Z`} fill="#e9eef5" />
    <rect x={-330} y={-110} width={660} height={220} rx={30} fill="#ffcc00" />
    {[-260, -150, -40, 70, 180].map((wx) => (
      <rect key={wx} x={wx} y={-80} width={90} height={70} rx={8} fill="#cdeaff" strokeWidth={5} />
    ))}
    <path d="M -330 30 L 330 30" strokeWidth={6} />
    {[-200, 200].map((wx) => (
      <g key={wx}>
        <circle cx={wx} cy={110} r={46} fill={INK} />
        <circle cx={wx} cy={110} r={18} fill="#bbb" />
      </g>
    ))}
    <HandText x={-20} y={75} text="BUS" size={42} />
  </g>
);

export const Snowflakes: React.FC<{ readonly now: number; readonly start: number; readonly count?: number }> = ({ now, start, count = 26 }) =>
  now < start ? null : (
    <g opacity={Math.min(1, (now - start) * 3)}>
      {new Array(count).fill(true).map((_, i) => {
        const x = random(`sf${i}`) * W;
        const y = ((random(`sfy${i}`) * 1100 + (now - start) * 160) % 1150) - 50;
        return (
          <g key={i} transform={`translate(${x + Math.sin(now * 2 + i) * 20} ${y}) rotate(${now * 60 + i * 20})`}>
            <path d="M -16 0 L 16 0 M 0 -16 L 0 16 M -11 -11 L 11 11 M 11 -11 L -11 11" stroke="#dff4ff" strokeWidth={5} />
          </g>
        );
      })}
    </g>
  );

export const FastForward: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={90} fill={WHITE} strokeWidth={7} />
      <path d="M -50 -40 L 0 0 L -50 40 Z M 0 -40 L 50 0 L 0 40 Z" fill={RED} strokeWidth={5} />
    </g>
  );

export const Sweat: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) =>
  s < 0.01 ? null : <path d={`M ${x} ${y} q ${20 * s} ${30 * s} ${10 * s} ${45 * s} q ${-15 * s} ${10 * s} ${-22 * s} ${-5 * s} q ${-3 * s} ${-15 * s} ${12 * s} ${-40 * s} Z`} fill="#8fd3ff" strokeWidth={4} />;

export const Clipboard: React.FC = () => (
  <g transform="translate(10 -20) rotate(-8)">
    <rect x={-35} y={-45} width={70} height={90} rx={6} fill="#b06a3b" />
    <rect x={-27} y={-35} width={54} height={72} fill={WHITE} strokeWidth={3} />
    <path d="M -18 -18 L 18 -18 M -18 -2 L 18 -2 M -18 14 L 8 14" strokeWidth={3} stroke="#9a9a9a" />
  </g>
);

export const Rainbow: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly opacity?: number }> = ({ x, y, r, opacity = 1 }) => (
  <g opacity={opacity}>
    {["#ff6b6b", "#ffa94d", "#ffd43b", "#69db7c", "#4dabf7", "#9775fa"].map((c, i) => (
      <path key={c} d={`M ${x - r + i * 22} ${y} A ${r - i * 22} ${r - i * 22} 0 0 1 ${x + r - i * 22} ${y}`} stroke={c} strokeWidth={24} />
    ))}
  </g>
);
