// Part 7 (17:31 "So far, every story has needed" → 20:30, before "Asch showed that a group"):
//  1 a war, a secret lab, a hospital — the next one needs none (door 3 pulses)
//  2 Swarthmore, 1951: Solomon Asch (no free photo → name tag) + lab card 4        3 the line card; alone, almost nobody errs
//  4 the actors answer A, one by one; his eyes say C, the room says A             5 results: 1 in 3, 3 in 4, 1 in 4 never
//  6 group size: 1 actor ≈ nothing, 3 ≈ a whole row        7 written privately → the pressure drops
//  8 why? three answers afterwards         9 2005, Emory: Gregory Berns (name tag), the scanner
// 10 inside: the group repaints what he sees (WHAT I SAY / WHAT I SEE)   11 standing alone: the amygdala alarm
// 12 2003: a game of catch, left out → pain       13 the campfire: cast out = danger      14 Skit 4 (the ruler)
// 15 one ally breaks the spell; FIND ONE ALLY
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, DrMid, Ethan, NameTag, PAL, Person, Toon, toonHandAt } from "../lib/cast";
import { Cam04, Classroom, DoorRoom, FEET, LineCard, MriRoom, SkitSet, Stage04 } from "../lib/places";
import { Bubble } from "../lib/props";
import { SkitBubbles, skit } from "../lib/skit";
import vo from "../lib/voiceover.json";
import { EraBadge, GOLD, HandCaption, LabCard, Txt } from "../lib/ui";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const HEAD_Y = -318;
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
const Thought: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly tx: number; readonly ty: number; readonly size?: number }> = ({ x, y, t, p, tx, ty, size = 32 }) =>
  p > 0.01 ? (
    <g opacity={Math.min(1, p)}>
      <circle cx={tx + (x - tx) * 0.3} cy={ty + (y - ty) * 0.3} r={10} fill={PAL.paper} {...O} />
      <circle cx={tx + (x - tx) * 0.6} cy={ty + (y - ty) * 0.6} r={15} fill={PAL.paper} {...O} />
      <g transform={`translate(${x} ${y}) scale(${p})`}>
        <ellipse rx={t.length * size * 0.33 + 40} ry={size * 1.6} fill={PAL.paper} {...O} strokeWidth={3} />
        <Txt x={0} y={size * 0.35} t={t} size={size} />
      </g>
    </g>
  ) : null;
const Bar: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly v: number; readonly label: string; readonly c?: string }> = ({ x, y, w, v, label, c = PAL.orange }) => (
  <g>
    <rect x={x} y={y} width={w} height={70} rx={14} fill={PAL.paper} {...O} strokeWidth={3} />
    <rect x={x + 6} y={y + 6} width={Math.max(0, (w - 12) * v)} height={58} rx={10} fill={c} stroke="none" />
    <Txt x={x} y={y - 18} t={label} size={30} anchor="start" />
  </g>
);

const P7 = at("So far, every story has needed");
const a = (phrase: string) => at(phrase, P7);
const e = (phrase: string) => endOf(phrase, P7);
const SK = skit(4);
const T = {
  start: P7,
  extremeEnd: e("something extreme"),
  war: a("A war."),
  lab: a("A secret lab."),
  hospital: a("A hospital."),
  none: a("The next one needs none"),
  strangers: a("Just a room full of strangers"),
  strangersEnd: e("a room full of strangers"),
  y1951: a("In 1951, at Swarthmore"),
  asch: a("Solomon Asch"),
  invited: a("invited students to a vision test"),
  easy: a("The task was almost insultingly easy"),
  easyEnd: e("almost insultingly easy"),
  line: a("Here's a line"),
  which: a("Which of these three lines"),
  alone: a("On their own, people almost never"),
  notAlone: a("But Ethan isn't alone"),
  actors: a("Everyone else in the room is working"),
  rounds: a("And on certain rounds"),
  turn: a("Now it's Ethan's turn"),
  eyes: a("His eyes say C"),
  room: a("The room says A"),
  third: a("people went along with the wrong answer about a third"),
  threeFour: a("About three out of four went along"),
  quarter: a("And about a quarter never gave in"),
  tweak: a("Asch kept tweaking it"),
  oneActor: a("With just one actor"),
  three: a("With three, the pressure"),
  privately: a("And when people could write their answer down"),
  dropped: a("the pressure dropped sharply"),
  why: a("So why would anyone deny"),
  asked: a("Asch asked them afterwards"),
  few: a("A few said they had honestly"),
  more: a("More said they'd started to doubt"),
  many: a("And many said they knew the group was wrong"),
  y2005: a("In 2005, at Emory University"),
  berns: a("Gregory Berns"),
  scanner: a("inside a brain scanner"),
  scans: a("When people went along with the group, the scans"),
  suggests: a("That suggests the group may change"),
  stood: a("And when people stood up for the right answer"),
  amygdala: a("the amygdala"),
  cost: a("Standing alone had a cost"),
  costEnd: e("Standing alone had a cost"),
  leftOut: a("Other research found that being left out"),
  catch: a("a simple computer game of catch"),
  pain: a("the distress of physical pain"),
  history: a("For most of human history"),
  threat: a("Your brain still treats it like a threat"),
  threatEnd: e("Your brain still treats it like a threat"),
  skit: SK.start,
  spell: a("But Asch found one thing that broke the spell"),
  oneOther: a("One other person giving the right answer"),
  ally: a("Just one ally"),
  partner: a("With a single partner"),
  remember: a("Remember this one"),
  end: a("Asch showed that a group"),
};
export const PART7_START = P7;
export const PART7_END = T.end;
// the six spoken "A." answers, one by one
const A_TIMES = (vo as { words: { word: string; start: number }[] }).words.filter((w) => w.word === "A." && w.start > T.rounds && w.start < T.turn).map((w) => w.start);

