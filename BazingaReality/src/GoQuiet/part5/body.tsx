// Part 5 (~7:22 → ~9:38): where the silence starts, and why "talk to me now" backfires.
// A (apartment): fight louder (Maya, big "!") vs vanish (Ethan fades); the blueprint card.
// B (1977 nursery): Sroufe & Waters; the mother leaves and comes back; one baby cries, one keeps playing — both hearts race;
//   the "same story" card (calm baby = stonewalling partner).
// C (sepia childhood kitchen): WHERE IT STARTS; comfort homes vs homes where it got worse (STOP CRYING!, TOO SENSITIVE,
//   "Sorry…"); the Brain as a pattern detective; the chalkboard rule WORDS = FIRE / SILENCE = SAFE; the cardboard fort,
//   then grown-up Ethan behind his wall.
// D (apartment, wide pan): two alarms collide; SIDE A reminder; Maya follows Ethan into the kitchen with five texts;
//   the walls close in; yelling at a tripped breaker; DEMAND–WITHDRAW loop, the wall thickens.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Baby, Brain, Ethan, Maya, PAL, Shadow, Toon, YoungEthan } from "../lib/cast";
import { APT_W, Apartment, Banner, Cam04, ChildhoodKitchen, Nursery, NURSERY_DOOR, Stage04 } from "../lib/places";
import { BrickWall, HeartBadge, IconSwitch, Mark, O, RED, Speech, Tag, ease } from "../lib/props";
import { at, endOf } from "../lib/words";
import { PART4_END } from "../part4/body";

export const PART5_START = PART4_END;
export const PART5_END = (endOf("relationship research") + at("So how do you get out")) / 2;

const T = {
  fightLouder: at("fight louder"),
  vanish: at("vanish into themselves"),
  blueprint: at("the blueprint was drawn"),
  phone: at("a phone or a partner"),
  B: at("Researchers have even seen"),
  babies: at("seen it in babies"),
  study: at("In a 1977 study"),
  tracked: at("tracked infants'"),
  left: at("mothers left the room"),
  cameBack: at("came back", at("mothers left")),
  cried: at("Some babies cried"),
  playing: at("kept playing"),
  lookedCalm: at("They looked calm"),
  wentUp: at("heart rates went up"),
  lookedAway: at("even while they looked away"),
  sameStory: at("Same story as"),
  quietOut: at("Quiet on the outside"),
  alarmIn: at("Alarm on the inside"),
  C: at("Now think back"),
  eight: at("eight years old"),
  someHomes: at("In some homes"),
  comfort: at("met with comfort"),
  learned: at("The brain learned"),
  relief: at("brings relief"),
  otherHomes: at("But in other homes"),
  worse: at("made everything worse"),
  angry: at("adult got angry"),
  stopCrying: at("stop crying"),
  explained: at("Maybe you explained"),
  sensitive: at("too sensitive"),
  victim: at("became the victim"),
  apologizing: at("ended up apologizing"),
  peace: at("keep the peace"),
  machine: at("pattern-learning machine"),
  rule: at("writes a survival rule"),
  words: at("Words make fires bigger"),
  silence: at("Silence keeps me safe"),
  armor: at("brilliant armor"),
  thirty: at("reflex at thirty"),
  D: at("Here's where it gets painful"),
  talking: at("copes by talking"),
  shutting: at("copes by shutting down"),
  collide: at("alarms collide"),
  remember: at("Remember from our last video"),
  abandonment: at("feels like abandonment"),
  push: at("So they push harder"),
  follow: at("They follow the quiet"),
  fiveTexts: at("five texts in a row"),
  talkToMe: at("Talk to me"),
  saySomething: at("Say something"),
  fixThis: at("We need to fix this"),
  rightNow: at("right now", at("fix this")),
  urgency: at("that urgency"),
  walls: at("walls closing in"),
  asking: at("Asking for deep feelings"),
  breaker: at("tripped breaker"),
  lights: at("lights back on"),
  harder: at("The harder one pushes"),
  retreats: at("the deeper the other retreats"),
  demand: at("demand-withdraw"),
  studied: at("most studied patterns"),
};
const CUTS = [T.B, T.C, T.D];
const ease2 = ease;

