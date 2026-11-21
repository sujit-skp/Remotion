import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { AnimatedText } from "../ui/AnimatedText";
import { BG_COLOR_1, BG_COLOR_2, TEXT_COLOR, TEXT_SHADOW, PRIMARY_COLOR_1, PRIMARY_COLOR_2, ACCENT_COLOR, FONT_FAMILY } from "../constants";

interface SceneHookProps {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly frame: number;
}

export const SceneHook: React.FC<SceneHookProps> = ({ startFrame, endFrame, frame }) => {
  const opacity = interpolate(frame, [startFrame, startFrame + 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = interpolate(frame, [startFrame, startFrame + 60], [0.8, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Background gradient
  const bgGradient = {
    background: `linear-gradient(135deg, ${BG_COLOR_1} 0%, ${BG_COLOR_2} 100%)`,
  };

  return (
    <AbsoluteFill style={bgGradient}>
      {/* Animated question */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          padding: "60px",
          textAlign: "center",
          opacity,
          transform: `scale(${scale})`,
        }}
      >
        <div style={{ marginBottom: "40px" }}>
          <AnimatedText
            text="Why do the rich get richer?"
            style={{
              fontSize: "clamp(32px, 6vw, 72px)",
              fontWeight: "bold",
              fontFamily: FONT_FAMILY,
              color: TEXT_COLOR,
              textShadow: TEXT_SHADOW,
              letterSpacing: "-0.02em",
            }}
            delayFrames={startFrame}
            springConfig={{ damping: 100, stiffness: 50 }}
          />
        </div>

        <div style={{ maxWidth: "600px" }}>
          <AnimatedText
            text="Every day, wealth compounds. Here's why..."
            style={{
              fontSize: "clamp(20px, 3vw, 32px)",
              fontWeight: "300",
              fontFamily: FONT_FAMILY,
              color: ACCENT_COLOR,
              textShadow: TEXT_SHADOW,
            }}
            delayFrames={startFrame + 30}
            springConfig={{ damping: 150 }}
          />
        </div>

        {/* Animated decorative elements */}
        <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          <div
            style={{
              position: "absolute",
              top: "10%",
              left: "10%",
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              background: `radial-gradient(circle, ${PRIMARY_COLOR_1}40, transparent 70%)`,
              filter: "blur(20px)",
              animation: `pulse ${5 + Math.sin(frame * 0.05) * 2}s infinite`,
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "10%",
              right: "10%",
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              background: `radial-gradient(circle, ${PRIMARY_COLOR_2}40, transparent 70%)`,
              filter: "blur(20px)",
              animation: `pulse ${4 + Math.sin(frame * 0.07) * 2}s infinite`,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};