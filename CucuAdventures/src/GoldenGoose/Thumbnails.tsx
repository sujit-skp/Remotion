import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { Sparkle } from "../GaneshRace/shapes";
import { GoldPile, Magnifier, Scales, SCALES_AT, Shop } from "./interiors";
import { GoldenEgg, Hearts } from "./props";
import { Actors, LANDSCAPE, VERTICAL, ViewCtx, stage } from "./stage";
import { GRADE_FILTER } from "./grade";
import { FONT, G } from "./theme";
import { BarnInside, Farm, Hilltop, HILL_TOP, NEST, SKY } from "./world";
import { Chicken } from "./cast";

// Six thumbnails (1–5: one cover per Short; 6: the main film cover, out on the sunny farm) in 16:9 (1920×1080) and 9:16 (1080×1920), drawn from the film's own sets (no watermark).
// 8K stills:  npx remotion still Golden-Goose-Thumb1-H <out.png> --scale=4 --frame=15   (entry src/goose.ts)
export const THUMBS = [1, 2, 3, 4, 5, 6] as const;
const T = 0.2;

const Title: React.FC<{ readonly top: string; readonly sub?: string; readonly tall: boolean; readonly color?: string; readonly at?: "top" | "bottom" }> = ({ top, sub, tall, color = "#fff8e6", at = "top" }) => (
  <AbsoluteFill
    style={
      tall
        ? { alignItems: "center", justifyContent: at === "top" ? "flex-start" : "flex-end", paddingTop: 230, paddingBottom: 260, textAlign: "center" }
        : { alignItems: "flex-start", justifyContent: "center", paddingLeft: 70, width: 1050, textAlign: "left" }
    }
  >
    <div
      style={{
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: tall ? 150 : 158,
        lineHeight: 0.95,
        color,
        WebkitTextStroke: `7px ${G.goldDark}`,
        paintOrder: "stroke fill",
        textShadow: "0 10px 0 #b8741e, 0 18px 30px rgba(90,58,34,0.45)",
        transform: "rotate(-3deg)",
        padding: "0 40px",
      }}
    >
      {top}
    </div>
    {sub && (
      <div style={{ marginTop: 20, padding: "6px 40px 12px", borderRadius: 26, background: G.gold, border: `5px solid ${G.goldDark}`, fontFamily: FONT, fontWeight: 800, fontSize: tall ? 64 : 50, whiteSpace: "nowrap", color: "#6b4316", boxShadow: "0 8px 0 rgba(150,95,20,0.45)" }}>
        {sub}
      </div>
    )}
  </AbsoluteFill>
);

// Every thumbnail gets the film's brighter grade
export const Thumb: React.FC<{ readonly n: number }> = ({ n }) => (
  <AbsoluteFill style={{ filter: GRADE_FILTER }}>
    <ThumbArt n={n} />
  </AbsoluteFill>
);

