import React from "react";
import { Composition, registerRoot } from "remotion";
import { ExtremeWealthV2Part2, PART2_FRAMES } from "./index";

const Root: React.FC = () => (
  <Composition id="EW2-Part2" component={ExtremeWealthV2Part2} durationInFrames={PART2_FRAMES} fps={30} width={1920} height={1080} />
);

registerRoot(Root);