// ---------------- A ----------------
const SceneA: React.FC<{ readonly now: number }> = ({ now }) => {
  const head = 905 - 318 * 1.4;
  const fade = 1 - 0.65 * ramp(now, T.vanish, T.vanish + 1);
  const bp = popAt(now, T.blueprint);
  return (
    <Cam04 now={now} keys={[[PART5_START, 1.05, 960, 560]]} worldW={1920}>
      <Apartment>
        <Maya x={640} y={905} scale={1.4} facing={1} expression="angry" leftArm={40 + Math.sin(now * 5) * 10} rightArm={60 + Math.sin(now * 5 + 1) * 10} />
        <g opacity={fade}>
          <Ethan x={1250} y={905} scale={1.4} facing={-1} expression="sad" />
        </g>
        <Speech x={560} y={250} text="!!!" tx={640} ty={head - 20} s={popAt(now, T.fightLouder) * (1 - ramp(now, T.blueprint - 0.3, T.blueprint))} size={70} color={RED} />
        <Tag x={640} y={130} text="FIGHT LOUDER" s={popAt(now, T.fightLouder + 0.2) * (1 - ramp(now, T.blueprint - 0.3, T.blueprint))} color={PAL.coral} size={36} />
        <Tag x={1250} y={250} text="VANISH" s={popAt(now, T.vanish) * (1 - ramp(now, T.blueprint - 0.3, T.blueprint))} color={PAL.blue} size={36} />
        {/* the blueprint, drawn long ago */}
        {bp > 0.01 && (
          <g transform={`translate(960 280) scale(${bp}) rotate(-2)`}>
            <rect x={-300} y={-170} width={600} height={340} rx={10} fill="#2f6fa8" {...O} strokeWidth={3} />
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={`M ${-300 + i * 75} -170 L ${-300 + i * 75} 170`} stroke="#5b93c7" strokeWidth={1.5} />
            ))}
            {Array.from({ length: 5 }, (_, i) => (
              <path key={i} d={`M -300 ${-170 + i * 85} L 300 ${-170 + i * 85}`} stroke="#5b93c7" strokeWidth={1.5} />
            ))}
            <g stroke={PAL.paper} strokeWidth={4} fill="none" strokeLinecap="round">
              <circle cx={0} cy={-60} r={34} />
              <path d="M 0 -26 L 0 60 M -40 10 L 40 10 M 0 60 L -26 120 M 0 60 L 26 120" />
            </g>
            <text x={-280} y={150} fontFamily={HAND_FONT} fontSize={30} fill={PAL.paper} stroke="none">
              drawn in childhood
            </text>
          </g>
        )}
      </Apartment>
    </Cam04>
  );
};

// ---------------- B: the 1977 nursery ----------------
const Mother: React.FC<{ readonly x: number; readonly facing: 1 | -1; readonly walk?: number }> = ({ x, facing, walk }) => (
  <Toon x={x} y={905} scale={1.35} body="dress" color={PAL.teal} hair="long" hairColor="#6b3e22" earrings={PAL.mustard} facing={facing} expression="happy" walkPhase={walk} />
);

