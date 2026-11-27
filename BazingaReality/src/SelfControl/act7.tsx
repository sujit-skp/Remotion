// Story 14 · ACT 7 "The hidden cost" ("Before you go and rewire…" → "…when nothing is numbing you.").
// STREET set, three rooms the camera glides through:
//  1 the QUIET ROOM (focus 1000, screen x = world − 40): week two, the noise stops; postponed thoughts queue at the
//    front desk (career, relationship, grief); the phone was the curtain; one honest hour vs a decade numb.
//  2 the RESTAURANT (focus 2650, screen x = world − 1690): shared scrolling / outrage / one more drink; phone in the bag;
//    home when she said; "intense, rigid, changed"; let them.
//  3 the OPEN WORKSHOP (focus 4500, screen x = world − 3540): the soft cushion of excuses vanishes; build the thing,
//    risk failing in public, meet your real limits; the true price.
import React from "react";
import { Chip, Speech, win } from "./lib/bits";
import { ActCard } from "./lib/beats";
import { Seat, Stamp, cue, mid } from "./lib/cards";
import { CAST_S, CastG, HOST_S, Lena, PAL, Person } from "./lib/cast";
import { HostLive } from "./lib/host";
import { VsPanels, clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { FEET, STREET, STREET_W, Street } from "./lib/sets";
import { HandCaption, Txt } from "./lib/ui";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at } from "./lib/words";
import { ACT6_END } from "./act6";

const A0 = ACT6_END;
const T = {
  honesty: at("I owe you the honesty", A0),
  reel: at("sells the highlight reel", A0),
  week2: at("what hits in week two", A0),
  silence: at("The first cost is silence", A0),
  covered: at("have covered every quiet gap", A0),
  frontDesk: at("walks up to the front desk", A0),
  career: at("The career you have outgrown", A0),
  relation: at("The relationship you pretend is fine", A0),
  grief: at("The grief you never sat with", A0),
  notCreate: at("Your phone did not create them", A0),
  curtain: at("It was the curtain", A0),
  heavier: at("that clarity can feel heavier", A0),
  hour: at("one honest hour beats numbing it", A0),
  social: at("The second cost is social friction", A0),
  bonding: at("modern bonding runs on shared scrolling", A0),
  outrage: at("shared outrage", A0),
  drink: at("one more drink", A0),
  bait: at("When you stop taking the bait", A0),
  bag: at("leave your phone in your bag", A0),
  home: at("go home when you said you would", A0),
  cheer: at("not everyone will cheer", A0),
  judged: at("feel quietly judged by your stillness", A0),
  intense: at("They may call you intense", A0),
  rigid: at("Rigid.", A0),
  changed: at("Changed.", A0),
  letThem: at("Let them.", A0),
  contest: at("a popularity contest", A0),
  third: at("The third cost is the quietest", A0),
  excuses: at("You lose your excuses", A0),
  cushion: at("a soft cushion for your ego", A0),
  unstoppable: at("I would be unstoppable", A0),
  lockIn: at("When you finally lock in", A0),
  disappears: at("that cushion disappears", A0),
  build: at("Now you have to build the thing", A0),
  fail: at("risk failing in public", A0),
  limits: at("meet your real limits", A0),
  price: at("That is the true price", A0),
  meet: at("You have to meet the person", A0),
};
export const ACT7_END = mid("when nothing is numbing you.", "Come back to that room", A0);

const S_KEYS: readonly CamKey[] = [
  [A0, 1.0, 1000, 540],
  [T.social - 0.4, 1.0, 1000, 540],
  [T.social + 1.6, 1.0, STREET.table, 540],
  [T.third - 0.4, 1.0, STREET.table, 540],
  [T.third + 1.6, 1.0, STREET.bench, 540],
];
const roomOf = (now: number) => (now < T.social ? 0 : now < T.third ? 1 : 2);

/** A postponed thought: a pale figure in the queue holding a sign (one cast element). */
const Thought: React.FC<{ readonly x: number; readonly n: number; readonly p: number }> = ({ x, n, p }) =>
  p <= 0.01 ? null : (
    <g opacity={clamp01(p * 1.4) * 0.85}>
      <Person n={n} x={x} y={FEET} scale={CAST_S * 0.92} expression="neutral" leftArm={20} rightArm={20} />
    </g>
  );

