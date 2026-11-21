// PART 4 (v2), sequences E–I (5:20.9 – 5:59.2): extreme wealth deletes friction — no lines, no traffic,
// no "no" — and what that costs: empathy atrophies.
import React from "react";
import { CityStreet, Floor, GoldRoom, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Arrow, Cloud, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Billionaire, Everyman, YesMan } from "../../ExtremeWealth/lib/Figure";
import { BigNo, Car, Door, Tag } from "../../ExtremeWealth/lib/props";
import { Battery } from "../../ExtremeWealth/lib/props2";
import { Gym, Clipboard } from "../../ExtremeWealth/lib/props3";
import { Dumbbell, Gears, Halo, HeartPlus, Heaven, Helicopter, Limo, Queue, YesMachine } from "../../ExtremeWealth/lib/props4";
import { BLUE, FLOOR_Y, GOLD, GREEN, PURPLE, RED, SceneProps, TITLE_FONT, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { Poof, Wash } from "../lib/p3-props";
import { DeleteKey, RedCarpet, Stanchion, StreetStrip, TicketBooth } from "../lib/p4-props";

// Friction labels that float over the queue and get deleted: [text, x, y]
const FRICTIONS: readonly (readonly [string, number, number])[] = [
  ["waiting", 300, 290],
  ["traffic", 520, 340],
  ["on hold", 740, 290],
  ["“no”", 960, 340],
  ["cancelled", 1180, 290],
];

// E — "Every time you wait, you get a tiny, mostly painless lesson in being a person among people.
// Extreme wealth deletes all of it. A billionaire does not wait in line because they don't go where lines are."
export const E_Deletes: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const bIn = ease(ramp(now, 326.6, 327.25));
  const toDoor = ease(ramp(now, 328.9, 330.6));
  const inside = ease(ramp(now, 330.8, 331.35));
  const bX = 2150 + (1640 - 2150) * bIn + (2480 - 1640) * toDoor + (2760 - 2480) * inside;
  const bWalking = (now > 326.6 && now < 327.25) || (now > 328.9 && now < 331.35);
  const press = ramp(now, 327.35, 327.45) * ramp(now, 327.75, 327.95, 1, 0);
  const doorOpen = ramp(now, 330.4, 330.8) * ramp(now, 331.5, 331.9, 1, 0);
  const pressing = now >= 327.15 && now < 328.0;
  const everyFace = now >= 329.0 ? "angry" : now >= 327.4 ? "shock" : now >= 322.4 ? "happy" : "neutral";
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [320.9, 1, 960, 540],
          [326.3, 1, 960, 540],
          [326.9, 1.05, 1050, 540],
          [328.9, 1.05, 1050, 540],
          [330.4, 1.1, 2330, 540],
          [332.3, 1.15, 2420, 520],
        ]}
      >
        <StreetStrip id="ew2p4-st" x0={0} x1={3200} now={now} />
        <TicketBooth x={170} />
        <Queue x={450} count={2} gap={210} s={1.3} />
        <Everyman x={900} y={FLOOR_Y} scale={1.55} expression={everyFace} facing={now >= 329.0 ? 1 : -1} />
        <Queue x={1110} count={2} gap={200} s={1.3} />
        {[0, 1, 2].map((i) => (
          <HeartPlus key={i} x={1010} y={440} t={ramp(now, 322.5 + i * 0.8, 323.7 + i * 0.8)} />
        ))}
        <Title x={800} y={170} text="A PERSON AMONG PEOPLE" size={84} color={WHITE} scale={popAt(now, 325.0)} opacity={ramp(now, 326.2, 326.5, 1, 0)} />
        {FRICTIONS.map(([text, x, y], i) => {
          const gone = 327.5 + i * 0.12;
          return (
            <g key={text}>
              {now < gone && <Tag x={x} y={y} text={text} size={40} scale={popAt(now, 326.7 + i * 0.08)} rotate={i % 2 ? 3 : -3} />}
              <Poof x={x} y={y} s={0.5} t={ramp(now, gone, gone + 0.5)} />
            </g>
          );
        })}
        <g opacity={ramp(now, 328.4, 328.8, 1, 0)}>
          <DeleteKey x={1480} y={250} s={0.9 * popAt(now, 326.95)} pressed={press} />
        </g>
        <g opacity={ramp(now, 329.0, 329.4, 1, 0)}>
          <Stamp now={now} at={328.05} x={760} y={220} text="DELETED" size={80} />
        </g>
        <RedCarpet x={1560} w={1100} roll={ease(ramp(now, 328.9, 329.5))} />
        <Stanchion x={1900} />
        <Stanchion x={2300} />
        <Door x={2760} scale={1.1} open={doorOpen} sign="VIP" />
        <Billionaire
          x={bX}
          y={FLOOR_Y}
          scale={1.65}
          facing={now < 328.9 ? -1 : 1}
          walkPhase={bWalking ? now * 8 : undefined}
          leftArm={pressing ? 125 : 30}
          expression={pressing ? "grin" : "smug"}
          opacity={ramp(now, 331.0, 331.35, 1, 0)}
        />
        <Tag x={2760} y={320} text="no lines here" size={46} scale={popAt(now, 331.65)} rotate={-2} />
      </Shot>
    </Stage>
  );
};

