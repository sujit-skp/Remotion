import { CuPost1, CuPost2, CuPost3, CuPost4 } from "./stories/cuba/community";
import { CuTh1, CuTh2, CuTh3, CuTh4 } from "./stories/cuba/thumbs";
import React from "react";
import { Composition } from "remotion";
import { Banner, HostFace, HostSheet, HostSolo, Logo, Watermark } from "./branding/Channel";
import * as RuPrev from "./stories/russia/preview";
import { FPS, RussiaCheck, RussiaFilm } from "./stories/russia/film";
import { BfTh1, BfTh2, BfTh3, BfTh4 } from "./stories/baltic/thumbs";
import { BfPost1, BfPost2, BfPost3, BfPost4 } from "./stories/baltic/community";
import { FILM_SECONDS } from "./stories/russia/kit";
import { Thumb1, Thumb2, Thumb3, Thumb4, Thumb5, Thumb6 } from "./stories/russia/thumbs";
import { Post1, Post2, Post3, Post4 } from "./stories/russia/community";
import { CastFrame as FrCast } from "./stories/france/preview";
import { FranceCheck, FranceFilm } from "./stories/france/film";
import { FILM_SECONDS as FR_SECONDS } from "./stories/france/kit";
import { FrThumb1, FrThumb2, FrThumb3, FrThumb4, FrThumb5, FrThumb6, FrThumb7, FrTh1, FrTh2, FrTh3, FrTh4 } from "./stories/france/thumbs";
import { FrPost1, FrPost2, FrPost3, FrPost4 } from "./stories/france/community";
import * as IlPrev from "./stories/israel/preview";
import { IlPost1, IlPost2, IlPost3, IlPost4 } from "./stories/israel/community";
import { IlTh1, IlTh2, IlTh3, IlTh4 } from "./stories/israel/thumbs";
import { IsraelCheck, IsraelFilm } from "./stories/israel/film";
import { FILM_SECONDS as IL_SECONDS } from "./stories/israel/kit";
import * as InPrev from "./stories/india/preview";
import { InPost1, InPost2, InPost3, InPost4 } from "./stories/india/community";
import { InTh1, InTh2, InTh3, InTh4 } from "./stories/india/thumbs";
import { IndiaCheck, IndiaFilm } from "./stories/india/film";
import { FILM_SECONDS as IN_SECONDS } from "./stories/india/kit";
import { AmericaCheck, AmericaFilm } from "./stories/america/film";
import { FILM_SECONDS as US_SECONDS } from "./stories/america/kit";
import { JapanCheck, JapanFilm } from "./stories/japan/film";
import { ChinaCheck, ChinaFilm } from "./stories/china/film";
import { FILM_SECONDS as CN_SECONDS } from "./stories/china/kit";
import { HongKongCheck, HongKongFilm } from "./stories/hongkong/film";
import { FILM_SECONDS as HK_SECONDS } from "./stories/hongkong/kit";
import { HkTh1, HkTh2, HkTh3, HkTh4 } from "./stories/hongkong/thumbs";
import { HkPost1, HkPost2, HkPost3, HkPost4 } from "./stories/hongkong/community";
import { FILM_SECONDS as JP_SECONDS } from "./stories/japan/kit";
import { JpTh1, JpTh2, JpTh3, JpTh4 } from "./stories/japan/thumbs";
import { JpPost1, JpPost2, JpPost3, JpPost4 } from "./stories/japan/community";
import { CnPost1, CnPost2, CnPost3, CnPost4 } from "./stories/china/community";
import { UsPost1, UsPost2, UsPost3, UsPost4 } from "./stories/america/community";
import { RoverCast, RoverTest, RT_FPS, RT_SECONDS } from "./stories/rovertest/film";
import { GeoAtlasTest, GA_FPS, GA_SECONDS } from "./stories/geoatlas/GeoAtlas";
import { MongolFilm, MN_FPS, MN_SECONDS } from "./stories/mongol/film";
import { MongolCast } from "./stories/mongol/preview";
import { TaipingCastA, TaipingCastB, TaipingCastClose } from "./stories/taiping/cast";
import { TpScene1, TpScene2, TpScene3, TpScene4 } from "./stories/taiping/scenes";
import { TaipingFilm, TaipingCheck } from "./stories/taiping/film";
import { FILM_SECONDS as TP_SECONDS } from "./stories/taiping/kit";
import { TpTh1, TpTh2, TpTh3, TpTh4 } from "./stories/taiping/thumbs";
import { TpPost1, TpPost2, TpPost3, TpPost4 } from "./stories/taiping/community";
import { MkCastA, MkCastB, MkCastClose } from "./stories/manchukuo/cast";
import { MkScene1, MkScene2, MkScene3, MkScene4 } from "./stories/manchukuo/scenes";
import { ManchukuoFilm, ManchukuoCheck } from "./stories/manchukuo/film";
import { FILM_SECONDS as MK_SECONDS } from "./stories/manchukuo/kit";
import { MkTh1, MkTh2, MkTh3, MkTh4 } from "./stories/manchukuo/thumbs";
import { MkPost1, MkPost2, MkPost3, MkPost4 } from "./stories/manchukuo/community";
import { CxCastA, CxCastB, CxCastClose } from "./stories/cixi/cast";
import { CixiFilm, CixiCheck } from "./stories/cixi/film";
import { FILM_SECONDS as CX_SECONDS } from "./stories/cixi/kit";
import { CxTh1, CxTh2, CxTh3, CxTh4 } from "./stories/cixi/thumbs";
import { BxTh1, BxTh2, BxTh3, BxTh4 } from "./stories/boxer/thumbs";
import { BxPost1, BxPost2, BxPost3, BxPost4 } from "./stories/boxer/community";
import { CxPost1, CxPost2, CxPost3, CxPost4 } from "./stories/cixi/community";
import { BxCastA, BxCastB, BxCastClose } from "./stories/boxer/cast";
import { BxScene1, BxScene2, BxScene3, BxScene4 } from "./stories/boxer/scenes";
import { BoxerFilm, BoxerCheck } from "./stories/boxer/film";
import { OtCastA, OtCastB, OtCastC, OtCastClose } from "./stories/ottoman/cast";
import { OttomanFilm, OttomanCheck } from "./stories/ottoman/film";
import { FILM_SECONDS as OT_SECONDS } from "./stories/ottoman/kit";
import { OtTh1, OtTh2, OtTh3, OtTh4 } from "./stories/ottoman/thumbs";
import { OtPost1, OtPost2, OtPost3, OtPost4 } from "./stories/ottoman/community";
import { PeCastA, PeCastB, PeCastC, PeCastClose } from "./stories/persia/cast";
import { PersiaFilm, PersiaCheck } from "./stories/persia/film";
import { FILM_SECONDS as PE_SECONDS } from "./stories/persia/kit";
import { PeTh1, PeTh2, PeTh3, PeTh4 } from "./stories/persia/thumbs";
import { PePost1, PePost2, PePost3, PePost4 } from "./stories/persia/community";
import { CubaFilm, CubaCheck, checkTimes as cuCheckTimes } from "./stories/cuba/film";
import { FILM_SECONDS as CU_SECONDS } from "./stories/cuba/kit";
import { BalticFilm, BalticCheck, checkTimes as bfCheckTimes } from "./stories/baltic/film";
import { FILM_SECONDS as BF_SECONDS } from "./stories/baltic/kit";
import { CuCastA, CuCastB, CuFile, CuObjects, CuSetsA, CuSetsB } from "./stories/cuba/look";
import { BfCast, BfCastB, BfCastClose, BfShips, BfSetsA, BfSetsB } from "./stories/baltic/look";
import { FILM_SECONDS as BX_SECONDS } from "./stories/boxer/kit";
import { UsTh1, UsTh2, UsTh3, UsTh4, UsTh5 } from "./stories/america/thumbs";
import { DrainSea, DS_FPS, DS_SECONDS } from "./stories/drainsea/DrainSea";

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
    {/* 03 Israel — the film (render in parts with tools/render-parts.mjs) */}
    <Composition id="IL-Film" component={IsraelFilm} durationInFrames={Math.round(IL_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="IL-Check" component={IsraelCheck} durationInFrames={Math.round(IL_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    {/* 03 Israel — look sheets */}
    <Composition id="IL-CastA" component={IlPrev.IsraelCastA} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="IL-CastB" component={IlPrev.IsraelCastB} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="IL-CastClose" component={IlPrev.IsraelCastClose} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ i: 0 }} />
    {[IlTh1, IlTh2, IlTh3, IlTh4].map((T, i) => (
      <Composition key={`ilth${i}`} id={`IL-Th${i + 1}`} component={T} durationInFrames={30} fps={30} width={1920} height={1080} />
    ))}
    {[IlPost1, IlPost2, IlPost3, IlPost4].map((T, i) => (
      <Composition key={`ilp${i}`} id={`IL-Post${i + 1}`} component={T} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
    <Composition id="IL-Sets" component={IlPrev.IsraelSets} durationInFrames={IlPrev.SET_SHEET.length} fps={30} width={1920} height={1080} />
    {/* 05 America — the film (render in parts with tools/render-parts.mjs) */}
    <Composition id="US-Film" component={AmericaFilm} durationInFrames={Math.round(US_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="US-Check" component={AmericaCheck} durationInFrames={Math.round(US_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    {/* 07 Japan — the film (render in parts with tools/render-parts.mjs) */}
    <Composition id="JP-Film" component={JapanFilm} durationInFrames={Math.round(JP_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="CN-Film" component={ChinaFilm} durationInFrames={Math.round(CN_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="CN-Check" component={ChinaCheck} durationInFrames={Math.round(CN_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="HK-Film" component={HongKongFilm} durationInFrames={Math.round(HK_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="HK-Check" component={HongKongCheck} durationInFrames={Math.round(HK_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    {[HkTh1, HkTh2, HkTh3, HkTh4].map((T, i) => (
      <Composition key={`hkth${i}`} id={`HK-Th${i + 1}`} component={T} durationInFrames={30} fps={30} width={1920} height={1080} />
    ))}
    {[HkPost1, HkPost2, HkPost3, HkPost4].map((T, i) => (
      <Composition key={`hkp${i}`} id={`HK-Post${i + 1}`} component={T} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
    <Composition id="JP-Check" component={JapanCheck} durationInFrames={Math.round(JP_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    {[JpTh1, JpTh2, JpTh3, JpTh4].map((T, i) => (
      <Composition key={`jpth${i}`} id={`JP-Th${i + 1}`} component={T} durationInFrames={30} fps={30} width={1920} height={1080} />
    ))}
    {[JpPost1, JpPost2, JpPost3, JpPost4].map((T, i) => (
      <Composition key={`jpp${i}`} id={`JP-Post${i + 1}`} component={T} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
    {[CnPost1, CnPost2, CnPost3, CnPost4].map((T, i) => (
      <Composition key={`cnp${i}`} id={`CN-Post${i + 1}`} component={T} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
    {[UsTh1, UsTh2, UsTh3, UsTh4, UsTh5].map((T, i) => (
      <Composition key={`usth${i}`} id={`US-Th${i + 1}`} component={T} durationInFrames={30} fps={30} width={1920} height={1080} />
    ))}
    {[UsPost1, UsPost2, UsPost3, UsPost4].map((T, i) => (
      <Composition key={`usp${i}`} id={`US-Post${i + 1}`} component={T} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
    {/* 04 India — the film (render in parts with tools/render-parts.mjs) */}
    <Composition id="IN-Film" component={IndiaFilm} durationInFrames={Math.round(IN_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="IN-Check" component={IndiaCheck} durationInFrames={Math.round(IN_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    {/* 04 India — look sheets */}
    <Composition id="IN-CastA" component={InPrev.IndiaCastA} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="IN-CastB" component={InPrev.IndiaCastB} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="IN-CastC" component={InPrev.IndiaCastC} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="IN-CastClose" component={InPrev.IndiaCastClose} durationInFrames={1} fps={30} width={1920} height={1080} defaultProps={{ i: 0 }} />
    <Composition id="IN-Sets" component={InPrev.IndiaSets} durationInFrames={InPrev.SET_SHEET.length} fps={30} width={1920} height={1080} />
    {[InTh1, InTh2, InTh3, InTh4].map((T, i) => (
      <Composition key={`inth${i}`} id={`IN-Th${i + 1}`} component={T} durationInFrames={30} fps={30} width={1920} height={1080} />
    ))}
    {[InPost1, InPost2, InPost3, InPost4].map((T, i) => (
      <Composition key={`inp${i}`} id={`IN-Post${i + 1}`} component={T} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
    <Composition id="RU-Sheet" component={RuPrev.PrevSheet} durationInFrames={1} fps={30} width={1920} height={2160} />
    {/* Style test 2026-11-27: Rover-type 2.5D (three.js set + 2D puppets), 28 s of the France VO */}
    <Composition id="RT-Test" component={RoverTest} durationInFrames={Math.round(RT_SECONDS * RT_FPS)} fps={RT_FPS} width={1920} height={1080} />
    <Composition id="RT-Cast" component={RoverCast} durationInFrames={1} fps={30} width={1920} height={1080} />
    {/* 06 Mongol Empire — 2.5D film (kit3d sets + puppets) */}
    <Composition id="MN-Film" component={MongolFilm} durationInFrames={Math.round(MN_SECONDS * MN_FPS)} fps={MN_FPS} width={1920} height={1080} />
    {/* Sample 2026-12-07: "drain the sea" effect (satellite + seabed terrain), 00_DrainTheNorthSea */}
    <Composition id="DS-Sample" component={DrainSea} durationInFrames={DS_SECONDS * DS_FPS} fps={DS_FPS} width={1920} height={1080} />
    {/* 10 Taiping — the film (render in parts) + stills check */}
    <Composition id="TP-Film" component={TaipingFilm} durationInFrames={Math.round(TP_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="TP-Check" component={TaipingCheck} durationInFrames={Math.round(TP_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    {[TpTh1, TpTh2, TpTh3, TpTh4].map((T, i) => (
      <Composition key={`tpth${i}`} id={`TP-Th${i + 1}`} component={T} durationInFrames={1} fps={30} width={1920} height={1080} />
    ))}
    {[TpPost1, TpPost2, TpPost3, TpPost4].map((T, i) => (
      <Composition key={`tpp${i}`} id={`TP-Post${i + 1}`} component={T} durationInFrames={1} fps={30} width={1080} height={1080} />
    ))}
    {/* 10 Taiping — Bean-style cast sheets */}
    {/* 16 Baltic Fleet — look sheets */}
    <Composition id="CU-Film" component={CubaFilm} durationInFrames={Math.round(CU_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="CU-Check" component={CubaCheck} defaultProps={{ n: cuCheckTimes().length }} durationInFrames={Math.round(CU_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="BF-Film" component={BalticFilm} durationInFrames={Math.round(BF_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="BF-Check" component={BalticCheck} defaultProps={{ n: bfCheckTimes().length }} durationInFrames={Math.round(BF_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    {[CuPost1, CuPost2, CuPost3, CuPost4].map((C, i) => <Composition key={`cupost${i}`} id={`CU-Post${i + 1}`} component={C} durationInFrames={30} fps={30} width={1080} height={1080} />)}
    {[CuTh1, CuTh2, CuTh3, CuTh4].map((T, i) => <Composition key={`cuth${i}`} id={`CU-Th${i + 1}`} component={T} durationInFrames={1} fps={30} width={1920} height={1080} />)}
    {Object.entries({ "CU-CastA": CuCastA, "CU-CastB": CuCastB, "CU-SetsA": CuSetsA, "CU-SetsB": CuSetsB, "CU-File": CuFile, "CU-Objects": CuObjects }).map(([id, C]) => <Composition key={id} id={id} component={C} durationInFrames={1} fps={30} width={1920} height={1080} />)}
    <Composition id="BF-Cast" component={BfCast} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="BF-CastB" component={BfCastB} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="BF-CastClose" component={BfCastClose} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="BF-Ships" component={BfShips} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="BF-SetsA" component={BfSetsA} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="BF-SetsB" component={BfSetsB} durationInFrames={1} fps={30} width={1920} height={1080} />
    {[BfTh1, BfTh2, BfTh3, BfTh4].map((T, i) => <Composition key={`bfth${i}`} id={`BF-Th${i + 1}`} component={T} durationInFrames={1} fps={30} width={1920} height={1080} />)}
    {[BfPost1, BfPost2, BfPost3, BfPost4].map((T, i) => <Composition key={`bfpost${i}`} id={`BF-Post${i + 1}`} component={T} durationInFrames={1} fps={30} width={1080} height={1080} />)}
    {/* 15 Persia */}
    <Composition id="PE-Film" component={PersiaFilm} durationInFrames={Math.round(PE_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="PE-Check" component={PersiaCheck} durationInFrames={Math.round(PE_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="PE-CastA" component={PeCastA} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="PE-CastB" component={PeCastB} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="PE-CastC" component={PeCastC} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="PE-CastClose" component={PeCastClose} durationInFrames={1} fps={30} width={1920} height={1080} />
    {[PeTh1, PeTh2, PeTh3, PeTh4].map((T, i) => (
      <Composition key={`peth${i}`} id={`PE-Th${i + 1}`} component={T} durationInFrames={1} fps={30} width={1920} height={1080} />
    ))}
    {[PePost1, PePost2, PePost3, PePost4].map((T, i) => (
      <Composition key={`pep${i}`} id={`PE-Post${i + 1}`} component={T} durationInFrames={1} fps={30} width={1080} height={1080} />
    ))}
    {/* 14 Ottoman Empire */}
    <Composition id="OT-Film" component={OttomanFilm} durationInFrames={Math.round(OT_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="OT-Check" component={OttomanCheck} durationInFrames={Math.round(OT_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="OT-CastA" component={OtCastA} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="OT-CastB" component={OtCastB} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="OT-CastC" component={OtCastC} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="OT-CastClose" component={OtCastClose} durationInFrames={1} fps={30} width={1920} height={1080} />
    {[OtTh1, OtTh2, OtTh3, OtTh4].map((T, i) => (
      <Composition key={`otth${i}`} id={`OT-Th${i + 1}`} component={T} durationInFrames={1} fps={30} width={1920} height={1080} />
    ))}
    {[OtPost1, OtPost2, OtPost3, OtPost4].map((T, i) => (
      <Composition key={`otp${i}`} id={`OT-Post${i + 1}`} component={T} durationInFrames={1} fps={30} width={1080} height={1080} />
    ))}
    {/* 13 Boxer Rebellion */}
    <Composition id="BX-Film" component={BoxerFilm} durationInFrames={Math.round(BX_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="BX-Check" component={BoxerCheck} durationInFrames={Math.round(BX_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="BX-CastA" component={BxCastA} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="BX-CastB" component={BxCastB} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="BX-CastClose" component={BxCastClose} durationInFrames={1} fps={30} width={1920} height={1080} />
    {[BxScene1, BxScene2, BxScene3, BxScene4].map((T, i) => (
      <Composition key={`bxsc${i}`} id={`BX-Scene${i + 1}`} component={T} durationInFrames={1} fps={30} width={1920} height={1080} />
    ))}
    {[BxTh1, BxTh2, BxTh3, BxTh4].map((T, i) => (
      <Composition key={`bxth${i}`} id={`BX-Th${i + 1}`} component={T} durationInFrames={1} fps={30} width={1920} height={1080} />
    ))}
    {[BxPost1, BxPost2, BxPost3, BxPost4].map((T, i) => (
      <Composition key={`bxp${i}`} id={`BX-Post${i + 1}`} component={T} durationInFrames={1} fps={30} width={1080} height={1080} />
    ))}
    {/* 12 Cixi */}
    <Composition id="CX-Film" component={CixiFilm} durationInFrames={Math.round(CX_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="CX-Check" component={CixiCheck} durationInFrames={Math.round(CX_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="CX-CastA" component={CxCastA} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="CX-CastB" component={CxCastB} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="CX-CastClose" component={CxCastClose} durationInFrames={1} fps={30} width={1920} height={1080} />
    {[CxTh1, CxTh2, CxTh3, CxTh4].map((T, i) => (
      <Composition key={`cxth${i}`} id={`CX-Th${i + 1}`} component={T} durationInFrames={1} fps={30} width={1920} height={1080} />
    ))}
    {[CxPost1, CxPost2, CxPost3, CxPost4].map((T, i) => (
      <Composition key={`cxp${i}`} id={`CX-Post${i + 1}`} component={T} durationInFrames={1} fps={30} width={1080} height={1080} />
    ))}
    <Composition id="MK-Film" component={ManchukuoFilm} durationInFrames={Math.round(MK_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="MK-Check" component={ManchukuoCheck} durationInFrames={Math.round(MK_SECONDS * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="MK-CastA" component={MkCastA} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="MK-CastB" component={MkCastB} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="MK-CastClose" component={MkCastClose} durationInFrames={1} fps={30} width={1920} height={1080} />
    {[MkScene1, MkScene2, MkScene3, MkScene4].map((T, i) => (
      <Composition key={`mks${i}`} id={`MK-Scene${i + 1}`} component={T} durationInFrames={1} fps={30} width={1920} height={1080} />
    ))}
    {[MkTh1, MkTh2, MkTh3, MkTh4].map((T, i) => (
      <Composition key={`mkth${i}`} id={`MK-Th${i + 1}`} component={T} durationInFrames={1} fps={30} width={1920} height={1080} />
    ))}
    {[MkPost1, MkPost2, MkPost3, MkPost4].map((T, i) => (
      <Composition key={`mkp${i}`} id={`MK-Post${i + 1}`} component={T} durationInFrames={1} fps={30} width={1080} height={1080} />
    ))}
    <Composition id="TP-CastA" component={TaipingCastA} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="TP-CastB" component={TaipingCastB} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="TP-CastClose" component={TaipingCastClose} durationInFrames={1} fps={30} width={1920} height={1080} />
    {[TpScene1, TpScene2, TpScene3, TpScene4].map((T, i) => (
      <Composition key={`tps${i}`} id={`TP-Scene${i + 1}`} component={T} durationInFrames={1} fps={30} width={1920} height={1080} />
    ))}
    <Composition id="MN-Cast" component={MongolCast} durationInFrames={1} fps={30} width={1920} height={1080} />
    <Composition id="GA-Test" component={GeoAtlasTest} durationInFrames={Math.round(GA_SECONDS * GA_FPS)} fps={GA_FPS} width={1920} height={1080} />
  </>
);
