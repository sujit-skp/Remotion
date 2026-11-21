import React from "react";
import { Composition, registerRoot } from "remotion";
import { ExtremeWealthV2Part5, PART5_FRAMES } from "./index";

const Root: React.FC = () => (
  <Composition id="EW2-Part5" component={ExtremeWealthV2Part5} durationInFrames={PART5_FRAMES} fps={30} width={1920} height={1080} />
);

registerRoot(Root);
