// Section 9 — THE NEUROSCIENCE (7:57.9 – 9:40.6)
import React from "react";
import { Brain } from "../lib/Brain";
import { BrainLab, Floor, Gradient } from "../lib/backgrounds";
import { Arrow, ChapterTag, Cloud, Draw, HandText, Sparkle, Stage, Stamp, Title } from "../lib/draw";
import { Billionaire, Everyman, Figure, Scientist } from "../lib/Figure";
import { Tag } from "../lib/props";
import { Clipboard } from "../lib/props3";
import { Crown, Knob, Stopwatch, Switch, Table, TestTubes } from "../lib/props5";
import { ActivityScreen, BrainScan, Bug, CautionSign, CircuitHeart, EEGCap, Mirror, Paper, PaperStack, Pencil, Rock, Tangle } from "../lib/props6";
import { BLUE, FLOOR_Y, GOLD, GREEN, PURPLE, RED, SceneProps, WHITE, popAt, ramp, useNow } from "../lib/theme";

const PINK_BRAIN = "#ff6fa5";

const Lab: React.FC = () => (
  <>
    <Gradient id="p6-lab" top="#e3ecff" bottom="#c3d2ff" />
    <Floor color="#9fb1e8" />
  </>
);

// "So the behavior changes. That part's well documented, but the question that bugged me is the one underneath it."
export const P6S01Bugged: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Lab />
      <PaperStack x={1400} s={1.2 * popAt(now, 479.8)} label="well documented ✓" />
      <Everyman x={620} y={FLOOR_Y} scale={1.6} expression={now > 481.6 ? "worried" : "neutral"} rightArm={now > 481.6 ? 160 + Math.sin(now * 8) * 5 : 30} />
      {now > 481.6 && <Bug x={640} y={330} now={now} r={120} />}
      <Tag x={620} y={180} text="the question underneath…" size={48} scale={popAt(now, 482.8)} />
    </Stage>
  );
};

// "Is this a choice? Are rich people just deciding to be worse, or is something happening inside the skull that they can't see?"
export const P6S02Choice: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Lab />
      <Title x={960} y={120} text="IS THIS A CHOICE?" size={110} color={PURPLE} scale={popAt(now, 483.9)} />
      <Billionaire x={960} y={FLOOR_Y} scale={1.5} expression="neutral" />
      <g transform={`translate(430 470) scale(${popAt(now, 485.9)})`}>
        <rect x={-250} y={-90} width={500} height={180} rx={20} fill={WHITE} strokeWidth={6} />
        <rect x={-210} y={-30} width={60} height={60} rx={8} fill={WHITE} strokeWidth={6} />
        <HandText x={50} y={2} text={"deciding to\nbe worse?"} size={46} />
      </g>
      <g transform={`translate(1500 470) scale(${popAt(now, 488.3)})`}>
        <circle r={200} fill="#cfe6ff" fillOpacity={0.6} strokeWidth={7} />
        <Brain x={0} y={110} scale={0.55} mood="neutral" />
        <HandText x={0} y={250} text="inside the skull?" size={46} />
      </g>
    </Stage>
  );
};

// "The answer from neuroscience is the latter, and it's the most disturbing part of this whole thing."
export const P6S03Latter: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <BrainLab now={now} />
      <Brain x={960} y={FLOOR_Y} scale={1.5} mood={now > 493.8 ? "scared" : "neutral"} />
      <Stamp now={now} at={492.5} x={1480} y={420} text={"INSIDE\nTHE SKULL"} size={70} color={RED} rotate={8} />
      <Title x={960} y={140} text="THE MOST DISTURBING PART" size={86} color="#ffd6e7" scale={popAt(now, 493.9)} />
      <ChapterTag now={now} at={490.2} label="THE NEUROSCIENCE" color={BLUE} hold={2.3} />
    </Stage>
  );
};

// "Your brain has a system called the mirror neuron system."
export const P6S04Mirror: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <BrainLab now={now} />
      <Brain x={600} y={FLOOR_Y} scale={1.35} mood="happy" lookX={0.8} rightArm={100} />
      <Mirror x={1330} y={560} s={popAt(now, 496.4)}>
        <g transform="translate(0 0) scale(-1 1)">
          <Brain x={0} y={260} scale={0.8} mood="happy" lookX={0.8} rightArm={100} />
        </g>
      </Mirror>
      {[0, 1, 2, 3, 4].map((i) => (
        <Sparkle key={i} x={820 + i * 60} y={380 + Math.sin(now * 3 + i) * 40} size={18} now={now} phase={i} color="#ffe066" />
      ))}
      <Title x={960} y={130} text="MIRROR NEURONS" size={110} color="#ffe066" scale={popAt(now, 497.8)} />
    </Stage>
  );
};

