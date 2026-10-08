// YouTube community-post carousel for "When You Die" — four 1:1 cards (1080x1080), same frame as TrickBrain/community.tsx.
// Render as stills at frame 15 with --scale=2 for 2160x2160.
import React from "react";
import { Brain } from "../ExtremeWealth/lib/Brain";
import { Sparkle, Title } from "../ExtremeWealth/lib/draw";
import { Figure } from "../ExtremeWealth/lib/Figure";
import { BLUE, GOLD, RED, WHITE } from "../ExtremeWealth/lib/theme";
import { Card, Footer, Vignette } from "../TrickBrain/community";
import { HeartMonitor, HospitalBed, HospitalRoom, Patient } from "./lib/hospital";
import { HospitalExterior, TennisShoe } from "./lib/props";
import { Glow, LightRealm, Soul, StarSky } from "./lib/spirit";

const NOW = 1.3;

// 1 — the hook: what happens when you die?
export const Post1: React.FC = () => (
  <Card>
    <g transform="translate(-420 0)">
      <HospitalRoom now={NOW} alarm={1} />
      <rect x={0} y={0} width={1920} height={1080} fill="#0c1030" stroke="none" opacity={0.3} />
      <HeartMonitor x={620} y={950} s={0.8} now={NOW} flatAt={-10} bpm="0" />
      <HospitalBed x={1010} y={950} s={1.1}>
        <Patient />
      </HospitalBed>
      <Soul id="wp1-soul" x={1190} y={720} scale={1.0} expression="shock" leftArm={120} rightArm={120} glow={1.3} blinkOffset={20} />
    </g>
    <Vignette id="wp1v" />
    <Title x={540} y={110} text="WHAT HAPPENS" size={112} color={WHITE} rotate={-3} />
    <Title x={560} y={250} text="WHEN YOU DIE?" size={118} color={GOLD} rotate={-3} />
    <Footer n={1} accent="#0b7285" text="Millions describe the same journey." />
  </Card>
);

// 2 — the brain surges after the heart stops
export const Post2: React.FC = () => (
  <Card>
    <StarSky now={NOW} id="wp2-sky" top="#2b1d6e" bottom="#0f2a6b" />
    <HeartMonitor x={270} y={880} s={0.75} now={NOW} flatAt={-10} bpm="0" />
    <Glow id="wp2-glow" x={760} y={600} r={330} color="#7ff3ff" opacity={0.75} />
    <Brain x={760} y={870} scale={1.45} mood="shock" leftArm={155} rightArm={155} lookX={-0.6} />
    {[0, 1, 2, 3, 4].map((i) => (
      <Sparkle key={i} x={760 + Math.cos(i * 1.25) * 270} y={560 + Math.sin(i * 1.25) * 220} size={30} now={i * 0.6} color={i % 2 ? GOLD : WHITE} />
    ))}
    <Vignette id="wp2v" />
    <Title x={540} y={115} text="STILL" size={140} color={WHITE} rotate={-3} />
    <Title x={560} y={265} text="AWAKE?" size={150} color={GOLD} rotate={-3} />
    <Footer n={2} accent="#5b21b6" text="The brain can surge after the heart stops." />
  </Card>
);

// 3 — Maria's shoe on the ledge
export const Post3: React.FC = () => (
  <Card>
    <g transform="translate(-780 -60)">
      <g transform="translate(1320 300) scale(1.9) translate(-1320 -300)">
        <HospitalExterior now={NOW} />
      </g>
    </g>
    <Glow id="wp3-shoe" x={600} y={560} r={250} color="#fff1a8" />
    <circle cx={600} cy={570} r={175} stroke={GOLD} strokeWidth={14} strokeDasharray="40 24" fill="none" />
    <TennisShoe x={600} y={630} s={1.3} rotate={-6} />
    <Soul id="wp3-maria" x={210} y={900} scale={1.15} cap={false} hair="long" hairColor="#6d4c2f" expression="shock" rightArm={105} leftArm={40} blinkOffset={20} />
    <Vignette id="wp3v" />
    <Title x={540} y={110} text="THIS SHOE" size={120} color={WHITE} rotate={-3} />
    <Title x={560} y={250} text="BROKE SCIENCE" size={108} color={GOLD} rotate={-3} />
    <Footer n={3} accent={RED} text="Maria saw a shoe no one could see." />
  </Card>
);

// 4 — the change: no more fear
export const Post4: React.FC = () => (
  <Card>
    <g transform="translate(-420 0)">
      <LightRealm now={NOW} cy={420} />
    </g>
    <Glow id="wp4-glow" x={540} y={520} r={360} color="#fff6d0" />
    <Figure x={540} y={880} scale={1.3} shirt={BLUE} hat="cap" hatColor={BLUE} expression="blissful" leftArm={130} rightArm={130} blinkOffset={20} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <Sparkle key={i} x={540 + Math.cos(i * 1.05) * 330} y={560 + Math.sin(i * 1.05) * 230} size={30} now={i * 0.5} color={GOLD} />
    ))}
    <Vignette id="wp4v" />
    <Title x={540} y={115} text="NO MORE" size={130} color={WHITE} rotate={-3} />
    <Title x={560} y={265} text="FEAR" size={170} color={GOLD} rotate={-3} />
    <Footer n={4} accent="#e8590c" text="Full video on the channel now ▶" />
  </Card>
);
