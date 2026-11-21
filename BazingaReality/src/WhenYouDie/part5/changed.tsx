// PART 5, sequences C–G (8:37.1 – 9:47.5): 10. COMING BACK CHANGED
import React from "react";
import { CityStreet, Floor, Gradient, Suburb } from "../../ExtremeWealth/lib/backgrounds";
import { ChapterTag, HandText, Sparkle, Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Everyman, Figure, Scientist } from "../../ExtremeWealth/lib/Figure";
import { House, Tag } from "../../ExtremeWealth/lib/props";
import { CashStack, Trophy } from "../../ExtremeWealth/lib/props2";
import { Crosswalk, Crown, Microphone } from "../../ExtremeWealth/lib/props5";
import { MonsterShadow } from "../../ExtremeWealth/lib/props8";
import { FLOOR_Y, GOLD, RED, SceneProps, W, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../lib/camera";
import { Flower, HeartCompass, OsInstaller, RuleBooks } from "../lib/props5";
import { Glow, GlowDoor, StarSky } from "../lib/spirit";

const HEART = "M 0 12 C -34 -10 -20 -36 0 -20 C 20 -36 34 -10 0 12 Z";
const Hearts: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly start: number; readonly n?: number }> = ({ x, y, now, start, n = 5 }) =>
  now < start ? null : (
    <g>
      {new Array(n).fill(true).map((_, i) => {
        const k = (((now - start) * 0.6 + i / n) % 1 + 1) % 1;
        return <path key={i} d={HEART} transform={`translate(${x + (i % 2 ? 1 : -1) * (200 + 60 * Math.sin(i * 2.1))} ${y - k * 260}) scale(${1.6 * Math.sin(k * Math.PI)})`} fill={RED} strokeWidth={3} />;
      })}
    </g>
  );

// C — "Perhaps the most compelling part isn't what people see, but how they live after they return. The after effects
// are often profound and life altering, as if they've been given a new operating system for life based on completely
// different values. The most reported change is complete loss of fear of death. Having experienced overwhelming love and
// peace, many no longer view death as terrifying end, but as peaceful transition. This doesn't make them reckless. They
// often develop profound appreciation for life and renewed purpose."
export const C_NewOS: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walkIn = ease(ramp(now, 517.2, 518.8));
  const install = ramp(now, 526.6, 529.3);
  const osOut = ramp(now, 529.9, 530.3, 1, 0);
  const fear = popAt(now, 530.8) * ramp(now, 532.2, 533.2, 1, 0);
  const door = ramp(now, 538.6, 539.4) * ramp(now, 540.2, 540.5, 1, 0);
  const cross = now > 540.4 && now < 541.9;
  const look = cross ? Math.sin((now - 540.4) * 5) : 0;
  const flower = ramp(now, 542.4, 543.4);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [517.06, 1, 960, 540],
          [540.2, 1, 960, 540],
          [540.8, 1.15, 900, 580],
          [541.8, 1.15, 900, 580],
          [542.6, 1, 960, 540],
        ]}
      >
        <Suburb now={now} />
        <House x={1560} scale={1.2} color="#ffd166" />
        <g opacity={door}>
          <GlowDoor id="p5c-door" x={1500} y={FLOOR_Y} s={0.9} open={1} />
        </g>
        {cross && <Crosswalk x={900} w={600} />}
        <MonsterShadow x={420} s={1.2 * fear} opacity={0.9} />
        <Tag x={420} y={260} text="FEAR OF DEATH" size={50} color={RED} scale={fear} rotate={-3} />
        <Everyman
          x={-200 + 1100 * walkIn}
          y={FLOOR_Y}
          scale={1.7}
          facing={cross ? (look > 0 ? 1 : -1) : 1}
          walkPhase={now > 517.2 && now < 518.8 ? now * 9 : undefined}
          expression={now > 532.4 ? "happy" : now > 530.8 ? "worried" : "happy"}
          heart={ramp(now, 534.2, 534.8)}
          leftArm={now > 543.8 ? 150 : 30}
          rightArm={now > 543.8 ? 150 : 30}
        />
        <Hearts x={900} y={600} now={now} start={534.3} />
        <Flower x={1120} y={FLOOR_Y} s={1.2} grow={flower} />
        {flower > 0.9 && [0, 1, 2].map((i) => <Sparkle key={i} x={1080 + i * 50} y={700} size={22} now={now} phase={i} color={GOLD} />)}
      </Shot>
      <Tag x={W / 2} y={120} text="HOW THEY LIVE" size={60} color="#1f63c6" scale={popAt(now, 520.3) * ramp(now, 525.2, 525.5, 1, 0)} rotate={-2} />
      <Tag x={W / 2} y={220} text="life-altering" size={50} color="#b8860b" scale={popAt(now, 524.1) * ramp(now, 525.2, 525.5, 1, 0)} rotate={2} />
      <OsInstaller x={900} y={200} s={0.75 * popAt(now, 526.5) * osOut} progress={install} />
      <Tag x={1400} y={120} text="new values" size={50} color="#2f9e44" scale={popAt(now, 529.1) * osOut} rotate={3} />
      <Tag x={1500} y={330} text="PEACEFUL TRANSITION" size={50} color="#b8860b" scale={popAt(now, 539.0) * door} rotate={-2} />
      <Tag x={W / 2} y={120} text="not reckless" size={56} color="#2f9e44" scale={popAt(now, 541.1) * ramp(now, 541.9, 542.2, 1, 0)} rotate={-3} />
      <Tag x={1350} y={180} text="APPRECIATION FOR LIFE" size={50} color={RED} scale={popAt(now, 543.1)} rotate={2} />
      <Tag x={1350} y={290} text="RENEWED PURPOSE" size={50} color="#1f63c6" scale={popAt(now, 544.6)} rotate={-2} />
      <ChapterTag now={now} at={517.2} label="10. COMING BACK CHANGED" color="#ff8a3d" hold={3.0} />
    </Stage>
  );
};

