// Section 10 — THE BABOON ANALOGY (9:40.6 – 10:36.8)
import React from "react";
import { Brain } from "../lib/Brain";
import { Floor, Gradient } from "../lib/backgrounds";
import { ChapterTag, Draw, HandText, Stage, Stamp, Title } from "../lib/draw";
import { Billionaire, Figure, Scientist } from "../lib/Figure";
import { Tag } from "../lib/props";
import { Calendar } from "../lib/props2";
import { Clipboard, Thermostat } from "../lib/props3";
import { RoadSign } from "../lib/props4";
import { Baboon, EgoBalloon, MapPin, Meteor, PuzzlePiece, Savanna, Thermometer } from "../lib/props7";
import { FLOOR_Y, GOLD, GREEN, ORANGE, RED, SceneProps, WHITE, popAt, ramp, useNow } from "../lib/theme";

// "There's one more piece, and it's my favorite because it's the least human."
export const P7S01Piece: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const peek = ramp(now, 583.9, 584.5, 0, 1);
  return (
    <Stage>
      <Savanna now={now} />
      <PuzzlePiece x={760} y={480} s={popAt(now, 581.4)} color={GOLD} />
      <Tag x={760} y={720} text="one more piece" size={50} scale={popAt(now, 581.7)} />
      <Baboon x={1400 + (1 - peek) * 700} s={1.1} mood="calm" facing={-1} />
      <Tag x={1400} y={300} text="the least human" size={48} scale={popAt(now, 584.5)} />
      <ChapterTag now={now} at={580.8} label="THE BABOONS" color={ORANGE} hold={2.6} />
    </Stage>
  );
};

// "Robert Sapolsky spent decades studying stress in baboon troops in Kenya,
//  and his work is basically a warning about hierarchies among baboons."
export const P7S02Sapolsky: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Savanna now={now} />
      <Scientist x={320} y={FLOOR_Y} scale={1.5 * popAt(now, 584.9)} shirt="#8d5a3b" rightArm={95} rightItem={<Clipboard />} />
      <Tag x={320} y={330} text="Robert Sapolsky" size={50} scale={popAt(now, 585.2)} />
      {[800, 1020, 1240, 1460].map((x, i) => (
        <Baboon key={x} x={x} s={0.8 * popAt(now, 587.3 + i * 0.12)} mood="calm" facing={i % 2 ? -1 : 1} />
      ))}
      <MapPin x={1480} y={300} s={popAt(now, 588.3)} label="Kenya" />
      <g transform={`translate(1130 ${FLOOR_Y}) scale(${popAt(now, 591.3)}) translate(-1130 ${-FLOOR_Y})`}>
        <RoadSign x={1640} s={0.8} text="HIERARCHY" color="#ff6b6b" arrow={false} />
      </g>
    </Stage>
  );
};

// "The dominant males don't have the most stress, they have the least."
export const P7S03LeastStress: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Savanna now={now} />
      <rect x={600} y={FLOOR_Y - 360} width={420} height={360} rx={14} fill="#c68a52" strokeWidth={6} />
      <Baboon x={810} y={FLOOR_Y - 360} s={1.0 * popAt(now, 592.8)} crown mood="calm" />
      <Tag x={810} y={200} text="dominant male" size={46} scale={popAt(now, 593.0)} />
      {[250, 420, 1250, 1450].map((x, i) => (
        <Baboon key={x} x={x} s={0.7} mood="stressed" facing={i < 2 ? 1 : -1} />
      ))}
      <Thermometer x={1650} y={560} level={0.15} label="stress" s={0.8 * popAt(now, 595.4)} />
      <Title x={1350} y={130} text="THE LEAST STRESS" size={80} color={GREEN} scale={popAt(now, 596.4)} />
    </Stage>
  );
};

// "The low-ranking ones carry chronically high cortisol, the stress hormone"
export const P7S04aCortisol: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Savanna now={now} />
      <Baboon x={640} s={1.25} mood="stressed" lookX={-0.5} />
      <Tag x={640} y={260} text="low-ranking" size={48} scale={popAt(now, 597.3)} />
      <Thermometer x={1250} y={640} level={ramp(now, 598.6, 599.6, 0.3, 0.95)} label="CORTISOL" s={1.05 * popAt(now, 598.2)} />
      <Tag x={1600} y={420} text="the stress hormone" size={46} color={RED} scale={popAt(now, 600.2)} />
    </Stage>
  );
};

// "that, when elevated for years, literally shrinks the parts of the brain involved in memory and emotional regulation."
export const P7S04bShrinks: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const shrink = 1 - ramp(now, 602.8, 604.4, 0, 0.35);
  return (
    <Stage>
      <Gradient id="p7-dark" top="#5a3a2a" bottom="#2e1d14" />
      <Floor color="#3f2a1d" />
      <Calendar x={330} y={320} s={0.9 * popAt(now, 602.2)} text="+5" sub="years" />
      <g transform={`translate(960 ${FLOOR_Y}) scale(${shrink}) translate(-960 ${-FLOOR_Y})`}>
        <Brain x={960} y={FLOOR_Y} scale={1.35} mood="worried" drain={ramp(now, 602.8, 604.4, 0, 0.4)} />
      </g>
      <Title x={960} y={140} text="SHRINKS" size={110} color={RED} scale={popAt(now, 602.9)} />
      <Tag x={1520} y={420} text="memory" size={50} scale={popAt(now, 605.5)} />
      <Tag x={1520} y={560} text="emotional regulation" size={46} scale={popAt(now, 606.3)} />
    </Stage>
  );
};

