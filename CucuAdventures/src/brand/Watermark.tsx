import React from "react";
import { AbsoluteFill, Img, staticFile, useVideoConfig } from "remotion";

// "Cucu Adventures" channel watermark — goes on EVERY kids video (films, shorts, samples).
// Logo: Stories/cucu-logo-watermark.png (trimmed from "cucu transparent png.png"), hard-linked to public/brand/cucu-logo.png.
// Top-left on every format: clear of on-screen counters/badges (they sit top-right) and of the platform buttons
// on Shorts/Reels/TikTok (right side and bottom). Sized from the frame's short side, so 16:9 and 9:16 match.
export const WATERMARK = { height: 68, margin: 22, opacity: 0.9 }; // px at a 1080-px short side

export const Watermark: React.FC = () => {
  const { width, height } = useVideoConfig();
  const k = Math.min(width, height) / 1080;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <Img
        src={staticFile("brand/cucu-logo.png")}
        style={{
          position: "absolute",
          top: WATERMARK.margin * k,
          left: WATERMARK.margin * k,
          height: WATERMARK.height * k,
          opacity: WATERMARK.opacity,
          // a soft white halo keeps the pastel logo readable on bright scenes
          filter: `drop-shadow(0 0 ${5 * k}px rgba(255,255,255,0.95)) drop-shadow(0 ${3 * k}px ${4 * k}px rgba(59,36,23,0.35))`,
        }}
      />
    </AbsoluteFill>
  );
};

// Wrap a kids composition so it always carries the watermark: component={withWatermark(MyFilm)}
export const withWatermark = <P extends object>(C: React.ComponentType<P>): React.FC<P> => {
  const Wrapped: React.FC<P> = (props) => (
    <AbsoluteFill>
      <C {...props} />
      <Watermark />
    </AbsoluteFill>
  );
  Wrapped.displayName = `Watermarked(${C.displayName ?? C.name ?? "Video"})`;
  return Wrapped;
};

// Just the watermark on a transparent frame — rendered to PNG to stamp videos that were rendered before it existed
export const WatermarkOnly: React.FC = () => <Watermark />;
