// Sets and small props for Part 4 (v2): friction, and how extreme wealth deletes it
import React from "react";
import { random } from "remotion";
import { Cloud, HandText } from "../../ExtremeWealth/lib/draw";
import { FLOOR_Y, GOLD, INK, RED, TITLE_FONT, WHITE, ramp } from "../../ExtremeWealth/lib/theme";

// Vertical gradient rect over any region (for sets wider or taller than one frame)
export const GradRect: React.FC<{ readonly id: string; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly top: string; readonly bottom: string }> = ({
  id,
  x,
  y,
  w,
  h,
  top,
  bottom,
}) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={top} />
        <stop offset="100%" stopColor={bottom} />
      </linearGradient>
    </defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} stroke="none" />
  </>
);

// One comic-strip panel of a wide set: its own wall + floor, contents clipped to the panel
export const Panel: React.FC<{
  readonly id: string;
  readonly x: number;
  readonly w: number;
  readonly top: string;
  readonly bottom: string;
  readonly floor: string;
  readonly stripe?: string;
  readonly children?: React.ReactNode;
}> = ({ id, x, w, top, bottom, floor, stripe, children }) => (
  <g>
    <defs>
      <clipPath id={`${id}-clip`}>
        <rect x={x} y={-120} width={w} height={1320} />
      </clipPath>
    </defs>
    <g clipPath={`url(#${id}-clip)`}>
      <GradRect id={`${id}-bg`} x={x} y={-120} w={w} h={FLOOR_Y + 120} top={top} bottom={bottom} />
      <rect x={x} y={FLOOR_Y} width={w} height={300} fill={floor} stroke="none" />
      {stripe && <rect x={x} y={FLOOR_Y + 34} width={w} height={10} fill={stripe} stroke="none" />}
      <path d={`M ${x} ${FLOOR_Y} L ${x + w} ${FLOOR_Y}`} strokeWidth={6} />
      {children}
    </g>
  </g>
);

// White gutter between two comic panels
export const Gutter: React.FC<{ readonly x: number }> = ({ x }) => (
  <g>
    <rect x={x - 18} y={-120} width={36} height={1320} fill={WHITE} stroke="none" />
    <path d={`M ${x - 18} -120 L ${x - 18} 1200 M ${x + 18} -120 L ${x + 18} 1200`} strokeWidth={8} />
  </g>
);

// Open-top car body drawn in front of a driver figure; ground at (x, y)
export const Convertible: React.FC<{ readonly x: number; readonly y?: number; readonly s?: number; readonly color?: string }> = ({ x, y = FLOOR_Y, s = 1, color = "#e8372c" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 90 -185 L 130 -250" strokeWidth={10} stroke="#9fd3ff" />
    <path d="M 90 -185 L 130 -250" strokeWidth={4} />
    <path d="M -270 -60 L -270 -150 Q -262 -182 -210 -186 L 200 -186 Q 262 -182 272 -140 L 272 -60 Z" fill={color} />
    <circle cx={250} cy={-120} r={12} fill="#fff4b0" strokeWidth={4} />
    <path d="M -230 -130 L 210 -130" strokeWidth={4} opacity={0.5} />
    {[-165, 165].map((wx) => (
      <g key={wx} transform={`translate(${wx} -48)`}>
        <circle r={48} fill={INK} />
        <circle r={20} fill="#d9d9d9" strokeWidth={4} />
      </g>
    ))}
  </g>
);

// Everyman sitting on the floor, knees up (FloorSitter with his blue cap)
export const CapSitter: React.FC<{ readonly x: number; readonly y?: number; readonly s?: number; readonly sad?: boolean }> = ({ x, y = FLOOR_Y, s = 1, sad = true }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -20 -40 L -60 -90 L -80 0 M 20 -40 L 60 -90 L 80 0" strokeWidth={6} />
      <path d="M -40 -150 L -70 -60 M 40 -150 L 70 -60" strokeWidth={6} />
      <rect x={-45} y={-170} width={90} height={130} rx={6} fill="#1f63c6" strokeWidth={6} />
      <circle cx={0} cy={-218} r={46} fill={WHITE} strokeWidth={6} />
      <circle cx={-15} cy={-225} r={6} fill={INK} stroke="none" />
      <circle cx={15} cy={-225} r={6} fill={INK} stroke="none" />
      <path d={sad ? "M -16 -192 Q 0 -206 16 -192" : "M -16 -198 L 16 -198"} strokeWidth={6} />
      <path d="M -45 -232 Q -44 -284 0 -286 Q 44 -284 45 -232 Z" fill="#1f63c6" strokeWidth={6} />
      <path d="M 20 -236 L 92 -232 Q 95 -224 85 -222 L 20 -226 Z" fill="#1f63c6" strokeWidth={5} />
    </g>
  );

// Ticket booth with a little window and sign
export const TicketBooth: React.FC<{ readonly x: number; readonly y?: number; readonly s?: number }> = ({ x, y = FLOOR_Y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-130} y={-380} width={260} height={380} rx={10} fill="#5aa9e6" />
    <rect x={-90} y={-300} width={180} height={120} rx={8} fill="#dff3ff" strokeWidth={5} />
    <path d="M -90 -180 L 90 -180" strokeWidth={10} />
    <rect x={-150} y={-450} width={300} height={70} rx={12} fill={WHITE} />
    <text x={0} y={-402} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={42} fill={RED} stroke="none">
      TICKETS
    </text>
  </g>
);

// A keyboard key that gets pressed (0 → 1)
export const DeleteKey: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly pressed?: number }> = ({ x, y, s = 1, pressed = 0 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-130} y={-50} width={260} height={120} rx={22} fill="#5b6472" />
      <rect x={-120} y={-70 + pressed * 22} width={240} height={110} rx={20} fill="#eef1f6" />
      <text x={0} y={-2 + pressed * 22} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={52} fill={RED} stroke="none">
        DELETE
      </text>
    </g>
  );

