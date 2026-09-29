import React from "react";
import { loadFont } from "@remotion/google-fonts/Kalam";
import {
  AbsoluteFill,
  Html5Audio,
  Sequence,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { MANTRAS } from "./lyrics";
import { Smoke } from "./Smoke";
import { FlowingImage } from "./FlowingImage";

const { fontFamily } = loadFont("normal", { weights: ["700"], subsets: ["devanagari", "latin"] });

export const FPS = 30;
export const HANUMAN_JAAP_DURATION = Math.ceil(189.6 * FPS);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Diya flame position in the 3840x2160 frame (image is cover-fitted)
const DIYA = { x: 2232, y: 1905 };

const DiyaGlow: React.FC = () => {
  const frame = useCurrentFrame();
  const flicker =
    0.8 + 0.1 * Math.sin(frame * 0.9) + 0.07 * Math.sin(frame * 2.3 + 1) + 0.06 * (random(`f${Math.floor(frame / 2)}`) - 0.5);
  const size = 900 * (0.95 + flicker * 0.08);
  return (
    <div
      style={{
        position: "absolute",
        left: DIYA.x - size / 2,
        top: DIYA.y - size / 2,
        width: size,
        height: size,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,200,110,0.8) 0%, rgba(255,150,50,0.35) 30%, rgba(255,120,30,0) 65%)",
        opacity: flicker,
        mixBlendMode: "screen",
      }}
    />
  );
};

const EMBERS = Array.from({ length: 70 }, (_, i) => ({
  x: random(`x${i}`),
  fromDiya: random(`d${i}`) < 0.4,
  period: 6 + random(`p${i}`) * 8,
  offset: random(`o${i}`),
  size: 5 + random(`s${i}`) * 9,
  sway: 30 + random(`w${i}`) * 80,
}));

const Embers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;
  return (
    <AbsoluteFill style={{ mixBlendMode: "screen" }}>
      {EMBERS.map((e, i) => {
        const p = (t / e.period + e.offset) % 1;
        const x0 = e.fromDiya ? DIYA.x + (e.x - 0.5) * 300 : e.x * width;
        const y0 = e.fromDiya ? DIYA.y - 40 : height + 20;
        const x = x0 + Math.sin(p * 9 + i) * e.sway * p;
        const y = y0 - p * (e.fromDiya ? 1500 : 1900);
        const alpha = Math.sin(p * Math.PI) * (0.6 + 0.4 * Math.sin(t * 6 + i));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: e.size,
              height: e.size,
              borderRadius: "50%",
              background: "#ffd9a0",
              boxShadow: `0 0 ${e.size * 2}px ${e.size * 0.8}px rgba(255,150,50,0.8)`,
              opacity: Math.max(0, alpha),
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

const Line: React.FC<{ readonly text: string; readonly dur: number }> = ({ text, dur }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 12], [0, 1], clamp);
  const fadeOut = interpolate(frame, [dur - 12, dur], [1, 0], clamp);
  const o = Math.min(fadeIn, fadeOut);
  const glow = 0.85 + 0.15 * Math.sin(frame * 0.12);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 150 }}>
      <div
        style={{
          fontFamily,
          fontWeight: 700,
          fontSize: 150,
          lineHeight: 1.3,
          color: "#FFF1DC",
          opacity: o,
          filter: `blur(${(1 - fadeIn) * 14}px)`,
          transform: `translateY(${(1 - fadeIn) * 30}px) scale(${0.97 + 0.03 * fadeIn})`,
          textShadow: [
            `0 0 ${30 * glow}px rgba(255,175,80,0.85)`,
            `0 0 ${80 * glow}px rgba(255,140,40,0.55)`,
            "0 6px 20px rgba(0,0,0,0.85)",
            "0 2px 4px rgba(0,0,0,0.9)",
          ].join(", "),
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

export const HanumanJaap: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const zoom = interpolate(frame, [0, durationInFrames], [1.0, 1.1]);
  const breathe = 1 + 0.006 * Math.sin((frame / fps) * 0.5);
  const master = Math.min(
    interpolate(frame, [0, 2 * fps], [0, 1], clamp),
    interpolate(frame, [durationInFrames - 3 * fps, durationInFrames], [1, 0], clamp),
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Html5Audio src={staticFile("s7/song.wav")} />
      <AbsoluteFill style={{ opacity: master }}>
        {/* Slow push-in, anchored a little below centre so Hanuman ji stays framed */}
        <AbsoluteFill style={{ transform: `scale(${zoom * breathe})`, transformOrigin: "52% 45%" }}>
          <FlowingImage src="s7/bg.jpeg" />
          <DiyaGlow />
        </AbsoluteFill>
        <Smoke opacity={0.35} />
        <Embers />
        {/* readability band + vignette */}
        <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0) 62%, rgba(20,8,0,0.55) 100%)" }} />
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)" }} />
        {MANTRAS.map((m, i) => {
          const next = MANTRAS[i + 1]?.start ?? Infinity;
          const from = Math.round(m.start * fps);
          const end = Math.min(m.end + 0.3, m.start + 8, next);
          const dur = Math.max(1, Math.round(end * fps) - from);
          return (
            <Sequence key={i} from={from} durationInFrames={dur} layout="none">
              <Line text={m.text} dur={dur} />
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
