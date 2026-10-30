// Story 09 · Ch 6 "Your social radar": "Some people don't choose isolation." → "…when you're not alone at all."
// (≈ 1574.8 → 1770.2 s; Part 10 = 1468.95–1633.61, Part 11 = 1633.61–1796.12). Script: script-beats.md Ch 6 + Skit 6.
//  A  1972 · CANADA (Gendreau et al.): a corridor of cells, 7 days solitary vs usual cells, EEG for everyone; alpha (awake,
//     relaxed) ran slower in solitary; a small study, a week is short — a brain with little coming in idles down
//  B  THE CELL: longer stays look worse; 1983 Grassian, 14 men, Massachusetts: thinking + memory, senses, noise, anger;
//     the McGill squirrels drift across the wall; UN · Nelson Mandela Rules: 22+ h a day, never more than 15 days
//  C  1960s · WISCONSIN (Harlow, drawn gently: no cages, no distress close-ups): a young monkey alone; 3 · 6 · 12 · 24
//     months; cruel work that changed how we think about animals and children; it rocks and won't play; the social radar
//     gathers dust → a younger playful monkey offers a ball → they play; the radar comes back, with gentle practice
//  D  SKIT 6 (a front door): Ethan's first time outside in a week, a neighbour waves, the Brain pulls the alarm
//  E  SIX DOORS DOWN: six doors shut, the seventh (PEACE) wobbles
// Facts: review.md (Gendreau 1972; Grassian 1983; Mandela Rules 43–44; Harlow, Wikipedia).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import vo from "../lib/voiceover.json";
import { CH5_END } from "../part9/ch5";
import { MiniDoor, Squirrel } from "../part4/ch2b";
import { Chip, NameTagPop, Speech, Svg } from "../lib/bits";
import { Brain, BrainGear, Ethan, Inmate, Monkey, PAL, Toon } from "../lib/cast";
import { HostLive } from "../lib/host";
import { FEET, NURSERY, Nursery, O, PRISON, PRISON_W, Prison, SkitSet, Wave } from "../lib/places";
import { EraBadge, HandCaption, LabCard, Txt } from "../lib/ui";
import { CamKey, SafeShot, safeCam } from "../lib/view";
import { at, endOf } from "../lib/words";

const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const A0 = CH5_END;
type SkitLine = { readonly speaker: string; readonly text: string; readonly start: number; readonly end: number };
const VO = vo as unknown as { skits: { skit: number; start: number; end: number }[]; skitLines: SkitLine[] };
const S6 = VO.skits.find((k) => k.skit === 6)!;
const S6_LINES = VO.skitLines.filter((l) => l.start >= S6.start - 0.01 && l.end <= S6.end + 0.01);
const T = {
  dontChoose: at("Some people don't choose isolation", A0),
  chosen: at("It's chosen for them", A0),
  gendreau: at("Paul Gendreau", A0),
  y1972: at("In 1972, Paul", A0),
  seven: at("Some spent seven days", A0),
  usual: at("Others stayed in their usual cells", A0),
  eeg: at("Everyone had their brainwaves recorded", A0),
  alpha: at("Your brain has a rhythm called alpha", A0),
  steady: at("It's a steady wave", A0),
  slower: at("that rhythm ran slower", A0),
  small: at("It was a small study, and a week", A0),
  fits: at("But it fits the picture", A0),
  idle: at("A brain with little coming in", A0),
  idleEnd: endOf("seems to idle down", A0),
  longer: at("Longer stays look much worse", A0),
  grassian: at("Stuart Grassian", A0),
  y1983: at("In 1983, the psychiatrist", A0),
  same: at("Many described the same problems", A0),
  thinking: at("Trouble thinking and remembering", A0),
  saw: at("Strange changes in what they saw", A0),
  noises: at("Ordinary noises that felt", A0),
  anger: at("Sudden waves of anger", A0),
  mcgill: at("Some of the same things the McGill", A0),
  findings: at("Findings like these", A0),
  mandela: at("Nelson Mandela Rules", A0),
  define: at("They define solitary confinement", A0),
  never: at("never last more than fifteen days", A0),
  skill: at("Isolation also changes the one skill", A0),
  being: at("Being with people", A0),
  harlow: at("Harry Harlow", A0),
  y1960s: at("In the 1960s, the psychologist", A0),
  raised: at("He raised young rhesus monkeys", A0),
  cruel: at("His work was cruel", A0),
  children: at("It also changed how we think about children", A0),
  love: at("Love and comfort aren't extras", A0),
  loveEnd: endOf("Love and comfort aren't extras", A0),
  young: at("Young brains need them", A0),
  shock: at("many went into a kind of shock", A0),
  rocked: at("They clutched themselves and rocked", A0),
  feeling: at("Being with others isn't only a feeling", A0),
  aSkill: at("It's a skill", A0),
  faces: at("Reading faces, taking turns", A0),
  fade: at("And skills fade", A0),
  hopeful: at("But here's the hopeful part", A0),
  later: at("Later, Harlow's team put monkeys", A0),
  joined: at("Little by little, the older monkeys joined", A0),
  radarBack: at("The radar comes back", A0),
  gentle: at("it needs gentle practice", A0),
  sixDoors: at("Six doors down", A0),
  oneLeft: at("There's one left", A0),
  next: at("Remember Siffre, the man who lost", A0),
};
export const CH6_END = T.next - 0.3;
const B = {
  cell: T.longer - 0.4,
  harlow: T.skill - 0.3,
  skit: S6.start - 0.25,
  doors: S6.end + 0.25,
};

