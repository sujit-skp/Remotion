import React from "react";
import { AbsoluteFill } from "remotion";
import { FONT } from "../GaneshRace/theme";
import type { View } from "../RedHen/stage";

// Pinterest pins for every Cucu Adventures story: 2:3, exactly 1000×1500 (Pinterest's recommended size), PNG.
// Three pins per story, each one moral of the story: the moral in big type at the top, the story's own characters
// and set in the lower two thirds (drawn by the story inside <ViewCtx.Provider value={PIN_VIEW}>), a footer pill.
// Saved to Stories/<story>/media/images/pinterest/pin1.png … pin3.png (older stories: pinterest-pin/). No watermark (like thumbnails).
export const PIN_W = 1000;
export const PIN_H = 1500;
export const PIN_VIEW: View = { w: PIN_W, h: PIN_H, zoom: 1, dy: 0, safeTop: 0 };

// The moral block: a small kicker pill, the big moral, a line under it
export const PinMoral: React.FC<{
  readonly kicker?: string;
  readonly big: string;
  readonly sub?: string;
  readonly color: string; // big text fill
  readonly edge: string; // its outline + shadow colour
  readonly size?: number;
}> = ({ kicker = "Moral of the story", big, sub, color, edge, size = 128 }) => (
  <AbsoluteFill style={{ alignItems: "center", paddingTop: 54, textAlign: "center" }}>
    <div style={{ padding: "4px 30px 10px", borderRadius: 40, background: "#ffffff", border: `6px solid ${edge}`, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: edge, transform: "rotate(-2deg)" }}>{kicker}</div>
    <div style={{ marginTop: 18, padding: "0 46px", fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 0.98, color, WebkitTextStroke: `${Math.round(size * 0.06)}px ${edge}`, paintOrder: "stroke fill", textShadow: `0 10px 0 ${edge}, 0 18px 26px rgba(0,0,0,0.25)`, transform: "rotate(-2deg)" }}>
      {big}
    </div>
    {sub && (
      <div style={{ marginTop: 26, maxWidth: 860, padding: "8px 30px 12px", borderRadius: 26, background: "rgba(255,255,255,0.93)", border: `5px solid ${edge}`, fontFamily: FONT, fontWeight: 800, fontSize: 42, lineHeight: 1.12, color: edge }}>{sub}</div>
    )}
  </AbsoluteFill>
);

// Footer: channel + story name
export const PinFooter: React.FC<{ readonly story: string; readonly edge: string }> = ({ story, edge }) => (
  <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 40 }}>
    <div style={{ padding: "10px 34px 14px", borderRadius: 30, background: "#ffffff", border: `5px solid ${edge}`, fontFamily: FONT, fontWeight: 800, fontSize: 40, color: edge, boxShadow: "0 8px 0 rgba(0,0,0,0.15)" }}>
      Cucu Adventures · {story}
    </div>
  </AbsoluteFill>
);
