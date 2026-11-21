// Sections 12–14 — THE INVISIBLE DECLINE, THE ANSWER, CLOSE (11:41.5 – 14:16.0)
import React from "react";
import { interpolateColors } from "remotion";
import { Brain } from "../lib/Brain";
import { CityStreet, Floor, Gradient } from "../lib/backgrounds";
import { NightRoom } from "../lib/backgrounds2";
import { Bubble, Cam, ChapterTag, Draw, HandText, Sparkle, Stage, Stamp, Title } from "../lib/draw";
import { Billionaire, Everyman, Figure } from "../lib/Figure";
import { BigNo, Car, Globe, Tag } from "../lib/props";
import { Bed, Bill, WallClock } from "../lib/props2";
import { Gym, Thermostat, Treadmill } from "../lib/props3";
import { Airport, FloorSitter, Gears, HeartPlus, Queue, Suitcase } from "../lib/props4";
import { Cobwebs, Knob } from "../lib/props5";
import { Armchair, Crosshair, EmptyHeart, Iceberg, Island, LikeButton, MonsterShadow, PictureFrame, ProtestSign, Receipt, SubscribeButton, Vault, Villain } from "../lib/props8";
import { BLUE, FLOOR_Y, GOLD, GREEN, PURPLE, RED, SceneProps, WHITE, popAt, ramp, useNow } from "../lib/theme";

const TEAL_DARK = "#082426";

const Grey: React.FC<{ readonly id: string }> = ({ id }) => (
  <>
    <Gradient id={id} top="#d5d8de" bottom="#aeb2ba" />
    <Floor color="#8f949c" />
  </>
);
const Teal: React.FC<{ readonly id: string }> = ({ id }) => (
  <>
    <Gradient id={id} top="#135257" bottom={TEAL_DARK} />
    <Floor color="#0d3a3d" />
  </>
);

// "Here's the part that keeps me up at night: you would not notice this happening to you."
export const P8S01Night: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <NightRoom />
      <Bed x={760} s={1.1} />
      <WallClock x={1470} y={330} hour={3} minute={now * 2} />
      <Title x={960} y={150} text="YOU WOULDN'T NOTICE" size={96} color={WHITE} scale={popAt(now, 705.0)} />
      <ChapterTag now={now} at={701.6} label="THE INVISIBLE DECLINE" color={PURPLE} hold={2.8} />
    </Stage>
  );
};

// "There's no moment where a billionaire wakes up and says, 'I think I'll stop caring about other people today.'"
export const P8S02WakesUp: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="p8-morning" top="#fff3d6" bottom="#ffd9a8" />
      <Floor color="#d9a066" />
      <Billionaire x={620} y={FLOOR_Y} scale={1.5 * popAt(now, 706.6)} expression="happy" leftArm={150} rightArm={150} />
      <Bubble x={1300} y={330} w={620} h={180} tx={760} ty={400} text={"“I think I'll stop caring\nabout people today!”"} size={46} scale={popAt(now, 708.5)} />
      <Stamp now={now} at={711.1} x={1300} y={580} text="NEVER HAPPENS" size={80} rotate={-6} />
    </Stage>
  );
};

// "The whole process is gradual, invisible, and entirely beneath conscious awareness."
export const P8S03Iceberg: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="p8-sea-sky" top="#dfe6ee" bottom="#c9d3de" />
      <rect x={-80} y={560} width={2080} height={600} fill="#3d6f9e" stroke="none" />
      <path d="M -80 560 L 2000 560" stroke={WHITE} strokeWidth={6} />
      <Iceberg x={960} y={560} s={1.05} now={now} />
      <Tag x={1400} y={430} text="what you notice" size={44} scale={popAt(now, 712.4)} />
      <Tag x={500} y={250} text="gradual" size={52} scale={popAt(now, 713.2)} />
      <Tag x={960} y={250} text="invisible" size={52} scale={popAt(now, 713.6)} />
      <Tag x={1420} y={250} text="beneath awareness" size={52} scale={popAt(now, 714.4)} />
      <HandText x={960} y={860} text="what's actually happening" size={50} color={WHITE} opacity={ramp(now, 714.6, 714.9)} />
    </Stage>
  );
};

