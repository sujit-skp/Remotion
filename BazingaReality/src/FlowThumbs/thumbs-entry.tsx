// Flow thumbnails for Stories 14–16 (8K stills, from BazingaReality/):
//   npx remotion bundle src/FlowThumbs/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> FT14-1 "Stories/14 …/media/images/thumbnails/flow1-not-weak-8K.png" --scale=4 --frame=15
import React from "react";
import { Composition, registerRoot } from "remotion";
import { branded } from "../branding/ChannelBadges";
import { THUMBS } from "./thumbs";

const Stills: React.FC = () => (
  <>
    {THUMBS.map(({ id, C }) => (
      <Composition key={id} id={id} component={branded(C)} durationInFrames={30} fps={30} width={1920} height={1080} />
    ))}
  </>
);
registerRoot(Stills);
