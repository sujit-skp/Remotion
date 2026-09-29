// PART 2, section 5 — THE HAPPINESS QUESTION (2:34.8 – 3:21.0). Five continuous sets.
import React from "react";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Meadow, NightRoom, Stormy } from "../../ExtremeWealth/lib/backgrounds2";
import { Arrow, ChapterTag, Cloud, Draw, HandText, Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Everyman, Figure, Scientist } from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Battery, Bed, Bill, Confetti, MoneyChart, StormCloud, WallClock, Weight } from "../../ExtremeWealth/lib/props2";
import { Clipboard } from "../../ExtremeWealth/lib/props3";
import { FLOOR_Y, GREEN, H, INK, RED, SceneProps, W, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { track } from "../lib/p1-props";
import { Chain, Platform, Signpost } from "../lib/p2-props";

// R — "But before we get to the creepy part, let's answer the question everyone actually asks: does money make you
// happy? And the answer is yes — right up until it stops."
const CROWD = ["#e8372c", "#2f9e44", "#ff8a3d", "#7b4bd6", "#1f63c6"];
export const R_Happy: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const shove = ramp(now, 157.1, 157.6, 0, 1000);
  const board = ease(ramp(now, 160.6, 161.0));
  const yes = now > 161.71;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [154.8, 1, 960, 540],
          [160.5, 1, 960, 540],
          [161.2, 1.04, 1000, 560],
        ]}
      >
        <Gradient id="ew2p2-q2" top="#d6f0ff" bottom="#b3e0ff" />
        <Floor color="#8fbfe0" />
        <g transform={`translate(${shove} 0)`}>
          <Brain x={1200} y={FLOOR_Y} scale={1.4 * popAt(now, 155.83)} mood="scared" leftArm={150} rightArm={150} />
          <HandText x={1200} y={450} text="the creepy part" size={50} color="#7b4bd6" opacity={popAt(now, 156.0)} />
        </g>
        <HandText x={680} y={330} text="not yet…" size={60} scale={popAt(now, 156.3)} opacity={ramp(now, 157.2, 157.4, 1, 0)} rotate={-6} />
        {CROWD.map((c, i) => {
          const x = 800 + i * 220;
          return (
            <g key={c} opacity={ramp(now, 160.85, 160.95, 1, 0)}>
              <Figure x={x} y={FLOOR_Y} scale={1.2 * popAt(now, 159.25 + i * 0.08)} shirt={c} rightArm={150} expression="happy" blinkOffset={i * 17} />
              <Title x={x + 20} y={500} text="?" size={80} color={WHITE} scale={popAt(now, 159.5 + i * 0.08)} />
            </g>
          );
        })}
        <g transform={`translate(0 ${-1300 * (1 - board)})`}>
          <MoneyChart x={840} y={930} w={840} h={500} progress={ramp(now, 161.25, 163.0)} flatHighlight={ramp(now, 163.4, 163.7)} />
          <Tag x={1450} y={760} text="…until it stops" size={52} color={RED} scale={popAt(now, 163.48)} rotate={-3} />
        </g>
        <Everyman
          x={380}
          y={FLOOR_Y}
          scale={1.7}
          talking={now > 157.4 && now < 160.4}
          expression={now > 163.5 ? "worried" : yes ? "grin" : "smug"}
          rightArm={now > 156.0 && now < 157.3 ? 110 : yes && now < 163.5 ? 150 : 30}
          leftArm={yes && now < 163.5 ? 150 : 30}
        />
        <Stamp now={now} at={161.71} x={400} y={240} text="YES" size={110} color={GREEN} rotate={-10} />
      </Shot>
      <Title x={W / 2} y={170} text="DOES MONEY MAKE YOU HAPPY?" size={84} color={WHITE} scale={popAt(now, 159.79) * ramp(now, 161.2, 161.4, 1, 0)} />
      <ChapterTag now={now} at={155.0} label="DOES MONEY BUY HAPPINESS?" color={GREEN} hold={3} />
    </Stage>
  );
};

