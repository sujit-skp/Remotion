import React from "react";
import { Composition, registerRoot } from "remotion";
import { ExtremeWealthV2Part6, PART6_FRAMES } from "./index";

const Root: React.FC = () => (
  <Composition
    id="EW2-Part6"
    component={ExtremeWealthV2Part6}
    durationInFrames={PART6_FRAMES}
    fps={30}
    width={1920}
    height={1080}
  />
);

registerRoot(Root);
