import React from "react";
import { Composition } from "remotion";
import { Katha, kathaDuration } from "./Katha/Katha";
import { FPS } from "./Katha/timeline";
import { shivVish } from "./stories/shivvish";

const STORIES = [shivVish];

export const RemotionRoot: React.FC = () => (
  <>
    {STORIES.map((s) => (
      <Composition
        key={s.id}
        id={s.id}
        component={Katha}
        durationInFrames={kathaDuration(s)}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ story: s }}
      />
    ))}
  </>
);
