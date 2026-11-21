// Shared bits for S1–S3 (builder A): crop-safe labels, the LAZY sticky note, the 2-minute monster card,
// the savanna overlay, the negotiation table and a screen glitch. Labels take the camera keys and keep themselves
// >= 60 px inside the frame on screen (keepInView), whatever the zoom.
import React from "react";
import { Bubble, HandText, Title } from "../../ExtremeWealth/lib/draw";
import { Tag } from "../../ExtremeWealth/lib/props";
import { FLOOR_Y, GOLD, GREEN, INK, RED, TITLE_FONT, WHITE, popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { CamKey } from "../../WhenYouDie/lib/camera";
import { HQLabel, HQ_SCREEN } from "../sets/HQ";
import { keepInView } from "../view";

export type Keys = readonly CamKey[];

// visible window with soft in/out
export const vis = (now: number, a: number, b: number, fi = 0.25, fo = 0.3) => ramp(now, a, a + fi) * ramp(now, b, b + fo, 1, 0);
// pop at `a`, shrink away at `b`
export const popWin = (now: number, a: number, b: number, damping = 12) => (now < a ? 0 : popAt(now, a, damping) * ramp(now, b, b + 0.25, 1, 0));

interface Safe {
  readonly keys: Keys;
  readonly now: number;
  readonly worldW: number;
  readonly x: number;
  readonly y: number;
}

// Tag (white card + hand text) that stays on screen
export const SafeTag: React.FC<Safe & { readonly text: string; readonly scale: number; readonly size?: number; readonly color?: string; readonly bg?: string; readonly rotate?: number }> = ({
  keys,
  now,
  worldW,
  x,
  y,
  text,
  scale,
  size = 48,
  color = INK,
  bg = WHITE,
  rotate = 0,
}) => {
  if (scale < 0.01) {
    return null;
  }
  const hw = ((text.length * size * 0.5 + 50) / 2 + 12) * Math.max(1, scale);
  const hh = (size * 0.75 + 14) * Math.max(1, scale);
  const p = keepInView(keys, now, x, y, hw, hh, 60, worldW);
  return <Tag x={p.x} y={p.y} text={text} size={size} color={color} bg={bg} rotate={rotate} scale={scale} />;
};

export const SafeHQLabel: React.FC<Safe & { readonly text: string; readonly s: number; readonly color?: string }> = ({ keys, now, worldW, x, y, text, s, color }) => {
  if (s < 0.01) {
    return null;
  }
  const k = Math.max(1, s);
  const p = keepInView(keys, now, x, y, (text.length * 15 + 30) * k, 34 * k, 60, worldW);
  return <HQLabel x={p.x} y={p.y} text={text} s={s} color={color} />;
};

export const SafeTitle: React.FC<Safe & { readonly text: string; readonly scale: number; readonly size?: number; readonly color?: string; readonly rotate?: number }> = ({
  keys,
  now,
  worldW,
  x,
  y,
  text,
  scale,
  size = 90,
  color = WHITE,
  rotate = 0,
}) => {
  if (scale < 0.01) {
    return null;
  }
  const lines = text.split("\n");
  const k = Math.max(1, scale);
  const hw = ((Math.max(...lines.map((l) => l.length)) * size * 0.66) / 2 + 20) * k;
  const hh = ((lines.length * size * 1.05) / 2 + 20) * k;
  const p = keepInView(keys, now, x, y, hw, hh, 60, worldW);
  return <Title x={p.x} y={p.y} text={text} size={size} color={color} scale={scale} rotate={rotate} />;
};

// Rubber stamp with a SMALL overshoot (the shared Stamp starts at 2.6x, which can poke past the frame edge)
export const SoftStamp: React.FC<Safe & { readonly at: number; readonly text: string; readonly size?: number; readonly color?: string; readonly rotate?: number; readonly opacity?: number }> = ({
  keys,
  now,
  worldW,
  x,
  y,
  at,
  text,
  size = 60,
  color = RED,
  rotate = -6,
  opacity = 1,
}) => {
  if (now < at || opacity <= 0.001) {
    return null;
  }
  const s = 1.3 - 0.3 * popAt(now, at, 16, 260);
  const lines = text.split("\n");
  const w = Math.max(...lines.map((l) => l.length)) * size * 0.62 + 60;
  const h = lines.length * size * 1.05 + 40;
  const p = keepInView(keys, now, x, y, (w / 2) * 1.3 + 10, (h / 2) * 1.3 + 20, 60, worldW);
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${rotate}) scale(${s})`} opacity={ramp(now, at, at + 0.05) * opacity}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} stroke={color} strokeWidth={9} fill="rgba(255,255,255,0.9)" />
      <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={8} stroke={color} strokeWidth={3} />
      {lines.map((line, i) => (
        <text key={i} x={0} y={(i - (lines.length - 1) / 2) * size * 1.05 + 4} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={size} fill={color} stroke="none">
          {line}
        </text>
      ))}
    </g>
  );
};

// Speech bubble kept on screen (the tail still points at the fixed world point tx, ty)
export const SafeBubble: React.FC<Safe & { readonly w: number; readonly h: number; readonly tx: number; readonly ty: number; readonly text: string; readonly scale: number; readonly size?: number; readonly color?: string; readonly bold?: boolean }> = ({
  keys,
  now,
  worldW,
  x,
  y,
  w,
  h,
  tx,
  ty,
  text,
  scale,
  size,
  color,
  bold,
}) => {
  if (scale < 0.01) {
    return null;
  }
  const p = keepInView(keys, now, x, y, w / 2 + 10, h / 2 + 10, 60, worldW);
  return <Bubble x={p.x} y={p.y} w={w} h={h} tx={tx} ty={ty} text={text} scale={scale} size={size} color={color} bold={bold} />;
};

// Yellow sticky note "LAZY" slapped on Hero's chest; `crack` 0..1 draws the crack, `fall` 0..1 drops the halves
export const LazyNote: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly crack: number; readonly fall: number; readonly floorY: number }> = ({ x, y, s, crack, fall, floorY }) => {
  if (s < 0.01) {
    return null;
  }
  const drop = (floorY - y) * fall * fall;
  const half = (side: -1 | 1) => (
    <g transform={`translate(${side * 40 * fall} ${drop}) rotate(${side * 70 * fall})`}>
      <g clipPath={undefined}>
        <path
          d={side < 0 ? "M -110 -60 L 6 -60 L -14 -20 L 10 10 L -10 60 L -110 60 Z" : "M 6 -60 L 110 -60 L 110 60 L -10 60 L 10 10 L -14 -20 Z"}
          fill="#fff27a"
          strokeWidth={6}
        />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(-6)`}>
      {crack < 0.5 || fall <= 0 ? (
        <g>
          <rect x={-110} y={-60} width={220} height={120} rx={8} fill="#fff27a" strokeWidth={6} />
          <text x={0} y={30} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={84} fill={RED} stroke="none">
            LAZY
          </text>
          {crack > 0.01 && <path d="M 6 -60 L -14 -20 L 10 10 L -10 60" stroke={INK} strokeWidth={7} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - crack} />}
        </g>
      ) : (
        <g>
          <defs>
            <clipPath id="lazy-l">
              <path d="M -110 -60 L 6 -60 L -14 -20 L 10 10 L -10 60 L -110 60 Z" />
            </clipPath>
            <clipPath id="lazy-r">
              <path d="M 6 -60 L 110 -60 L 110 60 L -10 60 L 10 10 L -14 -20 Z" />
            </clipPath>
          </defs>
          {([-1, 1] as const).map((side) => (
            <g key={side}>
              {half(side)}
              <g transform={`translate(${side * 40 * fall} ${drop}) rotate(${side * 70 * fall})`} clipPath={`url(#lazy-${side < 0 ? "l" : "r"})`}>
                <text x={0} y={30} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={84} fill={RED} stroke="none">
                  LAZY
                </text>
              </g>
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

// The "2 MIN" task card as a monster (for the HQ screen, 1920x1080 coordinates, centred at cx, cy)
export const MonsterCard: React.FC<{ readonly cx: number; readonly cy: number; readonly s: number; readonly now: number; readonly roar: number }> = ({ cx, cy, s, now, roar }) => {
  const wob = Math.sin(now * 9) * 3 * (0.4 + roar);
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${wob}) scale(${s})`}>
      {/* claws */}
      {[-1, 1].map((side) => (
        <path key={side} d={`M ${side * 300} 40 L ${side * 420} ${-40 - roar * 40} M ${side * 300} 80 L ${side * 440} ${30 - roar * 30} M ${side * 300} 120 L ${side * 420} ${110}`} strokeWidth={22} stroke="#5a1a1a" />
      ))}
      <rect x={-320} y={-230} width={640} height={460} rx={34} fill={WHITE} strokeWidth={14} />
      <text x={0} y={-120} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={110} fill={RED} stroke="none">
        2 MIN
      </text>
      {/* angry eyes */}
      {[-1, 1].map((side) => (
        <g key={side}>
          <circle cx={side * 120} cy={-10} r={52} fill="#fff27a" strokeWidth={10} />
          <circle cx={side * 120 - 10} cy={-2} r={22} fill={INK} stroke="none" />
          <path d={`M ${side * 200} -90 L ${side * 50} -50`} strokeWidth={18} />
        </g>
      ))}
      {/* mouth with teeth */}
      <path d={`M -200 90 Q 0 ${150 + roar * 90} 200 90 Q 0 ${60 - roar * 10} -200 90 Z`} fill="#3a1030" strokeWidth={10} />
      {[-150, -90, -30, 30, 90, 150].map((tx) => (
        <path key={tx} d={`M ${tx - 22} ${92 - Math.abs(tx) * 0.12} L ${tx} ${135 + roar * 20 - Math.abs(tx) * 0.12} L ${tx + 22} ${92 - Math.abs(tx) * 0.12} Z`} fill={WHITE} strokeWidth={5} />
      ))}
    </g>
  );
};

// Glitch bars over the HQ big screen (world coords) peaking at `at`
export const ScreenGlitch: React.FC<{ readonly now: number; readonly at: number; readonly len?: number }> = ({ now, at, len = 0.35 }) => {
  const k = 1 - Math.min(1, Math.abs(now - at) / (len / 2));
  if (k <= 0) {
    return null;
  }
  const r = HQ_SCREEN;
  const f = Math.floor(now * 30);
  return (
    <g>
      <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={WHITE} opacity={0.55 * k} stroke="none" />
      {new Array(7).fill(true).map((_, i) => {
        const yy = r.y + (((i * 53 + f * 37) % 100) / 100) * (r.h - 20);
        return <rect key={i} x={r.x} y={yy} width={r.w} height={8 + ((i + f) % 3) * 6} fill={i % 2 ? "#7ff5e6" : "#ff4fd8"} opacity={0.8 * k} stroke="none" />;
      })}
    </g>
  );
};

// Negotiation table (world): centre x, top y, width w (legs down to the floor)
export const NegTable: React.FC<{ readonly x: number; readonly top: number; readonly w: number; readonly rise?: number }> = ({ x, top, w, rise = 1 }) => {
  if (rise <= 0.001) {
    return null;
  }
  const dy = (1 - rise) * (FLOOR_Y - top + 40);
  // same geometry and colours as S4's NegotiationTable (props-b/kit) so the S3 -> S4 join matches
  return (
    <g transform={`translate(0 ${dy})`}>
      <path d={`M ${x - w / 2 + 50} ${top + 30} L ${x - w / 2 + 70} ${FLOOR_Y} M ${x + w / 2 - 50} ${top + 30} L ${x + w / 2 - 70} ${FLOOR_Y}`} strokeWidth={16} stroke="#7a4a2b" />
      <rect x={x - w / 2} y={top} width={w} height={34} rx={10} fill="#b06a3b" strokeWidth={7} />
    </g>
  );
};

// A little "hum" wave above a point (ancient wiring humming)
export const Hum: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly k: number; readonly color?: string }> = ({ x, y, now, k, color = GOLD }) =>
  k <= 0.01 ? null : (
    <g opacity={k}>
      {[0, 1, 2].map((i) => {
        const r = 40 + (((now * 1.4 + i / 3) % 1) * 110);
        return <circle key={i} cx={x} cy={y} r={r} stroke={color} strokeWidth={8} opacity={1 - (r - 40) / 110} />;
      })}
    </g>
  );

// Simple glowing "brain wiring" icon (a tiny brain with a lit wire)
export const WireBrain: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly now: number }> = ({ x, y, s, now }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={70} fill="#fff1a8" stroke="none" opacity={0.55 + 0.25 * Math.sin(now * 8)} />
      <path d="M -50 10 Q -60 -40 -20 -45 Q 0 -70 25 -45 Q 60 -40 50 10 Q 40 40 0 35 Q -40 40 -50 10 Z" fill="#ff9ec0" strokeWidth={6} />
      <path d="M -30 0 L -10 -15 L 5 5 L 25 -12" stroke={GOLD} strokeWidth={8} />
    </g>
  );

// "IT'S A PLAN" style check mark + caption beside it (for FIGHT ✗ / TRICK ✓ rows)
export const VerdictRow: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly text: string; readonly ok: boolean; readonly mark: number; readonly color: string }> = ({
  x,
  y,
  s,
  text,
  ok,
  mark,
  color,
}) => {
  if (s < 0.01) {
    return null;
  }
  const w = text.length * 46 + 70;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-50} width={w} height={100} rx={20} fill={color} strokeWidth={7} />
      <Title x={0} y={4} text={text} size={70} color={WHITE} />
      {mark > 0.01 &&
        (ok ? (
          <g transform={`translate(${w / 2 + 10} -40) scale(${0.75 * mark})`}>
            <circle r={60} fill={GREEN} strokeWidth={6} />
            <path d="M -28 2 L -8 24 L 30 -22" stroke={WHITE} strokeWidth={14} />
          </g>
        ) : (
          <g opacity={Math.min(1, mark * 2)}>
            <path d={`M ${-w / 2 - 10} -60 L ${-w / 2 + (w + 20) * Math.min(1, mark * 2)} ${-60 + 120 * Math.min(1, mark * 2)}`} stroke={RED} strokeWidth={20} />
            {mark > 0.5 && <path d={`M ${w / 2 + 10} -60 L ${w / 2 + 10 - (w + 20) * Math.min(1, (mark - 0.5) * 2)} ${-60 + 120 * Math.min(1, (mark - 0.5) * 2)}`} stroke={RED} strokeWidth={20} />}
          </g>
        ))}
    </g>
  );
};

// Small text helper for the HQ screen (1920x1080 coords)
export const ScreenText: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly size?: number; readonly color?: string }> = ({ x, y, text, size = 120, color = "#7ff5e6" }) => (
  <HandText x={x} y={y} text={text} size={size} color={color} />
);