// the row: six actors, Ethan, one more actor (Ethan second from last)
const ROW = [150, 290, 430, 570, 710, 850, 1010, 1150];
const ETHAN_SEAT = 6;
const Asch: React.FC<React.ComponentProps<typeof Toon>> = (p) => <Toon body="shirt" color="#7d7a70" trousers="#4f4a45" hair="short" hairColor="#2b2420" {...p} />;
const Row: React.FC<{ readonly now: number; readonly ethanFace?: "neutral" | "worried" | "happy" | "shock"; readonly sweat?: number; readonly ally?: number }> = ({ ethanFace = "neutral", sweat = 0, ally = -1 }) => (
  <>
    {ROW.map((x, k) =>
      k === ETHAN_SEAT ? (
        <Ethan key={k} x={x} y={FEET} era="student" scale={1.0} sitting expression={ethanFace} sweat={sweat} />
      ) : (
        <Person key={k} x={x} y={FEET} n={k + 1} men scale={1.0} sitting expression={k === ally ? "happy" : "neutral"} />
      ),
    )}
  </>
);
const headY = (s: number) => FEET + s * (70 + HEAD_Y);

// ---------- 1: a war, a secret lab, a hospital
const ExtremeScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cross = ramp(now, T.none, T.none + 0.6);
  const items = [
    { t: "A WAR", at: T.war, x: 420 },
    { t: "A SECRET LAB", at: T.lab, x: 960 },
    { t: "A HOSPITAL", at: T.hospital, x: 1500 },
  ];
  const pulse = now >= T.strangers ? 0.6 + 0.4 * Math.sin(now * 6) : 0.3;
  return (
    <AbsoluteFill>
      <Stage04>
        <DoorRoom lit={[0.15, 0.15, pulse, 0.15]} />
      </Stage04>
      <Svg>
        {items.map((it) => (
          <g key={it.t} opacity={1 - ramp(now, T.strangers, T.strangers + 0.5)}>
            <Chip x={it.x} y={260} t={it.t} p={popAt(now, it.at)} size={44} />
            {cross > 0 && now >= it.at && <path d={`M ${it.x - 160} ${290} L ${it.x - 160 + 320 * cross} ${230}`} stroke={PAL.coral} strokeWidth={10} />}
          </g>
        ))}
        <HandCaption now={now} text="something extreme" start={t0 + 0.3} end={T.extremeEnd} hide={T.war} x={960} y={140} size={60} light={false} />
        <HandCaption now={now} text="a room full of strangers" start={T.strangers} end={T.strangersEnd} x={960} y={140} size={60} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 2: Swarthmore, 1951
const AschScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Stage04>
        <Classroom easel={false}>
          <Row now={now} />
          <Asch x={1500} y={FEET} expression="happy" facing={-1} leftArm={now >= T.invited ? 60 : 20} rightArm={20} />
        </Classroom>
      </Stage04>
      <Svg>
        <EraBadge text="1951 · SWARTHMORE COLLEGE" />
        {now >= T.asch && <NameTag x={1500} y={300} name="Solomon Asch" sub="psychologist" />}
        {now >= T.invited + 0.6 && (
          <g opacity={ramp(now, T.invited + 0.6, T.invited + 1)}>
            <LabCard x={1080} y={60} n={4} badge="1951 · SOLOMON ASCH" title="GROUP PRESSURE & JUDGMENT" accent={PAL.teal} w={900} />
          </g>
        )}
        <HandCaption now={now} text="almost insultingly easy" start={T.easy} end={T.easyEnd} x={960} y={1010} size={58} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 3: the line card; alone, almost nobody errs
const LineScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const alone = now >= T.alone;
  return (
    <AbsoluteFill style={{ background: "#f3e6cf" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#a9744f" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        <LineCard x={alone ? 160 : 500} y={120} s={alone ? 1.2 : 1.6} hi={alone ? "C" : undefined} />
        {alone && <Ethan x={1420} y={FEET} era="student" sitting expression="happy" />}
      </Stage04>
      <Svg>
        {!alone && <HandCaption now={now} text="which line matches?" start={T.which} end={T.which + 1.2} x={960} y={1010} size={58} />}
        {alone && (
          <g>
            <Bubble x={1640} y={300} w={180} lines={["C"]} tx={1440} ty={430} p={popAt(now, T.alone + 0.3)} size={56} />
            <Chip x={1420} y={1000} t="ALONE: UNDER 1% WRONG" p={popAt(now, T.alone + 0.9)} size={38} fill={GOLD} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 4: the actors say A, one by one
const ActorsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hi = now >= T.room ? "A" : now >= T.eyes ? "C" : undefined;
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <Classroom hi={hi}>
            <Row now={now} ethanFace={now >= T.turn ? "worried" : "neutral"} sweat={now >= T.room ? 1 : 0} />
          </Classroom>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1951 · SWARTHMORE" />
        {/* secret ACTOR badges only we can see */}
        {now < T.turn &&
          ROW.map((x, k) =>
            k === ETHAN_SEAT ? null : (
              <g key={k} transform={`translate(${x} ${headY(1) - 90}) scale(${popAt(now, T.actors + k * 0.12)})`}>
                <rect x={-58} y={-22} width={116} height={40} rx={10} fill={PAL.coral} {...O} />
                <Txt x={0} y={8} t="ACTOR" size={24} color={PAL.paper} />
              </g>
            ),
          )}
        {/* the six A's */}
        {now < T.turn &&
          A_TIMES.map((t, k) => (
            <g key={k} transform={`translate(${ROW[k]} ${headY(1) - 170}) scale(${popAt(now, t)})`}>
              <circle r={44} fill={PAL.paper} {...O} strokeWidth={3} />
              <Txt x={0} y={18} t="A" size={52} />
            </g>
          ))}
        <HandCaption now={now} text="the same wrong answer" start={T.rounds + 1.4} end={T.rounds + 2.8} hide={A_TIMES[0] ?? T.turn} x={760} y={1010} size={56} />
        <Chip x={720} y={150} t="HIS EYES: C" p={popAt(now, T.eyes)} size={42} fill={PAL.sky} />
        <Chip x={720} y={260} t="THE ROOM: A" p={popAt(now, T.room)} size={42} fill={PAL.coral} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 5: results
const Fig: React.FC<{ readonly x: number; readonly c: string; readonly mark?: boolean }> = ({ x, c, mark }) => (
  <g transform={`translate(${x} 640)`} {...O} strokeWidth={3}>
    <circle cx={0} cy={-150} r={48} fill={c} />
    <path d="M -70 60 Q -70 -80 0 -80 Q 70 -80 70 60 Z" fill={c} />
    {mark && (
      <g transform="translate(0 -10)">
        <path d="M -40 -40 L 40 -40 L 40 10 Q 40 50 0 70 Q -40 50 -40 10 Z" fill={PAL.paper} />
        <path d="M -18 8 L -4 24 L 22 -10" fill="none" stroke={PAL.sage} strokeWidth={8} />
      </g>
    )}
  </g>
);
const ResultsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const v = ramp(now, T.third, T.third + 1.2) * 0.33;
  const turned = Math.floor(ramp(now, T.threeFour + 0.4, T.threeFour + 1.6, 0, 3.01));
  return (
    <AbsoluteFill style={{ background: "#f3e6cf" }}>
      <Svg>
        <Bar x={360} y={190} w={1200} v={v} label="ANSWERS THAT WENT WITH THE GROUP" />
        <Txt x={1600} y={240} t="≈ 1 IN 3" size={40} anchor="start" color={PAL.coral} />
        {now >= T.threeFour &&
          [0, 1, 2, 3].map((k) => <Fig key={k} x={600 + k * 240} c={k < turned ? PAL.orange : PAL.sky} mark={k === 3 && now >= T.quarter} />)}
        <Chip x={720} y={880} t="3 IN 4: AT LEAST ONCE" p={popAt(now, T.threeFour + 1.6)} size={36} fill={PAL.orange} />
        <Chip x={1400} y={880} t="1 IN 4: NEVER" p={popAt(now, T.quarter + 0.3)} size={36} fill={PAL.sky} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 6: group size
const SizeScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const rows = [
    { t: "1 ACTOR", v: 0.04, at: T.oneActor },
    { t: "3 ACTORS", v: 0.9, at: T.three },
    { t: "A WHOLE ROW", v: 1, at: T.three + 2.2 },
  ];
  return (
    <AbsoluteFill style={{ background: "#f3e6cf" }}>
      <Svg>
        <Chip x={960} y={130} t="ASCH KEPT TWEAKING IT" p={popAt(now, T.tweak)} size={42} fill={GOLD} />
        {rows.map((r, k) => (
          <g key={r.t} opacity={ramp(now, r.at, r.at + 0.3)}>
            <Bar x={360} y={330 + k * 200} w={1200} v={r.v * ramp(now, r.at + 0.2, r.at + 1.2)} label={`${r.t} · PRESSURE`} />
            <g transform={`translate(1660 ${370 + k * 200})`}>
              {Array.from({ length: k === 0 ? 1 : k === 1 ? 3 : 6 }, (_, j) => (
                <circle key={j} cx={(j % 3) * 34} cy={Math.floor(j / 3) * 34 - 12} r={14} fill={PAL.coral} {...O} />
              ))}
            </g>
          </g>
        ))}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 7: written privately
const PrivateScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const fold = ramp(now, T.privately + 2.2, T.privately + 3);
  const hand = toonHandAt(560, FEET, 1.5, 1, 40);
  return (
    <AbsoluteFill style={{ background: "#f3e6cf" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#a9744f" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        <rect x={420} y={680} width={460} height={24} rx={6} fill={PAL.wood} {...O} />
        <path d="M 450 704 L 450 905 M 850 704 L 850 905" stroke={PAL.woodDark} strokeWidth={10} />
        <Ethan x={560} y={FEET} era="student" sitting expression="happy" rightArm={40} />
        <g transform={`translate(${hand.x + 40} 650) scale(${1 - fold * 0.5} 1)`} {...O}>
          <rect x={-70} y={-40} width={140} height={60} rx={4} fill={PAL.paper} />
          <Txt x={0} y={4} t="C" size={40} />
        </g>
      </Stage04>
      <Svg>
        <Bar x={1000} y={300} w={760} v={0.33} label="SAID OUT LOUD" />
        <g opacity={ramp(now, T.dropped, T.dropped + 0.3)}>
          <Bar x={1000} y={520} w={760} v={0.33 - 0.21 * ramp(now, T.dropped, T.dropped + 1.2)} label="WRITTEN PRIVATELY" c={PAL.sky} />
        </g>
        <HandCaption now={now} text="the pressure dropped sharply" start={T.dropped} end={T.dropped + 1.4} x={1380} y={760} size={52} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 8: why? three answers
const WhyScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const three = now >= T.asked;
  return (
    <AbsoluteFill>
      <Stage04>
        <Classroom easel={false} board="AFTERWARDS">
          {three ? (
            <>
              <Person x={420} y={FEET} n={2} men scale={1.1} sitting expression="neutral" />
              <Person x={960} y={FEET} n={4} men scale={1.1} sitting expression="worried" />
              <Ethan x={1500} y={FEET} era="student" scale={1.1} sitting expression="worried" />
            </>
          ) : (
            <Ethan x={960} y={FEET} era="student" scale={1.3} sitting expression="worried" sweat={1} />
          )}
        </Classroom>
      </Stage04>
      <Svg>
        {!three && <HandCaption now={now} text="deny something they can see?" start={T.why + 0.6} end={T.why + 2.2} x={960} y={1010} size={58} />}
        {three && (
          <g>
            <Thought x={420} y={460} tx={420} ty={560} t="I SAW IT THAT WAY" p={popAt(now, T.few)} size={28} />
            <Thought x={960} y={330} tx={960} ty={560} t="MAYBE MY EYES ARE OFF" p={popAt(now, T.more)} size={28} />
            <Thought x={1460} y={460} tx={1500} ty={560} t="I DIDN'T WANT TO STAND OUT" p={popAt(now, T.many)} size={28} />
            <Chip x={420} y={1010} t="A FEW" p={popAt(now, T.few + 0.3)} size={32} />
            <Chip x={960} y={1010} t="MORE" p={popAt(now, T.more + 0.3)} size={32} />
            <Chip x={1500} y={1010} t="MANY" p={popAt(now, T.many + 0.3)} size={32} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 9: Emory, 2005 — the scanner
const BernsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const slide = ramp(now, T.scanner, T.scanner + 2.2);
  return (
    <AbsoluteFill>
      <Stage04>
        <MriRoom>
          <g transform={`translate(${slide * 260} 0)`}>
            <g transform="translate(1000 560) rotate(-90)">
              <Ethan x={0} y={0} scale={1.1} era="subject" expression="neutral" leftArm={8} rightArm={8} />
            </g>
          </g>
          <DrMid x={1640} y={FEET} expression="happy" facing={-1} leftArm={50} rightArm={20} />
        </MriRoom>
      </Stage04>
      <Svg>
        <EraBadge text="2005 · EMORY UNIVERSITY" />
        {now >= T.berns && <NameTag x={1640} y={300} name="Gregory Berns" sub="neuroscientist" />}
        {now >= T.scanner + 0.6 && (
          <g opacity={ramp(now, T.scanner + 0.6, T.scanner + 1)}>
            <LabCard x={1040} y={60} badge="2005 · BERNS ET AL." title="fMRI OF SOCIAL CONFORMITY" accent={PAL.blue} w={820} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 10: the group repaints what he sees
const VisionScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const paint = ramp(now, T.scans + 2, T.scans + 5.5);
  const cards = now >= T.suggests;
  return (
    <AbsoluteFill style={{ background: "#ffe1ef" }}>
      <Svg>
        <rect x={0} y={880} width={1920} height={200} fill="#f2b5d1" stroke="none" />
        <path d="M 0 880 L 1920 880" {...O} />
        <rect x={160} y={100} width={360} height={70} rx={14} fill={PAL.paper} {...O} strokeWidth={3} />
        <Txt x={340} y={148} t="VISION ROOM" size={36} />
        {/* a big canvas with line A, being repainted a bit longer */}
        <rect x={360} y={220} width={620} height={560} rx={12} fill={PAL.paper} {...O} strokeWidth={4} />
        <path d={`M 520 ${700 - 300 - paint * 80} L 520 700`} stroke={INK} strokeWidth={16} />
        <Txt x={520} y={750} t="A" size={44} />
        <path d="M 820 320 L 820 700" stroke="#b8bec7" strokeWidth={16} strokeDasharray="20 14" />
        <Txt x={820} y={750} t="STANDARD" size={28} />
        <Brain x={1150} y={1040} scale={0.9} mood="neutral" leftArm={150} rightArm={30} />
        {/* the brush in the Brain's raised hand */}
        <g transform={`translate(1012 ${812 - 10 * Math.sin(now * 5)}) rotate(-20)`} {...O}>
          <rect x={-8} y={-110} width={16} height={110} fill={PAL.woodDark} />
          <path d="M -14 -110 L 14 -110 L 8 -150 L -8 -150 Z" fill={PAL.coral} />
        </g>
        <HandCaption now={now} text="seeing and judging shapes" start={T.scans + 2.4} end={T.scans + 4} hide={T.suggests} x={1420} y={300} size={50} light={false} />
        {cards && (
          <g>
            {[
              { t: "WHAT I SAY", x: 1340, d: 0 },
              { t: "WHAT I SEE", x: 1660, d: 0.7 },
            ].map((c) => (
              <g key={c.t} transform={`translate(${c.x} 380) scale(${popAt(now, T.suggests + c.d)})`}>
                <rect x={-140} y={-110} width={280} height={240} rx={16} fill={PAL.paper} {...O} strokeWidth={3} />
                <Txt x={0} y={-60} t={c.t} size={32} />
                <Txt x={0} y={80} t="A" size={110} color={PAL.coral} />
              </g>
            ))}
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 11: standing alone — the amygdala alarm
const AmygdalaScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const on = now >= T.amygdala;
  const blink = on ? 0.4 + 0.6 * Math.max(0, Math.sin(now * 8)) : 0;
  return (
    <AbsoluteFill style={{ background: "#ffe1ef" }}>
      <Svg>
        <rect x={0} y={880} width={1920} height={200} fill="#f2b5d1" stroke="none" />
        <path d="M 0 880 L 1920 880" {...O} />
        {/* control desk with a microphone: he says C */}
        <rect x={420} y={420} width={1080} height={160} rx={20} fill="#c7cdd6" {...O} strokeWidth={3} />
        <Chip x={720} y={360} t="HE SAYS: C" p={popAt(now, t0 + 0.4)} size={40} fill={PAL.sky} />
        <g transform="translate(1320 200)" {...O} strokeWidth={3}>
          <rect x={-150} y={-40} width={300} height={60} rx={12} fill={PAL.paper} />
          <Txt x={0} y={4} t="AMYGDALA" size={34} />
          <circle cx={0} cy={110} r={70} fill={PAL.orange} opacity={0.25 + blink * 0.75} />
          <circle cx={0} cy={110} r={100} fill="none" stroke={PAL.orange} strokeWidth={6} opacity={blink} />
        </g>
        <Brain x={960} y={1040} scale={1.0} mood={on ? "scared" : "neutral"} leftArm={30} rightArm={30} />
        <HandCaption now={now} text="standing alone had a cost" start={T.cost} end={T.costEnd} x={700} y={140} size={60} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 12: 2003 — left out of a game of catch
const Avatar: React.FC<{ readonly x: number; readonly y: number; readonly c: string; readonly label?: string }> = ({ x, y, c, label }) => (
  <g transform={`translate(${x} ${y})`} {...O} strokeWidth={3}>
    <circle cx={0} cy={-80} r={34} fill={c} />
    <path d="M -46 40 Q -46 -40 0 -40 Q 46 -40 46 40 Z" fill={c} />
    {label && <Txt x={0} y={90} t={label} size={28} color={PAL.paper} />}
  </g>
);
const CatchScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const ph = (now * 0.9) % 1;
  const left = Math.floor(now * 0.9) % 2 === 0;
  const bx = left ? 640 + ph * 520 : 1160 - ph * 520;
  const by = 420 - Math.sin(ph * Math.PI) * 160;
  const pain = ramp(now, T.catch, T.pain + 1);
  return (
    <AbsoluteFill style={{ background: "#e6eef5" }}>
      <Svg>
        <EraBadge text="2003 · UCLA" />
        {/* the computer screen */}
        <rect x={420} y={150} width={980} height={640} rx={24} fill="#3d405b" {...O} strokeWidth={4} />
        <rect x={460} y={190} width={900} height={560} rx={10} fill="#2d2f45" {...O} />
        <rect x={850} y={790} width={120} height={80} fill="#5c6672" {...O} />
        <rect x={760} y={860} width={300} height={24} rx={8} fill="#5c6672" {...O} />
        <Avatar x={640} y={520} c={PAL.sage} />
        <Avatar x={1160} y={520} c={PAL.mustard} />
        <Avatar x={900} y={680} c={PAL.orange} label="ETHAN" />
        <circle cx={bx} cy={by} r={20} fill={PAL.paper} {...O} />
        {/* the pain meter */}
        <g transform="translate(1640 300)" {...O} strokeWidth={3}>
          <rect x={-60} y={0} width={120} height={420} rx={20} fill={PAL.paper} />
          <rect x={-46} y={14 + 392 * (1 - pain)} width={92} height={392 * pain} rx={14} fill={PAL.coral} stroke="none" />
          <Txt x={0} y={470} t="PAIN AREA" size={30} />
        </g>
        <Chip x={910} y={110} t="EISENBERGER ET AL., 2003" p={popAt(now, T.catch)} size={32} />
        <HandCaption now={now} text="left out of the game" start={T.leftOut + 0.6} end={T.leftOut + 2} x={910} y={1000} size={56} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 13: the campfire — cast out
const CampfireScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walk = ramp(now, t0 + 0.6, T.threat);
  const flick = 1 + 0.08 * Math.sin(now * 14);
  return (
    <AbsoluteFill style={{ background: "#1f2440" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#2d2f45" stroke="none" />
        <ellipse cx={760} cy={800} rx={520} ry={140} fill="#ffb347" opacity={0.18} stroke="none" />
        {[460, 620, 900, 1060].map((x, k) => (
          <Person key={x} x={x} y={FEET} n={k + 2} men scale={1.0} sitting expression="happy" />
        ))}
        <Person x={1250 + walk * 520} y={FEET} n={6} men scale={1.0} expression="sad" facing={1} walkPhase={walk > 0 && walk < 1 ? now * 8 : undefined} opacity={1 - walk * 0.5} />
      </Stage04>
      <Svg>
        <g transform={`translate(760 820) scale(1 ${flick})`} {...O}>
          <path d="M -40 0 Q -60 -60 -10 -110 Q -6 -60 20 -70 Q 50 -40 40 0 Z" fill="#ff8c42" />
          <path d="M -16 0 Q -24 -40 4 -66 Q 20 -30 16 0 Z" fill="#ffd166" />
        </g>
        {/* eyes in the dark — cartoon, not scary */}
        {[[1700, 560], [1780, 600]].map(([x, y], k) => (
          <g key={k} opacity={ramp(now, T.history + 1.2 + k * 0.4, T.history + 1.8 + k * 0.4)}>
            <ellipse cx={x - 12} cy={y} rx={8} ry={6} fill="#ffe08a" />
            <ellipse cx={x + 12} cy={y} rx={8} ry={6} fill="#ffe08a" />
          </g>
        ))}
        <HandCaption now={now} text="your brain still treats it like a threat" start={T.threat} end={T.threatEnd} x={960} y={140} size={56} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 14: Skit 4 — the ruler
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const ex = 600;
  const hand = toonHandAt(ex, FEET, 1.5, -1, 50);
  const broken = now >= (SK.lines[SK.lines.length - 1]?.end ?? SK.end) - 0.3;
  return (
    <AbsoluteFill>
      <Stage04>
        <SkitSet>
          <LineCard x={40} y={190} s={0.7} hi="A" />
          {[0, 1, 2, 3, 4, 5, 6].map((k) => (
            <Person key={k} x={800 + k * 110} y={FEET - 90} scale={0.62} n={k + 1} men facing={-1} expression="neutral" leftArm={12} rightArm={12} />
          ))}
          <Ethan x={ex} y={FEET} era="today" expression={now >= (SK.lines[2]?.start ?? 0) ? "worried" : "neutral"} rightArm={20} leftArm={50} />
          <g transform={`translate(${hand.x - 10} ${hand.y - 10}) rotate(30)`} {...O}>
            {broken ? (
              <>
                <rect x={-80} y={-14} width={74} height={28} rx={3} fill={PAL.mustard} transform="rotate(-12 -40 0)" />
                <rect x={6} y={-14} width={74} height={28} rx={3} fill={PAL.mustard} transform="rotate(12 40 0)" />
              </>
            ) : (
              <rect x={-80} y={-14} width={160} height={28} rx={3} fill={PAL.mustard} />
            )}
            {!broken && [-60, -40, -20, 0, 20, 40, 60].map((x) => <path key={x} d={`M ${x} -14 L ${x} -2`} strokeWidth={2} />)}
          </g>
          <Brain x={1700} y={FEET} scale={0.95} mood={now >= (SK.lines[3]?.start ?? 0) ? "scared" : "worried"} leftArm={30} rightArm={30} />
          {/* the Brain's tiny helmet */}
          <path d={`M 1600 ${FEET - 238} Q 1700 ${FEET - 314} 1800 ${FEET - 238} Z`} fill={PAL.coral} {...O} strokeWidth={3} />
        </SkitSet>
      </Stage04>
      <Svg>
        <SkitBubbles
          now={now}
          lines={SK.lines}
          pos={{
            ETHAN: { x: 700, y: 140, tx: ex, ty: 380, w: 700 },
            BRAIN: { x: 1420, y: 150, tx: 1700, ty: 600, w: 760 },
          }}
        />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 15: one ally
const AllyScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const allyOn = now >= T.oneOther;
  const v = 0.33 - 0.27 * ramp(now, T.partner, T.partner + 1.6);
  return (
    <AbsoluteFill>
      <Stage04>
        <Classroom hi="C">
          <Row now={now} ethanFace={allyOn ? "happy" : "worried"} ally={allyOn ? 2 : -1} />
        </Classroom>
      </Stage04>
      <Svg>
        <EraBadge text="1951 · SWARTHMORE" />
        {allyOn && now < T.remember && (
          <g transform={`translate(${ROW[2]} ${headY(1) - 160}) scale(${popAt(now, T.oneOther + 0.3)})`}>
            <circle r={48} fill={PAL.sky} {...O} strokeWidth={3} />
            <Txt x={0} y={18} t="C" size={56} />
          </g>
        )}
        {allyOn && now < T.remember && <Chip x={ROW[2]} y={headY(1) - 260} t="ONE ALLY" p={popAt(now, T.ally)} size={36} fill={GOLD} />}
        {now >= T.partner && now < T.remember && (
          <g>
            <rect x={540} y={40} width={780} height={150} rx={18} fill={PAL.paper} {...O} strokeWidth={3} opacity={0.95} />
            <Bar x={580} y={100} w={700} v={v} label="WRONG ANSWERS · WITH ONE ALLY" />
          </g>
        )}
        {now >= T.remember && (
          <g transform={`translate(960 420) rotate(-4) scale(${popAt(now, T.remember)})`}>
            <rect x={-300} y={-110} width={600} height={220} rx={20} fill={GOLD} {...O} strokeWidth={4} />
            <Txt x={0} y={-30} t="REMEMBER THIS ONE" size={32} />
            <Txt x={0} y={44} t="FIND ONE ALLY" size={64} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

export const P7_SCENES = [
  { from: T.start, to: T.y1951, C: ExtremeScene },
  { from: T.y1951, to: T.line, C: AschScene },
  { from: T.line, to: T.notAlone, C: LineScene },
  { from: T.notAlone, to: T.third, C: ActorsScene },
  { from: T.third, to: T.tweak, C: ResultsScene },
  { from: T.tweak, to: T.privately, C: SizeScene },
  { from: T.privately, to: T.why, C: PrivateScene },
  { from: T.why, to: T.y2005, C: WhyScene },
  { from: T.y2005, to: T.scans, C: BernsScene },
  { from: T.scans, to: T.stood, C: VisionScene },
  { from: T.stood, to: T.leftOut, C: AmygdalaScene },
  { from: T.leftOut, to: T.history, C: CatchScene },
  { from: T.history, to: T.skit, C: CampfireScene },
  { from: T.skit, to: T.spell, C: SkitScene },
  { from: T.spell, to: T.end, C: AllyScene },
];

export const P7_SFX: readonly SfxCue[] = [
  { at: T.start, name: "whoosh-soft" },
  { at: T.war, name: "pop" },
  { at: T.lab, name: "pop" },
  { at: T.hospital, name: "pop" },
  { at: T.none, name: "swipe" },
  { at: T.strangers, name: "ding" },
  { at: T.y1951, name: "whoosh" },
  { at: T.asch, name: "pop-small" },
  { at: T.invited + 0.6, name: "click" },
  { at: T.line, name: "whoosh-soft" },
  { at: T.alone + 0.3, name: "ding" },
  { at: T.notAlone, name: "whoosh-soft" },
  { at: T.actors, name: "marker" },
  ...A_TIMES.map((t) => ({ at: t, name: "pop-small" as const })),
  { at: T.eyes, name: "click" },
  { at: T.room, name: "heartbeat", gain: 0.6 },
  { at: T.third, name: "whoosh-soft" },
  { at: T.threeFour + 0.4, name: "pop" },
  { at: T.quarter + 0.3, name: "sparkle-twinkle" },
  { at: T.tweak, name: "click" },
  { at: T.oneActor, name: "pop-small" },
  { at: T.three, name: "pop" },
  { at: T.privately, name: "marker" },
  { at: T.dropped, name: "swipe" },
  { at: T.why, name: "whoosh-soft" },
  { at: T.few, name: "pop-small" },
  { at: T.more, name: "pop-small" },
  { at: T.many, name: "pop-small" },
  { at: T.y2005, name: "whoosh" },
  { at: T.scanner, name: "clank" },
  { at: T.scans, name: "whoosh-soft" },
  { at: T.suggests, name: "pop" },
  { at: T.stood, name: "whoosh-soft" },
  { at: T.amygdala, name: "neuron-zap", gain: 0.6, len: 0.8 },
  { at: T.leftOut, name: "whoosh-soft" },
  { at: T.catch, name: "click" },
  { at: T.history, name: "whoosh" },
  { at: T.skit, name: "whoosh-soft" },
  { at: (SK.lines[SK.lines.length - 1]?.end ?? SK.end) - 0.3, name: "crunch-synth" },
  { at: T.spell, name: "whoosh" },
  { at: T.oneOther + 0.3, name: "ding" },
  { at: T.partner, name: "swipe" },
  { at: T.remember, name: "sparkle-twinkle" },
];
