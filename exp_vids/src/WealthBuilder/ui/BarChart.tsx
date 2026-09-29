import React from "react";
import { interpolate, useCurrentFrame } from "remotion";

interface BarChartProps {
  readonly bars: readonly { height: number; color: string; label?: string }[];
  readonly maxHeight: number;
  readonly animatedHeight?: number;
}

export const BarChart: React.FC<BarChartProps> = ({
  bars,
  maxHeight,
  animatedHeight = 150,
}) => {
  const frame = useCurrentFrame();

  // Each bar animates at staggered intervals
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: "20px", height: "100%" }}>
      {bars.map((bar, i) => {
        // Staggered animation: bar i starts at i * 20 frames
        const barStartFrame = i * 20;
        const barHeight = interpolate(
          frame,
          [barStartFrame, barStartFrame + animatedHeight],
          [0, barHeight],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        const barOpacity = interpolate(
          frame,
          [barStartFrame - 10, barStartFrame],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );

        return (
          <div
            key={bar.label || `bar-${i}`}
            style={{
              width: "80px",
              height: maxHeight,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              opacity: barOpacity,
            }}
          >
            <div
              style={{
                width: "100%",
                height: barHeight,
                backgroundColor: bar.color,
                borderRadius: "4px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                transition: "height 0.3s ease",
                transform: `scaleY(${barHeight / maxHeight || 0.01})`,
                transformOrigin: "bottom",
              }}
            />
            {bar.label && (
              <div
                style={{
                  textAlign: "center",
                  marginTop: "8px",
                  fontSize: "14px",
                  color: "#ffffff",
                  opacity: 0.7,
                }}
              >
                {bar.label}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};