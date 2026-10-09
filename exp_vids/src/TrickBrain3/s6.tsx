// S6 · 271.333–370.867 · Trick 2: Temptation Bundling (MATCH → HQ → EYE-OUT → GLIDE through 4 rooms)
// Starts on HANDOFF.s5s6: flat MATCH_COLOR (#ff3d9a), MatchFill reveal into HQ vending machine
// Ends on HANDOFF.s6s7: apartment [1, 4910, 540], rearrange = 1, ZERO MOTIVATION storm cloud, Hero at 4660
import React from "react";
import { Brain } from "../ExtremeWealth/lib/Brain";
import { ChapterTag, Stage } from "../ExtremeWealth/lib/draw";
import { Figure } from "../ExtremeWealth/lib/Figure";
import { StormCloud } from "../ExtremeWealth/lib/props2";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { FLOOR_Y, GOLD, GREEN, INK, PURPLE, RED, SceneProps, TITLE_FONT, WHITE, popAt, ramp, useNow } from "../ExtremeWealth/lib/theme";
import { CamKey } from "../WhenYouDie/lib/camera";
import { Hero } from "../TrickBrain/lib/cast";
import {
  Bow,
  BrainBonnet,
  Cage,
  Chain,
  CupidWings,
  DopamineOrb,
  FoldedPile,
  Headphones,
  Heart,
  ListBoard,
  Padlock,
  PairBanner,
  Shirt,
  TaskCard,
  WashingMachine,
  Whiteboard,
} from "../TrickBrain/part3/props";
import { CamRef, Lbl, NameTag, VENDING_WINDOW, VendingMachine, ek, lerp, showAt } from "./props-b/kit";
import { HANDOFF, MATCH_COLOR, SEQS } from "./seqs";
import { APT_W, Apartment, LIVING, OFFICE } from "./sets/Apartment";
import { HQ, HQ_EYES, HQ_W } from "./sets/HQ";
import { EyeOut, MatchFill } from "./transitions";
import { SafeShot, circleOnScreen, walk } from "./view";
import { at } from "./words";

const S = SEQS[5];
const H67 = HANDOFF.s6s7;
const HQ_PLAN = HANDOFF.s4s5.hq;

// ---------- beat times (always search from S.from) ----------
const tChap = S.from + 0.35; // 271.68
const tHack = at("hack your reward", S.from); // 272.25
const tFiend = at("dopamine fiend", S.from); // 275.99
const tSugar = at("sugar high", S.from); // 277.50
const tCraving = at("craving", S.from); // 278.50
const tHard = at("hard work", S.from); // 283.49
const tDelayed = at("delayed reward", S.from); // 284.50
const tDistract = at("distractions", S.from); // 286.00
const tHit = at("instant hit", S.from); // 287.00
const tPairs = at("pairs something", S.from); // 288.66
const tWant = at("want to do", S.from); // 292.00
const tNeed = at("need to do", S.from); // 294.00
const tMilkman = at("katherine milkman", S.from); // 297.00
const tRule = at("simple rule", S.from); // 303.80
const tOnly = at("only get the fun", S.from); // 304.50

// Transitions
const REVEAL_T = S.from; // 271.333
const REVEAL_D = 0.8;
const EYE_T = at("heres what this looks", S.from); // 308.87
const EYE_D = 1.2;

// Apartment glide beats
const tPodcast = at("podcast", S.from); // 311.50
const tLaundry = at("laundry", S.from); // 313.50
const tEpisode = at("next episode", S.from); // 315.50
const tTreadmill = at("treadmill", S.from); // 317.50
const tCoffee = at("seven dollar coffee", S.from); // 320.00
const tEmails = at("emails", S.from); // 323.00
const tInstagram = at("instagram", S.from); // 325.00
const tMeditated = at("meditated", S.from); // 327.50

// Hostage, Ticket, Matchmaker beats
const tHostage = at("dopamine hostage", S.from); // 329.50
const tGetsDone = at("work gets done", S.from); // 332.00
const tTicket = at("ticket", S.from); // 336.50
const tPleasure = at("pleasure", S.from); // 338.00
const tAssociate = at("associate the hard", S.from); // 342.00
const tGoodFeeling = at("good feeling", S.from); // 344.00
const tTwoLists = at("two lists", S.from); // 348.50
const tGuilty = at("guilty pleasures", S.from); // 350.50
const tPuttingOff = at("putting off", S.from); // 354.00
const tMatchmaker = at("matchmaker", S.from); // 357.00
const tTreat = at("feel like a treat", S.from); // 360.00

