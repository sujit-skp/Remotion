// Part 3 (4:02.8 – 6:01.6): Athens ostracism → prisons & the UN 15-day rule → the three waves (living room)
// → silence vs shouting (kitchen argument) → the vacuum (void) → the mind office (Brain detective).
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, Maya, Toon } from "../lib/cast";
import { PAL } from "../lib/palette";
import { BOARD, Cam04, Kitchen, LivingRoom, MindOffice, SAVANNA_W, Stage04, Void } from "../lib/places";
import { at } from "../lib/words";
import { Difference, Sav } from "../part2/body";

export const PART3_START = at("And humans figured");
export const PART3_END = at("Researchers say being");

const T = {
  athens: at("In ancient Athens"),
  vote: at("vote to banish"),
  scratch: at("scratching a name"),
  pottery: at("piece of pottery"),
  ostrakon: at("called an ostrakon"),
  most: at("most votes"),
  away: at("sent away"),
  ten: at("ten years"),
  word: at("our word ostracism"),
  today: at("Today, the harshest"),
  prisons: at("many prisons"),
  cut: at("cut off from"),
  un: at("The United Nations"),
  solitary: at("solitary confinement"),
  fifteen: at("fifteen days"),
  cruel: at("too cruel"),
  seriously: at("how seriously"),
  waves: at("Psychologists describe"),
  three: at("three waves"),
  sting: at("the sting"),
  seconds: at("within seconds"),
  coping: at("Second, coping"),
  winBack: at("win your way"),
  apologize: at("apologize"),
  explain: at("over-explain"),
  oneMore: at("one more message"),
  angry: at("get angry"),
  third: at("And third"),
  resign: at("resignation"),
  stopTrying: at("stop trying"),
  invisible: at("feel invisible"),
  damage: at("deepest damage"),
  puzzle: at("here's the puzzle"),
  yells: at("someone yells"),
  looking: at("still looking at"),
  proof: at("anger is proof"),
  matter: at("still matter enough"),
  start: at("a start, a"),
  peak: at("a peak"),
  end: at("an end"),
  none: at("Silence has none"),
  vacuum: at("It's a vacuum"),
  hates: at("brain hates a"),
  rushes: at("rushes to fill"),
  replay: at("replay old"),
  footage: at("security footage"),
  meaning: at("read meaning"),
  worst: at("invent the worst"),
  equation: at("solve an equation"),
};

const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const Txt: React.FC<{ readonly x?: number; readonly y: number; readonly t: string; readonly size?: number; readonly c?: string; readonly hand?: boolean }> = ({ x = 0, y, t, size = 30, c = PAL.navy, hand }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={hand ? HAND_FONT : TITLE_FONT} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);

const Card: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly s: number; readonly fill?: string; readonly rot?: number; readonly children?: React.ReactNode }> = ({ x, y, w, h, s, fill = PAL.paper, rot = 0, children }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={PAL.ink} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={fill} />
      {children}
    </g>
  );

// =====================================================================
// A. Athens (scene-only set: sky, a white temple, the city gate)
// =====================================================================
const Shard: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <path transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} d="M -22 -14 L 14 -18 L 24 6 L 4 18 L -20 10 Z" fill="#c9764a" stroke={PAL.ink} strokeWidth={2} />
);