// A deterministic street of buildings spanning [x0, x1] with a sky, lamps and a pavement
export const StreetStrip: React.FC<{ readonly id: string; readonly x0: number; readonly x1: number; readonly now: number }> = ({ id, x0, x1, now }) => {
  const count = Math.ceil((x1 - x0) / 190);
  return (
    <g>
      <GradRect id={id} x={x0 - 80} y={-80} w={x1 - x0 + 160} h={FLOOR_Y + 80} top="#ffd27a" bottom="#ff8c69" />
      <circle cx={x0 + 1500} cy={250} r={130} fill="#fff1b8" stroke="none" opacity={0.9} />
      {[0, 1, 2].map((i) => (
        <Cloud key={i} x={x0 + 420 + i * 1100 + ((now * 12) % 300)} y={150 + (i % 2) * 40} scale={0.42} fill="#ffe7c9" stroke="none" />
      ))}
      {new Array(count).fill(true).map((_, i) => {
        const h = 260 + random(`${id}h${i}`) * 180;
        return <rect key={`f${i}`} x={x0 - 40 + i * 190} y={FLOOR_Y - h} width={150 + random(`${id}w${i}`) * 40} height={h} fill="#ffb088" stroke="none" />;
      })}
      {new Array(Math.ceil(count / 3)).fill(true).map((_, i) => {
        const bx = x0 - 60 + i * 560 + random(`${id}n${i}`) * 80;
        const h = 480 + random(`${id}nh${i}`) * 140;
        const w = 230;
        return (
          <g key={`n${i}`}>
            <rect x={bx} y={FLOOR_Y - h} width={w} height={h} fill={i % 2 ? "#f36f55" : "#f7875f"} strokeWidth={5} />
            {new Array(Math.floor((h - 60) / 90)).fill(true).map((__, row) =>
              [0, 1].map((col) => (
                <rect
                  key={`${row}-${col}`}
                  x={bx + 35 + col * (w / 2 - 15)}
                  y={FLOOR_Y - h + 50 + row * 90}
                  width={w / 2 - 60}
                  height={50}
                  rx={6}
                  fill={(row + col + i) % 3 === 0 ? "#ffe9a8" : "#ffd0b0"}
                  strokeWidth={4}
                />
              )),
            )}
          </g>
        );
      })}
      <rect x={x0 - 80} y={FLOOR_Y} width={x1 - x0 + 160} height={300} fill="#e7c3a1" stroke="none" />
      <rect x={x0 - 80} y={FLOOR_Y + 34} width={x1 - x0 + 160} height={10} fill="#d6a987" stroke="none" />
      <path d={`M ${x0 - 80} ${FLOOR_Y} L ${x1 + 80} ${FLOOR_Y}`} strokeWidth={6} />
    </g>
  );
};