// ================================================================ A + B · the prison
const PR_KEYS: readonly CamKey[] = [
  [A0, 1, 960, 540],
  [T.small, 1, 960, 540],
  [T.longer + 0.6, 1, 1840, 540],
];
const PrisonScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const cam = safeCam(now, PR_KEYS, PRISON_W);
  const inCell = smooth(ramp(cam.fx, 1200, 1800));
  const walk = clamp01((now - T.seven) / 2.5);
  const inmateX = now < T.longer ? lerp(PRISON.doors[1], 2200, smooth(walk)) : 2200;
  const waves = smooth(ramp(now, T.alpha, T.alpha + 0.5)) * (1 - smooth(ramp(now, T.longer - 0.4, T.longer)));
  const slow = smooth(ramp(now, T.slower, T.slower + 0.8));
  const dim = smooth(ramp(now, T.longer, T.longer + 1.2));
  const icons = [
    { t: T.thinking, x: 1940, y: 400, kind: 0 },
    { t: T.saw, x: 2100, y: 400, kind: 1 },
    { t: T.noises, x: 2260, y: 400, kind: 2 },
    { t: T.anger, x: 2420, y: 400, kind: 3 },
  ];
  const iconsOut = 1 - smooth(ramp(now, T.findings - 0.3, T.findings));
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, A0, A0 + 0.35))}>
          <SafeShot now={now} keys={PR_KEYS} worldW={PRISON_W}>
            <Prison eeg={slow}>
              {/* the cell's bulb dims for the long stays */}
              {dim > 0 && <rect x={1820} y={-80} width={1060} height={862} fill="#1d2233" opacity={0.25 * dim} stroke="none" />}
              <Inmate x={inmateX} y={FEET} scale={1.3} facing={1} walkPhase={walk > 0 && walk < 1 && now < T.longer ? (now - T.seven) * 8 : undefined} sitting={now > T.longer} expression={now > T.same ? "worried" : "neutral"} leftArm={14} rightArm={14} />
              {now > T.mcgill && now < T.findings &&
                [0, 1, 2].map((k) => (
                  <g key={k} opacity={0.35 * smooth(ramp(now, T.mcgill, T.mcgill + 0.6))} transform={`translate(${2000 + ((now - T.mcgill) * 120 + k * 180) % 700} ${250 + k * 25})`}>
                    <Squirrel x={0} y={0} phase={frame / 4 + k} />
                  </g>
                ))}
              <g opacity={1 - inCell}>
                <HostLive now={now} x={540} y={FEET} scale={0.62} mood="thinking" />
              </g>
              <g opacity={inCell}>
                <HostLive now={now} x={1960} y={FEET} scale={0.62} mood={now > T.same ? "worried" : "thinking"} />
              </g>
            </Prison>
          </SafeShot>
          {/* screen-space overlays */}
          {waves > 0 && (
            <g opacity={waves} {...O}>
              <rect x={260} y={110} width={760} height={330} rx={18} fill="#1f2b3a" strokeWidth={3} />
              <Txt x={640} y={160} t="ALPHA · AWAKE + RELAXED" size={28} color="#9ff3e8" />
              <g transform="translate(300 190)">
                <Wave w={680} h={90} waves={14} amp={0.35} c="#7fe0b0" phase={frame * 0.3} />
              </g>
              {slow > 0 && (
                <g opacity={slow}>
                  <g transform="translate(300 300)">
                    <Wave w={680} h={90} waves={8} amp={0.35} c={PAL.orange} phase={frame * 0.2} />
                  </g>
                  <Txt x={980} y={300} t="solitary: slower" size={22} color={PAL.orange} anchor="end" />
                  <Txt x={980} y={190} t="usual cells" size={22} color="#7fe0b0" anchor="end" />
                </g>
              )}
            </g>
          )}
          {icons.map((ic) => {
            const p = popAt(now, ic.t) * iconsOut;
            const sx = ic.x - cam.fx + 960;
            return p > 0.01 ? (
              <g key={ic.kind} transform={`translate(${sx} ${ic.y}) scale(${Math.min(1.06, p)})`} {...O}>
                <circle cx={0} cy={0} r={60} fill={PAL.paper} strokeWidth={3} />
                {ic.kind === 0 && <path d="M -30 0 Q -20 -30 0 -10 Q 20 10 30 -20 Q 10 30 -10 10 Q -30 -10 -30 0" fill="none" strokeWidth={5} />}
                {ic.kind === 1 && (
                  <g>
                    <path d="M -34 0 Q 0 -30 34 0 Q 0 30 -34 0 Z" fill={PAL.paper} transform="skewX(-20)" />
                    <circle cx={0} cy={0} r={10} fill={PAL.blue} />
                  </g>
                )}
                {ic.kind === 2 && (
                  <g>
                    <rect x={-30} y={-14} width={20} height={28} fill="#5c6672" />
                    <path d="M -10 -14 L 10 -30 L 10 30 L -10 14 Z" fill="#5c6672" />
                    <path d="M 20 -16 Q 34 0 20 16 M 28 -26 Q 48 0 28 26" fill="none" stroke={PAL.coral} strokeWidth={5} />
                  </g>
                )}
                {ic.kind === 3 && <path d="M 6 -40 L -18 6 L 2 6 L -8 40 L 22 -8 L 2 -8 Z" fill={PAL.mustard} />}
              </g>
            ) : null;
          })}
        </g>
        <EraBadge text={now < T.longer ? "1972 · CANADA" : now < T.findings ? "1983 · MASSACHUSETTS" : "2015 · UNITED NATIONS"} pop={smooth(ramp(now, T.y1972, T.y1972 + 0.4))} />
        <Chip x={960} y={170} t="NOT BY CHOICE" p={popAt(now, T.chosen) * (1 - smooth(ramp(now, T.y1972 - 0.2, T.y1972)))} size={40} color={PAL.paper} fill={PAL.navy} />
        <g opacity={1 - smooth(ramp(now, T.alpha - 0.3, T.alpha))}>
          <NameTagPop now={now} at={T.gendreau + 0.3} x={480} y={190} name="Paul Gendreau" sub="psychologist" />
        </g>
        <Chip x={1300} y={180} t="7 DAYS SOLITARY" p={popAt(now, T.seven + 0.4) * (1 - smooth(ramp(now, T.alpha - 0.3, T.alpha)))} size={30} color={PAL.paper} fill={PAL.coral} />
        <Chip x={1300} y={270} t="OR USUAL CELLS" p={popAt(now, T.usual + 0.2) * (1 - smooth(ramp(now, T.alpha - 0.3, T.alpha)))} size={28} />
        <Chip x={1300} y={360} t="EEG FOR EVERYONE" p={popAt(now, T.eeg + 0.3) * (1 - smooth(ramp(now, T.alpha - 0.3, T.alpha)))} size={28} />
        <Chip x={640} y={520} t="A SMALL STUDY · A WEEK IS SHORT" p={popAt(now, T.small + 0.3) * (1 - smooth(ramp(now, T.longer - 0.4, T.longer)))} size={26} />
        <HandCaption now={now} text="little coming in → it idles down" start={T.idle} end={T.idleEnd} hide={T.longer} x={960} y={1000} size={50} light={false} />
        {now > T.fits && now < T.longer && <LabCard x={1450} y={130} badge="J Abnormal Psychology · 1972" title="Gendreau et al." line="alpha slower after 7 days alone" accent={PAL.teal} w={520} />}
        <g opacity={1 - smooth(ramp(now, T.findings - 0.3, T.findings))}>
          <NameTagPop now={now} at={T.grassian + 0.2} x={480} y={190} name="Stuart Grassian" sub="psychiatrist" />
        </g>
        <Chip x={480} y={300} t="14 MEN IN SOLITARY" p={popAt(now, T.grassian + 2.2) * (1 - smooth(ramp(now, T.findings - 0.3, T.findings)))} size={28} />
        <Chip x={1060} y={120} t="WHAT McGILL FELT IN DAYS — OVER MONTHS" p={popAt(now, T.mcgill + 0.5) * (1 - smooth(ramp(now, T.findings - 0.3, T.findings)))} size={22} />
        {now > T.findings && (
          <g transform={`translate(600 330) scale(${Math.min(1.06, popAt(now, T.findings + 0.4))})`} {...O}>
            <rect x={-330} y={-170} width={660} height={360} rx={18} fill={PAL.paper} strokeWidth={4} />
            <rect x={-330} y={-170} width={660} height={80} rx={18} fill={PAL.blue} />
            <Txt x={0} y={-118} t="UN · NELSON MANDELA RULES" size={32} color={PAL.paper} />
            <Txt x={0} y={-30} t="(2015)" size={24} color={PAL.navy} />
            {now > T.define && <Txt x={0} y={40} t="solitary = 22+ hours a day" size={30} color={PAL.navy} />}
            {now > T.define && <Txt x={0} y={80} t="without meaningful contact" size={26} color={PAL.navy} />}
            {now > T.never && <Txt x={0} y={150} t="never more than 15 days in a row" size={30} color={PAL.coral} />}
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ C · Harlow's monkeys (gentle)
const HarlowScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const rock = now > T.rocked && now < T.hopeful ? Math.sin(frame / 6) * 6 : 0;
  const moved = smooth(ramp(now, T.shock - 0.5, T.shock + 0.5));
  const youngX = lerp(NURSERY.alone, 1180, moved);
  const friend = smooth(ramp(now, T.later + 0.5, T.later + 2.5));
  const play = now > T.joined;
  const dust = smooth(ramp(now, T.fade, T.fade + 1)) * (1 - smooth(ramp(now, T.joined + 1, T.radarBack)));
  const radar = smooth(ramp(now, T.feeling, T.feeling + 0.5));
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.harlow, B.harlow + 0.35))}>
          <Nursery>
            <g transform={`rotate(${rock} ${youngX} ${FEET - 20})`}>
              <Monkey x={youngX} y={FEET - 20} s={1.4} hug={now > T.shock && !play} facing={play ? 1 : -1} />
            </g>
            {now > T.shock - 0.5 && !play &&
              [1450, 1620].map((x, k) => (
                <g key={x} opacity={moved}>
                  <Monkey x={x} y={FEET - 20} s={1.2} facing={-1} />
                  {k === 0 && <Txt x={x - 60} y={FEET - 220} t="!" size={40} color={PAL.coral} />}
                </g>
              ))}
            {friend > 0 && <Monkey x={lerp(1660, 1360, friend)} y={FEET - 20 - (play ? Math.abs(Math.sin(frame / 5)) * 20 : 0)} s={0.95} facing={-1} />}
            {play && <circle cx={1270 + Math.sin(frame / 7) * 40} cy={FEET - 40 - Math.abs(Math.sin(frame / 7)) * 60} r={26} fill={PAL.coral} {...O} />}
            <HostLive now={now} x={1760} y={FEET} scale={0.6} mood={play ? "happy" : now > T.shock ? "worried" : "thinking"} />
          </Nursery>
          {/* the social radar (screen space) */}
          {radar > 0 && (
            <g transform={`translate(1500 280) scale(${Math.min(1.06, radar)})`} {...O}>
              <rect x={-170} y={-150} width={340} height={300} rx={18} fill={PAL.paper} strokeWidth={3} />
              <path d="M -60 40 A 80 80 0 0 1 60 -60 Z" fill={dust > 0.5 ? "#b9b1a3" : "#c9ced6"} strokeWidth={3} />
              <path d="M 0 -10 L -10 70 M -40 70 L 30 70" fill="none" strokeWidth={5} />
              {dust > 0 && [[-30, -10], [10, -30], [-10, 10], [30, -50]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r={6} fill="#8a7a64" opacity={dust} stroke="none" />)}
              {now > T.radarBack && <path d="M 70 -80 Q 90 -60 80 -30 M 90 -100 Q 120 -60 104 -20" fill="none" stroke={PAL.orange} strokeWidth={5} />}
              <Txt x={0} y={130} t="SOCIAL RADAR" size={26} color={PAL.navy} />
            </g>
          )}
        </g>
        <EraBadge text="1960s · WISCONSIN" pop={smooth(ramp(now, T.y1960s, T.y1960s + 0.4))} />
        <Chip x={960} y={150} t="THE SKILL YOU NEED MOST: BEING WITH PEOPLE" p={popAt(now, T.being) * (1 - smooth(ramp(now, T.y1960s - 0.2, T.y1960s)))} size={28} />
        <g opacity={1 - smooth(ramp(now, T.cruel - 0.3, T.cruel))}>
          <NameTagPop now={now} at={T.harlow + 0.3} x={560} y={170} name="Harry Harlow" sub="psychologist" />
        </g>
        <Chip x={560} y={270} t="WOULD NEVER BE ALLOWED TODAY" p={popAt(now, T.harlow + 2.0) * (1 - smooth(ramp(now, T.raised - 0.3, T.raised)))} size={24} color={PAL.paper} fill={PAL.coral} />
        {["3", "6", "12", "24 MONTHS"].map((m, k) => (
          <Chip key={m} x={300 + k * 150 + (k === 3 ? 60 : 0)} y={270} t={m} p={popAt(now, T.raised + 2.4 + k * 0.4) * (1 - smooth(ramp(now, T.cruel - 0.3, T.cruel)))} size={28} />
        ))}
        <Chip x={560} y={270} t="CRUEL WORK · IT CHANGED HOW WE SEE ANIMALS" p={popAt(now, T.cruel) * (1 - smooth(ramp(now, T.children - 0.3, T.children)))} size={22} />
        {now > T.children && now < T.shock && (
          <g transform={`translate(1500 300) scale(${Math.min(1.06, popAt(now, T.children))})`} {...O}>
            <rect x={-160} y={-140} width={320} height={280} rx={18} fill={PAL.paper} strokeWidth={3} />
            <circle cx={-30} cy={-50} r={34} fill="#f6d6c0" />
            <circle cx={40} cy={-10} r={24} fill="#f6d6c0" />
            <path d="M -80 100 Q -30 0 20 100 Z" fill={PAL.teal} />
            <path d="M 10 100 Q 40 30 70 100 Z" fill={PAL.mustard} />
            <path d="M 0 0 Q 30 30 60 10" fill="none" strokeWidth={6} stroke="#f6d6c0" />
          </g>
        )}
        <HandCaption now={now} text="Love and comfort aren't extras." start={T.love} end={T.loveEnd} hide={T.shock} x={720} y={190} size={50} light={false} />
        <Chip x={720} y={190} t="SHOCK · ROCKING · NO PLAY" p={popAt(now, T.rocked + 0.5) * (1 - smooth(ramp(now, T.feeling - 0.3, T.feeling)))} size={28} color={PAL.paper} fill={PAL.coral} />
        <Chip x={720} y={190} t="READING FACES · TAKING TURNS · FRIENDLY LOOKS" p={popAt(now, T.faces) * (1 - smooth(ramp(now, T.hopeful - 0.3, T.hopeful)))} size={22} />
        <Chip x={720} y={270} t="SKILLS FADE WITHOUT PRACTICE" p={popAt(now, T.fade + 0.3) * (1 - smooth(ramp(now, T.hopeful - 0.3, T.hopeful)))} size={26} color={PAL.paper} fill={PAL.navy} />
        <Chip x={720} y={190} t="+ A YOUNGER, PLAYFUL MONKEY" p={popAt(now, T.later + 1.0) * (1 - smooth(ramp(now, T.radarBack - 0.3, T.radarBack)))} size={28} tick />
        <Chip x={720} y={190} t="THE RADAR COMES BACK" p={popAt(now, T.radarBack)} size={34} tick />
        <Chip x={720} y={280} t="GENTLE PRACTICE, NOT A CROWD" p={popAt(now, T.gentle + 0.3)} size={26} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ D · Skit 6
