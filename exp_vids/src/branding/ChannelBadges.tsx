// Channel branding on every Bazinga Reality thumbnail (the user's design, 2026-10-09:
// Stories/03 How To Trick Your Brain/thumbnails/HowToTrickYourBrain.png): the channel logo (BR - logo.png) in a circle
// top-left and a gold "4K" badge top-right (vector, sharp at 8K with --scale=4).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { INK, TITLE_FONT } from "../ExtremeWealth/lib/theme";

const LOGO = { x: 96, y: 88, r: 72 };
const K4 = { x: 1806, y: 34, w: 96, h: 80 };

export const ChannelBadges: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      {/* 4K badge */}
      <defs>
        <linearGradient id="k4-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd84d" />
          <stop offset="1" stopColor="#f2a900" />
        </linearGradient>
      </defs>
      <rect x={K4.x} y={K4.y} width={K4.w} height={K4.h} rx={18} fill="url(#k4-gold)" stroke={INK} strokeWidth={5} />
      <text x={K4.x + K4.w / 2} y={K4.y + K4.h / 2 + 17} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={48} fill={INK} stroke="none">
        4K
      </text>
    </svg>
    {/* the channel logo with a transparent background (exp_vids/BR - logo transparent.png, made from BR - logo.png; hard-linked into public/branding) */}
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