// S — "If you're poor, money is basically all you can think about. Not because you're greedy, but because financial
// stress is one of the most corrosive forces a human brain can experience."
export const S_Stress: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const storm = ramp(now, 169.6, 170.1);
  const thought = ramp(now, 169.6, 170.0, 1, 0);
  const corrode = now > 171.52;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [164.4, 1, 960, 540],
          [169.4, 1, 960, 540],
          [170.4, 1.05, 1050, 560],
        ]}
      >
        <Stormy now={now} />
        <g opacity={thought}>
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={620 + i * 70} cy={420 - i * 60} r={(12 + i * 8) * popAt(now, 164.8 + i * 0.1)} fill={WHITE} />
          ))}
          <Cloud x={1150} y={330} scale={1.4 * popAt(now, 165.2)} />
          {[0, 1, 2, 3].map((i) => {
            const a = now * 1.4 + i * 1.57;
            return <Bill key={i} x={1150 + Math.cos(a) * 150} y={330 + Math.sin(a) * 60} s={0.7 * popAt(now, 165.67 + i * 0.25)} rotate={Math.sin(a) * 18} />;
          })}
          <Tag x={1150} y={620} text="NOT greedy" size={56} color={GREEN} scale={popAt(now, 168.76)} rotate={-3} />
        </g>
        <Brain
          x={1400}
          y={FLOOR_Y}
          scale={1.5 * popAt(now, 170.2)}
          mood={corrode ? "scared" : "worried"}
          drain={ramp(now, 171.5, 173.3, 0, 0.75)}
          cracks={ramp(now, 172.0, 173.5, 0, 0.5)}
          leftArm={corrode ? 150 : 40}
          rightArm={corrode ? 150 : 40}
        />
        <g opacity={storm}>
          <StormCloud x={1400} y={230} s={1.3 * popAt(now, 169.94)} now={now} label="FINANCIAL STRESS" />
        </g>
        <Tag x={1780} y={470} text="corrosive" size={56} color={RED} scale={popAt(now, 171.52)} rotate={4} />
        <Everyman
          x={460}
          y={FLOOR_Y}
          scale={1.7}
          expression={corrode ? "sad" : "worried"}
          rightArm={160 + Math.sin(now * 6) * 5}
          leftArm={30}
        />
      </Shot>
    </Stage>
  );
};

// S2 — "It occupies your thoughts, keeps you awake, and quite literally narrows your thinking."
export const S2_Night: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hole = now < 178.0 ? 1500 - 1170 * ease(ramp(now, 177.46, 178.0)) : 330 * ramp(now, 178.2, 178.7, 1, 0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [174.1, 1, 960, 540],
          [178.0, 1.15, 760, 580],
        ]}
      >
        <NightRoom />
        <Bed x={760} s={1.25} />
        {[0, 1, 2].map((i) => {
          const a = now * 1.6 + (i * Math.PI * 2) / 3;
          return <Bill key={i} x={480 + Math.cos(a) * 240} y={430 + Math.sin(a) * 70} s={0.65 * popAt(now, 174.44 + i * 0.15)} rotate={Math.sin(a) * 15} />;
        })}
        <WallClock x={1470} y={640} hour={3} minute={0} />
        <Tag x={1470} y={790} text="3 AM" size={56} scale={popAt(now, 176.11)} />
        <defs>
          <mask id="ew2p2-tunnel">
            <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={WHITE} stroke="none" />
            <circle cx={480} cy={600} r={hole} fill="#000" stroke="none" />
          </mask>
        </defs>
        <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={INK} stroke="none" mask="url(#ew2p2-tunnel)" opacity={ramp(now, 177.4, 177.6)} />
      </Shot>
      <Title x={1300} y={860} text="NARROWED" size={90} color={RED} scale={popAt(now, 177.8)} opacity={ramp(now, 178.4, 178.6, 1, 0)} />
    </Stage>
  );
};

