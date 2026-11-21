// Shared helpers + small props for S7–S9 (builder C). Screen-space labels anchored to world points, walking tracks,
// and the few props the v1/v2 libraries don't have (see-saw, book, sneakers, billboard, slide, gate, drawer, wink…).
//
// CROP RULE: every label here is drawn in SCREEN space (outside the camera) at a fixed on-screen size and clamped so
// its whole box (incl. pop overshoot) stays >= 60 px inside the 1920x1080 frame, whatever the camera does.
import React from "react";
import { Title } from "../../ExtremeWealth/lib/draw";
import { Tag } from "../../ExtremeWealth/lib/props";
import { FLOOR_Y, GOLD, GREEN, H, INK, RED, TITLE_FONT, W, WHITE, popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { CamKey, ease } from "../../WhenYouDie/lib/camera";
import { screenPos } from "../view";

const M = 60;
const clamp = (v: number, a: number, b: number) => (a > b ? (a + b) / 2 : Math.min(b, Math.max(a, v)));
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// pop in at `a`, pop out at `b` (scale 0..~1.1)
export const life = (now: number, a: number, b = Infinity, out = 0.3) => (now < a ? 0 : popAt(now, a) * (1 - ease(clamp01((now - b) / out))));

// Estimated half sizes of a Tag / Title box at scale 1
const tagHalf = (text: string, size: number) => ({ hw: (text.length * size * 0.5 + 50) / 2, hh: size * 0.75 });
const titleHalf = (text: string, size: number) => {
  const lines = text.split("\n");
  return { hw: (Math.max(...lines.map((l) => l.length)) * size * 0.56) / 2 + size * 0.12, hh: (lines.length * size * 1.05) / 2 + size * 0.1 };
};

// Clamp a screen point so a box of half size (hw, hh) * k stays M px inside the frame
export const clampScreen = (x: number, y: number, hw: number, hh: number, k = 1.12) => ({
  x: clamp(x, M + hw * k, W - M - hw * k),
  y: clamp(y, M + hh * k, H - M - hh * k),
});

export interface Anchor {
  readonly keys: readonly CamKey[];
  readonly now: number;
  readonly worldW: number;
}
// world point -> screen point (+ screen offset)
export const toScreen = (a: Anchor, wx: number, wy: number, dx = 0, dy = 0) => {
  const p = screenPos(a.keys, a.now, wx, wy, a.worldW);
  return { x: p.x + dx, y: p.y + dy, zoom: p.zoom };
};

// Screen-space Tag (white plate + hand text) at a fixed point or anchored to a world point
export const STag: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly s: number;
  readonly size?: number;
  readonly color?: string;
  readonly bg?: string;
  readonly rotate?: number;
}> = ({ x, y, text, s, size = 52, color = INK, bg = WHITE, rotate = -3 }) => {
  if (s < 0.01) {
    return null;
  }
  const { hw, hh } = tagHalf(text, size);
  const p = clampScreen(x, y, hw, hh);
  return <Tag x={p.x} y={p.y} text={text} scale={s} size={size} color={color} bg={bg} rotate={rotate} />;
};

// Screen-space Title (big outlined letters)
export const STitle: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly s: number;
  readonly size?: number;
  readonly color?: string;
  readonly rotate?: number;
}> = ({ x, y, text, s, size = 90, color = WHITE, rotate = -3 }) => {
  if (s < 0.01) {
    return null;
  }
  const { hw, hh } = titleHalf(text, size);
  const p = clampScreen(x, y, hw, hh);
  return <Title x={p.x} y={p.y} text={text} size={size} color={color} scale={s} rotate={rotate} />;
};

