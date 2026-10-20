import React from "react";
import { AbsoluteFill, Easing, interpolate, random } from "remotion";

// Scene effects, all in the 1920×1080 frame (rendered ×2 for 4K). `t` = seconds since the scene became visible,
// `len` = how long it stays. Moves are small (scale ≤ 1.06) so the upscaled 4K stills stay sharp.

const ease = Easing.inOut(Easing.sin);

export const CAMERA = ["push-in", "pull-out", "pan-left", "pan-right", "rise", "drift"];

// When each one-off effect fires, in scene-visible seconds `t`. Katha.tsx plays the matching sound at the same
// moments (lightning → thunder, shake → boom, beam → whoosh + divine hit), so picture and sound always line up.
export const SHAKE_DUR = 1.3;
export const fxEvents = (fx: string[], len: number, n: number) => {
  const t0 = n === 1 ? 2.0 : 0.6; // first moment the scene is fully on screen (after the intro fade / crossfade)
  return {
    lightning: fx.includes("lightning")
      ? [0.22, 0.58].map((p, i) => Math.max(t0, p * len + (random(`s${n}-lt${i}`) - 0.5) * 0.4))
      : [],
    shake: fx.includes("shake") ? t0 : null,
    beam: fx.includes("beam") ? Math.max(t0 + 0.3, Math.min(t0 + 1.4, len * 0.3)) : null,
  };
};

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
  const shakeAt = fxEvents(fx, len, n).shake;
  if (shakeAt !== null && t >= shakeAt && t < shakeAt + SHAKE_DUR) {
    const k = Math.pow(1 - (t - shakeAt) / SHAKE_DUR, 1.5) * 12; // a hard hit that settles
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

// A jagged bolt from the top of the frame (seeded per strike) with one branch, plus a sky flash. Flickers like a
// real strike: bright, dip, bright again, fade.
const boltPath = (seed: string) => {
  const pts: [number, number][] = [];
  let x = 300 + random(`${seed}-x`) * 1320;
  const endY = 560 + random(`${seed}-y`) * 260;
  const steps = 11;
  for (let i = 0; i <= steps; i++) {
    pts.push([x, -20 + (endY + 20) * (i / steps)]);
    x += (random(`${seed}-s${i}`) - 0.5) * 120;
  }
  const b0 = 4 + Math.floor(random(`${seed}-b`) * 3);
  const dir = random(`${seed}-d`) > 0.5 ? 1 : -1;
  const branch: [number, number][] = [pts[b0]];
  let [bx, by] = pts[b0];
  for (let i = 1; i <= 4; i++) {
    bx += dir * (40 + random(`${seed}-bx${i}`) * 50);
    by += 45 + random(`${seed}-by${i}`) * 30;
    branch.push([bx, by]);
  }
  const d = (p: [number, number][]) => p.map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(0)} ${b.toFixed(0)}`).join(" ");
  return { main: d(pts), branch: d(branch) };
};

const Lightning: React.FC<{ t: number; hits: number[]; seed: string }> = ({ t, hits, seed }) => {
  return (
    <>
      {hits.map((h, i) => {
        const d = t - h;
        if (d < 0 || d >= 0.4) return null;
        const o = d < 0.05 ? 1 : d < 0.1 ? 0.3 : d < 0.16 ? 0.9 : 0.9 * (1 - (d - 0.16) / 0.24);
        const { main, branch } = boltPath(`${seed}-bolt${i}`);
        return (
          <AbsoluteFill key={i} style={{ pointerEvents: "none" }}>
            <AbsoluteFill style={{ background: "rgba(205,218,255,1)", opacity: o * 0.42, mixBlendMode: "screen" }} />
            <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, opacity: o, mixBlendMode: "screen" }}>
              <defs>
                <filter id={`glow-${seed}-${i}`} x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="9" />
                </filter>
              </defs>
              <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d={main} stroke="rgba(150,175,255,0.9)" strokeWidth={22} filter={`url(#glow-${seed}-${i})`} />
                <path d={branch} stroke="rgba(150,175,255,0.8)" strokeWidth={14} filter={`url(#glow-${seed}-${i})`} />
                <path d={main} stroke="#FFFFFF" strokeWidth={4.5} />
                <path d={branch} stroke="#F2F5FF" strokeWidth={2.5} />
              </g>
            </svg>
          </AbsoluteFill>
        );
      })}
    </>
  );
};

// A one-off burst of divine energy from the hero: a pillar of light flares up the centre and a shockwave ring
// sweeps out across the frame. Fires once per scene (not a constant overlay).
const Beam: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const d = t - at;
  if (d < -0.2 || d > 1.6) return null;
  const pillar = interpolate(d, [-0.2, 0.15, 0.9], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ring = interpolate(d, [0, 1.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) });
  const size = 200 + ring * 2600;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "screen" }}>
      <div
        style={{
          position: "absolute",
          left: 960 - (60 + pillar * 160) / 2,
          top: 0,
          width: 60 + pillar * 160,
          height: 1080,
          opacity: pillar * 0.85,
          background: "linear-gradient(90deg, transparent, rgba(255,236,190,0.55) 30%, rgba(255,250,235,1) 50%, rgba(255,236,190,0.55) 70%, transparent)",
          WebkitMaskImage: "linear-gradient(180deg, transparent, black 12%, black 70%, transparent)",
          maskImage: "linear-gradient(180deg, transparent, black 12%, black 70%, transparent)",
          filter: "blur(6px)",
        }}
      />
      {d >= 0 ? (
        <div
          style={{
            position: "absolute",
            left: 960 - size / 2,
            top: 486 - size / 2,
            width: size,
            height: size,
            borderRadius: "50%",
            opacity: (1 - ring) * 0.9,
            background:
              "radial-gradient(circle, transparent 58%, rgba(255,226,160,0.0) 60%, rgba(255,236,190,0.85) 65%, rgba(170,205,255,0.55) 68%, transparent 72%)",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

export const Overlays: React.FC<{ fx: string[]; mode: "A" | "B"; t: number; len: number; n: number }> = ({ fx, mode, t, len, n }) => {
  const seed = `s${n}`;
  const has = (k: string) => fx.includes(k);
  const ev = fxEvents(fx, len, n);
  return (
    <>
      {/* No automatic Mode-B glow/rays (user, 2026-10-19): the Flow images already have their own god-rays,
          and the rotating ray overlay read as streaks over every scene. Glow only where a scene asks for it;
          the "rays" fx is ignored. */}
      {has("glow") ? <Glow t={t} strong /> : null}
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
      {has("lightning") ? <Lightning t={t} hits={ev.lightning} seed={seed} /> : null}
      {ev.beam !== null ? <Beam t={t} at={ev.beam} /> : null}
    </>
  );
};

// White flash as a scene appears (divine reveals)
export const Flash: React.FC<{ t: number }> = ({ t }) => {
  const o = interpolate(t, [0, 0.12, 0.7], [0, 0.85, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ background: "#FFF8E6", opacity: o, pointerEvents: "none" }} />;
};
