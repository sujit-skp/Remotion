// PART 4 (v2), sequences A–D (4:36.1 – 5:20.9): 7. FRICTION — the turn, the dark version, friction everywhere,
// and what friction teaches. One continuous set per sequence; the camera travels inside it.
import React from "react";
import { interpolateColors } from "remotion";
import { Classroom, Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Arrow, ChapterTag, Cloud, Draw, HandText, Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Bouncer, Everyman, Figure } from "../../ExtremeWealth/lib/Figure";
import { BigNo, Car, Door, Tag } from "../../ExtremeWealth/lib/props";
import { WallClock } from "../../ExtremeWealth/lib/props2";
import { Airport, Cone, DepartureBoard, FloorSitter, MusicNotes, Phone, Queue, RoadSign, Suitcase } from "../../ExtremeWealth/lib/props4";
import { Chair } from "../../ExtremeWealth/lib/props5";
import { FLOOR_Y, GOLD, GREEN, ORANGE, PURPLE, RED, SceneProps, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { Zzz } from "../lib/p3-props";
import { CapSitter, Chalk, ChalkGlobe, ChalkPeople, Convertible, FlyingHeart, GradRect, Gutter, Panel, TicketBooth } from "../lib/p4-props";

const HEART = "M 0 60 C -150 -40 -90 -170 0 -100 C 90 -170 150 -40 0 60 Z";

// A — "Now here's where the story takes a turn. Because money stops making you happier is the cheerful version
// of the research. The dark version is what's happening underneath it at the same time."
// A tall set: sunny road on top, dark soil underneath; the camera pans down on "the dark version".
export const A_Turn: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walk = ease(ramp(now, 276.2, 277.5));
  const ex = -220 + (640 + 220) * walk;
  const walking = now > 276.2 && now < 277.5;
  const surprised = now >= 278.0 && now < 278.8;
  const cheerful = now >= 280.7;
  const down = now >= 282.6;
  const grey = ramp(now, 284.3, 285.4);
  const beat = 1 + Math.max(0, Math.sin(now * 7)) * 0.07 * (1 - grey);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [276.1, 1.15, 760, 560],
          [277.6, 1.15, 760, 560],
          [278.3, 1, 960, 540],
          [282.6, 1, 960, 540],
          [283.9, 1, 960, 1500],
          [285.5, 1.1, 960, 1540],
        ]}
      >
        <GradRect id="ew2p4-sky" x={-80} y={-80} w={2080} h={1040} top="#8fd3ff" bottom="#fff1b0" />
        <Cloud x={420} y={200} scale={0.5} stroke="none" />
        <Cloud x={1120} y={130} scale={0.4} stroke="none" />
        <g transform={`translate(1700 200) scale(${popAt(now, 280.75)})`}>
          <circle r={95} fill="#ffe066" strokeWidth={7} />
          <circle cx={-30} cy={-15} r={9} fill="#1b1b1b" stroke="none" />
          <circle cx={30} cy={-15} r={9} fill="#1b1b1b" stroke="none" />
          <path d="M -40 20 Q 0 60 40 20" strokeWidth={7} />
        </g>
        <GradRect id="ew2p4-soil" x={-80} y={1030} w={2080} h={1250} top="#5a3d7a" bottom="#1c1236" />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const sx = 260 + i * 280;
          return <path key={i} d={`M ${sx} 1030 Q ${sx + 60} 1250 ${(sx + 960) / 2} 1330 T 960 1440`} stroke="#8a6aa8" strokeWidth={12} opacity={0.8} />;
        })}
        <rect x={-80} y={FLOOR_Y} width={2080} height={80} fill="#c9a56b" stroke="none" />
        <path d={`M -80 ${FLOOR_Y} L 2000 ${FLOOR_Y} M -80 1030 L 2000 1030`} strokeWidth={6} />
        <path d={`M -80 990 L 2000 990`} stroke={WHITE} strokeWidth={10} strokeDasharray="60 40" />
        <g transform={`translate(960 1520) scale(${1.4 * beat})`}>
          <circle r={200} fill={interpolateColors(grey, [0, 1], ["#ff7a7a", "#555"])} stroke="none" opacity={0.18} />
          <path d={HEART} fill={interpolateColors(grey, [0, 1], [RED, "#6b6b6b"])} strokeWidth={6} />
        </g>
        <HandText x={960} y={1800} text="underneath…" size={60} color="#d9c9ff" opacity={ramp(now, 283.9, 284.3)} />
        <RoadSign x={1450} s={1.05 * popAt(now, 278.0)} text="SHARP TURN" />
        <Everyman
          x={ex}
          y={FLOOR_Y}
          scale={1.7}
          walkPhase={walking ? now * 9 : undefined}
          expression={surprised ? "shock" : down ? "worried" : cheerful ? "happy" : "neutral"}
          talking={now > 278.9 && now < 282.0 && !surprised}
          leftArm={surprised ? 150 : 30}
          rightArm={surprised ? 150 : cheerful && !down ? 145 : now > 278.9 ? 95 : 30}
        />
      </Shot>
      <Title x={820} y={140} text="THE CHEERFUL VERSION" size={80} color={GOLD} scale={popAt(now, 280.75)} opacity={ramp(now, 282.3, 282.6, 1, 0)} />
      <Title x={960} y={960} text="THE DARK VERSION" size={96} color={PURPLE} scale={popAt(now, 282.7)} />
    </Stage>
  );
};

