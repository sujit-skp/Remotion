// Dev entry: bundles just TB-Part3 for fast stills
import React from "react";
import { Composition, registerRoot } from "remotion";
import { PART3_FRAMES, TrickBrainPart3 } from "./index";

const Root: React.FC = () => <Composition id="TB-Part3" component={TrickBrainPart3} durationInFrames={PART3_FRAMES} fps={30} width={1920} height={1080} />;

registerRoot(Root);
