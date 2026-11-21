// Section 1 — HOOK (0:00 – 0:32)
import React from "react";
import { interpolateColors } from "remotion";
import { Brain } from "../lib/Brain";
import { BrainLab, CityStreet, Floor, GoldRoom, Gradient, Sunburst } from "../lib/backgrounds";
import { Arrow, Bubble, Cam, Cloud, Draw, HandText, Sparkle, Stage, Steam, Title } from "../lib/draw";
import { Billionaire, Bouncer, Everyman, Figure, YesMan } from "../lib/Figure";
import { Bench, BigNo, Door, Gift, Globe, Tag } from "../lib/props";
import { FLOOR_Y, GOLD, GREEN, INK, PURPLE, RED, SceneProps, WHITE, popAt, ramp, shakeAt, useNow } from "../lib/theme";

// "Here's a question I want you to actually sit with for a second."
export const S01Question: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walking = now < 1.3;
  const x = ramp(now, 0, 1.3, 260, 900);
  return (
    <Stage>
      <Cam zoom={ramp(now, 0, 3.8, 1, 1.08)} fy={700}>
        <CityStreet now={now} />
        <Bench x={900} />
        <Everyman
          x={x}
          y={FLOOR_Y}
          scale={1.6}
          walkPhase={walking ? now * 9 : undefined}
          sitting={!walking}
          expression={walking ? "happy" : "neutral"}
          rightArm={walking ? 30 : 160 + Math.sin(now * 8) * 6}
        />
        <Title x={1230} y={330} text="?" size={300} color={GOLD} scale={popAt(now, 0.6, 8)} rotate={Math.sin(now * 3) * 6} />
        <Tag x={1260} y={660} text="sit with it..." scale={popAt(now, 2.4)} rotate={-4} />
      </Cam>
    </Stage>
  );
};

// "When was the last time someone told you no?"
export const S02LastNo: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hit = 6.1;
  const shake = shakeAt(now, hit, 14);
  return (
    <Stage>
      <Cam zoom={ramp(now, 3.8, 6, 1.25, 1.45)} fx={900} fy={560} dx={shake} dy={shake * 0.6}>
        <CityStreet now={now} />
        <Bench x={900} />
        <Everyman x={900} y={FLOOR_Y} scale={1.6} sitting expression={now < hit ? "worried" : "shock"} rightArm={now < hit ? 160 : 150} leftArm={now < hit ? 30 : 150} />
        <HandText x={620} y={330} text="hmm..." size={56} scale={popAt(now, 4.2)} rotate={-8} />
      </Cam>
      {now >= hit && <BigNo x={1330} y={400} scale={2.6 - 1.6 * popAt(now, hit, 14, 240)} />}
    </Stage>
  );
};

// "Not a polite no — a real one."
export const S03PoliteVsReal: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const slam = now < 7.45 ? 0 : 2.3 - 1.3 * popAt(now, 7.45, 14, 240);
  return (
    <Stage>
      <g transform={`translate(${shakeAt(now, 7.45, 10)} 0)`}>
        <rect x={-80} y={-80} width={1040} height={1240} fill="#cdf3c6" stroke="none" />
        <rect x={960} y={-80} width={1040} height={1240} fill="#ffc9c2" stroke="none" />
        <path d="M 960 -80 L 930 300 L 990 560 L 940 820 L 960 1160" strokeWidth={8} />
        <Floor color="#e9d9c4" />
        <HandText x={480} y={110} text="polite no" size={64} color="#3d7a35" />
        <HandText x={1440} y={110} text="real no" size={64} color={RED} />
        <Figure x={480} y={FLOOR_Y} scale={1.45} shirt={GREEN} expression="happy" />
        <Bubble x={480} y={330} w={440} h={170} tx={500} ty={470} text={"maybe later? :)"} size={56} scale={popAt(now, 6.55)} />
        <Draw d="M 260 250 L 700 410" progress={ramp(now, 7.0, 7.15)} stroke={RED} strokeWidth={14} />
        <Draw d="M 260 410 L 700 250" progress={ramp(now, 7.12, 7.27)} stroke={RED} strokeWidth={14} />
        <Figure x={1440} y={FLOOR_Y} scale={1.6 * popAt(now, 7.2)} shirt={RED} expression="angry" crossedArms facing={-1} />
        <Bubble x={1440} y={290} w={330} h={190} tx={1420} ty={420} text="NO." size={120} color={RED} bold scale={slam} />
      </g>
    </Stage>
  );
};

