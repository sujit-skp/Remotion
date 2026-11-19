// Stills entry for v2 Part 1 checks: npx remotion bundle src/ScamV2/part1/entry.tsx --out-dir=<tmp>
import React from "react";
import { Composition, registerRoot } from "remotion";
import { SCV2_COMPS as SC_COMPS } from "../compositions";

const Root: React.FC = () => (
  <>
    {SC_COMPS.map(({ id, C, frames }) => (
      <Composition key={id} id={id} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
    ))}
  </>
);
registerRoot(Root);
