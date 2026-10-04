import React from "react";
import { AbsoluteFill } from "remotion";
import { Heart, Sparkle } from "../../GaneshRace/shapes";
import { Blanket, Confetti, Loaf, ThumbsUp } from "../props";
import { Actors, Cam, camAt, drift, stage, useView } from "../stage";
import { FONT, OUT, easeOut, pop, ramp } from "../theme";
import { L, W } from "../timing";
import { SKY, skyMix } from "../world";
import { Farm, GOLD_FIELD, SceneProps, ink } from "./sets";

// 11. The Lesson — a sunset picnic, the lesson card, the end card
const LESSON = L(126, "NARRATOR");
const SMALL = W(126, "small");
const BIG = W(126, "big");
const GROW = W(126, "grow");
const END = L(127, "NARRATOR");
const THUMBS = W(127, "thumbs");
const COMMENTS = W(127, "comments");
const BYE = W(127, "See");

const Y = 990;
const CAM: [number, Cam][] = [
  [LESSON.start - 1, { x: 2640, y: 640, z: 1.0 }],
  [GROW, { x: 2640, y: 700, z: 1.15 }],
  [END.start, { x: 2640, y: 720, z: 1.2 }],
  [END.end + 2, { x: 2640, y: 740, z: 1.3 }],
];

export const S11Lesson: React.FC<SceneProps> = ({ t }) => {
  const view = useView();
  const cam = drift(camAt(t, CAM), t);
  const sky = skyMix(SKY.sunset, SKY.day, 0.15);
  const end = easeOut(ramp(t, END.start - 0.2, END.start + 0.6));
  const sway = (ph: number) => Math.sin(t * 2.4 + ph) * 6;
  const cheer = (ph: number) => (t > W(126, "together") ? Math.abs(Math.sin((t - W(126, "together")) * 5 + ph)) * (t > END.start ? 40 : 22) : 0);
  const waving = t > BYE - 0.2;
  const cast = stage(t, [
    ["MILO", 2330, Y + 10, { face: 1, tilt: sway(0), happy: true, hop: cheer(0), armR: waving ? 150 + Math.sin(t * 12) * 20 : undefined, lookAt: "cam" }],
    ["BENNY", 2500, Y, { face: 1, tilt: sway(1), happy: true, hop: cheer(1), armR: waving ? 150 + Math.sin(t * 12 + 1) * 20 : undefined, lookAt: "cam" }],
    ["PIP", 2600, Y + 30, { face: 1, tilt: sway(2), happy: true, hop: cheer(2), armR: waving ? 150 + Math.sin(t * 12 + 2) * 20 : undefined, lookAt: "cam" }],
    ["RUBY", 2690, Y + 6, { face: 1, tilt: sway(3), happy: true, hop: cheer(3), armR: waving ? 150 + Math.sin(t * 12 + 3) * 20 : undefined, lookAt: "cam" }],
    ["POPPY", 2790, Y + 30, { face: -1, tilt: sway(4), happy: true, hop: cheer(4), armR: waving ? 150 + Math.sin(t * 12 + 4) * 20 : undefined, lookAt: "cam" }],
    ["DAISY", 2900, Y + 2, { face: -1, tilt: sway(5), happy: true, hop: cheer(5), armR: waving ? 150 + Math.sin(t * 12 + 5) * 20 : undefined, lookAt: "cam" }],
    ["OWL", 3010, Y - 6, { face: -1, s: 0.85, happy: true, lookAt: "cam" }],
  ]);

  return (
    <>
      <Farm t={t} cam={cam} sky={sky} field={GOLD_FIELD} sunX={1300}>
        <g transform={`translate(2660 ${Y + 30})`}>
          <Blanket w={820} />
        </g>
        <g transform={`translate(2660 ${Y + 20}) scale(0.4)`}>
          <Loaf t={t} glow={0.6} steam={0.6} />
        </g>
        <Actors list={cast} t={t} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const u = ((t - LESSON.start) * 0.35 + i / 6) % 1;
          return <Heart key={i} x={2350 + i * 120 + Math.sin(u * 8 + i) * 18} y={Y - 300 - u * 220} s={0.9} opacity={Math.sin(u * Math.PI) * 0.9} />;
        })}
      </Farm>
      {/* The lesson */}
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 50 + view.safeTop, opacity: 1 - end }}>
        <div
          style={{
            transform: `scale(${pop(t, W(126, "seed") - 0.1, 0.5)})`,
            padding: "14px 64px 22px",
            borderRadius: 54,
            background: "linear-gradient(#fff9e8, #ffe9b8)",
            border: `8px solid ${OUT}`,
            boxShadow: "0 12px 0 rgba(59,36,23,0.35)",
            textAlign: "center",
            maxWidth: 1500,
          }}
        >
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 44, color: "#e8590c" }}>❤ Remember ❤</div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 62, lineHeight: 1.15, color: OUT }}>
            <span style={{ opacity: ramp(t, W(126, "seed") - 0.1, SMALL) }}>A seed may be small, </span>
            <span style={{ opacity: ramp(t, W(126, "job") - 0.1, BIG) }}>a job may seem big…</span>
          </div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 70, lineHeight: 1.15, color: "#2e9e4f", transform: `scale(${pop(t, W(126, "friends") - 0.1, 0.4)})` }}>
            but together, wonderful things grow!
          </div>
        </div>
      </AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <Confetti t={t} at={END.start} n={80} />
      </svg>
      {/* End card */}
      {end > 0.01 && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 70 }}>
          <div style={{ transform: `scale(${pop(t, END.start, 0.5)}) rotate(${Math.sin(t * 2) * 2}deg)`, fontFamily: FONT, fontWeight: 800, fontSize: 170, color: "#ff4b3e", ...ink(20), textShadow: "0 12px 0 #7a1f12" }}>
            The End
          </div>
          <div style={{ display: "flex", gap: 60, marginTop: 20, alignItems: "center" }}>
            <svg width={300} height={260} viewBox="-150 -130 300 260" style={{ overflow: "visible" }}>
              <g transform={`rotate(${Math.sin(t * 5) * 6})`}>
                <ThumbsUp s={pop(t, THUMBS - 0.1, 0.5)} />
              </g>
              {[0, 1, 2].map((i) => (
                <Sparkle key={i} x={-100 + i * 100} y={-110 + (i % 2) * 20} s={pop(t, THUMBS + 0.2 + i * 0.1, 0.4) * (0.6 + Math.sin(t * 6 + i) * 0.2)} rot={t * 90} />
              ))}
            </svg>
            <div
              style={{
                transform: `scale(${pop(t, COMMENTS - 0.1, 0.45)})`,
                padding: "18px 40px 24px",
                borderRadius: 40,
                background: "#ffffff",
                border: `8px solid ${OUT}`,
                fontFamily: FONT,
                fontWeight: 800,
                fontSize: 58,
                color: OUT,
                boxShadow: "0 10px 0 rgba(59,36,23,0.35)",
                lineHeight: 1.1,
              }}
            >
              How do <span style={{ color: "#e8304f" }}>YOU</span> help
              <br />
              at home? 💬
            </div>
          </div>
        </AbsoluteFill>
      )}
    </>
  );
};
