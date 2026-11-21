// Story 12 · HOOK + TURN (0 → the dive into Noah's head), script-beats.md "HOOK" / "TURN" / the first CH 1 line.
//  A  LIVING ROOM, 10:47 PM: Noah on the sofa, phone buzz → zoom on him + the big phone types "Can we talk tomorrow?"
//     → "What does overthinking actually do?" (hand caption) while the four words lift off and circle his head.
//  B  "Meet Noah" (pull back wide, name tag, Trump at the window side, 10:47 PM clock banner) → the phone again: four
//     words, the "?" grows ("No emoji…") → he re-reads: a fan of screens (READ · AGAIN · LAST SEEN · FRIDAY'S EMAIL).
//  C  The wall above the sofa: REPETITIVE NEGATIVE THINKING → REPLAY (past, ←) + PREVIEW (future, →) curl into one
//     loop labelled OVERTHINKING.
//  D  The night strip (10:47 PM → 9:00 AM) with five icons on "body / sleep / decisions / mood / breaks the loop";
//     "Spoiler": a door with a "?" at 9 AM, Trump winks.
//  E  "inside Noah's head": camera onto his head → HeadDive into the HEAD ROOM (continues in ch1.tsx).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { HandCaption } from "./lib/ui";
import { win } from "./lib/bits";
import { LoopBrain, NameTag, Noah, PAL } from "./lib/cast";
import { HostLive } from "./lib/host";
import { ClockBanner, NightStrip, PhoneBig, WordPill, ease, lerp, pop } from "./lib/kit";
import { O } from "./lib/places";
import { mkScene } from "./lib/scene";
import { FLAT, FLAT_W, Flat, HEAD, HEAD_W, Headroom, SCREEN } from "./lib/sets";
import { HeadDive } from "./lib/transitions";
import { Txt } from "./lib/ui";
import { CamKey, SafeShot, circleOnScreen, headOf } from "./lib/view";
import { at, endOf } from "./lib/words";

const INK = PAL.ink;
export const T = {
  lose: at("You could lose"),
  words4: at("four words from your boss"),
  costs: at("what it costs"),
  what: at("What does overthinking actually do"),
  whatEnd: endOf("What does overthinking actually do"),
  meet: at("Meet Noah"),
  ten47: at("ten forty-seven"),
  boss: at("his boss just sent"),
  four: at("Four words", 9),
  can: at("Can we talk tomorrow", 9),
  canEnd: endOf("Can we talk tomorrow", 9),
  emoji: at("No emoji"),
  serious: at("nothing serious"),
  qmark: at("Just a question mark"),
  once: at("Noah reads it once"),
  again: at("Then again"),
  online: at("last online"),
  email: at("opens his last email"),
  friday: at("the one from Friday"),
  too: at("reads that too"),
  psych: at("Psychologists have a name"),
  rnt: at("Repetitive negative thinking"),
  past: at("Going over the past"),
  rum: at("is called rumination"),
  future: at("Running through the future"),
  worry: at("is called worry"),
  call: at("Most of us just call it"),
  over: at("overthinking", at("Most of us just call it")),
  tonight: at("So tonight"),
  hour: at("hour by hour"),
  body: at("his body"),
  sleep: at("his sleep"),
  decisions: at("his decisions"),
  mood: at("and his mood"),
  breaks: at("actually breaks the loop"),
  spoiler: at("Spoiler"),
  notWhat: at("is not what he thinks"),
  see: at("To see where the loop"),
  inside: at("inside Noah's head"),
  long: at("For a long time"),
};

// ------------------------------------------------------------------ A–E: the living room
const NOAH_X = FLAT.sofa - 80;
const NOAH_HEAD = headOf({ x: NOAH_X, y: 905, scale: 1.5, sitting: true });
const HOST_X = 200;
export const DIVE = { start: T.inside - 0.1, dur: 1.4 };
const LIV_KEYS: readonly CamKey[] = [
  [0, 1.0, 900, 540],
  [0.6, 1.0, 900, 540],
  [1.8, 1.5, 1150, 520],
  [T.meet - 0.2, 1.5, 1150, 520],
  [T.meet + 0.9, 1.0, 900, 540],
  [T.four - 0.4, 1.0, 900, 540],
  [T.four + 0.6, 1.4, 1120, 520],
  [T.once - 0.3, 1.4, 1120, 520],
  [T.once + 0.6, 1.25, 1150, 500],
  [T.psych - 0.2, 1.25, 1150, 500],
  [T.psych + 0.9, 1.15, 1150, 400],
  [T.tonight - 0.3, 1.15, 1150, 400],
  [T.tonight + 0.9, 1.0, 900, 560],
  [T.see - 0.1, 1.0, 900, 560],
  [T.see + 1.4, 1.6, NOAH_X, 560],
];

