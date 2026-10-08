// PART 1, sequences A–D (0 – 48.84): the desk stare, the little voice, "not lazy", the bodyguard.
import React from "react";
import { Floor, Sunburst } from "../../ExtremeWealth/lib/backgrounds";
import { Bubble, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Tag } from "../../ExtremeWealth/lib/props";
import { StormCloud, WallClock } from "../../ExtremeWealth/lib/props2";
import { HappyMeter, Sweat } from "../../ExtremeWealth/lib/props3";
import { Phone } from "../../ExtremeWealth/lib/props4";
import { FLOOR_Y, RED, SceneProps, popAt, ramp, shakeAt, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { Hero } from "../lib/cast";
import { DESK_TOP, HomeOffice } from "../lib/sets";
import { V2_ACTIVE } from "../v2";
import { BrainShades, Check, HardThings, JailCard, ProfileCard, RedX, Shield, SparkleRing, Tally, TaskTower, WideBg, WideFloor } from "./props";

// Hero at the desk: sitting on the chair, facing the monitor
const SIT_X = 800;
const TOWER_X = 1510;

// A — "Ever sit down at your desk, stare at a huge, important task, and then suddenly realize you've spent
// an hour organizing your desktop icons, or seeing what your third-grade classmate is up to?"
export const A_DeskStare: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const sheets = ramp(now, 2.0, 3.25, 0, 18);
  const realize = now >= 4.22 && now < 5.95;
  const clicking = now > 6.1 && now < 7.4;
  const phoneUp = ease(ramp(now, 7.85, 8.25));
  const clock = 9 + ease(ramp(now, 4.3, 5.6));
  const jiggle = clicking ? Math.sin(now * 40) * 4 : 0;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [0, 1.05, 960, 540],
          [1.3, 1.05, 960, 540],
          [3.2, 1.45, 1150, 470],
          [5.95, 1.45, 1150, 470],
          [6.6, 1.9, 1240, 450],
          [7.55, 1.9, 1240, 450],
          [8.35, 1.4, 960, 480],
        ]}
      >
        <HomeOffice iconsOrder={ease(ramp(now, 6.1, 7.3))} clock={clock} lamp={false}>
          <TaskTower x={TOWER_X} y={DESK_TOP} s={0.85} sheets={sheets} sway={Math.sin(now * 2) * 0.4} />
          <Hero
            x={SIT_X}
            y={FLOOR_Y}
            scale={1.6}
            sitting
            facing={1}
            expression={realize ? "shock" : now < 4.22 ? "neutral" : now < 8.6 ? "happy" : "smug"}
            leftArm={-80 + jiggle * 0.5}
            rightArm={phoneUp > 0 ? 105 + 45 * phoneUp : 105 + jiggle}
            rightItem={phoneUp > 0 ? <Phone s={0.7} /> : undefined}
          />
          <Tag x={TOWER_X} y={200} text="BIG IMPORTANT TASK" size={40} color={RED} scale={popAt(now, 2.68) * ramp(now, 6.0, 6.3, 1, 0)} rotate={-3} />
          <g opacity={ramp(now, 6.0, 6.3, 1, 0)}>
            <Stamp now={now} at={5.64} x={760} y={330} text="1 HOUR LATER" size={54} rotate={-6} />
          </g>
          <ProfileCard x={1200} y={420} s={0.75 * popAt(now, 8.61)} hearts={popAt(now, 9.45)} />
        </HomeOffice>
      </Shot>
    </Stage>
  );
};

// B — "You know the feeling. That sweet little voice in your head calls you lazy, the guilt settles in,
// and you swear you'll really start in five more minutes. For the tenth time."
export const B_LittleVoice: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const brainIn = popAt(now, 12.3);
  const cloudY = -260 + 590 * ease(ramp(now, 15.18, 15.95));
  const count = now < 18.5 ? 0 : now < 19.93 ? 1 + Math.floor((now - 18.5) / 0.17) : 10;
  const tally = Math.min(now < 19.93 ? 9 : 10, count);
  const swear = now >= 16.89 && now < 19.6;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [10.55, 1.3, 900, 520],
          [16.5, 1.3, 900, 520],
          [17.6, 1.35, 940, 500],
        ]}
      >
        <HomeOffice clock={10 + (tally * 5) / 60} lamp={false} iconsOrder={1}>
          <TaskTower x={TOWER_X} y={DESK_TOP} s={0.85} sheets={18} sway={Math.sin(now * 2) * 0.4} />
          <Tally x={1240} y={230} s={0.6 * popAt(now, 18.4)} count={tally} />
          <Hero
            x={SIT_X}
            y={FLOOR_Y}
            scale={1.6}
            sitting
            facing={1}
            expression={now < 12.3 ? "neutral" : now < 14.3 ? "worried" : swear ? "happy" : "sad"}
            leftArm={now > 19.95 ? -160 : -80}
            rightArm={swear ? 168 : 105}
          />
          <Brain x={600} y={600 + Math.sin(now * 3) * 8} scale={0.5 * brainIn} mood={now < 14.1 ? "happy" : "neutral"} lookX={1} />
          <Bubble x={430} y={300} w={300} h={130} tx={585} ty={455} text="LAZY!" size={64} color={RED} bold scale={popAt(now, 14.18) * ramp(now, 15.0, 15.25, 1, 0)} />
          <StormCloud x={810} y={cloudY} s={0.75} now={now} rain={now > 15.6} label="GUILT" />
          <Bubble x={1120} y={640} w={380} h={110} tx={872} ty={608} text="5 more minutes!" size={50} scale={popAt(now, 18.39) * ramp(now, 20.0, 20.3, 1, 0)} />
          <Title x={1240} y={110} text="×10" size={90} color={RED} scale={popAt(now, 20.18, 9)} rotate={6} />
        </HomeOffice>
      </Shot>
    </Stage>
  );
};

