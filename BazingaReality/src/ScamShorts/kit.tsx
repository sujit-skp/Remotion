// Shared toolkit for the Story 11 Shorts (promo-reel style; copied from src/BazingaPromo/kit.tsx): word-anchored timing,
// kinetic type, glitch, UI pieces. Palette from the user's image (2026-10-30): P below. setShort(n) picks the Short's words.
import React from "react";
import { AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame } from "remotion";
import { loadFont as loadBaloo } from "@remotion/google-fonts/Baloo2";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import s1 from "./s1-words.json";
import s2 from "./s2-words.json";
import s3 from "./s3-words.json";

export const { fontFamily: HEAD } = loadBaloo("normal", { weights: ["600", "700", "800"], subsets: ["latin"] });
export const { fontFamily: UI } = loadPoppins("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });

export const FPS = 30;
type Words = { duration: number; lineStarts: number[]; words: { i: number; word: string; start: number; end: number }[] };
export const SHORT_WORDS: Record<1 | 2 | 3, Words> = { 1: s1, 2: s2, 3: s3 };
// the Short being drawn; set once per render (like the promo's setTheme) before any scene reads W()
export let WD: Words = s1;
export const setShort = (n: 1 | 2 | 3) => {
  WD = SHORT_WORDS[n];
};
// the user's palette (2026-10-30 image): cyan = signature, coral = tension/emphasis, yellow = discoveries/highlights,
// indigo = science/research, off-white = main background, navy = type + contrast (and the dark scenes)
export const P = { cyan: "#00CFE8", coral: "#FF665A", yellow: "#FFD43B", indigo: "#5146C8", off: "#F7F8F2", navy: "#172B4D" } as const;
// "Night" scenes are now a cheerful bright sky (user, 2026-10-30: "the entire theme is dark … I want cheerful"):
// light cyan at the top to warm cream at the bottom, cyan specks; indigo glows become yellow
export const T = { accent: P.cyan as string, bg: "#e6f9fb" as string, top: "#a9ecf6", bottom: "#fff4d6", alt: P.yellow as string };
// ice stays icy blue in both palettes so the freeze still reads as cold
export const ICE = "#7fe6ff";
export const glowText = (c?: string, k = 1): React.CSSProperties => {
  const col = c ?? T.accent;
  return { textShadow: `0 0 ${22 * k}px ${col}99, 0 0 ${60 * k}px ${col}44` };
};

// colours from the channel logo (pink brain, BAZINGA red, ink) + bright partners
export const C = {
  pink: "#ff9fc2",
  pinkDeep: "#f2679b",
  red: "#e5352f",
  ink: "#1d1d1f",
  yellow: "#ffc94d",
  teal: "#12a39a",
  purple: "#5b3fd1",
  night: "#141a33",
  cream: "#fff7ec",
  sky: "#e8f4ff",
  ice: "#dff4ff",
  iceDeep: "#7cc6ef",
  blue: "#2d6cdf",
  green: "#22b07d",
  muted: "#6b7280",
  line: "#e5e7eb",
};

// VO word start (in frames). Index = word number in sN-words.json (printed by shorts/scripts/build_vo.py).
export const W = (i: number) => Math.round(WD.words[i].start * FPS);
export const WE = (i: number) => Math.round(WD.words[i].end * FPS);
export const total = (n: 1 | 2 | 3) => Math.ceil(SHORT_WORDS[n].duration * FPS);
// first word of script line k (0 = the hook; -1 = the CTA line)
export const L = (k: number) => (k < 0 ? WD.lineStarts[WD.lineStarts.length + k] : WD.lineStarts[k]);
// index of the first word starting with `w` at or after word `from` (punctuation ignored)
export const wi = (w: string, from = 0) => {
  const k = WD.words.findIndex((x, i) => i >= from && x.word.replace(/[^A-Za-z0-9 -]/g, "").toLowerCase().startsWith(w.toLowerCase()));
  if (k < 0) throw new Error(`word not found: ${w}`);
  return k;
};
// scene cut before word i: the middle of the pause in front of it
export const CUT = (i: number) => Math.round((WE(i - 1) + W(i)) / 2);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const IN = Easing.bezier(0.7, 0, 0.84, 0);
export const lerp = (f: number, a: number, b: number, from: number, to: number, easing = OUT) =>
  interpolate(f, [a, b], [from, to], { ...clamp, easing });
export const pop = (f: number, at: number, cfg: Partial<{ damping: number; stiffness: number; mass: number }> = {}) =>
  spring({ frame: f - at, fps: FPS, config: { damping: 13, stiffness: 170, mass: 0.75, ...cfg } });

// camera shake that decays after each hit frame
export const shake = (f: number, hits: number[], amp = 26, len = 10) => {
  let x = 0, y = 0, r = 0;
  for (const h of hits) {
    const d = f - h;
    if (d < 0 || d > len) continue;
    const k = (1 - d / len) ** 2 * amp;
    x += (random(`sx${h}-${d}`) - 0.5) * 2 * k;
    y += (random(`sy${h}-${d}`) - 0.5) * 2 * k;
    r += (random(`sr${h}-${d}`) - 0.5) * 0.06 * k;
  }
  return `translate(${x}px, ${y}px) rotate(${r}deg)`;
};

export const Shake: React.FC<{ hits: number[]; amp?: number; len?: number; children: React.ReactNode }> = ({ hits, amp, len, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ transform: shake(f, hits, amp, len) }}>{children}</AbsoluteFill>;
};

