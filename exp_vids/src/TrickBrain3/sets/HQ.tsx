// BRAIN HQ — the control room inside Hero's head (world 2600 x 1080, floor at FLOOR_Y = 950).
//
// Layout left -> right (x = HQ_X.*):  nap pod 230 · planning board 660 (neon sign above it) · eye windows 1080/1520
// (high on the back wall) · big screen 1300 with a low console under it · alarm (siren 1890 hanging from the ceiling, the
// tiny red Amygdala at 1820 and his big red button at 1945) · levers 2200 (ESCAPE pulls left, WORK pulls right) ·
// energy meter 2440 (wall) + coin jar 2480 (floor). Every fixture sits >= 95 px inside the camera limits, so any SafeShot
// framing that shows a fixture shows it >= 60 px inside the frame.
//
// Camera: use SafeShot (../view) with worldW = HQ_W. At zoom 1 the focus x can go 880..1720 (fy must be 540);
// at zoom 1.3, 658..1942; at 1.6, 520..2080. HQ_VIEW has ready framings for each fixture.
// The Brain mascot is NOT drawn here — place it as a child (feet on FLOOR_Y, scale ~0.8–1.4).
// Everything passed as `children` is drawn in front, in world coordinates.
import React from "react";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { HandText } from "../../ExtremeWealth/lib/draw";
import { FLOOR_Y, GOLD, GREEN, H, INK, PURPLE, RED, TITLE_FONT, WHITE } from "../../ExtremeWealth/lib/theme";
import { Check } from "../../TrickBrain/part1/props";
import { Amygdala } from "../../TrickBrain/part2/props";
import { Pillow } from "../../TrickBrain/part5/props";
import { useSid } from "../view";
import { CANDY, CANDY_LIGHT, HQ_FLOOR, HQ_FLOOR_DARK, HQ_PURPLE, HQ_RIM, HQ_SKULL, HQ_WALL, NEON } from "../palette";

export const HQ_W = 2600;

// x positions of every fixture (world coordinates)
export const HQ_X = {
  pod: 230,
  board: 660,
  neon: 660,
  eyeL: 1080,
  eyeR: 1520,
  screen: 1300,
  console: 1300,
  // where a negotiation table / centre-stage props go (in front of the screen)
  table: 1300,
  amygdala: 1820,
  button: 1945,
  siren: 1890,
  levers: 2200,
  escapeLever: 2140,
  workLever: 2260,
  meter: 2440,
  jar: 2480,
} as const;

// The eye windows (world circles) and the big screen (world rect, exactly 16:9)
export const HQ_EYE_Y = 240;
export const HQ_EYE_R = 135;
export const HQ_EYES = {
  left: { x: HQ_X.eyeL, y: HQ_EYE_Y, r: HQ_EYE_R },
  right: { x: HQ_X.eyeR, y: HQ_EYE_Y, r: HQ_EYE_R },
} as const;
export const HQ_SCREEN = { x: HQ_X.screen - 304, y: 450, w: 608, h: 342, rx: 14 } as const;
// `screen` children are drawn in 1920x1080 frame coordinates, scaled by this into HQ_SCREEN
export const HQ_SCREEN_SCALE = HQ_SCREEN.w / 1920;
export const HQ_NEON_Y = 200;
export const HQ_METER_Y = 345;
// The 4 trick cards on the planning board (world centres)
export const CARD_W = 220;
export const CARD_H = 190;
export const HQ_CARDS: readonly { readonly x: number; readonly y: number }[] = [
  { x: 535, y: 485 },
  { x: 785, y: 485 },
  { x: 535, y: 695 },
  { x: 785, y: 695 },
];

// Ready camera framings [zoom, fx, fy] (all inside the set and with the fixture >= 60 px inside the frame)
export const HQ_VIEW = {
  wide: [1, 1300, 540],
  wideLeft: [1, 880, 540],
  wideRight: [1, 1720, 540],
  board: [1.15, 780, 470],
  pod: [1.5, 560, 640],
  eyes: [1.45, 1300, 360],
  screen: [1.4, 1300, 600],
  alarm: [1.35, 1920, 575],
  levers: [1.5, 2040, 580],
  meter: [1.5, 2040, 480],
} as const;

export interface CardState {
  // pop-in 0..1 (default 1)
  readonly shown?: number;
  // flip 0 = back ("?!"), 1 = front (default 1 for #1–3, 0 for #4)
  readonly faceUp?: number;
  // green check 0..1
  readonly solved?: number;
  // golden glow + slight grow 0..1
  readonly highlight?: number;
}

