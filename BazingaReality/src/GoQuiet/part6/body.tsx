// Part 6 (~9:38 → ~11:39): fix 1 (the twenty-minute break) and fix 2 (name it to tame it).
// A (apartment): HOW TO COME BACK ONLINE (3 slots); pulse check 100+ = FLOODED; stopwatch 00:00 → 20:00, heart 112 → 72,
//   the replay bubble is popped, the wall fades.
// B (love lab): Gottman's magazine trick: "equipment needs fixing", magazines, +30 MIN; back to the argument: calm lines, KINDER.
// C (flood tank → bathroom → park): the Brain reads LOGIC waist-deep; cold water + DIVE REFLEX; brisk walk; bench with Biscuit;
//   the chest unclenches.
// D (UCLA lab 2007): Lieberman; angry/scared faces; word labels calm the amygdala; RVLPFC = brake; NAME IT TO TAME IT
//   (a storm cloud with a name tag shrinks); 2012 · KIRCANSKI spider card.
// E (apartment): "I'm flooded." "I'm shutting down."; the saved text types out and is sent; Maya reads it, her alarm stops.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Dog, DrWoman, DrYoung, Ethan, Maya, NameTag, PAL, Tarantula, VolunteerB } from "../lib/cast";
import { Apartment, Banner, Bathroom, Cam04, CHAIRS, FaceIcon, FloodTank, LoveLab, PARK_W, ParkPath, ScanBrain, Stage04, Trace, UclaLab } from "../lib/places";
import { BrickWall, HeartBadge, HeldPhone, IconCard, IconStopwatch, Mark, O, RED, Speech, Tag, ease } from "../lib/props";
import { at, endOf } from "../lib/words";
import { PART5_END } from "../part5/body";

export const PART6_START = PART5_END;
export const PART6_END = (endOf("doesn't go off") + at("And third, when")) / 2;

const T = {
  bunker: at("get out of the bunker"),
  waiting: at("the one waiting outside"),
  first: at("First, respect"),
  rule: at("twenty-minute rule"),
  thumb: at("rule of thumb"),
  pulse: at("your pulse passes"),
  flooded: at("you're flooded", at("rule of thumb")),
  listening: at("real listening is over"),
  advice: at("His advice"),
  twenty: at("at least twenty minutes"),
  calmDown: at("body needs to calm down"),
  replaying: at("stop replaying"),
  B: at("Gottman once tested"),
  tricking: at("tricking couples"),
  equipment: at("equipment needed fixing"),
  magazines: at("read magazines"),
  halfHour: at("half an hour"),
  wentBack: at("When they went back"),
  lower: at("heart rates were lower"),
  kindly: at("far more kindly"),
  C: at("You can't think your way"),
  reset: at("needs a reset first"),
  splash: at("Splash cold water"),
  dive: at("dive reflex"),
  slows: at("slows your heart rate"),
  walk: at("Take a brisk walk"),
  dog: at("sit on the floor with your dog"),
  chest: at("Wait until your chest"),
  unclenches: at("chest unclenches"),
  D: at("Second, use a shortcut"),
  lieberman: at("Matthew Lieberman"),
  photos: at("photos of angry"),
  scaredFaces: at("scared faces"),
  word: at("put a word to the emotion"),
  angryWord: at("like \"angry\""),
  calmedDown: at("amygdala calmed down"),
  forehead: at("behind the forehead"),
  rvlpfc: at("ventrolateral prefrontal"),
  brake: at("foot on the brake"),
  tame: at("name it to tame it"),
  outside: at("It works outside the scanner"),
  spiders: at("afraid of spiders"),
  tarantula: at("near a tarantula"),
  week: at("a week later"),
  E: at("So in a fight"),
  speech: at("don't need a speech"),
  imFlooded: at("I'm flooded", at("Just a few words")),
  shuttingDown: at("I'm shutting down"),
  save: at("save a sentence"),
  myBrain: at("My brain is flooded right now"),
  notIgnoring: at("I'm not ignoring you"),
  needTwenty: at("I need twenty minutes"),
  comeBack: at("then I'll come back"),
  oneMessage: at("That one message"),
  promise: at("a promise"),
  alarm: at("abandonment alarm"),
};
const CUTS = [T.B, T.C, T.splash, T.walk, T.D, T.E];
const SC = 1.4;

