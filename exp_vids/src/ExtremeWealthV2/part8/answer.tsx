// PART 8, sequences N–Q (12:20.3 – 13:17.7): 13. THE ANSWER. The brain on a teal stage, then the drift into space,
// then one plain street-corner set for "quieter and far more common" through to the heart's machinery.
import React from "react";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { ChapterTag, Draw, HandText, Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Billionaire, Figure } from "../../ExtremeWealth/lib/Figure";
import { Globe, Tag } from "../../ExtremeWealth/lib/props";
import { Treadmill } from "../../ExtremeWealth/lib/props3";
import { Gears } from "../../ExtremeWealth/lib/props4";
import { Cobwebs } from "../../ExtremeWealth/lib/props5";
import { Crosshair, EmptyHeart, Island, ProtestSign, Vault, Villain } from "../../ExtremeWealth/lib/props8";
import { BLUE, FLOOR_Y, GREEN, PURPLE, RED, SceneProps, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { StarSky } from "../../WhenYouDie/lib/spirit";
import { FrictionBlock, MoneyMagnet, MutedRoom, Wash8 } from "../lib/p8-props";

const out = (now: number, at: number) => ramp(now, at, at + 0.3, 1, 0);

const TealStage: React.FC<{ readonly id: string }> = ({ id }) => (
  <>
    <Gradient id={id} top="#135257" bottom="#082426" />
    <ellipse cx={960} cy={FLOOR_Y + 10} rx={520} ry={70} fill="#fff6d6" stroke="none" opacity={0.12} />
    <Floor color="#0d3a3d" />
  </>
);

// N — "Which brings us to the actual answer. What does extreme wealth do to a brain? It doesn't make you happy — we know that;
// the treadmill sees to it. It doesn't necessarily make you evil — the research isn't about villains. What it does is more
// precise, and more unsettling."
export const N_Answer: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const tIn = ease(ramp(now, 744.9, 745.4));
  const tOut = ease(ramp(now, 748.3, 748.8));
  const tx = 960 + 1500 * (1 - tIn) - 1700 * tOut;
  const onBelt = now > 745.25 && now < 748.55;
  const move = ease(ramp(now, 748.6, 749.3));
  const bx = 960 - 340 * move;
  const villainOut = out(now, 752.2);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [740.3, 1.2, 960, 600],
          [742.8, 1, 960, 540],
          [752.3, 1, 960, 540],
          [753.3, 1.35, 700, 600],
        ]}
      >
        <TealStage id="ew2p8-teal1" />
        <Treadmill x={tx} s={1.3} now={now} />
        <Brain
          x={bx}
          y={onBelt ? FLOOR_Y - 80 : FLOOR_Y}
          scale={1.6 * popAt(now, 741.3)}
          mood={now > 745.6 && now < 748.6 ? "worried" : now > 752.4 ? "scared" : "neutral"}
          walkPhase={onBelt || (now > 748.6 && now < 749.3) ? now * 12 : undefined}
          lookX={now > 749.0 && now < 752.3 ? 0.8 : 0}
        />
        <g opacity={villainOut}>
          <Villain x={1420} s={1.45 * popAt(now, 749.0)} laughing={Math.floor(now * 6) % 2 === 0} />
          <Tag x={1420} y={360} text="evil?" size={60} scale={popAt(now, 749.5)} />
          <Draw d="M 1340 360 L 1500 360" progress={ramp(now, 749.95, 750.2)} stroke={RED} strokeWidth={12} />
          <Stamp now={now} at={751.55} x={1420} y={720} text={"NOT ABOUT\nVILLAINS"} size={60} rotate={-6} />
        </g>
        {now > 752.4 && <Crosshair x={620} y={646} r={230 * popAt(now, 752.45)} now={now} />}
      </Shot>
      <Title x={960} y={170} text={"WHAT DOES EXTREME WEALTH\nDO TO A BRAIN?"} size={76} color={WHITE} scale={popAt(now, 743.1, 10) * out(now, 744.9)} />
      <g opacity={out(now, 748.3)}>
        <Tag x={440} y={330} text="happy?" size={64} scale={popAt(now, 745.5)} />
        <Draw d="M 340 330 L 540 330" progress={ramp(now, 745.9, 746.15)} stroke={RED} strokeWidth={12} />
        <Tag x={1500} y={240} text="the treadmill sees to it" size={46} scale={popAt(now, 747.15)} rotate={3} />
      </g>
      <Title x={560} y={140} text="MORE PRECISE" size={80} color="#6fe3ff" scale={popAt(now, 752.9)} rotate={-3} />
      <Title x={1380} y={140} text="MORE UNSETTLING" size={80} color={RED} scale={popAt(now, 753.3)} rotate={3} />
      <ChapterTag now={now} at={740.6} label="THE ANSWER" color="#1098ad" hold={2.2} />
    </Stage>
  );
};

