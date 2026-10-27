import React from "react";
import { Composition } from "remotion";
import { withWatermark } from "../brand/Watermark";
import { SAMPLE_FROM, SAMPLE_TO, Sample } from "./Sample";
import { FPS } from "./timing";

// Studio entry for this story only:  npx remotion studio src/pigs.ts
const SampleW = withWatermark(Sample);

export const PigsRoot: React.FC = () => (
  <>
    {/* motion sample: straw field → twig woods (voice 405–445 s), for the user's look/motion OK */}
    <Composition id="PG-Sample" component={SampleW} durationInFrames={Math.round((SAMPLE_TO - SAMPLE_FROM) * FPS)} fps={FPS} width={1920} height={1080} />
  </>
);
