import React from "react";
import { H, HAND_FONT, INK, RED, TITLE_FONT, W, WHITE, popAt, ramp } from "./theme";

// Full-frame SVG canvas with marker-style defaults. Lines are drawn as clean
// vector strokes (no displacement filter) so they stay smooth at any resolution.
export const Stage: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      <g
        stroke={INK}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {children}
      </g>
    </svg>
  );
};

// Camera: zooms toward a focus point (parallax: background uses a softer zoom)
export const Cam: React.FC<{
  readonly zoom?: number;
  readonly fx?: number;
  readonly fy?: number;
  readonly dx?: number;
  readonly dy?: number;
  readonly children: React.ReactNode;
}> = ({ zoom = 1, fx = W / 2, fy = H / 2, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${fx + dx} ${fy + dy}) scale(${zoom}) translate(${-fx} ${-fy})`}>{children}</g>
);

export const Draw: React.FC<{
  readonly d: string;
  readonly progress: number;
  readonly stroke?: string;
  readonly strokeWidth?: number;
  readonly fill?: string;
  readonly opacity?: number;
}> = ({ d, progress, stroke = INK, strokeWidth = 6, fill = "none", opacity = 1 }) =>
  progress <= 0 ? null : (
    <path
      d={d}
      pathLength={1}
      strokeDasharray="1 1"
      strokeDashoffset={1 - progress}
      stroke={stroke}
      strokeWidth={strokeWidth}
      fill={fill}
      fillOpacity={fill === "none" ? undefined : ramp(progress, 0.7, 1)}
      opacity={opacity}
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
  readonly outline?: string;
}> = ({ x, y, text, size = 60, color = INK, anchor = "middle", rotate = 0, scale = 1, opacity = 1, outline }) => {
  if (scale < 0.01 || opacity <= 0) {
    return null;
  }
  const lines = text.split("\n");
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} opacity={opacity}>
      <text
        textAnchor={anchor}
        dominantBaseline="middle"
        fontFamily={HAND_FONT}
        fontSize={size}
        fill={color}
        stroke={outline ?? "none"}
        strokeWidth={outline ? size * 0.12 : 0}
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

// Bold YouTube-style title: chunky font, ink outline and a hard drop shadow
export const Title: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly size?: number;
  readonly color?: string;
  readonly scale?: number;
  readonly rotate?: number;
  readonly opacity?: number;
}> = ({ x, y, text, size = 110, color = WHITE, scale = 1, rotate = 0, opacity = 1 }) => {
  if (scale < 0.01 || opacity <= 0) {
    return null;
  }
  const lines = text.split("\n");
  const body = (fill: string, dx: number, stroke: boolean) => (
    <text
      textAnchor="middle"
      dominantBaseline="middle"
      fontFamily={TITLE_FONT}
      fontSize={size}
      fill={fill}
      stroke={stroke ? INK : "none"}
      strokeWidth={stroke ? size * 0.14 : 0}
      paintOrder="stroke"
      transform={`translate(${dx} ${dx})`}
    >
      {lines.map((line, i) => (
        <tspan key={i} x={0} y={(i - (lines.length - 1) / 2) * size * 1.05}>
          {line}
        </tspan>
      ))}
    </text>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} opacity={opacity}>
      {body(INK, size * 0.07, true)}
      {body(color, 0, true)}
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
  readonly bold?: boolean;
}> = ({ x, y, w, h, tx, ty, text, scale, size = 52, color = INK, fill = WHITE, bold = false }) => {
  if (scale < 0.01) {
    return null;
  }
  const fromBottom = ty > y;
  const edge = fromBottom ? y + h / 2 : y - h / 2;
  const inset = fromBottom ? -6 : 6;
  const bx = Math.max(x - w / 2 + 40, Math.min(x + w / 2 - 40, x + (tx - x) * 0.35));
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})`}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={Math.min(40, h / 2)} fill={fill} />
      <path d={`M ${bx - 22} ${edge + inset} L ${tx} ${ty} L ${bx + 22} ${edge + inset} Z`} fill={fill} stroke="none" />
      <path d={`M ${bx - 22} ${edge} L ${tx} ${ty} L ${bx + 22} ${edge}`} />
      {bold ? (
        <Title x={x} y={y + 4} text={text} size={size} color={color} />
      ) : (
        <HandText x={x} y={y + 4} text={text} size={size} color={color} />
      )}
    </g>
  );
};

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
  readonly stroke?: string;
}> = ({ x, y, scale, fill = WHITE, stroke = INK }) =>
  scale < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={stroke}>
      {CLOUD_PUFFS.map(([cx, cy, r]) => (
        <circle key={`o${cx}${cy}`} cx={cx} cy={cy} r={r} fill={fill} />
      ))}
      {CLOUD_PUFFS.map(([cx, cy, r]) => (
        <circle key={`f${cx}${cy}`} cx={cx} cy={cy} r={r - 3} fill={fill} stroke="none" />
      ))}
    </g>
  );

