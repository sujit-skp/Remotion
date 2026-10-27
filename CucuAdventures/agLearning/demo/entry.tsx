import React from "react";
import { Composition, registerRoot } from "remotion";
import { DEMO_FRAMES, DemoPigsWithWatermark } from "./DemoPigs";

export const DemoRoot: React.FC = () => {
  return (
    <Composition
      id="ThreeLittlePigs-Demo"
      component={DemoPigsWithWatermark}
      durationInFrames={DEMO_FRAMES}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

registerRoot(DemoRoot);
