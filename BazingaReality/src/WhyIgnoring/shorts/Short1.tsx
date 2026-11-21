// Short 1 — "The Painkiller Study": hook on Seen + headache pill → injury alarm → pain-region scan →
// 3-week painkiller vs sugar-pill test → "not advice" → "to your brain it's pain" → end tag.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { Brain, Maya } from "../lib/cast";
import { PAL } from "../lib/palette";
import data from "./vo1.json";
import { Captions, Card, END_TAG, EndTag, FLOOR_Y, HeldPhone, Room, ShortShell, Stamp, Txt, Word, captionChunks, makeWords } from "./kit";

const WORDS = (data as { words: Word[] }).words;
const W = makeWords(WORDS);
const CHUNKS = captionChunks(WORDS);
const T = {
  pill: W.at("headache pill"),
  seen: W.at("says Seen"),
  y2010: W.at("In 2010"),
  cost: W.at("cost you"),
  nervous: W.at("To your nervous"),
  leftOnSeen: W.at("left on Seen"),
  alarm: W.at("same alarm"),
  injury: W.at("real injury"),
  scans: W.at("Brain scans show"),
  region: W.at("a region"),
  pain: W.at("physical pain"),
  bone: W.at("A broken bone"),
  punch: W.at("A punch"),
  tried: W.at("So scientists tried"),
  weeks: W.at("For three weeks"),
  painkiller: W.at("ordinary painkiller"),
  sugar: W.at("sugar pill"),
  everyDay: W.at("every single day"),
  group: W.at("The painkiller group"),
  fewer: W.at("fewer hurt feelings"),
  leftOut: W.at("were left out"),
  calmer: W.at("calmer too"),
  advice: W.at("Please don't take"),
  literal: W.at("how literal"),
  brain: W.at("To your brain"),
  drama: W.at("isn't drama"),
  itsPain: W.at("It's pain"),
};
export const S1_END = W.last + END_TAG;

const xfade = (now: number, a: number, b: number, d = 0.25) => ramp(now, a - d, a) * (1 - ramp(now, b - d, b));

const Living: React.FC<{ readonly now: number }> = ({ now }) => {
  const chat = popAt(now, 0.15);
  const seen = popAt(now, T.seen);
  const ring = ramp(now, T.leftOnSeen, T.leftOnSeen + 0.5);
  const pill = popAt(now, T.pill) * (1 - ramp(now, T.nervous - 0.3, T.nervous));
  const y2010 = popAt(now, T.y2010) * (1 - ramp(now, T.nervous - 0.3, T.nervous));
  const injury = popAt(now, T.injury - 0.2);
  const glow = ramp(now, T.cost, T.cost + 0.4) * (1 + 0.1 * Math.sin(now * 7));
  const big = ramp(now, T.alarm, T.alarm + 0.4);
  return (
    <Room wall="#f6dcc3" floor="#d9b48f">
      <rect x={60} y={700} width={140} height={190} rx={6} fill={PAL.teal} />
      <rect x={74} y={714} width={112} height={162} rx={4} fill={PAL.paper} strokeWidth={1.6} />
      <path d="M 900 1200 L 900 800" strokeWidth={5} />
      <path d="M 850 800 L 950 800 L 925 730 L 875 730 Z" fill={PAL.mustard} />
      <path d="M 860 800 L 940 800 L 1010 1180 L 790 1180 Z" fill="#fff4c8" opacity={0.3} stroke="none" />
      {glow > 0 && <circle cx={540} cy={FLOOR_Y - 330} r={(150 + 80 * big) * glow} fill={PAL.orange} opacity={0.32} stroke="none" />}
      <Maya x={540} y={FLOOR_Y} scale={1.55} expression={now < T.seen ? "neutral" : now < T.alarm ? "worried" : "sad"} hold={<HeldPhone />} />
      <Card x={540} y={330} w={780} h={260} s={chat}>
        <circle cx={-330} cy={-80} r={24} fill={PAL.blue} />
        <Txt x={-230} y={-66} t="Ethan" size={40} />
        <path d="M -390 -36 L 390 -36" strokeWidth={2} />
        <rect x={-60} y={-14} width={360} height={84} rx={30} fill={PAL.blue} />
        <Txt x={120} y={42} t="Hey, can we talk?" size={42} c={PAL.paper} hand />
        <g opacity={seen}>
          <Txt x={170} y={112} t="Seen 3:14 PM" size={40} hand />
          {ring > 0 && <ellipse cx={170} cy={98} rx={130 * ring} ry={36 * ring} fill="none" stroke={PAL.bad} strokeWidth={6} />}
        </g>
      </Card>
      {/* hook props: a headache pill "?" and the 2010 badge */}
      <Card x={380} y={545} w={260} h={120} s={pill}>
        {/* a two-colour capsule, tilted */}
        <g transform="translate(-40 0) rotate(-20)">
          <path d="M 0 -30 L -50 -30 A 30 30 0 0 0 -50 30 L 0 30 Z" fill={PAL.blue} />
          <path d="M 0 -30 L 50 -30 A 30 30 0 0 1 50 30 L 0 30 Z" fill={PAL.paper} />
        </g>
        <Txt x={70} y={22} t="?" size={64} c={PAL.bad} />
      </Card>
      <Card x={720} y={545} w={220} h={110} s={y2010}>
        <Txt y={20} t="2010" size={64} c={PAL.navy} />
      </Card>
      <Card x={540} y={545} w={520} h={120} s={injury}>
        <rect x={-230} y={-40} width={80} height={80} rx={16} fill={PAL.bad} />
        <path d="M -190 -20 L -190 20 M -210 0 L -170 0" stroke={PAL.paper} strokeWidth={10} />
        <Txt x={60} y={22} t="= INJURY" size={64} />
      </Card>
    </Room>
  );
};