// The three-slot plan card (screen-top, world coords of the set).
const PlanCard: React.FC<{ readonly now: number; readonly s: number; readonly active: number }> = ({ now, s, active }) => {
  if (s < 0.01) return null;
  return (
    <g transform={`translate(960 200) scale(${s})`}>
      <rect x={-520} y={-150} width={1040} height={300} rx={30} fill={PAL.cream} {...O} strokeWidth={3} />
      <text x={0} y={-100} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={PAL.navy} stroke="none">
        HOW TO COME BACK ONLINE
      </text>
      {[0, 1, 2].map((i) => (
        <g key={i} opacity={active === i ? 1 : 0.45}>
          <IconCard x={-340 + i * 340} y={40} s={1} title={["1 · TWENTY|MINUTES", "2 · NAME|IT", "3 · SIDE BY|SIDE"][i]} color={[PAL.sky, PAL.mustard, PAL.sage][i]} w={310}>
            {i === 0 ? <IconStopwatch k={ramp(now, T.first, T.first + 3)} /> : <text x={0} y={14} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={PAL.ink} stroke="none">{i === 1 ? "Aa" : "↔"}</text>}
          </IconCard>
        </g>
      ))}
    </g>
  );
};

// ---------------- A ----------------
const SceneA: React.FC<{ readonly now: number }> = ({ now }) => {
  const plan = popAt(now, T.bunker) * (1 - ramp(now, T.thumb - 0.3, T.thumb));
  const timer = ramp(now, T.twenty, T.replaying + 1.2);
  const mm = Math.floor(timer * 20);
  const ss = Math.floor((timer * 1200) % 60);
  const bpm = Math.round(112 - 40 * ease(ramp(now, T.twenty, T.replaying + 1)));
  const wallOp = 1 - ease(ramp(now, T.calmDown, T.replaying + 1.4));
  const replay = popAt(now, T.calmDown) * (1 - ramp(now, T.replaying + 0.4, T.replaying + 0.6));
  const pop = now > T.replaying + 0.4 && now < T.replaying + 1.0;
  return (
    <Cam04 now={now} keys={[[PART6_START, 1.0, 960, 540]]} worldW={1920}>
      <Apartment>
        <Maya x={500} y={905} scale={SC} facing={1} expression="worried" />
        <Ethan x={1250} y={905} scale={SC} facing={-1} expression={now > T.replaying ? "neutral" : "worried"} hold={now > T.thumb && now < T.advice ? <g /> : undefined} crossedArms={now < T.thumb} />
        <BrickWall x0={1080} x1={1420} y0={420} y1={905} build={1} opacity={wallOp} />
        <PlanCard now={now} s={plan} active={now > T.first ? 0 : -1} />
        {/* pulse check */}
        <HeartBadge x={1560} y={330} s={popAt(now, T.pulse) * (1 - ramp(now, T.replaying + 1.6, T.replaying + 2.2))} text={now < T.twenty ? "100+" : String(bpm)} hot={bpm > 90} />
        <Tag x={1560} y={460} text="= FLOODED" s={popAt(now, T.flooded) * (1 - ramp(now, T.advice, T.advice + 0.4))} color={RED} size={34} />
        {/* the twenty-minute stopwatch */}
        {now > T.advice && (
          <g transform={`translate(800 260) scale(${popAt(now, T.advice)})`}>
            <rect x={-26} y={-150} width={52} height={36} rx={8} fill={PAL.ink} />
            <circle cx={0} cy={0} r={130} fill={PAL.paper} {...O} strokeWidth={4} />
            <path d={`M 0 0 L 0 -112 A 112 112 0 ${timer > 0.5 ? 1 : 0} 1 ${Math.sin(timer * Math.PI * 2) * 112} ${-Math.cos(timer * Math.PI * 2) * 112} Z`} fill={PAL.sky} opacity={0.6} stroke="none" />
            <text x={0} y={20} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill={PAL.navy} stroke="none">
              {`${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`}
            </text>
            <text x={0} y={70} textAnchor="middle" fontFamily={HAND_FONT} fontSize={26} fill={PAL.ink} stroke="none">
              at least 20 min
            </text>
          </g>
        )}
        {/* the replay bubble, popped */}
        {replay > 0.01 && (
          <g transform={`translate(1300 280) scale(${replay})`}>
            <circle r={70} fill={PAL.paper} {...O} />
            <path d="M -30 -20 L -60 0 L -30 20 Z M 10 -20 L -20 0 L 10 20 Z" fill={PAL.coral} {...O} />
            <text x={0} y={110} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={26} fill={PAL.navy} stroke="none">
              REPLAYING
            </text>
          </g>
        )}
        {pop && <Mark x={1360} y={230} ok={false} s={1} r={30} />}
      </Apartment>
    </Cam04>
  );
};

