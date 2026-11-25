// Story 13 · ACT VI — THE PRICE + THE ENDING (SEG 24–27), CH5_END → the end of the voiceover.
//  A  THE PUPPET STAGE, the price: "not free" tag; June presses her remote — nothing happens (Kai in his field, strings
//     cut); the praise she won't give (✗); the labels they'll throw (cold / arrogant / don't care / changed / impossible)
//     bounce off; the stage dims as the pressers drift away (shared chaos chips); alone in the spot, "almost lonely";
//     "transactions disguised as connection"; Sam walks on and stands with him (the paradox: closer, warmer).
//  B  (sand fill) TRUMP'S STUDIO: Epictetus (the 1715 engraving first, public domain), the dividing line on the board:
//     MINE vs NOT MINE.
//  C  (navy fill) KAI'S BEDROOM, a few months later, 10:42 PM: the same six words; a half-second flicker; the pause, the
//     exhale, "Bait. Not my storm."; the bubble bounces off and falls; the defence scroll ✗; phone face down, lamp off,
//     Kai asleep; the camera drifts to the hall door: knock, knock — let them knock.
//  D  (sand fill) TRUMP'S STUDIO, the outro: which hook? (four cards + comment); like + share; the remote was never glued
//     on; subscribe + bell; wave.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { HAND_FONT } from "../ExtremeWealth/lib/theme";
import { CH5_END } from "./ch5";
import { Speech, win } from "./lib/bits";
import { Chain, ListRows, Strike, TextPhone } from "./lib/beats";
import { Kai, KAI, PAL, PRESSERS, Sam, Scientist, NameTag } from "./lib/cast";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { BigRemote, Jagged, Remote, Sparks, Strings, ricochet } from "./lib/props";
import { mkScene } from "./lib/scene";
import { BOARD, CAT_Y, Glow, HOME, HOME_W, Home, PuppetStage, STAGE, STAGE_W, STUDIO, STUDIO_W, Studio, seatTop } from "./lib/sets";
import { HandCaption, PersonIntro, Txt } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { WORDS, at, endOf } from "./lib/words";

