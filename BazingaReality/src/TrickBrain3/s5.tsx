// S5 · 167.533–271.333 · Trick 1: the 2-Minute Gateway (HQ → EYE-OUT office → GLIDE hall/front door → park → MATCH)
// 167.5  S4's handshake frame; chapter tag; the #1 card flies off the board into the left eye; EYE-OUT to the office
// 170.2  Hero faces the desk; 175.3 an EFFORT TO START wall rises (178.6 turns dashed = imaginary)
// 182.2  the wall shrinks to a SPEED BUMP (184.3), Hero hops over it
// 186.7  2-MINUTE RULE; JAMES CLEAR walks in with ATOMIC HABITS; 194.8 "< 2 MIN" stopwatch
// 196.6  four swap cards flip on the office wall on their words; 214.0 RIDICULOUS stamp; 217.4 2 REASONS
// 218.8  reason 1 in a thought bubble: a tiny 2-min task tiptoes past the dozing guard Brain; 232.2 the barrier goes poof
// 237.2  reason 2: Hero kicks a ball, GLIDE with it to the hall; 243.4 GATEWAY HABIT archway
// 247.6  shoes on; 249.5 at the front door; it opens and Hero (and his Brain) walk out into the park
// 253.4  thought bubble: a page fills with one, two, three sentences; 260.4 EVERYTHING AT ONCE ✗ / 263.0 SHOWING UP ✓
// 264.4  HALF THE BATTLE; the Brain sits down (NOPE); 267.6 a dopamine candy dangles on a rod; the Brain wants it
// 270.2  MATCH: the candy swells to a flat MATCH_COLOR frame (HANDOFF.s5s6)
import React from "react";
import { Brain } from "../ExtremeWealth/lib/Brain";
import { ChapterTag, HandText, Stage, Stamp } from "../ExtremeWealth/lib/draw";
import { Figure } from "../ExtremeWealth/lib/Figure";
import { Stopwatch } from "../ExtremeWealth/lib/props5";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { BLUE, FLOOR_Y, GOLD, GREEN, INK, RED, SceneProps, TITLE_FONT, WHITE, ramp, useNow } from "../ExtremeWealth/lib/theme";
import { CamKey } from "../WhenYouDie/lib/camera";
import { Hero } from "../TrickBrain/lib/cast";
import { Poof, TitledBook } from "../TrickBrain/part1/props";
import { Archway, Barrier, BookPileArt, BrainHat, BrickWall, DishPileArt, LaptopDesk, NotesArt, OneDishArt, RoadArt, SentenceArt, ShoesArt, SpeedBump, StudyArt, TinyTask } from "../TrickBrain/part2/props";
import { Zzz } from "../TrickBrain/part5/props";
import { CamRef, Ball, Lbl, NameTag, Thought, Tick, ek, lerp, showAt } from "./props-b/kit";
import { Handshake, S45, ScreenC } from "./s4";
import { HANDOFF, MATCH_COLOR, SEQS } from "./seqs";
import { APT_W, Apartment } from "./sets/Apartment";
import { Candy, DefaultEyeView, HQ, HQ_CARDS, HQ_EYES, HQ_W } from "./sets/HQ";
import { EyeOut, MatchFill } from "./transitions";
import { SafeShot, circleOnScreen, screenPos, walk } from "./view";
import { at } from "./words";

const S = SEQS[4];
const HQ_PLAN = HANDOFF.s4s5.hq;

