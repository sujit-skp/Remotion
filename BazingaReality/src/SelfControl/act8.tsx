// Story 14 · ACT 8 "The quiet freedom" ("Come back to that room at 11:42 PM." → the end).
// APARTMENT at night again (Act 1's set). The giant phone still stands in the living room with its field; Lena steps
// out of the field; the machinery she now recognises (the attorney, the wave + the ten-minute clock); ownership of
// her minutes (desk → the couch with someone she loves → relaxing with a book); Epictetus on freedom; the leash; the
// widening space; the steel boots come off (coral sneakers); which trap is yours; the phone goes to the kitchen
// charger; Trump says goodbye. The last 2 s fade to black (compositions.tsx FadeOut).
import React from "react";
import { Chip, win } from "./lib/bits";
import { ActCard } from "./lib/beats";
import { QuoteCard, Stamp, cue } from "./lib/cards";
import { CAST_S, Counsel, HOST_S, Lena, PAL, Person } from "./lib/cast";
import { HostLive } from "./lib/host";
import { ClockBanner, ease, lerp, pop } from "./lib/kit";
import { Boots, FieldRings, GiantPhone, PullLines, SmallPhone, Timer } from "./lib/props";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { APT, APT_W, Apartment, FEET } from "./lib/sets";
import { Txt } from "./lib/ui";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at, endOf } from "./lib/words";
import { ACT7_END } from "./act7";

const A0 = ACT7_END;
const T = {
  room: at("Come back to that room", A0),
  still: at("The giant phone is still there", A0),
  apps: at("The apps did not go out of business", A0),
  algos: at("The algorithms did not grow a conscience", A0),
  magnet: at("The magnet did not disappear", A0),
  else: at("Something else happened", A0),
  stepped: at("You stepped out of its field", A0),
  tug: at("You still feel the tug", A0),
  stone: at("You are not made of stone", A0),
  tuesday: at("On a brutal Tuesday", A0),
  recognize: at("But now you recognize the machinery", A0),
  smile: at("You smile at the defense attorney", A0),
  wave: at("You see the wave rising", A0),
  clock: at("start a quiet ten-minute clock", A0),
  deprived: at("You do not feel deprived", A0),
  rare: at("You feel something rare", A0),
  own: at("Ownership of your own minutes", A0),
  work: at("When you say you will work for two hours", A0),
  love: at("When you sit across from someone you love", A0),
  relax: at("And when you relax, you enjoy it", A0),
  choice: at("because it is a choice", A0),
  epictetus: at("Epictetus put the whole question of freedom", A0),
  master: at("He is the master of every man", A0),
  ask: at("So ask yourself", A0),
  leash: at("Who holds the leash on your attention", A0),
  grab: at("whatever can grab your attention on command", A0),
  life: at("owns your life", A0),
  war: at("Real self-control is not a war", A0),
  space: at("widening the space between the pull and your hand", A0),
  noise: at("just background noise", A0),
  hum: at("The magnet will always hum", A0),
  boots: at("You just stopped wearing steel boots", A0),
  honest: at("So, be honest", A0),
  which: at("Of the four traps", A0),
  t1: at("The White-Knuckle Illusion.", at("Of the four traps", A0)),
  t2: at("Moral Licensing.", at("Of the four traps", A0)),
  t3: at("Emotional Anesthesia.", at("Of the four traps", A0)),
  t4: at("Or the What-the-Hell Collapse", A0),
  comments: at("Drop the name of your trap in the comments", A0),
  alone: at("you are not alone", A0),
  tonight: at("Put the phone in another room tonight", A0),
  next: at("I'll see you in the next one", A0),
};
export const FILM_END = Math.round((endOf("I'll see you in the next one", A0) + 3.0) * 30) / 30;