const ThumbArt: React.FC<{ readonly n: number }> = ({ n }) => {
  const { width, height } = useVideoConfig();
  const tall = height > width;
  const view = tall ? VERTICAL : LANDSCAPE;
  if (n === 1) {
    // Jack, eyes like dinner plates, holding up the glowing golden egg; Goldie proud beside him
    const cast = stage(T, [
      ["JACK", 900, 1000, { s: 1.15, big: 1, wide: 1, expr: "o", lookAt: { at: [1060, 520] }, armR: 150, elbowR: 30, holdR: <g transform="translate(0 30)"><GoldenEgg s={1.6} glow={1} rays={1} t={1} /></g>, auto: false }],
      ["GOLDIE", 1420, 1000, { s: 1.15, face: -1, puff: 1, happy: true, neck: 0.6 }],
    ]);
    return (
      <ViewCtx.Provider value={view}>
        <BarnInside t={T} cam={tall ? { x: 1110, y: 600, z: 1.75 } : { x: 660, y: 560, z: 1.25 }} light={0.8} glow={0.9} front={<Actors list={cast} t={T} />} />
        <Title top="GOLDEN EGG?!" sub="The Goose with the Golden Eggs" tall={tall} />
      </ViewCtx.Provider>
    );
  }
  if (n === 2) {
    // Greedy Jack with gold in his eyes, a heap of eggs, "MORE!"
    const cast = stage(T, [
      ["JACK", 760, 1000, { s: 1.1, big: 0.6, slant: -0.8, expr: "grin", lookAt: [0.6, 0.3], armL: 120, armR: 120, elbowL: 30, elbowR: 30, auto: false }],
      ["GOLDIE", 1380, 1000, { s: 1.05, face: -1, wide: 1, expr: "o", slant: 0.8, flap: 0.6 }],
    ]);
    return (
      <ViewCtx.Provider value={view}>
        <BarnInside
          t={T}
          cam={tall ? { x: 1080, y: 600, z: 1.7 } : { x: 540, y: 560, z: 1.25 }}
          light={0.5}
          glow={1}
          children={
            <g transform={`translate(${NEST.x} ${NEST.y + 30})`}>
              <GoldPile s={1.1} t={1} />
              {[-120, -40, 40, 120, -80, 0, 80].map((x, i) => (
                <g key={i} transform={`translate(${x} ${-150 - (i > 3 ? 70 : 0)})`}>
                  <GoldenEgg s={0.9} glow={0.4} />
                </g>
              ))}
            </g>
          }
          front={
            <>
              <Actors list={cast} t={T} />
              {[0, 1, 2, 3, 4].map((i) => (
                <Sparkle key={i} x={1000 + i * 90} y={560 + (i % 2) * 60} s={1.2} rot={i * 30} />
              ))}
            </>
          }
        />
        <Title top="MORE, MORE, MORE!" sub="Greedy Jack… what will he do?" tall={tall} color="#ffe7a0" />
      </ViewCtx.Provider>
    );
  }
  if (n === 4) {
    // The goldsmith peering at the egg through his big magnifier; Jack holding his breath
    const cast = stage(T, [
      ["GOLDSMITH", 1520, 960, { s: 1.0, face: -1, wide: 0.8, brow: 1, expr: "o", lookAt: [-1, 0.2], armR: 95, elbowR: 30, holdR: <Magnifier s={1.1} rot={-20} inside={<g transform="translate(0 -110) scale(1.5)"><GoldenEgg glow={0.6} /></g>} />, auto: false }],
      ["JACK", 960, 1000, { s: 1.0, big: 0.7, wide: 1, expr: "o", lookAt: { at: [1400, 640] }, auto: false }],
    ]);
    return (
      <ViewCtx.Provider value={view}>
        <Shop
          t={T}
          cam={tall ? { x: 1250, y: 600, z: 1.55 } : { x: 860, y: 560, z: 1.2 }}
          behind={<Actors list={cast.filter((a) => a.name === "GOLDSMITH")} t={T} />}
          onCounter={
            <g transform={`translate(${SCALES_AT[0] + 80} ${SCALES_AT[1]})`}>
              <Scales tip={0.3} left={<GoldenEgg s={0.6} glow={0.6} />} />
            </g>
          }
          children={
            <>
              <Actors list={cast.filter((a) => a.name === "JACK")} t={T} />
              {[0, 1, 2].map((i) => (
                <Sparkle key={i} x={1380 + i * 70} y={520 + (i % 2) * 50} s={1.1} rot={i * 40} />
              ))}
            </>
          }
        />
        <Title top="ARE YOU SURE?!" sub="Pure gold… or not? 😂" tall={tall} />
      </ViewCtx.Provider>
    );
  }
  if (n === 6) {
    // Out on the sunny farm: Jack crouched close-up, cupping the shining egg in both hands; Goldie honking proudly; hens behind
    const cast = stage(T, [
      ["JACK", 2260, 1060, { s: 1.25, crouch: 0.55, big: 1, wide: 1, expr: "o", lookAt: { at: [2240, 560] }, armL: -12, elbowL: -62, armR: -12, elbowR: -62, holdBoth: <g transform="translate(0 20)"><GoldenEgg s={1.5} glow={1} rays={0} t={1} /></g>, auto: false }],
      ["GOLDIE", 2565, 1070, { s: 1.2, face: -1, puff: 1, neck: 0.7, mouth: 0.9, flap: 0.5, wide: 1 }],
    ]);
    const hens: [number, number, string, number][] = [
      [1880, 990, "#c8743a", 1],
      [1990, 1030, "#b5612e", -1],
    ];
    return (
      <ViewCtx.Provider value={view}>
        <Farm
          t={T}
          sky={SKY.noon}
          cam={tall ? { x: 2430, y: 690, z: 1.55 } : { x: 2067, y: 690, z: 1.35 }}
          children={
            <>
              {!tall && hens.map(([x, y, c, f], i) => (
                <g key={i} transform={`translate(${x} ${y}) scale(${f * 0.95} 0.95)`}>
                  <Chicken t={T} body={c} seed={i} peck={i === 1 ? 0.6 : 0} />
                </g>
              ))}
              <Actors list={cast} t={T} />
              {[0, 1, 2, 3, 4].map((i) => (
                <Sparkle key={i} x={2380 + i * 40} y={600 - (i % 2) * 40} s={1} rot={i * 30} />
              ))}
            </>
          }
        />
        <Title top="A GOLDEN EGG?!" sub="The Goose with the Golden Eggs" tall={tall} />
      </ViewCtx.Provider>
    );
  }
  if (n === 5) {
    // Five golden eggs in a row with big counting numbers; Jack counting, Goldie proud
    const cast = stage(T, [
      ["JACK", 1540, 1040, { s: 1.0, face: -1, happy: true, lookAt: { at: [1200, 980] }, armR: 70, elbowR: 10, auto: false }],
      ["GOLDIE", 1700, 1050, { s: 0.95, face: -1, puff: 0.8, happy: true, neck: 0.5 }],
    ]);
    const nums = ["#ff6b6b", "#ff9f43", "#ffd23f", "#5fb3e8", "#9b7bd8"];
    return (
      <ViewCtx.Provider value={view}>
        <BarnInside
          t={T}
          cam={tall ? { x: 1360, y: 680, z: 1.5 } : { x: 920, y: 690, z: 1.25 }}
          light={0.85}
          glow={0.4}
          front={
            <>
              <rect x={950} y={1062} width={500} height={22} rx={8} fill="#c08a55" />
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={i}>
                  <g transform={`translate(${1000 + i * 100} 1066)`}>
                    <GoldenEgg s={1.05} glow={0.7} />
                  </g>
                  <text x={1000 + i * 100} y={940 - (i % 2) * 26} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={96} fill={nums[i]} stroke="#ffffff" strokeWidth={8} paintOrder="stroke">
                    {i + 1}
                  </text>
                </g>
              ))}
              <Actors list={cast} t={T} />
            </>
          }
        />
        <Title top="COUNT THE EGGS!" sub="1… 2… 3… 4… 5! 🥚" tall={tall} />
      </ViewCtx.Provider>
    );
  }
  // 3: Jack and Goldie on the hill at sunset — the greatest treasure
  const cast = stage(T, [
    ["JACK", HILL_TOP[0] - 130, HILL_TOP[1] + 40, { s: 1.0, seat: 1, happy: true, lookAt: "GOLDIE", armR: 70, elbowR: 30, auto: false }],
    ["GOLDIE", HILL_TOP[0] + 150, HILL_TOP[1] + 40, { s: 1.05, sit: 1, face: -1, happy: true }],
  ]);
  return (
    <ViewCtx.Provider value={view}>
      <Hilltop
        t={T}
        cam={tall ? { x: 970, y: 640, z: 1.7 } : { x: 570, y: 600, z: 1.3 }}
        sky={SKY.sunset}
        children={
          <>
            <Actors list={cast} t={T} />
            <Hearts x={HILL_TOP[0] + 20} y={HILL_TOP[1] - 380} t={0.5} on={1} />
            <g transform={`translate(${HILL_TOP[0] + 10} ${HILL_TOP[1] + 60})`}>
              <GoldenEgg s={0.9} glow={0.8} rays={0.6} t={1} />
            </g>
          </>
        }
      />
      <Title top="The Greatest Treasure" sub="A story about being thankful 💛" tall={tall} />
    </ViewCtx.Provider>
  );
};