// ---------- beats ----------
const tT1 = at("trick number one", 167);
const tHard = at("hardest part", 170);
const tBuilds = at("builds up the effort", 170);
const tEffort = at("effort needed", 170);
const tHuge = at("huge imaginary", 170);
const tImag = at("imaginary wall", 170);
const tSmall = at("wall so small", 180);
const tBump = at("speed bump", 180);
const tRule = at("two minute rule a concept", 185);
const tJames = at("james clears", 185);
const tAtomic = at("atomic habits", 185);
const tSimple = at("insultingly simple", 190);
const tLess = at("less than two minutes", 190);
const CARDS = [
  { front: "WRITE A BOOK", back: "1 SENTENCE", t: at("write a book", 196), f: at("write one sentence", 196), x: 2760, y: 300 },
  { front: "CLEAN KITCHEN", back: "1 DISH", t: at("clean the entire", 196), f: at("put one dish", 196), x: 3130, y: 300 },
  { front: "RUN 3 MILES", back: "SHOES ON", t: at("run three miles", 196), f: at("put on your running", 196), x: 2760, y: 600 },
  { front: "STUDY", back: "OPEN NOTES", t: at("study for my exam", 196), f: at("open my notes", 196), x: 3130, y: 600 },
] as const;
const tRidic = at("ridiculous", 212);
const tWhy = at("thats why it works", 212);
const tTwo = at("two reasons", 212);
const tFirst = at("first it just", 218);
const tSlips = at("slips right past", 218);
const tThreat = at("feel threatening", 218);
const tDoc = at("opening a document", 218);
const tPush = at("mental pushback", 218);
const tGone = at("disappears", 228);
const tSecond = at("second it uses", 233);
const tObject = at("an object in motion", 233);
const tStays = at("stays in motion", 233);
const tGate = at("gateway habit", 240);
const tMoving = at("get you moving", 240);
const tShoes = at("put on your running shoes and", 246);
const tDoor = at("standing by the door", 246);
const tWalk = at("short walk", 246);
const tWritten = at("written one sentence", 253);
const tSent = at("one sentence you might", 253);
const tSecondW = at("a second", 255);
const tThird = at("a third", 256);
const tGoal = at("the goal isnt", 258);
const tAll = at("everything at once", 258);
const tShow = at("showing up", 258);
const tHalf = at("only half the battle", 264);
const tBattle = at("battle", 264);
const tNext = at("the next trick makes", 266);
const tWant = at("actually want", 266);
const MATCH_T = 270.2;
const MATCH_D = 0.75;

// ---------- transitions ----------
const EYE_T = tT1 + 1.15;
const EYE_D = 1.2;

// ---------- cameras ----------
const KA: CamKey[] = [
  [S.from, ...S45.cam],
  [S.from + 0.35, ...S45.cam],
  [EYE_T - 0.1, 1.45, 1080, 400],
];
const KB: CamKey[] = [
  [EYE_T, 1.2, 3150, 560],
  [tBuilds - 0.6, 1.18, 3120, 560],
  [tHuge, 1.2, 3150, 560],
  [tBump + 0.6, 1.2, 3260, 560],
  [tRule + 0.2, 1.2, 3560, 560],
  [tLess + 0.4, 1.22, 3600, 560],
  [CARDS[0].t - 0.1, 1.3, 2950, 460],
  [CARDS[2].t, 1.33, 2950, 440],
  [tRidic - 0.2, 1.3, 2970, 460],
  [tTwo - 0.6, 1.25, 3180, 520],
  [tFirst + 0.4, 1.1, 3150, 540],
  [tGone + 0.9, 1.12, 3120, 540],
  [tObject, 1.15, 3140, 560],
  [tStays + 1.4, 1.2, 2560, 560],
  [tGate - 0.3, 1.3, 2060, 580],
  [tMoving + 0.5, 1.3, 2000, 580],
  [tShoes + 0.3, 1.35, 1720, 600],
  [tWalk - 0.6, 1.38, 1560, 600],
  [tWritten - 0.2, 1.3, 760, 560],
  [tGoal, 1.3, 760, 560],
  [tShow + 0.2, 1.33, 730, 570],
  [tHalf + 0.6, 1.36, 700, 580],
  [tNext + 1.2, 1.5, 640, 600],
  [MATCH_T, 1.5, 640, 600],
];
const camB: CamRef = { keys: KB, worldW: APT_W };

