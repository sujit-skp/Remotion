// Story 11 stills entry: thumbnails (8K) + community cards (from BazingaReality/):
//   npx remotion bundle src/Scam/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> SC-Thumb1 "Stories/11 …/media/images/thumbnails/thumb1-8K.png" --scale=4 --frame=15
//   npx remotion still <tmp> SC-Post1 "Stories/11 …/media/images/community-post/card1.png" --scale=2 --frame=15
import React from "react";
import { Composition, registerRoot } from "remotion";
import { branded } from "../branding/ChannelBadges";
import { POSTS, THUMBS } from "./thumbs";
import { COVERS } from "../ScamShorts/covers";
import { setShort } from "../ScamShorts/kit";

setShort(1);
const Stills: React.FC = () => (
  <>
    {THUMBS.map(({ id, C }) => (
      <Composition key={id} id={id} component={branded(C)} durationInFrames={30} fps={30} width={1920} height={1080} />
    ))}
    {COVERS.map(({ id, C }) => (
      <Composition key={id} id={id} component={branded(C)} durationInFrames={30} fps={30} width={1080} height={1920} />
    ))}
    {POSTS.map(({ id, C }) => (
      <Composition key={id} id={id} component={C} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
  </>
);
registerRoot(Stills);
