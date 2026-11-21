// Story 08 hook sample (own entry, not in Root.tsx). Only render when the user says so. From BazingaReality/:
//   npx remotion render src/Aware/sample.tsx AW-Hook "Stories/08 WhyBeingToAwareHurts/media/videos/hook-720p.mp4" --scale=0.6667 --image-format=jpeg
// No BGM yet (bgm-zones.txt is prepared; the music file is not generated).
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { HOOK_END, HOOK_SCENES, HOOK_SFX, HOOK_START } from "./hook";
import { rotate08 } from "./sfx";
import { VOICE } from "./voice";

const HookSample: React.FC = () => (
  <AbsoluteFill>
    <Timeline
      scenes={HOOK_SCENES}
      sfx={rotate08(HOOK_SFX)}
      start={HOOK_START}
      end={HOOK_END}
      voice={VOICE}
    />
  </AbsoluteFill>
);

const Samples: React.FC = () => (
  <Composition
    id="AW-Hook"
    component={HookSample}
    durationInFrames={framesFor(HOOK_START, HOOK_END)}
    fps={30}
    width={1920}
    height={1080}
  />
);

registerRoot(Samples);
