// PART 7, sequences A–D (9:40.6 – 10:35.7): 10. THE BABOON ANALOGY. One savanna set, the camera moves between beats.
import React from "react";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { ChapterTag, Draw, HandText, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Billionaire, Figure, Scientist } from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Calendar } from "../../ExtremeWealth/lib/props2";
import { Clipboard, Thermostat } from "../../ExtremeWealth/lib/props3";
import { Baboon, EgoBalloon, MapPin, Meteor, PuzzlePiece, Savanna, Thermometer } from "../../ExtremeWealth/lib/props7";
import { FLOOR_Y, GOLD, GREEN, ORANGE, RED, SceneProps, WHITE, popAt, ramp, shakeAt, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { Column, RankRock, SkySet, SweatDrops, Wash } from "../lib/p7-props";

const out = (now: number, at: number) => ramp(now, at, at + 0.3, 1, 0);

// A — "There's one more piece, and it's my favorite because it's the least human. Robert Sapolsky spent decades studying
// stress in baboon troops in Kenya, and his work is basically a warning about hierarchies. Among baboons, the dominant
// males don't have the most stress — they have the least."
const TROOP = [
  { x: 800, s: 0.95, f: 1 as const, at: 587.95 },
  { x: 1000, s: 0.8, f: 1 as const, at: 588.1 },
  { x: 1640, s: 0.95, f: -1 as const, at: 588.25 },
];
export const A_Troop: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const pieceOut = ramp(now, 585.1, 585.5, 1, 0);
  const peek = ease(ramp(now, 583.9, 584.6));
  const walk = ease(ramp(now, 585.3, 586.5));
  const toRock = ease(ramp(now, 589.2, 590.4));
  const domX = 1550 + (1 - peek) * 700 - 300 * toRock;
  const domWalk = now > 589.2 && now < 590.4;
  const rise = ease(ramp(now, 591.1, 591.9));
  const rockH = 280 * rise;
  const stressed = now > 594.3;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [580.6, 1.25, 960, 470],
          [582.1, 1.25, 960, 470],
          [585.3, 1, 960, 540],
          [592.4, 1, 960, 540],
          [593.3, 1.45, 1200, 560],
        ]}
      >
        <Savanna now={now} />
        <Wash color="#2b1a3a" opacity={0.3 * ramp(now, 581.8, 582.2, 1, 0)} />
        <RankRock x={1250} h={rockH} />
        {TROOP.map((b) => (
          <g key={b.x}>
            <Baboon x={b.x} s={b.s * popAt(now, b.at)} facing={b.f} mood={stressed ? "stressed" : "calm"} lookX={stressed ? Math.sin(now * 4 + b.x) : 0} />
            {stressed && <SweatDrops x={b.x + 60 * b.s} y={FLOOR_Y - 300 * b.s} s={b.s} now={now} />}
          </g>
        ))}
        {/* The one that peeks in turns out to be the dominant male */}
        <Baboon x={domX} y={FLOOR_Y - rockH - (domWalk ? Math.abs(Math.sin(now * 9)) * 14 : 0)} s={1.1} facing={-1} crown={now > 592.85} mood="calm" />
        <g opacity={pieceOut}>
          <PuzzlePiece x={960} y={430} s={1.1 * popAt(now, 582.3)} color={GOLD} />
          <Tag x={960} y={650} text="one more piece" size={50} scale={popAt(now, 582.55)} rotate={-3} />
          <Tag x={1550} y={330} text="the least human" size={46} color={ORANGE} scale={popAt(now, 584.4)} rotate={4} />
        </g>
        <Scientist
          x={-220 + 600 * walk}
          y={FLOOR_Y}
          scale={1.7}
          shirt="#8d5a3b"
          walkPhase={now > 585.3 && now < 586.5 ? now * 9 : undefined}
          rightArm={now > 586.5 ? 95 : 30}
          rightItem={now > 586.5 ? <Clipboard /> : undefined}
          expression={now > 591.1 ? "worried" : "happy"}
        />
        <g opacity={out(now, 592.2)}>
          <Tag x={380} y={200} text="Robert Sapolsky" size={50} color="#8d5a3b" scale={popAt(now, 585.9)} rotate={-2} />
          <Calendar x={660} y={330} s={0.55 * popAt(now, 586.6)} text="30+" sub="years" />
          <MapPin x={1560} y={300} s={0.9 * popAt(now, 588.8)} label="Kenya" />
          <Tag x={1250} y={FLOOR_Y - rockH - 450} text="HIERARCHY" size={46} color={RED} scale={popAt(now, 591.3)} rotate={-3} />
        </g>
      </Shot>
      {/* Close-up labels (screen space) */}
      <Tag x={560} y={300} text="dominant male" size={50} scale={popAt(now, 593.3)} rotate={-3} />
      <Thermometer x={1440} y={560} level={ramp(now, 595.3, 596.0, 0.6, 0.12)} label="stress" s={0.75 * popAt(now, 594.9)} />
      <Title x={500} y={140} text="THE LEAST STRESS" size={74} color={GREEN} scale={popAt(now, 596.1, 10)} rotate={-3} />
      <g opacity={ramp(now, 581.85, 582.15, 1, 0)}>
        <Stamp now={now} at={580.8} x={960} y={500} text="ALWAYS." size={120} rotate={-6} />
      </g>
      <ChapterTag now={now} at={582.0} label="THE BABOONS" color={ORANGE} hold={2.6} />
    </Stage>
  );
};

