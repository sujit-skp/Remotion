// PART 5, sequences A–C (7:35.9 – 8:12.9): hustle culture, reframing rest, two kinds of lazy
import React from "react";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Bubble, ChapterTag, Cloud, Sparkle, Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Figure } from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Battery, Calendar } from "../../ExtremeWealth/lib/props2";
import { Armchair, PictureFrame } from "../../ExtremeWealth/lib/props8";
import { FLOOR_Y, GOLD, H, PURPLE, RED, SceneProps, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Flames } from "../../WhenYouDie/lib/props4";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { Hero } from "../lib/cast";
import { Couch, Crate, Headband, Mark, Megaphone, Pillow, Poster, RecipeCard, Toolbox, brainHand, handOf, headOf } from "./props";

// A — "Trick number four: embrace strategic laziness. Ah, productivity culture. The glorious belief that rest is a sign
// of weakness, and if you're not burning out, you're not trying."
export const A_Hustle: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const HX = 640;
  const HS = 1.7;
  const head = headOf(HX, FLOOR_Y, HS);
  const burnout = now >= 465.7;
  const drop = ease(ramp(now, 465.6, 466.0));
  const flail = burnout ? Math.sin(now * 16) * 25 : 0;
  // The hustle bro on his crate
  const broIn = ease(ramp(now, 459.8, 460.5));
  const BX = 1440 + (1 - broIn) * 700;
  const BY = FLOOR_Y - 130;
  const shouting = now > 463.2 && now < 466.6;
  const broHead = headOf(BX, BY, 1.6);
  const thumbs = now > 466.9;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [455.86, 1.3, 690, 560],
          [459.6, 1.3, 690, 560],
          [460.6, 1, 960, 540],
          [463.3, 1, 960, 540],
          [464.2, 1.25, 1180, 440],
          [465.4, 1.25, 1180, 440],
          [466.2, 1.3, 720, 520],
        ]}
      >
        <Gradient id="tb5a-bg" top="#ff9a5a" bottom="#ffd36b" />
        <Floor color="#d9824a" stripe="#c77038" />
        <Poster x={290} y={440} text="GRIND 24/7" color={RED} rotate={-4} />
        <Poster x={1800} y={330} text="NO DAYS OFF" color={PURPLE} rotate={4} w={330} />
        <Poster x={1800} y={560} text="SLEEP = WEAK" color="#1f63c6" rotate={-3} w={330} />
        {/* the hustle bro */}
        <Crate x={BX} />
        <Figure
          x={BX}
          y={BY}
          scale={1.6}
          shirt="#e8372c"
          facing={-1}
          shades
          expression={shouting ? "angry" : thumbs ? "grin" : "smug"}
          leftArm={90}
          rightArm={thumbs ? 165 : 40}
          leftItem={<Megaphone dir={-1} s={0.62} />}
        />
        <Headband hx={broHead.x} hy={broHead.y} r={broHead.r} color={GOLD} />
        <Tag x={1440} y={210} text="PRODUCTIVITY CULTURE" size={46} color={RED} scale={popAt(now, 460.2) * ramp(now, 463.0, 463.3, 1, 0)} rotate={-2} />
        {now > 462.0 &&
          now < 463.3 &&
          [0, 1, 2, 3, 4].map((i) => <Sparkle key={i} x={BX + Math.cos(i * 1.3) * 190} y={broHead.y + Math.sin(i * 1.3) * 170} size={30} now={now} phase={i} color={WHITE} />)}
        <Bubble x={930} y={290} w={540} h={150} tx={1090} ty={470} text="REST = WEAKNESS" size={56} bold fill="#fff3c4" color={RED} scale={popAt(now, 463.3) * ramp(now, 465.5, 465.8, 1, 0)} />
        {/* you: hugging a pillow, then burning out */}
        <Pillow x={HX + drop * -150} y={695 + drop * 200} s={1.05} rotate={drop * -40} />
        <Hero
          x={HX}
          y={FLOOR_Y}
          scale={HS}
          expression={burnout ? "shock" : now < 461.7 ? "blissful" : now > 463.8 ? "worried" : "neutral"}
          crossedArms={!burnout && now < 465.6}
          leftArm={150 + flail}
          rightArm={150 - flail}
        />
        {!burnout && now < 459.7 && <Pillow x={HX} y={695} s={1.05} />}
        {now < 459.6 &&
          [0, 1, 2].map((i) => (
            <path
              key={i}
              d="M 0 12 C -34 -10 -20 -36 0 -20 C 20 -36 34 -10 0 12 Z"
              transform={`translate(${HX + 140 + i * 50} ${head.y - 60 - ((now * 60 + i * 40) % 120)}) scale(${0.8 * popAt(now, 456.7 + i * 0.3)})`}
              fill="#ff6fa1"
            />
          ))}
        <Flames x={head.x} y={head.y - head.r + 18} s={0.95 * popAt(now, 465.77)} now={now} />
        {burnout && [0, 1].map((i) => <path key={i} d={`M ${HX + (i ? 100 : -100)} ${head.y - 10} q ${i ? 18 : -18} 26 0 40 q -12 -8 0 -40 Z`} fill="#8fd3ff" strokeWidth={4} />)}
      </Shot>
      <ChapterTag now={now} at={455.93} label="TRICK #4: STRATEGIC LAZINESS" color={PURPLE} hold={3.2} />
    </Stage>
  );
};

