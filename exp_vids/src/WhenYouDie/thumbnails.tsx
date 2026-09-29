// YouTube thumbnails for "When You Die" — 1920×1080 stills (export as 1280×720 JPG for upload)
import React from "react";
import { Gradient } from "../ExtremeWealth/lib/backgrounds";
import { Brain } from "../ExtremeWealth/lib/Brain";
import { Cam, Sparkle, Stage, Title } from "../ExtremeWealth/lib/draw";
import { GOLD, H, RED, W, WHITE } from "../ExtremeWealth/lib/theme";
import { HeartMonitor, HospitalBed, HospitalRoom, Patient } from "./lib/hospital";
import { HospitalExterior, TennisShoe } from "./lib/props";
import { BeingOfLight, Glow, LightRealm, Soul, StarSky, Tunnel } from "./lib/spirit";

const NOW = 1.3;
const Vignette: React.FC<{ readonly id: string; readonly strength?: number }> = ({ id, strength = 0.55 }) => (
  <>
    <defs>
      <radialGradient id={id} cx="50%" cy="50%" r="75%">
        <stop offset="55%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={strength} />
      </radialGradient>
    </defs>
    <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={`url(#${id})`} stroke="none" />
  </>
);

// 1 — "WHEN YOU DIE..." : your soul rising out of your body in the ER
export const Thumb1: React.FC = () => (
  <Stage>
    <Cam zoom={1.2} fx={900} fy={640}>
      <HospitalRoom now={NOW} alarm={1} />
      <rect x={-80} y={-80} width={W + 160} height={H + 160} fill="#0c1030" stroke="none" opacity={0.45} />
      <HeartMonitor x={380} s={1.0} now={NOW} flatAt={0} />
      <HospitalBed x={860} s={1.4}>
        <Patient />
      </HospitalBed>
    </Cam>
    <Soul id="t1-soul" x={1560} y={900} scale={2.3} expression="shock" leftArm={150} rightArm={150} glow={1.4} blinkOffset={20} />
    {[0, 1, 2, 3, 4].map((i) => (
      <Sparkle key={i} x={1560 + Math.cos(i * 1.3) * 330} y={400 + Math.sin(i * 1.3) * 280} size={34} now={i * 0.7} color={GOLD} />
    ))}
    <Vignette id="t1-vig" />
    <Title x={600} y={170} text={"WHEN YOU"} size={210} color={WHITE} rotate={-4} />
    <Title x={640} y={390} text={"DIE..."} size={250} color={GOLD} rotate={-4} />
  </Stage>
);

// 2 — "EVERYONE SEES THIS" : flying down the tunnel toward the light
export const Thumb2: React.FC = () => (
  <Stage>
    <Tunnel now={NOW} speed={1} light={1} cx={1300} cy={430} />
    <Soul id="t2-soul" x={640} y={1180} scale={2.4} expression="shock" leftArm={165} rightArm={165} glow={0.9} blinkOffset={20} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${280 - i * 30} ${420 + i * 150} L ${40 - i * 40} ${420 + i * 150}`} stroke={WHITE} strokeWidth={10} opacity={0.6} />
    ))}
    <Vignette id="t2-vig" strength={0.4} />
    <Title x={1330} y={840} text={"EVERYONE"} size={200} color={WHITE} rotate={-3} />
    <Title x={1330} y={1000} text={"SEES THIS"} size={170} color={GOLD} rotate={-3} />
  </Stage>
);

// 3 — "THIS SHOE BROKE SCIENCE" : Maria's floating soul spots the shoe on the ledge
export const Thumb3: React.FC = () => (
  <Stage>
    <Cam zoom={1.9} fx={1320} fy={300}>
      <HospitalExterior now={NOW} />
    </Cam>
    <Glow id="t3-shoe" x={1360} y={420} r={360} color="#fff1a8" />
    <circle cx={1360} cy={430} r={250} stroke={GOLD} strokeWidth={16} strokeDasharray="44 26" fill="none" />
    <TennisShoe x={1360} y={500} s={1.7} rotate={-6} />
    <Soul id="t3-maria" x={430} y={1250} scale={2.5} cap={false} hair="long" hairColor="#6d4c2f" expression="shock" rightArm={105} leftArm={40} blinkOffset={20} />
    <path d="M 760 560 Q 980 400 1140 440" stroke={RED} strokeWidth={16} />
    <path d="M 1100 400 L 1150 442 L 1090 480" stroke={RED} strokeWidth={16} />
    <Vignette id="t3-vig" strength={0.45} />
    <Title x={1360} y={130} text={"THIS SHOE"} size={170} color={WHITE} rotate={-3} />
    <Title x={1330} y={890} text={"BROKE SCIENCE"} size={150} color={GOLD} rotate={-3} />
  </Stage>
);

// 4 — "BRAIN OR SOUL?" : the big debate, split screen
export const Thumb4: React.FC = () => (
  <Stage>
    <defs>
      <clipPath id="t4-left">
        <path d="M -80 -80 L 1010 -80 L 910 1160 L -80 1160 Z" />
      </clipPath>
      <clipPath id="t4-right">
        <path d="M 1010 -80 L 2000 -80 L 2000 1160 L 910 1160 Z" />
      </clipPath>
    </defs>
    <g clipPath="url(#t4-left)">
      <Gradient id="t4-lbg" top="#2b1d5c" bottom="#120c2e" />
      <StarSky now={NOW} id="t4-sky" top="#2b1d5c" bottom="#120c2e" />
      <Glow id="t4-brain" x={480} y={620} r={420} color="#ff8fd0" opacity={0.45} />
      <Brain x={480} y={1060} scale={3.1} mood="shock" cracks={0.3} leftArm={150} rightArm={150} />
    </g>
    <g clipPath="url(#t4-right)">
      <LightRealm now={NOW} cy={420} clouds={false} />
      <BeingOfLight id="t4-being" x={1500} y={1150} s={2.3} now={NOW} arm={70} />
    </g>
    <path d="M 1010 -80 L 910 1160" stroke={WHITE} strokeWidth={22} />
    <path d="M 1010 -80 L 910 1160" strokeWidth={8} />
    <Title x={500} y={170} text={"BRAIN"} size={200} color="#ff8fd0" rotate={-4} />
    <Title x={1460} y={170} text={"SOUL?"} size={200} color={GOLD} rotate={3} />
    <circle cx={960} cy={560} r={120} fill={RED} strokeWidth={10} />
    <Title x={960} y={568} text="OR" size={110} color={WHITE} />
  </Stage>
);

// Registered as 30-frame compositions and captured at frame 20: frame 0 falls on a blink
export const THUMB_FRAME = 20;