const A0 = CH5_END - 1;
const mid = (a: string, b: string) => (endOf(a, A0) + at(b, A0)) / 2;
export const T6 = {
  now: at("Now, before you walk away", A0),
  free: at("is not free", A0),
  first: at("First: the people who used to benefit", A0),
  family: at("If a family member has spent twenty years", A0),
  tuesday: at("the first Tuesday those tools", A0),
  wow: at("They will not say", A0),
  cold: at("They will say you've gotten cold", A0),
  arrogant: at("They will say you've become arrogant", A0),
  care: at("They will say you don't care anymore", A0),
  changed: at("that you've changed", A0),
  impossible: at("impossible to talk to now", A0),
  because: at("Because to someone accustomed", A0),
  disrespect: at("indistinguishable from disrespect", A0),
  second: at("Second: certain relationships", A0),
  discover: at("You will discover something sobering", A0),
  chaos: at("They are built on shared chaos", A0),
  venting: at("Mutual venting", A0),
  outrage: at("Mutual outrage", A0),
  rescuing: at("Taking turns rescuing", A0),
  few: at("A few people will drift away", A0),
  quiet: at("that transition feels quiet", A0),
  lonely: at("Almost lonely", A0),
  mistake: at("Do not mistake that temporary quiet", A0),
  notLosing: at("You are not losing real connection", A0),
  transactions: at("You are losing transactions", A0),
  paradox: at("Because here is the strange paradox", A0),
  love: at("the more deeply and cleanly you are actually able to love them", A0),
  generous: at("you can finally be truly generous", A0),
  epi: at("Nearly two thousand years ago", A0),
  epName: at("Epictetus", A0),
  line: at("a single dividing line", A0),
  some: at("Some things are within your control", A0),
  judgment: at("Your own judgment", A0),
  belong: at("those belong to you", A0),
  others: at("Other people's opinions", A0),
  never: at("none of those have ever belonged to you", A0),
  suffering: at("And suffering begins", A0),
  picture: at("Now picture that same ten forty-two", A0),
  same6: at("Same six words", A0),
  tone: at("Same sharp tone", A0),
  attempt: at("Same attempt to pull", A0),
  flicker: at("You feel the faint half-second flicker", A0),
  human: at("gloriously human", A0),
  pause: at("Then the pause kicks in", A0),
  exhale: at("You exhale slowly", A0),
  name: at("You name the mechanism silently", A0),
  bait: at("Bait.", at("You name the mechanism silently", A0)),
  storm: at("Not my storm", A0),
  ceiling: at("You pull the camera back", A0),
  bubble: at("The jagged little speech bubble", A0),
  defense: at("You don't craft a fourteen-paragraph defense", A0),
  face: at("You place your phone face down", A0),
  light: at("turn off the light", A0),
  sleep: at("sleep like someone", A0),
  finally: at("Because you finally do", A0),
  outside: at("Nothing on the outside", A0),
  loud: at("The world will stay loud", A0),
  knock: at("Let them knock", A0),
  every: at("You don't have to answer every sound", A0),
  before: at("Before you close this video", A0),
  which: at("which one has been quietly running", A0),
  rep: at("Putting a real name to the wire", A0),
  like: at("hit like and share it", A0),
  exhausted: at("exhausted from carrying", A0),
  glued: at("the remote control was never glued", A0),
  back: at("they are allowed to take it back", A0),
  subscribe: at("Subscribe and turn on notifications", A0),
  stay: at("Stay calm, stay sharp", A0),
  nextOne: at("see you in the next one", A0),
};
const T = T6;
const CUT_B = mid("instead of resentfully compliant.", "Nearly two thousand years ago");
const CUT_C = mid("or surrender what is.", "Now picture that same ten forty-two");
const CUT_D = mid("just because it's loud.", "Before you close this video");
export const FILM_END = WORDS[WORDS.length - 1].end + 1.6;

