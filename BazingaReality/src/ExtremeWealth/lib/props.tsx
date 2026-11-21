import React from "react";
import { HandText, Title } from "./draw";
import { BLUE, FLOOR_Y, GOLD, GREEN, INK, RED, WHITE } from "./theme";

type Pos = { readonly x: number; readonly y?: number; readonly scale?: number };

const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

export const Bench: React.FC<Pos> = ({ x, y = FLOOR_Y, scale = 1 }) => (
  <g transform={at(x, y, scale)}>
    <rect x={-200} y={-150} width={400} height={26} rx={8} fill="#b06a3b" />
    <rect x={-200} y={-100} width={400} height={30} rx={8} fill="#c47a45" />
    {[-160, 160].map((lx) => (
      <path key={lx} d={`M ${lx} -70 L ${lx} 0`} strokeWidth={12} />
    ))}
  </g>
);

export const Door: React.FC<Pos & { readonly open?: number; readonly sign?: string }> = ({ x, y = FLOOR_Y, scale = 1, open = 0, sign }) => (
  <g transform={at(x, y, scale)}>
    <rect x={-150} y={-500} width={300} height={500} fill="#3b2a20" />
    <g transform={`translate(-150 0) scale(${1 - open * 0.8} 1) translate(150 0)`}>
      <rect x={-150} y={-500} width={300} height={500} fill="#c98a4b" />
      <rect x={-110} y={-455} width={220} height={190} rx={8} />
      <rect x={-110} y={-230} width={220} height={190} rx={8} />
      <circle cx={112} cy={-250} r={14} fill={INK} />
    </g>
    <path d="M -150 0 L -150 -500 L 150 -500 L 150 0" strokeWidth={9} />
    {sign && (
      <g transform="rotate(-4)">
        <path d="M -60 -380 L 0 -420 L 60 -380" strokeWidth={4} />
        <rect x={-100} y={-380} width={200} height={80} rx={10} fill={WHITE} />
        <HandText x={0} y={-338} text={sign} size={50} color={RED} />
      </g>
    )}
  </g>
);

export const Globe: React.FC<Pos & { readonly now: number; readonly id: string }> = ({ x, y = 540, scale = 1, now, id }) => {
  const spin = (now * 90) % 800;
  const blobs = [
    "M 60 -120 Q 120 -200 210 -160 Q 260 -80 200 0 Q 120 40 80 -30 Z",
    "M 330 -210 Q 420 -240 470 -170 Q 450 -100 380 -110 Q 320 -140 330 -210 Z",
    "M 420 20 Q 520 -20 580 60 Q 560 160 470 150 Q 400 100 420 20 Z",
    "M 620 -180 Q 720 -210 760 -120 Q 730 -40 650 -60 Q 600 -110 620 -180 Z",
    "M 180 100 Q 250 80 290 140 Q 270 210 210 200 Q 160 160 180 100 Z",
  ];
  return (
    <g transform={at(x, y, scale)}>
      <defs>
        <clipPath id={id}>
          <circle r={250} />
        </clipPath>
      </defs>
      <circle r={250} fill="#8fd0ff" stroke="none" />
      <g clipPath={`url(#${id})`}>
        {[-800, 0].map((o) => (
          <g key={o} transform={`translate(${spin + o - 400} 0)`}>
            {blobs.map((d) => (
              <path key={d} d={d} fill={GREEN} strokeWidth={5} />
            ))}
          </g>
        ))}
      </g>
      <circle r={250} strokeWidth={7} />
    </g>
  );
};

export const Gift: React.FC<Pos & { readonly lid?: number; readonly tag?: string }> = ({ x, y = FLOOR_Y, scale = 1, lid = 0, tag }) => (
  <g transform={at(x, y, scale)}>
    <rect x={-150} y={-222} width={300} height={222} fill={RED} />
    <rect x={-15} y={-222} width={30} height={222} fill={GOLD} />
    <g transform={`translate(${lid * 300} ${-lid * 360}) rotate(${lid * 40} 0 -250)`}>
      <rect x={-170} y={-272} width={340} height={60} fill={RED} />
      <rect x={-15} y={-272} width={30} height={60} fill={GOLD} />
      <path d="M 0 -272 Q -50 -332 -70 -282 Q -40 -262 0 -272 Z" fill={GOLD} />
      <path d="M 0 -272 Q 50 -332 70 -282 Q 40 -262 0 -272 Z" fill={GOLD} />
    </g>
    {tag && lid < 0.2 && (
      <g transform="translate(200 -170) rotate(8)">
        <path d="M -50 -30 L -80 -60" strokeWidth={4} />
        <rect x={-70} y={-34} width={150} height={68} rx={8} fill={WHITE} />
        <HandText x={5} y={2} text={tag} size={46} />
      </g>
    )}
  </g>
);

