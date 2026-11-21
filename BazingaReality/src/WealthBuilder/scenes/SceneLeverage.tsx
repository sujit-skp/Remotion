import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "../ui/AnimatedText";
import { BG_COLOR_1, BG_COLOR_2, TEXT_COLOR, TEXT_SHADOW, FONT_FAMILY, ACCENT_COLOR, PRIMARY_COLOR_1, PRIMARY_COLOR_2 } from "../constants";

interface SceneLeverageProps {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly frame: number;
}

export const SceneLeverage: React.FC<SceneLeverageProps> = ({
  startFrame,
  endFrame,
  frame,
}) => {
  const opacity = interpolate(frame, [startFrame, startFrame + 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [startFrame, startFrame + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Stack blocks representing leverage growth
  const blockProgress = interpolate(frame, [startFrame + 60, endFrame], [0, 3], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Block sizes: base, 2x, 4x, 8x (leverage)
  const blocks = [
    { label: "Your Money (1x)", color: "#667eea", multiplier: 1, baseY: 520 },
    { label: "OPM + Systems (2x)", color: "#764ba2", multiplier: 2, baseY: 460 },
    { label: "Leverage (4x)", color: "#f09333", multiplier: 4, baseY: 360 },
    { label: "Scale (8x)", color: "#10b981", multiplier: 8, baseY: 260 },
  ];

  return (
    <AbsoluteFill style={{ background: `linear-gradient(135deg, ${BG_COLOR_1}, ${BG_COLOR_2})` }}>
      {/* Header */}
      <div style={{ position: "absolute", top: 80, width: "100%", textAlign: "center" }}>
        <div style={{ opacity: titleOpacity }}>
          <AnimatedText
            text="Scale with Leverage & Systems"
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: "clamp(28px, 4vw, 48px)",
              fontWeight: "bold",
              color: TEXT_COLOR,
              textShadow: TEXT_SHADOW,
            }}
            delayFrames={startFrame}
          />
        </div>
        <div style={{ opacity: interpolate(frame, [startFrame + 30, startFrame + 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), marginTop: 16 }}>
          <p
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: "clamp(18px, 2.5vw, 24px)",
              color: ACCENT_COLOR,
              margin: 0,
            }}
          >
            OPM + Systems = Exponential Growth
          </p>
        </div>
      </div>

      {/* Stacking blocks visualization */}
      <div style={{ position: "absolute", left: 0, right: 0, top: "50%", transform: "translateY(30px)" }}>
        <svg width="500" height="400" style={{ display: "block", margin: "0 auto" }}>
          {blocks.map((block, i) => {
            const blockOpacity = interpolate(
              frame,
              [startFrame + 60 + i * 50, startFrame + 60 + i * 50 + 30],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );

            const blockScaleY = interpolate(
              frame,
              [startFrame + 60 + i * 50, startFrame + 60 + i * 50 + 40],
              [0, block.multiplier],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );

            const blockHeight = 60;
            const blockY = block.baseY - blockHeight * blockScaleY + blockHeight;

            return (
              <g key={block.label}>
                <rect
                  x={block.multiplier === 1 ? 200 : block.multiplier === 2 ? 150 : block.multiplier === 4 ? 100 : 50}
                  y={blockY}
                  width={block.multiplier === 1 ? 100 : block.multiplier === 2 ? 200 : block.multiplier === 4 ? 300 : 400}
                  height={blockHeight * blockScaleY}
                  rx="8"
                  fill={block.color}
                  opacity={blockOpacity}
                  transform-origin="bottom"
                  style={{ transition: "transform 0.3s ease" }}
                />
                <text
                  x={250}
                  y={blockY - 15}
                  textAnchor="middle"
                  fill={TEXT_COLOR}
                  fontFamily={FONT_FAMILY}
                  fontSize={16}
                  opacity={blockOpacity * 0.8}
                >
                  +{block.label}
                </text>
              </g>
            );
          })}

          {/* Multiplier labels on the right */}
          {blocks.map((block, i) => {
            const blockOpacity = interpolate(
              frame,
              [startFrame + 60 + i * 50, startFrame + 60 + i * 50 + 30],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );

            return (
              <text
                key={`label-${i}`}
                x={420}
                y={block.baseY + 20}
                textAnchor="start"
                fill={block.color}
                fontFamily={FONT_FAMILY}
                fontSize={16}
                fontWeight="bold"
                opacity={blockOpacity}
              >
                {block.multiplier}x
              </text>
            );
          })}
        </svg>
      </div>

      {/* Bottom explanation */}
      <div style={{ position: "absolute", bottom: 60, width: "100%", textAlign: "center", opacity }}>
        <AnimatedText
          text="Leverage others' money, time, and systems to multiply returns"
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: "clamp(16px, 2.5vw, 22px)",
            color: "rgba(255,255,255,0.8)",
            fontStyle: "italic",
          }}
          delayFrames={startFrame + 240}
        />
      </div>
    </AbsoluteFill>
  );
};