// ---------- pieces ----------
// A swap card pinned to the wall (front -> back flip)
const WallCard: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly flip: number; readonly front: string; readonly back: string; readonly frontArt: React.ReactNode; readonly backArt: React.ReactNode }> = ({
  x,
  y,
  s,
  flip,
  front,
  back,
  frontArt,
  backArt,
}) => {
  if (s < 0.01) {
    return null;
  }
  const showBack = flip >= 0.5;
  const sx = Math.max(0.03, Math.abs(Math.cos(flip * Math.PI)));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`scale(${sx} 1)`}>
        <rect x={-280 + 10} y={-220 + 12} width={560} height={440} rx={26} fill={INK} stroke="none" opacity={0.8} />
        <rect x={-280} y={-220} width={560} height={440} rx={26} fill={showBack ? "#d3f9d8" : "#ffe3e3"} strokeWidth={9} />
        <text x={0} y={-150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={58} fill={showBack ? GREEN : RED} stroke="none">
          {showBack ? back : front}
        </text>
        <g transform="translate(0 50) scale(0.85)">{showBack ? backArt : frontArt}</g>
      </g>
      <circle cx={0} cy={-226} r={20} fill={showBack ? GREEN : RED} strokeWidth={6} />
    </g>
  );
};

const ShoesOn: React.FC<{ readonly x: number; readonly s: number; readonly pop: number }> = ({ x, s, pop }) =>
  pop < 0.01 ? null : (
    <g transform={`translate(${x} ${FLOOR_Y}) scale(${s * pop})`}>
      {[-38, 38].map((fx) => (
        <path key={fx} d={`M ${fx - 24} 3 L ${fx - 24} -14 Q ${fx - 10} -28 ${fx + 8} -20 Q ${fx + 32} -14 ${fx + 34} 3 Z`} fill="#ff3d5a" strokeWidth={4} />
      ))}
    </g>
  );

// Thought bubble 1: the tiny 2-minute task slips past the dozing guard (1920x1080 frame coords)
const SlipPast: React.FC<{ readonly now: number }> = ({ now }) => {
  const tw = walk(now, tSlips - 0.3, tThreat + 0.4, 380, 1330);
  const gone = now >= tGone;
  return (
    <g>
      <rect x={-100} y={-100} width={2120} height={1280} fill="#dff3ff" stroke="none" />
      <rect x={-100} y={FLOOR_Y} width={2120} height={300} fill="#9fd8b5" stroke="none" />
      {!gone && <Barrier x={760} open={0} label="RESISTANCE" />}
      <Poof x={1040} y={620} now={now} at={tGone} r={150} />
      <Brain x={520} y={FLOOR_Y} scale={0.85} mood="neutral" leftArm={10} rightArm={10} />
      <BrainHat x={520} y={FLOOR_Y} scale={0.85} kind="guard" />
      <g transform="translate(470 650)">
        <path d="M -40 -20 Q -20 -40 0 -20 M 20 -20 Q 40 -40 60 -20" stroke={INK} strokeWidth={8} />
      </g>
      <Zzz x={600} y={560} now={now} s={1.3} color="#6fb8ff" />
      <LaptopDesk x={1500} doc={ramp(now, tDoc + 0.4, tDoc + 1)} />
      <TinyTask x={tw.x} y={FLOOR_Y} s={1.5} walkPhase={tw.walkPhase} />
    </g>
  );
};

