import React from "react";
import { Composition, registerRoot } from "remotion";
import { LOOK_N, Look } from "./look";
registerRoot(() => <Composition id="FI-Look" component={Look as React.FC<Record<string, unknown>>} durationInFrames={LOOK_N} fps={30} width={1920} height={1080} defaultProps={{ n: LOOK_N }} />);
