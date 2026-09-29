// PART 5, sequences A–D (5:59.2 – 7:07.1): THE EXPERIMENTS — Piff's candy jar, the crosswalk,
// the rigged Monopoly game and the winners who "deserved it"
import React from "react";
import { CityStreet, Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Bubble, ChapterTag, HandText, Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Everyman, Figure, Scientist } from "../../ExtremeWealth/lib/Figure";
import { Car, Tag } from "../../ExtremeWealth/lib/props";
import { Confetti, Trophy } from "../../ExtremeWealth/lib/props2";
import { Clipboard } from "../../ExtremeWealth/lib/props3";
import { Bush, Camera, Candy, CandyJar, Crosswalk, Crown, Die, GameBoard, KidsWindow, Microphone, PlayMoney, Stopwatch, Table, TestTubes } from "../../ExtremeWealth/lib/props5";
import { BLUE, FLOOR_Y, GOLD, GREEN, H, INK, PURPLE, RED, SceneProps, TITLE_FONT, W, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot } from "../../WhenYouDie/lib/camera";
import { Cross, LabShelf, Poster, Tick, during, hopY, mv } from "../lib/p5-props";

// The wealthy participant: purple suit with a gold tie
const Rich: React.FC<React.ComponentProps<typeof Figure>> = (p) => <Figure shirt="#6c4ab6" outfit="suit" tie={GOLD} {...p} />;

const out = (now: number, a: number, d = 0.3) => ramp(now, a, a + d, 1, 0);

// Lavender lab used for the candy study
const CandyLab: React.FC = () => (
  <g>
    <Gradient id="ew2p5-lab" top="#ece4ff" bottom="#d4c6ff" />
    <rect x={-80} y={FLOOR_Y - 120} width={W + 160} height={16} fill="#c3b2f2" stroke="none" />
    <LabShelf x={260} y={300} s={1.1} />
    <Poster x={700} y={250} w={200} h={150}>
      <circle cx={-40} cy={0} r={34} fill="#ff8fb1" strokeWidth={5} />
      <path d="M 10 -30 L 70 -30 M 10 0 L 70 0 M 10 30 L 50 30" strokeWidth={6} />
    </Poster>
    {/* The door frame to the room next door */}
    <rect x={1360} y={160} width={480} height={FLOOR_Y - 160} fill="#e2d6ff" strokeWidth={7} />
    <Floor color="#b3a2e8" />
  </g>
);

