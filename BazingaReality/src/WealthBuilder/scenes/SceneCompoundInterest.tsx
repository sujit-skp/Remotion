import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "../ui/AnimatedText";
import { GrowthCurve } from "../ui/GrowthCurve";
import { BG_COLOR_1, BG_COLOR_2, TEXT_COLOR, TEXT_SHADOW, FONT_FAMILY, ACCENT_COLOR, PRIMARY_COLOR_1 } from "../constants";

interface SceneCompoundInterestProps {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly frame: number;
}

export const SceneCompoundInterest: React.FC<SceneCompoundInterestProps> = ({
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

  const curveOpacity = interpolate(frame, [startFrame + 30, startFrame + 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textOpacity = interpolate(frame, [startFrame + 60, startFrame + 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: `linear-gradient(135deg, ${BG_COLOR_1}, ${BG_COLOR_2})` }}>
      {/* Background Elements */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.05,
          background: `radial-gradient(circle at 30% 30%, ${PRIMARY_COLOR_1} 0%, transparent 50%), radial-gradient(circle at 70% 70%, ${ACCENT_COLOR} 0%, transparent 50%)`,
        }}
      />

      {/* Header */}
      <div style={{ position: "absolute", top: 100, width: "100%", textAlign: "center" }}>
        <div style={{ opacity: titleOpacity }}>
          <AnimatedText
            text="Money Grows on Money"
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: "clamp(28px, 4vw, 48px)",
              fontWeight: "bold",
              color: TEXT_COLOR,
              textShadow: TEXT_SHADOW,
              letterSpacing: "-0.02em",
            }}
            delayFrames={startFrame}
            springConfig={{ damping: 100 }}
          />
        </div>

        <div style={{ opacity: textOpacity, marginTop: 20 }}>
          <AnimatedText
            text="Compound interest — the magical formula"
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: "clamp(20px, 3vw, 32px)",
              color: ACCENT_COLOR,
            }}
            delayFrames={startFrame + 60}
          />
        </div>
      </div>

      {/* Growth Curve */}
      <div style={{ opacity: curveOpacity, position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }}>
        <GrowthCurve
          color1={PRIMARY_COLOR_1}
          color2={ACCENT_COLOR}
          width={900}
          height={300}
          animateFrames={120}
        />
      </div>

      {/* Formula Box */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: "50%",
          transform: "translateX(-50%)",
          background: "rgba(0,0,0,0.5)",
          backdropFilter: "blur(10px)",
          borderRadius: "16px",
          border: `1px solid ${PRIMARY_COLOR_1}40`,
          padding: "24px 32px",
          maxWidth: "600px",
          opacity,
        }}
      >
        <div style={{ fontFamily: FONT_FAMILY, textAlign: "center" }}>
          <div style={{ color: TEXT_COLOR, marginBottom: 8, fontSize: "18px" }}>
            A = P × (1 + r)^t
          </div>
          <div style={{ color: ACCENT_COLOR, fontSize: "16px" }}>
            Assets = Principal × (1 + rate)^time
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ position: "absolute", right: 60, top: "50%", transform: "translateY(-50%)", opacity: textOpacity * 0.7 }}>
        <div style={{ marginBottom: 20, textAlign: "right" }}>
          <div style={{ color: ACCENT_COLOR, fontSize: 16, marginBottom: 8 }}>Year 1</div>
          <div style={{ color: TEXT_COLOR, fontSize: 14 }}>100 → 105 (+5%)</div>
        </div>
        <div style={{ marginBottom: 20, textAlign: "right" }}>
          <div style={{ color: ACCENT_COLOR, fontSize: 16, marginBottom: 8 }}>Year 10</div>
          <div style={{ color: TEXT_COLOR, fontSize: 14 }}>100 → 159 (+59%)</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ color: ACCENT_COLOR, fontSize: 16, marginBottom: 8 }}>Year 20</div>
          <div style={{ color: TEXT_COLOR, fontSize: 14 }}>100 → 249 (+149%)</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};