// B — "The low-ranking ones carry chronically high cortisol, the stress hormone that, when elevated for years, literally
// shrinks the parts of the brain involved in memory and emotional regulation."
export const B_Cortisol: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const shrink = ease(ramp(now, 603.2, 604.5));
  const labelsOut = out(now, 602.5);
  const page = Math.min(5, Math.floor(ramp(now, 601.3, 602.3, 0, 5.99)));
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [597.0, 1.2, 760, 560],
          [598.0, 1, 960, 540],
          [602.4, 1, 960, 540],
          [603.1, 1.2, 1040, 560],
        ]}
      >
        <Savanna now={now} />
        <Wash color="#3a1d4a" opacity={0.28 + 0.2 * ramp(now, 602.4, 603.4)} />
        <Baboon x={520} s={1.6} mood="stressed" lookX={Math.sin(now * 3) * 0.6} />
        <SweatDrops x={640} y={FLOOR_Y - 470} s={1.4} now={now} />
        <g opacity={labelsOut}>
          <Tag x={520} y={250} text="low-ranking" size={50} scale={popAt(now, 597.4)} rotate={-3} />
          <Thermometer x={1000} y={700} level={ramp(now, 598.5, 599.4, 0.3, 0.95)} label="CORTISOL" s={1.0 * popAt(now, 598.2)} />
          <Tag x={1400} y={420} text="the stress hormone" size={46} color={RED} scale={popAt(now, 600.2)} rotate={3} />
          <Calendar x={1450} y={700} s={0.8 * popAt(now, 601.3)} text={`${page + 1}`} sub="years" />
        </g>
        <g transform={`translate(1270 ${FLOOR_Y}) scale(${1 - 0.3 * shrink}) translate(-1270 ${-FLOOR_Y})`}>
          <Brain x={1270} y={FLOOR_Y} scale={1.6 * popAt(now, 602.7)} mood="worried" drain={0.45 * shrink} />
        </g>
      </Shot>
      <Title x={1160} y={150} text="SHRINKS" size={110} color={RED} scale={popAt(now, 603.25, 9)} rotate={-3} />
      <Tag x={1640} y={480} text="memory" size={50} scale={popAt(now, 605.25)} rotate={3} />
      <Tag x={1600} y={620} text="emotional regulation" size={46} scale={popAt(now, 605.85)} rotate={-2} />
    </Stage>
  );
};

