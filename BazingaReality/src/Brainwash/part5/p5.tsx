// Part 5 (13:57 "At McGill University" → 15:40, before "Then came part two"):
//  1 McGill, 1951: Donald Hebb (no free photo → name tag), defence-board funding
//  2 the isolation cubicle: $20 a day, lie on a bed, frosted goggles, cardboard tubes, the fan's hum → most quit in 2–3 days
//  3 inside the head: fog, then things that weren't there        4 the ghost recording: isolated vs not isolated
//  5 a starved brain grabs at whatever it's given — the wipe, gently    6 Montreal: up the hill from McGill to the mansion
//  7 Ewen Cameron (real photo first) → Ravenscrag 1870s → the Allan Memorial today
//  8 patients: anxiety, depression after a baby     9 the chalkboard: 1 DEPATTERN → 2 REWRITE + lab card 3
// 10 the ECT machine (real photo) → weeks of drug sleep, shocks   11 a family photo whose faces fade
// 12 Velma Orlikow (no free photo → name tag): her own words on a loop → the court case. Quiet, almost no SFX.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, NameTag, PAL, Person, Toon, toonHandAt } from "../lib/cast";
import { Cam04, FEET, HebbCubicle, ReelToReel, Stage04, Ward } from "../lib/places";
import { Calendar, Gauge, Rabbit } from "../lib/props";
import { ArchivePhoto, EraBadge, GOLD, HandCaption, LabCard, PersonIntro, Txt } from "../lib/ui";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const HEAD_Y = -318;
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

const P5 = at("At McGill University");
const a = (phrase: string) => at(phrase, P5);
const e = (phrase: string) => endOf(phrase, P5);
const T = {
  start: P5,
  hebb: a("Donald Hebb"),
  funded: a("funded by Canada's"),
  paid: a("He paid students"),
  twenty: a("twenty dollars a day"),
  nothing: a("to do nothing"),
  nothingEnd: e("to do nothing"),
  lie: a("Lie on a bed"),
  goggles: a("Wear frosted goggles"),
  tubes: a("Put your arms in cardboard tubes"),
  fan: a("Listen to the hum of a fan"),
  easiest: a("the easiest job in the world"),
  easiestEnd: e("the easiest job in the world"),
  quit: a("Most students quit"),
  foggy: a("With nothing coming in"),
  saw: a("Many saw things"),
  sawEnd: e("things that weren't there"),
  test: a("And in one test"),
  ghosts: a("a recording about ghosts"),
  swayed: a("were more swayed"),
  swayedEnd: e("were more swayed"),
  hadnt: a("than students who hadn't"),
  starved: a("A starved brain grabs"),
  starvedEnd: e("whatever it's given"),
  wipe: a("That's the wipe"),
  doctor: a("A doctor was trying"),
  brutal: a("the brutal version"),
  brutalEnd: e("the brutal version"),
  cameron: a("Dr Ewen Cameron ran"),
  mansion: a("an old mansion on a hill"),
  respected: a("He was one of the most respected"),
  patients: a("Many of his patients"),
  anxiety: a("things like anxiety"),
  baby: a("depression after having a baby"),
  believed: a("Cameron believed he could wipe"),
  wipeClean: a("wipe a troubled mind clean"),
  wipeCleanEnd: e("wipe a troubled mind clean"),
  write: a("write a healthy one"),
  depattern: a("He called the first part depatterning"),
  sleep: a("Patients were put into drug-induced sleep"),
  shocks: a("given electroconvulsive shocks"),
  someOut: a("Some came out unable"),
  children: a("their own children"),
  childrenEnd: e("their own children"),
  years: a("whole years of their lives"),
  velma: a("One patient, Velma Orlikow"),
  daughter: a("after the birth of her daughter"),
  lsd: a("She was given LSD"),
  ownWords: a("recordings of her own words"),
  ownWordsEnd: e("recordings of her own words"),
  court: a("Years later, she became"),
  usGov: a("took the United States government to court"),
  end: a("Then came part two"),
};
export const PART5_START = P5;
export const PART5_END = T.end;