// A — "Here's where the actual experiments come in, and they are not subtle. Paul Piff is a psychologist who spent his
// career studying what wealth does to behavior, and his studies read like a horror movie with clipboards. In one, he
// brought people into a lab and left them alone with a jar of candy after telling them the candy was for children in the
// room next door. The wealthier participants took roughly twice as much. The candy was for kids. Twice as much."
export const A_Candy: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const horror = ramp(now, 368.4, 368.8) * out(now, 370.0, 0.5);
  const flash = ramp(now, 368.65, 368.75) * out(now, 368.75, 0.3);
  const evX = mv(now, 369.9, 371.0, 430, -260);
  const piffX = now < 372.8 ? mv(now, 362.5, 363.6, 2150, 1150) : mv(now, 372.8, 374.2, 1150, 2300);
  const piffWalk = during(now, 362.5, 363.6) || during(now, 372.8, 374.2);
  const richX = mv(now, 370.8, 372.1, -260, 560);
  const grab = ramp(now, 379.2, 380.6);
  const reach = during(now, 379.1, 380.8) ? 80 + Math.abs(Math.sin(now * 7)) * 25 : 35;
  const sad = now > 382.3;
  const extras = popAt(now, 368.9) * out(now, 370.1, 0.4);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [359.2, 1.3, 760, 560],
          [370.2, 1.3, 760, 560],
          [371.6, 1, 960, 540],
          [381.0, 1, 960, 540],
          [382.0, 1.15, 1160, 520],
          [383.6, 1.17, 1160, 520],
        ]}
      >
        <CandyLab />
        <KidsWindow x={1600} y={380} s={popAt(now, 376.4)} sad={sad} />
        <Table x={950} w={560} />
        <TestTubes x={900} y={FLOOR_Y - 300} s={popAt(now, 359.8) * out(now, 373.6, 0.25)} />
        <CandyJar x={900} y={FLOOR_Y - 300} s={popAt(now, 374.0)} level={1 - grab * 0.55} />
        {new Array(14).fill(true).map((_, i) =>
          grab * 14 > i ? <Candy key={i} x={700 + (i % 5) * 28} y={FLOOR_Y - 318 - Math.floor(i / 5) * 26} i={i} /> : null,
        )}
        {/* Horror lighting: the lab goes dark and more clipboards appear */}
        {horror > 0 && <rect x={-80} y={-80} width={W + 160} height={H + 160} fill="#140a24" stroke="none" opacity={horror * 0.72} />}
        {[800, 1360].map((x, i) => (
          <Scientist key={x} x={x} y={FLOOR_Y} scale={1.5 * extras} shirt={i ? RED : GREEN} facing={i ? -1 : 1} rightArm={95} rightItem={<Clipboard />} expression="smug" />
        ))}
        <Everyman
          x={evX}
          y={FLOOR_Y}
          scale={1.7}
          talking={during(now, 359.2, 362.3)}
          walkPhase={during(now, 369.9, 371.0) ? now * 9 : undefined}
          expression={horror > 0.5 ? "shock" : "happy"}
          rightArm={now < 362.3 ? 95 : horror > 0.5 ? 150 : 30}
          leftArm={horror > 0.5 ? 150 : 30}
          facing={now > 369.9 ? -1 : 1}
        />
        <Rich
          x={richX}
          y={FLOOR_Y}
          scale={1.7}
          walkPhase={during(now, 370.8, 372.1) ? now * 9 : undefined}
          expression={now > 379.1 ? "grin" : now > 376.4 ? "smug" : "neutral"}
          rightArm={reach}
        />
        <Scientist
          x={piffX}
          y={FLOOR_Y}
          scale={1.7}
          shirt={BLUE}
          facing={now > 372.8 ? 1 : -1}
          walkPhase={piffWalk ? now * 9 : undefined}
          talking={during(now, 371.4, 372.8)}
          rightArm={95}
          rightItem={<Clipboard />}
          expression={horror > 0.5 ? "smug" : "happy"}
        />
        {flash > 0 && <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={WHITE} stroke="none" opacity={flash * 0.8} />}
        <g opacity={out(now, 362.8)}>
          <Stamp now={now} at={362.0} x={1060} y={300} text="NOT SUBTLE" size={80} rotate={-8} />
        </g>
        <HandText x={1150} y={285} text="psychologist" size={42} color={PURPLE} opacity={ramp(now, 363.7, 364.0) * out(now, 365.4)} />
        <Tag x={1150} y={360} text="PAUL PIFF" size={52} scale={popAt(now, 363.2) * out(now, 365.4)} rotate={-2} />
        <Tag x={1150} y={350} text="WEALTH → BEHAVIOR?" size={48} color={PURPLE} scale={popAt(now, 365.7) * out(now, 368.3)} rotate={2} />
        <Title x={800} y={250} text={"A HORROR MOVIE…\nWITH CLIPBOARDS"} size={72} color={RED} scale={popAt(now, 369.3) * out(now, 370.2)} rotate={-3} />
        <Tag x={560} y={330} text="alone…" size={48} scale={popAt(now, 373.3) * out(now, 375.6)} />
        <Tag x={1600} y={620} text="for the kids next door" size={44} scale={popAt(now, 376.9) * out(now, 382.2)} />
        <Tag x={1600} y={620} text="…for the KIDS!" size={50} color={RED} scale={popAt(now, 382.4)} rotate={-3} />
        <Title x={960} y={150} text="2× AS MUCH" size={110} color={RED} scale={popAt(now, 379.8, 9)} />
      </Shot>
      <ChapterTag now={now} at={359.4} label="THE EXPERIMENTS" color={PURPLE} hold={2.5} />
    </Stage>
  );
};

