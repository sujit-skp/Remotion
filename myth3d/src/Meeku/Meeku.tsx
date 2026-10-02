import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FPS, Heart, KID_FONT, back, irisR, lin } from "./kit";
import { SceneBall } from "./SceneBall";
import { SceneMilk } from "./SceneMilk";
import { SceneRain } from "./SceneRain";
import { SceneSofa } from "./SceneSofa";

// "Meeku the Rainy Day Kitten": ~57 s kids' story in flat 2D vector style, three-voice dialogue
// (Stories/story2/script.txt -> tools/dialogue.mjs). Media is hard-linked into public/story2.

export const MEEKU_DURATION = 57 * FPS;

const SCENES = [
  { a: 0, b: 31.4, C: SceneRain },
  { a: 31.4, b: 39.6, C: SceneMilk },
  { a: 39.6, b: 48.6, C: SceneBall },
  { a: 48.6, b: 57.5, C: SceneSofa },
] as const;

// [seconds, sfx file] — files are pre-mixed, played at full volume
const SFX: readonly [number, string][] = [
  [0.3, "whoosh-soft-synth"],
  [0.7, "ding-synth"],
  [4.9, "whoosh-soft-synth1"],
  [8.6, "meow-synth"],
  [9.3, "footsteps"],
  [10.6, "pop-small-synth"],
  [11.0, "whoosh-soft-synth2"],
  [15.5, "meow-synth1"],
  [16.6, "whoosh-soft-synth"],
  [17.85, "pop-small-synth1"],
  [18.1, "whoosh-synth"],
  [19.15, "pop-synth"],
  [19.5, "pop-small-synth2"],
  [21.0, "ding-synth1"],
  [25.1, "pop-synth1"],
  [25.2, "ding-synth2"],
  [25.6, "meow-synth2"],
  [26.0, "pop-small-synth"],
  [27.2, "whoosh-soft-synth1"],
  [29.9, "footsteps"],
  [31.0, "swipe-synth"],
  [31.6, "whoosh-soft-synth2"],
  [33.5, "swipe-synth1"],
  [34.08, "click-synth"],
  [35.5, "pop-small-synth1"],
  [36.3, "pop-small-synth2"],
  [37.1, "pop-small-synth"],
  [38.0, "pop-small-synth1"],
  [38.35, "meow-synth3"],
  [38.6, "pop-small-synth2"],
  [39.2, "swipe-synth2"],
  [39.8, "whoosh-soft-synth"],
  [41.5, "swipe-synth"],
  [42.5, "boing"],
  [43.7, "pop-small-synth"],
  [44.3, "footsteps"],
  [44.9, "pop-small-synth1"],
  [46.1, "pop-small-synth2"],
  [46.9, "whoosh-synth"],
  [47.45, "boing"],
  [47.6, "meow-synth"],
  [47.8, "pop-small-synth"],
  [48.2, "swipe-synth1"],
  [48.8, "whoosh-soft-synth1"],
  [49.3, "heavenly-shimmer"],
  [52.4, "pop-small-synth1"],
  [53.9, "ding-synth"],
  [54.0, "heavenly-shimmer1"],
  [55.0, "meow-synth1"],
];

const Title: React.FC<{ readonly t: number }> = ({ t }) => {
  if (t > 4.2) return null;
  const s = back(t, 0.5, 1.1);
  const o = 1 - lin(t, 3.4, 4.1);
  return (
    <g opacity={o} transform={`translate(960 330) scale(${s})`}>
      <text x={0} y={0} textAnchor="middle" fontFamily={KID_FONT} fontWeight={800} fontSize={190} fill="#ffffff" stroke="#ff4f8b" strokeWidth={16} paintOrder="stroke" strokeLinejoin="round">
        Meeku
      </text>
      <text x={0} y={90} textAnchor="middle" fontFamily={KID_FONT} fontWeight={600} fontSize={64} fill="#2f5f6a">
        the Rainy Day Kitten
      </text>
      <Heart x={250} y={-120} s={1.4} />
    </g>
  );
};

const TheEnd: React.FC<{ readonly t: number }> = ({ t }) => {
  if (t < 53.9) return null;
  const s = back(t, 53.9, 54.4);
  return (
    <g transform={`translate(960 150) scale(${s})`}>
      <text x={0} y={0} textAnchor="middle" fontFamily={KID_FONT} fontWeight={800} fontSize={150} fill="#ffffff" stroke="#ff4f8b" strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">
        The End
      </text>
      <rect x={-270} y={28} width={540} height={62} rx={31} fill="#ffffff" opacity={0.85} />
      <text x={0} y={72} textAnchor="middle" fontFamily={KID_FONT} fontWeight={600} fontSize={48} fill="#4a2f7a">
        Be kind. Make a friend.
      </text>
      <Heart x={-300} y={-60} s={1.2} />
      <Heart x={300} y={-60} s={1.2} />
    </g>
  );
};

export const Meeku: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  return (
    <AbsoluteFill style={{ background: "#2b1e3f" }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        {SCENES.map(({ a, b, C }) => {
          if (t < a || t >= b) return null;
          const rad = irisR(t, a, b);
          return (
            <g key={a}>
              <defs>
                <clipPath id={`iris${a}`}>
                  <circle cx={960} cy={540} r={rad} />
                </clipPath>
              </defs>
              <g clipPath={`url(#iris${a})`}>
                <C t={t} />
              </g>
            </g>
          );
        })}
        <Title t={t} />
        <TheEnd t={t} />
        <rect width={1920} height={1080} fill="#000" opacity={lin(t, 0, 0.5, 1, 0) + lin(t, 56.2, 57, 0, 1)} />
      </svg>
      <Html5Audio src={staticFile("story2/voiceover.wav")} />
      <Html5Audio
        src={staticFile("story2/sfx/rain-synth.mp3")}
        volume={(f) => interpolate(f, [0, 15, 29 * FPS, 31.4 * FPS], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />
      <Sequence from={Math.round(38.5 * FPS)} durationInFrames={Math.round(1.2 * FPS)}>
        <Html5Audio src={staticFile("story2/sfx/purr-synth.mp3")} />
      </Sequence>
      <Sequence from={Math.round(49.0 * FPS)}>
        <Html5Audio src={staticFile("story2/sfx/purr-synth.mp3")} />
      </Sequence>
      {SFX.map(([s, name], i) => (
        <Sequence key={i} from={Math.round(s * FPS)}>
          <Html5Audio src={staticFile(`story2/sfx/${name}.mp3`)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
