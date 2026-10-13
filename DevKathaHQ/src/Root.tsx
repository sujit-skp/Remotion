import React from "react";
import { Composition } from "remotion";
import { Katha, kathaDuration } from "./Katha/Katha";
import { FPS } from "./Katha/timeline";
import { shivVish } from "./stories/shivvish";
import { MahakalSong, MAHAKAL_DURATION_FRAMES } from "./stories/mahakal";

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
    <Composition
      id="Mahakal-Song"
      component={MahakalSong}
      durationInFrames={MAHAKAL_DURATION_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="Katha-Mahakal"
      component={MahakalSong}
      durationInFrames={MAHAKAL_DURATION_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  </>
);
