// Shared look for the Publisher promo: Publisher's own palette (coral / navy / slate), IBM Plex, clay shadows.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/IBMPlexSans";
import { loadFont as loadMono } from "@remotion/google-fonts/IBMPlexMono";

export const { fontFamily: SANS } = loadFont("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });
export const { fontFamily: MONO } = loadMono("normal", { weights: ["500"], subsets: ["latin"] });

export const C = {
  coral: "#DB8084",
  coral2: "#E9A2A5",
  coralInk: "#B04D53",
  navy: "#23314A",
  navy2: "#2F4263",
  slate: "#8FA1B1",
  paper: "#F7F2F3",
  green: "#1F8A5B",
  yt: "#FF0033",
  fb: "#1877F2",
};

export const CLAY =
  "0 30px 60px -18px rgba(35,49,74,.35), 0 10px 20px -10px rgba(35,49,74,.18), inset 0 -6px 14px rgba(35,49,74,.08), inset 0 4px 10px rgba(255,255,255,.9)";

export const useT = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return f / fps;
};

const smooth = Easing.bezier(0.22, 1, 0.36, 1);
/** 0 → 1 between t0 and t1 with a soft ease-out. */
export const ease = (t: number, t0: number, t1: number) =>
  interpolate(t, [t0, t1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: smooth });

/** Springy 0 → 1 (slight overshoot) starting at t0. */
export const usePop = (t0: number, damping = 13) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - t0 * fps, fps, config: { damping, stiffness: 170, mass: 0.9 } });
};