export const Car: React.FC<Pos & { readonly color?: string; readonly flip?: boolean; readonly wheelSpin?: number }> = ({
  x,
  y = FLOOR_Y,
  scale = 1,
  color = RED,
  flip = false,
  wheelSpin = 0,
}) => (
  <g transform={`${at(x, y, scale)} scale(${flip ? -1 : 1} 1)`}>
    <path d="M -210 -40 L -210 -110 Q -200 -130 -150 -135 L -90 -200 Q -70 -215 20 -215 Q 80 -215 110 -190 L 160 -135 Q 215 -130 220 -95 L 220 -40 Z" fill={color} />
    <path d="M -70 -190 L -115 -140 L -10 -140 L -10 -195 Q -50 -196 -70 -190 Z" fill="#cdeaff" strokeWidth={5} />
    <path d="M 10 -195 L 10 -140 L 125 -140 L 95 -180 Q 70 -196 10 -195 Z" fill="#cdeaff" strokeWidth={5} />
    <circle cx={200} cy={-95} r={10} fill="#fff4b0" strokeWidth={4} />
    {[-130, 130].map((wx) => (
      <g key={wx} transform={`translate(${wx} -40) rotate(${wheelSpin})`}>
        <circle r={42} fill={INK} />
        <circle r={18} fill="#d9d9d9" strokeWidth={4} />
        <path d="M -18 0 L 18 0" stroke={INK} strokeWidth={4} />
      </g>
    ))}
  </g>
);

export const House: React.FC<Pos & { readonly color?: string; readonly big?: boolean }> = ({ x, y = FLOOR_Y, scale = 1, color = "#ffd166", big = false }) => (
  <g transform={at(x, y, scale)}>
    {big && <rect x={-330} y={-330} width={200} height={330} fill={color} />}
    {big && <rect x={130} y={-330} width={200} height={330} fill={color} />}
    <rect x={-150} y={-300} width={300} height={300} fill={color} />
    <path d={big ? "M -350 -330 L 0 -560 L 350 -330 Z" : "M -180 -300 L 0 -450 L 180 -300 Z"} fill="#e76f51" />
    <rect x={-40} y={-140} width={80} height={140} fill="#8d5a3b" />
    {[-100, 100].map((wx) => (
      <rect key={wx} x={wx - 35} y={-250} width={70} height={60} fill="#cdeaff" strokeWidth={5} />
    ))}
    {big &&
      [-230, 230].map((wx) => [-280, -170].map((wy) => <rect key={`${wx}${wy}`} x={wx - 35} y={wy} width={70} height={60} fill="#cdeaff" strokeWidth={5} />))}
  </g>
);

// Folded shirt held by the butler (local coords at the hand)
export const FoldedShirt: React.FC = () => (
  <g transform="translate(20 -10)">
    <rect x={-45} y={-40} width={90} height={40} rx={6} fill="#9ad0ff" />
    <path d="M -15 -40 L 0 -28 L 15 -40" strokeWidth={4} />
  </g>
);

// Old-school monitor with a screen area that children draw into
export const Monitor: React.FC<Pos & { readonly children?: React.ReactNode; readonly screen?: string }> = ({
  x,
  y = 480,
  scale = 1,
  screen = "#101a3a",
  children,
}) => (
  <g transform={at(x, y, scale)}>
    <rect x={-420} y={-280} width={840} height={520} rx={30} fill="#e7e2d6" strokeWidth={8} />
    <rect x={-380} y={-245} width={760} height={440} rx={16} fill={screen} strokeWidth={6} />
    <g>{children}</g>
    <path d="M -80 240 L -120 330 L 120 330 L 80 240" fill="#d4cdbd" strokeWidth={7} />
  </g>
);

export const Magnifier: React.FC<{ readonly scale?: number }> = ({ scale = 1 }) => (
  <g transform={`scale(${scale})`}>
    <path d="M 0 0 L 40 -40" strokeWidth={14} stroke="#8a5a3c" />
    <circle cx={75} cy={-75} r={50} fill="#dff4ff" fillOpacity={0.6} strokeWidth={9} />
  </g>
);