// "A line you couldn't cross,"
export const S04Line: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hit = 8.95;
  const moving = now < hit;
  const x = moving ? ramp(now, 8.0, hit, 300, 1010) : 1010 - ramp(now, hit, hit + 0.12, 0, 60) + ramp(now, hit + 0.12, hit + 0.4, 0, 20);
  return (
    <Stage>
      <Cam dx={shakeAt(now, hit, 8)}>
        <CityStreet now={now} />
        <rect x={1122} y={180} width={60} height={FLOOR_Y - 180} rx={30} fill={RED} stroke="none" opacity={(0.2 + 0.1 * Math.sin(now * 12)) * ramp(now, 8.0, 8.3)} />
        <Draw d={`M 1152 190 L 1152 ${FLOOR_Y}`} progress={ramp(now, 8.0, 8.3)} stroke={RED} strokeWidth={18} />
        <Tag x={1152} y={150} text="THE LINE" color={RED} scale={popAt(now, 8.2)} size={54} />
        <Everyman x={x} y={FLOOR_Y} scale={1.6} walkPhase={moving ? now * 10 : undefined} expression={moving ? "happy" : "shock"} leftArm={moving ? 30 : 140} rightArm={moving ? 30 : 140} />
        <Title x={1020} y={360} text="BONK!" size={90} color={RED} rotate={12} scale={popAt(now, hit, 8)} />
      </Cam>
    </Stage>
  );
};

// "a door that stayed shut,"
export const S05Door: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hit = 10.3;
  return (
    <Stage>
      <Cam dx={shakeAt(now, hit, 10)} zoom={1.05}>
        <CityStreet now={now} />
        <Door x={1180} open={ramp(now, 10.05, hit, 1, 0)} sign={now > hit + 0.1 ? "CLOSED" : undefined} />
        <Everyman x={820} y={FLOOR_Y} scale={1.6} expression={now < hit ? "happy" : "shock"} rightArm={now < hit ? 80 : 30} />
        <Title x={1180} y={360} text="SLAM!" size={80} color={WHITE} rotate={-8} scale={popAt(now, hit, 8) * ramp(now, hit + 0.5, hit + 0.7, 1, 0)} />
      </Cam>
    </Stage>
  );
};

// "a person who genuinely did not care who you were."
export const S06Bouncer: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const shocked = now > 12.9;
  return (
    <Stage>
      <Gradient id="club-wall" top="#ff86c0" bottom="#e2559d" />
      <rect x={1080} y={430} width={360} height={FLOOR_Y - 430} rx={10} fill="#3a1030" />
      <rect x={1080} y={240} width={360} height={130} rx={18} fill={INK} />
      <HandText x={1260} y={308} text="VIP" size={100} color={GOLD} opacity={0.75 + 0.25 * Math.sin(now * 10)} />
      <path d={`M 950 ${FLOOR_Y} L 950 760`} strokeWidth={12} />
      <circle cx={950} cy={750} r={16} fill={GOLD} />
      <path d="M 950 770 Q 1020 830 1090 775" stroke={RED} strokeWidth={14} />
      <Floor color="#7a3a64" />
      <Bouncer x={1260} y={FLOOR_Y} scale={1.9} facing={-1} />
      <Everyman x={620} y={FLOOR_Y} scale={1.6} expression={shocked ? "shock" : "smug"} rightArm={shocked ? 150 : 60} leftArm={shocked ? 150 : 30} />
      <Bubble x={520} y={300} w={430} h={170} tx={600} ty={420} text={"Do you know\nwho I am?"} size={54} scale={popAt(now, 11.2)} />
      <Bubble x={1650} y={330} w={270} h={130} tx={1370} ty={380} text="Nope." size={76} scale={popAt(now, 12.55)} />
    </Stage>
  );
};