// "When you watch someone stub their toe, part of your brain quietly simulates the experience."
export const P6S05StubToe: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hit = now > 500.9;
  const hop = hit && now < 502.2 ? -Math.abs(Math.sin((now - 500.9) * 9)) * 50 : 0;
  return (
    <Stage>
      <Lab />
      <Rock x={1300} />
      <Figure x={hit ? 1420 : ramp(now, 499.2, 500.9, 1750, 1420)} y={FLOOR_Y + hop} scale={1.4} shirt={GREEN} facing={-1} walkPhase={hit ? undefined : now * 9} expression={hit ? "angry" : "happy"} leftArm={hit ? 150 : 30} />
      <Title x={1420} y={330} text="OUCH!" size={90} color={RED} scale={popAt(now, 501.0, 8)} rotate={8} />
      <Everyman x={460} y={FLOOR_Y} scale={1.4} expression={hit ? "worried" : "neutral"} />
      <Cloud x={700} y={300} scale={0.9 * popAt(now, 502.5)} />
      <Brain x={700} y={390} scale={0.42 * popAt(now, 502.7)} mood="worried" />
      <HandText x={820} y={210} text="ouch!" size={40} color={RED} opacity={ramp(now, 503.0, 503.3)} />
      <Tag x={700} y={500} text="simulates it" size={40} scale={popAt(now, 503.0)} />
    </Stage>
  );
};

// "That's why you wince. When you see someone smile, your own face twitches in response."
export const P6S06Smile: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const smiling = now > 506.2;
  const mirrored = now > 507.7;
  return (
    <Stage>
      <Lab />
      <Everyman x={560} y={FLOOR_Y} scale={1.6} expression={mirrored ? "happy" : now > 504.6 ? "worried" : "neutral"} />
      <Tag x={560} y={250} text={mirrored ? "smiles back" : "wince!"} size={46} scale={popAt(now, now > 507.7 ? 507.7 : 504.7)} />
      <Figure x={1350} y={FLOOR_Y} scale={1.6} shirt={GREEN} facing={-1} expression={smiling ? "grin" : "neutral"} />
      <Arrow from={[1170, 440]} to={[760, 440]} bend={0.1} progress={ramp(now, 507.0, 507.6)} color={GOLD} />
      <Title x={960} y={130} text="MIRRORING" size={100} color={GOLD} scale={popAt(now, 508.2)} />
    </Stage>
  );
};

// "This is the hardware of empathy. It's automatic. It's not something you decide to do."
export const P6S07Hardware: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <BrainLab now={now} />
      <CircuitHeart x={760} y={540} s={1.15 * popAt(now, 509.6)} glow={0.5 + Math.sin(now * 5) * 0.5} />
      <Title x={760} y={130} text="THE HARDWARE OF EMPATHY" size={80} color="#8ce99a" scale={popAt(now, 509.9)} />
      <Tag x={1450} y={420} text="AUTOMATIC ⚡" size={56} color={GREEN} scale={popAt(now, 511.4)} />
      <Tag x={1450} y={580} text="a decision?" size={52} scale={popAt(now, 512.3)} />
      <Draw d="M 1310 580 L 1590 580" progress={ramp(now, 512.9, 513.2)} stroke={RED} strokeWidth={10} />
    </Stage>
  );
};

// "A neuroscientist named Sukhvinder Obhi found something wild."
export const P6S08Obhi: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Lab />
      <Scientist x={620} y={FLOOR_Y} scale={1.6 * popAt(now, 514.0)} shirt="#ff8a3d" rightArm={95} rightItem={<Clipboard />} expression={now > 516.2 ? "grin" : "happy"} />
      <Tag x={620} y={300} text="Sukhvinder Obhi" size={52} scale={popAt(now, 515.0)} />
      <HandText x={620} y={372} text="neuroscientist" size={40} color={BLUE} opacity={ramp(now, 515.3, 515.6)} />
      <Title x={1350} y={480} text={"SOMETHING\nWILD"} size={130} color={PURPLE} scale={popAt(now, 516.2, 9)} rotate={-4} />
      {now > 516.2 && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={1100 + i * 170} y={260 + (i % 2) * 460} size={34} now={now} phase={i} color={GOLD} />)}
    </Stage>
  );
};

