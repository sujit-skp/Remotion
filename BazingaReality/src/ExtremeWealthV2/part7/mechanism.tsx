// PART 7, sequences E–I (10:35.7 – 11:41.5): 11. THE MECHANISM. Zoom-throughs link the blueprint and the street.
import React from "react";
import { CityStreet, GoldRoom } from "../../ExtremeWealth/lib/backgrounds";
import { Bubble, ChapterTag, Draw, HandText, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Billionaire, Everyman } from "../../ExtremeWealth/lib/Figure";
import { Bench, BigNo, Car, Tag } from "../../ExtremeWealth/lib/props";
import { BalanceScale, CashStack, GlassBubble } from "../../ExtremeWealth/lib/props2";
import { Gears, Phone } from "../../ExtremeWealth/lib/props4";
import { Knob } from "../../ExtremeWealth/lib/props5";
import { BankStatement, Blueprint, Cable, FeedbackLoop, ParkingMeter, SpeedCamera, Threads, Ticket } from "../../ExtremeWealth/lib/props7";
import { BLUE, FLOOR_Y, GOLD, GREEN, RED, SceneProps, WHITE, popAt, ramp, shakeAt, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { BounceWord, RoofHat, Wash } from "../lib/p7-props";

const LOOP = ["mistake", "sting", "lesson", "better choices"];
const out = (now: number, at: number) => ramp(now, at, at + 0.3, 1, 0);

// E — "Okay. So let's pull the threads together, because all of this is actually one story. Remember that thing I said at
// the start — the last time someone told you no. That's not a random example. That's the mechanism."
const ICONS: readonly [number, number, string][] = [
  [300, 280, "treadmill"],
  [330, 790, "friction"],
  [960, 220, "candy study"],
  [1620, 290, "mirror neurons"],
  [1600, 800, "baboons"],
];
export const E_Threads: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const pull = ease(ramp(now, 637.5, 639.4));
  const flash = ramp(now, 640.95, 641.25) * ramp(now, 641.3, 641.7, 1, 0);
  const street = now >= 641.25;
  const hit = 644.85;
  const noS = now < hit ? 0 : 2.4 - 1.4 * popAt(now, hit, 14, 240);
  const toGear = ease(ramp(now, 647.1, 647.7));
  return (
    <Stage>
      {!street && (
        <Shot
          now={now}
          keys={[
            [635.7, 1, 960, 540],
            [640.8, 1, 960, 540],
            [641.25, 2.8, 960, 560],
          ]}
        >
          <Blueprint />
          <Threads x={960} y={560} pull={pull} anchors={ICONS.map(([x, y]) => [x, y])} />
          {ICONS.map(([x, y, label], i) => (
            <Tag key={label} x={x + (960 - x) * pull * 0.45} y={y + (560 - y) * pull * 0.45} text={label} size={46} scale={popAt(now, 636.9 + i * 0.14)} rotate={i % 2 ? 3 : -3} />
          ))}
          <circle cx={960} cy={560} r={40 * popAt(now, 639.3)} fill={GOLD} strokeWidth={6} />
          <Title x={960} y={560} text="ONE STORY" size={130} color={GOLD} scale={popAt(now, 639.9, 9)} />
        </Shot>
      )}
      {street && (
        <Shot
          now={now}
          keys={[
            [641.25, 1.25, 820, 600],
            [644.6, 1.1, 900, 560],
            [645.0, 1, 960, 540],
          ]}
          dx={shakeAt(now, hit, 14)}
        >
          <CityStreet now={now} />
          <Bench x={640} />
          <Everyman x={640} y={FLOOR_Y} scale={1.7} sitting expression={now < hit ? "neutral" : "shock"} leftArm={now < hit ? 30 : 160} rightArm={now < hit ? 30 : 160} />
          <Tag x={640} y={230} text="remember this?" size={52} scale={popAt(now, 641.7) * out(now, 644.5)} rotate={-3} />
          <Gears x={1340} y={330} now={now} s={0.9 * popAt(now, 647.3)} />
          <BigNo x={1340} y={430 - 100 * toGear} scale={noS * (1 - 0.72 * toGear)} />
        </Shot>
      )}
      {street && <Title x={1300} y={720} text="THE MECHANISM" size={100} color={WHITE} scale={popAt(now, 647.45, 10)} rotate={-3} />}
      {street && <Tag x={1320} y={870} text="not a random example" size={46} scale={popAt(now, 646.8) * out(now, 647.3)} rotate={2} />}
      <Wash color="#ffffff" opacity={flash} />
      <ChapterTag now={now} at={636.2} label="THE MECHANISM" color={BLUE} hold={2.6} />
    </Stage>
  );
};