// B — "But remember, your brain is wired to conserve energy. Fighting that twenty-four seven is a recipe for disaster.
// The final trick is to reframe rest not as failure, but as a strategic tool."
export const B_Reframe: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const BX = 480;
  const BS = 1.25;
  const walk = ease(ramp(now, 472.0, 472.9));
  const HX = 2150 + (1520 - 2150) * walk;
  const tugging = now > 472.9 && now < 475.7;
  const tug = tugging ? Math.sin(now * 9) * 10 : 0;
  const burn = ramp(now, 475.68, 476.6);
  const cardOut = ramp(now, 476.7, 477.1, 1, 0);
  const frameOut = ramp(now, 480.75, 481.05, 1, 0);
  const fall = ease(ramp(now, 480.85, 481.35));
  const smug = now > 480.9;
  const hHand = handOf(HX + tug, FLOOR_Y, 1.6, -1, 75);
  const bHand = brainHand(BX + tug, FLOOR_Y, BS, 1, 75);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [467.95, 1.3, 680, 560],
          [472.3, 1.3, 680, 560],
          [473.1, 1, 960, 540],
          [474.5, 1, 960, 540],
          [475.2, 1.35, 1000, 470],
          [480.6, 1.35, 1000, 470],
          [481.4, 1.1, 1000, 600],
        ]}
      >
        <Gradient id="tb5b-bg" top="#c9b6ff" bottom="#efe6ff" />
        <Floor color="#a58be0" stripe="#9478d4" />
        {/* the brain hoarding its energy */}
        <Battery x={BX} y={380} s={0.75 * popAt(now, 470.81) * ramp(now, 472.5, 472.9, 1, 0)} level={1} label="SAVE ENERGY" />
        <Tag x={BX} y={250} text="wired to conserve" size={44} color={PURPLE} scale={popAt(now, 470.1) * ramp(now, 472.5, 472.9, 1, 0)} rotate={-3} />
        <Brain
          x={BX + tug}
          y={FLOOR_Y}
          scale={BS * popAt(now, 469.42)}
          mood={now > 475.68 && now < 478.4 ? "shock" : tugging ? "worried" : now > 481.5 ? "happy" : now > 478.4 ? "neutral" : "happy"}
          leftArm={tugging ? 60 : now < 472.6 ? 150 : 40}
          rightArm={tugging ? 75 : now < 472.6 ? 150 : 40}
          lookX={tugging ? 1 : 0.4}
        />
        {/* tug of war, all day every day */}
        {tugging && <path d={`M ${bHand.x} ${bHand.y} Q ${(bHand.x + hHand.x) / 2} ${Math.max(bHand.y, hHand.y) + 40} ${hHand.x} ${hHand.y}`} stroke="#b06a3b" strokeWidth={12} />}
        <Tag x={1020} y={630} text="24/7" size={66} color={RED} scale={popAt(now, 473.29) * ramp(now, 474.5, 474.8, 1, 0)} rotate={-4} />
        <Hero
          x={HX + tug}
          y={FLOOR_Y}
          scale={1.6}
          facing={-1}
          walkPhase={now < 472.9 && now > 472.0 ? now * 9 : undefined}
          expression={now > 475.68 && now < 478.4 ? "shock" : tugging ? "angry" : smug ? "smug" : "neutral"}
          leftArm={tugging ? 75 : now > 475.68 && now < 477.0 ? 150 : smug ? 100 : 30}
          rightArm={tugging ? 60 : now > 475.68 && now < 477.0 ? 150 : 30}
        />
        {/* a recipe for disaster */}
        <RecipeCard x={1000} y={380} s={popAt(now, 474.77) * cardOut} burn={burn} now={now} />
        <Flames x={1000} y={570 - burn * 260} s={1.5 * popAt(now, 475.68) * cardOut} now={now} />
        {now > 476.3 &&
          now < 477.8 &&
          [0, 1, 2].map((i) => (
            <circle key={i} cx={940 + i * 60} cy={360 - (now - 476.3) * 160 - i * 30} r={40 + (now - 476.3) * 30} fill="#6b6b6b" opacity={0.5 * ramp(now, 476.3, 477.8, 1, 0)} stroke="none" />
          ))}
        {/* reframe rest */}
        <PictureFrame x={1000} y={400} s={0.85 * popAt(now, 477.91) * frameOut} />
        {now > 477.95 && <Pillow x={1000} y={408 + fall * (FLOOR_Y - 175 - 408)} s={popAt(now, 478.4) * (1 - fall * 0.15)} rotate={fall * 8} />}
        <Tag x={1000} y={650} text="FAILURE" size={52} color={RED} scale={popAt(now, 479.47) * ramp(now, 480.6, 480.85, 1, 0)} rotate={3} />
        <Mark x={1000} y={650} s={0.85 * popAt(now, 479.85) * ramp(now, 480.6, 480.85, 1, 0)} kind="cross" />
        <Toolbox x={1000} s={0.8 * popAt(now, 480.6)} />
        <Tag x={1000} y={560} text="STRATEGIC TOOL" size={52} color="#1f63c6" scale={popAt(now, 481.55)} rotate={-3} />
      </Shot>
    </Stage>
  );
};