// D — "Priorities shift dramatically. Drive for wealth, status and recognition often just falls away. In its place, deep
// compassion and desire to help others blossoms."
export const D_Priorities: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const drop = (at: number) => {
    const t = Math.max(0, now - at);
    return { y: 300 * t * t, r: t * 80, o: ramp(now, at + 0.6, at + 1.0, 1, 0) };
  };
  const cash = drop(548.4);
  const trophy = drop(549.0);
  const crown = drop(549.5);
  const helpUp = now > 555.6;
  return (
    <Stage>
      <Gradient id="p5d-bg" top="#ffe0a3" bottom="#ffb88a" />
      <Floor color="#d98c4a" />
      <Title x={W / 2} y={120} text="PRIORITIES SHIFT" size={100} color={WHITE} scale={popAt(now, 546.2, 10) * ramp(now, 551.5, 551.8, 1, 0)} />
      <Everyman x={700} y={FLOOR_Y} scale={1.7} expression={now > 550.8 ? "happy" : "neutral"} leftArm={now < 548.4 ? 120 : 30} rightArm={helpUp ? 70 : now < 549.5 ? 130 : 30} heart={ramp(now, 552.3, 552.8)} />
      <g transform={`translate(520 ${420 + cash.y}) rotate(${cash.r})`} opacity={cash.o}>
        <CashStack x={0} y={0} rows={2} cols={2} s={0.7} />
      </g>
      <g transform={`translate(880 ${400 + trophy.y}) rotate(${trophy.r})`} opacity={trophy.o}>
        <Trophy x={0} y={80} s={0.7} label="STATUS" />
      </g>
      <g opacity={crown.o} transform={`translate(0 ${crown.y})`}>
        <Crown x={700} y={270} s={1.1} />
      </g>
      <Tag x={520} y={250} text="wealth" size={44} color="#2f9e44" scale={popAt(now, 548.5) * cash.o} rotate={-4} />
      <Tag x={900} y={200} text="status" size={44} color="#b8860b" scale={popAt(now, 548.9) * trophy.o} rotate={3} />
      <Tag x={700} y={150} text="recognition" size={44} color="#7b4bd6" scale={popAt(now, 549.4) * crown.o} rotate={-2} />
      <Flower x={960} y={FLOOR_Y} s={1.5} grow={ramp(now, 552.4, 553.6)} />
      <Tag x={960} y={430} text="COMPASSION" size={56} color={RED} scale={popAt(now, 553.0)} rotate={-3} />
      <Figure x={1280} y={FLOOR_Y} scale={1.6} shirt="#9b59d0" hair="long" hairColor="#3b2a20" facing={-1} sitting={!helpUp} expression={helpUp ? "grin" : "sad"} leftArm={helpUp ? 70 : 30} />
      <Tag x={1280} y={260} text="HELP OTHERS" size={52} color="#2f9e44" scale={popAt(now, 555.7)} rotate={2} />
      <Hearts x={1000} y={600} now={now} start={556.0} n={4} />
    </Stage>
  );
};