// "The mirror neurons dial down a little, the friction disappears a little, the feedback loop loosens a little,"
export const P8S04Dials: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Grey id="p8-grey1" />
      <Knob x={420} y={480} value={ramp(now, 716.3, 716.9, 0.8, 0.62)} label="mirror neurons" s={popAt(now, 715.7)} />
      <Knob x={960} y={480} value={ramp(now, 718.2, 718.8, 0.8, 0.62)} label="friction" s={popAt(now, 717.6)} />
      <Knob x={1500} y={480} value={ramp(now, 720.1, 720.7, 0.8, 0.62)} label="feedback loop" s={popAt(now, 719.4)} />
      {[717.1, 718.9, 720.7].map((at, i) => (
        <Tag key={at} x={420 + i * 540} y={780} text="…a little" size={44} scale={popAt(now, at)} />
      ))}
    </Stage>
  );
};

// "and every step feels normal because each new version of you is the only version you can remember being."
export const P8S05Versions: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Grey id="p8-grey2" />
      {[0, 1, 2, 3, 4].map((i) => {
        const fade = i < 4 ? ramp(now, 726.0 + i * 0.1, 726.5 + i * 0.1, 1, 0.15) : 1;
        return (
          <g key={i} opacity={fade}>
            <Billionaire x={260 + i * 350} y={FLOOR_Y} scale={1.05 * popAt(now, 723.2 + i * 0.12)} heart={1 - i * 0.18} heartDrain={i * 0.22} expression={i === 4 ? "happy" : "neutral"} />
            <HandText x={260 + i * 350} y={400} text={`you v${i + 1}`} size={40} opacity={popAt(now, 723.4 + i * 0.12)} />
          </g>
        );
      })}
      <Bubble x={1450} y={220} w={380} h={110} tx={1660} ty={330} text="I feel normal." size={46} scale={popAt(now, 724.6)} />
      <Tag x={700} y={200} text="every step feels normal" size={46} scale={popAt(now, 722.2)} />
    </Stage>
  );
};

// "By the time the empathy is gone, you have no reference point for what you lost. You wouldn't even know it was there."
export const P8S06NoReference: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Grey id="p8-grey3" />
      <Billionaire x={520} y={FLOOR_Y} scale={1.5} heart={0} expression="neutral" />
      <EmptyHeart x={495} y={FLOOR_Y - 150 * 1.5 - 10} s={0.55 * popAt(now, 728.4)} />
      <Tag x={520} y={260} text="empathy: gone" size={46} scale={popAt(now, 728.8)} />
      <PictureFrame x={1350} y={480} s={popAt(now, 730.0)}>
        <Title x={0} y={0} text="?" size={160} color="#b0b0b0" />
      </PictureFrame>
      <Tag x={1350} y={760} text="no reference point" size={46} scale={popAt(now, 730.6)} />
      <HandText x={1350} y={860} text="you wouldn't even know it was there" size={42} opacity={ramp(now, 732.3, 732.6)} />
    </Stage>
  );
};

// "That's the cruelty of it. It doesn't feel like becoming a monster, it feels like finally being comfortable."
export const P8S07Comfortable: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const comfy = now > 738.4;
  return (
    <Stage>
      <Grey id="p8-grey4" />
      <MonsterShadow x={1250} s={1.1} opacity={ramp(now, 737.2, 737.7) * ramp(now, 738.2, 738.7, 1, 0)} />
      <Title x={960} y={140} text="THE CRUELTY" size={110} color={RED} scale={popAt(now, 734.7)} />
      {comfy ? (
        <g>
          <Armchair x={1100} s={1.05} />
          <Billionaire x={1100} y={FLOOR_Y - 60} scale={1.25} sitting heart={0} expression="happy" />
          <Tag x={1100} y={330} text="finally… comfortable" size={52} color={PURPLE} scale={popAt(now, 738.8)} />
        </g>
      ) : (
        <g>
          <Billionaire x={1100} y={FLOOR_Y} scale={1.35} heart={0} expression="neutral" />
          <Tag x={560} y={420} text="becoming a monster?" size={50} scale={popAt(now, 737.3)} />
        </g>
      )}
    </Stage>
  );
};

