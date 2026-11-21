// PART 2, sequences A–D (1:29.2 – 2:43.5): 2. LEAVING THE BODY — the out-of-body state and Pam Reynolds
import React from "react";
import { random } from "remotion";
import { BrainLab, Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Bubble, ChapterTag, Cloud, Draw, HandText, Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Scientist } from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Battery, Calendar } from "../../ExtremeWealth/lib/props2";
import { PaperStack } from "../../ExtremeWealth/lib/props6";
import { FLOOR_Y, GOLD, H, RED, SceneProps, W, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../lib/camera";
import { HeartMonitor, Medic, OpTable, Patient, SurgicalLamp } from "../lib/hospital";
import { CaseFolder, DreamCloud, IcyThermometer, Podium, SawTool } from "../lib/props2";
import { Soul } from "../lib/spirit";
import { ERSet } from "../part1/opening";

// Red "pain" zigzags around a point
const Pain: React.FC<{ readonly x: number; readonly y: number; readonly o: number; readonly now: number }> = ({ x, y, o, now }) =>
  o <= 0 ? null : (
    <g opacity={o} stroke={RED} strokeWidth={8}>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2 + Math.sin(now * 6) * 0.1;
        const r1 = 150;
        const px = x + Math.cos(a) * r1;
        const py = y + Math.sin(a) * r1 * 0.6;
        return <path key={i} d={`M ${px} ${py} l 18 -22 l 14 22 l 18 -22`} />;
      })}
    </g>
  );

// A — "The first step is often the most disorienting, the out of body experience... floating up and out of
// their physical form. Suddenly, you're no longer a participant in the frantic scene, but a calm, detached
// observer. From near the ceiling, you might watch doctors and nurses work on your body below, completely
// free from pain you felt moments before."
export const A_OutOfBody: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const rise = ease(ramp(now, 95.0, 96.6));
  const soulX = 1000 + (330 - 1000) * rise;
  const soulY = 700 + (470 - 700) * rise;
  const aX = ramp(now, 97.4, 98.5, -250, 600);
  const bX = ramp(now, 97.5, 98.6, 2250, 1130);
  const nX = ramp(now, 97.7, 98.8, 2300, 1440);
  const busy = now > 98.6 ? Math.sin(now * 14) * 16 : 0;
  const zap = 99.8;
  const jolt = now < zap ? 0 : Math.max(0, Math.sin((now - zap) * 18)) * ramp(now, zap, zap + 0.35, 1, 0);
  const calm = now > 101.4;
  const pain = ramp(now, 97.6, 98.2) * ramp(now, 108.4, 109.0, 1, 0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [89.2, 1.6, 1400, 420],
          [90.6, 1, 960, 540],
          [103.8, 1, 960, 540],
          [105.2, 1.25, 700, 430],
          [110.95, 1.3, 700, 440],
        ]}
      >
        <ERSet
          now={now}
          alarm={ramp(now, 97.4, 98) * 0.9 + 0.1}
          flatAt={88.5}
          expression={now < 92.3 ? "worried" : "asleep"}
          jolt={jolt}
          behind={
            <>
              <Medic x={aX} y={FLOOR_Y} scale={1.9} expression="worried" walkPhase={now < 98.5 ? now * 9 : undefined} leftArm={now < 98.5 ? 30 : 110 + busy} rightArm={now < 98.5 ? 30 : 120 - busy} />
              <Medic x={bX} y={FLOOR_Y} scale={1.9} color="#2f6fbf" facing={-1} expression="shock" walkPhase={now < 98.6 ? now * 9 : undefined} leftArm={now < 98.6 ? 30 : 90} rightArm={20} />
            </>
          }
        >
          <Pain x={880} y={600} o={pain} now={now} />
          <Medic x={nX} y={FLOOR_Y} scale={1.8} color="#9b59d0" facing={-1} hair="bun" hairColor="#3b2a20" expression="worried" walkPhase={now < 98.8 ? now * 9 : undefined} leftArm={150 - busy * 0.6} rightArm={150 + busy * 0.6} />
          <Soul
            id="p2a-soul"
            x={soulX}
            y={soulY + Math.sin(now * 2) * 10 * rise}
            scale={1.2}
            opacity={ramp(now, 93.0, 93.5)}
            expression={calm ? "blissful" : now > 95 ? "shock" : "neutral"}
            crossedArms={calm}
            leftArm={now > 95 && !calm ? 140 : 25}
            rightArm={now > 95 && !calm ? 140 : 25}
          />
          {now > 104.6 && <path d="M 380 250 Q 600 380 820 560" stroke={WHITE} strokeWidth={6} strokeDasharray="14 14" opacity={ramp(now, 104.6, 105.0) * 0.9} />}
          <Tag x={1000} y={330} text="PARTICIPANT" size={48} color={RED} scale={popAt(now, 98.6) * ramp(now, 102.6, 102.9, 1, 0)} rotate={-3} />
          <Draw d="M 830 360 L 1170 300" progress={ramp(now, 100.6, 100.9) * ramp(now, 102.6, 102.9, 1, 0)} stroke={RED} strokeWidth={12} />
          <Tag x={600} y={110} text="OBSERVER" size={50} color="#1f63c6" scale={popAt(now, 103.1)} rotate={3} />
          <Tag x={620} y={640} text="NO PAIN" size={50} color="#2f9e44" scale={popAt(now, 108.8)} rotate={-4} />
        </ERSet>
      </Shot>
      <ChapterTag now={now} at={89.6} label="2. LEAVING THE BODY" color="#3aa0d8" hold={3.2} />
    </Stage>
  );
};

