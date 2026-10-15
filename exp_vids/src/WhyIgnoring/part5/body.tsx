// Part 5 (7:48.0 – 9:28.8): "what switches it off?" → Stone-Age campfire vs read receipts (typing dots) →
// "Seen" at midnight in the bedroom (Brain with a torch, campfire face vs blank timestamp, worst story,
// waiting spinner) → the cure on the sunny street (friend call, family dinner, Biscuit, Sam the barista,
// the 2014 coffee-shop study, TRIBE ✓).
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Dog, Maya, Sam, TribeMan, TribeMan2, TribeWoman } from "../lib/cast";
import { PAL } from "../lib/palette";
import { Bedroom, Cam04, FIRE_SPOT, SAVANNA_W, STREET_W, Savanna, Stage04, Street } from "../lib/places";
import { at } from "../lib/words";
import { Trap } from "../part4/body";

export const PART5_START = at("So if logic");
export const PART5_END = at("And if you're the");

const T = {
  what: at("what can"),
  root: at("root of the problem"),
  stone: at("Stone-Age hardware"),
  receipts: at("read receipts"),
  band: at("small band"),
  fire: at("around a fire", at("small band")),
  dots: at("three typing dots"),
  appear: at("that appear"),
  vanish: at("then vanish"),
  think: at("Think about what"),
  seen: at("like Seen"),
  saw: at("They saw it"),
  chose: at("chose not to"),
  decide: at("decide why"),
  alone: at("Alone. At"),
  midnight: at("midnight"),
  face: at("came with a face"),
  tired: at("was tired"),
  screen: at("On a screen", at("came with a face")),
  timestamp: at("but a timestamp"),
  worst: at("worst story"),
  mistake: at("here's the mistake"),
  cure: at("only cure is"),
  notOnly: at("not the only way"),
  chasing: at("isn't chasing"),
  proving: at("It's proving"),
  wild: at("alone in the wild"),
  friend: at("Call a close"),
  family: at("dinner with family"),
  dog: at("pet a dog"),
  barista: at("chat with the barista"),
  small: at("too small to"),
  isnt: at("It isn't"),
  y2014: at("2014 study"),
  smile: at("A smile"),
  eye: at("eye contact"),
  others: at("Others were told"),
  better: at("better mood"),
  belonged: at("they belonged"),
  ancient: at("Your ancient brain"),
  proof: at("needs proof"),
  tribe: at("to a tribe"),
};

const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const Txt: React.FC<{ readonly x?: number; readonly y: number; readonly t: string; readonly size?: number; readonly c?: string; readonly hand?: boolean }> = ({ x = 0, y, t, size = 30, c = PAL.navy, hand }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={hand ? HAND_FONT : TITLE_FONT} fontSize={size} fill={c} stroke="none">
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

const HeldPhone: React.FC = () => (
  <g stroke={PAL.ink} strokeWidth={1.6}>
    <rect x={-17} y={-38} width={34} height={56} rx={7} fill={PAL.navy} />
    <rect x={-12} y={-32} width={24} height={42} rx={3} fill={PAL.skyLight} />
  </g>
);

// A big phone screen card (used for typing dots, the blank timestamp, the waiting spinner).
const BigPhone: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly children?: React.ReactNode }> = ({ x, y, s, children }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={PAL.ink} strokeWidth={2.2}>
      <rect x={-150} y={-250} width={300} height={500} rx={40} fill={PAL.navy} />
      <rect x={-128} y={-220} width={256} height={440} rx={22} fill={PAL.paper} />
      {children}
    </g>
  );