// ---------------- B: the magazine trick ----------------
const Magazine: React.FC<{ readonly color: string }> = ({ color }) => (
  <g>
    <rect x={-30} y={-40} width={60} height={50} rx={4} fill={color} {...O} />
    <path d="M -22 -26 L 20 -26 M -22 -14 L 14 -14" stroke={PAL.paper} strokeWidth={4} />
  </g>
);
const SceneB: React.FC<{ readonly now: number }> = ({ now }) => {
  const reading = now > T.magazines && now < T.wentBack;
  const calm = ramp(now, T.wentBack, T.lower + 0.6);
  const traces = (
    <>
      <Trace y={70} amp={20 + 25 * (1 - calm)} color={PAL.sky} speed={1.6 - 0.6 * calm} />
      <Trace y={176} amp={45 - 28 * calm} color={calm > 0.5 ? PAL.sky : RED} speed={2.2 - 1.2 * calm} />
    </>
  );
  return (
    <Cam04 now={now} keys={[[T.B, 1.0, 960, 540]]}>
      <LoveLab traces={traces}>
        <g opacity={1 - ramp(now, T.equipment, T.equipment + 0.4)}>
          <Banner x={760} y={140} text="GOTTMAN'S MAGAZINE TRICK" />
        </g>
        <Maya x={CHAIRS[0].x + 30} y={905} scale={1.25} sitting facing={1} expression={now > T.kindly ? "happy" : now < T.magazines ? "angry" : "neutral"} hold={reading ? <Magazine color={PAL.plum} /> : undefined} />
        <Ethan x={CHAIRS[1].x - 30} y={905} scale={1.25} sitting facing={-1} expression={now > T.kindly ? "happy" : "neutral"} hold={reading ? <Magazine color={PAL.teal} /> : undefined} crossedArms={now < T.magazines} />
        <DrWoman x={1290} y={905} scale={1.15} facing={-1} expression="happy" leftArm={now > T.equipment && now < T.halfHour ? 120 : 14} />
        <Speech x={1290} y={330} text="Equipment's broken!" tx={1270} ty={470} s={popAt(now, T.equipment) * (1 - ramp(now, T.halfHour, T.halfHour + 0.4))} size={32} />
        {now > T.halfHour && now < T.wentBack + 0.6 && (
          <g transform={`translate(960 280) scale(${popAt(now, T.halfHour)})`}>
            <rect x={-150} y={-56} width={300} height={112} rx={26} fill={PAL.paper} {...O} />
            <g transform="translate(-90 0) scale(0.9)">
              <IconStopwatch k={ramp(now, T.halfHour, T.wentBack)} />
            </g>
            <text x={40} y={16} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={PAL.navy} stroke="none">
              +30 MIN
            </text>
          </g>
        )}
        <Tag x={810} y={300} text="HEART RATES ↓" s={popAt(now, T.lower)} color={PAL.blue} size={34} />
        <Tag x={810} y={390} text="KINDER" s={popAt(now, T.kindly)} color={PAL.coral} size={40} />
        {now > T.kindly &&
          [0, 1, 2].map((i) => {
            const k = ((now - T.kindly) * 0.6 + i / 3) % 1;
            return <path key={i} transform={`translate(${780 + i * 40} ${560 - k * 160}) scale(0.5)`} d="M 0 18 C -40 -6 -26 -36 0 -18 C 26 -36 40 -6 0 18 Z" fill={PAL.coral} {...O} opacity={1 - k} />;
          })}
      </LoveLab>
    </Cam04>
  );
};