// O — "It removes the friction that keeps a human brain calibrated to the reality of other people. And a brain without
// friction drifts. It drifts away from empathy, away from consequence, away from the feedback that tells a person they are
// not the center of the universe."
const ISLES = [
  { x: 330, y: 330, label: "empathy", color: "#ff8fb1", at: 763.0 },
  { x: 400, y: 620, label: "consequence", color: "#ffd43b", at: 764.3 },
  { x: 330, y: 900, label: "feedback", color: "#74c0fc", at: 765.8 },
];
export const O_Drift: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const down = ease(ramp(now, 754.9, 755.5));
  const lift = ease(ramp(now, 755.7, 756.6));
  const magY = -300 + 1070 * down - 1400 * lift;
  const blockY = FLOOR_Y - 1400 * lift;
  const space = ramp(now, 760.0, 761.0);
  const drift = ease(ramp(now, 760.6, 768.8));
  const bx = 620 + 700 * drift;
  const by = FLOOR_Y - 330 * drift;
  const snapped = now > 755.7;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [753.8, 1.35, 700, 600],
          [754.6, 1, 960, 540],
        ]}
      >
        <TealStage id="ew2p8-teal2" />
        {space > 0 && (
          <g opacity={space}>
            <StarSky now={now} id="ew2p8-space" top="#0f1f3d" bottom="#23103d" />
          </g>
        )}
        <g opacity={1 - space}>
          {[0, 1, 2].map((i) => (
            <Figure key={i} x={1420 + i * 190} y={FLOOR_Y} scale={1.35} shirt={[RED, GREEN, "#ff8a3d"][i]} expression="happy" facing={-1} />
          ))}
          <Tag x={1610} y={430} text="other people" size={48} scale={popAt(now, 758.9)} rotate={3} />
        </g>
        {/* The rope that tied the brain to friction */}
        {!snapped ? (
          <path d={`M 937 716 Q 990 800 1000 ${blockY - 90}`} stroke="#c68a52" strokeWidth={8} />
        ) : (
          <path d={`M 937 716 Q 960 ${760 + 30 * Math.sin(now * 6)} ${950 + 10 * Math.sin(now * 5)} ${830 - 100 * drift}`} stroke="#c68a52" strokeWidth={8} opacity={1 - drift} />
        )}
        <FrictionBlock x={1150 + 300 * lift} y={blockY} rotate={-12 * lift} />
        {magY > -250 && <MoneyMagnet x={1150 + 300 * lift} y={magY} />}
        {ISLES.map((isle) => (
          <g key={isle.label}>
            <Island x={isle.x} y={isle.y} s={0.8 * popAt(now, isle.at)} color={isle.color} />
            <HandText x={isle.x} y={isle.y + 55} text={isle.label} size={50} color={WHITE} outline="#1b1b1b" scale={popAt(now, isle.at + 0.1)} />
          </g>
        ))}
        <g transform={`rotate(${22 * drift} ${bx} ${by - 200})`}>
          <Brain
            x={bx}
            y={by}
            scale={1.6 - 0.5 * drift}
            mood={snapped ? "worried" : "neutral"}
            rightArm={snapped ? 150 : 70}
            leftArm={snapped ? 150 : 35}
            lookX={now > 762.5 ? -0.9 : 0}
          />
        </g>
        <g opacity={ramp(now, 767.3, 767.8)}>
          <Globe x={1680} y={860} now={now} id="ew2p8-globe" scale={0.38} />
          <HandText x={1450} y={1010} text="not the center of the universe" size={44} color={WHITE} />
        </g>
      </Shot>
      <Tag x={620} y={250} text="keeps you calibrated" size={48} scale={popAt(now, 757.5) * out(now, 759.9)} rotate={-3} />
      <Title x={1220} y={130} text="IT DRIFTS…" size={110} color="#b197fc" scale={popAt(now, 761.3, 10)} rotate={-3} />
    </Stage>
  );
};

