// Channel branding on every Bazinga Reality thumbnail (the user's design, 2026-10-09:
// Stories/03 How To Trick Your Brain/thumbnails/HowToTrickYourBrain.png): the channel logo (BR - logo.png) in a circle
// top-left. (The gold "4K" badge top-right was dropped on 2026-10-15: YouTube shows a 4K label itself, and the corner reads cleaner.)
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

const LOGO = { x: 96, y: 88, r: 72 };

export const ChannelBadges: React.FC = () => (
  <AbsoluteFill>
    {/* the channel logo with a transparent background (BazingaReality/BR - logo transparent.png, made from BR - logo.png; hard-linked into public/branding) */}
    <Img
      src={staticFile("branding/br-logo-transparent.png")}
      style={{ position: "absolute", left: LOGO.x - LOGO.r, top: LOGO.y - LOGO.r, width: LOGO.r * 2, height: LOGO.r * 2 }}
    />
  </AbsoluteFill>
);

// Wrap a thumbnail component with the channel badges
export const branded = (C: React.FC): React.FC => {
  const Branded: React.FC = () => (
    <AbsoluteFill>
      <C />
      <ChannelBadges />
    </AbsoluteFill>
  );
  Branded.displayName = `Branded(${C.displayName ?? C.name})`;
  return Branded;
};