// =====================================================================
// A. Campfire vs read receipts
// =====================================================================
const Campfire: React.FC<{ readonly now: number }> = ({ now }) => {
  const stone = popAt(now, T.stone);
  const receipts = popAt(now, T.receipts);
  const cardsOut = 1 - ramp(now, T.band - 0.3, T.band);
  const phone = popAt(now, T.dots - 0.3);
  const dotsOn = now > T.appear - 0.2 && now < T.vanish;
  const blink = Math.floor(now * 4) % 3;
  return (
    <Savanna night={1}>
      <TribeMan x={FIRE_SPOT.x + 380} y={905} scale={1.2} facing={1} expression="happy" />
      <TribeWoman x={FIRE_SPOT.x + 200} y={905} scale={1.2} facing={-1} expression="happy" />
      <TribeMan2 x={FIRE_SPOT.x + 560} y={905} scale={1.2} facing={-1} expression="grin" />
      <Maya x={FIRE_SPOT.x - 200} y={905} scale={1.2} stoneAge facing={1} expression="happy" />
      <Card x={FIRE_SPOT.x - 60} y={250} w={460} h={100} s={stone * cardsOut}>
        <Txt y={16} t="STONE-AGE BRAIN" size={42} />
      </Card>
      <Card x={FIRE_SPOT.x + 460} y={250} w={460} h={100} s={receipts * cardsOut}>
        <Txt y={16} t="READ RECEIPTS" size={42} c={PAL.blue} />
      </Card>
      <BigPhone x={FIRE_SPOT.x + 820} y={430} s={phone * 0.75}>
        <rect x={-110} y={-120} width={180} height={60} rx={22} fill={PAL.coral} />
        <Txt x={-20} y={-80} t="hey :)" size={34} c={PAL.paper} hand />
        {dotsOn && (
          <g transform="translate(-40 20)">
            <rect x={-70} y={-34} width={140} height={68} rx={30} fill="#e6e8ee" />
            {[0, 1, 2].map((i) => (
              <circle key={i} cx={-36 + i * 36} cy={0} r={10} fill={i === blink ? PAL.navy : "#9aa3b2"} stroke="none" />
            ))}
          </g>
        )}
      </BigPhone>
    </Savanna>
  );
};

