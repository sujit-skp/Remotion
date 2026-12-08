import React from "react";
import { Composition, registerRoot } from "remotion";
import { FPS, H_PX, TOTAL, W_PX } from "./kit";
import { Promo } from "./Promo";

const Root: React.FC = () => (
  <Composition
    id="WohnaPromo3"
    component={Promo}
    durationInFrames={TOTAL}
    fps={FPS}
    width={W_PX}
    height={H_PX}
    defaultProps={{ audio: true }}
  />
);

registerRoot(Root);