// B — Pam Reynolds: "In 1991, she underwent rare brain surgery that required her heart to be stopped and her
// body temperature lowered to 50 degrees. While under deep anesthesia and monitoring, she reported watching parts
// of her own operation. She later described the specific surgical saw they used and bits of conversation the staff had."
const OrRoom: React.FC<{ readonly now: number; readonly frost: number }> = ({ now, frost }) => (
  <g>
    <Gradient id="or-wall" top="#bfe8d8" bottom="#8fcfb8" />
    <g stroke="#a3d9c4" strokeWidth={3}>
      {new Array(21).fill(true).map((_, i) => (
        <path key={`v${i}`} d={`M ${i * 96} 0 L ${i * 96} ${FLOOR_Y}`} />
      ))}
      {new Array(10).fill(true).map((_, i) => (
        <path key={`h${i}`} d={`M 0 ${i * 96} L ${W} ${i * 96}`} />
      ))}
    </g>
    <Floor color="#d6e6e3" stripe="#b9d3cf" />
    {frost > 0 && <rect x={-80} y={-80} width={W + 160} height={H + 160} fill="#bfe6ff" stroke="none" opacity={0.3 * frost} />}
    {new Array(frost > 0 ? 10 : 0).fill(true).map((_, i) => (
      <Sparkle key={i} x={random(`fr${i}`) * W} y={random(`fy${i}`) * 900} size={12 * frost} now={now} phase={i} color={WHITE} />
    ))}
  </g>
);
export const B_Pam: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cold = ease(ramp(now, 118.8, 120.2));
  const rise = ease(ramp(now, 123.5, 124.9));
  const saw = now > 127.6;
  const talk = now > 129.4;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [110.95, 1.15, 900, 560],
          [113.0, 1, 960, 540],
          [123.4, 1, 960, 540],
          [125.2, 1.1, 820, 470],
          [131.81, 1.1, 820, 470],
        ]}
      >
        <OrRoom now={now} frost={cold} />
        <SurgicalLamp x={900} y={180} s={1.1} />
        <HeartMonitor x={1720} s={1.0} now={now} flatAt={117.9} />
        <g opacity={popAt(now, 121.8)}>
          <HeartMonitor x={210} s={0.85} now={now} label="BRAIN" flatAt={0} bpm="" />
        </g>
        <Medic x={640} y={FLOOR_Y} scale={1.9} expression="neutral" talking={talk && now < 130.4} leftArm={110} rightArm={saw ? 150 : 115} rightItem={saw ? <SawTool s={0.9} /> : undefined} />
        <Medic x={1130} y={FLOOR_Y} scale={1.9} color="#2f6fbf" facing={-1} talking={talk && now > 130.0} leftArm={100} rightArm={25} />
        <OpTable x={860} s={1.4}>
          <Patient cap={false} shirt="#9fd3ff" outfit="gown" hair="long" hairColor="#8a5a3c" />
        </OpTable>
        <IcyThermometer x={1450} y={760} s={0.8 * popAt(now, 118.8)} cold={cold} />
        <Soul id="p2b-pam" x={1060 - 560 * rise} y={700 - 240 * rise} scale={1.15} cap={false} hair="long" hairColor="#8a5a3c" opacity={ramp(now, 123.5, 123.9)} expression={saw ? "shock" : "neutral"} />
        <Tag x={560} y={290} text="PAM REYNOLDS" size={54} color="#8a5a3c" scale={popAt(now, 112.0) * ramp(now, 116.5, 116.8, 1, 0)} rotate={-3} />
        <Tag x={560} y={290} text="RARE BRAIN SURGERY" size={50} color="#7b4bd6" scale={popAt(now, 115.0) * ramp(now, 117.6, 117.9, 1, 0)} rotate={2} />
        {/* The saw and the chatter she later described */}
        {saw && (
          <>
            <circle cx={420} cy={170} r={12} fill={WHITE} opacity={popAt(now, 127.8)} />
            <Cloud x={270} y={130} scale={0.6 * popAt(now, 127.9)} />
            <g transform={`translate(270 150) scale(${1.4 * popAt(now, 128.1)})`}>
              <SawTool />
            </g>
          </>
        )}
        <Bubble x={420} y={380} w={200} h={110} tx={560} ty={450} text="..." size={70} scale={popAt(now, 129.6)} />
        <Bubble x={1330} y={360} w={200} h={110} tx={1180} ty={430} text="..." size={70} scale={popAt(now, 130.2)} />
      </Shot>
      <Calendar x={200} y={230} s={0.9 * popAt(now, 113.2) * ramp(now, 117.4, 117.8, 1, 0)} text="1991" />
    </Stage>
  );
};

