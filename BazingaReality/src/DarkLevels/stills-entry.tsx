// Story 17.3 (Dark Levels) community cards (from BazingaReality/). Thumbnails are in src/FlowThumbs (FT173-1…5).
//   npx remotion bundle src/DarkLevels/stills-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> DL-Post1 "Stories/17.3EveryLevelOfDarkManipulationUsedOnYouDaily/media/images/community-post/post1.png" --scale=2 --frame=15 --gl=angle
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
