// Story 14 · ACT 1 "The magnet in your pocket" (0 → "They seem to be fighting less.").
//  A  APARTMENT, study, 11:42 PM: Lena at her desk; her hand takes the phone before she decides; 45 minutes lost; the
//     three things that mattered; the plan; ten seconds of motivation; the committee that never met (thought cloud).
//  B  the phone opens → the GIANT PHONE rises in the living room, field rings + pull lines; three layers deep.
//  C  (camera glides) BEDROOM: lock the screen, stare at the ceiling, "what is wrong with my willpower?"; the angry rule,
//     MON ✓ TUE ✗.
//  D  (sand fill) WORKSHOP: Trump at the blueprint board: physics problem vs moral lectures.
//  E  (camera glides right) the five-ton magnet: Lena in steel boots leans back, slides into it; "2 in".
//  F  (camera glides back) the board: roadmap ✗ cold showers ✗ try harder ✓ the machinery; the honest warning; teaser.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Chip, Speech, ThoughtCloud, win } from "./lib/bits";
import { Chain, ListRows } from "./lib/beats";
import { CAST_S, HOST_S, Lena, PAL } from "./lib/cast";
import { HostLive } from "./lib/host";
import { ClockBanner, Mark, Src, Sticky, VsPanels, clamp01, ease, lerp, pop } from "./lib/kit";
import { BigMagnet, FieldRings, GiantPhone, PullLines, SmallPhone, WillGauge } from "./lib/props";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { APT, APT_W, Apartment, BOARD, FEET, WORK_W, Workshop } from "./lib/sets";
import { HandCaption, Txt } from "./lib/ui";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

const mid = (a: string, b: string, after = 0) => (endOf(a, after) + at(b, after)) / 2;
const T = {
  hand: at("your hand picked up your phone"),
  lost: at("Forty-five minutes lost"),
  what: at("But what if you never had"),
  think: at("Think about the last time"),
  sat: at("You sat down to do"),
  work: at("The work that moves"),
  book: at("The book you promised"),
  sleep: at("The sleep you swore"),
  plan: at("You had the plan"),
  ten: at("ten clean seconds"),
  moved: at("your hand moved"),
  committee: at("You did not hold a committee"),
  thumb: at("Your thumb just opened"),
  layers: at("three layers deep"),
  worst: at("And the worst part is not"),
  lock: at("lock the screen"),
  ceiling: at("You stare at the ceiling"),
  wrong: at("What is wrong with my willpower"),
  angry: at("So you get angry"),
  rule: at("You make a stricter rule"),
  monday: at("You swear that Monday"),
  tuesday: at("by Tuesday afternoon"),
  word: at("breaking your own word"),
  thing: at("Here is the thing"),
  may: at("You may not have a willpower"),
  physics: at("a physics problem"),
  lectures: at("moral lectures"),
  imagine: at("Imagine standing two inches"),
  boots: at("wearing steel boots"),
  backward: at("walk backward"),
  pulls: at("When the magnet pulls you"),
  lack: at("you just lack discipline"),
  why: at("They ask why on earth"),
  yet: at("Yet that is how most of us"),
  over: at("Over the next half hour"),
  cold: at("Not cold-shower bravado"),
  harder: at("just try harder"),
  machinery: at("The actual machinery"),
  impulse: at("creates an impulse"),
  movesHand: at("moves your hand"),
  gravity: at("heavier than gravity"),
  warning: at("One honest warning"),
  excuses: at("take away your favorite excuses"),
  strangely: at("And strangely"),
  collapsing: at("keep collapsing at night"),
  minutes: at("In a few minutes"),
  giant: at("the giant experiment"),
  followed: at("And what researchers found"),
  spoiler: at("Spoiler"),
  less: at("They seem to be fighting less"),
};
const CUT_B = mid("you swore off yesterday.", "And the worst part");
const CUT_D = mid("breaking your own word in real time.", "Here is the thing");
export const ACT1_END = mid("They seem to be fighting less.", "To understand why");

const PHONE_HELD = <SmallPhone x={0} y={-6} s={0.9} rot={-10} />;