const Athens: React.FC<{ readonly now: number }> = ({ now }) => {
  const label = popAt(now, T.athens);
  const shards = Math.floor(9 * ramp(now, T.scratch, T.most));
  const exile = ease(ramp(now, T.away - 0.2, T.word));
  const tenTag = popAt(now, T.ten);
  const wordCard = popAt(now, T.word);
  const scratching = now > T.scratch && now < T.most;
  const armWiggle = scratching ? 60 + Math.sin(now * 16) * 10 : 20;
  return (
    <g>
      <rect width={1920} height={1080} fill={PAL.skyLight} />
      <circle cx={1700} cy={160} r={60} fill={PAL.mustard} stroke={PAL.ink} strokeWidth={2.2} />
      {/* temple on a hill */}
      <path d="M 0 700 Q 500 600 1000 650 Q 1500 610 1920 660 L 1920 1080 L 0 1080 Z" fill={PAL.sageLight} stroke={PAL.ink} strokeWidth={2.2} />
      <g stroke={PAL.ink} strokeWidth={2.2} transform="translate(520 0)">
        <path d="M -40 360 L 300 280 L 640 360 Z" fill={PAL.paper} />
        <rect x={-30} y={360} width={660} height={30} fill={PAL.cream} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={i * 120} y={390} width={40} height={220} fill={PAL.paper} />
        ))}
        <rect x={-50} y={610} width={700} height={36} fill={PAL.cream} />
      </g>
      {/* city gate on the right */}
      <g stroke={PAL.ink} strokeWidth={2.2}>
        <path d="M 1560 900 L 1560 520 L 1840 520 L 1840 900 L 1760 900 L 1760 640 Q 1700 580 1640 640 L 1640 900 Z" fill="#e8d6b5" />
      </g>
      <rect x={0} y={900} width={1920} height={180} fill={PAL.sand} stroke={PAL.ink} strokeWidth={2.2} />
      {/* citizens with shards + the voting jar */}
      <g stroke={PAL.ink} strokeWidth={2.2}>
        <path d="M 900 905 Q 860 860 880 800 L 870 770 L 950 770 L 940 800 Q 960 860 920 905 Z" fill="#c9764a" />
      </g>
      {Array.from({ length: shards }, (_, i) => (
        <Shard key={i} x={890 + ((i * 17) % 30) - 15} y={760 - i * 12} r={i * 37} s={0.8} />
      ))}
      <Toon x={620} y={905} scale={1.15} body="dress" color={PAL.cream} hair="bun" hairColor="#3b2414" facing={1} expression="neutral" rightArm={armWiggle} rightItem={<Shard x={0} y={-6} />} />
      <Toon x={1180} y={905} scale={1.15} body="shirt" color={PAL.paper} trousers={PAL.sand} hair="short" hairColor="#2b1d14" beard facing={-1} expression="neutral" leftArm={armWiggle} leftItem={<Shard x={0} y={-6} r={20} />} />
      {/* the exiled man walks out of the gate */}
      {exile < 1 && <Toon x={lerp(1380, 1700, exile)} y={905} scale={1.1} body="shirt" color={PAL.sky} trousers={PAL.navy} hair="short" hairColor="#5a4030" facing={1} walkPhase={exile > 0 ? now * 6 : undefined} expression="sad" opacity={1 - ramp(exile, 0.8, 1)} />}
      <Card x={1700} y={460} w={220} h={70} s={tenTag * (1 - ramp(now, T.today - 0.5, T.today))}>
        <Txt y={12} t="10 YEARS" size={36} c={PAL.bad} />
      </Card>
      <Card x={960} y={130} w={460} h={84} s={label}>
        <Txt y={14} t="ANCIENT ATHENS" size={40} />
      </Card>
      <Card x={960} y={230} w={620} h={84} s={wordCard}>
        <Txt y={14} t="OSTRAKON → OSTRACISM" size={40} c={PAL.blue} />
      </Card>
    </g>
  );
};

// B. Prisons + UN rule (calm insert)
const Prison: React.FC<{ readonly now: number }> = ({ now }) => {
  const door = popAt(now, T.today + 0.15);
  const un = popAt(now, T.un);
  const days = popAt(now, T.fifteen);
  const bell = popAt(now, T.seriously);
  return (
    <g>
      <rect width={1920} height={1080} fill="#dfe4ea" />
      <rect x={0} y={820} width={1920} height={260} fill="#c9d0d8" stroke={PAL.ink} strokeWidth={2.2} />
      <Card x={560} y={520} w={380} h={600} s={door} fill="#9aa7b4">
        <rect x={-110} y={-230} width={220} height={120} rx={10} fill="#5c6672" />
        {[-70, -25, 20, 65].map((x) => (
          <path key={x} d={`M ${x} -230 L ${x} -110`} strokeWidth={6} />
        ))}
        <circle cx={140} cy={40} r={14} fill={PAL.mustard} />
        <Txt y={200} t="CUT OFF" size={40} c={PAL.paper} />
      </Card>
      <Card x={1300} y={300} w={560} h={110} s={un}>
        <Txt y={16} t="UN PRISONER RULES" size={42} />
      </Card>
      <Card x={1300} y={560} w={360} h={300} s={days}>
        <rect x={-180} y={-150} width={360} height={80} rx={20} fill={PAL.plum} />
        <Txt y={-96} t="SOLITARY" size={34} c={PAL.paper} />
        <Txt y={40} t="15 DAYS" size={70} c={PAL.navy} />
        <path d="M -130 100 L 130 100" stroke={PAL.bad} strokeWidth={8} />
        <Txt y={138} t="MAX" size={30} c={PAL.bad} />
      </Card>
      {bell > 0.01 && (
        <g transform={`translate(1700 860) scale(${bell})`}>
          <Brain x={0} y={0} scale={0.6} mood="sad" rightArm={110} leftArm={20} />
        </g>
      )}
    </g>
  );
};

