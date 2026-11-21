// Story 05 Shorts thumbnails (own entry):  npx remotion still src/GoQuiet/shorts/thumbs-entry.tsx GQ-Short1-Thumb <out>.png --scale=4 --frame=15
import React from "react";
import { Composition, registerRoot } from "remotion";
import { branded } from "../../branding/ChannelBadges";
import { ShortThumb1, ShortThumb2, ShortThumb3 } from "./thumbs";

const Thumbs: React.FC = () => (
  <>
    <Composition id="GQ-Short1-Thumb" component={branded(ShortThumb1)} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="GQ-Short2-Thumb" component={branded(ShortThumb2)} durationInFrames={30} fps={30} width={1080} height={1920} />
    <Composition id="GQ-Short3-Thumb" component={branded(ShortThumb3)} durationInFrames={30} fps={30} width={1080} height={1920} />
  </>
);
registerRoot(Thumbs);
