// Story 11 · Part 1 after the hook: the rest of the TURN + CHAPTER 1 up to "…They're all just parts of being human."
// (HOOK_END → PART1_END, in the 0.6 s pause before "To see how strong the dishonesty principle…"). Script:
// Stories/11 howScammersStealYourMoney/script-beats.md (TURN, CHAPTER 1). One continuous flow, no hard cuts:
//  A  FLAT (the hook's last shot) "Scammers don't hack your computer first" → HeadDive into Ethan's head → HEAD ROOM:
//     Pink Brain at the levers; "makes decisions" → TRUST + HURRY levers pulled by an unseen hand (red glow)
//  B  MatchFill (coral) → Trump's PLAYBOOK HQ: he slides the binder in ("playbook"), a phone rings ("first ring"),
//     a bill vanishes ("money disappears"), last tab "3 RULES" + padlock ("close the book")
//  C  PAGE ONE · TARGET THE SMART: tab 1 lights; camera glides to the wall screen, which shows Ethan's flat →
//     ScreenThrough into the flat: headline on his phone, smug, superhero-cape thought, DEFENSIVE ATTRIBUTION, a shield
//     that cracks ("comforting story" / "decided to test it") → pull back out to the screen, Trump beside it
//  D  Screen slides with Trump presenting: Lea et al. 2009 card (real Exeter photo, framed) → three methods → GREEDY?
//     GULLIBLE? stamps slide off → two groups + a level scale → a victim hides her phone → camera to the binder:
//     sticky note SECRET = DANGER → back to the screen: Stajano & Wilson card → hidden-camera hustle → the seven
//     principles one by one → STUPIDITY ✗ → all seven fold into "PAGE 1".
// Facts: review.md (Lea, Fischer & Evans 2009 OFT1070; Stajano & Wilson 2011 CACM 54(3)). Trump is the only mouth.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import {
  HAND_FONT,
  SceneProps,
  popAt,
  ramp,
  useNow,
} from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { CAM_KEYS as FLAT_KEYS, FEET, FlatView, HOOK_END } from "../hook";
import { Chip, Svg, ThoughtCloud } from "../lib/bits";
import {
  Dealer,
  Ethan,
  Friend,
  INK,
  Neighbour,
  PAL,
  Teller,
  Worker,
} from "../lib/cast";
import { HostLive } from "../lib/host";
import {
  BINDER,
  Binder,
  HQ,
  HQ_FEET,
  HQ_W,
  Padlock,
  SCREEN,
  SPOT,
  tabAt,
} from "../lib/hq";
import { PinkBrain } from "../lib/PinkBrain";
import { NEON } from "../lib/neon";
import { NeonLine, SparkPlan, rectPath, sparkPlan } from "../lib/neonFx";
import { Phone } from "../lib/places";
import { Flat, HeadRoom } from "../lib/sets";
import { HeadDive, MatchFill, ScreenThrough } from "../lib/transitions";
import { EraBadge, SvgImg, Txt } from "../lib/ui";
import {
  CamKey,
  SafeShot,
  circleOnScreen,
  headOf,
  rectOnScreen,
  screenPos,
} from "../lib/view";
import { at, endOf } from "../lib/words";

const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Well-damped pop (no wobble — user: "texts are shaking"). */
export const pop = (now: number, t: number) => popAt(now, t, 26, 180);
/** 0 → 1 → 0 window. */
const win = (now: number, a: number, b: number, fi = 0.35, fo = 0.35) =>
  smooth(ramp(now, a, a + fi)) * (1 - smooth(ramp(now, b, b + fo)));