// C — "But what if I told you that laziness isn't your real problem? What if that feeling is just your
// get-out-of-jail-free card for being human? That's right. It's not a character flaw; it's a deeply
// ingrained survival instinct."
const LETTERS = ["L", "A", "Z", "Y"];
export const C_NotLazy: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const shatter = 22.9;
  const k = ramp(now, shatter, shatter + 0.8);
  // v2 cut the get-out-of-jail-free line, so the card (and the grab) only plays with the v1 voice
  const card = V2_ACTIVE ? 0 : 1;
  const grab = card * ease(ramp(now, 27.7, 28.3));
  const flawOut = ramp(now, 30.4, 30.8);
  const heroArm = now < 27.7 ? (now > 25.2 ? 60 : 30) : 30 + 100 * grab;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [20.72, 1.1, 960, 540],
          [22.9, 1.15, 1000, 520],
          [24.6, 1.15, 1000, 520],
          [26.0, 1.18, 1020, 510],
          [27.5, 1.18, 1020, 510],
          [28.4, 1.1, 960, 540],
          [31.4, 1.1, 960, 540],
          [32.6, 1.18, 1040, 540],
        ]}
      >
        <Sunburst now={now} c1="#ffd166" c2="#ffc23d" cx={1250} cy={420} speed={6} />
        <Floor color="#f4a259" stripe="#e8913f" />
        <Hero
          x={430}
          y={FLOOR_Y}
          scale={1.75}
          expression={now < 22.28 ? "sad" : now < 22.9 ? "shock" : now < 27.7 ? "happy" : "grin"}
          leftArm={now > 31.65 ? 150 : 30}
          rightArm={heroArm}
        />
        {/* LAZY → crossed out → shatters */}
        {LETTERS.map((l, i) => {
          const dir = i - 1.5;
          return (
            <Title
              key={l}
              x={1250 + dir * 150 + dir * 260 * k}
              y={380 + 900 * k * k - 160 * k}
              text={l}
              size={240}
              color="#7b4bd6"
              scale={popAt(now, 21.66 + i * 0.06)}
              rotate={dir * 70 * k}
              opacity={1 - ramp(now, shatter + 0.5, shatter + 0.8)}
            />
          );
        })}
        {now < shatter && <RedX x={1250} y={380} r={190} progress={ramp(now, 22.28, 22.75)} />}
        {/* get-out-of-jail-free card, flipping in, then into the hero's hand */}
        <JailCard
          x={1250 + (655 - 1250) * grab}
          y={420 + (420 - 420) * grab}
          s={card * (1 - 0.65 * grab) * popAt(now, 25.19)}
          flip={Math.abs(Math.cos(ramp(now, 25.19, 26.0) * Math.PI * 2))}
          rot={-6 + 12 * grab}
        />
        <SparkleRing x={1250} y={420} r={300} now={now} opacity={card * ramp(now, 26.0, 26.2) * ramp(now, 27.6, 27.9, 1, 0)} n={6} />
        <SparkleRing x={655} y={420} r={130} now={now} opacity={card * ramp(now, 28.2, 28.4) * ramp(now, 29.0, 29.3, 1, 0)} n={4} size={20} />
        {/* not a character flaw … */}
        <g opacity={1 - flawOut} transform={`translate(0 ${-200 * flawOut})`}>
          <Tag x={1250} y={380} text="CHARACTER FLAW" size={70} color="#5b6472" scale={popAt(now, 29.09)} rotate={-3} />
          <RedX x={1250} y={380} r={130} progress={ramp(now, 29.61, 29.95)} />
        </g>
        {/* … it's a survival instinct */}
        <SparkleRing x={1250} y={480} r={260} now={now} opacity={ramp(now, 31.65, 31.9)} n={6} />
        <Shield x={1250} y={470} s={1.15 * popAt(now, 31.0)} />
        <Tag x={1250} y={760} text="SURVIVAL INSTINCT" size={62} color="#1f63c6" scale={popAt(now, 31.65)} rotate={2} />
      </Shot>
    </Stage>
  );
};

