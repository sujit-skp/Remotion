import React from "react";
import { Composition } from "remotion";
import { withWatermark } from "../brand/Watermark";
import { PART1_END, S3_FPS, Seat3DFilm } from "./film";
import { PART2_END, PART2_START, Seat3DPart2 } from "./film2";
import { PART3_END, PART3_START, Seat3DPart3W } from "./film3";
import { Seat3DThumbA, Seat3DThumbB } from "./thumbs";

const FilmW = withWatermark(Seat3DFilm);
const Part2W = withWatermark(Seat3DPart2);

export const Seat3DRoot: React.FC = () => (
  <>
    <Composition id="Seat3D-Part1" component={FilmW} durationInFrames={Math.round(PART1_END * S3_FPS)} fps={S3_FPS} width={1920} height={1080} />
    <Composition id="Seat3D-Part2" component={Part2W} durationInFrames={Math.round((PART2_END - PART2_START) * S3_FPS)} fps={S3_FPS} width={1920} height={1080} />
    <Composition id="Seat3D-Part3" component={Seat3DPart3W} durationInFrames={Math.round((PART3_END - PART3_START) * S3_FPS)} fps={S3_FPS} width={1920} height={1080} />
    <Composition id="Seat3D-ThumbA" component={Seat3DThumbA} durationInFrames={1} fps={S3_FPS} width={1920} height={1080} />
    <Composition id="Seat3D-ThumbB" component={Seat3DThumbB} durationInFrames={1} fps={S3_FPS} width={1920} height={1080} />
  </>
);