// Screen-space stamp (slams in at `at`)
export const SStamp: React.FC<{ readonly now: number; readonly at: number; readonly until?: number; readonly x: number; readonly y: number; readonly text: string; readonly size?: number; readonly color?: string; readonly rotate?: number }> = ({
  now,
  at,
  until = Infinity,
  x,
  y,
  text,
  size = 64,
  color = RED,
  rotate = -7,
}) => {
  if (now < at || now > until + 0.3) {
    return null;
  }
  const lines = text.split("\n");
  const w = Math.max(...lines.map((l) => l.length)) * size * 0.62 + 60;
  const h = lines.length * size * 1.05 + 40;
  const p = clampScreen(x, y, w / 2, h / 2, 1.05);
  const sc = (2.6 - 1.6 * popAt(now, at, 16, 260)) * (1 - ease(clamp01((now - until) / 0.3)));
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${rotate}) scale(${sc})`} opacity={ramp(now, at, at + 0.05)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} stroke={color} strokeWidth={9} fill="rgba(255,255,255,0.9)" />
      <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={8} stroke={color} strokeWidth={3} fill="none" />
      {lines.map((line, i) => (
        <text key={i} x={0} y={(i - (lines.length - 1) / 2) * size * 1.05 + 4} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={size} fill={color} stroke="none">
          {line}
        </text>
      ))}
    </g>
  );
};

// Screen-space thought bubble (cloud-ish rounded box + 3 trailing circles towards (tx, ty))
export const SThought: React.FC<{ readonly x: number; readonly y: number; readonly tx: number; readonly ty: number; readonly text: string; readonly s: number; readonly size?: number; readonly color?: string }> = ({
  x,
  y,
  tx,
  ty,
  text,
  s,
  size = 56,
  color = INK,
}) => {
  if (s < 0.01) {
    return null;
  }
  const w = text.length * size * 0.48 + 90;
  const h = size * 1.9;
  const p = clampScreen(x, y, w / 2, h / 2);
  return (
    <g>
      {[0.25, 0.5, 0.75].map((k, i) => (
        <circle key={k} cx={tx + (p.x - tx) * k} cy={ty + (p.y + h / 2 - ty) * k} r={(10 + i * 7) * s} fill={WHITE} strokeWidth={5} />
      ))}
      <g transform={`translate(${p.x} ${p.y}) scale(${s})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={WHITE} strokeWidth={6} />
        <text x={0} y={size * 0.35} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={size} fill={color} stroke="none">
          {text}
        </text>
      </g>
    </g>
  );
};

// ---------- walking ----------
// A track: keyframes [t, x]; between keys the figure walks with smoothstep easing. Returns x, walkPhase (only while
// moving; distance based so the legs match the speed) and the direction of travel.
export type TrackKey = readonly [number, number] | readonly [number, number, "slide"];
// A segment ending on a key marked "slide" moves the figure without walking (dragged, pushed).
export const track = (now: number, keys: readonly TrackKey[], pxPerRad = 16) => {
  let dist = 0;
  if (now <= keys[0][0]) {
    return { x: keys[0][1], phase: undefined as number | undefined, dir: 0 };
  }
  for (let i = 1; i < keys.length; i++) {
    const [t0, x0] = keys[i - 1];
    const [t1, x1] = keys[i];
    const slide = keys[i].length > 2;
    if (now < t1) {
      const k = trap(now - t0, t1 - t0);
      const x = x0 + (x1 - x0) * k;
      const moving = Math.abs(x1 - x0) > 1 && !slide;
      return { x, phase: moving ? (dist + Math.abs(x - x0)) / pxPerRad : undefined, dir: moving ? Math.sign(x1 - x0) : 0 };
    }
    dist += Math.abs(x1 - x0);
  }
  return { x: keys[keys.length - 1][1], phase: undefined, dir: 0 };
};

// Trapezoid velocity profile 0..1 over duration T (accelerate / cruise / decelerate), for natural walks
export const trap = (u: number, T: number) => {
  if (u <= 0) {
    return 0;
  }
  if (u >= T) {
    return 1;
  }
  const ta = Math.min(0.45, T / 3);
  const v = 1 / (T - ta);
  if (u < ta) {
    return (0.5 * v * u * u) / ta;
  }
  if (u < T - ta) {
    return 0.5 * v * ta + v * (u - ta);
  }
  return 1 - (0.5 * v * (T - u) * (T - u)) / ta;
};

