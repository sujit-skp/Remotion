// 09 Hong Kong — YouTube thumbnails (no user art this time): REAL images only (the film's public-domain / CC archive
// prints and the Sentinel-2 satellite crop), so ai-content stays "no". Designed 1920×1080, rendered --scale=4 → 8K PNG.
//   HkTh1 — 1898 → 1997: the 1845 harbour painting | the night skyline, split by a gold bar, a red "99 YEARS" stamp
//   HkTh2 — FOREVER?: satellite Hong Kong with the host pointing, the Union flag and Hong Kong's flag
//   HkTh3 — 1841 → 1997: Kowloon Walled City (1989 aerial) + the pirate-junk engraving
//   HkTh4 — 99 YEARS: satellite Hong Kong, lease dates, the host
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { Host } from "../../branding/HostV4";

const { fontFamily: MONT } = loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });
const R = "stories/09_HongKong/";
const GRADE = "saturate(1.3) contrast(1.12)";

const Box: React.FC<{ x: number; y: number; size: number; text: string; bg?: string; fg?: string; rot?: number }> = ({ x, y, size, text, bg = "#111", fg = "#fff", rot = 0 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      background: bg,
      color: fg,
      fontFamily: MONT,
      fontWeight: 900,
      fontSize: size,
      lineHeight: 1,
      padding: `${size * 0.16}px ${size * 0.28}px`,
      letterSpacing: 1,
      transform: `rotate(${rot}deg)`,
      boxShadow: "0 10px 30px rgba(0,0,0,0.55)",
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);

const Photo: React.FC<{ src: string; style: React.CSSProperties; pos?: string }> = ({ src, style, pos = "center" }) => (
  <Img src={staticFile(R + src)} style={{ position: "absolute", objectFit: "cover", objectPosition: pos, filter: GRADE, ...style }} />
);

const Sat: React.FC<{ scale?: number; x?: number; y?: number }> = ({ scale = 1.6, x = -420, y = -520 }) => (
  <Img src={staticFile("maps/hk-city.jpg")} style={{ position: "absolute", left: x, top: y, width: 1920 * scale, filter: GRADE }} />
);

export const HkTh1: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Photo src="k00_hk1840s.jpg" style={{ left: 0, top: 0, width: 960, height: 1080 }} pos="60% 50%" />
    <Photo src="k00_skyline.jpg" style={{ left: 960, top: 0, width: 960, height: 1080 }} pos="30% 60%" />
    <div style={{ position: "absolute", left: 948, top: 0, width: 24, height: 1080, background: "#f7bd2f" }} />
    <Box x={70} y={70} size={150} text="1898" />
    <Box x={1080} y={70} size={150} text="1997" bg="#dc3b33" />
    <Box x={640} y={820} size={120} text="99 YEARS" bg="#f7bd2f" fg="#111" rot={-4} />
  </AbsoluteFill>
);

export const HkTh2: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Sat />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.55), rgba(0,0,0,0) 55%)" }} />
    <Box x={70} y={80} size={170} text="FOREVER?" bg="#dc3b33" />
    <Box x={70} y={330} size={84} text="1841 → 1997" />
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(1180 120)">
        <rect width={300} height={150} fill="#1f3a8a" stroke="#111" strokeWidth={6} />
        <path d="M 0 0 L 300 150 M 300 0 L 0 150" stroke="#fff" strokeWidth={30} />
        <path d="M 0 0 L 300 150 M 300 0 L 0 150" stroke="#c8282e" strokeWidth={10} />
        <path d="M 150 0 L 150 150 M 0 75 L 300 75" stroke="#fff" strokeWidth={50} />
        <path d="M 150 0 L 150 150 M 0 75 L 300 75" stroke="#c8282e" strokeWidth={30} />
      </g>
      <g transform="translate(1540 120)">
        <rect width={300} height={150} fill="#de2910" stroke="#111" strokeWidth={6} />
        <g transform="translate(150 75)">
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} transform={`rotate(${i * 72})`} d="M 0 0 C -36 -24 -29 -64 0 -68 C 12 -55 17 -33 0 0 Z" fill="#fff" />
          ))}
        </g>
      </g>
      <path d="M 1480 195 L 1540 195" stroke="#f7bd2f" strokeWidth={14} markerEnd="" />
      <path d="M 1525 175 L 1548 195 L 1525 215" fill="none" stroke="#f7bd2f" strokeWidth={14} />
    </svg>
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      <Host x={560} y={1065} scale={0.78} mood="surprised" point={60} />
    </svg>
  </AbsoluteFill>
);

export const HkTh3: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Photo src="k00_walled.jpg" style={{ left: 0, top: 0, width: 1920, height: 1080 }} pos="50% 55%" />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0) 45%)" }} />
    <Box x={70} y={70} size={130} text="1841 → 1997" />
    <Box x={70} y={260} size={92} text="HONG KONG" bg="#dc3b33" />
    <div style={{ position: "absolute", right: 70, bottom: 70, width: 620, height: 440, border: "12px solid #f7e8c6", boxShadow: "0 12px 40px rgba(0,0,0,0.7)", overflow: "hidden" }}>
      <Img src={staticFile(R + "k00_pirates.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.2)" }} />
    </div>
  </AbsoluteFill>
);

export const HkTh4: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Sat scale={1.45} x={-300} y={-380} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(0,0,0,0.5), rgba(0,0,0,0) 60%)" }} />
    <Box x={70} y={90} size={190} text="99 YEARS" bg="#f7bd2f" fg="#111" />
    <Box x={70} y={640} size={96} text="LEASED · 1898" />
    <Box x={70} y={800} size={96} text="ENDS · 1997" bg="#dc3b33" />
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      <Host x={1600} y={1060} scale={0.9} mood="smug" point={100} />
    </svg>
  </AbsoluteFill>
);