const wrap = (t: string, max = 40): string[] => {
  const out: string[] = [];
  let cur = "";
  for (const w of t.split(" ")) {
    if ((cur + " " + w).trim().length > max && cur) {
      out.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) out.push(cur);
  return out;
};
const Skit6Scene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const l = S6_LINES;
  const pulled = now > (l[1]?.start ?? S6.end) + 2.5;
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.skit, B.skit + 0.35))}>
          <SkitSet back="door">
            <g {...O}>
              <rect x={220} y={FEET - 520} width={260} height={520} fill={PAL.woodDark} strokeWidth={3} />
              <rect x={240} y={FEET - 500} width={220} height={500} fill="#2d2f45" />
              <circle cx={450} cy={FEET - 250} r={10} fill={PAL.mustard} />
            </g>
            <Ethan x={560} y={FEET} scale={1.3} outfit="sweater" facing={1} expression={pulled ? "worried" : "neutral"} leftArm={14} rightArm={now > (l[0]?.start ?? 0) + 2 && !pulled ? 80 : 14} />
            <Toon x={960} y={FEET} scale={1.2} body="dress" color={PAL.coral} hair="bun" hairColor="#8a5a2b" headShape="oval" facing={-1} expression="happy" leftArm={14} rightArm={now < (l[1]?.start ?? S6.end) ? 120 : 14} />
            <Brain x={1450} y={FEET} scale={1.15} mood={pulled ? "shock" : "worried"} leftArm={25} rightArm={pulled ? 140 : 60} />
            <BrainGear x={1450} y={FEET} scale={1.15} kit="alarm" />
            {pulled && frame % 12 < 6 && <circle cx={1634} cy={FEET - 242} r={70} fill="#ff6b4a" opacity={0.35} stroke="none" />}
            <HostLive now={now} x={1800} y={FEET} scale={0.56} mood={pulled ? "surprised" : "thinking"} mute />
          </SkitSet>
        </g>
        {l.map((ln, i) => {
          const isE = ln.speaker === "ETHAN";
          const next = l[i + 1]?.start ?? ln.end + 0.6;
          const p = popAt(now, ln.start) * (now > next ? 0 : 1);
          return <Speech key={i} x={isE ? 700 : 1220} y={200} lines={wrap(ln.text)} tx={isE ? 600 : 1430} ty={isE ? FEET - 1.3 * 380 : FEET - 400} p={p} size={32} />;
        })}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ E · six doors down
const DoorsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const names = ["CLOCK", "REALITY", "EDGES", "MAP", "DEFENCES", "RADAR"];
  const colors = [PAL.blue, PAL.mustard, PAL.teal, PAL.coral, PAL.plum, PAL.orange];
  const wob = now > T.oneLeft ? Math.sin(frame / 3) * 3 : 0;
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.doors, B.doors + 0.35))}>
          {names.map((n, k) => (
            <MiniDoor key={n} x={260 + k * 220} y={420} label={n} c={colors[k]} shut={1} />
          ))}
          <g transform={`rotate(${wob} 1580 540)`}>
            <MiniDoor x={1580} y={420} label="PEACE" c="#3f8a5f" shut={1} />
          </g>
          <HostLive now={now} x={1800} y={FEET + 60} scale={0.6} mood={now > T.oneLeft ? "surprised" : "happy"} />
        </g>
        <Chip x={800} y={180} t="SIX DOORS DOWN" p={popAt(now, T.sixDoors)} size={40} />
        <Chip x={800} y={800} t="THE LAST ONE: NOT ALONE AT ALL" p={popAt(now, T.oneLeft + 1.5)} size={32} color={PAL.paper} fill={PAL.navy} />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH6_SCENES: SceneDef[] = [
  { from: A0, to: B.harlow, C: PrisonScene },
  { from: B.harlow, to: B.skit, C: HarlowScene },
  { from: B.skit, to: B.doors, C: Skit6Scene },
  { from: B.doors, to: CH6_END, C: DoorsScene },
];