// =====================================================================
// B. Bedroom at midnight
// =====================================================================
const Midnight: React.FC<{ readonly now: number }> = ({ now }) => {
  const seenCard = popAt(now, T.seen);
  const saw = popAt(now, T.saw);
  const chose = popAt(now, T.chose);
  const sawOut = 1 - ramp(now, T.face - 0.4, T.face);
  const brainIn = popAt(now, T.decide);
  const pace = Math.sin((now - T.decide) * 1.2);
  const faceBubble = popAt(now, T.face) * (1 - ramp(now, T.screen - 0.3, T.screen));
  const blank = popAt(now, T.timestamp - 0.5) * (1 - ramp(now, T.mistake - 0.3, T.mistake));
  const worst = popAt(now, T.worst) * (1 - ramp(now, T.mistake - 0.3, T.mistake));
  const waiting = popAt(now, T.cure) * (1 - ramp(now, T.notOnly + 0.4, T.notOnly + 0.9));
  const lowered = now > T.notOnly + 0.3;
  const spin = (now - T.cure) * 4;
  return (
    <Bedroom phone={lowered ? 0 : 1}>
      <Card x={960} y={150} w={460} h={100} s={seenCard * sawOut}>
        <Txt y={16} t="Seen 11:58 PM" size={46} hand />
      </Card>
      <Card x={700} y={290} w={300} h={80} s={saw * sawOut}>
        <Txt y={13} t="THEY SAW IT" size={34} c={PAL.blue} />
      </Card>
      <Card x={1220} y={290} w={360} h={80} s={chose * sawOut}>
        <Txt y={13} t="CHOSE NOT TO" size={34} c={PAL.bad} />
      </Card>
      <Maya
        x={1000}
        y={920}
        scale={1.3}
        facing={1}
        expression={lowered ? "neutral" : now > T.worst ? "worried" : now > T.seen ? "sad" : "worried"}
        hold={lowered ? undefined : <HeldPhone />}
      />
      {brainIn > 0.01 && (
        <g transform={`translate(${1620 + pace * 90} 925) scale(${brainIn})`}>
          <Brain x={0} y={0} scale={0.65} mood={now > T.worst ? "scared" : "worried"} rightArm={70} leftArm={20} walkPhase={now * 6} />
          <g transform="translate(70 -150) rotate(-20)" stroke={PAL.ink} strokeWidth={2}>
            <rect x={-8} y={-30} width={16} height={40} rx={4} fill={PAL.navy} />
            <path d="M 0 -30 L -60 -150 L 60 -150 Z" fill="#fff2b0" opacity={0.85} stroke="none" />
          </g>
        </g>
      )}
      {/* thought bubble: a calm face by a fire */}
      {faceBubble > 0.01 && (
        <g transform={`translate(560 300) scale(${faceBubble})`} stroke={PAL.ink} strokeWidth={2.2}>
          <ellipse cx={0} cy={0} rx={200} ry={130} fill={PAL.paper} />
          <circle cx={170} cy={150} r={16} fill={PAL.paper} />
          <circle cx={210} cy={190} r={9} fill={PAL.paper} />
          <path d="M -60 70 Q -64 20 -40 -10 Q -30 30 -10 20 Q 0 -20 20 -30 Q 30 20 60 70 Z" fill={PAL.orange} />
          <circle cx={60} cy={-30} r={44} fill={PAL.paper} />
          <path d="M 44 -34 Q 50 -28 56 -34 M 64 -34 Q 70 -28 76 -34" fill="none" />
          <path d="M 50 -10 Q 60 -4 70 -10" fill="none" />
          <Txt x={-60} y={-70} t="tired?" size={30} hand />
        </g>
      )}
      <BigPhone x={560} y={360} s={blank * 0.7}>
        <Txt y={0} t="Seen 11:58" size={46} c={PAL.navy} hand />
        <Txt y={60} t="(nothing)" size={34} c="#9aa3b2" hand />
      </BigPhone>
      <Card x={1400} y={300} w={300} h={220} s={worst}>
        <path d="M -70 50 L 0 -60 L 70 50 Z" fill={PAL.orange} />
        <Txt y={40} t="!" size={70} c={PAL.ink} />
        <Txt y={92} t="WORST STORY" size={26} />
      </Card>
      <Card x={960} y={260} w={420} h={130} s={waiting}>
        <g transform={`translate(-140 0) rotate(${spin * 57})`}>
          <path d="M 0 -30 A 30 30 0 1 1 -30 0" fill="none" stroke={PAL.blue} strokeWidth={8} />
        </g>
        <Txt x={40} y={14} t="WAITING..." size={44} />
      </Card>
    </Bedroom>
  );
};

