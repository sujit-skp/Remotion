import React from "react";
import { Composition, registerRoot } from "remotion";
import { FPS, TOTAL } from "./kit";
import { Promo } from "./Promo";

const Root: React.FC = () => (
  <Composition id="WohnaPromo2" component={Promo} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} defaultProps={{ audio: true }} />
);

registerRoot(Root);