export interface HQProps {
  readonly now: number;
  // Big screen content in 1920x1080 coordinates (clipped). Default: idle "BRAIN OS" screen.
  readonly screen?: React.ReactNode;
  readonly screenBg?: string;
  // What the eye windows see, in 1920x1080 coordinates (default: a blurred view of the office desk)
  readonly eyeView?: React.ReactNode;
  readonly eyeBlur?: number;
  // Eyelids closing 0..1 (nap)
  readonly lids?: number;
  // Alarm 0..1: siren beams, red wash, button pressed, Amygdala wailing
  readonly alarm?: number;
  readonly amygdala?: boolean;
  readonly escapeLever?: number;
  readonly workLever?: number;
  // Energy meter needle 0..1, label, end labels, crack 0..1
  readonly energy?: number;
  readonly energyLabel?: string;
  readonly energyEnds?: readonly [string, string];
  readonly energyCrack?: number;
  // Coin jar fill 0..1; set coinJar={false} to draw your own (e.g. clutched by the Brain)
  readonly coins?: number;
  readonly coinJar?: boolean;
  // Planning board cards (index 0..3); board={false} hides the board
  readonly cards?: readonly CardState[];
  readonly board?: boolean;
  // Nap pod recharge 0..1
  readonly recharge?: number;
  // Neon sign text (use "\n" for 2 lines) and brightness 0..1 (in-between values flicker)
  readonly neon?: string;
  readonly neonOn?: number;
  readonly console?: boolean;
  readonly children?: React.ReactNode;
}


// ---------- small exported pieces ----------

// Glowing neon sign on a dark board, centred at (x, y)
export const NeonSign: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly on: number; readonly now: number; readonly size?: number; readonly color?: string }> = ({
  x,
  y,
  text,
  on,
  now,
  size = 60,
  color = NEON,
}) => {
  const id = useSid();
  const lines = text.split("\n");
  const w = Math.max(...lines.map((l) => l.length)) * size * 0.64 + 90;
  const h = lines.length * size * 1.08 + 56;
  const flick = on <= 0 ? 0 : on >= 1 ? 1 : on * (Math.sin(now * 47) > -0.2 ? 1 : 0.15);
  const body = (fill: string, stroke: string, sw: number) => (
    <text textAnchor="middle" fontFamily={TITLE_FONT} fontSize={size} fill={fill} stroke={stroke} strokeWidth={sw} paintOrder="stroke">
      {lines.map((l, i) => (
        <tspan key={i} x={0} y={(i - (lines.length - 1) / 2) * size * 1.08 + size * 0.36}>
          {l}
        </tspan>
      ))}
    </text>
  );
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <filter id={`${id}g`} x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation={size * 0.18} />
        </filter>
      </defs>
      <path d={`M ${-w / 2 + 40} ${-h / 2} L ${-w / 2 + 70} ${-h / 2 - 90} M ${w / 2 - 40} ${-h / 2} L ${w / 2 - 70} ${-h / 2 - 90}`} strokeWidth={5} stroke="#5a2a5a" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill="#2a1240" strokeWidth={7} />
      <rect x={-w / 2 + 10} y={-h / 2 + 10} width={w - 20} height={h - 20} rx={18} stroke={color} strokeWidth={4} opacity={0.35 + 0.65 * flick} />
      {flick > 0 && (
        <g filter={`url(#${id}g)`} opacity={flick}>
          {body(color, color, size * 0.2)}
        </g>
      )}
      {body(flick > 0 ? "#fff3fd" : "#6e4a72", flick > 0 ? color : "#4a2d50", size * 0.1)}
    </g>
  );
};