// =====================================================================
// C. The street: the cure
// =====================================================================
export const Cure: React.FC<{ readonly now: number }> = ({ now }) => {
  // Maya walks: flower shop → dog → café
  const w1 = ease(ramp(now, T.chasing, T.friend - 0.2));
  const w2 = ease(ramp(now, T.family + 0.4, T.dog + 0.2));
  const w3 = ease(ramp(now, T.dog + 1.1, T.barista + 0.4));
  const mx = lerp(lerp(lerp(260, 560, w1), 880, w2), 1150, w3);
  const walking = (w1 > 0 && w1 < 1) || (w2 > 0 && w2 < 1) || (w3 > 0 && w3 < 1);
  const call = popAt(now, T.friend) * (1 - ramp(now, T.dog - 0.3, T.dog));
  const dinner = popAt(now, T.family) * (1 - ramp(now, T.dog - 0.3, T.dog));
  const cup = now > T.barista + 0.6;
  const study = popAt(now, T.y2014);
  const studyOut = 1 - ramp(now, T.ancient - 0.4, T.ancient);
  const chat = popAt(now, T.smile);
  const rush = popAt(now, T.others);
  const belong = popAt(now, T.better);
  const tribe = popAt(now, T.tribe - 0.6);
  const brainIn = popAt(now, T.ancient);
  const smallCard = popAt(now, T.small) * (1 - ramp(now, T.y2014 - 0.3, T.y2014));
  const petting = now > T.dog && now < T.dog + 1.2;
  return (
    <Street>
      <Dog x={970} y={930} scale={0.85} facing={-1} wag={Math.sin(now * (petting ? 18 : 6))} />
      <Sam x={1330} y={905} scale={1.25} facing={-1} expression="happy" leftArm={cup && now < T.barista + 2 ? 70 : 14} />
      <Maya
        x={mx}
        y={905}
        scale={1.25}
        facing={1}
        walkPhase={walking ? now * 7 : undefined}
        expression={now > T.friend ? "happy" : "neutral"}
        rightArm={petting ? 40 : cup ? 60 : 14}
        rightItem={cup ? <rect x={-12} y={-30} width={24} height={30} rx={4} fill={PAL.paper} stroke={PAL.ink} strokeWidth={1.6} /> : undefined}
      />
      {/* friend call card */}
      <Card x={420} y={190} w={360} h={180} s={call}>
        <circle cx={-110} cy={0} r={54} fill={PAL.paper} />
        <path d="M -164 0 Q -168 -60 -110 -62 Q -52 -60 -56 0 L -56 44 L -164 44 Z" fill="#24170f" />
        <circle cx={-110} cy={4} r={42} fill={PAL.paper} />
        <circle cx={-124} cy={0} r={4} fill={PAL.ink} stroke="none" />
        <circle cx={-96} cy={0} r={4} fill={PAL.ink} stroke="none" />
        <path d="M -122 18 Q -110 28 -98 18" fill="none" />
        <Txt x={60} y={-8} t="PRIYA" size={36} />
        <path transform="translate(60 40) scale(0.9)" d="M 0 14 C -36 -10 -22 -38 0 -20 C 22 -38 36 -10 0 14 Z" fill={PAL.coral} />
      </Card>
      {/* family dinner card */}
      <Card x={820} y={190} w={380} h={180} s={dinner}>
        <rect x={-150} y={30} width={300} height={22} rx={6} fill={PAL.wood} />
        {[-100, 0, 100].map((dx, i) => (
          <g key={dx}>
            <circle cx={dx} cy={-20} r={28} fill={PAL.paper} />
            <path d={`M ${dx - 10} -14 Q ${dx} -6 ${dx + 10} -14`} fill="none" />
            <circle cx={dx} cy={20} r={10} fill={[PAL.mustard, PAL.teal, PAL.coral][i]} />
          </g>
        ))}
        <Txt y={80} t="FAMILY" size={30} />
      </Card>
      <Card x={960} y={330} w={460} h={90} s={smallCard}>
        <Txt y={15} t="TOO SMALL? NO." size={44} />
      </Card>
      {/* the 2014 study */}
      <g opacity={studyOut}>
        <Card x={960} y={110} w={540} h={80} s={study}>
          <Txt y={13} t="2014 · COFFEE SHOP STUDY" size={34} />
        </Card>
        <Card x={1560} y={300} w={380} h={170} s={chat}>
          <Txt y={-30} t="CHATTED" size={40} c={PAL.blue} />
          <Txt y={30} t="smile · eyes · words" size={30} hand />
        </Card>
        <Card x={1560} y={500} w={380} h={130} s={rush}>
          <Txt y={14} t="RUSHED" size={40} c={PAL.bad} />
        </Card>
        <Card x={1560} y={300} w={380} h={170} s={belong}>
          <Txt y={-24} t="BETTER MOOD" size={36} c={PAL.blue} />
          <Txt y={34} t="BELONG ✓" size={40} c={PAL.blue} />
        </Card>
      </g>
      {brainIn > 0.01 && (
        <g transform={`translate(1680 920) scale(${brainIn})`}>
          <Brain x={0} y={0} scale={0.65} mood="happy" leftArm={30} rightArm={120} />
        </g>
      )}
      <Card x={1150} y={140} w={360} h={110} s={tribe}>
        <Txt y={18} t="TRIBE ✓" size={56} c={PAL.blue} />
      </Card>
    </Street>
  );
};

