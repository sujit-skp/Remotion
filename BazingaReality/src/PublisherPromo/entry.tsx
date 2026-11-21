// Own entry so the promo stays out of the Bazinga Reality Root:
//   npx remotion studio src/PublisherPromo/entry.tsx
//   npx remotion render src/PublisherPromo/entry.tsx PublisherPromo <out.mp4>
import React from "react";
import { Composition, registerRoot } from "remotion";
import { PROMO_SECONDS, PublisherPromo } from "./Promo";

const Root: React.FC = () => (
  <Composition id="PublisherPromo" component={PublisherPromo} durationInFrames={PROMO_SECONDS * 30} fps={30} width={1920} height={1080} />
);

registerRoot(Root);