// C — "But here's the twist: the dominant males have their own pathology. They're hyper-vigilant, quick to aggression, and
// their sense of threat is miscalibrated — they perceive slights everywhere, because the stakes of losing status are so high.
// Power doesn't make a baboon calm. It makes a baboon paranoid. And we are not as different from baboons as we like to think."
export const C_Paranoid: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const angry = now > 612.85 && now < 614.3;
  const paranoid = now > 611.5;
  const listOut = out(now, 619.4);
  const stampOut = out(now, 623.8);
  const bx = 2200 - 750 * ease(ramp(now, 624.0, 625.3));
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [607.0, 1.3, 740, 440],
          [610.9, 1.3, 740, 440],
          [611.6, 1, 960, 540],
        ]}
        dx={shakeAt(now, 612.9, 8) + shakeAt(now, 622.6, 10)}
      >
        <Savanna now={now} />
        <RankRock x={720} h={150} w={480} />
        <Baboon
          x={720}
          y={FLOOR_Y - 150}
          s={1.6}
          crown
          mood={angry ? "angry" : paranoid && (now < 619.9 || now > 621.7) ? "paranoid" : "calm"}
          lookX={paranoid && now < 619.9 ? Math.sin(now * 6) : now > 621.7 ? Math.sin(now * 9) : 0}
        />
        {now > 616.3 &&
          now < 619.5 &&
          [
            [280, 420],
            [420, 200],
            [1060, 250],
          ].map(([x, y], i) => <Title key={x} x={x} y={y} text="?!" size={90} color={RED} scale={popAt(now, 616.4 + i * 0.25)} rotate={i % 2 ? 8 : -8} />)}
        <Billionaire x={bx} y={FLOOR_Y} scale={1.7} expression="worried" walkPhase={now > 624.0 && now < 625.3 ? now * 9 : undefined} facing={-1} />
      </Shot>
      <Title x={740} y={110} text="THE TWIST" size={120} color={RED} scale={popAt(now, 607.8, 9) * out(now, 610.9)} rotate={-3} />
      <Tag x={1400} y={300} text="their own pathology" size={50} color={RED} scale={popAt(now, 610.2) * out(now, 611.3)} rotate={3} />
      <g opacity={listOut}>
        <Tag x={1450} y={230} text="hyper-vigilant" size={50} scale={popAt(now, 611.6)} rotate={-2} />
        <Tag x={1450} y={350} text="quick to aggression" size={50} color={RED} scale={popAt(now, 612.9)} rotate={2} />
        <Thermostat x={1450} y={600} value={0.5 + Math.sin(now * 6) * 0.45} s={0.55 * popAt(now, 614.6)} />
        <HandText x={1450} y={780} text="threat detector: broken" size={44} color={RED} outline={WHITE} opacity={ramp(now, 614.9, 615.2)} />
        <Tag x={1450} y={890} text="stakes: losing status" size={44} scale={popAt(now, 618.1)} rotate={-2} />
      </g>
      <g opacity={stampOut}>
        <Tag x={1450} y={330} text="calm?" size={64} scale={popAt(now, 620.4)} />
        <Draw d="M 1350 330 L 1550 330" progress={ramp(now, 621.1, 621.35)} stroke={RED} strokeWidth={12} />
        <Stamp now={now} at={622.6} x={1450} y={560} text="PARANOID" size={96} rotate={-8} />
      </g>
      <Title x={1110} y={560} text="≈" size={200} color={WHITE} scale={popAt(now, 625.35, 9)} />
      <Tag x={1100} y={170} text="not so different…" size={56} scale={popAt(now, 625.6)} rotate={-2} />
    </Stage>
  );
};

// D — "When you climb high enough that everything is a threat to your position, your brain stops being able to tell the
// difference between a real danger and a dented ego."
const CROWD = [
  { x: 260, shirt: "#2f9e44", f: 1 as const },
  { x: 540, shirt: "#ff8a3d", f: 1 as const },
  { x: 1380, shirt: "#1f63c6", f: -1 as const },
  { x: 1660, shirt: "#c2185b", f: -1 as const },
];
export const D_Ego: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const climb = ease(ramp(now, 627.9, 629.0));
  const colH = 40 + 160 * climb;
  const crowdOut = out(now, 631.2);
  const dent = ramp(now, 635.0, 635.3);
  const alarm = now > 629.4;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [627.2, 1.3, 960, 660],
          [627.9, 1.3, 960, 660],
          [629.0, 1, 960, 540],
        ]}
        dx={shakeAt(now, 632.3, 10) + shakeAt(now, 635.05, 8)}
      >
        <SkySet now={now} id="ew2p7-sky" />
        <Column x={960} h={colH} />
        <Billionaire
          x={960}
          y={FLOOR_Y - colH - 26}
          scale={1.4}
          expression={alarm ? "shock" : "smug"}
          leftArm={alarm ? 150 + Math.sin(now * 12) * 10 : 30}
          rightArm={alarm ? 150 - Math.sin(now * 12) * 10 : 30}
        />
        <g opacity={crowdOut}>
          {CROWD.map((c, i) => (
            <g key={c.x}>
              <Figure x={c.x} y={FLOOR_Y} scale={1.45} shirt={c.shirt} facing={c.f} expression="happy" rightArm={c.f === 1 ? 150 + Math.sin(now * 8 + i) * 12 : 30} leftArm={c.f === -1 ? 150 + Math.sin(now * 8 + i) * 12 : 30} />
              <HandText x={c.x} y={430} text="hi!" size={44} opacity={ramp(now, 628.6 + i * 0.1, 628.8 + i * 0.1)} />
              <Tag x={c.x} y={330} text="THREAT!" size={42} color={RED} scale={popAt(now, 629.5 + i * 0.18)} rotate={i % 2 ? 6 : -6} />
            </g>
          ))}
        </g>
        {now > 631.9 && (
          <g>
            <Meteor x={420} y={520} s={popAt(now, 632.3)} />
            <Tag x={380} y={760} text="real danger" size={52} scale={popAt(now, 633.95)} rotate={-3} />
            <EgoBalloon x={1520} y={470} s={popAt(now, 634.6)} dent={dent} />
            <Tag x={1520} y={820} text="dented ego" size={52} scale={popAt(now, 635.0)} rotate={3} />
            <Title x={960} y={70} text="= ?" size={84} color={RED} scale={popAt(now, 633.5, 9)} />
          </g>
        )}
      </Shot>
    </Stage>
  );
};
