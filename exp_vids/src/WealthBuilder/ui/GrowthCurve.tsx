import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { random, useState } from "react";

interface GrowthCurveProps {
  readonly color1: string;
  readonly color2: string;
  readonly width?: number;
  readonly height?: number;
  readonly animateFrames?: number;
}

export const GrowthCurve: React.FC<GrowthCurveProps> = ({
  color1 = "#667eea",
  color2 = "#764ba2",
  width = 800,
  height = 300,
  animateFrames = 120,
}) => {
  const videoConfig = useVideoConfig();
  const frame = useCurrentFrame();

  // Generate unique gradient ID per instance
  const [gradientId] = useState(() => String(random(null)));

  // Animate from 0 to 1 over animateFrames
  const progress = interpolate(
    frame,
    [0, animateFrames],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Generate exponential growth path points
  const points = Array.from({ length: 20 }, (_, i) => {
    const x = (i / 19) * width;
    // Exponential growth curve: y = height * (1 - e^(-3*t))
    const t = i / 19;
    const growth = 1 - Math.exp(-3 * t * progress);
    const y = height * (1 - growth);
    return { x, y };
  });

  const pathData = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  return (
    <svg width={width} height={height} style={{ position: "absolute" }}>
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={color1} />
          <stop offset="100%" stopColor={color2} />
        </linearGradient>
      </defs>
      {/* Grid lines */}
      {Array.from({ length: 5 }, (_, i) => (
        <line
          key={`grid-${i}`}
          x1="0"
          y1={(height / 4) * i}
          x2={width}
          y2={(height / 4) * i}
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
        />
      ))}
      {/* Growth curve */}
      <path
        d={pathData}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Glow effect */}
      <path
        d={pathData}
        fill="none"
        stroke={color1}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.3"
        filter="blur(4px)"
      />
    </svg>
  );
};