// "Which brings us to the actual answer: What does extreme wealth do to a brain?"
export const P8S08Question: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Teal id="p8-teal1" />
      <ellipse cx={960} cy={FLOOR_Y + 10} rx={340} ry={60} fill="#fff6d6" stroke="none" opacity={0.25} />
      <Brain x={960} y={FLOOR_Y} scale={1.35 * popAt(now, 741.0)} mood="neutral" />
      <Title x={960} y={160} text={"WHAT DOES EXTREME WEALTH\nDO TO A BRAIN?"} size={80} color={WHITE} scale={popAt(now, 742.2)} />
      <ChapterTag now={now} at={740.4} label="THE ANSWER" color="#1098ad" hold={2.2} />
    </Stage>
  );
};

// "It doesn't make you happy. We know that. The treadmill sees to it."
export const P8S09NotHappy: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gym />
      <Treadmill x={960} s={1.2} now={now} />
      <Billionaire x={940} y={FLOOR_Y - 70} scale={1.25} walkPhase={now * 14} heart={0.6} expression="worried" />
      <Tag x={420} y={300} text="happy?" size={60} scale={popAt(now, 745.4)} />
      <Draw d="M 320 300 L 520 300" progress={ramp(now, 745.9, 746.2)} stroke={RED} strokeWidth={12} />
      <Tag x={1500} y={300} text="the treadmill sees to it" size={44} scale={popAt(now, 747.3)} />
    </Stage>
  );
};

// "It doesn't necessarily make you evil. The research isn't about villains."
export const P8S10NotEvil: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Teal id="p8-teal2" />
      <Villain x={960} s={1.5 * popAt(now, 749.0)} />
      <Tag x={960} y={250} text="evil villain?" size={56} scale={popAt(now, 750.2)} />
      <Draw d="M 620 250 L 1300 250" progress={ramp(now, 751.6, 751.9)} stroke={RED} strokeWidth={14} />
      <Stamp now={now} at={751.7} x={960} y={900} text="NOT ABOUT VILLAINS" size={70} rotate={-6} />
    </Stage>
  );
};

// "What it does is more precise and more unsettling."
export const P8S11Precise: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Teal id="p8-teal3" />
      <Cam zoom={ramp(now, 752.2, 754.8, 1, 1.25)} fy={600}>
        <Brain x={960} y={FLOOR_Y} scale={1.3} mood="worried" />
        <Crosshair x={960} y={680} r={200 * popAt(now, 752.6)} now={now} />
      </Cam>
      <Title x={560} y={160} text="MORE PRECISE" size={80} color="#6fe3ff" scale={popAt(now, 753.2)} />
      <Title x={1360} y={160} text="MORE UNSETTLING" size={80} color={RED} scale={popAt(now, 754.0)} />
    </Stage>
  );
};

// "It removes the friction that keeps a human brain calibrated to the reality of other people."
export const P8S12Removes: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const gone = ramp(now, 755.5, 756.2);
  return (
    <Stage>
      <Teal id="p8-teal4" />
      <Brain x={560} y={FLOOR_Y} scale={1.3} mood={gone > 0.5 ? "worried" : "neutral"} />
      <g transform={`translate(${gone * 900} ${-gone * 300}) rotate(${gone * 40} 960 520)`} opacity={1 - gone * 0.8}>
        <rect x={860} y={440} width={220} height={140} rx={12} fill="#b5774a" strokeWidth={6} />
        <HandText x={970} y={512} text="friction" size={46} color={WHITE} />
      </g>
      <Knob x={1420} y={480} value={0.5 + Math.sin(now * 2.5) * 0.35 * gone} label="calibration" s={popAt(now, 756.4)} />
      <Tag x={1420} y={760} text="to the reality of other people" size={42} scale={popAt(now, 758.5)} />
    </Stage>
  );
};

