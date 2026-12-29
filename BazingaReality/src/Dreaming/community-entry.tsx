// Story 18.1 (Dreaming) community cards (from BazingaReality/). Thumbnails are in src/FlowThumbs (FT181-1…5).
//   npx remotion bundle src/Dreaming/community-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> SD-Post1 "Stories/18.1…/media/images/community-post/post1.png" --scale=2 --frame=15 --gl=angle
import React from "react";
import { Composition, registerRoot } from "remotion";
import { POSTS } from "./community";

const Stills: React.FC = () => (
  <>
    {POSTS.map(({ id, C }) => (
      <Composition key={id} id={id} component={C} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
  </>
);
registerRoot(Stills);