// E — "People like Dr. Eben Alexander, a neurosurgeon who documented his own experience, and Anita Moorjani have shared
// transformation widely."
export const E_Shared: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const crowd = ramp(now, 563.6, 564.3);
  return (
    <Stage>
      <Gradient id="p5e-bg" top="#3b1020" bottom="#1c0710" />
      <path d="M 560 -40 L 300 1000 L 900 1000 L 760 -40 Z" fill="#fff1c1" stroke="none" opacity={0.14} />
      <path d="M 1160 -40 L 1020 1000 L 1620 1000 L 1360 -40 Z" fill="#fff1c1" stroke="none" opacity={0.14} />
      <Floor color="#5a2a1a" />
      <Scientist x={620} y={FLOOR_Y} scale={1.7} expression="happy" talking={now > 563.4} rightArm={now > 563.4 ? 110 : 40} rightItem={now > 563.4 ? <Microphone s={0.7} /> : undefined} opacity={ramp(now, 557.6, 558.1)} />
      <Tag x={620} y={200} text="DR. EBEN ALEXANDER" size={52} color="#1f63c6" scale={popAt(now, 558.8)} rotate={-3} />
      <Tag x={620} y={300} text="neurosurgeon" size={44} color="#5b6472" scale={popAt(now, 560.3)} rotate={2} />
      <Figure x={1320} y={FLOOR_Y} scale={1.7} shirt="#ff8fb1" hair="long" hairColor="#2b1d14" facing={-1} expression="happy" talking={now > 563.8} leftArm={now > 563.8 ? 110 : 40} leftItem={now > 563.8 ? <Microphone s={0.7} /> : undefined} opacity={ramp(now, 561.9, 562.4)} />
      <Tag x={1320} y={200} text="ANITA MOORJANI" size={52} color="#b0413e" scale={popAt(now, 562.1)} rotate={3} />
      {crowd > 0 &&
        new Array(12).fill(true).map((_, i) => (
          <circle key={i} cx={120 + i * 150} cy={1080 + 20 * Math.sin(now * 6 + i)} r={70} fill="#2b1420" strokeWidth={5} opacity={crowd} />
        ))}
      <Hearts x={960} y={700} now={now} start={563.9} n={7} />
      <Title x={W / 2} y={90} text="SHARED WIDELY" size={90} color={GOLD} scale={popAt(now, 564.1, 10)} />
    </Stage>
  );
};

// F — "Many change careers, leaving corporate jobs to become counselors, nurses or volunteers. Lives reoriented around
// service and love."
const ROLES = [
  { at: 567.8, label: "COUNSELOR", shirt: "#4aa3a0", outfit: "shirt" as const },
  { at: 568.8, label: "NURSE", shirt: "#2f8f83", outfit: "scrubs" as const },
  { at: 569.1, label: "VOLUNTEER", shirt: "#ff8a3d", outfit: "shirt" as const },
];
export const F_Careers: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walk = ease(ramp(now, 566.0, 567.4));
  const role = [...ROLES].reverse().find((r) => now >= r.at);
  const suit = !role;
  return (
    <Stage>
      <CityStreet now={now} />
      <g transform="translate(260 0)">
        <rect x={-200} y={180} width={400} height={FLOOR_Y - 180} fill="#8a8f98" strokeWidth={7} />
        {[0, 1, 2, 3].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={-160 + c * 180} y={230 + r * 150} width={140} height={100} rx={6} fill="#bfe6ff" strokeWidth={5} />))}
        <rect x={-160} y={120} width={320} height={80} rx={10} fill={WHITE} strokeWidth={6} />
        <HandText x={0} y={162} text="CORPORATE" size={48} color="#5b6472" />
      </g>
      <Figure
        x={380 + 520 * walk}
        y={FLOOR_Y}
        scale={1.7}
        shirt={suit ? "#5b6472" : role.shirt}
        outfit={suit ? "suit" : role.outfit}
        tie="#2b2b2b"
        hat="cap"
        hatColor={suit ? "#5b6472" : "#1f63c6"}
        walkPhase={now > 566.0 && now < 567.4 ? now * 9 : undefined}
        expression={suit ? "neutral" : "happy"}
        heart={role ? 1 : 0}
      />
      {ROLES.map((r, i) => (
        <Tag key={r.label} x={1250 + (i - 1) * 60} y={260 + i * 110} text={r.label} size={52} color={["#4aa3a0", "#2f8f83", "#ff8a3d"][i]} scale={popAt(now, r.at)} rotate={i % 2 ? 3 : -3} />
      ))}
      <HeartCompass x={1600} y={720} s={popAt(now, 569.8)} spin={ramp(now, 569.8, 570.8, 200, 0)} />
      <Tag x={1600} y={940} text="service & love" size={46} color={RED} scale={popAt(now, 570.4)} rotate={2} />
    </Stage>
  );
};