// Teaser / end beats
const tBribery = at("bribery works", S.from); // 362.03
const tZeroMotiv = at("zero motivation", S.from); // 365.00
const tChanges = at("changes your room", S.from); // 368.00

// ---------- Cameras ----------
// KA: Inside HQ (271.33 to 308.87)
const KA: CamKey[] = [
  [S.from, 1.32, 1720, 580],
  [S.from + 0.35, 1.32, 1720, 580],
  [tFiend, 1.35, 1680, 590],
  [tSugar + 1.2, 1.35, 1650, 590],
  [tHard - 0.6, 1.4, 1300, 600],
  [tHit + 0.4, 1.4, 1300, 600],
  [tPairs - 0.2, 1.35, 1200, 580],
  [tMilkman - 0.5, 1.25, 980, 560],
  [tRule + 1.2, 1.25, 980, 560],
  [EYE_T - 0.8, 1.45, 1080, 380],
  [EYE_T, 1.45, 1080, 380],
];

// KB: Apartment GLIDE through 4 rooms (308.87 to 328.68)
const KB: CamKey[] = [
  [EYE_T, 1.3, 2020, 580],
  [EYE_T + 0.35, 1.3, 2020, 580],
  [tLaundry + 0.5, 1.3, 2020, 580],
  [tEpisode - 0.2, 1.3, 3280, 570],
  [tTreadmill + 0.5, 1.3, 3280, 570],
  [tCoffee - 0.2, 1.25, 4720, 570],
  [tEmails + 0.5, 1.25, 4720, 570],
  [tInstagram - 0.2, 1.25, 6080, 570],
  [tMeditated + 0.8, 1.25, 6080, 570],
];

// KC: Living room / Wide apartment -> Hostage, Ticket, Lists, Cupid, Kitchen (328.68 to 370.87)
const KC: CamKey[] = [
  [tMeditated + 0.8, 1.3, 5950, 570],
  [tHostage, 1.32, 5950, 570],
  [tTicket, 1.32, 5950, 570],
  [tAssociate, 1.22, 5950, 550],
  [tTwoLists - 0.3, 1.08, 5950, 540],
  [tMatchmaker, 1.08, 5950, 540],
  [tTreat + 0.5, 1.08, 5950, 540],
  [tBribery + 0.4, 1.05, 5400, 540],
  [tZeroMotiv - 0.3, 1.0, 4910, 540],
  [S.to - 0.35, 1.0, 4910, 540],
  [S.to, 1.0, 4910, 540],
];

const camA: CamRef = { keys: KA, worldW: HQ_W };
const camC: CamRef = { keys: KC, worldW: APT_W };

// ---------- HQ Pieces ----------

