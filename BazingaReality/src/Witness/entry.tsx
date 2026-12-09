// Story 17 stills/render entry: registers only the TW- compositions + the layout-QA comp (fast bundles for checks).
import React from "react";
import { Composition, registerRoot } from "remotion";
import { TW_COMPS, FILM_END, SCENES } from "./compositions";
import { QA_STEP, QaProps, makeQa } from "./qa-comp";

const QA = makeQa(SCENES);
const QA_DEFAULTS: QaProps = { qaLayer: "all", start: 0, step: QA_STEP };

const Root: React.FC = () => (
  <>
    {TW_COMPS.map(({ id, C, frames }) => (
      <Composition key={id} id={id} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
    ))}
    <Composition id="TW-QA" component={QA} durationInFrames={Math.ceil(FILM_END / QA_STEP)} fps={30} width={1920} height={1080} defaultProps={QA_DEFAULTS} />
  </>
);
registerRoot(Root);
