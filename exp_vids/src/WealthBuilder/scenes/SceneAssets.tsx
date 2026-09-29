import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "../ui/AnimatedText";
import { BG_COLOR_1, BG_COLOR_2, TEXT_COLOR, TEXT_SHADOW, FONT_FAMILY, ACCENT_COLOR, SUCCESS_COLOR, WARNING_COLOR } from "../constants";

interface SceneAssetsProps {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly frame: number;
}

export const SceneAssets: React.FC<SceneAssetsProps> = ({
  startFrame,
  endFrame,
  frame,
}) => {
  // Animate left (assets) and right (liabilities) columns
  const leftOpacity = interpolate(frame, [startFrame, startFrame + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rightOpacity = interpolate(
    frame,
    [startFrame + 30, startFrame + 60],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const titleOpacity = interpolate(frame, [startFrame, startFrame + 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dividerWidth = interpolate(frame, [startFrame + 40, startFrame + 80], [0, 300], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${BG_COLOR_1}, ${BG_COLOR_2})` }}>
      {/* Header */}
      <div style={{ position: "absolute", top: 80, width: "100%", textAlign: "center" }}>
        <div style={{ opacity: titleOpacity }}>
          <AnimatedText
            text="Own Assets, Not Liabilities"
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
      </div>

      {/* Assets Column */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 200,
          width: 380,
          opacity: leftOpacity,
        }}
      >
        <AnimatedText
          text="📈 Assets"
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 36,
            fontWeight: "bold",
            color: SUCCESS_COLOR,
            marginBottom: 30,
          }}
          delayFrames={startFrame + 20}
        />

        {["Real Estate", "Stocks & Bonds", "Business Ownership", "Intellectual Property"].map((asset, i) => (
          <div
            key={asset}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: 16,
              background: `rgba(16, 185, 129, 0.1)`,
              padding: "12px 16px",
              borderRadius: 12,
              border: "1px solid rgba(16, 185, 129, 0.3)",
              opacity: interpolate(frame, [startFrame + 40 + i * 20, startFrame + 40 + i * 20 + 30], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <span style={{ fontSize: 24, marginRight: 12 }}>💰</span>
            <span style={{ fontFamily: FONT_FAMILY, fontSize: 18, color: TEXT_COLOR }}>
              {asset}
            </span>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 200,
          width: dividerWidth,
          height: 2,
          background: `linear-gradient(90deg, transparent, ${ACCENT_COLOR}60, ${ACCENT_COLOR}80)`,
          transform: "translateX(-50%)",
          transition: "width 0.3s ease",
        }}
      />

      {/* Liabilities Column */}
      <div
        style={{
          position: "absolute",
          right: 60,
          top: 200,
          width: 380,
          opacity: rightOpacity,
        }}
      >
        <AnimatedText
          text="📉 Liabilities"
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 36,
            fontWeight: "bold",
            color: WARNING_COLOR,
            marginBottom: 30,
          }}
          delayFrames={startFrame + 50}
        />

        {["Credit Card Debt", "Car Loans", "Unnecessary Spending", "Bad Investments"].map((liab, i) => (
          <div
            key={liab}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: 16,
              background: `rgba(239, 68, 68, 0.1)`,
              padding: "12px 16px",
              borderRadius: 12,
              border: "1px solid rgba(239, 68, 68, 0.3)",
              opacity: interpolate(frame, [startFrame + 60 + i * 20, startFrame + 60 + i * 20 + 30], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <span style={{ fontSize: 24, marginRight: 12 }}>💸</span>
            <span style={{ fontFamily: FONT_FAMILY, fontSize: 18, color: TEXT_COLOR }}>
              {liab}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom tagline */}
      <div style={{ position: "absolute", bottom: 60, width: "100%", textAlign: "center", opacity: rightOpacity }}>
        <AnimatedText
          text="Wealthy people buy assets. Everyone else buys liabilities."
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: "clamp(16px, 2.5vw, 22px)",
            color: ACCENT_COLOR,
            fontStyle: "italic",
          }}
          delayFrames={startFrame + 100}
        />
      </div>
    </AbsoluteFill>
  );
};