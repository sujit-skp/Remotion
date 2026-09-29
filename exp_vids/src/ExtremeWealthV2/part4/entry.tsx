import React from "react";
import { Composition, registerRoot } from "remotion";
import { ExtremeWealthV2Part4, PART4_FRAMES } from "./index";

const Root: React.FC = () => (
  <Composition id="EW2-Part4" component={ExtremeWealthV2Part4} durationInFrames={PART4_FRAMES} fps={30} width={1920} height={1080} />
);

registerRoot(Root);
