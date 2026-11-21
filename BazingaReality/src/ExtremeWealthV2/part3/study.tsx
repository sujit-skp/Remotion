// PART 3 (v2), sequences A–D (3:21.0 – 4:03.0): 6. THE TURN — the line flattens, the Brickman study.
// Each sequence is one continuous set; the camera moves between beats instead of cutting.
import React from "react";
import { Carnival } from "../../ExtremeWealth/lib/props3";
import { Bubble, ChapterTag, HandText, Sparkle, Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Everyman, Figure, Scientist } from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Calendar, Confetti, MoneyChart } from "../../ExtremeWealth/lib/props2";
import { Clipboard, Coffee, GiantCheck, HappyMeter, JackpotSign, SeatedFigure, Snowflakes, Sweat, Wheelchair } from "../../ExtremeWealth/lib/props3";
import { BLUE, FLOOR_Y, GOLD, GREEN, ORANGE, PURPLE, RED, SceneProps, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { LabRoom, Room, SplitRoom, SunWindow, Wash } from "../lib/p3-props";

const BRICKMAN_SHIRT = "#8d5a3b";

// A — "But then something strange happens. The line flattens. There's a famous study from 1978 by a
// psychologist named Philip Brickman, and I want you to hear how cold this one is."
export const A_Flattens: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  // The chart shrinks into a poster pinned at the top right
  const shrink = ease(ramp(now, 203.9, 204.7));
  const cs = 1 - 0.6 * shrink;
  const cx = 780 + (1600 - 780) * shrink;
  const cy = 575 + (225 - 575) * shrink;
  const walk = ease(ramp(now, 205.9, 207.0));
  const walking = now > 205.9 && now < 207.0;
  const bX = -220 + (640 + 220) * walk;
  const cold = ramp(now, 209.4, 209.8);
  const shiver = cold > 0 ? Math.sin(now * 55) * 5 * cold : 0;
  const shocked = now >= 202.9 && now < 204.7;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [201.0, 1.2, 900, 560],
          [202.3, 1.2, 900, 560],
          [202.95, 1.45, 1150, 420],
          [203.85, 1.45, 1150, 420],
          [204.7, 1, 960, 540],
          [208.3, 1, 960, 540],
          [210.4, 1.08, 900, 560],
        ]}
      >
        <LabRoom />
        <g transform={`translate(${cx} ${cy}) scale(${cs}) translate(-780 -575)`}>
          <MoneyChart x={330} y={820} w={900} h={520} progress={ramp(now, 201.0, 202.6, 0.62, 1)} flatHighlight={ramp(now, 202.9, 203.2)} />
        </g>
        {shrink > 0.95 && <circle cx={1600} cy={100} r={12} fill={RED} />}
        <Title x={1130} y={320} text="1978" size={170} color="#c9a26b" scale={popAt(now, 205.45)} rotate={-4} />
        <Scientist
          x={bX}
          y={FLOOR_Y}
          scale={1.7}
          shirt={BRICKMAN_SHIRT}
          walkPhase={walking ? now * 9 : undefined}
          rightArm={95}
          rightItem={<Clipboard />}
          expression={now > 208.3 ? "smug" : "happy"}
        />
        <HandText x={640} y={255} text="psychologist" size={44} color={PURPLE} scale={popAt(now, 206.2)} />
        <Tag x={640} y={330} text="Philip Brickman" size={52} scale={popAt(now, 206.9)} />
        <Everyman
          x={1580 + shiver}
          y={FLOOR_Y}
          scale={1.65}
          facing={-1}
          expression={shocked ? "shock" : cold > 0 ? "worried" : "neutral"}
          leftArm={shocked ? 150 : 30}
          rightArm={shocked ? 150 : 30}
          crossedArms={cold > 0}
        />
        <Wash color="#9fd3ff" opacity={0.3 * cold} />
      </Shot>
      <Title x={960} y={130} text="THE LINE FLATTENS" size={90} color={RED} scale={popAt(now, 203.0)} opacity={ramp(now, 204.0, 204.3, 1, 0)} />
      <ChapterTag now={now} at={204.3} label="THE HEDONIC TREADMILL" color={PURPLE} hold={3} />
      <Snowflakes now={now} start={209.45} count={22} />
      <Title x={1150} y={730} text="COLD." size={140} color={BLUE} scale={popAt(now, 209.5, 9)} rotate={-3} />
    </Stage>
  );
};