export const CH6_SFX: SfxCue[] = [
  { at: A0, name: "whoosh-soft" },
  { at: T.chosen, name: "marker" },
  { at: T.gendreau + 0.3, name: "pop-small" },
  { at: T.seven + 0.4, name: "pop" },
  { at: T.usual + 0.2, name: "pop-small" },
  { at: T.eeg + 0.3, name: "click" },
  { at: T.alpha, name: "swipe" },
  { at: T.slower, name: "power-down", len: 1.0, gain: 0.12 },
  { at: T.longer, name: "whoosh-soft" },
  { at: T.grassian + 0.2, name: "pop-small" },
  { at: T.thinking, name: "pop" },
  { at: T.saw, name: "pop" },
  { at: T.noises, name: "pop" },
  { at: T.anger, name: "pop" },
  { at: T.findings + 0.4, name: "swipe" },
  { at: T.never, name: "marker" },
  { at: B.harlow, name: "whoosh-soft" },
  { at: T.harlow + 0.3, name: "pop-small" },
  { at: T.raised + 2.4, name: "click" },
  { at: T.love, name: "marker" },
  { at: T.shock, name: "whoosh-soft" },
  { at: T.fade + 0.3, name: "power-down", len: 1.0, gain: 0.12 },
  { at: T.later + 0.5, name: "pop" },
  { at: T.joined, name: "boing", len: 0.8, gain: 0.3 },
  { at: T.radarBack, name: "ding", gain: 0.7 },
  { at: B.skit, name: "swipe" },
  ...S6_LINES.map((l) => ({ at: l.start, name: "pop-small" as const })),
  { at: B.doors, name: "whoosh-soft" },
  { at: T.sixDoors, name: "click" },
  { at: T.oneLeft + 1.5, name: "pop" },
];