// ---------------- C1: logic doesn't drain a flood ----------------
const SceneC1: React.FC<{ readonly now: number }> = ({ now }) => (
  <Cam04 now={now} keys={[[T.C, 1.0, 960, 540]]}>
    <FloodTank water={0.24} gauge={0.8}>
      <Brain x={860} y={880} scale={1.15} mood="worried" leftArm={30} rightArm={95} />
      <g transform="translate(1130 690) rotate(-6)">
        <rect x={-110} y={-70} width={220} height={130} rx={10} fill={PAL.navy} {...O} />
        <path d="M 0 -70 L 0 60" stroke={PAL.paper} strokeWidth={4} />
        <text x={0} y={10} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={PAL.paper} stroke="none">
          LOGIC
        </text>
      </g>
      <Mark x={1260} y={600} ok={false} s={popAt(now, T.C + 1.2)} />
      <Tag x={960} y={300} text="RESET FIRST" s={popAt(now, T.reset)} color={PAL.blue} size={44} />
    </FloodTank>
  </Cam04>
);

// ---------------- C2: cold water ----------------
const SceneC2: React.FC<{ readonly now: number }> = ({ now }) => {
  const headY = 905 - 318 * 1.35;
  return (
    <Cam04 now={now} keys={[[T.splash, 1.05, 1060, 560]]}>
      <Bathroom>
        <Ethan x={1080} y={905} scale={1.35} facing={1} expression={now > T.slows ? "neutral" : "worried"} hold={<g />} />
        {/* splash */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const k = ((now - T.splash) * 1.6 + i / 6) % 1;
          if (now < T.splash) return null;
          return <path key={i} transform={`translate(${1060 + (i - 2.5) * 30 + k * 30 * (i - 2.5)} ${headY + 20 - Math.sin(k * Math.PI) * 60})`} d="M 0 -12 Q 9 2 0 8 Q -9 2 0 -12 Z" fill={PAL.sky} {...O} strokeWidth={1.6} opacity={1 - k} />;
        })}
        <Tag x={560} y={300} text="DIVE REFLEX" s={popAt(now, T.dive)} color={PAL.blue} size={40} />
        <HeartBadge x={560} y={460} s={popAt(now, T.dive + 0.3)} text={now > T.slows ? "SLOWER" : "FAST"} hot={now < T.slows} />
      </Bathroom>
    </Cam04>
  );
};

// ---------------- C3: walk, then the bench with Biscuit ----------------
const SceneC3: React.FC<{ readonly now: number }> = ({ now }) => {
  const walkK = ease(ramp(now, T.walk, T.dog - 0.2));
  const ex = 500 + (2170 - 500) * walkK;
  const sitting = now > T.dog - 0.2;
  const knot = popAt(now, T.chest) * (1 - ease(ramp(now, T.unclenches, T.unclenches + 1.2)));
  return (
    <Cam04 now={now} worldW={PARK_W} keys={[[T.walk, 1.05, 900, 560], [T.dog - 0.2, 1.05, 2150, 560]]}>
      <ParkPath>
        {sitting ? (
          <Ethan x={2170} y={905} scale={1.35} sitting facing={1} expression={now > T.unclenches ? "happy" : "neutral"} />
        ) : (
          <Ethan x={ex} y={905} scale={1.35} facing={1} expression="neutral" walkPhase={now * 8} />
        )}
        {now > T.dog - 1 && <Dog x={2460} y={905} scale={1.25} facing={-1} wag={Math.sin(now * 12)} />}
        {/* the knot in his chest loosens */}
        {knot > 0.01 && (
          <g transform={`translate(2170 ${905 - 230 * 1.35 + 95}) scale(${knot * 0.7})`}>
            <path d="M -36 -10 C -10 -50 30 30 36 -10 C 40 -40 -30 40 -36 -10 Z" fill="none" stroke={PAL.wood} strokeWidth={12} strokeLinecap="round" />
          </g>
        )}
        <Tag x={2150} y={300} text="CHEST UNCLENCHES → THEN TALK" s={popAt(now, T.unclenches)} color={PAL.blue} size={34} />
        <Tag x={ex} y={330} text="BRISK WALK" s={popAt(now, T.walk + 0.3) * (1 - ramp(now, T.dog - 0.6, T.dog - 0.2))} color={PAL.teal} size={34} />
      </ParkPath>
    </Cam04>
  );
};

