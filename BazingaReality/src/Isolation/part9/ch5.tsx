// Story 09 · Ch 5 "Your defences": "Let's take stock." → the end of Skit 5 (≈ 1295.6 → 1574.8 s; Part 9 =
// 1303.72–1468.95, Part 10 = 1468.95–1633.61). Script: script-beats.md Ch 5 + Skit 5.
//  A  STOCK-TAKE: four doors shut on their words (CLOCK · REALITY · EDGES · MAP)
//  B  MIT 2020 (Tomova + Saxe): 40 people, 10 hours alone (no phone · laptop · messages · social media; puzzles,
//     Sudoku, colouring, Tetris) / another day 10 hours without food → the scanner; the craving area fires at food after
//     fasting and at people after isolation → SOCIAL HUNGER; 36 OF 40 FELT LONELIER
//  C  2003 · Eisenberger (UCLA): 13 students, a game of catch; left out → a region also involved in physical pain
//  D  the campfire: one figure drifts away into the dark, wolf eyes, back to the fire; Cacioppo: a signal like hunger,
//     thirst, pain
//  E  the twist: hunger refills after a meal, loneliness stays low for months
//  F  2007 · Cole, Cacioppo: 14 people, 209 genes; inflammation ↑, virus defence ↓; one idea (wounds vs bugs)
//  G  Holt-Lunstad 2010 (148 studies, 308,849 people, ≈ 50 % better odds; ≈ smoking + drinking); Surgeon General 2023
//     (≈ half of US adults, before the pandemic); Holt-Lunstad 2015 (70 studies, ≈ 3.5 million, ≈ +26 %)
//  H  two plates: they work more like food → a steel door in the dark
//  I  SKIT 5 (desk): Ethan at a laptop, the Brain banging a tray
// Facts: review.md (Tomova 2020; Eisenberger 2003; Cole 2007; Holt-Lunstad 2010/2015; Surgeon General 2023).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import vo from "../lib/voiceover.json";
import { CH4_END } from "../part7/ch4";
import { MiniDoor, Squirrel } from "../part4/ch2b";
import { Chip, NameTagPop, Speech, Svg } from "../lib/bits";
import { Brain, BrainGear, Ethan, PAL, Person } from "../lib/cast";
import { HostLive } from "../lib/host";
import { FEET, O, Phone, SCAN, ScannerRoom, SkitSet } from "../lib/places";
import { EraBadge, HandCaption, LabCard, Txt } from "../lib/ui";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const win = (now: number, a: number, b: number) => smooth(ramp(now, a, a + 0.35)) * (1 - smooth(ramp(now, b - 0.35, b)));

const A0 = CH4_END;
type SkitLine = { readonly speaker: string; readonly text: string; readonly start: number; readonly end: number };
const VO = vo as unknown as { skits: { skit: number; start: number; end: number }[]; skitLines: SkitLine[] };
const S5 = VO.skits.find((k) => k.skit === 5)!;
const S5_LINES = VO.skitLines.filter((l) => l.start >= S5.start - 0.01 && l.end <= S5.end + 0.01);
const T = {
  stock: at("Let's take stock", A0),
  caves: at("In the caves, isolation took", A0),
  mcgill: at("In the McGill box", A0),
  mountain: at("On the mountain, it blurred", A0),
  ice: at("And on the ice, it shrank", A0),
  extreme: at("But those were extreme places", A0),
  quietDay: at("What does a single quiet day", A0),
  mit: at("Livia Tomova and Rebecca Saxe", A0),
  y2020: at("In 2020, Livia", A0),
  forty: at("asked forty volunteers", A0),
  phones: at("They handed over their phones", A0),
  noPeople: at("No people", A0),
  noMessages: at("No messages", A0),
  noSocial: at("No social media", A0),
  room: at("Just a room, some puzzles", A0),
  noFood: at("ten hours without food", A0),
  scanner: at("they went into a brain scanner", A0),
  foodPics: at("Pictures of food", A0),
  peoplePics: at("pictures of people having fun", A0),
  deep: at("Deep in the middle of the brain", A0),
  drive: at("It helps drive you", A0),
  afterFood: at("After a day without food", A0),
  afterPeople: at("After a day without people", A0),
  hunger: at("ten hours alone looked a lot like hunger", A0),
  hungerPeople: at("A hunger for people", A0),
  lonelier: at("thirty-six of the forty", A0),
  company: at("They also said they wanted company", A0),
  craved: at("They craved others", A0),
  leftOut: at("Being left out can even look", A0),
  eisenberger: at("Naomi Eisenberger", A0),
  y2003: at("In 2003, Naomi", A0),
  partway: at("Partway through", A0),
  pain: at("Being left out lit up", A0),
  makesSense: at("That makes sense if you think", A0),
  history: at("For most of human history", A0),
  needed: at("You needed others for food", A0),
  survive: at("So a brain that felt bad alone", A0),
  cacioppo: at("John Cacioppo, who spent decades", A0),
  signal: at("described it as a signal", A0),
  purpose: at("It feels bad on purpose", A0),
  twist: at("Here's the twist", A0),
  short: at("Hunger is meant to be short", A0),
  eat: at("You eat, and it goes away", A0),
  years: at("Loneliness can last for months", A0),
  deepBody: at("it reaches deep into the body", A0),
  cole: at("In 2007, Steve Cole", A0),
  genes: at("two hundred and nine genes", A0),
  inflam: at("Genes linked to inflammation", A0),
  virus: at("genes that help fight viruses", A0),
  idea: at("One idea is that a lonely body", A0),
  smallStudy: at("That was a small study", A0),
  bigger: at("And bigger studies point", A0),
  holt: at("Julianne Holt-Lunstad", A0),
  y2010: at("In 2010, Julianne", A0),
  stronger: at("People with stronger social ties", A0),
  smoking: at("The authors compared the size", A0),
  surgeon: at("the United States Surgeon General", A0),
  half: at("about half of American adults", A0),
  second: at("A second big review", A0),
  died: at("twenty-six percent higher chance", A0),
  luxury: at("Other people aren't a luxury", A0),
  food: at("They work more like food", A0),
  foodEnd: endOf("They work more like food", A0),
  imagine: at("Now imagine being starved", A0),
  choice: at("And not by choice", A0),
};
export const CH5_END = S5.end + 0.25;
const B = {
  mit: T.extreme - 0.3,
  ball: T.leftOut - 0.3,
  fire: T.makesSense - 0.3,
  twist: T.twist - 0.3,
  cells: T.cole - 0.4,
  holt: T.bigger - 0.3,
  plates: T.luxury - 0.3,
  skit: S5.start - 0.25,
};

