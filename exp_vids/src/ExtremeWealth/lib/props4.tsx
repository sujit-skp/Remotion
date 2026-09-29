import React from "react";
import { Floor, Gradient } from "./backgrounds";
import { Cloud, HandText } from "./draw";
import { BLUE, FLOOR_Y, GOLD, GREEN, INK, RED, TITLE_FONT, WHITE, ramp } from "./theme";

type Pos = { readonly x: number; readonly y?: number; readonly s?: number };
const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

// ---------- Backgrounds ----------

export const Airport: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Gradient id="air-bg" top="#dfe9f5" bottom="#c3d3e6" />
    <rect x={80} y={120} width={1760} height={360} rx={12} fill="#9fd3ff" strokeWidth={6} />
    {[520, 960, 1400].map((x) => (
      <path key={x} d={`M ${x} 120 L ${x} 480`} strokeWidth={8} />
    ))}
    <g transform={`translate(${((now * 90) % 2200) - 300} 260) scale(0.35)`}>
      <path d="M -380 -20 Q -380 -80 -260 -80 L 300 -80 Q 420 -70 440 0 Q 420 60 300 60 L -260 60 Q -380 50 -380 -20 Z" fill={WHITE} />
      <path d="M -300 -80 L -380 -220 L -300 -220 L -170 -80 Z" fill={RED} />
    </g>
    <Floor color="#b8a58f" stripe="#a8957f" />
  </g>
);

export const Heaven: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Gradient id="heaven-bg" top="#fff6d6" bottom="#ffe3f2" />
    {new Array(12).fill(true).map((_, i) => {
      const a = (i / 12) * Math.PI * 2 + now * 0.15;
      return <path key={i} d={`M 960 380 L ${960 + Math.cos(a) * 1400} ${380 + Math.sin(a) * 1400}`} stroke="#fff1b8" strokeWidth={60} opacity={0.5} />;
    })}
    {[
      [300, 820, 1.4],
      [960, 900, 1.8],
      [1620, 820, 1.4],
      [620, 980, 1.2],
      [1300, 990, 1.2],
    ].map(([x, y, s]) => (
      <Cloud key={x} x={x} y={y} scale={s} stroke="#e8e0f0" />
    ))}
  </g>
);

// ---------- Props ----------

export const RoadSign: React.FC<Pos & { readonly text: string; readonly color?: string; readonly arrow?: boolean }> = ({ x, y = FLOOR_Y, s = 1, text, color = GOLD, arrow = true }) => (
  <g transform={at(x, y, s)}>
    <path d="M 0 0 L 0 -300" strokeWidth={14} stroke="#8a8f98" />
    <g transform="translate(0 -420) rotate(45)">
      <rect x={-120} y={-120} width={240} height={240} rx={20} fill={color} strokeWidth={8} />
    </g>
    {arrow && <path d="M -50 -360 L -50 -430 Q -50 -470 0 -470 L 40 -470 M 20 -495 L 50 -470 L 20 -445" strokeWidth={14} />}
    <HandText x={0} y={-230} text={text} size={40} />
  </g>
);

export const Cone: React.FC<Pos> = ({ x, y = FLOOR_Y, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <rect x={-60} y={-14} width={120} height={14} rx={4} fill="#ff8a3d" />
    <path d="M -40 -14 L -12 -140 L 12 -140 L 40 -14 Z" fill="#ff8a3d" />
    <path d="M -30 -60 L 30 -60" stroke={WHITE} strokeWidth={12} />
  </g>
);

export const Phone: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-22} y={-80} width={44} height={80} rx={8} fill="#2b2b2b" />
    <rect x={-16} y={-72} width={32} height={56} rx={4} fill="#6fb8ff" strokeWidth={2} />
  </g>
);

export const MusicNotes: React.FC<{ readonly x: number; readonly y: number; readonly now: number }> = ({ x, y, now }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const t = ((now * 0.7 + i / 3) % 1 + 1) % 1;
      return (
        <g key={i} transform={`translate(${x + i * 50 + Math.sin(now * 3 + i) * 10} ${y - t * 160})`} opacity={1 - t}>
          <path d="M 0 0 L 0 -50 L 26 -58 L 26 -8" strokeWidth={6} />
          <ellipse cx={-8} cy={2} rx={11} ry={8} fill={INK} />
          <ellipse cx={18} cy={-6} rx={11} ry={8} fill={INK} />
        </g>
      );
    })}
  </g>
);

