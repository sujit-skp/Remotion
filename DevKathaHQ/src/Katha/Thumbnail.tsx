import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadKalam } from "@remotion/google-fonts/Kalam";

// YouTube thumbnail in the style of the user's reference (Stories/00 Sample Test/Reference Thumbnail.png,
// 2026-10-20): a bright, full picture; on the open side a soft warm-red darkening, a two-line title (big hook +
// smaller subtitle) in white with a red neon glow, framed above and below by gold ornamental dividers; small logo
// top-left; a gold 4K badge bottom-left (bottom-right is YouTube's duration stamp). Text in Kalam, the film's
// name-card font (user). Render as 8K PNG:
//   npx remotion still <id> "Stories/<story>/media/images/thumbnails/<file>.png" --scale=4

const { fontFamily: kalam } = loadKalam("normal", { weights: ["400", "700"] });

export type ThumbProps = {
  image: string; // under public/
  mirror?: boolean; // flip the picture so the subject sits away from the text
  focus?: string; // CSS object-position of the picture
  shift?: number; // px to slide the picture left (-) / right (+) so the subject clears the text
  scale?: number; // custom zoom/scale factor
  dark?: number; // -1..1 more (or less) darkening behind the text
  side?: "left" | "right" | "bottom"; // where the open part of the picture is: the text goes there
  main: string; // the big hook line
  sub?: string; // the smaller subtitle
  glow?: string; // neon glow colour (default the reference's red)
  noLogo?: boolean; // omit channel logo for third-party / other channels
  logo?: string; // custom logo path under public/ (e.g. "brand/skp-logo.png")
  logoTopLeft?: boolean; // if true, pin logo to top-left corner instead of above divider
};

const GOLD = "#E9C46A";

// gold divider: a fine double line with diamond ends and a filigree flourish in the middle
const Divider: React.FC<{ width: number; flip?: boolean }> = ({ width, flip }) => {
  const c = width / 2;
  return (
    <svg width={width} height={70} viewBox={`0 0 ${width} 70`} style={{ transform: flip ? "scaleY(-1)" : undefined, filter: "drop-shadow(0 0 6px rgba(255,200,90,0.65))", overflow: "visible" }}>
      <g fill="none" stroke={GOLD} strokeLinecap="round">
        <line x1={14} y1={46} x2={c - 70} y2={46} strokeWidth={3} />
        <line x1={c + 70} y1={46} x2={width - 14} y2={46} strokeWidth={3} />
        <line x1={40} y1={52} x2={c - 90} y2={52} strokeWidth={1.2} opacity={0.8} />
        <line x1={c + 90} y1={52} x2={width - 40} y2={52} strokeWidth={1.2} opacity={0.8} />
        {/* flourish: mirrored scrolls around a centre bud */}
        <path d={`M ${c - 70} 46 C ${c - 50} 46, ${c - 46} 22, ${c - 26} 26 C ${c - 12} 29, ${c - 14} 44, ${c - 26} 42 C ${c - 34} 41, ${c - 32} 33, ${c - 26} 34`} strokeWidth={3} />
        <path d={`M ${c + 70} 46 C ${c + 50} 46, ${c + 46} 22, ${c + 26} 26 C ${c + 12} 29, ${c + 14} 44, ${c + 26} 42 C ${c + 34} 41, ${c + 32} 33, ${c + 26} 34`} strokeWidth={3} />
        <path d={`M ${c} 10 C ${c - 9} 22, ${c - 9} 36, ${c} 46 C ${c + 9} 36, ${c + 9} 22, ${c} 10 Z`} strokeWidth={2.5} />
      </g>
      <g fill={GOLD}>
        <circle cx={c} cy={4} r={4} />
        <path d={`M 4 46 l 10 -6 l 10 6 l -10 6 Z`} />
        <path d={`M ${width - 24} 46 l 10 -6 l 10 6 l -10 6 Z`} />
        <circle cx={c - 104} cy={46} r={3.5} />
        <circle cx={c + 104} cy={46} r={3.5} />
      </g>
    </svg>
  );
};

// gold 4K badge (like the reference): rounded gold square, bold black letters
const Badge4K: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: 54,
      bottom: 64,
      width: 140,
      height: 110,
      borderRadius: 20,
      background: "linear-gradient(180deg, #FFE48A 0%, #F5C02E 45%, #D69410 100%)",
      boxShadow: "0 6px 18px rgba(0,0,0,0.7), inset 0 2px 0 rgba(255,255,255,0.65), inset 0 -3px 0 rgba(120,70,0,0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Arial Black, Arial, sans-serif",
      fontWeight: 900,
      fontSize: 66,
      color: "#141006",
      letterSpacing: -1,
    }}
  >
    4K
  </div>
);

const neonGlow = (c: string) =>
  `0 4px 14px rgba(0,0,0,0.95), 0 2px 4px rgba(0,0,0,1), 0 0 10px #FFFFFF, 0 0 24px ${c}, 0 0 52px ${c}, 0 0 85px ${c}99`;