// HQ Big Screen: 2 Lanes (Hard Work vs Distraction) or Puzzle (Want + Need)
const HqScreenContent: React.FC<{ readonly now: number }> = ({ now }) => {
  if (now < tPairs - 0.2) {
    // Two lanes
    const hitScale = popAt(now, tHit);
    return (
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill="#181c3b" stroke="none" />
        {/* Left lane: Hard Work */}
        <rect x={60} y={60} width={870} height={960} rx={24} fill="#232952" strokeWidth={6} />
        <text x={495} y={160} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={70} fill="#7ff5e6" stroke="none">
          HARD WORK
        </text>
        <path d="M 495 240 L 495 820" stroke="#4a5585" strokeWidth={8} strokeDasharray="20 20" />
        <g transform="translate(495 300)">
          <polygon points="0,-45 13,-14 45,-14 20,6 29,38 0,18 -29,38 -20,6 -45,-14 -13,-14" fill={GOLD} stroke="#1b1b1b" strokeWidth={5} />
        </g>
        <rect x={245} y={850} width={500} height={90} rx={20} fill="#374175" strokeWidth={5} />
        <text x={495} y={910} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={WHITE} stroke="none">
          DELAYED REWARD
        </text>

        {/* Right lane: Distraction */}
        <rect x={990} y={60} width={870} height={960} rx={24} fill="#3b1d3a" strokeWidth={6} />
        <text x={1425} y={160} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={70} fill="#ff7ad9" stroke="none">
          DISTRACTION
        </text>
        <g transform={`translate(1425 480) scale(${1 + 0.15 * Math.sin(now * 6)})`}>
          <rect x={-160} y={-100} width={320} height={200} rx={30} fill={RED} strokeWidth={8} />
          <path d="M -70 20 C -110 -20 -90 -60 -50 -40 C -10 -60 10 -20 -30 20 Z" fill={WHITE} stroke="none" transform="translate(20 0) scale(1.3)" />
          <text x={50} y={24} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={80} fill={WHITE} stroke="none">
            +1
          </text>
        </g>
        {hitScale > 0.01 && (
          <g transform={`translate(1425 895) scale(${hitScale})`}>
            <rect x={-260} y={-45} width={520} height={90} rx={20} fill={GOLD} strokeWidth={6} />
            <text x={0} y={15} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill={INK} stroke="none">
              INSTANT HIT!
            </text>
          </g>
        )}
      </g>
    );
  }

  // Puzzle pieces clicking: WANT + NEED
  const clickT = tWant + 1.2;
  const clickK = ek(now, tWant, clickT);
  const leftX = lerp(200, 780, clickK);
  const rightX = lerp(1720, 1140, clickK);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#1a254d" stroke="none" />
      <text x={960} y={170} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={90} fill={GOLD} stroke="none">
        TEMPTATION BUNDLING
      </text>

      {/* Piece 1: WANT (pink/purple) */}
      <g transform={`translate(${leftX} 560)`}>
        <path d="M -260 -180 L 160 -180 L 160 -60 A 60 60 0 0 1 160 60 L 160 180 L -260 180 Z" fill="#ff4f9a" strokeWidth={10} stroke="#1b1b1b" />
        <text x={-50} y={25} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={84} fill={WHITE} stroke={INK} strokeWidth={8} paintOrder="stroke">
          WANT
        </text>
      </g>

      {/* Piece 2: NEED (teal/green) */}
      <g transform={`translate(${rightX} 560)`}>
        <path d="M -160 -180 L 260 -180 L 260 180 L -160 180 L -160 60 A 60 60 0 0 0 -160 -60 Z" fill="#20c997" strokeWidth={10} stroke="#1b1b1b" />
        <text x={50} y={25} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={84} fill={WHITE} stroke={INK} strokeWidth={8} paintOrder="stroke">
          NEED
        </text>
      </g>

      {now > clickT && (
        <g transform="translate(960 900)">
          <rect x={-240} y={-45} width={480} height={90} rx={22} fill={WHITE} strokeWidth={7} />
          <text x={0} y={16} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={52} fill={INK} stroke="none">
            PERFECT PAIR ✓
          </text>
        </g>
      )}
    </g>
  );
};

// Katherine Milkman & Whiteboard
const MilkmanScene: React.FC<{ readonly now: number }> = ({ now }) => {
  if (now < tMilkman - 0.4) {
    return null;
  }
  const chainProg = ramp(now, tRule - 0.2, tRule + 0.6);
  const lockPop = showAt(now, tRule + 0.4);
  return (
    <g>
      {/* Whiteboard at x=980 */}
      <Whiteboard x={980} y={540} w={640} h={400} />
      {/* Text on whiteboard */}
      <g transform="translate(980 430)">
        <text x={-180} y={15} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill="#ff3b81" stroke="none">
          FUN
        </text>
        <text x={180} y={15} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill="#3b5bdb" stroke="none">
          BORING
        </text>
      </g>
      {/* Chain + Padlock linking them */}
      <Chain x1={880} x2={1080} y={490} progress={chainProg} color="#5b6472" />
      <Padlock x={980} y={490} s={0.7 * lockPop} open={0} color={GOLD} />

      {/* Katherine Milkman figure standing at x=640 */}
      <Figure
        x={640}
        y={FLOOR_Y}
        scale={1.55}
        hair="bun"
        hairColor="#4a2e18"
        shirt="#4dabf7"
        facing={1}
        expression="happy"
        rightArm={80}
        leftArm={20}
      />
      <NameTag now={now} cam={camA} x={640} y={350} name="KATHERINE MILKMAN" sub="behavioral economist" at={tMilkman} until={EYE_T - 0.4} color="#3b5bdb" />
      <Lbl now={now} cam={camA} x={980} y={670} text="ONLY WHILE" at={tOnly} until={EYE_T - 0.3} bg={GOLD} color={INK} size={60} rot={-2} />
    </g>
  );
};

