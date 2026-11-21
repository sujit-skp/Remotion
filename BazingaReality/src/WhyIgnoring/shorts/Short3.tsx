// Short 3 — "Fight vs Silence": vertical split (fight ✓ / silence ✗) → a fight has an end, silence doesn't →
// the 4 needs crack → broken arm heals vs the silence loop → "a pause with a promise" → end tag.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, Maya } from "../lib/cast";
import { PAL } from "../lib/palette";
import data from "./vo3.json";
import { Captions, Card, END_TAG, EndTag, FLOOR_Y, HeldPhone, Room, ShortShell, Txt, Word, captionChunks, makeWords } from "./kit";

const WORDS = (data as { words: Word[] }).words;
const W = makeWords(WORDS);
const CHUNKS = captionChunks(WORDS);
const T = {
  needs4: W.at("4 needs"),
  yells: W.at("When someone yells"),
  looking: W.at("still looking"),
  matter: W.at("matter enough"),
  fight: W.at("A fight has"),
  peak: W.at("a peak"),
  end: W.at("an end"),
  none: W.at("Silence has none"),
  worst: W.at("worst story"),
  hits: W.at("It hits belonging"),
  esteem: W.at("self-esteem"),
  control: W.at("control"),
  youMatter: W.at("that you matter"),
  allOnce: W.at("all at once"),
  bone: W.at("A broken bone"),
  fades: W.at("pain fades"),
  loop: W.at("A silence can"),
  days: W.at("days, weeks"),
  weeks: W.at("weeks, even"),
  months: W.at("even months"),
  space: W.at("If you're the one"),
  sentence: W.at("one sentence"),
  hour: W.at("I need an hour"),
  promise: W.at("a pause with a promise"),
  weapon: W.at("is a weapon"),
};
export const S3_END = W.last + END_TAG;
const xfade = (now: number, a: number, b: number, d = 0.25) => ramp(now, a - d, a) * (1 - ramp(now, b - d, b));
const SPLIT = 720;

const Tick: React.FC<{ readonly x: number; readonly y: number; readonly ok: boolean; readonly s: number }> = ({ x, y, ok, s }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeWidth={4}>
      <circle r={60} fill="#fff" />
      {ok ? <path d="M -30 0 L -8 24 L 32 -26" stroke={PAL.good} strokeWidth={14} fill="none" /> : <path d="M -24 -24 L 24 24 M 24 -24 L -24 24" stroke={PAL.bad} strokeWidth={14} />}
    </g>
  );

