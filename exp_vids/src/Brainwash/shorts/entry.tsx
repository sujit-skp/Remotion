// Story 07 Shorts (own entry, not in Root.tsx):
//   npx remotion render src/Brainwash/shorts/entry.tsx BW-Short1 "<out>.mp4" --scale=2   (see Stories/07 …/shorts/make-shorts.sh)
import React from "react";
import { Composition, registerRoot } from "remotion";
import { S1_END, Short1 } from "./Short1";
import { S2_END, Short2 } from "./Short2";
import { S3_END, Short3 } from "./Short3";

const f = (s: number) => Math.ceil(s * 30);
const Shorts: React.FC = () => (
  <>
    <Composition id="BW-Short1" component={Short1} durationInFrames={f(S1_END)} fps={30} width={1080} height={1920} />
    <Composition id="BW-Short2" component={Short2} durationInFrames={f(S2_END)} fps={30} width={1080} height={1920} />
    <Composition id="BW-Short3" component={Short3} durationInFrames={f(S3_END)} fps={30} width={1080} height={1920} />
  </>
);
registerRoot(Shorts);