// Thought bubble 2: one sentence, then a second, then a third
const Pages: React.FC<{ readonly now: number }> = ({ now }) => {
  const lines = [
    { t: tSent - 0.1, text: "Once upon a time…" },
    { t: tSecondW, text: "…a hero went out." },
    { t: tThird, text: "…and kept going!" },
  ];
  return (
    <g>
      <rect x={-100} y={-100} width={2120} height={1280} fill="#fff1c4" stroke="none" />
      <rect x={430} y={150} width={1060} height={800} rx={20} fill={WHITE} strokeWidth={10} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M 500 ${380 + i * 150} L 1420 ${380 + i * 150}`} stroke="#c5e3ff" strokeWidth={6} />
      ))}
      {lines.map((l, i) => {
        const k = ramp(now, l.t, l.t + 0.7);
        return k <= 0 ? null : (
          <g key={l.text}>
            <defs>
              <clipPath id={`tb3s5pg${i}`}>
                <rect x={480} y={260 + i * 150} width={960 * k} height={140} />
              </clipPath>
            </defs>
            <g clipPath={`url(#tb3s5pg${i})`}>
              <HandText x={940} y={340 + i * 150} text={l.text} size={92} color={[BLUE, "#7b4bd6", GREEN][i]} />
            </g>
            <circle cx={380} cy={330 + i * 150} r={44 * Math.min(1, k * 2)} fill={GOLD} strokeWidth={6} />
            <text x={380} y={348 + i * 150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={52} fill={INK} stroke="none" opacity={k}>
              {i + 1}
            </text>
          </g>
        );
      })}
    </g>
  );
};

// Ball: kicked at tObject, rolls left at 200 px/s, rests by the front door, rolls out when it opens, stops in the park
const BALL_KICK = tObject - 0.1;
const DOOR_OPEN = tDoor + 0.5;
const ballX = (now: number) => {
  if (now < BALL_KICK) {
    return 3330;
  }
  const x = 3330 - 200 * (now - BALL_KICK);
  if (now < DOOR_OPEN) {
    return Math.max(1660, x);
  }
  return Math.max(260, 1660 - 420 * (now - DOOR_OPEN) * (1 - 0.12 * (now - DOOR_OPEN)));
};

// Hero's path (x, walkPhase, facing)
const heroAt = (now: number) => {
  if (now < tBump + 1.0) {
    return { x: 2780, walkPhase: undefined, facing: 1 as const };
  }
  if (now < tBump + 2.6) {
    const w = walk(now, tBump + 1.0, tBump + 2.6, 2780, 3420);
    return { ...w, facing: 1 as const };
  }
  if (now < tObject + 2.2) {
    return { x: 3420, walkPhase: undefined, facing: -1 as const };
  }
  if (now < tDoor + 0.2) {
    const w = walk(now, tObject + 2.2, tDoor + 0.2, 3420, 1700);
    return { ...w, facing: -1 as const };
  }
  if (now < DOOR_OPEN + 0.2) {
    return { x: 1700, walkPhase: undefined, facing: -1 as const };
  }
  const w = walk(now, DOOR_OPEN + 0.2, tWritten - 0.1, 1700, 820);
  return { ...w, facing: -1 as const };
};
// hop over the speed bump at x 3250
const WALL_X = 3010;
const hop = (x: number) => (Math.abs(x - WALL_X) < 120 ? -60 * Math.cos(((x - WALL_X) / 120) * (Math.PI / 2)) : 0);

// The Brain follows Hero out of the hall into the park
const BRAIN_POP = tShoes + 0.25;
const brainAt = (now: number) => walk(now, DOOR_OPEN + 0.1, tWritten + 0.2, 1420, 470);

// candy on the rod (world)
const CANDY_POS = { x: 430, y: 670, r: 42 };