const SceneB: React.FC<{ readonly now: number }> = ({ now }) => {
  const outK = ease2(ramp(now, T.left - 0.2, T.left + 1.4));
  const backK = ease2(ramp(now, T.cameBack - 0.4, T.cameBack + 1.2));
  const motherX = 1250 + (NURSERY_DOOR - 1250) * outK - (NURSERY_DOOR - 1250) * backK;
  const motherVisible = now < T.left + 1.4 || now > T.cameBack - 0.4;
  const walking = (now > T.left - 0.2 && now < T.left + 1.4) || (now > T.cameBack - 0.4 && now < T.cameBack + 1.2);
  const door = Math.max(ramp(now, T.left + 0.6, T.left + 1.2) * (1 - ramp(now, T.left + 1.4, T.left + 2.0)), ramp(now, T.cameBack - 0.6, T.cameBack) * (1 - ramp(now, T.cameBack + 0.6, T.cameBack + 1.2)));
  const crying = now > T.cried;
  const hot1 = now > T.left + 1.2;
  const hot2 = now > T.wentUp;
  const card = popAt(now, T.sameStory) * (1 - ramp(now, T.C - 0.4, T.C));
  const badges = popAt(now, T.tracked) * (1 - ramp(now, T.sameStory - 0.3, T.sameStory));
  return (
    <Cam04 now={now} keys={[[T.B, 1.0, 960, 540]]}>
      <Nursery door={door}>
        <g opacity={1 - ramp(now, T.tracked + 2, T.tracked + 2.5)}>
          <Banner x={760} y={150} text="1977 · SROUFE & WATERS" />
        </g>
        <Tag x={760} y={240} text="BABIES TOO" s={popAt(now, T.babies) * (1 - ramp(now, T.study, T.study + 0.4))} color={PAL.coral} size={34} />
        {motherVisible && <Mother x={motherX} facing={now > T.cameBack - 0.4 ? -1 : 1} walk={walking ? now * 7 : undefined} />}
        <Baby x={600} y={900} scale={1.25} crying={crying && now < T.sameStory + 1} />
        <Baby x={1000} y={900} scale={1.25} color={PAL.sageLight} look={now > T.playing ? 1 : 0} />
        {/* blocks the calm baby stacks */}
        <rect x={1090} y={830 - (now > T.playing ? 60 : 0)} width={56} height={56} rx={6} fill={PAL.teal} {...O} />
        <HeartBadge x={600} y={560} s={badges} text={hot1 ? "↑" : "–"} hot={hot1} />
        <HeartBadge x={1000} y={560} s={badges} text={hot2 ? "↑" : "–"} hot={hot2} />
        <Tag x={1000} y={440} text="LOOKS CALM" s={popAt(now, T.lookedCalm) * (1 - ramp(now, T.sameStory - 0.3, T.sameStory))} color={PAL.blue} size={30} />
        <Tag x={600} y={440} text="CRIES" s={popAt(now, T.cried) * (1 - ramp(now, T.sameStory - 0.3, T.sameStory))} color={PAL.coral} size={30} />
        {/* same story as the stonewalling partner */}
        {card > 0.01 && (
          <g transform={`translate(960 330) scale(${card})`}>
            <rect x={-440} y={-230} width={880} height={460} rx={30} fill={PAL.cream} {...O} strokeWidth={3} />
            <g transform="translate(-200 140)">
              <Baby x={0} y={0} scale={0.9} color={PAL.sageLight} look={1} />
            </g>
            <text x={0} y={30} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={70} fill={PAL.navy} stroke="none">
              =
            </text>
            <g transform="translate(200 175)">
              <Ethan x={0} y={0} scale={0.82} facing={-1} expression="neutral" crossedArms />
            </g>
            <Tag x={0} y={-180} text="QUIET ON THE OUTSIDE" s={popAt(now, T.quietOut)} color={PAL.blue} size={32} />
            <Tag x={0} y={-110} text="ALARM ON THE INSIDE" s={popAt(now, T.alarmIn)} color={RED} size={32} />
          </g>
        )}
      </Nursery>
    </Cam04>
  );
};

// ---------------- C: the childhood kitchen ----------------
const Drawing: React.FC = () => (
  <g stroke={PAL.ink} strokeWidth={2} strokeLinejoin="round" transform="translate(0 -36)">
    <path d="M -38 -30 L 38 -30 L 38 30 L 6 30 L -2 18 L -10 30 L -38 30 Z" fill={PAL.paper} />
    <path d="M -24 20 L -24 0 L -12 -12 L 0 0 L 0 20 Z" fill={PAL.coral} strokeWidth={1.6} />
    <circle cx={22} cy={-14} r={9} fill={PAL.mustard} strokeWidth={1.6} />
  </g>
);

