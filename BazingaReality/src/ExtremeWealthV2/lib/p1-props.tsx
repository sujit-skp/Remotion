// Props and sets for ExtremeWealthV2 Part 1 (Hook, Intro, Ground Rule)
import React from "react";
import { random } from "remotion";
import { Cloud, HandText, Title } from "../../ExtremeWealth/lib/draw";
import { FLOOR_Y, GOLD, H, INK, RED, W, WHITE, ramp } from "../../ExtremeWealth/lib/theme";

const PAD = 80;

// Full-frame colour wash (darkness, flashes) in screen space
export const FULL = (color: string, opacity: number) =>
  opacity <= 0 ? null : <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={color} stroke="none" opacity={opacity} />;

// Piecewise-linear position over time: keys are [time, value]; `moving` is true between two different values
export const track = (now: number, keys: readonly (readonly [number, number])[]) => {
  if (now <= keys[0][0]) {
    return { v: keys[0][1], moving: false };
  }
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i];
    const [t0, v0] = keys[i - 1];
    if (now <= t1) {
      return { v: ramp(now, t0, t1, v0, v1), moving: v0 !== v1 };
    }
  }
  return { v: keys[keys.length - 1][1], moving: false };
};

// Wide warm city street for the hook. Set spans x 0 → STREET_W.
// Landmarks: bench 700, the line 1200, the door 1800, the VIP club 2450–3050.
export const STREET_W = 3400;
export const DOOR_X = 1800;
export const CLUB_X = 2750;

const FAR = new Array(20).fill(true).map((_, i) => [i * 175 - 40 + random(`ew2p1-fx${i}`) * 40, 260 + random(`ew2p1-fh${i}`) * 180, 140 + random(`ew2p1-fw${i}`) * 60] as const);

export const WideStreet: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <defs>
      <linearGradient id="ew2p1-street-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffd27a" />
        <stop offset="100%" stopColor="#ff8c69" />
      </linearGradient>
    </defs>
    <rect x={-PAD} y={-PAD} width={STREET_W + PAD * 2} height={H + PAD * 2} fill="url(#ew2p1-street-sky)" stroke="none" />
    <circle cx={1500} cy={250} r={130} fill="#fff1b8" stroke="none" opacity={0.9} />
    <Cloud x={420 + ((now * 12) % 300)} y={170} scale={0.45} fill="#ffe7c9" stroke="none" />
    <Cloud x={1120 - ((now * 8) % 260)} y={120} scale={0.35} fill="#ffe7c9" stroke="none" />
    <Cloud x={2400 + ((now * 10) % 260)} y={150} scale={0.42} fill="#ffe7c9" stroke="none" />
    {FAR.map(([x, h, w]) => (
      <rect key={x} x={x} y={FLOOR_Y - h} width={w} height={h} fill="#ffb088" stroke="none" />
    ))}
    {/* Near buildings with windows */}
    {(
      [
        [-40, 520, 260, "#f7875f"],
        [260, 600, 220, "#f36f55"],
        [1380, 560, 200, "#f7875f"],
        [1620, 640, 360, "#f36f55"],
        [2060, 520, 260, "#f7875f"],
      ] as const
    ).map(([x, h, w, c]) => (
      <g key={x}>
        <rect x={x} y={FLOOR_Y - h} width={w} height={h} fill={c} strokeWidth={5} />
        {new Array(Math.floor((h - 60) / 90)).fill(true).map((_, row) =>
          [0, 1].map((col) =>
            x === 1620 && row > 1 ? null : (
              <rect
                key={`${row}-${col}`}
                x={x + 40 + col * (w / 2 - 20)}
                y={FLOOR_Y - h + 50 + row * 90}
                width={w / 2 - 70}
                height={50}
                rx={6}
                fill={(row + col + x) % 3 === 0 ? "#ffe9a8" : "#ffd0b0"}
                strokeWidth={4}
              />
            ),
          ),
        )}
      </g>
    ))}
    {/* Street lamps */}
    {[1010, 2320].map((x) => (
      <g key={x}>
        <path d={`M ${x} ${FLOOR_Y} L ${x} ${FLOOR_Y - 330} Q ${x} ${FLOOR_Y - 370} ${x + 40} ${FLOOR_Y - 370}`} strokeWidth={8} />
        <ellipse cx={x + 52} cy={FLOOR_Y - 362} rx={22} ry={12} fill="#fff1b8" />
      </g>
    ))}
    <ClubFront now={now} />
    <rect x={-PAD} y={FLOOR_Y} width={STREET_W + PAD * 2} height={H - FLOOR_Y + PAD} fill="#e7c3a1" stroke="none" />
    <rect x={-PAD} y={FLOOR_Y + 34} width={STREET_W + PAD * 2} height={10} fill="#d6a987" stroke="none" />
    <path d={`M ${-PAD} ${FLOOR_Y} L ${STREET_W + PAD} ${FLOOR_Y}`} strokeWidth={6} />
  </g>
);