// ================================================================= A + B · the apartment (study → living → bedroom)
const SIT_X = APT.chair + 10;
const APT_KEYS: readonly CamKey[] = [
  [0, 1.12, 860, 540],
  [T.think - 0.2, 1.0, 960, 540],
  [T.moved, 1.0, 960, 540],
  [T.moved + 1.2, 1.18, 780, 520],
  [T.thumb - 0.3, 1.18, 780, 520],
  [T.thumb + 1.6, 1.0, 1180, 540],
  [CUT_B, 1.0, 1180, 540],
  [CUT_B + 2.2, 1.0, 2900, 540],
];
const GIANT_X = 1560;
const AptView: React.FC<{ readonly now: number }> = ({ now }) => {
  const holding = now > T.hand + 0.5 && now < CUT_B + 1.0;
  const reach = win(now, T.hand - 0.1, T.hand + 0.5, 0.3, 0.2) + win(now, T.moved, T.moved + 1.2, 0.4, 0.3);
  const rise = ease(now, T.thumb, T.thumb + 2.2) * (1 - ease(now, CUT_B - 0.2, CUT_B + 1.6));
  const late = now > T.lost + 0.3;
  const onBed = now > CUT_B + 0.8;
  const expr = now < T.lost ? "neutral" : now < T.moved ? "worried" : now < CUT_B ? "shock" : now < T.angry ? "sad" : now < T.monday ? "angry" : "worried";
  const lit = now > T.tuesday + 1.0 && now < CUT_D;
  return (
    <SafeShot now={now} keys={APT_KEYS} worldW={APT_W}>
      <Apartment clock={late ? "12:27" : "11:42"}>
        {rise > 0.01 && (
          <L kind="props">
            <FieldRings x={GIANT_X} y={FEET - 380 * rise} r={460} now={now} o={rise} />
            <PullLines x0={GIANT_X - 200} y0={FEET - 420} x1={SIT_X + 120} y1={FEET - 280} now={now} p={ease(now, T.thumb + 1.2, T.thumb + 2.4) * rise} />
          </L>
        )}
        {rise > 0.01 && <GiantPhone x={GIANT_X} y={FEET} h={760 * rise} now={now} badge={pop(now, T.layers)} />}
        {!holding && !onBed && <SmallPhone x={APT.desk + 200} y={FEET - 306} s={1.1} rot={90} face="up" glow={0.4} />}
        {!onBed ? (
          <Lena x={SIT_X} y={FEET} scale={CAST_S} sitting expression={expr} rightArm={holding ? 60 : 30 + 60 * clamp01(reach)} leftArm={20} hold={holding ? PHONE_HELD : undefined} sweat={now > T.moved && now < CUT_B ? 1 : 0} />
        ) : (
          <Lena x={APT.bedSit} y={FEET} scale={CAST_S} sitting expression={expr} leftArm={20} rightArm={lit ? 50 : 20} hold={lit ? PHONE_HELD : undefined} />
        )}
        {onBed && !lit && <SmallPhone x={APT.stand} y={FEET - 236} s={1.1} rot={90} face="down" />}
      </Apartment>
    </SafeShot>
  );
};

/** The committee that never met: three tiny Lenas at a table with a big ✗ (inside the thought cloud). */
const Committee: React.FC<{ readonly x: number; readonly y: number; readonly now: number }> = ({ x, y, now }) => (
  <g>
    <rect x={x - 130} y={y + 20} width={260} height={16} rx={5} fill={PAL.wood} stroke={PAL.ink} strokeWidth={2} />
    {[-80, 0, 80].map((dx) => (
      <g key={dx}>
        <circle cx={x + dx} cy={y - 30} r={18} fill="#ffffff" stroke={PAL.ink} strokeWidth={2} />
        <path d={`M ${x + dx - 20} ${y + 20} Q ${x + dx} ${y - 22} ${x + dx + 20} ${y + 20} Z`} fill="#c8517f" stroke={PAL.ink} strokeWidth={2} />
      </g>
    ))}
    <Txt x={x} y={y - 70} t="VOTE?" size={34} color={PAL.navy} />
    {now > T.committee + 2.6 && <Mark x={x + 120} y={y - 80} kind="cross" r={30} />}
  </g>
);

const AptOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const things = win(now, T.sat + 0.2, T.moved - 0.3, 0.3, 0.4);
  const ten = win(now, T.ten - 0.4, T.moved - 0.2, 0.3, 0.3);
  const cloud = win(now, T.committee + 0.1, T.thumb - 0.2, 0.3, 0.3);
  const loop = win(now, T.wrong - 0.2, T.angry + 0.4, 0.3, 0.3);
  const days = win(now, T.monday, CUT_D - 0.4, 0.3, 0.3);
  const ruleP = win(now, T.rule, CUT_D - 0.4, 0.3, 0.3);
  const motive = clamp01(1 - (now - T.ten) / 3);
  const layer = (k: number) => win(now, T.layers + k * 0.35, CUT_B - 0.4, 0.25, 0.3);
  return (
    <g>
      <ClockBanner now={now} at={0.2} out={T.think - 0.3} time={now > T.lost ? "12:27 AM" : "11:42 PM"} title={now > T.lost ? "45 MINUTES LOST" : "THE MAGNET"} h={now > T.lost ? 0 : 11} m={now > T.lost ? 27 : 42} side="right" />
      <HandCaption now={now} text="a willpower problem?" start={T.what + 0.6} end={T.what + 2.4} hide={T.think - 0.2} x={1560} y={640} size={64} />
      {things > 0.01 && (
        <g opacity={things}>
          <Chip x={1540} y={200} t="the work that matters" p={pop(now, T.work)} size={36} />
          <Chip x={1540} y={310} t="the book" p={pop(now, T.book)} size={36} />
          <Chip x={1540} y={420} t="sleep before midnight" p={pop(now, T.sleep)} size={36} />
        </g>
      )}
      <Sticky x={1540} y={620} lines={["THE PLAN", "work · read · sleep"]} p={win(now, T.plan, T.moved - 0.3, 0.3, 0.3)} rot={-3} w={380} />
      {ten > 0.01 && (
        <L kind="overlay">
          <g opacity={ten}>
            <rect x={1340} y={800} width={400} height={110} rx={20} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.4} />
            <Txt x={1540} y={845} t="MOTIVATION" size={32} color={PAL.navy} />
            <rect x={1380} y={862} width={320} height={26} rx={13} fill="#e9eef3" stroke={PAL.ink} strokeWidth={2} />
            <rect x={1383} y={865} width={314 * motive} height={20} rx={10} fill={PAL.orange} stroke="none" />
          </g>
        </L>
      )}
      <ThoughtCloud x={1600} y={330} from={{ x: 700, y: 400 }} p={cloud}>
        <g transform="translate(1600 330) scale(0.62) translate(-1600 -330)">
          <Committee x={1600} y={360} now={now} />
        </g>
      </ThoughtCloud>
      {[0, 1, 2].map((k) => (
        <Chip key={k} x={340 + k * 20} y={130 + k * 80} t={`LAYER ${k + 1}`} p={layer(k)} size={34} fill={["#fde2e4", "#fff1c9", "#dff0f7"][k]} />
      ))}
      <HandCaption now={now} text="you lock the screen" start={T.lock} end={T.lock + 1.2} hide={T.ceiling + 1.5} x={960} y={985} size={56} />
      <ThoughtCloud x={1260} y={230} from={{ x: 980, y: 360 }} p={loop}>
        <Txt x={1260} y={220} t="What is wrong with" size={34} color={PAL.navy} />
        <Txt x={1260} y={262} t="my willpower?" size={34} color={PAL.coral} />
      </ThoughtCloud>
      <Sticky x={1450} y={250} lines={["NEW RULE:", "no phone after 9!"]} p={ruleP * (1 - loop)} rot={3} w={420} />
      {days > 0.01 && (
        <L kind="overlay">
          <g opacity={days}>
            {[
              { d: "MON", ok: true, t: T.monday + 0.4 },
              { d: "TUE", ok: false, t: T.tuesday + 0.3 },
            ].map(({ d, ok, t }, i) => (
              <g key={d} opacity={clamp01((now - t) * 3)}>
                <rect x={1300 + i * 230} y={470} width={190} height={170} rx={18} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.4} />
                <rect x={1300 + i * 230} y={470} width={190} height={50} rx={18} fill={ok ? PAL.blue : PAL.bad} stroke={PAL.ink} strokeWidth={2.4} />
                <Txt x={1395 + i * 230} y={507} t={d} size={32} color={PAL.paper} />
                <Mark x={1395 + i * 230} y={585} kind={ok ? "tick" : "cross"} r={34} />
              </g>
            ))}
          </g>
        </L>
      )}
    </g>
  );
};
const viewApt = (now: number) => (
  <g>
    <AptView now={now} />
    <AptOverlay now={now} />
  </g>
);

