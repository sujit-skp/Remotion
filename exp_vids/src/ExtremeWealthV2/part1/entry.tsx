import React from "react";
import { Composition, registerRoot } from "remotion";
import { ExtremeWealthV2Part1, PART1_FRAMES } from "./index";

const Root: React.FC = () => (
  <Composition id="EW2-Part1" component={ExtremeWealthV2Part1} durationInFrames={PART1_FRAMES} fps={30} width={1920} height={1080} />
);

registerRoot(Root);