// RGB-split slice glitch over `frames` (absolute frames of the parent sequence)
export const Glitch: React.FC<{ at: number[]; len?: number; children: React.ReactNode }> = ({ at, len = 5, children }) => {
  const f = useCurrentFrame();
  const hit = at.find((a) => f >= a && f < a + len);
  if (hit === undefined) return <AbsoluteFill>{children}</AbsoluteFill>;
  const d = f - hit;
  const bands = 7;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateX(${-14 + d * 3}px)`, mixBlendMode: "screen", filter: "url(#rOnly)", opacity: 0.9 }}>{children}</AbsoluteFill>
      {Array.from({ length: bands }).map((_, i) => {
        const top = (i / bands) * 100;
        const off = (random(`g${hit}-${d}-${i}`) - 0.5) * 90 * (1 - d / len);
        return (
          <AbsoluteFill key={i} style={{ clipPath: `inset(${top}% 0 ${100 - top - 100 / bands}% 0)`, transform: `translateX(${off}px)` }}>
            {children}
          </AbsoluteFill>
        );
      })}
      <AbsoluteFill style={{ transform: `translateX(${12 - d * 2}px)`, mixBlendMode: "screen", filter: "url(#cOnly)", opacity: 0.7 }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

export const ColorFilters: React.FC = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <filter id="rOnly"><feColorMatrix type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" /></filter>
    <filter id="cOnly"><feColorMatrix type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" /></filter>
  </svg>
);

export const Flash: React.FC<{ at: number; len?: number; color?: string; peak?: number }> = ({ at, len = 8, color = "#fff", peak = 1 }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at - 1, at, at + len], [0, peak, 0], clamp);
  return o > 0 ? <AbsoluteFill style={{ background: color, opacity: o, pointerEvents: "none" }} /> : null;
};

// subtle animated film grain
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.06 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 12} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

// soft drifting colour light (brand blobs) for bright scenes
export const Blobs: React.FC<{ colors?: string[]; opacity?: number }> = ({ colors = [P.cyan, P.indigo, P.yellow], opacity = 0.18 }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: "hidden", opacity }}>
      {colors.map((c, i) => {
        const x = 540 + Math.sin(f / 60 + i * 2.1) * 360;
        const y = 960 + Math.cos(f / 75 + i * 1.7) * 640;
        return <div key={i} style={{ position: "absolute", left: x - 450, top: y - 450, width: 900, height: 900, borderRadius: "50%", background: c, filter: "blur(160px)" }} />;
      })}
    </AbsoluteFill>
  );
};

// dark (navy) background: soft drifting glows, a faint cyan dot grid, slow rising light particles
export const Night: React.FC<{ glows?: [number, number, string][] }> = ({ glows = [[300, 400, P.cyan], [800, 1500, P.indigo]] }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${T.top} 0%, ${T.bg} 55%, ${T.bottom} 100%)`, overflow: "hidden" }}>
      {glows.map(([x, y, c0], i) => { const c = c0 === P.indigo ? P.yellow : c0; return (
        <div key={i} style={{ position: "absolute", left: x - 520 + Math.sin(f / 50 + i * 2) * 40, top: y - 520 + Math.cos(f / 60 + i) * 40, width: 1040, height: 1040, borderRadius: "50%", background: `radial-gradient(circle, ${c}48 0%, ${c}1c 40%, ${c}00 70%)` }} />
      ); })}
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(${T.accent}29 2px, transparent 2.5px)`, backgroundSize: "54px 54px", opacity: 0.6 }} />
      {Array.from({ length: 22 }).map((_, i) => {
        const x = random(`px${i}`) * 1080;
        const y = 1980 - ((f * (0.8 + random(`pv${i}`) * 1.4) + random(`py${i}`) * 2100) % 2100);
        const s = 3 + random(`ps${i}`) * 5;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: s, background: T.accent, boxShadow: `0 0 ${s * 3}px ${T.accent}`, opacity: 0.55 }} />;
      })}
    </AbsoluteFill>
  );
};

// bright (off-white) background: soft drifting palette glows, a faint navy dot grid, floating coloured specks
export const Light: React.FC<{ glows?: [number, number, string][] }> = ({ glows = [[260, 380, P.cyan], [860, 1500, P.yellow]] }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: P.off, overflow: "hidden" }}>
      {glows.map(([x, y, c], i) => (
        <div key={i} style={{ position: "absolute", left: x - 560 + Math.sin(f / 55 + i * 2) * 50, top: y - 560 + Math.cos(f / 65 + i) * 50, width: 1120, height: 1120, borderRadius: "50%", background: `radial-gradient(circle, ${c}40 0%, ${c}18 42%, ${c}00 70%)` }} />
      ))}
      <AbsoluteFill style={{ backgroundImage: `radial-gradient(${P.navy}1f 2px, transparent 2.5px)`, backgroundSize: "54px 54px", opacity: 0.7 }} />
      {Array.from({ length: 16 }).map((_, i) => {
        const x = random(`lx${i}`) * 1080;
        const y = 1980 - ((f * (0.6 + random(`lv${i}`) * 1.0) + random(`ly${i}`) * 2100) % 2100);
        const s = 6 + random(`ls${i}`) * 8;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: s, height: s, borderRadius: s, background: [P.cyan, P.yellow, P.coral, P.indigo][i % 4], opacity: 0.45 }} />;
      })}
    </AbsoluteFill>
  );
};

// words that rise out of a mask, one per VO word frame (or staggered)
export const Rise: React.FC<{
  text: string;
  at: number | number[];
  size: number;
  color?: string;
  weight?: number;
  highlight?: Record<string, string>;
  stagger?: number;
  align?: "left" | "center";
  lineHeight?: number;
  font?: string;
  letterSpacing?: number;
}> = ({ text, at, size, color = P.navy as string, weight = 800, highlight = {}, stagger = 3, align = "center", lineHeight = 1.05, font = HEAD, letterSpacing = -0.02 }) => {
  const f = useCurrentFrame();
  const ws = text.split(" ");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: align === "center" ? "center" : "flex-start", columnGap: size * 0.26, fontFamily: font, fontWeight: weight, fontSize: size, lineHeight, letterSpacing: `${letterSpacing}em`, color }}>
      {ws.map((w, i) => {
        const start = Array.isArray(at) ? at[Math.min(i, at.length - 1)] : at + i * stagger;
        const p = pop(f, start, { damping: 20, stiffness: 110 });
        const clean = w.replace(/[.,?!]/g, "");
        return (
          <span key={i} style={{ display: "inline-block", overflow: "hidden", paddingBottom: size * 0.12, marginBottom: -size * 0.12 }}>
            <span style={{ display: "inline-block", transform: `translateY(${(1 - p) * 90}%) rotate(${(1 - p) * 3}deg)`, opacity: p < 0.03 ? 0 : 1, color: highlight[clean] ?? color }}>{w}</span>
          </span>
        );
      })}
    </div>
  );
};

export const Cursor: React.FC<{ x: number; y: number; press?: number; scale?: number }> = ({ x, y, press = 0, scale = 1 }) => (
  <svg width={70 * scale} height={70 * scale} viewBox="0 0 24 24" style={{ position: "absolute", left: x, top: y, transform: `scale(${1 - press * 0.18})`, transformOrigin: "10% 10%", filter: "drop-shadow(0 8px 14px rgba(0,0,0,.35))" }}>
    <path d="M4 2 L4 20 L9 15.5 L12.5 22.5 L15.5 21 L12 14 L19 14 Z" fill="#111" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

export const Ripple: React.FC<{ x: number; y: number; at: number; color?: string; size?: number }> = ({ x, y, at, color = "#fff", size = 260 }) => {
  const f = useCurrentFrame();
  const p = lerp(f, at, at + 16, 0, 1);
  if (f < at || p >= 1) return null;
  return <div style={{ position: "absolute", left: x - (size * p) / 2, top: y - (size * p) / 2, width: size * p, height: size * p, borderRadius: "50%", border: `${8 * (1 - p)}px solid ${color}`, opacity: 1 - p }} />;
};

// radial particle burst (dots + streaks)
export const Burst: React.FC<{ x: number; y: number; at: number; colors?: string[]; n?: number; dist?: number; len?: number }> = ({ x, y, at, colors = [P.cyan, P.coral, P.yellow, P.indigo], n = 22, dist = 420, len = 26 }) => {
  const f = useCurrentFrame();
  const d = f - at;
  if (d < 0 || d > len) return null;
  const p = OUT(d / len);
  return (
    <>
      {Array.from({ length: n }).map((_, i) => {
        const a = (i / n) * Math.PI * 2 + random(`b${at}${i}`) * 0.4;
        const r = dist * (0.55 + random(`r${at}${i}`) * 0.6) * p;
        const s = (10 + random(`s${at}${i}`) * 16) * (1 - p * 0.8);
        const streak = i % 3 === 0;
        return (
          <div key={i} style={{ position: "absolute", left: x + Math.cos(a) * r - s / 2, top: y + Math.sin(a) * r - s / 2, width: streak ? s * 3.5 : s, height: s, borderRadius: s, background: colors[i % colors.length], transform: `rotate(${(a * 180) / Math.PI}deg)`, opacity: 1 - p * 0.9 }} />
        );
      })}
    </>
  );
};

export const Ring: React.FC<{ x: number; y: number; at: number; color?: string; size?: number; len?: number; width?: number }> = ({ x, y, at, color = P.cyan as string, size = 900, len = 20, width = 14 }) => {
  const f = useCurrentFrame();
  const d = f - at;
  if (d < 0 || d > len) return null;
  const p = OUT(d / len);
  return <div style={{ position: "absolute", left: x - (size * p) / 2, top: y - (size * p) / 2, width: size * p, height: size * p, borderRadius: "50%", border: `${width * (1 - p) + 1}px solid ${color}`, opacity: 1 - p }} />;
};

// phone frame; children render inside a 600x1260 screen
export const Phone: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; dark?: boolean }> = ({ children, style, dark }) => (
  <div style={{ position: "absolute", width: 640, height: 1300, borderRadius: 96, background: "#0b0b0f", padding: 20, boxShadow: "0 60px 120px rgba(15,27,77,.35), 0 0 0 3px #2a2c35 inset", ...style }}>
    <div style={{ position: "relative", width: 600, height: 1260, borderRadius: 78, overflow: "hidden", background: dark ? C.night : "#fff" }}>
      {children}
      <div style={{ position: "absolute", top: 18, left: 210, width: 180, height: 50, borderRadius: 30, background: "#0b0b0f" }} />
    </div>
  </div>
);

export const Check: React.FC<{ size?: number; color?: string; bg?: string; draw?: number }> = ({ size = 40, color = "#fff", bg = C.green, draw = 1 }) => (
  <div style={{ width: size, height: size, borderRadius: "50%", background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    <svg width={size * 0.6} height={size * 0.6} viewBox="0 0 24 24">
      <path d="M20 6 9 17l-5-5" fill="none" stroke={color} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={24} strokeDashoffset={24 * (1 - draw)} />
    </svg>
  </div>
);

export const Chip: React.FC<{ children: React.ReactNode; color?: string; bg?: string; size?: number; style?: React.CSSProperties }> = ({ children, color = P.navy as string, bg = "#fff", size = 30, style }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: size * 0.4, padding: `${size * 0.42}px ${size * 0.8}px`, borderRadius: 999, background: bg, color, fontFamily: UI, fontWeight: 600, fontSize: size, boxShadow: "0 10px 30px rgba(15,27,77,.12)", whiteSpace: "nowrap", ...style }}>
    {children}
  </div>
);

// eyebrow label like the site's section kickers ("WAYS TO STAY")
export const Eyebrow: React.FC<{ children: React.ReactNode; color?: string; size?: number }> = ({ children, color = P.indigo as string, size = 30 }) => (
  <div style={{ fontFamily: UI, fontWeight: 600, fontSize: size, letterSpacing: "0.24em", color, textTransform: "uppercase" }}>{children}</div>
);