// B — "His team studied lottery winners, people who'd suddenly come into life changing money, and compared
// them to people who've been paralyzed in accidents. What they found is one of the most uncomfortable results in psychology."
export const B_TwoGroups: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const party = now > 211.6 && now < 215.3;
  const jump = party ? Math.abs(Math.sin((now - 211.6) * 5.5)) * 40 : 0;
  const walk = ease(ramp(now, 218.7, 219.7));
  const bX = -220 + (960 + 220) * walk;
  const shock = now >= 220.05;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [210.4, 1.55, 560, 580],
          [215.0, 1.55, 560, 580],
          [215.9, 1.55, 1370, 580],
          [217.7, 1.55, 1370, 580],
          [218.6, 1, 960, 540],
        ]}
      >
        <SplitRoom />
        <defs>
          <clipPath id="ew2p3-left">
            <rect x={-80} y={-80} width={1040} height={1240} />
          </clipPath>
        </defs>
        <g clipPath="url(#ew2p3-left)">
          <Confetti now={now} start={211.7} count={34} />
        </g>
        <HandText x={480} y={330} text="lottery winners" size={64} color="#c2185b" scale={popAt(now, 211.6)} />
        <Figure
          x={330}
          y={FLOOR_Y - jump}
          scale={1.6}
          shirt={GREEN}
          expression={party ? "grin" : "happy"}
          leftArm={party ? 150 : 40}
          rightArm={party ? 150 : 40}
        />
        <GiantCheck x={720} y={610} s={0.62 * popAt(now, 212.7)} />
        <Tag x={700} y={450} text="life-changing money" size={40} scale={popAt(now, 214.0)} rotate={-3} />
        <HandText x={1440} y={330} text="accident victims" size={64} color={BLUE} scale={popAt(now, 216.1)} />
        <Wheelchair x={1480} s={1.05} />
        <SeatedFigure x={1470} s={1.05} shirt="#7b4bd6" mood="sad" />
        {now > 218.6 && (
          <Scientist
            x={bX}
            y={FLOOR_Y}
            scale={1.6}
            shirt={BRICKMAN_SHIRT}
            walkPhase={now < 219.7 ? now * 9 : undefined}
            rightArm={shock ? 150 : 95}
            leftArm={shock ? 150 : 30}
            rightItem={shock ? undefined : <Clipboard />}
            expression={shock ? "shock" : "neutral"}
          />
        )}
        <Sweat x={1030} y={440} s={popAt(now, 220.4)} />
        <Sweat x={880} y={470} s={popAt(now, 220.6)} />
      </Shot>
      <Title x={960} y={190} text="UNCOMFORTABLE" size={96} color={RED} scale={popAt(now, 220.1)} rotate={-3} />
    </Stage>
  );
};

