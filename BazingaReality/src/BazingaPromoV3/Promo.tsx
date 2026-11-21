// Bazinga Reality Instagram promo reel, v3 (light colours, revived 2026-10-29): scene layers with whip/zoom transitions (pattern from the Wohna promo).
import React from "react";
import { AbsoluteFill, Audio, Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { CUT, ColorFilters, Grain, OUT, TOTAL, W, WE, lerp } from "./kit";
import { Brand, Hook, Question, Science, Subscribe, Trick } from "./scenes";

type T = "none" | "up" | "left" | "zoom";
// slower whips (user review: "everything is moving very fast")
const ENTER = 13;
const EXIT = 10;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// mounts a scene for [a, b) and whips it in/out with a directional motion blur
const Layer: React.FC<{ id: string; a: number; b: number; enter?: T; exit?: T; children: React.ReactNode }> = ({ id, a, b, enter = "none", exit = "none", children }) => {
  const f = useCurrentFrame();
  if (f < a || f >= b) return null;
  let x = 0, y = 0, s = 1, bx = 0, by = 0;
  const pin = interpolate(f, [a, a + ENTER], [0, 1], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  const pout = interpolate(f, [b - EXIT, b - 1], [0, 1], { ...clamp, easing: Easing.bezier(0.7, 0, 0.84, 0) });
  if (enter === "up") { y += (1 - pin) * 1500; by += (1 - pin) * 60; }
  if (enter === "left") { x += (1 - pin) * 1200; bx += (1 - pin) * 60; }
  if (enter === "zoom") { s *= 1 + (1 - pin) * 0.45; bx += (1 - pin) * 18; by += (1 - pin) * 18; }
  if (exit === "up") { y -= pout * 1500; by += pout * 60; }
  if (exit === "left") { x -= pout * 1200; bx += pout * 60; }
  if (exit === "zoom") { s *= 1 + pout * 0.8; bx += pout * 18; by += pout * 18; }
  const blur = bx + by > 0.5;
  return (
    <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px) scale(${s})`, filter: blur ? `url(#mb-${id})` : undefined, overflow: "hidden" }}>
      {blur && (
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <filter id={`mb-${id}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={`${bx} ${by}`} /></filter>
        </svg>
      )}
      {children}
    </AbsoluteFill>
  );
};

// a few gentle camera punch-ins on the biggest beats only
const PUNCH = [W(7), W(31), W(55), W(72)];
const punchAt = (f: number) => PUNCH.reduce((s, h) => {
  const d = f - h;
  if (d < 0 || d > 14) return s;
  return s + 0.03 * (d < 3 ? OUT(d / 3) : 1 - OUT((d - 3) / 11));
}, 0);

// white speed lines that streak across the frame (used once, into the brand drop)
const SpeedLines: React.FC<{ at: number[] }> = ({ at }) => {
  const f = useCurrentFrame();
  const hit = at.find((a) => f >= a - 5 && f < a + 7);
  if (hit === undefined) return null;
  const p = lerp(f, hit - 5, hit + 7, 0, 1, (x) => x);
  const o = Math.sin(p * Math.PI);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: o * 0.85, pointerEvents: "none" }}>
      {Array.from({ length: 26 }).map((_, i) => {
        const a = (i / 26) * Math.PI * 2 + hit;
        const r0 = 520 - p * 300, r1 = 1500;
        return <line key={i} x1={540 + Math.cos(a) * r0} y1={960 + Math.sin(a) * r0} x2={540 + Math.cos(a) * r1} y2={960 + Math.sin(a) * r1} stroke="#fff" strokeWidth={6 + (i % 3) * 5} strokeLinecap="round" />;
      })}
    </svg>
  );
};

// cuts sit in the pauses between lines; science and trick cut late so the hook and the receipt hold through the pause
export const CUTS = { science: W(20) - 8, trick: W(32) - 10, question: CUT(43), brand: CUT(53), cta: CUT(62) };

export const Promo: React.FC<{ audio?: boolean }> = ({ audio = true }) => {
  const f = useCurrentFrame();
  return (
  <AbsoluteFill style={{ background: "#fff4d6" }}>{/* warm cream shows between scenes during whips: a colour wipe, not black */}
    <ColorFilters />
    <AbsoluteFill style={{ transform: `scale(${1 + punchAt(f)})` }}>
    <Layer id="hook" a={0} b={CUTS.science} exit="zoom"><Hook /></Layer>
    <Layer id="science" a={CUTS.science} b={CUTS.trick} enter="zoom" exit="left"><Science /></Layer>
    <Layer id="trick" a={CUTS.trick} b={CUTS.question} enter="left" exit="up"><Trick /></Layer>
    <Layer id="question" a={CUTS.question} b={CUTS.brand} enter="up" exit="zoom"><Question /></Layer>
    <Layer id="brand" a={CUTS.brand} b={CUTS.cta} enter="zoom" exit="up"><Brand /></Layer>
    <Layer id="cta" a={CUTS.cta} b={99999} enter="up"><Subscribe /></Layer>
    </AbsoluteFill>
    
    <SpeedLines at={[CUTS.brand]} />
    <Grain opacity={0.04} />
    {/* slow fade to black after "watching." */}
    <AbsoluteFill style={{ background: "#000", opacity: lerp(f, WE(78) + 15, TOTAL - 2, 0, 1, (x) => x), pointerEvents: "none" }} />
    {audio && <Audio src={staticFile("bazinga-promo/audio/mix-v3.wav")} />}
  </AbsoluteFill>
  );
};
