import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadKalam } from "@remotion/google-fonts/Kalam";

const { fontFamily: kalam } = loadKalam("normal", { weights: ["400", "700"] });

export type CommunityPostProps = {
  image: string; // under public/
  logo?: string; // channel logo under public/ (e.g. "brand/skp-logo.png")
  main: string; // main title e.g. "जय जय जय बजरंगबली"
  sub?: string; // subtitle e.g. "नाच रहे हैं वीर हनुमान"
  tag?: string; // e.g. "🚩 4K BHAJAN OUT NOW 🚩"
  glow?: string; // neon glow color
};

const GOLD = "#E9C46A";

// gold divider: fine double line with diamond ends and filigree flourish in the center
const Divider: React.FC<{ width: number; flip?: boolean }> = ({ width, flip }) => {
  const c = width / 2;
  return (
    <svg
      width={width}
      height={70}
      viewBox={`0 0 ${width} 70`}
      style={{
        transform: flip ? "scaleY(-1)" : undefined,
        filter: "drop-shadow(0 0 6px rgba(255,200,90,0.65))",
        overflow: "visible",
      }}
    >
      <g fill="none" stroke={GOLD} strokeLinecap="round">
        <line x1={14} y1={46} x2={c - 70} y2={46} strokeWidth={3} />
        <line x1={c + 70} y1={46} x2={width - 14} y2={46} strokeWidth={3} />
        <line x1={40} y1={52} x2={c - 90} y2={52} strokeWidth={1.2} opacity={0.8} />
        <line x1={c + 90} y1={52} x2={width - 40} y2={52} strokeWidth={1.2} opacity={0.8} />
        {/* flourish: mirrored scrolls around a centre bud */}
        <path
          d={`M ${c - 70} 46 C ${c - 50} 46, ${c - 46} 22, ${c - 26} 26 C ${c - 12} 29, ${c - 14} 44, ${c - 26} 42 C ${c - 34} 41, ${c - 32} 33, ${c - 26} 34`}
          strokeWidth={3}
        />
        <path
          d={`M ${c + 70} 46 C ${c + 50} 46, ${c + 46} 22, ${c + 26} 26 C ${c + 12} 29, ${c + 14} 44, ${c + 26} 42 C ${c + 34} 41, ${c + 32} 33, ${c + 26} 34`}
          strokeWidth={3}
        />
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

// gold 4K badge
const Badge4K: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: 60,
      bottom: 60,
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
      zIndex: 10,
    }}
  >
    4K
  </div>
);

const neonGlow = (c: string) =>
  `0 4px 16px rgba(0,0,0,0.95), 0 2px 4px rgba(0,0,0,1), 0 0 12px #FFFFFF, 0 0 26px ${c}, 0 0 56px ${c}, 0 0 90px ${c}99`;

export const CommunityPost: React.FC<CommunityPostProps> = ({
  image,
  logo = "brand/skp-logo.png",
  main,
  sub,
  tag = "🚩 NEW 4K BHAJAN OUT NOW 🚩",
  glow = "#FF2A00",
}) => {
  const divW = 1200;

  return (
    <AbsoluteFill style={{ background: "#060304", overflow: "hidden" }}>
      {/* 1:1 Background Image */}
      <Img
        src={staticFile(image)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "50% 50%",
          filter: "saturate(1.08) contrast(1.06)",
        }}
      />

      {/* Top soft vignette */}
      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, rgba(6,2,4,0.45) 0%, rgba(6,2,4,0.15) 12%, rgba(6,2,4,0) 22%)",
        }}
      />

      {/* Bottom soft translucent warm darkening protecting the text (temple floor & petals remain visible) */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(0deg, rgba(16,6,10,0.65) 0%, rgba(24,8,12,0.42) 20%, rgba(24,8,12,0.18) 32%, rgba(20,5,10,0) 44%)",
        }}
      />

      {/* Dedicated soft radial warm pocket directly behind the lower text block */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 65% 30% at 50% 86%, rgba(10,2,4,0.50) 0%, rgba(18,4,8,0.22) 50%, transparent 75%)",
        }}
      />

      {/* Warm ambient neon glow breath */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 48% 22% at 50% 86%, ${glow}25, transparent 72%)`,
          mixBlendMode: "screen",
        }}
      />

      {/* Overall cinematic soft vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 95% 95% at 50% 50%, transparent 70%, rgba(0,0,0,0.45) 100%)",
        }}
      />

      {/* Header: Official @skpsd Channel Logo Centered at Top */}
      <div
        style={{
          position: "absolute",
          top: 64,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 10,
        }}
      >
        <Img
          src={staticFile(logo)}
          style={{
            width: 230,
            height: "auto",
            filter:
              "drop-shadow(0 6px 18px rgba(0,0,0,0.9)) drop-shadow(0 0 16px rgba(233,196,106,0.5))",
          }}
        />
      </div>

      {/* 4K Badge at bottom-left */}
      <Badge4K />

      {/* Lower Text Plaque & Filigree Dividers */}
      <div
        style={{
          position: "absolute",
          bottom: 70,
          left: 0,
          right: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          zIndex: 10,
        }}
      >
        {/* Status / Announcement Tag */}
        {tag && (
          <div
            style={{
              display: "inline-block",
              padding: "8px 36px",
              borderRadius: 30,
              background:
                "linear-gradient(90deg, rgba(233,196,106,0.15) 0%, rgba(233,196,106,0.35) 50%, rgba(233,196,106,0.15) 100%)",
              border: "1.5px solid #E9C46A",
              fontFamily: kalam,
              fontSize: 40,
              fontWeight: 700,
              color: "#FFE8A3",
              letterSpacing: 2,
              textShadow: "0 2px 10px rgba(0,0,0,0.9)",
              marginBottom: 16,
            }}
          >
            {tag}
          </div>
        )}

        {/* Top Gold Ornamental Divider */}
        <Divider width={divW} />

        {/* Main Title Hook */}
        <div
          style={{
            fontFamily: kalam,
            fontWeight: 700,
            fontSize: main.length > 14 ? 124 : 144,
            lineHeight: 1.25,
            color: "#FFFFFF",
            textShadow: neonGlow(glow),
            whiteSpace: "nowrap",
            marginTop: 10,
            marginBottom: sub ? 4 : 10,
          }}
        >
          {main}
        </div>

        {/* Subtitle Hook */}
        {sub ? (
          <div
            style={{
              fontFamily: kalam,
              fontWeight: 700,
              fontSize: sub.length > 14 ? 92 : 108,
              lineHeight: 1.25,
              color: "#FFFFFF",
              textShadow: neonGlow(glow),
              whiteSpace: "nowrap",
              marginBottom: 10,
            }}
          >
            {sub}
          </div>
        ) : null}

        {/* Bottom Gold Ornamental Divider (Flipped) */}
        <Divider width={divW} flip />
      </div>
    </AbsoluteFill>
  );
};
