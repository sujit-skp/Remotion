// v3 of the Bazinga promo reel (light colours), revived as its own composition:
//   node "Stories/00 Bazinga Promo/scripts/render.mjs" --v3 [--720 | --stills]
import React from "react";
import { Composition, registerRoot } from "remotion";
import { FPS, TOTAL } from "./kit";
import { Promo } from "./Promo";

const Root: React.FC = () => (
  <Composition id="BazingaPromoV3" component={Promo} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} defaultProps={{ audio: true }} />
);

registerRoot(Root);