const GX = 1560; // the giant phone (Act 1 spot)
const GH = 520;
const PARTNER = 1880;
const ON_COUCH = 2120;
const A_KEYS: readonly CamKey[] = [
  [A0, 1.0, 1180, 540],
  [T.work - 0.6, 1.0, 1180, 540],
  [T.work + 0.6, 1.0, 1000, 540],
  [T.love - 0.6, 1.0, 1000, 540],
  [T.love + 1.2, 1.0, 1900, 540],
  [T.tonight - 0.6, 1.0, 1900, 540],
  [T.tonight + 1.6, 1.0, 3600, 540],
];
const lenaAt = (now: number) => {
  if (now < T.stepped) return walk(now, A0, A0 + 0.01, 1300, 1300);
  if (now < T.work - 0.4) return walk(now, T.stepped, T.stepped + 1.8, 1300, 960);
  return { x: -1, walkPhase: undefined };
};
const AptView: React.FC<{ readonly now: number }> = ({ now }) => {
  const field = 1 - 0.35 * ease(now, T.stepped, T.stepped + 1.8);
  const tug = win(now, T.tug, T.recognize, 0.4, 0.4);
  const l = lenaAt(now);
  const counsel = win(now, T.smile - 0.2, T.wave, 0.4, 0.4);
  const sneakers = now > T.boots + 0.6;
  const seated = now > T.love + 0.6;
  const atDesk = now > T.work - 0.4 && now < T.love + 0.6;
  const kitchen = now > T.tonight + 0.4;
  return (
    <SafeShot now={now} keys={A_KEYS} worldW={APT_W}>
      <Apartment clock="11:42" clocks={false}>
        <L kind="props">
          <FieldRings x={GX} y={FEET - GH / 2} r={300} now={now} o={0.85 * field} sharp={0} />
          <PullLines x0={GX - 160} y0={FEET - 360} x1={l.x > 0 ? l.x + 80 : 900} y1={FEET - 300} now={now} p={tug * 0.7} n={3} spread={80} />
        </L>
        <GiantPhone x={GX} y={FEET} h={GH} now={now} badge={pop(now, T.still + 0.8) * (1 - ease(now, T.stepped, T.stepped + 0.5))} />
        {/* standing beats (until she sits at the desk) */}
        {l.x > 0 && <Lena x={l.x} y={FEET} scale={CAST_S} walkPhase={l.walkPhase} facing={now < T.stepped + 1.8 && now > T.stepped ? -1 : 1} expression={now < T.stepped ? "neutral" : now < T.recognize ? "happy" : "happy"} leftArm={20} rightArm={tug > 0.3 ? 40 : 20} />}
        {counsel > 0.01 && <Counsel x={GX - 260} y={FEET} scale={CAST_S} facing={-1} opacity={counsel} expression="smug" leftArm={25} rightArm={20} />}
        {now > T.clock - 0.2 && now < T.work - 0.4 && <Timer x={GX - 360} y={360} s={0.9} left={lerp(10, 2, ease(now, T.clock, T.work - 0.6))} />}
        {/* the desk: two hours get done */}
        {atDesk && <Lena x={APT.chair + 10} y={FEET} scale={CAST_S} sitting expression="happy" leftArm={20} rightArm={50} />}
        {/* the couch: someone she loves, then a book */}
        {seated && (
          <g>
            <Person n={4} x={PARTNER} y={FEET} scale={CAST_S} sitting expression="happy" leftArm={20} rightArm={now < T.relax ? 50 : 20} />
            <Lena x={ON_COUCH} y={FEET} scale={CAST_S} sitting facing={-1} boots={sneakers ? "sneakers" : "steel"} expression={now < T.epictetus ? "happy" : now < T.boots ? "neutral" : "happy"} leftArm={20} rightArm={20} hold={now > T.relax + 0.4 && now < T.tonight ? <g><rect x={-30} y={-30} width={60} height={42} rx={4} fill="#2a9d8f" stroke={PAL.ink} strokeWidth={2} /><path d="M 0 -30 L 0 12" stroke={PAL.paper} strokeWidth={3} /></g> : undefined} />
          </g>
        )}
        {seated && now > T.boots + 0.3 && (
          <g opacity={ease(now, T.boots + 0.3, T.boots + 1)}>
            <Boots x={2370 - 40 * (1 - ease(now, T.boots + 0.3, T.boots + 1))} y={FEET} s={1.4} />
          </g>
        )}
        {/* the kitchen charger */}
        {kitchen && (
          <g>
            <SmallPhone x={APT.counter - 120} y={FEET - 380} s={1.5} glow={0.6} />
            <L kind="props">
              <path d={`M ${APT.counter - 120} ${FEET - 318} Q ${APT.counter - 60} ${FEET - 300} ${APT.counter - 20} ${FEET - 340}`} fill="none" stroke={PAL.ink} strokeWidth={5} />
            </L>
          </g>
        )}
        <HostLive now={now} x={kitchen ? APT.counter - 520 : 420} y={FEET} scale={HOST_S} pose="free" leftArm={kitchen && now > T.next ? 150 : 20} rightArm={kitchen && now > T.next ? 150 : 110} pointer={kitchen ? "up" : "point"} facing={1} opacity={win(now, A0 - 1, T.still + 2, 0.1, 0.4) + (kitchen ? ease(now, T.tonight + 1.2, T.tonight + 1.8) : 0)} />
      </Apartment>
    </SafeShot>
  );
};

