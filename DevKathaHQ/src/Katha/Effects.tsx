import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";

// Scene effects, all in the 1920×1080 frame (rendered ×2 for 4K). `t` = seconds since the scene became visible,
// `len` = how long it stays. Moves are small (scale ≤ 1.06) so the upscaled 4K stills stay sharp.

const ease = Easing.inOut(Easing.sin);

export const CAMERA = ["push-in", "pull-out", "pan-left", "pan-right", "rise", "drift"];

export const cameraTransform = (fx: string[], t: number, len: number, n: number): string => {
  const p = ease(Math.min(1, Math.max(0, t / Math.max(len, 0.1))));
  const move = fx.find((f) => CAMERA.includes(f)) ?? "drift";
  let s = 1.03;
  let x = 0;
  let y = 0;
  switch (move) {
    case "push-in":
      s = interpolate(p, [0, 1], [1.0, 1.06]);
      break;
    case "pull-out":
      s = interpolate(p, [0, 1], [1.06, 1.0]);
      break;
    case "pan-left":
      s = 1.06;
      x = interpolate(p, [0, 1], [1.8, -1.8]);
      break;
    case "pan-right":
      s = 1.06;
      x = interpolate(p, [0, 1], [-1.8, 1.8]);
      break;
    case "rise":
      s = 1.06;
      y = interpolate(p, [0, 1], [1.8, -1.8]);
      break;
    default: {
      s = interpolate(p, [0, 1], [1.03, 1.05]);
      const dir = n % 2 ? 1 : -1;
      x = interpolate(p, [0, 1], [-0.8 * dir, 0.8 * dir]);
    }
  }
  let sx = 0;
  let sy = 0;
  if (fx.includes("shake") && t < 0.9) {
    const k = (1 - t / 0.9) * 7;
    sx = (random(`sx${n}-${Math.round(t * 30)}`) - 0.5) * 2 * k;
    sy = (random(`sy${n}-${Math.round(t * 30)}`) - 0.5) * 2 * k;
  }
  return `translate(${sx}px, ${sy}px) translate(${x}%, ${y}%) scale(${s})`;
};

// ---------- particles ----------

type PKind = "dust" | "embers" | "petals";
const PCFG: Record<PKind, { count: number; speed: number; colors: string[] }> = {
  dust: { count: 70, speed: -18, colors: ["#FFE7A3", "#FFF4D6", "#F2B632"] },
  embers: { count: 55, speed: -70, colors: ["#FF8A2A", "#FFB347", "#FF5A1F"] },
  petals: { count: 26, speed: 60, colors: ["#FF6FA0", "#FF9F1C", "#FFD166", "#FF4D6D"] },
};

