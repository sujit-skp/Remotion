// Dev entry: bundle just this part to render stills before it is registered in Root.tsx
import React from "react";
import { Composition, registerRoot } from "remotion";
import { PART5_FRAMES, TrickBrainPart5 } from "./index";

const Root: React.FC = () => (
  <Composition id="TB-Part5" component={TrickBrainPart5} durationInFrames={PART5_FRAMES} fps={30} width={1920} height={1080} />
);

registerRoot(Root);