// ---------- shared drawings
/** Someone lying on their back on a bed: a Toon turned -90° about its feet (head to the left). */
const Lying: React.FC<{ readonly x: number; readonly y: number; readonly children: React.ReactNode }> = ({ x, y, children }) => (
  <g transform={`translate(${x} ${y}) rotate(-90)`}>{children}</g>
);
/** Frosted goggles + cardboard arm tubes in body space (feet 0,0) at Toon scale s, arms at 8°. */
const HebbKit: React.FC<{ readonly s: number; readonly goggles: number; readonly tubes: number }> = ({ s, goggles, tubes }) => (
  <g transform={`scale(${s})`} {...O} strokeWidth={2.2 / s}>
    {tubes > 0.01 &&
      [-1, 1].map((side) => {
        const ang = (8 * Math.PI) / 180;
        const p = (k: number) => ({ x: side * (34 + Math.sin(ang) * 112 * k), y: -252 + Math.cos(ang) * 112 * k });
        const a0 = p(0.42);
        const a1 = p(1.12);
        return (
          <g key={side} opacity={tubes}>
            <path d={`M ${a0.x} ${a0.y} L ${a1.x} ${a1.y}`} stroke={INK} strokeWidth={34 / 1} strokeLinecap="butt" />
            <path d={`M ${a0.x} ${a0.y} L ${a1.x} ${a1.y}`} stroke="#c9a46b" strokeWidth={29} strokeLinecap="butt" />
            <path d={`M ${a0.x + side * 6} ${a0.y + 18} L ${a1.x + side * 6} ${a1.y - 18}`} stroke="#b08c55" strokeWidth={3} />
          </g>
        );
      })}
    {goggles > 0.01 && (
      <g opacity={goggles}>
        <path d={`M -44 ${HEAD_Y - 4} L 44 ${HEAD_Y - 4}`} stroke="#5c6672" strokeWidth={7} />
        {[-1, 1].map((k) => (
          <ellipse key={k} cx={k * 19} cy={HEAD_Y - 4} rx={17} ry={14} fill="#eef3f6" stroke={INK} strokeWidth={2.4} />
        ))}
        <path d={`M -26 ${HEAD_Y - 10} L -14 ${HEAD_Y - 2} M 12 ${HEAD_Y - 10} L 24 ${HEAD_Y - 2}`} stroke={PAL.paper} strokeWidth={3} />
      </g>
    )}
  </g>
);
/** Donald Hebb (cartoon): tweed jacket, glasses, receding grey hair. */
const Hebb: React.FC<React.ComponentProps<typeof Toon>> = (p) => <Toon body="shirt" color="#8a6f52" trousers="#4f4a45" hair="short" hairColor="#a7a7a7" glasses {...p} />;
/** Ewen Cameron (cartoon): white coat over a navy suit, grey hair, glasses. */
const Cameron: React.FC<React.ComponentProps<typeof Toon>> = (p) => <Toon body="shirt" labcoat color={PAL.navy} trousers="#3d405b" hair="short" hairColor="#9a9a9a" glasses {...p} />;
/** A 1950s patient: coat dress, bob hair. */
const Patient: React.FC<React.ComponentProps<typeof Toon>> = (p) => <Toon body="dress" color="#7a6a9e" hair="bob" hairColor="#5a3a22" {...p} />;
const Suitcase: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4}>
    <path d="M -14 0 L -14 -12 L 14 -12 L 14 0" fill="none" strokeWidth={5} />
    <rect x={-48} y={0} width={96} height={66} rx={8} fill="#a0603a" />
    <path d="M -48 22 L 48 22" />
  </g>
);
const Thought: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly tx: number; readonly ty: number }> = ({ x, y, t, p, tx, ty }) =>
  p > 0.01 ? (
    <g opacity={Math.min(1, p)}>
      <circle cx={tx + (x - tx) * 0.25} cy={ty + (y - ty) * 0.25} r={10} fill={PAL.paper} {...O} />
      <circle cx={tx + (x - tx) * 0.55} cy={ty + (y - ty) * 0.55} r={16} fill={PAL.paper} {...O} />
      <g transform={`translate(${x} ${y}) scale(${p})`}>
        <ellipse rx={t.length * 13 + 50} ry={58} fill="#d7dde6" {...O} strokeWidth={3} />
        <Txt x={0} y={12} t={t} size={34} />
      </g>
    </g>
  ) : null;