// F — "They don't sit in traffic because there's a driver, a different route, a helicopter."
export const F_Traffic: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const limoX = ramp(now, 334.2, 334.75, 2500, 1540);
  const heliX = ramp(now, 335.7, 336.5, -500, 1500);
  const reach = now >= 335.95;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [332.3, 1.1, 900, 580],
          [334.2, 1.1, 1100, 580],
          [335.1, 1, 960, 540],
        ]}
      >
        <CityStreet now={now} />
        <Billionaire x={1560} y={FLOOR_Y} scale={1.6} crossedArms={!reach} rightArm={reach ? 170 : 30} leftArm={reach ? 150 : 30} expression={reach ? "grin" : "smug"} />
        {[
          [170, RED],
          [500, GOLD],
          [830, GREEN],
          [1160, BLUE],
        ].map(([x, c], i) => (
          <Car key={i} x={Number(x)} y={FLOOR_Y + 60} scale={0.75} color={String(c)} />
        ))}
        <Title x={330} y={660} text="HONK!" size={64} color={RED} scale={popAt(now, 332.45)} rotate={-8} />
        <Title x={990} y={640} text="BEEP!" size={64} color={RED} scale={popAt(now, 333.3)} rotate={6} />
        <Limo x={limoX} y={FLOOR_Y + 60} s={0.8} wheel={now * 400} />
        <Tag x={1330} y={770} text="a driver" size={40} scale={popAt(now, 334.6)} />
        <Arrow from={[250, 720]} to={[1230, 520]} bend={-0.35} progress={ramp(now, 334.95, 335.45)} color={GREEN} width={10} />
        <Tag x={700} y={450} text="a different route" size={40} color={GREEN} scale={popAt(now, 335.35)} rotate={-3} />
        <Helicopter x={heliX} y={190} s={0.75} now={now} />
      </Shot>
    </Stage>
  );
};

// G — "They don't get told no because there's a lawyer and assistant and entire staff whose full time job
// is to convert no into yes."
export const G_YesMachine: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const running = now > 342.0;
  const blockY = ramp(now, 337.6, 337.9, 80, 741);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [336.5, 1.15, 1000, 560],
          [338.6, 1.15, 1000, 560],
          [339.4, 1, 960, 540],
        ]}
      >
        <Gradient id="ew2p4-office" top="#eef2ff" bottom="#d4dcff" />
        <Floor color="#aab4dc" stripe="#9aa4d0" />
        <YesMachine x={760} y={FLOOR_Y - 30} s={0.85} now={now} running={running} />
        {!running && now > 337.6 && (
          <g transform={`translate(260 ${blockY}) scale(0.85)`}>
            <rect x={-60} y={-40} width={120} height={80} rx={10} fill={RED} strokeWidth={5} />
            <text x={0} y={16} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={WHITE} stroke="none">
              NO
            </text>
          </g>
        )}
        {[640, 760, 880].map((x, i) => (
          <YesMan key={x} x={x} y={546} scale={0.8 * popAt(now, 340.4 + i * 0.12)} expression="grin" />
        ))}
        <BigNo x={330} y={360} scale={0.55 * popAt(now, 337.7) * ramp(now, 338.6, 338.9, 1, 0)} />
        <YesMan
          x={330}
          y={FLOOR_Y}
          scale={1.5 * popAt(now, 338.95)}
          expression="smug"
          rightArm={20}
          rightItem={<rect x={-32} y={-4} width={64} height={46} rx={6} fill="#6b3f22" />}
        />
        <Tag x={330} y={400} text="lawyer" size={42} scale={popAt(now, 339.1)} />
        <YesMan x={1210} y={FLOOR_Y} scale={1.5 * popAt(now, 339.75)} hair="bun" hairColor="#3b2a20" facing={-1} leftArm={80} leftItem={<Clipboard />} />
        <Tag x={1210} y={400} text="assistant" size={42} scale={popAt(now, 339.9)} />
        <Tag x={760} y={160} text="the entire staff" size={48} scale={popAt(now, 340.5)} />
        <Billionaire
          x={1600}
          y={FLOOR_Y}
          scale={1.7}
          facing={-1}
          expression={now > 342.9 ? "grin" : "smug"}
          leftArm={now > 342.9 ? 150 : now > 337.8 && now < 338.9 ? 70 : 30}
          rightArm={now > 342.9 ? 150 : now > 337.8 && now < 338.9 ? 70 : 30}
        />
        <Title x={1400} y={200} text="YES!" size={120} color={GREEN} scale={popAt(now, 342.9, 9)} rotate={-5} />
      </Shot>
    </Stage>
  );
};

