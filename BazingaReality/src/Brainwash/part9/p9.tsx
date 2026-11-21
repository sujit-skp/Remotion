// Part 9 (23:27 "Then Milgram changed the setup" → 26:19, before "For decades this was told"):
//  1 Milgram's variations (phone ≈ 1 in 5, touch-plate 30%, women 65%, Bridgeport ≈ half, two rebels ≈ 1 in 10)
//  2 the ally again: Asch's partner, Milgram's two rebels     3 methods debate → Burger 2009 (name tag), 150 V, 70%
//  4 one small step at a time → "what happens when nobody gives orders?"
//  5 Aug 1971: the real ad, $15 a day      6 Zimbardo (real photo first), a coin flip     7 the arrest (real photo)
//  8 the basement: numbers, smocks, chains; guards in khaki + mirrored shades → the yard (real photo)
//  9 within days it went bad; the superintendent pulled in     10 Christina Maslach (real photo first) objects → day 6 of 14
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { DrSuit, Ethan, Guard, NameTag, PAL, Person, Toon } from "../lib/cast";
import { Corridor, FEET, ShockPanel, Stage04 } from "../lib/places";
import { Calendar } from "../lib/props";
import { ArchivePhoto, EraBadge, GOLD, HandCaption, PersonIntro, SvgImg, Txt } from "../lib/ui";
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
const AllyCard: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly top?: string }> = ({ x, y, p, top = "REMEMBER THIS ONE" }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) rotate(-4) scale(${p})`}>
      <rect x={-300} y={-110} width={600} height={220} rx={20} fill={GOLD} {...O} strokeWidth={4} />
      <Txt x={0} y={-30} t={top} size={32} />
      <Txt x={0} y={44} t="FIND ONE ALLY" size={64} />
    </g>
  ) : null;

const P9 = at("Then Milgram changed the setup");
const a = (phrase: string) => at(phrase, P9);
const e = (phrase: string) => endOf(phrase, P9);
const T = {
  start: P9,
  phone: a("When the experimenter gave his orders by phone"),
  touch: a("When the teacher had to press"),
  women: a("When he ran it with forty women"),
  bridgeport: a("When he moved it out of Yale"),
  rebels: a("And when two other teachers in the room refused"),
  again: a("There it is again"),
  ally: a("The ally."),
  asch: a("Asch's lone partner"),
  milgram2: a("Milgram's two rebels"),
  argue: a("Researchers still argue"),
  believe: a("didn't fully believe the setup"),
  burger: a("But in 2009, a psychologist named Jerry Burger"),
  v150: a("up to 150 volts"),
  seventy: a("Seventy percent of his volunteers"),
  obey: a("Obey a person in a lab coat"),
  obeyEnd: e("one small step at a time"),
  kill: a("That's how ordinary men did something"),
  killEnd: e("something they believed could kill"),
  nobody: a("But what happens when nobody gives orders"),
  nobodyEnd: e("just handed a role to play"),
  y1971: a("In August 1971"),
  male: a("Male college students needed"),
  fifteen: a("Fifteen dollars a day"),
  zimbardo: a("Philip Zimbardo"),
  coin: a("by the flip of a coin"),
  arrested: a("The prisoners were arrested at home"),
  basement: a("In the basement of the psychology building"),
  names: a("stripped of their names"),
  smock: a("Each got a smock with a number"),
  chain: a("a chain around one ankle"),
  guards: a("The guards got khaki uniforms"),
  shades: a("mirrored sunglasses"),
  planned: a("The study was planned for two weeks"),
  bad: a("Within days it went bad"),
  night: a("Guards woke prisoners in the night"),
  pushups: a("made them do push-ups"),
  beds: a("took away their beds"),
  rebelled: a("Some prisoners rebelled"),
  broke: a("One broke down"),
  superintendent: a("Zimbardo, who was playing the prison superintendent"),
  running: a("He was running the prison instead"),
  runningEnd: e("running the prison instead of watching it"),
  maslach: a("Christina Maslach"),
  wrong: a("She told him this was wrong"),
  dozens: a("Zimbardo later said that dozens"),
  parents: a("Parents, a priest"),
  only: a("She was the only one who objected"),
  stopped: a("Zimbardo stopped the study the next day"),
  day6: a("Day six of fourteen"),
  outsider: a("She was the outsider"),
  allyAgain: a("The ally, again"),
  end: a("For decades this was told"),
};
export const PART9_START = P9;
export const PART9_END = T.end;

const Zimbardo: React.FC<React.ComponentProps<typeof Toon>> = (p) => <Toon body="shirt" color="#4a4e69" trousers="#3d405b" hair="short" hairColor="#1f1a17" beard {...p} />;
const Maslach: React.FC<React.ComponentProps<typeof Toon>> = (p) => <Toon body="dress" color={PAL.teal} hair="long" hairColor="#3a2a1e" {...p} />;

// ---------- 1: the variations
const ROWS = [
  { t: "THE ORIGINAL", v: 0.65, at: () => T.start, label: "65%" },
  { t: "ORDERS BY PHONE", v: 0.2, at: () => T.phone, label: "≈ 1 IN 5" },
  { t: "HAND ON THE PLATE", v: 0.3, at: () => T.touch, label: "30%" },
  { t: "40 WOMEN", v: 0.65, at: () => T.women, label: "65%" },
  { t: "A SHABBY OFFICE IN BRIDGEPORT", v: 0.48, at: () => T.bridgeport, label: "≈ HALF" },
  { t: "TWO OTHER TEACHERS REFUSE", v: 0.1, at: () => T.rebels, label: "≈ 1 IN 10" },
];
const VariationsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill style={{ background: "#e8e1d2" }}>
      <Svg>
        <Chip x={960} y={90} t="WENT ALL THE WAY TO 450 V" p={popAt(now, t0 + 0.3)} size={38} fill={GOLD} />
        {ROWS.map((r, k) => {
          const y = 200 + k * 140;
          const show = ramp(now, r.at(), r.at() + 0.3);
          const v = r.v * ramp(now, r.at() + 0.2, r.at() + 1.2);
          return (
            <g key={r.t} opacity={show}>
              <Txt x={160} y={y + 2} t={r.t} size={30} anchor="start" />
              <rect x={160} y={y + 20} width={1300} height={64} rx={14} fill={PAL.paper} {...O} strokeWidth={3} />
              <rect x={166} y={y + 26} width={1288 * v} height={52} rx={10} fill={k === 5 ? PAL.sky : PAL.orange} stroke="none" />
              <Txt x={1500} y={y + 66} t={r.label} size={40} anchor="start" color={k === 5 ? PAL.blue : PAL.coral} />
            </g>
          );
        })}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 2: the ally again
const AllyScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill style={{ background: "#f3e6cf" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#a9744f" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        <rect x={956} y={0} width={8} height={780} fill={INK} />
        <g opacity={0.25 + 0.75 * ramp(now, T.asch, T.asch + 0.4)}>
          <Ethan x={320} y={FEET} era="student" sitting expression="happy" />
          <Person x={620} y={FEET} n={3} men sitting expression="happy" />
        </g>
        <g opacity={0.25 + 0.75 * ramp(now, T.milgram2, T.milgram2 + 0.4)}>
          <Person x={1240} y={FEET} n={2} men crossedArms expression="angry" />
          <Person x={1480} y={FEET} n={5} men crossedArms expression="angry" />
          <Ethan x={1720} y={FEET} era="teacher" expression="happy" />
        </g>
      </Stage04>
      <Svg>
        <Chip x={480} y={150} t="ASCH: ONE PARTNER" p={popAt(now, T.asch)} size={36} fill={PAL.sky} />
        <Chip x={1440} y={150} t="MILGRAM: TWO REBELS" p={popAt(now, T.milgram2)} size={36} fill={PAL.sky} />
        <g transform={`translate(700 360)`} opacity={popAt(now, T.asch + 0.3)}>
          <circle r={40} fill={PAL.sky} {...O} strokeWidth={3} />
          <Txt x={0} y={16} t="C" size={46} />
        </g>
        <Chip x={1360} y={270} t="WE REFUSE" p={popAt(now, T.milgram2 + 0.4)} size={32} fill={PAL.coral} />
        <AllyCard x={960} y={500} p={popAt(now, T.ally) * (1 - ramp(now, T.asch - 0.3, T.asch))} top="THERE IT IS AGAIN" />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 3: methods debate → Burger 2009
const Burger: React.FC<React.ComponentProps<typeof Toon>> = (p) => <Toon body="shirt" labcoat color="#6b7d8c" trousers="#3d405b" hair="short" hairColor="#8a8a8a" glasses {...p} />;
const BurgerScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const y2009 = now >= T.burger;
  const on = y2009 ? Math.min(10, Math.floor(ramp(now, T.v150, T.v150 + 2.5, 0, 10.99))) : 0;
  return (
    <AbsoluteFill style={{ background: y2009 ? "#e6eef5" : "#e8e1d2" }}>
      <Svg>
        {!y2009 && (
          <g>
            <HandCaption now={now} text="researchers still argue" start={T.argue + 0.2} end={T.argue + 1.6} x={960} y={300} size={64} light={false} />
            <g transform={`translate(960 600) scale(${popAt(now, T.believe)})`}>
              <rect x={-380} y={-90} width={760} height={180} rx={20} fill={PAL.paper} {...O} strokeWidth={3} />
              <Txt x={0} y={-12} t="SOME VOLUNTEERS DIDN'T" size={40} />
              <Txt x={0} y={44} t="FULLY BELIEVE THE SETUP" size={40} />
            </g>
          </g>
        )}
        {y2009 && (
          <g>
            <EraBadge text="2009 · SANTA CLARA UNIVERSITY" />
            <ShockPanel x={960} y={300} s={1.0} on={on} />
            <path d="M 740 260 L 740 650" stroke={PAL.coral} strokeWidth={8} strokeDasharray="18 12" />
            <Chip x={740} y={220} t="STOP AT 150 V" p={popAt(now, T.v150)} size={34} fill={PAL.coral} />
            <Chip x={960} y={760} t="70% READY TO KEEP GOING" p={popAt(now, T.seventy)} size={44} fill={GOLD} />
          </g>
        )}
      </Svg>
      {y2009 && (
        <Stage04>
          <Burger x={1790} y={FEET} scale={1.0} expression="neutral" facing={-1} leftArm={20} rightArm={20} />
        </Stage04>
      )}
      {y2009 && (
        <Svg>
          <NameTag x={1760} y={470} name="Jerry Burger" sub="psychologist" />
        </Svg>
      )}
    </AbsoluteFill>
  );
};

// ---------- 4: one small step → nobody gives orders
const StepScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const dark = ramp(now, T.nobody, T.nobody + 0.5);
  return (
    <AbsoluteFill style={{ background: "#ffe1ef" }}>
      <Svg>
        {Array.from({ length: 8 }, (_, k) => (
          <rect key={k} x={300 + k * 170} y={880 - k * 70} width={170} height={200 + k * 70} fill={k < 5 ? "#c7cdd6" : "#e0b8a8"} {...O} strokeWidth={3} />
        ))}
        <HandCaption now={now} text="one small step at a time" start={T.obey + 1.2} end={T.obeyEnd} hide={T.kill} x={960} y={160} size={62} light={false} />
        <HandCaption now={now} text="something they believed could kill" start={T.kill + 1.4} end={T.killEnd} hide={T.nobody} x={960} y={160} size={62} light={false} />
        {dark > 0.01 && (
          <g opacity={dark}>
            <rect x={0} y={0} width={1920} height={1080} fill="#2d2f45" opacity={0.85} />
            <HandCaption now={now} text="what happens when nobody gives orders at all?" start={T.nobody} end={T.nobody + 2.4} x={960} y={480} size={62} />
            <HandCaption now={now} text="…just handed a role to play" start={T.nobody + 2.6} end={T.nobodyEnd} x={960} y={600} size={56} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 5: the real 1971 ad
const AdScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const z = 1 + 0.08 * ramp(now, t0, t0 + 10);
  return (
    <AbsoluteFill style={{ background: "#d8cfc0" }}>
      <Svg>
        <EraBadge text="AUGUST 1971 · PALO ALTO" />
        <g transform={`translate(960 520) scale(${z})`}>
          <rect x={-560} y={-260} width={1120} height={520} fill="#f3eee2" {...O} strokeWidth={3} />
          {[-200, -160, -120, 150, 190, 230].map((y) => (
            <path key={y} d={`M -500 ${y} L 500 ${y}`} stroke="#c9c2b2" strokeWidth={10} />
          ))}
          <rect x={-440} y={-90} width={880} height={330} fill={PAL.paper} {...O} strokeWidth={4} />
          <SvgImg src="brainwash/archival/ch6-spe-ad.jpg" x={-420} y={-80} w={840} h={314} fit="meet" />
        </g>
        <Chip x={960} y={980} t="$15 A DAY" p={popAt(now, T.fifteen)} size={46} fill={GOLD} />
        <Txt x={1880} y={1050} t="Stanford Prison Experiment ad, 1971 · Philip G. Zimbardo · CC BY-SA 4.0" size={22} color={INK} anchor="end" />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 6: Zimbardo (real photo first) + the coin flip
const CoinScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const flip = ramp(now, T.coin - 0.4, T.coin + 0.6);
  const split = ramp(now, T.coin + 0.6, T.coin + 1.6);
  return (
    <AbsoluteFill style={{ background: "#efe4c8" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#9c8f78" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        {Array.from({ length: 8 }, (_, k) => {
          const guard = k % 2 === 0;
          const x0 = 560 + k * 110;
          const x = x0 + split * (guard ? -300 + (k / 2) * -10 : 300 + k * 10);
          return <Person key={k} x={x} y={FEET} n={k + 1} men scale={0.95} expression="neutral" />;
        })}
        <Zimbardo x={1700} y={FEET} expression="neutral" facing={-1} leftArm={60} rightArm={20} />
      </Stage04>
      <Svg>
        <EraBadge text="1971 · STANFORD" />
        {now >= T.zimbardo + 3.2 && <NameTag x={1700} y={300} name="Philip Zimbardo" sub="psychologist" />}
        <g transform={`translate(960 260) scale(${Math.abs(Math.cos(flip * Math.PI * 3)) * 0.9 + 0.1} 1)`} opacity={now >= T.coin - 0.4 ? 1 : 0}>
          <circle r={70} fill={GOLD} {...O} strokeWidth={4} />
          <Txt x={0} y={14} t="¢" size={50} />
        </g>
        <Chip x={420} y={960} t="GUARDS" p={popAt(now, T.coin + 1.2)} size={40} fill="#c9ae7c" />
        <Chip x={1500} y={960} t="PRISONERS" p={popAt(now, T.coin + 1.4)} size={40} fill="#ece6d6" />
        <PersonIntro now={now} at={T.zimbardo} src="brainwash/archival/ch6-zimbardo-portrait.jpg" name="Philip Zimbardo" sub="psychologist · 1933–2024" credit="Philip Zimbardo · Elekes Andor · CC BY-SA 4.0" />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 7: the arrest (real photo)
const ArrestScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <ArchivePhoto src="brainwash/archival/ch6-spe-arrest-8612.jpg" p={prog(now, t0, t1)} from={{ z: 1.02, x: 0, y: 0 }} to={{ z: 1.14, x: 30, y: 0 }} caption="Stanford Prison Experiment, 1971 · Philip G. Zimbardo · CC BY-SA 4.0" />
      <Svg>
        <Chip x={960} y={140} t="ARRESTED BY REAL POLICE" p={popAt(now, t0 + 1)} size={40} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 8: the basement; the guards; the yard (real photo)
const BasementScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const yardAt = T.shades + 1.6;
  if (now >= yardAt)
    return (
      <AbsoluteFill>
        <ArchivePhoto src="brainwash/archival/ch6-spe-guards-yard.jpg" p={prog(now, yardAt, t1)} from={{ z: 1.02, x: 0, y: 0 }} to={{ z: 1.14, x: -30, y: 0 }} caption="Guards in the 'yard', 1971 · Philip G. Zimbardo · CC BY-SA 4.0" />
      </AbsoluteFill>
    );
  const guards = now >= T.guards;
  return (
    <AbsoluteFill>
      <Stage04>
        <Corridor>
          <Ethan x={520} y={FEET} era="prisoner" number="6150" expression="worried" opacity={ramp(now, T.smock, T.smock + 0.4)} />
          {now >= T.chain && <path d={`M 500 ${FEET - 10} q 30 20 60 0 q 30 -20 60 0`} stroke="#5c6672" strokeWidth={6} fill="none" />}
          {guards && (
            <>
              <Guard x={1180} y={FEET} expression="neutral" facing={-1} leftArm={20} rightArm={20} />
              <Guard x={1460} y={FEET} expression="neutral" facing={-1} leftArm={20} rightArm={20} />
            </>
          )}
        </Corridor>
      </Stage04>
      <Svg>
        <EraBadge text="1971 · THE BASEMENT" />
        <HandCaption now={now} text="stripped of their names" start={T.names} end={T.names + 1.4} hide={T.smock} x={960} y={1010} size={56} />
        <Chip x={520} y={180} t="A NUMBER, NOT A NAME" p={popAt(now, T.smock + 0.4)} size={34} hide={guards ? 0 : 1} />
        <Chip x={1320} y={180} t="NO ONE CAN SEE THEIR EYES" p={popAt(now, T.shades + 0.3)} size={34} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 9: within days it went bad
const BadScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const night = ramp(now, T.night, T.night + 0.6) * (1 - ramp(now, T.superintendent, T.superintendent + 0.4));
  const chips = [
    { t: "NIGHT HEAD COUNTS", at: T.night + 0.6, y: 330 },
    { t: "PUSH-UPS", at: T.pushups, y: 420 },
    { t: "BEDS TAKEN AWAY", at: T.beds, y: 510 },
    { t: "SOME PRISONERS REBELLED", at: T.rebelled, y: 600 },
    { t: "ONE RELEASED AFTER ~1½ DAYS", at: T.broke + 1, y: 690 },
  ];
  return (
    <AbsoluteFill>
      <Stage04>
        <Corridor>
          <Person x={360} y={FEET} n={2} men uniform="#ece6d6" expression="worried" />
          <Ethan x={540} y={FEET} era="prisoner" number="6150" expression="worried" />
          <Person x={720} y={FEET} n={4} men uniform="#ece6d6" expression="worried" />
          <Guard x={1100} y={FEET} expression="angry" facing={-1} leftArm={now >= T.night ? 70 : 20} rightArm={20} />
          {now >= T.superintendent && <Zimbardo x={1560} y={FEET} expression="neutral" facing={-1} leftArm={20} rightArm={20} />}
        </Corridor>
      </Stage04>
      <Svg>
        {night > 0.01 && <rect x={0} y={0} width={1920} height={1080} fill="#1f2440" opacity={0.45 * night} />}
        <Calendar x={140} y={210} top="PLANNED" big="14 DAYS" s={0.7} />
        <Chip x={960} y={110} t="WITHIN DAYS IT WENT BAD" p={popAt(now, T.bad)} size={40} fill={PAL.coral} hide={1 - ramp(now, T.superintendent, T.superintendent + 0.3)} />
        {now < T.superintendent && chips.map((c) => <Chip key={c.t} x={1480} y={c.y} t={c.t} p={popAt(now, c.at)} size={30} />)}
        {now >= T.superintendent && <NameTag x={1560} y={300} name="Zimbardo" sub="the 'superintendent'" />}
        <HandCaption now={now} text="running the prison instead of watching it" start={T.running} end={T.runningEnd} x={960} y={140} size={56} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 10: Christina Maslach
const MaslachScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const visitors = now >= T.dozens;
  const dim = ramp(now, T.only, T.only + 0.5);
  return (
    <AbsoluteFill style={{ background: "#efe4c8" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#9c8f78" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        {visitors &&
          [300, 470, 640, 810].map((x, k) => <Person key={x} x={x} y={FEET} n={k + 2} scale={0.9} expression="neutral" opacity={1 - dim * 0.65} />)}
        {visitors && <DrSuit x={980} y={FEET} scale={0.9} expression="neutral" opacity={1 - dim * 0.65} />}
        <Maslach x={visitors ? 1280 : 760} y={FEET} expression={now >= T.wrong ? "angry" : "worried"} leftArm={now >= T.wrong ? 60 : 20} rightArm={20} />
        <Zimbardo x={1640} y={FEET} expression={now >= T.stopped ? "sad" : "neutral"} facing={-1} leftArm={20} rightArm={20} />
      </Stage04>
      <Svg>
        <EraBadge text="1971 · DAY FIVE" />
        {now >= T.maslach + 3.2 && <NameTag x={visitors ? 1280 : 760} y={290} name="Christina Maslach" sub="psychologist" />}
        <Chip x={visitors ? 1280 : 760} y={180} t="THIS IS WRONG" p={popAt(now, T.wrong + 0.3)} size={34} fill={PAL.coral} hide={visitors ? 1 - dim : 1} />
        {visitors && <Chip x={640} y={300} t="PARENTS · A PRIEST · PSYCHOLOGISTS" p={popAt(now, T.parents)} size={30} hide={1 - dim} />}
        <Chip x={1280} y={180} t="THE ONLY ONE WHO OBJECTED" p={popAt(now, T.only)} size={34} fill={GOLD} hide={1 - ramp(now, T.stopped, T.stopped + 0.3)} />
        {now >= T.stopped && <Calendar x={940} y={300} top="STOPPED" big={now >= T.day6 ? "DAY 6 OF 14" : "DAY 6"} s={0.95} />}
        <AllyCard x={480} y={330} p={popAt(now, T.allyAgain)} top="THE ALLY, AGAIN" />
        <PersonIntro now={now} at={T.maslach} src="brainwash/archival/person-maslach.jpg" name="Christina Maslach" sub="psychologist" credit="Christina Maslach · Philip G. Zimbardo · CC BY-SA 4.0" />
      </Svg>
    </AbsoluteFill>
  );
};

export const P9_SCENES = [
  { from: T.start, to: T.again, C: VariationsScene },
  { from: T.again, to: T.argue, C: AllyScene },
  { from: T.argue, to: T.obey, C: BurgerScene },
  { from: T.obey, to: T.y1971, C: StepScene },
  { from: T.y1971, to: T.zimbardo, C: AdScene },
  { from: T.zimbardo, to: T.arrested, C: CoinScene },
  { from: T.arrested, to: T.basement, C: ArrestScene },
  { from: T.basement, to: T.planned, C: BasementScene },
  { from: T.planned, to: T.maslach, C: BadScene },
  { from: T.maslach, to: T.end, C: MaslachScene },
];

export const P9_SFX: readonly SfxCue[] = [
  { at: T.start, name: "whoosh-soft" },
  { at: T.phone, name: "pop-small" },
  { at: T.touch, name: "pop-small" },
  { at: T.women, name: "pop-small" },
  { at: T.bridgeport, name: "pop-small" },
  { at: T.rebels, name: "pop" },
  { at: T.again, name: "whoosh" },
  { at: T.ally, name: "sparkle-twinkle" },
  { at: T.argue, name: "whoosh-soft" },
  { at: T.believe, name: "pop" },
  { at: T.burger, name: "whoosh-soft" },
  { at: T.v150, name: "click" },
  { at: T.seventy, name: "ding" },
  { at: T.obey, name: "whoosh-soft" },
  { at: T.nobody, name: "whoosh" },
  { at: T.y1971, name: "swipe" },
  { at: T.fifteen, name: "pop" },
  { at: T.zimbardo, name: "camera-shutter" },
  { at: T.coin - 0.4, name: "clink" },
  { at: T.arrested, name: "camera-shutter" },
  { at: T.basement, name: "whoosh-soft" },
  { at: T.chain, name: "clank" },
  { at: T.guards, name: "footsteps" },
  { at: T.shades + 1.6, name: "camera-shutter" },
  { at: T.planned, name: "whoosh-soft" },
  { at: T.bad, name: "pop" },
  { at: T.night, name: "clock-tick" },
  { at: T.rebelled, name: "pop-small" },
  { at: T.superintendent, name: "swipe" },
  { at: T.maslach, name: "camera-shutter" },
  { at: T.wrong, name: "pop" },
  { at: T.only, name: "ding" },
  { at: T.stopped, name: "click" },
  { at: T.allyAgain, name: "sparkle-twinkle" },
];