// T — "You get worse at long-term decisions because your brain is spending all its bandwidth on surviving the next bill."
export const T_Bandwidth: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const iris = ramp(now, 178.7, 179.3, 0, 1700);
  const fog = ramp(now, 180.5, 181.2);
  const hit = 185.2;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [178.7, 1.1, 900, 560],
          [180.2, 1, 960, 540],
        ]}
      >
        <Stormy now={now} />
        <g opacity={1 - fog * 0.7}>
          <Signpost x={1660} text="FUTURE →" s={popAt(now, 179.9)} />
          <Tag x={1660} y={470} text="long-term plans" size={40} scale={popAt(now, 180.1)} />
        </g>
        <Cloud x={1660 - (1 - fog) * 500} y={600} scale={1.3 * fog} fill="#c1c7cf" stroke="none" />
        <Brain x={620} y={FLOOR_Y} scale={1.6} mood={now > hit ? "shock" : "worried"} leftArm={now > hit ? 150 : 100} rightArm={now > hit ? 150 : 100} />
        <Battery x={1150} y={300} level={ramp(now, 182.2, 184.4, 1, 0.04)} label="bandwidth" s={popAt(now, 181.72)} />
        <Bill x={930} y={700} s={1.3 * popAt(now, hit, 10)} rotate={8} label="NEXT BILL" />
        <Arrow from={[1070, 440]} to={[980, 570]} progress={ramp(now, hit + 0.1, hit + 0.35)} color={RED} />
        <defs>
          <mask id="ew2p2-iris">
            <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={WHITE} stroke="none" />
            <circle cx={620} cy={620} r={iris} fill="#000" stroke="none" />
          </mask>
        </defs>
        {iris < 1690 && <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={INK} stroke="none" mask="url(#ew2p2-iris)" />}
      </Shot>
    </Stage>
  );
};