// ================================================================= D–F · the workshop (board ↔ the five-ton magnet)
// Board view: focus 1000 (screen x = world − 40); magnet view: focus 2600 (screen x = world − 1640). The round window
// is off here (Lena's head sat inside it). The board text lives in the world, so the camera's push-ins carry it.
const MAG_X = 3360;
const LENA_X0 = 2300;
const LENA_X1 = 2830;
const GAUGE_X = 2020;
const HOST_BOARD = 1640;
const HOST_MAG = 1780;
const WORK_KEYS: readonly CamKey[] = [
  [CUT_D, 1.0, 1000, 540],
  [T.imagine - 0.4, 1.0, 1000, 540],
  [T.imagine + 1.4, 1.0, 2600, 540],
  [T.yet + 0.4, 1.0, 2600, 540],
  [T.over + 0.8, 1.0, 1000, 540],
  [T.warning - 0.2, 1.0, 1000, 540],
  [T.warning + 1.2, 1.08, 930, 520],
  [T.minutes - 0.2, 1.08, 930, 520],
  [T.minutes + 1.2, 1.0, 1000, 540],
];
const hostX = (now: number) =>
  now < T.yet ? walk(now, T.imagine - 0.4, T.imagine + 1.4, HOST_BOARD, HOST_MAG) : walk(now, T.yet + 0.4, T.over + 0.8, HOST_MAG, HOST_BOARD);

