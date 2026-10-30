// Own entry so the reel stays out of the Bazinga Reality Root:
//   npx remotion studio src/BazingaPromo/entry.tsx
//   render: node "Stories/00 Bazinga Promo/scripts/render.mjs" [--neon] [--720 | --stills]
import React from "react";
import { Composition, registerRoot } from "remotion";
import { FPS, TOTAL } from "./kit";
import { Promo } from "./Promo";

const Root: React.FC = () => (
  <>
    {/* v1: Midnight Blue + Electric Cyan; v2: Pure Black + Neon Green; v4: Black + Cyan + Electric Purple */}
    <Composition id="BazingaPromo" component={Promo} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} defaultProps={{ audio: true, theme: "cyan" as const }} />
    <Composition id="BazingaPromoNeon" component={Promo} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} defaultProps={{ audio: true, theme: "neon" as const }} />
    <Composition id="BazingaPromoPurple" component={Promo} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} defaultProps={{ audio: true, theme: "purple" as const }} />
  </>
);

registerRoot(Root);
