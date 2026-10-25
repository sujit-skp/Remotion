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
  dark?: number; // -1..1 more (or less) darkening behind the text
  side?: "left" | "right" | "bottom"; // where the open part of the picture is: the text goes there
  main: string; // the big hook line
  sub?: string; // the smaller subtitle
  glow?: string; // neon glow colour (default the reference's red)
  noLogo?: boolean; // omit channel logo for third-party / other channels
  logo?: string; // custom logo path under public/ (e.g. "brand/skp-logo.png")
};

const GOLD = "#E9C46A";

// gold divider: a fine double line with diamond ends and a filigree flourish in the middle
const Divider: React.FC<{ width: number; flip?: boolean }> = ({ width, flip }) => {
  const c = width / 2;
  return (
    <svg width={width} height={70} viewBox={`0 0 ${width} 70`} style={{ transform: flip ? "scaleY(-1)" : undefined, filter: "drop-shadow(0 0 4px rgba(255,200,90,0.55))", overflow: "visible" }}>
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
      width: 150,
      height: 120,
      borderRadius: 22,
      background: "linear-gradient(180deg, #FFE48A 0%, #F5C02E 45%, #D69410 100%)",
      boxShadow: "0 4px 14px rgba(0,0,0,0.55), inset 0 2px 0 rgba(255,255,255,0.6), inset 0 -3px 0 rgba(120,70,0,0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Arial Black, Arial, sans-serif",
      fontWeight: 900,
      fontSize: 70,
      color: "#141006",
      letterSpacing: -1,
    }}
  >
    4K
  </div>
);

const neon = (c: string, k = 1) =>
  `0 0 ${4 * k}px #fff, 0 0 ${12 * k}px ${c}, 0 0 ${26 * k}px ${c}, 0 0 ${48 * k}px ${c}, 0 4px 6px rgba(0,0,0,0.85)`;

export const Thumbnail: React.FC<ThumbProps> = ({
  image,
  mirror,
  focus = "50% 40%",
  shift = 0,
  dark = 0,
  side = "left",
  main,
  sub,
  glow = "#FF1F3D",
  noLogo,
  logo,
}) => {
  const shade =
    side === "left"
      ? `linear-gradient(90deg, rgba(20,4,6,${0.78 + dark * 0.15}) 0%, rgba(40,6,10,${0.5 + dark * 0.2}) 30%, rgba(20,4,6,0) 52%)`
      : side === "right"
        ? `linear-gradient(270deg, rgba(20,4,6,${0.78 + dark * 0.15}) 0%, rgba(40,6,10,${0.5 + dark * 0.2}) 30%, rgba(20,4,6,0) 52%)`
        : `linear-gradient(0deg, rgba(20,4,6,${0.85 + dark * 0.1}) 0%, rgba(40,6,10,${0.55 + dark * 0.2}) 26%, rgba(20,4,6,0) 46%)`;
  const block: React.CSSProperties =
    side === "left"
      ? { left: 40, width: 900, top: 0, bottom: 0, justifyContent: "center" }
      : side === "right"
        ? { right: 40, width: 900, top: 0, bottom: 0, justifyContent: "center" }
        : { left: 420, right: 420, bottom: 30, height: 420, justifyContent: "flex-end" };
  const divW = side === "bottom" ? 900 : 720;
  return (
    <AbsoluteFill style={{ background: "#0A0506", overflow: "hidden" }}>
      <Img
        src={staticFile(image)}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: focus,
          transform: `translateX(${shift}px) scale(${shift ? 1.14 : 1})${mirror ? " scaleX(-1)" : ""}`,
          filter: "saturate(1.08) contrast(1.06)",
        }}
      />
      <AbsoluteFill style={{ background: shade }} />
      {/* a breath of warm red smoke behind the words, like the reference */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 32% 30% at ${side === "left" ? "24% 50%" : side === "right" ? "76% 50%" : "50% 80%"}, rgba(150,20,30,0.28), transparent 70%)`,
          mixBlendMode: "screen",
        }}
      />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 90% 90% at 50% 50%, transparent 62%, rgba(0,0,0,0.45) 100%)" }} />

      <div style={{ position: "absolute", ...block, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        <Divider width={divW} />
        <div style={{ fontFamily: kalam, fontWeight: 700, fontSize: main.length > 12 ? 114 : 150, lineHeight: 1.25, color: "#FFFFFF", textShadow: neon(glow), whiteSpace: "nowrap", marginTop: 8 }}>
          {main}
        </div>
        {sub ? (
          <div style={{ fontFamily: kalam, fontWeight: 700, fontSize: 92, lineHeight: 1.25, color: "#FFFFFF", textShadow: neon(glow, 0.8), whiteSpace: "nowrap" }}>{sub}</div>
        ) : null}
        <Divider width={divW} flip />
      </div>

      {/* small logo top-left (full-size source: the thumbnail renders at 8K) */}
      {!noLogo && (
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
      <Badge4K />
    </AbsoluteFill>
  );
};