/** The widening space between the pull and the hand (screen space, couch view). */
const Space: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = win(now, T.space, T.hum, 0.3, 0.3);
  if (p <= 0.01) return null;
  const k = ease(now, T.space + 0.6, T.noise);
  const x0 = 790;
  const x1 = lerp(900, 1150, k);
  return (
    <L kind="overlay">
      <g opacity={p}>
        <path d={`M ${x0} 250 L ${x1} 250 M ${x0} 230 L ${x0} 270 M ${x1} 230 L ${x1} 270`} stroke={PAL.blue} strokeWidth={6} strokeLinecap="round" />
        <Txt x={(x0 + x1) / 2} y={210} t="THE SPACE" size={38} color={PAL.blue} />
      </g>
    </L>
  );
};

const AptOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const sameList = win(now, T.apps, T.else - 0.2, 0.3, 0.3);
  const machinery = win(now, T.recognize, T.deprived - 0.2, 0.3, 0.3);
  const traps = win(now, T.which, T.tonight - 0.2, 0.3, 0.3);
  return (
    <g>
      <ActCard now={now} at={A0 + 0.2} out={T.still - 0.2} n="ACT 8" title="THE QUIET FREEDOM" color={PAL.teal} />
      <ClockBanner now={now} at={T.still} out={T.stepped} time="11:42 PM" title="THE SAME ROOM" h={11} m={42} side="right" />
      {sameList > 0.01 && (
        <g opacity={sameList}>
          <Chip x={440} y={220} t="the apps: still here" p={pop(now, T.apps)} size={36} />
          <Chip x={440} y={320} t="the algorithms: no conscience" p={pop(now, T.algos)} size={34} />
          <Chip x={440} y={420} t="the magnet: still humming" p={pop(now, T.magnet)} size={36} />
        </g>
      )}
      <Stamp now={now} at={T.stepped} x={340} y={200} t="OUT OF THE FIELD" c={PAL.blue} out={T.tug - 0.2} size={44} />
      <Chip x={350} y={200} t="the tug is still there" p={win(now, T.tug, T.recognize - 0.2, 0.3, 0.3)} size={30} />
      <Chip x={350} y={290} t="a brutal Tuesday" p={win(now, T.tuesday, T.recognize - 0.2, 0.3, 0.3)} size={30} fill="#fde2e4" />
      {machinery > 0.01 && (
        <g opacity={machinery}>
          <Chip x={350} y={200} t="you know the machinery" p={pop(now, T.recognize)} size={30} tick />
          <Chip x={350} y={290} t="smile at the attorney" p={pop(now, T.smile)} size={30} tick />
          <Chip x={350} y={380} t="10 min · the wave passes" p={pop(now, T.wave)} size={30} tick />
        </g>
      )}
      <Chip x={350} y={220} t="not deprived" p={win(now, T.deprived, T.own - 0.2, 0.3, 0.3)} size={40} />
      <Stamp now={now} at={T.own} x={1380} y={190} t="OWNERSHIP OF YOUR MINUTES" c={PAL.blue} out={T.work + 0.4} size={44} />
      <Chip x={1150} y={220} t="2 hours said → 2 hours done" p={win(now, T.work + 0.6, T.love - 0.4, 0.3, 0.3)} size={42} tick />
      <Chip x={960} y={170} t="actually in the room" p={win(now, T.love + 1.4, T.relax - 0.2, 0.3, 0.3)} size={44} tick />
      <Chip x={960} y={170} t="rest = a choice, not an escape" p={win(now, T.relax, T.epictetus - 0.2, 0.3, 0.3)} size={42} tick />
      <QuoteCard x={960} y={180} lines={["He is the master of every man who has the power", "over the things which another person wishes or does not wish."]} who="Epictetus" p={win(now, T.master, T.ask - 0.2, 0.3, 0.3)} w={1500} size={38} />
      <Chip x={960} y={170} t="WHO HOLDS THE LEASH ON YOUR ATTENTION?" p={win(now, T.leash, T.grab - 0.2, 0.3, 0.3)} size={42} fill="#fff1c9" />
      <Chip x={960} y={150} t="grabs your attention → owns your day" p={win(now, T.grab, T.war - 0.2, 0.3, 0.3)} size={38} />
      <Chip x={960} y={240} t="owns your days → owns your life" p={win(now, T.life, T.war - 0.2, 0.3, 0.3)} size={38} />
      <Chip x={960} y={170} t="not a war against your nature" p={win(now, T.war, T.space - 0.2, 0.3, 0.3)} size={42} />
      <Space now={now} />
      <Chip x={960} y={170} t="the magnet will always hum" p={win(now, T.hum, T.boots, 0.3, 0.3)} size={42} />
      <Stamp now={now} at={T.boots} x={1100} y={200} t="NO MORE STEEL BOOTS" c={PAL.blue} out={T.which - 0.3} size={50} />
      {traps > 0.01 && (
        <g opacity={traps}>
          <Chip x={960} y={110} t="WHICH TRAP RUNS YOUR LIFE?" p={pop(now, T.which)} size={44} fill="#fff1c9" />
          {["1 · White-Knuckle Illusion", "2 · Moral Licensing", "3 · Emotional Anesthesia", "4 · What-the-Hell Collapse"].map((t, k) => (
            <Chip key={t} x={[640, 1280, 640, 1280][k]} y={[195, 195, 270, 270][k]} t={t} p={pop(now, [T.t1, T.t2, T.t3, T.t4][k])} size={34} fill={["#dfe9fb", "#efe6f8", "#dff3ef", "#fdeadb"][k]} />
          ))}
          <Chip x={1580} y={430} t="comment your trap" p={pop(now, T.comments)} size={36} fill="#dff0f7" />
          <Chip x={1580} y={520} t="you are not alone" p={pop(now, T.alone)} size={38} tick />
        </g>
      )}
      <Chip x={960} y={170} t="PHONE → ANOTHER ROOM, TONIGHT" p={win(now, T.tonight + 1.2, FILM_END, 0.3, 0.3)} size={46} fill="#fff1c9" />
      <Chip x={960} y={280} t="see you in the next one" p={pop(now, T.next)} size={40} />
    </g>
  );
};

