// Short 1 — "Why you argue with people who compliment you" (user's spec Short01SelfVerification, Swann).
// Office: Rachel hands Ethan the trophy, three ✗ mistake cards fly out, TEXAS LAB tag → Swann's lab, SELF-VERIFICATION card
// → control room: the 5/10 map, the gold 10/10 meteor hits, ERROR stamp → lab desk: GLOWING gets LESS ACCURATE
// → control room: the Brain swats the 10 down the trash chute, dial back to 5 → office: "THANK YOU, THAT MEANS A LOT" ✓ → end pill.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { Brain, brainHand, DrOld, Ethan, NameTag, PAL, Rachel, toonHand } from "../lib/cast";
import { ControlRoom, GOLD, Meteor, O, Office, Racket, SelfMap, StudyCard, SwannLab, SWANN_DESK, Trophy } from "../lib/places";
import { Bubble, XCard } from "../lib/props";
import { HAND_FONT } from "../../ExtremeWealth/lib/theme";
import data from "./vo1.json";
import { CX, Captions, END_TAG, EndPill, SetView, ShortShell, Stamp, Txt, Word, captionChunks, makeWords } from "./kit";

const WORDS = (data as { words: Word[] }).words;
const W = makeWords(WORDS);
const CHUNKS = captionChunks(WORDS);
const T = {
  list: W.at("You list"),
  mistakes: W.at("your mistakes"),
  stop: W.at("you can stop"),
  texas: W.at("A Texas lab"),
  swann: W.at("Psychologist William Swann"),
  right: W.at("be right about you"),
  map: W.at("If your inner map"),
  ten: W.at("ten-out-of-ten"),
  error: W.at("system error"),
  studies: W.at("In his studies"),
  less: W.at("less accurate"),
  deflect: W.at("So you deflect"),
  erase: W.at("You erase the ten"),
  stays: W.at("map stays right"),
  fix: W.at("The fix"),
  score: W.at("agree with the score"),
  thank: W.at("Thank you, that"),
  tap: W.at("Tap the related"),
};
export const S1_END = W.last + END_TAG;
const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const Z = 1.85; // set zoom in the vertical frame

const OfficeScene: React.FC<{ readonly now: number; readonly end: boolean }> = ({ now, end }) => {
  const rIn = end ? 1 : ease(ramp(now, 0, 0.9));
  const rx = lerp(1500, 1250, rIn);
  const rh = toonHand(rx, 905, 1.45, -1, 60, true);
  const eh = toonHand(960, 905, 1.45, 1, 60);
  const take = end ? ease(ramp(now, T.thank - 0.4, T.thank + 0.3)) : 0;
  const cards: [number, string, number, number][] = [
    [T.list, "SLIDE 9", 170, -4],
    [T.mistakes, "A TYPO", 270, 3],
    [T.stop, "TOO LONG", 370, -2],
  ];
  return (
    <>
      <SetView fx={1105} top="#cfeee0" floor="#b9a58c" zoom={Z}>
        <Office slide="Q3 PLAN" ticks={12}>
          <Rachel x={rx} y={905} scale={1.45} facing={-1} expression="happy" walkPhase={rIn < 1 ? now * 8 : undefined} leftArm={take > 0.9 ? 20 : 60} />
          <Trophy x={lerp(rh.x - 6, eh.x + 6, take)} y={lerp(rh.y + 6, eh.y + 6, take)} s={1} />
          <Ethan x={960} y={905} scale={1.45} expression={end ? "happy" : now > T.list ? "worried" : "shock"} blush={end ? 0 : ramp(now, T.list, T.list + 0.5)} sweat={end ? 0 : 1} rightArm={end ? lerp(12, 60, take) : 12} />
        </Office>
      </SetView>
      {!end &&
        cards.map(([t, txt, y, rot]) =>
          now > t && now < T.texas ? <XCard key={txt} x={CX} y={y} text={txt} s={popAt(now, t)} rot={rot} /> : null,
        )}
      {!end && now > T.texas && <Stamp x={CX} y={150} t="TEXAS LAB" s={popAt(now, T.texas)} size={70} color={PAL.blue} />}
      {end && now > T.score && now < T.thank && <Stamp x={CX} y={220} t="NOT THE SCORE" s={popAt(now, T.score)} size={62} color={PAL.coral} />}
      {end && now > T.thank - 0.3 && <Bubble x={CX} y={200} text={`"THANK YOU, THAT MEANS A LOT"`} tx={CX - 160} ty={330} s={popAt(now, T.thank - 0.3) * 0.95} size={36} />}
      {end && now > T.thank + 0.6 && <Txt x={CX + 360} y={140} t="✓" size={110} c={PAL.good} />}
    </>
  );
};