/** The soft cushion (Act 7 · 3): a plump pillow labelled with the ego's excuse; `o` fades it, `pop` puffs it. */
const Cushion: React.FC<{ readonly x: number; readonly y: number; readonly o: number }> = ({ x, y, o }) =>
  o <= 0.01 ? null : (
    <L kind="props">
      <g opacity={o} transform={`translate(${x} ${y})`} stroke={PAL.ink} strokeWidth={2.4} strokeLinejoin="round">
        <path d="M -220 0 Q -240 -90 -160 -110 Q 0 -140 160 -110 Q 240 -90 220 0 Q 0 20 -220 0 Z" fill="#f2b5c4" />
        <Txt x={-140} y={-62} t="“I COULD,”" size={26} color={PAL.navy} />
        <Txt x={-140} y={-30} t="“IF I TRIED”" size={26} color={PAL.navy} />
      </g>
    </L>
  );

const StreetView: React.FC<{ readonly now: number }> = ({ now }) => {
  const i = roomOf(now);
  const gone = 1 - ease(now, T.hour - 0.6, T.hour);
  const q = [pop(now, T.career) * gone, pop(now, T.relation) * gone, pop(now, T.grief) * gone];
  const leave = walk(now, T.home, T.home + 2, STREET.table - 330, STREET.table - 560);
  const cushion = 1 - ease(now, T.disappears, T.disappears + 1.2);
  const frame = ease(now, T.build, T.build + 2.6);
  return (
    <SafeShot now={now} keys={S_KEYS} worldW={STREET_W}>
      <Street>
        {/* 1 · the quiet room */}
        {i === 0 && (
          <g>
            <Lena x={520} y={FEET} scale={CAST_S} expression={now < T.frontDesk ? "neutral" : now < T.hour ? "worried" : "happy"} leftArm={20} rightArm={now > T.hour ? 60 : 20} />
            <Thought x={1380} n={2} p={q[0]} />
            <Thought x={1560} n={3} p={q[1]} />
            <Thought x={1740} n={5} p={q[2]} />
          </g>
        )}
        {/* 2 · the restaurant */}
        {i >= 0 && i <= 1 && (
          <g>
            <Seat x={STREET.table + 330} s={CAST_S} facing={-1} />
            <Seat x={STREET.table + 560} s={CAST_S} facing={-1} />
            {now < T.home + 0.2 && <Seat x={STREET.table - 330} s={CAST_S} />}
            <Person n={0} x={STREET.table + 330} y={FEET} scale={CAST_S} sitting facing={-1} expression={now > T.judged ? "smug" : "happy"} leftArm={now > T.intense && now < T.letThem ? 60 : 20} rightArm={20} />
            <Person n={1} x={STREET.table + 560} y={FEET} scale={CAST_S} sitting facing={-1} expression={now > T.judged ? "worried" : "happy"} leftArm={20} rightArm={20} hold={now < T.bait ? <CastG><rect x={-24} y={-42} width={48} height={84} rx={9} fill="#23263a" stroke={PAL.ink} strokeWidth={2} /></CastG> : undefined} />
            {now < T.home ? (
              <Lena x={STREET.table - 330} y={FEET} scale={CAST_S} sitting expression={now > T.judged ? "neutral" : "happy"} leftArm={20} rightArm={20} />
            ) : (
              <Lena x={leave.x} y={FEET} scale={CAST_S} walkPhase={leave.walkPhase} facing={-1} expression="happy" leftArm={20} rightArm={20} />
            )}
            {now > T.bag && now < T.home + 1.2 && (
              <L kind="props">
                <g stroke={PAL.ink} strokeWidth={2.4}>
                  <path d={`M ${STREET.table - 470} ${FEET} L ${STREET.table - 480} ${FEET - 120} L ${STREET.table - 360} ${FEET - 120} L ${STREET.table - 370} ${FEET} Z`} fill="#7a5236" />
                  <path d={`M ${STREET.table - 455} ${FEET - 120} Q ${STREET.table - 420} ${FEET - 180} ${STREET.table - 385} ${FEET - 120}`} fill="none" strokeWidth={6} />
                </g>
              </L>
            )}
          </g>
        )}
        {/* 3 · the open workshop */}
        {i >= 1 && (
          <g>
            <Cushion x={STREET.bench - 520} y={FEET} o={cushion} />
            {frame > 0.01 && (
              <L kind="props">
                <g stroke={PAL.ink} strokeWidth={2.4}>
                  {[0, 1, 2, 3].map((k) => {
                    const pk = clamp01(frame * 4 - k);
                    return pk > 0.01 ? <rect key={k} x={STREET.bench - 150 + (k % 2) * 150} y={FEET - 322 - 100 * (Math.floor(k / 2) + 1) * pk} width={150} height={100 * pk} fill={["#e9c46a", "#2a9d8f", "#f4a261", "#e76f51"][k]} /> : null;
                  })}
                </g>
              </L>
            )}
            <Lena x={STREET.bench - 520 + (now > T.disappears ? 160 : 0) * ease(now, T.disappears, T.disappears + 1.2)} y={FEET} scale={CAST_S} sitting={now < T.disappears + 0.6} expression={now < T.disappears ? "smug" : now < T.price ? "worried" : "neutral"} leftArm={20} rightArm={now > T.build && now < T.price ? 80 : 20} />
          </g>
        )}
        <HostLive now={now} x={[260, STREET.table + 760, STREET.bench + 620][i]} y={FEET} scale={HOST_S} pose="free" leftArm={20} rightArm={110} pointer="point" facing={i === 0 ? 1 : -1} opacity={1 - win(now, T.social - 0.4, T.social + 1.6, 0.3, 0.3) - win(now, T.third - 0.4, T.third + 1.6, 0.3, 0.3)} />
      </Street>
    </SafeShot>
  );
};

