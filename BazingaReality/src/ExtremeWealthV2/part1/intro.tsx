// PART 1, section 2 — INTRO / PROMISE (0:31.4 – 1:08.3). Four sets: the dream suburb, the OS screen, the question, the theatre.
import React from "react";
import { interpolateColors, random } from "remotion";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Floor, Gradient, Suburb, TechGrid, Theatre } from "../../ExtremeWealth/lib/backgrounds";
import { Arrow, ChapterTag, Cloud, Draw, HandText, Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Billionaire, Everyman, YesMan } from "../../ExtremeWealth/lib/Figure";
import { Car, DramaMask, FoldedShirt, House, Magnifier, Monitor, Tag } from "../../ExtremeWealth/lib/props";
import { BLUE, FLOOR_Y, GOLD, GREEN, INK, RED, SceneProps, W, WHITE, popAt, ramp, shakeAt, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot } from "../../WhenYouDie/lib/camera";
import { FULL, Poof, track } from "../lib/p1-props";

// E — "Because I used to think extreme wealth just meant a nicer version of my life. A faster car, a bigger house,
// someone to fold my laundry. But the more I looked into it, the clearer it became that extreme wealth isn't an
// upgraded version of your life."
// Everyman dreams in a thought cloud; the camera flies into the cloud and the dream comes true around him.
const GOLD_DUST = new Array(12).fill(true).map((_, i) => [random(`ew2p1-gd${i}`) * W, 120 + random(`ew2p1-gdy${i}`) * 520] as const);
export const E_Dream: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const dreaming = now >= 35.8;
  const upgraded = now > 34.0;
  if (!dreaming) {
    return (
      <Stage>
        <Shot
          now={now}
          keys={[
            [31.4, 1, 960, 540],
            [35.2, 1, 960, 540],
            [35.8, 3.5, 1250, 380],
          ]}
        >
          <Suburb now={now} />
          <Everyman x={480} y={FLOOR_Y} scale={1.7} talking={now < 35.2} expression="happy" rightArm={70 + Math.sin(now * 4) * 10} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={660 + i * 60} cy={430 - i * 55} r={(12 + i * 7) * popAt(now, 32.2 + i * 0.12)} fill={WHITE} />
          ))}
          <Cloud x={1250} y={360} scale={1.5 * popAt(now, 32.6)} />
          <g transform={`translate(1250 440) scale(${0.42 * popAt(now, 32.8)})`}>
            <House x={0} y={0} big={upgraded} color={upgraded ? "#ffd84d" : "#f3c98b"} />
          </g>
          {upgraded && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={1080 + i * 110} y={220 + (i % 2) * 150} size={26} now={now} phase={i} color={GOLD} />)}
          <Tag x={1250} y={600} text="MY LIFE 2.0" color={GREEN} size={54} scale={popAt(now, 34.9)} rotate={-3} />
        </Shot>
        <ChapterTag now={now} at={31.6} label="A DIFFERENT OPERATING SYSTEM" color={BLUE} hold={3.2} />
        {FULL(WHITE, ramp(now, 35.5, 35.8))}
      </Stage>
    );
  }
  const car = track(now, [
    [35.9, -500],
    [36.45, 470],
    [39.95, 470],
    [40.35, -600],
  ]);
  const butler = track(now, [
    [38.5, 2150],
    [39.2, 1640],
  ]);
  const me = track(now, [
    [40.25, -150],
    [41.1, 430],
  ]);
  const glitch = now > 44.55;
  const jx = glitch ? Math.sin(now * 150) * 16 : 0;
  const shock = now > 44.06;
  const tagsOut = ramp(now, 42.6, 42.85, 1, 0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [35.8, 1.3, 960, 600],
          [36.6, 1, 960, 540],
        ]}
        dx={jx}
      >
        <Suburb now={now} />
        {GOLD_DUST.map(([x, y], i) => (
          <Sparkle key={i} x={x} y={y} size={18} now={now} phase={i * 1.3} color={GOLD} />
        ))}
        <House x={1060} scale={0.95 * popAt(now, 37.16)} big color="#ffd84d" />
        <Tag x={1060} y={360} text="bigger house" size={46} scale={popAt(now, 37.5) * tagsOut} />
        {car.moving &&
          [0, 1, 2].map((i) => {
            const dir = now < 38 ? -1 : 1;
            return <path key={i} d={`M ${car.v + dir * (240 + i * 30)} ${FLOOR_Y - 70 - i * 40} l ${dir * 160} 0`} strokeWidth={6} opacity={0.5} />;
          })}
        <Car x={car.v} scale={1.0} color={RED} wheelSpin={now * 900} />
        <Tag x={car.v} y={660} text="faster car" size={46} scale={popAt(now, 36.5)} />
        <YesMan
          x={butler.v}
          y={FLOOR_Y}
          scale={1.5}
          facing={-1}
          walkPhase={butler.moving ? now * 9 : undefined}
          leftArm={95}
          leftItem={<FoldedShirt />}
          expression={shock ? "shock" : "happy"}
        />
        <Tag x={1640} y={400} text="laundry folder" size={46} scale={popAt(now, 39.35) * tagsOut} />
        <Everyman
          x={me.v}
          y={FLOOR_Y}
          scale={1.7}
          opacity={now >= 40.25 ? 1 : 0}
          walkPhase={me.moving ? now * 9 : undefined}
          rightArm={now > 41.3 ? 115 : 100}
          rightItem={<Magnifier scale={1.1} />}
          expression={shock ? "shock" : now > 41.6 ? "worried" : "neutral"}
        />
        {/* "an upgraded version of your life" — crossed out */}
        <g transform={`translate(1060 250) scale(${popAt(now, 43.3)})`}>
          <rect x={-230} y={-60} width={460} height={120} rx={20} fill={WHITE} strokeWidth={6} />
          <Arrow from={[-170, 35]} to={[-170, -40]} bend={0} progress={1} color={GREEN} width={12} />
          <Title x={30} y={4} text="UPGRADE" size={72} color={GREEN} />
        </g>
        <Draw d="M 850 185 L 1270 315" progress={ramp(now, 44.06, 44.2)} stroke={RED} strokeWidth={18} />
        <Draw d="M 850 315 L 1270 185" progress={ramp(now, 44.16, 44.3)} stroke={RED} strokeWidth={18} />
      </Shot>
      {glitch && (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={-80} y={((i * 283 + Math.floor(now * 30) * 97) % 1080) - 20} width={W + 160} height={30 + (i % 2) * 30} fill={i % 2 ? "#3bf0ff" : "#ff3b6b"} stroke="none" opacity={0.35} />
          ))}
          {FULL(INK, ramp(now, 44.8, 45.0, 0, 0.6))}
        </g>
      )}
      {FULL(WHITE, ramp(now, 35.8, 36.15, 1, 0))}
    </Stage>
  );
};