// C — "A year later, the lottery winners were not meaningfully happier than they'd been before they won.
// Some actually reported taking less pleasure in everyday things, a warm coffee, a conversation with a friend,
// because everything now had to compete with the high of winning the jackpot."
export const C_LessPleasure: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hope = ramp(now, 223.4, 223.9) * ramp(now, 224.1, 224.4, 1, 0.04);
  const out = ease(ramp(now, 227.3, 227.9));
  const friendWalk = ease(ramp(now, 231.3, 232.1));
  const fX = 2150 + (1150 - 2150) * friendWalk;
  const jackpot = popAt(now, 233.45, 14);
  const meh = now >= 232.5;
  const dream = now >= 235.2;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [221.9, 1.45, 600, 560],
          [222.8, 1.45, 600, 560],
          [223.6, 1, 960, 540],
          [230.2, 1, 960, 540],
          [230.9, 1.35, 860, 580],
          [232.9, 1.35, 860, 580],
          [233.6, 1, 960, 540],
        ]}
      >
        <Carnival now={now} />
        <Calendar x={240} y={400} s={0.95 * popAt(now, 222.3)} text="+1" sub="year later" />
        <g transform={`translate(${1200 * out} 0)`} opacity={1 - out}>
          <HappyMeter x={1180} y={560} value={0.5} label="before" s={popAt(now, 223.0)} />
          <HappyMeter x={1600} y={560} value={0.52 + 0.43 * hope} label="a year later" s={popAt(now, 223.3)} />
          <Tag x={1390} y={790} text="not meaningfully happier" size={50} color={RED} scale={popAt(now, 224.2)} />
        </g>
        <Title x={1250} y={330} text="LESS PLEASURE" size={110} color={WHITE} scale={popAt(now, 228.85)} opacity={ramp(now, 230.4, 230.7, 1, 0)} />
        <Figure
          x={600}
          y={FLOOR_Y}
          scale={1.7}
          shirt={GREEN}
          expression={dream ? "happy" : meh ? "sad" : "neutral"}
          facing={dream ? 1 : -1}
          rightArm={now > 230.75 ? 85 : 30}
          rightItem={now > 230.75 ? <Coffee x={20} y={-10} s={popAt(now, 230.75)} now={now} /> : undefined}
        />
        <Figure
          x={fX}
          y={FLOOR_Y}
          scale={1.6}
          shirt={ORANGE}
          hair="long"
          hairColor="#6d4c2f"
          facing={-1}
          walkPhase={now > 231.3 && now < 232.1 ? now * 9 : undefined}
          talking={now > 232.0 && now < 232.9}
          expression="happy"
          leftArm={now > 232.0 && now < 233.0 ? 70 : 30}
        />
        <Bubble x={400} y={330} w={200} h={110} tx={540} ty={440} text="meh." size={54} scale={popAt(now, 232.5) * ramp(now, 233.4, 233.7, 1, 0)} />
        <g transform={`translate(0 ${(1 - jackpot) * 800})`}>{now > 233.4 && <JackpotSign x={1640} s={0.9} now={now} />}</g>
        <Tag x={760} y={250} text="everyday things" size={44} scale={popAt(now, 234.4)} rotate={-3} />
        <Title x={1130} y={300} text="VS" size={150} color={RED} scale={popAt(now, 234.5, 9)} />
        <Tag x={1640} y={300} text="the high of winning" size={44} color={GREEN} scale={popAt(now, 235.3)} rotate={3} />
        {dream && [0, 1, 2].map((i) => <Sparkle key={i} x={1440 + i * 200} y={380 + (i % 2) * 60} size={30} now={now} phase={i} color={GOLD} />)}
      </Shot>
    </Stage>
  );
};

// D — "Meanwhile, the accident victims had, against all intuition, largely drifted back to their old baseline, too."
export const D_Baseline: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const recover = ease(ramp(now, 240.2, 241.9));
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [236.7, 1.3, 980, 600],
          [237.3, 1.3, 980, 600],
          [238.2, 1, 960, 540],
          [241.4, 1, 960, 540],
          [243.0, 1.1, 1000, 540],
        ]}
      >
        <Room id="ew2p3-grey" top="#c9d1de" bottom="#aab6c8" floor="#8796ad" />
        <g opacity={recover}>
          <Room id="ew2p3-blue" top="#e3f0ff" bottom="#bcd8ff" floor="#9ab8e0" stripe="#8aa8d4" />
        </g>
        <SunWindow id="ew2p3-win" x={300} y={260} rise={recover} />
        <Wheelchair x={620} s={1.15} />
        <SeatedFigure x={610} s={1.15} shirt="#7b4bd6" mood={recover > 0.7 ? "happy" : recover > 0.2 ? "neutral" : "sad"} />
        <HappyMeter x={1350} y={600} value={0.14 + 0.36 * recover} baseline={now > 241.6 ? 0.5 : undefined} s={1.3} />
        <Tag x={1350} y={250} text="against all intuition" size={48} scale={popAt(now, 238.8)} rotate={-2} />
        <Tag x={1350} y={800} text="back to baseline" size={52} color={BLUE} scale={popAt(now, 241.8)} />
      </Shot>
    </Stage>
  );
};
