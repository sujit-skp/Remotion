// Part 10 (26:19 "For decades this was told" → 29:08, before "Festinger noticed something else"… ends on
// "And here's what Festinger saw next"):
//  1 the simple story (real plaque photo) → "uniform → cruel"        2 what the tapes and interviews showed later
//  3 2002 BBC Prison Study: Haslam & Reicher (name tags) — believing in the group, its leader and its cause
//  4 1976 Halloween study (Seattle): masked kids in groups vs a named kid alone
//  5 sunglasses, a number, a team                                    6 Skit 6 (The Sunglasses)
//  7 a uniform, a number, a cause → all four doors → a date for the end of the world
//  8 1954: "Mrs Keech", the flood, the saucer, the believers         9 Festinger's observers + lab card 6
// 10 the night of December 20th: metal off, midnight, nothing, the second clock, 4:45 a.m. — "the world was saved"
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, DrMid, Ethan, Guard, Keech, NameTag, PAL, Person, Toon, toonHandAt } from "../lib/cast";
import { Corridor, DoorRoom, FEET, LivingRoom54, Porch, ReelToReel, SkitSet, Stage04 } from "../lib/places";
import { Calendar } from "../lib/props";
import { SkitBubbles, skit } from "../lib/skit";
import { ArchivePhoto, EraBadge, GOLD, HandCaption, LabCard, Txt } from "../lib/ui";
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

const P10 = at("For decades this was told");
const a = (phrase: string) => at(phrase, P10);
const e = (phrase: string) => endOf(phrase, P10);
const SK = skit(6);
const T = {
  start: P10,
  uniform: a("Put on a uniform"),
  strange: a("But here's the strange part"),
  recordings: a("Recordings and interviews released later"),
  powerless: a("make the prisoners feel powerless"),
  powerlessEnd: e("make the prisoners feel powerless"),
  harshest: a("One of the harshest guards"),
  movie: a("copied from a prison movie"),
  faked: a("One prisoner later said"),
  y2002: a("In 2002, two psychologists"),
  haslam: a("Alex Haslam"),
  reicher: a("Stephen Reicher"),
  bbc: a("for the BBC"),
  without: a("Without anyone pushing them"),
  unsettling: a("Their conclusion was more unsettling"),
  cruel: a("People do cruel things when they come to believe"),
  leader: a("and its leader"),
  cause: a("serves a good cause"),
  anon: a("Anonymity helps too"),
  halloween: a("In a Halloween study from 1976"),
  extra: a("took extra candy"),
  alone: a("When children came alone"),
  fewer: a("fewer than one in ten did"),
  shades: a("Mirrored sunglasses, numbers instead of names"),
  numbers: a("numbers instead of names"),
  team: a("a team you believe in"),
  easier: a("Each one makes it a little easier"),
  easierEnd: e("a little easier to stop being you"),
  skit: SK.start,
  recap: a("A uniform, a number, a cause"),
  four: a("Now put all four backdoors"),
  date: a("And add a date for the end of the world"),
  y1954: a("In 1954, a woman in the suburbs"),
  messages: a("receiving messages from beings"),
  flood: a("The messages warned that a great flood"),
  saucer: a("But true believers would be picked up"),
  gathered: a("A small group gathered around her"),
  jobs: a("Some quit their jobs"),
  money: a("Some gave away their money"),
  doctor: a("A doctor among them lost"),
  inside: a("Inside the group were a few new members"),
  festinger: a("led by Leon Festinger"),
  notes: a("quietly taking notes"),
  oneThing: a("Festinger wanted to know one thing"),
  fails: a("What happens to a belief when the prophecy fails"),
  failsEnd: e("when the prophecy fails"),
  night20: a("On the night of December 20th"),
  zippers: a("Zippers."),
  buttons: a("Buttons."),
  bra: a("Bra wires."),
  midnight: a("Midnight came."),
  nothing: a("Nothing."),
  hours: a("Hours passed."),
  second: a("Someone noticed a second clock"),
  wasnt: a("It wasn't."),
  quarter: a("Around a quarter to five"),
  light: a("The little group had spread so much light"),
  saw: a("And here's what Festinger saw next"),
  end: a("Before that night, the group had avoided reporters"),
};
export const PART10_START = P10;
export const PART10_END = T.end;