// Glass jar of coins; feet at (x, y). `coins` 0..1 = how full.
export const CoinJar: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly coins?: number }> = ({ x, y, s = 1, coins = 0.6 }) => {
  const id = useSid();
  const top = -200;
  const level = -14 - 160 * coins;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <clipPath id={`${id}c`}>
          <path d={`M -70 ${top + 30} Q -82 ${top + 40} -80 -40 Q -80 0 -40 0 L 40 0 Q 80 0 80 -40 Q 82 ${top + 40} 70 ${top + 30} Z`} />
        </clipPath>
      </defs>
      <path d={`M -70 ${top + 30} Q -82 ${top + 40} -80 -40 Q -80 0 -40 0 L 40 0 Q 80 0 80 -40 Q 82 ${top + 40} 70 ${top + 30} Z`} fill="#e4f8ff" fillOpacity={0.85} />
      <g clipPath={`url(#${id}c)`}>
        {coins > 0 &&
          new Array(18).fill(true).map((_, i) => {
            const row = Math.floor(i / 3);
            const cy = -22 - row * 30;
            if (cy < level) {
              return null;
            }
            return <ellipse key={i} cx={-48 + (i % 3) * 48 + (row % 2) * 12} cy={cy} rx={30} ry={13} fill={GOLD} strokeWidth={4} />;
          })}
      </g>
      <path d="M -40 -150 Q -50 -90 -44 -40" stroke={WHITE} strokeWidth={10} opacity={0.7} />
      <rect x={-78} y={top} width={156} height={36} rx={10} fill="#c98a4b" strokeWidth={6} />
      <rect x={-48} y={-120} width={96} height={52} rx={10} fill={WHITE} strokeWidth={4} />
      <text x={0} y={-82} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={36} fill={GOLD} stroke={INK} strokeWidth={3} paintOrder="stroke">
        ¢¢
      </text>
    </g>
  );
};

// Small card art (centred at 0, 0)
const CardArt: React.FC<{ readonly i: number }> = ({ i }) => {
  if (i === 0) {
    return (
      <g>
        <rect x={-8} y={-50} width={16} height={12} rx={3} fill="#5b6472" strokeWidth={4} />
        <circle r={36} fill={WHITE} strokeWidth={6} />
        <path d="M 0 0 L 0 -24 M 0 0 L 16 8" strokeWidth={6} />
        <path d="M 0 -36 A 36 36 0 0 1 31 18 L 0 0 Z" fill={GREEN} opacity={0.35} stroke="none" />
      </g>
    );
  }
  if (i === 1) {
    return <Candy x={0} y={0} r={26} />;
  }
  if (i === 2) {
    return (
      <g>
        <rect x={-38} y={-14} width={76} height={50} fill="#ffe3b8" strokeWidth={5} />
        <path d="M -48 -12 L 0 -48 L 48 -12 Z" fill="#e8590c" strokeWidth={5} />
        <rect x={-10} y={10} width={20} height={26} fill="#b06a3b" strokeWidth={4} />
      </g>
    );
  }
  return <Pillow x={0} y={0} s={0.36} rotate={-8} />;
};

// Wrapped dopamine candy (centre x, y; radius r). Used on card #2 and by the MATCH transition.
export const Candy: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly color?: string; readonly rot?: number }> = ({ x, y, r, color = CANDY, rot = -12 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${r / 100})`} strokeWidth={600 / Math.max(1, r)}>
    <path d="M -92 0 L -170 -62 L -150 0 L -170 62 Z" fill={CANDY_LIGHT} />
    <path d="M 92 0 L 170 -62 L 150 0 L 170 62 Z" fill={CANDY_LIGHT} />
    <circle r={100} fill={color} />
    <path d="M -60 -50 Q -20 -78 30 -70" stroke={WHITE} strokeWidth={18} opacity={0.75} />
  </g>
);

const CARD_INFO = [
  { label: "SHRINK IT", color: GREEN },
  { label: "BRIBE IT", color: PURPLE },
  { label: "RIG THE ROOM", color: "#1f63c6" },
  { label: "REST", color: RED },
] as const;

// One trick card (centre x, y). i = 0..3. Card #4 (i = 3) shows "?!" on its back.
export const TrickCard: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly i: number;
  readonly s?: number;
  readonly rot?: number;
  readonly faceUp?: number;
  readonly solved?: number;
  readonly highlight?: number;
}> = ({ x, y, i, s = 1, rot = 0, faceUp = 1, solved = 0, highlight = 0 }) => {
  if (s < 0.01) {
    return null;
  }
  const sx = Math.max(0.03, Math.abs(Math.cos(faceUp * Math.PI)));
  const front = faceUp >= 0.5;
  const info = CARD_INFO[i];
  const g = 1 + 0.12 * highlight;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * g})`}>
      {highlight > 0.01 && <rect x={-CARD_W / 2 - 22} y={-CARD_H / 2 - 22} width={CARD_W + 44} height={CARD_H + 44} rx={34} fill="#fff1a8" stroke="none" opacity={0.75 * highlight} />}
      <g transform={`scale(${sx} 1)`}>
        <rect x={-CARD_W / 2} y={-CARD_H / 2} width={CARD_W} height={CARD_H} rx={20} fill={front ? WHITE : INK} strokeWidth={7} stroke={highlight > 0.5 ? GOLD : INK} />
        {front ? (
          <g>
            <rect x={-CARD_W / 2 + 12} y={-CARD_H / 2 + 12} width={CARD_W - 24} height={42} rx={10} fill={info.color} strokeWidth={4} />
            <text x={0} y={-CARD_H / 2 + 46} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={WHITE} stroke="none">
              #{i + 1}
            </text>
            <g transform="translate(0 8)">
              <CardArt i={i} />
            </g>
            <text x={0} y={CARD_H / 2 - 18} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={26} fill={info.color} stroke="none">
              {info.label}
            </text>
          </g>
        ) : (
          <text x={0} y={36} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={104} fill={GOLD} stroke="none">
            ?!
          </text>
        )}
      </g>
      {solved > 0.01 && <Check x={78} y={-62} s={0.45 * solved} />}
    </g>
  );
};

