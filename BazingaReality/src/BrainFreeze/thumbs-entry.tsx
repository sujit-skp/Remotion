// Story 06 thumbnails entry (from BazingaReality/):
//   npx remotion bundle src/BrainFreeze/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> BF-Thumb1 "Stories/06 WhyBrainFreezes/media/images/thumbnails/Thumb1-PraisePanic-8K.png" --scale=4 --frame=15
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
