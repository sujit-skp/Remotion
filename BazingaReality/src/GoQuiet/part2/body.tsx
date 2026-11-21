// Part 2 (~1:37 → ~3:23): the 1980s love lab, then flooding inside Ethan's chest.
// A (LoveLab): Gottman & Levenson; the couple walks in and sits; sensors + wires; 15-minute talk; Maya pushes, Ethan freezes;
//   STONEWALLING wall; zoom to the monitor (Ethan's trace goes wild, 100+, stair runner); pull back: ≈85% MEN, anyone.
// B (FloodTank): push into the chest → adrenaline + cortisol pour in; DIFFUSE PHYSIOLOGICAL AROUSAL → FLOODING (Brain in a
//   snorkel); couch = lion; words become flaming arrows; SMUG? ✗; the Brain holds a dam; a leak, plugged with a finger.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, DrOld, DrYoung, Ethan, Maya, NameTag, PAL } from "../lib/cast";
import { Banner, Cam04, CHAIRS, FloodTank, LoveLab, Stage04, Trace } from "../lib/places";
import { BrickWall, HeartBadge, Mark, O, RED, Speech, Tag, ease } from "../lib/props";
import { at, endOf } from "../lib/words";
import { PART1_END } from "../part1/body";

export const PART2_START = PART1_END;
export const PART2_END = (endOf("spill out at once") + at("Which raises a frustrating")) / 2;

const T = {
  start: at("In the 1980s"),
  couples: at("married couples"),
  wired: at("They wired"),
  heartbeat: at("every heartbeat"),
  sweat: at("sweat on their palms"),
  still: at("how still they sat"),
  talk: at("asked each couple"),
  fifteen: at("Fifteen minutes"),
  noScript: at("No script"),
  pattern: at("Before long"),
  leanIn: at("lean in"),
  raise: at("raise their voice"),
  freeze: at("The other would freeze"),
  blank: at("face went blank", at("The other would freeze")),
  away: at("eyes looked away"),
  stopped: at("stopped talking altogether"),
  stonewalling: at("called this stonewalling"),
  stone: at("a stone wall", at("called this stonewalling")),
  monitors: at("looked at the monitors"),
  veryMoment: at("At the very moment"),
  chaos: at("in chaos"),
  shot: at("shot past one hundred"),
  hundred: at("one hundred beats"),
  stairs: at("flight of stairs"),
  stillChair: at("perfectly still"),
  research: at("In Gottman's research"),
  men: at("percent of stonewallers"),
  anyone: at("But anyone can"),
  B: at("Stress hormones"),
  adrenaline: at("adrenaline and cortisol"),
  cortisol: at("cortisol pour"),
  name: at("Gottman's name for this"),
  dpa: at("diffuse physiological arousal"),
  flooding: at("more simply, flooding"),
  floodWord: at("flooding", at("more simply")),
  flooded: at("When you're flooded"),
  livingRoom: at("your living room"),
  predator: at("predator in the tall grass"),
  everyNew: at("Every new sentence"),
  fire: at("incoming fire"),
  deadSilent: at("dead silent"),
  smug: at("being smug"),
  ounce: at("every ounce"),
  dam: at("keep the dam"),
  because: at("Because it feels like"),
  inch: at("even an inch"),
  spill: at("spill out"),
};

// ---------------- A: the love lab ----------------
const SC = 1.25;
const MAYA_X = CHAIRS[0].x + 30;
const ETHAN_X = CHAIRS[1].x - 30;