// B — "While your happiness is flatlining, something else is quietly declining, and it's the part of you
// that other people actually benefit from."
export const B_Declining: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const ox = 240;
  const oy = 800;
  const w = 820;
  const h = 460;
  const heart = ramp(now, 290.9, 291.3);
  const friends = now >= 291.6;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [285.5, 1.25, 700, 560],
          [290.2, 1.25, 700, 560],
          [291.0, 1, 960, 540],
        ]}
      >
        <Gradient id="ew2p4-lilac" top="#f2ecff" bottom="#dcd0ff" />
        <Floor color="#c7b8f0" stripe="#b6a5e8" />
        <rect x={ox - 70} y={oy - h - 60} width={w + 140} height={h + 150} rx={24} fill={WHITE} strokeWidth={6} />
        <path d={`M ${ox} ${oy} L ${ox + w} ${oy} M ${ox} ${oy} L ${ox} ${oy - h}`} strokeWidth={7} />
        <HandText x={ox + w / 2} y={oy + 48} text="more and more money →" size={40} />
        <Draw d={`M ${ox} ${oy - h * 0.72} L ${ox + w} ${oy - h * 0.74}`} progress={ramp(now, 286.4, 287.3)} stroke={GREEN} strokeWidth={14} />
        <HandText x={ox + w - 20} y={oy - h * 0.74 - 45} text="happiness (flat)" size={42} color={GREEN} anchor="end" opacity={ramp(now, 287.0, 287.3)} />
        <Draw
          d={`M ${ox} ${oy - h * 0.9} C ${ox + w * 0.4} ${oy - h * 0.85} ${ox + w * 0.6} ${oy - h * 0.4} ${ox + w} ${oy - h * 0.1}`}
          progress={ramp(now, 288.0, 289.6)}
          stroke={RED}
          strokeWidth={14}
        />
        <HandText x={ox + w - 30} y={oy - h * 0.1 - 50} text="???" size={48} color={RED} anchor="end" opacity={ramp(now, 289.3, 289.6)} />
        <Arrow from={[ox + w + 20, oy - h * 0.12]} to={[1250, 700]} bend={-0.25} progress={ramp(now, 290.9, 291.4)} color={RED} />
        <Everyman
          x={1320}
          y={FLOOR_Y}
          scale={1.65}
          facing={friends ? 1 : -1}
          heart={heart}
          expression={now > 288.3 && now < 290.9 ? "worried" : friends ? "happy" : "neutral"}
        />
        <Figure x={1620} y={FLOOR_Y} scale={1.3 * popAt(now, 291.6)} shirt={GREEN} hair="long" hairColor="#3b2a20" facing={-1} expression="happy" />
        <Figure x={1800} y={FLOOR_Y} scale={1.3 * popAt(now, 291.8)} shirt={ORANGE} hair="short" facing={-1} expression="happy" />
        <FlyingHeart x1={1284} y1={700} x2={1595} y2={760} t={ramp(now, 292.0, 292.9)} arc={40} />
        <FlyingHeart x1={1284} y1={700} x2={1775} y2={760} t={ramp(now, 292.3, 293.3)} arc={40} />
        <Tag x={1560} y={230} text="what others benefit from" size={40} scale={popAt(now, 292.5)} rotate={-2} />
      </Shot>
    </Stage>
  );
};

