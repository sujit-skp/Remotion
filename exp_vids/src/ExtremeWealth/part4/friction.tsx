// Section 7 — FRICTION: the thesis (4:36.1 – 5:59.2)
import React from "react";
import { interpolateColors } from "remotion";
import { CityStreet, Classroom, Floor, GoldRoom, Gradient } from "../lib/backgrounds";
import { Gym } from "../lib/props3";
import { Airport, Cone, DeleteButton, DepartureBoard, Dumbbell, FloorSitter, Gates, Gears, Halo, HeartPlus, Heaven, Helicopter, Limo, MusicNotes, Phone, Queue, RoadSign, Suitcase, YesMachine } from "../lib/props4";
import { Arrow, Cam, ChapterTag, Draw, HandText, Stage, Stamp, Title } from "../lib/draw";
import { Billionaire, Everyman, Figure, YesMan } from "../lib/Figure";
import { BigNo, Car, Tag } from "../lib/props";
import { Battery } from "../lib/props2";
import { BLUE, FLOOR_Y, GOLD, GREEN, INK, ORANGE, PURPLE, RED, SceneProps, WHITE, popAt, ramp, shakeAt, useNow } from "../lib/theme";

// Chalk writing that wipes on left → right
const Chalk: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly now: number; readonly at: number; readonly size?: number; readonly id: string; readonly color?: string }> = ({
  x,
  y,
  text,
  now,
  at,
  size = 60,
  id,
  color = "#f4f4ea",
}) => {
  const p = ramp(now, at, at + 0.6);
  if (p <= 0) {
    return null;
  }
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={x - 700} y={y - size} width={1400 * p} height={size * 2} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <HandText x={x} y={y} text={text} size={size} color={color} />
      </g>
    </g>
  );
};

// "Now here's where the story takes a turn. Because money stops making you happier is the cheerful version of the research."
export const P4S01Turn: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Cam dx={shakeAt(now, 277.8, 8)}>
        <Gradient id="p4-sun" top="#fff3b0" bottom="#ffd98a" />
        <Floor color="#c9a56b" />
        <path d={`M -80 ${FLOOR_Y + 60} L 2000 ${FLOOR_Y + 60}`} stroke={WHITE} strokeWidth={14} strokeDasharray="60 40" />
        <RoadSign x={1450} s={1.05 * popAt(now, 277.7)} text="SHARP TURN" />
        <Everyman x={620} y={FLOOR_Y} scale={1.55} talking rightArm={100} />
      </Cam>
      <Title x={960} y={140} text="THE CHEERFUL VERSION 🙂" size={80} color={GOLD} scale={popAt(now, 280.6)} />
    </Stage>
  );
};