export const DepartureBoard: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly cancelled: boolean; readonly s?: number }> = ({ x, y, now, cancelled, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-360} y={-150} width={720} height={300} rx={16} fill="#1b1f2e" strokeWidth={8} />
    <text x={-320} y={-95} fontFamily={TITLE_FONT} fontSize={36} fill="#ffd166" stroke="none">
      DEPARTURES
    </text>
    {["NYC 14:05", "LDN 14:30", "TKY 15:10"].map((row, i) => (
      <g key={row}>
        <text x={-320} y={-30 + i * 70} fontFamily={TITLE_FONT} fontSize={34} fill={WHITE} stroke="none">
          {row}
        </text>
        <text
          x={320}
          y={-30 + i * 70}
          textAnchor="end"
          fontFamily={TITLE_FONT}
          fontSize={34}
          fill={cancelled ? RED : GREEN}
          stroke="none"
          opacity={cancelled && Math.floor(now * 3) % 2 === 0 ? 0.35 : 1}
        >
          {cancelled ? "CANCELLED" : "ON TIME"}
        </text>
      </g>
    ))}
  </g>
);

export const Suitcase: React.FC<Pos & { readonly color?: string }> = ({ x, y = FLOOR_Y, s = 1, color = "#e8372c" }) => (
  <g transform={at(x, y, s)}>
    <path d="M -25 -130 L -25 -160 L 25 -160 L 25 -130" strokeWidth={8} />
    <rect x={-70} y={-130} width={140} height={130} rx={16} fill={color} />
    <path d="M -30 -130 L -30 0 M 30 -130 L 30 0" strokeWidth={4} />
  </g>
);

// A seated stick figure on the floor (knees up), facing forward
export const FloorSitter: React.FC<Pos & { readonly shirt?: string; readonly sad?: boolean }> = ({ x, y = FLOOR_Y, s = 1, shirt = BLUE, sad = true }) => (
  <g transform={at(x, y, s)}>
    <path d="M -20 -40 L -60 -90 L -80 0 M 20 -40 L 60 -90 L 80 0" strokeWidth={6} />
    <path d="M -40 -150 L -70 -60 M 40 -150 L 70 -60" strokeWidth={6} />
    <rect x={-45} y={-170} width={90} height={130} rx={6} fill={shirt} strokeWidth={6} />
    <circle cx={0} cy={-218} r={46} fill={WHITE} strokeWidth={6} />
    <circle cx={-15} cy={-225} r={6} fill={INK} stroke="none" />
    <circle cx={15} cy={-225} r={6} fill={INK} stroke="none" />
    <path d={sad ? "M -16 -192 Q 0 -206 16 -192" : "M -16 -198 L 16 -198"} strokeWidth={6} />
  </g>
);

export const DeleteButton: React.FC<Pos & { readonly pressed?: number }> = ({ x, y = FLOOR_Y, s = 1, pressed = 0 }) => (
  <g transform={at(x, y, s)}>
    <rect x={-150} y={-260} width={300} height={260} rx={16} fill="#5b6472" />
    <ellipse cx={0} cy={-260 + pressed * 20} rx={120} ry={46} fill={RED} />
    <rect x={-120} y={-306 + pressed * 20} width={240} height={46} fill={RED} stroke="none" />
    <ellipse cx={0} cy={-306 + pressed * 20} rx={120} ry={46} fill="#ff5a4e" />
    <text x={0} y={-296 + pressed * 20} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={WHITE} stroke="none">
      DELETE
    </text>
  </g>
);