// "And a brain without friction drifts. It drifts away from empathy, away from consequence, away from the feedback
//  that tells a person they are not the center of the universe."
export const P8S13Drifts: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const drift = ramp(now, 760.8, 769.2);
  return (
    <Stage>
      <Gradient id="p8-space" top="#0f1f3d" bottom="#23103d" />
      {new Array(24).fill(true).map((_, i) => (
        <Sparkle key={i} x={(i * 397) % 1920} y={(i * 211) % 1060} size={5 + (i % 4) * 3} now={now} phase={i} />
      ))}
      <Island x={380} y={380} s={0.8 * popAt(now, 762.5)} label="empathy" />
      <Island x={420} y={640} s={0.8 * popAt(now, 763.4)} label="consequence" color="#ffd43b" />
      <Island x={380} y={900} s={0.8 * popAt(now, 764.6)} label="feedback" color="#74c0fc" />
      <g transform={`translate(${drift * 900} ${-drift * 120}) rotate(${drift * 25} 900 700)`}>
        <Brain x={900} y={800} scale={0.9} mood="worried" />
      </g>
      <g opacity={ramp(now, 767.3, 767.8)}>
        <Globe x={1660} y={860} now={now} id="p8-globe" scale={0.4} />
        <HandText x={1660} y={700} text="not the center of the universe" size={36} color={WHITE} />
      </g>
      <Title x={960} y={110} text="IT DRIFTS…" size={100} color="#b197fc" scale={popAt(now, 761.2)} />
    </Stage>
  );
};

// "The result isn't a cartoon villain laughing in a vault. It's something quieter and far more common,
//  a person who has stopped being able to feel the weight of other people at all."
export const P8S14Quieter: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const part2 = now > 771.9;
  return (
    <Stage>
      {!part2 && (
        <g>
          <Teal id="p8-teal5" />
          <Vault x={960} s={0.95} />
          <Villain x={760} s={1.1 * popAt(now, 770.2)} laughing={Math.floor(now * 6) % 2 === 0} />
          <HandText x={760} y={330} text="mwa-ha-ha!" size={50} color={WHITE} opacity={ramp(now, 770.8, 771.0)} />
          <Draw d="M 300 200 L 1620 900" progress={ramp(now, 771.3, 771.8)} stroke={RED} strokeWidth={16} />
        </g>
      )}
      {part2 && (
        <g>
          <Gradient id="p8-plain" top="#e8ecf2" bottom="#c9d0da" />
          <Floor color="#a3aab5" />
          <Queue x={180} count={4} gap={150} s={0.9} />
          <Billionaire x={1150} y={FLOOR_Y} scale={1.35} heart={0} expression="neutral" />
          <Queue x={1380} count={3} gap={150} s={0.9} />
          <Tag x={960} y={170} text="quieter. far more common." size={54} scale={popAt(now, 772.5)} />
          <Tag x={1150} y={330} text="can't feel the weight of other people" size={42} color={RED} scale={popAt(now, 776.8)} />
        </g>
      )}
    </Stage>
  );
};

// "There's a reason the richest people often seem genuinely confused about why everyone's angry at them. It's not an act."
export const P8S15Confused: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <CityStreet now={now} />
      {[240, 520, 1400, 1680].map((x, i) => (
        <Figure key={x} x={x} y={FLOOR_Y} scale={1.1 * popAt(now, 780.6 + i * 0.12)} shirt={[RED, GREEN, BLUE, "#ff8a3d"][i]} expression="angry" rightArm={150} rightItem={<ProtestSign text={["WHY?!", "UNFAIR", "HEY!", "REALLY?"][i]} s={0.8} />} facing={x < 960 ? 1 : -1} />
      ))}
      <Billionaire x={960} y={FLOOR_Y} scale={1.4} expression="worried" leftArm={120} rightArm={120} />
      {[0, 1, 2].map((i) => (
        <Title key={i} x={880 + i * 80} y={330 - (i % 2) * 40} text="?" size={80} color={PURPLE} scale={popAt(now, 781.8 + i * 0.15)} />
      ))}
      <Tag x={960} y={150} text="it's not an act" size={56} scale={popAt(now, 784.9)} />
    </Stage>
  );
};

