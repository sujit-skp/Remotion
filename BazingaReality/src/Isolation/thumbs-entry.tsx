// Story 09 stills entry: thumbnails (8K) + community cards (from BazingaReality/):
//   npx remotion bundle src/Isolation/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> TI-Thumb1 "Stories/09 WhatTotalIsolationActuallyDoes/media/images/thumbnails/thumb1-8K.png" --scale=4 --frame=15
//   npx remotion still <tmp> TI-Post1 "Stories/09 WhatTotalIsolationActuallyDoes/media/images/community-post/card1.png" --scale=2 --frame=15
import React from "react";
import { Composition, registerRoot } from "remotion";
import { branded } from "../branding/ChannelBadges";
import { POSTS } from "./community";
import { THUMBS } from "./thumbs";

const Stills: React.FC = () => (
  <>
    {THUMBS.map(({ id, C, vertical }) => (
      <Composition key={id} id={id} component={branded(C)} durationInFrames={30} fps={30} width={vertical ? 1080 : 1920} height={vertical ? 1920 : 1080} />
    ))}
    {POSTS.map(({ id, C }) => (
      <Composition key={id} id={id} component={C} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
  </>
);
registerRoot(Stills);
