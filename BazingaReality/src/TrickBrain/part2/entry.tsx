// Dev entry: bundle just this part to render stills before it is registered in Root.tsx
import React from "react";
import { Composition, registerRoot } from "remotion";
import { PART2_FRAMES, TrickBrainPart2 } from "./index";

const Root: React.FC = () => (
  <Composition id="TB-Part2" component={TrickBrainPart2} durationInFrames={PART2_FRAMES} fps={30} width={1920} height={1080} />
);

registerRoot(Root);
