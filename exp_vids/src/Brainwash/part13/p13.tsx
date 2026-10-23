// Part 13 (34:37 "Step one." → the end, 37:01.5):
//  1 step one: name the door (buy, agree, hate, stay → which door?) → the thinking part back in the room
//  2 step two: look at the whole staircase (all of it on day one?) — and no big decisions exhausted, scared or starving
//  3 step three: keep one ally outside the room (Asch's partner, Milgram's rebels, the believers at home) — and be one
//  4 one last time: the four doors and their four rules      5 the roll call (real photos + 2D tiles)
//  6 none of them were weak or stupid — now you know where yours are
//  7 end card: the "When You Die" video tile, the channel logo, SUBSCRIBE
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, PAL, Person } from "../lib/cast";
import { DoorRoom, FEET, Stage04 } from "../lib/places";
import vo from "../lib/voiceover.json";
import { GOLD, HandCaption, SvgImg, Txt } from "../lib/ui";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const RED = "#e0412f";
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
const StepBanner: React.FC<{ readonly n: number; readonly t: string; readonly p: number }> = ({ n, t, p }) =>
  p > 0.01 ? (
    <g transform={`translate(960 90) scale(${p})`}>
      <rect x={-t.length * 15 - 120} y={-50} width={t.length * 30 + 240} height={100} rx={24} fill={GOLD} {...O} strokeWidth={3} />
      <circle cx={-t.length * 15 - 60} cy={0} r={34} fill={INK} stroke="none" />
      <Txt x={-t.length * 15 - 60} y={14} t={`${n}`} size={40} color={GOLD} />
      <Txt x={30} y={16} t={t} size={44} />
    </g>
  ) : null;

const P13 = at("Step one.", at("Here's how to use it", 2000));
const a = (phrase: string) => at(phrase, P13);
const e = (phrase: string) => endOf(phrase, P13);
const T = {
  start: P13,
  name: a("Name the door"),
  pull: a("When you feel a sudden pull"),
  buy: a("to buy"),
  agree: a("to agree"),
  hate: a("to hate"),
  stay: a("to stay"),
  which: a("ask which door is being pushed"),
  whichEnd: e("ask which door is being pushed"),
  wireQ: a("Is this a wire"),
  wornQ: a("Am I being worn down"),
  belongQ: a("Is this about belonging"),
  stepQ: a("Or is this one more small step"),
  naming: a("Just naming it puts"),
  namingEnd: e("back in the room"),
  step2: a("Step two."),
  whole: a("Look at the whole staircase"),
  dayOne: a("if they'd asked for all of it on day one"),
  ifNo: a("If the answer is no"),
  dont: a("And don't make big decisions"),
  wipe: a("That's the Wipe, and it's exactly when"),
  step3: a("Step three."),
  keep: a("Keep one ally outside the room"),
  aschP: a("One partner in Asch's room"),
  milgramR: a("Two rebels in Milgram's"),
  home: a("The believers who spent the night at home"),
  again: a("Again and again, one outside voice"),
  againEnd: e("was what broke the spell"),
  someone: a("So keep someone who isn't in the group"),
  be: a("And be that person for someone else"),
  last: a("So, one last time"),
  wire: a("The Wire: a feeling paired"),
  notice: a("Notice what you've been trained to feel"),
  wipe2: a("The Wipe: a tired, scared"),
  rest: a("Rest before you decide"),
  tribe: a("The Tribe: the pull to belong"),
  ally: 0,
  small: a("The Small Yes: every step"),
  look: 0,
  pavlov: a("Pavlov's dogs"),
  albert: a("Little Albert"),
  yalu: a("The prisoners on the Yalu"),
  cameron: a("Cameron's patients"),
  swarthmore: a("The students at Swarthmore"),
  yale: a("The teachers at Yale"),
  stanford: a("The guards at Stanford"),
  chicago: a("The believers in Chicago"),
  weak: a("None of them were weak or stupid"),
  weakEnd: e("None of them were weak or stupid"),
  ordinary: a("They were ordinary people"),
  found: a("somebody had found the backdoors"),
  yours: a("Now you know where yours are"),
  yoursEnd: e("Now you know where yours are"),
  next: a("If you want to see what your brain does"),
  subscribe: a("subscribe to Bazinga Reality"),
  real: a("Real science, ridiculous drawings"),
  end: (vo as { duration: number }).duration,
};
T.ally = at("Keep one ally outside", T.tribe);
T.look = at("Look at the whole staircase", T.small);
export const PART13_START = P13;
export const PART13_END = T.end;