// Tiny stair-runner icon (centre at x, y).
const Stairs: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly now: number }> = ({ x, y, s, now }) => {
  if (s < 0.01) return null;
  const k = (now * 1.6) % 1;
  const rx = -60 + k * 110;
  const ry = 40 - k * 80;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-110} y={-90} width={220} height={180} rx={22} fill={PAL.paper} {...O} />
      <path d="M -90 70 L -50 70 L -50 40 L -10 40 L -10 10 L 30 10 L 30 -20 L 70 -20 L 70 -50 L 90 -50 L 90 70 Z" fill={PAL.sand} {...O} />
      <g transform={`translate(${rx} ${ry - 30})`} stroke={PAL.ink} strokeWidth={4} strokeLinecap="round" fill="none">
        <circle cx={0} cy={-26} r={8} fill={PAL.paper} strokeWidth={2.2} />
        <path d={`M 0 -18 L -2 4 M -2 4 L ${8 * Math.sin(now * 18)} 20 M -2 4 L ${-8 * Math.sin(now * 18)} 20 M 0 -12 L ${10 * Math.cos(now * 18)} -2 M 0 -12 L ${-10 * Math.cos(now * 18)} -2`} />
      </g>
    </g>
  );
};

const SceneA: React.FC<{ readonly now: number }> = ({ now }) => {
  // the couple walks in, then sits
  const walkK = ease(ramp(now, T.couples - 1.4, T.couples + 1.4));
  const seated = now >= T.couples + 1.4;
  const mx = -200 + (MAYA_X + 200) * walkK;
  const ex = -500 + (ETHAN_X + 500) * walkK;
  const walking = !seated && now > T.couples - 1.4;
  const sensors = ramp(now, T.wired + 0.3, T.wired + 0.9);
  const freeze = now >= T.freeze;
  const wild = ramp(now, T.chaos - 0.4, T.chaos + 0.4);
  const wall = ease(ramp(now, T.stonewalling, T.stonewalling + 2.2));
  const timer = popAt(now, T.fifteen) * (1 - ramp(now, T.monitors - 0.6, T.monitors));
  const secs = Math.max(0, 900 - Math.max(0, now - T.fifteen) * 40);
  const tm = `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(Math.floor(secs % 60)).padStart(2, "0")}`;
  const statOn = now > T.research;
  const chestY = 905 + SC * (-230 + 70);
  const handY = 905 + SC * (-176 + 70);
  const traces = (
    <>
      <text x={14} y={34} fontFamily={TITLE_FONT} fontSize={20} fill={PAL.sky} stroke="none">
        MAYA
      </text>
      <Trace y={70} amp={20} color={PAL.sky} />
      <text x={14} y={128} fontFamily={TITLE_FONT} fontSize={20} fill={PAL.orange} stroke="none">
        ETHAN
      </text>
      <Trace y={176} amp={18 + 42 * wild} color={RED} speed={1 + 1.4 * wild} />
    </>
  );
  return (
    <Cam04
        now={now}
        keys={[
          [PART2_START, 1.0, 960, 540],
          [T.talk, 1.0, 960, 540],
          [T.pattern + 0.5, 1.1, 860, 590],
          [T.stone + 1.2, 1.1, 860, 590],
          [T.monitors + 0.6, 1.0, 960, 540],
        ]}
      >
      <LoveLab traces={traces}>
        <g opacity={1 - ramp(now, T.talk, T.talk + 0.5)}>
          <Banner x={760} y={140} text="1980s · GOTTMAN & LEVENSON" />
        </g>
        {/* scientists */}
        <DrOld x={1290} y={905} scale={1.15} facing={-1} expression="happy" leftArm={now < T.wired ? 130 + Math.sin(now * 6) * 12 : 14} />
        <g opacity={1 - ramp(now, T.talk, T.talk + 0.5)}>
          <NameTag x={1290} y={440} name="GOTTMAN" font={HAND_FONT} />
          <NameTag x={1800} y={455} name="LEVENSON" font={HAND_FONT} />
        </g>
        {now < T.talk + 2.2 && (
          <DrYoung
            x={1845 + 400 * ease(ramp(now, T.talk + 0.3, T.talk + 2.1))}
            y={905}
            scale={1.1}
            facing={now > T.talk + 0.3 ? 1 : -1}
            expression="neutral"
            walkPhase={now > T.talk + 0.3 ? now * 7 : undefined}
          />
        )}
        {/* wires to the cart */}
        {sensors > 0 && (
          <g opacity={sensors} fill="none" strokeLinecap="round">
            {[MAYA_X + 40, ETHAN_X - 40].map((x, i) => (
              <path key={i} d={`M ${x} ${i ? chestY + 10 : handY} Q ${x + (i ? -60 : 60)} 900 ${900 + i * 200} 880 T 1420 760`} stroke={PAL.navy} strokeWidth={4} />
            ))}
          </g>
        )}
        {/* the couple */}
        {seated ? (
          <>
            <Maya x={MAYA_X} y={905} scale={SC} sitting facing={1} expression={now > T.leanIn ? "angry" : "neutral"} leftArm={now > T.leanIn && now < T.freeze ? 40 + Math.sin(now * 4) * 10 : 14} rightArm={now > T.leanIn && now < T.freeze ? 70 + Math.sin(now * 4 + 1) * 10 : 14} />
            <Ethan x={ETHAN_X} y={905} scale={SC} sitting facing={-1} expression={freeze ? "neutral" : "neutral"} crossedArms={freeze} />
          </>
        ) : (
          <>
            <Maya x={mx} y={905} scale={SC} facing={1} expression="neutral" walkPhase={walking ? now * 7 : undefined} />
            <Ethan x={ex} y={905} scale={SC} facing={1} expression="neutral" walkPhase={walking ? now * 7 + 1 : undefined} />
          </>
        )}
        {/* sensors: chest straps + Maya's finger clip */}
        {seated && sensors > 0 && (
          <g opacity={sensors}>
            {[MAYA_X, ETHAN_X].map((x) => (
              <rect key={x} x={x - 44} y={chestY - 6} width={88} height={13} rx={5} fill={PAL.ink} opacity={0.75} stroke="none" />
            ))}
            <rect x={MAYA_X + 30} y={handY - 10} width={22} height={18} rx={5} fill="#8d99ae" {...O} />
          </g>
        )}
        {/* sweat drop */}
        {now > T.sweat && now < T.talk && (
          <path transform={`translate(${MAYA_X + 70} ${handY - 60}) scale(${popAt(now, T.sweat)})`} d="M 0 -26 Q 18 4 0 14 Q -18 4 0 -26 Z" fill={PAL.sky} {...O} />
        )}
        {/* 15-minute timer + No script */}
        {timer > 0.01 && (
          <g transform={`translate(810 290) scale(${timer})`}>
            <rect x={-130} y={-50} width={260} height={100} rx={26} fill={PAL.paper} {...O} />
            <circle cx={-80} cy={0} r={30} fill={PAL.sky} {...O} />
            <path d={`M -80 0 L ${-80 + Math.sin(now * 2) * 20} ${-Math.cos(now * 2) * 20}`} stroke={PAL.ink} strokeWidth={4} strokeLinecap="round" />
            <text x={30} y={16} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill={PAL.navy} stroke="none">
              {tm}
            </text>
          </g>
        )}
        <Tag x={810} y={390} text="NO SCRIPT" s={popAt(now, T.noScript) * (1 - ramp(now, T.pattern, T.pattern + 0.4))} color={PAL.coral} size={32} rot={-3} />
        {/* Maya pushes */}
        <Speech x={500} y={420} text="!" tx={MAYA_X + 10} ty={560} s={now > T.raise && now < T.freeze + 0.3 ? popAt(now, T.raise) * (1 + 0.06 * Math.sin(now * 12)) : 0} size={60} fill={PAL.paper} color={RED} />
        {/* Ethan freezes */}
        <Tag x={1060} y={430} text="OUTSIDE: CALM" s={popAt(now, T.blank) * (1 - ramp(now, T.monitors - 0.4, T.monitors))} color={PAL.blue} size={32} />
        <BrickWall x0={900} x1={1225} y0={500} y1={905} build={wall} opacity={1 - ramp(now, T.research + 0.4, T.research + 1.2) * 0.6} />
        <Tag x={1060} y={500} text="STONEWALLING" s={popAt(now, T.stonewalling + 0.5) * (1 - ramp(now, T.monitors - 0.4, T.monitors))} color={PAL.navy} size={34} rot={2} />
        {/* the monitor, blown up as a callout card above everyone */}
        {now > T.monitors - 0.2 && (
          <g opacity={1 - ramp(now, T.research - 0.3, T.research + 0.2)}>
            <path d="M 1430 380 L 1290 300" stroke={PAL.ink} strokeWidth={3} strokeDasharray="10 8" opacity={popAt(now, T.monitors)} />
            <g transform={`translate(860 280) scale(${popAt(now, T.monitors)})`}>
              <rect x={-420} y={-170} width={840} height={340} rx={30} fill="#c9c2b0" {...O} strokeWidth={3} />
              <rect x={-390} y={-140} width={780} height={280} rx={20} fill="#1f2a2a" {...O} />
              <g transform="translate(-380 -150) scale(2.55 1.25)">
                <Trace y={70} amp={20} color={PAL.sky} />
                <Trace y={176} amp={18 + 42 * wild} color={RED} speed={1 + 1.4 * wild} />
              </g>
              <text x={-360} y={-100} fontFamily={TITLE_FONT} fontSize={30} fill={PAL.sky} stroke="none">
                MAYA
              </text>
              <text x={-360} y={34} fontFamily={TITLE_FONT} fontSize={30} fill={PAL.orange} stroke="none">
                ETHAN
              </text>
            </g>
          </g>
        )}
        <HeartBadge x={1560} y={250} s={popAt(now, T.shot) * (1 - ramp(now, T.research, T.research + 0.4))} text={now > T.hundred ? "100+" : String(Math.round(72 + 28 * ramp(now, T.shot, T.hundred)))} hot={now > T.hundred} />
        <Stairs x={1560} y={480} s={popAt(now, T.stairs) * (1 - ramp(now, T.research, T.research + 0.4))} now={now} />
        <Tag x={1560} y={620} text="SITTING STILL" s={popAt(now, T.stillChair) * (1 - ramp(now, T.research, T.research + 0.4))} color={PAL.blue} size={28} />
        {/* the stat */}
        {statOn && (
          <g transform={`translate(1060 300) scale(${popAt(now, T.men)})`}>
            <rect x={-230} y={-70} width={460} height={140} rx={26} fill={PAL.paper} {...O} />
            <text x={-20} y={22} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill={PAL.navy} stroke="none">
              ≈ 85%
            </text>
            <text x={150} y={20} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={PAL.blue} stroke="none">
              MEN
            </text>
            <text x={0} y={-80} textAnchor="middle" fontFamily={HAND_FONT} fontSize={28} fill={PAL.ink} stroke="none">
              of stonewallers (Gottman)
            </text>
          </g>
        )}
        <Tag x={1060} y={430} text="ANYONE CAN DO IT" s={popAt(now, T.anyone)} color={PAL.coral} size={34} />
      </LoveLab>
    </Cam04>
  );
};

