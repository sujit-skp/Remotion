// The other side: souls, the tunnel, the light and beings of light
import React from "react";
import { random } from "remotion";
import { Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Cloud, Sparkle } from "../../ExtremeWealth/lib/draw";
import { Figure, FigureProps } from "../../ExtremeWealth/lib/Figure";
import { H, INK, W } from "../../ExtremeWealth/lib/theme";

const PAD = 80;

// Soft radial glow. Needs an `id` unique within the scene.
export const Glow: React.FC<{
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly color?: string;
  readonly opacity?: number;
}> = ({ id, x, y, r, color = "#fff4c2", opacity = 1 }) =>
  r < 1 || opacity <= 0 ? null : (
    <>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={color} stopOpacity={1} />
          <stop offset="45%" stopColor={color} stopOpacity={0.55} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} stroke="none" opacity={opacity} />
    </>
  );

// See-through glowing version of a figure, with a wispy tail instead of legs.
// `cap` keeps Everyman's blue cap so viewers know whose soul it is.
export const Soul: React.FC<Omit<FigureProps, "ghost"> & { readonly id: string; readonly cap?: boolean; readonly glow?: number }> = ({
  id,
  cap = true,
  glow = 1,
  scale = 1.3,
  x,
  y,
  opacity = 1,
  ...p
}) => (
  <g opacity={opacity}>
    <Glow id={id} x={x} y={y - 200 * scale} r={260 * scale} color="#c9f6ff" opacity={0.75 * glow} />
    <Figure
      x={x}
      y={y}
      scale={scale}
      ghost
      shirt="#bfefff"
      face="#f4feff"
      hat={cap ? "cap" : "none"}
      hatColor="#8cc8ff"
      opacity={0.92}
      {...p}
    />
  </g>
);

// A being made of light: a glowing figure with no features, gently pulsing
export const BeingOfLight: React.FC<{
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly now: number;
  readonly arm?: number;
  readonly opacity?: number;
}> = ({ id, x, y, s = 1, now, arm = 30, opacity = 1 }) => {
  if (s < 0.01 || opacity <= 0) {
    return null;
  }
  const pulse = 1 + Math.sin(now * 2.2 + x) * 0.04;
  const a = (arm * Math.PI) / 180;
  return (
    <g opacity={opacity}>
      <Glow id={id} x={x} y={y - 230 * s} r={420 * s * pulse} color="#ffd36b" />
      <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#d99a1e" strokeWidth={7}>
        <path d="M -60 -30 Q -70 -200 0 -210 Q 70 -200 60 -30 Q 30 0 0 -18 Q -30 0 -60 -30 Z" fill="#fffbe6" />
        <path d={`M -50 -170 L ${-50 - Math.sin(a) * 90} ${-170 + Math.cos(a) * 90}`} strokeWidth={14} stroke="#d99a1e" />
        <path d={`M 50 -170 L ${50 + Math.sin(a) * 90} ${-170 + Math.cos(a) * 90}`} strokeWidth={14} stroke="#d99a1e" />
        <circle cx={0} cy={-270} r={54} fill="#fffbe6" />
      </g>
    </g>
  );
};

// Swirling tunnel of darkness with light at the far end. `light` grows the end glow (0–1).
export const Tunnel: React.FC<{ readonly now: number; readonly speed?: number; readonly light?: number; readonly cx?: number; readonly cy?: number }> = ({
  now,
  speed = 1,
  light = 0.4,
  cx = W / 2,
  cy = 470,
}) => {
  const rings = 14;
  return (
    <g>
      <rect x={-PAD} y={-PAD} width={W + PAD * 2} height={H + PAD * 2} fill="#0d0620" stroke="none" />
      {new Array(rings).fill(true).map((_, i) => {
        // Rings travel outward (toward the viewer) so it feels like flying in
        const u = ((i / rings + now * 0.22 * speed) % 1 + 1) % 1;
        const r = 40 + Math.pow(u, 2.2) * 1500;
        const hue = i % 2 === 0 ? "#3b1d6e" : "#281252";
        return (
          <ellipse
            key={i}
            cx={cx + (1 - u) * Math.sin(now * 0.8 + i) * 30}
            cy={cy + (1 - u) * Math.cos(now * 0.6 + i) * 20}
            rx={r}
            ry={r * 0.78}
            fill="none"
            stroke={hue}
            strokeWidth={30 + u * 110}
            opacity={0.35 + u * 0.65}
          />
        );
      })}
      {/* Streaks rushing past */}
      {new Array(22).fill(true).map((_, i) => {
        const a = random(`ts${i}`) * Math.PI * 2 + now * 0.3;
        const u = ((random(`tu${i}`) + now * 0.5 * speed) % 1 + 1) % 1;
        const r1 = 80 + Math.pow(u, 2) * 1100;
        const r2 = r1 + 40 + u * 220;
        return (
          <path
            key={i}
            d={`M ${cx + Math.cos(a) * r1} ${cy + Math.sin(a) * r1 * 0.78} L ${cx + Math.cos(a) * r2} ${cy + Math.sin(a) * r2 * 0.78}`}
            stroke="#b59cff"
            strokeWidth={4 + u * 6}
            opacity={u * 0.7}
          />
        );
      })}
      <Glow id="tunnel-end" x={cx} y={cy} r={120 + light * 700} color="#fff6d0" />
      <circle cx={cx} cy={cy} r={20 + light * 90} fill="#ffffff" stroke="none" />
    </g>
  );
};