const BX = BOARD.x + BOARD.w / 2;
/** The blueprint board's chalk content (world space, one overlay element). */
const BoardContent: React.FC<{ readonly now: number }> = ({ now }) => {
  const a = win(now, T.thing, T.imagine - 0.3, 0.3, 0.3);
  const b = win(now, T.over + 0.4, T.warning - 0.2, 0.3, 0.3);
  const c = win(now, T.warning, T.minutes - 0.2, 0.3, 0.3);
  const d = win(now, T.minutes, ACT1_END + 1, 0.3, 0.3);
  return (
    <L kind="overlay">
      {a > 0.01 && (
        <g opacity={a}>
          <Txt x={BX} y={BOARD.y + 110} t="A WILLPOWER PROBLEM?" size={72} color="#fdf6e3" />
          <VsPanels x={BX} y={BOARD.y + 390} a={{ h: "PHYSICS PROBLEM", lines: ["where you stand", "what pulls you"], mark: "tick" }} b={{ h: "MORAL LECTURES", lines: ["try harder", "be stronger"], mark: "cross" }} pa={pop(now, T.physics)} pb={pop(now, T.lectures)} w={520} hgt={320} />
        </g>
      )}
      {b > 0.01 && (
        <g opacity={b}>
          <Txt x={BX} y={BOARD.y + 110} t="THE NEXT HALF HOUR" size={72} color="#fdf6e3" />
          <ListRows
            now={now}
            x={BOARD.x + 220}
            y={BOARD.y + 250}
            gap={110}
            size={58}
            rows={[
              { t: "cold-shower bravado", at: T.cold, mark: "cross" },
              { t: "just try harder", at: T.harder, mark: "cross" },
              { t: "the real machinery", at: T.machinery, mark: "tick" },
            ]}
          />
          {[
            { t: "impulse", at: T.impulse },
            { t: "hand", at: T.movesHand },
            { t: "gravity", at: T.gravity },
          ].map((r, i) => (
            <Chip key={r.t} x={BOARD.x + 260 + i * 400} y={BOARD.y + 600} t={i < 2 ? `${r.t}  →` : r.t} p={pop(now, r.at)} size={44} fill="#fff1c9" />
          ))}
        </g>
      )}
      {c > 0.01 && (
        <g opacity={c}>
          <Txt x={BX} y={BOARD.y + 110} t="ONE HONEST WARNING" size={72} color="#ffd75e" />
          <ListRows
            now={now}
            x={BOARD.x + 220}
            y={BOARD.y + 270}
            gap={130}
            size={58}
            rows={[
              { t: "your favorite excuses", at: T.excuses, mark: "cross" },
              { t: "your favorite discipline", at: T.strangely + 1.4, mark: "cross" },
              { t: "why you collapse at night", at: T.collapsing },
            ]}
          />
        </g>
      )}
      {d > 0.01 && (
        <g opacity={d}>
          <Txt x={BX} y={BOARD.y + 110} t="COMING UP" size={72} color="#fdf6e3" />
          <Src x={BX - 280} y={BOARD.y + 230} t="ONE GIANT EXPERIMENT" p={pop(now, T.giant)} size={40} />
          <Src x={BX + 280} y={BOARD.y + 320} t="REAL DAYS, TRACKED" p={pop(now, T.followed + 0.8)} size={40} />
          <VsPanels x={BX} y={BOARD.y + 500} a={{ h: "FIGHT HARDER", lines: ["the myth"], mark: "cross" }} b={{ h: "FIGHT LESS", lines: ["what they do"], mark: "tick" }} pa={pop(now, T.spoiler + 0.6)} pb={pop(now, T.less)} w={440} hgt={210} />
        </g>
      )}
    </L>
  );
};

const WorkView: React.FC<{ readonly now: number }> = ({ now }) => {
  const pulled = ease(now, T.pulls, T.pulls + 1.4);
  const lx = lerp(LENA_X0, LENA_X1, pulled);
  const lean = now > T.backward - 0.6 ? -14 * (1 - pulled) + 6 * pulled : 0;
  const atMagnet = now > T.imagine - 0.6 && now < T.over + 0.5;
  const drain = now < T.backward ? 0.8 : lerp(0.8, 0.12, ease(now, T.backward, T.pulls + 1.2));
  const h = hostX(now);
  return (
    <SafeShot now={now} keys={WORK_KEYS} worldW={WORK_W}>
      <Workshop win={false}>
        <BoardContent now={now} />
        {atMagnet && (
          <g>
            <L kind="props">
              <FieldRings x={MAG_X - 360} y={FEET - 385} r={360} now={now} o={0.8} />
              <PullLines x0={MAG_X - 380} y0={FEET - 385} x1={lx + 40} y1={FEET - 120} now={now} p={ease(now, T.boots, T.boots + 0.8)} n={4} spread={120} />
            </L>
            <BigMagnet x={MAG_X} y={FEET} h={620} hum={ease(now, T.imagine, T.imagine + 1)} />
            <g transform={`rotate(${lean} ${lx} ${FEET})`}>
              <Lena x={lx} y={FEET} scale={CAST_S} facing={-1} expression={pulled > 0.5 ? "shock" : now > T.backward ? "worried" : "neutral"} leftArm={now > T.backward ? 130 : 20} rightArm={now > T.backward ? 130 : 20} sweat={now > T.backward ? 2 : 0} />
            </g>
            <WillGauge x={GAUGE_X} y={FEET - 120} v={drain} s={0.9} flicker={now > T.backward && now < T.pulls ? Math.abs(Math.sin(now * 9)) : 0} />
          </g>
        )}
        <HostLive now={now} x={h.x} y={FEET} scale={HOST_S} pose="free" leftArm={20} rightArm={115} pointer="point" facing={now > T.imagine && now < T.over ? 1 : -1} mood={now > T.pulls && now < T.yet ? "surprised" : "happy"} />
      </Workshop>
    </SafeShot>
  );
};