/** A scene that fades/blurs in over its first 0.4 s and out over its last 0.4 s (scenes overlap by 0.4 s). */
export const Scene: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const t = useT();
  if (t < from || t > to) return null;
  const i = ease(t, from, from + 0.4);
  const o = ease(t, to - 0.4, to);
  return (
    <AbsoluteFill
      style={{
        opacity: i * (1 - o),
        transform: `scale(${1.04 - 0.04 * i - 0.03 * o})`,
        filter: i < 1 || o > 0 ? `blur(${(1 - i) * 14 + o * 12}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Kinetic line: each word blurs/slides in at its own time. */
export const Words: React.FC<{
  words: [string, number][];
  size: number;
  color?: string;
  weight?: number;
  style?: React.CSSProperties;
}> = ({ words, size, color = C.navy, weight = 600, style }) => {
  const t = useT();
  return (
    <div
      style={{
        fontFamily: SANS,
        fontSize: size,
        fontWeight: weight,
        color,
        letterSpacing: -size * 0.025,
        lineHeight: 1.1,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: `0 ${size * 0.26}px`,
        ...style,
      }}
    >
      {words.map(([w, at], k) => {
        const p = ease(t, at - 0.06, at + 0.32);
        return (
          <span
            key={k}
            style={{
              opacity: p,
              transform: `translateY(${(1 - p) * size * 0.35}px)`,
              filter: p < 1 ? `blur(${(1 - p) * 10}px)` : undefined,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

/** A region of one of the 3200×2000 Publisher screenshots, shown `width` px wide. */
export const Crop: React.FC<{ src: string; x: number; y: number; w: number; h: number; width: number; style?: React.CSSProperties }> = ({
  src,
  x,
  y,
  w,
  h,
  width,
  style,
}) => {
  const s = width / w;
  return (
    <div style={{ width, height: h * s, overflow: "hidden", position: "relative", ...style }}>
      <Img
        src={staticFile(`promo/${src}`)}
        style={{ position: "absolute", left: -x * s, top: -y * s, width: 3200 * s, height: 2000 * s, maxWidth: "none" }}
      />
    </div>
  );
};

/** Browser window around a full screenshot. */
export const BrowserFrame: React.FC<{ src: string; width: number; dark?: boolean }> = ({ src, width, dark }) => (
  <div style={{ width, borderRadius: 22, overflow: "hidden", boxShadow: CLAY, background: dark ? "#141c2b" : "#fff" }}>
    <div style={{ height: 44, display: "flex", alignItems: "center", gap: 9, padding: "0 18px", background: dark ? "#1b2538" : "#EEF0F4" }}>
      {["#F26B6B", "#F5C451", "#5CC97B"].map((c) => (
        <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c }} />
      ))}
      <div
        style={{
          marginLeft: 22,
          height: 26,
          padding: "0 16px",
          borderRadius: 13,
          background: dark ? "#2a3550" : "#fff",
          color: dark ? "#9fb0c4" : "#6b7a8c",
          fontFamily: MONO,
          fontSize: 15,
          display: "flex",
          alignItems: "center",
        }}
      >
        localhost:4000
      </div>
    </div>
    <Crop src={src} x={0} y={0} w={3200} h={2000} width={width} />
  </div>
);

export const Logo: React.FC<{ size: number; style?: React.CSSProperties }> = ({ size, style }) => (
  <svg viewBox="0 0 32 32" width={size} height={size} style={{ filter: "drop-shadow(0 18px 30px rgba(219,128,132,.45))", ...style }}>
    <defs>
      <linearGradient id="promo-logo" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#E9A2A5" />
        <stop offset="1" stopColor="#DB8084" />
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="9" fill="url(#promo-logo)" />
    <path d="M12.5 10.2v11.6l9.4-5.8z" fill="#23314A" />
  </svg>
);

// Platform marks (the same paths as publisher/web/src/components/brand.tsx).
export type Platform = "youtube" | "instagram" | "facebook" | "tiktok";
export const PlatformGlyph: React.FC<{ p: Platform; size: number }> = ({ p, size }) => {
  if (p === "youtube")
    return (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <path
          fill={C.yt}
          d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8Z"
        />
        <path fill="#fff" d="m9.6 15.6 6.3-3.6-6.3-3.6z" />
      </svg>
    );
  if (p === "instagram")
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="url(#ig-g)" strokeWidth={2.2}>
        <defs>
          <linearGradient id="ig-g" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#F58529" />
            <stop offset="0.5" stopColor="#DD2A7B" />
            <stop offset="1" stopColor="#8134AF" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.7" fill="#DD2A7B" stroke="none" />
      </svg>
    );
  if (p === "facebook")
    return (
      <svg viewBox="0 0 24 24" width={size} height={size}>
        <path
          fill={C.fb}
          d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z"
        />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" width={size} height={size}>
      <path
        fill="#111"
        d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v3.1c-1.4.1-2.7-.3-4-1.1v5.9c0 3.9-2.9 6.3-6.4 6.3-3.6 0-6.1-2.8-5.9-6.1.2-3.3 3-5.6 6.6-5.3v3.2c-.4-.1-.8-.1-1.2 0-1.4.3-2.3 1.4-2.2 2.7.1 1.3 1.2 2.3 2.6 2.3 1.6 0 2.6-1.1 2.6-3V3h4Z"
      />
    </svg>
  );
};

/** White clay tile holding a platform mark. */
export const Tile: React.FC<{ p: Platform; size: number }> = ({ p, size }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.28,
      background: "linear-gradient(160deg,#ffffff,#f1f3f7)",
      boxShadow: CLAY,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <PlatformGlyph p={p} size={size * 0.56} />
  </div>
);

// Small line icons (stroke = currentColor).
const I = (d: React.ReactNode) => {
  const Icon: React.FC<{ size: number; color?: string }> = ({ size, color = "currentColor" }) => (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
      {d}
    </svg>
  );
  return Icon;
};
export const IconCheck = I(<path d="M5 12.5l4.5 4.5L19 7.5" />);
export const IconTitle = I(<path d="M5 6h14M12 6v13" />);
export const IconText = I(<path d="M4 7h16M4 12h16M4 17h10" />);
export const IconTag = I(
  <>
    <path d="M3 12V4h8l10 10-7 7z" />
    <circle cx="7.5" cy="8.5" r="1.3" />
  </>,
);
export const IconImage = I(
  <>
    <rect x="3" y="4" width="18" height="16" rx="3" />
    <path d="M3 17l5-5 4 4 3-3 6 6" />
    <circle cx="15.5" cy="9" r="1.6" />
  </>,
);
export const IconCaption = I(
  <>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="M7 11h4M13 11h4M7 15h7" />
  </>,
);
export const IconMoon = I(<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" />);
export const IconRefresh = I(
  <>
    <path d="M20 12a8 8 0 1 1-2.4-5.7" />
    <path d="M20 4v5h-5" />
  </>,
);
export const IconPause = I(
  <>
    <path d="M9 6v12M15 6v12" />
  </>,
);
export const IconFolder = I(<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />);

/** Clay pill with an icon disc, like the reference ad's "plugins" pills. */
export const Pill: React.FC<{
  icon?: React.ReactNode;
  children: React.ReactNode;
  size?: number;
  bg?: string;
  color?: string;
  style?: React.CSSProperties;
}> = ({ icon, children, size = 40, bg = `linear-gradient(180deg,${C.coral2},${C.coral})`, color = "#fff", style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: size * 0.4,
      height: size * 1.9,
      padding: icon ? `0 ${size * 0.8}px 0 ${size * 0.3}px` : `0 ${size * 0.8}px`,
      borderRadius: size,
      background: bg,
      color,
      fontFamily: SANS,
      fontWeight: 600,
      fontSize: size,
      letterSpacing: -0.5,
      whiteSpace: "nowrap",
      boxShadow:
        "0 22px 40px -14px rgba(35,49,74,.35), inset 0 -5px 10px rgba(0,0,0,.10), inset 0 4px 8px rgba(255,255,255,.45)",
      ...style,
    }}
  >
    {icon && (
      <div
        style={{
          width: size * 1.35,
          height: size * 1.35,
          borderRadius: size,
          background: "rgba(255,255,255,.95)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: bg.includes("#fff") ? C.navy : C.coralInk,
        }}
      >
        {icon}
      </div>
    )}
    {children}
  </div>
);

/** Mouse pointer; `press` 0..1 squashes it on a click. */
export const Cursor: React.FC<{ x: number; y: number; press?: number }> = ({ x, y, press = 0 }) => (
  <svg
    viewBox="0 0 24 24"
    width={64}
    height={64}
    style={{ position: "absolute", left: x, top: y, transform: `scale(${1 - press * 0.15})`, transformOrigin: "10% 10%", filter: "drop-shadow(0 6px 10px rgba(0,0,0,.3))" }}
  >
    <path d="M4 2.5l15 9.2-6.6 1.4 3.6 7.1-2.9 1.4-3.6-7.1L4.6 19z" fill="#fff" stroke={C.navy} strokeWidth={1.5} strokeLinejoin="round" />
  </svg>
);

/** Positions an element by its centre. */
export const At: React.FC<{ x: number; y: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, children, style }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: "translate(-50%,-50%)", ...style }}>{children}</div>
);