// "They actually don't feel the thing you're feeling. The data says they can't. Not the way you can. Not because they're bad people."
export const P8S16CantFeel: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Teal id="p8-teal6" />
      <Everyman x={500} y={FLOOR_Y} scale={1.5} heart={1} expression="sad" />
      <Tag x={500} y={280} text="you: feel it" size={46} scale={popAt(now, 786.2)} />
      <Billionaire x={1400} y={FLOOR_Y} scale={1.5} heart={0} expression="neutral" />
      <EmptyHeart x={1375} y={FLOOR_Y - 225 - 10} s={0.55} />
      <Tag x={1400} y={280} text="the data says they can't" size={44} scale={popAt(now, 789.0)} />
      <Tag x={960} y={120} text="bad people?" size={52} scale={popAt(now, 791.6)} />
      <Draw d="M 830 120 L 1090 120" progress={ramp(now, 792.3, 792.6)} stroke={RED} strokeWidth={12} />
    </Stage>
  );
};

// "Because the machinery that produces that feeling has been starved for so long it stopped working."
export const P8S17Starved: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const speed = ramp(now, 795.5, 797.2, 0.6, 0);
  return (
    <Stage>
      <Gradient id="p8-rust" top="#6b5a4a" bottom="#3e3128" />
      <Floor color="#2f251e" />
      <Gears x={900} y={520} now={now} s={1.6} speed={speed} color="#a0765a" />
      <Cobwebs x={260} y={160} s={1.5} opacity={ramp(now, 794.0, 795.0)} />
      <Tag x={900} y={880} text="the machinery that produces the feeling" size={44} scale={popAt(now, 793.4)} />
      <Stamp now={now} at={797.0} x={1450} y={330} text="STOPPED" size={90} color="#9a9a9a" rotate={-8} />
    </Stage>
  );
};

// "So here's the weirdest twist of all."
export const P8S18aTwist: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Teal id="p8-teal7" />
      <Title x={960} y={480} text={"THE WEIRDEST\nTWIST OF ALL"} size={140} color={GOLD} scale={popAt(now, 798.3, 9)} rotate={-3} />
    </Stage>
  );
};

// "That thing you did today — waiting in line, getting cut off in traffic, being told no,
//  sitting through an airport delay — felt like an insult to your dignity."
export const P8S18bMontage: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const beat = now < 802.3 ? 0 : now < 803.9 ? 1 : now < 804.5 ? 2 : 3;
  return (
    <Stage>
      {beat === 0 && (
        <g>
          <CityStreet now={now} />
          <Queue x={200} count={5} gap={170} s={1.0} />
          <Everyman x={1150} y={FLOOR_Y} scale={1.3} expression="angry" />
          <Tag x={960} y={200} text="waiting in line" size={56} />
        </g>
      )}
      {beat === 1 && (
        <g>
          <CityStreet now={now} />
          <Car x={ramp(now, 802.3, 803.4, -400, 2300)} y={FLOOR_Y + 40} scale={0.8} color={GOLD} wheelSpin={now * 1200} />
          <Car x={900} y={FLOOR_Y + 40} scale={0.8} color={BLUE} />
          <Tag x={960} y={200} text="getting cut off in traffic" size={56} />
        </g>
      )}
      {beat === 2 && (
        <g>
          <CityStreet now={now} />
          <BigNo x={960} y={480} scale={popAt(now, 803.9, 12, 240)} />
          <Tag x={960} y={150} text="being told no" size={56} />
        </g>
      )}
      {beat === 3 && (
        <g>
          <Airport now={now} />
          <FloorSitter x={700} shirt={BLUE} />
          <Suitcase x={860} color={GOLD} />
          <FloorSitter x={1200} shirt={GREEN} />
          <Tag x={960} y={600} text="an airport delay" size={56} />
          <Title x={960} y={880} text="AN INSULT TO YOUR DIGNITY" size={74} color={RED} scale={popAt(now, 807.0)} />
        </g>
      )}
    </Stage>
  );
};