const O = {
  stroke: INK,
  strokeWidth: 2.4,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

const A0 = HOOK_END;
const T = {
  computer: at("hack your computer", A0),
  they: at("They hack the way", A0),
  decisions: at("makes decisions", A0),
  decEnd: endOf("makes decisions", A0),
  so: at("So we're going to open", A0),
  playbook: at("playbook", A0),
  page: at("page by page", A0),
  ring: at("first ring", A0),
  money: at("money disappears", A0),
  three: at("three simple rules", A0),
  close: at("close the book", A0),
  itEnd: endOf("every page in it", A0),
  when: at("When we hear", A0),
  wired: at("wired their savings", A0),
  trick: at("quiet little trick", A0),
  tells: at("It tells us", A0),
  never: at("I would never", A0),
  psych: at("Psychologists call it", A0),
  defensive: at("defensive attribution", A0),
  ifOnly: at("If only foolish", A0),
  safe: at("you're safe", A0),
  comforting: at("comforting story", A0),
  researchers: at("Researchers in Britain", A0),
  testEnd: endOf("decided to test it", A0),
  y2009: at("2009", A0),
  lea: at("Stephen Lea", A0),
  exeter: at("University of Exeter", A0),
  oft: at("Office of Fair Trading", A0),
  interviewed: at("They interviewed", A0),
  letters: at("studied the wording", A0),
  fake: at("ran a fake scam", A0),
  found: at("And they found", A0),
  greedy: at("greedy or", A0),
  gullible: at("gullible", A0),
  explain: at("doesn't explain much", A0),
  compared: at("When they compared", A0),
  none: at("none of the thinking", A0),
  groupsEnd: endOf("the two groups", A0),
  one: at("One finding stood out", A0),
  hid: at("hid what was happening", A0),
  afraid: at("afraid of being told off", A0),
  remember: at("Remember that one", A0),
  embarrass: at("your embarrassment", A0),
  embEnd: endOf("your embarrassment", A0),
  year: at("A year later", A0),
  stajano: at("Frank Stajano", A0),
  wilson: at("Paul Wilson", A0),
  bbc: at("BBC show", A0),
  onShow: at("On the show", A0),
  hidden: at("hidden cameras", A0),
  asked: at("Then they asked", A0),
  seven: at("seven principles", A0),
  p1: at("Distraction", A0),
  p2: at("Social compliance", A0),
  p3: at("Herd", A0),
  p4: at("Dishonesty", A0),
  p5: at("Kindness", A0),
  p6: at("Need and greed", A0),
  p7: at("And time", A0),
  notOne: at("Not one of them", A0),
  stupidity: at("stupidity", A0),
  human: at("parts of being human", A0),
  humanEnd: endOf("parts of being human", A0),
};
export const PART1_END = (T.humanEnd + at("To see how strong", A0)) / 2;

// ================================================================ A · flat → head room
const DIVE = { at: T.they - 0.25, dur: 1.4 };
const FILL = { at: T.decEnd + 0.15, dur: 0.75 };
const REVEAL = { at: FILL.at + FILL.dur, dur: 0.8 };
const ETHAN_HEAD = headOf({ x: 300, y: FEET, scale: 1.12, sitting: true });

/** "Not your computer": a little laptop with a blue ✓ next to Ethan (screen space; the hook's last shot holds still). */
const LaptopSafe: React.FC<{ readonly now: number }> = ({ now }) => {
  const p =
    pop(now, T.computer) * (1 - smooth(ramp(now, DIVE.at, DIVE.at + 0.3)));
  if (p <= 0.01) return null;
  return (
    <g
      transform={`translate(1010 300) scale(${Math.min(1.06, p)})`}
      opacity={Math.min(1, p * 1.4)}
    >
      <rect
        x={-120}
        y={-80}
        width={240}
        height={150}
        rx={12}
        fill="#15367E"
        {...O}
      />
      <NeonLine
        d={rectPath(-120, -80, 240, 150, 12)}
        color={NEON.cyan}
        w={2.8}
        draw={Math.min(1, p * 1.1)}
      />
      <rect
        x={-104}
        y={-66}
        width={208}
        height={120}
        rx={6}
        fill="#0F222D"
        {...O}
      />
      <path d="M -150 70 L 150 70 L 130 96 L -130 96 Z" fill="#7784A8" {...O} />
      <circle cx={0} cy={-6} r={40} fill={PAL.blue} {...O} />
      <path
        d="M -18 -6 L -4 10 L 20 -20"
        fill="none"
        stroke={PAL.paper}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Txt x={0} y={150} t="YOUR COMPUTER: FINE" size={34} color={PAL.navy} />
    </g>
  );
};

const HeadView: React.FC<{ readonly now: number }> = ({ now }) => {
  const pulled = now > T.decisions + 0.1;
  const red = win(now, T.decisions, T.decEnd + 2, 0.3, 0.3);
  return (
    <g>
      <HeadRoom down={pulled ? [0, 2] : []} red={red}>
        <PinkBrain
          x={1720}
          y={880}
          scale={1.05}
          mood={pulled ? "shock" : "neutral"}
          leftArm={pulled ? 150 : 30}
          rightArm={pulled ? 150 : 25}
          look={-0.8}
        />
      </HeadRoom>
      <Chip
        x={960}
        y={140}
        t="HOW YOU DECIDE"
        p={pop(now, T.they + 0.3)}
        size={44}
        color={PAL.paper}
        fill={PAL.plum}
      />
    </g>
  );
};

export const A_STARS = sparkPlan([
  [HOOK_END, DIVE.at, "lamp"],
  [DIVE.at + DIVE.dur, FILL.at, "console"],
]);

const SceneA: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const head = circleOnScreen(FLAT_KEYS, now, ETHAN_HEAD, 1920);
  return (
    <AbsoluteFill style={{ background: "#280D24" }}>
      <SparkPlan now={now} wins={A_STARS}>
        <Svg>
          {now < FILL.at ? (
            <HeadDive
              now={now}
              start={DIVE.at}
              dur={DIVE.dur}
              head={head}
              outside={<FlatView now={now} />}
              inside={<HeadView now={now} />}
            />
          ) : (
            <MatchFill
              now={now}
              start={FILL.at}
              dur={FILL.dur}
              x={960}
              y={560}
              r0={30}
              color={PAL.coral}
              from={<HeadView now={now} />}
            />
          )}
          <LaptopSafe now={now} />
        </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

// ================================================================ C · the flat seen through the wall screen
const FLAT2_KEYS: readonly CamKey[] = [[0, 1.3, 740, 540]];
const HEADLINE_OUT = T.tells - 0.1;
const BUBBLE = { a: T.never - 0.2, b: T.psych + 0.4 };
const SHIELD = T.ifOnly;
const CRACK = { a: T.comforting, b: T.researchers + 0.4 };

/** Tiny caped Ethan for the thought bubble (scam calls bounce off). */
const CapeHero: React.FC<{
  readonly now: number;
  readonly x: number;
  readonly y: number;
}> = ({ now, x, y }) => {
  const k = (now - BUBBLE.a) % 1.2;
  return (
    <g>
      <path
        d={`M ${x - 10} ${y - 70} Q ${x - 60} ${y - 20} ${x - 52} ${y + 6} L ${x + 4} ${y - 10} Z`}
        fill="#FF3B3B"
        {...O}
        strokeWidth={1.6}
      />
      <Ethan
        x={x}
        y={y + 18}
        scale={0.27}
        expression="smug"
        leftArm={120}
        rightArm={20}
      />
      {[0, 1].map((i) => {
        const kk = (k + i * 0.6) % 1.2;
        const dx =
          70 - 60 * Math.min(1, kk / 0.5) + (kk > 0.5 ? (kk - 0.5) * 120 : 0);
        return (
          <g
            key={i}
            transform={`translate(${x + dx} ${y - 40 + i * 34}) rotate(${kk > 0.5 ? 30 : -10})`}
            opacity={kk > 1 ? 0 : 1}
          >
            <Phone x={0} y={0} s={0.55} glow />
          </g>
        );
      })}
    </g>
  );
};

/** The flat during Ch 1 (Ethan reads the headline; cape thought; DEFENSIVE ATTRIBUTION; shield; crack). */
const FlatCh1: React.FC<{ readonly now: number }> = ({ now }) => {
  const headline =
    pop(now, T.wired - 0.3) *
    (1 - smooth(ramp(now, HEADLINE_OUT, HEADLINE_OUT + 0.3)));
  const bubble =
    pop(now, BUBBLE.a) * (1 - smooth(ramp(now, BUBBLE.b, BUBBLE.b + 0.3)));
  const label =
    pop(now, T.defensive) *
    (1 - smooth(ramp(now, T.researchers - 0.2, T.researchers + 0.2)));
  const shield = smooth(ramp(now, SHIELD, SHIELD + 1.2));
  const crack = smooth(ramp(now, CRACK.a, CRACK.a + 0.9));
  const crack2 = smooth(ramp(now, T.researchers + 0.3, T.researchers + 1.0));
  const smug = now > T.tells && now < T.comforting;
  return (
    <SafeShot now={now} keys={FLAT2_KEYS} worldW={1920}>
      <Flat>
        <Ethan
          x={300}
          y={FEET}
          scale={1.12}
          sitting
          expression={
            now > CRACK.a + 0.3 ? "worried" : smug ? "smug" : "neutral"
          }
          hold={<Phone x={0} y={0} s={1.15} glow />}
        />
      </Flat>
      {/* shield bubble around Ethan */}
      {shield > 0.01 && (
        <g opacity={0.9 * shield}>
          <ellipse
            cx={300}
            cy={680}
            rx={200 * (0.6 + 0.4 * shield)}
            ry={220 * (0.6 + 0.4 * shield)}
            fill="#132C3A"
            opacity={0.28}
            stroke={PAL.blue}
            strokeWidth={5}
          />
          {crack > 0 && (
            <path
              d="M 300 462 L 280 520 L 320 560 L 290 640"
              fill="none"
              stroke={INK}
              strokeWidth={4}
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - crack}
            />
          )}
          {crack2 > 0 && (
            <path
              d="M 320 560 L 380 600 L 360 680 M 280 520 L 210 540"
              fill="none"
              stroke={INK}
              strokeWidth={3.5}
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - crack2}
            />
          )}
        </g>
      )}
      {/* the headline on his phone, enlarged */}
      {headline > 0.01 && (
        <g
          transform={`translate(620 330) scale(${Math.min(1.05, headline)})`}
          opacity={Math.min(1, headline * 1.4)}
        >
          <path
            d="M -150 120 L -260 230"
            stroke={INK}
            strokeWidth={2.4}
            strokeDasharray="8 8"
          />
          <rect
            x={-230}
            y={-130}
            width={460}
            height={250}
            rx={24}
            fill="#15367E"
            {...O}
          />
          <NeonLine
            d={rectPath(-230, -130, 460, 250, 24)}
            color={NEON.pink}
            w={3.2}
            draw={Math.min(1, headline * 1.1)}
          />
          <rect
            x={-214}
            y={-114}
            width={428}
            height={218}
            rx={14}
            fill="#100B21"
            {...O}
          />
          <rect
            x={-214}
            y={-114}
            width={428}
            height={44}
            rx={14}
            fill={PAL.coral}
            stroke="none"
          />
          <Txt x={0} y={-82} t="NEWS" size={26} color={PAL.paper} />
          <Txt x={0} y={-22} t="RETIREE LOSES SAVINGS" size={34} />
          <Txt x={0} y={22} t="TO PHONE SCAM" size={34} />
          <Txt
            x={0}
            y={74}
            t="…wired it all to a stranger"
            size={24}
            color="#AAB4CC"
          />
        </g>
      )}
      <ThoughtCloud x={600} y={330} from={{ x: 340, y: 490 }} p={bubble}>
        <CapeHero now={now} x={600} y={330} />
      </ThoughtCloud>
      {label > 0.01 && (
        <g transform="translate(620 300)">
          <Chip
            x={0}
            y={0}
            t="DEFENSIVE ATTRIBUTION"
            p={label}
            size={40}
            color={PAL.paper}
            fill={PAL.navy}
          />
          <Chip
            x={0}
            y={84}
            t="“only fools get fooled”"
            p={pop(now, T.ifOnly) * label}
            size={30}
          />
        </g>
      )}
    </SafeShot>
  );
};

