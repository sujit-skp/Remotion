// Shared on-screen pieces for every Quill & Kingdom film (VIDEO-RULES §4): paper-tape labels, parchment
// background, date pill, big number, archival frame. Plain SVG/HTML so they work in stills and in motion.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont as loadHand } from "@remotion/google-fonts/PatrickHand";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";
import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";
import { P } from "../branding/art";

export const HAND = loadHand("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const NUM = loadOswald("normal", { weights: ["600", "700"], subsets: ["latin"] }).fontFamily;
export const TITLE = loadCinzel("normal", { weights: ["700", "900"], subsets: ["latin"] }).fontFamily;

/** A strip of paper tape with handwritten text (place / photo captions, top of scenes). */
export const Tape: React.FC<{ x: number; y: number; text: string; sub?: string; size?: number; rotate?: number }> = ({
  x,
  y,
  text,
  sub,
  size = 30,
  rotate = -1.5,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: `translate(-50%, 0) rotate(${rotate}deg)`,
      background: "rgba(247, 236, 205, 0.96)",
      padding: `${size * 0.22}px ${size * 0.7}px ${size * 0.26}px`,
      boxShadow: "0 3px 8px rgba(0,0,0,0.25)",
      borderLeft: "3px dashed rgba(160,130,80,0.35)",
      borderRight: "3px dashed rgba(160,130,80,0.35)",
      fontFamily: HAND,
      color: P.ink,
      textAlign: "center",
      whiteSpace: "nowrap",
      lineHeight: 1.1,
    }}
  >
    <div style={{ fontSize: size, letterSpacing: 1 }}>{text}</div>
    {sub && <div style={{ fontSize: size * 0.55, opacity: 0.75 }}>{sub}</div>}
  </div>
);

/** Top-left date pill on maps ("800s CE", "1147"). */
export const DatePill: React.FC<{ text: string }> = ({ text }) => (
  <div
    style={{
      position: "absolute",
      left: 48,
      top: 40,
      background: "rgba(20, 30, 60, 0.82)",
      color: "#fff6e0",
      fontFamily: NUM,
      fontWeight: 600,
      fontSize: 44,
      padding: "6px 22px",
      borderRadius: 10,
      letterSpacing: 1,
      boxShadow: "0 3px 10px rgba(0,0,0,0.35)",
    }}
  >
    {text}
  </div>
);

/** Parchment background for host cards (warm paper + soft texture + vignette). */
export const Parchment: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: P.parch }}>
    <svg width="100%" height="100%" viewBox="0 0 1920 1080" style={{ position: "absolute" }}>
      <defs>
        <filter id="parch-noise" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves={3} stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.33  0 0 0 0 0.16  0 0 0 0.45 0" />
        </filter>
        <radialGradient id="parch-vig" cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.6" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#5a3d14" stopOpacity={0.28} />
        </radialGradient>
      </defs>
      <rect width={1920} height={1080} filter="url(#parch-noise)" opacity={0.35} />
      <rect width={1920} height={1080} fill="url(#parch-vig)" />
    </svg>
    {children}
  </AbsoluteFill>
);

/** Caps title at the top of a host card. */
export const CardTitle: React.FC<{ text: string; y?: number }> = ({ text, y = 70 }) => (
  <div
    style={{
      position: "absolute",
      top: y,
      width: "100%",
      textAlign: "center",
      fontFamily: TITLE,
      fontWeight: 900,
      fontSize: 62,
      color: P.royalDeep,
      letterSpacing: 3,
    }}
  >
    {text}
  </div>
);

/** Big red number with a caption under it. */
export const BigNumber: React.FC<{ x: number; y: number; value: string; caption: string; note?: string }> = ({
  x,
  y,
  value,
  caption,
  note,
}) => (
  <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%, 0)", textAlign: "center" }}>
    <div style={{ fontFamily: NUM, fontWeight: 700, fontSize: 170, color: P.crimson, lineHeight: 1, whiteSpace: "nowrap" }}>{value}</div>
    <div style={{ fontFamily: HAND, fontSize: 46, color: P.ink, marginTop: 10 }}>{caption}</div>
    {note && <div style={{ fontFamily: HAND, fontSize: 32, color: P.ink, opacity: 0.6, marginTop: 6 }}>{note}</div>}
  </div>
);

/** Archival photo: never full screen. Blurred copy fills the frame, the photo sits framed in the middle,
 *  with a tape caption. `push` 0–1 = slow Ken Burns progress. */
export const ArchiveFrame: React.FC<{ src: string; caption: string; sub?: string; push?: number; maxW?: number; maxH?: number }> = ({
  src,
  caption,
  sub,
  push = 0,
  maxW = 1240,
  maxH = 800,
}) => {
  const s = 1 + 0.06 * push;
  return (
    <AbsoluteFill style={{ background: "#1c1a17", overflow: "hidden" }}>
      <Img
        src={staticFile(src)}
        style={{ position: "absolute", inset: -60, width: "calc(100% + 120px)", height: "calc(100% + 120px)", objectFit: "cover", filter: "blur(28px) brightness(0.55) saturate(0.8)" }}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "52%",
          transform: `translate(-50%, -50%) scale(${s})`,
          padding: 14,
          background: "#f4ead2",
          boxShadow: "0 18px 50px rgba(0,0,0,0.55)",
        }}
      >
        <Img src={staticFile(src)} style={{ display: "block", maxWidth: maxW, maxHeight: maxH }} />
      </div>
      <Tape x={960} y={38} text={caption} sub={sub} size={34} />
    </AbsoluteFill>
  );
};
