// Story 07 review sample (own entry, not in Root.tsx), from BazingaReality/:
//   npx remotion render src/Brainwash/sample.tsx BW-Hook "Stories/07 HowBrainwashingActuallyWorks/media/videos/hook-720p.mp4" --scale=0.6667 --image-format=jpeg
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { Music } from "./music";
import { HOOK_END, HOOK_SCENES, HOOK_SFX, HOOK_START } from "./part1/hook";
import { rotate07 } from "./sfx";
import { VOICE } from "./voice";

const HookSample: React.FC = () => (
  <AbsoluteFill>
    <Timeline scenes={HOOK_SCENES} sfx={rotate07(HOOK_SFX)} start={HOOK_START} end={HOOK_END} voice={VOICE} />
    <Music start={HOOK_START} end={HOOK_END} />
  </AbsoluteFill>
);

const Samples: React.FC = () => (
  <Composition id="BW-Hook" component={HookSample} durationInFrames={framesFor(HOOK_START, HOOK_END)} fps={30} width={1920} height={1080} />
);

registerRoot(Samples);