// =====================================================================
// C. Three waves (living room)
// =====================================================================
const BUBBLES = [
  { t: T.apologize, text: "sorry!!" },
  { t: T.explain, text: "I didn't mean it" },
  { t: T.explain + 0.9, text: "let me explain" },
  { t: T.oneMore, text: "can we talk?" },
  { t: T.oneMore + 0.6, text: "hello?" },
];
const Waves: React.FC<{ readonly now: number }> = ({ now }) => {
  const w1 = popAt(now, T.sting);
  const w2 = popAt(now, T.coping);
  const w3 = popAt(now, T.resign);
  const flinch = now > T.sting && now < T.sting + 0.6 ? Math.sin((now - T.sting) * 30) * 8 : 0;
  const angry = now > T.angry && now < T.third;
  const faded = ramp(now, T.stopTrying, T.invisible + 0.6);
  const shown = BUBBLES.filter((b) => b.t <= now && now < T.third + 0.3);
  return (
    <LivingRoom>
      {[
        { x: 700, s: w1, n: "1", t: "STING" },
        { x: 1060, s: w2, n: "2", t: "COPING" },
        { x: 1420, s: w3, n: "3", t: "RESIGNATION" },
      ].map((c) => (
        <Card key={c.n} x={c.x} y={200} w={320} h={120} s={c.s}>
          <circle cx={-110} cy={0} r={34} fill={PAL.orange} />
          <Txt x={-110} y={13} t={c.n} size={38} c={PAL.ink} />
          <Txt x={40} y={14} t={c.t} size={c.t.length > 8 ? 30 : 38} />
        </Card>
      ))}
      {/* her outgoing messages stack up beside her */}
      {shown.map((b, i) => (
        <g key={b.t} transform={`translate(1350 ${330 + i * 78}) scale(${popAt(now, b.t)})`}>
          <rect x={-150} y={-30} width={300} height={60} rx={22} fill={PAL.coral} stroke={PAL.ink} strokeWidth={2.2} />
          <Txt y={11} t={b.text} size={30} c={PAL.paper} hand />
        </g>
      ))}
      <defs>
        <filter id="wi-grey">
          <feColorMatrix type="saturate" values={String(1 - 0.85 * faded)} />
        </filter>
      </defs>
      <g filter={faded > 0 ? "url(#wi-grey)" : undefined}>
      <Maya
        x={960 + flinch}
        y={920}
        scale={1.3}
        facing={1}
        expression={now > T.resign ? "sad" : angry ? "angry" : now > T.coping ? "worried" : now > T.sting ? "shock" : "neutral"}
        hold={now > T.winBack && now < T.third ? <HeldPhone /> : undefined}
        leftArm={angry ? 60 : 14}
        rightArm={angry ? 60 : 14}
      />
      </g>
    </LivingRoom>
  );
};
const HeldPhone: React.FC = () => (
  <g stroke={PAL.ink} strokeWidth={1.6}>
    <rect x={-17} y={-38} width={34} height={56} rx={7} fill={PAL.navy} />
    <rect x={-12} y={-32} width={24} height={42} rx={3} fill={PAL.skyLight} />
  </g>
);