// Chalk writing that wipes on left → right
export const Chalk: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly now: number;
  readonly at: number;
  readonly size?: number;
  readonly id: string;
  readonly color?: string;
  readonly opacity?: number;
}> = ({ x, y, text, now, at, size = 60, id, color = "#f4f4ea", opacity = 1 }) => {
  const p = ramp(now, at, at + 0.6);
  if (p <= 0 || opacity <= 0) {
    return null;
  }
  return (
    <g opacity={opacity}>
      <defs>
        <clipPath id={id}>
          <rect x={x - 700} y={y - size} width={1400 * p} height={size * 2} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <HandText x={x} y={y} text={text} size={size} color={color} />
      </g>
    </g>
  );
};

// Little chalk stick people (for "other people exist")
export const ChalkPeople: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly opacity: number }> = ({ x, y, s = 1, opacity }) =>
  opacity <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity} stroke="#f4f4ea" strokeWidth={5}>
      {[-70, 0, 70].map((dx) => (
        <g key={dx} transform={`translate(${dx} 0)`}>
          <circle cx={0} cy={-50} r={14} />
          <path d="M 0 -36 L 0 0 M 0 -26 L -16 -10 M 0 -26 L 16 -10 M 0 0 L -12 24 M 0 0 L 12 24" />
        </g>
      ))}
    </g>
  );

// Chalk globe doodle
export const ChalkGlobe: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly opacity: number; readonly spin: number }> = ({ x, y, r, opacity, spin }) =>
  opacity <= 0 ? null : (
    <g opacity={opacity} stroke="#f4f4ea" strokeWidth={5}>
      <circle cx={x} cy={y} r={r} />
      <ellipse cx={x} cy={y} rx={r * Math.abs(Math.cos(spin))} ry={r} />
      <path d={`M ${x - r} ${y} L ${x + r} ${y} M ${x - r * 0.85} ${y - r * 0.5} L ${x + r * 0.85} ${y - r * 0.5} M ${x - r * 0.85} ${y + r * 0.5} L ${x + r * 0.85} ${y + r * 0.5}`} />
    </g>
  );

// A small heart that travels along an arc from (x1, y1) to (x2, y2) as t goes 0 → 1
export const FlyingHeart: React.FC<{ readonly x1: number; readonly y1: number; readonly x2: number; readonly y2: number; readonly t: number; readonly s?: number; readonly arc?: number }> = ({ x1, y1, x2, y2, t, s = 1, arc = 140 }) => {
  if (t <= 0 || t >= 1) {
    return null;
  }
  const x = x1 + (x2 - x1) * t;
  const y = y1 + (y2 - y1) * t - Math.sin(t * Math.PI) * arc;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (0.7 + 0.3 * Math.sin(t * Math.PI))})`} opacity={ramp(t, 0.85, 1, 1, 0)}>
      <path d="M 0 14 C -36 -10 -22 -38 0 -22 C 22 -38 36 -10 0 14 Z" fill={RED} strokeWidth={4} />
    </g>
  );
};

// Red-carpet strip that rolls out to the right (0 → 1)
export const RedCarpet: React.FC<{ readonly x: number; readonly w: number; readonly roll: number }> = ({ x, w, roll }) =>
  roll <= 0 ? null : (
    <g>
      <rect x={x} y={FLOOR_Y - 4} width={w * roll} height={34} fill="#c62839" strokeWidth={5} />
      <circle cx={x + w * roll} cy={FLOOR_Y + 12} r={roll < 1 ? 22 : 0} fill="#a51f30" strokeWidth={5} />
    </g>
  );

// Velvet rope stanchion
export const Stanchion: React.FC<{ readonly x: number }> = ({ x }) => (
  <g>
    <path d={`M ${x} ${FLOOR_Y} L ${x} ${FLOOR_Y - 140}`} stroke={GOLD} strokeWidth={12} />
    <circle cx={x} cy={FLOOR_Y - 148} r={14} fill={GOLD} strokeWidth={4} />
    <ellipse cx={x} cy={FLOOR_Y - 4} rx={36} ry={10} fill={GOLD} strokeWidth={4} />
  </g>
);
