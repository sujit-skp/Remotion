import React from "react";
import { Composition, registerRoot } from "remotion";
import { DEMO5M_FRAMES, Demo5mWithWatermark } from "./Demo5m";

export const Demo5mRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Demo-5m-720p"
        component={Demo5mWithWatermark}
        durationInFrames={DEMO5M_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Demo-5m-4K"
        component={Demo5mWithWatermark}
        durationInFrames={DEMO5M_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

registerRoot(Demo5mRoot);