// Pink VIP club facade with a flashing sign and a velvet rope
const ClubFront: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <rect x={2450} y={FLOOR_Y - 800} width={640} height={800} fill="#ff86c0" strokeWidth={6} />
    <rect x={2450} y={FLOOR_Y - 800} width={640} height={40} fill="#e2559d" strokeWidth={6} />
    <rect x={2590} y={FLOOR_Y - 470} width={360} height={470} rx={10} fill="#3a1030" />
    <rect x={2590} y={FLOOR_Y - 760} width={360} height={130} rx={18} fill={INK} />
    <HandText x={2770} y={FLOOR_Y - 692} text="VIP" size={100} color={GOLD} opacity={0.75 + 0.25 * Math.sin(now * 10)} />
    {[2490, 3050].map((x) => (
      <rect key={x} x={x - 20} y={FLOOR_Y - 420} width={40} height={420} fill="#e2559d" strokeWidth={5} />
    ))}
    {/* Velvet rope */}
    <path d={`M 2440 ${FLOOR_Y} L 2440 760`} strokeWidth={12} />
    <circle cx={2440} cy={750} r={16} fill={GOLD} />
    <path d="M 2440 770 Q 2510 830 2580 775" stroke={RED} strokeWidth={14} />
  </g>
);

// Big side-profile head with an x-ray window where the brain sits (brain centre about (cx, cy))
export const HeadProfile: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly xray: number; readonly children?: React.ReactNode }> = ({
  x,
  y,
  s = 1,
  xray,
  children,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path
      d="M -230 440 L -230 300 Q -370 240 -370 10 Q -370 -280 -30 -300 Q 330 -310 370 -30 L 450 100 L 380 130 L 390 220 Q 390 300 270 300 L 220 300 L 220 440 Z"
      fill="#ffe0c7"
      strokeWidth={8}
    />
    <circle cx={0} cy={-30} r={210} fill="#d7ecff" strokeWidth={6} opacity={xray} />
    <circle cx={0} cy={-30} r={225} fill="none" stroke="#8fd3ff" strokeWidth={6} opacity={xray * 0.6} strokeDasharray="18 14" />
    <g opacity={xray}>{children}</g>
  </g>
);

// A puff of smoke with "POOF" as a tag disappears (t 0 → 1)
export const Poof: React.FC<{ readonly x: number; readonly y: number; readonly t: number }> = ({ x, y, t }) =>
  t <= 0 || t >= 1 ? null : (
    <g opacity={1 - t}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i / 6) * Math.PI * 2;
        return <circle key={i} cx={x + Math.cos(a) * (40 + t * 90)} cy={y + Math.sin(a) * (25 + t * 50)} r={34 - t * 16} fill="#f1f1f1" strokeWidth={4} />;
      })}
      <Title x={x} y={y} text="POOF" size={54} color={WHITE} scale={0.8 + t * 0.4} />
    </g>
  );

// A chalkboard eraser (drawn at its centre)
export const Eraser: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) rotate(-8)`}>
    <rect x={-90} y={-40} width={180} height={80} rx={12} fill="#c47a45" strokeWidth={6} />
    <rect x={-90} y={10} width={180} height={30} rx={8} fill="#e9e3d5" strokeWidth={5} />
  </g>
);

// Chalk-style text that writes on from left to right
export const Chalk: React.FC<{ readonly id: string; readonly x: number; readonly y: number; readonly text: string; readonly now: number; readonly at: number; readonly size?: number; readonly opacity?: number }> = ({
  id,
  x,
  y,
  text,
  now,
  at,
  size = 64,
  opacity = 1,
}) => {
  const p = ramp(now, at, at + 0.5);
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
        <HandText x={x} y={y} text={text} size={size} color="#f4f4ea" />
      </g>
    </g>
  );
};

// Tiny golden mansion that glows on the globe ("being rich")
export const GoldSpot: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly glow: number }> = ({ x, y, s = 1, glow }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={60 + 20 * glow} fill="#fff1a8" stroke="none" opacity={0.5 * glow} />
      <rect x={-26} y={-24} width={52} height={34} fill={GOLD} strokeWidth={4} />
      <path d="M -34 -24 L 0 -50 L 34 -24 Z" fill="#e76f51" strokeWidth={4} />
      <rect x={-7} y={-6} width={14} height={16} fill="#8d5a3b" strokeWidth={3} />
    </g>
  );