// "But here's the twist. The dominant males have their own pathology."
export const P7S05Twist: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Savanna now={now} />
      <Baboon x={960} s={1.4} crown mood={now > 609.3 ? "paranoid" : "calm"} />
      <Title x={960} y={140} text="THE TWIST" size={120} color={RED} scale={popAt(now, 608.1, 9)} />
      <Tag x={1480} y={420} text="their own pathology" size={48} color={RED} scale={popAt(now, 610.6)} />
    </Stage>
  );
};

// "They're hypervigilant, quick to aggression, and their sense of threat is miscalibrated.
//  They perceive slights everywhere because the stakes of losing status are so high."
export const P7S06Hypervigilant: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const angry = now > 611.7 && now < 614.4;
  return (
    <Stage>
      <Savanna now={now} />
      <Baboon x={700} s={1.35} crown mood={angry ? "angry" : "paranoid"} lookX={Math.sin(now * 5)} />
      <Tag x={1450} y={220} text="hypervigilant 👀" size={48} scale={popAt(now, 611.2)} />
      <Tag x={1450} y={340} text="quick to aggression" size={48} color={RED} scale={popAt(now, 611.8)} />
      <Thermostat x={1450} y={560} value={0.5 + Math.sin(now * 6) * 0.45} s={0.5 * popAt(now, 614.5)} />
      <HandText x={1450} y={700} text="threat detector: broken" size={42} color={RED} opacity={ramp(now, 614.6, 614.9)} />
      {[260, 1100, 1750].map((x, i) =>
        now > 615.8 ? <Title key={x} x={x} y={500 + (i % 2) * 150} text="?!" size={80} color={RED} scale={popAt(now, 615.8 + i * 0.12)} /> : null,
      )}
      <Tag x={960} y={960} text="stakes: losing status" size={46} scale={popAt(now, 618.2)} />
    </Stage>
  );
};

// "Power doesn't make a baboon calm, it makes a baboon paranoid."
export const P7S07Paranoid: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Savanna now={now} />
      <Baboon x={960} s={1.45} crown mood={now > 621.6 ? "paranoid" : "calm"} lookX={now > 621.6 ? Math.sin(now * 9) : 0} />
      <Tag x={500} y={380} text="calm?" size={60} scale={popAt(now, 621.4)} />
      <Draw d="M 410 380 L 590 380" progress={ramp(now, 621.8, 622.0)} stroke={RED} strokeWidth={12} />
      <Stamp now={now} at={622.9} x={1400} y={380} text="PARANOID" size={100} rotate={-8} />
    </Stage>
  );
};

// "And we are not as different from baboons as we like to think."
export const P7S08NotDifferent: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="p7-split" top="#ffd89a" bottom="#ffc070" />
      <Floor color="#d4a15a" />
      <Baboon x={560} s={1.25} crown mood="paranoid" />
      <Title x={960} y={560} text="≈" size={220} color={WHITE} scale={popAt(now, 625.3, 9)} />
      <Billionaire x={1360} y={FLOOR_Y} scale={1.45} expression="worried" />
      <Tag x={960} y={200} text="not so different…" size={56} scale={popAt(now, 624.8)} />
    </Stage>
  );
};

// "When you climb high enough that everything is a threat to your position, your brain stops being able
//  to tell the difference between a real danger and a dented ego."
export const P7S09DentedEgo: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const compare = now > 632.0;
  return (
    <Stage>
      <Gradient id="p7-ego" top="#e8f4ff" bottom="#c6e0ff" />
      <Floor color="#9dbbe0" />
      {!compare && (
        <g>
          <rect x={1300} y={420} width={240} height={FLOOR_Y - 420} fill="#c9b8ff" strokeWidth={6} />
          <Billionaire x={1420} y={420} scale={0.95} expression="worried" />
          {[300, 560, 820].map((x, i) => (
            <g key={x}>
              <Figure x={x} y={FLOOR_Y} scale={0.9} shirt={["#2f9e44", "#ff8a3d", "#1f63c6"][i]} expression="happy" rightArm={140} />
              <Tag x={x} y={560} text="THREAT!" size={40} color={RED} scale={popAt(now, 629.4 + i * 0.25)} rotate={i % 2 ? 6 : -6} />
            </g>
          ))}
          <HandText x={560} y={480} text="“hi!”" size={40} opacity={ramp(now, 628.8, 629.1)} />
        </g>
      )}
      {compare && (
        <g>
          <Meteor x={500} y={500} s={popAt(now, 632.3)} />
          <Tag x={500} y={740} text="real danger" size={50} scale={popAt(now, 634.6)} />
          <Title x={960} y={500} text="=?" size={150} color={RED} scale={popAt(now, 633.6, 9)} />
          <EgoBalloon x={1420} y={460} s={popAt(now, 635.8)} dent={ramp(now, 636.0, 636.4)} />
          <Tag x={1420} y={820} text="dented ego" size={50} scale={popAt(now, 636.1)} />
        </g>
      )}
    </Stage>
  );
};