// "It felt like life wasting your time. But it was doing something to you."
export const P8S19Wasting: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="p8-wait" top="#fff0d6" bottom="#ffd9a8" />
      <Floor color="#d9a066" />
      <WallClock x={1400} y={420} hour={now * 4} minute={now * 48} r={170} />
      <Tag x={1400} y={700} text="wasting your time?" size={48} scale={popAt(now, 809.2)} />
      <Everyman x={620} y={FLOOR_Y} scale={1.6} expression={now > 811.0 ? "neutral" : "angry"} heart={ramp(now, 811.0, 811.6)} />
      {now > 811.0 && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={560 + i * 40} y={560 - i * 30} size={20} now={now} phase={i} color={GOLD} />)}
      <Tag x={620} y={260} text="…but it was doing something" size={44} color={GREEN} scale={popAt(now, 811.2)} />
    </Stage>
  );
};

// "It was reminding you, thousands of times a day, in ways so small you never noticed,"
export const P8S20aReminding: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const count = Math.round(ramp(now, 813.5, 816.5, 1, 1000));
  const warm = ramp(now, 812.5, 817.5);
  return (
    <Stage>
      <Gradient id="p8-warm1" top={interpolateColors(warm, [0, 1], ["#c9d0da", "#ffe7b8"])} bottom={interpolateColors(warm, [0, 1], ["#a3aab5", "#ffc98a"])} />
      <Floor color="#d9a066" />
      <Everyman x={960} y={FLOOR_Y} scale={1.5} heart={1} expression="happy" />
      {new Array(8).fill(true).map((_, i) => (
        <HeartPlus key={i} x={700 + (i % 4) * 170} y={520 + Math.floor(i / 4) * 80} t={(((now - 813.0) * 0.9 + i / 8) % 1 + 1) % 1} />
      ))}
      <Title x={960} y={150} text={`× ${count.toLocaleString("en-US")} / day`} size={90} color={RED} scale={popAt(now, 813.4)} />
      <Tag x={960} y={290} text="so small you never noticed" size={46} scale={popAt(now, 815.6)} />
    </Stage>
  );
};

// "that other people exist, and that their time matters as much as yours. It was keeping you human."
export const P8S20bHuman: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="p8-warm2" top="#ffe7b8" bottom="#ffc98a" />
      <Floor color="#e0a94a" />
      {[260, 520, 1400, 1660].map((x, i) => (
        <Figure key={x} x={x} y={FLOOR_Y} scale={1.1 * popAt(now, 817.8 + i * 0.1)} shirt={[RED, GREEN, PURPLE, "#ff8a3d"][i]} expression="happy" facing={x < 960 ? 1 : -1} />
      ))}
      <Everyman x={960} y={FLOOR_Y} scale={1.45} heart={1} expression="grin" leftArm={150} rightArm={150} />
      <Tag x={960} y={250} text="other people exist" size={48} scale={popAt(now, 817.9)} />
      <Tag x={960} y={360} text="their time matters as much as yours" size={44} scale={popAt(now, 819.6)} />
      <Title x={960} y={120} text="IT WAS KEEPING YOU HUMAN" size={84} color={WHITE} scale={popAt(now, 822.0)} />
      {now > 822.0 && [0, 1, 2, 3, 4].map((i) => <Sparkle key={i} x={600 + i * 180} y={520 + (i % 2) * 90} size={30} now={now} phase={i} color={GOLD} />)}
    </Stage>
  );
};

// "Extreme wealth buys you out of every one of those reminders, and the price, quietly deducted over decades,
//  is the part of you that never needed to buy anything."
export const P8S21Receipt: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="p8-receipt" top="#3b2a6b" bottom="#1c1236" />
      <Floor color="#2a1f4a" />
      <Billionaire x={500} y={FLOOR_Y} scale={1.5} heart={1 - ramp(now, 826.8, 831.4)} heartDrain={ramp(now, 826.8, 831.4)} expression="smug" rightArm={80} />
      <Tag x={500} y={260} text="buys out every reminder" size={46} scale={popAt(now, 823.6)} />
      <Receipt x={1300} y={160} progress={ramp(now, 826.6, 830.8)} s={1.0} />
      <Tag x={1300} y={900} text="the part of you that never needed to buy anything" size={36} color={RED} scale={popAt(now, 830.4)} />
    </Stage>
  );
};