const office = (now: number) => {
  const wallH = 600 * ek(now, tBuilds, tHuge + 0.3) * (1 - ek(now, tSmall - 0.1, tBump));
  const bump = showAt(now, tBump - 0.1);
  const h = heroAt(now);
  const b = brainAt(now);
  const showBrain = now > BRAIN_POP;
  const jcWalkIn = walk(now, tRule - 0.4, tJames - 0.1, 4420, 3990);
  const jcOut = walk(now, CARDS[0].t - 0.9, CARDS[0].t + 1.0, 3990, 4500);
  const jcX = now < CARDS[0].t - 0.9 ? jcWalkIn.x : jcOut.x;
  const jcPhase = now < CARDS[0].t - 0.9 ? jcWalkIn.walkPhase : jcOut.walkPhase;
  const book = showAt(now, tAtomic - 0.2);
  const watch = showAt(now, tSimple + 0.3, CARDS[0].t - 0.3);
  const thought1 = showAt(now, tFirst + 0.1, tSecond - 0.4);
  const thought2 = showAt(now, tWritten - 0.2, tGoal - 0.1);
  const gate = showAt(now, tGate - 0.4);
  const sit = ek(now, tBattle, tBattle + 0.4) * (1 - ek(now, tWant - 0.1, tWant + 0.3));
  const rod = ek(now, tNext + 0.3, tNext + 1.0);
  const exp =
    now < tHard
      ? "neutral"
      : now < tBump
        ? "worried"
        : now < tRidic
          ? "happy"
          : now < tTwo
            ? "grin"
            : now < tHalf
              ? "happy"
              : now < tNext
                ? "worried"
                : "smug";
  const rodHandX = 820 - 1.7 * (40 + 95 * Math.sin((100 * Math.PI) / 180));
  const rodHandY = FLOOR_Y + 1.7 * (-195 + 95 * Math.cos((100 * Math.PI) / 180));
  const tipX = lerp(rodHandX - 20, CANDY_POS.x, rod);
  const tipY = lerp(rodHandY - 40, 480, rod);
  const candyY = lerp(rodHandY + 40, CANDY_POS.y, rod) + Math.sin(now * 3) * 8 * rod;
  return (
    <Apartment now={now} clock={11.5} frontDoor={ek(now, DOOR_OPEN - 0.3, DOOR_OPEN + 0.3)}>
      {/* wall cards */}
      {CARDS.map((c, i) => (
        <WallCard
          key={c.front}
          x={c.x}
          y={c.y}
          s={0.6 * showAt(now, c.t, tTwo - 0.5)}
          flip={ramp(now, c.f - 0.25, c.f + 0.25)}
          front={c.front}
          back={c.back}
          frontArt={[<BookPileArt key={0} />, <DishPileArt key={1} now={now} />, <RoadArt key={2} />, <StudyArt key={3} />][i]}
          backArt={[
            <SentenceArt key={0} progress={ramp(now, c.f, c.f + 0.8)} />,
            <OneDishArt key={1} drop={ramp(now, c.f, c.f + 0.6)} />,
            <ShoesArt key={2} />,
            <NotesArt key={3} open={ramp(now, c.f, c.f + 0.6)} />,
          ][i]}
        />
      ))}
      {now < tRidic + 3.4 && now > tRidic - 0.1 && (
        <g opacity={1 - ramp(now, tTwo - 0.6, tTwo - 0.3)}>
          <Stamp now={now} at={tRidic} x={2945} y={450} text="RIDICULOUS" size={74} rotate={-9} />
        </g>
      )}
      {/* the wall and the speed bump */}
      <BrickWall x={WALL_X} w={220} h={wallH} ghost={ramp(now, tImag, tImag + 0.5)} id="tb3s5wall" />
      <SpeedBump x={WALL_X} s={bump * 0.8} />
      {/* the gateway arch */}
      {gate > 0.01 && (
        <g transform={`translate(2060 ${FLOOR_Y}) scale(${gate}) translate(-2060 ${-FLOOR_Y})`}>
          <Archway x={2060} glow={0.6 + 0.4 * Math.sin(now * 3)} label="GATEWAY HABIT" />
        </g>
      )}
      {/* James Clear */}
      {now > tRule - 0.4 && now < CARDS[0].t + 1.0 && (
        <Figure
          x={jcX}
          y={FLOOR_Y}
          scale={1.6}
          shirt="#ff8a3d"
          hair="short"
          hairColor="#2b2b2b"
          facing={-1}
          expression="happy"
          walkPhase={jcPhase}
          rightArm={book > 0.01 ? 70 : 20}
          rightItem={book > 0.01 ? <TitledBook x={10} y={-30} s={0.55 * book} title={"ATOMIC\nHABITS"} color={GOLD} rot={8} /> : undefined}
        />
      )}
      {watch > 0.01 && <Stopwatch x={3700} y={235} s={0.55 * watch} t={(now - tSimple) * 0.35} />}
      {/* ball */}
      {now > BALL_KICK - 0.5 && <Ball x={ballX(now)} y={FLOOR_Y - 44} rot={-(3330 - ballX(now)) * 1.3} />}
      {/* the Brain (follows from the hall) */}
      {showBrain && (
        <Brain
          x={b.x}
          y={FLOOR_Y + 40 * sit}
          scale={0.8 * Math.min(1, showAt(now, BRAIN_POP))}
          walkPhase={sit > 0 ? undefined : b.walkPhase}
          mood={now > tWant ? "happy" : now > tBattle ? "worried" : "happy"}
          leftArm={now > tWant ? 120 : sit > 0.5 ? 5 : 35}
          rightArm={now > tWant ? 120 : sit > 0.5 ? 5 : 35}
          lookX={now > tNext ? 0.4 : -0.6}
          lookY={now > tNext ? 0.5 : 0}
        />
      )}
      <Poof x={1420} y={760} now={now} at={BRAIN_POP} r={110} color="#ffd6ec" />
      {/* rod + candy */}
      {rod > 0.01 && (
        <g>
          <path d={`M ${rodHandX} ${rodHandY} L ${tipX} ${tipY}`} stroke="#7a4a2b" strokeWidth={10} />
          <path d={`M ${tipX} ${tipY} L ${tipX} ${candyY}`} stroke={INK} strokeWidth={3} />
          <Candy x={tipX} y={candyY} r={CANDY_POS.r * Math.min(1, rod * 1.5)} />
        </g>
      )}
      {/* Hero */}
      <g transform={`translate(0 ${now < tBump + 2.6 ? hop(h.x) : 0})`}>
        <Hero
          x={h.x}
          y={FLOOR_Y}
          scale={1.7}
          facing={h.facing}
          walkPhase={h.walkPhase}
          expression={exp}
          leftArm={rod > 0.01 ? 100 : now > tTwo - 0.2 && now < tFirst + 0.6 ? 150 : 15}
          rightArm={15}
        />
      </g>
      <ShoesOn x={h.x} s={1.7} pop={showAt(now, tShoes + 0.6)} />
      {/* labels */}
      <Lbl now={now} cam={camB} x={WALL_X} y={260} text="EFFORT TO START" at={tEffort} until={tSmall + 0.4} bg={RED} color={WHITE} size={54} />
      <Lbl now={now} cam={camB} x={WALL_X} y={835} text="SPEED BUMP" at={tBump} until={tBump + 1.1} bg={GOLD} size={46} rot={2} />
      <Lbl now={now} cam={camB} x={3330} y={200} text="2-MINUTE RULE" at={tRule} until={tSimple + 0.1} bg={GREEN} color={WHITE} size={56} />
      <NameTag now={now} cam={camB} x={4040} y={300} name="JAMES CLEAR" sub="author, Atomic Habits" at={tJames} until={CARDS[0].t - 0.9} />
      <Lbl now={now} cam={camB} x={3700} y={405} text="< 2 MIN" at={tLess} until={CARDS[0].t - 0.3} bg={GREEN} color={WHITE} size={52} />
      <Lbl now={now} cam={camB} x={3330} y={250} text="2 REASONS" at={tTwo} until={tFirst + 0.6} bg={GOLD} size={60} />
      <Thought x={2950} y={390} w={720} h={380} tx={3330} ty={460} s={thought1} view={{ cx: 960, cy: 700, k: 0.55 }}>
        <SlipPast now={now} />
      </Thought>
      <Lbl now={now} cam={camB} x={ballX(now)} y={760} text="STAYS IN MOTION" at={tStays} until={tGate - 0.6} bg={"#ff6b3d"} color={WHITE} size={46} rot={0} />
      <Thought x={400} y={440} w={500} h={260} tx={760} ty={480} s={thought2} view={{ cx: 960, cy: 520, k: 0.36 }}>
        <Pages now={now} />
      </Thought>
      <Lbl now={now} cam={camB} x={430} y={300} text="EVERYTHING AT ONCE" at={tAll} until={tShow - 0.2} bg={"#adb5bd"} size={44} rot={-2} />
      {now > tAll + 0.5 && now < tShow + 0.1 && <Tick x={720} y={260} s={showAt(now, tAll + 0.5, tShow - 0.2)} ok={false} />}
      <Lbl now={now} cam={camB} x={560} y={300} text="SHOWING UP" at={tShow} until={tHalf + 0.2} bg={GREEN} color={WHITE} size={66} />
      <Lbl now={now} cam={camB} x={560} y={300} text="HALF THE BATTLE" at={tHalf + 0.3} until={tNext + 0.2} bg={GOLD} size={58} />
      <Lbl now={now} cam={camB} x={250} y={700} text="NOPE" at={tBattle + 0.2} until={tWant - 0.2} bg={RED} color={WHITE} size={50} rot={-6} />
    </Apartment>
  );
};

