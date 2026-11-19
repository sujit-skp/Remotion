// 02 France — look sheet: the cast of era figures (one design system: headwear + one garment colour).
import React from "react";
import { AbsoluteFill } from "remotion";
import { P } from "../../branding/art";
import { Person, type PersonProps } from "../../kit/People";
import { CardTitle, HAND, Parchment } from "../../kit/ui";

const CAST: { p: Partial<PersonProps>; label: string }[] = [
  { p: { hat: "gaul", coat: "#3f7a4a", hair: "#b0743a", moustache: "#b0743a", mood: "angry" }, label: "Gaul (Vercingetorix)" },
  { p: { hat: "none", dress: true, coat: "#2f5aa8", hair: "#c9893a", mood: "happy" }, label: "Gaulish woman" },
  { p: { hat: "laurel", coat: "#b03a2e", hair: "#3a2a1a", mood: "calm" }, label: "Caesar (toga)" },
  { p: { hat: "roman", coat: "#b03a2e", mood: "angry" }, label: "Roman legionary" },
  { p: { hat: "crown", coat: "#6b3a8a", beard: "#8a5a32", mood: "calm" }, label: "Frankish king" },
  { p: { hat: "helmet", coat: "#a7b0ba", mood: "angry" }, label: "knight" },
  { p: { hat: "none", outfit: "armour", dress: true, hair: "#6b4226", coat: "#a7b0ba", mood: "calm" }, label: "Joan of Arc" },
  { p: { hat: "wig", coat: "#2552c4", hair: "#3a2414", moustache: "#3a2414", mood: "happy" }, label: "Louis XIV" },
  { p: { hat: "crown", dress: true, coat: "#8fb3e0", hair: "#e9e1d0", mood: "calm" }, label: "Marie Antoinette" },
  { p: { hat: "phrygian", coat: "#3a4a6a", mood: "angry" }, label: "sans-culotte" },
  { p: { hat: "bicorne", coat: "#1f3a7a", hair: "#3a2414", mood: "calm" }, label: "Napoleon" },
  { p: { hat: "kepi", coat: "#8c8a5c", moustache: "#3a2a1a", mood: "calm" }, label: "de Gaulle" },
];

export const FranceCast: React.FC = () => (
  <Parchment>
    <CardTitle text="02 FRANCE — THE CAST" y={60} />
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      {CAST.map((c, i) => {
        const col = i % 6;
        const row = Math.floor(i / 6);
        const x = 190 + col * 308;
        const y = 560 + row * 450;
        return (
          <g key={i}>
            <Person x={x} y={y} scale={0.72} {...c.p} />
            <text x={x} y={y + 40} textAnchor="middle" fontFamily={HAND} fontSize={30} fill={P.ink}>
              {c.label}
            </text>
          </g>
        );
      })}
    </svg>
  </Parchment>
);

export const CastFrame: React.FC = () => (
  <AbsoluteFill>
    <FranceCast />
  </AbsoluteFill>
);