// C — "Now, the exact timing of her awareness is still debated by scientists. Critics suggest her experiences could
// have happened during periods of light anesthesia, not when brain activity was completely flat. Still, her detailed
// account remains one of the most talked about in research."
export const C_Debate: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const marker = ramp(now, 138.2, 139.4);
  const mx = 700 + 200 * marker;
  const folder = popAt(now, 143.6, 13);
  const board = popAt(now, 131.9, 14) * ramp(now, 143.3, 143.6, 1, 0.25);
  return (
    <Stage>
      <Gradient id="p2c-bg" top="#e8defc" bottom="#b9a6ef" />
      <Floor color="#8f7ad6" />
      <Scientist x={260} y={FLOOR_Y} scale={1.6} expression={now > 136.2 ? "worried" : "neutral"} talking={now > 134.2 && now < 135.2} leftArm={30} rightArm={now > 134.4 && now < 136 ? 140 : 40} />
      <Podium x={290} label="SCIENTIST" s={0.9} />
      <Scientist x={1660} y={FLOOR_Y} scale={1.6} shirt="#ff8a3d" facing={-1} expression="angry" talking={now > 136.2 && now < 142.2} leftArm={now > 136.2 ? 120 : 30} rightArm={30} />
      <Podium x={1630} label="CRITIC" s={0.9} color="#b0413e" />
      {/* EEG timeline: a wavy "light anesthesia" stretch, then flat */}
      <g opacity={board}>
        <rect x={560} y={200} width={800} height={420} rx={16} fill={WHITE} strokeWidth={7} />
        <HandText x={960} y={250} text="her brain activity" size={44} color="#6a5a8a" />
        <path d={`M 600 430 ${new Array(20).fill(true).map((_, i) => `L ${600 + i * 20} ${430 + (i % 2 ? -40 : 40) * (1 - i / 22)}`).join(" ")} L 1000 430 L 1320 430`} stroke="#2f9e44" strokeWidth={7} />
        <rect x={600} y={360} width={400} height={140} rx={12} fill="#ffe08a" stroke="none" opacity={0.45 * ramp(now, 138.6, 139.0)} />
        <HandText x={800} y={550} text="light anesthesia" size={38} color="#b8860b" scale={popAt(now, 139.1)} />
        <HandText x={1160} y={550} text="flat" size={40} color={RED} scale={popAt(now, 141.5)} />
        <Title x={mx} y={330} text="?" size={100} color={GOLD} scale={popAt(now, 132.7, 9)} />
        <Draw d="M 1060 380 L 1280 480 M 1280 380 L 1060 480" progress={ramp(now, 141.8, 142.2)} stroke={RED} strokeWidth={10} />
      </g>
      <Bubble x={520} y={180} w={170} h={120} tx={380} ty={300} text="?" size={80} scale={popAt(now, 134.6) * ramp(now, 136.0, 136.2, 1, 0)} />
      <Bubble x={1410} y={170} w={170} h={120} tx={1560} ty={300} text="!" size={80} scale={popAt(now, 134.9) * ramp(now, 142.6, 142.9, 1, 0)} />
      <CaseFolder x={960} y={440} s={0.95 * folder} title="PAM REYNOLDS" rotate={-3} star={now > 144.4} />
      <Tag x={960} y={700} text="MOST TALKED ABOUT" size={54} color="#7b4bd6" scale={popAt(now, 145.2)} rotate={2} />
    </Stage>
  );
};

