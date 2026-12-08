import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadVietnam } from "@remotion/google-fonts/BeVietnamPro";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import words from "./words.json";

export const { fontFamily: HEAD } = loadVietnam("normal", { weights: ["600", "700", "800", "900"], subsets: ["latin"] });
export const { fontFamily: UI } = loadPoppins("normal", { weights: ["400", "500", "600", "700"], subsets: ["latin"] });

export const FPS = 30;
export const W_PX = 1080;
export const H_PX = 1920;

export const C = {
  blue: "#1e4fcc",      // Wohna Brand Blue
  blueDeep: "#14379a",
  logo: "#334eac",      // Wohna Mark Blue
  navy: "#0b2a5b",      // Deep UI Navy
  coral: "#ff5a57",     // Accent Coral (CTAs/highlights only)
  offWhite: "#fbfaf8",  // Warm Off-White
  ink: "#151b2c",
  muted: "#64748b",
  line: "#e6e8ef",
  soft: "#f5f6fa",
  green: "#16a34a",
  amber: "#f59e0b",
};

export const W = (i: number) => Math.round(words.words[i].start * FPS);
export const WE = (i: number) => Math.round(words.words[i].end * FPS);
export const WS = (i: number) => words.words[i].start;
export const TOTAL = Math.ceil(words.duration * FPS);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const INOUT = Easing.bezier(0.65, 0, 0.35, 1);

export const lerp = (f: number, a: number, b: number, from: number, to: number, easing = OUT) =>
  interpolate(f, [a, b], [from, to], { ...clamp, easing });

export const pop = (f: number, at: number, cfg: Partial<{ damping: number; stiffness: number; mass: number }> = {}) =>
  spring({ frame: f - at, fps: FPS, config: { damping: 22, stiffness: 95, mass: 1, ...cfg } });

export const Logo: React.FC<{ size?: number; color?: string; text?: boolean; textSize?: number }> = ({
  size = 44, color = C.logo, text = true, textSize,
}) => (
  <div style={{ display: "flex", alignItems: "center", gap: size * 0.28 }}>
    <div
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        WebkitMaskImage: `url(${staticFile("img/wohna-mark.svg")})`,
        maskImage: `url(${staticFile("img/wohna-mark.svg")})`,
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
    {text && (
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: textSize ?? size * 0.58, color, letterSpacing: 0.6 }}>
        WOHNA
      </div>
    )}
  </div>
);

export const Backdrop: React.FC<{ tone?: "light" | "blue" }> = ({ tone = "light" }) => {
  const f = useCurrentFrame();
  const a = Math.sin(f / 36) * 28;
  if (tone === "blue") {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(1100px 900px at ${35 + a / 8}% 18%, #3566ee 0%, ${C.blue} 48%, ${C.blueDeep} 100%)`,
        }}
      />
    );
  }
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(900px 750px at ${85 + a / 15}% 12%, rgba(30,79,204,.12), transparent 60%), radial-gradient(850px 750px at ${12 - a / 15}% 88%, rgba(255,90,87,.09), transparent 60%), ${C.offWhite}`,
      }}
    />
  );
};

export const Line: React.FC<{
  at: number;
  out?: number;
  children: React.ReactNode;
  size?: number;
  color?: string;
  align?: "left" | "center";
  style?: React.CSSProperties;
}> = ({ at, out, children, size = 76, color = C.ink, align = "left", style }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, { damping: 24, stiffness: 85 });
  const gone = out === undefined ? 0 : lerp(f, out - 10, out, 0, 1, INOUT);
  return (
    <div
      style={{
        fontFamily: HEAD,
        fontWeight: 900,
        fontSize: size,
        lineHeight: 1.04,
        color,
        letterSpacing: -1.2,
        textAlign: align,
        opacity: lerp(f, at, at + 12, 0, 1) * (1 - gone),
        transform: `translateY(${(1 - p) * 22 - gone * 12}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const Dot: React.FC<{ color?: string }> = ({ color = C.coral }) => <span style={{ color }}>.</span>;

// Subtle drifting snowflakes for Vienna December winter ambience (used lightly on hook/CTA)
const FLAKES = Array.from({ length: 24 }, (_, i) => ({
  x: (i * 173) % 1080,
  y0: (i * 257) % 1920,
  r: 3 + (i % 4) * 1.6,
  spd: 1.8 + (i % 5) * 0.55,
  drift: 18 + (i % 3) * 12,
  op: 0.22 + (i % 4) * 0.11,
}));

export const Snowfall: React.FC<{ clip?: { left: number; top: number; width: number; height: number } }> = ({ clip }) => {
  const f = useCurrentFrame();
  const box = clip ? { left: clip.left, top: clip.top, width: clip.width, height: clip.height } : { inset: 0 };
  return (
    <div style={{ position: "absolute", ...box, overflow: "hidden", pointerEvents: "none" }}>
      {FLAKES.map((fl, idx) => {
        const y = (fl.y0 + f * fl.spd) % 1920;
        const x = fl.x + Math.sin(f / 26 + idx) * fl.drift;
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: fl.r * 2,
              height: fl.r * 2,
              borderRadius: "50%",
              background: "#fff",
              opacity: fl.op,
              filter: "blur(0.6px)",
            }}
          />
        );
      })}
    </div>
  );
};

// Subtle rising coffee steam wisps
export const SteamWisps: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: x, top: y, pointerEvents: "none" }}>
      {[0, 1, 2].map((i) => {
        const cyc = ((f + i * 24) % 72) / 72;
        const dy = -cyc * 140;
        const dx = Math.sin(cyc * Math.PI * 2 + i) * 16;
        const op = Math.sin(cyc * Math.PI) * 0.34;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: dx - 18,
              top: dy - 18,
              width: 36 + cyc * 24,
              height: 36 + cyc * 24,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(255,255,255,0.65), rgba(255,255,255,0))",
              opacity: op,
              filter: "blur(6px)",
            }}
          />
        );
      })}
    </div>
  );
};