// ---------------- B: inside — the flood tank ----------------
// A small lion head in tall grass (for "predator in the tall grass").
const Lion: React.FC = () => (
  <g>
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <circle key={i} cx={Math.cos(a) * 44} cy={Math.sin(a) * 44} r={20} fill={PAL.orange} {...O} />;
    })}
    <circle r={40} fill={PAL.mustard} {...O} />
    <circle cx={-14} cy={-6} r={4.5} fill={PAL.ink} />
    <circle cx={14} cy={-6} r={4.5} fill={PAL.ink} />
    <path d="M -8 10 L 8 10 L 0 18 Z" fill={PAL.ink} />
    {[-50, -25, 0, 25, 50].map((gx) => (
      <path key={gx} d={`M ${gx - 10} 70 L ${gx} 30 L ${gx + 10} 70 Z`} fill={PAL.sage} {...O} />
    ))}
  </g>
);
const Couch: React.FC = () => (
  <g>
    <rect x={-70} y={-30} width={140} height={50} rx={14} fill={PAL.orange} {...O} />
    <rect x={-80} y={10} width={160} height={36} rx={12} fill={PAL.orange} {...O} />
    <rect x={-92} y={-4} width={26} height={52} rx={10} fill="#d98845" {...O} />
    <rect x={66} y={-4} width={26} height={52} rx={10} fill="#d98845" {...O} />
  </g>
);