// HQ Scene (starts with reveal from candy, ends at EYE_T)
const sceneA = (now: number, eyeView?: React.ReactNode) => {
  const vendX = 1750;
  // Brain bouncing eagerly toward vending machine as sugar-high toddler
  const bounce = now < tHard ? Math.abs(Math.sin((now - S.from) * 9)) * 38 : 0;
  const brainX = now >= tHard - 0.5 ? 1640 : 1460;
  const candyGlow = 0.7 + 0.3 * Math.sin(now * 8);
  return (
    <HQ now={now} {...HQ_PLAN} screen={<HqScreenContent now={now} />} eyeView={eyeView} eyeBlur={4}>
      {/* Vending machine */}
      <VendingMachine x={vendX} now={now} s={1.05} glow={candyGlow}>
        {/* Glowing candy inside window */}
        <DopamineOrb id="s6vendcandy" x={VENDING_WINDOW.dx} y={VENDING_WINDOW.dy} s={0.45} now={now} glow={candyGlow} />
      </VendingMachine>

      {/* Toddler Brain with bonnet */}
      <g transform={`translate(0 ${-bounce})`}>
        <Brain
          x={brainX}
          y={FLOOR_Y}
          scale={0.95}
          mood={now < tHard ? "happy" : "neutral"}
          lookX={now >= tHard - 0.5 ? -1 : 1}
          rightArm={now < tSugar ? 80 : now >= tHard - 0.5 ? 20 : 140}
          leftArm={now < tSugar ? 50 : now >= tHard - 0.5 ? 20 : 140}
        />
        <BrainBonnet x={brainX} y={FLOOR_Y} s={0.95} pop={1} />
      </g>

      {/* Whiteboard with Katherine Milkman */}
      <MilkmanScene now={now} />

      {/* Pop labels in HQ */}
      <Lbl now={now} cam={camA} x={1460} y={420} text="DOPAMINE FIEND" at={tFiend} until={tHard - 0.4} bg={GOLD} size={54} rot={3} />
    </HQ>
  );
};

// ---------- Apartment Scene (Glide through 4 rooms + Hostage / Lists) ----------