const Lab: React.FC<{ readonly now: number }> = ({ now }) => {
  const glow = ramp(now, T.region, T.region + 0.5);
  const pulse = 0.8 + 0.2 * Math.sin(now * 6);
  const bone = popAt(now, T.bone);
  const punch = popAt(now, T.punch);
  return (
    <Room wall="#dcefe9" floor="#e8f1f7">
      <g transform="translate(540 430)">
        <rect x={-400} y={-250} width={800} height={500} rx={30} fill="#2f3347" />
        <rect x={-370} y={-220} width={740} height={440} rx={18} fill="#1c2033" />
        <ellipse cx={0} cy={0} rx={250} ry={170} fill="#f2b8c6" />
        <path d="M -160 -40 Q -60 -110 60 -50 M -190 50 Q -60 20 90 60" fill="none" strokeWidth={4} />
        <circle cx={60} cy={-60} r={110} fill={PAL.orange} opacity={glow * pulse * 0.35} stroke="none" />
        <ellipse cx={60} cy={-60} rx={70} ry={46} fill={PAL.bad} opacity={glow * pulse} stroke="none" />
        <path d="M 0 250 L 0 300 M -90 300 L 90 300" strokeWidth={8} />
      </g>
      <Txt x={540} y={790} t="PAIN REGION" size={50} c={PAL.bad} />
      <Card x={250} y={950} w={300} h={180} s={bone}>
        <path d="M -80 -10 L 80 -10 M -80 10 L 80 10" stroke={PAL.ink} strokeWidth={22} />
        <path d="M -80 -10 L 80 -10 M -80 10 L 80 10" stroke={PAL.paper} strokeWidth={15} />
        <rect x={-28} y={-34} width={56} height={68} rx={10} fill={PAL.sky} />
        <Txt y={74} t="BONE" size={36} />
      </Card>
      <Card x={830} y={950} w={300} h={180} s={punch}>
        <rect x={-60} y={-50} width={96} height={80} rx={30} fill={PAL.bad} />
        <rect x={30} y={-36} width={36} height={54} rx={12} fill={PAL.bad} />
        <Txt y={74} t="PUNCH" size={36} />
      </Card>
      <g transform="translate(540 1200)">
        <Brain x={0} y={0} scale={0.75} mood={glow > 0.5 ? "scared" : "worried"} leftArm={glow > 0.5 ? 120 : 20} rightArm={glow > 0.5 ? 120 : 20} />
      </g>
    </Room>
  );
};

