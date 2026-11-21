// Part 2 (1:57.3 – 4:02.8): "It still hurt" tests in the Cyberball cabinet → 2004 text-message study on a
// big phone → the 2010 painkiller study → "why would a brain do this?" → the savanna (tribe, exile, night,
// the alarm wired to pain, running back) → broken arm vs cold shoulder.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Maya, Toon, TribeMan, TribeMan2, TribeWoman } from "../lib/cast";
import { PAL } from "../lib/palette";
import { Cam04, Cyberball, PLAYER_SPOTS, PillStudy, SAVANNA_W, Savanna, Stage04 } from "../lib/places";
import { at } from "../lib/words";

export const PART2_START = at("So researchers went");
export const PART2_END = at("And humans figured");

const T = {
  computer: at("computer program"),
  hurt1: at("It still hurt", at("computer program")),
  group: at("They had people"),
  disliked: at("openly disliked"),
  hurt2: at("It still hurt", at("openly disliked")),
  check: at("doesn't check who"),
  alarm: at("sounds the alarm"),
  texts: at("They even tried"),
  y2004: at("2004 study"),
  chatted: at("chatted by text"),
  stopped: at("quietly stopped"),
  worse: at("felt worse"),
  belonged: at("they belonged"),
  missing: at("few missing texts"),
  long: at("doesn't take long"),
  minutes: at("few minutes of"),
  mood: at("people's mood"),
  sense: at("sense of belonging"),
  strangest: at("Then came the"),
  y2010: at("In 2010"),
  painkiller: at("ordinary painkiller"),
  sugar: at("sugar pill"),
  everyDay: at("every day for"),
  weeks: at("three weeks"),
  fewer: at("fewer hurt feelings"),
  scanned: at("they were scanned"),
  calmer: at("was calmer"),
  advice: at("Please don't take"),
  literal: at("how literal"),
  question: at("Which raises a"),
  why: at("Why would your brain"),
  rewind: at("Rewind a few"),
  happy: at("make you happy"),
  alive: at("keep you alive"),
  shut: at("being shut out"),
  death: at("death sentence"),
  hunt: at("couldn't hunt alone"),
  predators: at("fight off predators"),
  sleep: at("sleep safely"),
  quiet: at("group went quiet"),
  danger: at("real danger"),
  built: at("built an emergency"),
  wired: at("wired it straight"),
  feel: at("Feel pain the"),
  scramble: at("scramble to fix"),
  brutal: at("one brutal difference"),
  shoulder: at("cold shoulder"),
  heals: at("bone heals"),
  loop: at("silence can loop"),
  days: at("days, weeks"),
  weeks2: at("weeks, even"),
  months: at("even months"),
};

const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const Txt: React.FC<{ readonly x?: number; readonly y: number; readonly t: string; readonly size?: number; readonly c?: string; readonly hand?: boolean; readonly anchor?: "start" | "middle" | "end" }> = ({ x = 0, y, t, size = 30, c = PAL.navy, hand, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={hand ? HAND_FONT : TITLE_FONT} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);

const Card: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly s: number; readonly fill?: string; readonly children?: React.ReactNode }> = ({ x, y, w, h, s, fill = PAL.paper, children }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={PAL.ink} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={fill} />
      {children}
    </g>
  );