/** Fan of re-read screens next to Noah's head (world coords). */
const REREAD = [
  { t: "READ", k: "once" },
  { t: "READ AGAIN", k: "again" },
  { t: "LAST SEEN 10:41", k: "online" },
  { t: "FRIDAY'S EMAIL", k: "email" },
] as const;
const Screens: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    {REREAD.map((r, i) => {
      const t = T[r.k];
      const p = pop(now, t) * (1 - ease(now, T.psych - 0.4, T.psych + 0.2));
      if (p <= 0.01) return null;
      const x = 1330 + (i % 2) * 40;
      const y = 250 + i * 72;
      const w = r.t.length * 15 + 60;
      return (
        <g key={r.t} transform={`translate(${x} ${y}) rotate(${(i % 2 ? 4 : -4) * (1 - Math.min(1, p))}) scale(${Math.min(1.1, p)})`} opacity={Math.min(1, p * 1.5)}>
          <rect x={-w / 2} y={-30} width={w} height={56} rx={12} fill={i === 3 ? "#fde9cf" : "#e2e6f0"} {...O} />
          <Txt x={0} y={9} t={r.t} size={26} color={PAL.navy} />
        </g>
      );
    })}
  </g>
);

/** The wall diagram (world): title, REPLAY ← and → PREVIEW, which curl into a loop labelled OVERTHINKING. */
const LoopWall: React.FC<{ readonly now: number }> = ({ now }) => {
  const out = 1 - ease(now, T.tonight + 0.2, T.tonight + 0.8);
  if (now < T.psych + 0.6 || out <= 0.01) return null;
  const cx = 1200;
  const title = pop(now, T.rnt);
  const L = ease(now, T.past, T.past + 0.8);
  const R = ease(now, T.future, T.future + 0.8);
  const ring = ease(now, T.call, T.over + 0.6);
  const word = pop(now, T.over);
  const spin = (now - T.over) * 1.4;
  return (
    <g opacity={out}>
      {title > 0.01 && (
        <g transform={`translate(${cx} 140) scale(${Math.min(1.1, title)})`} opacity={Math.min(1, title * 1.5)}>
          <rect x={-300} y={-34} width={600} height={60} rx={14} fill={PAL.paper} {...O} />
          <Txt x={0} y={8} t="REPETITIVE NEGATIVE THINKING" size={28} color={PAL.navy} />
        </g>
      )}
      {/* the loop (drawn as the two arrows bend round) */}
      {ring > 0.01 && (
        <g>
          <circle cx={cx} cy={320} r={100} fill="none" stroke={PAL.plum} strokeWidth={10} strokeDasharray={`${ring * 640} 640`} transform={`rotate(-90 ${cx} 320)`} strokeLinecap="round" />
          <circle cx={cx + Math.sin(spin) * 100} cy={320 - Math.cos(spin) * 100} r={13} fill={PAL.coral} {...O} opacity={ring} />
        </g>
      )}
      {L > 0.01 && (
        <g opacity={L * (1 - 0.5 * ring)}>
          <path d={`M ${cx - 60} 250 L ${cx - 60 - 160 * L} 250`} stroke={PAL.blue} strokeWidth={9} strokeLinecap="round" />
          <path d={`M ${cx - 60 - 160 * L} 250 l 22 -16 M ${cx - 60 - 160 * L} 250 l 22 16`} stroke={PAL.blue} strokeWidth={9} strokeLinecap="round" />
          <rect x={cx - 300} y={176} width={200} height={50} rx={12} fill={PAL.paper} {...O} />
          <Txt x={cx - 200} y={210} t="REPLAY" size={30} color={PAL.blue} />
          {now > T.rum && <Txt x={cx - 200} y={300} t="(rumination)" size={26} color={PAL.navy} />}
        </g>
      )}
      {R > 0.01 && (
        <g opacity={R * (1 - 0.5 * ring)}>
          <path d={`M ${cx + 60} 390 L ${cx + 60 + 160 * R} 390`} stroke={PAL.orange} strokeWidth={9} strokeLinecap="round" />
          <path d={`M ${cx + 60 + 160 * R} 390 l -22 -16 M ${cx + 60 + 160 * R} 390 l -22 16`} stroke={PAL.orange} strokeWidth={9} strokeLinecap="round" />
          <rect x={cx + 100} y={410} width={210} height={50} rx={12} fill={PAL.paper} {...O} />
          <Txt x={cx + 205} y={444} t="PREVIEW" size={30} color="#b8621b" />
          {now > T.worry && <Txt x={cx + 205} y={360} t="(worry)" size={26} color={PAL.navy} />}
        </g>
      )}
      {word > 0.01 && (
        <g transform={`translate(${cx} 332) scale(${Math.min(1.1, word)})`}>
          <rect x={-104} y={-30} width={208} height={52} rx={12} fill="#f3e3f7" {...O} />
          <Txt x={0} y={7} t="OVERTHINKING" size={26} color={PAL.plum} />
        </g>
      )}
    </g>
  );
};