// =====================================================================
// D. Kitchen argument
// =====================================================================
const Argument: React.FC<{ readonly now: number }> = ({ now }) => {
  const fighting = now > T.yells - 0.2;
  const bolt = fighting ? 1 : 0;
  const eyes = popAt(now, T.looking);
  const exist = popAt(now, T.proof);
  const graph = popAt(now, T.start);
  const gp = ramp(now, T.start, T.end + 0.4);
  const jab = Math.sin(now * 5) * 20;
  return (
    <Kitchen>
      <Maya x={720} y={920} scale={1.35} facing={1} expression={fighting ? "angry" : "worried"} rightArm={fighting ? 80 + jab : 14} leftArm={fighting ? 30 : 14} />
      <Ethan x={1200} y={920} scale={1.35} facing={-1} expression={fighting ? "angry" : "neutral"} leftArm={fighting ? 80 - jab : 14} rightArm={fighting ? 30 : 14} />
      {bolt > 0 && (
        <path
          d={`M 850 ${470 + Math.sin(now * 20) * 6} L 900 430 L 930 480 L 980 420 L 1010 470 L 1060 430`}
          fill="none"
          stroke={PAL.mustard}
          strokeWidth={8}
          strokeLinejoin="round"
        />
      )}
      {eyes > 0.01 && (
        <g opacity={Math.min(1, eyes)} stroke={PAL.blue} strokeWidth={4} strokeDasharray="10 8" fill="none">
          <path d="M 760 505 L 1150 505" />
        </g>
      )}
      <Card x={960} y={300} w={360} h={90} s={exist * (1 - ramp(now, T.start - 0.4, T.start))}>
        <Txt y={14} t="YOU EXIST" size={42} c={PAL.good} />
        <path d="M 130 -2 L 146 16 L 172 -22" stroke={PAL.good} strokeWidth={8} fill="none" />
      </Card>
      <Card x={960} y={260} w={560} h={220} s={graph}>
        <path d={`M -230 70 Q -60 ${70 - 200 * Math.min(1, gp * 2)} 40 -60 Q 140 ${-60 + 130 * Math.max(0, gp * 2 - 1)} 230 70`} fill="none" stroke={PAL.orange} strokeWidth={7} />
        {gp > 0.05 && <Txt x={-200} y={100} t="START" size={24} />}
        {gp > 0.45 && <Txt x={40} y={-74} t="PEAK" size={24} />}
        {gp > 0.9 && <Txt x={200} y={100} t="END" size={24} />}
      </Card>
    </Kitchen>
  );
};

// =====================================================================
// E. Mind office: the Brain detective
// =====================================================================
export const Mind: React.FC<{ readonly now: number }> = ({ now }) => {
  const tv = popAt(now, T.footage);
  const ok = popAt(now, T.meaning);
  const worst = popAt(now, T.worst);
  const eq = popAt(now, T.equation);
  const strings = ramp(now, T.replay, T.replay + 0.8);
  const scan = Math.sin(now * 2) * 40;
  return (
    <MindOffice strings={strings}>
      {/* pinned evidence */}
      <Card x={BOARD.x + 140} y={BOARD.y + 330} w={180} h={130} s={tv} rot={-4}>
        <rect x={-70} y={-48} width={140} height={84} rx={8} fill={PAL.navy} />
        <path d="M -12 -22 L 16 -6 L -12 10 Z" fill={PAL.paper} />
        <Txt y={58} t="REPLAY" size={22} />
      </Card>
      <Card x={BOARD.x + 420} y={BOARD.y + 360} w={150} h={100} s={ok} rot={3}>
        <Txt y={14} t="ok." size={46} hand />
      </Card>
      <Card x={BOARD.x + 650} y={BOARD.y + 300} w={220} h={170} s={worst} rot={-3}>
        <path d="M -60 40 L 0 -50 L 60 40 Z" fill={PAL.orange} />
        <Txt y={30} t="!" size={60} c={PAL.ink} />
        <Txt y={74} t="WORST CASE" size={22} />
      </Card>
      <Card x={960} y={90} w={420} h={90} s={eq}>
        <Txt y={16} t="?? + ?? = ??" size={48} c={PAL.bad} />
      </Card>
      {/* Brain detective with a magnifier */}
      <g transform="translate(1180 905)">
        <Brain x={0} y={0} scale={0.9} mood="worried" rightArm={70 + Math.sin(now * 3) * 10} leftArm={20} />
        <g transform={`translate(${110 + scan * 0.3} -230)`} stroke={PAL.ink} strokeWidth={2.2}>
          <circle r={34} fill="#e6f4fb" opacity={0.85} />
          <path d="M 24 24 L 60 60" strokeWidth={10} stroke={PAL.woodDark} />
        </g>
      </g>
    </MindOffice>
  );
};

