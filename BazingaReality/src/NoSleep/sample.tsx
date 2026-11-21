// Story 10 hook sample (own entry, not in Root.tsx). From BazingaReality/:
//   npx remotion render src/NoSleep/sample.tsx NS-Hook "Stories/10 WhatHappensToYourBrainWithoutSleep/media/videos/hook-720p.mp4" --scale=0.6667 --image-format=jpeg
// No BGM yet.
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { HOOK_END, HOOK_SCENES, HOOK_SFX, HOOK_START } from "./hook";
import { rotate10 } from "./sfx";
import { VOICE } from "./voice";
import { NS_COMPS } from "./compositions";

const HookSample: React.FC = () => (
  <AbsoluteFill>
    <Timeline scenes={HOOK_SCENES} sfx={rotate10(HOOK_SFX)} start={HOOK_START} end={HOOK_END} voice={VOICE} />
  </AbsoluteFill>
);

const Samples: React.FC = () => (
  <>
    <Composition id="NS-Hook" component={HookSample} durationInFrames={framesFor(HOOK_START, HOOK_END)} fps={30} width={1920} height={1080} />
    {NS_COMPS.map(({ id, C, frames }) => (
      <Composition key={id} id={id} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
    ))}
  </>
);

registerRoot(Samples);