// ================================================================ D · slides on the wall screen (1920 × 1080 design space)
const SLIDE_BG = "#100B21";
const Slide: React.FC<{
  readonly p: number;
  readonly bg?: string;
  readonly children?: React.ReactNode;
}> = ({ p, bg = SLIDE_BG, children }) =>
  p > 0.005 ? (
    <g opacity={p}>
      <rect x={0} y={0} width={1920} height={1080} fill={bg} stroke="none" />
      {children}
    </g>
  ) : null;

const LeaSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <rect
      x={70}
      y={120}
      width={880}
      height={660}
      rx={10}
      fill="#262E4E"
      {...O}
      strokeWidth={4}
    />
    <NeonLine d={rectPath(70, 120, 880, 660, 10)} color={NEON.cyan} w={4} />
    <SvgImg
      src="scam/archival/exeter-plaza.jpg"
      x={84}
      y={134}
      w={852}
      h={632}
      fit="slice"
    />
    <Txt
      x={510}
      y={830}
      t="University of Exeter · photo: David Smith, CC BY-SA 2.0"
      size={28}
      color="#AAB4CC"
    />
    <g opacity={pop(now, T.y2009)}>
      <Txt
        x={1040}
        y={270}
        t="2009"
        size={130}
        color={PAL.coral}
        anchor="start"
      />
    </g>
    <g opacity={pop(now, T.lea)}>
      <Txt x={1040} y={390} t="Lea, Fischer & Evans" size={62} anchor="start" />
    </g>
    <g opacity={pop(now, T.exeter)}>
      <Txt
        x={1040}
        y={470}
        t="University of Exeter"
        size={52}
        color={PAL.navy}
        anchor="start"
      />
    </g>
    <g opacity={pop(now, T.oft)}>
      <rect
        x={1030}
        y={540}
        width={800}
        height={150}
        rx={18}
        fill="#0C1823"
        {...O}
      />
      <NeonLine
        d={rectPath(1030, 540, 800, 150, 18)}
        color={NEON.green}
        w={2.6}
      />
      <Txt
        x={1060}
        y={604}
        t="Report on scams for the UK"
        size={44}
        anchor="start"
      />
      <Txt
        x={1060}
        y={662}
        t="Office of Fair Trading"
        size={44}
        anchor="start"
      />
    </g>
  </g>
);

const Method: React.FC<{
  readonly x: number;
  readonly p: number;
  readonly label: string;
  readonly children: React.ReactNode;
}> = ({ x, p, label, children }) =>
  p > 0.01 ? (
    <g
      transform={`translate(${x} 560) scale(${Math.min(1.05, p)})`}
      opacity={Math.min(1, p * 1.4)}
    >
      <rect
        x={-260}
        y={-280}
        width={520}
        height={560}
        rx={30}
        fill="#0B0E1C"
        {...O}
        strokeWidth={4}
      />
      <NeonLine
        d={rectPath(-260, -280, 520, 560, 30)}
        color={[NEON.cyan, NEON.purple, NEON.green][Math.round(x / 600) % 3]}
        w={3.2}
        draw={Math.min(1, p * 1.1)}
      />
      {children}
      <Txt x={0} y={220} t={label} size={50} color={PAL.navy} />
    </g>
  ) : null;

const MethodsSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Txt x={960} y={150} t="WHAT THEY DID" size={76} />
    <Method x={350} p={pop(now, T.interviewed)} label="INTERVIEWS">
      {[-90, 100].map((cx, i) => (
        <g key={cx}>
          <rect
            x={cx - 46}
            y={56}
            width={92}
            height={10}
            rx={3}
            fill={PAL.wood}
            {...O}
          />
          <path
            d={`M ${cx - 40} 66 L ${cx - 40} 124 M ${cx + 40} 66 L ${cx + 40} 124`}
            stroke={PAL.woodDark}
            strokeWidth={6}
          />
          <rect
            x={i ? cx + 34 : cx - 46}
            y={-40}
            width={12}
            height={100}
            rx={4}
            fill={PAL.woodDark}
            {...O}
          />
        </g>
      ))}
      <Friend
        x={-90}
        y={120}
        scale={0.62}
        sitting
        expression="worried"
        leftArm={20}
        rightArm={30}
      />
      <Neighbour
        x={100}
        y={120}
        scale={0.62}
        sitting
        facing={-1}
        expression="neutral"
        leftArm={20}
        rightArm={40}
      />
      <path
        d="M 40 -170 Q 40 -210 90 -210 L 170 -210 Q 210 -210 210 -170 Q 210 -130 170 -130 L 100 -130 L 70 -105 L 76 -130 Q 40 -134 40 -170 Z"
        fill="#0C1823"
        {...O}
      />
      <Txt x={125} y={-158} t="…and then?" size={30} />
    </Method>
    <Method x={960} p={pop(now, T.letters)} label="SCAM LETTERS">
      <rect
        x={-150}
        y={-200}
        width={240}
        height={300}
        rx={8}
        fill="#120C25"
        {...O}
        transform="rotate(-6)"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M -120 ${-150 + i * 46} L 60 ${-150 + i * 46}`}
          stroke="#7480A6"
          strokeWidth={6}
          transform="rotate(-6)"
        />
      ))}
      {/* a red prize seal on the letter (user, 2026-11-12: the "YOU HAVE WON!" text was cut at the edge) */}
      <g transform="rotate(-6) translate(-90 -160)">
        <circle cx={0} cy={0} r={22} fill={PAL.coral} {...O} />
        <path
          d="M -10 18 L -16 44 L 0 34 L 16 44 L 10 18"
          fill={PAL.coral}
          {...O}
        />
      </g>
      <circle
        cx={60}
        cy={-10}
        r={80}
        fill="#0F222D"
        opacity={0.5}
        stroke={INK}
        strokeWidth={8}
      />
      <path
        d="M 116 46 L 190 120"
        stroke={INK}
        strokeWidth={22}
        strokeLinecap="round"
      />
    </Method>
    <Method x={1570} p={pop(now, T.fake)} label="A FAKE SCAM">
      <rect
        x={-170}
        y={-160}
        width={340}
        height={220}
        rx={10}
        fill="#0B2A24"
        {...O}
      />
      <NeonLine
        d={rectPath(-170, -160, 340, 220, 10)}
        color={NEON.green}
        w={3}
      />
      <NeonLine
        d="M -170 -160 L 0 -40 L 170 -160"
        color={NEON.green}
        w={2.4}
        glow={0.6}
      />
      <path
        d="M 0 -120 l 18 36 l 40 6 l -29 28 l 7 40 l -36 -19 l -36 19 l 7 -40 l -29 -28 l 40 -6 Z"
        fill="#0B0E1C"
        {...O}
        transform="translate(0 30) scale(0.8)"
      />
      <Txt x={0} y={120} t="(to see who replies)" size={30} color="#AAB4CC" />
    </Method>
  </g>
);

const StampsSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const off = smooth(ramp(now, T.explain, T.explain + 0.7));
  const st = (t: number, x: number, rot: number, word: string) => {
    const p = pop(now, t);
    if (p <= 0.01) return null;
    return (
      <g
        transform={`translate(${x} ${380 + off * 520}) rotate(${rot + off * 30}) scale(${2 - Math.min(1, p)})`}
        opacity={Math.min(1, p) * (1 - off)}
      >
        <rect
          x={-word.length * 22 - 30}
          y={-56}
          width={word.length * 44 + 60}
          height={112}
          rx={14}
          fill="none"
          stroke={PAL.coral}
          strokeWidth={9}
        />
        <Txt x={0} y={26} t={word} size={78} color={PAL.coral} />
      </g>
    );
  };
  return (
    <g>
      <Teller
        x={960}
        y={1020}
        scale={1.9}
        expression={off > 0.5 ? "neutral" : "worried"}
        leftArm={16}
        rightArm={16}
      />
      {st(T.greedy, 520, -10, "GREEDY?")}
      {st(T.gullible, 1420, 8, "GULLIBLE?")}
      <Chip
        x={960}
        y={150}
        t="DOESN'T EXPLAIN MUCH"
        p={pop(now, T.explain + 0.2)}
        size={64}
        color={PAL.paper}
        fill={PAL.navy}
      />
    </g>
  );
};

const Scale: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly tilt: number;
}> = ({ x, y, tilt }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d="M -80 300 L 80 300 L 20 270 L 20 0 L -20 0 L -20 270 Z"
      fill={PAL.woodDark}
      {...O}
    />
    <g transform={`rotate(${tilt})`}>
      <rect
        x={-300}
        y={-14}
        width={600}
        height={24}
        rx={10}
        fill={PAL.wood}
        {...O}
      />
      {[-1, 1].map((s) => (
        <g key={s}>
          <path
            d={`M ${s * 280} 0 L ${s * 230} 110 M ${s * 280} 0 L ${s * 330} 110`}
            stroke={INK}
            strokeWidth={3}
          />
          <path
            d={`M ${s * 280 - 90} 110 Q ${s * 280} 170 ${s * 280 + 90} 110 Z`}
            fill={s < 0 ? PAL.orange : PAL.sky}
            {...O}
          />
        </g>
      ))}
    </g>
    <circle cx={0} cy={0} r={18} fill={PAL.mustard} {...O} />
  </g>
);

const GroupsSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = pop(now, T.none - 0.4);
  const tilt = 9 * (1 - smooth(ramp(now, T.none, T.none + 1.2)));
  const a = pop(now, T.compared);
  const b = pop(now, T.compared + 0.6);
  return (
    <g>
      <g opacity={Math.min(1, a)}>
        {[0, 1, 2].map((i) => (
          <Worker
            key={i}
            x={170 + i * 150}
            y={980}
            scale={0.95}
            n={i}
            expression="worried"
            leftArm={14}
            rightArm={14}
          />
        ))}
        <Chip
          x={320}
          y={430}
          t="VICTIMS"
          p={a}
          size={54}
          color={PAL.paper}
          fill={PAL.orange}
        />
      </g>
      <g opacity={Math.min(1, b)}>
        {[0, 1, 2].map((i) => (
          <Worker
            key={i}
            x={1450 + i * 150}
            y={980}
            scale={0.95}
            n={i + 1}
            expression="happy"
            leftArm={14}
            rightArm={14}
          />
        ))}
        <Chip
          x={1600}
          y={430}
          t="NOT FOOLED"
          p={b}
          size={54}
          color={PAL.paper}
          fill={PAL.blue}
        />
      </g>
      {s > 0.01 && (
        <g opacity={Math.min(1, s)}>
          <Scale x={960} y={560} tilt={tilt} />
        </g>
      )}
      <Chip
        x={960}
        y={170}
        t="THINKING ERRORS: NO CLEAR DIFFERENCE"
        p={pop(now, T.none + 1.2)}
        size={50}
        color={PAL.paper}
        fill={PAL.navy}
      />
    </g>
  );
};

const HideSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const hid = smooth(ramp(now, T.hid, T.hid + 0.6));
  return (
    <g>
      <rect
        x={0}
        y={0}
        width={1920}
        height={1080}
        fill="#140D2A"
        stroke="none"
      />
      <rect
        x={0}
        y={900}
        width={1920}
        height={180}
        fill="#1F143D"
        stroke="none"
      />
      <path d="M 0 900 L 1920 900" {...O} />
      {/* dinner table */}
      <rect
        x={640}
        y={690}
        width={640}
        height={30}
        rx={8}
        fill={PAL.wood}
        {...O}
      />
      <rect
        x={680}
        y={720}
        width={22}
        height={180}
        fill={PAL.woodDark}
        {...O}
      />
      <rect
        x={1218}
        y={720}
        width={22}
        height={180}
        fill={PAL.woodDark}
        {...O}
      />
      <ellipse cx={800} cy={684} rx={70} ry={12} fill="#0B0E1C" {...O} />
      <ellipse cx={1120} cy={684} rx={70} ry={12} fill="#0B0E1C" {...O} />
      {/* the victim turns the phone away; the partner looks puzzled */}
      <Neighbour
        x={480}
        y={900}
        scale={1.7}
        expression="worried"
        leftArm={14}
        rightArm={lerp(40, 10, hid)}
        facing={1}
        rightItem={
          <g transform={`rotate(${-60 * hid})`}>
            <Phone x={0} y={14} s={1.4} glow />
          </g>
        }
        sweat={hid > 0.5 ? 2 : 0}
      />
      <Friend
        x={1480}
        y={900}
        scale={1.7}
        facing={-1}
        expression={hid > 0.5 ? "worried" : "happy"}
        leftArm={16}
        rightArm={20}
      />
      <Chip
        x={960}
        y={140}
        t="ONE FINDING STOOD OUT"
        p={pop(now, T.one)}
        size={56}
        color={PAL.paper}
        fill={PAL.coral}
      />
      <text
        x={960}
        y={260}
        textAnchor="middle"
        fontFamily={HAND_FONT}
        fontSize={64}
        fill={INK}
        stroke="none"
        opacity={pop(now, T.afraid)}
      >
        afraid of being told off
      </text>
    </g>
  );
};

const NameCard: React.FC<{
  readonly x: number;
  readonly p: number;
  readonly name: string;
  readonly l1: string;
  readonly l2: string;
  readonly color: string;
  readonly children: React.ReactNode;
}> = ({ x, p, name, l1, l2, color, children }) =>
  p > 0.01 ? (
    <g
      transform={`translate(${x} 560) scale(${Math.min(1.05, p)})`}
      opacity={Math.min(1, p * 1.4)}
    >
      <rect
        x={-380}
        y={-360}
        width={760}
        height={680}
        rx={30}
        fill="#0B0E1C"
        {...O}
        strokeWidth={4}
      />
      <rect
        x={-380}
        y={-360}
        width={760}
        height={90}
        rx={30}
        fill={color}
        stroke="none"
      />
      <Txt x={0} y={-298} t={name} size={56} color={PAL.paper} />
      {children}
      <Txt x={0} y={210} t={l1} size={44} color={PAL.navy} />
      <Txt x={0} y={268} t={l2} size={40} color="#AAB4CC" />
    </g>
  ) : null;

const StajanoSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <g opacity={pop(now, T.year)}>
      <Txt
        x={960}
        y={110}
        t="A YEAR LATER · CAMBRIDGE"
        size={64}
        color={PAL.navy}
      />
    </g>
    <NameCard
      x={500}
      p={pop(now, T.stajano - 0.6)}
      name="FRANK STAJANO"
      l1="computer scientist"
      l2="University of Cambridge"
      color={PAL.blue}
    >
      <Worker
        x={0}
        y={150}
        scale={0.95}
        n={1}
        expression="happy"
        leftArm={14}
        rightArm={30}
      />
      <rect
        x={-250}
        y={-200}
        width={170}
        height={120}
        rx={10}
        fill="#15367E"
        {...O}
      />
      <rect
        x={-238}
        y={-188}
        width={146}
        height={92}
        rx={6}
        fill="#0F222D"
        {...O}
      />
    </NameCard>
    <NameCard
      x={1420}
      p={pop(now, T.wilson)}
      name="PAUL WILSON"
      l1="magician & con-trick expert"
      l2="BBC · The Real Hustle"
      color={PAL.plum}
    >
      <Dealer
        x={0}
        y={150}
        scale={0.95}
        n={1}
        expression="smug"
        leftArm={14}
        rightArm={120}
      />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={140 + i * 14}
          y={-200 + i * 8}
          width={70}
          height={100}
          rx={8}
          fill="#0B0E1C"
          {...O}
          transform={`rotate(${-10 + i * 10} 175 -150)`}
        />
      ))}
    </NameCard>
    <Chip
      x={960}
      y={1010}
      t="published 2011 · Communications of the ACM"
      p={pop(now, T.bbc)}
      size={36}
    />
  </g>
);

const HustleSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const shuffle = Math.sin((now - T.onShow) * 7);
  const rec = Math.floor((now - T.hidden) * 2) % 2 === 0;
  return (
    <g>
      <rect
        x={0}
        y={0}
        width={1920}
        height={1080}
        fill="#0F242C"
        stroke="none"
      />
      <rect
        x={0}
        y={880}
        width={1920}
        height={200}
        fill="#0E1330"
        stroke="none"
      />
      <path
        d="M 0 880 L 1920 880"
        stroke="#00E5FF"
        strokeWidth={14}
        opacity={0.22}
      />
      <path d="M 0 880 L 1920 880" {...O} />
      <Dealer
        x={960}
        y={880}
        scale={1.25}
        n={0}
        expression="smug"
        leftArm={60}
        rightArm={60}
      />
      {/* street-hustle table with three cups (in front of the hustler) */}
      <rect
        x={760}
        y={640}
        width={400}
        height={26}
        rx={6}
        fill={PAL.wood}
        {...O}
      />
      <path
        d="M 800 666 L 780 880 M 1120 666 L 1140 880"
        stroke={PAL.woodDark}
        strokeWidth={10}
      />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M ${840 + i * 120 + (i === 1 ? 0 : shuffle * 30 * (i - 1))} 640 l 18 -70 l 44 0 l 18 70 Z`}
          fill={PAL.coral}
          {...O}
        />
      ))}
      <Friend
        x={480}
        y={880}
        scale={1.25}
        facing={1}
        expression="happy"
        leftArm={14}
        rightArm={30}
      />
      <Neighbour
        x={1440}
        y={880}
        scale={1.25}
        facing={-1}
        expression="neutral"
        leftArm={14}
        rightArm={14}
      />
      {/* hidden camera */}
      <g transform="translate(1660 190)" opacity={pop(now, T.hidden)}>
        <rect
          x={-110}
          y={-50}
          width={180}
          height={100}
          rx={14}
          fill="#2A3357"
          {...O}
        />
        <circle cx={-20} cy={0} r={32} fill="#7480A6" {...O} />
        <circle cx={-20} cy={0} r={14} fill="#15367E" stroke="none" />
        <circle
          cx={44}
          cy={-24}
          r={10}
          fill={rec ? "#FF3B3B" : "#772127"}
          stroke="none"
        />
        <Txt x={0} y={100} t="HIDDEN CAMERA" size={36} color={INK} />
      </g>
      <Chip
        x={740}
        y={170}
        t="WHICH PARTS OF HUMAN NATURE?"
        p={pop(now, T.asked + 0.4)}
        size={52}
        color={PAL.paper}
        fill={PAL.navy}
      />
    </g>
  );
};