// "Think about how that felt. The flash of frustration."
export const S07Frustration: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const rage = ramp(now, 14.6, 15.6);
  const face = interpolateColors(rage, [0, 1], ["#ffffff", "#ff7a66"]);
  const shake = Math.sin(now * 70) * ramp(now, 15.3, 15.8, 0, 9);
  return (
    <Stage>
      <Sunburst now={now} c1={interpolateColors(rage, [0, 1], ["#ffb38a", "#ff5a3c"])} c2={interpolateColors(rage, [0, 1], ["#ffc9a8", "#ff7a52"])} cy={420} speed={10 + rage * 30} />
      <Floor color="#c9563a" />
      <Everyman x={960 + shake} y={FLOOR_Y} scale={2.0} face={face} expression={now < 14.3 ? "worried" : "angry"} leftArm={15} rightArm={15} />
      <Steam x={850 + shake} y={300} now={now} start={15.4} dir={-1} />
      <Steam x={1070 + shake} y={300} now={now} start={15.4} />
      <Title x={560} y={300} text="GRRR!" size={110} color={RED} rotate={-12} scale={popAt(now, 15.5, 8)} />
      <Draw d="M 1240 250 L 1280 190 L 1310 260 L 1350 180 L 1380 250 L 1420 190" progress={ramp(now, 15.6, 15.9)} stroke={RED} strokeWidth={9} />
    </Stage>
  );
};

// "The tiny reminder that the world does not revolve around you."
export const S08World: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const zoom = ramp(now, 16.4, 17.3, 2.6, 1);
  return (
    <Stage>
      <Gradient id="space" top="#1a2150" bottom="#3a2a70" />
      {new Array(30).fill(true).map((_, i) => (
        <Sparkle key={i} x={(i * 397) % 1920} y={(i * 211) % 1000} size={6 + (i % 4) * 3} now={now} phase={i} />
      ))}
      <Cam zoom={zoom} fx={960} fy={330}>
        <ellipse cx={960} cy={560} rx={420} ry={120} stroke="#9fb4ff" strokeWidth={5} strokeDasharray="22 22" strokeDashoffset={-now * 60} />
        <Globe x={960} y={560} now={now} id="hook-globe" />
        <Figure x={960} y={312} scale={0.42} shirt="#1f63c6" hat="cap" hatColor="#1f63c6" expression="happy" />
      </Cam>
      <HandText x={1380} y={180} text="you" size={80} color={GOLD} scale={popAt(now, 17.4)} />
      <Arrow from={[1330, 200]} to={[1010, 250]} progress={ramp(now, 17.5, 17.8)} color={GOLD} />
      <Tag x={960} y={930} text="NOT the center of the universe" size={50} color={RED} scale={popAt(now, 18.5)} />
    </Stage>
  );
};

// "Now, here's the thing. Nobody tells you about being rich."
export const S09BeingRich: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const enter = popAt(now, 21.0, 14);
  return (
    <Stage>
      <GoldRoom now={now} />
      <Everyman x={500} y={FLOOR_Y} scale={1.5} expression={now < 21.3 ? "neutral" : "shock"} facing={1} />
      <Billionaire x={2300 - 1100 * enter} y={FLOOR_Y} scale={1.75} facing={-1} rightArm={60} leftArm={20} />
      <Title x={1150} y={115} text="BEING RICH" size={140} color={GOLD} scale={popAt(now, 22.1, 10)} />
    </Stage>
  );
};

// "The wealthiest people on the planet almost never feel that anymore."
const YES_MEN = [
  { x: 280, text: "YES!", at: 22.8 },
  { x: 560, text: "Of course!", at: 23.3 },
  { x: 1360, text: "Absolutely!", at: 23.8 },
  { x: 1640, text: "Great idea,\nboss!", at: 24.3 },
];

