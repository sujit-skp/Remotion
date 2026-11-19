import React from "react";
import { Composition } from "remotion";
import { GANESH_RACE_DURATION, GaneshRace } from "./GaneshRace/GaneshRace";
import { GANESH_RACE_V2_DURATION, GaneshRaceV2 } from "./GaneshRaceV2/GaneshRace";
import { MEEKU_DURATION, Meeku } from "./Meeku/Meeku";
import { RED_HEN_DURATION, RedHen } from "./RedHen/RedHen";
import { SHORTS, Short, shortFrames } from "./RedHen/Shorts";
import { THUMBS, Thumb } from "./RedHen/Thumbnails";
import { PIN_H, PIN_IDS, PIN_W, Pin } from "./RedHen/Pins";
import { WatermarkOnly, withWatermark } from "./brand/Watermark";
import { STYLE_SAMPLE_DURATION, StyleSample } from "./RedHenSample/StyleSample";
import { COMMUNITY } from "./Community";
import { GOLDEN_GOOSE_DURATION, GoldenGoose, partFrames } from "./GoldenGoose/GoldenGoose";
import { LastDropRoot } from "./LastDrop/Root";
import { PumpkinRoot } from "./Pumpkin/Root";
import { BooRoot } from "./Boo/Root";
import { AntsRoot } from "./Ants/Root";
import { HareRoot } from "./Hare/Root";
import { LionRoot } from "./Lion/Root";

// "Cucu Adventures" kids-channel watermark (src/brand/Watermark.tsx): The Little Red Hen and every new kids video from here on.
// The older samples (Ganesh-Race, Ganesh-Race-V2, Meeku-Kitten) stay without it.
const RedHenW = withWatermark(RedHen);
const ShortW = withWatermark(Short);
const StyleSampleW = withWatermark(StyleSample);
const GoldenGooseW = withWatermark(GoldenGoose);

