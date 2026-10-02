// Dev entry: bundle just this part to render stills before it is registered in Root.tsx
import React from "react";
import { Composition, registerRoot } from "remotion";
import { PART6_FRAMES, TrickBrainPart6 } from "./index";

const Root: React.FC = () => (
  <Composition id="TB-Part6" component={TrickBrainPart6} durationInFrames={PART6_FRAMES} fps={30} width={1920} height={1080} />
);

registerRoot(Root);
