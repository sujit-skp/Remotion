// PART 2, sequences H–K (205.28 – 254.50): why it works, object in motion, shoes by the door, showing up.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { HandText, Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Bench, Tag } from "../../ExtremeWealth/lib/props";
import { StormCloud } from "../../ExtremeWealth/lib/props2";
import { Bush } from "../../ExtremeWealth/lib/props5";
import { FLOOR_Y, GOLD, GREEN, RED, SceneProps, W, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { TennisShoe } from "../../WhenYouDie/lib/props";
import { Banner, GradCap } from "../../WhenYouDie/lib/props3";
import { Mountain } from "../../WhenYouDie/lib/props6";
import { Hero } from "../lib/cast";
import { DESK_TOP, HomeOffice } from "../lib/sets";
import { Check, Poof, RedX, SparkleRing, TaskTower, WideBg, WideFloor } from "../part1/props";
import { Archway, Barrier, BrainHat, LaptopDesk, Skateboard, SpeedLines, TinyTask } from "./props";

// Eyelids for the Brain mascot standing at (x, y) with `scale`: lid 0 = open, 1 = shut (asleep)
const BrainLids: React.FC<{ readonly x: number; readonly y: number; readonly scale: number; readonly lid: number }> = ({ x, y, scale, lid }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame * 0.12) * 4;
  if (lid <= 0) {
    return null;
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(0 ${bob})`} strokeWidth={6 / scale}>
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 48} -200)`}>
          <path d={`M -32 ${-36 + 70 * lid} L -32 -38 L 32 -38 L 32 ${-36 + 70 * lid} Z`} fill="#ff9ec0" stroke="none" />
          <path d={`M -31 ${-34 + 68 * lid} Q 0 ${-28 + 76 * lid} 31 ${-34 + 68 * lid}`} />
        </g>
      ))}
    </g>
  );
};

// H — "Yes, it sounds ridiculous. That's why it works. It's powerful for two reasons. First, it just slips right
// past your brain's resistance. An action that takes less than two minutes doesn't feel threatening. There's
// no anxiety attached to just opening a document. The mental pushback just... disappears."
const H_W = 3000;
const GUARD_X = 1250;
const POST_X = 1500;
const DESK_X2 = 2400;
export const H_WhyItWorks: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const shrug = now >= 205.96 && now < 207.4;
  const tinyX = interpolate(now, [211.77, 217.3], [640, 2290], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tinyWalking = now > 211.77 && now < 217.3;
  const lift = ease(ramp(now, 216.6, 217.4));
  const heroX = interpolate(now, [211.9, 214.6, 216.8, 218.4], [480, 860, 860, 2140], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const heroWalking = (now > 211.9 && now < 214.6) || (now > 216.8 && now < 218.4);
  const peek = now > 214.4 && now < 216.6 ? Math.min(ramp(now, 214.4, 214.7), ramp(now, 216.2, 216.6, 1, 0)) : 0;
  const lid = 1 - 0.55 * peek;
  const docOpen = ramp(now, 220.05, 220.4);
  const pushIn = popAt(now, 221.96);
  const gone = 223.47;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [205.28, 1.2, 760, 540],
          [210.5, 1.2, 760, 540],
          [212.0, 1.15, 1150, 560],
          [215.6, 1.15, 1300, 560],
          [218.3, 1.25, 2200, 520],
        ]}
      >
        <WideBg id="h2-bg" top="#f3d9fa" bottom="#e599f7" x1={H_W} />
        <WideFloor color="#be4bdb" stripe="#ae3ec9" x1={H_W} />
        <Title x={1000} y={260} text="RIDICULOUS" size={110} color="#ffd43b" scale={popAt(now, 206.44) * ramp(now, 209.5, 209.8, 1, 0)} rotate={-4} />
        <Title x={1000} y={260} text="2 REASONS" size={110} color={WHITE} scale={popAt(now, 209.92) * ramp(now, 211.4, 211.7, 1, 0)} rotate={3} />
        {/* the checkpoint: a dozing guard brain and the RESISTANCE barrier */}
        <Barrier x={POST_X} open={lift} />
        <Brain x={GUARD_X} y={FLOOR_Y} scale={1.05} mood="neutral" leftArm={25} rightArm={25} lookX={peek > 0 ? 1 : 0} lookY={0.3} />
        <BrainLids x={GUARD_X} y={FLOOR_Y} scale={1.05} lid={lid} />
        <BrainHat x={GUARD_X} y={FLOOR_Y} scale={1.05} kind="guard" />
        {lid > 0.9 && <HandText x={GUARD_X - 200} y={600 - ((now * 30) % 40)} text="z z Z" size={52} color="#5f3dc4" rotate={-10} />}
        <Tag x={1250} y={170} text="REASON #1" size={48} color="#5f3dc4" scale={popAt(now, 210.68) * ramp(now, 213.4, 213.7, 1, 0)} rotate={-3} />
        <TinyTask x={tinyX} y={FLOOR_Y} s={0.9 * ramp(now, 211.6, 211.8) * ramp(now, 219.9, 220.1, 1, 0)} walkPhase={tinyWalking ? now * 16 : undefined} />
        <Tag x={Math.min(tinyX, 2100)} y={720} text="NOT A THREAT" size={40} color={GREEN} scale={popAt(now, 216.77) * ramp(now, 218.0, 218.3, 1, 0)} rotate={3} />
        <LaptopDesk x={DESK_X2} doc={docOpen} />
        <Poof x={DESK_X2} y={500} now={now} at={220.0} r={70} color="#fff3bf" />
        <Hero
          x={heroX}
          y={FLOOR_Y}
          scale={1.6}
          facing={1}
          walkPhase={heroWalking ? now * (now < 215 ? 6 : 10) : undefined}
          expression={shrug ? "neutral" : now < 207.5 ? "neutral" : now < 211.9 ? "smug" : now < 218.4 ? "worried" : now < gone ? "happy" : "grin"}
          leftArm={shrug ? 115 : now > 218.4 && now < 221.0 ? 30 : 30}
          rightArm={shrug ? 115 : now > 218.6 && now < 221.4 ? 105 : now > gone ? 150 : 30}
        />
        <Check x={DESK_X2 + 230} y={300} s={0.7 * popAt(now, 218.4)} />
        <Tag x={DESK_X2 + 230} y={400} text="NO ANXIETY" size={40} color={GREEN} scale={popAt(now, 218.5)} rotate={-3} />
        {now < gone && <StormCloud x={2140} y={250} s={0.55 * pushIn} now={now} rain={false} label="PUSHBACK" />}
        <Poof x={2140} y={250} now={now} at={gone} r={120} color="#adb5bd" />
        <SparkleRing x={2140} y={250} r={180} now={now} opacity={ramp(now, gone, gone + 0.2) * ramp(now, gone + 1.2, gone + 1.5, 1, 0)} n={6} />
      </Shot>
    </Stage>
  );
};