// P — "The result isn't a cartoon villain laughing in a vault. It's something quieter and far more common: a person who has
// stopped being able to feel the weight of other people at all."
const PEOPLE = [
  { x: 260, shirt: RED, sign: "WHY?!" },
  { x: 540, shirt: BLUE, sign: "UNFAIR", cap: true },
  { x: 1380, shirt: GREEN, sign: "HEY!" },
  { x: 1660, shirt: "#ff8a3d", sign: "REALLY?" },
];
const PlainSet: React.FC = () => <MutedRoom id="ew2p8-plain" top="#e8ecf2" bottom="#c9d0da" floor="#a3aab5" />;

export const P_Quieter: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const plain = ramp(now, 772.3, 772.9);
  return (
    <Stage>
      {plain < 1 && (
        <g opacity={1 - plain}>
          <TealStage id="ew2p8-teal3" />
          <Vault x={1120} s={0.95} />
          <Villain x={560} s={1.4 * popAt(now, 770.3)} laughing={Math.floor(now * 6) % 2 === 0} />
          <HandText x={560} y={400} text="mwa-ha-ha!" size={56} color={WHITE} opacity={ramp(now, 770.9, 771.1)} />
          <Draw d="M 260 180 L 1660 900" progress={ramp(now, 771.5, 771.9)} stroke={RED} strokeWidth={18} />
          <Draw d="M 1660 180 L 260 900" progress={ramp(now, 771.7, 772.1)} stroke={RED} strokeWidth={18} />
        </g>
      )}
      {plain > 0 && (
        <g opacity={plain}>
          <Shot
            now={now}
            keys={[
              [772.9, 1, 960, 540],
              [778.7, 1.12, 960, 560],
            ]}
          >
            <PlainSet />
            {PEOPLE.map((p, i) => (
              <Figure key={p.x} x={p.x} y={FLOOR_Y} scale={1.35} shirt={p.shirt} hat={p.cap ? "cap" : "none"} hatColor={BLUE} facing={p.x < 960 ? 1 : -1} blinkOffset={i * 20} />
            ))}
            <Billionaire x={960} y={FLOOR_Y} scale={1.6} heart={0} expression="neutral" />
            {/* Other people's "weight" passes straight through him */}
            {now > 775.6 &&
              PEOPLE.map((p, i) => {
                const k = ((((now - 775.6) * 0.7 + i * 0.25) % 1) + 1) % 1;
                const hx = p.x + (925 - p.x) * k * 1.3;
                return (
                  <path
                    key={p.x}
                    d="M 0 12 C -34 -10 -20 -36 0 -20 C 20 -36 34 -10 0 12 Z"
                    transform={`translate(${hx} ${650 + Math.sin(k * 3) * 30}) scale(1.2)`}
                    fill={RED}
                    strokeWidth={4}
                    opacity={ramp(k, 0, 0.1) * ramp(k, 0.6, 0.85, 1, 0)}
                  />
                );
              })}
          </Shot>
        </g>
      )}
      <Tag x={960} y={80} text="quieter. far more common." size={54} scale={popAt(now, 773.4)} rotate={-2} />
      <Tag x={960} y={172} text="can't feel the weight of other people" size={42} color={RED} scale={popAt(now, 776.7)} rotate={2} />
    </Stage>
  );
};

