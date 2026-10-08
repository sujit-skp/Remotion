// Second community-post carousel for "How To Trick Your Brain" — built on the set-2 thumbnail ideas.
// Four 1:1 cards (1080x1080), same frame as community.tsx. Render at frame 15 with --scale=2 for 2160x2160.
import React from "react";
import { Gradient } from "../ExtremeWealth/lib/backgrounds";
import { Brain } from "../ExtremeWealth/lib/Brain";
import { Sparkle, Title } from "../ExtremeWealth/lib/draw";
import { Battery } from "../ExtremeWealth/lib/props2";
import { Coffee, Sweat } from "../ExtremeWealth/lib/props3";
import { GOLD, INK, RED, WHITE } from "../ExtremeWealth/lib/theme";
import { Glow } from "../WhenYouDie/lib/spirit";
import { Card, Footer, Rays, Vignette } from "./community";
import { HeroAs } from "./part1/props";
import { BrainLock, Headphones } from "./thumbnails2";

const GREEN_NEON = "#3dff8a";

// 1 — DO IT ANYWAY
export const Post1: React.FC = () => (
  <Card>
    <Rays cx={540} cy={560} a="#f59f00" b="#ffd43b" />
    <HeroAs x={540} y={890} scale={1.5} expression="angry" facing={1} leftArm={22} rightArm={22} />
    <Brain x={540} y={875} scale={0.85} mood="scared" leftArm={150} rightArm={150} lookX={0.5} lookY={-0.6} />
    <Sweat x={630} y={600} s={1.1} />
    <Vignette id="tq1v" />
    <Title x={540} y={115} text="DO IT" size={140} color={WHITE} rotate={-3} />
    <Title x={560} y={265} text="ANYWAY!" size={150} color={RED} rotate={-3} />
    <Footer n={1} accent="#e67700" text="Motivation shows up after you start." />
  </Card>
);

// 2 — WILLPOWER RUNS OUT
export const Post2: React.FC = () => (
  <Card>
    <Rays cx={540} cy={560} a="#364fc7" b="#4c6ef5" />
    <HeroAs x={300} y={880} scale={1.6} shirt="#8a99a8" expression="worried" facing={1} leftArm={30} rightArm={30} />
    <Sweat x={370} y={430} s={1.3} />
    <Sweat x={230} y={460} s={1} />
    <Battery x={760} y={600} s={1.05} level={0.08} />
    <Vignette id="tq2v" />
    <Title x={540} y={115} text="WILLPOWER" size={125} color={WHITE} rotate={-3} />
    <Title x={560} y={265} text="RUNS OUT" size={140} color={GOLD} rotate={-3} />
    <Footer n={2} accent="#364fc7" text="It's gone by 10 AM. Don't rely on it." />
  </Card>
);

// 3 — BRIBE YOUR BRAIN (temptation bundling)
export const Post3: React.FC = () => (
  <Card>
    <Gradient id="tq3-bg" top="#3b1d8f" bottom="#1b0f4d" />
    <Glow id="tq3-l" x={250} y={600} r={260} color="#ffd8a8" opacity={0.55} />
    <Glow id="tq3-r" x={820} y={600} r={300} color={GREEN_NEON} opacity={0.4} />
    <Coffee x={190} y={780} s={1.7} now={0.4} />
    <Headphones x={330} y={520} s={0.95} />
    <path d="M 450 600 Q 560 520 650 570" stroke={INK} strokeWidth={30} />
    <path d="M 450 600 Q 560 520 650 570" stroke={GREEN_NEON} strokeWidth={18} />
    <path d="M 625 520 L 695 585 L 615 615 Z" fill={GREEN_NEON} strokeWidth={6} />
    <Brain x={840} y={870} scale={1.3} mood="happy" leftArm={150} rightArm={150} lookX={-0.8} />
    {[0, 1, 2].map((i) => (
      <Sparkle key={i} x={840 + Math.cos(i * 1.9) * 220} y={520 + Math.sin(i * 1.9) * 160} size={28} now={i * 0.6} color={i % 2 ? GOLD : GREEN_NEON} />
    ))}
    <Vignette id="tq3v" />
    <Title x={540} y={115} text="BRIBE YOUR" size={125} color={WHITE} rotate={-3} />
    <Title x={560} y={265} text="BRAIN" size={160} color={GOLD} rotate={-3} />
    <Footer n={3} accent="#5b21b6" text="Fancy coffee only while doing emails." />
  </Card>
);

// 4 — UNLOCK YOUR BRAIN + pointer to the full video
export const Post4: React.FC = () => (
  <Card>
    <Rays cx={700} cy={600} a="#3b5bdb" b="#4c6ef5" />
    <Glow id="tq4-lock" x={720} y={600} r={340} color="#fff3a0" opacity={0.85} />
    <BrainLock x={720} y={660} s={0.82} />
    {[0, 1, 2, 3].map((i) => (
      <Sparkle key={i} x={720 + Math.cos(i * 1.6 + 0.3) * 300} y={600 + Math.sin(i * 1.6 + 0.3) * 220} size={30} now={i * 0.5} color={i % 2 ? GOLD : WHITE} />
    ))}
    <HeroAs x={230} y={880} scale={1.55} expression="smug" facing={1} leftArm={15} rightArm={15} />
    <Vignette id="tq4v" />
    <Title x={540} y={115} text="UNLOCK YOUR" size={120} color={WHITE} rotate={-3} />
    <Title x={560} y={265} text="BRAIN" size={160} color={GOLD} rotate={-3} />
    <Footer n={4} accent="#3b5bdb" text="Full video on the channel now ▶" />
  </Card>
);