const Pills: React.FC<{ readonly now: number }> = ({ now }) => {
  const bottles = popAt(now, T.tried) * (1 - ramp(now, T.weeks - 0.2, T.weeks + 0.2));
  const pk = popAt(now, T.painkiller);
  const sg = popAt(now, T.sugar);
  const cal = popAt(now, T.weeks) * (1 - ramp(now, T.group - 0.3, T.group));
  const days = Math.round(21 * ramp(now, T.weeks + 0.4, T.group - 0.3));
  const gauge = popAt(now, T.group);
  const needle = 0.85 - 0.6 * ramp(now, T.fewer, T.fewer + 1.2);
  const scan = popAt(now, T.leftOut);
  const dim = ramp(now, T.calmer - 0.3, T.calmer + 0.4);
  const stamp = popAt(now, T.advice);
  const wag = now > T.advice ? 150 + Math.sin(now * 14) * 12 : 14;
  const outro = now > T.advice;
  return (
    <Room wall={PAL.lavender} floor="#bfa9d6">
      {/* the two bottles */}
      <Card x={540} y={240} w={520} h={90} s={bottles}>
        <Txt y={18} t="3-WEEK TEST" size={52} />
      </Card>
      {[
        { x: 320, c: PAL.blue, t: "PAIN PILL", s: pk },
        { x: 760, c: PAL.orange, t: "SUGAR", s: sg },
      ].map((b) =>
        b.s * bottles > 0.01 ? (
          <g key={b.t} transform={`translate(${b.x} 520) scale(${b.s * bottles})`} stroke={PAL.ink} strokeWidth={3}>
            <rect x={-100} y={-130} width={200} height={240} rx={26} fill={b.c} />
            <rect x={-118} y={-176} width={236} height={56} rx={14} fill={PAL.paper} />
            <rect x={-84} y={-40} width={168} height={84} rx={12} fill={PAL.paper} />
            <Txt y={14} t={b.t} size={b.t.length > 6 ? 30 : 40} />
          </g>
        ) : null,
      )}
      {/* 3-week calendar */}
      <Card x={540} y={450} w={900} h={520} s={cal}>
        <rect x={-450} y={-260} width={900} height={96} rx={26} fill={PAL.plum} />
        <Txt y={-196} t="3 WEEKS · EVERY DAY" size={52} c={PAL.paper} />
        {Array.from({ length: 21 }, (_, i) => {
          const cx = -360 + (i % 7) * 120;
          const cy = -100 + Math.floor(i / 7) * 120;
          return (
            <g key={i}>
              <rect x={cx - 48} y={cy - 46} width={96} height={100} rx={10} fill={i < days ? "#dbe9f3" : PAL.paper} strokeWidth={2} />
              {i < days && <path d={`M ${cx - 22} ${cy + 6} L ${cx - 6} ${cy + 24} L ${cx + 26} ${cy - 18}`} stroke={PAL.good} strokeWidth={8} fill="none" />}
            </g>
          );
        })}
      </Card>
      {/* gauge + calmer scan */}
      <Card x={300} y={470} w={440} h={420} s={gauge}>
        <path d="M -150 80 A 150 150 0 0 1 0 -70" fill="none" strokeWidth={28} stroke={PAL.good} />
        <path d="M 0 -70 A 150 150 0 0 1 150 80" fill="none" strokeWidth={28} stroke={PAL.orange} />
        <path d={`M 0 80 L ${-Math.cos(needle * Math.PI) * 125} ${80 - Math.sin(needle * Math.PI) * 125}`} strokeWidth={8} />
        <circle cx={0} cy={80} r={14} fill={PAL.ink} />
        <Txt y={160} t="HURT FEELINGS" size={40} />
      </Card>
      <Card x={790} y={470} w={440} h={420} s={scan}>
        <ellipse cx={0} cy={-20} rx={150} ry={105} fill="#f2b8c6" />
        <circle cx={30} cy={-50} r={56} fill={PAL.orange} opacity={0.35 * (1 - 0.75 * dim)} stroke="none" />
        <ellipse cx={30} cy={-50} rx={34} ry={22} fill={PAL.bad} opacity={1 - 0.8 * dim} stroke="none" />
        <Txt y={160} t={dim > 0.5 ? "CALMER ✓" : "LEFT OUT"} size={44} c={dim > 0.5 ? PAL.good : PAL.navy} />
      </Card>
      <Maya x={outro ? 540 : 540} y={FLOOR_Y} scale={1.2} expression={outro ? "smug" : now > T.fewer ? "happy" : "neutral"} rightArm={wag} />
      <Stamp x={540} y={330} t="NOT ADVICE!" s={stamp} size={80} rot={-6} />
    </Room>
  );
};