const Lab: React.FC<{ readonly now: number; readonly desk: boolean }> = ({ now, desk }) => (
  <>
    <SetView fx={desk ? 1320 : SWANN_DESK.x + 380} top="#f7d29b" floor="#9c7b5b" zoom={desk ? 1.3 : 1.5}>
      <SwannLab cards={desk ? 1 : 0}>
        <DrOld x={SWANN_DESK.x + 380} y={905} scale={1.35} facing={-1} expression={desk && now > T.less ? "smug" : "happy"} leftArm={desk ? 60 : 15} />
        {desk && now > T.less && (
          <g transform={`translate(${SWANN_DESK.x - 145} ${SWANN_DESK.top - 95}) rotate(-10)`} opacity={Math.min(1, ramp(now, T.less, T.less + 0.2) * 3)} {...O}>
            <rect x={-140} y={-30} width={280} height={60} rx={8} fill="none" stroke={PAL.bad} strokeWidth={5} />
            <text x={0} y={12} textAnchor="middle" fontFamily={HAND_FONT} fontSize={34} fill={PAL.bad} stroke="none">
              LESS ACCURATE
            </text>
          </g>
        )}
      </SwannLab>
    </SetView>
    {!desk && <NameTag x={CX} y={130} name="WILLIAM SWANN" font={HAND_FONT} />}
    {!desk && (
      <g transform={`translate(${CX} 210) scale(${popAt(now, T.swann + 0.4) * 0.95}) translate(${-CX} -210)`}>
        <StudyCard x={CX} y={210} badge="UT AUSTIN" title="SELF-VERIFICATION" line={now > T.right ? "being right > feeling good" : undefined} w={820} />
      </g>
    )}
    {desk && <Txt x={CX} y={300} t="GLOWING FEEDBACK?" size={64} c={PAL.navy} />}
  </>
);

