// Section 11 — THE MECHANISM (10:36.8 – 11:41.5)
import React from "react";
import { CityStreet, Floor, GoldRoom, Gradient } from "../lib/backgrounds";
import { Bubble, Cam, ChapterTag, Draw, HandText, Stage, Stamp, Title } from "../lib/draw";
import { Billionaire, Everyman } from "../lib/Figure";
import { Bench, BigNo, Car, Globe, Magnifier, Tag } from "../lib/props";
import { BalanceScale, CashStack, Counter, GlassBubble } from "../lib/props2";
import { Gears } from "../lib/props4";
import { Knob } from "../lib/props5";
import { BankStatement, Blueprint, Cable, FeedbackLoop, ParkingMeter, SpeedCamera, Threads, Ticket } from "../lib/props7";
import { BLUE, FLOOR_Y, GOLD, GREEN, RED, SceneProps, WHITE, popAt, ramp, shakeAt, useNow } from "../lib/theme";

const LOOP = ["mistake", "sting", "lesson", "better choices"];

// "OK, so let's pull the threads together, because all of this is actually one story."
export const P7S10Threads: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const pull = ramp(now, 637.6, 639.4);
  const icons: [number, number, string][] = [
    [240, 260, "treadmill"],
    [300, 760, "friction"],
    [960, 200, "candy study"],
    [1650, 280, "mirror neurons"],
    [1620, 780, "baboons"],
  ];
  return (
    <Stage>
      <Blueprint />
      <Threads x={960} y={560} pull={pull} anchors={icons.map(([x, y]) => [x, y])} />
      {icons.map(([x, y, label], i) => (
        <Tag key={label} x={x + (960 - x) * pull * 0.6} y={y + (560 - y) * pull * 0.6} text={label} size={44} scale={popAt(now, 636.9 + i * 0.1)} />
      ))}
      <Title x={960} y={560} text="ONE STORY" size={130} color={GOLD} scale={popAt(now, 640.4, 9)} />
      <ChapterTag now={now} at={636.9} label="THE MECHANISM" color={BLUE} hold={2.5} />
    </Stage>
  );
};

// "Remember that thing I said at the start, the last time someone told you no? That's not a random example, that's the mechanism."
export const P7S11Callback: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hit = 645.3;
  return (
    <Stage>
      <Cam dx={shakeAt(now, hit, 10)}>
        <CityStreet now={now} />
        <Bench x={760} />
        <Everyman x={760} y={FLOOR_Y} scale={1.5} sitting expression={now < hit ? "neutral" : "shock"} />
        <Tag x={760} y={250} text="remember this?" size={50} scale={popAt(now, 641.2)} />
        {now >= hit && <BigNo x={1350} y={420} scale={2.4 - 1.4 * popAt(now, hit, 14, 240)} />}
      </Cam>
      <Gears x={1560} y={860} now={now} s={0.6 * popAt(now, 647.5)} />
      <Title x={960} y={960} text="THE MECHANISM" size={96} color={WHITE} scale={popAt(now, 647.6)} />
    </Stage>
  );
};

// "Money, in a normal life, functions as a feedback system. It tells you when you've messed up."
export const P7S12Feedback: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Blueprint />
      <FeedbackLoop x={960} y={580} labels={LOOP} drawn={ramp(now, 649.6, 651.8)} />
      <Title x={960} y={100} text="A FEEDBACK SYSTEM" size={90} color="#8ce99a" scale={popAt(now, 650.3)} />
      <Tag x={960} y={1000} text="it tells you when you messed up" size={46} scale={popAt(now, 652.4)} />
    </Stage>
  );
};

// "A parking ticket stings, so you check the meter next time."
export const P7S13Parking: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <CityStreet now={now} />
      <Car x={760} y={FLOOR_Y + 30} scale={0.9} color={RED} />
      <ParkingMeter x={1150} s={1.1} />
      <Ticket x={690} y={740} s={0.7 * popAt(now, 653.6)} title="PARKING" amount="$50" />
      <Title x={560} y={400} text="STING!" size={90} color={RED} scale={popAt(now, 654.0, 9)} rotate={-8} />
      <Everyman x={1400} y={FLOOR_Y} scale={1.4} facing={-1} leftArm={now > 654.8 ? 95 : 30} expression="worried" />
      <Tag x={1400} y={330} text="check the meter next time" size={42} scale={popAt(now, 655.0)} />
    </Stage>
  );
};