/** The four words circling Noah's head (world). */
const Orbit: React.FC<{ readonly now: number; readonly cx: number; readonly cy: number }> = ({ now, cx, cy }) => {
  const p = ease(now, T.what - 0.2, T.what + 0.6) * (1 - ease(now, T.meet - 0.2, T.meet + 0.3));
  if (p <= 0.01) return null;
  const words = ["Can", "we", "talk", "tomorrow?"];
  return (
    <g>
      {words.map((w, i) => {
        const a = (now - T.what) * 1.1 + (i / words.length) * 2 * Math.PI;
        const r = lerp(30, 210, p);
        return <WordPill key={w} x={cx + Math.cos(a) * r} y={cy - 40 + Math.sin(a) * r * 0.45} t={w} o={p} size={30} />;
      })}
    </g>
  );
};

export const LivingView: React.FC<{ readonly now: number }> = ({ now }) => {
  const hostPoint = win(now, T.meet, T.four - 0.3) + win(now, T.psych + 0.6, T.tonight - 0.2);
  const wink = now > T.spoiler && now < T.notWhat + 1.6;
  // Trump only in the wide shots: he steps out while the camera is close (never cropped at the frame edge)
  const hostO = Math.max(win(now, -1, 1.5, 0.3, 0.3), win(now, T.meet + 0.7, T.four - 0.45, 0.3, 0.3), win(now, T.tonight + 0.8, T.see + 0.9, 0.3, 0.3));
  return (
    <SafeShot now={now} keys={LIV_KEYS} worldW={FLAT_W}>
      <Flat hour="evening" clock="10:47">
        <LoopWall now={now} />
        <HostLive
          now={now}
          x={HOST_X}
          y={905}
          scale={0.68}
          pose={hostPoint > 0.5 ? "free" : "rest"}
          leftArm={20}
          rightArm={hostPoint > 0.5 ? 110 : 20}
          pointer={hostPoint > 0.5 ? "point" : "up"}
          mood={wink ? "wink" : now > T.psych && now < T.tonight ? "thinking" : "happy"}
          look={0.6}
          opacity={hostO}
        />
        <Noah
          x={NOAH_X}
          y={905}
          scale={1.5}
          sitting
          expression={now < T.meet ? "worried" : now < T.emoji ? "neutral" : "worried"}
          hold={<rect x={-14} y={-24} width={28} height={48} rx={5} fill={PAL.navy} stroke={INK} strokeWidth={1.4} />}
          tired={0}
        />
        <Screens now={now} />
        <Orbit now={now} cx={NOAH_HEAD.x} cy={NOAH_HEAD.y} />
        {pop(now, T.meet + 0.3) > 0.01 && now < T.four && (
          <g opacity={Math.min(1, pop(now, T.meet + 0.3))}>
            <NameTag x={NOAH_X + 30} y={330} name="NOAH" sub="that's you, tonight" />
          </g>
        )}
      </Flat>
    </SafeShot>
  );
};

