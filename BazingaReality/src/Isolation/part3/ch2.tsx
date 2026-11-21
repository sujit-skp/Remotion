// Story 09 · Ch 2 "Your reality" (start): "In the early 1950s, at McGill…" → "Then the patterns turned into scenes."
// (346.5 → 487.75 s = the end of Part 3; Part 4 continues in the same McGill shot). Script: script-beats.md Ch 2.
//  H  McGILL (3600 world, one SafeShot camera): corridor — Donald Hebb name-tagged (no free photo); "fire together, wire
//     together" card; Ethan (1950s sweater) reads the $20 A DAY flyer; FUNDED BY: DEFENCE RESEARCH BOARD → glide through
//     the observation room (Woodburn Heron) into the cubicle: Ethan on the cot, frosted goggles (round inset = his view),
//     cardboard cuffs, U-pillow, the air-conditioner hum (NOTHING TO NOTICE) → asleep, then awake with nothing to do → thoughts slide apart →
//     16 x 14 = ? → the ghost talk from the speaker → "afraid of ghosts, late at night" (Hebb) → QUIT AFTER 2–3 DAYS →
//     HEALTHY · PAID WELL · FREE TO LEAVE → the inset flickers: dots · lines · wallpaper · scenes.
// Facts: review.md (Hebb, Heron, Bexton & Scott 1954; $20 a day; Defence Research Board; Hebb's ghost quote).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { CH1_END } from "../part2/ch1b";
import { Chip, Svg, ThoughtCloud } from "../lib/bits";
import { DrMan, Ethan, Hebb, NameTag, PAL } from "../lib/cast";
import { HostLive } from "../lib/host";
import { FEET, MCGILL, MCGILL_W, McGill, O } from "../lib/places";
import { EraBadge, HandCaption, Txt } from "../lib/ui";
import { CamKey, SafeShot } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const A0 = CH1_END;
const T = {
  early: at("In the early 1950s", A0),
  hebb: at("Donald Hebb", A0),
  better: at("Hebb is better known", A0),
  fire: at("cells that fire together", A0),
  fireEnd: endOf("wire together", A0),
  later: at("The catchphrase came later", A0),
  paid: at("Students were paid", A0),
  lie: at("Lie on a bed", A0),
  rest: at("Rest", A0),
  collect: at("Collect the money", A0),
  wrong: at("What could go wrong", A0),
  funded: at("The study was funded", A0),
  govts: at("Governments wanted to know", A0),
  students: at("Hebb's students, including", A0),
  heron: at("Woodburn Heron", A0),
  volunteer: at("The volunteer lay on a bed", A0),
  goggles: at("frosted goggles", A0),
  tubes: at("Cardboard tubes covered", A0),
  pillow: at("U-shaped pillow", A0),
  hum: at("the steady hum", A0),
  boring: at("the most boring room", A0),
  notDark: at("Not dark", A0),
  empty: at("Just empty of anything", A0),
  loved: at("At first, the students loved", A0),
  slept: at("They slept", A0),
  classes: at("They thought about their classes", A0),
  woke: at("Then they woke up", A0),
  nothing: at("And there was nothing to do", A0),
  hard: at("Many found it hard", A0),
  drifted: at("Their minds drifted", A0),
  tested: at("When the team tested them", A0),
  worse: at("they did worse than usual", A0),
  strangest: at("Then came the strangest test", A0),
  talk: at("a recorded talk", A0),
  ghosts: at("ghosts and poltergeists", A0),
  landed: at("After all that time", A0),
  afraid: at("afraid of ghosts", A0),
  afraidEnd: endOf("late at night", A0),
  quit: at("Most volunteers quit", A0),
  week: at("almost nobody lasted a week", A0),
  prisoners: at("Remember, these weren't prisoners", A0),
  healthy: at("They were healthy", A0),
  paidWell: at("they were paid well", A0),
  leave: at("they could leave whenever", A0),
  couldnt: at("They still couldn't take it", A0),
  seeing: at("many of them were seeing things", A0),
  simply: at("It usually began simply", A0),
  dots: at("Dots of light", A0),
  lines: at("Then lines", A0),
  wallpaper: at("Then patterns like wallpaper", A0),
  scenes: at("Then the patterns turned into scenes", A0),
  oneStudent: at("One student saw", A0),
};
export const PART3_END = T.oneStudent - 0.25;
export const CH2A_END = PART3_END;