const officeB = (now: number) => (
  <SafeShot now={now} keys={KB} worldW={APT_W}>
    {office(now)}
  </SafeShot>
);

// HQ (first ~1.2 s): S4's handshake, the #1 card flies into the left eye
const hqA = (now: number) => {
  const fly = ramp(now, S.from + 0.35, EYE_T - 0.05);
  const c0 = HQ_CARDS[0];
  const fx = lerp(c0.x, HQ_EYES.left.x, fly);
  const fy = lerp(c0.y, HQ_EYES.left.y, fly) - Math.sin(fly * Math.PI) * 120;
  const eyeBlend = ramp(now, S.from + 0.35, S.from + 0.85);
  const eyeViewNode =
    eyeBlend <= 0 ? undefined : eyeBlend >= 1 ? officeB(Math.max(now, EYE_T)) : (
      <g>
        <DefaultEyeView />
        <g opacity={eyeBlend}>{officeB(Math.max(now, EYE_T))}</g>
      </g>
    );
  return (
    <SafeShot now={now} keys={KA} worldW={HQ_W}>
      <HQ now={now} {...HQ_PLAN} screen={<ScreenC now={now} />} cards={[{ shown: now > S.from + 0.35 ? 0 : 1 }]} eyeView={eyeViewNode} eyeBlur={4}>
        <Handshake now={now} gears={1 - ramp(now, S.from + 0.3, S.from + 0.8)} />
        {now > S.from + 0.35 && fly < 1 && (
          <g transform={`translate(${fx} ${fy}) rotate(${fly * 360}) scale(${1.1 - 0.8 * fly})`}>
            <rect x={-110} y={-95} width={220} height={190} rx={20} fill={WHITE} strokeWidth={7} />
            <rect x={-98} y={-83} width={196} height={42} rx={10} fill={GREEN} strokeWidth={4} />
            <text x={0} y={-50} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={WHITE} stroke="none">
              #1
            </text>
            <text x={0} y={60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={GREEN} stroke="none">
              SHRINK IT
            </text>
          </g>
        )}
      </HQ>
    </SafeShot>
  );
};

export const S5: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  let body: React.ReactNode;
  if (now < EYE_T) {
    body = hqA(now);
  } else if (now < EYE_T + EYE_D) {
    body = <EyeOut now={now} start={EYE_T} dur={EYE_D} eye={circleOnScreen(KA, now, HQ_EYES.left, HQ_W)} inside={hqA(now)} outside={officeB(now)} />;
  } else if (now < MATCH_T) {
    body = officeB(now);
  } else {
    const p = screenPos(KB, MATCH_T, CANDY_POS.x, CANDY_POS.y + 0, APT_W);
    body = <MatchFill now={now} start={MATCH_T} dur={MATCH_D} x={p.x} y={p.y} r0={CANDY_POS.r * p.zoom} color={MATCH_COLOR} from={officeB(now)} />;
  }
  return (
    <Stage>
      {body}
      <ChapterTag now={now} at={EYE_T + 0.25} label="TRICK #1: THE 2-MINUTE GATEWAY" color={GREEN} hold={3.4} />
    </Stage>
  );
};