// Step function over time: value of the last key at/before now
export const stepAt = <T,>(now: number, keys: readonly (readonly [number, T])[]): T => {
  let v = keys[0][1];
  for (const [t, val] of keys) {
    if (now >= t) {
      v = val;
    }
  }
  return v;
};

// ---------- props ----------

// A ramp/see-saw: pivot at (x, y) (apex), plank length L, tilt degrees (+ = right end down)
export const Seesaw: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly tilt: number; readonly bad: number; readonly good: number; readonly ball: number }> = ({ x, y, s, tilt, bad, good, ball }) => {
  if (s < 0.01) {
    return null;
  }
  const L = 620;
  const bx = -L / 2 + 70 + (L - 140) * ball;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M -90 ${FLOOR_Y - y} L 0 0 L 90 ${FLOOR_Y - y} Z`} fill="#7b4bd6" strokeWidth={7} />
      <g transform={`rotate(${tilt})`}>
        <rect x={-L / 2} y={-26} width={L} height={26} rx={8} fill={GOLD} strokeWidth={7} />
        {/* BAD end: spiky friction bumps */}
        <g transform={`translate(${-L / 2 + 90} -26)`}>
          <rect x={-80} y={-110} width={160} height={110} rx={14} fill={RED} strokeWidth={7} />
          <text x={0} y={-42} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={WHITE} stroke="none">
            BAD
          </text>
          {bad > 0.01 &&
            [-60, -30, 0, 30, 60].map((dx) => <path key={dx} d={`M ${dx - 14} -110 L ${dx} ${-110 - 34 * bad} L ${dx + 14} -110 Z`} fill="#5b6472" strokeWidth={5} />)}
        </g>
        {/* GOOD end: sparkly, slippery */}
        <g transform={`translate(${L / 2 - 90} -26)`}>
          <rect x={-80} y={-110} width={160} height={110} rx={14} fill={GREEN} strokeWidth={7} />
          <text x={0} y={-42} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={WHITE} stroke="none">
            GOOD
          </text>
          {good > 0.01 && <path d="M -100 -140 l 16 -16 M 100 -140 l -16 -16 M 0 -150 l 0 -22" stroke={GOLD} strokeWidth={8} opacity={good} />}
        </g>
        {ball > 0 && ball < 1.2 && <circle cx={bx} cy={-60} r={30} fill="#4aa3ff" strokeWidth={6} transform={`rotate(${ball * 520} ${bx} -60)`} />}
      </g>
      <circle cx={0} cy={0} r={14} fill={INK} />
    </g>
  );
};

// A closed hardback book (centre x, y)
export const Book: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly color?: string }> = ({ x, y, s = 1, rot = 0, color = "#1f63c6" }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-95} y={-26} width={190} height={52} rx={8} fill={WHITE} strokeWidth={6} />
      <path d="M -80 -8 L 80 -8 M -80 8 L 80 8" stroke="#c9c3b5" strokeWidth={4} />
      <rect x={-100} y={-38} width={200} height={20} rx={6} fill={color} strokeWidth={6} />
      <rect x={-100} y={18} width={200} height={20} rx={6} fill={color} strokeWidth={6} />
      <rect x={-106} y={-38} width={22} height={76} rx={8} fill={color} strokeWidth={6} />
      <rect x={-40} y={-34} width={80} height={12} rx={4} fill={GOLD} stroke="none" />
    </g>
  );

// A pair of sneakers (bottom at y)
export const Sneakers: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-46, 40].map((dx, i) => (
        <g key={dx} transform={`translate(${dx} 0)`}>
          <path d="M -44 0 L -44 -38 Q -32 -52 -10 -44 L 14 -28 Q 46 -26 50 0 Z" fill={i ? "#ff8a3d" : "#ff6b9a"} strokeWidth={6} />
          <path d="M -48 0 L 52 0" strokeWidth={10} stroke={WHITE} />
          <path d="M -48 0 L 52 0" strokeWidth={4} />
          <path d="M -24 -40 L -6 -30 M -18 -46 L 0 -36" stroke={WHITE} strokeWidth={4} />
        </g>
      ))}
    </g>
  );

// Baby rattle held in a hand (origin = hand)
export const Rattle: React.FC<{ readonly now: number }> = ({ now }) => (
  <g transform={`rotate(${-30 + Math.sin(now * 14) * 16})`}>
    <path d="M 0 0 L 0 -60" strokeWidth={8} stroke="#ff8fb1" />
    <circle cx={0} cy={-84} r={28} fill="#ffd166" strokeWidth={5} />
    <circle cx={-8} cy={-92} r={7} fill={WHITE} stroke="none" />
  </g>
);

// Small phone held in a hand (origin = hand)
export const HandPhone: React.FC<{ readonly lit?: number }> = ({ lit = 0 }) => (
  <g transform="rotate(-10)">
    <rect x={-20} y={-74} width={40} height={74} rx={8} fill="#2b2b2b" strokeWidth={4} />
    <rect x={-14} y={-66} width={28} height={54} rx={4} fill={lit > 0.5 ? "#9ff0ff" : "#3a4660"} stroke="none" />
  </g>
);

// TV remote held in a hand (origin = hand)
export const HandRemote: React.FC = () => (
  <g transform="rotate(-20)">
    <rect x={-13} y={-70} width={26} height={74} rx={9} fill="#3a3a44" strokeWidth={4} />
    <circle cx={0} cy={-56} r={5} fill={RED} stroke="none" />
    <rect x={-6} y={-40} width={12} height={6} rx={2} fill="#9aa7b5" stroke="none" />
    <rect x={-6} y={-28} width={12} height={6} rx={2} fill="#9aa7b5" stroke="none" />
  </g>
);

// Big billboard on two posts (centre x, panel centre y). `burn` adds flames along the bottom.
export const Billboard: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly now: number; readonly strip: number; readonly burn: number }> = ({ x, y, s, now, strip, burn }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-330} y={-150} width={660} height={300} rx={18} fill="#1b1b2f" strokeWidth={8} />
      <rect x={-312} y={-132} width={624} height={264} rx={12} fill="#ff4d4d" strokeWidth={5} />
      {/* flexing arm */}
      <path d="M -270 70 Q -280 -20 -220 -60 Q -190 -90 -160 -60 Q -150 -30 -190 -20 Q -210 20 -200 70 Z" fill="#ffd8b0" strokeWidth={6} />
      <text x={70} y={-10} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={108} fill={GOLD} stroke={INK} strokeWidth={12} paintOrder="stroke">
        GRIND
      </text>
      <text x={70} y={84} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={84} fill={WHITE} stroke={INK} strokeWidth={10} paintOrder="stroke">
        24/7
      </text>
      {strip > 0.01 && (
        <g transform={`translate(0 140) rotate(-4) scale(${strip})`}>
          <rect x={-250} y={-34} width={500} height={68} rx={10} fill={GOLD} strokeWidth={6} />
          <text x={0} y={18} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill={INK} stroke="none">
            REST = WEAK
          </text>
        </g>
      )}
      {burn > 0.01 &&
        [-280, -200, -120, -40, 40, 120, 200, 280].map((fx, i) => {
          const fh = (60 + 40 * Math.sin(now * 11 + i * 1.7)) * burn;
          return (
            <g key={fx}>
              <path d={`M ${fx - 34} -150 Q ${fx - 20} ${-150 - fh * 0.6} ${fx} ${-150 - fh} Q ${fx + 20} ${-150 - fh * 0.6} ${fx + 34} -150 Z`} fill="#ff8a3d" strokeWidth={5} />
              <path d={`M ${fx - 16} -150 Q ${fx} ${-150 - fh * 0.5} ${fx + 16} -150 Z`} fill={GOLD} stroke="none" />
            </g>
          );
        })}
      <path d="M -220 150 L -220 300 M 220 150 L 220 300" strokeWidth={16} stroke="#5b6472" />
    </g>
  );

// Playground slide: ladder top at (x, y); chute runs down-left to the floor
export const Slide: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${FLOOR_Y}) scale(${s}) translate(${-x} ${-FLOOR_Y})`}>
      {/* ladder */}
      <path d={`M ${x + 40} ${y} L ${x + 120} ${FLOOR_Y} M ${x + 110} ${y} L ${x + 190} ${FLOOR_Y}`} strokeWidth={12} stroke="#4aa3ff" />
      {new Array(6).fill(true).map((_, i) => {
        const k = (i + 1) / 7;
        return <path key={i} d={`M ${x + 40 + 80 * k} ${y + (FLOOR_Y - y) * k} L ${x + 110 + 80 * k} ${y + (FLOOR_Y - y) * k}`} strokeWidth={8} stroke="#4aa3ff" />;
      })}
      <rect x={x - 10} y={y - 20} width={140} height={28} rx={8} fill={GOLD} strokeWidth={6} />
      {/* chute */}
      <path d={`M ${x} ${y} C ${x - 140} ${y + 40} ${x - 260} ${FLOOR_Y - 180} ${x - 460} ${FLOOR_Y - 40} L ${x - 470} ${FLOOR_Y - 10}`} stroke={INK} strokeWidth={58} />
      <path d={`M ${x} ${y} C ${x - 140} ${y + 40} ${x - 260} ${FLOOR_Y - 180} ${x - 460} ${FLOOR_Y - 40} L ${x - 470} ${FLOOR_Y - 10}`} stroke="#ff6b9a" strokeWidth={44} />
      <path d={`M ${x} ${y - 14} C ${x - 140} ${y + 26} ${x - 260} ${FLOOR_Y - 194} ${x - 460} ${FLOOR_Y - 54}`} stroke="#ffc2df" strokeWidth={8} />
    </g>
  );