// ================================================================= A · the puppet stage: the price
const STAGE_KEYS: readonly CamKey[] = [
  [CH5_END, 1.0, 1200, 540],
  [T.second - 0.2, 1.0, 1200, 540],
  [T.quiet, 1.08, 1200, 500],
  [T.paradox - 0.4, 1.08, 1200, 500],
  [T.paradox + 0.6, 1.0, 1200, 540],
];
const LABELS = [
  { t: "cold", at: T.cold },
  { t: "arrogant", at: T.arrogant },
  { t: "you don't care", at: T.care },
  { t: "you've changed", at: T.changed },
  { t: "impossible", at: T.impossible },
];
const KAI_HEAD = { x: STAGE.kai, y: 905 - 1.6 * 318 };
const StageView: React.FC<{ readonly now: number }> = ({ now }) => {
  const dim = ease(now, T.quiet - 0.4, T.quiet + 1) * (1 - ease(now, T.paradox, T.paradox + 1.2));
  const press = win(now, T.tuesday, T.wow, 0.1, 0.3);
  const samIn = ease(now, T.paradox + 0.4, T.love);
  return (
    <SafeShot now={now} keys={STAGE_KEYS} worldW={STAGE_W}>
      <PuppetStage spot={1} dim={dim}>
        {PRESSERS.map((P, i) => {
          const leave = ease(now, T.few + i * 0.35, T.few + i * 0.35 + 1.6);
          const dir = i < 3 ? -1 : 1;
          if (leave >= 0.999) return null;
          const x = STAGE.cat[i] + dir * 900 * leave;
          return <P key={i} x={x} y={CAT_Y} scale={0.85} facing={leave > 0.01 ? (dir as 1 | -1) : 1} walkPhase={leave > 0.01 ? now * 7 : undefined} expression={now > T.first ? "angry" : "smug"} rightArm={i === 4 ? 50 + 25 * press : 50} rightItem={<Remote s={0.45} lit={i === 4 && press > 0.3 ? 1 : -1} />} />;
        })}
        {/* the strings, cut */}
        <Strings now={now} p={1} snap={ease(now, CH5_END, CH5_END + 1.2)} from={{ x: STAGE.kai, y: 905 - 1.6 * 380 }} to={STAGE.cat.map((x) => ({ x: x + 40, y: CAT_Y - 150 }))} />
        <Kai x={STAGE.kai} y={905} scale={1.6} expression={now > T.quiet && now < T.mistake ? "sad" : "neutral"} field={1} fieldPulse={now} />
        {LABELS.map((l, i) => {
          const r = ricochet(now, l.at + 0.1, l.at + 0.8, i % 2 ? 2300 : 100, 300 + i * 40, KAI_HEAD.x, KAI_HEAD.y + 60, 300, i % 2 ? -1 : 1);
          return r && r.o > 0.01 ? <Jagged key={l.t} x={r.x} y={r.y} t={l.t} rot={r.rot} o={r.o} s={r.s * 0.9} size={32} /> : null;
        })}
        {LABELS.map((l) => (
          <Sparks key={l.t} now={now} t={l.at + 0.8} x={KAI_HEAD.x} y={KAI_HEAD.y + 60} />
        ))}
        <Sam x={lerp(STAGE_W + 200, STAGE.kai + 380, samIn)} y={905} scale={1.5} facing={-1} expression="happy" walkPhase={samIn > 0.01 && samIn < 0.99 ? now * 7 : undefined} leftArm={samIn > 0.99 ? 40 : 14} opacity={samIn > 0.001 ? 1 : 0} />
        {now > T.generous && (
          <g transform={`translate(${STAGE.kai + 190} ${905 - 1.6 * 470}) scale(${Math.min(1.1, pop(now, T.generous))})`}>
            <path d="M 0 40 C -70 -10 -60 -70 -20 -70 C -6 -70 0 -58 0 -50 C 0 -58 6 -70 20 -70 C 60 -70 70 -10 0 40 Z" fill={PAL.coral} stroke={PAL.ink} strokeWidth={2.6} />
          </g>
        )}
      </PuppetStage>
    </SafeShot>
  );
};
const StageOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const chips = win(now, T.chaos, T.few + 0.4, 0.3, 0.3);
  return (
    <g>
      {now > T.free - 0.2 && now < T.first && (
        <g transform={`translate(1520 560) rotate(6) scale(${Math.min(1.1, pop(now, T.free - 0.1))})`}>
          <path d="M -170 -60 L 130 -60 L 180 0 L 130 60 L -170 60 Z" fill={PAL.mustard} stroke={PAL.ink} strokeWidth={3} />
          <circle cx={140} cy={0} r={12} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2} />
          <Txt x={-20} y={18} t="NOT FREE" size={52} color={PAL.ink} />
        </g>
      )}
      {now > T.wow && now < T.cold && (
        <g>
          <Speech x={1480} y={560} lines={["Wow, your prefrontal regulation", "is truly inspiring!"]} tx={1420} ty={400} p={pop(now, T.wow + 0.3)} size={36} />
          {now > T.wow + 1.6 && <path d="M 1190 490 L 1770 630" stroke={PAL.bad} strokeWidth={10} strokeLinecap="round" />}
        </g>
      )}
      <HandCaption now={now} text="detachment looks like disrespect — to them" start={T.because + 1} end={T.disrespect + 0.6} hide={T.second - 0.2} x={960} y={1010} size={50} light={false} />
      {chips > 0.01 && (
        <g opacity={chips}>
          {[
            { t: "shared chaos", at: T.chaos },
            { t: "mutual venting", at: T.venting },
            { t: "mutual outrage", at: T.outrage },
            { t: "rescuing each other", at: T.rescuing },
          ].map((c, i) =>
            pop(now, c.at) > 0.01 ? (
              <g key={c.t} opacity={clamp01(pop(now, c.at) * 1.6)}>
                <rect x={1300} y={500 + i * 84} width={460} height={66} rx={20} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.4} />
                <Txt x={1530} y={545 + i * 84} t={c.t} size={36} color={PAL.navy} />
              </g>
            ) : null,
          )}
        </g>
      )}
      <HandCaption now={now} text="almost lonely" start={T.lonely} end={T.lonely + 0.8} hide={T.mistake} x={1500} y={300} size={64} light={false} />
      {now > T.notLosing && now < T.paradox && (
        <g opacity={win(now, T.notLosing, T.paradox - 0.2, 0.3, 0.3)}>
          <rect x={1160} y={150} width={680} height={240} rx={26} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <Txt x={1500} y={230} t="real connection" size={44} color={PAL.teal} />
          <Txt x={1500} y={320} t="transactions" size={44} color={PAL.bad} />
          <Strike x0={1370} x1={1630} y={306} p={ease(now, T.transactions + 0.6, T.transactions + 1.2)} />
        </g>
      )}
      <HandCaption now={now} text="the more detached, the more deeply you can love" start={T.paradox + 1.4} end={T.love + 0.4} hide={T.generous + 2} x={960} y={1010} size={48} light={false} />
    </g>
  );
};
const viewStage = (now: number) => (
  <g>
    <StageView now={now} />
    <StageOverlay now={now} />
  </g>
);