// D — "Your brain isn't being difficult for the fun of it. It's actively trying to "protect" you from the
// horrible discomfort of doing hard things. It turns out procrastination isn't just bad time management.
// It's an emotional regulation problem."
const D_W = 3300;
export const D_Bodyguard: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const brainWalk = ramp(now, 33.4, 34.3);
  const brainX = 1180 + (760 - 1180) * ease(brainWalk);
  const guard = now >= 36.19;
  const land = 39.9;
  const monWalk = ramp(now, 38.6, land);
  const monX = 2350 + (1460 - 2350) * monWalk;
  const shove = guard ? Math.sin(now * 5) * 6 : 0;
  const roar = now > 40.0 && now < 41.3 ? Math.abs(Math.sin((now - 40) * 6)) : 0;
  const swing = now < 47.42 ? 0.5 + 0.45 * Math.sin(now * 7) : 0.5 + 0.45 * Math.sin(now * 7) * ramp(now, 47.42, 48.0, 1, 0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [33.36, 1.3, 680, 600],
          [37.9, 1.3, 680, 600],
          [39.3, 1.0, 960, 540],
          [41.9, 1.0, 960, 540],
          [43.2, 1.0, 2260, 540],
          [46.0, 1.0, 2260, 540],
          [46.8, 1.12, 2380, 560],
        ]}
        dx={shakeAt(now, land, 12, 0.45)}
      >
        <WideBg id="d-bg" top="#e5dbff" bottom="#b197fc" x1={D_W} />
        <WideFloor color="#845ef7" stripe="#7048e8" x1={D_W} />
        <Hero
          x={330}
          y={FLOOR_Y}
          scale={1.6}
          facing={1}
          expression={now < 38.9 ? "neutral" : now < 42 ? "shock" : "worried"}
          leftArm={now > 38.9 && now < 42 ? 150 : 25}
          rightArm={now > 38.9 && now < 42 ? 150 : 25}
        />
        {now > 39 && now < 42 && <Sweat x={430} y={430} s={1.3} />}
        <Brain
          x={brainX + shove}
          y={FLOOR_Y}
          scale={1.25}
          mood={now < 34.4 ? "neutral" : guard ? (now > 39.5 ? "worried" : "neutral") : "neutral"}
          walkPhase={brainWalk > 0 && brainWalk < 1 ? now * 10 : undefined}
          leftArm={guard ? 105 : now > 34.41 && now < 35.5 ? 150 : 30}
          rightArm={guard ? 105 : now > 34.41 && now < 35.5 ? 150 : 30}
          lookX={guard ? 1 : -1}
        />
        <BrainShades x={brainX + shove} y={FLOOR_Y} scale={1.25} opacity={guard ? ramp(now, 36.19, 36.35) : 0} />
        <Tag x={760} y={470} text="“PROTECT”" size={52} color="#7b4bd6" scale={popAt(now, 37.63)} rotate={-4} />
        <HardThings x={monX} y={FLOOR_Y} s={1} now={now} walkPhase={monWalk > 0 && monWalk < 1 ? now * 9 : undefined} roar={roar} />
        <Tag x={1460} y={390} text="HARD THINGS" size={56} color="#8e44ad" scale={popAt(now, 40.76)} rotate={3} />
        {/* the diagnosis board */}
        <Title x={2270} y={200} text="PROCRASTINATION" size={110} color="#ffd43b" scale={popAt(now, 42.75)} />
        <WallClock x={2000} y={560} r={150} hour={(now * 3) % 12} minute={(now * 36) % 60} />
        <Tag x={2000} y={790} text="TIME MANAGEMENT" size={46} scale={popAt(now, 44.89)} rotate={-2} />
        <RedX x={2000} y={560} r={150} progress={ramp(now, 45.3, 45.7)} />
        <HappyMeter x={2550} y={640} s={1.3} value={swing} />
        <Tag x={2550} y={790} text="EMOTIONAL REGULATION" size={46} color="#1f63c6" scale={popAt(now, 46.71)} rotate={2} />
        <Check x={2850} y={420} s={popAt(now, 48.13)} />
      </Shot>
    </Stage>
  );
};
