import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, staticFile } from "remotion";
import { loadFont as loadYatra } from "@remotion/google-fonts/YatraOne";
import { loadFont as loadTiro } from "@remotion/google-fonts/TiroDevanagariHindi";
import { loadFont as loadKalam } from "@remotion/google-fonts/Kalam";
import type { CardStyle } from "./types";
import { CARD } from "./timeline";

const yatra = loadYatra("normal", { subsets: ["devanagari", "latin"] }).fontFamily;
const tiro = loadTiro("normal", { subsets: ["devanagari", "latin"] }).fontFamily;
const kalam = loadKalam("normal", { weights: ["400", "700"], subsets: ["devanagari", "latin"] }).fontFamily;

const GOLD = "linear-gradient(180deg, #FFF6C9 0%, #FFD86B 38%, #E9A21F 62%, #FFE7A0 100%)";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const easeOut = Easing.out(Easing.cubic);

// ---------- the card artwork: the user's PNG from Flow (gold on black, screen-blended) or a code-drawn stand-in ----------

const CARD_W = 760; // visible card box, px of the 1920 frame
const CARD_H = 250;

const Divider: React.FC<{ w: number }> = ({ w }) => (
  <svg width={w} height={26} viewBox={`0 0 ${w} 26`} style={{ display: "block", margin: "6px auto" }}>
    <defs>
      <linearGradient id="dv" x1="0" x2="1">
        <stop offset="0" stopColor="#E9A21F" stopOpacity="0" />
        <stop offset="0.5" stopColor="#FFE7A0" />
        <stop offset="1" stopColor="#E9A21F" stopOpacity="0" />
      </linearGradient>
    </defs>
    <rect x="0" y="12" width={w} height="2" fill="url(#dv)" />
    <g transform={`translate(${w / 2} 13)`} fill="#FFD86B">
      <path d="M0 -11 C5 -5 5 5 0 11 C-5 5 -5 -5 0 -11Z" />
      <path d="M0 0 C7 -9 15 -6 17 -1 C11 1 5 2 0 0Z" />
      <path d="M0 0 C-7 -9 -15 -6 -17 -1 C-11 1 -5 2 0 0Z" />
    </g>
  </svg>
);