// B — "In another, his team watched real intersections and recorded which cars cut off pedestrians at crosswalks.
// Drivers of the most expensive cars were three to four times more likely to blow through and cut someone off than
// drivers of cheaper cars."
export const B_Crosswalk: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const pedX = mv(now, 383.7, 385.4, 2150, 1180) + 90 * ramp(now, 393.5, 393.8);
  const jump = hopY(now, 393.5, 394.1, 110);
  const scared = now > 393.5 && now < 395.8;
  const luxX = now < 393.2 ? mv(now, 390.8, 391.9, -560, 430) : ramp(now, 393.2, 394.0, 430, 2700);
  const cheapX = mv(now, 395.0, 395.9, -420, 700);
  const flashO = ramp(now, 387.3, 387.35) * out(now, 387.35, 0.25);
  const sci = popAt(now, 386.9);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [383.6, 1, 960, 540],
          [386.2, 1, 960, 540],
          [387.0, 1.3, 700, 600],
          [389.4, 1.3, 700, 600],
          [390.4, 1, 960, 540],
          [396.6, 1, 960, 540],
        ]}
      >
        <CityStreet now={now} />
        <Crosswalk x={1150} />
        <Figure
          x={pedX}
          y={FLOOR_Y + jump}
          scale={1.6}
          shirt={GREEN}
          hair="long"
          hairColor="#6b3f22"
          facing={-1}
          walkPhase={during(now, 383.7, 385.4) ? now * 9 : undefined}
          expression={scared ? "shock" : now > 395.8 ? "happy" : "neutral"}
          leftArm={scared ? 150 : now > 395.9 ? 120 : 30}
          rightArm={scared ? 150 : 30}
        />
        {/* The researchers, hiding behind a bush */}
        <Scientist x={330} y={FLOOR_Y - 40} scale={1.35 * sci} shirt={BLUE} rightArm={100} rightItem={<Camera s={1.2} />} expression="happy" />
        <Scientist x={500} y={FLOOR_Y - 40} scale={1.35 * sci} shirt={RED} rightArm={95} rightItem={<Clipboard />} expression="neutral" blinkOffset={30} />
        <Bush x={420} s={1.6} />
        {flashO > 0 && <circle cx={440} cy={720} r={140} fill={WHITE} stroke="none" opacity={flashO} />}
        <Car x={luxX} y={FLOOR_Y + 70} scale={0.95} color={GOLD} wheelSpin={now * 900} />
        {now > 391.2 && now < 393.3 &&
          [0, 1, 2].map((i) => <Sparkle key={i} x={luxX - 150 + i * 150} y={800 - (i % 2) * 40} size={26} now={now} phase={i * 2} color={WHITE} />)}
        <Car x={cheapX} y={FLOOR_Y + 70} scale={0.7} color={BLUE} wheelSpin={now * 500} />
        <Tag x={1150} y={250} text="REAL INTERSECTIONS" size={50} scale={popAt(now, 385.9) * out(now, 389.4)} rotate={-2} />
        <Tag x={720} y={390} text="who cuts off pedestrians?" size={46} scale={popAt(now, 388.0) * out(now, 389.6)} />
        <Tag x={430} y={640} text="$$$ CAR" size={48} color="#b8860b" scale={popAt(now, 391.3) * out(now, 393.2, 0.2)} />
        <Title x={960} y={150} text="3–4× MORE LIKELY" size={100} color={RED} scale={popAt(now, 392.2)} />
        <Tag x={1560} y={360} text="cuts you off!" size={50} color={RED} scale={popAt(now, 394.3)} rotate={3} />
        <Tag x={700} y={640} text="cheaper car → stops" size={46} color={GREEN} scale={popAt(now, 395.9)} />
      </Shot>
    </Stage>
  );
};

// Warm game-night room for the Monopoly study
const GameRoom: React.FC<{ readonly id: string }> = ({ id }) => (
  <g>
    <Gradient id={id} top="#fff0d6" bottom="#ffd9a8" />
    <rect x={120} y={140} width={300} height={240} rx={12} fill="#bfe6ff" strokeWidth={7} />
    <path d="M 270 140 L 270 380 M 120 260 L 420 260" strokeWidth={6} />
    <Poster x={1560} y={250} w={260} h={170} color="#ffe08a">
      <text x={0} y={18} textAnchor="middle" fontSize={64} fill={RED} stroke="none" fontFamily={TITLE_FONT}>
        GO!
      </text>
    </Poster>
    <Floor color="#c98a52" stripe="#b87a44" />
    <ellipse cx={960} cy={FLOOR_Y + 60} rx={620} ry={50} fill="#e0a86e" stroke="none" />
  </g>
);

