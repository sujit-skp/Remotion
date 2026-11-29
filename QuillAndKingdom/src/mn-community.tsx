// Separate entry for the 06 Mongol community-post cards, so they can be bundled/rendered without touching src/index.ts
// (the film's render queue bundles src/index.ts before every part).
//   npx remotion still src/mn-community.tsx MN-Post1 "<out>.png" --scale=2 --frame=15 --image-format=png
import React from "react";
import { Composition, registerRoot } from "remotion";
import { MnPost1, MnPost2, MnPost3, MnPost4 } from "./stories/mongol/community";

const Root: React.FC = () => (
  <>
    <Composition id="MN-Post1" component={MnPost1} durationInFrames={30} fps={30} width={1080} height={1080} />
    <Composition id="MN-Post2" component={MnPost2} durationInFrames={30} fps={30} width={1080} height={1080} />
    <Composition id="MN-Post3" component={MnPost3} durationInFrames={30} fps={30} width={1080} height={1080} />
    <Composition id="MN-Post4" component={MnPost4} durationInFrames={30} fps={30} width={1080} height={1080} />
  </>
);

registerRoot(Root);