// H — "The friction goes to zero and that sounds like heaven, but friction was doing important work in the background."
export const H_Heaven: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const heaven = ramp(now, 346.6, 347.1);
  const lift = ease(ramp(now, 346.6, 347.2));
  const by = FLOOR_Y - 110 * lift;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [343.7, 1.2, 1000, 520],
          [346.1, 1.2, 1000, 520],
          [346.9, 1, 960, 540],
          [349.9, 1.05, 960, 520],
        ]}
      >
        {heaven < 1 && <GoldRoom now={now} />}
        <g opacity={heaven}>
          <Heaven now={now} />
        </g>
        <g opacity={0.55 * ramp(now, 347.9, 348.4)}>
          <Gears x={1450} y={560} now={now} s={1.1} />
        </g>
        <g opacity={1 - heaven}>
          <Battery x={1350} y={360} level={ramp(now, 344.5, 345.6, 1, 0)} label="FRICTION" s={1.2} />
          <Title x={1350} y={640} text="0" size={220} color={RED} scale={popAt(now, 346.1, 9)} />
        </g>
        <Cloud x={760} y={by + 20} scale={0.9 * heaven} stroke="#e8e0f0" />
        <Billionaire
          x={760}
          y={by}
          scale={1.65}
          expression={heaven > 0.5 ? "blissful" : "smug"}
          leftArm={heaven > 0.5 ? 125 : 30}
          rightArm={heaven > 0.5 ? 125 : 30}
        />
        <Halo x={760} y={by - 410 * 1.65 - 40} s={1.3 * heaven} />
        <Title x={1320} y={250} text="HEAVEN?" size={110} color={GOLD} scale={popAt(now, 347.0)} />
        <Tag x={1450} y={830} text="working in the background" size={42} scale={popAt(now, 348.9)} />
      </Shot>
    </Stage>
  );
};

// I — "The way exercise does work, you only notice once you stop doing it. When you remove it, something starts
// to atrophy, and the thing that atrophies is empathy."
export const I_Atrophy: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const stopped = now >= 352.5;
  const lift = stopped ? 0 : Math.abs(Math.sin((now - 350.3) * 3.5)) * ramp(now, 350.3, 350.5);
  const dim = ramp(now, 353.7, 354.4);
  const shrink = ease(ramp(now, 355.2, 358.0));
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [349.9, 1.1, 860, 560],
          [352.4, 1.1, 860, 560],
          [353.0, 1, 960, 540],
          [353.7, 1, 960, 540],
          [354.9, 1.5, 1360, 580],
          [359.2, 1.6, 1360, 560],
        ]}
      >
        <Gym />
        <Everyman
          x={560}
          y={FLOOR_Y}
          scale={1.7}
          expression={stopped ? "worried" : "happy"}
          leftArm={stopped ? 20 : 40 + lift * 70}
          rightArm={stopped ? 20 : 40 + lift * 70}
          rightItem={stopped ? undefined : <Dumbbell s={0.7} />}
        />
        <g opacity={1 - dim}>
          <Battery x={1000} y={330} level={stopped ? ramp(now, 352.6, 353.3, 0.9, 0.25) : 0.9} label="strength" s={0.8 * popAt(now, 350.3)} />
          <Tag x={560} y={250} text="…once you stop" size={46} color={RED} scale={popAt(now, 352.55)} />
        </g>
        <Wash color="#1c1236" opacity={0.62 * dim} />
        <ellipse cx={1380} cy={FLOOR_Y + 8} rx={280} ry={46} fill={WHITE} stroke="none" opacity={0.28 * dim} />
        <path d={`M 1260 -80 L 1500 -80 L 1680 ${FLOOR_Y} L 1080 ${FLOOR_Y} Z`} fill="#fff4c2" stroke="none" opacity={0.12 * dim} />
        <Billionaire
          x={1380}
          y={FLOOR_Y}
          scale={1.7}
          crossedArms={shrink < 0.5}
          heart={1 - 0.65 * shrink}
          heartDrain={shrink}
          expression={shrink > 0.6 ? "neutral" : "smug"}
        />
      </Shot>
      <Tag x={480} y={330} text="atrophy…" size={56} color={PURPLE} scale={popAt(now, 355.25)} rotate={-3} />
      <Title x={1480} y={330} text="EMPATHY" size={120} color={RED} scale={popAt(now, 357.9, 9)} rotate={-4} />
      <Stamp now={now} at={358.3} x={1480} y={500} text="SHRINKING" size={56} color="#9a9a9a" rotate={6} />
    </Stage>
  );
};