const Split: React.FC<{ readonly now: number }> = ({ now }) => {
  const grow = ramp(now, T.none - 0.1, T.none + 0.6); // the silence half takes over
  const topH = SPLIT * (1 - grow);
  const fighting = true;
  const jab = Math.sin(now * 5) * 18;
  const eye = popAt(now, T.looking);
  const exist = popAt(now, T.matter) * (1 - ramp(now, T.fight - 0.3, T.fight));
  const arc = popAt(now, T.fight);
  const gp = ramp(now, T.fight, T.end + 0.4);
  const worst = popAt(now, T.worst);
  const qs = ramp(now, T.none, T.none + 0.6);
  return (
    <g>
      {/* bottom: the cold silence half */}
      <rect width={1080} height={1920} fill={PAL.blue} stroke="none" />
      {qs > 0 &&
        [180, 380, 760, 900, 260, 820].map((x, i) => (
          <Txt key={i} x={x} y={((420 + i * 150 - now * 30 * (1 + (i % 3) * 0.3)) % 900) + 260} t="?" size={70 + (i % 3) * 20} c="#d7eef0" />
        ))}
      <Maya x={540} y={grow > 0 ? FLOOR_Y : 1240} scale={0.95 + 0.45 * grow} expression={now > T.worst ? "worried" : "sad"} hold={<HeldPhone />} />
      <Tick x={900} y={SPLIT + 120 + (1 - grow) * 0} ok={false} s={1 - grow} />
      <Card x={540} y={430} w={760} h={150} s={worst} fill={PAL.orange}>
        <Txt y={26} t="WORST STORY!" size={72} c={PAL.ink} />
      </Card>
      {/* top: the warm fight half, shrinking away */}
      {topH > 2 && (
        <g>
          <defs>
            <clipPath id="s3-top">
              <rect x={0} y={0} width={1080} height={topH} />
            </clipPath>
          </defs>
          <g clipPath="url(#s3-top)">
            <rect width={1080} height={SPLIT} fill={PAL.orange} stroke="none" />
            <Maya x={360} y={SPLIT - 20} scale={0.85} expression="angry" rightArm={fighting ? 80 + jab : 14} />
            <Ethan x={720} y={SPLIT - 20} scale={0.85} facing={-1} expression="angry" leftArm={fighting ? 80 - jab : 14} />
            <path d={`M 450 ${470 + Math.sin(now * 20) * 4} L 490 440 L 515 480 L 555 430 L 580 470 L 620 440`} fill="none" stroke={PAL.mustard} strokeWidth={9} />
            {eye > 0.01 && <path d={`M 400 ${SPLIT - 20 - 322 * 0.85} L 680 ${SPLIT - 20 - 322 * 0.85}`} stroke={PAL.navy} strokeWidth={4} strokeDasharray="12 10" opacity={eye} />}
            <Tick x={150} y={300} ok s={1} />
            {/* on-screen hook for the first ~2.5 s (different words from the spoken line) */}
            <Card x={600} y={270} w={640} h={130} s={popAt(now, 0.1) * (1 - ramp(now, 2.3, 2.7))} fill={PAL.navy}>
              <Txt y={24} t="FIGHT vs SILENCE" size={66} c={PAL.paper} />
            </Card>
            <Card x={620} y={270} w={440} h={110} s={exist}>
              <Txt y={20} t="YOU EXIST ✓" size={56} c={PAL.good} />
            </Card>
            <Card x={620} y={270} w={600} h={180} s={arc}>
              <path d={`M -250 60 Q -80 ${60 - 180 * Math.min(1, gp * 2)} 20 -50 Q 120 ${-50 + 110 * Math.max(0, gp * 2 - 1)} 250 60`} fill="none" stroke={PAL.coral} strokeWidth={8} />
              {gp > 0.05 && <Txt x={-210} y={84} t="START" size={28} />}
              {gp > 0.45 && <Txt x={20} y={-64} t="PEAK" size={28} />}
              {gp > 0.9 && <Txt x={210} y={84} t="END" size={28} />}
            </Card>
          </g>
          <path d={`M 0 ${topH} L 1080 ${topH}`} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};

const NEEDS = [
  { t: "BELONG", c: PAL.blue },
  { t: "SELF-ESTEEM", c: PAL.mustard },
  { t: "CONTROL", c: PAL.teal },
  { t: "MEANING", c: PAL.plum },
];
const Needs: React.FC<{ readonly now: number }> = ({ now }) => {
  const at = [T.hits, T.esteem, T.control, T.youMatter];
  const crack = ramp(now, T.allOnce, T.allOnce + 0.5);
  return (
    <Room wall="#f3d6d0" floor="#c99a93">
      {NEEDS.map((n, i) => (
        <Card key={n.t} x={i % 2 ? 790 : 290} y={i < 2 ? 380 : 720} w={420} h={290} s={popAt(now, at[i])} rot={(i % 2 ? 2 : -2) * (1 + crack)}>
          <circle cx={0} cy={-40} r={60} fill={n.c} />
          <Txt y={90} t={n.t} size={n.t.length > 8 ? 44 : 52} />
          {crack > 0 && <path d="M -14 -120 L 10 -60 L -16 -10 L 14 50 L -6 120" fill="none" strokeWidth={6} strokeDasharray="300" strokeDashoffset={300 * (1 - crack)} />}
        </Card>
      ))}
      <g transform={`translate(540 ${FLOOR_Y})`}>
        <Brain x={0} y={0} scale={0.85} mood={crack > 0.5 ? "sad" : "worried"} leftArm={20} rightArm={20} />
      </g>
    </Room>
  );
};

const Heal: React.FC<{ readonly now: number }> = ({ now }) => {
  const top = popAt(now, T.bone);
  const heal = ramp(now, T.fades - 0.3, T.fades + 0.8);
  const bot = popAt(now, T.loop);
  const spin = (now - T.loop) * 4;
  const tags = [T.days, T.weeks, T.months];
  return (
    <Room wall={PAL.cream} floor={PAL.sand}>
      <Card x={540} y={420} w={940} h={420} s={top}>
        <Txt y={-150} t="BROKEN ARM" size={60} />
        <path d="M -300 10 L 300 10" strokeWidth={40} />
        <path d="M -300 10 L 300 10" stroke={PAL.paper} strokeWidth={33} />
        <rect x={-130} y={-40} width={260} height={100} rx={24} fill={PAL.paper} opacity={1 - heal} />
        <Txt x={-120} y={150} t={`DAY ${Math.round(1 + 41 * heal)}`} size={52} />
        {heal > 0.95 && <path d="M 80 120 L 116 160 L 186 80" stroke={PAL.good} strokeWidth={14} fill="none" />}
      </Card>
      <Card x={540} y={900} w={940} h={440} s={bot}>
        <Txt y={-160} t="COLD SHOULDER" size={60} />
        <g transform={`translate(0 0) rotate(${now > T.loop ? spin * 57 : 0})`}>
          <path d="M 0 -100 A 100 100 0 1 1 -86 50" fill="none" stroke={PAL.bad} strokeWidth={16} />
          <path d="M -86 50 l -12 -44 l 44 12 z" fill={PAL.bad} />
        </g>
        {["DAYS", "WEEKS", "MONTHS"].map((t, i) => {
          const s = popAt(now, tags[i]);
          return s > 0.01 ? (
            <g key={t} transform={`translate(${-280 + i * 280} 170) scale(${s})`}>
              <rect x={-110} y={-34} width={220} height={68} rx={34} fill={PAL.orange} strokeWidth={3} />
              <Txt y={14} t={t} size={40} c={PAL.ink} />
            </g>
          ) : null;
        })}
      </Card>
    </Room>
  );
};

const Promise_: React.FC<{ readonly now: number }> = ({ now }) => {
  const one = popAt(now, T.sentence) * (1 - ramp(now, T.hour - 0.3, T.hour));
  const bubble = popAt(now, T.hour);
  const pause = popAt(now, T.promise) * (1 - ramp(now, T.weapon - 0.4, T.weapon - 0.1));
  const weapon = popAt(now, T.weapon - 0.1);
  return (
    <Room wall="#f6dcc3" floor="#d9b48f">
      <rect x={180} y={930} width={720} height={170} rx={36} fill={PAL.teal} />
      <rect x={140} y={1040} width={800} height={130} rx={30} fill={PAL.teal} />
      <Maya x={340} y={FLOOR_Y} scale={1.25} facing={1} expression={now > T.hour ? "happy" : "worried"} />
      <Ethan x={760} y={FLOOR_Y} scale={1.25} facing={-1} expression={now > T.hour ? "neutral" : "angry"} crossedArms={now < T.hour} />
      <Card x={540} y={300} w={640} h={110} s={one}>
        <Txt y={20} t="ONE SENTENCE" size={64} />
      </Card>
      {bubble > 0.01 && (
        <g transform={`translate(560 330) scale(${bubble})`} strokeWidth={3}>
          <rect x={-420} y={-120} width={840} height={240} rx={40} fill={PAL.paper} />
          <path d="M 120 120 L 180 190 L 200 120 Z" fill={PAL.paper} />
          <Txt x={-60} y={-20} t={'"I need an hour to cool down.'} size={46} hand />
          <Txt x={-60} y={50} t={'Then let\'s talk."'} size={46} hand />
          <g transform="translate(320 0)">
            <circle r={54} fill={PAL.paper} />
            <path d={`M 0 0 L 0 -38 M 0 0 L ${Math.sin(now * 2) * 30} ${-Math.cos(now * 2) * 30}`} strokeWidth={5} />
          </g>
        </g>
      )}
      <Card x={540} y={620} w={700} h={120} s={pause}>
        <Txt y={22} t="PAUSE + PROMISE ✓" size={60} c={PAL.good} />
      </Card>
      <Card x={540} y={620} w={760} h={120} s={weapon} fill={PAL.bad}>
        <Txt y={22} t="NO PROMISE = WEAPON" size={58} c={PAL.paper} />
      </Card>
    </Room>
  );
};

export const Short3: React.FC = () => (
  <ShortShell voice="audio/wi-short3.wav" cues={S3_SFX} bg={PAL.blue}>
    {(now) => (
      <>
        {now < T.hits + 0.05 && <g opacity={1 - ramp(now, T.hits - 0.25, T.hits)}><Split now={now} /></g>}
        {now > T.hits - 0.3 && now < T.bone + 0.05 && <g opacity={xfade(now, T.hits, T.bone)}><Needs now={now} /></g>}
        {now > T.bone - 0.3 && now < T.space + 0.05 && <g opacity={xfade(now, T.bone, T.space)}><Heal now={now} /></g>}
        {now > T.space - 0.3 && <g opacity={ramp(now, T.space - 0.25, T.space)}><Promise_ now={now} /></g>}
        <Captions now={now} chunks={CHUNKS} stopAt={W.last + 0.1} />
        <EndTag now={now} from={W.last + 0.15} line1="WHY IGNORING HURTS" line2="FULL VIDEO BELOW" />
      </>
    )}
  </ShortShell>
);

export const S3_SFX: SfxCue[] = [
  { at: 0.2, name: "pop" },
  { at: T.needs4, name: "pop-small" },
  { at: T.yells, name: "pop-small" },
  { at: T.looking, name: "click" },
  { at: T.matter, name: "ding" },
  { at: T.fight, name: "pop" },
  { at: T.peak, name: "click" },
  { at: T.end, name: "click" },
  { at: T.none - 0.1, name: "whoosh-soft" },
  { at: T.worst, name: "pop" },
  { at: T.hits - 0.25, name: "whoosh" },
  { at: T.hits, name: "pop-small" },
  { at: T.esteem, name: "pop-small" },
  { at: T.control, name: "pop-small" },
  { at: T.youMatter, name: "pop-small" },
  { at: T.allOnce, name: "click" },
  { at: T.bone - 0.25, name: "whoosh" },
  { at: T.fades, name: "ding" },
  { at: T.loop, name: "swipe" },
  { at: T.days, name: "pop-small" },
  { at: T.weeks, name: "pop-small" },
  { at: T.months, name: "pop-small" },
  { at: T.space - 0.25, name: "whoosh-soft" },
  { at: T.sentence, name: "pop" },
  { at: T.hour, name: "pop" },
  { at: T.promise, name: "ding" },
  { at: T.weapon, name: "pop" },
  { at: W.last + 0.15, name: "whoosh" },
];