// "You can shut that system down just by making someone feel powerful."
export const P6S09ShutDown: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const crownY = ramp(now, 520.3, 520.6, -400, 0);
  return (
    <Stage>
      <BrainLab now={now} />
      <Figure x={620} y={FLOOR_Y} scale={1.6} shirt={GREEN} expression={now > 520.6 ? "smug" : "neutral"} />
      <Crown x={620} y={FLOOR_Y - 340 * 1.6 + 10 + crownY} s={now > 520.2 ? 1.1 : 0} />
      <Tag x={620} y={180} text="feels powerful" size={46} scale={popAt(now, 520.8)} />
      <Switch x={1350} y={520} on={now < 519.0} s={1.15} />
      <Tag x={1350} y={230} text="mirror system" size={48} scale={popAt(now, 517.8)} />
    </Stage>
  );
};

// "In his experiments, he'd prime people with a sense of power. Something as simple as having them write
//  about a time they had control over someone else"
export const P6S10Prime: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const writing = now > 526.4 && now < 530.0;
  return (
    <Stage>
      <Lab />
      <Tag x={960} y={120} text="the “power prime”" size={54} color={PURPLE} scale={popAt(now, 522.4)} />
      <Table x={1180} w={560} />
      <Paper x={1180} y={560} s={0.9 * popAt(now, 526.0)} text={"The time I was\nin charge of…"} progress={ramp(now, 526.6, 529.8)} />
      <Figure
        x={760}
        y={FLOOR_Y}
        scale={1.5}
        shirt={GREEN}
        expression="smug"
        rightArm={writing ? 80 + Math.sin(now * 14) * 8 : 60}
        rightItem={<Pencil s={1.1} />}
      />
      <Crown x={760} y={FLOOR_Y - 340 * 1.5 - 60} s={0.9 * ramp(now, 528.0, 528.6)} />
    </Stage>
  );
};

// "and then measure their brain's response to watching another person's hand move."
export const P6S11Measure: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Lab />
      <Figure x={560} y={FLOOR_Y} scale={1.5} shirt={GREEN} expression="neutral" />
      <EEGCap x={560} y={FLOOR_Y} s={1.5 * popAt(now, 530.4)} />
      <ActivityScreen x={1320} y={430} s={popAt(now, 531.8)} level={1} hand={now} label="another person's hand" />
      <Tag x={1320} y={740} text="measuring the brain's response" size={44} scale={popAt(now, 530.6)} />
    </Stage>
  );
};

// "The mirroring activity dropped. Measurably. Significantly. A few minutes of feeling powerful
//  and the brain became physically less able to simulate another person's experience."
export const P6S12Dropped: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <BrainLab now={now} />
      <ActivityScreen x={1320} y={400} level={ramp(now, 534.4, 535.2, 1, 0.22)} />
      <Stamp now={now} at={534.9} x={520} y={200} text="MEASURABLY" size={70} rotate={-6} />
      <Stamp now={now} at={535.4} x={560} y={360} text="SIGNIFICANTLY" size={70} rotate={4} />
      <Brain x={560} y={FLOOR_Y} scale={1.05} mood={now > 538.3 ? "sad" : "worried"} drain={ramp(now, 538.2, 540.0, 0, 0.7)} />
      <Tag x={1320} y={760} text="physically less able to simulate others" size={42} color={RED} scale={popAt(now, 538.6)} />
    </Stage>
  );
};

// "It's not that powerful people choose not to empathize, it's that their brains have gotten worse at it."
export const P6S13Worse: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <BrainLab now={now} />
      <Tag x={560} y={380} text="choosing not to empathize?" size={50} scale={popAt(now, 542.2)} />
      <Draw d="M 250 380 L 870 380" progress={ramp(now, 543.4, 543.8)} stroke={RED} strokeWidth={12} />
      <Brain x={1330} y={FLOOR_Y} scale={1.35} mood="sad" drain={0.5} cracks={0.35} />
      <Title x={960} y={140} text="THEIR BRAINS GOT WORSE AT IT" size={80} color="#ffd6e7" scale={popAt(now, 546.2)} />
    </Stage>
  );
};

