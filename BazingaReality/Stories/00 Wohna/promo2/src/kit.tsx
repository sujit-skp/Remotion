import React from "react";
import { AbsoluteFill, Easing, Freeze, Img, interpolate, OffthreadVideo, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadVietnam } from "@remotion/google-fonts/BeVietnamPro";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import words from "./words.json";

// Brand Book (brief): Be Vietnam for headlines, Poppins for captions/UI
export const { fontFamily: HEAD } = loadVietnam("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin"] });
export const { fontFamily: UI } = loadPoppins("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });

export const FPS = 30;
export const C = {
  blue: "#1e4fcc", // Brand Book blue: trust, booking
  coral: "#ff5a57", // Brand Book coral: energy, calls to action
  grey: "#d9d9d9", // Brand Book grey: neutral support
  logo: "#334eac", // the site's logo mark colour
  navy: "#0b2a5b", // site's dark buttons
  ink: "#1d2333",
  muted: "#6b7280",
  line: "#e6e8ef",
  soft: "#f5f6fa",
  green: "#16a34a",
  amber: "#f59e0b",
  cream: "#fff8ef",
};

// VO word timings (src/words.json, from scripts/build_vo.py). W(i) = start frame of word i.
export const W = (i: number) => Math.round(words.words[i].start * FPS);
export const WE = (i: number) => Math.round(words.words[i].end * FPS);
export const TOTAL = Math.ceil(words.duration * FPS);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
export const lerp = (f: number, a: number, b: number, from: number, to: number, easing = OUT) =>
  interpolate(f, [a, b], [from, to], { ...clamp, easing });
export const pop = (f: number, at: number, cfg: Partial<{ damping: number; stiffness: number; mass: number }> = {}) =>
  spring({ frame: f - at, fps: FPS, config: { damping: 26, stiffness: 70, mass: 1, ...cfg } });

// A Flow clip (watermark already removed), muted; `from` = seconds into the clip.
export const Clip: React.FC<{ n: number; from?: number; zoom?: number; ox?: number; oy?: number; fit?: "cover"; pos?: string; drift?: number }> = ({
  n, from = 0, zoom = 1, ox = 50, oy = 50, pos = "50% 50%", drift = 0.04,
}) => {
  const f = useCurrentFrame();
  const z = zoom * (1 + drift * Math.min(1, f / 150)); // gentle push so held shots never feel frozen
  // the clips are 7.9 s long: a shot that runs past the end holds the last good frame (v11 shots are longer)
  const cf = Math.max(0, Math.min(f, Math.round((7.8 - from) * FPS)));
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Freeze frame={cf}>
        <OffthreadVideo
          src={staticFile(`clips/s${n}.mp4`)}
          muted
          startFrom={Math.round(from * FPS)}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, transform: `scale(${z})`, transformOrigin: `${ox}% ${oy}%` }}
        />
      </Freeze>
    </AbsoluteFill>
  );
};

export const Avatar: React.FC<{ who: "mia" | "daniel" | "aisha" | "jonas"; size?: number; ring?: string }> = ({ who, size = 64, ring = "#fff" }) => (
  <Img
    src={staticFile(`avatars/${who}.png`)}
    style={{ width: size, height: size, borderRadius: "50%", border: `${Math.max(2, size / 22)}px solid ${ring}`, objectFit: "cover", boxShadow: "0 6px 18px rgba(16,24,64,.18)" }}
  />
);

export const Logo: React.FC<{ size?: number; color?: string; text?: boolean; textSize?: number }> = ({ size = 40, color = C.logo, text = true, textSize }) => (
  <div style={{ display: "flex", alignItems: "center", gap: size * 0.28 }}>
    <div
      style={{
        width: size, height: size, backgroundColor: color,
        WebkitMaskImage: `url(${staticFile("img/wohna-mark.svg")})`, maskImage: `url(${staticFile("img/wohna-mark.svg")})`,
        WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat", WebkitMaskPosition: "center", maskPosition: "center",
      }}
    />
    {text && <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: textSize ?? size * 0.62, color, letterSpacing: 0.5 }}>WOHNA</div>}
  </div>
);