// C — "This is where we need to talk about friction. Normal life for a normal person is full of it. You wait in line,
// you get stuck in traffic, you get put on hold, you get told no, your flight gets cancelled, and you sit on the
// floor of an airport with everyone else."
// One wide comic-strip set; the camera whips from panel to panel.
const PX = [1920, 3520, 5120, 6720, 8320];
export const C_Friction: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const push = ease(ramp(now, 293.8, 295.4));
  const pushing = now > 293.8 && now < 295.4;
  const crateX = 860 + 260 * push;
  const spark = pushing && Math.sin(now * 40) > 0;
  const noShown = now >= 302.1;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [293.4, 1, 960, 540],
          [297.7, 1, 960, 540],
          [298.2, 1.2, 2720, 540],
          [298.95, 1.2, 2720, 540],
          [299.4, 1.2, 4320, 540],
          [300.25, 1.2, 4320, 540],
          [300.7, 1.2, 5920, 540],
          [301.6, 1.2, 5920, 540],
          [302.0, 1.2, 7520, 540],
          [302.6, 1.2, 7520, 540],
          [303.2, 1, 9280, 540],
          [305.2, 1, 9280, 540],
          [308.0, 1.1, 9280, 580],
        ]}
      >
        {/* P0 — friction: pushing a heavy crate */}
        <Panel id="ew2p4-p0" x={-80} w={2000} top="#ffe0b8" bottom="#ffb87a" floor="#b5774a">
          {new Array(36).fill(true).map((_, i) => (
            <circle key={i} cx={(i * 57) % 1920} cy={FLOOR_Y + 22 + (i % 5) * 22} r={5} fill="#8a5a34" stroke="none" />
          ))}
          <rect x={crateX - 130} y={FLOOR_Y - 200} width={260} height={200} rx={10} fill="#c68a52" />
          <path d={`M ${crateX - 130} ${FLOOR_Y - 100} L ${crateX + 130} ${FLOOR_Y - 100} M ${crateX - 130} ${FLOOR_Y - 200} L ${crateX + 130} ${FLOOR_Y}`} strokeWidth={5} />
          {spark &&
            [0, 1, 2, 3].map((i) => <path key={i} d={`M ${crateX + 120} ${FLOOR_Y - 4} l ${40 + i * 16} ${-26 - i * 20}`} stroke={GOLD} strokeWidth={6} />)}
          <Everyman
            x={crateX - 346}
            y={FLOOR_Y}
            scale={1.6}
            walkPhase={pushing ? now * 5 : undefined}
            expression={now > 296.6 ? "shock" : "worried"}
            leftArm={now > 296.6 ? 30 : pushing ? -75 : 30}
            rightArm={now > 296.6 ? 30 : pushing ? 80 : 30}
          />
          {[1300, 1460, 1620, 1780].map((x, i) => (
            <Cone key={x} x={x} s={1.1 * popAt(now, 296.6 + i * 0.25)} />
          ))}
          <Title x={1540} y={600} text="FULL OF IT!" size={70} color={RED} scale={popAt(now, 297.45)} rotate={-4} />
        </Panel>

        {/* P1 — wait in line */}
        <Panel id="ew2p4-p1" x={1920} w={1600} top="#d7f5e8" bottom="#b5e8d2" floor="#9fcfb8" stripe="#8cc0a8">
          <TicketBooth x={3330} />
          <Queue x={2560} count={4} gap={170} s={1.2} />
          <Everyman x={2320} y={FLOOR_Y} scale={1.55} expression={now > 298.5 ? "angry" : "worried"} crossedArms={now > 298.5} />
          <Tag x={2720} y={220} text="wait in line" size={48} scale={popAt(now, 298.2)} rotate={-2} />
        </Panel>

        {/* P2 — stuck in traffic */}
        <Panel id="ew2p4-p2" x={3520} w={1600} top="#d6e8ff" bottom="#b7d3f5" floor="#6b6f7a">
          <path d={`M 3520 ${FLOOR_Y + 70} L 5120 ${FLOOR_Y + 70}`} stroke={WHITE} strokeWidth={10} strokeDasharray="60 40" />
          <Car x={3790} scale={0.95} color={GOLD} />
          <Car x={4860} scale={0.95} color={GREEN} flip />
          <Everyman x={4290} y={FLOOR_Y - 30} scale={1.35} expression="angry" rightArm={60} />
          <ellipse cx={4440} cy={770} rx={12} ry={42} strokeWidth={8} />
          <Convertible x={4320} />
          <Title x={3790} y={560} text="HONK!" size={70} color={RED} scale={popAt(now, 299.55)} rotate={-8} />
          <Title x={4860} y={560} text="BEEP!" size={70} color={RED} scale={popAt(now, 299.8)} rotate={8} />
          <Tag x={4320} y={220} text="stuck in traffic" size={48} scale={popAt(now, 299.25)} rotate={2} />
        </Panel>

        {/* P3 — put on hold */}
        <Panel id="ew2p4-p3" x={5120} w={1600} top="#ffe0f0" bottom="#ffc4e0" floor="#e7a3c4" stripe="#d994b5">
          <WallClock x={5450} y={380} r={85} hour={3} minute={(now - 300) * 240} />
          <Everyman
            x={5920}
            y={FLOOR_Y}
            scale={1.7}
            expression={now > 301.0 ? "neutral" : "worried"}
            rightArm={165}
            rightItem={
              <g transform="translate(-10 40)">
                <Phone s={1.1} />
              </g>
            }
          />
          <MusicNotes x={6110} y={440} now={now} />
          <HandText x={5920} y={250} text="♪ please hold ♪" size={56} color={PURPLE} scale={popAt(now, 300.6)} />
        </Panel>

        {/* P4 — told no */}
        <Panel id="ew2p4-p4" x={6720} w={1600} top="#ffd9d0" bottom="#ffb3a6" floor="#c9776a" stripe="#b86a5e">
          <Door x={7880} scale={1.1} sign="CLUB" />
          <Bouncer x={7630} y={FLOOR_Y} scale={1.8} expression={noShown ? "angry" : "neutral"} />
          <Everyman x={7130} y={FLOOR_Y} scale={1.6} expression={noShown ? "sad" : "happy"} rightArm={noShown ? 30 : 70} />
          <BigNo x={7420} y={280} scale={0.6 * popAt(now, 302.1)} />
        </Panel>

        {/* P5 — the airport */}
        <Panel id="ew2p4-p5" x={8320} w={2000} top="#dfe9f5" bottom="#c3d3e6" floor="#b8a58f">
          <g transform="translate(8320 0)">
            <Airport now={now} />
          </g>
          <DepartureBoard x={9280} y={300} now={now} cancelled={now > 303.3} s={popAt(now, 302.9)} />
          <FloorSitter x={8680} shirt={RED} s={1.5 * popAt(now, 304.4)} />
          <Suitcase x={8880} s={1.2 * popAt(now, 304.5)} color={GOLD} />
          <CapSitter x={9280} s={1.55 * popAt(now, 304.6)} />
          <Suitcase x={9490} s={1.2 * popAt(now, 304.7)} color={PURPLE} />
          <FloorSitter x={9860} shirt={GREEN} s={1.5 * popAt(now, 304.8)} />
          <Suitcase x={10060} s={1.2 * popAt(now, 304.9)} color={RED} />
          <Tag x={9280} y={495} text="with everyone else" size={46} scale={popAt(now, 306.4)} />
        </Panel>
        {PX.map((x) => (
          <Gutter key={x} x={x} />
        ))}
      </Shot>
      <ChapterTag now={now} at={293.85} label="FRICTION" color={ORANGE} hold={2.1} />
      <Title x={960} y={280} text="LET'S TALK FRICTION" size={110} color={ORANGE} scale={popAt(now, 295.6, 9)} opacity={ramp(now, 296.7, 297.0, 1, 0)} />
    </Stage>
  );
};

