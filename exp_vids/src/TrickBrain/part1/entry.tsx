// Dev entry: bundle just this part to render stills before it is registered in Root.tsx
import React from "react";
import { Composition, registerRoot } from "remotion";
import { PART1_FRAMES, TrickBrainPart1 } from "./index";

const Root: React.FC = () => (
  <Composition id="TB-Part1" component={TrickBrainPart1} durationInFrames={PART1_FRAMES} fps={30} width={1920} height={1080} />
);

registerRoot(Root);