// ---------------- D: UCLA 2007 ----------------
const SceneD: React.FC<{ readonly now: number }> = ({ now }) => {
  const amyg = 1 - 0.75 * ease(ramp(now, T.calmedDown, T.calmedDown + 1.2));
  const brake = ramp(now, T.rvlpfc, T.rvlpfc + 1);
  const face = now < T.scaredFaces ? "angry" : "scared";
  const labelled = now > T.angryWord;
  const cloud = popAt(now, T.tame) * (1 - ramp(now, T.outside - 0.4, T.outside));
  const cloudK = 1 - 0.6 * ease(ramp(now, T.tame + 0.8, T.tame + 1.8));
  const spider = popAt(now, T.outside + 0.4) * (1 - ramp(now, T.E - 0.5, T.E));
  const sweat = 1 - 0.7 * ease(ramp(now, T.week, T.week + 1));
  return (
    <Cam04 now={now} keys={[[T.D, 1.0, 960, 540]]}>
      <UclaLab
        screen={<ScanBrain x={0} y={0} s={0.85} amygdala={now > T.photos ? amyg : 0} rvlpfc={brake} />}
        faces={
          now > T.photos ? (
            <g>
              <FaceIcon x={0} y={0} r={70} mood={face} />
              {labelled && <Tag x={0} y={90} text={face === "angry" ? "ANGRY" : "SCARED"} s={1} color={PAL.navy} size={24} />}
            </g>
          ) : (
            <g />
          )
        }
      >
        <g opacity={1 - ramp(now, T.photos + 2, T.photos + 2.5)}>
          <Banner x={620} y={140} text="2007 · LIEBERMAN · UCLA" />
        </g>
        <DrYoung x={1000} y={905} scale={1.15} facing={1} expression="happy" leftArm={14} rightArm={now > T.photos ? 120 : 14} />
        <g opacity={1 - ramp(now, T.photos, T.photos + 0.4)}>
          <NameTag x={1000} y={430} name="LIEBERMAN" font={HAND_FONT} />
        </g>
        <Tag x={1270} y={520} text="AMYGDALA ↓" s={popAt(now, T.calmedDown) * (1 - ramp(now, T.tame - 0.3, T.tame))} color={PAL.blue} size={30} />
        {/* brake pedal */}
        {brake > 0 && (
          <g transform={`translate(1270 610) scale(${popAt(now, T.brake) * (1 - ramp(now, T.tame - 0.3, T.tame))})`}>
            <rect x={-130} y={-40} width={260} height={80} rx={18} fill={PAL.paper} {...O} />
            <rect x={-110} y={-20} width={60} height={40} rx={8} fill={PAL.navy} transform={`rotate(${12 * Math.sin(now * 3)} -80 0)`} />
            <text x={40} y={11} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={PAL.navy} stroke="none">
              = BRAKE
            </text>
          </g>
        )}
        {/* name it to tame it: a storm cloud gets a name tag and shrinks */}
        {cloud > 0.01 && (
          <g transform={`translate(560 300) scale(${cloud * cloudK})`}>
            <path d="M -150 30 Q -170 -30 -100 -36 Q -80 -96 -10 -80 Q 60 -110 100 -50 Q 170 -50 160 30 Z" fill="#8d99ae" {...O} />
            <circle cx={-40} cy={-6} r={6} fill={PAL.ink} />
            <circle cx={40} cy={-6} r={6} fill={PAL.ink} />
            <path d="M -20 18 Q 0 8 20 18" fill="none" stroke={PAL.ink} strokeWidth={4} />
            <g transform="translate(60 40) rotate(8)">
              <rect x={-70} y={-24} width={140} height={48} rx={10} fill={PAL.paper} {...O} />
              <text x={0} y={10} textAnchor="middle" fontFamily={HAND_FONT} fontSize={28} fill={PAL.ink} stroke="none">
                fear
              </text>
            </g>
          </g>
        )}
        <Tag x={560} y={150} text="NAME IT TO TAME IT" s={cloud} color={PAL.plum} size={38} />
        {/* 2012 spider study */}
        {spider > 0.01 && (
          <g transform={`translate(560 330) scale(${spider})`}>
            <rect x={-330} y={-220} width={660} height={440} rx={30} fill={PAL.paper} {...O} strokeWidth={3} />
            <text x={0} y={-170} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">
              2012 · KIRCANSKI ET AL.
            </text>
            <rect x={20} y={-60} width={240} height={180} rx={14} fill={PAL.skyLight} fillOpacity={0.6} {...O} />
            <Tarantula x={140} y={60} scale={0.9} />
            <VolunteerB x={-170} y={190} scale={0.62} facing={1} expression="worried" />
            <Speech x={-100} y={-80} text="I'm scared" tx={-150} ty={-10} s={popAt(now, T.spiders)} size={30} />
            {/* sweat meter */}
            <rect x={-300} y={-120} width={36} height={160} rx={10} fill={PAL.paper} {...O} />
            <rect x={-294} y={34 - 148 * sweat} width={24} height={148 * sweat} rx={6} fill={PAL.orange} stroke="none" />
            <text x={150} y={180} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={PAL.blue} stroke="none" opacity={ramp(now, T.week, T.week + 0.4)}>
              +1 WEEK: LESS STRESS
            </text>
          </g>
        )}
      </UclaLab>
    </Cam04>
  );
};

