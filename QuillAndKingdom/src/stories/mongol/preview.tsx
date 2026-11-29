// 06 Mongol Empire — cast sheet (puppets, horse, animals) for the stills check.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { PaperDefs, Toon, Act, Look, Baby } from "../../kit3d/toon";
import { Horse, HORSES } from "../../kit3d/horse";
import { Camel, Goat, Ox, Sheep } from "../../kit3d/animals";
import { CAST, clanRider, herder, shaved } from "./cast";

export const MongolCast: React.FC = () => {
  const frame = useCurrentFrame() + 30;
  const row1: [Look, Act, number?][] = [
    [CAST.shah, { mood: "smug", mouth: "smirk", rProp: "coin", rArm: [60, 110] }],
    [CAST.guard, { mood: "angry", mouth: "grit", rProp: "sword", rArm: [150, 20] }],
    [CAST.envoy1, { mood: "neutral", mouth: "flat", rProp: "scroll", rArm: [60, 80] }],
    [shaved(CAST.envoy3), { mood: "sad", mouth: "frown", rArm: [40, 130] }],
    [CAST.shahRags, { mood: "sad", mouth: "frown" }],
    [CAST.hoelun, { mood: "happy", mouth: "smile", lArm: [30, 105], rArm: [30, 105] }],
    [CAST.yesugei, { mood: "neutral", mouth: "flat", rProp: "bow", rArm: [20, 30] }],
    [CAST.temujinKid, { mood: "angry", mouth: "flat", rProp: "mouse", rArm: [50, 100] }, 1.15],
    [herder(3), { mood: "worried", mouth: "grit", rProp: "cup", rArm: [60, 90], talk: 0.7 }],
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: "#cfe3ee" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <PaperDefs />
        {row1.map(([l, a, h], i) => (
          <g key={i} transform={`translate(${110 + i * 212} 520) scale(${1.25 * ((h ?? 1.75) / 1.75)})`}>
            <ellipse cx={0} cy={0} rx={60} ry={12} fill="#000" opacity={0.15} />
            <Toon l={l} a={a} frame={frame} seed={i + 1} />
          </g>
        ))}
        <g transform="translate(230 1010) scale(1.0)">
          <Horse look={HORSES.bay} gait="gallop" phase={1.2} frame={frame} rider={{ l: clanRider(1, 1), a: { mood: "angry", mouth: "shout", rProp: "sword", rArm: [140, 20] } }} />
        </g>
        <g transform="translate(640 1010) scale(1.0)">
          <Horse look={HORSES.white} gait="stand" phase={0} frame={frame} headDown={30} />
        </g>
        <g transform="translate(1010 1010) scale(1.0)">
          <Horse look={HORSES.dun} gait="walk" phase={2} frame={frame} rider={{ l: herder(0), a: { mood: "happy", mouth: "smile" } }} />
        </g>
        <g transform="translate(1300 1010)">
          <Sheep frame={frame} />
        </g>
        <g transform="translate(1450 1010)">
          <Goat frame={frame} />
        </g>
        <g transform="translate(1640 1010)">
          <Camel frame={frame} load="#d9542c" />
        </g>
        <g transform="translate(1830 1010)">
          <Ox frame={frame} />
        </g>
        <g transform="translate(1800 640) scale(1.4)">
          <Baby skin="#e0b088" wrap="#f2c14e" fist frame={frame} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