const sceneApt = (now: number) => {
  // Room 1: Hall / Laundry (310.4–314.4)
  const isLaundry = now >= 309.0 && now < 315.0;
  const spin = (now * 360) % 360;

  // Room 2: Office / Treadmill (314.5–318.5)
  const isOffice = now >= 314.5 && now < 319.0;

  // Room 3: Kitchen / Coffee + Emails (318.6–323.8)
  const isKitchen = now >= 318.6 && now < 324.0;

  // Room 4: Living / Meditation -> Instagram (324.0–328.6)
  const isLivingMed = now >= 324.0 && now < 328.68;

  // Part 3: Hostage / Ticket / Lists / Cupid (328.68 to end)
  const isHostagePart = now >= 328.68;

  // Rearrange animation for ending (368.1 to 370.87)
  const rearrangeVal = ramp(now, 368.1, 369.6);

  // StormCloud pop-in at 366.2
  const cloudPop = ramp(now, 366.2, 367.4);

  // Hero position during the scenes
  let heroX = 2020;
  let heroFacing: 1 | -1 = 1;
  let heroExp: "happy" | "neutral" | "grin" | "worried" | "smug" = "happy";
  let heroSitting = false;

  if (isLaundry) {
    heroX = 2120;
    heroFacing = -1;
    heroExp = "happy";
  } else if (isOffice) {
    heroX = 3200;
    heroFacing = 1;
    heroExp = "grin";
  } else if (isKitchen) {
    heroX = 4660;
    heroFacing = 1;
    heroExp = "happy";
  } else if (isLivingMed) {
    heroX = 5950;
    heroFacing = 1;
    heroExp = "neutral";
    heroSitting = true;
  } else {
    // 328.68+ : Hero stands at 5950, then walks to 4660 at 362.0..365.5
    if (now < 362.0) {
      heroX = 5950;
      heroFacing = -1;
      heroExp = "smug";
    } else {
      const walkProgress = walk(now, 362.0, 365.5, 5950, 4660);
      heroX = walkProgress.x;
      heroFacing = 1;
      heroExp = now >= 366.0 ? "neutral" : "happy";
    }
  }

  // Golden ticket flip
  const ticketFlip = ramp(now, tTicket, tTicket + 0.6);

  // Lists highlight
  const hlPleasures = [
    ramp(now, 356.5, 357.0),
    ramp(now, 357.2, 357.7),
    ramp(now, 357.9, 358.4),
    ramp(now, 358.6, 359.1),
  ];
  const hlTasks = [
    ramp(now, 356.5, 357.0),
    ramp(now, 357.2, 357.7),
    ramp(now, 357.9, 358.4),
    ramp(now, 358.6, 359.1),
  ];

  return (
    <Apartment now={now} clock={11.75} rearrange={rearrangeVal}>
      {/* Room 1: Laundry props in hall */}
      <WashingMachine x={1860} spin={spin} />
      <FoldedPile x={1700} n={4} />

      {/* Room 2: Office monitor showing TV episode */}
      <g transform={`translate(${OFFICE.deskX - 380} ${OFFICE.deskTop - 240})`}>
        <rect x={-120} y={-70} width={240} height={140} rx={12} fill="#141829" strokeWidth={5} />
        <rect x={-110} y={-60} width={220} height={110} rx={8} fill="#3b2d54" stroke="none" />
        <text x={0} y={5} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={GOLD} stroke="none">
          EPISODE 4
        </text>
      </g>

      {/* Room 3: Kitchen fancy coffee & laptop */}
      <g transform="translate(4880 570)">
        {/* Coffee cup */}
        <rect x={-20} y={-50} width={40} height={50} rx={6} fill="#d97706" strokeWidth={4} />
        <path d="M 20 -40 C 35 -40 35 -20 20 -20" stroke="#d97706" strokeWidth={4} fill="none" />
        <text x={0} y={-20} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={18} fill={WHITE} stroke="none">
          $7
        </text>
      </g>

      {/* Room 4: Living room 10:00 timer */}
      {isLivingMed && (
        <g transform="translate(6300 480)">
          <rect x={-90} y={-40} width={180} height={80} rx={16} fill={WHITE} strokeWidth={6} />
          <text x={0} y={15} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill={RED} stroke="none">
            10:00
          </text>
        </g>
      )}

      {/* Room Pair Banners */}
      {isLaundry && (
        <PairBanner x={2020} y={320} now={now} left="PODCAST" right="LAUNDRY" atL={tPodcast} atR={tLaundry} colorL="#ff4f9a" colorR="#4dabf7" />
      )}
      {isOffice && (
        <PairBanner x={3280} y={280} now={now} left="EPISODE" right="TREADMILL" atL={tEpisode} atR={tTreadmill} colorL={GOLD} colorR={GREEN} />
      )}
      {isKitchen && (
        <PairBanner x={4720} y={280} now={now} left="$7 COFFEE" right="INBOX" atL={tCoffee} atR={tEmails} colorL="#d97706" colorR="#4dabf7" />
      )}
      {isLivingMed && (
        <PairBanner x={6080} y={280} now={now} left="MEDITATE" right="INSTAGRAM" atL={tMeditated} atR={tInstagram} join="→" colorL={GREEN} colorR="#e64980" />
      )}

      {/* Part 3: Hostage, Ticket, Lists */}
      {isHostagePart && now < tTwoLists - 0.2 && (
        <g>
          {/* Dopamine Hostage Cage held at x=5760 */}
          <g transform="translate(5760 520)">
            <Cage s={0.9} open={0}>
              <DopamineOrb id="s6hostage" x={0} y={0} s={0.4} now={now} glow={1} />
            </Cage>
          </g>
          {/* Task Card / Golden Ticket held at x=6200 */}
          <TaskCard x={6200} y={540} s={0.85} flip={ticketFlip} now={now} />

          {/* Heart connecting them */}
          {now > tAssociate && (
            <g transform={`translate(5950 430) scale(${1 + 0.2 * Math.sin(now * 6)})`}>
              <Heart x={0} y={0} s={1.8} color={RED} />
            </g>
          )}

          {/* Labels for Hostage & Ticket */}
          <Lbl now={now} cam={camC} x={5760} y={240} text="HOSTAGE" at={tHostage} until={tTwoLists - 0.5} bg={RED} color={WHITE} size={56} rot={-4} />
          <Lbl now={now} cam={camC} x={6200} y={240} text="GOLDEN TICKET" at={tTicket + 0.3} until={tTwoLists - 0.5} bg={GOLD} color={INK} size={52} rot={4} />
        </g>
      )}

      {/* Clipboards (ListBoard) */}
      {now >= tTwoLists - 0.4 && now < 362.0 && (
        <g>
          {/* Left: Guilty Pleasures */}
          <ListBoard
            x={5480}
            y={490}
            now={now}
            title="GUILTY PLEASURES"
            color="#e64980"
            s={0.78 * showAt(now, tTwoLists, 361.5)}
            items={[
              { text: "PODCAST", at: tGuilty },
              { text: "NEXT EPISODE", at: tGuilty + 0.8 },
              { text: "$7 COFFEE", at: tGuilty + 1.6 },
              { text: "INSTAGRAM", at: tGuilty + 2.4 },
            ]}
            highlight={hlPleasures}
          />
          {/* Right: Putting Off */}
          <ListBoard
            x={6420}
            y={490}
            now={now}
            title="PUTTING OFF"
            color="#3b5bdb"
            s={0.78 * showAt(now, tTwoLists + 0.3, 361.5)}
            items={[
              { text: "LAUNDRY", at: tPuttingOff },
              { text: "WORKOUT", at: tPuttingOff + 0.8 },
              { text: "INBOX", at: tPuttingOff + 1.6 },
              { text: "MEDITATE", at: tPuttingOff + 2.4 },
            ]}
            highlight={hlTasks}
          />
        </g>
      )}

      {/* Cupid Matchmaker */}
      {now >= tMatchmaker && now < 362.0 && (
        <g>
          <CupidWings x={heroX} y={FLOOR_Y} s={1.7} flap={Math.sin(now * 12)} />
          <g transform={`translate(${heroX + 40} ${FLOOR_Y - 180})`}>
            <Bow s={0.7} />
          </g>
          <Lbl now={now} cam={camC} x={5950} y={220} text="MATCHMAKER!" at={tMatchmaker} until={361.6} bg={RED} color={WHITE} size={64} rot={-2} />
        </g>
      )}

      {/* Hero */}
      <Hero
        x={heroX}
        y={heroSitting ? LIVING.sofaSeatY + 170 : FLOOR_Y}
        scale={1.7}
        facing={heroFacing}
        sitting={heroSitting}
        expression={heroExp}
        rightArm={isLaundry ? 70 : isHostagePart && now < 362.0 ? 80 : 20}
        leftArm={isLaundry ? 70 : isHostagePart && now < 362.0 ? 80 : 20}
        rightItem={isLaundry ? <Shirt s={0.9} color="#ff8fb1" /> : undefined}
      />
      {isLaundry && <Headphones x={heroX} y={FLOOR_Y} s={1.7} pop={1} color="#ff3b81" />}

      {/* Teaser: Zero Motivation Storm Cloud over kitchen */}
      {now >= 366.0 && (
        <g opacity={cloudPop}>
          <StormCloud now={now} x={H67.cloud.x} y={H67.cloud.y} s={H67.cloud.s} label={H67.cloud.label} />
        </g>
      )}

      {/* MIND: SAME label */}
      <Lbl now={now} cam={camC} x={4660} y={320} text="MIND: SAME" at={tChanges} until={370.4} bg={GOLD} color={INK} size={54} rot={-3} />
    </Apartment>
  );
};