const SceneB: React.FC<{ readonly now: number }> = ({ now }) => {
  const water = 0.25 + 0.3 * ease(ramp(now, T.B, T.floodWord + 0.5));
  const brainX = 820;
  // hormone particles falling into the tank
  const parts = Array.from({ length: 18 }, (_, i) => {
    const t0 = T.adrenaline + (i % 9) * 0.32;
    const k = ramp(now, t0, t0 + 1.4);
    if (k <= 0 || k >= 1) return null;
    const x = 420 + ((i * 137) % 1100);
    const y = 200 + k * (900 - water * 640 - 200);
    return <circle key={i} cx={x} cy={y} r={11} fill={i % 2 ? PAL.orange : PAL.plum} {...O} />;
  });
  const labelDpa = popAt(now, T.dpa) * (1 - ramp(now, T.floodWord - 0.2, T.floodWord));
  const labelFlood = popAt(now, T.floodWord) * (1 - ramp(now, T.flooded + 0.3, T.flooded + 0.7));
  const cmp = popAt(now, T.livingRoom - 0.4) * (1 - ramp(now, T.everyNew - 0.4, T.everyNew));
  const damOn = now > T.dam - 0.4;
  const dam = ease(ramp(now, T.dam - 0.4, T.dam + 0.4));
  const leak = now > T.inch;
  const plug = now > T.spill;
  const snorkel = now > T.floodWord && !damOn;
  return (
    <Cam04
        now={now}
        keys={[
          [T.B, 1.0, 960, 540],
          [T.dam, 1.0, 960, 540],
        ]}
      >
      <FloodTank water={damOn ? 0.45 : water} gauge={0.4 + 0.55 * ramp(now, T.B, T.fire)}>
        {parts}
        {/* behind the dam: higher water on the left */}
        {damOn && <rect x={302} y={420 + (1 - dam) * 300} width={1100 - 302} height={938 - 420 - (1 - dam) * 300} fill="#4a8fbb" opacity={0.85} stroke="none" />}
        {damOn && (
          <g>
            <rect x={1080} y={380 + (1 - dam) * 400} width={50} height={560 - (1 - dam) * 400} fill={PAL.wood} {...O} />
            {[480, 600, 720, 840].map((py) => (
              <path key={py} d={`M 1082 ${py} L 1128 ${py}`} stroke={PAL.woodDark} strokeWidth={4} opacity={dam} />
            ))}
            {leak && (
              <g>
                <path d="M 1108 640 L 1118 652 L 1110 664" stroke={PAL.ink} strokeWidth={3} fill="none" />
                {!plug && <path d={`M 1130 650 Q ${1180 + Math.sin(now * 30) * 4} 640 1230 700`} stroke="#5fa8d3" strokeWidth={10} fill="none" strokeLinecap="round" />}
              </g>
            )}
          </g>
        )}
        <Brain
          x={damOn ? 1290 : brainX}
          y={damOn ? 905 : 880}
          scale={1.15}
          mood={now > T.everyNew ? "scared" : "worried"}
          leftArm={damOn ? (plug ? 100 : 80) : 140 + Math.sin(now * 5) * 10}
          rightArm={damOn ? 30 : 140 - Math.sin(now * 5) * 10}
        />
        {/* snorkel + clipboard while flooding */}
        {snorkel && (
          <g transform={`translate(${brainX} 880) scale(1.15)`}>
            <path d="M 34 -150 L 70 -150 L 70 -310" fill="none" stroke={PAL.ink} strokeWidth={14} strokeLinecap="round" />
            <path d="M 34 -150 L 70 -150 L 70 -310" fill="none" stroke={PAL.mustard} strokeWidth={9} strokeLinecap="round" />
            <rect x={-46} y={-198} width={92} height={32} rx={14} fill={PAL.sky} fillOpacity={0.4} {...O} />
            <g transform="translate(-150 -110) rotate(-12)">
              <rect x={-36} y={-46} width={72} height={92} rx={8} fill={PAL.wood} {...O} />
              <rect x={-28} y={-34} width={56} height={72} rx={4} fill={PAL.paper} {...O} />
              <path d="M -18 -16 L 18 -16 M -18 0 L 12 0 M -18 16 L 16 16" stroke={PAL.navy} strokeWidth={3} />
            </g>
          </g>
        )}
        {/* hormone labels */}
        <Tag x={560} y={280} text="ADRENALINE" s={popAt(now, T.adrenaline) * (1 - ramp(now, T.dpa - 0.3, T.dpa))} color={PAL.orange} size={34} />
        <Tag x={1180} y={280} text="CORTISOL" s={popAt(now, T.cortisol) * (1 - ramp(now, T.dpa - 0.3, T.dpa))} color={PAL.plum} size={34} />
        <Tag x={960} y={290} text="DIFFUSE PHYSIOLOGICAL AROUSAL" s={labelDpa} color={PAL.navy} size={38} />
        <Tag x={960} y={290} text="= FLOODING" s={labelFlood} color={PAL.blue} size={64} />
        {/* couch = lion */}
        {cmp > 0.01 && (
          <g transform={`translate(960 360) scale(${cmp})`}>
            <rect x={-330} y={-120} width={660} height={240} rx={30} fill={PAL.paper} {...O} strokeWidth={3} />
            <g transform="translate(-190 -10)">
              <Couch />
            </g>
            <text x={-190} y={95} textAnchor="middle" fontFamily={HAND_FONT} fontSize={30} fill={PAL.ink} stroke="none">
              tough talk
            </text>
            <text x={0} y={22} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={80} fill={RED} stroke="none">
              =
            </text>
            <g transform={`translate(190 -20) scale(${popAt(now, T.predator)})`}>
              <Lion />
            </g>
            <text x={190} y={95} textAnchor="middle" fontFamily={HAND_FONT} fontSize={30} fill={PAL.ink} stroke="none">
              predator
            </text>
          </g>
        )}
        {/* words → flaming arrows hitting the glass */}
        {now > T.everyNew &&
          now < T.deadSilent &&
          [0, 1, 2, 3].map((i) => {
            const t0 = T.everyNew + 0.6 + i * 0.9;
            const k = ramp(now, t0, t0 + 0.7);
            if (k <= 0) return null;
            const y = 330 + i * 110;
            const x = 180 + k * 420;
            const isArrow = now > T.fire - 0.3 || k > 0.5;
            const hit = k >= 1;
            return (
              <g key={i} opacity={1 - ramp(now, t0 + 1.4, t0 + 1.9)}>
                {isArrow ? (
                  <g transform={`translate(${x} ${y}) scale(1.7)`}>
                    <path d="M -110 0 L -10 0" stroke={PAL.ink} strokeWidth={7} />
                    <path d="M -110 0 L -10 0" stroke={PAL.wood} strokeWidth={4} />
                    <path d="M -10 -10 L 14 0 L -10 10 Z" fill="#8d99ae" {...O} />
                    <path d={`M -110 0 Q -140 ${-14 + Math.sin(now * 25) * 4} -170 0 Q -140 ${14 - Math.sin(now * 25) * 4} -110 0 Z`} fill={PAL.orange} {...O} />
                  </g>
                ) : (
                  <Speech x={x - 40} y={y} text="blah blah" tx={x - 140} ty={y + 50} size={38} />
                )}
                {hit && <circle cx={x + 24} cy={y} r={20 + 30 * ramp(now, t0 + 0.7, t0 + 1.1)} fill="none" stroke={PAL.orange} strokeWidth={5} opacity={1 - ramp(now, t0 + 0.7, t0 + 1.1)} />}
              </g>
            );
          })}
        <Tag x={960} y={300} text="SMUG?" s={popAt(now, T.smug) * (1 - ramp(now, T.dam - 0.6, T.dam - 0.2))} color={PAL.navy} size={44} />
        <Mark x={1075} y={275} ok={false} s={popAt(now, T.smug + 0.5) * (1 - ramp(now, T.dam - 0.6, T.dam - 0.2))} />
        <Tag x={700} y={330} text="HOLDING THE DAM" s={popAt(now, T.dam + 0.3) * (1 - ramp(now, T.because, T.because + 0.4))} color={PAL.blue} size={34} />
      </FloodTank>
    </Cam04>
  );
};

