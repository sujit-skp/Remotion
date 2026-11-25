// Story 13 stills/check entry: registers only the ED- compositions (fast bundles for stills checks).
import React from "react";
import { Composition, registerRoot } from "remotion";
import { ED_COMPS } from "./compositions";

const Root: React.FC = () => (
  <>
    {ED_COMPS.map(({ id, C, frames }) => (
      <Composition key={id} id={id} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
    ))}
  </>
);
registerRoot(Root);