export const RemotionRoot: React.FC = () => (
  <>
    {/* Sample: Mahadev meditating on Kailash — render with --scale=2 for 4K */}
    {/* s7: Hanuman jaap — image + song + smoke + Kalam subtitles, native 4K */}
    {/* Sample: 30 s pure-SVG 2D vector scene — render with --scale=2 for 4K */}
    {/* Still: Mahadev in pale line-art style */}

    {/* s8: Ganesh ji ki daud — 30 s 2D kids story, the house style for 2D stories. Script: Stories/s8-ganesh-race/ */}
    <Composition id="Ganesh-Race" component={GaneshRace} durationInFrames={GANESH_RACE_DURATION} fps={30} width={1920} height={1080} />
    {/* s8 V2: same film with self-coloured outlines (each shape outlined in a deeper shade of its own colour) */}
    <Composition id="Ganesh-Race-V2" component={GaneshRaceV2} durationInFrames={GANESH_RACE_V2_DURATION} fps={30} width={1920} height={1080} />
    {/* s9: Gyan ka phal — the same story retold for adults. Script: Stories/s9-gyan-ka-phal/ */}
    {/* s10: Neelkanth — one adult script, five looks. Script: Stories/s10-neelkanth/ */}
    {/* Sample: English kids story, flat 2D vector, three-voice dialogue (Stories/story2) */}
    <Composition id="Meeku-Kitten" component={Meeku} durationInFrames={MEEKU_DURATION} fps={30} width={1920} height={1080} />

    {/* 1: The Little Red Hen and the Golden Wheat — 10 min English kids story, multi-voice. Story + media: Stories/1 THE LITTLE RED HEN/ */}
    <Composition id="Little-Red-Hen" component={RedHenW} durationInFrames={RED_HEN_DURATION} fps={30} width={1920} height={1080} />
    {/* Same film, characters drawn without outlines / with thin self-coloured outlines */}
    <Composition id="Little-Red-Hen-NoOutline" component={RedHenW} durationInFrames={RED_HEN_DURATION} fps={30} width={1920} height={1080} defaultProps={{ line: "none" as const }} />
    <Composition id="Little-Red-Hen-SelfOutline" component={RedHenW} durationInFrames={RED_HEN_DURATION} fps={30} width={1920} height={1080} defaultProps={{ line: "self" as const }} />
    {/* Red Hen shorts — 9:16, 30–40 s each, for YouTube Shorts / Reels / TikTok */}
    {SHORTS.map((d, n) => (
      <Composition key={d.id} id={`Red-Hen-${d.id}`} component={ShortW} durationInFrames={shortFrames(d)} fps={30} width={1080} height={1920} defaultProps={{ n }} />
    ))}
    {/* Red Hen thumbnails — 16:9 and 9:16; render as 8K stills: npx remotion still <Id> <out.png> --scale=4 --frame=15 */}
    {THUMBS.map((n) => (
      <React.Fragment key={n}>
        <Composition id={`Red-Hen-Thumb${n}-H`} component={Thumb} durationInFrames={30} fps={30} width={1920} height={1080} defaultProps={{ n }} />
        <Composition id={`Red-Hen-Thumb${n}-V`} component={Thumb} durationInFrames={30} fps={30} width={1080} height={1920} defaultProps={{ n }} />
      </React.Fragment>
    ))}
    {/* Red Hen Pinterest pins — 2:3, 1000×1500: npx remotion still Red-Hen-Pin<n> <out.png> --frame=15 */}
    {PIN_IDS.map((n) => (
      <Composition key={n} id={`Red-Hen-Pin${n}`} component={Pin} durationInFrames={30} fps={30} width={PIN_W} height={PIN_H} defaultProps={{ n }} />
    ))}
    {/* Style test: the thumbnail look (front-facing cast) animated, 30 s. Notes: Stories/1 THE LITTLE RED HEN/sample/ */}
    <Composition id="Red-Hen-Style-Sample" component={StyleSampleW} durationInFrames={STYLE_SAMPLE_DURATION} fps={30} width={1920} height={1080} />
    {/* 2: The Goose with the Golden Eggs — ~17 min English kids story, multi-voice. Story + media: Stories/2 The Goose With The Golden Eggs/
        Built in parts for review; Part 1 = scenes 1–3 (hook, Jack's farm, the first golden egg). */}
    <Composition id="Golden-Goose" component={GoldenGooseW} durationInFrames={GOLDEN_GOOSE_DURATION} fps={30} width={1920} height={1080} />
    <Composition id="Golden-Goose-Part1" component={GoldenGooseW} durationInFrames={partFrames(3)} fps={30} width={1920} height={1080} defaultProps={{ end: partFrames(3) / 30 }} />
    {/* YouTube community-post carousels (4 × 1:1 per story): npx remotion still <Id> <out.png> --scale=2 --frame=15 */}
    {Object.entries(COMMUNITY).map(([base, posts]) =>
      posts.map((C, i) => <Composition key={`${base}${i + 1}`} id={`${base}${i + 1}`} component={C} durationInFrames={30} fps={30} width={1080} height={1080} />),
    )}
    {/* The watermark alone on a transparent frame (stamp older renders with ffmpeg): render as PNG at the video's scale */}
    <Composition id="Cucu-Watermark-H" component={WatermarkOnly} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="Cucu-Watermark-V" component={WatermarkOnly} durationInFrames={1} fps={30} width={1080} height={1920} />
    {/* 3: The Last Drop — ~24 min English kids story about saving water (film, parts, shorts, thumbnails, posts, kit previews).
        Story + media: Stories/3 save water for kids/ · its own Studio entry: npx remotion studio src/lastdrop.ts */}
    <LastDropRoot />
    {/* 5: Toby the Little Pumpkin Who Saved Halloween — ~15 min English kids story (film + review parts).
        Story + media: Stories/5 the Little Pumpkin/ · its own Studio entry: npx remotion studio src/pumpkin.ts */}
    <PumpkinRoot />
    {/* 6: Boo, the Little Ghost Who Was Afraid of the Dark — ~17½ min English kids story, Halloween episode 2 (film + parts).
        Story + media: Stories/6 TheLittleGhost/ · its own Studio entry: npx remotion studio src/boo.ts */}
    <BooRoot />
    {/* 8: The Ant and the Grasshopper — 100 Golden Berries (~15 min, parts). Story + media: Stories/8 TheAntAndTheGrasshopper/ · npx remotion studio src/ants.ts */}
    <AntsRoot />
    <HareRoot />
    <LionRoot />
  </>
);
