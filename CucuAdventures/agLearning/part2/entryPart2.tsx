import React from "react";
import { Composition, registerRoot } from "remotion";
import { Part2WithWatermark } from "./Part2";
import { PART2_FRAMES } from "./timing";

export const Part2Root: React.FC = () => {
  return (
    <>
      <Composition
        id="Part2-720p"
        component={Part2WithWatermark}
        durationInFrames={PART2_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Part2-4K"
        component={Part2WithWatermark}
        durationInFrames={PART2_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

registerRoot(Part2Root);