const Particles: React.FC<{ kind: PKind; t: number; seed: string }> = ({ kind, t, seed }) => {
  const c = PCFG[kind];
  return (
    <AbsoluteFill style={{ mixBlendMode: kind === "petals" ? "normal" : "screen", pointerEvents: "none" }}>
      {Array.from({ length: c.count }, (_, i) => {
        const r = (k: string) => random(`${seed}-${kind}-${i}-${k}`);
        const x0 = r("x") * 1920;
        const y0 = r("y") * 1080;
        const v = c.speed * (0.6 + r("v") * 0.8);
        const y = (((y0 + v * t) % 1180) + 1180) % 1180 - 50;
        const x = x0 + Math.sin(t * (0.5 + r("w")) + r("p") * 6) * 30;
        const size = kind === "petals" ? 14 + r("s") * 12 : kind === "embers" ? 3 + r("s") * 4 : 2 + r("s") * 4;
        const tw = kind === "petals" ? 1 : 0.45 + 0.55 * Math.abs(Math.sin(t * (1.5 + r("f") * 3) + r("p") * 9));
        const fade = Math.min(1, t / 0.6);
        const color = c.colors[Math.floor(r("c") * c.colors.length)];
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: size,
              height: kind === "petals" ? size * 0.6 : size,
              borderRadius: kind === "petals" ? "60% 40% 60% 40%" : "50%",
              background: color,
              opacity: tw * fade * (kind === "dust" ? 0.8 : 0.9),
              transform: kind === "petals" ? `rotate(${t * 90 * (r("rd") - 0.5) * 2 + r("r0") * 360}deg)` : undefined,
              boxShadow: kind === "petals" ? undefined : `0 0 ${size * 2.5}px ${color}`,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- atmosphere ----------

const Clouds: React.FC<{ t: number; colors: string[]; opacity: number; blend: React.CSSProperties["mixBlendMode"]; seed: string }> = ({
  t,
  colors,
  opacity,
  blend,
  seed,
}) => (
  <AbsoluteFill style={{ mixBlendMode: blend, opacity: opacity * Math.min(1, t / 0.8), pointerEvents: "none" }}>
    {colors.map((col, i) => {
      const r = (k: string) => random(`${seed}-cl-${i}-${k}`);
      const x = r("x") * 1600 - 300 + Math.sin(t * 0.15 + i) * 120 + t * (r("d") - 0.5) * 30;
      const y = 300 + r("y") * 700 + Math.cos(t * 0.12 + i * 2) * 40;
      const w = 900 + r("w") * 700;
      return (
        <div
          key={i}
          style={{
            position: "absolute",
            left: x,
            top: y - w * 0.3,
            width: w,
            height: w * 0.6,
            borderRadius: "50%",
            background: `radial-gradient(closest-side, ${col}, transparent)`,
          }}
        />
      );
    })}
  </AbsoluteFill>
);

const Rays: React.FC<{ t: number; strong?: boolean }> = ({ t, strong }) => (
  <AbsoluteFill style={{ mixBlendMode: "screen", pointerEvents: "none", opacity: (strong ? 0.3 : 0.18) * Math.min(1, t / 0.8) }}>
    <div
      style={{
        position: "absolute",
        left: -480,
        top: -1300,
        width: 2880,
        height: 2880,
        background:
          "repeating-conic-gradient(from 0deg at 50% 50%, rgba(255,240,200,0.55) 0deg 3deg, rgba(255,240,200,0) 3deg 11deg)",
        transform: `rotate(${t * 1.6}deg)`,
        WebkitMaskImage: "radial-gradient(closest-side, black 20%, transparent 75%)",
        maskImage: "radial-gradient(closest-side, black 20%, transparent 75%)",
      }}
    />
  </AbsoluteFill>
);

// Mode B: a slow glow pulse where the vortex usually sits (upper centre)
const Glow: React.FC<{ t: number; strong: boolean }> = ({ t, strong }) => {
  const pulse = 0.5 + 0.5 * Math.sin(t * 1.4);
  const o = (strong ? 0.16 + 0.16 * pulse : 0.06 + 0.07 * pulse) * Math.min(1, t / 0.8);
  return (
    <AbsoluteFill
      style={{
        mixBlendMode: "screen",
        opacity: o,
        background: "radial-gradient(ellipse 45% 40% at 50% 30%, rgba(255,244,214,1), rgba(255,214,140,0.35) 45%, transparent 75%)",
        pointerEvents: "none",
      }}
    />
  );
};

const Lightning: React.FC<{ t: number; len: number; seed: string }> = ({ t, len, seed }) => {
  const hits = [0.22, 0.58].map((p, i) => p * len + (random(`${seed}-lt${i}`) - 0.5) * 0.4);
  let o = 0;
  for (const h of hits) {
    const d = t - h;
    if (d >= 0 && d < 0.35) o = Math.max(o, d < 0.05 ? 0.75 : d < 0.1 ? 0.25 : d < 0.15 ? 0.55 : 0.55 * (1 - (d - 0.15) / 0.2));
  }
  return <AbsoluteFill style={{ background: "rgba(215,225,255,1)", opacity: o, mixBlendMode: "screen", pointerEvents: "none" }} />;
};

export const Overlays: React.FC<{ fx: string[]; mode: "A" | "B"; t: number; len: number; n: number }> = ({ fx, mode, t, len, n }) => {
  const seed = `s${n}`;
  const has = (k: string) => fx.includes(k);
  return (
    <>
      {mode === "B" || has("glow") ? <Glow t={t} strong={has("glow")} /> : null}
      {has("rays") ? <Rays t={t} strong /> : mode === "B" ? <Rays t={t} /> : null}
      {has("mist") ? <Clouds t={t} seed={seed} colors={["rgba(255,255,255,0.55)", "rgba(230,240,255,0.5)", "rgba(255,250,240,0.45)"]} opacity={0.55} blend="screen" /> : null}
      {has("smoke") ? <Clouds t={t} seed={seed} colors={["rgba(40,32,48,0.7)", "rgba(70,60,70,0.6)", "rgba(30,25,35,0.6)"]} opacity={0.45} blend="multiply" /> : null}
      {has("poison") ? (
        <>
          <Clouds t={t} seed={`${seed}p`} colors={["rgba(60,10,90,0.8)", "rgba(25,10,40,0.8)", "rgba(80,20,110,0.7)"]} opacity={0.4} blend="multiply" />
          <Clouds t={t} seed={`${seed}q`} colors={["rgba(25,211,162,0.55)", "rgba(120,60,220,0.5)"]} opacity={0.35} blend="screen" />
        </>
      ) : null}
      {has("dust") ? <Particles kind="dust" t={t} seed={seed} /> : null}
      {has("embers") ? <Particles kind="embers" t={t} seed={seed} /> : null}
      {has("petals") ? <Particles kind="petals" t={t} seed={seed} /> : null}
      {has("lightning") ? <Lightning t={t} len={len} seed={seed} /> : null}
    </>
  );
};

// White flash as a scene appears (divine reveals)
export const Flash: React.FC<{ t: number }> = ({ t }) => {
  const o = interpolate(t, [0, 0.12, 0.7], [0, 0.85, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ background: "#FFF8E6", opacity: o, pointerEvents: "none" }} />;
};
