import React from "react";
import { Composition, registerRoot } from "remotion";
import { ExtremeWealthV2Part3, PART3_FRAMES } from "./index";

const Root: React.FC = () => (
  <Composition id="EW2-Part3" component={ExtremeWealthV2Part3} durationInFrames={PART3_FRAMES} fps={30} width={1920} height={1080} />
);

registerRoot(Root);