export const Body2: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  // into Ethan's chest: the camera dives at the end of A, a navy dip, then the tank
  const dip = ramp(now, T.B - 0.55, T.B - 0.15) * (1 - ramp(now, T.B - 0.15, T.B + 0.35));
  const dive = ease(ramp(now, T.B - 0.9, T.B - 0.15));
  return (
    <Stage04>
      {now < T.B - 0.15 ? (
        <g transform={`translate(${ETHAN_X} ${700}) scale(${1 + dive * 1.6}) translate(${-ETHAN_X} -700)`}>
          <SceneA now={now} />
        </g>
      ) : (
        <SceneB now={now} />
      )}
      {dip > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#2c3e57" opacity={dip} stroke="none" />}
    </Stage04>
  );
};

export const BODY2_SFX: SfxCue[] = [
  { at: PART2_START + 0.15, name: "whoosh" },
  { at: T.start + 0.4, name: "pop-small" },
  { at: T.couples - 1.3, name: "footsteps", len: 2.6 },
  { at: T.wired + 0.3, name: "click" },
  { at: T.wired + 0.6, name: "click" },
  { at: T.heartbeat, name: "notification" },
  { at: T.sweat, name: "drip" },
  { at: T.fifteen, name: "pop" },
  { at: T.fifteen + 0.3, name: "clock-tick", len: 1.5 },
  { at: T.noScript, name: "pop-small" },
  { at: T.raise, name: "pop" },
  { at: T.blank, name: "pop-small" },
  { at: T.stonewalling, name: "stone-grind", len: 2, gain: 0.6 },
  { at: T.stonewalling + 0.5, name: "pop-small" },
  { at: T.monitors, name: "whoosh-soft" },
  { at: T.chaos, name: "glitch", len: 0.8 },
  { at: T.shot, name: "pop" },
  { at: T.hundred, name: "ding" },
  { at: T.stairs, name: "footsteps", len: 1.4 },
  { at: T.stillChair, name: "pop-small" },
  { at: T.research + 0.1, name: "whoosh-soft" },
  { at: T.men, name: "pop" },
  { at: T.anyone, name: "pop-small" },
  { at: T.B - 0.8, name: "whoosh" },
  { at: T.B, name: "bubbles", len: 1.5 },
  { at: T.adrenaline, name: "drip" },
  { at: T.cortisol, name: "drip1" },
  { at: T.dpa, name: "pop" },
  { at: T.floodWord, name: "ding" },
  { at: T.floodWord + 0.2, name: "gurgle", len: 1.4 },
  { at: T.livingRoom - 0.4, name: "pop" },
  { at: T.predator, name: "roar-synth", len: 1.2, gain: 0.45 },
  { at: T.everyNew + 0.6, name: "swipe" },
  { at: T.everyNew + 1.5, name: "swipe" },
  { at: T.everyNew + 2.4, name: "swipe" },
  { at: T.fire, name: "fire-synth", len: 1.2 },
  { at: T.smug, name: "pop-small" },
  { at: T.smug + 0.5, name: "click" },
  { at: T.dam - 0.3, name: "creak", len: 1.2 },
  { at: T.dam + 0.3, name: "pop-small" },
  { at: T.inch, name: "spray", len: 1 },
  { at: T.spill, name: "squeak" },
];