const StreetOverlay: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <ActCard now={now} at={A0 + 0.2} out={T.reel - 0.2} n="ACT 7" title="THE HIDDEN COST" color={PAL.plum} />
    <Chip x={1300} y={300} t="the highlight reel" p={win(now, T.reel, T.silence - 0.3, 0.3, 0.3)} size={44} />
    <Chip x={1300} y={420} t="WEEK TWO: the noise stops" p={win(now, T.week2, T.silence - 0.3, 0.3, 0.3)} size={44} fill="#fff1c9" />
    <Chip x={960} y={170} t="COST 1 · SILENCE" p={win(now, T.silence, T.notCreate - 0.3, 0.3, 0.3)} size={50} fill="#dff0f7" />
    <HandCaption now={now} text="feeds · podcasts · snacks · busywork" start={T.covered - 1.6} end={T.covered + 1} hide={T.frontDesk} x={960} y={300} size={48} />
    {now > T.career - 0.2 && now < T.notCreate && (
      <g opacity={win(now, T.career, T.notCreate - 0.3, 0.3, 0.3)}>
        {["the career you've outgrown", "the relationship you call fine", "the grief you never sat with"].map((l, k) => (
          <Chip key={l} x={920} y={300 + k * 95} t={l} p={pop(now, [T.career, T.relation, T.grief][k])} size={32} />
        ))}
      </g>
    )}
    <Chip x={960} y={170} t="the phone was the curtain" p={win(now, T.notCreate, T.heavier - 0.2, 0.3, 0.3)} size={46} />
    <HandCaption now={now} text="clarity can feel heavier" start={T.heavier} end={T.heavier + 2} hide={T.hour} x={1000} y={200} size={56} />
    {now > T.hour - 0.2 && now < T.social && (
      <g opacity={win(now, T.hour, T.social - 0.3, 0.3, 0.3)}>
        <VsPanels x={1180} y={290} a={{ h: "1 HONEST HOUR", lines: ["face it"], mark: "tick" }} b={{ h: "A NUMB DECADE", lines: ["hide it"], mark: "cross" }} pa={pop(now, T.hour)} pb={pop(now, T.hour + 1.2)} w={330} hgt={200} />
      </g>
    )}
    {/* restaurant */}
    <Chip x={960} y={150} t="COST 2 · SOCIAL FRICTION" p={win(now, T.social, T.bait - 0.3, 0.3, 0.3)} size={48} fill="#fde2e4" />
    {now > T.bonding - 0.2 && now < T.bait && (
      <g opacity={win(now, T.bonding, T.bait - 0.3, 0.3, 0.3)}>
        {["shared scrolling", "shared outrage", "one more drink"].map((l, k) => (
          <Chip key={l} x={[460, 960, 1460][k]} y={260} t={l} p={pop(now, [T.bonding + 1.2, T.outrage, T.drink][k])} size={38} />
        ))}
      </g>
    )}
    <Chip x={960} y={150} t="phone stays in the bag" p={win(now, T.bag, T.home - 0.2, 0.3, 0.3)} size={44} tick />
    <Chip x={960} y={150} t="home when you said" p={win(now, T.home, T.cheer - 0.1, 0.3, 0.2)} size={44} tick />
    <Chip x={960} y={150} t="not everyone will cheer" p={win(now, T.cheer, T.intense - 0.2, 0.3, 0.3)} size={44} />
    <Speech x={1460} y={170} lines={[now < T.rigid ? "Intense." : now < T.changed ? "Rigid." : "Changed."]} tx={1290} ty={300} p={win(now, T.intense, T.letThem, 0.2, 0.3)} size={46} />
    <Stamp now={now} at={T.letThem} x={700} y={200} t="LET THEM" c={PAL.blue} out={T.third - 0.3} size={60} />
    <Chip x={820} y={330} t="not a popularity contest" p={win(now, T.contest, T.third - 0.3, 0.3, 0.3)} size={40} />
    {/* workshop */}
    <Chip x={1300} y={170} t="COST 3 · YOU LOSE YOUR EXCUSES" p={win(now, T.third, T.lockIn - 0.3, 0.3, 0.3)} size={42} fill="#fff1c9" />
    <HandCaption now={now} text="“I'd be unstoppable…”" start={T.unstoppable - 0.2} end={T.unstoppable + 1.6} hide={T.lockIn} x={1300} y={300} size={56} />
    <Chip x={1300} y={170} t="the cushion disappears" p={win(now, T.disappears, T.build - 0.2, 0.3, 0.3)} size={44} />
    {now > T.build - 0.2 && now < T.price && (
      <g opacity={win(now, T.build, T.price - 0.2, 0.3, 0.3)}>
        {["build the thing", "risk failing in public", "meet your real limits"].map((l, k) => (
          <Chip key={l} x={1440} y={180 + k * 95} t={l} p={pop(now, [T.build, T.fail, T.limits][k])} size={38} tick />
        ))}
      </g>
    )}
    <Stamp now={now} at={T.price} x={1300} y={200} t="THE TRUE PRICE" out={ACT7_END + 1} size={56} />
    <HandCaption now={now} text="the person you are, un-numbed" start={T.meet + 1} end={T.meet + 3.4} hide={ACT7_END + 1} x={1300} y={330} size={50} />
  </g>
);

