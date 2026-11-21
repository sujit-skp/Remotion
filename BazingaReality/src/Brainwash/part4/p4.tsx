// Part 4 (12:27 "But that wasn't the story America heard" → 13:57, before "At McGill University"):
//  1 the 1959 novel → the 1962 film (paperback, cinema marquee, a queen of diamonds)
//  2 the Cold War fear: a remote control aimed at a switch inside a head
//  3 the CIA doesn't believe Schein and Lifton: two agents imagine "something faster"
//  4 Allen Dulles (real photo first) → "brain warfare" → APPROVED → MKULTRA
//  5 Sidney Gottlieb (real photo first) on his real signed approval page → money through a "foundation" to the labs
//  6 LSD in a coffee cup         7 Frank Olson (real photo first) → a quiet hotel at night → 1953 … 1975
//  8 the four doors: not the Wire — the Wipe
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, DrMid, DrSuit, Ethan, Hand, NameTag, PAL } from "../lib/cast";
import { Cam04, CiaOffice, DoorRoom, FEET, Stage04, Teacup } from "../lib/places";
import { Calendar } from "../lib/props";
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
const Chip: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly size?: number; readonly fill?: string; readonly rot?: number; readonly hide?: number }> = ({ x, y, t, p, size = 40, fill = PAL.paper, rot = 0, hide = 1 }) =>
  p > 0.01 && hide > 0.01 ? (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${p})`} opacity={hide}>
      <rect x={-t.length * size * 0.32 - 30} y={-size * 0.95} width={t.length * size * 0.64 + 60} height={size * 1.75} rx={18} fill={fill} {...O} strokeWidth={3} />
      <Txt x={0} y={size * 0.33} t={t} size={size} />
    </g>
  ) : null;

const P4 = at("But that wasn't the story");
const a = (phrase: string) => at(phrase, P4);
const T = {
  start: P4,
  novel: a("In 1959, a novel"),
  manchurian: a("The Manchurian Candidate"),
  sleeper: a("a sleeper assassin"),
  film: a("In 1962 it became"),
  idea: a("The idea of a hidden switch"),
  remote: a("by remote control"),
  coldWar: a("the great fears of the Cold War"),
  cia: a("But the CIA didn't believe"),
  sure: a("They were sure the communists"),
  faster: a("something faster"),
  fasterEnd: endOf("something faster", P4),
  april: a("In April 1953"),
  dulles: a("Allen Dulles"),
  warfare: a("brain warfare"),
  approved: a("he approved a secret program"),
  called: a("They called it MKUltra"),
  runBy: a("MKUltra was run by"),
  gottlieb: a("Sidney Gottlieb"),
  decade: a("Over the next decade"),
  universities: a("at universities"),
  hospitals: a("hospitals"),
  prisons: a("and even prisons"),
  fronts: a("through front organizations"),
  neverKnew: a("never knew where the money came from"),
  neverKnewEnd: endOf("never knew where the money came from", P4),
  lsd: a("They tested LSD"),
  noIdea: a("had no idea"),
  noIdeaEnd: endOf("had no idea", P4),
  sleeperEnd: endOf("a sleeper assassin", P4),
  pavlov: a("the other half of Pavlov's idea"),
  pavlovEnd: endOf("the other half of Pavlov's idea", P4),
  scientist: a("In 1953, a government scientist"),
  olson: a("Frank Olson"),
  dosed: a("was secretly dosed"),
  fell: a("Days later, he fell"),
  retreat: a("at a work retreat"),
  family: a("His family wasn't told"),
  twenty: a("for more than twenty years"),
  drugs: a("But the drugs didn't"),
  program: a("So the program also looked"),
  notWire: a("Not the wire"),
  wipe: a("The wipe"),
  end: a("At McGill University"),
};
export const PART4_START = P4;
export const PART4_END = T.end;

// ---------- 1: the novel and the film
const NovelScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const book = popAt(now, t0 + 0.3);
  const cinema = ramp(now, T.film, T.film + 0.6);
  const card = ramp(now, T.sleeper, T.sleeper + 0.8);
  return (
    <AbsoluteFill style={{ background: "#2d2f45" }}>
      <Svg>
        {/* the paperback */}
        <g transform={`translate(${620 - cinema * 260} 540) rotate(${-6 + cinema * 2}) scale(${book * (1 - cinema * 0.35)})`}>
          <rect x={-200} y={-290} width={400} height={580} rx={10} fill={PAL.coral} {...O} strokeWidth={3} />
          <rect x={-170} y={-250} width={340} height={150} rx={8} fill={PAL.paper} {...O} />
          <Txt x={0} y={-192} t="THE MANCHURIAN" size={36} />
          <Txt x={0} y={-146} t="CANDIDATE" size={44} />
          <circle cx={0} cy={60} r={90} fill="#2d2f45" {...O} />
          <path d="M -40 60 a 40 40 0 1 1 40 40 a 26 26 0 1 1 -26 -26 a 12 12 0 1 1 12 12" fill="none" stroke={PAL.mustard} strokeWidth={6} />
          <Txt x={0} y={240} t={now >= T.novel ? "A NOVEL · 1959" : "AMERICA, 1950s"} size={30} color={PAL.paper} />
        </g>
        {/* the queen of diamonds flips over */}
        {card > 0.01 && cinema < 0.5 && (
          <g transform={`translate(1150 600) scale(${Math.abs(Math.cos(card * Math.PI)) * 0.9 + 0.1} 1)`}>
            <rect x={-110} y={-160} width={220} height={320} rx={16} fill={card > 0.5 ? PAL.paper : PAL.blue} {...O} strokeWidth={3} />
            {card > 0.5 ? (
              <g>
                <Txt x={-70} y={-110} t="Q" size={46} color="#c0392b" />
                <path d="M 0 -50 L 50 0 L 0 50 L -50 0 Z" fill="#c0392b" {...O} />
                <Txt x={70} y={140} t="Q" size={46} color="#c0392b" />
              </g>
            ) : (
              <path d="M -80 -130 L 80 130 M 80 -130 L -80 130" stroke={PAL.paper} strokeWidth={4} opacity={0.5} />
            )}
          </g>
        )}
        {/* the cinema marquee, 1962 */}
        {cinema > 0.01 && (
          <g opacity={cinema}>
            <rect x={900} y={250} width={860} height={560} rx={10} fill="#5a4e7a" {...O} strokeWidth={3} />
            <rect x={940} y={290} width={780} height={200} rx={10} fill={PAL.paper} {...O} strokeWidth={3} />
            {Array.from({ length: 14 }, (_, k) => (
              <circle key={k} cx={960 + k * 57} cy={278} r={8} fill={(Math.floor(now * 6) + k) % 2 ? GOLD : "#fff3c2"} {...O} strokeWidth={1.4} />
            ))}
            <Txt x={1330} y={370} t="NOW SHOWING · 1962" size={34} color={PAL.coral} />
            <Txt x={1330} y={440} t="THE MANCHURIAN CANDIDATE" size={40} />
            <rect x={1220} y={560} width={220} height={250} fill="#2d2f45" {...O} />
          </g>
        )}
        <HandCaption now={now} text="a sleeper assassin" start={T.sleeper} end={T.sleeperEnd} hide={T.film} x={620} y={980} size={54} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 2: the hidden switch fear
const SwitchFearScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const remote = ramp(now, t0 + 0.3, T.remote);
  const zap = now >= T.remote ? 0.5 + 0.5 * Math.sin(now * 12) : 0;
  return (
    <AbsoluteFill style={{ background: "#dfe7ef" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#b8c4cf" stroke="none" />
        <Ethan x={1180} y={FEET} scale={1.7} era="today" expression={now >= T.remote ? "neutral" : "happy"} />
      </Stage04>
      <Svg>
        {/* a glowing switch inside the head */}
        <path d="M 1180 255 L 1180 300" stroke={PAL.orange} strokeWidth={4} strokeDasharray="8 8" opacity={0.4 + zap * 0.6} />
        <g transform="translate(1180 190) scale(1.6)">
          <rect x={-26} y={-34} width={52} height={68} rx={10} fill={PAL.paper} {...O} strokeWidth={3} />
          <path d="M 0 0 L 0 -26" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          <circle r={40 + zap * 14} fill="none" stroke={PAL.orange} strokeWidth={5} opacity={zap} />
        </g>
        {/* the remote control */}
        <path d={`M ${80 + remote * 280} 1100 L ${200 + remote * 280} 690`} stroke={INK} strokeWidth={40} strokeLinecap="round" />
        <path d={`M ${80 + remote * 280} 1100 L ${200 + remote * 280} 690`} stroke={PAL.blue} strokeWidth={34} strokeLinecap="round" />
        <g transform={`translate(${200 + remote * 280} 560) rotate(-20)`} {...O}>
          <rect x={-70} y={-150} width={140} height={300} rx={30} fill="#3d405b" strokeWidth={3} />
          <circle cx={0} cy={-90} r={30} fill={PAL.orange} />
          {[-20, 30, 80].map((y) => (
            <rect key={y} x={-40} y={y} width={80} height={30} rx={8} fill="#9aa3ad" />
          ))}
        </g>
        <Hand x={205 + remote * 280} y={660} dir={-20} side={1} k={2.2} sw={2.2} fill={PAL.paper} />
        {now >= T.remote && (
          <path d={`M 560 430 Q 820 160 1130 200`} stroke={PAL.orange} strokeWidth={5} strokeDasharray="14 12" fill="none" opacity={zap} />
        )}
        <Chip x={960} y={140} t="COLD WAR FEAR" p={popAt(now, T.coldWar)} size={44} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 3: the CIA imagines "something faster"
const CiaScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const bubble = popAt(now, T.sure + 0.4);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <CiaOffice file="REPORTS">
            <DrSuit x={820} y={FEET} expression="worried" leftArm={20} rightArm={60} />
            <DrMid x={1640} y={FEET} expression="neutral" facing={-1} leftArm={20} rightArm={20} />
          </CiaOffice>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1953 · CIA" />
        {bubble > 0.01 && (
          <g transform={`translate(1180 260) scale(${bubble})`}>
            <ellipse rx={290} ry={150} fill={PAL.paper} {...O} strokeWidth={3} />
            <circle cx={-180} cy={170} r={24} fill={PAL.paper} {...O} />
            <circle cx={-230} cy={215} r={12} fill={PAL.paper} {...O} />
            <circle cx={-30} cy={-10} r={90} fill="#f2d6c2" {...O} />
            <rect x={-56} y={-40} width={52} height={68} rx={10} fill={PAL.paper} {...O} strokeWidth={3} />
            <path d="M -30 -6 L -30 -32" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            <circle cx={-30} cy={-6} r={56} fill="none" stroke={PAL.orange} strokeWidth={5} opacity={0.6 + 0.4 * Math.sin(now * 10)} />
            <Txt x={160} y={10} t="A SWITCH?" size={44} color={PAL.coral} />
          </g>
        )}
        <HandCaption now={now} text="something faster" start={T.faster} end={T.fasterEnd} x={960} y={1010} size={60} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 4: Allen Dulles → brain warfare → APPROVED → MKULTRA
const DullesScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const stamp = popAt(now, T.approved + 0.6, 9, 220);
  const tab = popAt(now, T.called);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <CiaOffice file="TOP SECRET">
            <DrSuit x={700} y={FEET} expression="neutral" leftArm={20} rightArm={now >= T.approved ? 70 : 30} />
          </CiaOffice>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="APRIL 1953 · CIA" />
        {now >= T.dulles + 3.2 && <NameTag x={700} y={290} name="Allen Dulles" sub="CIA Director" />}
        <g transform={`translate(1260 270) scale(${popAt(now, T.warfare)})`}>
          <rect x={-280} y={-70} width={560} height={140} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
          <Txt x={0} y={-6} t="“BRAIN WARFARE”" size={50} />
          <Txt x={0} y={44} t="a speech, April 1953" size={26} color={PAL.blue} />
        </g>
        {stamp > 0.01 && (
          <g transform={`translate(1190 560) rotate(-10) scale(${2.2 - 1.2 * stamp})`} opacity={Math.min(1, stamp * 1.4)}>
            <rect x={-200} y={-56} width={400} height={112} rx={10} fill="rgba(255,250,240,0.9)" stroke={PAL.orange} strokeWidth={9} />
            <Txt x={0} y={22} t="APPROVED" size={66} color={PAL.orange} />
          </g>
        )}
        {tab > 0.01 && (
          <g transform={`translate(1190 760) scale(${tab})`}>
            <rect x={-200} y={-50} width={400} height={100} rx={12} fill="#e9d29a" {...O} strokeWidth={3} />
            <Txt x={0} y={20} t="MKULTRA" size={60} color="#a03a2a" />
          </g>
        )}
        <PersonIntro now={now} at={T.dulles} src="brainwash/archival/ch3-dulles.jpg" name="Allen Dulles" sub="CIA Director, 1953–1961" credit="Allen W. Dulles · US government · public domain" />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 5: Gottlieb on his real signed page → the money flows through a front
const GottliebScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <ArchivePhoto src="brainwash/archival/hook-mkultra-lsd.jpg" fit="contain" p={prog(now, t0, t1)} from={{ z: 1.02, x: 0, y: 0 }} to={{ z: 1.15, x: 0, y: -60 }} caption="MKULTRA Subproject 8 page and Gottlieb photo · CIA, declassified · public domain" />
      <Svg>
        <PersonIntro now={now} at={T.gottlieb} dur={2.6} src="brainwash/archival/person-gottlieb.jpg" name="Sidney Gottlieb" sub="CIA chemist · ran MKUltra" />
      </Svg>
    </AbsoluteFill>
  );
};
const LABS = [
  { t: "UNIVERSITIES", at: () => T.universities, x: 1180, c: PAL.sky },
  { t: "HOSPITALS", at: () => T.hospitals, x: 1430, c: PAL.sage },
  { t: "PRISONS", at: () => T.prisons, x: 1680, c: "#c9ccd3" },
];
const MoneyScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const flow = ramp(now, T.fronts, T.neverKnew + 1.5);
  return (
    <AbsoluteFill style={{ background: "#e6eef5" }}>
      <Svg>
        <rect x={0} y={780} width={1920} height={300} fill="#c9d6df" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        {/* the CIA box */}
        <g {...O}>
          <rect x={120} y={480} width={300} height={300} rx={10} fill="#3d405b" strokeWidth={3} />
          <Txt x={270} y={560} t="CIA" size={60} color={PAL.paper} />
          <Txt x={270} y={610} t="MKULTRA" size={30} color={PAL.mustard} />
        </g>
        {/* the front: a plain door marked FOUNDATION */}
        <g opacity={ramp(now, T.fronts, T.fronts + 0.4)} {...O}>
          <rect x={640} y={430} width={260} height={350} rx={8} fill={PAL.paper} strokeWidth={3} />
          <rect x={680} y={480} width={180} height={300} fill={PAL.woodDark} />
          <rect x={620} y={380} width={300} height={58} rx={10} fill={PAL.paper} strokeWidth={3} />
          <Txt x={770} y={420} t="“FOUNDATION”" size={32} />
        </g>
        {LABS.map((l) => {
          const p = popAt(now, l.at());
          return p > 0.01 ? (
            <g key={l.t} transform={`translate(${l.x} 780) scale(${p})`} {...O}>
              <rect x={-110} y={-260} width={220} height={260} fill={l.c} strokeWidth={3} />
              <path d="M -130 -255 L 0 -330 L 130 -255 Z" fill={PAL.navy} />
              {[-60, 0, 60].map((wx) => (
                <rect key={wx} x={wx - 18} y={-200} width={36} height={50} fill={PAL.paper} strokeWidth={1.6} />
              ))}
              <rect x={-120} y={14} width={240} height={52} rx={12} fill={PAL.paper} strokeWidth={2.4} />
              <Txt x={0} y={50} t={l.t} size={l.t.length > 10 ? 24 : 28} />
            </g>
          ) : null;
        })}
        {/* envelopes: CIA → foundation → labs */}
        {flow > 0.01 &&
          [0, 1, 2, 3, 4, 5].map((k) => {
            const ph = (flow * 2 + k / 6) % 1;
            const target = LABS[k % 3].x;
            const x = ph < 0.5 ? 420 + (770 - 420) * (ph / 0.5) : 770 + (target - 770) * ((ph - 0.5) / 0.5);
            const y = 600 - Math.sin(ph * Math.PI * 2) * 60;
            return (
              <g key={k} transform={`translate(${x} ${y})`} opacity={ph > 0.42 && ph < 0.58 ? 0 : 1} {...O}>
                <rect x={-34} y={-22} width={68} height={44} rx={4} fill="#f2e6c4" />
                <path d="M -34 -22 L 0 4 L 34 -22" fill="none" strokeWidth={1.6} />
                <Txt x={0} y={14} t="$" size={20} color={PAL.sage} />
              </g>
            );
          })}
        <Chip x={960} y={150} t="MORE THAN 100 PROJECTS" p={popAt(now, T.decade + 0.5)} size={42} fill={GOLD} />
        <HandCaption now={now} text="never knew where the money came from" start={T.neverKnew} end={T.neverKnewEnd} x={960} y={1000} size={54} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 6: LSD in a coffee cup
const LsdScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const drop = ramp(now, t0 + 0.6, t0 + 1.6);
  return (
    <AbsoluteFill style={{ background: "#f3e6cf" }}>
      <Svg>
        <rect x={0} y={720} width={1920} height={360} fill="#a9744f" stroke="none" />
        <path d="M 0 720 L 1920 720" {...O} />
        <Teacup x={960} y={720} s={6} />
        {/* the dropper above the cup */}
        <g transform="translate(1075 300)" {...O}>
          <path d="M 0 -110 L 260 -330" stroke={INK} strokeWidth={40} strokeLinecap="round" />
          <path d="M 0 -110 L 260 -330" stroke={PAL.blue} strokeWidth={34} strokeLinecap="round" />
          <rect x={-18} y={-120} width={36} height={60} rx={12} fill={PAL.coral} strokeWidth={3} />
          <path d="M -10 -60 L -6 80 L 6 80 L 10 -60 Z" fill={PAL.paper} strokeWidth={3} />
          <Hand x={8} y={-96} dir={200} side={1} k={2} sw={2.2} fill={PAL.paper} />
          <circle cx={0} cy={100 + drop * 120} r={12} fill={PAL.sky} opacity={drop < 1 ? 1 : 0} />
        </g>
        <g transform={`translate(1340 340) scale(${popAt(now, T.noIdea)})`}>
          <circle r={70} fill={GOLD} {...O} strokeWidth={3} />
          <Txt x={0} y={30} t="?" size={96} />
        </g>
        <HandCaption now={now} text="had no idea" start={T.noIdea} end={T.noIdeaEnd} x={960} y={1000} size={60} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 7: Frank Olson (real photo first) → a hotel at night → 1953 … 1975
const OlsonScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const night = ramp(now, T.fell - 0.6, T.fell + 0.4);
  const cabin = 1 - night;
  const years = ["1953", "1960", "1968", "1975"];
  const yi = Math.min(years.length - 1, Math.floor(ramp(now, T.family, T.twenty + 1, 0, years.length - 0.01)));
  return (
    <AbsoluteFill style={{ background: `rgb(${Math.round(223 - 180 * night)},${Math.round(231 - 180 * night)},${Math.round(239 - 160 * night)})` }}>
      <Svg>
        {/* a hotel tower; one window lit — nothing else is shown */}
        {cabin > 0.01 && (
          <g {...O} opacity={cabin}>
            <rect x={0} y={690} width={1920} height={80} fill="#8fb07a" stroke="none" />
            <rect x={0} y={770} width={1920} height={150} fill="#7fb7d6" stroke="none" />
            {[180, 330, 1500, 1680].map((tx) => (
              <g key={tx}>
                <rect x={tx - 14} y={560} width={28} height={140} fill={PAL.woodDark} />
                <path d={`M ${tx - 90} 600 L ${tx} 380 L ${tx + 90} 600 Z`} fill={PAL.sage} strokeWidth={3} />
              </g>
            ))}
            <rect x={760} y={480} width={400} height={240} fill="#b07a4f" strokeWidth={3} />
            <path d="M 720 490 L 960 330 L 1200 490 Z" fill="#8b4f36" strokeWidth={3} />
            <rect x={820} y={540} width={90} height={80} fill="#ffd27a" />
            <rect x={1010} y={540} width={90} height={80} fill="#ffd27a" />
            <rect x={920} y={600} width={80} height={120} fill={PAL.woodDark} />
          </g>
        )}
        <EraBadge text={now >= T.fell ? "NOVEMBER 1953 · NEW YORK" : "NOVEMBER 1953 · A WORK RETREAT"} />
        <g {...O} opacity={night}>
          <rect x={760} y={160} width={400} height={760} fill="#5c6672" strokeWidth={3} />
          {Array.from({ length: 6 }, (_, r) =>
            Array.from({ length: 4 }, (_, c) => (
              <rect key={`${r}${c}`} x={790 + c * 92} y={200 + r * 112} width={62} height={72} fill={r === 1 && c === 2 ? "#ffd27a" : night > 0.5 ? "#2d2f45" : "#a8dadc"} strokeWidth={1.6} />
            )),
          )}
          <rect x={900} y={860} width={120} height={60} fill="#3d405b" />
        </g>
        <rect x={0} y={920} width={1920} height={160} fill={night > 0.5 ? "#3d405b" : "#8fb07a"} stroke="none" />
        {now >= T.family && <Calendar x={1560} y={360} top={yi < years.length - 1 ? "STILL SECRET" : "FAMILY TOLD"} big={years[yi]} s={0.95} />}
        {night > 0.5 && <Chip x={960} y={120} t="HOTEL · NEW YORK" p={1} size={34} />}
        <Chip x={420} y={300} t="DOSED IN SECRET" p={popAt(now, T.dosed + 0.3)} size={44} hide={ramp(now, T.fell - 0.3, T.fell, 1, 0)} />
        <PersonIntro now={now} at={T.olson} src="brainwash/archival/person-olson.jpg" name="Frank Olson" sub="US Army scientist · 1910–1953" credit="Frank Olson · public domain" />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 8: not the Wire — the Wipe
const WipeDoorScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const wireDim = ramp(now, T.notWire, T.notWire + 0.4);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <DoorRoom lit={[1 - wireDim * 0.85, ramp(now, T.wipe, T.wipe + 0.4), 0.15, 0.15]}>
            <Brain x={1640} y={985} scale={0.8} mood={now >= T.wipe ? "worried" : "neutral"} />
          </DoorRoom>
        </Cam04>
      </Stage04>
      <Svg>
        <HandCaption now={now} text="the other half of Pavlov's idea" start={T.pavlov} end={T.pavlovEnd} hide={T.notWire} x={960} y={140} size={56} light={false} />
        <HandCaption now={now} text="not the wire… the wipe" start={T.notWire} end={T.wipe + 0.6} x={960} y={140} size={60} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

export const P4_SCENES = [
  { from: T.start, to: T.idea, C: NovelScene },
  { from: T.idea, to: T.cia, C: SwitchFearScene },
  { from: T.cia, to: T.april, C: CiaScene },
  { from: T.april, to: T.runBy, C: DullesScene },
  { from: T.runBy, to: T.decade, C: GottliebScene },
  { from: T.decade, to: T.lsd, C: MoneyScene },
  { from: T.lsd, to: T.scientist, C: LsdScene },
  { from: T.scientist, to: T.drugs, C: OlsonScene },
  { from: T.drugs, to: T.end, C: WipeDoorScene },
];

export const P4_SFX: readonly SfxCue[] = [
  { at: T.start, name: "whoosh-soft" },
  { at: T.novel + 0.2, name: "pop" },
  { at: T.sleeper, name: "swipe" },
  { at: T.film, name: "whoosh" },
  { at: T.film + 0.4, name: "dingdong", gain: 0.45 },
  { at: T.idea, name: "whoosh-soft" },
  { at: T.remote, name: "neuron-zap", len: 0.8 },
  { at: T.coldWar, name: "pop" },
  { at: T.cia, name: "whoosh-soft" },
  { at: T.sure + 0.4, name: "pop" },
  { at: T.faster, name: "marker" },
  { at: T.april, name: "whoosh-soft" },
  { at: T.dulles, name: "camera-shutter" },
  { at: T.warfare, name: "pop" },
  { at: T.approved + 0.6, name: "slam", gain: 0.7 },
  { at: T.called, name: "pop" },
  { at: T.gottlieb, name: "camera-shutter" },
  { at: T.decade, name: "whoosh-soft" },
  { at: T.decade + 0.5, name: "ding" },
  ...LABS.map((l) => ({ at: l.at(), name: "pop" as const })),
  { at: T.fronts, name: "creak" },
  ...[0, 1, 2, 3].map((k) => ({ at: T.fronts + 0.6 + k * 0.7, name: "swipe" as const })),
  { at: T.neverKnew, name: "marker" },
  { at: T.lsd, name: "whoosh-soft" },
  { at: T.lsd + 1.6, name: "drip" },
  { at: T.noIdea, name: "pop" },
  { at: T.olson, name: "camera-shutter" },
  { at: T.dosed + 0.3, name: "pop-small" },
  { at: T.family, name: "swipe" },
  { at: T.drugs, name: "whoosh-soft" },
  { at: T.notWire, name: "click" },
  { at: T.wipe, name: "ding" },
];