// C — "And then there's the one that really got me, the Monopoly study. Piff rigged a game so one player started with
// twice the money, got paid double for passing go, and rolled with two dice instead of one. The loaded player won every
// single time. Obviously the game was fixed."
export const C_Monopoly: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const evX = mv(now, 400.0, 401.0, 480, -260);
  const aX = mv(now, 400.4, 401.5, -260, 330);
  const bX = mv(now, 400.5, 401.6, 2180, 1600);
  const won = now > 408.8;
  const bills = (n: number, at: number) => (
    <g>
      {new Array(n).fill(true).map((_, i) => (
        <PlayMoney key={i} x={10 + i * 12} y={-10 - i * 16} s={0.55 * popAt(now, at + i * 0.08)} rot={-20 + i * 14} color={i % 2 ? "#ffe8a3" : "#ffc9de"} />
      ))}
    </g>
  );
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [396.6, 1.3, 760, 560],
          [400.2, 1.3, 760, 560],
          [401.4, 1, 960, 540],
          [407.8, 1, 960, 540],
          [408.8, 1.08, 960, 520],
          [411.7, 1.08, 960, 520],
        ]}
      >
        <GameRoom id="ew2p5-game" />
        <GameBoard x={960} y={800} s={1.1 * popAt(now, 399.0)} />
        <Die x={840} y={745} face={6} s={popAt(now, 406.1)} rot={-12} />
        <Die x={930} y={765} face={5} s={popAt(now, 406.2)} rot={10} />
        <Die x={1100} y={750} face={1} s={popAt(now, 406.4)} rot={8} />
        <Trophy x={560} s={0.75 * popAt(now, 408.7)} label="A" />
        <Everyman
          x={evX}
          y={FLOOR_Y}
          scale={1.7}
          walkPhase={during(now, 400.0, 401.0) ? now * 9 : undefined}
          facing={now > 400 ? -1 : 1}
          expression={now > 397.9 ? "shock" : "neutral"}
          leftArm={now > 397.9 && now < 400 ? 160 : 30}
          rightArm={now > 397.9 && now < 400 ? 160 : 30}
        />
        <Figure
          x={aX}
          y={FLOOR_Y + hopY(now, 409.0, 409.4, 60)}
          scale={1.65}
          shirt={GOLD}
          walkPhase={during(now, 400.4, 401.5) ? now * 9 : undefined}
          expression={won ? "grin" : "smug"}
          leftArm={won ? 160 : 30}
          rightArm={won ? 160 : 75}
          rightItem={now > 402.5 && !won ? bills(4, 402.66) : undefined}
        />
        <Figure
          x={bX}
          y={FLOOR_Y}
          scale={1.65}
          shirt={BLUE}
          facing={-1}
          walkPhase={during(now, 400.5, 401.6) ? now * 9 : undefined}
          expression={won ? "sad" : now > 404.1 ? "worried" : "neutral"}
          leftArm={now > 402.5 && !won ? 75 : 20}
          leftItem={now > 402.5 && !won ? bills(1, 402.8) : undefined}
        />
        {/* Scoreboard: A wins every round */}
        <g transform={`translate(960 330) scale(${popAt(now, 409.1)})`}>
          <rect x={-270} y={-125} width={540} height={250} rx={18} fill={INK} />
          <HandText x={-190} y={-52} text="A" size={64} color={GOLD} />
          <HandText x={-190} y={56} text="B" size={64} color="#6fb8ff" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <Tick x={-70 + i * 90} y={-52} s={popAt(now, 409.3 + i * 0.12)} />
              <Cross x={-70 + i * 90} y={56} s={popAt(now, 409.35 + i * 0.12)} />
            </g>
          ))}
        </g>
        <Confetti now={now} start={408.85} count={30} />
        <Tag x={960} y={450} text="rigged" size={56} color={PURPLE} scale={popAt(now, 401.3) * out(now, 402.5)} rotate={-4} />
        <Tag x={960} y={450} text="2× the money" size={54} color={GREEN} scale={popAt(now, 402.7) * out(now, 403.9)} />
        <Tag x={960} y={450} text="DOUBLE for passing GO" size={52} color={RED} scale={popAt(now, 404.1) * out(now, 405.9)} rotate={2} />
        <Tag x={960} y={450} text="2 dice vs 1" size={54} color={PURPLE} scale={popAt(now, 406.3) * out(now, 408.6)} rotate={-2} />
        <Title x={900} y={250} text="THE MONOPOLY STUDY" size={86} color={RED} scale={popAt(now, 399.3) * out(now, 400.8)} />
        <Stamp now={now} at={411.1} x={960} y={620} text="FIXED!" size={100} rotate={-8} />
      </Shot>
    </Stage>
  );
};

