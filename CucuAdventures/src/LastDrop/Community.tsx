// YouTube community-post cards for "The Last Drop" — four 1:1 cards (1080×1080), drawn from the film's kit.
// Render as stills at frame 15 with --scale=2 for 2160×2160:  npx remotion still src/lastdrop.ts Last-Drop-Post1 <out.png> --scale=2 --frame=15
import React from "react";
import { AbsoluteFill } from "remotion";
import { Lagoon } from "./kingdom";
import { CycleArrows, Sparkles, Toothbrush } from "./props";
import { Actors, View, ViewCtx, stage } from "./stage";
import { FONT, P } from "./theme";
import { Bathroom, SINK } from "./town";

export const POSTS = [1, 2, 3, 4] as const;
const T = 0.5;
const SQUARE: View = { w: 1080, h: 1080, zoom: 1, dy: 0, safeTop: 0 };

const Head: React.FC<{ readonly text: string; readonly sub?: string; readonly top?: number; readonly color?: string; readonly edge?: string; readonly size?: number }> = ({ text, sub, top = 60, color = "#ffffff", edge = P.waterDeep, size = 104 }) => (
  <AbsoluteFill style={{ alignItems: "center", paddingTop: top, textAlign: "center" }}>
    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: size, lineHeight: 0.98, color, WebkitTextStroke: `7px ${edge}`, paintOrder: "stroke fill", textShadow: `0 8px 0 ${edge}, 0 16px 26px rgba(18,63,115,0.4)`, transform: "rotate(-2deg)", padding: "0 50px" }}>{text}</div>
    {sub && <div style={{ marginTop: 18, padding: "4px 34px 10px", borderRadius: 26, background: P.sun, border: "5px solid #e0a800", fontFamily: FONT, fontWeight: 800, fontSize: 44, color: "#6a3d00" }}>{sub}</div>}
  </AbsoluteFill>
);
const Foot: React.FC = () => (
  <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 34 }}>
    <div style={{ padding: "8px 30px 12px", borderRadius: 24, background: "rgba(255,255,255,0.92)", border: `4px solid ${P.water}`, fontFamily: FONT, fontWeight: 800, fontSize: 36, color: P.waterDeep }}>The Last Drop · Cucu Adventures 💧</div>
  </AbsoluteFill>
);

export const Post: React.FC<{ readonly n: number }> = ({ n }) => (
  <AbsoluteFill style={{ filter: "saturate(1.1)" }}>
    <ViewCtx.Provider value={SQUARE}>
      <PostArt n={n} />
    </ViewCtx.Provider>
    <Foot />
  </AbsoluteFill>
);

const PostArt: React.FC<{ readonly n: number }> = ({ n }) => {
  if (n === 1) {
    // Wally waving hello on the lagoon
    const cast = stage(T, [["WALLY", 960, 900, { s: 2.6, glow: 1, happy: true, expr: "grin", armR: 165, elbowR: 10, armL: 40, lookAt: "cam", auto: false }]]);
    return (
      <>
        <Lagoon t={T} cam={{ x: 960, y: 640, z: 1.05 }} children={<Actors list={cast} t={T} />} front={<Sparkles x={960} y={600} t={T} s={2} n={10} r={300} />} />
        <Head text="Hi! I'm Wally!" sub="a very important water drop" />
      </>
    );
  }
  if (n === 2) {
    // Max and Emma turning off the tap
    const cast = stage(T, [
      ["MAX", SINK.x - 170, 990, { s: 1.0, happy: true, expr: "grin", armR: 75, elbowR: 45, lookAt: "cam", auto: false }],
      ["EMMA", SINK.x + 200, 995, { s: 0.98, face: -1, happy: true, expr: "grin", armL: 20, armR: 150, elbowR: 10, lookAt: "cam", auto: false }],
    ]);
    return (
      <>
        <Bathroom t={T} cam={{ x: SINK.x, y: 690, z: 1.15 }} shine={1} children={<Actors list={cast} t={T} />} />
        <Head text="EVERY DROP COUNTS!" sub="Turn off the tap 💧" size={96} />
      </>
    );
  }
  if (n === 3) {
    // The water cycle loop
    return (
      <>
        <Lagoon t={T} cam={{ x: 960, y: 540, z: 1 }} />
        <AbsoluteFill>
          <svg viewBox="0 0 1080 1080" width="100%" height="100%">
            <circle cx={540} cy={600} r={360} fill="#ffffff" opacity={0.55} />
            <CycleArrows x={540} y={600} s={1.0} t={T} step={4} />
          </svg>
        </AbsoluteFill>
        <Head text="The Water Cycle" sub="round and round it goes!" top={40} size={96} />
      </>
    );
  }
  // 4: Max holding his toothbrush like a sword — the sleepy tap
  const cast = stage(T, [["MAX", SINK.x - 60, 990, { s: 1.08, outfit: "pj", expr: "grin", wide: 0.4, armR: 115, elbowR: 45, holdR: <Toothbrush s={1.4} rot={-50} foam={0.5} />, lookAt: "cam", auto: false }]]);
  return (
    <>
      <Bathroom t={T} cam={{ x: SINK.x + 60, y: 640, z: 1.05 }} night={1} children={<Actors list={cast} t={T} />} />
      <Head text="Will your tap sleep tonight?" sub="Shhh… sleepy tap! 🪥" size={86} />
    </>
  );
};
