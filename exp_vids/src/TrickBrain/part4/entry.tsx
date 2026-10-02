// Dev entry: bundles just TB-Part4 for fast stills
import React from "react";
import { Composition, registerRoot } from "remotion";
import { PART4_FRAMES, TrickBrainPart4 } from "./index";

const Root: React.FC = () => <Composition id="TB-Part4" component={TrickBrainPart4} durationInFrames={PART4_FRAMES} fps={30} width={1920} height={1080} />;

registerRoot(Root);
