import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { GROUND_Y, HAND_FONT, INK, STROKE, ramp } from "./theme";

// Gives every line a subtle "boiling" hand-drawn wobble.
// The noise seed changes every 4 frames, deterministically.
export const Wobble: React.FC<{ readonly children: React.ReactNode }> = ({
  children,
}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id="marker-wobble">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015"
            numOctaves={2}
            seed={Math.floor(frame / 4) % 20}
          />
          <feDisplacementMap in="SourceGraphic" scale={3.5} />
        </filter>
      </svg>
      <AbsoluteFill style={{ filter: "url(#marker-wobble)" }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// Full-frame SVG canvas with marker-style defaults
export const Stage: React.FC<{ readonly children: React.ReactNode }> = ({
  children,
}) => (
  <svg
    viewBox="0 0 1920 1080"
    width={1920}
    height={1080}
    style={{ position: "absolute", inset: 0 }}
  >
    <g
      stroke={INK}
      strokeWidth={STROKE}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {children}
    </g>
  </svg>
);

// A path that draws itself on as progress goes 0 → 1
export const Draw: React.FC<{
  readonly d: string;
  readonly progress: number;
  readonly stroke?: string;
  readonly strokeWidth?: number;
  readonly fill?: string;
}> = ({ d, progress, stroke = INK, strokeWidth = STROKE, fill = "none" }) => {
  if (progress <= 0) {
    return null;
  }
  return (
    <path
      d={d}
      pathLength={1}
      strokeDasharray="1 1"
      strokeDashoffset={1 - progress}
      stroke={stroke}
      strokeWidth={strokeWidth}
      fill={fill}
      fillOpacity={fill === "none" ? undefined : ramp(progress, 0.7, 1)}
    />
  );
};

export const Ground: React.FC<{ readonly progress?: number }> = ({
  progress = 1,
}) => (
  <Draw
    d={`M 60 ${GROUND_Y} Q 960 ${GROUND_Y - 10} 1860 ${GROUND_Y + 2}`}
    progress={progress}
    strokeWidth={5}
  />
);

export const HandText: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly size?: number;
  readonly color?: string;
  readonly anchor?: "start" | "middle" | "end";
  readonly rotate?: number;
  readonly scale?: number;
  readonly opacity?: number;
  readonly outline?: boolean;
}> = ({
  x,
  y,
  text,
  size = 60,
  color = INK,
  anchor = "middle",
  rotate = 0,
  scale = 1,
  opacity = 1,
  outline = false,
}) => {
  if (scale < 0.01 || opacity <= 0) {
    return null;
  }
  const lines = text.split("\n");
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}
      opacity={opacity}
    >
      <text
        textAnchor={anchor}
        dominantBaseline="middle"
        fontFamily={HAND_FONT}
        fontSize={size}
        fill={color}
        stroke={outline ? INK : "none"}
        strokeWidth={outline ? 4 : 0}
        paintOrder="stroke"
      >
        {lines.map((line, i) => (
          <tspan key={i} x={0} y={(i - (lines.length - 1) / 2) * size * 1.1}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
};

// Speech bubble whose tail points at (tx, ty)
export const Bubble: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly tx: number;
  readonly ty: number;
  readonly text: string;
  readonly scale: number;
  readonly size?: number;
  readonly color?: string;
  readonly fill?: string;
}> = ({
  x,
  y,
  w,
  h,
  tx,
  ty,
  text,
  scale,
  size = 52,
  color = INK,
  fill = "#ffffff",
}) => {
  if (scale < 0.01) {
    return null;
  }
  const fromBottom = ty > y;
  const edge = fromBottom ? y + h / 2 : y - h / 2;
  const inset = fromBottom ? -5 : 5;
  const bx = Math.max(x - w / 2 + 40, Math.min(x + w / 2 - 40, x + (tx - x) * 0.35));
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})`}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={Math.min(40, h / 2)} fill={fill} />
      {/* Cover the bubble outline where the tail joins, then stroke the tail sides */}
      <path
        d={`M ${bx - 20} ${edge + inset} L ${tx} ${ty} L ${bx + 20} ${edge + inset} Z`}
        fill={fill}
        stroke="none"
      />
      <path d={`M ${bx - 20} ${edge} L ${tx} ${ty} L ${bx + 20} ${edge}`} />
      <HandText x={x} y={y + 4} text={text} size={size} color={color} />
    </g>
  );
};

// Puffy cloud made of overlapping circles (outline only on the outside)
const CLOUD_PUFFS: readonly [number, number, number][] = [
  [0, 0, 90],
  [-110, 20, 70],
  [110, 20, 70],
  [-60, -50, 70],
  [60, -55, 75],
  [0, 50, 70],
  [-160, 40, 45],
  [160, 40, 45],
];

export const Cloud: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly scale: number;
  readonly fill?: string;
}> = ({ x, y, scale, fill = "#ffffff" }) => {
  if (scale < 0.01) {
    return null;
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {CLOUD_PUFFS.map(([cx, cy, r]) => (
        <circle key={`o${cx}${cy}`} cx={cx} cy={cy} r={r} fill={fill} />
      ))}
      {CLOUD_PUFFS.map(([cx, cy, r]) => (
        <circle key={`f${cx}${cy}`} cx={cx} cy={cy} r={r - 3} fill={fill} stroke="none" />
      ))}
    </g>
  );
};

// Scene wrapper: quick fade in/out, drawing canvas and caption
// Scene wrapper: quick fade in/out and the drawing canvas.
// Content is authored for a floor at GROUND_Y and enlarged 20% so the
// figures fill the frame, with the floor landing near the bottom edge.
const SCENE_ZOOM = 1.2;
const FLOOR_ON_SCREEN = 1010;

export const Scene: React.FC<{
  readonly duration: number;
  readonly children: React.ReactNode;
}> = ({ duration, children }) => {
  const frame = useCurrentFrame();
  const opacity = Math.min(
    ramp(frame, 0, 8),
    ramp(frame, duration - 8, duration, 1, 0),
  );
  const tx = 960 - 960 * SCENE_ZOOM;
  const ty = FLOOR_ON_SCREEN - GROUND_Y * SCENE_ZOOM;
  return (
    <AbsoluteFill style={{ opacity }}>
      <Stage>
        <g transform={`translate(${tx} ${ty}) scale(${SCENE_ZOOM})`}>
          {children}
        </g>
      </Stage>
    </AbsoluteFill>
  );
};