// Point on the slide chute at k 0..1 (world)
export const slidePoint = (x: number, y: number, k: number) => {
  const p0 = [x, y];
  const p1 = [x - 140, y + 40];
  const p2 = [x - 260, FLOOR_Y - 180];
  const p3 = [x - 460, FLOOR_Y - 40];
  const u = 1 - k;
  const b = (i: number) => u * u * u * p0[i] + 3 * u * u * k * p1[i] + 3 * u * k * k * p2[i] + k * k * k * p3[i];
  return { x: b(0), y: b(1) };
};

// Parking-gate barrier in a doorway: post at x, arm swings down (down 0 = up, 1 = down across `len` to the right)
export const Gate: React.FC<{ readonly x: number; readonly s: number; readonly down: number; readonly len?: number; readonly dir?: 1 | -1 }> = ({ x, s, down, len = 300, dir = 1 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${FLOOR_Y}) scale(${s})`}>
      <rect x={-26} y={-280} width={52} height={280} rx={8} fill="#5b6472" strokeWidth={6} />
      <g transform={`rotate(${dir * (-82 + 82 * down)} 0 -250) scale(${dir} 1)`}>
        <rect x={0} y={-268} width={len} height={36} rx={12} fill={WHITE} strokeWidth={6} />
        {new Array(Math.floor(len / 80)).fill(true).map((_, i) => (
          <rect key={i} x={30 + i * 80} y={-268} width={40} height={36} fill={RED} stroke="none" />
        ))}
        <rect x={0} y={-268} width={len} height={36} rx={12} fill="none" strokeWidth={6} />
      </g>
      <circle cx={0} cy={-250} r={16} fill={GOLD} strokeWidth={5} />
    </g>
  );

// Drawer sliding out of the bedroom nightstand (nightstand centre x, Apartment draws the cabinet). open 0..1 slides right.
export const NightstandDrawer: React.FC<{ readonly x: number; readonly open: number; readonly children?: React.ReactNode }> = ({ x, open, children }) => (
  <g transform={`translate(${x + 95 * open} ${FLOOR_Y - 140})`}>
    {children}
    <rect x={-56} y={-20} width={112} height={56} rx={8} fill="#d99a5e" strokeWidth={6} />
    <circle cx={0} cy={8} r={8} fill={INK} />
  </g>
);

// Night-time overlay for an apartment window (window rect in world coords)
export const NightWindow: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly k: number }> = ({ x, y, w, h, k }) =>
  k < 0.01 ? null : (
    <g opacity={k}>
      <rect x={x} y={y} width={w} height={h} rx={14} fill="#1d2a6e" strokeWidth={8} />
      <circle cx={x + w * 0.7} cy={y + h * 0.32} r={42} fill="#fff6c2" stroke="none" />
      <circle cx={x + w * 0.7 + 22} cy={y + h * 0.32 - 12} r={38} fill="#1d2a6e" stroke="none" />
      {[
        [0.18, 0.2],
        [0.35, 0.5],
        [0.55, 0.15],
        [0.85, 0.7],
        [0.25, 0.78],
      ].map(([sx, sy]) => (
        <circle key={`${sx}${sy}`} cx={x + w * sx} cy={y + h * sy} r={6} fill="#fff6c2" stroke="none" />
      ))}
      <path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h / 2} L ${x + w} ${y + h / 2}`} strokeWidth={8} />
    </g>
  );