const Act8Body: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <AptView now={now} />
    <AptOverlay now={now} />
  </g>
);
export const ACT8_SCENES = [mkScene("Act8", A0, FILM_END, Act8Body)];

export const ACT8_SFX = [
  cue(A0 + 0.2, "swipe"),
  cue(T.room, "clock-tick"),
  cue(T.still + 0.8, "notification"),
  cue(T.apps, "pop-small"),
  cue(T.algos, "pop-small"),
  cue(T.magnet, "aura-hum"),
  cue(T.stepped, "footsteps"),
  cue(T.stepped + 0.2, "heavenly-shimmer"),
  cue(T.tug, "pop-small"),
  cue(T.tuesday, "pop"),
  cue(T.recognize, "ding"),
  cue(T.smile, "pop-small"),
  cue(T.clock, "clock-tick"),
  cue(T.own, "clank"),
  cue(T.work + 0.6, "pop"),
  cue(T.love, "whoosh-soft"),
  cue(T.love + 1.4, "pop"),
  cue(T.relax, "pop-small"),
  cue(T.master, "heavenly-shimmer"),
  cue(T.leash, "pop"),
  cue(T.grab, "pop-small"),
  cue(T.life, "pop-small"),
  cue(T.war, "pop"),
  cue(T.space, "whoosh-soft"),
  cue(T.hum, "aura-hum"),
  cue(T.boots, "clank"),
  cue(T.boots + 0.6, "sparkle-twinkle"),
  cue(T.which, "swipe"),
  cue(T.t1, "pop-small"),
  cue(T.t2, "pop-small"),
  cue(T.t3, "pop-small"),
  cue(T.t4, "pop-small"),
  cue(T.comments, "notification"),
  cue(T.alone, "ding"),
  cue(T.tonight - 0.4, "whoosh"),
  cue(T.tonight + 1.2, "click"),
  cue(T.next, "heavenly-shimmer"),
];