// "Money can buy happiness, but only until the thermostat resets. After that, it buys something quieter:
//  the removal of everything that kept you connected to the rest of us."
export const P8S22Disconnected: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const part2 = now > 834.8;
  const split = ramp(now, 837.3, 839.4);
  return (
    <Stage>
      {!part2 && (
        <g>
          <Gradient id="p8-therm" top="#fff3c4" bottom="#ffd66b" />
          <Thermostat x={960} y={500} value={ramp(now, 833.9, 834.6, 0.95, 0.5)} setpoint={0.5} s={1.3} />
          <Title x={960} y={120} text="…UNTIL THE THERMOSTAT RESETS" size={70} color={RED} scale={popAt(now, 833.4)} />
        </g>
      )}
      {part2 && (
        <g>
          <Gradient id="p8-sunset" top="#ff9a5c" bottom="#ffd89a" />
          <rect x={-80} y={720} width={2080} height={400} fill="#3d6f9e" stroke="none" />
          <g transform={`translate(${-split * 180} 0)`}>
            <Island x={560} y={760} s={1.3} color="#8fd97a" />
            {[380, 560, 740].map((x, i) => (
              <Figure key={x} x={x} y={700} scale={0.8} shirt={[RED, GREEN, BLUE][i]} expression="happy" leftArm={90} rightArm={90} />
            ))}
          </g>
          <g transform={`translate(${split * 260} ${split * 20})`}>
            <Island x={1400} y={760} s={0.9} color="#c9b36a" />
            <Billionaire x={1400} y={700} scale={0.85} heart={0} expression="neutral" />
          </g>
          <Draw d={`M ${740 - split * 180} 560 Q 1000 ${520 + split * 200} ${1330 + split * 260} 560`} progress={1 - split} stroke={GOLD} strokeWidth={8} />
          <Tag x={960} y={160} text="connected to the rest of us" size={52} scale={popAt(now, 838.3)} />
        </g>
      )}
    </Stage>
  );
};

// "And the bill for that one doesn't come in dollars."
export const P8S23Bill: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="p8-bill" top="#2b3566" bottom="#161d3d" />
      <Bill x={960} y={500} s={2.6 * popAt(now, 840.8)} rotate={-4} label="THE BILL" />
      <Stamp now={now} at={843.2} x={960} y={500} text="PAID IN: ❤" size={90} rotate={-10} />
      <HandText x={960} y={920} text="…not in dollars" size={60} color={WHITE} opacity={ramp(now, 843.4, 843.7)} />
    </Stage>
  );
};

// "If this made you think even a little differently about the next time you're stuck in traffic, do me a favor,
//  drop a like, and subscribe if you want more of the unsettling stuff. Your brain will thank you. Probably."
export const P8S24Outro: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const buttons = now > 849.5;
  const likePress = ramp(now, 850.3, 850.45);
  const subPress = ramp(now, 851.2, 851.35);
  return (
    <Stage>
      <CityStreet now={now} />
      <rect x={-80} y={-80} width={2080} height={1240} fill="#ff7a3d" stroke="none" opacity={0.15} />
      <Car x={420} y={FLOOR_Y + 40} scale={0.75} color={GOLD} />
      <Car x={1310} y={FLOOR_Y + 40} scale={0.75} color={GREEN} />
      <Everyman x={960} y={FLOOR_Y} scale={1.25} expression="happy" heart={1} />
      <Tag x={960} y={330} text="stuck in traffic… and that's okay" size={46} scale={popAt(now, 847.6) * (buttons ? 0 : 1)} />
      {buttons && (
        <g>
          <LikeButton x={560} y={330} s={popAt(now, 849.8)} pressed={likePress} />
          <SubscribeButton x={1160} y={330} s={popAt(now, 850.8)} pressed={subPress} />
        </g>
      )}
      <Brain x={1650} y={FLOOR_Y} scale={0.95 * popAt(now, 853.9)} mood={now > 855.2 ? "neutral" : "happy"} leftArm={now > 855.2 ? 120 : 40} rightArm={now > 855.2 ? 120 : 150} />
      <Bubble x={1560} y={560} w={330} h={110} tx={1620} ty={690} text={now > 855.2 ? "…probably." : "thank you!"} size={46} scale={popAt(now, 854.1)} />
    </Stage>
  );
};