export const BallotBox: React.FC<Pos> = ({ x, y = FLOOR_Y, scale = 1 }) => (
  <g transform={at(x, y, scale)}>
    <rect x={-120} y={-200} width={240} height={200} rx={8} fill={BLUE} />
    <rect x={-60} y={-205} width={120} height={14} rx={6} fill={INK} />
    <path d="M -30 -230 L -30 -198 L 40 -198 L 40 -240 Z" fill={WHITE} strokeWidth={4} />
    <HandText x={0} y={-100} text="VOTE" size={60} color={WHITE} />
  </g>
);

// A bar chart with a face — "the data"
export const ChartBuddy: React.FC<Pos & { readonly shrug?: number }> = ({ x, y = FLOOR_Y, scale = 1, shrug = 0 }) => {
  const arm = shrug * 60;
  return (
    <g transform={at(x, y, scale)}>
      <path d="M -40 -70 L -60 0 M 40 -70 L 60 0" />
      <rect x={-130} y={-360} width={260} height={290} rx={12} fill={WHITE} />
      {[
        [-95, 120, "#4aa3ff"],
        [-35, 190, "#ff8a3d"],
        [25, 150, GREEN],
      ].map(([bx, h, c]) => (
        <rect key={bx as number} x={bx as number} y={-90 - (h as number)} width={48} height={h as number} fill={c as string} strokeWidth={4} />
      ))}
      <circle cx={-40} cy={-300} r={7} fill={INK} stroke="none" />
      <circle cx={40} cy={-300} r={7} fill={INK} stroke="none" />
      <path d="M -20 -275 L 20 -275" />
      <path d={`M -130 -200 L -200 ${-200 - arm} L -230 ${-240 - arm}`} />
      <path d={`M 130 -200 L 200 ${-200 - arm} L 230 ${-240 - arm}`} />
    </g>
  );
};

export const Microscope: React.FC<Pos> = ({ x, y = FLOOR_Y, scale = 1 }) => (
  <g transform={at(x, y, scale)}>
    <rect x={-110} y={-30} width={220} height={30} rx={8} fill="#5a6ad6" />
    <path d="M 50 -30 Q 70 -150 0 -230" strokeWidth={26} stroke="#5a6ad6" />
    <path d="M 50 -30 Q 70 -150 0 -230" strokeWidth={10} stroke="#8f9cf0" />
    <rect x={-60} y={-310} width={70} height={130} rx={10} fill="#e7e2d6" transform="rotate(-25 -25 -245)" />
    <rect x={-80} y={-110} width={120} height={18} rx={5} fill="#d9d9d9" />
  </g>
);

export const DramaMask: React.FC<{ readonly sad?: boolean }> = ({ sad = false }) => (
  <g>
    <path d="M -70 -60 Q 0 -90 70 -60 Q 80 40 0 80 Q -80 40 -70 -60 Z" fill={sad ? "#9ad0ff" : GOLD} />
    <path d="M -45 -25 Q -30 -40 -15 -25 M 15 -25 Q 30 -40 45 -25" strokeWidth={6} />
    <path d={sad ? "M -30 40 Q 0 15 30 40" : "M -30 20 Q 0 50 30 20"} strokeWidth={6} />
  </g>
);

// A floating label with a little card behind it
export const Tag: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly scale?: number;
  readonly color?: string;
  readonly bg?: string;
  readonly size?: number;
  readonly rotate?: number;
}> = ({ x, y, text, scale = 1, color = INK, bg = WHITE, size = 48, rotate = 0 }) => {
  if (scale < 0.01) {
    return null;
  }
  const w = text.length * size * 0.5 + 50;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <rect x={-w / 2} y={-size * 0.75} width={w} height={size * 1.5} rx={14} fill={bg} strokeWidth={5} />
      <HandText x={0} y={2} text={text} size={size} color={color} />
    </g>
  );
};

export const BigNo: React.FC<{ readonly x: number; readonly y: number; readonly scale: number; readonly size?: number }> = ({ x, y, scale, size = 300 }) =>
  scale < 0.01 ? null : <Title x={x} y={y} text="NO" size={size} color={RED} scale={scale} rotate={-4} />;