// C — "This is about being 'intentionally lazy.' There's a huge difference between collapsing on the couch to avoid a task,
// and scheduling rest to recharge."
export const C_TwoLazies: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const toCouch = ease(ramp(now, 485.9, 486.9));
  const toChair = ease(ramp(now, 489.4, 490.7));
  const onCouch = now >= 487.33 && now < 489.4;
  const inChair = now >= 490.75;
  const HX = now < 489.4 ? 960 + (520 - 960) * toCouch : 520 + (1360 - 520) * toChair;
  const walking = (now > 485.9 && now < 486.9) || (now > 489.4 && now < 490.7);
  const flop = onCouch ? -Math.abs(Math.sin((now - 487.33) * 9)) * ramp(now, 487.33, 487.9, 40, 0) : 0;
  const quotes = now > 483.4 && now < 485.0;
  const wiggle = quotes ? Math.sin(now * 14) * 8 : 0;
  const sitting = onCouch || inChair;
  const divide = ramp(now, 486.51, 487.0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [482.33, 1, 960, 540],
          [486.9, 1, 960, 540],
          [487.7, 1.3, 680, 580],
          [489.4, 1.3, 680, 580],
          [490.7, 1.3, 1240, 580],
        ]}
      >
        <Gradient id="tb5c-bg" top="#ffd38a" bottom="#fff0c9" />
        <defs>
          <linearGradient id="tb5c-gloom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8d99ae" />
            <stop offset="100%" stopColor="#c4ccd8" />
          </linearGradient>
        </defs>
        <rect x={-80} y={-80} width={1040} height={H + 160} fill="url(#tb5c-gloom)" stroke="none" opacity={divide} />
        <Floor color="#c9a27a" stripe="#b88f66" />
        <rect x={-80} y={FLOOR_Y} width={1040} height={210} fill="#7d8799" stroke="none" opacity={divide * 0.8} />
        <path d={`M 960 -80 L 960 ${-80 + 1240 * divide}`} strokeWidth={8} strokeDasharray="28 18" />
        {/* left: collapsing to avoid */}
        <Couch x={520} s={0.9} />
        <g transform={`translate(230 ${470 + Math.sin(now * 3) * 12}) rotate(-6) scale(${popAt(now, 488.85)})`}>
          <rect x={-90} y={-110} width={180} height={220} rx={8} fill={WHITE} strokeWidth={6} />
          <path d="M -50 -30 L 50 -30 M -50 0 L 50 0 M -50 30 L 20 30" stroke="#9a9a9a" strokeWidth={6} />
          <path d="M -50 -80 L -15 -66 M 50 -80 L 15 -66" strokeWidth={7} />
        </g>
        <Tag x={230} y={640} text="TASK" size={44} color={RED} scale={popAt(now, 488.95) * ramp(now, 489.5, 489.8, 1, 0.9)} />
        <Cloud x={520} y={380} scale={0.5 * popAt(now, 488.7)} fill="#9aa3b2" />
        {now > 488.9 &&
          [0, 1, 2, 3].map((i) => {
            const k = ((now - 488.9) * 1.6 + i / 4) % 1;
            return <path key={i} d={`M ${460 + i * 40} ${420 + k * 70} l -6 18`} stroke="#5f7aa8" strokeWidth={5} opacity={HX < 700 ? 1 : 0} />;
          })}
        <Tag x={520} y={260} text="AVOIDING" size={50} color="#5f6b80" scale={popAt(now, 488.85)} rotate={-3} />
        <Mark x={790} y={260} s={0.75 * popAt(now, 489.16)} kind="cross" />
        {/* right: scheduled rest */}
        <Armchair x={1360} s={0.85} />
        <Calendar x={1690} y={380} s={0.9 * popAt(now, 490.29)} text="2PM" sub="REST" />
        <Tag x={1330} y={260} text="SCHEDULED REST" size={50} color="#1f63c6" scale={popAt(now, 490.5)} rotate={2} />
        <Battery x={1360} y={380} s={0.55 * popAt(now, 491.5)} level={ramp(now, 491.68, 492.8, 0.15, 1)} />
        <Mark x={1690} y={640} s={0.8 * popAt(now, 491.95)} kind="check" />
        <Hero
          x={HX}
          y={FLOOR_Y + flop}
          scale={1.6}
          sitting={sitting}
          facing={now > 489.0 ? 1 : now > 485.9 ? -1 : 1}
          walkPhase={walking ? now * 9 : undefined}
          expression={inChair ? "blissful" : onCouch ? "worried" : quotes ? "smug" : "happy"}
          leftArm={quotes ? 160 + wiggle : onCouch ? 60 : 25}
          rightArm={quotes ? 160 - wiggle : onCouch ? 60 : 25}
        />
        {quotes &&
          [-1, 1].map((s) => {
            const hnd = handOf(HX, FLOOR_Y, 1.6, s as 1 | -1, 160 + wiggle * s * -1);
            return <path key={s} d={`M ${hnd.x - 10} ${hnd.y - 30} l 0 22 M ${hnd.x + 10} ${hnd.y - 30} l 0 22`} strokeWidth={8} />;
          })}
        <Title x={960} y={200} text={"“INTENTIONALLY LAZY”"} size={92} color={GOLD} scale={popAt(now, 483.63, 10) * ramp(now, 486.1, 486.4, 1, 0)} rotate={-2} />
      </Shot>
    </Stage>
  );
};