const CodeCard: React.FC<{ title: string; sub: string }> = ({ title, sub }) => (
  <div style={{ width: CARD_W, height: CARD_H, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
    <div
      style={{
        fontFamily: yatra,
        fontSize: 92,
        lineHeight: 1.15,
        background: GOLD,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
        filter: "drop-shadow(0 0 14px rgba(255,190,70,0.75)) drop-shadow(0 3px 2px rgba(60,25,0,0.9))",
        whiteSpace: "nowrap",
      }}
    >
      {title}
    </div>
    <Divider w={420} />
    <div
      style={{
        fontFamily: tiro,
        fontSize: 34,
        color: "#FFF1C9",
        textShadow: "0 0 10px rgba(255,190,70,0.7), 0 2px 3px rgba(40,15,0,0.95)",
        whiteSpace: "nowrap",
      }}
    >
      {sub}
    </div>
  </div>
);

// Flow cards are 16:9 with the plate in the central third: show only that middle, screen-blended so the black vanishes
const PngCard: React.FC<{ src: string; bright?: number }> = ({ src, bright = 1 }) => {
  const W = CARD_W / 0.56; // the visible window is the middle 56 % × 46 % of the image
  const H = W * (9 / 16);
  return (
    <div style={{ width: CARD_W, height: CARD_H, position: "relative", overflow: "hidden" }}>
      <Img
        src={src}
        style={{
          position: "absolute",
          width: W,
          height: H,
          left: (CARD_W - W) / 2,
          top: (CARD_H - H) / 2,
          mixBlendMode: "screen",
          filter: bright !== 1 ? `brightness(${bright})` : undefined,
        }}
      />
    </div>
  );
};

const Art: React.FC<{ png: string | null; title: string; sub: string; bright?: number }> = ({ png, title, sub, bright }) =>
  png ? <PngCard src={png} bright={bright} /> : <div style={{ filter: bright && bright !== 1 ? `brightness(${bright})` : undefined }}><CodeCard title={title} sub={sub} /></div>;

// ---------- placement ----------

const SLOT: Record<string, { left: number; top: number }> = {
  "left-low": { left: 70, top: 1080 - CARD_H - 90 },
  "right-low": { left: 1920 - CARD_W - 70, top: 1080 - CARD_H - 90 },
  "left-high": { left: 70, top: 90 },
  "right-high": { left: 1920 - CARD_W - 70, top: 190 }, // below the logo
  top: { left: (1920 - CARD_W) / 2, top: 80 },
  bottom: { left: (1920 - CARD_W) / 2, top: 1080 - CARD_H - 70 },
};

// ---------- "ink": handwritten brush-pen name at the bottom centre, written on and wiped off left → right ----------

const CREAM = "#FFF1D6";
const inkGlow = (k: number) =>
  `0 0 ${10 * k}px rgba(255,176,70,0.85), 0 0 ${26 * k}px rgba(255,150,40,0.55), 0 3px 4px rgba(30,12,0,0.95)`;

const InkName: React.FC<{ t: number; slot: string; title: string; sub: string }> = ({ t, slot, title, sub }) => {
  const { inDur, hold, outDur } = CARD;
  const total = inDur + hold + outDur;
  if (t < 0 || t > total) return null;
  const write = interpolate(t, [0, inDur + 0.3], [0, 1], clamp); // linear, like a pen moving
  const wipe = interpolate(t, [inDur + hold, total], [0, 1], clamp);
  const edgeIn = write * 125 - 10;
  const edgeOut = wipe * 125 - 10;
  const mask = `linear-gradient(90deg, transparent ${edgeOut - 10}%, black ${edgeOut}%, black ${edgeIn}%, transparent ${edgeIn + 10}%)`;
  const subIn = interpolate(t, [0.45, inDur + 0.5], [0, 1], clamp) * (1 - wipe);
  const lift = (1 - easeOut(Math.min(1, t / inDur))) * 10 + easeOut(wipe) * -10;
  const glow = 1 + 0.12 * Math.sin(t * 2.4);
  // top / middle / bottom are centred; left-*/right-* put the name over one half of the frame
  // (right-high sits below the logo) so it can clear a character standing in the centre
  // low slots end ~150 px above the frame edge, so the second line is never cut off or hidden by a player bar
  const top = slot === "top" || slot === "left-high" ? 70 : slot === "right-high" ? 190 : slot === "middle" ? 400 : 1080 - 340;
  const side = slot.startsWith("left") ? { left: 0, right: 960 } : slot.startsWith("right") ? { left: 960, right: 0 } : { left: 0, right: 0 };
  return (
    <div style={{ position: "absolute", ...side, top, display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* soft shadow pool behind the words so cream reads on bright frames */}
      <div
        style={{
          position: "absolute",
          top: -30,
          width: 1100,
          height: 260,
          background: "radial-gradient(closest-side, rgba(15,6,0,0.5), transparent)",
          opacity: Math.min(1, write * 2) * (1 - wipe),
        }}
      />
      {/* the mask clips to this box: pad it so matras above/below the line (ि, र्, ु) and the glow aren't cut flat */}
      <div style={{ WebkitMaskImage: mask, maskImage: mask, transform: `translateY(${lift}px)`, textAlign: "center", padding: "48px 70px", margin: "-48px -70px" }}>
        <div style={{ fontFamily: kalam, fontWeight: 700, fontSize: 112, lineHeight: 1.2, color: CREAM, textShadow: inkGlow(glow), whiteSpace: "nowrap" }}>
          {title}
        </div>
      </div>
      <div
        style={{
          fontFamily: kalam,
          fontWeight: 400,
          fontSize: 42,
          marginTop: -6,
          color: CREAM,
          opacity: subIn * 0.95,
          textShadow: inkGlow(0.7),
          transform: `translateY(${(1 - subIn) * 8}px)`,
          whiteSpace: "nowrap",
        }}
      >
        {sub}
      </div>
    </div>
  );
};

// ---------- animation: in and out are mirror images ----------

export const NameCard: React.FC<{ t: number; style: CardStyle; slot: string; png: string | null; title: string; sub: string; seed: string }> = ({
  t,
  style,
  slot,
  png,
  title,
  sub,
  seed,
}) => {
  if (style === "ink") return <InkName t={t} slot={slot} title={title} sub={sub} />;
  const { inDur, hold, outDur } = CARD;
  const total = inDur + hold + outDur;
  if (t < 0 || t > total) return null;
  // r: 0 → 1 while appearing, 1 while holding, 1 → 0 while leaving
  const rin = easeOut(interpolate(t, [0, inDur], [0, 1], clamp));
  const rout = easeOut(interpolate(t, [inDur + hold, total], [0, 1], clamp));
  const pos = SLOT[slot] ?? SLOT["left-low"];
  const breathe = 1 + 0.06 * Math.sin(t * 2.2) * (1 - rout); // glow breathes while it holds
  let inner: React.ReactNode;

  if (style === "sweep") {
    // a band of gold light runs across and reveals the card; on the way out it runs again and wipes it away
    const edgeIn = rin * 130 - 15; // % position of the reveal edge
    const edgeOut = rout * 130 - 15;
    const mask = `linear-gradient(90deg, transparent ${edgeOut - 15}%, black ${edgeOut}%, black ${edgeIn}%, transparent ${edgeIn + 15}%)`;
    const shine = t < inDur ? edgeIn : t > inDur + hold ? edgeOut : -100;
    const band = `linear-gradient(90deg, transparent ${shine - 9}%, black ${shine}%, transparent ${shine + 9}%)`;
    inner = (
      <div style={{ position: "relative", WebkitMaskImage: mask, maskImage: mask }}>
        <Art png={png} title={title} sub={sub} bright={breathe} />
        <div style={{ position: "absolute", inset: 0, WebkitMaskImage: band, maskImage: band, mixBlendMode: "screen" }}>
          <Art png={png} title={title} sub={sub} bright={2.4} />
        </div>
      </div>
    );
  } else if (style === "unfold") {
    // opens from the centre line outwards with a blur that sharpens; folds back into the centre to leave
    const r = rin * (1 - rout);
    const clip = `inset(0 ${50 - 50 * r}% 0 ${50 - 50 * r}%)`;
    inner = (
      <div style={{ clipPath: clip, filter: `blur(${(1 - r) * 8}px)`, transform: `scale(${1.06 - 0.06 * r})`, opacity: Math.min(1, r * 1.6) }}>
        <Art png={png} title={title} sub={sub} bright={breathe} />
      </div>
    );
  } else {
    // divine dust: gold motes gather and the card brightens out of them; it breaks back into rising dust to leave
    const r = rin * (1 - rout);
    const motes = Array.from({ length: 46 }, (_, i) => {
      const q = (k: string) => random(`${seed}-m${i}-${k}`);
      const tx = q("tx") * CARD_W;
      const ty = 40 + q("ty") * (CARD_H - 80);
      const leaving = t > inDur + hold;
      const a = leaving ? rout : 1 - rin;
      const x = tx + (q("dx") - 0.5) * 520 * a;
      const y = ty + (leaving ? -260 * rout * (0.5 + q("dy")) : (q("dy") - 0.5) * 340 * a);
      const o = leaving ? (1 - rout) * 0.9 : Math.min(1, rin * 3) * (1 - rin * 0.85);
      const s = 3 + q("s") * 5;
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x,
            top: y,
            width: s,
            height: s,
            borderRadius: "50%",
            background: "#FFE7A0",
            boxShadow: `0 0 ${s * 3}px #FFC94D`,
            opacity: o,
          }}
        />
      );
    });
    inner = (
      <div style={{ position: "relative" }}>
        <div style={{ opacity: r, filter: `blur(${(1 - r) * 6}px)` }}>
          <Art png={png} title={title} sub={sub} bright={breathe} />
        </div>
        <div style={{ position: "absolute", inset: 0, mixBlendMode: "screen" }}>{motes}</div>
      </div>
    );
  }

  return (
    <div style={{ position: "absolute", left: pos.left, top: pos.top, width: CARD_W, height: CARD_H }}>
      {/* a soft dark halo behind the card keeps the gold readable on bright scenes */}
      <div
        style={{
          position: "absolute",
          inset: -40,
          background: "radial-gradient(closest-side, rgba(10,5,0,0.55), transparent)",
          opacity: rin * (1 - rout),
        }}
      />
      {inner}
    </div>
  );
};