const SafeShotHQ: React.FC<{ readonly now: number; readonly keys: readonly CamKey[]; readonly children: React.ReactNode }> = ({ now, keys, children }) => (
  <SafeShot now={now} keys={keys} worldW={HQ_W}>
    {children}
  </SafeShot>
);

const SafeShotApt: React.FC<{ readonly now: number; readonly keys: readonly CamKey[]; readonly children: React.ReactNode }> = ({ now, keys, children }) => (
  <SafeShot now={now} keys={keys} worldW={APT_W}>
    {children}
  </SafeShot>
);

export const S6: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);

  // Apt scene for eye window & main Apt
  const aptView = (
    <SafeShotApt now={now < EYE_T ? EYE_T : now} keys={KB}>
      {sceneApt(now < EYE_T ? EYE_T : now)}
    </SafeShotApt>
  );

  let body: React.ReactNode;

  if (now < EYE_T) {
    const hqView = (
      <SafeShotHQ now={now} keys={KA}>
        {sceneA(now, now > 306.5 ? aptView : undefined)}
      </SafeShotHQ>
    );

    if (now < REVEAL_T + REVEAL_D) {
      // Reveal from CANDY color into HQ
      body = (
        <MatchFill
          now={now}
          start={REVEAL_T}
          dur={REVEAL_D}
          mode="reveal"
          x={960}
          y={540}
          r0={60}
          color={MATCH_COLOR}
          to={hqView}
        />
      );
    } else {
      body = hqView;
    }
  } else if (now < EYE_T + EYE_D) {
    // Zoom out through HQ left eye
    body = (
      <EyeOut
        now={now}
        start={EYE_T}
        dur={EYE_D}
        eye={circleOnScreen(KA, now, HQ_EYES.left, HQ_W)}
        inside={
          <SafeShotHQ now={now} keys={KA}>
            {sceneA(now, aptView)}
          </SafeShotHQ>
        }
        outside={aptView}
      />
    );
  } else {
    // Apartment Glide -> Hostage -> Handoff
    const activeKeys = now < 328.68 ? KB : KC;
    body = (
      <SafeShotApt now={now} keys={activeKeys}>
        {sceneApt(now)}
      </SafeShotApt>
    );
  }

  return (
    <Stage>
      {body}
      <ChapterTag now={now} at={tChap} label="TRICK #2: TEMPTATION BUNDLING" color={PURPLE} hold={3.5} />
    </Stage>
  );
};