// "An overdraft fee stings. So you watch your spending."
export const P7S14Overdraft: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="p7-bank" top="#eaf6ff" bottom="#c9e4ff" />
      <Floor color="#9dbbe0" />
      <BankStatement x={1250} y={500} s={0.95 * popAt(now, 656.6)} highlight={ramp(now, 657.5, 657.9)} />
      <Title x={1250} y={930} text="STING!" size={80} color={RED} scale={popAt(now, 657.8, 9)} />
      <Everyman x={500} y={FLOOR_Y} scale={1.5} rightArm={100} rightItem={<Magnifier scale={1.3} />} expression={now > 658.8 ? "worried" : "shock"} />
      <Tag x={500} y={300} text="watch your spending" size={46} scale={popAt(now, 658.9)} />
    </Stage>
  );
};

// "A speeding fine stings, so you slow down."
export const P7S15Speeding: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const slow = ramp(now, 661.6, 662.3);
  const x = 300 + ramp(now, 660.1, 661.6, 0, 700) + slow * 120;
  return (
    <Stage>
      <CityStreet now={now} />
      <SpeedCamera x={1500} flash={now > 660.5 && now < 660.75} />
      {slow < 0.5 && [0, 1, 2].map((i) => <path key={i} d={`M ${x - 260 - i * 30} ${FLOOR_Y - 60 - i * 36} L ${x - 440 - i * 30} ${FLOOR_Y - 60 - i * 36}`} strokeWidth={6} opacity={0.5} />)}
      <Car x={x} y={FLOOR_Y + 30} scale={0.8} color={BLUE} wheelSpin={now * (800 - slow * 700)} />
      <Ticket x={1500} y={330} s={0.8 * popAt(now, 660.7)} title="SPEEDING" amount="$200" rot={6} />
      <Tag x={960} y={200} text="…so you slow down" size={50} color={GREEN} scale={popAt(now, 661.8)} />
    </Stage>
  );
};

// "The sting is the lesson. That's friction doing its job, keeping you calibrated.
//  It's the quiet voice that says other people's rules apply to you, too."
export const P7S16Calibrated: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Blueprint />
      <Title x={960} y={120} text="THE STING = THE LESSON" size={90} color={GOLD} scale={popAt(now, 662.5)} />
      <Knob x={620} y={560} value={0.5 + Math.sin(now * 2) * 0.03} label="CALIBRATED" s={1.3 * popAt(now, 665.2)} />
      <Tag x={620} y={820} text="friction doing its job ✓" size={46} color={GREEN} scale={popAt(now, 664.2)} />
      <Everyman x={1380} y={FLOOR_Y} scale={1.4} expression="neutral" />
      <Bubble x={1460} y={330} w={500} h={150} tx={1400} ty={450} text={"(psst… the rules\napply to you too)"} size={40} scale={popAt(now, 667.0)} />
    </Stage>
  );
};

// "Now take the same system and multiply the person's money by a million."
export const P7S17Million: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Cam dx={shakeAt(now, 672.3, 12)}>
        <GoldRoom now={now} />
        <Billionaire x={560} y={FLOOR_Y} scale={1.5} expression="grin" leftArm={150} rightArm={150} />
        <CashStack x={1400} rows={6} cols={4} shown={ramp(now, 672.4, 673.6)} s={0.9} />
      </Cam>
      <Title x={1300} y={200} text="× 1,000,000" size={140} color={GREEN} scale={popAt(now, 672.2, 9)} />
    </Stage>
  );
};

// "The parking ticket becomes a rounding error. The speeding fine becomes irrelevant."
export const P7S18Rounding: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const fineShrink = 1 - ramp(now, 677.3, 677.9, 0, 0.9);
  return (
    <Stage>
      <GoldRoom now={now} />
      <CashStack x={560} rows={8} cols={5} s={0.85} />
      <Ticket x={1000} y={820} s={0.35 * popAt(now, 674.8)} title="PARKING" amount="$50" />
      <Tag x={1000} y={700} text="a rounding error" size={46} scale={popAt(now, 676.1)} />
      <Ticket x={1500} y={420} s={0.9 * fineShrink * popAt(now, 676.8)} title="SPEEDING" amount="$200" rot={8} />
      <Tag x={1500} y={640} text="irrelevant" size={52} color={RED} scale={popAt(now, 677.6)} />
      <Counter x={960} y={120} value={1e9} size={80} />
    </Stage>
  );
};