// ---------- 1: step one — name the door
const Step1Scene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const lit = [T.wireQ, T.wornQ, T.belongQ, T.stepQ].map((q, k, arr) => (now >= q && now < (arr[k + 1] ?? T.naming) ? 1 : now >= T.naming ? 0.6 : 0.15));
  const pulls = [
    { t: "BUY", at: T.buy },
    { t: "AGREE", at: T.agree },
    { t: "HATE", at: T.hate },
    { t: "STAY", at: T.stay },
  ];
  const brainIn = ramp(now, T.naming, T.naming + 0.8);
  return (
    <AbsoluteFill>
      <Stage04>
        <DoorRoom lit={lit}>
          <Brain x={1770 - (1 - brainIn) * 300} y={985} scale={0.8} mood={now >= T.naming ? "happy" : "worried"} opacity={brainIn} />
        </DoorRoom>
      </Stage04>
      <Svg>
        <StepBanner n={1} t="NAME THE DOOR" p={popAt(now, T.name)} />
        {now < T.wireQ && pulls.map((pl, k) => <Chip key={pl.t} x={480 + k * 320} y={250} t={`TO ${pl.t}?`} p={popAt(now, pl.at)} size={36} fill={PAL.coral} />)}
        <HandCaption now={now} text="which door is being pushed?" start={T.which} end={T.whichEnd} hide={T.wireQ} x={960} y={1010} size={58} light={false} />
        <HandCaption now={now} text="the thinking part, back in the room" start={T.naming + 0.4} end={T.namingEnd} x={960} y={1010} size={58} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 2: step two — the whole staircase
const NoIcon: React.FC<{ readonly x: number; readonly y: number; readonly label: string; readonly kind: number; readonly p: number }> = ({ x, y, label, kind, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${p})`} {...O} strokeWidth={3}>
      <circle r={110} fill={PAL.paper} strokeWidth={4} />
      {kind === 0 && (
        <g>
          <rect x={-60} y={-30} width={110} height={60} rx={8} fill="none" />
          <rect x={50} y={-12} width={12} height={24} fill={INK} />
          <rect x={-52} y={-22} width={22} height={44} fill={PAL.coral} stroke="none" />
        </g>
      )}
      {kind === 1 && (
        <g>
          <circle r={50} fill={GOLD} />
          <circle cx={-18} cy={-10} r={7} fill={INK} />
          <circle cx={18} cy={-10} r={7} fill={INK} />
          <ellipse cx={0} cy={22} rx={12} ry={16} fill={INK} />
        </g>
      )}
      {kind === 2 && (
        <g>
          <ellipse rx={70} ry={30} fill={PAL.paper} />
          <ellipse rx={44} ry={16} fill="#e9e2d2" />
          <path d="M 90 -40 L 90 40 M 104 -40 L 104 -10 M 76 -40 L 76 -10" strokeWidth={4} />
        </g>
      )}
      <path d="M -78 -78 L 78 78" stroke={PAL.coral} strokeWidth={12} />
      <Txt x={0} y={160} t={label} size={34} />
    </g>
  ) : null;
const Step2Scene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const merge = ramp(now, T.dayOne + 0.6, T.dayOne + 2);
  const icons = now >= T.dont;
  return (
    <AbsoluteFill style={{ background: "#f3e6cf" }}>
      <Svg>
        <StepBanner n={2} t="LOOK AT THE WHOLE STAIRCASE" p={popAt(now, T.step2)} />
        {!icons && (
          <g>
            {Array.from({ length: 8 }, (_, k) => {
              const h = 60 + k * 60;
              const hh = h + (480 - h) * merge;
              const x = 320 + k * 160;
              return <rect key={k} x={x} y={960 - hh} width={160} height={hh} fill={merge > 0.5 ? "#e0b8a8" : "#d8cfc0"} {...O} strokeWidth={3} />;
            })}
            <Chip x={960} y={330} t="ALL OF IT ON DAY ONE?" p={popAt(now, T.dayOne + 0.6)} size={44} />
            <Chip x={960} y={430} t="NO → YOU'RE ON THE STAIRCASE" p={popAt(now, T.ifNo)} size={38} fill={PAL.coral} />
          </g>
        )}
        {icons && (
          <g>
            <NoIcon x={480} y={500} kind={0} label="EXHAUSTED" p={popAt(now, T.dont + 1.2)} />
            <NoIcon x={960} y={500} kind={1} label="SCARED" p={popAt(now, T.dont + 1.8)} />
            <NoIcon x={1440} y={500} kind={2} label="STARVING" p={popAt(now, T.dont + 2.4)} />
            <Chip x={960} y={260} t="NO BIG DECISIONS WHEN YOU'RE…" p={popAt(now, T.dont + 0.4)} size={38} />
            <Chip x={960} y={900} t="THAT'S THE WIPE" p={popAt(now, T.wipe)} size={44} fill={PAL.sky} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 3: step three — one ally outside the room
const Step3Scene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const be = now >= T.be;
  return (
    <AbsoluteFill style={{ background: "#dfeaf3" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#a9c08f" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        {/* the room, cut away */}
        <rect x={160} y={260} width={1000} height={520} fill="#f2d6c2" {...O} strokeWidth={4} />
        <rect x={1100} y={420} width={60} height={360} fill="#c9b79a" {...O} />
        {[340, 520, 700].map((x, k) => (
          <Person key={x} x={x} y={FEET - 125} scale={0.9} n={k + 2} expression="neutral" />
        ))}
        <Ethan x={be ? 1500 : 900} y={be ? FEET : FEET - 125} scale={be ? 1.2 : 0.9} era="today" expression="happy" facing={be ? -1 : 1} rightArm={be ? 20 : 60} leftArm={be ? 120 : 20} />
        {!be && <Person x={1500} y={FEET} n={6} expression="happy" facing={-1} leftArm={120} />}
        {be && <Person x={900} y={FEET - 125} scale={0.9} n={7} expression="happy" rightArm={60} />}
      </Stage04>
      <Svg>
        <StepBanner n={3} t="KEEP ONE ALLY OUTSIDE THE ROOM" p={popAt(now, T.step3)} />
        {!be && <Chip x={1500} y={300} t="THE ALLY" p={popAt(now, T.keep + 1)} size={36} fill={GOLD} />}
        {[
          { t: "ASCH: ONE PARTNER", at: T.aschP, y: 900 },
          { t: "MILGRAM: TWO REBELS", at: T.milgramR, y: 970 },
          { t: "THE BELIEVERS AT HOME", at: T.home, y: 1040 },
        ].map((c, k) => (
          <Chip key={c.t} x={[420, 960, 1500][k]} y={990} t={c.t} p={popAt(now, c.at)} size={28} hide={1 - ramp(now, T.again, T.again + 0.3)} />
        ))}
        <HandCaption now={now} text="one outside voice broke the spell" start={T.again + 0.6} end={T.againEnd} hide={T.be} x={960} y={1000} size={56} />
        {be && <Chip x={1500} y={300} t="BE THAT PERSON" p={popAt(now, T.be)} size={36} fill={GOLD} />}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 4: one last time — the four doors and their rules
const RULES = [
  { door: "THE WIRE", rule: "NOTICE WHAT YOU'VE BEEN TRAINED TO FEEL", at: () => T.wire, ruleAt: () => T.notice },
  { door: "THE WIPE", rule: "REST BEFORE YOU DECIDE", at: () => T.wipe2, ruleAt: () => T.rest },
  { door: "THE TRIBE", rule: "KEEP ONE ALLY OUTSIDE", at: () => T.tribe, ruleAt: () => T.ally },
  { door: "THE SMALL YES", rule: "LOOK AT THE WHOLE STAIRCASE", at: () => T.small, ruleAt: () => T.look },
];
const SummaryScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cur = RULES.reduce((acc, r, k) => (now >= r.at() ? k : acc), -1);
  const lit = RULES.map((_, k) => (k === cur ? 1 : k < cur ? 0.5 : 0.15));
  return (
    <AbsoluteFill>
      <Stage04>
        <DoorRoom lit={lit} />
      </Stage04>
      <Svg>
        {cur < 0 && <HandCaption now={now} text="one last time" start={t0 + 0.2} end={t0 + 1.2} x={960} y={110} size={62} light={false} />}
        {cur >= 0 && (
          <g transform={`translate(960 160) scale(${popAt(now, RULES[cur].ruleAt())})`}>
            <rect x={-560} y={-60} width={1120} height={120} rx={22} fill={PAL.paper} {...O} strokeWidth={4} />
            <Txt x={0} y={14} t={RULES[cur].rule} size={RULES[cur].rule.length > 30 ? 38 : 46} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 5: the roll call
const TILES = [
  { label: "PAVLOV'S DOGS", at: () => T.pavlov, src: "brainwash/archival/ch1-pavlov-five-dogs.jpg" },
  { label: "LITTLE ALBERT", at: () => T.albert, src: "brainwash/archival/ch1-little-albert.jpg" },
  { label: "THE PRISONERS ON THE YALU", at: () => T.yalu, src: "brainwash/archival/ch2-pow-camp5.jpg" },
  { label: "CAMERON'S PATIENTS", at: () => T.cameron, src: "brainwash/archival/ch3-allan-memorial.jpg" },
  { label: "THE STUDENTS AT SWARTHMORE", at: () => T.swarthmore, src: "" },
  { label: "THE TEACHERS AT YALE", at: () => T.yale, src: "brainwash/archival/ch5-yale-old-campus.jpg" },
  { label: "THE GUARDS AT STANFORD", at: () => T.stanford, src: "brainwash/archival/ch6-spe-guards-yard.jpg" },
  { label: "THE BELIEVERS IN CHICAGO", at: () => T.chicago, src: "" },
];
const RollScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill style={{ background: "#2d2f45" }}>
      <Svg>
        {TILES.map((tl, k) => {
          const c = k % 4;
          const r = Math.floor(k / 4);
          const x = 130 + c * 430;
          const y = 120 + r * 420;
          const p = popAt(now, tl.at());
          return p > 0.01 ? (
            <g key={tl.label} transform={`translate(${x + 200} ${y + 140}) scale(${p}) translate(${-x - 200} ${-y - 140})`}>
              <rect x={x - 8} y={y - 8} width={416} height={296} rx={14} fill={PAL.paper} stroke="none" />
              {tl.src ? (
                <SvgImg src={tl.src} x={x} y={y} w={400} h={280} fit="slice" />
              ) : k === 4 ? (
                <g>
                  <rect x={x} y={y} width={400} height={280} fill="#f3e6cf" stroke="none" />
                  <rect x={x + 40} y={y + 40} width={150} height={100} fill="#3f6b5a" {...O} />
                  <rect x={x + 240} y={y + 50} width={120} height={80} fill={PAL.paper} {...O} />
                  <path d={`M ${x + 270} ${y + 120} L ${x + 270} ${y + 70} M ${x + 300} ${y + 120} L ${x + 300} ${y + 90} M ${x + 330} ${y + 120} L ${x + 330} ${y + 80}`} {...O} strokeWidth={4} />
                  {[0, 1, 2, 3, 4].map((j) => (
                    <circle key={j} cx={x + 60 + j * 70} cy={y + 210} r={26} fill={["#e8c39e", "#c99a72", "#f2d6c2", "#a0715a", "#e8c39e"][j]} {...O} />
                  ))}
                </g>
              ) : (
                <g>
                  <rect x={x} y={y} width={400} height={280} fill="#f2d6c2" stroke="none" />
                  <rect x={x + 240} y={y + 30} width={130} height={110} fill="#2d2f45" {...O} />
                  <ellipse cx={x + 305} cy={y + 85} rx={40} ry={10} fill="#c9ccd3" {...O} />
                  <rect x={x + 30} y={y + 170} width={300} height={70} rx={20} fill={PAL.teal} {...O} />
                  {[0, 1, 2].map((j) => (
                    <circle key={j} cx={x + 90 + j * 90} cy={y + 150} r={26} fill={["#e8c39e", "#c99a72", "#f2d6c2"][j]} {...O} />
                  ))}
                </g>
              )}
              <Txt x={x + 200} y={y + 330} t={tl.label} size={tl.label.length > 20 ? 22 : 26} color={PAL.paper} />
            </g>
          ) : null;
        })}
        <Txt x={1880} y={1062} t="Photos: Wellcome Collection CC BY 4.0 · J. B. Watson PD · AWM PD · Thomas1313 CC BY-SA 4.0 · GK tramrunner229 CC BY-SA 3.0 · P. G. Zimbardo CC BY-SA 4.0" size={16} color="#c9ccd3" anchor="end" />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 6: ordinary people — now you know where yours are
const OrdinaryScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Stage04>
        <DoorRoom lit={[0.8, 0.8, 0.8, 0.8]}>
          <Ethan x={1780} y={FEET + 70} era="today" expression={now >= T.yours ? "happy" : "neutral"} facing={-1} leftArm={now >= T.yours ? 60 : 20} />
        </DoorRoom>
      </Stage04>
      <Svg>
        <HandCaption now={now} text="none of them were weak or stupid" start={T.weak} end={T.weakEnd} hide={T.ordinary} x={900} y={120} size={58} light={false} />
        <HandCaption now={now} text="ordinary people, ordinary brains" start={T.ordinary} end={T.ordinary + 2} hide={T.yours} x={900} y={120} size={58} light={false} />
        <HandCaption now={now} text="now you know where yours are" start={T.yours} end={T.yoursEnd} x={900} y={120} size={62} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 7: end card
const EndScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const tile = popAt(now, t0 + 0.3);
  const logo = popAt(now, t0 + 0.8);
  const sub = popAt(now, T.subscribe);
  return (
    <AbsoluteFill style={{ background: PAL.skyLight }}>
      <Svg>
        <circle cx={1480} cy={300} r={420} fill={PAL.sky} opacity={0.5} stroke="none" />
        <g transform={`translate(560 470) scale(${tile})`}>
          <rect x={-380} y={-230} width={760} height={460} rx={30} fill={PAL.paper} {...O} strokeWidth={3} />
          <rect x={-350} y={-200} width={700} height={320} rx={18} fill="#2d2f45" {...O} />
          <Brain x={-120} y={100} scale={0.75} mood="scared" />
          <circle cx={170} cy={-40} r={62} fill={PAL.coral} {...O} />
          <path d="M 148 -74 L 148 -6 L 206 -40 Z" fill={PAL.paper} />
          <text x={0} y={180} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={PAL.navy} stroke="none">
            WHAT HAPPENS IN YOUR BRAIN WHEN YOU DIE
          </text>
        </g>
        <Chip x={560} y={160} t="WATCH NEXT ➜" p={popAt(now, T.next + 0.6)} size={40} fill={PAL.paper} />
        {logo > 0.01 && (
          <g transform={`translate(1430 330) scale(${logo})`}>
            <foreignObject x={-120} y={-120} width={240} height={240}>
              <Img src={staticFile("branding/br-logo-transparent.png")} style={{ width: 240, height: 240 }} />
            </foreignObject>
            <text x={0} y={190} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill={PAL.navy} stroke="none">
              BAZINGA REALITY
            </text>
          </g>
        )}
        {sub > 0.01 && (
          <g transform={`translate(1430 720) scale(${sub * (1 + 0.04 * Math.sin(now * 6))})`}>
            <rect x={-200} y={-50} width={400} height={100} rx={50} fill={RED} {...O} strokeWidth={3} />
            <text x={0} y={16} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill={PAL.paper} stroke="none">
              SUBSCRIBE
            </text>
          </g>
        )}
        <HandCaption now={now} text="real science · ridiculous drawings" start={T.real} end={T.real + 1.6} x={1430} y={880} size={40} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

export const P13_SCENES = [
  { from: T.start, to: T.step2, C: Step1Scene },
  { from: T.step2, to: T.step3, C: Step2Scene },
  { from: T.step3, to: T.last, C: Step3Scene },
  { from: T.last, to: T.pavlov, C: SummaryScene },
  { from: T.pavlov, to: T.weak, C: RollScene },
  { from: T.weak, to: T.next, C: OrdinaryScene },
  { from: T.next, to: T.end, C: EndScene },
];

export const P13_SFX: readonly SfxCue[] = [
  { at: T.start, name: "whoosh-soft" },
  { at: T.name, name: "pop" },
  { at: T.buy, name: "pop-small" },
  { at: T.agree, name: "pop-small" },
  { at: T.hate, name: "pop-small" },
  { at: T.stay, name: "pop-small" },
  { at: T.wireQ, name: "click" },
  { at: T.wornQ, name: "click" },
  { at: T.belongQ, name: "click" },
  { at: T.stepQ, name: "click" },
  { at: T.naming, name: "ding" },
  { at: T.step2, name: "whoosh" },
  { at: T.dayOne + 0.6, name: "swipe" },
  { at: T.ifNo, name: "pop" },
  { at: T.dont + 1.2, name: "pop-small" },
  { at: T.dont + 1.8, name: "pop-small" },
  { at: T.dont + 2.4, name: "pop-small" },
  { at: T.step3, name: "whoosh" },
  { at: T.keep + 1, name: "ding" },
  { at: T.aschP, name: "pop-small" },
  { at: T.milgramR, name: "pop-small" },
  { at: T.home, name: "pop-small" },
  { at: T.be, name: "sparkle-twinkle" },
  { at: T.last, name: "whoosh-soft" },
  { at: T.notice, name: "ding" },
  { at: T.rest, name: "ding" },
  { at: T.ally, name: "ding" },
  { at: T.look, name: "ding" },
  { at: T.pavlov, name: "camera-shutter" },
  { at: T.yalu, name: "camera-shutter" },
  { at: T.yale, name: "camera-shutter" },
  { at: T.stanford, name: "camera-shutter" },
  { at: T.weak, name: "whoosh-soft" },
  { at: T.yours, name: "sparkle-twinkle" },
  { at: T.next, name: "whoosh" },
  { at: T.subscribe, name: "pop" },
];
