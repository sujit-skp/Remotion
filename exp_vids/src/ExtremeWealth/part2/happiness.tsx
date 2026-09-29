// Section 5 — THE HAPPINESS QUESTION (2:34.8 – 3:21.0)
import React from "react";
import { Brain } from "../lib/Brain";
import { Floor, Gradient } from "../lib/backgrounds";
import { Meadow, NightRoom, Stormy } from "../lib/backgrounds2";
import { Arrow, ChapterTag, Cloud, Draw, HandText, Stage, Stamp, Title } from "../lib/draw";
import { Everyman, Figure, Scientist } from "../lib/Figure";
import { Tag } from "../lib/props";
import { Battery, Bed, Bill, Confetti, MoneyChart, StormCloud, WallClock, Weight } from "../lib/props2";
import { FLOOR_Y, GREEN, INK, RED, SceneProps, WHITE, popAt, ramp, useNow } from "../lib/theme";

// "But before we get to the creepy part, let's answer the question everyone actually asks"
export const P2S13Question: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const shove = ramp(now, 157.3, 157.8, 0, 900);
  return (
    <Stage>
      <Gradient id="q2-bg" top="#d6f0ff" bottom="#b3e0ff" />
      <Floor color="#8fbfe0" />
      <Everyman x={420} y={FLOOR_Y} scale={1.55} rightArm={now > 155.3 ? 120 : 30} expression="smug" talking={now > 157.4} />
      <HandText x={640} y={330} text="not yet…" size={56} scale={popAt(now, 155.6) * ramp(now, 157.2, 157.4, 1, 0)} rotate={-6} />
      <g transform={`translate(${shove} 0)`}>
        <Brain x={1180} y={FLOOR_Y} scale={1.1 * popAt(now, 156.3)} mood="scared" leftArm={150} rightArm={150} />
        <HandText x={1180} y={400} text="the creepy part" size={46} color="#7b4bd6" opacity={popAt(now, 156.5)} />
      </g>
      {[760, 960, 1160, 1360, 1560].map((x, i) => (
        <g key={x}>
          <Figure x={x} y={FLOOR_Y} scale={0.95 * popAt(now, 158.6 + i * 0.08)} shirt={["#e8372c", "#2f9e44", "#ff8a3d", "#7b4bd6", "#1f63c6"][i]} rightArm={150} expression="happy" blinkOffset={i * 17} />
          <Title x={x + 20} y={560} text="?" size={80} color={WHITE} scale={popAt(now, 158.9 + i * 0.08)} />
        </g>
      ))}
      <ChapterTag now={now} at={155.0} label="DOES MONEY BUY HAPPINESS?" color={GREEN} hold={3} />
    </Stage>
  );
};

// "Does money make you happy? And the answer is yes, right up until it stops."
export const P2S14YesUntil: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="yes-bg" top="#fff6c7" bottom="#ffe08a" />
      <Title x={960} y={110} text="DOES MONEY MAKE YOU HAPPY?" size={84} color={WHITE} scale={popAt(now, 159.7)} />
      <g opacity={popAt(now, 160.4)}>
        <MoneyChart x={260} y={900} w={900} h={560} progress={ramp(now, 161.4, 163.9)} flatHighlight={ramp(now, 163.8, 164.1)} />
      </g>
      <Stamp now={now} at={162.4} x={1560} y={440} text="YES" size={130} color={GREEN} rotate={-10} />
      <Tag x={1560} y={700} text="…until it stops" size={52} color={RED} scale={popAt(now, 163.7)} />
    </Stage>
  );
};

// "If you're poor, money is basically all you can think about. Not because you're greedy,"
export const P2S15AllYouThink: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Stormy now={now} />
      <Everyman x={500} y={FLOOR_Y} scale={1.6} expression="worried" rightArm={160 + Math.sin(now * 6) * 5} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={660 + i * 70} cy={420 - i * 60} r={(12 + i * 8) * popAt(now, 164.8 + i * 0.1)} fill={WHITE} />
      ))}
      <Cloud x={1230} y={330} scale={1.5 * popAt(now, 165.2)} />
      <Bill x={1080} y={320} s={0.8 * popAt(now, 165.6)} rotate={-12} />
      <Bill x={1240} y={300} s={0.8 * popAt(now, 165.9)} rotate={6} />
      <Bill x={1390} y={330} s={0.8 * popAt(now, 166.2)} rotate={14} />
      <Title x={1240} y={470} text="$ $ $" size={70} color={GREEN} scale={popAt(now, 166.6)} />
      <Tag x={1240} y={720} text="NOT greedy" size={56} color={GREEN} scale={popAt(now, 168.2)} rotate={-3} />
    </Stage>
  );
};