// "There are countries where fines scale with income precisely because a flat fine means nothing to a rich person,
//  and a billionaire can speed with impunity and never feel it."
export const P7S19Impunity: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const part2 = now > 684.2;
  const carX = ramp(now, 684.6, 686.2, -500, 2400);
  return (
    <Stage>
      {!part2 && (
        <g>
          <Gradient id="p7-world" top="#1a2150" bottom="#3a2a70" />
          <Globe x={520} y={560} now={now} id="p7-globe" scale={0.95} />
          <BalanceScale x={1400} y={900} s={0.9 * popAt(now, 679.6)} tilt={ramp(now, 681.6, 682.4, 0, -14)} />
          <Tag x={1400} y={200} text="fines scale with income" size={48} scale={popAt(now, 679.8)} />
          <Tag x={1400} y={960} text="flat fine = means nothing to the rich" size={40} color={RED} scale={popAt(now, 681.8)} />
        </g>
      )}
      {part2 && (
        <g>
          <CityStreet now={now} />
          <SpeedCamera x={1100} flash={now > 685.3 && now < 685.55} />
          <Car x={carX} y={FLOOR_Y + 40} scale={0.9} color={GOLD} wheelSpin={now * 1300} />
          <Title x={960} y={170} text="WITH IMPUNITY" size={100} color={GOLD} scale={popAt(now, 685.7)} />
          <HandText x={carX + 60} y={640} text="ha ha!" size={50} color={WHITE} opacity={ramp(now, 685.0, 685.2)} />
          <Tag x={960} y={320} text="…and never feel it" size={46} scale={popAt(now, 686.8)} />
        </g>
      )}
    </Stage>
  );
};

// "The sting disappears, and when the sting disappears, the lesson disappears with it. The feedback loop breaks."
export const P7S20Breaks: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const faded = [0, ramp(now, 687.8, 688.3), ramp(now, 690.5, 691.0), 0];
  return (
    <Stage>
      <Cam dx={shakeAt(now, 692.3, 12)}>
        <Blueprint />
        <FeedbackLoop x={960} y={580} labels={LOOP} drawn={1} faded={faded} broken={ramp(now, 692.2, 692.5)} />
      </Cam>
      <Title x={960} y={100} text="THE LOOP BREAKS" size={96} color={RED} scale={popAt(now, 692.3, 9)} />
    </Stage>
  );
};

// "A person who never feels consequences stops being shaped by them. Not because they're evil,
//  because the signal that was supposed to correct them has been unplugged."
export const P7S21Unplugged: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const unplug = ramp(now, 700.4, 700.9);
  return (
    <Stage>
      <Gradient id="p7-end" top="#2b3566" bottom="#161d3d" />
      <Floor color="#1e2549" />
      <GlassBubble x={560} y={640} r={300} />
      <Billionaire x={560} y={FLOOR_Y - 60} scale={1.3} expression="smug" />
      {new Array(6).fill(true).map((_, i) => {
        const t = (((now - 693.0) * 1.2 + i / 6) % 1 + 1) % 1;
        const a = (i / 6) * Math.PI * 2;
        const r = 520 - t * 220;
        return now > 693.0 && now < 697 ? (
          <HandText key={i} x={560 + Math.cos(a) * r} y={620 + Math.sin(a) * r * 0.6} text="consequence" size={30} color={RED} opacity={1 - t} />
        ) : null;
      })}
      <Tag x={560} y={180} text="never feels consequences" size={46} scale={popAt(now, 694.2)} />
      <Tag x={1380} y={320} text="evil?" size={56} scale={popAt(now, 697.0)} />
      <Draw d="M 1300 320 L 1460 320" progress={ramp(now, 697.4, 697.6)} stroke={RED} strokeWidth={12} />
      <Cable x={1080} y={720} unplug={unplug} label="SIGNAL" />
      <Stamp now={now} at={700.9} x={1400} y={520} text="UNPLUGGED" size={80} rotate={-6} />
    </Stage>
  );
};