// =====================================================================
// Body
// =====================================================================
export const Body5: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const question = popAt(now, PART5_START + 0.4) * (1 - ramp(now, T.root - 0.4, T.root));
  const toFire = ramp(now, T.root - 0.5, T.root);
  const toBed = ramp(now, T.think - 0.6, T.think);
  const toStreet = ramp(now, T.chasing - 0.5, T.chasing);
  return (
    <Stage04>
      {toFire < 1 && (
        <g opacity={1 - toFire}>
          <Cam04 now={now} keys={[[0, 1.0, 960, 540]]}>
            <Trap now={now} />
          </Cam04>
          <rect width={1920} height={1080} fill={PAL.navy} opacity={0.5 * ramp(now, PART5_START, PART5_START + 0.5)} />
          <Card x={960} y={540} w={820} h={180} s={question} fill={PAL.navy}>
            <Txt y={22} t="WHAT SWITCHES IT OFF?" size={64} c={PAL.paper} />
          </Card>
        </g>
      )}
      {toFire > 0 && toBed < 1 && (
        <g opacity={toFire * (1 - toBed)}>
          <Cam04 now={now} worldW={SAVANNA_W} keys={[[T.root, 1.0, 1180, 540], [T.band, 1.08, 1180, 560], [T.dots, 1.1, 1450, 520], [T.vanish, 1.2, 1650, 480], [T.think, 1.3, 1750, 480]]}>
            <Campfire now={now} />
          </Cam04>
        </g>
      )}
      {toBed > 0 && toStreet < 1 && (
        <g opacity={toBed} transform={`translate(${-1920 * ease(toStreet)} 0)`}>
          <Cam04 now={now} keys={[[T.think, 1.0, 960, 540], [T.alone, 1.06, 1000, 560], [T.face, 1.0, 960, 540], [T.mistake, 1.06, 1000, 560], [T.notOnly, 1.0, 960, 540]]}>
            <Midnight now={now} />
          </Cam04>
        </g>
      )}
      {toStreet > 0 && (
        <g transform={`translate(${1920 * (1 - ease(toStreet))} 0)`}>
          <Cam04 now={now} worldW={STREET_W} keys={[[T.chasing, 1.0, 960, 540], [T.dog, 1.0, 960, 540], [T.barista, 1.04, 1100, 560], [T.y2014, 1.0, 1100, 540], [T.ancient, 1.0, 1150, 540]]}>
            <Cure now={now} />
          </Cam04>
        </g>
      )}
    </Stage04>
  );
};

export const BODY5_SFX: SfxCue[] = [
  { at: PART5_START + 0.4, name: "pop" },
  { at: T.root - 0.5, name: "whoosh-soft" },
  { at: T.stone, name: "pop" },
  { at: T.receipts, name: "pop" },
  { at: T.band, name: "click" },
  { at: T.dots - 0.3, name: "pop-small" },
  { at: T.appear, name: "click" },
  { at: T.vanish, name: "click" },
  { at: T.think - 0.6, name: "whoosh" },
  { at: T.seen, name: "notification" },
  { at: T.saw, name: "pop-small" },
  { at: T.chose, name: "pop-small" },
  { at: T.decide, name: "click" },
  { at: T.midnight, name: "ding" },
  { at: T.face, name: "pop" },
  { at: T.timestamp - 0.5, name: "pop" },
  { at: T.worst, name: "pop" },
  { at: T.cure, name: "click" },
  { at: T.notOnly + 0.3, name: "swipe" },
  { at: T.chasing - 0.5, name: "whoosh" },
  { at: T.wild, name: "ding" },
  { at: T.friend, name: "notification" },
  { at: T.family, name: "pop" },
  { at: T.dog, name: "woof" },
  { at: T.barista, name: "pop-small" },
  { at: T.barista + 0.6, name: "clink" },
  { at: T.small, name: "pop" },
  { at: T.y2014, name: "pop" },
  { at: T.smile, name: "pop-small" },
  { at: T.others, name: "pop-small" },
  { at: T.better, name: "ding" },
  { at: T.ancient, name: "pop-small" },
  { at: T.tribe - 0.6, name: "heavenly-shimmer" },
];