// G — "Money, in a normal life, functions as a feedback system. It tells you when you've messed up. A parking ticket stings,
// so you check the meter next time. An overdraft fee stings, so you watch your spending. A speeding fine stings, so you slow
// down. The sting is the lesson. That's friction doing its job, keeping you calibrated — it's the quiet voice that says other
// people's rules apply to you too."
export const G_Stings: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const flash = ramp(now, 653.1, 653.4) * ramp(now, 653.45, 653.85, 1, 0);
  const street = now >= 653.4;
  const ticketHit = 654.4;
  const statementOut = out(now, 660.1);
  const drive = ramp(now, 660.2, 661.4);
  const slow = ramp(now, 661.4, 663.8);
  const carX = -300 + 1500 * drive + 1400 * slow;
  const fast = now > 660.2 && now < 661.5;
  const lessonOut = out(now, 666.6);
  return (
    <Stage>
      {!street && (
        <Shot
          now={now}
          keys={[
            [648.1, 1, 960, 540],
            [652.8, 1, 960, 540],
            [653.4, 2.6, 1260, 580],
          ]}
        >
          <Blueprint />
          <FeedbackLoop x={960} y={580} labels={LOOP} drawn={ramp(now, 649.2, 651.6)} />
          <Title x={960} y={110} text="A FEEDBACK SYSTEM" size={90} color="#8ce99a" scale={popAt(now, 649.5)} />
          <Tag x={960} y={1010} text="it tells you when you messed up" size={44} scale={popAt(now, 652.2)} />
        </Shot>
      )}
      {street && (
        <Shot
          now={now}
          keys={[
            [653.4, 1.3, 760, 600],
            [656.7, 1.3, 760, 600],
            [657.2, 1.3, 1250, 560],
            [660.0, 1.3, 1250, 560],
            [660.5, 1, 960, 540],
            [666.6, 1, 960, 540],
            [667.6, 1.2, 950, 480],
          ]}
          dx={shakeAt(now, ticketHit, 8)}
        >
          <CityStreet now={now} />
          <Car x={500} y={FLOOR_Y + 20} scale={0.95} color={RED} />
          <Ticket x={530} y={775} s={0.45 * popAt(now, 653.8)} title="PARKING" amount="$50" rot={-8} />
          <ParkingMeter x={870} s={1.0} />
          <Everyman
            x={1120}
            y={FLOOR_Y}
            scale={1.7}
            facing={now > 656.7 && now < 662.6 ? 1 : -1}
            expression={now < ticketHit ? "neutral" : now < 655.3 ? "shock" : now < 657.4 ? "neutral" : now < 662.6 ? "worried" : "happy"}
            leftArm={now > 655.3 && now < 656.7 ? 95 : 30}
            rightArm={now > 657.0 && now < 660.2 ? 100 : 30}
            rightItem={now > 657.0 && now < 660.2 ? <Phone s={1.2} /> : undefined}
          />
          <Title x={560} y={520} text="STING!" size={96} color={RED} scale={popAt(now, ticketHit, 9) * out(now, 655.6)} rotate={-8} />
          <Tag x={870} y={380} text="check the meter ✓" size={44} color={GREEN} scale={popAt(now, 655.4) * out(now, 656.8)} rotate={-3} />
          <g opacity={statementOut}>
            <BankStatement x={1610} y={520} s={0.62 * popAt(now, 657.2)} highlight={ramp(now, 658.0, 658.4)} />
            <Title x={1620} y={270} text="STING!" size={80} color={RED} scale={popAt(now, 658.5, 9)} rotate={6} />
            <Tag x={1560} y={840} text="watch your spending" size={44} scale={popAt(now, 659.8)} rotate={-2} />
          </g>
          <g transform={`translate(1760 ${FLOOR_Y}) scale(${popAt(now, 660.2)}) translate(-1760 ${-FLOOR_Y})`}>
            <SpeedCamera x={1760} flash={now > 660.9 && now < 661.15} />
          </g>
          <Ticket x={1700} y={330} s={0.7 * popAt(now, 661.0) * out(now, 662.6)} title="SPEEDING" amount="$200" rot={6} />
          {fast &&
            [0, 1, 2].map((i) => (
              <path key={i} d={`M ${carX - 240 - i * 30} ${FLOOR_Y - 20 - i * 40} L ${carX - 460 - i * 30} ${FLOOR_Y - 20 - i * 40}`} strokeWidth={7} opacity={0.5} />
            ))}
          <Car x={carX} y={FLOOR_Y + 80} scale={0.85} color={BLUE} wheelSpin={now * (900 - slow * 700)} />
          <Tag x={1100} y={200} text="…so you slow down" size={48} color={GREEN} scale={popAt(now, 661.8) * out(now, 662.6)} rotate={2} />
          <g opacity={lessonOut}>
            <Knob x={1480} y={560} value={0.5 + Math.sin(now * 2) * 0.03} label="CALIBRATED" s={0.9 * popAt(now, 664.5)} />
            <Tag x={1500} y={820} text="friction doing its job ✓" size={40} color={GREEN} scale={popAt(now, 664.2)} rotate={-2} />
          </g>
          <Bubble x={640} y={270} w={600} h={150} tx={1040} ty={440} text={"psst… other people's\nrules apply to you too"} size={40} fill="#fff8d6" scale={popAt(now, 667.1)} />
        </Shot>
      )}
      {street && <Title x={960} y={120} text="THE STING = THE LESSON" size={84} color={GOLD} scale={popAt(now, 662.9) * lessonOut} />}
      <Wash color="#ffffff" opacity={flash} />
    </Stage>
  );
};

