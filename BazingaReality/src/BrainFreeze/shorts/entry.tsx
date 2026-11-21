// Story 06 Shorts (own entry, not in Root.tsx):
//   npx remotion render src/BrainFreeze/shorts/entry.tsx BF-Short1 "<out>.mp4" --scale=2   (see Stories/06 …/shorts/make-shorts.sh)
import React from "react";
import { Composition, registerRoot } from "remotion";
import { S1_END, Short1 } from "./Short1";
import { S2_END, Short2 } from "./Short2";
import { S3_END, Short3 } from "./Short3";

const f = (s: number) => Math.ceil(s * 30);
const Shorts: React.FC = () => (
  <>
    <Composition id="BF-Short1" component={Short1} durationInFrames={f(S1_END)} fps={30} width={1080} height={1920} />
    <Composition id="BF-Short2" component={Short2} durationInFrames={f(S2_END)} fps={30} width={1080} height={1920} />
    <Composition id="BF-Short3" component={Short3} durationInFrames={f(S3_END)} fps={30} width={1080} height={1920} />
  </>
);
registerRoot(Shorts);