export const S10YesMen: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const no = popAt(now, 24.8);
  const swatted = ramp(now, 25.2, 25.6);
  return (
    <Stage>
      <GoldRoom now={now} />
      <Billionaire x={960} y={FLOOR_Y} scale={1.6} expression="grin" />
      {YES_MEN.map((m, i) => {
        const facing = m.x < 960 ? 1 : -1;
        const hop = -Math.abs(Math.sin(now * 6 + i)) * 14;
        return (
          <React.Fragment key={m.x}>
            <YesMan x={m.x} y={FLOOR_Y + hop} scale={1.3 * popAt(now, m.at - 0.2)} facing={facing} leftArm={140} rightArm={140} blinkOffset={i * 20} />
            <Bubble x={m.x} y={330} w={260} h={m.text.includes("\n") ? 150 : 110} tx={m.x + facing * 20} ty={460} text={m.text} size={48} scale={popAt(now, m.at)} />
          </React.Fragment>
        );
      })}
      <g transform={`translate(${swatted * 900} ${-swatted * 400}) rotate(${swatted * 200} 960 260)`}>
        <Bubble x={960} y={260} w={170} h={100} tx={990} ty={340} text="no?" size={50} color={RED} scale={no * (1 - swatted * 0.5)} />
      </g>
      <Tag x={960} y={100} text={'times heard "NO" this year: 0'} size={48} scale={popAt(now, 25.4)} />
    </Stage>
  );
};

// "And that's not the perk you think it is."
export const S11Perk: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const open = ramp(now, 27.45, 27.75);
  const opened = now > 27.5;
  return (
    <Stage>
      <GoldRoom now={now} />
      <rect x={-80} y={-80} width={2080} height={1240} fill="#1b1030" stroke="none" opacity={ramp(now, 27.5, 28.2, 0, 0.55)} />
      <Billionaire x={560} y={FLOOR_Y} scale={1.6} expression={opened ? "shock" : "grin"} rightArm={opened ? 150 : 85} leftArm={opened ? 150 : 30} />
      <Cloud x={1200} y={560} scale={ramp(now, 27.55, 28.1, 0, 1.25)} fill="#3c3c46" />
      <HandText x={1200} y={570} text="uh oh..." size={76} color={WHITE} opacity={ramp(now, 27.9, 28.1)} />
      <Gift x={1200} scale={1.3 * popAt(now, 25.95)} lid={open} tag="PERK" />
      <Title x={1500} y={330} text="?" size={160} color={RED} scale={popAt(now, 26.6, 8) * (1 - open)} rotate={12} />
    </Stage>
  );
};

// "It might be the exact thing that quietly destroys their brains."
export const S12Brains: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const crack = ramp(now, 30.95, 31.7);
  const shake = shakeAt(now, 30.95, 12, 0.6);
  return (
    <Stage>
      <Cam zoom={ramp(now, 28.5, 32, 1, 1.15)} fy={560} dx={shake}>
        <BrainLab now={now} />
        <Brain
          x={960}
          y={FLOOR_Y}
          scale={1.7 * popAt(now, 28.6)}
          mood={now < 30.3 ? "happy" : now < 30.95 ? "worried" : "scared"}
          cracks={crack}
          drain={ramp(now, 31.0, 31.9)}
          leftArm={now < 30.95 ? 140 : 40}
          rightArm={now < 30.95 ? 140 : 40}
        />
      </Cam>
      <rect x={-80} y={-80} width={2080} height={1240} fill={PURPLE} stroke="none" opacity={ramp(now, 31.6, 32.0, 0, 0.35)} />
      <HandText x={960} y={120} text="quietly..." size={80} color="#e8dcff" opacity={ramp(now, 30.3, 30.6)} />
      <Title x={1500} y={360} text="CRACK!" size={90} color={RED} rotate={10} scale={popAt(now, 31.0, 8)} />
    </Stage>
  );
};
