import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BG_COLOR_1, BG_COLOR_2, TEXT_COLOR, TEXT_SHADOW, FONT_FAMILY, ACCENT_COLOR, PRIMARY_COLOR_1, PRIMARY_COLOR_2 } from "../constants";

interface SceneWealthGapProps {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly frame: number;
}

interface BarData {
  readonly label: string;
  readonly height: number;
  readonly color: string;
}

export const SceneWealthGap: React.FC<SceneWealthGapProps> = ({
  startFrame,
  endFrame,
  frame,
}) => {
  const progress = interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Bar heights representing wealth growth
  const bars: BarData[] = [
    { label: "Top 1%", height: 95, color: `url(#goldGradient)` },
    { label: "Top 10%", height: 70, color: `url(#blueGradient)` },
    { label: "Middle 40%", height: 30, color: `url(#tealGradient)` },
    { label: "Bottom 50%", height: 10, color: `url(#grayGradient)` },
  ];

  const opacity = interpolate(frame, [startFrame, startFrame + 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [startFrame, startFrame + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const subtitleOpacity = interpolate(
    frame,
    [startFrame + 30, startFrame + 60],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${BG_COLOR_1}, ${BG_COLOR_2})` }}>
      {/* SVG Gradients */}
      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f09333" />
            <stop offset="100%" stopColor="#ff6b35" />
          </linearGradient>
          <linearGradient id="blueGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#667eea" />
            <stop offset="100%" stopColor="#764ba2" />
          </linearGradient>
          <linearGradient id="tealGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <linearGradient id="grayGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>
        </defs>
      </svg>

      {/* Header */}
      <div style={{ position: "absolute", top: 120, width: "100%", textAlign: "center" }}>
        <div style={{ opacity: titleOpacity }}>
          <h1
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: "clamp(28px, 4vw, 52px)",
              fontWeight: "bold",
              color: TEXT_COLOR,
              textShadow: TEXT_SHADOW,
              margin: 0,
            }}
          >
            The Wealth Acceleration Gap
          </h1>
        </div>
        <div style={{ opacity: subtitleOpacity, marginTop: 16 }}>
          <p
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: "clamp(16px, 2.5vw, 24px)",
              color: ACCENT_COLOR,
              margin: 0,
            }}
          >
            Wealth grows faster for those who already have it
          </p>
        </div>
      </div>

      {/* Bar Chart */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 30,
          alignItems: "flex-end",
          height: 300,
          opacity,
        }}
      >
        {bars.map((bar, i) => {
          const barDelay = i * 30;
          const barHeight = interpolate(
            frame,
            [startFrame + barDelay, startFrame + barDelay + 40],
            [0, bar.height],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );

          return (
            <div key={bar.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 80 }}>
              <div
                style={{
                  width: 60,
                  height: Math.max(barHeight, 10),
                  background: bar.color,
                  borderRadius: "8px 8px 0 0",
                  boxShadow: `0 -4px 12px ${bar.color}60`,
                  transition: "height 0.3s ease",
                }}
              />
              <div
                style={{
                  fontFamily: FONT_FAMILY,
                  fontSize: 14,
                  color: TEXT_COLOR,
                  marginTop: 10,
                  textAlign: "center",
                  opacity: 0.9,
                }}
              >
                {bar.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom note */}
      <div style={{ position: "absolute", bottom: 30, width: "100%", textAlign: "center", opacity: opacity }}>
        <p
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 18,
            color: "rgba(255,255,255,0.7)",
            margin: 0,
          }}
        >
          ⚡ Compounding accelerates — the rich get richer day by day
        </p>
      </div>
    </AbsoluteFill>
  );
};