// ================================================================ the McGill shot
export const MG_KEYS: readonly CamKey[] = [
  [A0, 1, 960, 540],
  [T.students, 1, 960, 540],
  [T.heron + 0.4, 1, 1560, 540],
  [T.volunteer - 0.5, 1, 1560, 540],
  [T.volunteer + 1.0, 1, 2640, 540],
];
const toScreen = (x: number, y: number, fx = 2640) => ({ x: x - fx + 960, y });
// Ethan in the corridor (walks in on "Students were paid", reads the flyer, then walks through the door on "Hebb's students")
const ETH = { in0: T.paid - 0.2, in1: T.paid + 2.6, xIn: 2100, xRead: 780, out0: T.students - 0.8, out1: T.students + 0.2, xDoor: MCGILL.door };
const ethanCorridor = (now: number) => {
  if (now < ETH.in1) {
    const k = clamp01((now - ETH.in0) / (ETH.in1 - ETH.in0));
    return { x: lerp(ETH.xIn, ETH.xRead, smooth(k)), walk: k > 0 && k < 1 ? (now - ETH.in0) * 9 : undefined, facing: -1 as const, o: 1 };
  }
  const k = clamp01((now - ETH.out0) / (ETH.out1 - ETH.out0));
  return { x: lerp(ETH.xRead, ETH.xDoor, smooth(k)), walk: k > 0 && k < 1 ? (now - ETH.out0) * 9 : undefined, facing: 1 as const, o: 1 - smooth(ramp(now, ETH.out1 - 0.3, ETH.out1)) };
};
// Trump: in the observation room until the glide, then pops into the cubicle
// Heron stands far enough left that no part of him shows in the cubicle shot (view starts at world 1680)
const HERON_X = MCGILL.desk - 20;
const HOST_HOP = { out: T.heron + 0.2, in: T.volunteer + 1.2 };
const COT_HEAD = { x: MCGILL.cot + 300, y: FEET - 205 }; // rotation centre of the lying Ethan
const ETHAN_HEAD = toScreen(MCGILL.cot - 120, FEET - 215); // his head on the pillow, on screen (camera at the cubicle)

/** The round "his view" inset (screen space): frosted white, then dots → lines → wallpaper → a rolling strip. */
const GoggleView: React.FC<{ readonly now: number; readonly x: number; readonly y: number; readonly r: number; readonly p: number }> = ({ now, x, y, r, p }) => {
  const frame = useCurrentFrame();
  if (p <= 0.01) return null;
  const flicker = now > T.seeing ? 0.85 + 0.15 * Math.sin(frame * 1.7) : 1;
  const dots = smooth(ramp(now, T.dots, T.dots + 0.5));
  const lines = smooth(ramp(now, T.lines, T.lines + 0.5));
  const paper = smooth(ramp(now, T.wallpaper, T.wallpaper + 0.6));
  const roll = Math.max(0, now - T.scenes) * 160;
  const id = "goggle-clip";
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.5)}>
      <defs>
        <clipPath id={id}>
          <circle cx={0} cy={0} r={r} />
        </clipPath>
      </defs>
      <circle cx={0} cy={0} r={r + 12} fill={PAL.navy} {...O} strokeWidth={3} />
      <g clipPath={`url(#${id})`}>
        <rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#f4f7fb" opacity={flicker} />
        <rect x={-r} y={-r} width={2 * r} height={2 * r} fill="#dfe8f3" opacity={0.6 * (1 - flicker)} />
        {dots > 0 &&
          Array.from({ length: 22 }, (_, k) => (
            <circle key={k} cx={((k * 97) % (2 * r)) - r} cy={((k * 61) % (2 * r)) - r} r={6} fill={[PAL.mustard, PAL.sky, PAL.coral][k % 3]} opacity={dots * (0.5 + 0.5 * Math.sin(frame / 5 + k))} />
          ))}
        {lines > 0 && (
          <g opacity={lines} stroke={PAL.blue} strokeWidth={4}>
            {[-2, -1, 0, 1, 2].map((k) => (
              <path key={k} d={`M ${-r} ${k * (r / 2.5)} L ${r} ${k * (r / 2.5)} M ${k * (r / 2.5)} ${-r} L ${k * (r / 2.5)} ${r}`} />
            ))}
          </g>
        )}
        {paper > 0 && (
          <g opacity={paper} transform={`translate(0 ${-(roll % 80)})`}>
            {Array.from({ length: 49 }, (_, k) => {
              const cx = ((k % 7) - 3) * 60;
              const cy = (Math.floor(k / 7) - 3) * 80;
              return <path key={k} d={`M ${cx} ${cy - 18} L ${cx + 14} ${cy} L ${cx} ${cy + 18} L ${cx - 14} ${cy} Z`} fill={[PAL.coral, PAL.teal, PAL.mustard][k % 3]} stroke={INK} strokeWidth={1.5} />;
            })}
          </g>
        )}
        {roll > 0 && (
          // the pattern starts to roll like a film strip
          <g>
            <rect x={-r} y={-r} width={34} height={2 * r} fill={INK} opacity={0.85} />
            <rect x={r - 34} y={-r} width={34} height={2 * r} fill={INK} opacity={0.85} />
            {Array.from({ length: 8 }, (_, k) => (
              <g key={k}>
                <rect x={-r + 9} y={((k * 60 + roll) % (2 * r + 60)) - r - 30} width={16} height={22} rx={3} fill={PAL.paper} />
                <rect x={r - 25} y={((k * 60 + roll) % (2 * r + 60)) - r - 30} width={16} height={22} rx={3} fill={PAL.paper} />
              </g>
            ))}
          </g>
        )}
      </g>
      <Txt x={0} y={r + 50} t="HIS VIEW" size={26} color={PAL.navy} />
    </g>
  );
};

const McGillScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const ec = ethanCorridor(now);
  const onCot = now > T.volunteer - 0.6;
  const cuffs = now > T.tubes + 0.2;
  const asleep = now > T.slept && now < T.woke;
  const hostIn = popAt(now, HOST_HOP.in);
  const hostOut = 1 - smooth(ramp(now, HOST_HOP.out, HOST_HOP.out + 0.35));
  const insetR = lerp(140, 190, smooth(ramp(now, T.seeing, T.seeing + 0.8)));
  const crackle = now > T.strangest && now < T.landed;
  const ghostK = smooth(ramp(now, T.talk + 0.3, T.ghosts + 0.6));
  const speaker = { x: MCGILL.cubWin + 200, y: 200 };
  return (
    <AbsoluteFill>
      <Svg>
        <SafeShot now={now} keys={MG_KEYS} worldW={MCGILL_W}>
          <McGill hum={smooth(ramp(now, T.hum, T.hum + 0.6))} flyer="$20 A DAY">
            {/* the flyer glows on "paid twenty dollars" */}
            {now > T.paid && now < T.funded && <rect x={MCGILL.board + 10} y={300} width={190} height={230} fill="#fff27a" opacity={0.25 + 0.15 * Math.sin(frame / 4)} stroke="none" />}
            <Hebb x={1160} y={FEET} scale={1.4} facing={-1} expression={now > T.wrong ? "smug" : "neutral"} leftArm={14} rightArm={30} />
            {now > T.hebb + 0.2 && now < T.students && (
              <g transform={`translate(1160 290) scale(${Math.min(1.06, popAt(now, T.hebb + 0.2))}) translate(-1160 -290)`}>
                <NameTag x={1160} y={290} name="Donald Hebb" sub="psychologist · McGill" />
              </g>
            )}
            {ec.o > 0.01 && <Ethan x={ec.x} y={FEET} scale={1.4} outfit="sweater" facing={ec.facing} expression={now > T.paid + 1 ? "grin" : "happy"} walkPhase={ec.walk} leftArm={14} rightArm={now > T.lie && now < T.funded ? 70 : 14} opacity={ec.o} />}
            {/* dollar signs over the delighted Ethan */}
            {now > T.paid + 1.2 && now < T.funded &&
              [0, 1, 2].map((k) => {
                const u = ((now - T.paid - 1.2) * 0.6 + k / 3) % 1;
                return (
                  <g key={k} opacity={1 - u}>
                    <Txt x={ETH.xRead - 60 + k * 60} y={330 - u * 140} t="$" size={56} color="#3f8a5f" />
                  </g>
                );
              })}
            <DrMan x={HERON_X} y={FEET} scale={1.4} facing={1} expression="neutral" leftArm={14} rightArm={40} />
            {now > T.heron && now < T.volunteer + 0.2 && (
              <g transform={`translate(${HERON_X} 280) scale(${Math.min(1.06, popAt(now, T.heron))}) translate(${-HERON_X} -280)`}>
                <NameTag x={HERON_X} y={280} name="Woodburn Heron" sub="Hebb's student" />
              </g>
            )}
            {onCot && (
              <g transform={`rotate(-90 ${COT_HEAD.x} ${COT_HEAD.y})`} opacity={smooth(ramp(now, T.volunteer - 0.6, T.volunteer - 0.2))}>
                <Ethan x={COT_HEAD.x} y={COT_HEAD.y} scale={1.3} outfit="sweater" goggles cuffs={cuffs} expression={asleep ? "asleep" : now > T.hard ? "worried" : now > T.woke ? "neutral" : "blissful"} leftArm={8} rightArm={8} />
              </g>
            )}
            {/* the U-shaped pillow gets a dashed ring */}
            {now > T.pillow && now < T.boring && (
              <ellipse cx={MCGILL.cot - 280} cy={FEET - 210} rx={110} ry={70} fill="none" stroke={PAL.orange} strokeWidth={6} strokeDasharray="14 10" opacity={smooth(ramp(now, T.pillow, T.pillow + 0.3))} />
            )}
            {/* the speaker crackles; a cartoon ghost wobbles out of it */}
            {crackle &&
              [0, 1, 2].map((k) => {
                const u = (frame / 20 + k / 3) % 1;
                return <circle key={k} cx={speaker.x} cy={speaker.y} r={50 + u * 70} fill="none" stroke={PAL.blue} strokeWidth={4} opacity={1 - u} />;
              })}
            {ghostK > 0 && now < T.landed + 0.4 && (
              <g transform={`translate(${lerp(speaker.x, speaker.x + 260, ghostK)} ${lerp(speaker.y, speaker.y + 110, ghostK) + Math.sin(frame / 6) * 8})`} opacity={ghostK * (1 - smooth(ramp(now, T.landed, T.landed + 0.4)))}>
                <path d="M -40 40 L -40 -10 Q -40 -50 0 -50 Q 40 -50 40 -10 L 40 40 L 26 28 L 13 40 L 0 28 L -13 40 L -26 28 Z" fill={PAL.paper} {...O} />
                <circle cx={-14} cy={-14} r={6} fill={INK} />
                <circle cx={14} cy={-14} r={6} fill={INK} />
              </g>
            )}
            <HostLive now={now} x={140} y={FEET} scale={0.66} mood={now > T.wrong ? "thinking" : "happy"} opacity={hostOut} />
            {hostIn > 0.01 && <HostLive now={now} x={2380} y={FEET} scale={0.64 * Math.min(1.08, hostIn)} mood={now > T.seeing ? "surprised" : now > T.strangest ? "worried" : "happy"} />}
          </McGill>
        </SafeShot>

        <EraBadge text="EARLY 1950s · McGILL, MONTREAL" pop={smooth(ramp(now, T.early + 0.2, T.early + 0.6))} />
        {/* corridor overlays (camera at the corridor: screen x = world x − 880 + 960) */}
        {now > T.better && now < T.paid && (
          <g transform={`translate(520 400) scale(${Math.min(1.06, popAt(now, T.better))}) translate(-520 -250)`} opacity={1 - smooth(ramp(now, T.paid - 0.4, T.paid))}>
            <rect x={240} y={100} width={560} height={300} rx={20} fill={PAL.paper} {...O} strokeWidth={3} />
            {[
              { x: 380, c: PAL.coral },
              { x: 660, c: PAL.teal },
            ].map((n, k) => (
              <g key={k} {...O}>
                {[-1, 0, 1].map((d) => (
                  <path key={d} d={`M ${n.x} 200 L ${n.x + (k ? 50 : -50)} ${200 + d * 40}`} strokeWidth={4} />
                ))}
                <circle cx={n.x} cy={200} r={34} fill={n.c} strokeWidth={3} />
                {now > T.fire && <circle cx={n.x} cy={200} r={34 + ((now * 60) % 30)} fill="none" stroke={PAL.mustard} strokeWidth={4} opacity={1 - ((now * 60) % 30) / 30} />}
              </g>
            ))}
            <path d={`M 414 200 L ${lerp(414, 626, smooth(ramp(now, T.fire + 0.6, T.fireEnd)))} 200`} stroke={PAL.mustard} strokeWidth={12} strokeLinecap="round" />
            <HandCaption now={now} text="fire together, wire together" start={T.fire} end={T.fireEnd} x={520} y={340} size={40} light={false} />
          </g>
        )}
        <Chip x={1700} y={160} t="LIE ON A BED" p={popAt(now, T.lie) * (1 - smooth(ramp(now, T.funded - 0.4, T.funded)))} size={34} />
        <Chip x={1700} y={250} t="REST" p={popAt(now, T.rest) * (1 - smooth(ramp(now, T.funded - 0.4, T.funded)))} size={34} />
        <Chip x={1700} y={340} t="COLLECT $20" p={popAt(now, T.collect) * (1 - smooth(ramp(now, T.funded - 0.4, T.funded)))} size={34} color={PAL.paper} fill="#3f8a5f" />
        <Chip x={960} y={140} t="FUNDED BY: DEFENCE RESEARCH BOARD" p={popAt(now, T.funded + 0.3) * (1 - smooth(ramp(now, T.students - 0.4, T.students)))} size={34} color={PAL.paper} fill={PAL.navy} />
        {/* cubicle overlays (camera at the cubicle) */}
        <GoggleView now={now} x={1170} y={300} r={insetR} p={popAt(now, T.goggles + 0.3)} />
        <Chip x={1500} y={565} t="CARDBOARD CUFFS" p={popAt(now, T.tubes + 0.4) * (1 - smooth(ramp(now, T.pillow - 0.3, T.pillow)))} size={32} />
        <Chip x={960} y={985} t="NOTHING TO NOTICE" p={popAt(now, T.hum + 0.8) * (1 - smooth(ramp(now, T.boring - 0.35, T.boring - 0.05)))} size={34} color={PAL.paper} fill={PAL.navy} />
        <HandCaption now={now} text="the most boring room ever built" start={T.boring} end={T.boring + 1.8} hide={T.loved - 0.2} x={960} y={985} size={52} light={false} />
        {asleep &&
          [0, 1, 2].map((k) => {
            const u = ((now - T.slept) * 0.5 + k / 3) % 1;
            return (
              <g key={k} opacity={(1 - u) * smooth(ramp(now, T.slept, T.slept + 0.3))}>
                <Txt x={ETHAN_HEAD.x + 80 + u * 60} y={ETHAN_HEAD.y - 90 - u * 120} t="Z" size={40 + k * 6} color={PAL.navy} />
              </g>
            );
          })}
        {/* his thoughts: classes + summer, then they slide apart */}
        <ThoughtCloud x={1560} y={470} from={{ x: ETHAN_HEAD.x + 60, y: ETHAN_HEAD.y - 60 }} p={popAt(now, T.classes) * (1 - smooth(ramp(now, T.tested - 0.3, T.tested)))}>
          {now < T.hard ? (
            <g {...O}>
              <rect x={1490} y={440} width={60} height={50} rx={4} fill={PAL.blue} />
              <circle cx={1620} cy={462} r={24} fill="#ffd166" />
            </g>
          ) : (
            <g {...O}>
              {[0, 1, 2].map((k) => {
                const apart = smooth(ramp(now, T.drifted, T.drifted + 1.2));
                return <rect key={k} x={1530 + (k - 1) * apart * 60} y={490 - k * 34 - apart * (k - 1) * 20} width={60} height={30} rx={6} fill={[PAL.coral, PAL.mustard, PAL.sky][k]} transform={`rotate(${(k - 1) * apart * 25} ${1560} ${470})`} />;
              })}
            </g>
          )}
        </ThoughtCloud>
        <Chip x={1560} y={470} t="16 x 14 = ?" p={popAt(now, T.tested + 0.3) * (1 - smooth(ramp(now, T.strangest - 0.3, T.strangest)))} size={44} />
        {now > T.worse && now < T.strangest && (
          <g opacity={smooth(ramp(now, T.worse, T.worse + 0.3))} {...O}>
            <rect x={1760} y={430} width={40} height={140} rx={8} fill={PAL.paper} strokeWidth={3} />
            <rect x={1760} y={430 + 140 * lerp(0.15, 0.7, smooth(ramp(now, T.worse, T.worse + 1)))} width={40} height={140 * lerp(0.85, 0.3, smooth(ramp(now, T.worse, T.worse + 1)))} rx={8} fill={PAL.coral} />
          </g>
        )}
        <ThoughtCloud x={1560} y={470} from={{ x: ETHAN_HEAD.x + 60, y: ETHAN_HEAD.y - 60 }} p={popAt(now, T.landed + 0.2) * (1 - smooth(ramp(now, T.quit - 0.3, T.quit)))}>
          <g transform={`translate(1560 470) scale(0.9)`}>
            <path d="M -40 40 L -40 -10 Q -40 -50 0 -50 Q 40 -50 40 -10 L 40 40 L 26 28 L 13 40 L 0 28 L -13 40 L -26 28 Z" fill={PAL.paper} {...O} />
            <circle cx={-14} cy={-14} r={6} fill={INK} />
            <circle cx={14} cy={-14} r={6} fill={INK} />
          </g>
        </ThoughtCloud>
        <HandCaption now={now} text="afraid of ghosts, late at night (Hebb)" start={T.afraid} end={T.afraidEnd} hide={T.quit} x={960} y={990} size={48} light={false} />
        {["DAY 1", "DAY 2", "DAY 3"].map((d, k) => (
          <Chip key={d} x={1380 + k * 190} y={440} t={d} p={popAt(now, T.quit + 0.3 + k * 0.45) * (1 - smooth(ramp(now, T.prisoners - 0.3, T.prisoners)))} size={32} color={k === 2 ? PAL.paper : INK} fill={k === 2 ? PAL.coral : PAL.paper} />
        ))}
        <Chip x={1570} y={540} t="ALMOST NOBODY LASTED A WEEK" p={popAt(now, T.week) * (1 - smooth(ramp(now, T.prisoners - 0.3, T.prisoners)))} size={28} />
        <g opacity={1 - smooth(ramp(now, T.seeing - 0.3, T.seeing))}>
          <Chip x={1560} y={420} t="HEALTHY" p={popAt(now, T.healthy)} size={32} tick />
          <Chip x={1560} y={500} t="PAID WELL" p={popAt(now, T.paidWell)} size={32} tick />
          <Chip x={1560} y={580} t="FREE TO LEAVE" p={popAt(now, T.leave)} size={32} tick />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

export const CH2A_SCENES: SceneDef[] = [{ from: A0, to: CH2A_END, C: McGillScene }];

export const CH2A_SFX: SfxCue[] = [
  { at: A0 + 0.05, name: "whoosh" },
  { at: T.early + 0.2, name: "swipe" },
  { at: T.hebb + 0.2, name: "pop-small" },
  { at: T.better, name: "swipe" },
  { at: T.fire, name: "neuron-zap", len: 1.2, gain: 0.2 },
  { at: T.paid + 1.2, name: "cash-register", len: 1.4, gain: 0.5 },
  { at: T.lie, name: "pop" },
  { at: T.rest, name: "pop" },
  { at: T.collect, name: "pop" },
  { at: T.funded + 0.3, name: "click" },
  { at: T.students, name: "whoosh-soft" },
  { at: T.heron, name: "pop-small" },
  { at: T.volunteer, name: "whoosh-soft" },
  { at: T.goggles + 0.3, name: "pop" },
  { at: T.tubes + 0.4, name: "pop-small" },
  { at: T.pillow, name: "marker" },
  { at: T.hum + 0.1, name: "thermostat", len: 2.6, gain: 0.5 },
  { at: T.boring, name: "marker" },
  { at: T.slept, name: "pop-small" },
  { at: T.classes, name: "pop" },
  { at: T.drifted, name: "whoosh-soft" },
  { at: T.tested + 0.3, name: "click" },
  { at: T.strangest, name: "glitch", len: 1.0, gain: 0.4 },
  { at: T.ghosts, name: "sparkle-twinkle" },
  { at: T.afraid, name: "marker" },
  { at: T.quit + 0.3, name: "click" },
  { at: T.quit + 0.75, name: "click" },
  { at: T.quit + 1.2, name: "click" },
  { at: T.healthy, name: "ding" },
  { at: T.paidWell, name: "pop-small" },
  { at: T.leave, name: "pop-small" },
  { at: T.dots, name: "sparkle-twinkle" },
  { at: T.wallpaper, name: "whoosh-soft" },
];