// H — "Now take the same system and multiply the person's money by a million. The parking ticket becomes a rounding error.
// The speeding fine becomes irrelevant."
export const H_Million: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const boom = 672.1;
  const shrink1 = ease(ramp(now, 675.5, 676.0));
  const shrink2 = ease(ramp(now, 677.9, 678.3));
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [670.65, 1.35, 700, 560],
          [671.8, 1.35, 700, 560],
          [672.5, 1, 960, 540],
        ]}
        dx={shakeAt(now, boom, 12)}
      >
        <GoldRoom now={now} />
        <Billionaire x={560} y={FLOOR_Y} scale={1.8} expression="grin" leftArm={now > boom ? 150 : 40} rightArm={now > boom ? 150 : 40} />
        <CashStack x={1450} rows={7} cols={4} s={1.05} shown={ramp(now, 672.5, 673.8)} />
        <Ticket x={990} y={720 + 60 * shrink1} s={0.85 * popAt(now, 674.6) * (1 - 0.88 * shrink1)} title="PARKING" amount="$50" />
        <Tag x={920} y={870} text="a rounding error" size={46} scale={popAt(now, 675.9)} rotate={-3} />
        <Ticket x={990} y={380} s={0.8 * popAt(now, 677.0) * (1 - 0.9 * shrink2)} title="SPEEDING" amount="$200" rot={8} />
        <Tag x={990} y={500} text="irrelevant" size={52} color={RED} scale={popAt(now, 678.0)} rotate={4} />
      </Shot>
      <Title x={1430} y={170} text="× 1,000,000" size={126} color={GREEN} scale={popAt(now, boom, 9)} rotate={-3} />
    </Stage>
  );
};

