// Story 07 thumbnails entry (from BazingaReality/):
//   npx remotion bundle src/Brainwash/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> BW-Thumb1 "Stories/07 HowBrainwashingActuallyWorks/media/images/thumbnails/Thumb1-Brainwashed-8K.png" --scale=4 --frame=15
import React from "react";
import { Composition, registerRoot } from "remotion";
import { branded } from "../branding/ChannelBadges";
import { THUMBS } from "./thumbs";

const Thumbs: React.FC = () => (
  <>
    {THUMBS.map(({ id, C }) => (
      <Composition key={id} id={id} component={branded(C)} durationInFrames={30} fps={30} width={1920} height={1080} />
    ))}
  </>
);
registerRoot(Thumbs);