// ================================================================= B · the studio: Epictetus' dividing line
const EPI_KEYS: readonly CamKey[] = [[CUT_B, 1.0, 2720, 540]];
const EpiView: React.FC<{ readonly now: number }> = ({ now }) => {
  const split = ease(now, T.line, T.line + 1.0);
  return (
    <SafeShot now={now} keys={EPI_KEYS} worldW={STUDIO_W}>
      <Studio>
        <g opacity={split}>
          <path d={`M ${BOARD.x + BOARD.w / 2} ${BOARD.y + 30} L ${BOARD.x + BOARD.w / 2} ${BOARD.y + 30 + (BOARD.h - 60) * split}`} stroke="#ffd75e" strokeWidth={8} strokeLinecap="round" />
          <Txt x={BOARD.x + BOARD.w / 4} y={BOARD.y + 80} t="MINE" size={54} color="#a8e6cf" />
          <Txt x={BOARD.x + (BOARD.w * 3) / 4} y={BOARD.y + 80} t="NOT MINE" size={54} color="#ffb4a2" />
          <ListRows now={now} x={BOARD.x + BOARD.w / 4} y={BOARD.y + 170} gap={80} size={38} anchor="middle" hand rows={[
            { t: "my judgment", at: T.judgment },
            { t: "my restraint", at: T.judgment + 0.8 },
            { t: "my standards", at: T.judgment + 1.6 },
            { t: "my next action", at: T.judgment + 2.4 },
          ]} />
          <ListRows now={now} x={BOARD.x + (BOARD.w * 3) / 4} y={BOARD.y + 170} gap={74} size={36} anchor="middle" hand rows={[
            { t: "their opinions", at: T.others },
            { t: "their moods", at: T.others + 0.8 },
            { t: "their timing", at: T.others + 1.5 },
            { t: "their fairness", at: T.others + 2.2 },
            { t: "their approval", at: T.others + 2.9 },
          ]} />
        </g>
        <Scientist who="epictetus" x={STUDIO.model + 260} y={905} scale={1.5} expression="blissful" rightArm={50} opacity={now > T.epName + 2.6 ? 1 : 0} />
        {now > T.epName + 2.6 && <NameTag x={STUDIO.model + 260} y={905 - 1.5 * 470} name="EPICTETUS" sub="Stoic teacher · 1st–2nd century" />}
        <HostLive now={now} x={STUDIO.hostR} y={905} scale={0.68} pose="free" leftArm={20} rightArm={115} pointer="point" facing={-1} mood="happy" />
      </Studio>
    </SafeShot>
  );
};
const EpiOverlay: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <PersonIntro now={now} at={T.epName - 0.1} dur={2.8} src="detach/epictetus.jpg" name="EPICTETUS" sub="imagined portrait · engraving, 1715" credit="Engraving by M. Burghers after W. Sonmans (1715) · public domain" />
    <HandCaption now={now} text="own what isn't yours → suffering" start={T.suffering + 0.4} end={T.suffering + 2.4} hide={CUT_C - 0.3} x={960} y={1010} size={54} light={false} />
  </g>
);
const viewEpi = (now: number) => (
  <g>
    <EpiView now={now} />
    <EpiOverlay now={now} />
  </g>
);