export const S5_SFX: SfxCue[] = [
  { at: EYE_T + 0.25, name: "swipe" },
  { at: S.from + 0.4, name: "whoosh-soft" },
  { at: EYE_T, name: "whoosh-soft" },
  { at: tHard, name: "pop-small" },
  { at: tBuilds + 0.2, name: "rumble-synth", len: 2.6 },
  { at: tEffort + 0.05, name: "pop" },
  { at: tImag, name: "sparkle-synth" },
  { at: tSmall, name: "power-down" },
  { at: tBump, name: "pop" },
  { at: tBump + 1.0, name: "boing" },
  { at: tRule, name: "ding" },
  { at: tRule + 0.4, name: "footsteps", len: 1.2 },
  { at: tJames, name: "pop" },
  { at: tAtomic, name: "pop-small" },
  { at: tSimple + 0.3, name: "pop-small" },
  { at: tSimple + 0.6, name: "clock-tick", len: 2.5 },
  { at: tLess, name: "ding" },
  { at: CARDS[0].t - 0.4, name: "whoosh-soft" },
  ...CARDS.flatMap((c) => [
    { at: c.t + 0.02, name: "pop" as const },
    { at: c.f - 0.2, name: "swipe" as const },
    { at: c.f + 0.3, name: "ding" as const },
  ]),
  { at: tRidic, name: "slam" },
  { at: tWhy, name: "pop-small" },
  { at: tTwo, name: "pop" },
  { at: tFirst + 0.1, name: "pop" },
  { at: tSlips, name: "footsteps", len: 2.5 },
  { at: tThreat, name: "snore-synth", len: 1.6 },
  { at: tDoc + 0.4, name: "click" },
  { at: tPush, name: "whoosh-soft" },
  { at: tGone, name: "pop" },
  { at: tSecond - 0.4, name: "pop-small" },
  { at: BALL_KICK, name: "bonk" },
  { at: tStays, name: "pop" },
  { at: tStays + 1.2, name: "whoosh-soft" },
  { at: tGate - 0.4, name: "heavenly-shimmer" },
  { at: tMoving, name: "footsteps", len: 1.6 },
  { at: tShoes + 0.6, name: "pop" },
  { at: tDoor, name: "bonk", gain: 0.7 },
  { at: DOOR_OPEN - 0.3, name: "door-light" },
  { at: DOOR_OPEN + 0.5, name: "whoosh-soft" },
  { at: tWritten - 0.2, name: "pop" },
  { at: tSent, name: "marker", len: 0.8 },
  { at: tSecondW, name: "marker", len: 0.8 },
  { at: tThird, name: "marker", len: 0.8 },
  { at: tAll, name: "pop-small" },
  { at: tAll + 0.5, name: "buzzer-wrong", gain: 0.6 },
  { at: tShow, name: "ding" },
  { at: tHalf + 0.3, name: "pop" },
  { at: tBattle + 0.1, name: "thud-synth" },
  { at: tNext + 0.3, name: "whoosh-soft" },
  { at: tNext + 1.0, name: "candy-jar" },
  { at: tWant, name: "sparkle-synth" },
  { at: MATCH_T, name: "pop" },
  { at: MATCH_T + 0.4, name: "whoosh" },
];