/** The magnet beats in screen space (the camera holds on the magnet: screen x = world − 1640). */
const MagnetOverlay: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Chip x={1120} y={150} t="5-TON MAGNET + STEEL BOOTS" p={win(now, T.imagine + 1.2, T.pulls - 0.2, 0.3, 0.3)} size={36} />
    <Chip x={1120} y={150} t="TWO INCHES AWAY" p={win(now, T.why, T.over, 0.3, 0.3)} size={40} fill="#fde2e4" />
    <Speech x={420} y={270} lines={["You just lack", "discipline."]} tx={212} ty={598} p={win(now, T.lack - 0.2, T.why - 0.2, 0.25, 0.3)} size={40} />
    {now > T.lack + 1.0 && now < T.why && (
      <L kind="overlay">
        <Mark x={640} y={215} kind="cross" r={36} />
      </L>
    )}
    <HandCaption now={now} text="why stand so close?" start={T.why + 0.4} end={T.why + 2.4} hide={T.over} x={980} y={985} size={58} />
  </g>
);
const viewWork = (now: number) => (
  <g>
    <WorkView now={now} />
    <MagnetOverlay now={now} />
  </g>
);

const Act1Body: React.FC<{ readonly now: number }> = ({ now }) => (
  <Chain
    now={now}
    steps={[
      { until: CUT_D, view: viewApt, fill: { color: PAL.sand, x: 960, y: 540 } },
      { until: ACT1_END + 999, view: viewWork },
    ]}
  />
);
export const ACT1_SCENES = [mkScene("Act1", 0, ACT1_END, Act1Body)];

const t = (a: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at: a, name, ...(gain !== undefined ? { gain } : {}) });
export const ACT1_SFX: SfxCue[] = [
  t(0.15, "clock-tick"),
  t(T.hand + 0.3, "phone-buzz"),
  t(T.lost, "swipe"),
  t(T.what + 0.6, "marker"),
  t(T.work, "pop"),
  t(T.book, "pop-small"),
  t(T.sleep, "pop"),
  t(T.plan, "marker"),
  t(T.ten, "clock-tick"),
  t(T.moved, "whoosh-soft"),
  t(T.committee + 0.1, "pop-small"),
  t(T.committee + 2.6, "click"),
  t(T.thumb, "whoosh"),
  t(T.thumb + 1.0, "aura-hum"),
  t(T.layers, "notification"),
  t(T.layers + 0.35, "pop-small"),
  t(T.layers + 0.7, "pop-small"),
  t(CUT_B + 0.2, "whoosh-soft"),
  t(T.lock, "click"),
  t(T.wrong, "pop"),
  t(T.rule, "marker"),
  t(T.monday + 0.4, "ding"),
  t(T.tuesday + 0.3, "click"),
  t(T.word, "phone-buzz"),
  t(CUT_D - 0.6, "whoosh"),
  t(T.may, "pop"),
  t(T.physics, "swipe"),
  t(T.lectures, "swipe"),
  t(T.imagine - 0.3, "whoosh-soft"),
  t(T.imagine + 0.6, "aura-hum"),
  t(T.backward, "squeak"),
  t(T.pulls + 1.2, "clank"),
  t(T.lack, "pop-small"),
  t(T.lack + 1.0, "click"),
  t(T.why + 0.4, "marker"),
  t(T.yet + 0.5, "whoosh-soft"),
  t(T.cold, "click"),
  t(T.harder, "click"),
  t(T.machinery, "ding"),
  t(T.impulse, "pop-small"),
  t(T.movesHand, "pop-small"),
  t(T.gravity, "pop-small"),
  t(T.warning, "swipe"),
  t(T.excuses, "click"),
  t(T.strangely + 1.4, "click"),
  t(T.minutes, "swipe"),
  t(T.giant, "pop"),
  t(T.followed + 0.8, "pop"),
  t(T.spoiler + 0.6, "pop-small"),
  t(T.less, "heavenly-shimmer"),
];