// "And it goes deeper than activity. Studies looking at socioeconomic status and brain structure have found real
//  anatomical differences in the regions involved in empathy and social processing between people at different income levels."
export const P6S14Structure: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="p6-scan" top="#1d2b64" bottom="#0c1433" />
      <Title x={960} y={110} text="IT GOES DEEPER" size={100} color="#6fe3ff" scale={popAt(now, 548.3)} />
      <BrainScan x={560} y={540} s={popAt(now, 550.0)} region={1} label="lower income" />
      <BrainScan x={1360} y={540} s={popAt(now, 550.3)} region={ramp(now, 553.2, 553.9, 1, 0.6)} label="higher income" />
      <Tag x={960} y={900} text="real anatomical differences" size={50} color={RED} scale={popAt(now, 553.8)} />
      <HandText x={960} y={990} text="in empathy & social-processing regions" size={40} color={WHITE} opacity={ramp(now, 555.6, 555.9)} />
    </Stage>
  );
};

// "I want to be careful here, because correlation isn't causation, and it's genuinely hard to untangle
//  whether wealth changes the brain or certain brains end up wealthy."
export const P6S15Careful: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Lab />
      <Everyman x={300} y={FLOOR_Y} scale={1.4} rightArm={100} rightItem={<g transform="translate(0 60)"><CautionSign s={0.8} /></g>} expression="worried" />
      <Title x={1100} y={140} text="CORRELATION ≠ CAUSATION" size={80} color={RED} scale={popAt(now, 560.9)} />
      <Tangle x={1140} y={560} progress={ramp(now, 563.6, 564.3)} untangle={0} />
      <Tag x={760} y={560} text="WEALTH" size={60} color={GOLD} scale={popAt(now, 563.4)} />
      <Tag x={1520} y={560} text="BRAIN" size={60} color={PINK_BRAIN} scale={popAt(now, 563.5)} />
      <Title x={1140} y={400} text="?" size={140} color={PURPLE} scale={popAt(now, 565.9, 9)} />
      <HandText x={1140} y={760} text="which changes which?" size={46} opacity={ramp(now, 564.8, 565.1)} />
    </Stage>
  );
};

// "But the Obhi experiments, where you can induce the empathy drop in minutes, in a lab, with a fake power prime,"
export const P6S16aInduce: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Lab />
      <Table x={560} w={480} />
      <TestTubes x={560} y={FLOOR_Y - 300} s={popAt(now, 568.0)} />
      <Tag x={560} y={330} text="Obhi's experiments" size={46} scale={popAt(now, 568.2)} />
      <Stopwatch x={1000} y={420} t={ramp(now, 571.5, 573.5)} s={popAt(now, 571.6)} label="minutes" />
      <Knob x={1480} y={440} value={ramp(now, 570.4, 571.4, 0.85, 0.2)} label="EMPATHY" s={popAt(now, 570.2)} />
      <Tag x={1250} y={760} text="with a FAKE power prime" size={46} color={PURPLE} scale={popAt(now, 573.3)} />
    </Stage>
  );
};

// "tell you the causality runs at least one way. And probably both. Environment shapes the brain. Always."
export const P6S16bShapes: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <BrainLab now={now} />
      <Tag x={520} y={430} text="POWER" size={70} color={GOLD} scale={popAt(now, 575.0)} />
      <Tag x={1400} y={430} text="EMPATHY ↓" size={70} color={RED} scale={popAt(now, 575.2)} />
      <Arrow from={[680, 400]} to={[1200, 400]} bend={-0.15} progress={ramp(now, 575.5, 575.9)} color={WHITE} width={10} />
      <g opacity={ramp(now, 577.9, 578.2)}>
        <Arrow from={[1200, 480]} to={[680, 480]} bend={-0.15} progress={ramp(now, 577.9, 578.3)} color="#b197fc" width={8} />
        <HandText x={940} y={600} text="…probably both" size={46} color="#d9c9ff" />
      </g>
      <Title x={960} y={170} text="ENVIRONMENT SHAPES THE BRAIN." size={78} color="#6fe3ff" scale={popAt(now, 578.6)} />
      <Stamp now={now} at={580.0} x={960} y={800} text="ALWAYS." size={110} rotate={-6} />
    </Stage>
  );
};