const SceneC: React.FC<{ readonly now: number }> = ({ now }) => {
  const comfort = popAt(now, T.someHomes) * (1 - ramp(now, T.otherHomes - 0.3, T.otherHomes));
  const shadows = ramp(now, T.otherHomes, T.otherHomes + 0.8) * (1 - ramp(now, T.machine - 0.4, T.machine));
  const board = popAt(now, T.rule) * (1 - ramp(now, T.thirty, T.thirty + 0.5));
  const fort = ease2(ramp(now, T.armor - 0.2, T.armor + 1.2));
  const grown = ramp(now, T.thirty - 0.3, T.thirty + 0.6);
  const brain = popAt(now, T.machine) * (1 - ramp(now, T.armor - 0.3, T.armor));
  const headY = 905 - 310 * 1.25;
  return (
    <Cam04 now={now} keys={[[T.C, 1.0, 960, 540]]}>
      <ChildhoodKitchen>
        <g opacity={1 - ramp(now, T.someHomes, T.someHomes + 0.4)}>
          <Banner x={960} y={140} text="WHERE IT STARTS" color={PAL.wood} />
        </g>
        {/* young Ethan with his torn drawing; at thirty he becomes grown-up Ethan */}
        <g opacity={1 - grown}>
          <YoungEthan x={820} y={905} scale={1.25} expression={now > T.otherHomes ? "sad" : now > T.comfort ? "happy" : "sad"} leftArm={15} rightArm={now > T.machine ? 15 : 150} rightItem={now > T.machine ? undefined : <Drawing />} />
        </g>
        {grown > 0 && (
          <g opacity={grown}>
            <Ethan x={820} y={905} scale={1.35} facing={1} expression="neutral" crossedArms />
            <BrickWall x0={640} x1={1000} y0={430} y1={905} build={1} />
          </g>
        )}
        {/* the cardboard fort */}
        {fort > 0 && grown < 1 && (
          <g opacity={1 - grown}>
            {[
              [690, 0],
              [760, 1],
              [880, 0],
              [950, 1],
            ].map(([bx, row], i) => (
              <rect key={i} x={bx - 60} y={905 - 110 * (row + 1) * fort} width={120} height={110 * fort} rx={6} fill="#c99a68" {...O} />
            ))}
          </g>
        )}
        {/* comfort homes */}
        {comfort > 0.01 && (
          <g transform={`translate(1350 330) scale(${comfort})`}>
            <rect x={-260} y={-170} width={520} height={340} rx={28} fill={PAL.paper} {...O} strokeWidth={3} />
            <circle cx={-160} cy={-80} r={44} fill={PAL.mustard} {...O} />
            <path transform="translate(0 -30) scale(1.3)" d="M 0 18 C -40 -6 -26 -36 0 -18 C 26 -36 40 -6 0 18 Z" fill={PAL.coral} {...O} />
            <text x={0} y={60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">
              COMFORT
            </text>
            <text x={0} y={120} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={PAL.blue} stroke="none" opacity={ramp(now, T.learned, T.learned + 0.3)}>
              SPEAKING UP = RELIEF
            </text>
            <Mark x={220} y={-130} ok s={popAt(now, T.relief)} r={28} />
          </g>
        )}
        {/* homes where it got worse */}
        {shadows > 0 && (
          <g opacity={shadows}>
            <Shadow x={1260} y={905} scale={1.45} facing={-1} leftArm={now > T.angry ? 70 : 14} rightArm={14} />
            <Shadow x={1560} y={905} scale={1.45} woman facing={-1} crossedArms={now < T.victim} leftArm={now > T.victim ? 160 : 14} />
            <Speech x={1150} y={300} text="Stop crying!" tx={1220} ty={430} s={popAt(now, T.stopCrying) * (1 - ramp(now, T.explained, T.explained + 0.3))} size={40} color={RED} />
            <Speech x={1480} y={280} text="Too sensitive." tx={1530} ty={430} s={popAt(now, T.sensitive) * (1 - ramp(now, T.victim, T.victim + 0.3))} size={38} />
            <Speech x={1480} y={280} text="Look how upset I am!" tx={1530} ty={430} s={popAt(now, T.victim) * (1 - ramp(now, T.machine - 0.4, T.machine))} size={34} />
            <Speech x={600} y={380} text="Sorry…" tx={790} ty={headY + 20} s={popAt(now, T.apologizing) * (1 - ramp(now, T.machine - 0.4, T.machine))} size={36} />
          </g>
        )}
        {/* the pattern detective */}
        {brain > 0.01 && (
          <g opacity={brain}>
            <Brain x={1300} y={905} scale={0.8} mood="worried" leftArm={110} rightArm={20} />
            <g transform="translate(1110 735)">
              <circle r={34} fill={PAL.skyLight} fillOpacity={0.6} stroke={PAL.ink} strokeWidth={6} />
              <path d="M 24 24 L 60 60" stroke={PAL.ink} strokeWidth={10} strokeLinecap="round" />
            </g>
          </g>
        )}
        {/* the chalkboard rule */}
        {board > 0.01 && (
          <g transform={`translate(1350 330) scale(${board})`}>
            <rect x={-300} y={-190} width={600} height={380} rx={16} fill={PAL.woodDark} {...O} />
            <rect x={-280} y={-170} width={560} height={340} rx={10} fill="#2f4a3f" {...O} />
            <text x={0} y={-110} textAnchor="middle" fontFamily={HAND_FONT} fontSize={38} fill={PAL.paper} stroke="none">
              SURVIVAL RULE
            </text>
            <g opacity={ramp(now, T.words, T.words + 0.5)}>
              <text x={-40} y={-20} textAnchor="middle" fontFamily={HAND_FONT} fontSize={44} fill={PAL.paper} stroke="none">
                WORDS = FIRE
              </text>
              <path transform="translate(180 -36)" d="M 0 30 Q -24 10 -8 -14 Q -4 4 6 -2 Q 2 -24 14 -34 Q 30 0 18 22 Q 12 30 0 30 Z" fill={PAL.orange} stroke="none" />
            </g>
            <g opacity={ramp(now, T.silence, T.silence + 0.5)}>
              <text x={-40} y={80} textAnchor="middle" fontFamily={HAND_FONT} fontSize={44} fill={PAL.paper} stroke="none">
                SILENCE = SAFE
              </text>
              <path transform="translate(190 64)" d="M -22 -26 L 22 -26 L 22 0 Q 22 22 0 32 Q -22 22 -22 0 Z" fill={PAL.sky} stroke="none" />
            </g>
          </g>
        )}
        <Tag x={1350} y={680} text="ARMOR AT 8 → REFLEX AT 30" s={popAt(now, T.thirty)} color={PAL.navy} size={32} />
      </ChildhoodKitchen>
    </Cam04>
  );
};

// ---------------- D: the apartment chase ----------------
const SceneD: React.FC<{ readonly now: number }> = ({ now }) => {
  const sc = 1.4;
  const head = 905 - 318 * sc;
  const move = ease2(ramp(now, T.follow - 0.2, T.follow + 3.4));
  const ex = 1250 + (3150 - 1250) * move;
  const mx = 640 + (2560 - 640) * ease2(ramp(now, T.follow + 0.3, T.follow + 4.0));
  const walkingE = now > T.follow - 0.2 && now < T.follow + 3.4;
  const walkingM = now > T.follow + 0.3 && now < T.follow + 4.0;
  const ring = ramp(now, T.talking, T.talking + 0.5);
  const ringE = ramp(now, T.shutting, T.shutting + 0.5);
  const clash = now > T.collide && now < T.remember + 0.5;
  const layers = 1 + ease2(ramp(now, T.retreats, T.retreats + 1.4)) * 2;
  const walls = ramp(now, T.walls - 0.3, T.walls + 1.2) * (1 - ramp(now, T.asking + 0.5, T.asking + 1.2));
  const sideA = popAt(now, T.remember) * (1 - ramp(now, T.push - 0.3, T.push));
  const phone = popAt(now, T.fiveTexts - 0.3) * (1 - ramp(now, T.urgency - 0.3, T.urgency));
  const texts = [T.fiveTexts + 0.3, T.talkToMe, T.saySomething, T.fixThis, T.rightNow];
  const textLines = ["hey", "Talk to me", "Say something", "We need to fix this", "right now"];
  const breaker = popAt(now, T.asking) * (1 - ramp(now, T.harder - 0.3, T.harder));
  const loop = popAt(now, T.harder) * 1;
  const pulse = 1 + 0.08 * Math.sin(now * 8);
  const ringY = 905 - 250 * sc;
  return (
    <Cam04
        now={now}
        worldW={APT_W}
        keys={[
          [T.D, 1.0, 960, 540],
          [T.follow - 0.2, 1.0, 960, 540],
          [T.follow + 3.8, 1.0, 2860, 540],
        ]}
      >
      <Apartment walls={walls}>
        {/* alarm rings */}
        {ring > 0 && <circle cx={mx} cy={ringY} r={150 * pulse} fill="none" stroke={PAL.orange} strokeWidth={14} opacity={0.85 * ring} />}
        {ringE > 0 && <circle cx={ex} cy={ringY} r={150} fill="none" stroke={PAL.blue} strokeWidth={14} opacity={0.85 * ringE} strokeDasharray="22 10" />}
        {clash && (
          <g transform={`translate(${(mx + ex) / 2} ${ringY})`}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path key={i} d={`M 0 0 L ${Math.cos(i + now * 6) * 60} ${Math.sin(i + now * 6) * 60}`} stroke={PAL.mustard} strokeWidth={6} strokeLinecap="round" />
            ))}
          </g>
        )}
        <Maya x={mx} y={905} scale={sc} facing={1} expression={now > T.push ? "angry" : "worried"} leftArm={walkingM ? 14 : now > T.asking ? 60 : 30} rightArm={walkingM ? 14 : now > T.asking ? 130 : 40} walkPhase={walkingM ? now * 7 : undefined} />
        <Ethan x={ex} y={905} scale={sc} facing={walkingE ? 1 : -1} expression="neutral" crossedArms={!walkingE && now > T.follow} walkPhase={walkingE ? now * 7 : undefined} />
        {now > T.follow + 3.4 && <BrickWall x0={ex - 175} x1={ex + 175} y0={420} y1={905} build={ramp(now, T.follow + 3.4, T.follow + 4.6)} layers={layers} />}
        {/* SIDE A reminder above Maya */}
        {sideA > 0.01 && (
          <g transform={`translate(${mx} 230) scale(${sideA})`}>
            <rect x={-200} y={-80} width={400} height={160} rx={24} fill={PAL.paper} {...O} />
            <text x={-60} y={-20} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">
              SIDE A
            </text>
            <text x={-60} y={24} textAnchor="middle" fontFamily={HAND_FONT} fontSize={26} fill={PAL.ink} stroke="none">
              silence = pain
            </text>
            <rect x={90} y={-34} width={68} height={68} rx={14} fill={RED} {...O} />
            <path d="M 124 -18 L 124 18 M 106 0 L 142 0" stroke={PAL.paper} strokeWidth={9} strokeLinecap="round" />
          </g>
        )}
        {/* five texts in a row */}
        {phone > 0.01 && (
          <g transform={`translate(${mx - 250} 380) scale(${phone})`}>
            <rect x={-150} y={-260} width={300} height={500} rx={36} fill={PAL.navy} {...O} strokeWidth={3} />
            <rect x={-126} y={-232} width={252} height={440} rx={16} fill={PAL.skyLight} {...O} />
            {texts.map((t0, i) =>
              now > t0 ? (
                <g key={i} transform={`translate(20 ${-190 + i * 82}) scale(${popAt(now, t0)})`}>
                  <rect x={-96} y={-30} width={196} height={60} rx={20} fill={PAL.coral} {...O} />
                  <text x={2} y={9} textAnchor="middle" fontFamily={HAND_FONT} fontSize={textLines[i].length > 14 ? 20 : 26} fill={PAL.paper} stroke="none">
                    {textLines[i]}
                  </text>
                </g>
              ) : null,
            )}
          </g>
        )}
        <Tag x={ex} y={240} text="WALLS CLOSING IN" s={popAt(now, T.walls) * (1 - ramp(now, T.asking, T.asking + 0.4))} color={PAL.navy} size={34} />
        {/* yelling at a tripped breaker */}
        {breaker > 0.01 && (
          <g>
            <g transform={`translate(${mx - 330} 420) scale(${breaker})`}>
              <rect x={-90} y={-130} width={180} height={260} rx={14} fill="#8d99ae" {...O} />
              <rect x={-66} y={-100} width={132} height={200} rx={10} fill="#5c677d" {...O} />
              <g transform="scale(1.6)">
                <IconSwitch on={false} />
              </g>
            </g>
            <Speech x={mx - 120} y={200} text="ON!" tx={mx - 20} ty={head - 10} s={popAt(now, T.breaker)} size={56} color={RED} />
          </g>
        )}
        {/* the demand–withdraw loop */}
        {loop > 0.01 && (
          <g transform={`translate(${(mx + ex) / 2} 200) scale(${loop})`}>
            <rect x={-300} y={-110} width={600} height={220} rx={28} fill={PAL.paper} {...O} strokeWidth={3} />
            <path d="M -190 -10 A 120 60 0 0 1 190 -10" fill="none" stroke={PAL.orange} strokeWidth={10} strokeLinecap="round" />
            <path d="M 190 -10 L 168 -34 M 190 -10 L 164 4" stroke={PAL.orange} strokeWidth={10} strokeLinecap="round" />
            <path d="M 190 30 A 120 60 0 0 1 -190 30" fill="none" stroke={PAL.blue} strokeWidth={10} strokeLinecap="round" />
            <path d="M -190 30 L -168 54 M -190 30 L -164 16" stroke={PAL.blue} strokeWidth={10} strokeLinecap="round" />
            <text x={-200} y={90} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={26} fill={PAL.orange} stroke="none">
              PUSH
            </text>
            <text x={200} y={90} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={26} fill={PAL.blue} stroke="none">
              RETREAT
            </text>
            <text x={0} y={22} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={PAL.navy} stroke="none" opacity={ramp(now, T.demand, T.demand + 0.4)}>
              DEMAND–WITHDRAW
            </text>
          </g>
        )}
        <Tag x={(mx + ex) / 2} y={360} text="ONE OF THE MOST STUDIED" s={popAt(now, T.studied)} color={PAL.plum} size={28} />
      </Apartment>
    </Cam04>
  );
};