const Act7Body: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <StreetView now={now} />
    <StreetOverlay now={now} />
  </g>
);
export const ACT7_SCENES = [mkScene("Act7", A0, ACT7_END, Act7Body)];

export const ACT7_SFX = [
  cue(A0 + 0.2, "swipe"),
  cue(T.reel, "pop"),
  cue(T.week2, "pop-small"),
  cue(T.silence, "ding"),
  cue(T.covered - 1.6, "marker"),
  cue(T.frontDesk, "deskbell"),
  cue(T.career, "footsteps"),
  cue(T.relation, "pop-small"),
  cue(T.grief, "pop-small"),
  cue(T.curtain, "swipe"),
  cue(T.hour, "pop"),
  cue(T.hour + 1.2, "pop"),
  cue(T.social - 0.4, "whoosh"),
  cue(T.bonding + 1.2, "pop-small"),
  cue(T.outrage, "pop-small"),
  cue(T.drink, "clink"),
  cue(T.bag, "click"),
  cue(T.home, "footsteps"),
  cue(T.intense, "pop"),
  cue(T.rigid, "pop"),
  cue(T.changed, "pop"),
  cue(T.letThem, "clank"),
  cue(T.contest, "pop-small"),
  cue(T.third - 0.4, "whoosh"),
  cue(T.unstoppable - 0.2, "marker"),
  cue(T.disappears, "power-down"),
  cue(T.build, "knock"),
  cue(T.fail, "pop-small"),
  cue(T.limits, "pop-small"),
  cue(T.price, "clank"),
];