// "but because financial stress is one of the most corrosive forces a human brain can experience."
export const P2S16Corrosive: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Stormy now={now} />
      <StormCloud x={960} y={200} s={1.25 * popAt(now, 169.3)} now={now} label="FINANCIAL STRESS" />
      <Brain x={960} y={FLOOR_Y} scale={1.45} mood={now < 171.4 ? "worried" : "scared"} drain={ramp(now, 171.4, 173.2, 0, 0.75)} cracks={ramp(now, 172.0, 173.6, 0, 0.5)} />
      <Tag x={1520} y={560} text="corrosive" size={56} color={RED} scale={popAt(now, 171.5)} rotate={4} />
    </Stage>
  );
};

// "It occupies your thoughts, keeps you awake, and quite literally narrows your thinking."
export const P2S17Awake: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const narrow = ramp(now, 178.0, 178.9);
  const hole = 1300 - narrow * 950;
  return (
    <Stage>
      <NightRoom />
      <Bed x={760} s={1.1} />
      {[0, 1, 2].map((i) => {
        const a = now * 1.6 + (i * Math.PI * 2) / 3;
        return <Bill key={i} x={560 + Math.cos(a) * 230} y={430 + Math.sin(a) * 70} s={0.6 * popAt(now, 174.5 + i * 0.12)} rotate={Math.sin(a) * 15} />;
      })}
      <WallClock x={1470} y={330} hour={3} minute={0} />
      <Tag x={1470} y={480} text="3 AM" size={52} scale={popAt(now, 176.0)} />
      <defs>
        <mask id="tunnel">
          <rect x={-80} y={-80} width={2080} height={1240} fill={WHITE} stroke="none" />
          <circle cx={560} cy={700} r={hole} fill="#000" stroke="none" />
        </mask>
      </defs>
      <rect x={-80} y={-80} width={2080} height={1240} fill={INK} stroke="none" mask="url(#tunnel)" opacity={0.92 * ramp(now, 177.9, 178.1)} />
      <Title x={1320} y={820} text="NARROWED" size={80} color={RED} scale={popAt(now, 178.3)} opacity={narrow} />
    </Stage>
  );
};

// "You get worse at long-term decisions because your brain is spending all its bandwidth on surviving the next bill."
export const P2S18Bandwidth: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Stormy now={now} />
      <g opacity={ramp(now, 180.4, 181.0, 1, 0.25)}>
        <path d={`M 1660 ${FLOOR_Y} L 1660 560`} strokeWidth={12} stroke="#8a5a3c" />
        <path d="M 1520 560 L 1780 560 L 1830 620 L 1780 680 L 1520 680 Z" fill={WHITE} />
        <HandText x={1660} y={622} text="FUTURE →" size={46} color={GREEN} />
      </g>
      <Tag x={1660} y={450} text="long-term plans" size={40} scale={popAt(now, 179.8)} />
      <Brain x={600} y={FLOOR_Y} scale={1.4} mood="worried" leftArm={100} rightArm={100} />
      <Bill x={900} y={700} s={1.2 * popAt(now, 184.3, 10)} rotate={8} label="NEXT BILL" />
      <Battery x={1150} y={330} level={ramp(now, 181.4, 183.6, 1, 0.04)} label="bandwidth" s={popAt(now, 181.2)} />
      <Arrow from={[1060, 440]} to={[930, 580]} progress={ramp(now, 184.5, 184.8)} color={RED} />
    </Stage>
  );
};

