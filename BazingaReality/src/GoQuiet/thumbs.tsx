// Story 05 thumbnails (1920×1080 → rendered --scale=4 --frame=15 to 8K PNG; wrapped in branded() in Root).
// The four designs from the user's spec. Logo top-left (branded), no 4K badge; nothing important bottom-right.
import React from "react";
import { AbsoluteFill } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Brain, Ethan, PAL, YoungEthan } from "./lib/cast";
import { Stage04 } from "./lib/places";
import { BrickWall, IconSwitch, Padlock, RED } from "./lib/props";

const Big: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly fill?: string; readonly anchor?: "start" | "middle" | "end" }> = ({ x, y, t, size, fill = "#fff", anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={TITLE_FONT} fontSize={size} fill={fill} stroke={PAL.ink} strokeWidth={size * 0.16} strokeLinejoin="round" paintOrder="stroke">
    {t}
  </text>
);
const S = { stroke: PAL.ink, strokeWidth: 3, strokeLinejoin: "round" as const };

// 1 — NOT COLD. FLOODED.: Ethan chest-up, flat face, padlock by his mouth; an X-ray window in his chest with a red ECG + 138 BPM.
export const ThumbFlooded: React.FC = () => (
  <AbsoluteFill style={{ background: "#1E2436" }}>
    <Stage04>
      <circle cx={560} cy={620} r={520} fill="#2c3e57" stroke="none" />
      <g transform="translate(560 1374) scale(3)">
        <Ethan x={0} y={0} scale={1} expression="neutral" />
      </g>
      {/* X-ray window */}
      <g transform="translate(560 745)">
        <rect x={-200} y={-120} width={400} height={240} rx={26} fill="#0f1a2b" {...S} strokeWidth={5} />
        <polyline points="-180,30 -110,30 -80,-70 -50,90 -20,30 30,30 60,-80 90,90 120,30 180,30" fill="none" stroke={RED} strokeWidth={10} strokeLinejoin="round" />
        <text x={0} y={-60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill="#ffd6d6" stroke="none">
          138 BPM
        </text>
      </g>
      <Padlock x={830} y={420} s={1.8} />
      <Big x={1420} y={430} t="NOT COLD." size={170} />
      <Big x={1420} y={640} t="FLOODED." size={190} fill={PAL.mustard} />
    </Stage04>
  </AbsoluteFill>
);

// 2 — BRAIN UNPLUGS SPEECH: Ethan with an empty "…" bubble; the Brain next to a giant VOICE breaker flipped OFF.
export const ThumbUnplugs: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(135deg, #e07a5f 0%, #8d4b5c 100%)" }}>
    <Stage04>
      <g transform="translate(470 1500) scale(2.4)">
        <Ethan x={0} y={0} scale={1} expression="worried" />
      </g>
      <g transform="translate(720 310)">
        <rect x={-150} y={-90} width={300} height={180} rx={60} fill={PAL.paper} {...S} strokeWidth={5} />
        <path d="M -60 86 L -110 330 L -10 86 Z" fill={PAL.paper} {...S} strokeWidth={5} />
        <path d="M -56 84 L -14 84" stroke={PAL.paper} strokeWidth={10} />
        <text x={0} y={30} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={110} fill={PAL.ink} stroke="none">
          …
        </text>
      </g>
      <g transform="translate(1260 680)">
        <rect x={-150} y={-230} width={300} height={430} rx={26} fill="#8d99ae" {...S} strokeWidth={5} />
        <g transform="scale(4)">
          <IconSwitch on={false} />
        </g>
        <text x={0} y={-160} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill={PAL.paper} stroke="none">
          VOICE
        </text>
        <text x={0} y={170} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill={RED} stroke="none">
          OFF
        </text>
      </g>
      <Brain x={1660} y={960} scale={1.25} mood="shock" leftArm={150} rightArm={30} />
      <Big x={1340} y={150} t="BRAIN UNPLUGS" size={120} />
      <Big x={1340} y={290} t="SPEECH" size={130} fill={PAL.mustard} />
    </Stage04>
  </AbsoluteFill>
);

// 3 — THE OTHER SIDE: Ethan staring at a giant tilted phone ("Hey, can we talk?" · Seen 3:14 PM · deleted dots); blue shutdown wave.
export const ThumbOtherSide: React.FC = () => (
  <AbsoluteFill style={{ background: "#a8dadc" }}>
    <Stage04>
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={470} cy={640} r={260 + i * 110} fill="none" stroke={PAL.blue} strokeWidth={22} opacity={0.5 - i * 0.13} />
      ))}
      <g transform="translate(470 1450) scale(2.3)">
        <Ethan x={0} y={0} scale={1} expression="sad" />
      </g>
      <g transform="translate(1320 560) rotate(8)">
        <rect x={-300} y={-470} width={600} height={940} rx={70} fill={PAL.navy} {...S} strokeWidth={6} />
        <rect x={-260} y={-420} width={520} height={840} rx={36} fill={PAL.paper} {...S} />
        <rect x={-220} y={-300} width={400} height={110} rx={40} fill="#e8e4da" {...S} />
        <text x={-20} y={-230} textAnchor="middle" fontFamily={HAND_FONT} fontSize={50} fill={PAL.ink} stroke="none">
          Hey, can we talk?
        </text>
        <text x={-210} y={-130} fontFamily={HAND_FONT} fontSize={44} fill={PAL.navy} stroke="none">
          Seen 3:14 PM
        </text>
        <rect x={-220} y={240} width={440} height={100} rx={36} fill="#fff" {...S} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={-160 + i * 56} cy={290} r={16} fill={RED} opacity={1 - i * 0.35} stroke="none" />
        ))}
      </g>
      <Big x={560} y={210} t="THE OTHER" size={130} />
      <Big x={560} y={360} t="SIDE" size={150} fill={PAL.mustard} />
    </Stage04>
  </AbsoluteFill>
);

// 4 — IT'S OLD ARMOR: adult Ethan inside a see-through brick wall; a glowing Young Ethan hugging his knees inside his silhouette.
export const ThumbArmor: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(180deg, #f6d38b 0%, #f4a261 100%)" }}>
    <Stage04>
      <g transform="translate(700 1080) scale(2.2)">
        <Ethan x={0} y={0} scale={1} expression="neutral" crossedArms opacity={0.92} />
      </g>
      <circle cx={700} cy={640} r={150} fill="#fff6c8" opacity={0.7} stroke="none" />
      <g transform="translate(700 760) scale(1.1)">
        <YoungEthan x={0} y={0} scale={0.9} expression="sad" />
      </g>
      <g transform="translate(700 1080) scale(2.2) translate(-700 -1080)">
        <BrickWall x0={700 - 190} x1={700 + 190} y0={1080 - 210} y1={1080} build={1} layers={1} />
      </g>
      <Big x={1510} y={460} t="IT'S OLD" size={170} />
      <Big x={1510} y={680} t="ARMOR" size={200} fill={PAL.mustard} />
    </Stage04>
  </AbsoluteFill>
);

export const THUMBS = [
  { id: "GQ-Thumb1", C: ThumbFlooded, file: "Thumb1-NotColdFlooded-8K.png" },
  { id: "GQ-Thumb2", C: ThumbUnplugs, file: "Thumb2-SpeechOffline-8K.png" },
  { id: "GQ-Thumb3", C: ThumbOtherSide, file: "Thumb3-SeenOtherSide-8K.png" },
  { id: "GQ-Thumb4", C: ThumbArmor, file: "Thumb4-ArmorNotAnger-8K.png" },
] as const;