// ---- the seven principles: one big card at a time + a growing row of small ones
export type Pr = {
  readonly t: number;
  readonly name: string;
  readonly short: string;
  readonly line: string;
  readonly color: string;
  readonly Icon: React.FC;
};
const IconDistraction: React.FC = () => (
  <g>
    {[0, 1, 2].map((i) => (
      <circle
        key={i}
        cx={-70 + i * 70}
        cy={-60 - (i === 1 ? 50 : 0)}
        r={30}
        fill={[PAL.coral, PAL.mustard, PAL.sky][i]}
        {...O}
      />
    ))}
    <path
      d="M -110 60 Q 0 0 110 60"
      fill="none"
      {...O}
      strokeWidth={6}
      strokeDasharray="10 10"
    />
    <path
      d="M 80 110 L 140 110 L 140 80 L 170 120 L 140 160 L 140 130 L 80 130 Z"
      fill="#00E5FF"
      {...O}
    />
  </g>
);
const IconAuthority: React.FC = () => (
  <g>
    <path
      d="M -120 -30 Q -110 -110 0 -115 Q 110 -110 120 -30 Z"
      fill={PAL.navy}
      {...O}
    />
    <rect
      x={-140}
      y={-36}
      width={280}
      height={30}
      rx={10}
      fill="#262E4E"
      {...O}
    />
    <path
      d="M 0 30 l 22 20 l 30 -4 l -8 30 l 18 24 l -30 6 l -12 28 l -20 -22 l -20 22 l -12 -28 l -30 -6 l 18 -24 l -8 -30 l 30 4 Z"
      fill={PAL.mustard}
      {...O}
    />
  </g>
);
const IconHerd: React.FC = () => (
  <g>
    {[-110, 0, 110].map((x) => (
      <g key={x} transform={`translate(${x} 20)`}>
        {[-24, 0, 24].map((dx) => (
          <circle key={dx} cx={dx} cy={-20} r={24} fill="#0B0E1C" {...O} />
        ))}
        <ellipse cx={0} cy={0} rx={44} ry={30} fill="#0B0E1C" {...O} />
        <ellipse cx={46} cy={-16} rx={16} ry={20} fill="#2A3357" {...O} />
        <path
          d="M -24 26 L -24 60 M 22 26 L 22 60"
          stroke={INK}
          strokeWidth={6}
        />
      </g>
    ))}
  </g>
);
const IconDishonesty: React.FC = () => (
  <g>
    <circle cx={-50} cy={-20} r={90} fill="#fadcc4" {...O} />
    <circle cx={-80} cy={-40} r={9} fill="#1d1d1f" stroke="none" />
    <path
      d="M -38 -40 L -6 -40"
      stroke="#1d1d1f"
      strokeWidth={6}
      strokeLinecap="round"
    />
    <path
      d="M -96 20 Q -50 50 -10 20"
      fill="none"
      stroke="#1d1d1f"
      strokeWidth={6}
      strokeLinecap="round"
    />
    <rect
      x={60}
      y={-80}
      width={100}
      height={140}
      rx={10}
      fill="#0B0E1C"
      {...O}
      transform="rotate(14 110 -10)"
    />
    <Txt x={112} y={10} t="A" size={70} color={PAL.coral} />
  </g>
);
const IconKindness: React.FC = () => (
  <g>
    <path
      d="M -100 80 L -100 -10 Q -100 -40 -70 -40 L 90 -40 Q 120 -40 120 -10 L 120 20 Q 120 80 60 90 L -100 90 Z"
      fill="#fadcc4"
      {...O}
    />
    <path
      d="M 0 -60 C -60 -130 -130 -60 0 20 C 130 -60 60 -130 0 -60 Z"
      fill={PAL.coral}
      {...O}
      transform="translate(10 -40) scale(0.7)"
    />
  </g>
);
const IconGreed: React.FC = () => (
  <g>
    <path
      d="M -140 100 L 80 -60"
      stroke={PAL.woodDark}
      strokeWidth={14}
      strokeLinecap="round"
    />
    <path d="M 80 -60 L 80 30" stroke={INK} strokeWidth={4} />
    <path d="M 60 30 L 100 30 L 80 120 Z" fill={PAL.orange} {...O} />
    <path
      d="M 80 30 l -18 -30 M 80 30 l 0 -36 M 80 30 l 18 -30"
      stroke="#00FFA3"
      strokeWidth={8}
      strokeLinecap="round"
    />
  </g>
);
const IconTime: React.FC = () => (
  <g>
    <rect
      x={-20}
      y={-140}
      width={40}
      height={30}
      rx={6}
      fill={PAL.navy}
      {...O}
    />
    <circle cx={0} cy={0} r={110} fill="#0B0E1C" {...O} strokeWidth={5} />
    {Array.from({ length: 12 }, (_, i) => (
      <path
        key={i}
        d={`M ${Math.sin((i * Math.PI) / 6) * 88} ${-Math.cos((i * Math.PI) / 6) * 88} L ${Math.sin((i * Math.PI) / 6) * 100} ${-Math.cos((i * Math.PI) / 6) * 100}`}
        stroke={INK}
        strokeWidth={4}
      />
    ))}
    <path
      d="M 0 0 L 0 -76 M 0 0 L 50 30"
      stroke={PAL.coral}
      strokeWidth={9}
      strokeLinecap="round"
    />
  </g>
);
export const PRS: readonly Pr[] = [
  {
    t: T.p1,
    name: "DISTRACTION",
    short: "DISTRACTION",
    line: "busy here, robbed there",
    color: PAL.teal,
    Icon: IconDistraction,
  },
  {
    t: T.p2,
    name: "SOCIAL COMPLIANCE",
    short: "AUTHORITY",
    line: "we obey authority",
    color: PAL.navy,
    Icon: IconAuthority,
  },
  {
    t: T.p3,
    name: "HERD",
    short: "HERD",
    line: "everyone's doing it",
    color: PAL.sage,
    Icon: IconHerd,
  },
  {
    t: T.p4,
    name: "DISHONESTY",
    short: "DISHONESTY",
    line: "a sneaky advantage",
    color: PAL.plum,
    Icon: IconDishonesty,
  },
  {
    t: T.p5,
    name: "KINDNESS",
    short: "KINDNESS",
    line: "we want to help",
    color: PAL.coral,
    Icon: IconKindness,
  },
  {
    t: T.p6,
    name: "NEED & GREED",
    short: "GREED",
    line: "wanting blinds us",
    color: PAL.orange,
    Icon: IconGreed,
  },
  {
    t: T.p7,
    name: "TIME",
    short: "TIME",
    line: "rush = no thinking",
    color: PAL.blue,
    Icon: IconTime,
  },
];

const SevenSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const fold = smooth(ramp(now, T.human + 0.25, T.human + 1.1));
  const cur = [...PRS].reverse().find((p) => now >= p.t - 0.15);
  const curI = cur ? PRS.indexOf(cur) : -1;
  const bigOut = smooth(ramp(now, T.stupidity - 0.35, T.stupidity));
  const stupid =
    pop(now, T.stupidity) *
    (1 - smooth(ramp(now, T.human - 0.15, T.human + 0.2)));
  return (
    <g>
      <Txt x={960} y={96} t="7 PRINCIPLES OF EVERY CON" size={58} />
      {/* big card for the principle being spoken */}
      {cur && bigOut < 1 && (
        <g
          key={cur.name}
          transform={`translate(960 492) scale(${1.18 * Math.min(1.04, pop(now, cur.t - 0.15))})`}
          opacity={1 - bigOut}
        >
          <rect
            x={-520}
            y={-290}
            width={1040}
            height={540}
            rx={34}
            fill="#0B0E1C"
            {...O}
            strokeWidth={4}
          />
          <rect
            x={-520}
            y={-290}
            width={1040}
            height={100}
            rx={34}
            fill={cur.color}
            stroke="none"
          />
          <NeonLine
            d={rectPath(-520, -290, 1040, 540, 34)}
            color={cur.color === PAL.navy ? NEON.cyan : cur.color}
            w={3.4}
            draw={Math.min(1, pop(now, cur.t - 0.15) * 1.1)}
          />
          <Txt
            x={0}
            y={-222}
            t={`${curI + 1} · ${cur.name}`}
            size={60}
            color={PAL.paper}
          />
          <g transform="translate(-270 30) scale(1.3)">
            <cur.Icon />
          </g>
          <Txt x={200} y={80} t={cur.line} size={42} color={PAL.navy} />
        </g>
      )}
      {/* STUPIDITY: not one of them */}
      {stupid > 0.01 && (
        <g transform={`translate(960 470) scale(${Math.min(1.04, stupid)})`}>
          <rect
            x={-420}
            y={-170}
            width={840}
            height={300}
            rx={30}
            fill="#0E1224"
            {...O}
            strokeWidth={4}
          />
          <NeonLine
            d={rectPath(-420, -170, 840, 300, 30)}
            color={NEON.red}
            w={3.4}
            draw={Math.min(1, stupid * 1.1)}
          />
          <Txt x={0} y={20} t="STUPIDITY" size={100} color="#AAB4CC" />
          <path
            d="M -300 -120 L 300 90 M 300 -120 L -300 90"
            stroke={PAL.blue}
            strokeWidth={18}
            strokeLinecap="round"
          />
        </g>
      )}
      {/* seven empty slots from "seven principles" */}
      {Array.from({ length: 7 }, (_, i) => (
        <rect
          key={i}
          x={345 + i * 205 - 96}
          y={900 - 72}
          width={192}
          height={144}
          rx={16}
          fill="none"
          stroke="#00FFA3"
          strokeWidth={4}
          strokeDasharray="12 10"
          opacity={
            pop(now, T.seven) * (1 - smooth(ramp(now, T.human, T.human + 0.5)))
          }
        />
      ))}
      {/* the row of small cards, folding into the PAGE 1 tab at the end */}
      {PRS.map((p, i) => {
        const on = pop(now, p.t);
        if (on <= 0.01) return null;
        const x0 = 345 + i * 205;
        const x = lerp(x0, 960, fold);
        const y = lerp(900, 700, fold);
        return (
          <g
            key={p.name}
            transform={`translate(${x} ${y}) scale(${Math.min(1.05, on) * (1 - 0.4 * fold)})`}
            opacity={1 - fold}
          >
            <rect
              x={-96}
              y={-72}
              width={192}
              height={144}
              rx={16}
              fill={i === curI && bigOut < 1 ? "#160F2C" : "#0B0E1C"}
              {...O}
              strokeWidth={3}
            />
            <rect
              x={-96}
              y={-72}
              width={192}
              height={38}
              rx={16}
              fill={p.color}
              stroke="none"
            />
            <NeonLine
              d={rectPath(-96, -72, 192, 144, 16)}
              color={p.color === PAL.navy ? NEON.cyan : p.color}
              w={2.4}
              draw={Math.min(1, on * 1.1)}
              glow={0.7}
            />
            <Txt x={0} y={-43} t={`${i + 1}`} size={30} color={PAL.paper} />
            <Txt x={0} y={34} t={p.short} size={p.short.length > 9 ? 27 : 32} />
          </g>
        );
      })}
      {fold > 0.01 && (
        <g
          transform={`translate(960 600) scale(${0.6 + 0.4 * fold})`}
          opacity={fold}
        >
          <Binder x={0} y={140} s={1.4} tab={1} />
          <Chip
            x={0}
            y={-160}
            t="PAGE 1 = BEING HUMAN"
            p={fold}
            size={58}
            color={PAL.paper}
            fill={PAL.coral}
          />
        </g>
      )}
    </g>
  );
};

/** Everything on the wall screen from the pull-out on (each slide fades over the last). */
const ScreenSlides: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = (a: number) => smooth(ramp(now, a - 0.35, a));
  return (
    <g>
      <Slide p={s(T.y2009 - 0.4)}>
        <LeaSlide now={now} />
      </Slide>
      <Slide p={s(T.interviewed - 0.3)}>
        <MethodsSlide now={now} />
      </Slide>
      <Slide p={s(T.found)} bg="#0C1D24">
        <StampsSlide now={now} />
      </Slide>
      <Slide p={s(T.compared)} bg="#0B1422">
        <GroupsSlide now={now} />
      </Slide>
      <Slide p={s(T.one)}>
        <HideSlide now={now} />
      </Slide>
      <Slide p={s(T.year)} bg="#120B22">
        <StajanoSlide now={now} />
      </Slide>
      <Slide p={s(T.onShow)}>
        <HustleSlide now={now} />
      </Slide>
      <Slide p={s(T.seven - 0.2)} bg="#130D26">
        <SevenSlide now={now} />
      </Slide>
    </g>
  );
};

