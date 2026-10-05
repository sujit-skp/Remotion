import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { Lagoon } from "./kingdom";
import { CastleBath, RaceArena, SINKS, Stadium, STAGE, TUB } from "./places";
import { Key, Sparkles, Toothbrush, WaterDrop } from "./props";
import { Actors, Cam, LANDSCAPE, VERTICAL, ViewCtx, stage } from "./stage";
import { FONT, P } from "./theme";
import { Bathroom, SINK } from "./town";

// Five thumbnails (Thumb1 = the film; one cover per Short) in 16:9 (1920×1080) and 9:16 (1080×1920), drawn from the film's own kit
// (no watermark). 8K stills:  npx remotion still src/lastdrop.ts Last-Drop-Thumb1-H <out.png> --scale=4 --frame=15
export const THUMBS = [1, 2, 3, 4, 5] as const;
const T = 0.5;

// The title: on the left in 16:9 (the characters stand on the right), at the top in 9:16 (the characters below)
const Title: React.FC<{ readonly top: string; readonly sub?: string; readonly tall: boolean; readonly color?: string; readonly edge?: string }> = ({ top, sub, tall, color = "#ffffff", edge = P.waterDeep }) => (
  <AbsoluteFill
    style={
      tall
        ? { alignItems: "center", justifyContent: "flex-start", paddingTop: 210, textAlign: "center" }
        : { alignItems: "flex-start", justifyContent: "center", paddingLeft: 70, width: 1020, textAlign: "left" }
    }
  >
    <div
      style={{
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: tall ? 148 : 156,
        lineHeight: 0.95,
        color,
        WebkitTextStroke: `8px ${edge}`,
        paintOrder: "stroke fill",
        textShadow: `0 10px 0 ${edge}, 0 20px 30px rgba(18,63,115,0.45)`,
        transform: "rotate(-3deg)",
        padding: "0 40px",
      }}
    >
      {top}
    </div>
    {sub && (
      <div
        style={{
          marginTop: 26,
          padding: "6px 40px 12px",
          borderRadius: 28,
          background: P.sun,
          border: "6px solid #e0a800",
          fontFamily: FONT,
          fontWeight: 800,
          fontSize: tall ? 62 : 52,
          whiteSpace: "nowrap",
          color: "#6a3d00",
          boxShadow: "0 8px 0 rgba(160,110,0,0.45)",
        }}
      >
        {sub}
      </div>
    )}
  </AbsoluteFill>
);

export const Thumb: React.FC<{ readonly n: number }> = ({ n }) => (
  <AbsoluteFill style={{ filter: "saturate(1.12) contrast(1.04)" }}>
    <ThumbArt n={n} />
  </AbsoluteFill>
);

