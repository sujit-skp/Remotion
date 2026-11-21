// Story 11 Shorts covers (1080×1920 → --scale=4 → 4320×7680 PNG), drawn from the Shorts' own artwork (no Flow 9:16 images).
// Label in the calm top band under the logo (Story 10 cover pattern); a different word set from each Short's title.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Dealer, Employee, Hanes, Lustig } from "../Scam/lib/cast";
import { Tower } from "./s1";
import { CallFace } from "./s2";
import { Bank } from "./s3";

const HEAVY = "'Arial Black', 'Arial Bold', Impact, sans-serif";
const Label: React.FC<{ y: number; t: string; size: number; color?: string }> = ({ y, t, size, color = "#fff" }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: y, display: "flex", justifyContent: "center" }}>
    <div style={{ background: "#000", padding: `${size * 0.06}px ${size * 0.22}px ${size * 0.1}px`, lineHeight: 1 }}>
      <span style={{ fontFamily: HEAVY, fontSize: size, color, letterSpacing: -1 }}>{t}</span>
    </div>
  </div>
);
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{children}</svg>
);

// 1 — "FOR SALE" (Short 1): the tower at night with the tag, Lustig + a dealer below.
export const Cover1: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #172B4D 0%, #2c4a86 70%, #3a5a9a 100%)" }}>
    <Svg>
      <rect x={-20} y={1640} width={1120} height={300} fill="#4a5f8a" />
      <Tower x={540} y={1640} h={1150} glow={1} />
      <g transform="translate(640 980) rotate(6)">
        <rect x={-180} y={0} width={360} height={120} rx={16} fill="#FFD43B" stroke="#172B4D" strokeWidth={7} />
        <text x={0} y={80} textAnchor="middle" fontFamily={HEAVY} fontSize={50} fill="#172B4D">FOR SALE</text>
      </g>
      <Lustig x={250} y={1840} scale={1.15} facing={1} expression="smug" leftArm={14} rightArm={60} />
      <Dealer x={860} y={1840} scale={1.05} n={0} facing={-1} expression="happy" leftArm={14} rightArm={14} />
    </Svg>
    <Label y={250} t="SOLD" size={170} />
    <Label y={450} t="IN 1925" size={130} color="#FFD43B" />
  </AbsoluteFill>
);
// 2 — "NOT REAL" (Short 2): the call face half turned into a wireframe mask.
export const Cover2: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #172B4D 0%, #24407a 100%)" }}>
    <Svg>
      <rect x={110} y={760} width={860} height={640} rx={36} fill="#2b2f38" stroke="#0b0b0f" strokeWidth={8} />
      <rect x={140} y={790} width={800} height={580} rx={20} fill="#f7d6c4" />
      <clipPath id="c2l"><rect x={140} y={790} width={400} height={580} /></clipPath>
      <clipPath id="c2r"><rect x={540} y={790} width={400} height={580} /></clipPath>
      <g clipPath="url(#c2l)"><CallFace cx={540} cy={1060} s={2.7} hair="#2a1c16" tie="#FF665A" mask={0} /></g>
      <rect x={540} y={790} width={400} height={580} fill="#0e1626" />
      <g clipPath="url(#c2r)"><CallFace cx={540} cy={1060} s={2.7} hair="#2a1c16" tie="#FF665A" mask={1} /></g>
      <path d="M 540 790 L 540 1370" stroke="#00CFE8" strokeWidth={6} />
      <Employee x={540} y={1880} scale={1.0} facing={1} expression="shock" leftArm={14} rightArm={14} />
    </Svg>
    <Label y={250} t="NOT" size={170} />
    <Label y={450} t="REAL" size={170} color="#00CFE8" />
  </AbsoluteFill>
);
// 3 — "BANK CEO" (Short 3): the bank with CLOSED, Hanes in front.
export const Cover3: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #bfe6ff 0%, #e8f4ff 69%, #e9c46a 69%, #e9c46a 100%)" }}>
    <Svg>
      <Bank x={540} y={1330} s={1.2} closed={1} />
      <Hanes x={540} y={1840} scale={1.15} facing={1} expression="worried" leftArm={14} rightArm={14} />
    </Svg>
    <Label y={250} t="BANK CEO" size={150} />
    <Label y={440} t="SCAMMED" size={150} color="#FF665A" />
  </AbsoluteFill>
);

export const COVERS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "SC-ShortThumb1", C: Cover1 },
  { id: "SC-ShortThumb2", C: Cover2 },
  { id: "SC-ShortThumb3", C: Cover3 },
];