// Q — "There's a reason the richest people often seem genuinely confused about why everyone's angry at them. It's not an act.
// They actually don't feel the thing you're feeling. The data says they can't, not the way you can. Not because they're bad
// people. Because the machinery that produces that feeling has been starved for so long it's stopped working."
export const Q_CantFeel: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const angry = now > 780.4;
  const othersOut = ramp(now, 785.5, 785.9, 1, 0);
  const inside = ramp(now, 793.3, 793.8);
  const speed = ramp(now, 795.4, 796.9, 0.6, 0);
  return (
    <Stage>
      {inside < 1 && (
        <Shot
          now={now}
          keys={[
            [778.7, 1.12, 960, 560],
            [779.6, 1, 960, 540],
            [785.6, 1, 960, 540],
            [786.4, 1.3, 780, 600],
            [792.7, 1.3, 780, 600],
            [793.7, 3.2, 925, 710],
          ]}
        >
          <PlainSet />
          {PEOPLE.map((p, i) => {
            const isYou = p.cap === true;
            const sign = popAt(now, 780.5 + i * 0.12);
            return (
              <g key={p.x} opacity={isYou ? 1 : othersOut}>
                <Figure
                  x={p.x}
                  y={FLOOR_Y}
                  scale={1.35}
                  shirt={p.shirt}
                  hat={isYou ? "cap" : "none"}
                  hatColor={BLUE}
                  facing={p.x < 960 ? 1 : -1}
                  blinkOffset={i * 20}
                  expression={isYou && now > 786.2 ? "sad" : angry ? "angry" : "neutral"}
                  rightArm={angry && now < 785.6 ? 150 + Math.sin(now * 7 + i) * 8 : 30}
                  rightItem={angry && now < 785.6 ? <ProtestSign text={p.sign} s={0.8 * sign} /> : undefined}
                  heart={isYou ? popAt(now, 786.3) : 0}
                />
              </g>
            );
          })}
          <Billionaire
            x={960}
            y={FLOOR_Y}
            scale={1.6}
            heart={0}
            expression={now > 781.8 && now < 786 ? "worried" : "neutral"}
            leftArm={now > 781.8 && now < 785.5 ? 115 : 30}
            rightArm={now > 781.8 && now < 785.5 ? 115 : 30}
          />
          {now > 781.8 &&
            now < 785.5 &&
            [0, 1, 2].map((i) => <Title key={i} x={870 + i * 90} y={250 - (i % 2) * 40} text="?" size={80} color={PURPLE} scale={popAt(now, 781.9 + i * 0.15)} />)}
          {now > 786.6 && <EmptyHeart x={925} y={718} s={0.38 * popAt(now, 786.7)} />}
          <Tag x={540} y={400} text="you: feel it" size={46} scale={popAt(now, 786.9) * out(now, 792.6)} rotate={-3} />
          <Tag x={1000} y={230} text="the data says they can't" size={42} scale={popAt(now, 788.4) * out(now, 792.6)} rotate={2} />
        </Shot>
      )}
      <Tag x={1560} y={450} text="bad people?" size={56} scale={popAt(now, 791.2) * out(now, 792.6)} />
      <Draw d="M 1440 450 L 1680 450" progress={ramp(now, 791.85, 792.1) * out(now, 792.6)} stroke={RED} strokeWidth={12} />
      <Tag x={960} y={100} text="it's not an act" size={56} scale={popAt(now, 784.8) * out(now, 785.6)} rotate={-2} />
      {inside > 0 && (
        <g opacity={inside}>
          <Gradient id="ew2p8-rust" top="#6b5a4a" bottom="#3e3128" />
          <EmptyHeart x={960} y={700} s={3.3} />
          <Gears x={930} y={480} now={now} s={1.35} speed={speed} color="#a0765a" />
          <Cobwebs x={560} y={200} s={1.1} opacity={ramp(now, 794.3, 795.1)} />
          <Cobwebs x={1400} y={260} s={0.9} opacity={ramp(now, 794.6, 795.4)} />
          {now > 794.5 && [0, 1, 2].map((i) => <Sparkle key={i} x={700 + i * 260} y={800 - (i % 2) * 60} size={14} now={now} phase={i} color="#c9b8a8" />)}
          <Tag x={960} y={970} text="the machinery that produces the feeling" size={44} scale={popAt(now, 793.9)} />
          <Stamp now={now} at={796.9} x={1450} y={330} text="STOPPED" size={90} color="#9a9a9a" rotate={-8} />
        </g>
      )}
      {inside > 0 && inside < 1 && <Wash8 color="#000000" opacity={0.3 * (1 - Math.abs(inside - 0.5) * 2)} />}
    </Stage>
  );
};