// "So when income rises out of that zone, something real happens."
export const P2S19Rises: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const rise = ramp(now, 185.8, 187.6);
  return (
    <Stage>
      <Meadow now={now} warm={ramp(now, 186.2, 188.4)} />
      <rect x={740} y={FLOOR_Y - rise * 170} width={320} height={40 + rise * 170} rx={10} fill="#9aa7b5" />
      <Everyman x={900} y={FLOOR_Y - rise * 170} scale={1.5} expression={rise > 0.6 ? "happy" : "worried"} leftArm={30 + rise * 100} rightArm={30 + rise * 100} />
      <Tag x={330} y={880} text="stress zone" size={46} color={RED} scale={1 - rise} />
      <Arrow from={[1200, 900]} to={[1200, 640]} bend={0} progress={ramp(now, 186.0, 186.5)} color={GREEN} width={10} />
      <Title x={960} y={140} text="SOMETHING REAL HAPPENS" size={84} color={WHITE} scale={popAt(now, 188.2)} />
    </Stage>
  );
};

// "The fear recedes. You can breathe. That's not luxury. That's the removal of pain."
export const P2S20Breathe: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const fly = ramp(now, 192.6, 193.3);
  const breath = 1 + Math.max(0, Math.sin((now - 190.4) * 3)) * 0.04 * ramp(now, 190.4, 190.6) * (1 - ramp(now, 191.4, 191.6));
  return (
    <Stage>
      <Meadow now={now} />
      <g transform={`translate(900 ${FLOOR_Y}) scale(${breath}) translate(-900 ${-FLOOR_Y})`}>
        <Everyman x={900} y={FLOOR_Y} scale={1.6} expression={now < 189.6 ? "worried" : "happy"} leftArm={now > 190.4 ? 120 : 30} rightArm={now > 190.4 ? 120 : 30} />
      </g>
      <Weight x={900 + fly * 500} y={360 - fly * 700} s={0.9} label="PAIN" />
      <HandText x={1250} y={420} text="ahhh…" size={70} color="#2f7a3a" scale={popAt(now, 190.6)} />
      <Tag x={420} y={380} text="luxury?" size={52} scale={popAt(now, 191.4)} />
      <Draw d="M 330 380 L 510 380" progress={ramp(now, 191.8, 192.0)} stroke={RED} strokeWidth={10} />
      <Title x={960} y={130} text="PAIN, REMOVED" size={90} color={WHITE} scale={popAt(now, 192.9)} />
    </Stage>
  );
};

// "And pain removed is happiness gained."
export const P2S21Gained: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hop = -Math.abs(Math.sin((now - 193.6) * 7)) * 50 * ramp(now, 194.6, 194.8);
  return (
    <Stage>
      <Meadow now={now} />
      <Title x={960} y={200} text={"PAIN REMOVED =\nHAPPINESS GAINED"} size={96} color={WHITE} scale={popAt(now, 193.7)} />
      <Everyman x={960} y={FLOOR_Y + hop} scale={1.6} expression="grin" leftArm={150} rightArm={150} />
      <Confetti now={now} start={194.8} />
    </Stage>
  );
};

// "Up to this point, the research is unanimous. Money buys happiness, and it does it well."
const Clipboard: React.FC = () => (
  <g transform="translate(10 -20) rotate(-8)">
    <rect x={-35} y={-45} width={70} height={90} rx={6} fill="#b06a3b" />
    <rect x={-27} y={-35} width={54} height={72} fill={WHITE} strokeWidth={3} />
    <path d="M -14 0 L -4 12 L 16 -14" stroke={GREEN} strokeWidth={6} />
  </g>
);

export const P2S22Unanimous: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const nod = Math.sin(now * 8) * 6;
  return (
    <Stage>
      <Gradient id="lab-bg" top="#ece4ff" bottom="#d4c6ff" />
      <Floor color="#b3a2e8" />
      {[480, 960, 1440].map((x, i) => (
        <g key={x} transform={`rotate(${now > 197.8 ? nod : 0} ${x} ${FLOOR_Y})`}>
          <Scientist
            x={x}
            y={FLOOR_Y}
            scale={1.4 * popAt(now, 196.2 + i * 0.25)}
            shirt={["#e8372c", "#2f9e44", "#1f63c6"][i]}
            rightArm={95}
            rightItem={<Clipboard />}
            leftArm={now > 198.6 ? 150 : 30}
            blinkOffset={i * 23}
          />
        </g>
      ))}
      <Stamp now={now} at={197.9} x={960} y={200} text="UNANIMOUS" size={90} color={GREEN} rotate={-6} />
      <Tag x={960} y={360} text="money → happiness ✓" size={54} color={GREEN} scale={popAt(now, 198.9)} />
    </Stage>
  );
};