// Warm realm of light: cream-gold sky, slow rays and soft clouds
export const LightRealm: React.FC<{ readonly now: number; readonly cy?: number; readonly clouds?: boolean }> = ({ now, cy = 360, clouds = true }) => (
  <g>
    <Gradient id="realm-bg" top="#fff3c4" bottom="#ffd9b8" />
    {new Array(14).fill(true).map((_, i) => {
      const a = (i / 14) * Math.PI * 2 + now * 0.08;
      return (
        <path
          key={i}
          d={`M ${W / 2} ${cy} L ${W / 2 + Math.cos(a - 0.09) * 1600} ${cy + Math.sin(a - 0.09) * 1600} L ${W / 2 + Math.cos(a + 0.09) * 1600} ${cy + Math.sin(a + 0.09) * 1600} Z`}
          fill="#fffbe8"
          stroke="none"
          opacity={0.55}
        />
      );
    })}
    <Glow id="realm-sun" x={W / 2} y={cy} r={520} color="#ffffff" />
    {new Array(12).fill(true).map((_, i) => (
      <Sparkle key={i} x={random(`rx${i}`) * W} y={random(`ry${i}`) * 700 + 40} size={10 + random(`rs${i}`) * 14} now={now} phase={i * 1.3} color="#ffe28a" />
    ))}
    {clouds &&
      [
        [220, 930, 1.5],
        [760, 1000, 1.7],
        [1250, 990, 1.6],
        [1760, 930, 1.5],
      ].map(([x, y, s]) => <Cloud key={x} x={x + Math.sin(now * 0.4 + x) * 12} y={y} scale={s} stroke="#f2dcc4" />)}
  </g>
);

// Night sky full of twinkling stars
export const StarSky: React.FC<{ readonly now: number; readonly top?: string; readonly bottom?: string; readonly id?: string }> = ({
  now,
  top = "#1a1446",
  bottom = "#3b2472",
  id = "starsky",
}) => (
  <g>
    <Gradient id={id} top={top} bottom={bottom} />
    {new Array(40).fill(true).map((_, i) => (
      <Sparkle key={i} x={random(`sx${i}`) * W} y={random(`sy${i}`) * H} size={5 + random(`ss${i}`) * 10} now={now} phase={i * 0.9} />
    ))}
  </g>
);

// A doorway of light standing in the dark. `open` 0–1 widens the light.
export const GlowDoor: React.FC<{ readonly id: string; readonly x: number; readonly y: number; readonly s?: number; readonly open?: number }> = ({
  id,
  x,
  y,
  s = 1,
  open = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Glow id={id} x={0} y={-260} r={200 + 420 * open} color="#fff2b8" opacity={open} />
    <rect x={-160} y={-520} width={320} height={520} rx={14} fill="#1b1330" stroke={INK} strokeWidth={8} />
    <rect x={-150 * open} y={-510} width={300 * open} height={510} fill="#fffbea" stroke="none" />
    <path d={`M ${-150 * open} 0 L ${-420 * open} 160 L ${420 * open} 160 L ${150 * open} 0 Z`} fill="#fff2b8" stroke="none" opacity={0.45 * open} />
  </g>
);
