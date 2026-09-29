// PART 4, sequences A–C (6:00.0 – 6:53.0): 7. WHAT SCIENCE SAYS, and the start of 8. SEEING THE IMPOSSIBLE
import React from "react";
import { random } from "remotion";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { ChapterTag, Cloud, HandText, Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Scientist } from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Battery, Lightbulb } from "../../ExtremeWealth/lib/props2";
import { FLOOR_Y, GOLD, RED, SceneProps, W, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../lib/camera";
import { StageIcon } from "../lib/icons";
import { OxygenGauge } from "../lib/props2";
import { Molecule } from "../lib/props4";
import { Glow, Soul } from "../lib/spirit";

const HEART = "M 0 12 C -34 -10 -20 -36 0 -20 C 20 -36 34 -10 0 12 Z";

// A — "These stories carry profound emotional weight, but to medical science they present an impossible contradiction.
// How can the mind be most lucid when the brain is shutting down?"
export const A_Contradiction: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const drain = ramp(now, 368.5, 369.6);
  const lucid = ramp(now, 367.6, 368.0);
  return (
    <Stage>
      <Gradient id="p4a-bg" top="#dfe8ff" bottom="#b9c9f0" />
      <Floor color="#8e9ab8" />
      <Scientist x={330} y={FLOOR_Y} scale={1.7} expression={now > 365.0 ? "shock" : "neutral"} leftArm={now > 365 ? 160 : 30} rightArm={now > 365 ? 160 : 30} />
      <Tag x={330} y={250} text="MEDICAL SCIENCE" size={48} color="#1f63c6" scale={popAt(now, 363.4)} rotate={-3} />
      {/* The emotional weight */}
      <g transform={`translate(760 ${560 + 60 * ease(ramp(now, 361.6, 362.2))})`} opacity={ramp(now, 366.4, 366.8, 1, 0)}>
        <path d={HEART} transform={`scale(${6 * popAt(now, 360.6)})`} fill={RED} strokeWidth={4} />
        <HandText x={0} y={170} text="emotional weight" size={46} color={RED} scale={popAt(now, 361.5)} />
      </g>
      <Title x={960} y={330} text="?!" size={170} color={RED} scale={popAt(now, 365.0, 9) * ramp(now, 366.4, 366.8, 1, 0)} rotate={-8} />
      <Tag x={960} y={500} text="IMPOSSIBLE CONTRADICTION" size={52} color={RED} scale={popAt(now, 365.3) * ramp(now, 366.4, 366.8, 1, 0)} rotate={2} />
      {/* Lucid mind vs. a brain shutting down */}
      <Brain x={1300} y={FLOOR_Y} scale={1.6 * popAt(now, 366.8)} mood={drain > 0.5 ? "worried" : "happy"} drain={drain * 0.8} />
      <Glow id="p4a-bulb" x={1300} y={230} r={220 * lucid} color="#fff1a8" />
      <Lightbulb x={1300} y={230} s={1.4 * popAt(now, 367.6)} on={1} />
      <Tag x={1300} y={80} text="MIND: MOST LUCID" size={46} color="#b8860b" scale={popAt(now, 367.8)} rotate={-2} />
      <Battery x={1680} y={560} level={1 - 0.9 * drain} label="brain" s={1.1 * popAt(now, 368.4)} />
      <Tag x={1680} y={380} text="SHUTTING DOWN" size={44} color={RED} scale={popAt(now, 368.8)} rotate={3} />
      <ChapterTag now={now} at={360.3} label="7. WHAT SCIENCE SAYS" color="#1f63c6" hold={3.0} />
    </Stage>
  );
};