// D — "And these aren't just vague dreams. The clarity is often described as more real and vivid than normal waking
// consciousness. It's a reported state of hyper awareness happening at a time when the brain is under extreme stress.
// That shouldn't make sense, but it keeps getting reported."
export const D_Clarity: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const sharp = ramp(now, 149.6, 150.2);
  const stress = ramp(now, 158.2, 158.9);
  const shake = Math.sin(now * 60) * 6 * stress;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [146.9, 1.15, 780, 540],
          [154.4, 1.15, 780, 540],
          [155.8, 1, 960, 540],
        ]}
      >
        <BrainLab now={now} />
        <Floor color="#2a1f5c" />
        <Soul id="p2d-soul" x={420} y={900} scale={1.45} expression={now > 156 ? "shock" : now > 149.6 ? "happy" : "neutral"} leftArm={now > 156 ? 150 : 30} rightArm={now > 156 ? 150 : 30} glow={1 + ramp(now, 156, 157) * 0.6} />
        {now > 156.1 &&
          [0, 1, 2, 3, 4].map((i) => <Sparkle key={i} x={420 + Math.cos(i * 1.3) * 260} y={500 + Math.sin(i * 1.3) * 200} size={28} now={now} phase={i} color={GOLD} />)}
        {/* Vague dream → crisp clarity */}
        <DreamCloud id="p2d-blur" x={560} y={240} s={0.9 * popAt(now, 147.5) * (1 - sharp)} now={now} />
        {sharp > 0 && (
          <g transform={`translate(600 250) scale(${popAt(now, 149.7)})`}>
            <rect x={-200} y={-130} width={400} height={260} rx={14} fill="#fff3c4" strokeWidth={8} />
            <circle cx={-60} cy={-10} r={60} fill={GOLD} strokeWidth={6} />
            <path d="M -200 90 Q -40 10 60 70 T 200 50 L 200 130 L -200 130 Z" fill="#7cc36a" strokeWidth={6} />
            <Title x={130} y={-80} text="HD" size={60} color="#1f63c6" />
          </g>
        )}
        <Tag x={1000} y={130} text="MORE REAL & VIVID" size={50} color="#b8860b" scale={popAt(now, 151.4) * ramp(now, 154.4, 154.7, 1, 0)} rotate={-3} />
        <Tag x={420} y={200} text="HYPER-AWARE" size={52} color={GOLD} scale={popAt(now, 156.3)} rotate={3} />
        {/* The brain, under extreme stress */}
        <g transform={`translate(${shake} 0)`}>
          <Brain x={1320} y={FLOOR_Y} scale={1.5} mood={now > 158.2 ? "scared" : "neutral"} cracks={stress * 0.4} leftArm={now > 160.6 && now < 161.6 ? 150 : 40} rightArm={now > 160.6 && now < 161.6 ? 150 : 40} />
        </g>
        <Battery x={1660} y={420} level={1 - 0.85 * stress} label="brain" s={0.9 * popAt(now, 158.5)} />
        <Tag x={1320} y={260} text="EXTREME STRESS" size={50} color={RED} scale={popAt(now, 158.8)} rotate={-4} />
        <Title x={1100} y={420} text="?" size={140} color={GOLD} scale={popAt(now, 160.2, 9)} rotate={-10} />
        {[0, 1, 2].map((i) => (
          <g key={i} opacity={popAt(now, 161.9 + i * 0.3)}>
            <PaperStack x={1530 + i * 150} s={0.7} label={i === 1 ? "reports" : undefined} />
          </g>
        ))}
      </Shot>
      <g opacity={ramp(now, 149.5, 149.7, 1, 0)}>
        <Stamp now={now} at={148.6} x={560} y={240} text="VAGUE?" size={60} />
      </g>
      {now > 149.6 && <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={WHITE} stroke="none" opacity={ramp(now, 149.6, 149.8) * ramp(now, 149.8, 150.2, 0.5, 0)} />}
    </Stage>
  );
};