// ---------------- E: the text ----------------
const MESSAGE = "My brain is flooded right now. I'm not ignoring you. I need 20 minutes, and then I'll come back.";
const SceneE: React.FC<{ readonly now: number }> = ({ now }) => {
  const head = 905 - 318 * SC;
  const typed = Math.floor(MESSAGE.length * ramp(now, T.myBrain, T.comeBack + 0.6));
  const text = MESSAGE.slice(0, typed);
  const sent = now > T.oneMessage - 0.2;
  const fly = ease(ramp(now, T.oneMessage - 0.2, T.oneMessage + 0.6));
  const ring = 1 - ramp(now, T.promise, T.alarm + 0.6);
  const lines = text.match(/.{1,34}(\s|$)/g) ?? [];
  return (
    <Cam04 now={now} keys={[[T.E, 1.0, 960, 540]]} worldW={1920}>
      <Apartment>
        <Ethan x={520} y={905} scale={SC} facing={1} expression={sent ? "neutral" : "worried"} hold={now > T.save ? <HeldPhone /> : undefined} />
        {/* Maya on the couch, her alarm ring */}
        {ring > 0 && <circle cx={1200} cy={905 - (250 - 70) * 1.3} r={140 * (1 + 0.08 * Math.sin(now * 8))} fill="none" stroke={PAL.orange} strokeWidth={14} opacity={0.85 * ring} />}
        <Maya x={1200} y={905} scale={1.3} sitting facing={-1} expression={now > T.alarm ? "happy" : "worried"} hold={<HeldPhone />} />
        <Tag x={520} y={250} text={"\"I'm flooded.\""} s={popAt(now, T.imFlooded) * (1 - ramp(now, T.save, T.save + 0.4))} color={PAL.blue} size={36} />
        <Tag x={520} y={340} text={"\"I'm shutting down.\""} s={popAt(now, T.shuttingDown) * (1 - ramp(now, T.save, T.save + 0.4))} color={PAL.blue} size={36} />
        <Tag x={960} y={120} text="SAVE IT. SEND IT." s={popAt(now, T.save) * (1 - ramp(now, T.myBrain + 1, T.myBrain + 1.4))} color={PAL.coral} size={38} />
        {/* the message */}
        {now > T.myBrain - 0.3 && (
          <g transform={`translate(${860 + 340 * fly} ${240 - 40 * fly}) scale(${popAt(now, T.myBrain - 0.3) * (1 - 0.15 * fly)})`} opacity={1 - ramp(now, T.alarm + 1.4, T.alarm + 2)}>
            <rect x={-330} y={-110} width={660} height={220} rx={34} fill={PAL.blue} {...O} strokeWidth={3} />
            {lines.map((l, i) => (
              <text key={i} x={-300} y={-58 + i * 44} fontFamily={HAND_FONT} fontSize={34} fill={PAL.paper} stroke="none">
                {l}
              </text>
            ))}
            {sent && (
              <text x={300} y={96} textAnchor="end" fontFamily={HAND_FONT} fontSize={24} fill={PAL.paper} stroke="none">
                sent ✓
              </text>
            )}
          </g>
        )}
        {now > T.promise && (
          <g transform={`translate(1460 ${head + 20}) scale(${popAt(now, T.promise)})`}>
            <rect x={-90} y={-36} width={180} height={72} rx={20} fill={PAL.paper} {...O} />
            <g transform="translate(-50 0) scale(0.6)">
              <IconStopwatch k={ramp(now, T.promise, T.promise + 6) * 0.3} />
            </g>
            <text x={30} y={12} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={PAL.navy} stroke="none">
              20 min
            </text>
          </g>
        )}
      </Apartment>
    </Cam04>
  );
};