// ---------- title card (during the title hold) and end screen ----------

export const TitleCard: React.FC<{ t: number; dur: number; title: string; subtitle?: string }> = ({ t, dur, title, subtitle }) => {
  const r = easeOut(interpolate(t, [0, 0.9], [0, 1], clamp)) * (1 - easeOut(interpolate(t, [dur - 0.7, dur], [0, 1], clamp)));
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(8,6,20,0.55), rgba(8,6,20,0.85))", opacity: r }} />
      <div style={{ opacity: r, transform: `scale(${0.94 + 0.06 * r})`, textAlign: "center", filter: `blur(${(1 - r) * 6}px)` }}>
        <div
          style={{
            fontFamily: yatra,
            fontSize: 96,
            lineHeight: 1.25,
            maxWidth: 1600,
            background: GOLD,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            filter: "drop-shadow(0 0 22px rgba(255,190,70,0.8)) drop-shadow(0 4px 3px rgba(60,25,0,0.9))",
          }}
        >
          {title}
        </div>
        <Divider w={620} />
        {subtitle ? (
          <div style={{ fontFamily: tiro, fontSize: 40, color: "#FFF1C9", textShadow: "0 0 12px rgba(255,190,70,0.7)" }}>{subtitle}</div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

export const EndScreen: React.FC<{ t: number }> = ({ t }) => {
  const r = easeOut(interpolate(t, [0, 1.0], [0, 1], clamp));
  const items = ["👍 Like", "🔁 Share", "🔔 Subscribe"];
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "rgba(6,4,16,0.62)", opacity: r }} />
      <div style={{ opacity: r, transform: `translateY(${(1 - r) * 30}px)`, display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
        <Img src={staticFile("brand/logo.png")} style={{ width: 300, height: 300, filter: "drop-shadow(0 0 30px rgba(255,190,70,0.6))" }} />
        <div style={{ display: "flex", gap: 34 }}>
          {items.map((s, i) => {
            const k = easeOut(interpolate(t, [0.5 + i * 0.25, 1.1 + i * 0.25], [0, 1], clamp));
            return (
              <div
                key={s}
                style={{
                  fontFamily: yatra,
                  fontSize: 46,
                  color: "#2A1240",
                  background: GOLD,
                  padding: "14px 34px",
                  borderRadius: 60,
                  boxShadow: "0 0 26px rgba(255,190,70,0.7)",
                  opacity: k,
                  transform: `scale(${0.8 + 0.2 * k})`,
                }}
              >
                {s}
              </div>
            );
          })}
        </div>
        <div style={{ fontFamily: tiro, fontSize: 40, color: "#FFF1C9", textShadow: "0 0 12px rgba(255,190,70,0.7)" }}>
          हर हर महादेव · @DevKathaHQ
        </div>
      </div>
    </AbsoluteFill>
  );
};