// Default view through the eye windows: Hero's desk in the office (1920x1080 coordinates)
export const DefaultEyeView: React.FC = () => (
  <g>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#ffd8a0" stroke="none" />
    <rect x={150} y={140} width={420} height={340} rx={14} fill="#9ed8ff" strokeWidth={8} />
    <rect x={-200} y={760} width={2320} height={520} fill="#c9a27a" stroke="none" />
    <rect x={540} y={560} width={840} height={36} rx={8} fill="#b06a3b" />
    <rect x={640} y={250} width={640} height={340} rx={24} fill="#e7e2d6" strokeWidth={8} />
    <rect x={672} y={280} width={576} height={280} rx={12} fill="#1d3b6e" strokeWidth={6} />
    {["#ffcf3f", "#4aa3ff", "#ff7a59", "#7bd389"].map((c, i) => (
      <rect key={c} x={720 + i * 120} y={330 + (i % 2) * 90} width={60} height={60} rx={10} fill={c} strokeWidth={4} />
    ))}
    <circle cx={1500} cy={360} r={80} fill="#7bd389" strokeWidth={6} />
    <rect x={1460} y={420} width={80} height={140} rx={10} fill="#d9774a" strokeWidth={6} />
  </g>
);

// ---------- the set ----------

const CEIL = (x: number) => 250 - 235 * Math.sqrt(Math.max(0, 1 - ((x - 1300) / 1420) ** 2));
const INTERIOR = `M -140 1200 L -140 252 A 1440 237 0 0 1 2740 252 L 2740 1200 Z`;
const ARC = `M -140 252 A 1440 237 0 0 1 2740 252`;