// ================================================================ B–D · the HQ world
const INTO = { at: T.trick - 0.1, dur: 1.5 }; // into the screen → the flat
const OUT = { at: T.researchers - 0.05, dur: 1.4 }; // back out of it
const v = (t: number, z: number, x: number, y: number): CamKey => [t, z, x, y];
const DESKC = { z: 1.3, x: 780, y: 560 };
const BINDC = { z: 1.5, x: 820, y: 560 }; // Trump's feet stay ≥ 60 px inside
const SCRC = { z: 1.5, x: 2390, y: 442 }; // the screen alone (the dive in / out)
const WIDEC = { z: 1.2, x: 2300, y: 480 }; // the screen + Trump beside it
export const HQ_KEYS: readonly CamKey[] = [
  v(REVEAL.at, DESKC.z, DESKC.x, DESKC.y),
  v(T.three - 0.6, DESKC.z, DESKC.x, DESKC.y),
  v(T.three + 0.3, BINDC.z, BINDC.x, BINDC.y),
  v(T.itEnd + 0.2, BINDC.z, BINDC.x, BINDC.y),
  v(T.when - 0.1, DESKC.z, DESKC.x, DESKC.y),
  v(INTO.at, SCRC.z, SCRC.x, SCRC.y),
  v(OUT.at + OUT.dur, SCRC.z, SCRC.x, SCRC.y),
  v(OUT.at + OUT.dur + 1.0, WIDEC.z, WIDEC.x, WIDEC.y),
  v(T.remember - 0.5, WIDEC.z, WIDEC.x, WIDEC.y),
  v(T.remember + 0.6, BINDC.z, BINDC.x + 120, BINDC.y),
  v(T.embEnd + 0.3, BINDC.z, BINDC.x + 120, BINDC.y),
  v(T.year + 0.4, WIDEC.z, WIDEC.x, WIDEC.y),
  v(PART1_END + 1, WIDEC.z, WIDEC.x, WIDEC.y),
];

/** Trump's spot: by the desk (binder beats) or by the screen (slides); he hops between them. */
const trumpX = (now: number) => {
  const legs: [number, number, number][] = [
    [T.when - 0.1, T.when + 0.9, 1], // desk → screen
    [T.remember - 0.5, T.remember + 0.5, 0], // screen → desk
    [T.embEnd + 0.3, T.year + 0.4, 1], // desk → screen
  ];
  let x: number = SPOT.desk;
  let hop = 0;
  for (const [a, b, to] of legs) {
    const k = smooth(clamp01((now - a) / (b - a)));
    if (now >= a) {
      const from = to ? SPOT.desk : SPOT.screen;
      const dest = to ? SPOT.screen : SPOT.desk;
      x = lerp(from, dest, k);
      if (now < b) hop = Math.abs(Math.sin(k * Math.PI * 3)) * 14;
    }
  }
  return { x, hop };
};

export const HQView: React.FC<{
  readonly now: number;
  readonly screen: React.ReactNode;
}> = ({ now, screen }) => {
  const slide = smooth(ramp(now, T.playbook - 0.4, T.playbook + 0.3));
  const bx = lerp(BINDER.x + 520, BINDER.x, slide);
  const tab = now > T.when - 0.6 ? 1 : now > T.three ? 8 : 0;
  const tabLit = now > T.when - 0.6 ? 0.5 + 0.5 * Math.sin(now * 5) : 1;
  const last = tabAt(8);
  const { x: tx, hop } = trumpX(now);
  const atScreen = tx > (SPOT.desk + SPOT.screen) / 2;
  const ringing = now > T.ring && now < T.ring + 1.4;
  const bill =
    pop(now, T.money) * (1 - smooth(ramp(now, T.money + 0.5, T.money + 0.9)));
  const note = pop(now, T.remember + 0.4);
  const presenting = atScreen ? now > OUT.at + OUT.dur * 0.7 : now > T.playbook;
  return (
    <SafeShot now={now} keys={HQ_KEYS} worldW={HQ_W}>
      <HQ screen={screen}>
        {slide > 0 && (
          <Binder x={bx} y={BINDER.y} s={BINDER.s} tab={tab} lit={tabLit} />
        )}
        {/* sticky note on the binder cover */}
        {note > 0.01 && (
          <g
            transform={`translate(${BINDER.x - 70} ${BINDER.y - 14}) rotate(-7) scale(${0.78 * Math.min(1.05, note)})`}
          >
            <rect
              x={-80}
              y={-56}
              width={160}
              height={112}
              fill="#1E143B"
              {...O}
            />
            <Txt x={0} y={-10} t="SECRET" size={34} />
            <Txt x={0} y={34} t="= DANGER" size={30} color={PAL.coral} />
          </g>
        )}
        {/* the phone that rings / the money that vanishes, above the binder */}
        {pop(now, T.ring) > 0.01 && now < T.money + 1.2 && (
          <g
            transform={`translate(${BINDER.x - 120 + (ringing ? Math.sin(now * 60) * 4 : 0)} 380) scale(${Math.min(1.05, pop(now, T.ring))})`}
            opacity={1 - smooth(ramp(now, T.money + 0.7, T.money + 1.1))}
          >
            <Phone x={0} y={0} s={2.2} glow />
            {ringing && (
              <path
                d="M -56 -40 q -14 40 0 80 M 56 -40 q 14 40 0 80 M -76 -56 q -20 56 0 112 M 76 -56 q 20 56 0 112"
                fill="none"
                stroke={PAL.coral}
                strokeWidth={4}
              />
            )}
          </g>
        )}
        {bill > 0.01 && (
          <g
            transform={`translate(${BINDER.x + 120} 380) scale(${Math.min(1.05, bill)})`}
            opacity={Math.min(1, bill * 1.4)}
          >
            <rect
              x={-80}
              y={-42}
              width={160}
              height={84}
              rx={8}
              fill="#153540"
              {...O}
            />
            <circle cx={0} cy={0} r={26} fill="#0F252D" {...O} />
            <Txt x={0} y={14} t="$" size={40} color="#047955" />
          </g>
        )}
        {now > T.money + 0.5 && now < T.money + 1.3 && (
          <g opacity={1 - smooth(ramp(now, T.money + 0.8, T.money + 1.3))}>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = (i / 6) * Math.PI * 2;
              const r =
                50 + 80 * smooth(ramp(now, T.money + 0.5, T.money + 1.2));
              return (
                <circle
                  key={i}
                  cx={BINDER.x + 120 + Math.cos(a) * r}
                  cy={380 + Math.sin(a) * r}
                  r={8}
                  fill={PAL.mustard}
                  stroke="none"
                />
              );
            })}
          </g>
        )}
        {/* the last tab: 3 RULES + padlock */}
        {pop(now, T.three + 0.2) > 0.01 && (
          <path
            d={`M ${last.x + 14} ${last.y} Q ${last.x + 40} ${last.y - 90} ${last.x + 10} ${BINDER.y - 222}`}
            fill="none"
            stroke={INK}
            strokeWidth={3}
            strokeDasharray="7 7"
            opacity={Math.min(1, pop(now, T.three + 0.2))}
          />
        )}
        <Chip
          x={last.x - 20}
          y={BINDER.y - 250}
          t="3 RULES"
          p={pop(now, T.three + 0.2)}
          size={34}
          color={PAL.paper}
          fill={PAL.blue}
        />
        {pop(now, T.close) > 0.01 && (
          <Padlock
            x={last.x + 110}
            y={BINDER.y - 252}
            s={Math.min(1.05, pop(now, T.close))}
          />
        )}
        <HostLive
          now={now}
          x={tx}
          y={HQ_FEET - hop}
          scale={0.7}
          facing={atScreen ? 1 : -1}
          mood={now > T.notOne && now < T.human ? "thinking" : "happy"}
          pose={presenting ? "free" : "rest"}
          pointer={presenting ? "point" : "up"}
          rightArm={presenting ? 105 : undefined}
          leftArm={presenting ? 18 : undefined}
        />
      </HQ>
    </SafeShot>
  );
};

