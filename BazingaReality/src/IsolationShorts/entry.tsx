// Story 09 Shorts in the promo-reel style: own entry so they stay out of the main Root (like src/BazingaPromo).
//   npx remotion studio src/IsolationShorts/entry.tsx
//   render: node "Stories/09 WhatTotalIsolationActuallyDoes/shorts/scripts/render.mjs" <1|2|3> [--720 | --stills [frames]]
import React from "react";
import { AbsoluteFill, Audio, Composition, registerRoot, staticFile } from "remotion";
import { FPS, setShort, total } from "./kit";
import { Short1 } from "./s1";
import { Short2 } from "./s2";
import { Short3 } from "./s3";

const SHORTS = { 1: Short1, 2: Short2, 3: Short3 } as const;

const Short: React.FC<{ n: 1 | 2 | 3; audio?: boolean }> = ({ n, audio = true }) => {
  setShort(n);
  const C = SHORTS[n];
  return (
    <AbsoluteFill>
      <C />
      {audio && <Audio src={staticFile(`isolation-shorts/audio/s${n}-mix.wav`)} />}
    </AbsoluteFill>
  );
};

const Root: React.FC = () => (
  <>
    {([1, 2, 3] as const).map((n) => (
      <Composition key={n} id={`TI-Short${n}`} component={Short} durationInFrames={total(n)} fps={FPS} width={1080} height={1920} defaultProps={{ n, audio: true }} />
    ))}
  </>
);

registerRoot(Root);