// ---------- 1: McGill, 1951
const McGillScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill style={{ background: "#dfeaf3" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#a9c08f" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        {/* the stone gate with an arch */}
        <g {...O} strokeWidth={3}>
          <rect x={520} y={330} width={120} height={450} fill="#c8b9a0" />
          <rect x={1280} y={330} width={120} height={450} fill="#c8b9a0" />
          <path d="M 640 470 Q 960 250 1280 470 L 1280 520 Q 960 310 640 520 Z" fill="#c8b9a0" />
          <rect x={700} y={250} width={520} height={70} rx={10} fill={PAL.paper} />
        </g>
        <Txt x={960} y={298} t="McGILL UNIVERSITY" size={44} />
        <Hebb x={1560} y={FEET} expression="happy" facing={-1} leftArm={now >= T.funded ? 60 : 20} rightArm={20} />
        {now >= T.hebb && <NameTag x={1560} y={290} name="Donald Hebb" sub="psychologist, McGill" />}
      </Stage04>
      <Svg>
        <EraBadge text="1951 · McGILL, MONTREAL" />
        <Chip x={960} y={600} t="FUNDED BY CANADA'S" p={popAt(now, T.funded)} size={32} fill={GOLD} />
        <Chip x={960} y={680} t="DEFENCE RESEARCH BOARD" p={popAt(now, T.funded + 0.3)} size={32} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 2: the cubicle
const ES = 1.2; // Ethan's scale on the bed
const CubicleScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const lying = now >= T.lie && now < T.quit;
  const goggles = ramp(now, T.goggles, T.goggles + 0.4);
  const tubes = ramp(now, T.tubes, T.tubes + 0.4);
  const hum = now >= T.fan && now < T.quit ? 1 : 0;
  const day = Math.min(3, 1 + Math.floor(ramp(now, T.quit + 0.2, T.foggy - 0.3, 0, 2.99)));
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <HebbCubicle>
            {/* Hebb watching through the observation window */}
            <defs>
              <clipPath id="hebbWin">
                <rect x={1300} y={170} width={420} height={260} rx={10} />
              </clipPath>
            </defs>
            <g clipPath="url(#hebbWin)">
              <Hebb x={1560} y={590} scale={1.1} expression="neutral" facing={-1} />
            </g>
            <rect x={1300} y={170} width={420} height={260} rx={10} fill="none" {...O} strokeWidth={4} />
            {now < T.lie && <Ethan x={1180} y={FEET} era="student" expression="happy" leftArm={20} rightArm={20} />}
            {lying && (
              <Lying x={1050} y={735}>
                <Ethan x={0} y={0} scale={ES} era="student" expression="neutral" leftArm={8} rightArm={8} />
                <HebbKit s={ES} goggles={goggles} tubes={tubes} />
              </Lying>
            )}
            {now >= T.quit && (
              <g>
                <Ethan x={1000} y={FEET} era="student" sitting expression="worried" leftArm={20} rightArm={20} />
              </g>
            )}
          </HebbCubicle>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1951 · McGILL" />
        {/* the fan hums */}
        {hum > 0 &&
          [0, 1, 2].map((k) => {
            const ph = (now * 1.6 + k / 3) % 1;
            return <path key={k} d={`M ${350 + ph * 120} ${250 - 30} q 18 30 0 60 q 18 30 0 60`} stroke={PAL.blue} strokeWidth={4} fill="none" opacity={1 - ph} />;
          })}
        <g transform={`translate(560 190) rotate(-6) scale(${popAt(now, T.twenty)})`}>
          <path d="M -120 -50 L 90 -50 L 130 0 L 90 50 L -120 50 Z" fill={GOLD} {...O} strokeWidth={3} />
          <circle cx={92} cy={0} r={9} fill={PAL.paper} {...O} />
          <Txt x={-16} y={14} t="$20 / DAY" size={40} />
        </g>
        <HandCaption now={now} text="to do nothing" start={T.nothing} end={T.nothingEnd} hide={T.lie + 0.6} x={960} y={1010} size={58} />
        <HandCaption now={now} text="the easiest job in the world" start={T.easiest} end={T.easiestEnd} hide={T.quit} x={960} y={1010} size={58} />
        {now >= T.quit && <Calendar x={1560} y={620} top="IN ISOLATION" big={`DAY ${day}`} s={0.85} />}
        <Chip x={960} y={1000} t="MOST QUIT WITHIN 2–3 DAYS" p={popAt(now, T.quit + 0.3)} size={40} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 3: fog, then things that weren't there
const MarchingGlasses: React.FC<{ readonly x: number; readonly y: number; readonly now: number }> = ({ x, y, now }) => (
  <g transform={`translate(${x} ${y})`} {...O} strokeWidth={3}>
    <circle cx={-34} cy={0} r={26} fill="#eaf4fb" />
    <circle cx={34} cy={0} r={26} fill="#eaf4fb" />
    <path d="M -8 0 Q 0 -8 8 0" fill="none" />
    <path d={`M -30 26 L ${-36 + 10 * Math.sin(now * 10)} 70 M 30 26 L ${36 - 10 * Math.sin(now * 10)} 70`} strokeWidth={5} />
  </g>
);
const FogScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const fog = ramp(now, t0 + 0.2, t0 + 2.2);
  const visions = ramp(now, T.saw, t1);
  return (
    <AbsoluteFill style={{ background: "#f6dfe6" }}>
      <Svg>
        {/* a blank control panel: every screen empty */}
        <g {...O} strokeWidth={3}>
          <rect x={360} y={420} width={1200} height={300} rx={20} fill="#c7cdd6" />
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x={420 + k * 280} y={460} width={240} height={140} rx={12} fill={k % 2 ? "#e9edf1" : "#dfe4ea"} />
          ))}
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <circle key={k} cx={470 + k * 190} cy={660} r={18} fill="#9aa3ad" />
          ))}
        </g>
        <Brain x={960} y={1040} scale={0.9} mood={now >= T.saw ? "shock" : "worried"} leftArm={30} rightArm={30} />
        {/* fog drifting in */}
        {[0, 1, 2, 3, 4].map((k) => (
          <ellipse key={k} cx={((now * 40 + k * 430) % 2300) - 200} cy={300 + (k % 3) * 120} rx={260} ry={70} fill={PAL.paper} opacity={fog * 0.75} stroke="none" />
        ))}
        {visions > 0.01 && (
          <g>
            <g transform={`translate(${-200 + visions * 900} 300) scale(2)`}>
              <MarchingGlasses x={0} y={0} now={now} />
            </g>
            <g transform={`translate(${1980 - visions * 700} ${420 + 20 * Math.sin(now * 3)}) rotate(${10 * Math.sin(now * 2)})`}>
              <Rabbit x={0} y={0} s={1.8} facing={-1} />
            </g>
          </g>
        )}
        <HandCaption now={now} text="with nothing coming in" start={T.foggy} end={T.foggy + 1.2} hide={T.saw} x={960} y={140} size={58} light={false} />
        <HandCaption now={now} text="things that weren't there" start={T.saw + 0.4} end={T.sawEnd} x={960} y={140} size={58} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 4: the ghost recording