// B — the brain-based theories: lack of oxygen, endorphins, the temporal lobe, DMT
const PANELS = [
  { x: 330, at: 372.8, label: "LACK OF OXYGEN", color: "#6fd3ff" },
  { x: 750, at: 377.5, label: "ENDORPHINS", color: "#ff8fb1" },
  { x: 1170, at: 382.6, label: "TEMPORAL LOBE", color: "#ffd27a" },
  { x: 1590, at: 386.9, label: "DMT", color: "#c9b3ff" },
];
export const B_Theories: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const all = ramp(now, 392.8, 393.4);
  const halluc = popAt(now, 395.8, 12);
  const current = [...PANELS].reverse().findIndex((p) => now >= p.at);
  const idx = current < 0 ? -1 : PANELS.length - 1 - current;
  const mood = idx === 0 ? "happy" : idx === 1 ? "happy" : idx === 2 ? "shock" : idx === 3 ? "shock" : "neutral";
  return (
    <Stage>
      <Gradient id="p4b-bg" top="#2b2f6e" bottom="#15173a" />
      <Floor color="#23265a" />
      <Tag x={W / 2} y={70} text="SEVERAL THEORIES" size={52} color="#1f63c6" scale={popAt(now, 370.9)} rotate={-2} />
      {PANELS.map((p, i) => {
        const pop = popAt(now, p.at, 14);
        const active = idx === i || all > 0;
        return (
          <g key={p.label} transform={`translate(${p.x} 330) scale(${pop})`} opacity={active ? 1 : 0.55}>
            {all > 0 && <rect x={-200} y={-170} width={400} height={340} rx={30} fill="#fff1a8" stroke="none" opacity={0.5 * all} />}
            <rect x={-180} y={-150} width={360} height={300} rx={20} fill={p.color} strokeWidth={7} />
            <HandText x={0} y={110} text={p.label} size={42} />
            {i === 0 && (
              <>
                <OxygenGauge x={-80} y={50} s={0.55} level={0.2} />
                <StageIcon stage="tunnel" x={70} y={-30} s={0.8} />
              </>
            )}
            {i === 1 &&
              [0, 1, 2, 3, 4, 5, 6].map((b) => (
                <circle key={b} cx={-120 + b * 40} cy={40 - ((now * 60 + b * 30) % 140)} r={14 + (b % 3) * 5} fill={WHITE} strokeWidth={4} opacity={0.9} />
              ))}
            {i === 2 && (
              <>
                <Brain x={0} y={70} scale={0.55} mood="shock" />
                <path d="M 90 -110 L 60 -50 L 100 -50 L 70 10" stroke={GOLD} strokeWidth={10} />
              </>
            )}
            {i === 3 && <Molecule x={-50} y={-10} s={0.9} spin={now * 30} />}
          </g>
        );
      })}
      {/* The brain tries each one */}
      <g transform={`translate(0 ${Math.sin(now * 3) * 6})`}>
        <Brain x={960} y={FLOOR_Y} scale={1.25} mood={mood} leftArm={idx >= 2 ? 150 : 40} rightArm={idx >= 2 ? 150 : 40} />
      </g>
      {idx === 3 &&
        now < 392.4 &&
        new Array(10).fill(true).map((_, i) => (
          <Sparkle key={i} x={640 + random(`dm${i}`) * 640} y={560 + random(`dn${i}`) * 300} size={20} now={now} phase={i} color={["#ff8fb1", "#6fd3ff", GOLD][i % 3]} />
        ))}
      <Tag x={560} y={600} text="BRAIN-BASED" size={56} color="#1f63c6" scale={popAt(now, 393.6)} rotate={-3} />
      <Cloud x={1480} y={680} scale={0.8 * halluc} />
      <HandText x={1480} y={686} text={"inside\nthe brain"} size={48} scale={halluc} />
      <circle cx={1180} cy={820} r={14} fill={WHITE} opacity={halluc} />
      <circle cx={1260} cy={770} r={20} fill={WHITE} opacity={halluc} />
      <Stamp now={now} at={396.8} x={1480} y={900} text="HALLUCINATION?" size={56} />
      <Scientist x={140} y={FLOOR_Y} scale={1.5} rightArm={idx >= 0 ? 120 : 40} expression="neutral" talking={now > 370.1 && now < 371.8} />
    </Stage>
  );
};

// C — "But here's where it gets really weird, and where these theories face their biggest challenge: veridical
// perception. Cases where individuals during the out-of-body state supposedly witness real events they couldn't have
// seen through normal senses, which are later verified."
export const C_Veridical: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const see = ramp(now, 407.6, 408.6);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [398.4, 1, 960, 540],
          [404.6, 1, 960, 540],
          [406.0, 1.1, 1000, 520],
        ]}
      >
        <Gradient id="p4c-bg" top="#1d2a5a" bottom="#0c1433" />
        <path d="M 760 -80 L 520 1160 L 1400 1160 L 1160 -80 Z" fill="#fff1c2" stroke="none" opacity={0.12} />
        <Floor color="#1b2248" />
        <Title x={W / 2} y={200} text="VERIDICAL PERCEPTION" size={100} color={GOLD} scale={popAt(now, 403.4, 10)} />
        <Tag x={W / 2} y={330} text="seeing real things you couldn't have seen" size={44} color="#1d2a5a" scale={popAt(now, 404.0) * ramp(now, 406.2, 406.5, 1, 0)} />
        {/* A wall between the soul and a real event */}
        <rect x={880} y={380} width={60} height={570} fill="#8e9ab8" strokeWidth={6} opacity={popAt(now, 405.2)} />
        <Soul id="p4c-soul" x={520} y={880 + Math.sin(now * 2) * 8} scale={1.35} opacity={ramp(now, 405.0, 405.5)} expression={see > 0 ? "shock" : "neutral"} />
        <path d="M 600 520 Q 900 420 1300 600" stroke="#6fd3ff" strokeWidth={8} strokeDasharray="18 16" opacity={see} />
        <g opacity={ramp(now, 407.8, 408.4)}>
          <Glow id="p4c-event" x={1400} y={640} r={240} color="#fff1a8" />
          <path d="M 1340 700 L 1460 700 L 1440 600 L 1360 600 Z" fill="#ff8fb1" strokeWidth={6} />
          <HandText x={1400} y={780} text="a real event" size={46} color={WHITE} />
        </g>
        <g transform={`translate(1650 360) scale(${popAt(now, 410.3)})`}>
          <path d="M -90 0 Q 0 -70 90 0 Q 0 70 -90 0 Z" fill={WHITE} strokeWidth={7} />
          <circle r={28} fill="#1f63c6" />
          <path d="M -100 60 L 100 -60" stroke={RED} strokeWidth={14} />
          <HandText x={0} y={110} text="normal senses" size={40} color={WHITE} />
        </g>
      </Shot>
      <Stamp now={now} at={412.1} x={1250} y={600} text="VERIFIED" size={90} color="#2f9e44" />
      <ChapterTag now={now} at={398.5} label="8. SEEING THE IMPOSSIBLE" color="#ff8a3d" hold={3.4} />
    </Stage>
  );
};
