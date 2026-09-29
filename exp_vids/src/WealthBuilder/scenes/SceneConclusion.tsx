import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "../ui/AnimatedText";
import { BG_COLOR_1, BG_COLOR_2, TEXT_COLOR, TEXT_SHADOW, FONT_FAMILY, ACCENT_COLOR } from "../constants";

interface SceneConclusionProps {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly frame: number;
}

export const SceneConclusion: React.FC<SceneConclusionProps> = ({
  startFrame,
  endFrame,
  frame,
}) => {
  const opacity = interpolate(frame, [startFrame, startFrame + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textOpacities = [0, 0.5, 1].map(
    (o, i) => interpolate(frame, [startFrame + i * 30, startFrame + (i + 1) * 30], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill style={{ background: `linear-gradient(135deg, ${BG_COLOR_1}, ${BG_COLOR_2})` }}>
      {/* Header */}
      <div style={{ position: "absolute", top: 80, width: "100%", textAlign: "center" }}>
        <AnimatedText
          text="Key Takeaways"
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: "clamp(28px, 4vw, 40px)",
            fontWeight: "bold",
            color: TEXT_COLOR,
            textShadow: TEXT_SHADOW,
            marginBottom: 12,
          }}
          delayFrames={startFrame}
        />
      </div>

      {/* Takeaway items */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 60 }}>
        {[1, 2, 3].map((i, index) => (
          <div
            key={index}
            style={{
              marginBottom: 30,
              textAlign: "center",
              width: "90%",
              maxWidth: 500,
            }}
          >
            <AnimatedText
              text={[1, 2, 3]
                .map(
                  (_, j) =>
                    j === index - 1
                      ? [
                          "Wealth compounds day by day",
                          "Own assets, not liabilities",
                          "Leverage systems and other people's resources"
                        ][j]
                      : ""
                )
                .filter(Boolean)[0]}
              style={{
                fontFamily: FONT_FAMILY,
                fontSize: "20px",
                color: TEXT_COLOR,
                margin: "8px 0",
              }}
              delayFrames={startFrame + 60 + index * 50}
            />
            {index < 2 && (
              <div
                style={{
                  width: "60%",
                  height: 2,
                  background: `linear-gradient(90deg, ${ACCENT_COLOR}50, transparent)`,
                  margin: "12px auto 0",
                }}
              />
            )}
          </div>
        ))}
      </div>

      {/* CTA / Bottom Tagline */}
      <div style={{ position: "absolute", bottom: 80, width: "100%", textAlign: "center", opacity }}>
        <AnimatedText
          text="Start small. Think long-term. Wealth follows."
          style={{
            fontFamily: FONT_FAMILY,
            fontStyle: "italic",
            fontSize: "clamp(18px, 3vw, 28px)",
            color: ACCENT_COLOR,
          }}
          delayFrames={startFrame + 200}
        />
      </div>

      {/* Final decorative pulse */}
      <div style={{
        position: "absolute",
        bottom: 30,
        left: "50%",
        transform: "translateX(-50%)",
        width: 80,
        height: 80,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${PRIMARY_COLOR_2} 0%, transparent 50%)`,
        animation: `pulse 2s infinite`,
        opacity: 0.6,
      }} />
    </AbsoluteFill>
  );
};