export const Helicopter: React.FC<Pos & { readonly now: number }> = ({ x, y = 300, s = 1, now }) => (
  <g transform={at(x, y, s)}>
    <path d={`M ${-260 * Math.cos(now * 40)} -110 L ${260 * Math.cos(now * 40)} -110`} strokeWidth={10} />
    <path d="M 0 -110 L 0 -80" strokeWidth={10} />
    <path d="M -120 -80 Q -170 -80 -170 -10 Q -170 60 -60 60 L 90 60 Q 160 60 160 -10 Q 160 -80 90 -80 Z" fill={RED} />
    <path d="M -130 -60 Q -150 -30 -130 10 L -60 10 L -60 -60 Z" fill="#9fd3ff" strokeWidth={5} />
    <path d="M 150 -20 L 360 -40 L 360 0 L 150 20" fill={RED} />
    <path d={`M 360 ${-70 * Math.cos(now * 30)} L 360 ${70 * Math.cos(now * 30)}`} strokeWidth={8} />
    <path d="M -90 60 L -110 100 M 70 60 L 90 100 M -150 100 L 140 100" strokeWidth={8} />
  </g>
);

export const Limo: React.FC<Pos & { readonly wheel?: number }> = ({ x, y = FLOOR_Y, s = 1, wheel = 0 }) => (
  <g transform={at(x, y, s)}>
    <path d="M -420 -40 L -420 -120 Q -410 -140 -360 -145 L -290 -210 L 250 -210 L 320 -145 Q 420 -140 425 -100 L 425 -40 Z" fill="#1b1b1b" />
    {[-240, -60, 120].map((wx) => (
      <rect key={wx} x={wx} y={-195} width={150} height={52} rx={8} fill="#9fb4d8" strokeWidth={4} />
    ))}
    <circle cx={-190} cy={-172} r={20} fill={WHITE} strokeWidth={4} />
    <path d="M -210 -186 L -170 -186 L -176 -198 L -204 -198 Z" fill={INK} strokeWidth={2} />
    {[-290, 290].map((wx) => (
      <g key={wx} transform={`translate(${wx} -40) rotate(${wheel})`}>
        <circle r={44} fill="#333" />
        <circle r={18} fill="#ccc" />
        <path d="M -18 0 L 18 0" stroke={INK} strokeWidth={4} />
      </g>
    ))}
  </g>
);

// Box that turns red NO blocks into green YES blocks on a conveyor
export const YesMachine: React.FC<Pos & { readonly now: number; readonly running: boolean }> = ({ x, y = FLOOR_Y, s = 1, now, running }) => {
  const block = (bx: number, yes: boolean, key: string) => (
    <g key={key} transform={`translate(${bx} -210)`}>
      <rect x={-60} y={-40} width={120} height={80} rx={10} fill={yes ? GREEN : RED} strokeWidth={5} />
      <text x={0} y={16} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={WHITE} stroke="none">
        {yes ? "YES" : "NO"}
      </text>
    </g>
  );
  const t = running ? (now * 0.8) % 1 : 0;
  return (
    <g transform={at(x, y, s)}>
      <rect x={-760} y={-170} width={1520} height={30} rx={10} fill="#8a8f98" />
      {new Array(18).fill(true).map((_, i) => (
        <circle key={i} cx={-740 + i * 87} cy={-155} r={9} fill="#555" />
      ))}
      <path d="M -700 -140 L -700 0 M 700 -140 L 700 0" strokeWidth={12} />
      {running && [0, 1].map((k) => block(-700 + ((t + k * 0.5) % 1) * 460, false, `n${k}`))}
      {running && [0, 1].map((k) => block(240 + ((t + k * 0.5) % 1) * 460, true, `y${k}`))}
      <rect x={-240} y={-440} width={480} height={330} rx={24} fill="#7b4bd6" />
      <rect x={-200} y={-400} width={400} height={80} rx={12} fill={WHITE} />
      <HandText x={0} y={-360} text="NO → YES" size={50} color="#7b4bd6" />
      {[-120, 0, 120].map((gx, i) => (
        <g key={gx} transform={`translate(${gx} -220) rotate(${now * (i % 2 ? -120 : 120)})`}>
          <circle r={42} fill={GOLD} strokeWidth={5} />
          {new Array(6).fill(true).map((_, k) => (
            <rect key={k} x={-10} y={-58} width={20} height={20} fill={GOLD} strokeWidth={4} transform={`rotate(${k * 60})`} />
          ))}
          <circle r={12} fill={INK} />
        </g>
      ))}
    </g>
  );
};