export const Body6: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const dip = Math.max(...CUTS.map((c) => ramp(now, c - 0.4, c - 0.1) * (1 - ramp(now, c - 0.1, c + 0.25))));
  const S =
    now < T.B - 0.1 ? SceneA : now < T.C - 0.1 ? SceneB : now < T.splash - 0.1 ? SceneC1 : now < T.walk - 0.1 ? SceneC2 : now < T.D - 0.1 ? SceneC3 : now < T.E - 0.1 ? SceneD : SceneE;
  return (
    <Stage04>
      <S now={now} />
      {dip > 0 && <rect x={0} y={0} width={1920} height={1080} fill={PAL.cream} opacity={dip} stroke="none" />}
    </Stage04>
  );
};

export const BODY6_SFX: SfxCue[] = [
  { at: PART6_START + 0.2, name: "whoosh-soft" },
  { at: T.bunker, name: "pop" },
  { at: T.first, name: "ding" },
  { at: T.pulse, name: "pop" },
  { at: T.flooded, name: "pop-small" },
  { at: T.advice, name: "pop" },
  { at: T.twenty, name: "clock-tick", len: 3 },
  { at: T.calmDown, name: "pop-small" },
  { at: T.replaying + 0.4, name: "pop" },
  { at: T.B - 0.3, name: "whoosh" },
  { at: T.equipment, name: "clank" },
  { at: T.magazines, name: "swipe" },
  { at: T.halfHour, name: "pop" },
  { at: T.lower, name: "pop-small" },
  { at: T.kindly, name: "heavenly-shimmer" },
  { at: T.C - 0.3, name: "whoosh" },
  { at: T.C + 1.2, name: "click" },
  { at: T.reset, name: "pop" },
  { at: T.splash - 0.3, name: "whoosh-soft" },
  { at: T.splash, name: "splash" },
  { at: T.dive, name: "pop" },
  { at: T.slows, name: "ding" },
  { at: T.walk - 0.3, name: "whoosh-soft" },
  { at: T.walk, name: "footsteps", len: 2.6 },
  { at: T.dog, name: "woof" },
  { at: T.unclenches, name: "heavenly-shimmer" },
  { at: T.D - 0.3, name: "whoosh" },
  { at: T.photos, name: "pop" },
  { at: T.scaredFaces, name: "pop-small" },
  { at: T.angryWord, name: "click" },
  { at: T.calmedDown, name: "ding" },
  { at: T.brake, name: "pop" },
  { at: T.tame, name: "pop" },
  { at: T.tame + 0.8, name: "pop-small" },
  { at: T.outside + 0.4, name: "pop" },
  { at: T.spiders, name: "pop-small" },
  { at: T.week, name: "ding" },
  { at: T.E - 0.3, name: "whoosh-soft" },
  { at: T.imFlooded, name: "pop-small" },
  { at: T.shuttingDown, name: "pop-small" },
  { at: T.save, name: "pop" },
  { at: T.myBrain, name: "typing", len: 4.5 },
  { at: T.oneMessage - 0.2, name: "whoosh" },
  { at: T.oneMessage + 0.5, name: "notification" },
  { at: T.promise, name: "pop" },
  { at: T.alarm + 0.4, name: "heavenly-shimmer" },
];
