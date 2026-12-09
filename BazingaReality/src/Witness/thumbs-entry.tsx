// Story 17 (Witness) stills entry: thumbnails + community cards (from BazingaReality/):
//   npx remotion bundle src/Witness/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> TW-Thumb1 "Stories/17TwoWitnessOneAccident/media/images/thumbnails/thumb1-8K.png" --scale=4 --frame=15 --gl=angle
import React from "react";
import { Composition, registerRoot } from "remotion";
import { branded } from "../branding/ChannelBadges";
import { POSTS } from "./community";
import { THUMBS } from "./thumbs";

const Stills: React.FC = () => (
  <>
    {THUMBS.map(({ id, C }) => (
      <Composition key={id} id={id} component={branded(C)} durationInFrames={30} fps={30} width={1920} height={1080} />
    ))}
    {POSTS.map(({ id, C }) => (
      <Composition key={id} id={id} component={C} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
  </>
);
registerRoot(Stills);