export const Thumbnail: React.FC<ThumbProps> = ({
  image,
  mirror,
  focus = "50% 50%",
  shift = 0,
  scale,
  dark = 0,
  side = "left",
  main,
  sub,
  glow = "#FF1F3D",
  noLogo,
  logo,
  logoTopLeft = false,
}) => {
  // Safe minimal scale so character crown & feet are NEVER cropped off
  const effectiveScale = scale ?? (shift ? 1.04 : 1.0);

  // Translucent warm atmospheric darkening behind text (NOT an opaque black wall)
  // Background details, temple architecture and lighting remain gracefully visible
  const alpha1 = Math.min(0.80, Math.max(0.35, 0.65 + dark * 0.15));
  const alpha2 = Math.min(0.65, Math.max(0.20, 0.44 + dark * 0.12));
  const alpha3 = Math.min(0.35, Math.max(0.05, 0.18 + dark * 0.08));

  const shade =
    side === "left"
      ? `linear-gradient(90deg, rgba(16,6,10,${alpha1}) 0%, rgba(24,8,12,${alpha2}) 32%, rgba(24,8,12,${alpha3}) 48%, rgba(20,5,10,0) 60%)`
      : side === "right"
        ? `linear-gradient(270deg, rgba(16,6,10,${alpha1}) 0%, rgba(24,8,12,${alpha2}) 32%, rgba(24,8,12,${alpha3}) 48%, rgba(20,5,10,0) 60%)`
        : `linear-gradient(0deg, rgba(16,6,10,${alpha1}) 0%, rgba(24,8,12,${alpha2}) 24%, rgba(20,5,10,0) 45%)`;

  const block: React.CSSProperties =
    side === "left"
      ? { left: 40, width: 880, top: 0, bottom: 0, justifyContent: "center" }
      : side === "right"
        ? { right: 40, width: 880, top: 0, bottom: 0, justifyContent: "center" }
        : { left: 420, right: 420, bottom: 30, height: 420, justifyContent: "flex-end" };

  const divW = side === "bottom" ? 900 : 800;

  return (
    <AbsoluteFill style={{ background: "#060304", overflow: "hidden" }}>
      {/* Background / Character picture with top-anchored origin to preserve Mukut crown */}
      <Img
        src={staticFile(image)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: focus,
          transformOrigin: "center top",
          transform: `translateX(${shift}px) scale(${effectiveScale})${mirror ? " scaleX(-1)" : ""}`,
          filter: "saturate(1.08) contrast(1.06)",
        }}
      />

      {/* Layer 1: Translucent warm directional shadow protecting text half */}
      <AbsoluteFill style={{ background: shade }} />

      {/* Layer 2: Soft radial warm pocket directly behind the text & dividers */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 55% 45% at ${
            side === "left" ? "27% 50%" : side === "right" ? "73% 50%" : "50% 80%"
          }, rgba(10,2,4,0.52) 0%, rgba(18,4,8,0.22) 50%, transparent 78%)`,
        }}
      />

      {/* Layer 3: Ambient warm glow breath matching the divine neon aura */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 42% 35% at ${
            side === "left" ? "27% 50%" : side === "right" ? "73% 50%" : "50% 80%"
          }, ${glow}25, transparent 72%)`,
          mixBlendMode: "screen",
        }}
      />

      {/* Layer 4: Cinematic outer vignette */}
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse 95% 95% at 50% 50%, transparent 68%, rgba(0,0,0,0.50) 100%)",
        }}
      />

      {/* Text, Dividers & Logo Block */}
      <div
        style={{
          position: "absolute",
          ...block,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* Channel Logo centered above the top divider (Reference Style) */}
        {!noLogo && !logoTopLeft && (
          <Img
            src={staticFile(logo ?? "brand/logo.png")}
            style={{
              width: 146,
              height: "auto",
              marginBottom: 16,
              filter: "drop-shadow(0 4px 14px rgba(0,0,0,0.9)) drop-shadow(0 0 10px rgba(233,196,106,0.45))",
            }}
          />
        )}

        {/* Top Gold Ornamental Divider */}
        <Divider width={divW} />

        {/* Main Hook Line */}
        <div
          style={{
            fontFamily: kalam,
            fontWeight: 700,
            fontSize: main.length > 14 ? 106 : main.length > 9 ? 122 : 142,
            lineHeight: 1.25,
            color: "#FFFFFF",
            textShadow: neonGlow(glow),
            whiteSpace: "nowrap",
            marginTop: 8,
            marginBottom: sub ? 4 : 8,
          }}
        >
          {main}
        </div>

        {/* Subtitle Line (if present) */}
        {sub ? (
          <div
            style={{
              fontFamily: kalam,
              fontWeight: 700,
              fontSize: sub.length > 14 ? 86 : 98,
              lineHeight: 1.25,
              color: "#FFFFFF",
              textShadow: neonGlow(glow),
              whiteSpace: "nowrap",
              marginBottom: 8,
            }}
          >
            {sub}
          </div>
        ) : null}

        {/* Bottom Gold Ornamental Divider (Flipped) */}
        <Divider width={divW} flip />
      </div>

      {/* Fallback corner logo if logoTopLeft requested */}
      {!noLogo && logoTopLeft && (
        <Img
          src={staticFile(logo ?? "brand/logo.png")}
          style={{
            position: "absolute",
            left: 46,
            top: 40,
            width: 128,
            height: "auto",
            filter: "drop-shadow(0 2px 8px rgba(0,0,0,0.7))",
          }}
        />
      )}

      {/* 4K Badge anchored bottom-left */}
      <Badge4K />
    </AbsoluteFill>
  );
};