// Headline line that lands on a VO word: slides up + unblurs.
export const Line: React.FC<{ at: number; out?: number; children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }> = ({ at, out, children, size = 92, color = C.blue, style }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, { damping: 26, stiffness: 70 });
  const gone = out === undefined ? 0 : lerp(f, out - 10, out, 0, 1, INOUT);
  return (
    <div
      style={{
        fontFamily: HEAD, fontWeight: 900, fontSize: size, lineHeight: 1.02, color, letterSpacing: -1,
        opacity: lerp(f, at, at + 18, 0, 1) * (1 - gone), transform: `translateY(${(1 - p) * 18 - gone * 10}px)`, filter: `blur(${lerp(f, at, at + 16, 5, 0)}px)`, ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Dot: React.FC<{ color?: string }> = ({ color = C.coral }) => <span style={{ color }}>.</span>;

// Rounded media card that pops in
export const Card: React.FC<{ at?: number; x: number; y: number; w: number; h: number; r?: number; children: React.ReactNode; from?: "left" | "right" | "up" }> = ({
  at = 0, x, y, w, h, r = 34, children, from = "left",
}) => {
  const f = useCurrentFrame();
  const p = pop(f, at);
  const dx = from === "left" ? -120 : from === "right" ? 120 : 0, dy = from === "up" ? 120 : 0;
  return (
    <div
      style={{
        position: "absolute", left: x, top: y, width: w, height: h, borderRadius: r, overflow: "hidden",
        transform: `translate(${(1 - p) * dx * 0.4}px, ${(1 - p) * dy * 0.4}px) scale(${0.98 + 0.02 * p})`, opacity: lerp(f, at, at + 18, 0, 1),
        boxShadow: "0 30px 70px rgba(20,30,80,.22)", background: "#000",
      }}
    >
      {children}
    </div>
  );
};

// Soft warm background for graphic/UI scenes (brand blue + coral glows on off-white)
export const Backdrop: React.FC<{ tone?: "light" | "blue" }> = ({ tone = "light" }) => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 40) * 30;
  if (tone === "blue")
    return (
      <AbsoluteFill style={{ background: `radial-gradient(1200px 800px at ${30 + a / 10}% 20%, #3a6af0 0%, ${C.blue} 45%, #15379a 100%)` }} />
    );
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(900px 600px at ${85 + a / 20}% 15%, rgba(255,90,87,.16), transparent 60%), radial-gradient(1000px 700px at ${10 - a / 20}% 90%, rgba(30,79,204,.14), transparent 60%), #fbfaf8`,
      }}
    />
  );
};

// Quick branded wipe over a cut: blue then coral bars sweep across (brief: "quick graphic transitions connecting the stories")
export const Wipe: React.FC<{ at: number; dir?: 1 | -1 }> = ({ at, dir = 1 }) => {
  const f = useCurrentFrame();
  if (f < at - 8 || f > at + 9) return null;
  const bar = (delay: number, color: string, k: number) => {
    const p = interpolate(f, [at - 8 + delay, at + delay, at + 8 + delay], [-1.2, 0, 1.2], { ...clamp, easing: INOUT });
    return (
      <div key={color + k} style={{ position: "absolute", top: -200, bottom: -200, left: "50%", width: 2400, marginLeft: -1200, background: color, transform: `translateX(${p * 2300 * dir}px) skewX(-14deg)` }} />
    );
  };
  return <AbsoluteFill style={{ pointerEvents: "none" }}>{[bar(0, C.coral, 0), bar(2, C.blue, 1)]}</AbsoluteFill>;
};

// Where a point (x, y) of a w×h element lands when it is mapped onto the quad (same maths as quadMatrix)
export const quadPoint = (w: number, h: number, q: [number, number][], x: number, y: number): [number, number] => {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / det, hh = (dx1 * dy3 - dx3 * dy1) / det;
  const u = x / w, v = y / h, d = g * u + hh * v + 1;
  return [((x1 - x0 + g * x1) * u + (x3 - x0 + hh * x3) * v + x0) / d, ((y1 - y0 + g * y1) * u + (y3 - y0 + hh * y3) * v + y0) / d];
};

// Map a w×h element onto a quad (TL, TR, BR, BL) with a CSS matrix3d (laptop screen in s4)
export const quadMatrix = (w: number, h: number, q: [number, number][]) => {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const det = dx1 * dy2 - dx2 * dy1;
  const g = (dx3 * dy2 - dx2 * dy3) / det, hh = (dx1 * dy3 - dx3 * dy1) / det;
  const a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, c = x0, d = y1 - y0 + g * y1, e = y3 - y0 + hh * y3, ff = y0;
  return `matrix3d(${a / w},${d / w},0,${g / w},${b / h},${e / h},0,${hh / h},0,0,1,0,${c},${ff},0,1)`;
};