export const Body5: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const dip = Math.max(...CUTS.map((c) => ramp(now, c - 0.45, c - 0.1) * (1 - ramp(now, c - 0.1, c + 0.3))));
  return (
    <Stage04>
      {now < T.B - 0.1 ? <SceneA now={now} /> : now < T.C - 0.1 ? <SceneB now={now} /> : now < T.D - 0.1 ? <SceneC now={now} /> : <SceneD now={now} />}
      {dip > 0 && <rect x={0} y={0} width={1920} height={1080} fill={PAL.cream} opacity={dip} stroke="none" />}
    </Stage04>
  );
};

export const BODY5_SFX: SfxCue[] = [
  { at: PART5_START + 0.2, name: "whoosh-soft" },
  { at: T.fightLouder, name: "pop" },
  { at: T.vanish, name: "whoosh-soft" },
  { at: T.blueprint, name: "swipe" },
  { at: T.B - 0.4, name: "whoosh" },
  { at: T.babies, name: "pop-small" },
  { at: T.tracked, name: "pop" },
  { at: T.left, name: "footsteps", len: 1.4 },
  { at: T.left + 1.0, name: "creak", len: 0.8 },
  { at: T.cameBack - 0.5, name: "creak1", len: 0.8 },
  { at: T.cried, name: "pop-small" },
  { at: T.playing, name: "clink" },
  { at: T.lookedCalm, name: "pop-small" },
  { at: T.wentUp, name: "ding" },
  { at: T.sameStory, name: "pop" },
  { at: T.quietOut, name: "pop-small" },
  { at: T.alarmIn, name: "pop-small" },
  { at: T.C - 0.4, name: "whoosh" },
  { at: T.someHomes, name: "pop" },
  { at: T.relief, name: "ding" },
  { at: T.otherHomes, name: "whoosh-soft" },
  { at: T.stopCrying, name: "pop" },
  { at: T.sensitive, name: "pop" },
  { at: T.victim, name: "pop" },
  { at: T.apologizing, name: "pop-small" },
  { at: T.machine, name: "pop" },
  { at: T.rule, name: "pop" },
  { at: T.words, name: "marker", len: 1.2 },
  { at: T.silence, name: "marker", len: 1.2 },
  { at: T.armor, name: "thud-synth" },
  { at: T.thirty, name: "heavenly-shimmer" },
  { at: T.D - 0.4, name: "whoosh" },
  { at: T.talking, name: "pop-small" },
  { at: T.shutting, name: "pop-small" },
  { at: T.collide, name: "neuron-zap", len: 0.6 },
  { at: T.remember, name: "pop" },
  { at: T.follow, name: "footsteps", len: 3.6 },
  { at: T.fiveTexts + 0.3, name: "notification" },
  { at: T.talkToMe, name: "notification1" },
  { at: T.saySomething, name: "notification" },
  { at: T.fixThis, name: "notification1" },
  { at: T.rightNow, name: "notification" },
  { at: T.walls, name: "stone-grind", len: 1.4, gain: 0.5 },
  { at: T.asking, name: "pop" },
  { at: T.breaker, name: "click" },
  { at: T.lights, name: "power-down", len: 1 },
  { at: T.harder, name: "pop" },
  { at: T.retreats, name: "stone-grind", len: 1.4, gain: 0.5 },
  { at: T.demand, name: "ding" },
  { at: T.studied, name: "pop-small" },
];