export const HQ: React.FC<HQProps> = ({
  now,
  screen,
  screenBg = "#1c2350",
  eyeView,
  eyeBlur = 5,
  lids = 0,
  alarm = 0,
  amygdala = true,
  escapeLever = 0,
  workLever = 0,
  energy = 0.55,
  energyLabel = "ENERGY",
  energyEnds = ["SAVE", "SPEND"],
  energyCrack = 0,
  coins = 0.6,
  coinJar = true,
  cards,
  board = true,
  recharge = 0,
  neon,
  neonOn = 0,
  console: showConsole = true,
  children,
}) => {
  const id = useSid();
  const pulse = 0.5 + 0.5 * Math.sin(now * 14);
  const card = (i: number): Required<CardState> => {
    const c = cards?.[i] ?? {};
    return { shown: c.shown ?? 1, faceUp: c.faceUp ?? (i === 3 ? 0 : 1), solved: c.solved ?? 0, highlight: c.highlight ?? 0 };
  };
  const eye = (side: "left" | "right") => {
    const e = HQ_EYES[side];
    const k = (2 * e.r * 1.25) / H;
    const ox = side === "left" ? -60 : 60;
    return (
      <g key={side}>
        <defs>
          <clipPath id={`${id}e${side}`}>
            <circle cx={e.x} cy={e.y} r={e.r} />
          </clipPath>
        </defs>
        {/* brow + lashes so the windows read as eyes */}
        <path d={`M ${e.x - e.r - 20} ${e.y - e.r + 6} Q ${e.x} ${e.y - e.r - 70} ${e.x + e.r + 20} ${e.y - e.r + 6}`} stroke="#c2407f" strokeWidth={18} />
        {[-0.8, -0.4, 0, 0.4, 0.8].map((a) => (
          <path key={a} d={`M ${e.x + Math.sin(a) * (e.r + 26)} ${e.y - Math.cos(a) * (e.r + 26)} l ${Math.sin(a) * 26} ${-Math.cos(a) * 26}`} stroke={INK} strokeWidth={7} />
        ))}
        <circle cx={e.x} cy={e.y} r={e.r + 24} fill={WHITE} strokeWidth={8} />
        <g clipPath={`url(#${id}e${side})`}>
          <g filter={eyeBlur > 0 ? `url(#${id}blur)` : undefined}>
            <g transform={`translate(${e.x} ${e.y}) scale(${k}) translate(${-960 - ox} -540)`}>{eyeView ?? <DefaultEyeView />}</g>
          </g>
          <path d={`M ${e.x - e.r * 0.7} ${e.y - e.r * 0.25} Q ${e.x - e.r * 0.55} ${e.y - e.r * 0.7} ${e.x - e.r * 0.1} ${e.y - e.r * 0.78}`} stroke={WHITE} strokeWidth={12} opacity={0.7} />
          {lids > 0 && <rect x={e.x - e.r - 5} y={e.y - e.r - 5} width={2 * e.r + 10} height={(2 * e.r + 10) * lids} fill="#ff9ec8" strokeWidth={6} />}
        </g>
        <circle cx={e.x} cy={e.y} r={e.r} strokeWidth={9} />
        <circle cx={e.x} cy={e.y} r={e.r + 12} stroke="#25bfb0" strokeWidth={8} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <circle key={i} cx={e.x + Math.cos((i * Math.PI) / 4) * (e.r + 12)} cy={e.y + Math.sin((i * Math.PI) / 4) * (e.r + 12)} r={5} fill={INK} stroke="none" />
        ))}
      </g>
    );
  };
  const needle = -90 + 180 * Math.min(1, Math.max(0, energy));
  const mx = HQ_X.meter;
  const my = HQ_METER_Y;
  const beam = (now * 300) % 360;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={HQ_WALL[0]} />
          <stop offset="100%" stopColor={HQ_WALL[1]} />
        </linearGradient>
        <clipPath id={`${id}in`}>
          <path d={INTERIOR} />
        </clipPath>
        <filter id={`${id}blur`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={eyeBlur} />
        </filter>
        <clipPath id={`${id}scr`}>
          <rect x={HQ_SCREEN.x} y={HQ_SCREEN.y} width={HQ_SCREEN.w} height={HQ_SCREEN.h} rx={HQ_SCREEN.rx} />
        </clipPath>
      </defs>
      {/* skull outside the dome */}
      <rect x={-200} y={-200} width={HQ_W + 400} height={1500} fill={HQ_SKULL} stroke="none" />
      {[200, 700, 1900, 2400].map((x, i) => (
        <path key={x} d={`M ${x - 60} ${CEIL(x) - 30} Q ${x} ${CEIL(x) - 80 - (i % 2) * 20} ${x + 60} ${CEIL(x) - 30}`} stroke="#c8559a" strokeWidth={12} />
      ))}
      <path d={INTERIOR} fill={`url(#${id}wall)`} stroke="none" />
      {/* brain-fold wallpaper */}
      <g clipPath={`url(#${id}in)`} stroke="#ff8fc4" strokeWidth={10} opacity={0.55}>
        {new Array(7).fill(true).map((_, r) =>
          new Array(15).fill(true).map((__, c) => {
            const x = c * 185 + (r % 2) * 92 - 40;
            const y = 90 + r * 125;
            const rot = (((r * 7 + c * 3) % 5) - 2) * 14;
            return <path key={`${r}-${c}`} d={`M ${x} ${y} c 26 -38 66 -12 48 18 c -16 28 28 46 52 16`} transform={`rotate(${rot} ${x} ${y})`} />;
          }),
        )}
      </g>
      {/* rim of the dome */}
      <path d={ARC} stroke={INK} strokeWidth={46} />
      <path d={ARC} stroke={HQ_RIM} strokeWidth={34} />
      <path d={ARC} stroke="#ffb6da" strokeWidth={8} transform="translate(0 -8)" />
      {/* floor */}
      <rect x={-200} y={FLOOR_Y} width={HQ_W + 400} height={H - FLOOR_Y + 200} fill={HQ_FLOOR} stroke="none" />
      {new Array(30).fill(true).map((_, i) => (
        <path key={i} d={`M ${-200 + i * 110} ${FLOOR_Y} L ${-260 + i * 110} ${H + 120}`} stroke={HQ_FLOOR_DARK} strokeWidth={5} />
      ))}
      <rect x={-200} y={FLOOR_Y + 40} width={HQ_W + 400} height={12} fill={HQ_FLOOR_DARK} stroke="none" />
      <path d={`M -200 ${FLOOR_Y} L ${HQ_W + 200} ${FLOOR_Y}`} strokeWidth={7} />

      {/* eye windows */}
      {eye("left")}
      {eye("right")}

      {/* big screen + console */}
      <rect x={HQ_SCREEN.x - 26} y={HQ_SCREEN.y - 26} width={HQ_SCREEN.w + 52} height={HQ_SCREEN.h + 52} rx={30} fill={HQ_PURPLE} strokeWidth={8} />
      <g clipPath={`url(#${id}scr)`}>
        <rect x={HQ_SCREEN.x} y={HQ_SCREEN.y} width={HQ_SCREEN.w} height={HQ_SCREEN.h} fill={screenBg} stroke="none" />
        <g transform={`translate(${HQ_SCREEN.x} ${HQ_SCREEN.y}) scale(${HQ_SCREEN_SCALE})`}>
          {screen ?? (
            <g>
              <Brain x={960} y={720} scale={1.1} mood="happy" />
              <text x={960} y={900} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={110} fill="#7ff5e6" stroke="none">
                BRAIN OS
              </text>
              <path d={`M 120 200 ${new Array(30).fill(true).map((_, i) => `L ${120 + i * 58} ${200 + Math.sin(i * 1.3 + now * 4) * 30}`).join(" ")}`} stroke="#ff8fc4" strokeWidth={10} />
            </g>
          )}
        </g>
      </g>
      <rect x={HQ_SCREEN.x} y={HQ_SCREEN.y} width={HQ_SCREEN.w} height={HQ_SCREEN.h} rx={HQ_SCREEN.rx} strokeWidth={6} />
      <path d={`M ${HQ_X.screen - 40} ${HQ_SCREEN.y + HQ_SCREEN.h + 26} L ${HQ_X.screen - 50} 870 M ${HQ_X.screen + 40} ${HQ_SCREEN.y + HQ_SCREEN.h + 26} L ${HQ_X.screen + 50} 870`} strokeWidth={14} stroke={HQ_PURPLE} />
      {showConsole && (
        <g>
          <path d={`M ${HQ_X.console - 260} ${FLOOR_Y} L ${HQ_X.console - 240} 862 L ${HQ_X.console + 240} 862 L ${HQ_X.console + 260} ${FLOOR_Y} Z`} fill="#7b4bd6" strokeWidth={7} />
          {[GOLD, "#4aa3ff", GREEN, RED, "#ff8fb1", GOLD, "#4aa3ff"].map((c, i) => (
            <circle key={i} cx={HQ_X.console - 180 + i * 60} cy={900} r={15 + (i % 2) * 4} fill={c} strokeWidth={4} />
          ))}
        </g>
      )}

      {/* nap pod */}
      <g>
        {recharge > 0 && <circle cx={HQ_X.pod} cy={650} r={230} fill="#9cffb0" stroke="none" opacity={0.35 * recharge * (0.8 + 0.2 * Math.sin(now * 4))} />}
        <path d={`M ${HQ_X.pod - 140} ${FLOOR_Y} L ${HQ_X.pod - 140} 570 A 140 140 0 0 1 ${HQ_X.pod + 140} 570 L ${HQ_X.pod + 140} ${FLOOR_Y} Z`} fill="#f2f6ff" strokeWidth={8} />
        <path d={`M ${HQ_X.pod - 104} 800 L ${HQ_X.pod - 104} 580 A 104 104 0 0 1 ${HQ_X.pod + 104} 580 L ${HQ_X.pod + 104} 800 Z`} fill={recharge > 0 ? "#b8ffd0" : "#bfe6ff"} strokeWidth={6} />
        <path d={`M ${HQ_X.pod - 70} 600 Q ${HQ_X.pod - 60} 520 ${HQ_X.pod} 505`} stroke={WHITE} strokeWidth={12} opacity={0.8} />
        <rect x={HQ_X.pod - 80} y={830} width={150} height={52} rx={10} fill={WHITE} strokeWidth={6} />
        <rect x={HQ_X.pod + 70} y={846} width={14} height={20} rx={3} fill={INK} stroke="none" />
        <rect x={HQ_X.pod - 72} y={838} width={134 * Math.min(1, Math.max(0.04, recharge))} height={36} rx={6} fill={recharge > 0.66 ? GREEN : recharge > 0.33 ? GOLD : RED} stroke="none" />
        <rect x={HQ_X.pod - 100} y={892} width={200} height={44} rx={10} fill={HQ_PURPLE} strokeWidth={5} />
        <text x={HQ_X.pod} y={925} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={WHITE} stroke="none">
          NAP POD
        </text>
      </g>

      {/* planning board */}
      {board && (
        <g>
          <path d={`M ${HQ_X.board - 220} 810 L ${HQ_X.board - 240} ${FLOOR_Y} M ${HQ_X.board + 220} 810 L ${HQ_X.board + 240} ${FLOOR_Y}`} strokeWidth={16} stroke="#8a5a3c" />
          <rect x={HQ_X.board - 270} y={330} width={540} height={485} rx={22} fill="#b06a3b" strokeWidth={8} />
          <rect x={HQ_X.board - 250} y={350} width={500} height={445} rx={14} fill="#e8b27a" strokeWidth={5} />
          {new Array(40).fill(true).map((_, i) => (
            <circle key={i} cx={HQ_X.board - 230 + ((i * 97) % 460)} cy={370 + ((i * 53) % 410)} r={4} fill="#c98a4b" stroke="none" />
          ))}
          <rect x={HQ_X.board - 90} y={346} width={180} height={34} rx={6} fill="#fff3a6" strokeWidth={4} transform={`rotate(-2 ${HQ_X.board} 360)`} />
          <text x={HQ_X.board} y={373} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={INK} stroke="none">
            THE PLAN
          </text>
          {HQ_CARDS.map((p, i) => {
            const c = card(i);
            return (
              <g key={i}>
                <circle cx={p.x} cy={p.y - CARD_H / 2 + 4} r={9} fill={RED} strokeWidth={3} opacity={c.shown > 0.5 ? 1 : 0} />
                <TrickCard x={p.x} y={p.y} i={i} s={c.shown} faceUp={c.faceUp} solved={c.solved} highlight={c.highlight} rot={(i % 2 ? 2 : -2) * (1 - c.highlight)} />
              </g>
            );
          })}
        </g>
      )}
      {neon && <NeonSign x={HQ_X.neon} y={HQ_NEON_Y} text={neon} on={neonOn} now={now} />}

      {/* alarm: siren, Amygdala, big red button */}
      <g>
        <path d={`M ${HQ_X.siren} ${CEIL(HQ_X.siren) - 10} L ${HQ_X.siren} 212`} strokeWidth={10} />
        {alarm > 0 && (
          <g opacity={0.45 * alarm}>
            {[0, 180].map((o) => {
              const a0 = ((beam + o - 12) * Math.PI) / 180;
              const a1 = ((beam + o + 12) * Math.PI) / 180;
              return (
                <path
                  key={o}
                  d={`M ${HQ_X.siren} 250 L ${HQ_X.siren + Math.cos(a0) * 520} ${250 + Math.sin(a0) * 300} L ${HQ_X.siren + Math.cos(a1) * 520} ${250 + Math.sin(a1) * 300} Z`}
                  fill="#ff3b3b"
                  stroke="none"
                />
              );
            })}
          </g>
        )}
        <rect x={HQ_X.siren - 44} y={210} width={88} height={18} rx={5} fill="#5b6472" strokeWidth={5} />
        <path d={`M ${HQ_X.siren - 40} 228 L ${HQ_X.siren - 40} 252 Q ${HQ_X.siren} 296 ${HQ_X.siren + 40} 252 L ${HQ_X.siren + 40} 228 Z`} fill={alarm > 0 && pulse > 0.5 ? "#ff2d2d" : "#ff9a9a"} strokeWidth={6} />
        {alarm > 0 && <circle cx={HQ_X.siren} cy={250} r={70} fill="#ff4040" stroke="none" opacity={0.35 * alarm * pulse} />}
        {/* button */}
        <rect x={HQ_X.button - 40} y={800} width={80} height={FLOOR_Y - 800} rx={8} fill="#5b6472" strokeWidth={6} />
        <rect x={HQ_X.button - 52} y={786} width={104} height={20} rx={6} fill="#3a3f4a" strokeWidth={5} />
        <path d={`M ${HQ_X.button - 38} 786 Q ${HQ_X.button - 38} ${750 + 22 * Math.min(1, alarm * 2)} ${HQ_X.button} ${746 + 22 * Math.min(1, alarm * 2)} Q ${HQ_X.button + 38} ${750 + 22 * Math.min(1, alarm * 2)} ${HQ_X.button + 38} 786 Z`} fill={RED} strokeWidth={6} />
        {amygdala && <Amygdala x={HQ_X.amygdala} y={FLOOR_Y} s={0.95} now={now} siren={alarm > 0.05} rightArm={alarm > 0.05 ? 95 : 30} leftArm={alarm > 0.05 ? 160 : 25} lookX={alarm > 0.05 ? 1 : 0} />}
      </g>

      {/* levers: ESCAPE pulls to the left, WORK to the right */}
      <g>
        <rect x={HQ_X.levers - 120} y={610} width={240} height={FLOOR_Y - 610} rx={16} fill={HQ_PURPLE} strokeWidth={7} />
        {(
          [
            [HQ_X.escapeLever, "ESCAPE", RED, escapeLever, -1],
            [HQ_X.workLever, "WORK", GREEN, workLever, 1],
          ] as const
        ).map(([lx, label, c, pull, dir]) => {
          const a = ((dir * (-12 + 60 * pull)) * Math.PI) / 180;
          const tx = lx + Math.sin(a) * 160;
          const ty = 890 - Math.cos(a) * 160;
          return (
            <g key={label}>
              <rect x={lx - 56} y={624} width={112} height={38} rx={8} fill={c} strokeWidth={4} />
              <text x={lx} y={653} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={label.length > 4 ? 24 : 28} fill={WHITE} stroke="none">
                {label}
              </text>
              <path d={`M ${lx} 890 L ${tx} ${ty}`} strokeWidth={14} stroke="#c9c9d6" />
              <path d={`M ${lx - 34} 892 A 34 34 0 0 1 ${lx + 34} 892 Z`} fill="#5b6472" strokeWidth={5} />
              <circle cx={tx} cy={ty} r={27} fill={c} strokeWidth={6} />
            </g>
          );
        })}
      </g>

      {/* energy meter */}
      <g>
        <rect x={mx - 145} y={my - 150} width={290} height={265} rx={24} fill={WHITE} strokeWidth={8} />
        {[RED, "#ff922b", GOLD, "#8ce99a", GREEN].map((c, i) => {
          const a0 = Math.PI + (i * Math.PI) / 5;
          const a1 = Math.PI + ((i + 1) * Math.PI) / 5;
          return (
            <path
              key={c}
              d={`M ${mx + Math.cos(a0) * 110} ${my + Math.sin(a0) * 110} A 110 110 0 0 1 ${mx + Math.cos(a1) * 110} ${my + Math.sin(a1) * 110}`}
              stroke={c}
              strokeWidth={30}
              strokeLinecap="butt"
            />
          );
        })}
        <path d={`M ${mx - 128} ${my} A 128 128 0 0 1 ${mx + 128} ${my}`} strokeWidth={5} />
        <g transform={`rotate(${needle} ${mx} ${my})`}>
          <path d={`M ${mx} ${my} L ${mx} ${my - 100}`} strokeWidth={9} stroke={INK} />
        </g>
        <circle cx={mx} cy={my} r={14} fill={INK} />
        <text x={mx - 108} y={my + 40} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={22} fill={RED} stroke="none">
          {energyEnds[0]}
        </text>
        <text x={mx + 108} y={my + 40} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={22} fill={GREEN} stroke="none">
          {energyEnds[1]}
        </text>
        <rect x={mx - 90} y={my + 58} width={180} height={44} rx={10} fill={HQ_PURPLE} strokeWidth={5} />
        <text x={mx} y={my + 91} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={WHITE} stroke="none">
          {energyLabel}
        </text>
        {energyCrack > 0.01 && (
          <path
            d={`M ${mx - 30} ${my - 140} L ${mx - 10} ${my - 90} L ${mx - 40} ${my - 50} L ${mx - 5} ${my - 10} M ${mx - 10} ${my - 90} L ${mx + 40} ${my - 70} L ${mx + 60} ${my - 20} M ${mx - 40} ${my - 50} L ${mx - 90} ${my - 30}`}
            strokeWidth={4}
            stroke="#5b6472"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - energyCrack}
          />
        )}
      </g>
      {coinJar && <CoinJar x={HQ_X.jar} y={FLOOR_Y} s={0.9} coins={coins} />}

      {/* alarm wash over the room (children stay unwashed) */}
      {alarm > 0 && <rect x={-200} y={-200} width={HQ_W + 400} height={1500} fill="#ff2020" opacity={alarm * (0.08 + 0.1 * pulse)} stroke="none" />}
      {children}
    </g>
  );
};

// Little label plate in HQ style (for builders who want fixture captions)
export const HQLabel: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly s?: number; readonly color?: string }> = ({ x, y, text, s = 1, color = HQ_PURPLE }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-text.length * 15 - 24} y={-28} width={text.length * 30 + 48} height={56} rx={14} fill={color} strokeWidth={5} />
      <HandText x={0} y={2} text={text} size={40} color={WHITE} />
    </g>
  );

