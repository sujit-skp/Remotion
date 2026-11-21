// Story 06 review samples (own entry, not in Root.tsx), from BazingaReality/:
//   npx remotion render src/BrainFreeze/sample.tsx BF-Hook "Stories/06 WhyBrainFreezes/media/videos/hook-720p.mp4" --scale=0.6667 --image-format=jpeg
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { HOOK_END, HOOK_SFX, HOOK_START, Hook } from "./part1/hook";
import { rotate06 } from "./sfx";
import { VOICE } from "./voice";

const HookSample: React.FC = () => (
  <Timeline scenes={[{ from: HOOK_START, to: HOOK_END, C: Hook }]} sfx={rotate06(HOOK_SFX)} start={HOOK_START} end={HOOK_END} voice={VOICE} />
);

const Samples: React.FC = () => (
  <Composition id="BF-Hook" component={HookSample} durationInFrames={framesFor(HOOK_START, HOOK_END)} fps={30} width={1920} height={1080} />
);

registerRoot(Samples);