export const Halo: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <ellipse cx={x} cy={y} rx={60 * s} ry={16 * s} fill="none" stroke={GOLD} strokeWidth={12 * s} />
);

export const Gates: React.FC<Pos> = ({ x, y = 780, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <path d="M -260 0 L -260 -380 M 260 0 L 260 -380" strokeWidth={22} stroke={GOLD} />
    <path d="M -260 -380 Q 0 -520 260 -380" strokeWidth={18} stroke={GOLD} />
    {[-190, -120, -50, 50, 120, 190].map((bx) => (
      <path key={bx} d={`M ${bx} 0 L ${bx} ${-380 - (130 - Math.abs(bx) * 0.6) * 0.7}`} strokeWidth={10} stroke={GOLD} />
    ))}
  </g>
);

export const Dumbbell: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -60 0 L 60 0" strokeWidth={14} />
    <rect x={-95} y={-40} width={40} height={80} rx={10} fill="#3a3a44" />
    <rect x={55} y={-40} width={40} height={80} rx={10} fill="#3a3a44" />
  </g>
);

export const Gears: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly s?: number; readonly speed?: number; readonly color?: string }> = ({
  x,
  y,
  now,
  s = 1,
  speed = 1,
  color = "#9aa7b5",
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[
      [0, 0, 110, 1],
      [180, 60, 70, -1.6],
      [-150, 90, 60, -1.8],
    ].map(([gx, gy, r, dir], i) => (
      <g key={i} transform={`translate(${gx} ${gy}) rotate(${now * 60 * speed * dir})`}>
        {new Array(10).fill(true).map((_, k) => (
          <rect key={k} x={-r * 0.16} y={-r - 22} width={r * 0.32} height={30} rx={4} fill={color} strokeWidth={4} transform={`rotate(${k * 36})`} />
        ))}
        <circle r={r} fill={color} strokeWidth={6} />
        <circle r={r * 0.3} fill={WHITE} strokeWidth={5} />
      </g>
    ))}
  </g>
);

export const Queue: React.FC<{ readonly x: number; readonly count: number; readonly gap?: number; readonly s?: number; readonly facing?: 1 | -1 }> = ({ x, count, gap = 150, s = 1 }) => (
  <g>
    {new Array(count).fill(true).map((_, i) => (
      <QueuePerson key={i} x={x + i * gap} s={s} color={["#e8372c", "#2f9e44", "#ff8a3d", "#7b4bd6", "#1f63c6", "#c2185b"][i % 6]} />
    ))}
  </g>
);

const QueuePerson: React.FC<{ readonly x: number; readonly s: number; readonly color: string }> = ({ x, s, color }) => (
  <g transform={at(x, FLOOR_Y, s)}>
    <path d="M -14 -97 L -34 0 M 14 -97 L 34 0" strokeWidth={6 / s} />
    <path d="M -40 -195 L -70 -110 M 40 -195 L 70 -110" strokeWidth={6 / s} />
    <rect x={-48} y={-218} width={96} height={125} rx={6} fill={color} strokeWidth={6 / s} />
    <circle cx={0} cy={-270} r={48} fill={WHITE} strokeWidth={6 / s} />
    <circle cx={-16} cy={-278} r={6} fill={INK} stroke="none" />
    <circle cx={16} cy={-278} r={6} fill={INK} stroke="none" />
    <path d="M -16 -246 L 16 -246" strokeWidth={6 / s} />
  </g>
);

export const HeartPlus: React.FC<{ readonly x: number; readonly y: number; readonly t: number }> = ({ x, y, t }) =>
  t <= 0 || t >= 1 ? null : (
    <g transform={`translate(${x} ${y - t * 160})`} opacity={1 - t}>
      <path d="M 0 14 C -36 -10 -22 -38 0 -22 C 22 -38 36 -10 0 14 Z" fill={RED} strokeWidth={4} />
      <HandText x={46} y={-8} text="+1" size={40} color={RED} />
    </g>
  );

export const fadeOut = (now: number, a: number, d = 0.3) => ramp(now, a, a + d, 1, 0);
