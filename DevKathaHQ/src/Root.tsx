import React from "react";
import { Composition } from "remotion";
import { Katha, kathaDuration } from "./Katha/Katha";
import { FPS } from "./Katha/timeline";
import { shivVish } from "./stories/shivvish";
import { bhagirathGanga } from "./stories/bhagirath";
import { MahakalSong, MAHAKAL_DURATION_FRAMES } from "./stories/mahakal";
import { Thumbnail } from "./Katha/Thumbnail";
import { CommunityPost } from "./Katha/CommunityPost";
import { SHIVVISH_THUMBS } from "./stories/shivvish-thumbs";
import { BHAGIRATH_THUMBS } from "./stories/bhagirath-thumbs";
import { SANKATMOCHAN_THUMBS } from "./stories/sankatmochan-thumbs";
import { JAIJAIJAI_THUMBS } from "./stories/jaijaijai-thumbs";
import {
  SankatMochanPart1Video,
  SankatMochanPart2Video,
  PART_DURATION_FRAMES,
} from "./stories/sankatmochan";
import {
  JaiJaiJaiBajrangbaliVideo,
  SONG_DURATION_FRAMES as JAIJAIJAI_DURATION_FRAMES,
} from "./stories/jaijaijai";

const STORIES = [shivVish, bhagirathGanga];
const ALL_THUMBS = [
  ...SHIVVISH_THUMBS,
  ...BHAGIRATH_THUMBS,
  ...SANKATMOCHAN_THUMBS,
  ...JAIJAIJAI_THUMBS,
];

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
    <Composition
      id="SankatMochan-Demo-15s"
      component={SankatMochanPart1Video}
      durationInFrames={15 * FPS}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="SankatMochanBhajan-Part1-4K"
      component={SankatMochanPart1Video}
      durationInFrames={PART_DURATION_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="SankatMochanBhajan-Part2-4K"
      component={SankatMochanPart2Video}
      durationInFrames={PART_DURATION_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="JaiJaiJaiBajrangbali-4K"
      component={JaiJaiJaiBajrangbaliVideo}
      durationInFrames={JAIJAIJAI_DURATION_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="CommunityPost-JaiJaiJai"
      component={CommunityPost}
      durationInFrames={1}
      fps={FPS}
      width={2048}
      height={2048}
      defaultProps={{
        image: "jaijaijai/img/community_flow.png",
        logo: "brand/skp-logo.png",
        main: "जय जय जय बजरंगबली",
        sub: "नाच रहे हैं वीर हनुमान",
        tag: "🚩 NEW 4K BHAJAN OUT NOW 🚩",
        glow: "#FF2A00",
      }}
    />
  </>
);