// Mortarboard (graduation cap) on a Brain of scale bs whose feet are at (bx, by)
export const Mortarboard: React.FC<{ readonly bx: number; readonly by: number; readonly bs: number; readonly s: number }> = ({ bx, by, bs, s }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${bx} ${by - 300 * bs}) scale(${bs * s}) rotate(-8)`}>
      <path d="M -60 10 L -56 -18 L 56 -18 L 60 10 Z" fill={INK} />
      <path d="M -120 -30 L 0 -70 L 120 -30 L 0 10 Z" fill={INK} />
      <path d="M 0 -30 L 90 -14 L 92 40" stroke={GOLD} strokeWidth={6} />
      <circle cx={92} cy={46} r={10} fill={GOLD} stroke="none" />
    </g>
  );

// Closed-eye wink over a Brain's right eye (Brain feet at bx, by; scale bs)
export const BrainWink: React.FC<{ readonly bx: number; readonly by: number; readonly bs: number; readonly k: number }> = ({ bx, by, bs, k }) =>
  k < 0.01 ? null : (
    <g transform={`translate(${bx + 48 * bs} ${by - 200 * bs}) scale(${bs})`}>
      <ellipse rx={36} ry={40} fill="#ff9ec0" stroke="none" />
      <path d="M -26 4 Q 0 -18 26 4" strokeWidth={7} />
    </g>
  );

// Gold coin
export const Coin: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={30} fill={GOLD} strokeWidth={5} />
    <text x={0} y={13} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={36} fill={WHITE} stroke="none">
      ¢
    </text>
  </g>
);

// Notification rings (phone buzzing in a drawer etc.)
export const Buzz: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly k: number }> = ({ x, y, now, k }) =>
  k < 0.01 ? null : (
    <g opacity={k}>
      {[0, 1, 2].map((i) => {
        const u = (now * 1.6 + i / 3) % 1;
        return <circle key={i} cx={x} cy={y} r={30 + u * 90} stroke="#4aa3ff" strokeWidth={6} opacity={1 - u} />;
      })}
    </g>
  );

// Tiny "2 MIN" burglar mask over a TinyTask drawn at (x, y) scale s with lift
export const TaskMask: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y - 90 * s}) scale(${s})`}>
    <rect x={-46} y={-11} width={92} height={22} rx={10} fill={INK} stroke="none" />
    <circle cx={-18} cy={0} r={6.5} fill={WHITE} stroke="none" />
    <circle cx={18} cy={0} r={6.5} fill={WHITE} stroke="none" />
    <circle cx={-15} cy={0} r={3.2} fill={INK} stroke="none" />
    <circle cx={21} cy={0} r={3.2} fill={INK} stroke="none" />
  </g>
);