// "The dark version is what's happening underneath it at the same time."
export const P4S02Dark: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const pan = ramp(now, 283.3, 284.6, 0, 520);
  return (
    <Stage>
      <g transform={`translate(0 ${-pan})`}>
        <Gradient id="p4-sky2" top="#9fd6ff" bottom="#dff3ff" />
        <rect x={-80} y={FLOOR_Y} width={2080} height={900} fill="#2a1d3a" stroke="none" />
        <path d={`M -80 ${FLOOR_Y} L 2000 ${FLOOR_Y}`} strokeWidth={8} />
        <Everyman x={960} y={FLOOR_Y} scale={1.5} expression={pan > 300 ? "worried" : "happy"} />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M ${400 + i * 280} ${FLOOR_Y} Q ${440 + i * 280} ${FLOOR_Y + 200} ${380 + i * 280} ${FLOOR_Y + 420}`} stroke="#5a3d6e" strokeWidth={14} />
        ))}
        <g transform={`translate(960 ${FLOOR_Y + 330})`}>
          <path d="M 0 60 C -150 -40 -90 -170 0 -100 C 90 -170 150 -40 0 60 Z" fill={interpolateColors(ramp(now, 284.2, 285.8), [0, 1], [RED, "#6b6b6b"])} strokeWidth={8} />
        </g>
        <HandText x={960} y={FLOOR_Y + 500} text="underneath…" size={50} color="#d9c9ff" />
      </g>
      <Title x={960} y={120} text="THE DARK VERSION" size={100} color={PURPLE} scale={popAt(now, 282.5)} />
    </Stage>
  );
};

// "While your happiness is flatlining, something else is quietly declining,
//  and it's the part of you that other people actually benefit from."
export const P4S03Declining: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const w = 1100;
  const h = 520;
  const ox = 400;
  const oy = 880;
  return (
    <Stage>
      <Gradient id="p4-chart" top="#f2ecff" bottom="#dcd0ff" />
      <rect x={ox - 70} y={oy - h - 60} width={w + 140} height={h + 150} rx={24} fill={WHITE} strokeWidth={6} />
      <path d={`M ${ox} ${oy} L ${ox + w} ${oy} M ${ox} ${oy} L ${ox} ${oy - h}`} strokeWidth={7} />
      <HandText x={ox + w / 2} y={oy + 50} text="more and more money →" size={40} />
      <Draw d={`M ${ox} ${oy - h * 0.72} L ${ox + w} ${oy - h * 0.74}`} progress={ramp(now, 286.4, 287.6)} stroke={GREEN} strokeWidth={14} />
      <HandText x={ox + w - 40} y={oy - h * 0.74 - 50} text="happiness (flat)" size={40} color={GREEN} anchor="end" opacity={ramp(now, 287.0, 287.3)} />
      <Draw d={`M ${ox} ${oy - h * 0.9} C ${ox + w * 0.4} ${oy - h * 0.85} ${ox + w * 0.6} ${oy - h * 0.4} ${ox + w} ${oy - h * 0.1}`} progress={ramp(now, 288.0, 290.0)} stroke={RED} strokeWidth={14} />
      <HandText x={ox + w - 40} y={oy - h * 0.1 - 50} text="??? (declining)" size={40} color={RED} anchor="end" opacity={ramp(now, 289.6, 289.9)} />
      <Tag x={1660} y={240} text="what others benefit from" size={36} scale={popAt(now, 290.8)} />
      {[1600, 1700, 1800].map((x, i) => (
        <Figure key={x} x={x} y={640} scale={0.55 * popAt(now, 291.2 + i * 0.1)} shirt={[BLUE, GREEN, ORANGE][i]} expression="happy" />
      ))}
    </Stage>
  );
};

// "This is where we need to talk about friction."
export const P4S04Friction: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const drag = ramp(now, 293.0, 294.8, 0, 260);
  return (
    <Stage>
      <Gradient id="p4-fr" top="#ffe0b8" bottom="#ffb87a" />
      <rect x={-80} y={FLOOR_Y} width={2080} height={200} fill="#b5774a" stroke="none" />
      {new Array(40).fill(true).map((_, i) => (
        <circle key={i} cx={(i * 53) % 1920} cy={FLOOR_Y + 20 + (i % 5) * 20} r={5} fill="#8a5a34" stroke="none" />
      ))}
      <path d={`M -80 ${FLOOR_Y} L 2000 ${FLOOR_Y}`} strokeWidth={6} />
      <rect x={900 + drag} y={FLOOR_Y - 200} width={260} height={200} rx={10} fill="#c68a52" />
      {now > 293.2 &&
        [0, 1, 2, 3].map((i) => (
          <path key={i} d={`M ${900 + drag} ${FLOOR_Y - 6} l ${-40 - i * 15} ${-30 - i * 22}`} stroke={GOLD} strokeWidth={6} opacity={Math.sin(now * 40 + i) > 0 ? 1 : 0.2} />
        ))}
      <Everyman x={1330 + drag} y={FLOOR_Y} scale={1.5} facing={-1} expression="worried" leftArm={70} />
      <Title x={960} y={230} text="LET'S TALK FRICTION" size={120} color={ORANGE} scale={popAt(now, 294.2, 9)} />
      <ChapterTag now={now} at={292.6} label="FRICTION" color={ORANGE} hold={2.1} />
    </Stage>
  );
};

// "Normal life for a normal person is full of it."
export const P4S05Full: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <CityStreet now={now} />
      <Everyman x={380} y={FLOOR_Y} scale={1.5} walkPhase={now * 9} />
      {[760, 1060, 1360, 1660].map((x, i) => (
        <Cone key={x} x={x} s={popAt(now, 295.3 + i * 0.25)} />
      ))}
      <Title x={1200} y={330} text="FULL OF IT" size={100} color={RED} scale={popAt(now, 296.3)} rotate={-4} />
    </Stage>
  );
};

// "You wait in line, you get stuck in traffic, you get put on hold,"
export const P4S06Everyday: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const panel = (i: number, at: number, color: string, children: React.ReactNode, label: string) => {
    const s = popAt(now, at);
    if (s < 0.01) {
      return null;
    }
    const x = 40 + i * 627;
    return (
      <g transform={`translate(${x + 293} 540) scale(${s}) translate(${-x - 293} -540)`}>
        <rect x={x} y={140} width={587} height={800} rx={24} fill={color} strokeWidth={7} />
        <defs>
          <clipPath id={`p4p${i}`}>
            <rect x={x} y={140} width={587} height={800} rx={24} />
          </clipPath>
        </defs>
        <g clipPath={`url(#p4p${i})`}>{children}</g>
        <HandText x={x + 293} y={200} text={label} size={52} />
      </g>
    );
  };
  return (
    <Stage>
      <Gradient id="p4-ev" top="#fff4e0" bottom="#ffe3bd" />
      {panel(
        0,
        297.0,
        "#d7f5e8",
        <g transform="translate(40 40) scale(0.8)">
          <Queue x={60} count={4} gap={125} s={0.75} />
          <Everyman x={610} y={FLOOR_Y} scale={0.75} expression="worried" />
        </g>,
        "wait in line",
      )}
      {panel(
        1,
        298.8,
        "#d6e8ff",
        <g>
          <Car x={800} y={820} scale={0.55} color={GOLD} />
          <Car x={1000} y={900} scale={0.55} color="#e8372c" />
          <Car x={1180} y={820} scale={0.55} color={GREEN} />
          <Title x={960} y={420} text="HONK!" size={70} color={RED} rotate={-8} scale={popAt(now, 299.4)} />
        </g>,
        "stuck in traffic",
      )}
      {panel(
        2,
        300.7,
        "#ffe0f0",
        <g>
          <Everyman x={1590} y={900} scale={1.05} expression="worried" rightArm={165} rightItem={<g transform="translate(-10 40)"><Phone s={1.1} /></g>} />
          <MusicNotes x={1720} y={420} now={now} />
          <HandText x={1590} y={380} text="♪ please hold ♪" size={40} color={PURPLE} />
        </g>,
        "put on hold",
      )}
    </Stage>
  );
};