/** Screen-space layer over the living room: phone close-ups, caption, clock banner, night strip. */
const LivingOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const ph1 = win(now, 1.4, T.what - 0.1, 0.4, 0.4);
  const ph2 = win(now, T.four + 0.2, T.once - 0.2, 0.4, 0.4);
  const phone = Math.max(ph1, ph2);
  const typed = ph1 > ph2 ? ease(now, 1.8, 3.6) : 1;
  const q = ease(now, T.qmark, T.qmark + 1.4);
  const strip = win(now, T.tonight + 0.4, T.see - 0.4, 0.5, 0.5);
  const iconAt = [T.body, T.sleep, T.decisions, T.mood, T.breaks];
  return (
    <g>
      {phone > 0.01 && (
        <g opacity={phone} transform={`translate(${(1 - phone) * 300} 0)`}>
          <PhoneBig x={1520} y={560} s={1.05} p={typed} q={ph2 > 0.5 ? q : 0} time="10:47" rot={4} />
        </g>
      )}
      <HandCaption now={now} text="What does overthinking actually do?" start={T.what} end={T.whatEnd} hide={T.meet - 0.2} x={700} y={130} size={64} />
      <ClockBanner now={now} at={T.ten47 - 0.2} out={T.four - 0.4} time="10:47 PM" title="TUESDAY · THE TEXT" h={10} m={47} />
      <NightStrip now={now} y={110} p={strip} upTo={1} icons={iconAt.map((t) => pop(now, t))} door={pop(now, T.spoiler)} />
    </g>
  );
};

// ------------------------------------------------------------------ E: into the head
export const HeadView: React.FC<{ readonly now: number; readonly keys?: readonly CamKey[] }> = ({ now, keys = HEAD_IN_KEYS }) => (
  <SafeShot now={now} keys={keys} worldW={HEAD_W}>
    <Headroom wheel={(now - T.inside) * 20} outside="evening">
      <ScreenText now={now} />
      <LoopBrain x={HEAD.projector + 330} y={905} scale={0.9} mood="worried" leftArm={20} rightArm={60} />
    </Headroom>
  </SafeShot>
);
/** What the projector screen shows: the text (fades out at "For a long time", when ch1 takes the screen over). */
const ScreenText: React.FC<{ readonly now: number }> = ({ now }) => {
  const o = 1 - ease(now, T.long, T.long + 0.5);
  if (o <= 0.01) return null;
  return (
    <g opacity={o}>
      <Txt x={SCREEN.x + SCREEN.w / 2} y={SCREEN.y + SCREEN.h / 2 + 18} t="Can we talk tomorrow?" size={56} color={PAL.navy} />
    </g>
  );
};
export const HEAD_IN_KEYS: readonly CamKey[] = [[0, 1.0, 1000, 540]];

const HookBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const living = (
    <g>
      <LivingView now={now} />
      <LivingOverlay now={now} />
    </g>
  );
  if (now < DIVE.start) return living;
  const head = circleOnScreen(LIV_KEYS, now, NOAH_HEAD, FLAT_W);
  return <HeadDive now={now} start={DIVE.start} dur={DIVE.dur} head={head} outside={<LivingView now={now} />} inside={<HeadView now={now} />} />;
};

export const HOOK_END = DIVE.start + DIVE.dur;
export const HOOK_SCENES = [mkScene("Hook", 0, HOOK_END, HookBody)];

const t = (at: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at, name, ...(gain !== undefined ? { gain } : {}) });
export const HOOK_SFX: SfxCue[] = [
  t(0.05, "phone-buzz"),
  t(1.5, "whoosh-soft"),
  t(1.85, "notification"),
  t(3.0, "typing", 0.6),
  t(T.what, "pop-small"),
  t(T.what + 0.4, "whoosh-soft"),
  t(T.meet, "whoosh"),
  t(T.meet + 0.35, "pop"),
  t(T.ten47 - 0.1, "clock-tick"),
  t(T.four + 0.2, "swipe"),
  t(T.can, "ding"),
  t(T.emoji, "click"),
  t(T.serious, "click"),
  t(T.qmark + 0.1, "boing"),
  t(T.once, "pop-small"),
  t(T.again, "pop-small"),
  t(T.online, "pop-small"),
  t(T.email, "swipe"),
  t(T.psych + 0.1, "whoosh-soft"),
  t(T.rnt, "pop"),
  t(T.past, "marker"),
  t(T.future, "marker"),
  t(T.call, "whoosh-soft"),
  t(T.over, "ding"),
  t(T.tonight + 0.4, "swipe"),
  t(T.body, "pop-small"),
  t(T.sleep, "pop-small"),
  t(T.decisions, "pop-small"),
  t(T.mood, "pop-small"),
  t(T.breaks, "sparkle-twinkle"),
  t(T.spoiler, "click"),
  t(T.see + 0.2, "whoosh-soft"),
  t(DIVE.start + 0.1, "whoosh"),
];