// D — "But when the winners were asked afterward why they'd won, knowing full well it had been rigged, they talked about
// their strategy, their decisions, their skill. The wealth — even fake wealth earned in a rigged board game over about
// fifteen minutes — had already convinced them they deserved it."
export const D_Deserved: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const gold = ramp(now, 420.6, 421.4);
  const bubbles = out(now, 420.5);
  const intX = mv(now, 420.7, 421.7, 480, -260);
  const crownY = ramp(now, 425.4, 425.7, -420, 0);
  const posing = now > 420.9;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [411.7, 1, 960, 540],
          [420.5, 1, 960, 540],
          [421.6, 1.25, 1150, 520],
          [427.1, 1.28, 1150, 520],
        ]}
      >
        <Gradient id="ew2p5-int" top="#e8f4ff" bottom="#c6e0ff" />
        <rect x={380} y={120} width={780} height={60} rx={10} fill="#9dbbe0" stroke="none" />
        <HandText x={770} y={152} text="POST-GAME INTERVIEW" size={44} color="#4d6f9e" />
        <g opacity={gold}>
          <Gradient id="ew2p5-gold" top="#fff3c4" bottom="#ffd66b" />
          {new Array(12).fill(true).map((_, i) => {
            const a = (i / 12) * Math.PI * 2 + now * 0.15;
            return <path key={i} d={`M 1300 520 L ${1300 + Math.cos(a) * 2200} ${520 + Math.sin(a) * 2200} L ${1300 + Math.cos(a + 0.2) * 2200} ${520 + Math.sin(a + 0.2) * 2200} Z`} fill="#ffe89a" stroke="none" />;
          })}
        </g>
        <Floor color={gold > 0.5 ? "#e0a94a" : "#9dbbe0"} />
        <Trophy x={1130} s={0.6} label="A" />
        <Scientist
          x={intX}
          y={FLOOR_Y}
          scale={1.6}
          shirt={BLUE}
          facing={now > 420.7 ? -1 : 1}
          walkPhase={during(now, 420.7, 421.7) ? now * 9 : undefined}
          rightArm={now > 420.7 ? 30 : 80}
          rightItem={now > 420.7 ? undefined : <Microphone s={1.2} />}
          talking={during(now, 412.9, 414.3)}
        />
        <Figure
          x={1300}
          y={FLOOR_Y}
          scale={1.7}
          shirt={GOLD}
          facing={-1}
          expression={now > 426.1 ? "grin" : "smug"}
          crossedArms={!posing}
          talking={during(now, 417.0, 420.4)}
          rightArm={110}
          leftArm={30}
          rightItem={
            posing ? (
              <g>
                {[0, 1, 2].map((i) => (
                  <PlayMoney key={i} x={10 + i * 12} y={-10 - i * 16} s={0.6 * popAt(now, 420.9 + i * 0.08)} rot={-20 + i * 18} />
                ))}
              </g>
            ) : undefined
          }
        />
        <Crown x={1300} y={950 - 330 * 1.7 + crownY} s={popAt(now, 425.3) * 1.15} />
        {now > 425.7 && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={1180 + i * 80} y={330 - (i % 2) * 50} size={24} now={now} phase={i} color={WHITE} />)}
        <Bubble x={620} y={240} w={460} h={130} tx={540} ty={400} text="Why did you win?" size={50} scale={popAt(now, 413.0) * bubbles} />
        <Tag x={800} y={880} text="(it was RIGGED)" size={44} color={RED} scale={popAt(now, 414.4) * out(now, 416.4)} />
        <Bubble x={1600} y={170} w={360} h={100} tx={1370} ty={390} text="My strategy!" size={46} scale={popAt(now, 417.1) * bubbles} />
        <Bubble x={1650} y={300} w={370} h={100} tx={1380} ty={410} text="My decisions!" size={46} scale={popAt(now, 418.2) * bubbles} />
        <Bubble x={1660} y={430} w={300} h={100} tx={1390} ty={440} text="My skill!" size={46} scale={popAt(now, 419.8) * bubbles} />
        <Tag x={900} y={300} text="FAKE WEALTH" size={56} color={PURPLE} scale={popAt(now, 420.9) * out(now, 425.9)} rotate={-3} />
        <HandText x={900} y={385} text="from a rigged board game" size={42} color="#8a5a1c" opacity={ramp(now, 422.2, 422.5) * out(now, 425.9)} />
        <Stopwatch x={1720} y={260} s={0.8 * popAt(now, 423.3)} t={ramp(now, 423.4, 425.0, 0, 0.9)} label="~15 minutes" />
        <Title x={820} y={330} text={'"I DESERVED IT."'} size={72} color={RED} scale={popAt(now, 426.2)} />
      </Shot>
    </Stage>
  );
};