// =====================================================================
// Body
// =====================================================================
export const Body3: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const fromP2 = 1 - ramp(now, PART3_START, PART3_START + 0.7);
  const toPrison = ramp(now, T.today - 0.4, T.today + 0.2);
  const toWaves = ramp(now, T.waves - 0.5, T.waves + 0.1);
  const puzzleCard = popAt(now, T.puzzle) * (1 - ramp(now, T.yells - 0.7, T.yells - 0.3));
  const toKitchen = ramp(now, T.yells - 0.6, T.yells - 0.1);
  const toVoid = ramp(now, T.none, T.vacuum);
  const toMind = ramp(now, T.rushes, T.replay - 0.2);
  return (
    <Stage04>
      {toPrison < 1 && (
        <g transform={`translate(${-1920 * ease(toPrison)} 0)`}>
          <Athens now={now} />
        </g>
      )}
      {toPrison > 0 && toWaves < 1 && (
        <g transform={`translate(${1920 * (1 - ease(toPrison))} 0)`} opacity={1 - toWaves}>
          <Prison now={now} />
        </g>
      )}
      {toWaves > 0 && toKitchen < 1 && (
        <g opacity={toWaves}>
          <Cam04 now={now} keys={[[T.waves, 1.0, 960, 540], [T.coping, 1.05, 1080, 520], [T.resign, 1.06, 1000, 560], [T.damage, 1.08, 960, 580], [T.puzzle, 1.0, 960, 540]]}>
            <Waves now={now} />
          </Cam04>
          <g transform={`translate(${-1920 * ease(toKitchen)} 0)`}>
            <Card x={960} y={360} w={760} h={130} s={puzzleCard} fill={PAL.navy}>
              <Txt y={20} t="SILENCE vs SHOUTING?" size={56} c={PAL.paper} />
            </Card>
          </g>
        </g>
      )}
      {toKitchen > 0 && toMind < 1 && (
        <g transform={`translate(${1920 * (1 - ease(toKitchen))} 0)`}>
          <g opacity={1 - toVoid}>
            <Cam04 now={now} keys={[[T.yells, 1.0, 960, 540], [T.looking, 1.08, 960, 520], [T.start, 1.0, 960, 540]]}>
              <Argument now={now} />
            </Cam04>
          </g>
          {toVoid > 0 && (
            <g opacity={toVoid}>
              <Cam04 now={now} keys={[[T.none, 1.0, 960, 540], [T.hates, 1.1, 960, 560], [T.rushes - 0.4, 1.15, 960, 520], [T.replay - 0.2, 4.5, 960, 370]]}>
                <Void>
                  <Maya x={lerp(720, 960, ease(ramp(now, T.none, T.vacuum + 0.6)))} y={905} scale={1.4} expression="worried" crossedArms />
                </Void>
              </Cam04>
            </g>
          )}
        </g>
      )}
      {toMind > 0 && (
        <g opacity={toMind}>
          <Cam04 now={now} keys={[[T.rushes, 1.4, 960, 500], [T.replay + 0.6, 1.0, 960, 540], [T.footage, 1.05, 800, 520], [T.worst, 1.05, 1100, 520], [T.equation, 1.0, 960, 540]]}>
            <Mind now={now} />
          </Cam04>
        </g>
      )}
      {/* join from Part 2: its last picture fades away */}
      {fromP2 > 0 && (
        <g opacity={fromP2}>
          <Cam04 now={now} worldW={SAVANNA_W} keys={[[0, 1.0, 1250, 540]]}>
            <Sav now={now} />
          </Cam04>
          <Difference now={now} />
        </g>
      )}
    </Stage04>
  );
};

export const BODY3_SFX: SfxCue[] = [
  { at: PART3_START + 0.2, name: "whoosh-soft" },
  { at: T.athens, name: "pop" },
  { at: T.scratch, name: "marker" },
  { at: T.ostrakon, name: "click" },
  { at: T.away, name: "whoosh-soft" },
  { at: T.ten, name: "pop-small" },
  { at: T.word, name: "ding" },
  { at: T.today - 0.4, name: "whoosh" },
  { at: T.prisons, name: "pop" },
  { at: T.un, name: "pop-small" },
  { at: T.fifteen, name: "pop" },
  { at: T.cruel, name: "click" },
  { at: T.seriously, name: "pop-small" },
  { at: T.waves - 0.5, name: "whoosh-soft" },
  { at: T.sting, name: "pop" },
  { at: T.seconds, name: "notification" },
  { at: T.coping, name: "pop" },
  ...BUBBLES.map((b) => ({ at: b.t, name: "pop-small" as const })),
  { at: T.angry, name: "click" },
  { at: T.resign, name: "pop" },
  { at: T.invisible, name: "whoosh-soft" },
  { at: T.puzzle, name: "pop" },
  { at: T.yells - 0.6, name: "whoosh" },
  { at: T.yells, name: "pop-small" },
  { at: T.looking, name: "click" },
  { at: T.proof, name: "ding" },
  { at: T.start, name: "pop" },
  { at: T.peak, name: "click" },
  { at: T.end, name: "click" },
  { at: T.none, name: "whoosh-soft" },
  { at: T.hates, name: "pop-small" },
  { at: T.rushes, name: "whoosh" },
  { at: T.replay, name: "pop" },
  { at: T.footage, name: "click" },
  { at: T.meaning, name: "pop" },
  { at: T.worst, name: "pop" },
  { at: T.equation, name: "ding" },
];
