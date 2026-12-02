// Story 16 (Bed) stills entry: thumbnails (from BazingaReality/):
//   npx remotion bundle src/Bed/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> BD-Thumb1 "Stories/16NeverSleepInABedAgain/media/images/thumbnails/thumb1-8K.png" --scale=4 --frame=15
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