// I — "Second, it uses a basic law of human physics: an object in motion stays in motion. The Two-Minute Rule
// isn't about the whole task. It's a "gateway habit" designed to just get you moving."
const I_W = 4000;
const ARCH_X = 3500;
export const I_InMotion: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const kick = 226.0;
  const riderX = now < kick ? 500 : 500 + (now - kick) * 300;
  const fx = Math.max(793, Math.min(I_W - 793, riderX + 150));
  const rolling = now > kick;
  const lean = rolling ? Math.sin(now * 2) * 3 : 0;
  return (
    <Stage>
      <Shot now={now} keys={[[now, 1.1, fx, 560]]}>
        <WideBg id="i2-bg" top="#c5f6fa" bottom="#99e9f2" x1={I_W} />
        <circle cx={2200} cy={260} r={110} fill="#fff3bf" stroke="none" />
        <Mountain x={2700} y={FLOOR_Y} s={1.4 * popAt(now, 232.9)} />
        {[300, 1250, 1900, 3000, 3900].map((bx) => (
          <Bush key={bx} x={bx} s={0.9} />
        ))}
        <WideFloor color="#868e96" stripe="#adb5bd" x1={I_W} />
        <path d={`M -80 ${FLOOR_Y + 70} L ${I_W + 80} ${FLOOR_Y + 70}`} stroke={WHITE} strokeWidth={8} strokeDasharray="60 50" />
        <Tag x={2700} y={210} text="THE WHOLE TASK" size={46} scale={popAt(now, 233.04)} rotate={-3} />
        <RedX x={2700} y={210} r={80} progress={ramp(now, 233.26, 233.6)} />
        <Archway x={ARCH_X} glow={ramp(now, 234.13, 234.6)} label="GATEWAY HABIT" />
        {/* a ball rolling along: an object in motion */}
        <g transform={`translate(${riderX + 290} ${FLOOR_Y - 40}) rotate(${rolling ? (now - kick) * 430 : 0})`}>
          <circle r={40} fill={RED} strokeWidth={6} />
          <path d="M -40 0 L 40 0 M 0 -40 Q 22 0 0 40" strokeWidth={4} />
        </g>
        <SpeedLines x={riderX - 60} y={FLOOR_Y} now={now} opacity={rolling ? 0.8 : 0} />
        <Skateboard x={riderX} s={1.1} spin={rolling ? (now - kick) * 600 : 0} />
        <g transform={`rotate(${lean} ${riderX} ${FLOOR_Y - 70})`}>
          <Hero
            x={riderX}
            y={FLOOR_Y - 68}
            scale={1.5}
            facing={1}
            expression={now < kick ? "neutral" : now < 233.0 ? "happy" : "grin"}
            leftArm={rolling ? 75 : 30}
            rightArm={rolling ? 75 : 30}
          />
        </g>
        {now > 235.6 && <SparkleRing x={riderX} y={FLOOR_Y - 360} r={170} now={now} n={5} />}
      </Shot>
      <Title x={W / 2} y={120} text="AN OBJECT IN MOTION" size={80} color="#ffd43b" scale={popAt(now, 228.58) * ramp(now, 231.0, 231.3, 1, 0)} rotate={-2} />
      <Title x={W / 2} y={215} text="STAYS IN MOTION" size={80} color={WHITE} scale={popAt(now, 229.7) * ramp(now, 231.0, 231.3, 1, 0)} rotate={1} />
    </Stage>
  );
};

