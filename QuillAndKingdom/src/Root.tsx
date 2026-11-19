import React from "react";
import { Composition } from "remotion";
import { Banner, HostFace, HostSheet, HostSolo, Logo, Watermark } from "./branding/Channel";
import * as RuPrev from "./stories/russia/preview";
import { FPS, RussiaCheck, RussiaFilm } from "./stories/russia/film";
import { FILM_SECONDS } from "./stories/russia/kit";
import { Thumb1, Thumb2, Thumb3, Thumb4, Thumb5, Thumb6 } from "./stories/russia/thumbs";
import { Post1, Post2, Post3, Post4 } from "./stories/russia/community";
import { CastFrame as FrCast } from "./stories/france/preview";
import { FranceCheck, FranceFilm } from "./stories/france/film";
import { FILM_SECONDS as FR_SECONDS } from "./stories/france/kit";
import { FrThumb1, FrThumb2, FrThumb3, FrThumb4, FrThumb5, FrThumb6, FrThumb7, FrTh1, FrTh2, FrTh3, FrTh4 } from "./stories/france/thumbs";
import { FrPost1, FrPost2, FrPost3, FrPost4 } from "./stories/france/community";

export const RemotionRoot: React.FC = () => (
  <>
    {/* Channel art (Quill & Kingdom History): render as PNG stills */}
    <Composition id="QK-Logo" component={Logo} durationInFrames={1} fps={30} width={1024} height={1024} />
    <Composition id="QK-Watermark" component={Watermark} durationInFrames={1} fps={30} width={1024} height={1024} />
    <Composition id="QK-Banner" component={Banner} durationInFrames={1} fps={30} width={2560} height={1440} />
    <Composition id="QK-HostSheet" component={HostSheet} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="QK-HostFace" component={HostFace} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="QK-HostSolo" component={HostSolo} durationInFrames={1} fps={30} width={1000} height={1250} />
    {/* 01 Russia — the film (render in parts with tools/render-parts.mjs) */}
    <Composition id="RU-Film" component={RussiaFilm} durationInFrames={Math.round(FILM_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="RU-Check" component={RussiaCheck} durationInFrames={Math.round(FILM_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    {/* 01 Russia — thumbnails (render --scale=4 --frame=15 → 8K PNG) */}
    {[Thumb1, Thumb2, Thumb3, Thumb4, Thumb5, Thumb6].map((T, i) => (
      <Composition key={i} id={`RU-Thumb${i + 1}`} component={T} durationInFrames={30} fps={30} width={1920} height={1080} />
    ))}
    {/* 01 Russia — community-post carousel (render --scale=2 --frame=15 → 2160×2160 PNG) */}
    {[Post1, Post2, Post3, Post4].map((T, i) => (
      <Composition key={`p${i}`} id={`RU-Post${i + 1}`} component={T} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
    {/* 01 Russia — preview frames */}
    <Composition id="RU-Hook" component={RuPrev.PrevHook} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="RU-MapToday" component={RuPrev.PrevMapToday} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="RU-Moscow1147" component={RuPrev.PrevMoscow1147} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="RU-Teaser" component={RuPrev.PrevTeaser} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="RU-Number" component={RuPrev.PrevNumber} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="RU-RiverRoute" component={RuPrev.PrevRiverRoute} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="RU-Archive" component={RuPrev.PrevArchive} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="RU-Cast" component={RuPrev.PrevCast} durationInFrames={1} fps={30} width={1920} height={1080} />
    {/* 02 France — the film (render in parts with tools/render-parts.mjs) */}
    <Composition id="FR-Film" component={FranceFilm} durationInFrames={Math.round(FR_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="FR-Check" component={FranceCheck} durationInFrames={Math.round(FR_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    {/* 02 France — look sheet */}
    <Composition id="FR-Cast" component={FrCast} durationInFrames={1} fps={30} width={1920} height={1080} />
    {[FrThumb1, FrThumb2, FrThumb3, FrThumb4, FrThumb5, FrThumb6, FrThumb7].map((T, i) => (
      <Composition key={`frt${i}`} id={`FR-Thumb${i + 1}`} component={T} durationInFrames={30} fps={30} width={1920} height={1080} />
    ))}
    {[FrTh1, FrTh2, FrTh3, FrTh4].map((T, i) => (
      <Composition key={`frth${i}`} id={`FR-Th${i + 1}`} component={T} durationInFrames={30} fps={30} width={1920} height={1080} />
    ))}
    {[FrPost1, FrPost2, FrPost3, FrPost4].map((T, i) => (
      <Composition key={`frp${i}`} id={`FR-Post${i + 1}`} component={T} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
    <Composition id="RU-Sheet" component={RuPrev.PrevSheet} durationInFrames={1} fps={30} width={1920} height={2160} />
  </>
);