// G — "They also report heightened spirituality. This doesn't always mean becoming traditionally religious. Many move
// away from organized religion, feeling the experience transcended any single doctrine. Spirituality becomes personal and
// universal, centered on love and interconnectedness."
export const G_Spirit: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const away = ease(ramp(now, 577.6, 579.2));
  const circle = ramp(now, 584.6, 585.6);
  const threads = ramp(now, 585.8, 586.6);
  const ring = [0, 1, 2, 3, 4, 5, 6];
  return (
    <Stage>
      <StarSky now={now} id="p5g-sky" top="#141a46" bottom="#3b2a70" />
      <Glow id="p5g-glow" x={960} y={420} r={600 * ramp(now, 572.4, 573.4)} color="#b59cff" opacity={0.5} />
      <Floor color="#231c52" />
      <g opacity={1 - circle}>
        <RuleBooks x={500 - 300 * away} y={FLOOR_Y} s={1.1 * popAt(now, 576.0)} />
        <Tag x={500 - 300 * away} y={560} text="ORGANIZED RELIGION" size={46} color="#5b6472" scale={popAt(now, 578.4)} rotate={-3} />
        <Everyman x={900 + 200 * away} y={FLOOR_Y} scale={1.7} expression="blissful" walkPhase={now > 577.6 && now < 579.2 ? now * 9 : undefined} heart={ramp(now, 583.9, 584.3)} leftArm={now > 580.5 && now < 584.4 ? 150 : 30} rightArm={now > 580.5 && now < 584.4 ? 150 : 30} />
        <Title x={1400} y={260} text="SPIRITUALITY" size={100} color="#c9b3ff" scale={popAt(now, 572.6, 10)} />
        <Tag x={560} y={420} text="beyond any single doctrine" size={46} color="#7b4bd6" scale={popAt(now, 580.7)} rotate={2} />
        <Tag x={1100} y={120} text="PERSONAL" size={52} color={RED} scale={popAt(now, 583.9)} rotate={-3} />
        <Tag x={1500} y={120} text="UNIVERSAL" size={52} color="#1f63c6" scale={popAt(now, 584.4)} rotate={3} />
      </g>
      {/* Love and interconnectedness: people linked in a circle */}
      {circle > 0 && (
        <g opacity={circle}>
          {ring.map((i) => {
            const a = (i / ring.length) * Math.PI * 2 - Math.PI / 2;
            const j = (i + 1) % ring.length;
            const b = (j / ring.length) * Math.PI * 2 - Math.PI / 2;
            return (
              <path
                key={`t${i}`}
                d={`M ${960 + Math.cos(a) * 420} ${660 + Math.sin(a) * 260 - 140} L ${960 + Math.cos(b) * 420} ${660 + Math.sin(b) * 260 - 140}`}
                stroke={GOLD}
                strokeWidth={8}
                opacity={threads}
                strokeDasharray="1 0"
              />
            );
          })}
          {ring.map((i) => {
            const a = (i / ring.length) * Math.PI * 2 - Math.PI / 2;
            return (
              <Figure
                key={i}
                x={960 + Math.cos(a) * 420}
                y={660 + Math.sin(a) * 260 + 60}
                scale={0.85}
                shirt={["#ff8a3d", "#9b59d0", "#2f9e44", "#ff6fa1", "#f5b700", "#4aa3a0", "#1f63c6"][i]}
                hair={i % 3 === 1 ? "long" : i % 3 === 2 ? "bun" : "none"}
                hairColor="#3b2a20"
                expression="happy"
                heart={threads}
              />
            );
          })}
          <path d={HEART} transform={`translate(960 600) scale(${4 * popAt(now, 585.8)})`} fill={RED} strokeWidth={4} />
          <Tag x={W / 2} y={140} text="LOVE & INTERCONNECTEDNESS" size={54} color={RED} scale={popAt(now, 585.9)} rotate={-2} />
        </g>
      )}
    </Stage>
  );
};