// I — "There are countries where fines scale with income precisely because a flat fine means nothing to a rich person,
// and a billionaire can speed with impunity and never feel it."
export const I_Impunity: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const tilt = ramp(now, 680.9, 681.7, 0, 16);
  const carX = ramp(now, 684.5, 686.3, -500, 2500);
  const flashOn = now > 685.25 && now < 685.5;
  const drop = ease(ramp(now, 685.5, 686.3));
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [678.8, 1.25, 700, 540],
          [684.0, 1.25, 700, 540],
          [684.7, 1.25, 1230, 540],
        ]}
      >
        <CityStreet now={now} />
        <Wash color="#5b2a7a" opacity={0.18} />
        <BalanceScale x={520} s={0.85 * popAt(now, 679.4)} tilt={tilt} />
        {/* Same speeding offence, fine sized to each income */}
        <g transform={`rotate(${tilt} 520 ${FLOOR_Y - 323})`}>
          <g transform={`translate(${520 - 212} ${FLOOR_Y - 323 + 100}) rotate(${-tilt})`}>
            <Ticket x={0} y={0} s={0.35 * popAt(now, 680.2)} title="YOU" amount="$50" rot={-4} />
          </g>
          <g transform={`translate(${520 + 212} ${FLOOR_Y - 323 + 100}) rotate(${-tilt})`}>
            <Ticket x={0} y={-10} s={0.62 * popAt(now, 680.5)} title="BILLIONAIRE" amount="$500k" rot={4} />
          </g>
        </g>
        <g opacity={ramp(now, 683.7, 684.0, 1, 0)}>
          <Tag x={600} y={220} text="some countries: fines scale with income" size={42} scale={popAt(now, 679.9)} rotate={-2} />
          <Tag x={600} y={340} text="a flat fine = means nothing" size={42} color={RED} scale={popAt(now, 682.2)} rotate={2} />
        </g>
        <SpeedCamera x={1450} flash={flashOn} />
        <Ticket x={1450 + 60 * drop} y={380 + 560 * drop} s={0.6 * popAt(now, 685.4)} title="SPEEDING" amount="$200" rot={10 + 60 * drop} />
        {carX > -400 && carX < 2400 && (
          <g>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M ${carX - 240 - i * 30} ${FLOOR_Y - i * 40} L ${carX - 520 - i * 30} ${FLOOR_Y - i * 40}`} strokeWidth={7} opacity={0.5} />
            ))}
            <Car x={carX} y={FLOOR_Y + 60} scale={0.95} color={GOLD} wheelSpin={now * 1300} />
            <RoofHat x={carX - 20} y={FLOOR_Y + 60 - 200} s={0.9} />
            <HandText x={carX + 60} y={640} text="ha ha!" size={54} color={WHITE} outline="#1b1b1b" />
          </g>
        )}
      </Shot>
      <Title x={960} y={190} text="WITH IMPUNITY" size={110} color={GOLD} scale={popAt(now, 685.45, 9)} rotate={-3} />
      <Tag x={960} y={330} text="…and never feel it" size={48} scale={popAt(now, 686.0)} rotate={2} />
    </Stage>
  );
};

// J — "The sting disappears. And when the sting disappears, the lesson disappears with it. The feedback loop breaks. A person
// who never feels consequences stops being shaped by them. Not because they're evil. Because the signal that was supposed to
// correct them has been unplugged."
const BOUNCE = ["consequence", "no", "fine", "consequence", "wait", "no"];
export const J_Unplugged: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const faded = [0, ramp(now, 687.4, 687.9), ramp(now, 690.6, 691.1), 0];
  const broken = ramp(now, 692.75, 693.05);
  const away = ease(ramp(now, 693.4, 694.2));
  const bubble = popAt(now, 693.9);
  const unplug = ramp(now, 700.3, 700.75);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [686.85, 1.1, 960, 560],
          [692.6, 1, 960, 540],
          [697.6, 1, 960, 540],
          [698.6, 1.12, 1060, 560],
        ]}
        dx={shakeAt(now, 692.8, 12)}
      >
        <Blueprint />
        <Wash color="#0b1638" opacity={0.35 * away} />
        {away < 1 && (
          <g opacity={1 - away} transform={`translate(${-500 * away} ${-300 * away}) scale(${1 - 0.5 * away})`}>
            <FeedbackLoop x={960} y={560} labels={LOOP} drawn={1} faded={faded} broken={broken} />
          </g>
        )}
        <Title x={960} y={100} text="THE LOOP BREAKS" size={96} color={RED} scale={popAt(now, 692.9, 9) * (1 - away)} />
        {bubble > 0.01 && (
          <g transform={`translate(640 620) scale(${bubble}) translate(-640 -620)`}>
            <GlassBubble x={640} y={620} r={350} />
            <Billionaire x={640} y={910} scale={1.45} expression="smug" crossedArms />
          </g>
        )}
        {now > 694.3 &&
          BOUNCE.map((w, i) => {
            const t = ((((now - 694.3) * 0.9 + i / BOUNCE.length) % 1) + 1) % 1;
            const a = (i / BOUNCE.length) * Math.PI * 2 + 0.4;
            const r = t < 0.5 ? 580 - t * 2 * 200 : 380 + (t - 0.5) * 2 * 200;
            return <BounceWord key={i} x={640 + Math.cos(a) * r * 0.78} y={640 + Math.sin(a) * r * 0.62} text={w} opacity={ramp(t, 0, 0.1) * ramp(t, 0.8, 1, 1, 0) * ramp(now, 697.3, 697.8, 1, 0)} />;
          })}
        <Tag x={640} y={170} text="never feels consequences" size={46} scale={popAt(now, 694.6)} rotate={-2} />
        <Tag x={1450} y={300} text="evil?" size={64} scale={popAt(now, 696.6)} />
        <Draw d="M 1370 300 L 1530 300" progress={ramp(now, 697.2, 697.45)} stroke={RED} strokeWidth={12} />
        <g opacity={ramp(now, 697.9, 698.3)}>
          <Cable x={1100} y={760} unplug={unplug} label="SIGNAL" />
        </g>
      </Shot>
      <Stamp now={now} at={700.8} x={1330} y={500} text="UNPLUGGED" size={84} rotate={-6} />
    </Stage>
  );
};