const Ghost: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={3}>
    <path d="M -70 60 L -70 -20 Q -70 -100 0 -100 Q 70 -100 70 -20 L 70 60 L 46 40 L 24 60 L 0 40 L -24 60 L -46 40 Z" fill={PAL.paper} />
    <circle cx={-24} cy={-30} r={9} fill={INK} />
    <circle cx={24} cy={-30} r={9} fill={INK} />
    <ellipse cx={0} cy={6} rx={12} ry={16} fill={INK} />
  </g>
);
const GhostScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const grow = ramp(now, T.swayed, T.hadnt + 1.5);
  return (
    <AbsoluteFill style={{ background: "#e6eef5" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#b8c4cf" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        <ReelToReel x={960} y={600} s={1.1} />
        <rect x={860} y={600} width={200} height={180} fill="#8d949c" {...O} />
        <Ethan x={480} y={FEET} era="student" expression={now >= T.swayed ? "shock" : "neutral"} leftArm={20} rightArm={20} />
        <Person x={1440} y={FEET} n={3} men expression="neutral" facing={-1} leftArm={20} rightArm={20} />
      </Stage04>
      <Svg>
        <EraBadge text="1950s · McGILL" />
        <g opacity={ramp(now, T.ghosts, T.ghosts + 0.5)}>
          <Ghost x={960} y={330 + 14 * Math.sin(now * 2.4)} />
          <Chip x={960} y={150} t="GHOSTS & THE SUPERNATURAL" p={1} size={34} />
        </g>
        <Chip x={480} y={1000} t="ISOLATED" p={popAt(now, T.test + 0.6)} size={36} fill={PAL.sky} />
        <Chip x={1440} y={1000} t="NOT ISOLATED" p={popAt(now, T.test + 1)} size={36} />
        {now >= T.swayed && (
          <g>
            <Gauge x={240} y={420} v={0.1 + 0.75 * grow} label="BELIEVES IT" s={0.8} />
            <Gauge x={1680} y={420} v={0.1 + 0.3 * grow} label="BELIEVES IT" s={0.8} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 5: a starved brain grabs
const GrabScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cards = ["GHOSTS ARE REAL", "OBEY", "BUY THIS", "THEY'RE RIGHT"];
  return (
    <AbsoluteFill style={{ background: "#f6dfe6" }}>
      <Svg>
        {cards.map((c, k) => {
          const y = ((now - t0) * 120 + k * 230) % 1000 - 120;
          const x = [420, 820, 1180, 1520][k];
          return (
            <g key={c} transform={`translate(${x} ${y}) rotate(${(k % 2 ? 8 : -8) + 6 * Math.sin(now * 2 + k)})`}>
              <rect x={-150} y={-42} width={300} height={84} rx={12} fill={PAL.paper} {...O} strokeWidth={3} />
              <Txt x={0} y={12} t={c} size={30} />
            </g>
          );
        })}
        <Brain x={960} y={1040} scale={1.05} mood="happy" leftArm={150 + 15 * Math.sin(now * 6)} rightArm={150 - 15 * Math.sin(now * 6)} />
        <HandCaption now={now} text="grabs at whatever it's given" start={T.starved + 0.4} end={T.starvedEnd} hide={T.wipe} x={960} y={150} size={58} light={false} />
        <HandCaption now={now} text="the wipe, at its gentlest" start={T.wipe} end={T.wipe + 1.4} x={960} y={150} size={58} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 6: Montreal — up the hill from McGill
const MapScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const move = ramp(now, t0 + 0.3, t1 - 0.4);
  const ax = 760, ay = 760, bx = 1060, by = 460;
  const px = ax + (bx - ax) * move, py = ay + (by - ay) * move;
  return (
    <AbsoluteFill style={{ background: "#eef0e2" }}>
      <Svg>
        <path d="M 0 1000 Q 600 920 1100 960 T 1920 900 L 1920 1080 L 0 1080 Z" fill="#9fc7dc" {...O} />
        <Txt x={300} y={1040} t="ST. LAWRENCE RIVER" size={28} color={PAL.navy} />
        <path d="M 800 560 Q 1000 180 1300 260 Q 1560 330 1620 600 Z" fill="#9cc58a" {...O} strokeWidth={3} />
        <Txt x={1360} y={420} t="MOUNT ROYAL" size={32} color="#3f6a35" />
        {/* McGill */}
        <g {...O}>
          <rect x={ax - 70} y={ay} width={140} height={80} fill="#c8b9a0" />
          <path d={`M ${ax - 84} ${ay} L ${ax} ${ay - 50} L ${ax + 84} ${ay} Z`} fill="#8b4f36" />
        </g>
        <Chip x={ax} y={ay + 140} t="McGILL" p={1} size={30} />
        {/* the mansion */}
        <g {...O}>
          <rect x={bx - 80} y={by} width={160} height={90} fill="#b9a58a" />
          <rect x={bx + 30} y={by - 60} width={50} height={70} fill="#b9a58a" />
          <path d={`M ${bx - 92} ${by} L ${bx - 30} ${by - 40} L ${bx + 20} ${by} Z`} fill="#6d5a4a" />
        </g>
        <Chip x={bx - 230} y={by - 30} t="ALLAN MEMORIAL" p={popAt(now, t1 - 0.8)} size={30} />
        <path d={`M ${ax} ${ay} L ${px} ${py}`} stroke={PAL.coral} strokeWidth={6} strokeDasharray="14 12" fill="none" />
        <g transform={`translate(${px} ${py - 30})`} {...O}>
          <path d="M 0 30 Q -34 -10 -26 -30 A 28 28 0 1 1 26 -30 Q 34 -10 0 30 Z" fill={PAL.coral} strokeWidth={3} />
          <circle cx={0} cy={-34} r={10} fill={PAL.paper} />
        </g>
        <HandCaption now={now} text="the brutal version" start={T.brutal} end={T.brutalEnd} x={960} y={140} size={60} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 7: Cameron (real photo first) → Ravenscrag 1870s → the institute today
const MansionScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const swap = T.cameron + 3.2 + 3.4; // the 1870s photo after the intro, then today's building
  return (
    <AbsoluteFill>
      {now < swap ? (
        <ArchivePhoto src="brainwash/archival/ch3-ravenscrag-1870s.jpg" p={prog(now, t0, swap)} from={{ z: 2.3, x: 1180, y: 40 }} to={{ z: 2.45, x: 1320, y: 40 }} caption={now >= T.cameron + 3.2 ? "Ravenscrag, Montreal, 1870s · J. G. Parks · CC0" : undefined} />
      ) : (
        <ArchivePhoto src="brainwash/archival/ch3-allan-memorial.jpg" p={prog(now, swap, t1)} from={{ z: 1.02, x: 0, y: 0 }} to={{ z: 1.14, x: 30, y: -20 }} caption="The Allan Memorial Institute today · Thomas1313 · CC BY-SA 4.0" />
      )}
      <Svg>
        <EraBadge text={now < swap ? "RAVENSCRAG, THE 1870s MANSION" : "ALLAN MEMORIAL INSTITUTE TODAY"} />
        <Chip x={960} y={170} t="ONE OF THE MOST RESPECTED PSYCHIATRISTS" p={popAt(now, T.respected)} size={36} fill={GOLD} />
        <PersonIntro now={now} at={T.cameron} src="brainwash/archival/ch3-cameron-portrait.jpg" name="Dr D. Ewen Cameron" sub="psychiatrist · 1901–1967" credit="D. Ewen Cameron · CMAJ · public domain" />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 8: patients arrive
const PatientsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walk = ramp(now, t0, t0 + 2.2);
  const wx = 360 + walk * 420;
  const hand = toonHandAt(wx, FEET, 1.5, 1, 12, true);
  return (
    <AbsoluteFill style={{ background: "#e3ecf2" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#b9b2a4" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        {/* the stone front door */}
        <g {...O} strokeWidth={3}>
          <rect x={1180} y={180} width={620} height={600} fill="#c9b79a" />
          <path d="M 1380 780 L 1380 470 Q 1490 380 1600 470 L 1600 780 Z" fill="#6d4a32" />
          <rect x={1250} y={230} width={480} height={70} rx={10} fill={PAL.paper} />
        </g>
        <Txt x={1490} y={278} t="ALLAN MEMORIAL INSTITUTE" size={30} />
        <Person x={1000} y={FEET} n={5} men expression="worried" leftArm={20} rightArm={20} facing={1} opacity={ramp(now, T.patients, T.patients + 0.5)} />
        <Patient x={wx} y={FEET} expression="worried" facing={1} rightArm={12} leftArm={18} walkPhase={walk < 1 ? now * 9 : undefined} />
        <Suitcase x={hand.x} y={hand.y + 8} />
      </Stage04>
      <Svg>
        <EraBadge text="1950s · MONTREAL" />
        <Thought x={1010} y={250} tx={1000} ty={380} t="ANXIETY" p={popAt(now, T.anxiety)} />
        <Thought x={520} y={170} tx={wx} ty={370} t="DEPRESSION AFTER A BABY" p={popAt(now, T.baby)} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 9: the plan on a chalkboard
const PlanScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const wipeP = ramp(now, T.wipeClean, T.wipeClean + 1.4);
  return (
    <AbsoluteFill style={{ background: "#e9e2d2" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#a9917a" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        <rect x={620} y={360} width={1180} height={380} rx={12} fill="#2f4a3a" {...O} strokeWidth={6} />
        <Cameron x={380} y={FEET} expression="neutral" leftArm={20} rightArm={now >= T.write ? 70 : 30} />
        <NameTag x={380} y={300} name="Dr Ewen Cameron" />
      </Stage04>
      <Svg>
        <EraBadge text="1950s · ALLAN MEMORIAL" />
        {/* scribbles being wiped clean */}
        <g opacity={1 - wipeP}>
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M ${700 + k * 120} ${460 + k * 70} q 60 -50 120 0 t 120 0 t 120 0`} stroke="#e6e6dc" strokeWidth={6} fill="none" />
          ))}
        </g>
        {now >= T.wipeClean && now < T.wipeClean + 1.6 && (
          <rect x={690 + wipeP * 520} y={450} width={120} height={60} rx={8} fill="#d9c7a1" {...O} transform={`rotate(-8 ${750 + wipeP * 520} 480)`} />
        )}
        <g opacity={ramp(now, T.write, T.write + 0.4)}>
          <Txt x={1210} y={480} t="1. DEPATTERN (wipe)" size={52} color="#f3f0e6" />
        </g>
        <g opacity={ramp(now, T.write + 0.8, T.write + 1.2)}>
          <Txt x={1210} y={600} t="2. REWRITE" size={52} color="#f3f0e6" />
        </g>
        {now >= T.depattern && (
          <g opacity={ramp(now, T.depattern, T.depattern + 0.4)}>
            <LabCard x={1210} y={70} n={3} badge="1950s–1964 · EWEN CAMERON" title="DEPATTERNING & PSYCHIC DRIVING" accent={PAL.coral} w={1100} />
          </g>
        )}
        <HandCaption now={now} text="wipe a troubled mind clean" start={T.wipeClean} end={T.wipeCleanEnd} x={1210} y={1010} size={56} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 10: the ECT machine → weeks of drug sleep and shocks
const SleepScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const photoEnd = T.sleep + 4.2;
  const days = ["DAY 1", "DAY 5", "DAY 12", "DAY 21", "DAY 30"];
  const di = Math.min(days.length - 1, Math.floor(ramp(now, photoEnd, t1 - 0.3, 0, days.length - 0.01)));
  const flash = now >= T.shocks ? Math.max(0, Math.sin(now * 5)) : 0;
  if (now < photoEnd)
    return (
      <AbsoluteFill>
        <ArchivePhoto src="brainwash/archival/ch3-ect-machine.jpg" p={prog(now, t0, photoEnd)} from={{ z: 1.02, x: 0, y: 0 }} to={{ z: 1.16, x: 0, y: -30 }} caption="A 1950s ECT machine (Siemens Konvulsator III) · Nasko · CC0" />
        <Svg>
          <EraBadge text="ELECTROCONVULSIVE THERAPY" />
        </Svg>
      </AbsoluteFill>
    );
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[photoEnd, 1, 960, 540]]}>
          <Ward spin={false}>
            <Lying x={1170} y={735}>
              <Patient x={0} y={0} scale={1.2} expression="asleep" leftArm={8} rightArm={8} />
            </Lying>
          </Ward>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="DRUG-INDUCED SLEEP" />
        <Calendar x={1660} y={330} top="ASLEEP" big={days[di]} s={0.9} />
        {/* the shocks: a soft lightning icon, repeating */}
        <g transform="translate(960 300)" opacity={0.35 + 0.65 * flash}>
          <circle r={70} fill={GOLD} {...O} strokeWidth={3} />
          <path d="M 10 -46 L -22 6 L 2 6 L -10 46 L 26 -8 L 2 -8 Z" fill={PAL.paper} {...O} strokeWidth={3} />
        </g>
        <Chip x={960} y={1000} t="FAR MORE SHOCKS THAN USUAL" p={popAt(now, T.shocks + 1.2)} size={38} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 11: a family photo whose faces fade
const FamilyScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const fade = ramp(now, T.children, T.years + 1.2);
  const fam = [
    { x: 720, n: 0, s: 1.05, kind: "dad" },
    { x: 900, n: 0, s: 1.0, kind: "mum" },
    { x: 1040, n: 1, s: 0.7, kind: "kid" },
    { x: 1170, n: 2, s: 0.62, kind: "kid" },
  ];
  return (
    <AbsoluteFill style={{ background: "#efe6d8" }}>
      <Svg>
        <rect x={520} y={190} width={880} height={700} rx={16} fill="#a0603a" {...O} strokeWidth={4} />
        <rect x={570} y={240} width={780} height={600} rx={8} fill="#f7f1e3" {...O} />
        <defs>
          <clipPath id="famPhoto">
            <rect x={570} y={240} width={780} height={600} rx={8} />
          </clipPath>
        </defs>
        <g clipPath="url(#famPhoto)">
          <rect x={570} y={700} width={780} height={140} fill="#cfe0c3" stroke="none" />
          {fam.map((f, k) =>
            f.kind === "mum" ? (
              <Patient key={k} x={f.x} y={820} scale={f.s} expression="happy" leftArm={20} rightArm={20} />
            ) : (
              <Person key={k} x={f.x} y={820} scale={f.s} n={f.kind === "dad" ? 2 : k + 4} men={f.kind === "dad"} expression="happy" leftArm={20} rightArm={20} />
            ),
          )}
          {/* the faces fade to blank outlines */}
          {fam.map((f, k) => (
            <circle key={k} cx={f.x} cy={820 + f.s * HEAD_Y} r={f.s * 46} fill="#f7f1e3" opacity={fade} stroke={INK} strokeWidth={2.2} strokeDasharray="6 6" />
          ))}
        </g>
        <HandCaption now={now} text="their own children" start={T.children} end={T.childrenEnd} x={960} y={990} size={58} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 12: Velma Orlikow — her own words on a loop → the court case
const Headset: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly sitting?: boolean }> = ({ x, y, s, sitting }) => {
  const hy = y + s * ((sitting ? 70 : 0) + HEAD_Y);
  return (
    <g {...O} strokeWidth={3}>
      <path d={`M ${x - s * 50} ${hy} Q ${x - s * 52} ${hy - s * 66} ${x} ${hy - s * 68} Q ${x + s * 52} ${hy - s * 66} ${x + s * 50} ${hy}`} fill="none" stroke="#3d405b" strokeWidth={9} />
      {[-1, 1].map((k) => (
        <rect key={k} x={x + k * s * 50 - 14} y={hy - 20} width={28} height={40} rx={10} fill="#3d405b" />
      ))}
    </g>
  );
};
const VelmaScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const ward = now >= T.lsd;
  const courtP = ramp(now, T.court, T.court + 0.6);
  const vx = ward ? 760 : 620;
  const hand = toonHandAt(vx, FEET, 1.5, 1, 12, true);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          {ward ? (
            <Ward>
              <Patient x={vx} y={FEET} sitting expression="sad" leftArm={20} rightArm={20} />
              <Headset x={vx} y={FEET} s={1.5} sitting />
              <path d={`M ${vx + 75} ${FEET + 1.5 * (70 + HEAD_Y)} Q 1100 520 1420 640`} stroke="#3d405b" strokeWidth={4} fill="none" />
            </Ward>
          ) : (
            <g>
              <rect x={0} y={0} width={1920} height={780} fill="#e3ecf2" />
              <rect x={0} y={780} width={1920} height={300} fill="#b9b2a4" />
              <path d="M 0 780 L 1920 780" {...O} />
              <g {...O} strokeWidth={3}>
                <rect x={1180} y={180} width={620} height={600} fill="#c9b79a" />
                <path d="M 1380 780 L 1380 470 Q 1490 380 1600 470 L 1600 780 Z" fill="#6d4a32" />
              </g>
              <Patient x={vx} y={FEET} expression="sad" leftArm={18} rightArm={12} />
              <Suitcase x={hand.x} y={hand.y + 8} />
            </g>
          )}
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text={ward ? "1956 · ALLAN MEMORIAL" : "1956 · MONTREAL"} />
        {!ward && now >= T.velma && <NameTag x={vx} y={270} name="Velma Orlikow" sub="patient" />}
        {!ward && <Thought x={vx + 560} y={170} tx={vx + 60} ty={360} t="DEPRESSION AFTER HER DAUGHTER" p={popAt(now, T.daughter)} />}
        {/* her own words, looping out of the tape */}
        {ward &&
          now >= T.ownWords &&
          [0, 1].map((k) => {
            const ph = ((now - T.ownWords) * 0.5 + k / 2) % 1;
            return (
              <g key={k} transform={`translate(${1420 - ph * 560} ${520 - Math.sin(ph * Math.PI) * 220})`} opacity={Math.sin(ph * Math.PI)}>
                <rect x={-120} y={-34} width={240} height={68} rx={30} fill={PAL.paper} {...O} />
                <Txt x={0} y={10} t="“…I feel…”" size={30} />
              </g>
            );
          })}
        <HandCaption now={now} text="recordings of her own words" start={T.ownWords} end={T.ownWordsEnd} hide={T.court} x={960} y={1010} size={56} />
        {courtP > 0.01 && (
          <g opacity={courtP}>
            <rect x={0} y={0} width={1920} height={1080} fill="#eef0f4" />
            <g {...O} strokeWidth={4} transform="translate(960 560)">
              <path d="M -360 -150 L 0 -330 L 360 -150 Z" fill={PAL.paper} />
              {[-270, -135, 0, 135, 270].map((x) => (
                <rect key={x} x={x - 26} y={-140} width={52} height={330} fill={PAL.paper} />
              ))}
              <rect x={-400} y={190} width={800} height={50} fill={PAL.paper} />
            </g>
            <Chip x={960} y={900} t="ORLIKOW v. UNITED STATES" p={popAt(now, T.usGov)} size={46} fill={GOLD} />
            <EraBadge text="1980 · A LAWSUIT IN WASHINGTON, D.C." />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

export const P5_SCENES = [
  { from: T.start, to: T.paid, C: McGillScene },
  { from: T.paid, to: T.foggy, C: CubicleScene },
  { from: T.foggy, to: T.test, C: FogScene },
  { from: T.test, to: T.starved, C: GhostScene },
  { from: T.starved, to: T.doctor, C: GrabScene },
  { from: T.doctor, to: T.cameron, C: MapScene },
  { from: T.cameron, to: T.patients, C: MansionScene },
  { from: T.patients, to: T.believed, C: PatientsScene },
  { from: T.believed, to: T.sleep, C: PlanScene },
  { from: T.sleep, to: T.someOut, C: SleepScene },
  { from: T.someOut, to: T.velma, C: FamilyScene },
  { from: T.velma, to: T.end, C: VelmaScene },
];

export const P5_SFX: readonly SfxCue[] = [
  { at: T.start, name: "whoosh-soft" },
  { at: T.hebb, name: "pop" },
  { at: T.funded, name: "pop-small" },
  { at: T.paid, name: "whoosh-soft" },
  { at: T.twenty, name: "ding" },
  { at: T.lie, name: "swipe" },
  { at: T.goggles, name: "click" },
  { at: T.tubes, name: "scrub" },
  { at: T.fan, name: "aura-hum", gain: 0.35, len: 2.4 },
  { at: T.quit, name: "clock-tick" },
  { at: T.quit + 0.3, name: "pop" },
  { at: T.foggy, name: "whoosh-soft" },
  { at: T.saw, name: "sparkle-twinkle" },
  { at: T.test, name: "whoosh" },
  { at: T.test + 0.6, name: "pop-small" },
  { at: T.ghosts, name: "heavenly-shimmer" },
  { at: T.swayed, name: "neuron-zap", len: 0.8 },
  { at: T.starved, name: "whoosh-soft" },
  { at: T.wipe, name: "swipe" },
  { at: T.doctor, name: "whoosh" },
  { at: T.cameron, name: "camera-shutter" },
  { at: T.cameron + 6.6, name: "camera-shutter" },
  { at: T.respected, name: "ding" },
  { at: T.patients, name: "footsteps" },
  { at: T.anxiety, name: "pop-small" },
  { at: T.baby, name: "pop-small" },
  { at: T.believed, name: "whoosh-soft" },
  { at: T.wipeClean, name: "scrub" },
  { at: T.write, name: "marker" },
  { at: T.depattern, name: "pop" },
  { at: T.sleep, name: "camera-shutter" },
  { at: T.sleep + 4.2, name: "whoosh-soft" },
  { at: T.shocks, name: "neuron-zap", gain: 0.6, len: 0.8 },
  { at: T.someOut, name: "swipe" },
  // Velma Orlikow: quiet — only the scene change and the court card
  { at: T.court, name: "whoosh-soft" },
  { at: T.usGov, name: "ding" },
];