// U — "So when income rises out of that zone, something real happens. The fear recedes. You can breathe. That's not
// luxury — that's the removal of pain, and pain removed is happiness gained. Up to this point, the research is
// unanimous: money buys happiness, and it does it well."
const SCIENTISTS = [
  { x: 960, shirt: "#e8372c" },
  { x: 1300, shirt: "#2f9e44" },
  { x: 1640, shirt: "#1f63c6" },
];
export const U_Relief: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const rise = ease(ramp(now, 186.3, 187.6)) - ease(ramp(now, 195.3, 195.8));
  const top = FLOOR_Y - 170 * rise;
  const warm = ramp(now, 186.6, 188.6);
  const fear = ease(ramp(now, 189.8, 190.5));
  const fly = ramp(now, 192.67, 193.3);
  const breath = 1 + Math.max(0, Math.sin((now - 190.96) * 4)) * 0.05 * ramp(now, 190.96, 191.1) * ramp(now, 191.8, 192.0, 1, 0);
  const hop = -Math.abs(Math.sin((now - 194.8) * 7)) * 50 * ramp(now, 194.8, 195.0) * ramp(now, 195.2, 195.3, 1, 0);
  const me = track(now, [
    [195.9, 760],
    [196.7, 420],
  ]);
  const nod = now > 198.6 ? Math.sin(now * 8) * 5 : 0;
  const thumbs = now > 200.6;
  const titlesOut = ramp(now, 195.3, 195.6, 1, 0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [185.7, 1, 960, 540],
          [189.4, 1, 960, 540],
          [190.2, 1.08, 900, 540],
          [194.6, 1.08, 900, 540],
          [195.6, 1, 960, 540],
        ]}
      >
        <Meadow now={now} warm={warm} />
        <Tag x={330} y={880} text="stress zone" size={46} color={RED} scale={popAt(now, 185.9) * ramp(now, 186.4, 187.0, 1, 0)} />
        <Arrow from={[1180, 900]} to={[1180, 640]} bend={0} progress={ramp(now, 186.4, 186.9) * ramp(now, 188.2, 188.5, 1, 0)} color={GREEN} width={10} />
        <Platform x={820} w={520} top={top} />
        {/* The weight of pain, chained to his ankle */}
        {fly < 1 && (
          <g>
            {fly <= 0 && <Chain x1={790} y1={top - 30} x2={960} y2={top - 60} />}
            <Weight x={1000 + fly * 900} y={top - 30 - fly * 800} s={0.75} label="PAIN" />
          </g>
        )}
        <g opacity={1 - fear} transform={`translate(${-fear * 500} ${-fear * 250}) `}>
          <StormCloud x={760} y={110} s={0.8 * (1 - fear * 0.5)} now={now} label="FEAR" />
        </g>
        <g transform={`translate(${me.v} ${top}) scale(${breath}) translate(${-me.v} ${-top})`}>
          <Everyman
            x={me.v}
            y={top + hop}
            scale={1.7}
            facing={me.moving ? -1 : 1}
            walkPhase={me.moving ? now * 9 : undefined}
            expression={now < 187.4 ? "worried" : now < 190.0 ? "neutral" : now < 193.8 ? "happy" : "grin"}
            leftArm={now > 190.96 && now < 192.0 ? 120 : now > 193.8 && now < 195.4 ? 150 : now > 200.8 ? 150 : 30}
            rightArm={now > 190.96 && now < 192.0 ? 120 : now > 193.8 && now < 195.4 ? 150 : now > 200.8 ? 150 : 30}
          />
        </g>
        <HandText x={1250} y={420} text="ahhh…" size={70} color="#2f7a3a" scale={popAt(now, 190.96)} opacity={ramp(now, 192.3, 192.5, 1, 0)} />
        <Tag x={330} y={420} text="luxury?" size={52} scale={popAt(now, 192.1) * titlesOut} />
        <Draw d="M 240 420 L 420 420" progress={ramp(now, 192.3, 192.5) * titlesOut} stroke={RED} strokeWidth={10} />
        {/* The scientists */}
        {SCIENTISTS.map((sc, i) => {
          const walk = track(now, [
            [196.0 + i * 0.15, 2150 + i * 150],
            [197.1 + i * 0.15, sc.x],
          ]);
          return (
            <g key={sc.x} transform={`rotate(${nod} ${sc.x} ${FLOOR_Y})`}>
              <Scientist
                x={walk.v}
                y={FLOOR_Y}
                scale={1.55}
                shirt={sc.shirt}
                facing={-1}
                walkPhase={walk.moving ? now * 9 : undefined}
                rightArm={95}
                rightItem={<Clipboard />}
                leftArm={thumbs ? 150 : 30}
                expression={thumbs ? "grin" : "happy"}
                blinkOffset={i * 23}
              />
            </g>
          );
        })}
        {thumbs && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={900 + i * 250} y={300 + (i % 2) * 60} size={28} now={now} phase={i} color={WHITE} />)}
      </Shot>
      <Title x={1400} y={330} text={"SOMETHING\nREAL HAPPENS"} size={84} color={WHITE} scale={popAt(now, 188.36)} opacity={ramp(now, 189.5, 189.7, 1, 0)} />
      <Title x={1350} y={300} text="PAIN, REMOVED" size={90} color={WHITE} scale={popAt(now, 192.9)} opacity={ramp(now, 193.8, 193.9, 1, 0)} />
      <Title x={1350} y={300} text={"PAIN REMOVED =\nHAPPINESS GAINED"} size={84} color={WHITE} scale={popAt(now, 193.84)} opacity={titlesOut} />
      {now < 195.6 && <Confetti now={now} start={194.81} />}
      <Stamp now={now} at={198.52} x={1300} y={230} text="UNANIMOUS" size={90} color={GREEN} rotate={-6} />
      <Tag x={1300} y={380} text="money buys happiness ✓" size={54} color={GREEN} scale={popAt(now, 199.36)} />
    </Stage>
  );
};