const ThumbArt: React.FC<{ readonly n: number }> = ({ n }) => {
  const { width, height } = useVideoConfig();
  const tall = height > width;
  const view = tall ? VERTICAL : LANDSCAPE;
  const cam = (h: Cam, v: Cam) => (tall ? v : h);

  if (n === 1) {
    // Wally floating big and glowing on the lagoon, Max and Emma amazed — the film's cover
    const cast = stage(T, [
      ["EMMA", 1230, 960, { s: 0.95, big: 0.6, wide: 0.8, expr: "grin", lookAt: { at: [1560, 520] }, armL: 40, armR: 60, elbowR: 20, auto: false }],
      ["MAX", 1790, 975, { s: 1.0, face: -1, big: 0.5, wide: 1, expr: "o", lookAt: { at: [1560, 520] }, armL: 30, armR: 35, auto: false }],
      ["WALLY", 1520, 760, { s: 1.9, glow: 1, happy: true, expr: "grin", armR: 160, elbowR: 10, armL: 40, lookAt: "cam", auto: false }],
    ]);
    return (
      <ViewCtx.Provider value={view}>
        <Lagoon t={T} cam={cam({ x: 1190, y: 590, z: 1.25 }, { x: 1530, y: 560, z: 1.5 })} children={<Actors list={cast} t={T} />} front={<Sparkles x={1520} y={480} t={T} s={2.2} n={10} r={260} />} />
        <Title top="THE LAST DROP" sub="Every drop counts! 💧" tall={tall} />
      </ViewCtx.Provider>
    );
  }
  if (n === 2) {
    // The dry tap: Max shocked, Emma with huge eyes, one last drop falling
    const cast = stage(T, [
      ["MAX", SINK.x - 150, 990, { s: 1.05, outfit: "pj", big: 1, wide: 1, expr: "o", slant: 0.6, lookAt: { at: [SINK.spout[0], SINK.spout[1] + 40] }, armR: 70, elbowR: 40, auto: false }],
      ["EMMA", SINK.x + 330, 995, { s: 1.0, face: -1, outfit: "pj", big: 1, wide: 1, expr: "o", lookAt: { at: [SINK.spout[0], SINK.spout[1] + 40] }, armL: 20, armR: 30, auto: false }],
    ]);
    return (
      <ViewCtx.Provider value={view}>
        <Bathroom
          t={T}
          cam={cam({ x: 790, y: 620, z: 1.3 }, { x: SINK.x + 90, y: 640, z: 1.6 })}
          shine={1}
          children={<Actors list={cast} t={T} />}
          front={<WaterDrop x={SINK.spout[0]} y={SINK.spout[1] + 70} s={1.2} r={24} face />}
        />
        <Title top="NO WATER?!" sub="Where did it all go? 😱" tall={tall} />
      </ViewCtx.Provider>
    );
  }
  if (n === 3) {
    // The Bath Monster in his overflowing tub; the kids gasp
    const monster = stage(T, [["MONSTER", TUB.seat[0] + 60, TUB.seat[1], { s: 1.0, seat: 1, expr: "grin", happy: true, armL: 120, armR: 130, elbowL: 20, elbowR: 20, lookAt: "cam", auto: false }]]);
    return (
      <ViewCtx.Provider value={view}>
        <CastleBath t={T} cam={cam({ x: 760, y: 560, z: 1.0 }, { x: 1080, y: 560, z: 1.25 })} overflow={1} bubbles={1} inTub={<Actors list={monster} t={T} />} />
        <Title top="BATH MONSTER!" sub="The tub is overflowing! 🛁" tall={tall} color="#eaffd8" edge="#2f9a3e" />
      </ViewCtx.Provider>
    );
  }
  if (n === 4) {
    // The Toothbrush Race: Max brushing with his giant tap running, Emma pointing "turn it off!"
    const R = SINKS[1];
    const cast = stage(T, [
      ["MAX", R.stand[0], R.stand[1], { s: 1.05, foam: 1, expr: "grin", wide: 0.6, armR: 120, elbowR: 70, holdR: <Toothbrush s={1.3} rot={-60} foam={1} />, lookAt: "cam", auto: false }],
      ["EMMA", R.stand[0] - 420, 995, { s: 1.0, big: 0.4, wide: 1, expr: "o", slant: 0.5, armR: 95, elbowR: 0, lookAt: { at: [R.spout[0], 500] }, auto: false }],
    ]);
    return (
      <ViewCtx.Provider value={view}>
        <RaceArena
          t={T}
          cam={cam({ x: 790, y: 610, z: 1.18 }, { x: 1120, y: 620, z: 1.5 })}
          taps={[0, 1]}
          count={tall ? "GO!" : undefined}
          front={<Actors list={cast} t={T} />}
        />
        <Title top="TOOTHBRUSH RACE!" sub="Turn off the tap! 🪥" tall={tall} />
      </ViewCtx.Provider>
    );
  }
  // 5: the Great Water Challenge — 5 out of 5, the kids cheering, Wally holding the glowing key
  const cast = stage(T, [
    ["MAX", 1100, STAGE.feet, { s: 0.95, happy: true, expr: "grin", armL: 160, armR: 160, elbowL: 10, elbowR: 10, hop: 30, auto: false }],
    ["EMMA", 1360, STAGE.feet + 10, { s: 0.92, face: -1, happy: true, expr: "grin", armL: 150, armR: 165, elbowL: 15, elbowR: 10, hop: 20, auto: false }],
  ]);
  return (
    <ViewCtx.Provider value={view}>
      <Stadium t={T} cam={cam({ x: 908, y: 480, z: 1.15 }, { x: 1230, y: 560, z: 1.35 })} score={5} cheer={1} flash={0.6} cardNode={<Actors list={stage(T, [["WALLY", -20, 120, { s: 1.15, glow: 1, expr: "grin", happy: true, armR: 130, elbowR: 20, holdR: <Key s={0.45} rot={-30} t={T} glow={1} />, auto: false }]])} t={T} />} front={<Actors list={cast} t={T} />} />
      <Title top="5 OUT OF 5?" sub="Shout the answers! 🏆" tall={tall} color="#fff6c2" edge="#d97a00" />
    </ViewCtx.Provider>
  );
};