// ================================================================ A · the stock-take
const StockScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const shut = (t: number) => smooth(ramp(now, t, t + 0.5));
  const glow = (t: number) => win(now, t, t + 2.4);
  const doors = [
    { x: 300, l: "CLOCK", c: PAL.blue, t: T.caves, icon: <circle cx={0} cy={0} r={34} fill={PAL.paper} {...O} /> },
    { x: 520, l: "REALITY", c: PAL.mustard, t: T.mcgill, icon: <Squirrel x={0} y={0} phase={0} /> },
    {
      x: 740,
      l: "EDGES",
      c: PAL.teal,
      t: T.mountain,
      icon: (
        <g fill="none" stroke={INK} strokeWidth={4} strokeDasharray="8 7">
          <circle cx={0} cy={-30} r={16} />
          <path d="M 0 -14 L 0 22 M 0 22 L -16 50 M 0 22 L 16 50 M -24 0 L 24 0" />
        </g>
      ),
    },
    { x: 960, l: "MAP", c: PAL.coral, t: T.ice, icon: <path d="M -40 -26 L -12 -34 L 14 -26 L 40 -34 L 40 30 L 14 38 L -12 30 L -40 38 Z" fill="#e9d9a6" {...O} /> },
  ];
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        <g opacity={smooth(ramp(now, A0, A0 + 0.35))}>
          {doors.map((d) => (
            <g key={d.l}>
              {glow(d.t) > 0 && <rect x={d.x - 100} y={270} width={200} height={300} rx={20} fill="#fff27a" opacity={0.6 * glow(d.t)} stroke="none" />}
              <MiniDoor x={d.x} y={420} label={d.l} c={d.c} shut={shut(d.t)} icon={d.icon} />
            </g>
          ))}
          {["DEFENCES", "RADAR", "PEACE"].map((l, k) => (
            <MiniDoor key={l} x={1180 + k * 220} y={420} label={l} c={[PAL.plum, PAL.orange, "#3f8a5f"][k]} shut={1} dim />
          ))}
          <HostLive now={now} x={1780} y={FEET + 60} scale={0.6} mood="happy" />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ B · MIT 2020: hungry for people
const Pizza: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} {...O}>
    <path d="M 0 -60 L 52 40 Q 0 60 -52 40 Z" fill="#f2c26b" />
    <path d="M 0 -60 L 52 40 Q 0 60 -52 40 Z" fill="none" stroke="#c98a4b" strokeWidth={8} />
    {[[-10, 0], [14, 14], [-4, 28]].map(([x, y], k) => (
      <circle key={k} cx={x} cy={y} r={8} fill={PAL.coral} />
    ))}
  </g>
);
const Friends: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} {...O}>
    {[-50, 0, 50].map((x, k) => (
      <g key={k}>
        <circle cx={x} cy={-20} r={20} fill="#f6d6c0" />
        <path d={`M ${x - 22} 50 L ${x - 18} 6 Q ${x} -2 ${x + 18} 6 L ${x + 22} 50 Z`} fill={[PAL.coral, PAL.teal, PAL.mustard][k]} />
        <path d={`M ${x - 8} -14 Q ${x} -6 ${x + 8} -14`} fill="none" strokeWidth={2} />
      </g>
    ))}
  </g>
);
/** The scanner monitor's content (local 0..420 × 0..260): the pictures, then the brain with its craving area. */
const MitScreen: React.FC<{ readonly now: number }> = ({ now }) => {
  const frame = useCurrentFrame();
  const showBrain = now > T.deep - 0.2;
  const flip = Math.floor((now - T.foodPics) / 1.2) % 2 === 0;
  const fire = (now > T.afterFood + 0.6 && now < T.afterFood + 3.4) || (now > T.afterPeople + 0.6 && now < T.afterPeople + 3.4) || now > T.hunger;
  if (now < T.foodPics) return null;
  return (
    <g>
      {!showBrain ? (
        <g transform="translate(210 130)">{flip ? <Pizza /> : <Friends s={1.1} />}</g>
      ) : (
        <g transform="translate(210 130)">
          <path d="M -150 40 Q -170 -80 -40 -100 Q 100 -120 150 -20 Q 160 60 60 70 L 40 100 L 10 70 Q -110 80 -150 40 Z" fill="#f4a7b9" stroke={INK} strokeWidth={3} />
          <circle cx={20} cy={30} r={fire ? 22 + 6 * Math.sin(frame / 3) : 16} fill={fire ? PAL.orange : "#c8708a"} stroke={INK} strokeWidth={2} />
          {now > T.afterFood && now < T.afterPeople && <g transform="translate(120 -60) scale(0.45)"><Pizza /></g>}
          {now > T.afterPeople && <g transform="translate(115 -60) scale(0.45)"><Friends /></g>}
        </g>
      )}
    </g>
  );
};
const NoIcon: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly kind: "phone" | "laptop" | "chat" | "people" }> = ({ x, y, p, kind }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} {...O}>
      <circle cx={0} cy={0} r={56} fill={PAL.paper} strokeWidth={3} />
      {kind === "phone" && <rect x={-16} y={-30} width={32} height={60} rx={6} fill={PAL.navy} />}
      {kind === "laptop" && (
        <g>
          <rect x={-34} y={-26} width={68} height={42} rx={4} fill="#5c6672" />
          <path d="M -44 22 L 44 22" strokeWidth={6} />
        </g>
      )}
      {kind === "chat" && <path d="M -30 -22 L 30 -22 Q 36 -22 36 -16 L 36 10 Q 36 16 30 16 L -4 16 L -16 28 L -14 16 L -30 16 Q -36 16 -36 10 L -36 -16 Q -36 -22 -30 -22 Z" fill={PAL.sky} />}
      {kind === "people" && (
        <g>
          <circle cx={-14} cy={-12} r={12} fill="#f6d6c0" />
          <circle cx={16} cy={-12} r={12} fill="#f6d6c0" />
          <path d="M -32 30 Q -14 0 2 30 Z M 0 30 Q 16 0 32 30 Z" fill={PAL.teal} />
        </g>
      )}
      <path d="M -40 40 L 40 -40" stroke={PAL.coral} strokeWidth={8} />
    </g>
  ) : null;
const MitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const inScanner = now > T.scanner + 0.4;
  const plates = smooth(ramp(now, T.hunger, T.hunger + 0.5)) * (1 - smooth(ramp(now, T.lonelier - 0.3, T.lonelier)));
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.mit, B.mit + 0.35))}>
          <ScannerRoom screen={<MitScreen now={now} />}>
            {inScanner ? (
              <g transform={`rotate(-90 1260 ${SCAN.bedTop - 4})`}>
                <Ethan x={1260} y={SCAN.bedTop - 4} scale={0.95} outfit="shirt" expression="neutral" leftArm={10} rightArm={10} />
              </g>
            ) : (
              <g>
                <Ethan x={1180} y={FEET} scale={1.2} outfit="shirt" facing={-1} expression={now > T.phones ? "worried" : "neutral"} leftArm={14} rightArm={now > T.quietDay && now < T.phones ? 70 : 14} rightItem={now > T.quietDay && now < T.phones ? <Phone x={0} y={-10} s={1.4} /> : undefined} />
              </g>
            )}
            <HostLive now={now} x={1760} y={FEET} scale={0.62} mood={now > T.hunger ? "surprised" : "thinking"} />
          </ScannerRoom>
        </g>
        <EraBadge text="2020 · MIT" pop={smooth(ramp(now, T.y2020, T.y2020 + 0.4))} />
        <Chip x={560} y={170} t="ONE QUIET DAY ALONE?" p={popAt(now, T.quietDay) * (1 - smooth(ramp(now, T.y2020 - 0.3, T.y2020)))} size={36} />
        <NameTagPop now={now} at={T.mit} x={430} y={190} name="Livia Tomova" sub="MIT" />
        <NameTagPop now={now} at={T.mit + 0.8} x={790} y={190} name="Rebecca Saxe" sub="MIT" />
        <Chip x={600} y={300} t="40 PEOPLE · 10 HOURS ALONE" p={popAt(now, T.forty + 0.5) * (1 - smooth(ramp(now, T.phones - 0.3, T.phones)))} size={32} />
        <g opacity={1 - smooth(ramp(now, T.noFood - 0.3, T.noFood))}>
          <NoIcon x={300} y={330} p={popAt(now, T.phones)} kind="phone" />
          <NoIcon x={440} y={330} p={popAt(now, T.phones + 0.8)} kind="laptop" />
          <NoIcon x={580} y={330} p={popAt(now, T.noPeople)} kind="people" />
          <NoIcon x={720} y={330} p={popAt(now, T.noMessages)} kind="chat" />
          <Chip x={510} y={460} t="PUZZLES · SUDOKU · COLOURING · TETRIS" p={popAt(now, T.room + 0.5)} size={24} />
        </g>
        <Chip x={560} y={330} t="ANOTHER DAY: 10 HOURS, NO FOOD" p={popAt(now, T.noFood) * (1 - smooth(ramp(now, T.deep - 0.3, T.deep)))} size={30} color={PAL.paper} fill={PAL.orange} />
        <Chip x={SCAN.screen} y={150} t="CRAVING AREA (MIDBRAIN)" p={popAt(now, T.deep + 0.8) * (1 - smooth(ramp(now, T.hunger - 0.3, T.hunger)))} size={26} />
        <Chip x={560} y={330} t="NO FOOD → FIRES AT FOOD" p={popAt(now, T.afterFood + 0.6) * (1 - smooth(ramp(now, T.afterPeople - 0.2, T.afterPeople)))} size={28} />
        <Chip x={560} y={330} t="NO PEOPLE → FIRES AT PEOPLE" p={popAt(now, T.afterPeople + 0.6) * (1 - smooth(ramp(now, T.hunger - 0.2, T.hunger)))} size={28} color={PAL.paper} fill={PAL.coral} />
        {plates > 0 && (
          <g opacity={plates} {...O}>
            {[420, 740].map((x, k) => (
              <g key={x} transform={`translate(${x} 360)`}>
                <ellipse cx={0} cy={0} rx={120} ry={46} fill={PAL.paper} strokeWidth={3} />
                <ellipse cx={0} cy={0} rx={80} ry={28} fill="none" strokeWidth={2} />
                {k === 0 ? <path d="M -40 -10 L 40 -10 L 30 10 L -30 10 Z" fill="#e3c9a8" /> : <path d="M -30 -24 L 30 -24 Q 36 -24 36 -18 L 36 4 Q 36 10 30 10 L -4 10 L -14 20 L -12 10 L -30 10 Q -36 10 -36 4 L -36 -18 Q -36 -24 -30 -24 Z" fill={PAL.sky} />}
              </g>
            ))}
            <Chip x={580} y={480} t="SOCIAL HUNGER" p={1} size={36} color={PAL.paper} fill={PAL.coral} />
          </g>
        )}
        {now > T.hunger + 0.8 && <LabCard x={1380} y={110} badge="Nature Neuroscience · 2020" title="Tomova et al." line="10 h alone ≈ 10 h hungry" accent={PAL.teal} w={520} />}
        <Chip x={560} y={330} t="36 OF 40 FELT LONELIER" p={popAt(now, T.lonelier + 0.4)} size={34} />
        <Chip x={560} y={420} t="AND WANTED COMPANY MORE" p={popAt(now, T.company + 0.3)} size={28} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ C · 2003: the game of catch
const BallScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const excluded = now > T.partway;
  const P = [
    { x: 740, y: 320 },
    { x: 1180, y: 320 },
    { x: 960, y: 600 },
  ];
  const leg = Math.floor(frame / 24) % (excluded ? 2 : 3);
  const k = (frame % 24) / 24;
  const from = excluded ? P[leg] : P[leg];
  const to = excluded ? P[(leg + 1) % 2] : P[(leg + 1) % 3];
  const ball = { x: lerp(from.x, to.x, k), y: lerp(from.y, to.y, k) - Math.sin(k * Math.PI) * 60 };
  const pain = smooth(ramp(now, T.pain + 0.8, T.pain + 1.6));
  return (
    <AbsoluteFill style={{ background: "#eef1f5" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.ball, B.ball + 0.35))}>
          <rect x={560} y={150} width={800} height={600} rx={24} fill="#2d2f45" {...O} strokeWidth={4} />
          {P.map((p, i) => (
            <g key={i} transform={`translate(${p.x} ${p.y}) scale(1.8)`} {...O}>
              <circle cx={0} cy={-20} r={30} fill={i === 2 ? "#f6d6c0" : "#cfd6e8"} />
              <path d="M -36 60 Q 0 0 36 60 Z" fill={i === 2 ? PAL.coral : "#8d949c"} />
              {i === 2 && excluded && <Txt x={0} y={110} t="you" size={26} color={PAL.paper} />}
            </g>
          ))}
          <circle cx={ball.x} cy={ball.y} r={16} fill={PAL.mustard} {...O} />
          {pain > 0 && (
            <g transform="translate(1600 320)" opacity={pain} {...O}>
              <path d="M -120 40 Q -140 -60 -40 -80 Q 60 -100 110 -20 Q 120 40 50 50 L 30 80 L 10 50 Q -90 60 -120 40 Z" fill="#f4a7b9" strokeWidth={3} />
              <circle cx={-10} cy={-30} r={24} fill={PAL.orange} />
              <rect x={-60} y={120} width={120} height={36} rx={12} fill="#f2c6b0" transform="rotate(-20 0 138)" />
            </g>
          )}
          <HostLive now={now} x={1780} y={FEET} scale={0.6} mood={excluded ? "worried" : "happy"} />
        </g>
        <EraBadge text="2003 · UCLA" pop={smooth(ramp(now, T.y2003, T.y2003 + 0.4))} />
        <Chip x={960} y={100} t="LEFT OUT ≈ A BIT LIKE PAIN?" p={popAt(now, T.leftOut + 0.3) * (1 - smooth(ramp(now, T.y2003 - 0.2, T.y2003)))} size={32} />
        <NameTagPop now={now} at={T.eisenberger + 0.3} x={300} y={300} name="Naomi Eisenberger" sub="UCLA" />
        <Chip x={300} y={420} t="13 STUDENTS · A GAME OF CATCH" p={popAt(now, T.eisenberger + 2.4)} size={26} />
        <Chip x={300} y={520} t="THEN: LEFT OUT" p={popAt(now, T.partway + 0.6)} size={30} color={PAL.paper} fill={PAL.coral} />
        <Chip x={1600} y={170} t="ALSO INVOLVED IN PHYSICAL PAIN" p={popAt(now, T.pain + 1.8)} size={24} />
        {now > T.pain + 2.6 && <LabCard x={300} y={640} badge="Science · 2003" title="Eisenberger et al." line="exclusion + the pain system" accent={PAL.teal} w={460} />}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ D · the campfire
const FireScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const away = smooth(ramp(now, T.history + 0.5, T.needed + 1.5)) * (1 - smooth(ramp(now, T.survive, T.survive + 2)));
  const wolf = win(now, T.needed + 0.6, T.survive + 1.0);
  const signals = [
    { t: T.signal + 0.6, x: 640, kind: 0, label: "HUNGER" },
    { t: T.signal + 1.3, x: 880, kind: 1, label: "THIRST" },
    { t: T.signal + 2.0, x: 1120, kind: 2, label: "PAIN" },
    { t: T.purpose, x: 1360, kind: 3, label: "LONELINESS" },
  ];
  return (
    <AbsoluteFill style={{ background: "#141a33" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.fire, B.fire + 0.5))}>
          {Array.from({ length: 30 }, (_, k) => (
            <circle key={k} cx={(k * 197) % 1920} cy={30 + ((k * 71) % 380)} r={k % 4 ? 2.5 : 4} fill={PAL.paper} stroke="none" />
          ))}
          <path d={`M -20 ${FEET} Q 960 ${FEET - 40} 1940 ${FEET} L 1940 1100 L -20 1100 Z`} fill="#2d3550" {...O} />
          <circle cx={760} cy={FEET - 60} r={260} fill="#ffb347" opacity={0.18} stroke="none" />
          <g {...O}>
            <path d={`M 700 ${FEET - 20} L 820 ${FEET - 20}`} strokeWidth={14} stroke={PAL.woodDark} />
            <path d={`M 730 ${FEET - 30} Q ${760 + Math.sin(frame / 4) * 8} ${FEET - 160} 790 ${FEET - 30} Z`} fill="#ff8c42" />
            <path d={`M 745 ${FEET - 30} Q ${760 + Math.sin(frame / 3) * 6} ${FEET - 110} 775 ${FEET - 30} Z`} fill="#ffd166" />
          </g>
          {[460, 580, 940, 1060].map((x, k) => (
            <Person key={x} x={x} y={FEET - 10} scale={0.9} n={k} facing={x < 760 ? 1 : -1} expression="happy" leftArm={14} rightArm={14} />
          ))}
          <Person x={lerp(1180, 1600, away)} y={FEET - 10} scale={0.9} n={4} facing={away > 0.2 && now < T.survive ? 1 : -1} expression={away > 0.5 ? "worried" : "happy"} leftArm={14} rightArm={14} opacity={1 - 0.3 * away} />
          {wolf > 0 && (
            <g opacity={wolf}>
              <circle cx={1760} cy={FEET - 140} r={8} fill="#ffe58a" stroke="none" />
              <circle cx={1790} cy={FEET - 140} r={8} fill="#ffe58a" stroke="none" />
            </g>
          )}
          <HostLive now={now} x={200} y={FEET} scale={0.6} mood={wolf > 0.5 ? "worried" : "happy"} rim />
          {signals.map((s) => {
            const p = popAt(now, s.t);
            return p > 0.01 ? (
              <g key={s.label} transform={`translate(${s.x} 260) scale(${Math.min(1.06, p)})`} {...O}>
                <circle cx={0} cy={0} r={64} fill={PAL.paper} strokeWidth={3} />
                {s.kind === 0 && <ellipse cx={0} cy={6} rx={40} ry={16} fill="#e9edf2" />}
                {s.kind === 1 && <path d="M 0 -36 Q 30 4 0 30 Q -30 4 0 -36 Z" fill={PAL.sky} />}
                {s.kind === 2 && <rect x={-36} y={-14} width={72} height={28} rx={12} fill="#f2c6b0" transform="rotate(-25)" />}
                {s.kind === 3 && <path d="M -30 -22 L 30 -22 Q 36 -22 36 -16 L 36 10 Q 36 16 30 16 L -4 16 L -16 28 L -14 16 L -30 16 Q -36 16 -36 10 L -36 -16 Q -36 -22 -30 -22 Z" fill={PAL.coral} />}
                <Txt x={0} y={100} t={s.label} size={24} color={PAL.paper} />
              </g>
            ) : null;
          })}
        </g>
        <Chip x={960} y={120} t="ALONE = DANGER (FOR MOST OF HISTORY)" p={popAt(now, T.history + 0.6) * (1 - smooth(ramp(now, T.cacioppo - 0.3, T.cacioppo)))} size={30} />
        <Chip x={960} y={120} t="FEELING BAD ALONE HELPED US SURVIVE" p={popAt(now, T.survive + 1.6) * (1 - smooth(ramp(now, T.cacioppo - 0.3, T.cacioppo)))} size={30} tick />
        <NameTagPop now={now} at={T.cacioppo + 0.3} x={960} y={110} name="John Cacioppo" sub="studied loneliness for decades" />
        <Chip x={960} y={440} t="IT FEELS BAD ON PURPOSE" p={popAt(now, T.purpose + 0.6)} size={30} color={PAL.paper} fill={PAL.coral} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ E · the twist: hunger vs loneliness
const TwistScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hunger = now < T.eat ? lerp(1, 0.2, smooth(ramp(now, T.short, T.short + 1.4))) : lerp(0.2, 1, smooth(ramp(now, T.eat + 0.3, T.eat + 1.3)));
  const lonely = 0.2;
  const days = clamp01((now - T.years) / 2.5);
  const zoom = smooth(ramp(now, T.deepBody, T.deepBody + 1.6));
  const gauge = (x: number, label: string, v: number, c: string) => (
    <g {...O}>
      <rect x={x - 60} y={300} width={120} height={360} rx={20} fill={PAL.paper} strokeWidth={4} />
      <rect x={x - 60} y={300 + 360 * (1 - v)} width={120} height={360 * v} rx={20} fill={c} />
      <Txt x={x} y={720} t={label} size={32} color={PAL.navy} />
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.twist, B.twist + 0.35)) * (1 - zoom)}>
          {gauge(560, "HUNGER", hunger, PAL.orange)}
          {gauge(1060, "LONELINESS", lonely, PAL.coral)}
          {now > T.eat && <Chip x={560} y={240} t="EAT → GONE" p={popAt(now, T.eat)} size={30} tick />}
          {days > 0 && (
            <g {...O}>
              {Array.from({ length: 12 }, (_, k) => (
                <rect key={k} x={1160 + (k % 4) * 66} y={300 + Math.floor(k / 4) * 70} width={56} height={56} rx={8} fill="#c9ced6" opacity={clamp01(days * 12 - k)} />
              ))}
              <Txt x={1290} y={540} t="months… years" size={28} color={PAL.navy} />
            </g>
          )}
          <HostLive now={now} x={1760} y={FEET} scale={0.62} mood="thinking" />
        </g>
        {zoom > 0 && (
          <g opacity={zoom}>
            <circle cx={960} cy={540} r={200 + 1200 * zoom} fill="#7a1f2b" stroke="none" />
          </g>
        )}
        <HandCaption now={now} text="Hunger is meant to be short." start={T.short} end={T.short + 1.4} hide={T.years} x={960} y={160} size={52} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ F · 2007: lonely immune cells
const CellsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const grid = smooth(ramp(now, T.genes, T.genes + 0.6)) * (1 - smooth(ramp(now, T.idea - 0.3, T.idea)));
  const idea = win(now, T.idea, B.holt);
  return (
    <AbsoluteFill style={{ background: "#7a1f2b" }}>
      <Svg>
        {Array.from({ length: 22 }, (_, k) => {
          const x = ((k * 173 + frame * (1.2 + (k % 3) * 0.5)) % 2100) - 90;
          const y = 300 + ((k * 97) % 700);
          return k % 5 === 0 ? (
            <circle key={k} cx={x} cy={y} r={38} fill="#f2f2f2" stroke={INK} strokeWidth={2} />
          ) : (
            <ellipse key={k} cx={x} cy={y} rx={34} ry={24} fill="#d94a4a" stroke="#a83232" strokeWidth={3} />
          );
        })}
        <rect x={0} y={0} width={1920} height={1080} fill="#2a0c12" opacity={0.35} stroke="none" />
        <EraBadge text="2007 · LONELY BLOOD CELLS" pop={smooth(ramp(now, T.cole, T.cole + 0.4))} />
        <NameTagPop now={now} at={T.cole + 0.5} x={520} y={220} name="Steve Cole" sub="UCLA" />
        <NameTagPop now={now} at={T.cole + 1.2} x={900} y={220} name="John Cacioppo" sub="Chicago" />
        <Chip x={720} y={340} t="14 PEOPLE · VERY LONELY vs NOT" p={popAt(now, T.cole + 3.2) * (1 - smooth(ramp(now, T.genes - 0.3, T.genes)))} size={28} />
        {grid > 0 && (
          <g opacity={grid} {...O}>
            <rect x={460} y={300} width={520} height={360} rx={18} fill={PAL.paper} strokeWidth={3} />
            {Array.from({ length: 40 }, (_, k) => {
              const on = (k * 7) % 11 < 4 && now > T.genes + 0.6 + (k % 8) * 0.08;
              return <rect key={k} x={490 + (k % 8) * 60} y={330 + Math.floor(k / 8) * 60} width={40} height={40} rx={6} fill={on ? PAL.orange : "#c9ced6"} />;
            })}
            <Txt x={720} y={640} t="209 GENES BEHAVED DIFFERENTLY" size={24} color={PAL.navy} />
          </g>
        )}
        <Chip x={1380} y={380} t="INFLAMMATION ↑" p={popAt(now, T.inflam) * (1 - smooth(ramp(now, T.idea - 0.3, T.idea)))} size={36} color={PAL.paper} fill={PAL.orange} />
        <Chip x={1380} y={480} t="VIRUS DEFENCE ↓" p={popAt(now, T.virus + 0.4) * (1 - smooth(ramp(now, T.idea - 0.3, T.idea)))} size={36} color={PAL.paper} fill={PAL.blue} />
        {idea > 0 && (
          <g opacity={idea} {...O}>
            <rect x={460} y={300} width={1000} height={380} rx={18} fill={PAL.paper} strokeWidth={3} />
            <Txt x={960} y={350} t="ONE IDEA (STILL STUDIED)" size={28} color={PAL.navy} />
            <g transform="translate(700 500)">
              <path d="M -60 40 Q -30 -40 40 -30 L 60 30 Z" fill="#f6d6c0" />
              <path d="M -10 0 L 20 -10 M -6 14 L 24 4" stroke={PAL.coral} strokeWidth={5} />
              <path d="M 70 -60 L 100 -44 L 100 -10 Q 100 20 70 34 Q 40 20 40 -10 L 40 -44 Z" fill={PAL.teal} />
              <Txt x={20} y={110} t="wounds: shield UP" size={24} />
            </g>
            <g transform="translate(1220 500)">
              {[-40, 0, 40].map((x) => (
                <circle key={x} cx={x} cy={-10} r={18} fill="#f6d6c0" />
              ))}
              <circle cx={50} cy={-40} r={8} fill="#d7f5d7" />
              <circle cx={70} cy={-56} r={6} fill="#d7f5d7" />
              <path d="M 90 -20 L 120 -4 L 120 30 Q 120 60 90 74 Q 60 60 60 30 L 60 -4 Z" fill="#c9ced6" />
              <Txt x={20} y={110} t="bugs from people: shield DOWN" size={24} />
            </g>
          </g>
        )}
        {now > T.smallStudy - 0.2 && <LabCard x={1400} y={720} badge="Genome Biology · 2007" title="Cole et al." line="a small study that opened a field" accent={PAL.teal} w={500} />}
        <HostLive now={now} x={200} y={FEET} scale={0.6} mood="thinking" rim />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ G · the big studies
const HoltScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const lines = smooth(ramp(now, T.stronger, T.stronger + 1.6));
  const report = win(now, T.surgeon, T.second);
  const crowd = smooth(ramp(now, T.y2010 + 2, T.y2010 + 3)) * (1 - smooth(ramp(now, T.stronger - 0.3, T.stronger)));
  const crowd2 = smooth(ramp(now, T.second + 0.4, T.second + 1.4)) * (1 - smooth(ramp(now, T.died - 0.4, T.died)));
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.holt, B.holt + 0.35))}>
          {crowd > 0 &&
            Array.from({ length: 120 }, (_, k) => (
              <circle key={k} cx={360 + (k % 15) * 60} cy={360 + Math.floor(k / 15) * 50} r={12} fill={[PAL.sky, PAL.coral, PAL.mustard, PAL.teal][k % 4]} opacity={crowd} stroke="none" />
            ))}
          {crowd2 > 0 &&
            Array.from({ length: 192 }, (_, k) => (
              <circle key={k} cx={380 + (k % 24) * 36} cy={430 + Math.floor(k / 24) * 36} r={9} fill={[PAL.sky, PAL.coral, PAL.mustard, PAL.teal][(k * 7) % 4]} opacity={crowd2 * clamp01((now - T.second - 0.4) * 3 - (k % 24) * 0.08)} stroke="none" />
            ))}
          {lines > 0 && now < T.surgeon && (
            <g {...O} opacity={1 - smooth(ramp(now, T.surgeon - 0.3, T.surgeon))}>
              <path d="M 360 760 L 1300 760 M 360 760 L 360 320" strokeWidth={4} />
              <path d={`M 360 360 Q ${lerp(360, 900, lines)} ${lerp(360, 400, lines)} ${lerp(360, 1280, lines)} ${lerp(360, 470, lines)}`} fill="none" stroke={PAL.teal} strokeWidth={9} />
              <path d={`M 360 360 Q ${lerp(360, 900, lines)} ${lerp(360, 520, lines)} ${lerp(360, 1280, lines)} ${lerp(360, 680, lines)}`} fill="none" stroke={PAL.coral} strokeWidth={9} />
              <Txt x={1290} y={440} t="strong ties" size={26} anchor="end" color={PAL.teal} />
              <Txt x={1290} y={720} t="weak ties" size={26} anchor="end" color={PAL.coral} />
              <Txt x={830} y={810} t="years followed →" size={24} />
              <Txt x={330} y={540} t="surviving" size={24} anchor="end" />
            </g>
          )}
          {report > 0 && (
            <g opacity={report} {...O}>
              <rect x={420} y={220} width={420} height={560} rx={10} fill={PAL.paper} strokeWidth={4} />
              <rect x={420} y={220} width={420} height={120} rx={10} fill={PAL.navy} />
              <Txt x={630} y={300} t="ADVISORY · 2023" size={30} color={PAL.paper} />
              <Txt x={630} y={420} t="OUR EPIDEMIC OF" size={30} />
              <Txt x={630} y={470} t="LONELINESS AND" size={30} />
              <Txt x={630} y={520} t="ISOLATION" size={30} />
              <Txt x={630} y={620} t="US Surgeon General" size={24} color={PAL.blue} />
              {now > T.half &&
                Array.from({ length: 20 }, (_, k) => (
                  <g key={k} transform={`translate(${980 + (k % 5) * 70} ${330 + Math.floor(k / 5) * 100})`}>
                    <circle cx={0} cy={-14} r={14} fill={k % 2 ? "#a7adb5" : "#f6d6c0"} />
                    <path d="M -18 40 Q 0 0 18 40 Z" fill={k % 2 ? "#a7adb5" : PAL.teal} />
                  </g>
                ))}
            </g>
          )}
          {now > T.died - 0.2 && (
            <g {...O}>
              <rect x={420} y={420} width={760} height={80} rx={14} fill="#e9edf2" />
              <rect x={420} y={420} width={760 * lerp(0, 1, smooth(ramp(now, T.died, T.died + 1)))} height={80} rx={14} fill={PAL.coral} />
              <Txt x={800} y={474} t="LONELY → ≈ +26 % RISK OF DYING (DURING THE STUDIES)" size={22} color={PAL.paper} />
            </g>
          )}
          <HostLive now={now} x={1760} y={FEET} scale={0.62} mood={now > T.died ? "worried" : "thinking"} />
        </g>
        <EraBadge text={now < T.surgeon ? "2010 · BIG REVIEW" : now < T.second ? "2023 · US SURGEON GENERAL" : "2015 · BIG REVIEW"} pop={smooth(ramp(now, T.y2010, T.y2010 + 0.4))} />
        <NameTagPop now={now} at={T.holt + 0.3} x={1120} y={150} name="Julianne Holt-Lunstad" sub="BYU" />
        <Chip x={830} y={250} t="BIGGER STUDIES" p={popAt(now, T.bigger + 0.2) * (1 - smooth(ramp(now, T.holt + 2.6, T.holt + 3.0)))} size={30} />
        <Chip x={830} y={250} t="148 STUDIES · 308,849 PEOPLE" p={popAt(now, T.holt + 3.0) * (1 - smooth(ramp(now, T.stronger - 0.3, T.stronger)))} size={30} />
        <Chip x={830} y={250} t="≈ 50 % BETTER ODDS OF SURVIVING" p={popAt(now, T.stronger + 2.5) * (1 - smooth(ramp(now, T.surgeon - 0.3, T.surgeon)))} size={30} color={PAL.paper} fill={PAL.teal} />
        <Chip x={1360} y={560} t="≈ LIKE SMOKING · DRINKING" p={popAt(now, T.smoking + 1.2) * (1 - smooth(ramp(now, T.surgeon - 0.3, T.surgeon)))} size={26} />
        {now > T.stronger + 3.2 && now < T.surgeon && <LabCard x={1640} y={40} badge="PLoS Medicine · 2010" title="Holt-Lunstad et al." line="social ties + survival" accent={PAL.teal} w={460} />}
        <Chip x={1180} y={255} t="≈ HALF OF US ADULTS (BEFORE THE PANDEMIC)" p={popAt(now, T.half + 0.4) * (1 - smooth(ramp(now, T.second - 0.3, T.second)))} size={24} />
        <Chip x={800} y={330} t="70 STUDIES · ≈ 3.5 MILLION PEOPLE" p={popAt(now, T.second + 2.5)} size={28} />
        {now > T.died + 1.2 && <LabCard x={800} y={600} badge="Perspectives on Psych. Science · 2015" title="Holt-Lunstad et al." line="loneliness ≈ +26 %" accent={PAL.teal} w={560} />}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ H · they work more like food
const PlatesScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const away = smooth(ramp(now, T.imagine, T.imagine + 1.2));
  const door = smooth(ramp(now, T.choice - 0.3, T.choice + 0.4));
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.plates, B.plates + 0.35))}>
          {[640, 1080].map((x, k) => (
            <g key={x} transform={`translate(${x + (k ? 1 : -1) * away * 900} 560)`} {...O}>
              <ellipse cx={0} cy={0} rx={170} ry={64} fill={PAL.paper} strokeWidth={4} />
              <ellipse cx={0} cy={0} rx={110} ry={40} fill="none" strokeWidth={2} />
              {k === 0 ? <path d="M -60 -16 L 60 -16 L 46 14 L -46 14 Z" fill="#e3c9a8" /> : <path d="M -46 -36 L 46 -36 Q 54 -36 54 -28 L 54 4 Q 54 12 46 12 L -6 12 L -20 26 L -18 12 L -46 12 Q -54 12 -54 4 L -54 -28 Q -54 -36 -46 -36 Z" fill={PAL.sky} />}
            </g>
          ))}
          <HostLive now={now} x={1560} y={FEET + 40} scale={0.66} mood={door > 0.5 ? "worried" : "happy"} />
          {door > 0 && (
            <g opacity={door}>
              <rect x={0} y={0} width={1920} height={1080} fill="#141a33" opacity={0.85} stroke="none" />
              <g {...O}>
                <rect x={760} y={240} width={400} height={600} rx={8} fill="#8d949c" strokeWidth={4} />
                {[300, 520, 740].map((y) => (
                  <path key={y} d={`M 790 ${y} L 1130 ${y}`} strokeWidth={3} />
                ))}
                <rect x={900} y={360} width={120} height={20} rx={6} fill="#2d2f45" />
              </g>
            </g>
          )}
        </g>
        <HandCaption now={now} text="They work more like food." start={T.food} end={T.foodEnd} hide={T.imagine} x={960} y={250} size={60} light={false} />
        <Chip x={960} y={160} t="DAYS OR MONTHS · NOT BY CHOICE" p={popAt(now, T.choice + 0.2)} size={30} color={PAL.paper} fill={PAL.coral} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ I · Skit 5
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
const Skit5Scene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const l = S5_LINES;
  const banging = now > (l[1]?.start ?? S5.end);
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.skit, B.skit + 0.35))}>
          <SkitSet back="desk">
            <g {...O}>
              <rect x={300} y={FEET - 280} width={520} height={26} rx={6} fill={PAL.wood} />
              <rect x={320} y={FEET - 254} width={20} height={254} fill={PAL.woodDark} />
              <rect x={780} y={FEET - 254} width={20} height={254} fill={PAL.woodDark} />
              <rect x={440} y={FEET - 400} width={180} height={120} rx={8} fill="#5c6672" />
              <rect x={452} y={FEET - 388} width={156} height={96} rx={4} fill={PAL.skyLight} />
            </g>
            <Ethan x={680} y={FEET - 20} scale={1.25} outfit="shirt" facing={-1} sitting expression={now > (l[2]?.start ?? 0) ? "smug" : "happy"} leftArm={50} rightArm={50} />
            <Brain x={1400} y={FEET} scale={1.15} mood={banging ? "shock" : "neutral"} leftArm={banging ? 100 + 20 * Math.sin(frame / 2) : 25} rightArm={100} />
            <BrainGear x={1400} y={FEET} scale={1.15} kit="tray" />
            <HostLive now={now} x={1790} y={FEET} scale={0.56} mood={now > (l[3]?.start ?? 0) ? "wink" : "surprised"} mute />
          </SkitSet>
        </g>
        {l.map((ln, i) => {
          const isE = ln.speaker === "ETHAN";
          const next = l[i + 1]?.start ?? ln.end + 0.6;
          const p = popAt(now, ln.start) * (now > next ? 0 : 1);
          return <Speech key={i} x={isE ? 720 : 1200} y={200} lines={wrap(ln.text)} tx={isE ? 680 : 1380} ty={isE ? FEET - 20 + 1.25 * (-318 + 70) - 70 : FEET - 400} p={p} size={32} />;
        })}
        {banging && frame % 12 < 6 && <Txt x={1600} y={470} t="CLANG" size={40} color={PAL.coral} />}
      </Svg>
    </AbsoluteFill>
  );
};