// "you get told no, your flight gets cancelled, and you sit on the floor of an airport with everyone else."
export const P4S07Airport: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const noShow = popAt(now, 302.3) * ramp(now, 303.2, 303.5, 1, 0);
  return (
    <Stage>
      <Airport now={now} />
      <DepartureBoard x={960} y={300} now={now} cancelled={now > 303.6} s={popAt(now, 302.9)} />
      <FloorSitter x={420} shirt="#e8372c" s={popAt(now, 304.6)} />
      <Suitcase x={560} s={popAt(now, 304.7)} color={GOLD} />
      <FloorSitter x={900} shirt={BLUE} s={popAt(now, 304.8)} />
      <Suitcase x={1040} s={popAt(now, 304.9)} color={PURPLE} />
      <FloorSitter x={1380} shirt={GREEN} s={popAt(now, 305.0)} />
      <Suitcase x={1520} s={popAt(now, 305.1)} color="#e8372c" />
      <Tag x={960} y={560} text="with everyone else" size={46} scale={popAt(now, 306.6)} />
      <BigNo x={960} y={520} scale={noShow * 0.8} />
    </Stage>
  );
};

// "And all of that friction is doing something to you that you never notice because it's unpleasant."
export const P4S08Notice: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <CityStreet now={now} />
      <Queue x={300} count={4} gap={170} s={1.05} />
      <Everyman x={1080} y={FLOOR_Y} scale={1.3} expression="angry" heart={ramp(now, 308.6, 309.2)} />
      {[0, 1, 2, 3].map((i) => {
        const t = ((now - 309.2) * 0.8 + i / 4) % 1;
        return now > 309.2 ? <circle key={i} cx={1300 - t * 250} cy={420 + t * 150} r={10 * (1 - t)} fill={GOLD} stroke="none" /> : null;
      })}
      <Tag x={1450} y={300} text="you never notice…" size={48} scale={popAt(now, 311.0)} />
      <Tag x={1450} y={400} text="…because it's unpleasant 😤" size={44} color={RED} scale={popAt(now, 312.2)} />
    </Stage>
  );
};

// "It's teaching you that other people exist. That your time isn't worth more than theirs.
//  That the world does not automatically rearrange itself around you."
export const P4S09Lessons: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Classroom>
        <Chalk id="p4c1" x={960} y={200} text="LESSONS FROM FRICTION" now={now} at={313.1} size={74} />
        <Chalk id="p4c2" x={960} y={330} text="1. other people exist" now={now} at={313.6} size={60} />
        <Chalk id="p4c3" x={960} y={450} text="2. your time = their time" now={now} at={315.8} size={60} />
        <Chalk id="p4c4" x={960} y={570} text="3. the world won't rearrange for you" now={now} at={318.5} size={56} />
      </Classroom>
      <Everyman x={220} y={FLOOR_Y} scale={1.45} talking rightArm={120} />
    </Stage>
  );
};

