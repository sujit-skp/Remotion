import React from "react";
import { Composition, registerRoot } from "remotion";
import { FPS, H, TOTAL, W, Promo } from "./Promo";

const Root: React.FC = () => <Composition id="MMEPromo1" component={Promo} durationInFrames={TOTAL} fps={FPS} width={W} height={H} />;

registerRoot(Root);
