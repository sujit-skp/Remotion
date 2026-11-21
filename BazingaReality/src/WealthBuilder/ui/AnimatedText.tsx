import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface AnimatedTextProps {
  readonly text: string;
  readonly style?: React.CSSProperties;
  readonly delayFrames?: number;
  readonly springConfig?: { damping?: number; stiffness?: number; mass?: number };
  readonly animateWords?: boolean;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  style = {},
  delayFrames = 0,
  springConfig = { damping: 200 },
  animateWords = true,
}) => {
  const videoConfig = useVideoConfig();
  const frame = useCurrentFrame();

  if (animateWords) {
    const words = text.split(" ");

    return (
      <span style={{ display: "inline-block", ...style }}>
        {words.map((word, i) => {
          const wordDelay = i * 8;
          const scale = spring({
            fps: videoConfig.fps,
            frame: frame - delayFrames - wordDelay,
            config: springConfig,
          });

          return (
            <span
              key={`${word}-${i}`}
              style={{
                display: "inline-block",
                transform: `scale(${scale})`,
                opacity: spring({
                  fps: videoConfig.fps,
                  frame: frame - delayFrames - wordDelay,
                  config: { damping: 100 },
                }),
                marginRight: i < words.length - 1 ? "0.3em" : 0,
              }}
            >
              {word}
            </span>
          );
        })}
      </span>
    );
  }

  // Single element animation
  const scale = spring({
    fps: videoConfig.fps,
    frame: frame - delayFrames,
    config: springConfig,
  });

  const opacity = spring({
    fps: videoConfig.fps,
    frame: frame - delayFrames,
    config: { damping: 100 },
  });

  return (
    <span
      style={{
        display: "inline-block",
        transform: `scale(${scale})`,
        opacity,
        ...style,
      }}
    >
      {text}
    </span>
  );
};