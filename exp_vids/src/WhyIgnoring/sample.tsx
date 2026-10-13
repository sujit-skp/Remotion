// Story 04 review samples (own entry, not in Root.tsx):
//   npx remotion render src/WhyIgnoring/sample.tsx WI-Hook "Stories/04 WhyIgnoringWorks/renders/hook-720p.mp4" --scale=0.6667 --image-format=jpeg
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { HOOK_END, HOOK_SFX, HOOK_START, Hook } from "./part1/hook";
import { rotate04 } from "./sfx";
import { VOICE } from "./voice";

const HookSample: React.FC = () => (
  <Timeline scenes={[{ from: HOOK_START, to: HOOK_END, C: Hook }]} sfx={rotate04(HOOK_SFX)} start={HOOK_START} end={HOOK_END} voice={VOICE} />
);

const Samples: React.FC = () => (
  <Composition id="WI-Hook" component={HookSample} durationInFrames={framesFor(HOOK_START, HOOK_END)} fps={30} width={1920} height={1080} />
);

registerRoot(Samples);