// F — "It's a different operating system. It changes how you think, how you feel, and — this is the part that
// genuinely unsettled me — it physically rewires the organ doing all of that."
export const F_OS: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const glitching = now < 45.7;
  const jx = glitching ? Math.sin(now * 150) * 14 : 0;
  const load = ramp(now, 46.43, 49.7);
  const me = track(now, [
    [50.0, -200],
    [50.8, 190],
  ]);
  const zapping = now > 53.08;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [45.0, 1.35, 820, 470],
          [49.8, 1.35, 820, 470],
          [50.5, 1, 960, 540],
          [52.3, 1, 960, 540],
          [53.0, 1.35, 1289, 600],
          [55.1, 1.4, 1300, 600],
        ]}
      >
        <TechGrid now={now} />
        <Monitor x={820} y={470}>
          {glitching && <Title x={jx - 8} y={-165} text="BILLIONAIRE OS" size={76} color="#ff3b6b" opacity={0.7} scale={popAt(now, 45.1)} />}
          {glitching && <Title x={-jx + 8} y={-165} text="BILLIONAIRE OS" size={76} color="#3bf0ff" opacity={0.7} scale={popAt(now, 45.1)} />}
          <Title x={jx} y={-165} text="BILLIONAIRE OS" size={76} color="#7dffb2" scale={popAt(now, 45.1)} />
          <g opacity={ramp(now, 46.3, 46.5)}>
            <rect x={-280} y={-95} width={560} height={40} rx={12} stroke="#7dffb2" strokeWidth={5} />
            <rect x={-272} y={-87} width={544 * load} height={24} rx={8} fill="#7dffb2" stroke="none" />
            <HandText x={0} y={-25} text={`installing... ${Math.round(load * 100)}%`} size={40} color="#bfffe0" />
          </g>
          <HandText x={-250} y={45} anchor="start" text="✓ how you THINK" size={44} color="#7dffb2" opacity={ramp(now, 47.96, 48.1)} />
          <HandText x={-250} y={98} anchor="start" text="✓ how you FEEL" size={44} color="#7dffb2" opacity={ramp(now, 49.6, 49.75)} />
          <HandText x={-250} y={151} anchor="start" text="✓ and..." size={44} color="#ff8a8a" opacity={ramp(now, 49.8, 49.95)} />
        </Monitor>
        {/* Wires from the screen into the brain */}
        <Draw d="M 1240 330 C 1340 250 1420 520 1500 640" progress={ramp(now, 53.1, 53.9)} stroke="#ffe066" strokeWidth={8} />
        <Draw d="M 1240 480 C 1330 420 1400 700 1560 700" progress={ramp(now, 53.3, 54.1)} stroke="#6fd3ff" strokeWidth={8} />
        <Draw d="M 1240 620 C 1320 640 1420 560 1620 650" progress={ramp(now, 53.5, 54.3)} stroke="#ff7ab6" strokeWidth={8} />
        <g transform={`translate(${zapping ? Math.sin(now * 80) * 4 : 0} 0)`}>
          <Brain x={1580} y={FLOOR_Y} scale={1.5 * popAt(now, 50.7)} mood={zapping ? "shock" : now > 51.4 ? "worried" : "neutral"} leftArm={zapping ? 150 : 35} rightArm={zapping ? 150 : 35} />
        </g>
        {zapping &&
          [0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M ${1440 + i * 130} ${560 + (i % 2) * 40} l 20 -40 l -12 0 l 22 -44`}
              stroke="#ffe066"
              strokeWidth={7}
              opacity={Math.sin(now * 30 + i * 2) > 0 ? 1 : 0}
            />
          ))}
        <Tag x={1580} y={410} text="THE ORGAN" size={56} scale={popAt(now, 53.63)} />
        <Everyman
          x={me.v}
          y={FLOOR_Y}
          scale={1.6}
          walkPhase={me.moving ? now * 9 : undefined}
          expression={now > 52.44 ? "shock" : "worried"}
          leftArm={now > 52.44 ? 150 : 30}
          rightArm={now > 52.44 ? 150 : 30}
        />
        <path d="M 275 440 Q 290 465 280 480 Q 265 490 258 475 Q 255 460 275 440 Z" fill="#8fd3ff" strokeWidth={4} opacity={ramp(now, 51.43, 51.6)} />
      </Shot>
    </Stage>
  );
};

// G — "So the question isn't whether money makes you happy. It's whether enough money quietly deletes the parts
// of you that made you a decent person to begin with."
const PARTS = [
  { text: "kindness", x: 780, y: 330, del: 60.4 },
  { text: "patience", x: 1600, y: 330, del: 60.81 },
  { text: "empathy", x: 780, y: 650, del: 61.51 },
  { text: "humility", x: 1600, y: 650, del: 61.95 },
];
export const G_Question: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cool = ramp(now, 58.7, 59.4);
  const up = ramp(now, 58.8, 59.2, 0, 800);
  const rich = track(now, [
    [58.9, 2150],
    [59.6, 1180],
  ]);
  const progress = ramp(now, 59.9, 62.9);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [55.1, 1, 960, 540],
          [58.7, 1, 960, 540],
          [59.6, 1.05, 1000, 560],
          [63.5, 1.1, 1000, 560],
        ]}
      >
        <Gradient id="ew2p1-q-warm" top="#fff3b0" bottom="#ffd166" />
        {cool > 0 && (
          <g opacity={cool}>
            <Gradient id="ew2p1-q-cool" top="#dfe7ff" bottom="#b8c6f0" />
          </g>
        )}
        <Floor color={interpolateColors(cool, [0, 1], ["#f4a261", "#9aa7c7"])} />
        <g transform={`translate(0 ${-up})`}>
          <Title x={1150} y={380} text={"DOES MONEY MAKE\nYOU HAPPY?"} size={115} color={WHITE} scale={popAt(now, 55.8)} />
          <Draw d="M 620 290 L 1680 470" progress={ramp(now, 58.26, 58.45)} stroke={RED} strokeWidth={20} />
          <Tag x={1150} y={640} text="wrong question" color={RED} size={56} scale={popAt(now, 58.45)} rotate={-3} />
        </g>
        <Everyman
          x={300}
          y={FLOOR_Y}
          scale={1.7}
          talking={now < 58.2}
          expression={now > 60.4 ? "shock" : "neutral"}
          rightArm={now > 60.4 ? 150 : now < 58.2 ? 70 + Math.sin(now * 4) * 10 : 30}
          leftArm={now > 60.4 ? 150 : 30}
        />
        <Billionaire
          x={rich.v}
          y={FLOOR_Y}
          scale={1.75}
          facing={-1}
          walkPhase={rich.moving ? now * 9 : undefined}
          heart={1 - progress * 0.5}
          heartDrain={progress * 0.75}
          expression={now < 61 ? "smug" : "neutral"}
        />
        {PARTS.map((p, i) => {
          const gone = ramp(now, p.del, p.del + 0.35);
          return (
            <g key={p.text}>
              <Tag x={p.x} y={p.y} text={p.text} size={52} color={GREEN} scale={popAt(now, 59.5 + i * 0.15) * ramp(now, p.del, p.del + 0.12, 1, 0)} rotate={i % 2 ? 4 : -4} />
              <Poof x={p.x} y={p.y} t={gone} />
            </g>
          );
        })}
      </Shot>
      <g transform={`translate(960 100) scale(${popAt(now, 59.84)})`}>
        <rect x={-340} y={-45} width={680} height={90} rx={16} fill={WHITE} strokeWidth={6} />
        <rect x={-320} y={-25} width={640 * progress} height={50} rx={10} fill="#ff9a8f" stroke="none" />
        <HandText x={0} y={2} text={`DELETING: decent person... ${Math.round(progress * 100)}%`} size={40} color={INK} />
      </g>
    </Stage>
  );
};

// H — "And if that sounds dramatic, stick around, because the science is worse than the drama."
export const H_Drama: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hit = 67.02;
  const drama = popAt(now, 64.7) * ramp(now, hit, hit + 0.3, 1, 0.55);
  const wave = now > 65.2 && now < 66.3;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [63.5, 1, 960, 540],
          [66.4, 1, 960, 540],
          [67.2, 1.08, 1000, 540],
        ]}
        dx={shakeAt(now, hit, 12)}
      >
        <Theatre now={now} open={ramp(now, 63.6, 64.4, 0.15, 1)} />
        <Everyman
          x={700}
          y={FLOOR_Y}
          scale={1.75}
          rightArm={wave ? 130 + Math.sin(now * 14) * 20 : 100}
          rightItem={now < 65.2 ? <DramaMask /> : undefined}
          leftArm={now > hit ? 150 : 30}
          expression={now < hit ? "happy" : "shock"}
        />
        <Title x={400} y={320} text="DRAMA" size={100} color="#ff9ecb" scale={drama} rotate={-6} />
        <Title x={1370} y={330} text="SCIENCE" size={170} color="#6fe3ff" scale={popAt(now, 66.58, 9)} rotate={4} />
        <HandText x={890} y={270} text="<" size={160} color={WHITE} opacity={ramp(now, 66.85, 67.0)} />
        <Stamp now={now} at={hit} x={1370} y={520} text="WORSE" size={70} />
      </Shot>
    </Stage>
  );
};