const Ending: React.FC<{ readonly now: number }> = ({ now }) => {
  const a = popAt(now, T.drama);
  const b = popAt(now, T.itsPain);
  return (
    <Room wall="#f3d6d0" floor="#c99a93">
      <Card x={540} y={330} w={760} h={150} s={a}>
        <Txt y={26} t="NOT DRAMA." size={88} />
      </Card>
      <Card x={540} y={520} w={760} h={150} s={b} fill={PAL.bad}>
        <Txt y={30} t="IT'S PAIN." size={96} c={PAL.paper} />
      </Card>
      <g transform={`translate(540 ${FLOOR_Y - 10})`}>
        <Brain x={0} y={0} scale={1.25} mood="sad" leftArm={30} rightArm={30} />
      </g>
    </Room>
  );
};

export const Short1: React.FC = () => (
  <ShortShell voice="audio/wi-short1.wav" cues={S1_SFX} bg="#f6dcc3">
    {(now) => (
      <>
        {now < T.scans + 0.05 && <g opacity={1 - ramp(now, T.scans - 0.25, T.scans)}><Living now={now} /></g>}
        {now > T.scans - 0.3 && now < T.tried + 0.05 && <g opacity={xfade(now, T.scans, T.tried)}><Lab now={now} /></g>}
        {now > T.tried - 0.3 && now < T.brain + 0.05 && <g opacity={xfade(now, T.tried, T.brain)}><Pills now={now} /></g>}
        {now > T.brain - 0.3 && <g opacity={ramp(now, T.brain - 0.25, T.brain)}><Ending now={now} /></g>}
        <Captions now={now} chunks={CHUNKS} stopAt={W.last + 0.1} />
        <EndTag now={now} from={W.last + 0.15} line1="FULL SCIENCE + HOW TO" line2="SWITCH THE ALARM OFF" />
      </>
    )}
  </ShortShell>
);

export const S1_SFX: SfxCue[] = [
  { at: 0.15, name: "pop-small" },
  { at: T.pill, name: "pop" },
  { at: T.seen, name: "notification" },
  { at: T.y2010, name: "pop" },
  { at: T.cost, name: "whoosh-soft" },
  { at: T.leftOnSeen, name: "marker" },
  { at: T.injury - 0.2, name: "pop" },
  { at: T.alarm, name: "ding" },
  { at: T.scans - 0.25, name: "whoosh" },
  { at: T.region, name: "click" },
  { at: T.bone, name: "pop" },
  { at: T.punch, name: "pop" },
  { at: T.tried - 0.25, name: "whoosh" },
  { at: T.painkiller, name: "pop-small" },
  { at: T.sugar, name: "pop-small" },
  { at: T.weeks, name: "pop" },
  { at: T.everyDay, name: "click" },
  { at: T.group, name: "pop" },
  { at: T.fewer, name: "ding" },
  { at: T.leftOut, name: "pop" },
  { at: T.calmer, name: "click" },
  { at: T.advice, name: "pop" },
  { at: T.brain - 0.25, name: "whoosh-soft" },
  { at: T.drama, name: "pop" },
  { at: T.itsPain, name: "ding" },
  { at: W.last + 0.15, name: "whoosh" },
];