export const CH5_SCENES: SceneDef[] = [
  { from: A0, to: B.mit, C: StockScene },
  { from: B.mit, to: B.ball, C: MitScene },
  { from: B.ball, to: B.fire, C: BallScene },
  { from: B.fire, to: B.twist, C: FireScene },
  { from: B.twist, to: B.cells, C: TwistScene },
  { from: B.cells, to: B.holt, C: CellsScene },
  { from: B.holt, to: B.plates, C: HoltScene },
  { from: B.plates, to: B.skit, C: PlatesScene },
  { from: B.skit, to: CH5_END, C: Skit5Scene },
];

export const CH5_SFX: SfxCue[] = [
  { at: A0, name: "swipe" },
  { at: T.caves, name: "click" },
  { at: T.mcgill, name: "click" },
  { at: T.mountain, name: "click" },
  { at: T.ice, name: "click" },
  { at: B.mit, name: "whoosh-soft" },
  { at: T.mit, name: "pop-small" },
  { at: T.phones, name: "pop" },
  { at: T.noPeople, name: "pop" },
  { at: T.noMessages, name: "pop" },
  { at: T.noFood, name: "swipe" },
  { at: T.scanner + 0.4, name: "whoosh-soft" },
  { at: T.afterFood + 0.6, name: "ding", gain: 0.7 },
  { at: T.afterPeople + 0.6, name: "ding", gain: 0.7 },
  { at: T.hunger, name: "pop" },
  { at: T.lonelier + 0.4, name: "marker" },
  { at: B.ball, name: "swipe" },
  { at: T.eisenberger + 0.3, name: "pop-small" },
  { at: T.partway + 0.6, name: "marker" },
  { at: T.pain + 0.8, name: "neuron-zap", len: 0.8, gain: 0.2 },
  { at: B.fire, name: "whoosh-soft" },
  { at: T.needed + 0.6, name: "sparkle-twinkle" },
  { at: T.signal + 0.6, name: "pop-small" },
  { at: T.signal + 1.3, name: "pop-small" },
  { at: T.signal + 2.0, name: "pop-small" },
  { at: T.purpose, name: "pop" },
  { at: B.twist, name: "swipe" },
  { at: T.eat, name: "ding", gain: 0.7 },
  { at: T.deepBody, name: "whoosh" },
  { at: T.genes, name: "click" },
  { at: T.inflam, name: "pop" },
  { at: T.virus + 0.4, name: "pop" },
  { at: T.idea, name: "swipe" },
  { at: B.holt, name: "whoosh-soft" },
  { at: T.holt + 0.3, name: "pop-small" },
  { at: T.stronger, name: "marker" },
  { at: T.surgeon, name: "camera-shutter" },
  { at: T.second, name: "swipe" },
  { at: T.died, name: "marker" },
  { at: B.plates, name: "whoosh-soft" },
  { at: T.choice - 0.2, name: "stone-grind", len: 0.8, gain: 0.3 },
  { at: B.skit, name: "swipe" },
  ...S5_LINES.map((l) => ({ at: l.start, name: "pop-small" as const })),
];
