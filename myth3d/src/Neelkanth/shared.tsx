import React from "react";
import { lightLeak } from "@remotion/effects/light-leak";
import { AbsoluteFill, Html5Audio, Sequence, Solid, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ramp } from "../GaneshRace/theme";

// One script, four looks. Script + timing windows: Stories/s10-neelkanth/Story Script.txt
// 1 Nectar 0–4 · 2 Churning 4–9 · 3 Poison 9–14 · 4 Fear 14–18 · 5 Shiva 18–24 · 6 Neelkanth 24–27 · 7 Point 27–30
export const FPS = 30;
export const NEELKANTH_DURATION = 30 * FPS;

// Story beats shared by every version (seconds)
export const B = {
  mountainUp: [4.0, 5.6] as const,
  serpent: [5.0, 6.6] as const,
  churn: [6.2, 14.0] as const,
  poisonTurn: [9.0, 10.2] as const,
  poisonRise: [10.0, 12.2] as const,
  poisonSpread: [12.0, 14.5] as const,
  letGo: [14.2, 15.4] as const,
  shivaAppear: [18.0, 19.6] as const,
  palmsUp: [19.4, 20.4] as const,
  gather: [20.4, 22.0] as const,
  drink: [22.0, 22.8] as const,
  parvati: [22.6, 24.0] as const,
  blueThroat: [24.0, 25.0] as const,
  clear: [24.4, 26.6] as const,
};

// Churning: the mountain's turn angle, rocking back and forth as the two sides pull in turn
export const churnAngle = (t: number) => {
  const on = ramp(t, B.churn[0], B.churn[0] + 0.8) * (1 - ramp(t, B.letGo[0], B.letGo[1]));
  return Math.sin((t - B.churn[0]) * 2.4) * 0.9 * on;
};
// Which side is pulling right now: +1 devas (left), -1 asuras (right)
export const pullSide = (t: number) => Math.sign(Math.cos((t - B.churn[0]) * 2.4));

// Poison amount 0..1 in the sky, and how much of it Shiva has gathered
export const poisonAmount = (t: number) => ramp(t, B.poisonRise[0], B.poisonSpread[1]) * (1 - ramp(t, B.gather[0], B.gather[1]));
export const gathered = (t: number) => ramp(t, B.gather[0], B.gather[1]);

// ---------- Sound (shared library in Stories/sfx; loud un-mixed files get a small gain) ----------
const GAIN: Record<string, number> = {
  "tunnel-wind": 0.035,
  boom: 0.16,
  "power-down": 0.03,
  "door-light": 0.045,
  "heavenly-shimmer1": 0.019,
  "heavenly-shimmer2": 0.032,
  glitch: 0.3,
  "neuron-zap": 0.2,
};
const SFX: { at: number; name: string; len?: number }[] = [
  { at: 0, name: "tunnel-wind", len: 3.5 },
  { at: 3.2, name: "tunnel-wind", len: 3.5 },
  { at: 0.6, name: "boom" },
  { at: 4.0, name: "tension-riser" },
  { at: 5.5, name: "slam" },
  { at: 6.3, name: "whoosh-soft", len: 2.5 },
  { at: 8.4, name: "whoosh-soft", len: 2.5 },
  { at: 9.1, name: "power-down" },
  { at: 10.0, name: "tunnel-wind", len: 3.5 },
  { at: 11.2, name: "boom" },
  { at: 12.6, name: "glitch", len: 1.2 },
  { at: 14.2, name: "gasp" },
  { at: 14.6, name: "heartbeat", len: 3.5 },
  { at: 18.0, name: "door-light" },
  { at: 18.2, name: "heavenly-shimmer" },
  { at: 20.4, name: "whoosh", len: 0.6 },
  { at: 20.6, name: "tunnel-wind", len: 1.6 },
  { at: 22.0, name: "neuron-zap" },
  { at: 22.7, name: "heavenly-shimmer2" },
  { at: 24.0, name: "heavenly-shimmer1" },
  { at: 24.6, name: "heavenly-shimmer" },
  { at: 25.2, name: "door-light" },
  { at: 27.3, name: "heavenly-shimmer2" },
];