// "Every time you wait, you get a tiny, mostly painless lesson in being a person among people."
export const P4S10AmongPeople: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <CityStreet now={now} />
      <Queue x={260} count={3} gap={170} s={1.05} />
      <Everyman x={800} y={FLOOR_Y} scale={1.05} expression="happy" />
      <Queue x={970} count={3} gap={170} s={1.05} />
      {[0, 1, 2].map((i) => (
        <HeartPlus key={i} x={800} y={560} t={ramp(now, 322.2 + i * 1.0, 323.4 + i * 1.0)} />
      ))}
      <Title x={960} y={170} text="A PERSON AMONG PEOPLE" size={90} color={WHITE} scale={popAt(now, 325.1)} />
    </Stage>
  );
};

// "Extreme wealth deletes all of it."
export const P4S11Deletes: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const press = ramp(now, 327.4, 327.55) * ramp(now, 327.8, 328.0, 1, 0);
  const icons = ["queue", "traffic", "on hold", "“no”"];
  return (
    <Stage>
      <GoldRoom now={now} />
      <Billionaire x={560} y={FLOOR_Y} scale={1.5} rightArm={now > 327.3 ? 100 : 40} expression="grin" />
      <DeleteButton x={900} s={0.8} pressed={press} />
      {icons.map((label, i) => {
        const gone = ramp(now, 327.6 + i * 0.15, 327.85 + i * 0.15);
        return (
          <g key={label} opacity={1 - gone} transform={`translate(${1320 + (i % 2) * 300} ${340 + Math.floor(i / 2) * 200}) scale(${1 + gone * 0.5})`}>
            <Tag x={0} y={0} text={label} size={50} scale={popAt(now, 326.7 + i * 0.1)} />
          </g>
        );
      })}
      <Title x={960} y={130} text="DELETED" size={110} color={RED} scale={popAt(now, 328.1)} />
    </Stage>
  );
};

// "A billionaire does not wait in line because they don't go where lines are."
export const P4S12NoLines: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walk = ramp(now, 330.3, 332.2, -200, 1350);
  return (
    <Stage>
      <CityStreet now={now} />
      <Queue x={140} count={5} gap={150} s={0.95} />
      <rect x={1420} y={430} width={320} height={FLOOR_Y - 430} rx={12} fill="#3a1030" />
      <rect x={1440} y={330} width={280} height={90} rx={14} fill={INK} />
      <HandText x={1580} y={378} text="VIP" size={60} color={GOLD} />
      <rect x={-80} y={FLOOR_Y + 10} width={1600} height={60} fill="#c62839" stroke="none" transform="translate(0 20)" />
      <Billionaire x={walk} y={FLOOR_Y + 30} scale={1.35} walkPhase={now * 8} expression="smug" />
      <Tag x={1580} y={250} text="no lines here" size={46} scale={popAt(now, 331.7)} />
    </Stage>
  );
};

// "They don't sit in traffic because there's a driver, a different route, a helicopter."
export const P4S13Traffic: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const heli = ramp(now, 335.8, 336.6, -500, 2400);
  return (
    <Stage>
      <CityStreet now={now} />
      {[150, 430, 710, 990].map((x, i) => (
        <Car key={x} x={x} y={FLOOR_Y + 40} scale={0.55} color={[GOLD, RED, GREEN, BLUE][i]} />
      ))}
      <Limo x={1500} y={FLOOR_Y + 40} s={0.8 * popAt(now, 334.6)} />
      <Tag x={1500} y={740} text="a driver" size={42} scale={popAt(now, 334.8)} />
      <Arrow from={[1250, 600]} to={[1800, 520]} bend={-0.4} progress={ramp(now, 335.1, 335.6)} color={GREEN} />
      <Tag x={1520} y={440} text="a different route" size={42} scale={popAt(now, 335.4)} />
      <Helicopter x={heli} y={230} s={0.8} now={now} />
    </Stage>
  );
};