// ---------- 1: the simple story
const StoryScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const plaqueEnd = t0 + 3.6;
  if (now < plaqueEnd)
    return (
      <AbsoluteFill>
        <ArchivePhoto src="brainwash/archival/ch6-spe-plaque.jpg" p={prog(now, t0, plaqueEnd)} from={{ z: 1.02, x: 0, y: 0 }} to={{ z: 1.15, x: 0, y: 0 }} caption="Plaque at the site, Stanford · Eric E. Castro · CC BY 2.0" />
      </AbsoluteFill>
    );
  const tear = ramp(now, T.strange, t1);
  return (
    <AbsoluteFill style={{ background: "#e9e2d2" }}>
      <Svg>
        <g transform={`translate(960 520) rotate(${-tear * 6})`}>
          <rect x={-560} y={-300} width={1120} height={600} rx={18} fill={PAL.paper} {...O} strokeWidth={4} />
          <Txt x={0} y={-200} t="THE SIMPLE STORY" size={48} color={PAL.coral} />
          <g transform="translate(-260 40)" {...O} strokeWidth={3}>
            <path d="M -90 -120 L -40 -150 L 40 -150 L 90 -120 L 70 140 L -70 140 Z" fill="#c9ae7c" />
            <Txt x={0} y={20} t="UNIFORM" size={30} />
          </g>
          <path d="M -110 40 L 90 40 M 60 10 L 90 40 L 60 70" stroke={INK} strokeWidth={10} fill="none" />
          <Txt x={280} y={60} t="CRUEL" size={90} color={PAL.coral} />
          {tear > 0.05 && <path d={`M 40 -300 L 10 -120 L 60 0 L 0 140 L ${40 + tear * 20} 300`} stroke="#e9e2d2" strokeWidth={10 + tear * 30} fill="none" />}
        </g>
        <Chip x={960} y={990} t="BUT HERE'S THE STRANGE PART" p={popAt(now, T.strange)} size={40} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 2: what came out later
const LaterScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const photoEnd = t0 + 4;
  if (now < photoEnd)
    return (
      <AbsoluteFill>
        <ArchivePhoto src="brainwash/archival/ch6-spe-prisoner-4325.jpg" fit="contain" p={prog(now, t0, photoEnd)} from={{ z: 1.02, x: 0, y: 0 }} to={{ z: 1.12, x: 0, y: 20 }} caption="Stanford Prison Experiment, 1971 · Philip G. Zimbardo · CC BY-SA 4.0" />
        <Svg>
          <Chip x={420} y={540} t="RELEASED LATER" p={popAt(now, t0 + 0.6)} size={38} fill={GOLD} />
        </Svg>
      </AbsoluteFill>
    );
  const movie = now >= T.harshest;
  const faked = now >= T.faked;
  const gh = toonHandAt(760, FEET, 1.5, 1, 60);
  return (
    <AbsoluteFill>
      <Stage04>
        <Corridor>
          {!movie && <ReelToReel x={480} y={640} s={1.1} />}
          {!movie && <rect x={360} y={640} width={240} height={140} fill="#8d949c" {...O} />}
          {movie && <Guard x={760} y={FEET} expression="neutral" leftArm={20} rightArm={60} />}
          {faked && <Person x={1500} y={FEET} n={4} men uniform="#ece6d6" expression="smug" />}
        </Corridor>
      </Stage04>
      <Svg>
        {!movie && (
          <g transform={`translate(1240 420) scale(${popAt(now, photoEnd + 0.3)})`}>
            <rect x={-380} y={-130} width={760} height={260} rx={16} fill={PAL.paper} {...O} strokeWidth={3} />
            <Txt x={0} y={-70} t="THE GUARDS' BRIEFING:" size={32} color={PAL.blue} />
            <Txt x={0} y={0} t="MAKE THE PRISONERS" size={44} />
            <Txt x={0} y={60} t="FEEL POWERLESS" size={44} color={PAL.coral} />
          </g>
        )}
        {movie && (
          <g transform={`translate(${gh.x + 110} ${gh.y - 60}) rotate(-6) scale(${popAt(now, T.movie)})`} {...O} strokeWidth={3}>
            <rect x={-120} y={-30} width={240} height={150} fill="#3d405b" />
            <path d={`M -120 -30 L -120 -70 L 120 -30 Z`} fill="#3d405b" />
            {[-80, -20, 40].map((x) => (
              <path key={x} d={`M ${x} -58 L ${x + 30} -40`} stroke={PAL.paper} strokeWidth={6} />
            ))}
            <Txt x={0} y={60} t="PRISON MOVIE" size={28} color={PAL.paper} />
          </g>
        )}
        {movie && !faked && <Chip x={760} y={200} t="ACTING A PART" p={popAt(now, T.harshest + 0.8)} size={36} fill={GOLD} />}
        {faked && (
          <g transform={`translate(1500 260) scale(${popAt(now, T.faked + 0.6)})`}>
            <ellipse rx={300} ry={70} fill={PAL.paper} {...O} strokeWidth={3} />
            <Txt x={0} y={12} t="I PARTLY FAKED IT" size={36} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 3: the BBC Prison Study, 2002
const Haslam: React.FC<React.ComponentProps<typeof Toon>> = (p) => <Toon body="shirt" color="#3d6b8c" trousers="#3d405b" hair="short" hairColor="#8a6a4a" glasses {...p} />;
const Reicher: React.FC<React.ComponentProps<typeof Toon>> = (p) => <Toon body="shirt" color="#7a5c4a" trousers="#3d405b" hair="short" hairColor="#2b2420" beard {...p} />;
const BbcScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const concl = now >= T.unsettling;
  const fh = toonHandAt(600, FEET, 1.5, 1, 150);
  const items = [
    { t: "BELIEVE IN THE GROUP", at: T.cruel + 1.4 },
    { t: "…AND ITS LEADER", at: T.leader },
    { t: "…AND A 'GOOD CAUSE'", at: T.cause },
  ];
  return (
    <AbsoluteFill>
      <Stage04>
        <Corridor>
          {!concl && (
            <>
              <Haslam x={420} y={FEET} expression="neutral" leftArm={20} rightArm={20} opacity={ramp(now, T.haslam, T.haslam + 0.3)} />
              <Reicher x={640} y={FEET} expression="neutral" leftArm={20} rightArm={20} opacity={ramp(now, T.reicher, T.reicher + 0.3)} />
              <Guard x={1180} y={FEET} expression="worried" facing={-1} leftArm={20} rightArm={20} opacity={ramp(now, T.without, T.without + 0.4)} />
              <Guard x={1420} y={FEET} expression="neutral" facing={-1} leftArm={20} rightArm={20} opacity={ramp(now, T.without, T.without + 0.4)} />
            </>
          )}
          {concl && <Guard x={600} y={FEET} expression="happy" leftArm={20} rightArm={150} />}
        </Corridor>
      </Stage04>
      <Svg>
        <EraBadge text="2002 · THE BBC PRISON STUDY" />
        {!concl && now >= T.haslam && <NameTag x={420} y={300} name="Alex Haslam" />}
        {!concl && now >= T.reicher && <NameTag x={640} y={220} name="Stephen Reicher" />}
        {!concl && <Chip x={1300} y={240} t="NOT SIMPLY TYRANTS" p={popAt(now, T.without + 0.6)} size={36} fill={GOLD} />}
        {concl && (
          <g>
            {/* the flag the guard believes in */}
            <g transform={`translate(${fh.x} ${fh.y - 200})`} {...O} strokeWidth={3}>
              <path d="M 0 0 L 0 260" strokeWidth={6} />
              <path d="M 0 0 L 200 30 L 0 70 Z" fill={PAL.coral} />
            </g>
            <HandCaption now={now} text="more unsettling" start={T.unsettling} end={T.unsettling + 1} hide={T.cruel} x={1260} y={160} size={58} light={false} />
            {items.map((it, k) => (
              <Chip key={it.t} x={1300} y={300 + k * 140} t={it.t} p={popAt(now, it.at)} size={36} fill={k === 2 ? GOLD : PAL.paper} />
            ))}
            <Chip x={1300} y={760} t="→ CRUELTY 'SERVES THE CAUSE'" p={popAt(now, T.cause + 1)} size={40} fill={PAL.coral} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 4: the Halloween study
const Ghostie: React.FC<{ readonly x: number; readonly y: number; readonly c: string }> = ({ x, y, c }) => (
  <g transform={`translate(${x} ${y})`} {...O} strokeWidth={2.6}>
    <path d="M -50 0 L -50 -150 Q -50 -220 0 -220 Q 50 -220 50 -150 L 50 0 L 33 -14 L 17 0 L 0 -14 L -17 0 L -33 -14 Z" fill={c} />
    <ellipse cx={-17} cy={-165} rx={8} ry={11} fill={INK} />
    <ellipse cx={17} cy={-165} rx={8} ry={11} fill={INK} />
  </g>
);
const HalloweenScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const alone = now >= T.alone;
  return (
    <AbsoluteFill>
      <Stage04>
        <Porch>
          {!alone &&
            [1180, 1290, 1400, 1510].map((x, k) => <Ghostie key={x} x={x} y={FEET} c={[PAL.paper, "#d7c7f0", "#c9e6c0", "#f7d7a8"][k]} />)}
          {alone && <Person x={1300} y={FEET} n={3} scale={0.75} expression="neutral" />}
        </Porch>
      </Stage04>
      <Svg>
        <EraBadge text="1976 · SEATTLE · HALLOWEEN" />
        <Chip x={960} y={100} t="ANONYMITY HELPS TOO" p={popAt(now, T.anon)} size={40} fill={GOLD} hide={1 - ramp(now, T.halloween + 2, T.halloween + 2.4)} />
        {!alone && <Chip x={1350} y={560} t="IN A GROUP · NO NAMES" p={popAt(now, T.halloween + 2.4)} size={30} />}
        {!alone && (
          <g opacity={ramp(now, T.extra, T.extra + 0.4)}>
            <rect x={140} y={120} width={980} height={130} rx={18} fill={PAL.paper} {...O} strokeWidth={3} />
            <Txt x={630} y={170} t="TOOK EXTRA CANDY" size={32} />
            <Txt x={630} y={225} t="MORE THAN HALF" size={48} color={PAL.coral} />
          </g>
        )}
        {alone && (
          <g>
            <NameTag x={1300} y={420} name="Sam" sub="gave her name" />
            <g opacity={ramp(now, T.fewer, T.fewer + 0.4)}>
              <rect x={140} y={120} width={980} height={130} rx={18} fill={PAL.paper} {...O} strokeWidth={3} />
              <Txt x={630} y={170} t="ALONE · NAME GIVEN" size={32} />
              <Txt x={630} y={225} t="FEWER THAN 1 IN 10" size={48} color={PAL.blue} />
            </g>
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 5: three icons
const IconsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill style={{ background: "#efe4c8" }}>
      <Svg>
        <g transform={`translate(420 460) scale(${popAt(now, T.shades) * 2})`} {...O} strokeWidth={2}>
          <path d="M -80 0 L 80 0" strokeWidth={4} />
          {[-1, 1].map((s) => (
            <path key={s} d={`M ${s * 6} 0 L ${s * 70} 0 Q ${s * 74} 40 ${s * 44} 44 Q ${s * 12} 40 ${s * 6} 0 Z`} fill="#9fb8c8" />
          ))}
        </g>
        <g transform={`translate(960 460) scale(${popAt(now, T.numbers)})`}>
          <rect x={-150} y={-90} width={300} height={180} rx={14} fill={PAL.paper} {...O} strokeWidth={4} />
          <Txt x={0} y={30} t="#6150" size={80} />
        </g>
        <g transform={`translate(1500 340) scale(${popAt(now, T.team)})`} {...O} strokeWidth={4}>
          <path d="M 0 0 L 0 300" strokeWidth={8} />
          <path d="M 0 0 L 240 40 L 0 100 Z" fill={PAL.coral} />
        </g>
        <Txt x={420} y={640} t="NO EYES" size={40} />
        <Txt x={960} y={640} t="NO NAME" size={40} />
        <Txt x={1500} y={700} t="A TEAM" size={40} />
        <HandCaption now={now} text="a little easier to stop being you" start={T.easier + 0.6} end={T.easierEnd} x={960} y={900} size={64} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 6: Skit 6 — The Sunglasses
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const ex = 620;
  const bx = 1300;
  return (
    <AbsoluteFill>
      <Stage04>
        <SkitSet>
          <Ethan x={ex} y={FEET} era="guard" shades={now >= t0 + 0.6} expression="neutral" leftArm={20} rightArm={20} />
          <Brain x={bx} y={FEET} scale={1.0} mood="happy" leftArm={20} rightArm={20} />
          {/* the Brain's own tiny mirrored shades, at attention */}
          <g transform={`translate(${bx} ${FEET - 186})`} {...O} strokeWidth={2}>
            <path d="M -50 0 L 50 0" strokeWidth={4} />
            {[-1, 1].map((s) => (
              <path key={s} d={`M ${s * 4} 0 L ${s * 44} 0 Q ${s * 46} 26 ${s * 26} 28 Q ${s * 8} 26 ${s * 4} 0 Z`} fill="#9fb8c8" />
            ))}
          </g>
        </SkitSet>
      </Stage04>
      <Svg>
        <SkitBubbles
          now={now}
          lines={SK.lines}
          pos={{
            ETHAN: { x: 560, y: 210, tx: ex, ty: 400, w: 640 },
            BRAIN: { x: 1320, y: 210, tx: bx, ty: 560, w: 760 },
          }}
        />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 7: recap → four doors → the date
const RecapScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const doors = now >= T.four;
  return (
    <AbsoluteFill>
      <Stage04>
        <DoorRoom lit={doors ? [1, 1, 1, 1] : [0.15, 0.15, 0.15, 0.15]} />
      </Stage04>
      <Svg>
        {!doors &&
          ["A UNIFORM", "A NUMBER", "A CAUSE"].map((t, k) => <Chip key={t} x={520 + k * 440} y={210} t={t} p={popAt(now, T.recap + k * 0.9)} size={44} />)}
        {doors && <HandCaption now={now} text="all four backdoors" start={T.four + 0.6} end={T.four + 1.8} hide={T.date} x={960} y={140} size={60} light={false} />}
        {now >= T.date && <Calendar x={960} y={140} top="DOOMSDAY" big="DEC 21" s={0.9} />}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 8: 1954 — Mrs Keech
const Wave: React.FC<{ readonly x: number; readonly y: number; readonly now: number }> = ({ x, y, now }) => (
  <g transform={`translate(${x} ${y})`} {...O} strokeWidth={4}>
    <path d={`M -120 40 Q -60 ${-60 + 10 * Math.sin(now * 3)} 0 0 Q 40 -40 80 -10 Q 50 -60 0 -60 Q -80 -40 -120 40 Z`} fill={PAL.sky} />
  </g>
);
const KeechScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const believers = [
    { x: 1160, at: T.gathered, n: 2 },
    { x: 1340, at: T.jobs, n: 3 },
    { x: 1520, at: T.money, n: 5 },
  ];
  return (
    <AbsoluteFill>
      <Stage04>
        <LivingRoom54 clock={0.5} saucer={ramp(now, T.saucer, T.saucer + 0.6)}>
          <rect x={440} y={700} width={360} height={24} rx={6} fill={PAL.wood} {...O} />
          <path d="M 470 724 L 470 905 M 770 724 L 770 905" stroke={PAL.woodDark} strokeWidth={10} />
          <Keech x={620} y={FEET} sitting expression="happy" leftArm={20} rightArm={70} />
          {believers.map((b) => (
            <Person key={b.x} x={b.x} y={FEET} n={b.n} expression="happy" opacity={ramp(now, b.at, b.at + 0.4)} />
          ))}
          <DrMid x={1720} y={FEET} expression="worried" facing={-1} opacity={ramp(now, T.doctor, T.doctor + 0.4)} />
        </LivingRoom54>
      </Stage04>
      <Svg>
        <EraBadge text="1954 · SUBURBS OF CHICAGO" />
        {now >= T.y1954 + 1 && <NameTag x={620} y={380} name="“Mrs Keech”" sub="the name used in the book" w={340} />}
        <g transform={`translate(380 500) rotate(-4) scale(${popAt(now, T.flood)})`}>
          <rect x={-150} y={-90} width={300} height={180} rx={10} fill={PAL.paper} {...O} strokeWidth={3} />
          <Txt x={0} y={-30} t="A GREAT FLOOD" size={30} color={PAL.blue} />
          <Txt x={0} y={20} t="BEFORE DAWN" size={30} />
          <Txt x={0} y={66} t="DEC 21" size={36} color={PAL.coral} />
        </g>
        {now >= T.flood + 0.6 && now < T.gathered && <Wave x={380} y={700} now={now} />}
        <Chip x={1440} y={560} t="MIDNIGHT: A FLYING SAUCER" p={popAt(now, T.saucer + 0.4)} size={30} hide={1 - ramp(now, T.gathered, T.gathered + 0.3)} />
        <Chip x={1340} y={200} t="QUIT JOBS" p={popAt(now, T.jobs)} size={28} />
        <Chip x={1520} y={110} t="GAVE AWAY MONEY" p={popAt(now, T.money)} size={28} />
        <Chip x={1720} y={290} t="LOST HIS COLLEGE JOB" p={popAt(now, T.doctor + 0.4)} size={26} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 9: Festinger's observers
const Festinger: React.FC<React.ComponentProps<typeof Toon>> = (p) => <Toon body="shirt" color="#5a6b4a" trousers="#3d405b" hair="short" hairColor="#2b2420" glasses {...p} />;
const Notebook: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) rotate(-8)`} {...O} strokeWidth={2.4}>
    <rect x={-26} y={-34} width={52} height={68} rx={4} fill={PAL.paper} />
    <path d="M -16 -16 L 16 -16 M -16 0 L 16 0 M -16 16 L 8 16" strokeWidth={1.6} />
  </g>
);
const SpiesScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const q = now >= T.oneThing;
  return (
    <AbsoluteFill>
      <Stage04>
        <LivingRoom54 clock={0.55} saucer={0.5}>
          <Keech x={620} y={FEET} sitting expression="happy" leftArm={20} rightArm={20} />
          <Person x={1000} y={FEET} n={2} expression="happy" />
          <Festinger x={1240} y={FEET} expression="neutral" leftArm={20} rightArm={50} />
          <Person x={1480} y={FEET} n={6} men expression="neutral" rightArm={50} />
          <Person x={1700} y={FEET} n={3} expression="happy" />
        </LivingRoom54>
      </Stage04>
      <Svg>
        <EraBadge text="1954 · SUBURBS OF CHICAGO" />
        {now >= T.notes && (
          <>
            <Notebook x={1335} y={620} />
            <Notebook x={1575} y={620} />
          </>
        )}
        {now >= T.festinger && <NameTag x={1240} y={300} name="Leon Festinger" sub="psychologist" />}
        {q && (
          <g opacity={ramp(now, T.oneThing, T.oneThing + 0.4)}>
            <LabCard x={1130} y={60} n={6} badge="1956 · FESTINGER, RIECKEN & SCHACHTER" title="WHEN PROPHECY FAILS" accent={PAL.plum} w={1000} />
          </g>
        )}
        <HandCaption now={now} text="what happens when the prophecy fails?" start={T.fails} end={T.failsEnd} x={960} y={1010} size={56} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 10: the night of December 20th
const NightScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const clock = now < T.midnight ? 0.75 + 0.25 * ramp(now, T.night20, T.midnight) : now < T.hours ? 1 : 1 + ramp(now, T.hours, T.quarter, 0, 4.75);
  const saved = now >= T.light;
  const items = [
    { t: "ZIPPERS", at: T.zippers },
    { t: "BUTTONS", at: T.buttons },
    { t: "BRA WIRES", at: T.bra },
  ];
  const hour = now >= T.quarter ? "4:45 A.M." : now >= T.midnight ? "12:00" : "11:45";
  return (
    <AbsoluteFill>
      <Stage04>
        <LivingRoom54 clock={clock % 1} saucer={0}>
          <Keech x={620} y={FEET} sitting expression={saved ? "happy" : now >= T.nothing ? "worried" : "neutral"} leftArm={20} rightArm={now >= T.quarter ? 70 : 20} />
          {[1000, 1240, 1480].map((x, k) => (
            <Person key={x} x={x} y={FEET} n={[2, 5, 3][k]} expression={saved ? "happy" : now >= T.nothing ? "worried" : "neutral"} leftArm={saved ? 150 : 20} rightArm={20} />
          ))}
        </LivingRoom54>
      </Stage04>
      <Svg>
        <EraBadge text={`DEC 20–21, 1954 · ${hour}`} />
        {items.map((it, k) => (
          <Chip key={it.t} x={320 + k * 0} y={420 + k * 90} t={it.t} p={popAt(now, it.at)} size={30} hide={1 - ramp(now, T.midnight, T.midnight + 0.3)} />
        ))}
        {now >= T.night20 && now < T.midnight && (
          <g transform="translate(720 690)" {...O} strokeWidth={3}>
            <path d="M -70 -40 Q 0 20 70 -40 Z" fill="#c9ccd3" />
          </g>
        )}
        <HandCaption now={now} text="nothing" start={T.nothing} end={T.nothing + 0.5} hide={T.hours} x={960} y={1010} size={64} />
        {now >= T.second && now < T.quarter && (
          <g transform="translate(920 170)" {...O} strokeWidth={3}>
            <circle r={60} fill={PAL.paper} />
            <path d="M 0 0 L 0 -40 M 0 0 L -28 -24" strokeWidth={5} />
            <Txt x={0} y={100} t={now >= T.wasnt ? "SLOW" : "11:55?"} size={32} color={now >= T.wasnt ? PAL.coral : INK} />
          </g>
        )}
        {now >= T.quarter && (
          <g transform={`translate(380 440) rotate(-3) scale(${popAt(now, T.quarter + 0.6)})`}>
            <rect x={-170} y={-70} width={340} height={140} rx={10} fill={PAL.paper} {...O} strokeWidth={3} />
            <Txt x={0} y={-10} t="A NEW MESSAGE" size={30} color={PAL.blue} />
            <Txt x={0} y={40} t="4:45 A.M." size={34} />
          </g>
        )}
        {saved && (
          <g opacity={ramp(now, T.light, T.light + 0.6)}>
            {Array.from({ length: 10 }, (_, k) => (
              <path key={k} d={`M 960 560 L ${960 + 900 * Math.cos((k / 10) * Math.PI * 2)} ${560 + 900 * Math.sin((k / 10) * Math.PI * 2)}`} stroke="#fff3c2" strokeWidth={30} opacity={0.25} />
            ))}
            <Chip x={960} y={150} t="“THE WORLD WAS SAVED”" p={popAt(now, T.light + 0.4)} size={46} fill={GOLD} />
          </g>
        )}
        <HandCaption now={now} text="and here's what Festinger saw next" start={T.saw} end={T.saw + 1.6} x={960} y={1010} size={56} />
      </Svg>
    </AbsoluteFill>
  );
};

export const P10_SCENES = [
  { from: T.start, to: T.recordings, C: StoryScene },
  { from: T.recordings, to: T.y2002, C: LaterScene },
  { from: T.y2002, to: T.anon, C: BbcScene },
  { from: T.anon, to: T.shades, C: HalloweenScene },
  { from: T.shades, to: T.skit, C: IconsScene },
  { from: T.skit, to: T.recap, C: SkitScene },
  { from: T.recap, to: T.y1954, C: RecapScene },
  { from: T.y1954, to: T.inside, C: KeechScene },
  { from: T.inside, to: T.night20, C: SpiesScene },
  { from: T.night20, to: T.end, C: NightScene },
];

export const P10_SFX: readonly SfxCue[] = [
  { at: T.start, name: "camera-shutter" },
  { at: T.start + 3.6, name: "whoosh-soft" },
  { at: T.strange, name: "scrub" },
  { at: T.recordings, name: "camera-shutter" },
  { at: T.recordings + 4, name: "whoosh-soft" },
  { at: T.harshest, name: "swipe" },
  { at: T.faked, name: "pop-small" },
  { at: T.y2002, name: "whoosh" },
  { at: T.without, name: "pop" },
  { at: T.cruel + 1.4, name: "pop-small" },
  { at: T.leader, name: "pop-small" },
  { at: T.cause, name: "pop-small" },
  { at: T.anon, name: "whoosh-soft" },
  { at: T.extra, name: "pop" },
  { at: T.alone, name: "swipe" },
  { at: T.fewer, name: "ding" },
  { at: T.shades, name: "pop" },
  { at: T.numbers, name: "pop" },
  { at: T.team, name: "pop" },
  { at: T.skit, name: "whoosh" },
  { at: T.recap, name: "click" },
  { at: T.four, name: "sparkle-twinkle" },
  { at: T.date, name: "clock-tick" },
  { at: T.y1954, name: "whoosh-soft" },
  { at: T.flood, name: "pop-small" },
  { at: T.saucer, name: "heavenly-shimmer" },
  { at: T.gathered, name: "footsteps" },
  { at: T.doctor, name: "pop-small" },
  { at: T.inside, name: "whoosh-soft" },
  { at: T.notes, name: "marker" },
  { at: T.oneThing, name: "click" },
  { at: T.night20, name: "whoosh-soft" },
  { at: T.zippers, name: "pop-small" },
  { at: T.buttons, name: "click" },
  { at: T.bra, name: "pop-small" },
  { at: T.hours, name: "clock-tick" },
  { at: T.second, name: "click" },
  { at: T.quarter, name: "marker" },
  { at: T.light, name: "heavenly-shimmer" },
];