const Room: React.FC<{ readonly now: number; readonly swat: boolean }> = ({ now, swat }) => {
  const fly = ease(ramp(now, T.ten - 0.2, T.error));
  const hit = !swat && now >= T.error;
  const k = swat ? ease(ramp(now, T.erase - 0.2, T.erase + 0.2)) : 0;
  const ball = swat ? ease(ramp(now, T.erase + 0.1, T.erase + 0.9)) : 0;
  const val = swat ? lerp(10, 5, ease(ramp(now, T.stays - 0.3, T.stays + 0.3))) : hit ? 10 : 5;
  const arm = swat ? lerp(100, 40, k) : 25;
  return (
    <>
      <SetView fx={860} top="#f7d6e4" floor="#d9a7bf" zoom={1.5}>
        <ControlRoom alarm={hit || (swat && now < T.stays) ? 0.6 : 0} chute={swat ? 1 : 0}>
          <Brain x={860} y={905} scale={1.15} mood={swat ? (now > T.stays ? "happy" : "worried") : hit ? "scared" : "neutral"} leftArm={25} rightArm={arm} />
          {swat && (() => {
            const h = brainHand(860, 905, 1.15, 1, arm);
            return (
              <g transform={`translate(${h.x} ${h.y})`}>
                <Racket s={1.1} rot={lerp(30, 100, k)} />
              </g>
            );
          })()}
        </ControlRoom>
      </SetView>
      <g transform={`translate(110 160) scale(1.5)`}>
        <SelfMap x={0} y={0} value={val} error={hit || (swat && now < T.stays) ? 1 : 0} />
      </g>
      {!swat && now > T.ten - 0.2 && !hit && <Meteor x={lerp(1150, 680, fly)} y={lerp(-80, 560, fly)} s={1.1} dir={125} />}
      {hit && <Stamp x={CX} y={900} t="SYSTEM ERROR" s={popAt(now, T.error)} size={74} />}
      {swat && now < T.erase + 1 && (
        <g>
          <circle cx={lerp(780, 1120, ball)} cy={lerp(620, 900, ball) - Math.sin(ball * Math.PI) * 260} r={56} fill={GOLD} {...O} />
          <Txt x={lerp(780, 1120, ball)} y={lerp(620, 900, ball) - Math.sin(ball * Math.PI) * 260 + 16} t="10" size={48} />
        </g>
      )}
      {swat && now > T.stays && <Stamp x={CX} y={900} t="MAP STAYS RIGHT" s={popAt(now, T.stays)} size={58} color={PAL.blue} />}
    </>
  );
};

export const Short1: React.FC = () => (
  <ShortShell voice="audio/bf-short1.wav" cues={S1_SFX} bg="#cfeee0">
    {(now) => {
      const flash = Math.max(0, ...[T.swann, T.map, T.studies, T.deflect, T.fix].map((c) => 1 - Math.abs(now - c) / 0.18)) * 0.8;
      return (
        <>
          {now < T.swann ? (
            <OfficeScene now={now} end={false} />
          ) : now < T.map ? (
            <Lab now={now} desk={false} />
          ) : now < T.studies ? (
            <Room now={now} swat={false} />
          ) : now < T.deflect ? (
            <Lab now={now} desk />
          ) : now < T.fix ? (
            <Room now={now} swat />
          ) : (
            <OfficeScene now={now} end />
          )}
          {flash > 0 && <rect width={1080} height={1920} fill={PAL.paper} opacity={flash} stroke="none" />}
          <EndPill now={now} from={T.tap + 0.3} text="3 MORE SWITCHES" />
          <Captions now={now} words={WORDS} chunks={CHUNKS} stopAt={T.tap + 0.3} />
        </>
      );
    }}
  </ShortShell>
);

export const S1_SFX: SfxCue[] = [
  { at: 0.1, name: "footsteps", len: 0.8 },
  { at: 0.9, name: "heavenly-shimmer" },
  { at: T.list, name: "pop" },
  { at: T.mistakes, name: "pop-small" },
  { at: T.stop, name: "pop" },
  { at: T.texas, name: "thud-synth" },
  { at: T.swann, name: "whoosh" },
  { at: T.swann + 0.4, name: "swipe" },
  { at: T.right, name: "ding" },
  { at: T.map, name: "whoosh-soft" },
  { at: T.ten - 0.2, name: "whoosh" },
  { at: T.error, name: "buzzer-wrong", gain: 0.5, len: 0.8 },
  { at: T.studies, name: "whoosh-soft" },
  { at: T.less, name: "slam" },
  { at: T.deflect, name: "whoosh-soft" },
  { at: T.erase, name: "bonk" },
  { at: T.erase + 0.9, name: "clank" },
  { at: T.stays, name: "ding" },
  { at: T.fix, name: "whoosh" },
  { at: T.score, name: "pop" },
  { at: T.thank - 0.3, name: "pop" },
  { at: T.thank + 0.6, name: "heavenly-shimmer" },
  { at: T.tap + 0.3, name: "ding" },
  { at: T.tap + 0.6, name: "pop" },
];