// D — "And all of that friction is doing something to you that you never notice because it's unpleasant.
// It's teaching you that other people exist. That your time isn't worth more than theirs.
// That the world does not automatically rearrange itself around you."
export const D_Lessons: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walk = ease(ramp(now, 308.4, 309.4));
  const tx = 2150 + (1700 - 2150) * walk;
  const walking = now > 308.4 && now < 309.4;
  const wipe = ramp(now, 312.6, 312.95, 1, 0);
  const asleep = now >= 310.9 && now < 311.6;
  const grumpy = now >= 311.6 && now < 313.1;
  const pointing = (now >= 309.4 && now < 310.8) || (now >= 313.5 && now < 314.8) || (now >= 315.6 && now < 316.9) || (now >= 317.9 && now < 319.6);
  const studentFace = asleep ? "asleep" : grumpy ? "angry" : now >= 314.0 ? "happy" : "neutral";
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [308.0, 1.3, 658, 600],
          [308.5, 1.3, 658, 600],
          [309.5, 1, 960, 540],
          [312.9, 1, 960, 540],
          [313.8, 1.04, 960, 520],
          [320.9, 1.04, 960, 520],
        ]}
      >
        <Classroom>
          <g opacity={wipe}>
            <Chalk id="ew2p4-c0" x={960} y={300} text="friction  →  you" now={now} at={309.2} size={96} />
            <Chalk id="ew2p4-c0b" x={960} y={460} text="?" now={now} at={310.1} size={130} />
          </g>
          <Chalk id="ew2p4-c1" x={960} y={200} text="LESSONS FROM FRICTION" now={now} at={313.1} size={80} />
          <Chalk id="ew2p4-c2" x={900} y={330} text="1. other people exist" now={now} at={313.5} size={68} />
          <ChalkPeople x={1420} y={350} opacity={ramp(now, 314.2, 314.6)} />
          <Chalk id="ew2p4-c3" x={900} y={450} text="2. your time = their time" now={now} at={315.6} size={68} />
          <Chalk id="ew2p4-c4" x={900} y={570} text="3. the world won't rearrange for you" now={now} at={317.9} size={60} />
          <ChalkGlobe x={1470} y={565} r={48} opacity={ramp(now, 319.4, 319.8)} spin={now * 2} />
        </Classroom>
        <Chair x={230} s={0.9} flip />
        <Everyman x={230} y={856} scale={1.5} sitting expression={studentFace} crossedArms={grumpy} />
        <Zzz x={330} y={430} now={now} opacity={asleep ? 1 : 0} color={WHITE} />
        <Figure
          x={tx}
          y={FLOOR_Y}
          scale={1.7}
          shirt="#b5774a"
          outfit="suit"
          tie={ORANGE}
          glasses
          hair="short"
          hairColor="#8a8a8a"
          facing={-1}
          walkPhase={walking ? now * 9 : undefined}
          talking={(now > 309.5 && now < 312.5) || (now > 313.1 && now < 320.5 && Math.sin(now * 2) > -0.3)}
          expression="smug"
          leftArm={pointing ? 115 : 30}
        />
        <Tag x={tx} y={330} text="FRICTION" size={48} color={ORANGE} scale={popAt(now, 309.45)} />
      </Shot>
    </Stage>
  );
};

