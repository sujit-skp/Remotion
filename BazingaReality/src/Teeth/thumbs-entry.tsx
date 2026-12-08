// Story 15 (Teeth) stills entry: thumbnails (4K) + community cards (from BazingaReality/):
//   npx remotion bundle src/Teeth/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> NB-Thumb1 "Stories/15 …/media/images/thumbnails/thumb1-4K.png" --scale=2 --frame=15
//   npx remotion still <tmp> NB-Post1 "Stories/15 …/media/images/community-post/card1.png" --scale=2 --frame=15
import React from "react";
import { Composition, registerRoot } from "remotion";
import { branded } from "../branding/ChannelBadges";
import { POSTS, THUMBS } from "./thumbs";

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
