import React from "react";
import { Composition } from "remotion";
import { Katha, kathaDuration } from "./Katha/Katha";
import { FPS } from "./Katha/timeline";
import { shivVish } from "./stories/shivvish";
import { bhagirathGanga } from "./stories/bhagirath";
import { MahakalSong, MAHAKAL_DURATION_FRAMES } from "./stories/mahakal";
import { Thumbnail } from "./Katha/Thumbnail";
import { SHIVVISH_THUMBS } from "./stories/shivvish-thumbs";
import { BHAGIRATH_THUMBS } from "./stories/bhagirath-thumbs";

const STORIES = [shivVish, bhagirathGanga];
const ALL_THUMBS = [...SHIVVISH_THUMBS, ...BHAGIRATH_THUMBS];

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
    {ALL_THUMBS.map((t) => (
      <Composition key={t.id} id={t.id} component={Thumbnail} durationInFrames={1} fps={FPS} width={1920} height={1080} defaultProps={t.props} />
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