// J — "Once you've put on your running shoes and are standing by the door, going for a short walk feels much
// less awful."
const J_W = 3400;
const HALL_END = 1450;
const DOOR_X = 1280;
const BENCH_X = 600;
export const J_Door: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const stand = now >= 240.5;
  const heroX = interpolate(now, [240.6, 242.0, 242.7, 244.18], [BENCH_X, 1120, 1120, 1880], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const walking = (now > 240.6 && now < 242.0) || now > 242.7;
  const open = ease(ramp(now, 242.3, 242.8));
  const shoes = [popAt(now, 239.26), popAt(now, 239.55)];
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [237.3, 1.25, 800, 560],
          [240.4, 1.25, 800, 560],
          [242.0, 1.1, 1150, 540],
          [244.18, 1.1, 1750, 540],
        ]}
      >
        {/* outdoors */}
        <WideBg id="j2-sky" top="#a5d8ff" bottom="#e7f5ff" x0={HALL_END} x1={J_W} />
        <circle cx={2500} cy={230} r={100} fill="#fff3bf" stroke="none" />
        {[1800, 2300, 2900].map((tx, i) => (
          <g key={tx}>
            <path d={`M ${tx} ${FLOOR_Y} L ${tx} ${FLOOR_Y - 260}`} stroke="#8a5a3c" strokeWidth={18} />
            <circle cx={tx} cy={FLOOR_Y - 330 - (i % 2) * 30} r={120} fill="#51cf66" strokeWidth={6} />
          </g>
        ))}
        <WideFloor color="#69db7c" stripe="#51cf66" x0={HALL_END} x1={J_W} />
        {/* hallway */}
        <rect x={-80} y={-80} width={HALL_END + 80} height={1240} fill="#ffe8cc" stroke="none" />
        <rect x={-80} y={FLOOR_Y} width={HALL_END + 80} height={210} fill="#c9a27a" stroke="none" />
        <path d={`M -80 ${FLOOR_Y} L ${HALL_END} ${FLOOR_Y}`} strokeWidth={6} />
        <path d={`M ${HALL_END} -80 L ${HALL_END} ${FLOOR_Y}`} strokeWidth={8} />
        <rect x={250} y={300} width={240} height={180} rx={8} fill="#fff9db" strokeWidth={7} />
        <path d="M 290 450 Q 370 360 450 450" stroke="#ff922b" strokeWidth={6} />
        {/* the front door: an opening onto the sunny outdoors */}
        <rect x={DOOR_X - 150} y={FLOOR_Y - 520} width={300} height={520} fill="#a5d8ff" strokeWidth={8} />
        <rect x={DOOR_X - 150} y={FLOOR_Y - 140} width={300} height={140} fill="#69db7c" stroke="none" />
        <circle cx={DOOR_X + 60} cy={FLOOR_Y - 400} r={40} fill="#fff3bf" stroke="none" />
        <g transform={`translate(${DOOR_X - 150} 0) scale(${1 - open * 0.85} 1) translate(${-(DOOR_X - 150)} 0)`}>
          <rect x={DOOR_X - 150} y={FLOOR_Y - 520} width={300} height={520} fill="#c98a4b" strokeWidth={8} />
          <rect x={DOOR_X - 110} y={FLOOR_Y - 480} width={220} height={190} rx={8} />
          <rect x={DOOR_X - 110} y={FLOOR_Y - 250} width={220} height={190} rx={8} />
          <circle cx={DOOR_X + 112} cy={FLOOR_Y - 270} r={14} fill="#2b2b2b" />
        </g>
        <path d={`M ${DOOR_X - 150} ${FLOOR_Y} L ${DOOR_X - 150} ${FLOOR_Y - 520} L ${DOOR_X + 150} ${FLOOR_Y - 520} L ${DOOR_X + 150} ${FLOOR_Y}`} strokeWidth={10} />
        <Bench x={BENCH_X} />
        <Hero
          x={heroX}
          y={FLOOR_Y}
          scale={1.6}
          sitting={!stand}
          facing={1}
          walkPhase={walking ? now * 9 : undefined}
          expression={now < 239.3 ? "neutral" : now < 243.6 ? "happy" : "grin"}
          leftArm={!stand && now < 239.7 ? -22 : 30}
          rightArm={!stand && now < 239.7 ? 22 : now > 242.1 && now < 242.7 ? 90 : 30}
        />
        {!stand && (
          <>
            <TennisShoe x={BENCH_X - 58} y={FLOOR_Y} s={0.36 * shoes[0]} />
            <TennisShoe x={BENCH_X + 58} y={FLOOR_Y} s={0.36 * shoes[1]} />
          </>
        )}
        <Tag x={700} y={300} text="RUNNING SHOES ON" size={44} color="#1f63c6" scale={popAt(now, 239.68) * ramp(now, 240.8, 241.1, 1, 0)} rotate={-3} />
        <SparkleRing x={1880} y={500} r={200} now={now} opacity={ramp(now, 243.97, 244.1)} n={5} />
      </Shot>
    </Stage>
  );
};

