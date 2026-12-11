// 12 Cixi — YouTube thumbnails, designed 1920×1080, rendered --scale=2 → 4K PNG.
//   CxTh1 — the user's own art "CIXI / 47 YEARS" (media/images/Thumbnails/thumb-A.jpg), as supplied
//   CxTh2 — the user's own art "FROM CONSORT TO RULER" (thumb-B.jpg), as supplied
//   CxTh3 — POISONED?: Guangxu's island pavilion at night, an arsenic spike over the lake, Cixi watching (Bean style)
//   CxTh4 — NO BATTLE: the two seals stamped on the arrest edict, Cixi holding the seal, the regents toppled
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { Bean } from "../../kit/Bean";
import { P } from "../../branding/art";
import { CxDefs, Defs, Edict, INK, Lake, Pavilion, SealMark, SealStone, SpikeChart, look } from "./draw";

const { fontFamily: MONT } = loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

const Box: React.FC<{ x: number; y: number; size: number; text: string; bg?: string; fg?: string; rot?: number }> = ({ x, y, size, text, bg = "#111", fg = "#fff", rot = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, background: bg, color: fg, fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 1, padding: `${size * 0.16}px ${size * 0.28}px`, transform: `rotate(${rot}deg)`, boxShadow: "0 10px 30px rgba(0,0,0,0.55)", whiteSpace: "nowrap" }}>
    {text}
  </div>
);
const Art: React.FC<{ file: string }> = ({ file }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Img src={staticFile(`stories/12_Cixi/${file}`)} style={{ width: 1920, height: 1080, objectFit: "cover" }} />
  </AbsoluteFill>
);
const Svg: React.FC<{ bg: string; children: React.ReactNode }> = ({ bg, children }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
    <Defs />
    <CxDefs />
    <rect width={1920} height={1080} fill={bg} />
    {children}
    <rect width={1920} height={1080} fill="url(#tpVig)" />
  </svg>
);

export const CxTh1: React.FC = () => <Art file="thumb-A.jpg" />;
export const CxTh2: React.FC = () => <Art file="thumb-B.jpg" />;

export const CxTh3: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#151b3e">
      <rect width={1920} height={1080} fill="url(#cxNight)" />
      <circle cx={1650} cy={170} r={70} fill="#fff6d8" stroke={INK} strokeWidth={5} />
      <Lake y={700} sec={0} h={400} />
      <Pavilion x={1450} y={710} s={1.0} />
      <g transform="translate(1180 330)"><SpikeChart x={0} y={0} w={620} h={360} k={1} /></g>
      <Bean x={420} y={1180} scale={1.7} {...look("cixiOld")} mood="sly" rightArm={70} leftArm={20} />
    </Svg>
    <Box x={760} y={720} size={170} text="POISONED?" bg="#dc3b33" rot={-3} />
  </AbsoluteFill>
);

export const CxTh4: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#6a1e16">
      <rect width={1920} height={1080} fill="url(#cxHall)" />
      <Edict x={1250} y={520} w={900} h={560} lines={7} title="IMPERIAL EDICT · 1861" />
      <SealMark x={950} y={640} s={1.6} text="御賞" />
      <SealMark x={1550} y={640} s={1.6} text="同道堂" />
      <SealStone x={430} y={420} s={1.4} text="同道堂" knob="#c9a24a" />
      <Bean x={380} y={1200} scale={1.6} {...look("cixi")} holdR="none" rightArm={120} mood="smug" />
    </Svg>
    <Box x={820} y={830} size={150} text="NO BATTLE" bg="#111" fg="#f7bd2f" rot={-2} />
  </AbsoluteFill>
);
void P;