export const S6_SFX: SfxCue[] = [
  { at: S.from, name: "whoosh-soft" },
  { at: tHack - 0.2, name: "click" },
  { at: tHack + 0.3, name: "ding" },
  { at: tFiend, name: "pop" },
  { at: tFiend + 0.6, name: "boing" },
  { at: tSugar, name: "sparkle-synth" },
  { at: tCraving, name: "pop-small" },
  { at: tHard - 0.2, name: "swipe" },
  { at: tDelayed, name: "thud-synth" },
  { at: tDistract, name: "whoosh-soft" },
  { at: tHit, name: "notification" },
  { at: tPairs - 0.2, name: "whoosh-soft" },
  { at: tWant + 0.4, name: "pop-small" },
  { at: tNeed + 0.4, name: "pop-small" },
  { at: tWant + 1.2, name: "click" },
  { at: tMilkman - 0.4, name: "footsteps", len: 1.2 },
  { at: tMilkman + 0.2, name: "pop-small" },
  { at: tRule, name: "chains" },
  { at: tRule + 0.4, name: "clank" },
  { at: tOnly, name: "slam" },
  { at: EYE_T, name: "whoosh-soft" },
  { at: tPodcast, name: "pop" },
  { at: tLaundry, name: "pop-small" },
  { at: 314.5, name: "whoosh" },
  { at: tEpisode, name: "pop" },
  { at: tTreadmill, name: "pop-small" },
  { at: 318.5, name: "whoosh" },
  { at: tCoffee, name: "pop" },
  { at: tEmails, name: "pop-small" },
  { at: 324.0, name: "whoosh" },
  { at: tMeditated, name: "timer" },
  { at: tInstagram, name: "notification" },
  { at: tHostage - 0.2, name: "clank" },
  { at: tHostage + 0.3, name: "slam" },
  { at: tGetsDone, name: "click" },
  { at: tTicket, name: "swipe" },
  { at: tTicket + 0.4, name: "sparkle-synth" },
  { at: tPleasure, name: "ding" },
  { at: tAssociate, name: "heavenly-shimmer" },
  { at: tGoodFeeling, name: "pop-small" },
  { at: tTwoLists - 0.2, name: "thud-synth" },
  { at: tGuilty, name: "pop" },
  { at: tGuilty + 0.8, name: "pop-small" },
  { at: tGuilty + 1.6, name: "pop-small" },
  { at: tGuilty + 2.4, name: "pop-small" },
  { at: tPuttingOff, name: "pop" },
  { at: tPuttingOff + 0.8, name: "pop-small" },
  { at: tPuttingOff + 1.6, name: "pop-small" },
  { at: tPuttingOff + 2.4, name: "pop-small" },
  { at: tMatchmaker, name: "arrow" },
  { at: tMatchmaker + 0.7, name: "sparkle-synth" },
  { at: tTreat, name: "ding" },
  { at: tBribery, name: "whoosh-soft" },
  { at: tBribery + 0.8, name: "footsteps", len: 1.5 },
  { at: tZeroMotiv, name: "rumble-synth", len: 1.8 },
  { at: tChanges, name: "creak" },
  { at: tChanges + 0.5, name: "pop" },
];