export const NeelkanthSfx: React.FC = () => (
  <>
    {SFX.map((c, i) => {
      const frames = Math.round((c.len ?? 3) * FPS);
      const level = GAIN[c.name] ?? 1;
      return (
        <Sequence key={i} from={Math.round(c.at * FPS)} durationInFrames={frames} layout="none" name={`sfx ${c.name}`}>
          <Html5Audio
            src={staticFile(`sfx/${c.name}.mp3`)}
            volume={(f) => level * interpolate(f, [0, 6, frames - 8, frames], [0.2, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
          />
        </Sequence>
      );
    })}
  </>
);

// ---------- Light leaks over the big moments (from the remotion-markup skill) ----------
const LeakInner: React.FC<{ readonly seed: number; readonly hueShift: number; readonly opacity: number }> = ({ seed, hueShift, opacity }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ opacity, mixBlendMode: "screen" }}>
      <Solid
        width={width}
        height={height}
        effects={[lightLeak({ seed, hueShift, progress: interpolate(frame, [0, durationInFrames - 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) })]}
      />
    </AbsoluteFill>
  );
};

export const LightLeak: React.FC<{ readonly at: number; readonly dur: number; readonly seed?: number; readonly hueShift?: number; readonly opacity?: number }> = ({
  at,
  dur,
  seed = 0,
  hueShift = 0,
  opacity = 0.8,
}) => (
  <Sequence from={Math.round(at * FPS)} durationInFrames={Math.round(dur * FPS)} layout="none" name="light leak">
    <LeakInner seed={seed} hueShift={hueShift} opacity={opacity} />
  </Sequence>
);

// ---------- Title and closing line (each look passes its own type style) ----------
export interface TypeStyle {
  readonly font: string;
  readonly color: string;
  readonly shadow: string;
  readonly titleSize?: number;
  readonly lineSize?: number;
  readonly weight?: number;
}

export const TitleCard: React.FC<{ readonly t: number; readonly s: TypeStyle; readonly top?: number }> = ({ t, s, top = 110 }) => {
  const o = ramp(t, 25.0, 25.9) * (1 - ramp(t, 26.9, 27.3));
  if (o <= 0) return null;
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", opacity: o, transform: `scale(${0.94 + 0.06 * o})` }}>
      <div style={{ fontFamily: s.font, fontWeight: s.weight ?? 400, fontSize: s.titleSize ?? 150, color: s.color, textShadow: s.shadow, letterSpacing: 6 }}>नीलकंठ</div>
    </div>
  );
};

export const ClosingLine: React.FC<{ readonly t: number; readonly s: TypeStyle; readonly top?: number }> = ({ t, s, top = 110 }) => {
  const a = ramp(t, 27.3, 28.1);
  const b = ramp(t, 28.0, 28.8);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", fontFamily: s.font, fontWeight: s.weight ?? 400, color: s.color, textShadow: s.shadow }}>
      <div style={{ fontSize: (s.lineSize ?? 62) * 0.9, opacity: a, transform: `translateY(${(1 - a) * 12}px)` }}>अमृत सबको चाहिए…</div>
      <div style={{ fontSize: s.lineSize ?? 62, opacity: b, transform: `translateY(${(1 - b) * 12}px)` }}>पर विष पीने का साहस, किसी-किसी में होता है।</div>
    </div>
  );
};

export const FadeInOut: React.FC<{ readonly t: number; readonly color?: string }> = ({ t, color = "#000" }) => (
  <AbsoluteFill style={{ backgroundColor: color, opacity: 1 - ramp(t, 0, 1.0) + ramp(t, 29.2, 30), pointerEvents: "none" }} />
);
