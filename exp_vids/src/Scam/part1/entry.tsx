// Stills entry for Part 1 checks (not in Root): npx remotion bundle src/Scam/part1/entry.tsx --out-dir=<tmp>
import React from "react";
import { Composition, registerRoot } from "remotion";
import { SC_COMPS } from "../compositions";

const Root: React.FC = () => (
  <>
    {SC_COMPS.map(({ id, C, frames }) => (
      <Composition key={id} id={id} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
    ))}
  </>
);
registerRoot(Root);