const Stamp: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly s: number; readonly rot?: number }> = ({ x, y, t, s, rot = -8 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.6 + 0.4 * s})`} opacity={Math.min(1, s * 1.4)}>
      <rect x={-230} y={-48} width={460} height={96} rx={14} fill={PAL.paper} stroke={PAL.bad} strokeWidth={6} />
      <Txt y={16} t={t} size={46} c={PAL.bad} />
    </g>
  );

// A small horizontal meter bar: value 0..1 (fill blue when high, orange when low).
const Bar: React.FC<{ readonly x: number; readonly y: number; readonly label: string; readonly v: number; readonly s: number }> = ({ x, y, label, v, s }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={PAL.ink} strokeWidth={2.2}>
      <Txt x={-170} y={12} t={label} size={30} anchor="start" />
      <rect x={60} y={-20} width={260} height={40} rx={20} fill={PAL.paper} />
      <rect x={60} y={-20} width={Math.max(20, 260 * v)} height={40} rx={20} fill={v > 0.5 ? PAL.good : PAL.orange} />
    </g>
  );

// =====================================================================
// A. Tests in the cabinet
// =====================================================================
const Robot: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly facing: 1 | -1; readonly arm: number }> = ({ x, y, s, facing, arm }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={PAL.ink} strokeWidth={2.2 / s} strokeLinejoin="round" strokeLinecap="round">
    <path d="M -14 0 L -14 -120 M 14 0 L 14 -120" strokeWidth={14} />
    <path d="M -14 0 L -14 -120 M 14 0 L 14 -120" stroke="#9aa5b1" strokeWidth={10} />
    <rect x={-40} y={-250} width={80} height={130} rx={12} fill="#b8c2cc" />
    <path d={`M ${40 * facing} -230 L ${40 * facing + Math.sin((arm * Math.PI) / 180) * 90 * facing} ${-230 + Math.cos((arm * Math.PI) / 180) * 90}`} strokeWidth={12} />
    <rect x={-46} y={-340} width={92} height={80} rx={14} fill="#d5dde4" />
    <path d="M 0 -340 L 0 -366" />
    <circle cx={0} cy={-370} r={7} fill={PAL.orange} />
    <rect x={-28} y={-312} width={18} height={14} rx={3} fill={PAL.blue} />
    <rect x={10} y={-312} width={18} height={14} rx={3} fill={PAL.blue} />
    <path d="M -16 -282 L 16 -282" />
  </g>
);

// hand-to-hand: outstretched arms (90°) of the two players / robots
const BALL_FROM = [
  { x: PLAYER_SPOTS[0].x + 110, y: PLAYER_SPOTS[0].y - 190 },
  { x: PLAYER_SPOTS[1].x - 110, y: PLAYER_SPOTS[1].y - 190 },
];
const Tests: React.FC<{ readonly now: number }> = ({ now }) => {
  const test2 = now > T.group - 0.2;
  const robots = !test2 && now > T.computer - 0.3;
  const k = ((now - PART2_START) / 0.9) % 2;
  const leg = Math.floor((now - PART2_START) / 0.9) % 2;
  const f = Math.min(1, k - Math.floor(k));
  const a = BALL_FROM[leg];
  const b = BALL_FROM[1 - leg];
  const bx = lerp(a.x, b.x, f);
  const by = lerp(a.y, b.y, f) - Math.sin(f * Math.PI) * 90;
  const stamp1 = popAt(now, T.hurt1);
  const stamp2 = popAt(now, T.hurt2);
  const shake = now > T.alarm && now < T.alarm + 0.8 ? Math.sin(now * 40) * 5 : 0;
  const brainIn = popAt(now, T.check);
  const marquee = robots ? "TEST 1 · A COMPUTER" : test2 ? "TEST 2 · RIVALS" : "CYBERBALL";
  return (
    <Cyberball score={marquee}>
      {robots ? (
        <>
          <Robot x={PLAYER_SPOTS[0].x} y={PLAYER_SPOTS[0].y} s={0.75} facing={1} arm={98} />
          <Robot x={PLAYER_SPOTS[1].x} y={PLAYER_SPOTS[1].y} s={0.75} facing={-1} arm={98} />
        </>
      ) : (
        <>
          <Toon x={PLAYER_SPOTS[0].x} y={PLAYER_SPOTS[0].y} scale={0.75} body="shirt" color={test2 ? PAL.navy : PAL.blue} hair="short" hairColor="#2b1d14" facing={1} expression={test2 ? "smug" : "grin"} rightArm={90} />
          <Toon x={PLAYER_SPOTS[1].x} y={PLAYER_SPOTS[1].y} scale={0.75} body="shirt" color={test2 ? PAL.navy : PAL.orange} hair="short" hairColor="#7a4a22" facing={-1} expression={test2 ? "smug" : "grin"} leftArm={90} />
          {test2 &&
            [0, 1].map((i) => (
              <g key={i} transform={`translate(${PLAYER_SPOTS[i].x} ${PLAYER_SPOTS[i].y - 165})`}>
                <rect x={-30} y={-14} width={60} height={28} rx={6} fill={PAL.bad} stroke={PAL.ink} strokeWidth={1.6} />
                <Txt y={9} t="RIVAL" size={18} c={PAL.paper} />
              </g>
            ))}
        </>
      )}
      <Maya x={PLAYER_SPOTS[2].x} y={PLAYER_SPOTS[2].y} scale={0.95} expression={now > T.hurt1 ? "sad" : "worried"} leftArm={14} rightArm={14} />
      <circle cx={bx} cy={by} r={24} fill={PAL.coral} stroke={PAL.ink} strokeWidth={2.2} />
      <g transform={`translate(${shake} 0)`}>
        <Stamp x={520} y={760} t="IT STILL HURT" s={stamp1} rot={-8} />
        <Stamp x={1400} y={760} t="IT STILL HURT" s={stamp2} rot={6} />
      </g>
      {brainIn > 0.01 && (
        <g transform={`translate(1650 985) scale(${brainIn * 0.9})`}>
          <Brain x={0} y={0} scale={0.55} mood="scared" rightArm={130 + (now > T.alarm ? Math.sin(now * 30) * 18 : 0)} leftArm={20} />
          <g transform={`translate(${62 + (now > T.alarm ? Math.sin(now * 30) * 8 : 0)} -172)`} stroke={PAL.ink} strokeWidth={2.2}>
            <path d="M -26 30 Q -28 -18 0 -22 Q 28 -18 26 30 Z" fill={PAL.mustard} />
            <circle cx={0} cy={34} r={6} fill={PAL.woodDark} />
          </g>
        </g>
      )}
    </Cyberball>
  );
};

// =====================================================================
// B. 2004 text study + minutes (a big phone on a calm background)
// =====================================================================
type Msg = { readonly t: number; readonly who: 0 | 1 | 2; readonly text: string };
const MSGS: Msg[] = [
  { t: T.chatted - 0.2, who: 0, text: "lunch tmrw?" },
  { t: T.chatted + 0.5, who: 1, text: "yes!! 12?" },
  { t: T.chatted + 1.2, who: 2, text: "I'm in 🙂" },
  { t: T.stopped - 0.3, who: 0, text: "12 works" },
  { t: T.stopped + 0.4, who: 2, text: "where?" },
  { t: T.stopped + 1.3, who: 1, text: "usual place" },
  { t: T.worse - 0.4, who: 2, text: "guys?" },
  { t: T.worse + 0.6, who: 0, text: "see u there" },
];
const WHO = [
  { name: "Ana", c: PAL.blue },
  { name: "Ben", c: PAL.teal },
  { name: "Maya", c: PAL.coral },
];

const PhoneStudy: React.FC<{ readonly now: number }> = ({ now }) => {
  const label = popAt(now, T.y2004);
  const shown = MSGS.filter((m) => m.t <= now);
  const visible = shown.slice(-6);
  const slide = ease(ramp(now, T.long - 0.4, T.long + 0.6));
  const phoneX = lerp(960, 640, slide);
  const belong = 1 - 0.6 * ramp(now, T.belonged - 0.3, T.belonged + 0.6);
  const esteem = 1 - 0.55 * ramp(now, T.worse + 0.2, T.worse + 1.0);
  const mood = 1 - 0.6 * ramp(now, T.mood, T.mood + 0.8);
  const bars = popAt(now, T.worse);
  const watch = popAt(now, T.minutes - 0.3);
  const secs = Math.round(180 * ramp(now, T.minutes, T.mood));
  const missing = ramp(now, T.missing, T.missing + 0.4);
  return (
    <g>
      <rect width={1920} height={1080} fill={PAL.sageLight} />
      <Card x={960} y={90} w={420} h={84} s={label * (1 - slide)}>
        <Txt y={14} t="2004 · TEXT STUDY" size={36} />
      </Card>
      <g transform={`translate(${phoneX} 590)`} stroke={PAL.ink} strokeWidth={2.2}>
        <rect x={-270} y={-450} width={540} height={900} rx={60} fill={PAL.navy} />
        <rect x={-240} y={-410} width={480} height={810} rx={34} fill={PAL.paper} />
        <rect x={-240} y={-410} width={480} height={90} rx={34} fill={PAL.cream} />
        <Txt y={-352} t="Lunch crew (3)" size={32} />
        {visible.map((m, i) => {
          const mine = m.who === 2;
          const y = -270 + i * 112;
          const p = popAt(now, m.t);
          const unanswered = mine && missing > 0;
          return (
            <g key={m.t} transform={`translate(${mine ? 90 : -90} ${y}) scale(${p})`}>
              <text x={mine ? 130 : -130} y={-36} textAnchor={mine ? "end" : "start"} fontFamily={HAND_FONT} fontSize={22} fill={PAL.navy} stroke="none">
                {WHO[m.who].name}
              </text>
              <rect x={-130} y={-26} width={260} height={64} rx={24} fill={WHO[m.who].c} stroke={unanswered ? PAL.bad : PAL.ink} strokeWidth={unanswered ? 5 : 2.2} />
              <text x={0} y={16} textAnchor="middle" fontFamily={HAND_FONT} fontSize={32} fill={PAL.paper} stroke="none">
                {m.text}
              </text>
            </g>
          );
        })}
      </g>
      {/* right column: meters + stopwatch */}
      <g transform={`translate(${lerp(1480, 1360, slide)} 0)`}>
        <Bar x={0} y={380} label="BELONG" v={belong} s={bars} />
        <Bar x={0} y={460} label="SELF-ESTEEM" v={esteem} s={bars} />
        <Bar x={0} y={540} label="MOOD" v={mood} s={popAt(now, T.mood - 0.2)} />
        {watch > 0.01 && (
          <g transform={`translate(160 800) scale(${watch})`} stroke={PAL.ink} strokeWidth={2.2}>
            <rect x={-14} y={-150} width={28} height={24} rx={6} fill={PAL.navy} />
            <circle r={120} fill={PAL.paper} />
            <path d={`M 0 0 L ${Math.sin((secs / 180) * 2 * Math.PI) * 90} ${-Math.cos((secs / 180) * 2 * Math.PI) * 90}`} strokeWidth={6} />
            <circle r={10} fill={PAL.ink} />
            <Txt y={70} t={`${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`} size={40} />
          </g>
        )}
      </g>
    </g>
  );
};

// =====================================================================
// C. Painkiller study
// =====================================================================
const Pills: React.FC<{ readonly now: number }> = ({ now }) => {
  const days = Math.round(21 * ramp(now, T.everyDay, T.weeks + 0.6));
  const meter = lerp(0.85, 0.3, ease(ramp(now, T.fewer, T.fewer + 1.6)));
  const label = popAt(now, T.y2010);
  const scan = popAt(now, T.scanned);
  const dim = ramp(now, T.calmer - 0.4, T.calmer + 0.4);
  const stamp = popAt(now, T.advice);
  const bounceP = Math.max(0, Math.sin(Math.min(1, (now - T.painkiller) / 0.5) * Math.PI)) * (now > T.painkiller ? 1 : 0);
  const bounceS = Math.max(0, Math.sin(Math.min(1, (now - T.sugar) / 0.5) * Math.PI)) * (now > T.sugar ? 1 : 0);
  const wag = now > T.advice && now < T.literal + 1 ? 140 + Math.sin(now * 14) * 14 : 14;
  return (
    <PillStudy days={days} meter={meter}>
      <Card x={960} y={70} w={360} h={78} s={label}>
        <Txt y={13} t="2010 STUDY" size={36} />
      </Card>
      {bounceP > 0 && <circle cx={1220} cy={530} r={20 + 30 * bounceP} fill={PAL.blue} opacity={0.25 * bounceP} />}
      {bounceS > 0 && <circle cx={1620} cy={530} r={20 + 30 * bounceS} fill={PAL.orange} opacity={0.25 * bounceS} />}
      <Card x={510} y={420} w={440} h={320} s={scan}>
        <ellipse cx={0} cy={-20} rx={150} ry={100} fill="#f2b8c6" />
        <path d="M -90 -50 Q -30 -90 40 -50 M -110 10 Q -30 -6 60 14" fill="none" strokeWidth={1.8} />
        <circle cx={30} cy={-46} r={50} fill={PAL.orange} opacity={0.35 * (1 - 0.7 * dim)} stroke="none" />
        <ellipse cx={30} cy={-46} rx={30} ry={20} fill={PAL.bad} opacity={1 - 0.75 * dim} stroke="none" />
        <Txt y={130} t="CALMER" size={34} c={PAL.good} />
      </Card>
      <Maya x={960} y={905} scale={1.25} expression={now > T.advice ? "smug" : now > T.fewer ? "happy" : "neutral"} rightArm={wag} leftArm={14} />
      <Stamp x={960} y={300} t="NOT ADVICE!" s={stamp} rot={-5} />
    </PillStudy>
  );
};

// =====================================================================
// D. Savanna
// =====================================================================
export const Sav: React.FC<{ readonly now: number }> = ({ now }) => {
  const night = ramp(now, T.sleep - 0.6, T.sleep + 1.0) * (1 - ramp(now, T.brutal - 1, T.brutal));
  const eyes = ramp(now, T.predators, T.predators + 0.5) * (1 - ramp(now, T.feel + 2, T.scramble + 1));
  const turned = now > T.shut;
  // Maya: with the tribe → walks out right (hunt / predators / sleep) → runs back at "scramble"
  const out = ease(ramp(now, T.hunt - 0.8, T.sleep));
  const back = ease(ramp(now, T.scramble - 0.4, T.scramble + 1.4));
  const mx = lerp(lerp(1450, 2450, out), 1420, back);
  const mWalk = (out > 0 && out < 1) || (back > 0 && back < 1);
  const mFace: 1 | -1 = back > 0 ? -1 : 1;
  const happyCard = popAt(now, T.happy);
  const aliveCard = popAt(now, T.alive);
  const cardsOut = 1 - ramp(now, T.shut - 0.3, T.shut + 0.2);
  const danger = popAt(now, T.danger) * (1 - ramp(now, T.built - 0.3, T.built));
  const alarmCard = popAt(now, T.built);
  const wire = ramp(now, T.wired, T.wired + 0.8);
  const alarmOut = 1 - ramp(now, T.scramble - 0.3, T.scramble + 0.2);
  const stoneLabel = popAt(now, T.rewind) * (1 - ramp(now, T.happy - 0.4, T.happy));
  const welcome = now > T.scramble + 1.4;
  return (
    <Savanna night={night} eyes={eyes} mammoth={now < T.hunt - 0.8}>
      <TribeMan x={760} y={905} scale={1.3} facing={turned && !welcome ? -1 : 1} expression={turned && !welcome ? "neutral" : "happy"} rightArm={welcome ? 120 : 20} />
      <TribeMan2 x={1720} y={905} scale={1.3} facing={turned && !welcome ? 1 : -1} expression={turned && !welcome ? "neutral" : "happy"} leftArm={welcome ? 120 : 20} />
      <TribeWoman x={1180} y={905} scale={1.3} facing={turned && !welcome ? -1 : -1} expression={turned && !welcome ? "neutral" : "happy"} leftArm={welcome ? 120 : 20} />
      <Maya x={mx} y={905} scale={1.3} stoneAge facing={mFace} walkPhase={mWalk ? now * (back > 0 ? 10 : 7) : undefined} expression={now > T.scramble + 1.4 ? "happy" : now > T.quiet ? "shock" : now > T.shut ? "worried" : "happy"} />
      {/* world-space cards in the sky */}
      <Card x={1000} y={230} w={440} h={90} s={stoneLabel}>
        <Txt y={15} t="THE STONE AGE" size={40} />
      </Card>
      <Card x={820} y={240} w={300} h={110} s={happyCard * cardsOut}>
        <Txt y={14} x={-30} t="HAPPY" size={40} />
        <path d="M 80 -20 L 116 16 M 116 -20 L 80 16" stroke={PAL.bad} strokeWidth={8} />
      </Card>
      <Card x={1200} y={240} w={300} h={110} s={aliveCard * cardsOut}>
        <Txt y={14} x={-30} t="ALIVE" size={40} />
        <path d="M 78 0 L 94 18 L 122 -20" stroke={PAL.good} strokeWidth={8} fill="none" />
      </Card>
      <Card x={2300} y={230} w={460} h={100} s={danger}>
        <Txt y={15} t="ALONE = DANGER" size={42} c={PAL.bad} />
      </Card>
      {alarmCard > 0.01 && (
        <g opacity={alarmOut}>
          <g transform={`translate(2050 260) scale(${alarmCard})`}>
            <Brain x={0} y={150} scale={0.6} mood="scared" rightArm={120} leftArm={20} />
          </g>
          <Card x={2450} y={260} w={420} h={170} s={alarmCard}>
            <path d="M -170 30 Q -172 -40 -130 -46 Q -88 -40 -90 30 Z" fill={PAL.mustard} />
            <path d={`M -88 0 Q ${lerp(-40, 0, wire)} 0 ${lerp(-20, 60, wire)} 0`} stroke={PAL.bad} strokeWidth={6} fill="none" />
            <rect x={60} y={-40} width={120} height={80} rx={14} fill={PAL.cream} />
            <Txt x={120} y={12} t="PAIN" size={30} c={PAL.bad} />
          </Card>
        </g>
      )}
    </Savanna>
  );
};

// Broken arm vs cold shoulder (insert card over a veil).
export const Difference: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = popAt(now, T.brutal);
  if (s < 0.01) return null;
  const healK = ramp(now, T.heals, T.heals + 1.2);
  const loopOn = now > T.loop;
  const spin = (now - T.loop) * 4;
  const dayTag = [popAt(now, T.days), popAt(now, T.weeks2), popAt(now, T.months)];
  return (
    <g>
      <rect width={1920} height={1080} fill={PAL.navy} opacity={0.55 * Math.min(1, s)} />
      <g transform={`translate(960 520) scale(${s})`} stroke={PAL.ink} strokeWidth={2.2}>
        <rect x={-760} y={-330} width={1520} height={660} rx={34} fill={PAL.paper} />
        <path d="M 0 -300 L 0 300" strokeWidth={2} strokeDasharray="12 10" />
        {/* left: arm in a cast that heals */}
        <Txt x={-380} y={-250} t="BROKEN ARM" size={42} />
        <path d="M -600 40 L -160 40" strokeWidth={34} stroke={PAL.ink} />
        <path d="M -600 40 L -160 40" strokeWidth={28} stroke={PAL.paper} />
        <rect x={-470} y={0} width={220} height={80} rx={20} fill={PAL.paper} opacity={1 - healK} />
        <circle cx={-150} cy={40} r={22} fill={PAL.paper} />
        <rect x={-460} y={110} width={160} height={110} rx={10} fill={PAL.cream} />
        <Txt x={-380} y={190} t={`DAY ${Math.round(1 + 41 * healK)}`} size={34} />
        {healK > 0.95 && <path d="M -230 150 L -200 186 L -140 110" stroke={PAL.good} strokeWidth={12} fill="none" />}
        {/* right: the silence loop */}
        <Txt x={380} y={-250} t="COLD SHOULDER" size={42} />
        <g transform={`translate(380 20) rotate(${loopOn ? spin * 57 : 0})`}>
          <path d="M 0 -120 A 120 120 0 1 1 -104 60" fill="none" stroke={loopOn ? PAL.bad : PAL.navy} strokeWidth={14} />
          <path d="M -104 60 l -10 -40 l 40 10 z" fill={loopOn ? PAL.bad : PAL.navy} />
        </g>
        {["DAYS", "WEEKS", "MONTHS"].map((t, i) =>
          dayTag[i] > 0.01 ? (
            <g key={t} transform={`translate(${240 + i * 140} 240) scale(${dayTag[i]})`}>
              <rect x={-62} y={-24} width={124} height={48} rx={24} fill={PAL.orange} />
              <Txt y={11} t={t} size={24} c={PAL.ink} />
            </g>
          ) : null,
        )}
      </g>
    </g>
  );
};

// =====================================================================
// Body
// =====================================================================
export const Body2: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  // opening: grow the cabinet from where Part 1 left it (scale 0.52, shifted left), stack fades out
  const open = ease(ramp(now, PART2_START, PART2_START + 0.9));
  const sc = lerp(0.52, 1, open);
  const toPhone = ramp(now, T.texts - 0.5, T.texts + 0.1);
  const toPills = ramp(now, T.strangest - 0.3, T.strangest + 0.3);
  const toSav = ramp(now, T.rewind - 0.6, T.rewind);
  const question = popAt(now, T.question) * (1 - toSav);
  return (
    <Stage04>
      {toPhone < 1 && (
        <g transform={`translate(${-1920 * ease(toPhone)} 0)`}>
          <rect width={1920} height={1080} fill={PAL.navy} />
          <g transform={`translate(${960 * (1 - sc) - 160 * (1 - open)} ${540 * (1 - sc)}) scale(${sc})`}>
            <Cam04 now={now} keys={[[PART2_START, 1.0, 960, 540], [T.hurt1, 1.0, 960, 560], [T.check, 1.05, 1100, 600], [T.texts, 1.0, 960, 540]]}>
              <Tests now={now} />
            </Cam04>
          </g>
          {open < 1 && (
            <g opacity={1 - open} transform="translate(1620 900)">
              {Array.from({ length: 12 }, (_, i) => (
                <rect key={i} x={-110 + (i % 2) * 8} y={-i * 22 - 22} width={220} height={22} rx={4} fill={i % 2 ? PAL.paper : PAL.cream} stroke={PAL.ink} strokeWidth={2} />
              ))}
              <Txt y={-320} t="100+ STUDIES" size={46} c={PAL.paper} />
            </g>
          )}
        </g>
      )}
      {toPhone > 0 && toPills < 1 && (
        <g transform={`translate(${1920 * (1 - ease(toPhone)) - 1920 * ease(toPills)} 0)`}>
          <PhoneStudy now={now} />
        </g>
      )}
      {toPills > 0 && toSav < 1 && (
        <g transform={`translate(${1920 * (1 - ease(toPills))} 0)`} opacity={1 - toSav}>
          <Cam04 now={now} keys={[[T.strangest, 1.0, 960, 540], [T.fewer, 1.05, 1180, 500], [T.scanned, 1.05, 760, 520], [T.advice, 1.0, 960, 540], [T.rewind, 1.0, 960, 540]]}>
            <Pills now={now} />
          </Cam04>
          {question > 0.01 && (
            <g transform={`translate(960 250) scale(${question * (1 + 2 * ease(ramp(now, T.rewind - 0.8, T.rewind)))})`}>
              <rect x={-460} y={-110} width={920} height={220} rx={30} fill={PAL.navy} stroke={PAL.ink} strokeWidth={2.2} />
              <Txt y={-10} t="WHY WIRE A TEXT" size={56} c={PAL.paper} />
              <Txt y={60} t="TO PAIN?" size={56} c={PAL.mustard} />
            </g>
          )}
        </g>
      )}
      {toSav > 0 && (
        <g opacity={toSav}>
          <Cam04
            now={now}
            worldW={SAVANNA_W}
            keys={[
              [T.rewind - 0.6, 1.4, 1000, 560],
              [T.happy, 1.0, 1000, 540],
              [T.shut, 1.05, 1050, 560],
              [T.hunt, 1.0, 1300, 540],
              [T.predators + 0.4, 1.05, 2300, 560],
              [T.quiet, 1.08, 2400, 560],
              [T.built, 1.0, 2250, 520],
              [T.feel + 1.0, 1.0, 2200, 540],
              [T.scramble + 1.4, 1.0, 1250, 540],
              [T.brutal, 1.0, 1250, 540],
            ]}
          >
            <Sav now={now} />
          </Cam04>
          <Difference now={now} />
        </g>
      )}
    </Stage04>
  );
};

export const BODY2_SFX: SfxCue[] = [
  { at: PART2_START + 0.1, name: "whoosh-soft" },
  { at: T.computer - 0.3, name: "click" },
  { at: T.hurt1, name: "pop" },
  { at: T.group - 0.2, name: "click" },
  { at: T.hurt2, name: "pop" },
  { at: T.check, name: "pop-small" },
  { at: T.alarm, name: "ding" },
  { at: T.texts - 0.5, name: "whoosh" },
  { at: T.y2004, name: "pop" },
  ...MSGS.map((m) => ({ at: m.t, name: "notification" as const })),
  { at: T.worse, name: "click" },
  { at: T.belonged, name: "pop-small" },
  { at: T.missing, name: "click" },
  { at: T.long - 0.4, name: "swipe" },
  { at: T.minutes - 0.3, name: "pop" },
  { at: T.mood, name: "pop-small" },
  { at: T.strangest - 0.3, name: "whoosh" },
  { at: T.y2010, name: "pop" },
  { at: T.painkiller, name: "pop-small" },
  { at: T.sugar, name: "pop-small" },
  { at: T.everyDay, name: "click" },
  { at: T.fewer, name: "ding" },
  { at: T.scanned, name: "pop" },
  { at: T.calmer, name: "click" },
  { at: T.advice, name: "pop" },
  { at: T.question, name: "pop" },
  { at: T.rewind - 0.6, name: "whoosh" },
  { at: T.happy, name: "pop-small" },
  { at: T.alive, name: "ding" },
  { at: T.shut, name: "swipe" },
  { at: T.hunt, name: "whoosh-soft" },
  { at: T.predators, name: "pop-small" },
  { at: T.sleep, name: "whoosh-soft" },
  { at: T.danger, name: "pop" },
  { at: T.built, name: "pop" },
  { at: T.wired, name: "click" },
  { at: T.scramble, name: "whoosh" },
  { at: T.scramble + 1.4, name: "ding" },
  { at: T.brutal, name: "pop" },
  { at: T.heals, name: "click" },
  { at: T.heals + 1.2, name: "ding" },
  { at: T.loop, name: "swipe" },
  { at: T.days, name: "pop-small" },
  { at: T.weeks2, name: "pop-small" },
  { at: T.months, name: "pop-small" },
];