/** Screen content over time: the flat (live), then the slides. */
export const ScreenContent: React.FC<{ readonly now: number }> = ({ now }) => {
  const on = smooth(ramp(now, T.when - 0.6, T.when));
  return (
    <g>
      <g opacity={on}>
        <FlatCh1 now={now} />
      </g>
      <ScreenSlides now={now} />
    </g>
  );
};

// Slide runs play FULL SCREEN without Trump (user, 2026-11-12: "host can disappear some time and you can show the scene in
// full screen"): dive through the wall screen after the Lea card (archival photo — stays framed with Trump), pull back out
// for the binder note; dive again for the hustle + seven principles, out on "parts of being human".
const DIVES = [
  { in: T.interviewed - 0.9, out: T.remember - 1.75 },
  { in: T.onShow - 0.6, out: T.human - 0.1 },
] as const;
const DD = 1.2;

// Round 3: one slow shooting star at a time — binder, then the HQ screen while Trump presents, the lamp inside the flat;
// none while the slides play full screen (their draw-on is enough).
export const B_STARS = sparkPlan([
  [REVEAL.at + REVEAL.dur, T.when - 0.8, "binder"],
  [T.when, INTO.at, "hqscreen"],
  [INTO.at + INTO.dur, OUT.at, "lamp"],
  [OUT.at + OUT.dur, DIVES[0].in, "hqscreen"],
  [DIVES[0].out + DD, T.remember - 0.5, "hqscreen"],
  [T.remember + 0.6, T.embEnd + 0.3, "binder"],
  [T.year + 0.4, DIVES[1].in, "hqscreen"],
  [DIVES[1].out + DD, PART1_END, "hqscreen"],
]);

const SceneB: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const scr = { x: SCREEN.x, y: SCREEN.y, w: SCREEN.w, h: SCREEN.h };
  const rIn = rectOnScreen(HQ_KEYS, INTO.at, scr, HQ_W);
  const rOut = rectOnScreen(HQ_KEYS, OUT.at + OUT.dur, scr, HQ_W);
  const hq = <HQView now={now} screen={<ScreenContent now={now} />} />;
  const slides = (
    <g>
      <rect
        x={-40}
        y={-40}
        width={2000}
        height={1160}
        fill="#100B21"
        stroke="none"
      />
      <ScreenSlides now={now} />
    </g>
  );
  let body: React.ReactNode;
  const dive = DIVES.find((d) => now >= d.in && now < d.out + DD);
  if (now < REVEAL.at + REVEAL.dur) {
    const b = screenPos(HQ_KEYS, now, BINDER.x, BINDER.y - 70, HQ_W);
    body = (
      <MatchFill
        now={now}
        start={REVEAL.at}
        dur={REVEAL.dur}
        x={b.x}
        y={b.y}
        r0={30}
        color={PAL.coral}
        mode="reveal"
        to={hq}
      />
    );
  } else if (now < INTO.at + INTO.dur) {
    body = (
      <ScreenThrough
        now={now}
        start={INTO.at}
        dur={INTO.dur}
        rect={rIn}
        outer={hq}
        inner={<FlatCh1 now={now} />}
      />
    );
  } else if (now < OUT.at) {
    body = <FlatCh1 now={now} />;
  } else if (now < OUT.at + OUT.dur) {
    body = (
      <ScreenThrough
        now={now}
        start={OUT.at}
        dur={OUT.dur}
        rect={rOut}
        outer={hq}
        inner={<FlatCh1 now={now} />}
        reverse
      />
    );
  } else if (dive) {
    const r = rectOnScreen(HQ_KEYS, dive.in, scr, HQ_W);
    body =
      now < dive.out ? (
        <ScreenThrough
          now={now}
          start={dive.in}
          dur={DD}
          rect={r}
          outer={hq}
          inner={slides}
        />
      ) : (
        <ScreenThrough
          now={now}
          start={dive.out}
          dur={DD}
          rect={rectOnScreen(HQ_KEYS, dive.out + DD, scr, HQ_W)}
          outer={hq}
          inner={slides}
          reverse
        />
      );
  } else {
    body = hq;
  }
  return (
    <AbsoluteFill style={{ background: "#1A1134" }}>
      <SparkPlan now={now} wins={B_STARS}>
        <Svg>
          {body}
          <EraBadge
            text="PAGE ONE · TARGET THE SMART"
            pop={win(now, T.when - 0.8, T.wired + 1.6, 0.4, 0.4)}
          />
        </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

// ================================================================ scene list + sound
export const CH1_SCENES: SceneDef[] = [
  { from: HOOK_END, to: REVEAL.at, C: SceneA },
  { from: REVEAL.at, to: PART1_END, C: SceneB },
];

export const CH1_SFX: SfxCue[] = [
  { at: T.computer, name: "pop-small" },
  { at: DIVE.at, name: "whoosh" },
  { at: T.they + 0.3, name: "pop" },
  { at: T.decisions + 0.1, name: "click" },
  { at: FILL.at, name: "swipe" },
  { at: T.playbook - 0.4, name: "swipe" },
  { at: T.page, name: "click" },
  { at: T.ring, name: "ding" },
  { at: T.money, name: "pop-small" },
  { at: T.money + 0.5, name: "sparkle-twinkle" },
  { at: T.three + 0.2, name: "pop" },
  { at: T.close, name: "click" },
  { at: T.when - 0.8, name: "swipe" },
  { at: T.when - 0.1, name: "whoosh-soft" },
  { at: INTO.at, name: "whoosh" },
  { at: T.wired - 0.3, name: "notification" },
  { at: BUBBLE.a, name: "pop" },
  { at: T.defensive, name: "pop-small" },
  { at: T.ifOnly, name: "ding" },
  { at: CRACK.a, name: "click" },
  { at: OUT.at, name: "whoosh-soft" },
  { at: T.y2009 - 0.4, name: "swipe" },
  { at: T.lea, name: "pop-small" },
  { at: T.oft, name: "pop-small" },
  { at: T.interviewed, name: "pop" },
  { at: T.letters, name: "pop" },
  { at: T.fake, name: "pop" },
  { at: T.greedy, name: "click" },
  { at: T.gullible, name: "click" },
  { at: T.explain, name: "whoosh-soft" },
  { at: T.compared, name: "swipe" },
  { at: T.none, name: "ding" },
  { at: T.one, name: "swipe" },
  { at: T.hid, name: "whoosh-soft" },
  { at: T.remember, name: "whoosh-soft" },
  { at: T.remember + 0.4, name: "marker" },
  { at: T.year, name: "whoosh-soft" },
  { at: T.stajano, name: "pop" },
  { at: T.wilson, name: "pop" },
  { at: T.bbc, name: "pop-small" },
  { at: T.onShow, name: "swipe" },
  { at: T.hidden, name: "camera-shutter" },
  { at: T.asked + 0.4, name: "pop-small" },
  { at: T.seven - 0.2, name: "swipe" },
  ...PRS.map(
    (p, i): SfxCue => ({ at: p.t - 0.15, name: i % 2 ? "pop-small" : "pop" }),
  ),
  { at: T.stupidity, name: "click" },
  { at: T.human, name: "sparkle-twinkle" },
];
