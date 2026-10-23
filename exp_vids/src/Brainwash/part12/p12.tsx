// Part 12 (32:10 "But the most widespread use" → 34:37, before "Step one."):
//  1 not in a cult — in your pocket                 2 remember the Wire? B. F. Skinner (real photo first) + the real box
//  3 the pigeon: every peck → food; random → nonstop; food stopped → thousands of pecks   4 variable ratio = slot machine
//  5 your phone: pull to refresh, sometimes something, sometimes nothing                   6 Skit 8 (the pigeon since 1953)
//  7 the honest answer: would you stop before 450? not a ray gun — four doors, small steps, people you want to belong to
//  8 1961 McGuire: a vaccine for persuasion          9 prebunking (2022, short video ads) → about forty minutes of it
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, Hand, NameTag, PAL, Pigeon, Toon, toonHandAt } from "../lib/cast";
import { DoorRoom, FEET, ShockPanel, SkinnerLab, SkitSet, Stage04 } from "../lib/places";
import { SkitBubbles, skit } from "../lib/skit";
import { ArchivePhoto, EraBadge, GOLD, HandCaption, PersonIntro, Txt } from "../lib/ui";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const prog = (now: number, t0: number, t1: number) => (now - t0) / (t1 - t0);
const Svg: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {children}
  </svg>
);
const Chip: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly size?: number; readonly fill?: string; readonly hide?: number }> = ({ x, y, t, p, size = 40, fill = PAL.paper, hide = 1 }) =>
  p > 0.01 && hide > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${p})`} opacity={hide}>
      <rect x={-t.length * size * 0.32 - 30} y={-size * 0.95} width={t.length * size * 0.64 + 60} height={size * 1.75} rx={18} fill={fill} {...O} strokeWidth={3} />
      <Txt x={0} y={size * 0.33} t={t} size={size} />
    </g>
  ) : null;

const P12 = at("But the most widespread use");
const a = (phrase: string) => at(phrase, P12);
const e = (phrase: string) => endOf(phrase, P12);
const SK = skit(8);
const T = {
  start: P12,
  pocket: a("It's in your pocket"),
  pocketEnd: e("It's in your pocket"),
  wire: a("Remember the Wire"),
  y1950s: a("In the 1950s, B."),
  skinner: a("Skinner was wiring pigeons"),
  hungry: a("He put a hungry pigeon"),
  peck: a("Peck the key"),
  important: a("Here's the important part"),
  every: a("If every peck gave food"),
  random: a("But if food came at random"),
  nonstop: a("pecked fast and nonstop"),
  stopped: a("And when the food was stopped completely"),
  thousands: a("sometimes thousands of times"),
  variable: a("Skinner called it a variable ratio schedule"),
  slot: a("it's how slot machines work"),
  phone: a("Now think about your phone"),
  pull: a("Pull down to refresh"),
  something: a("Sometimes there's something new"),
  isnt: a("Sometimes there isn't"),
  like: a("A like."),
  message: a("A message."),
  video: a("A video that's actually good"),
  never: a("You never know which pull pays off"),
  neverEnd: e("You never know which pull pays off"),
  keep: a("So you keep pulling"),
  skit: SK.start,
  honest: a("So here's the honest answer"),
  would: a("Would you stop before 450"),
  probably: a("Probably not, if you never saw the switches"),
  rayGun: a("Brainwashing isn't a ray gun"),
  cia: a("The CIA spent years trying to build one"),
  fourDoors: a("It's four ordinary backdoors"),
  belong: a("often by people you want to belong to"),
  agree: a("And you agree to every step"),
  agreeEnd: e("you agree to every step along the way"),
  y1961: a("In 1961, a psychologist named William McGuire"),
  vaccine: a("A vaccine works by showing your body"),
  could: a("Could you do the same for persuasion"),
  found: a("He found you could"),
  weak: a("People who first heard a weak version"),
  strong: a("held up better against a strong attack later"),
  modern: a("Modern researchers have tested"),
  prebunk: a("They call it prebunking"),
  y2022: a("In 2022, a team showed short videos"),
  better: a("those viewers were better at spotting the tricks"),
  forty: a("Which means you've just had about forty minutes"),
  howTo: a("Here's how to use it"),
  three: a("Three steps."),
  end: a("Step one."),
};
export const PART12_START = P12;
export const PART12_END = T.end;

const PhoneShape: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-330} width={340} height={660} rx={44} fill="#2d2f45" {...O} strokeWidth={4} />
    <rect x={-150} y={-290} width={300} height={580} rx={18} fill={PAL.paper} {...O} />
    <rect x={-40} y={-316} width={80} height={12} rx={6} fill="#5c6672" stroke="none" />
    {children}
  </g>
);

// ---------- 1: it's in your pocket
const PocketScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const glow = 0.5 + 0.5 * Math.sin(now * 5);
  return (
    <AbsoluteFill style={{ background: "#e6eef5" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#c9d6df" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        <Ethan x={960} y={FEET} scale={1.6} era="today" expression="neutral" />
      </Stage04>
      <Svg>
        <Chip x={960} y={140} t="NOT IN A CULT" p={popAt(now, t0 + 0.6)} size={44} />
        {now >= T.pocket && (
          <g transform={`translate(1010 ${FEET - 1.6 * 120})`}>
            <circle r={60} fill="#7fd1ff" opacity={0.35 * glow} stroke="none" />
            <rect x={-22} y={-36} width={44} height={72} rx={8} fill="#2d2f45" {...O} />
            <rect x={-16} y={-28} width={32} height={52} rx={4} fill="#7fd1ff" opacity={0.6 + 0.4 * glow} stroke="none" />
          </g>
        )}
        <HandCaption now={now} text="it's in your pocket" start={T.pocket} end={T.pocketEnd} x={960} y={1010} size={60} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 2–3: Skinner and the pigeon
const SkinnerScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const boxPhoto = now >= T.hungry && now < T.hungry + 4;
  if (now < T.y1950s)
    return (
      <AbsoluteFill>
        <Stage04>
          <DoorRoom lit={[ramp(now, t0, t0 + 0.4), 0.15, 0.15, 0.15]} />
        </Stage04>
        <Svg>
          <HandCaption now={now} text="remember the Wire?" start={t0 + 0.1} end={t0 + 1.1} x={960} y={140} size={60} light={false} />
        </Svg>
      </AbsoluteFill>
    );
  if (boxPhoto)
    return (
      <AbsoluteFill>
        <ArchivePhoto src="brainwash/archival/ch8-skinner-box.jpg" p={prog(now, T.hungry, T.hungry + 4)} from={{ z: 1.02, x: 0, y: 0 }} to={{ z: 1.14, x: 0, y: 0 }} caption="A Skinner box · PsychologyAssociation · CC0" />
        <Svg>
          <Chip x={960} y={140} t="A HUNGRY PIGEON · A LITTLE KEY" p={popAt(now, T.hungry + 0.3)} size={38} fill={GOLD} />
        </Svg>
      </AbsoluteFill>
    );
  // the pecking schedule: steady, random (fast), stopped (still pecking)
  const mode = now >= T.stopped ? 2 : now >= T.random ? 1 : 0;
  const rate = mode === 0 ? 2 : 7;
  const peckPh = (now * rate) % 1;
  const peck = now >= T.peck ? (peckPh < 0.3 ? 1 : 0) : 0;
  const grain = mode === 2 ? 0 : mode === 0 ? (Math.floor(now * rate) % 1 === 0 && peckPh < 0.5 ? 1 : 0) : Math.floor(now * rate) % 7 === 3 && peckPh < 0.5 ? 1 : 0;
  const count = now >= T.stopped ? Math.floor(30 + Math.pow(ramp(now, T.stopped, T.variable), 2) * 3970) : 0;
  return (
    <AbsoluteFill>
      <Stage04>
        <SkinnerLab peck={peck} grain={grain} />
      </Stage04>
      <Svg>
        <EraBadge text="1950s · HARVARD" />
        {now >= T.every && (
          <g transform="translate(1600 220)">
            <rect x={-220} y={-80} width={440} height={160} rx={16} fill={PAL.paper} {...O} strokeWidth={3} />
            <Txt x={0} y={-24} t={["EVERY PECK → FOOD", "FOOD AT RANDOM", "FOOD STOPPED"][mode]} size={32} color={[PAL.sage, PAL.orange, PAL.coral][mode]} />
            <Txt x={0} y={40} t={["pecks when hungry", "pecks fast, nonstop", `still pecking: ${count}`][mode]} size={30} />
          </g>
        )}
        <HandCaption now={now} text="sometimes thousands of times" start={T.thousands} end={T.thousands + 1.4} x={960} y={1010} size={56} />
        <PersonIntro now={now} at={T.skinner} src="brainwash/archival/ch8-skinner-portrait.jpg" name="B. F. Skinner" sub="psychologist · 1904–1990" credit="B. F. Skinner · Silly rabbit · CC BY 3.0" />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 4: variable ratio = slot machine
const SlotScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const spin = now * 8;
  return (
    <AbsoluteFill style={{ background: "#2d2f45" }}>
      <Svg>
        <Chip x={960} y={140} t="VARIABLE RATIO SCHEDULE" p={popAt(now, t0 + 0.2)} size={44} fill={GOLD} />
        <g transform="translate(960 600)" {...O} strokeWidth={4}>
          <rect x={-300} y={-260} width={600} height={520} rx={40} fill={PAL.coral} />
          <rect x={-240} y={-160} width={480} height={200} rx={16} fill={PAL.paper} />
          {[-150, 0, 150].map((x, k) => (
            <g key={x}>
              <rect x={x - 66} y={-150} width={132} height={180} rx={10} fill="#fffaf0" strokeWidth={2} />
              <Txt x={x} y={-30} t={["7", "BAR", "★", "7", "♦"][Math.floor(spin + k * 1.7) % 5]} size={56} />
            </g>
          ))}
          <path d="M 300 -120 L 380 -120 L 380 60" fill="none" strokeWidth={14} />
          <circle cx={380} cy={-140} r={30} fill={GOLD} />
          <rect x={-200} y={120} width={400} height={70} rx={14} fill="#2d2f45" />
        </g>
        <HandCaption now={now} text="how slot machines work" start={T.slot} end={T.slot + 1.2} x={960} y={1010} size={58} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 5: your phone
const FeedScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const pullPh = now >= T.pull ? (now * 0.8) % 1 : 0;
  const drag = pullPh < 0.5 ? pullPh * 2 : 0;
  const shown = now >= T.video ? 3 : now >= T.message ? 2 : now >= T.like ? 1 : now >= T.something && now < T.isnt ? 0 : -1;
  return (
    <AbsoluteFill style={{ background: "#e6eef5" }}>
      <Svg>
        <PhoneShape x={960} y={540} s={1.3}>
          {/* refresh arrow while pulling */}
          {now >= T.pull && (
            <g transform={`translate(0 ${-230 + drag * 60}) rotate(${drag * 360})`} {...O}>
              <path d="M 0 -26 A 26 26 0 1 1 -24 10" fill="none" stroke={PAL.blue} strokeWidth={6} />
            </g>
          )}
          {shown === -1 && now >= T.isnt && <Txt x={0} y={20} t="nothing new" size={30} color="#9aa3ad" />}
          {shown === 0 && <Txt x={0} y={20} t="1 new post!" size={34} color={PAL.coral} />}
          {shown >= 1 && (
            <g transform="translate(-60 -80)">
              <path d="M 0 30 C -50 -10 -38 -50 0 -30 C 38 -50 50 -10 0 30 Z" fill={PAL.coral} {...O} />
            </g>
          )}
          {shown >= 2 && (
            <g transform="translate(60 0)" {...O}>
              <rect x={-80} y={-40} width={160} height={80} rx={30} fill={PAL.sky} />
              <Txt x={0} y={12} t="hey!" size={30} />
            </g>
          )}
          {shown >= 3 && (
            <g transform="translate(0 150)" {...O}>
              <rect x={-120} y={-70} width={240} height={140} rx={14} fill="#3d405b" />
              <path d="M -24 -36 L -24 36 L 36 0 Z" fill={PAL.paper} />
            </g>
          )}
          <Hand x={30} y={-150 + drag * 140} dir={180} side={1} k={2.4} sw={2.2} fill={PAL.paper} />
        </PhoneShape>
        <Chip x={420} y={300} t="PULL DOWN TO REFRESH" p={popAt(now, T.pull)} size={34} />
        <Chip x={1500} y={300} t="A LIKE" p={popAt(now, T.like)} size={34} fill={GOLD} />
        <Chip x={1500} y={420} t="A MESSAGE" p={popAt(now, T.message)} size={34} fill={GOLD} />
        <Chip x={1500} y={540} t="A GOOD VIDEO" p={popAt(now, T.video)} size={34} fill={GOLD} />
        <HandCaption now={now} text="you never know which pull pays off" start={T.never} end={T.neverEnd} hide={T.keep} x={960} y={1010} size={54} />
        <HandCaption now={now} text="so you keep pulling" start={T.keep} end={T.keep + 1} x={960} y={1010} size={58} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 6: Skit 8 — the pigeon since 1953
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const ex = 520;
  const bx = 1160;
  return (
    <AbsoluteFill>
      <Stage04>
        <SkitSet>
          <Ethan x={ex} y={FEET} era="night" expression="neutral" leftArm={20} rightArm={60} />
          <g transform={`translate(${ex + 150} ${FEET - 300})`}>
            <rect x={-22} y={-36} width={44} height={72} rx={8} fill="#2d2f45" {...O} />
            <rect x={-16} y={-28} width={32} height={52} rx={4} fill="#7fd1ff" stroke="none" />
          </g>
          <Brain x={bx} y={FEET} scale={1.0} mood="neutral" leftArm={30} rightArm={30} />
          {/* the pigeon in its little box on a stand */}
          <rect x={1460} y={600} width={320} height={260} rx={10} fill="#f4f1e6" {...O} strokeWidth={3} />
          <rect x={1720} y={700} width={28} height={28} rx={5} fill={PAL.orange} {...O} />
          <Pigeon x={1600} y={840} s={0.7} peck={Math.sin(now * 12) > 0.3 ? 1 : 0} />
          <path d="M 1480 860 L 1480 905 M 1760 860 L 1760 905" stroke={INK} strokeWidth={8} />
        </SkitSet>
      </Stage04>
      <Svg>
        <g transform="translate(1620 520)">
          <rect x={-130} y={-34} width={260} height={68} rx={10} fill={PAL.paper} {...O} />
          <Txt x={0} y={10} t="SINCE 1953" size={30} />
        </g>
        <SkitBubbles
          now={now}
          lines={SK.lines}
          pos={{
            ETHAN: { x: 560, y: 210, tx: ex, ty: 400, w: 640 },
            BRAIN: { x: 1100, y: 200, tx: bx, ty: 560, w: 800 },
          }}
        />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 7: the honest answer
const AnswerScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const phase = now >= T.fourDoors ? 2 : now >= T.rayGun ? 1 : 0;
  if (phase === 2)
    return (
      <AbsoluteFill>
        <Stage04>
          <DoorRoom lit={[1, 1, 1, 1]}>
            <Ethan x={1780} y={FEET + 70} era="today" expression={now >= T.agree ? "worried" : "neutral"} facing={-1} />
          </DoorRoom>
        </Stage04>
        <Svg>
          <HandCaption now={now} text="four ordinary backdoors" start={T.fourDoors + 0.4} end={T.fourDoors + 2} hide={T.belong} x={900} y={140} size={60} light={false} />
          <HandCaption now={now} text="by people you want to belong to" start={T.belong} end={T.belong + 1.8} hide={T.agree} x={900} y={140} size={58} light={false} />
          <HandCaption now={now} text="and you agree to every step" start={T.agree} end={T.agreeEnd} x={900} y={140} size={58} light={false} />
        </Svg>
      </AbsoluteFill>
    );
  if (phase === 1)
    return (
      <AbsoluteFill style={{ background: "#e9e2d2" }}>
        <Svg>
          <g transform="translate(620 520)" {...O} strokeWidth={4}>
            <rect x={-160} y={-60} width={320} height={120} rx={30} fill="#9aa3ad" />
            <rect x={-60} y={40} width={80} height={160} rx={14} fill="#5c6672" />
            <path d="M 160 -20 L 240 -40 L 240 40 L 160 20 Z" fill={PAL.sky} />
            <circle cx={-80} cy={0} r={24} fill={PAL.coral} />
          </g>
          <path d="M 400 300 L 840 740 M 840 300 L 400 740" stroke={PAL.coral} strokeWidth={18} />
          <Chip x={620} y={180} t="NOT A RAY GUN" p={popAt(now, T.rayGun + 0.4)} size={40} />
          <g transform={`translate(1360 520) rotate(-4) scale(${popAt(now, T.cia)})`}>
            <rect x={-240} y={-160} width={480} height={320} rx={10} fill="#e9d29a" {...O} strokeWidth={3} />
            <Txt x={0} y={-80} t="MKULTRA" size={56} color="#a03a2a" />
            <g transform="rotate(-12)">
              <rect x={-170} y={0} width={340} height={90} rx={10} fill="rgba(255,250,240,0.9)" stroke={PAL.coral} strokeWidth={8} />
              <Txt x={0} y={66} t="COULDN'T" size={54} color={PAL.coral} />
            </g>
          </g>
        </Svg>
      </AbsoluteFill>
    );
  const covered = now < T.probably + 1.6;
  return (
    <AbsoluteFill style={{ background: "#e8e1d2" }}>
      <Svg>
        <ShockPanel x={960} y={360} s={1.3} on={0} glow={now >= T.would ? 1 : 0} />
        {covered && now >= T.probably && <rect x={128} y={360} width={1664} height={390} rx={20} fill="#c9bfae" {...O} strokeWidth={4} opacity={ramp(now, T.probably, T.probably + 0.4)} />}
        <HandCaption now={now} text="would you stop before 450?" start={T.would} end={T.would + 1.4} hide={T.probably} x={960} y={220} size={62} light={false} />
        <HandCaption now={now} text="probably not, if you never saw the switches" start={T.probably} end={T.probably + 2.4} x={960} y={220} size={54} light={false} />
        <Chip x={960} y={900} t="THE HONEST ANSWER" p={popAt(now, T.honest)} size={40} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 8: McGuire's vaccine for persuasion
const McGuire: React.FC<React.ComponentProps<typeof Toon>> = (p) => <Toon body="shirt" labcoat color="#5b6e8c" trousers="#3d405b" hair="short" hairColor="#3a2a1e" glasses {...p} />;
const Shield: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={4}>
    <path d="M 0 -110 L 90 -80 L 90 10 Q 90 90 0 120 Q -90 90 -90 10 L -90 -80 Z" fill={PAL.sky} />
    <path d="M -36 6 L -8 34 L 40 -24" fill="none" stroke={PAL.paper} strokeWidth={12} />
  </g>
);
const VaccineScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const weakArrow = ramp(now, T.weak + 0.6, T.weak + 2);
  const strongArrow = ramp(now, T.strong, T.strong + 1.4);
  const shield = now >= T.weak + 2;
  const mh = toonHandAt(300, FEET, 1.5, 1, 60);
  return (
    <AbsoluteFill style={{ background: "#e6eef5" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#c9d6df" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        <McGuire x={300} y={FEET} expression="happy" leftArm={20} rightArm={now >= T.vaccine ? 60 : 20} />
        <Ethan x={1500} y={FEET} era="today" expression={shield ? "happy" : "neutral"} facing={-1} />
      </Stage04>
      <Svg>
        <EraBadge text="1961 · WILLIAM McGUIRE" />
        <NameTag x={300} y={290} name="William McGuire" sub="psychologist" />
        {now >= T.vaccine && now < T.could && (
          <g transform={`translate(${mh.x + 150} ${mh.y - 10}) rotate(-20) scale(${popAt(now, T.vaccine)})`} {...O} strokeWidth={3}>
            <rect x={-120} y={-24} width={240} height={48} rx={10} fill={PAL.paper} />
            <rect x={-110} y={-16} width={140} height={32} fill={PAL.sky} stroke="none" />
            <path d="M 120 0 L 200 0" strokeWidth={6} />
            <rect x={-170} y={-36} width={50} height={72} rx={6} fill="#9aa3ad" />
          </g>
        )}
        {now >= T.could && <Chip x={960} y={200} t="A VACCINE FOR PERSUASION?" p={popAt(now, T.could)} size={40} fill={GOLD} hide={1 - ramp(now, T.weak, T.weak + 0.3)} />}
        {now >= T.weak && (
          <g>
            <g transform={`translate(${520 + weakArrow * 760} 500)`} opacity={weakArrow < 1 ? 1 : 0} {...O} strokeWidth={3}>
              <path d="M -60 0 L 40 0" strokeWidth={6} />
              <path d="M 40 -16 L 70 0 L 40 16 Z" fill="#c9ccd3" />
              <Txt x={0} y={-24} t="weak" size={26} />
            </g>
            {shield && <Shield x={1290} y={500} />}
            {now >= T.strong && (
              <g transform={`translate(${520 + strongArrow * 560} 500)`} {...O} strokeWidth={4}>
                <path d="M -100 0 L 60 0" strokeWidth={12} />
                <path d="M 60 -30 L 110 0 L 60 30 Z" fill={PAL.coral} />
                <Txt x={0} y={-36} t="STRONG ATTACK" size={28} />
              </g>
            )}
            <Chip x={960} y={200} t="PRACTISE AGAINST A WEAK VERSION" p={popAt(now, T.weak + 0.4)} size={34} hide={1 - ramp(now, T.strong, T.strong + 0.3)} />
            <Chip x={960} y={200} t="HELD UP BETTER LATER" p={popAt(now, T.strong + 1.2)} size={38} fill={GOLD} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 9: prebunking
const PrebunkScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const end = now >= T.forty;
  return (
    <AbsoluteFill style={{ background: "#e6eef5" }}>
      <Svg>
        <Chip x={960} y={120} t="PREBUNKING" p={popAt(now, T.prebunk)} size={52} fill={GOLD} hide={end ? 0 : 1} />
        {now >= T.y2022 && !end && (
          <g>
            <EraBadge text="2022 · SHORT VIDEO ADS" />
            <g transform="translate(700 520)" {...O} strokeWidth={4}>
              <rect x={-420} y={-240} width={840} height={480} rx={22} fill="#2d2f45" />
              <rect x={-390} y={-210} width={780} height={380} rx={12} fill="#3d405b" />
              <Txt x={0} y={-60} t="SPOT THE TRICK:" size={40} color={PAL.paper} />
              <Txt x={0} y={10} t="SCARE · SCAPEGOAT · FALSE CHOICE" size={30} color={GOLD} />
              <rect x={-390} y={190} width={780} height={14} rx={7} fill="#5c6672" stroke="none" />
              <rect x={-390} y={190} width={780 * ramp(now, T.y2022, T.better)} height={14} rx={7} fill={PAL.coral} stroke="none" />
              <rect x={240} y={110} width={130} height={44} rx={8} fill={GOLD} strokeWidth={2} />
              <Txt x={305} y={142} t="AD" size={26} />
            </g>
            <g opacity={ramp(now, T.better, T.better + 0.4)}>
              <rect x={1260} y={330} width={540} height={180} rx={20} fill={PAL.paper} {...O} strokeWidth={3} />
              <Txt x={1530} y={400} t="AFTERWARDS:" size={30} />
              <Txt x={1530} y={460} t="BETTER AT SPOTTING TRICKS" size={30} color={PAL.sage} />
            </g>
          </g>
        )}
        {now >= T.modern && now < T.y2022 && <HandCaption now={now} text="the same idea, against manipulation tricks" start={T.modern} end={T.modern + 2.4} x={960} y={540} size={54} light={false} />}
        {end && (
          <g>
            <g transform={`translate(960 440) scale(${popAt(now, T.forty)})`}>
              <circle r={190} fill={PAL.paper} {...O} strokeWidth={5} />
              <path d={`M 0 0 L 0 -150 A 150 150 0 1 1 ${-150 * Math.sin(Math.PI / 3)} ${-150 * Math.cos(Math.PI / 3)} Z`} fill={PAL.sky} {...O} />
              <Txt x={0} y={250} t="≈ 40 MINUTES OF IT" size={44} />
            </g>
            <Chip x={960} y={900} t="THREE STEPS" p={popAt(now, T.three)} size={48} fill={GOLD} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

export const P12_SCENES = [
  { from: T.start, to: T.wire, C: PocketScene },
  { from: T.wire, to: T.variable, C: SkinnerScene },
  { from: T.variable, to: T.phone, C: SlotScene },
  { from: T.phone, to: T.skit, C: FeedScene },
  { from: T.skit, to: T.honest, C: SkitScene },
  { from: T.honest, to: T.y1961, C: AnswerScene },
  { from: T.y1961, to: T.modern, C: VaccineScene },
  { from: T.modern, to: T.end, C: PrebunkScene },
];

export const P12_SFX: readonly SfxCue[] = [
  { at: T.start, name: "whoosh-soft" },
  { at: T.pocket, name: "pop-small" },
  { at: T.wire, name: "whoosh" },
  { at: T.skinner, name: "camera-shutter" },
  { at: T.hungry, name: "camera-shutter" },
  { at: T.hungry + 4, name: "whoosh-soft" },
  { at: T.peck, name: "click" },
  { at: T.every, name: "pop-small" },
  { at: T.random, name: "pop-small" },
  { at: T.stopped, name: "pop-small" },
  { at: T.thousands, name: "clock-tick" },
  { at: T.variable, name: "whoosh" },
  { at: T.slot, name: "ding" },
  { at: T.phone, name: "whoosh-soft" },
  { at: T.pull, name: "swipe" },
  { at: T.something, name: "ding" },
  { at: T.like, name: "pop" },
  { at: T.message, name: "pop" },
  { at: T.video, name: "pop" },
  { at: T.keep, name: "swipe" },
  { at: T.skit, name: "whoosh" },
  { at: T.honest, name: "whoosh-soft" },
  { at: T.probably, name: "scrub" },
  { at: T.rayGun, name: "whoosh-soft" },
  { at: T.cia, name: "slam", gain: 0.6 },
  { at: T.fourDoors, name: "sparkle-twinkle" },
  { at: T.y1961, name: "whoosh-soft" },
  { at: T.vaccine, name: "pop-small" },
  { at: T.weak + 0.6, name: "swipe" },
  { at: T.strong, name: "whoosh" },
  { at: T.strong + 1.2, name: "ding" },
  { at: T.prebunk, name: "pop" },
  { at: T.y2022, name: "click" },
  { at: T.better, name: "ding" },
  { at: T.forty, name: "pop" },
  { at: T.three, name: "pop" },
];
