import React from "react";
import { Composition, registerRoot } from "remotion";
import { ExtremeWealthV2Part7, PART7_FRAMES } from "./index";

const Root: React.FC = () => <Composition id="EW2-Part7" component={ExtremeWealthV2Part7} durationInFrames={PART7_FRAMES} fps={30} width={1920} height={1080} />;

registerRoot(Root);
