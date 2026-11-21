import React from "react";
import { Composition, registerRoot } from "remotion";
import { ExtremeWealthV2Part8, PART8_FRAMES } from "./index";

const Root: React.FC = () => <Composition id="EW2-Part8" component={ExtremeWealthV2Part8} durationInFrames={PART8_FRAMES} fps={30} width={1920} height={1080} />;

registerRoot(Root);