// K — "Once you've written one sentence, you might just find the words for a second, and then a third.
// The goal isn't to do everything at once. It's to master the art of just showing up."
const LINES = ["The first sentence.", "Then a second one…", "And a third!"];
const LINE_AT = [244.59, 247.09, 248.13];
export const K_ShowingUp: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const tower = popAt(now, 249.69) * ramp(now, 251.6, 251.9, 1, 0);
  const proud = now >= 252.0;
  const screen = (
    <g>
      <rect x={-330} y={-225} width={660} height={400} rx={8} fill={WHITE} strokeWidth={4} />
      <rect x={-330} y={-225} width={660} height={40} fill="#4dabf7" stroke="none" />
      {LINES.map((line, i) => {
        const p = ramp(now, LINE_AT[i], LINE_AT[i] + (i === 0 ? 0.9 : 0.7));
        return (
          <g key={line}>
            <defs>
              <clipPath id={`k-line${i}`}>
                <rect x={-300} y={-150 + i * 100} width={600 * p} height={90} />
              </clipPath>
            </defs>
            <g clipPath={`url(#k-line${i})`}>
              <HandText x={-290} y={-105 + i * 100} text={line} size={62} color="#1b1b1b" anchor="start" />
            </g>
          </g>
        );
      })}
    </g>
  );
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [244.18, 1.3, 1000, 500],
          [245.0, 1.9, 1240, 450],
          [249.0, 1.9, 1240, 450],
          [249.8, 1.2, 1150, 480],
          [251.9, 1.2, 1150, 480],
          [252.8, 1.05, 960, 540],
        ]}
      >
        <HomeOffice lamp={false} screen={screen} screenColor="#dbe4ff">
          {tower > 0.01 && (
            <g transform={`translate(1510 ${DESK_TOP}) scale(${tower}) translate(-1510 ${-DESK_TOP})`}>
              <TaskTower x={1510} y={DESK_TOP} s={0.85} sheets={22} />
            </g>
          )}
          <RedX x={1510} y={420} r={170} progress={ramp(now, 250.4, 250.8) * ramp(now, 251.6, 251.9, 1, 0)} />
          <Tag x={1510} y={180} text="EVERYTHING AT ONCE" size={40} color={RED} scale={tower} rotate={3} />
          <Hero
            x={800}
            y={FLOOR_Y}
            scale={1.6}
            sitting
            facing={1}
            expression={proud ? "grin" : now > 248.2 ? "happy" : "neutral"}
            leftArm={proud ? 160 : -80}
            rightArm={proud ? 160 : 105 + (now < 249 ? Math.sin(now * 40) * 4 : 0)}
          />
          <GradCap x={800} y={470} s={0.75 * popAt(now, 252.74)} />
          <SparkleRing x={800} y={500} r={260} now={now} opacity={ramp(now, 253.74, 253.9)} n={6} color={GOLD} />
        </HomeOffice>
        <Banner x={1180} y={200} w={760} text="SHOWING UP" s={popAt(now, 253.74)} />
      </Shot>
    </Stage>
  );
};