// Rubber stamp that slams down at `at`
export const Stamp: React.FC<{
  readonly now: number;
  readonly at: number;
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly size?: number;
  readonly color?: string;
  readonly rotate?: number;
}> = ({ now, at, x, y, text, size = 70, color = RED, rotate = -8 }) => {
  if (now < at) {
    return null;
  }
  const s = 2.6 - 1.6 * popAt(now, at, 16, 260);
  const lines = text.split("\n");
  const w = Math.max(...lines.map((l) => l.length)) * size * 0.62 + 60;
  const h = lines.length * size * 1.05 + 40;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`} opacity={ramp(now, at, at + 0.05)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} stroke={color} strokeWidth={9} fill="rgba(255,255,255,0.85)" />
      <rect x={-w / 2 + 12} y={-h / 2 + 12} width={w - 24} height={h - 24} rx={8} stroke={color} strokeWidth={3} />
      <g>
        {lines.map((line, i) => (
          <text
            key={i}
            x={0}
            y={(i - (lines.length - 1) / 2) * size * 1.05 + 4}
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily={TITLE_FONT}
            fontSize={size}
            fill={color}
            stroke="none"
          >
            {line}
          </text>
        ))}
      </g>
    </g>
  );
};

// Hand-drawn arrow that draws itself along a quadratic curve
export const Arrow: React.FC<{
  readonly from: [number, number];
  readonly to: [number, number];
  readonly bend?: number;
  readonly progress: number;
  readonly color?: string;
  readonly width?: number;
}> = ({ from, to, bend = 0.25, progress, color = INK, width = 7 }) => {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend;
  const my = (y1 + y2) / 2 + (x2 - x1) * bend;
  const angle = Math.atan2(y2 - my, x2 - mx);
  const head = 26;
  const hp = (a: number) => `${x2 - Math.cos(angle + a) * head} ${y2 - Math.sin(angle + a) * head}`;
  return (
    <g>
      <Draw d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`} progress={progress} stroke={color} strokeWidth={width} />
      <path d={`M ${hp(0.5)} L ${x2} ${y2} L ${hp(-0.5)}`} stroke={color} strokeWidth={width} opacity={ramp(progress, 0.9, 1)} />
    </g>
  );
};

// Chapter banner that slides in from the left for a few seconds
export const ChapterTag: React.FC<{
  readonly now: number;
  readonly at: number;
  readonly label: string;
  readonly color: string;
  readonly hold?: number;
}> = ({ now, at, label, color, hold = 3 }) => {
  const inP = popAt(now, at, 14);
  const out = ramp(now, at + hold, at + hold + 0.35);
  const x = -700 + 760 * inP - 800 * out;
  if (now < at || out >= 1) {
    return null;
  }
  const w = label.length * 34 + 90;
  return (
    <g transform={`translate(${x} 70) rotate(-2)`}>
      <rect x={0} y={0} width={w} height={96} rx={18} fill={color} strokeWidth={7} />
      <text
        x={w / 2}
        y={54}
        textAnchor="middle"
        dominantBaseline="middle"
        fontFamily={TITLE_FONT}
        fontSize={56}
        fill={WHITE}
        stroke={INK}
        strokeWidth={8}
        paintOrder="stroke"
      >
        {label}
      </text>
    </g>
  );
};

// Twinkling four-point sparkle
export const Sparkle: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly size: number;
  readonly now: number;
  readonly phase?: number;
  readonly color?: string;
}> = ({ x, y, size, now, phase = 0, color = WHITE }) => {
  const s = size * (0.55 + 0.45 * Math.sin(now * 5 + phase));
  return (
    <path
      d={`M ${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} Z`}
      fill={color}
      stroke="none"
    />
  );
};

// Puffs of steam rising from (x, y)
export const Steam: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly now: number;
  readonly start: number;
  readonly dir?: 1 | -1;
}> = ({ x, y, now, start, dir = 1 }) => {
  if (now < start) {
    return null;
  }
  return (
    <g>
      {[0, 1, 2].map((k) => {
        const t = ((((now - start) * 30 + k * 10) % 30) + 30) % 30 / 30;
        return (
          <circle
            key={k}
            cx={x + dir * t * 50}
            cy={y - t * 130}
            r={16 + t * 24}
            fill="#f1f1f1"
            strokeWidth={4}
            opacity={(1 - t) * ramp(now, start, start + 0.3)}
          />
        );
      })}
    </g>
  );
};