// "They don't get told no because there's a lawyer and assistant and entire staff whose full-time job is to convert no into yes."
export const P4S14Machine: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="p4-mach" top="#eef2ff" bottom="#d4dcff" />
      <Floor color="#aab4dc" />
      <YesMachine x={960} y={FLOOR_Y - 60} s={1} now={now} running={now > 341.9} />
      <YesMan x={380} y={FLOOR_Y} scale={1.2 * popAt(now, 338.7)} rightArm={40} expression="smug" />
      <Tag x={380} y={500} text="lawyer" size={42} scale={popAt(now, 338.9)} />
      <YesMan x={1540} y={FLOOR_Y} scale={1.2 * popAt(now, 339.2)} facing={-1} expression="grin" />
      <Tag x={1540} y={500} text="assistant" size={42} scale={popAt(now, 339.4)} />
      <Tag x={960} y={120} text="the entire staff" size={48} scale={popAt(now, 340.2)} />
      <HandText x={960} y={210} text="full-time job: convert NO into YES" size={46} color={PURPLE} opacity={ramp(now, 341.0, 341.3)} />
    </Stage>
  );
};

// "The friction goes to zero and that sounds like heaven,"
export const P4S15Heaven: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const heaven = ramp(now, 346.3, 346.8);
  return (
    <Stage>
      {heaven < 1 && (
        <>
          <Gradient id="p4-zero" top="#fff3c4" bottom="#ffd66b" />
          <Floor color="#e0a94a" />
        </>
      )}
      <g opacity={heaven}>
        <Heaven now={now} />
        <Gates x={1350} y={820} s={0.9} />
      </g>
      <Battery x={960} y={260} level={ramp(now, 344.0, 345.6, 1, 0)} label="FRICTION" s={1.1 * (1 - heaven)} />
      <Title x={960} y={470} text="0" size={200} color={RED} scale={popAt(now, 345.5, 9) * (1 - heaven)} />
      <Billionaire x={720} y={heaven > 0 ? 820 : FLOOR_Y} scale={1.4} expression="grin" leftArm={120} rightArm={120} />
      <Halo x={720} y={820 - 470 * 1.4} s={1.3 * heaven} />
      <Title x={960} y={120} text="HEAVEN?" size={110} color={GOLD} scale={popAt(now, 346.9)} />
    </Stage>
  );
};

// "but friction was doing important work in the background. The way exercise does work, you only notice once you stop doing it."
export const P4S16Exercise: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const stopped = now > 353.0;
  const lift = stopped ? 0 : Math.abs(Math.sin((now - 350.3) * 3.5)) * ramp(now, 350.3, 350.5);
  return (
    <Stage>
      <Gym />
      <Gears x={1560} y={330} now={now} s={0.9 * popAt(now, 348.3)} speed={stopped ? 0 : 1} />
      <Tag x={1560} y={560} text="friction: working in the background" size={38} scale={popAt(now, 348.9)} />
      <Everyman
        x={700}
        y={FLOOR_Y}
        scale={1.6}
        expression={stopped ? "worried" : "happy"}
        leftArm={stopped ? 20 : 100 + lift * 60}
        rightArm={stopped ? 20 : 100 + lift * 60}
        rightItem={stopped ? undefined : <Dumbbell s={0.7} />}
      />
      <Battery x={1150} y={760} level={stopped ? ramp(now, 353.1, 353.8, 0.9, 0.25) : 0.9} label="strength" s={0.8} />
      <Tag x={700} y={200} text="you only notice once you stop" size={46} color={RED} scale={popAt(now, 353.1)} />
    </Stage>
  );
};

// "When you remove it, something starts to atrophy, and the thing that atrophies is empathy."
export const P4S17Atrophy: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const shrink = ramp(now, 355.8, 358.2);
  return (
    <Stage>
      <Gradient id="p4-dark" top="#3b2a6b" bottom="#1c1236" />
      <Floor color="#2a1f4a" />
      <Cam zoom={ramp(now, 353.9, 359.2, 1, 1.35)} fx={960} fy={560}>
        <Billionaire x={960} y={FLOOR_Y} scale={1.7} heart={1 - shrink * 0.7} heartDrain={shrink} expression={shrink > 0.5 ? "neutral" : "smug"} />
      </Cam>
      <Tag x={560} y={330} text="atrophy…" size={50} color={PURPLE} scale={popAt(now, 356.0)} />
      <Title x={1420} y={330} text="EMPATHY" size={120} color={RED} scale={popAt(now, 357.9, 9)} rotate={-4} />
      <Stamp now={now} at={358.4} x={1420} y={500} text="SHRINKING" size={56} color="#9a9a9a" rotate={6} />
    </Stage>
  );
};