// ================================================================= C · the bedroom, months later
const BED_KEYS: readonly CamKey[] = [
  [CUT_C, 1.3, 1150, 560],
  [T.ceiling - 0.2, 1.3, 1150, 560],
  [T.ceiling + 1.2, 1.0, 960, 540],
  [T.loud - 0.4, 1.0, 960, 540],
  [T.knock + 0.2, 1.1, HOME.door + 80, 540],
];
const PHONE_ICON = <rect x={-14} y={-24} width={28} height={48} rx={5} fill={PAL.navy} stroke={PAL.ink} strokeWidth={1.4} />;
/** Kai asleep in bed: hood on the pillow, eyes closed, the blanket over him (no pose drawing needed). */
const KaiAsleep: React.FC<{ readonly o: number }> = ({ o }) => {
  if (o <= 0.01) return null;
  const mt = seatTop(1.5);
  const hx = HOME.bed - 200;
  const hy = mt - 66;
  return (
    <g opacity={o} stroke={PAL.ink} strokeWidth={2.2}>
      <circle cx={hx} cy={hy} r={64} fill={KAI.hoodie} />
      <circle cx={hx + 6} cy={hy + 4} r={44} fill="#fffaf0" />
      <path d={`M ${hx - 10} ${hy} q 8 6 16 0 M ${hx + 16} ${hy} q 8 6 16 0`} fill="none" strokeWidth={3} />
      <path d={`M ${hx - 2} ${hy + 22} q 10 6 20 0`} fill="none" strokeWidth={2.6} />
      <path d={`M ${hx + 40} ${mt - 40} Q ${HOME.bed + 60} ${mt - 110} ${HOME.bed + 320} ${mt - 30} L ${HOME.bed + 320} ${mt + 20} L ${hx + 40} ${mt + 20} Z`} fill="#7b8fd6" />
    </g>
  );
};
const BedView: React.FC<{ readonly now: number }> = ({ now }) => {
  const lightOff = ease(now, T.light, T.light + 0.6);
  const asleep = ease(now, T.sleep - 0.2, T.sleep + 0.8);
  const flick = win(now, T.flicker + 0.3, T.pause, 0.1, 0.4);
  const r = ricochet(now, T.bubble + 0.2, T.bubble + 1.1, 1700, 280, HOME.bedSit, 905 - 1.5 * 280, 300, -1);
  const fall = ease(now, T.bubble + 1.6, T.bubble + 2.6);
  return (
    <SafeShot now={now} keys={BED_KEYS} worldW={HOME_W}>
      <Home clock="10:42" lamp={1 - lightOff}>
        {lightOff > 0.01 && <rect x={-80} y={-80} width={HOME_W + 160} height={1240} fill="#1d2433" opacity={0.45 * lightOff} stroke="none" />}
        <Kai x={HOME.bedSit} y={905} sitting scale={1.5} hold={now < T.face ? PHONE_ICON : undefined} expression={flick > 0.3 ? "worried" : "neutral"} field={ease(now, T.pause, T.pause + 1)} fieldPulse={now} opacity={1 - asleep} />
        <KaiAsleep o={asleep} />
        {now > T.face && <rect x={HOME.stand - 70} y={905 - 262} width={80} height={14} rx={4} fill={PAL.navy} stroke={PAL.ink} strokeWidth={2} />}
        {flick > 0.01 && <Sparks now={now} t={T.flicker + 0.3} x={HOME.bedSit + 10} y={905 - 1.5 * 230} c={PAL.mustard} />}
        {r && r.o > 0.01 && <Jagged x={r.x} y={lerp(r.y, 895, fall)} t="Fine. Do whatever you want then." rot={lerp(r.rot, 0, fall)} o={Math.max(r.o, fall > 0 ? 1 - ease(now, T.defense + 1, T.defense + 1.6) : 0)} s={0.8} size={30} />}
        {now > T.knock - 0.2 && (
          <g opacity={win(now, T.knock - 0.2, CUT_D, 0.2, 0.4)}>
            {[0, 1].map((i) => (
              <g key={i} opacity={win(now, T.knock + i * 0.5, T.knock + i * 0.5 + 0.5, 0.05, 0.3)}>
                <path d={`M ${HOME.door - 190} ${560 - i * 60} q -30 20 0 40 M ${HOME.door - 220} ${545 - i * 60} q -40 35 0 70`} stroke={PAL.mustard} strokeWidth={6} fill="none" />
              </g>
            ))}
            <Txt x={HOME.door - 380} y={400} t="knock knock" size={46} color="#fdf6e3" />
          </g>
        )}
      </Home>
    </SafeShot>
  );
};
const BedOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const phone = win(now, T.picture + 0.3, T.flicker, 0.4, 0.4);
  return (
    <g>
      <TextPhone x={1450} y={560} p={ease(now, T.picture + 0.8, T.same6 + 0.6)} o={phone} from="Jess" msg="Fine. Do whatever you want then." time="10:42" rot={4} />
      {now > T.picture && now < T.same6 && (
        <g opacity={win(now, T.picture, T.same6, 0.3, 0.3)}>
          <rect x={60} y={50} width={520} height={90} rx={26} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <Txt x={320} y={110} t="A FEW MONTHS LATER" size={42} color={PAL.navy} />
        </g>
      )}
      {now > T.exhale && now < T.name && <HandCaption now={now} text="exhale…" start={T.exhale} end={T.exhale + 0.8} hide={T.name} x={1300} y={300} size={64} />}
      <HandCaption now={now} text="Bait. Not my storm." start={T.bait} end={T.storm + 0.6} hide={T.ceiling + 0.4} x={1300} y={300} size={72} />
      {now > T.defense - 0.2 && now < T.face && (
        <g opacity={win(now, T.defense - 0.2, T.face - 0.1, 0.3, 0.3)}>
          <rect x={1320} y={120} width={300} height={440} fill="#fffaf0" stroke={PAL.ink} strokeWidth={3} />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M 1350 ${170 + i * 42} L 1590 ${170 + i * 42}`} stroke={PAL.navy} strokeWidth={5} />
          ))}
          <Txt x={1470} y={610} t="14 paragraphs" size={38} color={PAL.navy} />
          <path d="M 1300 120 L 1640 560 M 1640 120 L 1300 560" stroke={PAL.bad} strokeWidth={12} strokeLinecap="round" opacity={ease(now, T.defense + 0.6, T.defense + 1)} />
        </g>
      )}
      <HandCaption now={now} text="you own your own mind" start={T.finally} end={T.finally + 1} hide={T.loud} x={960} y={1010} size={60} />
      <HandCaption now={now} text="let them knock." start={T.knock} end={T.knock + 0.8} hide={CUT_D - 0.2} x={760} y={1010} size={70} />
    </g>
  );
};
const viewBed = (now: number) => (
  <g>
    <BedView now={now} />
    <BedOverlay now={now} />
  </g>
);

// ================================================================= D · the studio outro
const OUT_KEYS: readonly CamKey[] = [[CUT_D, 1.0, 2720, 540]];
const OutView: React.FC<{ readonly now: number }> = ({ now }) => {
  const wave = now > T.stay ? 60 + 40 * Math.sin(now * 8) : 115;
  const cards = ["APPROVAL TAX", "LAST WORD", "CONTAGION", "OUTCOME"];
  return (
    <SafeShot now={now} keys={OUT_KEYS} worldW={STUDIO_W}>
      <Studio>
        <g>
          <Txt x={BOARD.x + BOARD.w / 2} y={BOARD.y + 90} t="WHICH HOOK RUNS YOU?" size={52} color="#fdf6e3" />
          {cards.map((c, i) => {
            const p = pop(now, T.which + i * 0.5);
            if (p <= 0.01) return null;
            return (
              <g key={c} transform={`translate(${BOARD.x + 190 + (i % 2) * 520} ${BOARD.y + 210 + Math.floor(i / 2) * 150}) scale(${Math.min(1.1, p)})`}>
                <rect x={-200} y={-50} width={400} height={100} rx={22} fill={[PAL.teal, PAL.blue, PAL.plum, PAL.coral][i]} stroke={PAL.ink} strokeWidth={3} />
                <Txt x={0} y={14} t={`${i + 1} · ${c}`} size={36} color={PAL.paper} />
              </g>
            );
          })}
          {now > T.rep && <Txt x={BOARD.x + BOARD.w / 2} y={BOARD.y + 540} t="tell us in the comments 💬" size={40} color="#ffd75e" />}
        </g>
        <Kai x={STUDIO.model + 350} y={905} scale={1.5} expression="happy" field={1} fieldPulse={now} />
        <HostLive now={now} x={STUDIO.hostR} y={905} scale={0.68} pose="free" leftArm={20} rightArm={wave} pointer={now > T.stay ? "none" : "point"} facing={-1} mood="happy" />
      </Studio>
    </SafeShot>
  );
};
const OutOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const share = win(now, T.like, T.glued - 0.1, 0.3, 0.3);
  const remote = win(now, T.glued, T.subscribe - 0.2, 0.3, 0.3);
  const sub = ease(now, T.subscribe, T.subscribe + 0.5);
  return (
    <g>
      {share > 0.01 && (
        <g opacity={share}>
          <rect x={120} y={110} width={560} height={150} rx={30} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <Txt x={400} y={170} t="👍 like · ↗ share" size={50} color={PAL.navy} />
          {now > T.exhausted && <Txt x={400} y={230} t="with someone who's tired" size={32} color={PAL.blue} font={HAND_FONT} />}
        </g>
      )}
      {remote > 0.01 && (
        <g opacity={remote}>
          <BigRemote x={1200} y={430} s={0.6} labels={["GUILT", "STATUS", "APPROVAL"]} lit={-1} rot={-8} />
          {now > T.back && <Txt x={1200} y={780} t="take it back" size={52} color={PAL.teal} />}
        </g>
      )}
      {sub > 0.01 && (
        <g opacity={sub} transform={`translate(1150 820) scale(${0.7 + 0.3 * sub})`}>
          <rect x={-240} y={-70} width={480} height={140} rx={30} fill="#d62828" stroke={PAL.ink} strokeWidth={3} />
          <Txt x={-20} y={20} t="SUBSCRIBE" size={56} color="#fff" />
          <g transform={`translate(190 0) rotate(${Math.sin(now * 10) * 12 * win(now, T.subscribe + 0.6, T.subscribe + 2.2, 0.1, 0.3)})`}>
            <path d="M -22 18 L -22 -6 Q -22 -30 0 -30 Q 22 -30 22 -6 L 22 18 Z" fill={PAL.mustard} stroke={PAL.ink} strokeWidth={2.4} />
            <circle cx={0} cy={26} r={7} fill={PAL.mustard} stroke={PAL.ink} strokeWidth={2} />
          </g>
        </g>
      )}
      <HandCaption now={now} text="stay calm · stay sharp" start={T.stay} end={T.stay + 1.4} hide={FILM_END} x={1150} y={1040} size={60} light={false} />
    </g>
  );
};
const viewOut = (now: number) => (
  <g>
    <OutView now={now} />
    <OutOverlay now={now} />
  </g>
);
void Glow;

const Body: React.FC<{ readonly now: number }> = ({ now }) => (
  <Chain
    now={now}
    steps={[
      { until: CUT_B, view: viewStage, fill: { color: PAL.sand, x: 960, y: 520 } },
      { until: CUT_C, view: viewEpi, fill: { color: "#3b4a86", x: 960, y: 540 } },
      { until: CUT_D, view: viewBed, fill: { color: PAL.sand, x: 960, y: 540 } },
      { until: FILM_END + 999, view: viewOut },
    ]}
  />
);
// the café (ch5) cuts to the stage with a short coral veil
const Open: React.FC<{ readonly now: number }> = ({ now }) => {
  const k = 1 - ease(now, CH5_END, CH5_END + 0.6);
  return (
    <g>
      <Body now={now} />
      {k > 0.01 && <rect x={0} y={0} width={1920} height={1080} fill="#d1495b" opacity={k} />}
    </g>
  );
};
export const CH6_SCENES = [mkScene("Act6-Price-End", CH5_END, FILM_END, Open)];

const t = (a: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at: a, name, ...(gain !== undefined ? { gain } : {}) });
export const CH6_SFX: SfxCue[] = [
  t(CH5_END + 0.1, "whoosh-soft"),
  t(T.free - 0.1, "clink"),
  t(T.tuesday + 0.1, "click"),
  t(T.wow + 0.3, "pop"),
  t(T.wow + 1.6, "pop-small"),
  ...LABELS.map((l) => t(l.at + 0.8, "pop-small")),
  t(T.chaos, "pop-small"),
  t(T.venting, "pop-small"),
  t(T.outrage, "pop-small"),
  t(T.rescuing, "pop-small"),
  t(T.few, "footsteps"),
  t(T.quiet, "power-down"),
  t(T.transactions + 0.6, "marker"),
  t(T.paradox + 0.4, "footsteps"),
  t(T.generous, "heavenly-shimmer"),
  t(CUT_B - 0.6, "whoosh"),
  t(T.epName - 0.1, "camera-shutter"),
  t(T.line, "marker"),
  t(T.judgment, "click"),
  t(T.judgment + 0.8, "click"),
  t(T.judgment + 1.6, "click"),
  t(T.judgment + 2.4, "click"),
  t(T.others, "pop-small"),
  t(T.others + 0.8, "pop-small"),
  t(T.others + 1.5, "pop-small"),
  t(T.others + 2.2, "pop-small"),
  t(T.others + 2.9, "pop-small"),
  t(CUT_C - 0.6, "whoosh"),
  t(T.picture + 0.4, "phone-buzz"),
  t(T.flicker + 0.3, "neuron-zap"),
  t(T.exhale, "whoosh-soft"),
  t(T.bait, "marker"),
  t(T.ceiling, "whoosh-soft"),
  t(T.bubble + 1.1, "pop"),
  t(T.defense + 0.6, "pop-small"),
  t(T.face, "click"),
  t(T.light, "click"),
  t(T.sleep, "sparkle-twinkle"),
  t(T.knock, "knock"),
  t(T.knock + 0.5, "knock"),
  t(CUT_D - 0.6, "whoosh"),
  t(T.which, "pop-small"),
  t(T.which + 0.5, "pop-small"),
  t(T.which + 1.0, "pop-small"),
  t(T.which + 1.5, "pop-small"),
  t(T.like, "pop"),
  t(T.glued, "swipe"),
  t(T.subscribe, "ding"),
  t(T.subscribe + 0.6, "notification"),
  t(T.stay, "heavenly-shimmer"),
];
