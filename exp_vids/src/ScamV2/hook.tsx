// Story 11 · hook + the first line of the turn (0:00 → "…financial advice for a living."). Script:
// Stories/11 howScammersStealYourMoney/script-beats.md (HOOK, TURN line 1). ONE continuous scene in Ethan's flat, no cuts:
//  1 "You'd never lose fifty thousand dollars to a phone call."  wide on the flat → push to the sofa; Ethan's phone buzzes
//                                                                in his hands; stamp "$50,000?"; Trump mid-room, smiling
//  2 "A money columnist did. In five hours."   the wall TV over the kitchen table switches on (Flow still: the shoe box);
//                                              camera glides over and goes THROUGH the screen; chip "5 HOURS"
//  3 "So how do scammers actually steal your money?"  the photo dims, the question is handwritten on it
//  4 "Her name is Charlotte Cowles, and she writes financial advice for a living."  pull back OUT of the TV, which now shows
//                                              her case card (drawn figure + name, job, date); Trump points at it
// Every beat is anchored to a spoken word (lib/words.ts). Trump (the host) is the only mouth that moves.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../ExtremeWealth/lib/theme";
import { SceneDef } from "../ExtremeWealth/Timeline";
import { Chip, Svg, ThoughtCloud } from "./lib/bits";
import { Cowles, Ethan, INK, PAL } from "./lib/cast";
import { HostLive } from "./lib/host";
import { NEON } from "./lib/neon";
import {
  NeonLine,
  SparkPlan,
  circlePath,
  rectPath,
  sparkPlan,
} from "./lib/neonFx";
import { Phone } from "./lib/places";
import { Flat } from "./lib/sets";
import { ScreenThrough } from "./lib/transitions";
import { HandCaption, SvgImg, Txt } from "./lib/ui";
import { CamKey, SafeShot, rectOnScreen, useSid } from "./lib/view";
import { at, endOf } from "./lib/words";

const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
// well-damped pop: one soft overshoot, no wobble (user: "texts are shaking")
const pop = (now: number, t: number) => popAt(now, t, 26, 180);
const O = {
  stroke: INK,
  strokeWidth: 2.4,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

const SHOEBOX = "scam/flow/s01-shoebox.jpg";
export const FEET = 860; // the Flat set's floor line

export const HOOK_START = 0;
const T = {
  never: at("never lose"),
  fifty: at("fifty thousand"),
  call: at("phone call"),
  callEnd: endOf("phone call"),
  columnist: at("A money columnist"),
  did: endOf("columnist did"),
  five: at("five hours"),
  fiveEnd: endOf("five hours"),
  so: at("So how do scammers"),
  q: endOf("steal your money"),
  her: at("Her name is"),
  cowles: at("Charlotte Cowles"),
  writes: at("she writes"),
  advice: at("financial advice"),
  living: endOf("for a living"),
  rare: at("she's not rare"),
  in2025: at("In 2025"),
  twentyOne: at("twenty-one billion"),
  crime: endOf("online crime"),
  record: at("A record"),
  around: at("Around the world"),
  survey: at("one big survey"),
  fortyTwo: at("four hundred and forty-two"),
  single: endOf("single year"),
  weLike: at("We like to think"),
  careless: at("careless people"),
  research: at("The research says"),
  stranger: endOf("something stranger"),
};
// User, 2026-11-12: "make the sample bigger, at least 30 seconds" → runs on to "…The research says something stranger."
export const HOOK_END = T.stranger + 0.5;

// ---------------------------------------------------------------- the wall TV (world coords of the 1920 × 1080 Flat)
export const TV = { x: 1300, y: 200, w: 480, h: 270, rx: 6 } as const;
// User, 2026-11-12 (hook sample v1): "transitions little fast" → glide 1.75 s, dive 1.6 s, pull-out 1.4 s.
const INTO_TV = { at: T.did - 0.15, dur: 1.6 };
const OUT_OF_TV = { at: T.q + 0.05, dur: 1.4 };

// Camera: open wide on the whole flat, push to the sofa, glide to the TV; after the pull-out, settle on the TV + Trump.
export const CAM_KEYS: readonly CamKey[] = [
  [0, 1, 960, 540],
  [T.never, 1, 960, 540],
  [T.call, 1.4, 690, 560],
  [T.callEnd, 1.4, 690, 560],
  // the TV sits near the right wall: at zoom 1.9 the clamp (fx ≤ 1415) puts it near frame centre, so the dive goes straight in
  [INTO_TV.at, 1.9, 1415, 335],
  [OUT_OF_TV.at + OUT_OF_TV.dur, 1.9, 1415, 335],
  // presenter shot: the TV + Trump beside it (archival media never full screen — user, 2026-11-12)
  [OUT_OF_TV.at + OUT_OF_TV.dur + 1.8, 1.4, 1234, 528],
  [T.weLike - 0.3, 1.4, 1234, 528],
  // back to Ethan on the sofa for "we like to think only careless people fall for this"
  [T.weLike + 1.2, 1.5, 640, 520],
  [HOOK_END, 1.5, 640, 520],
];

/** The Flow still as an SVG layer (cover-fit into the box); the same mapping on the TV and full frame, so nothing jumps. */
const StillImg: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly z?: number;
}> = ({ x, y, w, h, z = 1 }) => (
  <g
    transform={`translate(${x + w / 2} ${y + h / 2}) scale(${z}) translate(${-(x + w / 2)} ${-(y + h / 2)})`}
  >
    <SvgImg src={SHOEBOX} x={x} y={y} w={w} h={h} fit="slice" />
  </g>
);

/** The case card shown on the TV after the pull-out (drawn in TV-local coords 480 × 270). */
const CaseCard: React.FC<{ readonly p: number }> = ({ p }) => (
  <g opacity={p}>
    <rect x={0} y={0} width={TV.w} height={TV.h} fill="#130D26" stroke="none" />
    <rect
      x={14}
      y={14}
      width={150}
      height={242}
      rx={10}
      fill="#ffd9c7"
      {...O}
    />
    <NeonLine
      d={rectPath(14, 14, 150, 242, 10)}
      color={NEON.pink}
      w={2.4}
      draw={p}
    />
    <Cowles
      x={89}
      y={250}
      scale={0.52}
      expression="neutral"
      leftArm={10}
      rightArm={14}
    />
    <Txt
      x={184}
      y={66}
      t="CASE FILE"
      size={22}
      color={PAL.coral}
      anchor="start"
    />
    <Txt x={184} y={112} t="CHARLOTTE" size={34} anchor="start" />
    <Txt x={184} y={150} t="COWLES" size={34} anchor="start" />
    <Txt
      x={184}
      y={196}
      t="money columnist"
      size={22}
      color={PAL.navy}
      anchor="start"
    />
    <Txt
      x={184}
      y={226}
      t="The Cut · Oct 2023"
      size={22}
      color={PAL.navy}
      anchor="start"
    />
  </g>
);

/** FBI slide (TV-local 480 × 270): the real FBI HQ photo framed on the left, a bar growing to $20.9 B, RECORD stamp. */
const FbiSlide: React.FC<{ readonly now: number; readonly p: number }> = ({
  now,
  p,
}) => {
  const k = smooth(clamp01((now - T.twentyOne) / 1.3));
  const rec = pop(now, T.record);
  return (
    <g opacity={p}>
      <rect
        x={0}
        y={0}
        width={TV.w}
        height={TV.h}
        fill="#0B1421"
        stroke="none"
      />
      <rect
        x={12}
        y={14}
        width={224}
        height={128}
        rx={6}
        fill="#262E4E"
        {...O}
      />
      <SvgImg
        src="scam/archival/fbi-hq-2024.jpg"
        x={16}
        y={18}
        w={216}
        h={120}
        fit="slice"
      />
      <Txt
        x={124}
        y={156}
        t="FBI HQ · ajay_suresh · CC BY 2.0"
        size={11}
        color="#AAB4CC"
      />
      <Txt
        x={14}
        y={198}
        t="FBI INTERNET"
        size={26}
        color={PAL.navy}
        anchor="start"
      />
      <Txt
        x={14}
        y={230}
        t="CRIME REPORT 2025"
        size={26}
        color={PAL.navy}
        anchor="start"
      />
      {/* bar */}
      <path d="M 262 244 L 466 244" stroke={INK} strokeWidth={2.4} />
      <rect
        x={316}
        y={244 - 140 * k}
        width={96}
        height={Math.max(0.01, 140 * k)}
        fill="#3A0F2A"
        stroke="none"
      />
      {k > 0.02 && (
        <NeonLine
          d={rectPath(316, 244 - 140 * k, 96, 140 * k)}
          color={NEON.pink}
          w={3}
        />
      )}
      <Txt
        x={364}
        y={244 - 140 * k - 12}
        t={`$${(20.9 * k).toFixed(1)} B`}
        size={32}
        color={INK}
      />
      <Txt x={364} y={264} t="reported losses" size={16} color="#AAB4CC" />
      {rec > 0.01 && (
        <g
          transform={`translate(404 36) rotate(-6) scale(${Math.min(1.08, rec)})`}
        >
          <rect
            x={-62}
            y={-20}
            width={124}
            height={40}
            rx={8}
            fill={PAL.navy}
            {...O}
          />
          <Txt x={0} y={9} t="RECORD" size={24} color={PAL.paper} />
        </g>
      )}
    </g>
  );
};

/** World slide: a simple globe + $442 B (an estimate, GASA 2025). */
const WorldSlide: React.FC<{ readonly now: number; readonly p: number }> = ({
  now,
  p,
}) => {
  const k = smooth(clamp01((now - T.fortyTwo) / 1.3));
  const spin = (now - T.around) * 12;
  return (
    <g opacity={p}>
      <rect
        x={0}
        y={0}
        width={TV.w}
        height={TV.h}
        fill="#0C1823"
        stroke="none"
      />
      <g transform="translate(118 135)">
        <circle cx={0} cy={0} r={104} fill="#0A2030" stroke="none" />
        <clipPath id="scamGlobe">
          <circle cx={0} cy={0} r={103} />
        </clipPath>
        <g clipPath="url(#scamGlobe)">
          {[-60, 0, 60, 120].map((a) => (
            <path
              key={a}
              d="M -40 -70 Q 10 -95 40 -60 Q 55 -20 20 0 Q -15 10 -30 40 Q -50 20 -55 -20 Z"
              transform={`translate(${((a + spin) % 240) - 120} 0)`}
              fill={PAL.sage}
              stroke={INK}
              strokeWidth={2}
            />
          ))}
          {[-60, -20, 20, 60].map((y) => (
            <path
              key={y}
              d={`M -104 ${y} L 104 ${y}`}
              stroke={NEON.cyan}
              strokeWidth={1.2}
              opacity={0.35}
            />
          ))}
        </g>
        {/* v2: the earth's outer layer as a neon ring, plus a thin orbit that draws round it */}
        <NeonLine
          d={circlePath(0, 0, 104)}
          color={NEON.cyan}
          w={3.4}
          draw={smooth(clamp01((now - T.around) / 0.9))}
          star="globe"
        />
        <g transform="rotate(-18)">
          <NeonLine
            d="M -128 0 A 128 30 0 1 1 128 0 A 128 30 0 1 1 -128 0 Z"
            color={NEON.purple}
            w={1.8}
            draw={smooth(clamp01((now - T.around - 0.5) / 1.2))}
            glow={0.6}
          />
        </g>
      </g>
      <Txt
        x={250}
        y={98}
        t={`$${Math.round(442 * k)}`}
        size={64}
        color={PAL.coral}
        anchor="start"
      />
      <Txt x={250} y={140} t="BILLION" size={34} color={INK} anchor="start" />
      <Txt
        x={250}
        y={176}
        t="lost to scams in a year"
        size={18}
        color={PAL.navy}
        anchor="start"
      />
      <Txt
        x={250}
        y={226}
        t="estimate · Global Anti-Scam"
        size={15}
        color="#AAB4CC"
        anchor="start"
      />
      <Txt
        x={250}
        y={246}
        t="Alliance 2025"
        size={15}
        color="#AAB4CC"
        anchor="start"
      />
    </g>
  );
};

const WallTV: React.FC<{ readonly now: number }> = ({ now }) => {
  const on = smooth(ramp(now, T.columnist, T.columnist + 0.35));
  const card = smooth(
    ramp(
      now,
      OUT_OF_TV.at + OUT_OF_TV.dur * 0.35,
      OUT_OF_TV.at + OUT_OF_TV.dur * 0.8,
    ),
  );
  const fbi = smooth(ramp(now, T.in2025 - 0.4, T.in2025));
  const world = smooth(ramp(now, T.around - 0.3, T.around + 0.1));
  const sid = useSid();
  // the photo keeps the full-frame Ken Burns zoom, so the screen matches the full-frame still at both ends of the move
  return (
    <g>
      <rect
        x={TV.x - 14}
        y={TV.y - 14}
        width={TV.w + 28}
        height={TV.h + 28}
        rx={14}
        fill="#1A2140"
        {...O}
      />
      <rect
        x={TV.x + TV.w / 2 - 50}
        y={TV.y + TV.h + 14}
        width={100}
        height={12}
        rx={4}
        fill="#262E4E"
        {...O}
      />
      <clipPath id={`tv${sid}`}>
        <rect x={TV.x} y={TV.y} width={TV.w} height={TV.h} />
      </clipPath>
      <g clipPath={`url(#tv${sid})`}>
        <rect
          x={TV.x}
          y={TV.y}
          width={TV.w}
          height={TV.h}
          fill="#15367E"
          stroke="none"
        />
        <g opacity={on}>
          <StillImg x={TV.x} y={TV.y} w={TV.w} h={TV.h} z={photoZoom(now)} />
        </g>
        <g transform={`translate(${TV.x} ${TV.y})`}>
          <CaseCard p={card} />
          {fbi > 0 && <FbiSlide now={now} p={fbi} />}
          {world > 0 && <WorldSlide now={now} p={world} />}
        </g>
      </g>
      {/* v2: neon bezel — draws on when the TV switches on */}
      <NeonLine
        d={rectPath(TV.x - 14, TV.y - 14, TV.w + 28, TV.h + 28, 14)}
        color={NEON.cyan}
        w={3.4}
        draw={smooth(ramp(now, T.columnist - 0.2, T.columnist + 0.7))}
        star="tv"
      />
    </g>
  );
};

// Slow push on the photo from the moment it fills the frame until the pull-out ends.
const photoZoom = (now: number) =>
  1 +
  0.1 *
    smooth(
      clamp01((now - INTO_TV.at) / (OUT_OF_TV.at + OUT_OF_TV.dur - INTO_TV.at)),
    );

export const FlatView: React.FC<{ readonly now: number }> = ({ now }) => {
  const frame = useCurrentFrame();
  const buzzing = now > T.never - 0.2 && now < T.callEnd + 0.3;
  const buzz = buzzing ? Math.sin(frame * 2.6) * 3 : 0;
  const stamp = pop(now, T.fifty);
  const stampOut = 1 - smooth(ramp(now, T.columnist, T.columnist + 0.35));
  const worried = now > T.fifty;
  const atSofa = now > T.weLike + 0.4;
  const pointAtTv = now > OUT_OF_TV.at + OUT_OF_TV.dur * 0.6 && !atSofa;
  const pointAtEthan = now > T.careless;
  // the thought cloud leaves just after the hook (Part 1 continues this shot)
  const cloud =
    pop(now, T.careless - 0.2) *
    (1 - smooth(ramp(now, HOOK_END, HOOK_END + 0.5)));
  const cross = smooth(ramp(now, T.research + 0.3, T.research + 0.9));
  const ethanFace = atSofa
    ? now > T.research + 0.3
      ? "worried"
      : "smug"
    : worried
      ? now > T.cowles
        ? "worried"
        : "neutral"
      : "happy";
  return (
    <SafeShot now={now} keys={CAM_KEYS} worldW={1920}>
      <Flat dusk>
        <WallTV now={now} />
        {/* Ethan on the sofa (seat top 750 → hips at 98 × 1.12), phone buzzing in both hands */}
        <Ethan
          x={300}
          y={FEET}
          scale={1.12}
          sitting
          expression={ethanFace}
          hold={
            <g transform={`translate(${buzz} 0)`}>
              <Phone x={0} y={0} s={1.15} glow />
              {buzzing && (
                <path
                  d="M -30 -20 q -8 20 0 40 M 30 -20 q 8 20 0 40"
                  fill="none"
                  stroke={PAL.coral}
                  strokeWidth={3}
                />
              )}
            </g>
          }
        />
        <HostLive
          now={now}
          x={830}
          y={FEET}
          scale={0.66}
          mood={
            pointAtEthan
              ? now > T.research
                ? "thinking"
                : "happy"
              : worried && !pointAtTv
                ? "surprised"
                : "happy"
          }
          facing={pointAtEthan ? -1 : 1}
          pose={pointAtTv || pointAtEthan ? "free" : "rest"}
          pointer={pointAtTv || pointAtEthan ? "point" : "up"}
          rightArm={pointAtTv || pointAtEthan ? 112 : undefined}
          leftArm={pointAtTv || pointAtEthan ? 16 : undefined}
        />
      </Flat>
      {/* Ethan's comforting story: "only careless people fall for this" — crossed out on "something stranger" */}
      <ThoughtCloud x={500} y={330} from={{ x: 330, y: 480 }} p={cloud}>
        <rect
          x={405}
          y={288}
          width={190}
          height={84}
          rx={8}
          fill="#130D26"
          {...O}
        />
        <Txt x={500} y={324} t="CARELESS" size={28} color={PAL.coral} />
        <Txt x={500} y={358} t="PEOPLE ONLY" size={26} color={INK} />
        {cross > 0 && (
          <g
            stroke={PAL.blue}
            strokeWidth={6}
            strokeLinecap="round"
            fill="none"
            opacity={0.85}
          >
            <path
              d={`M 400 280 L ${400 + 200 * Math.min(1, cross * 2)} ${280 + 100 * Math.min(1, cross * 2)}`}
            />
            {cross > 0.5 && (
              <path
                d={`M 600 280 L ${600 - 200 * (cross - 0.5) * 2} ${280 + 100 * (cross - 0.5) * 2}`}
              />
            )}
          </g>
        )}
      </ThoughtCloud>
      {/* stamp above Ethan's head, on the empty wall (world coords) */}
      <g transform={`translate(560 300) rotate(-6)`} opacity={stampOut}>
        <Chip
          x={0}
          y={0}
          t="$50,000?"
          p={stamp}
          size={64}
          color={PAL.paper}
          fill={PAL.coral}
        />
      </g>
    </SafeShot>
  );
};

/** Full-frame photo (the inner side of the screen move): dim + chip + AI label. */
const PhotoFull: React.FC<{ readonly now: number }> = ({ now }) => {
  const dim = ramp(now, T.so, T.so + 0.6, 0, 0.5);
  return (
    <g>
      <rect
        x={-40}
        y={-40}
        width={2000}
        height={1160}
        fill="#15367E"
        stroke="none"
      />
      <StillImg x={0} y={0} w={1920} h={1080} z={photoZoom(now)} />
      <rect
        x={-40}
        y={-40}
        width={2000}
        height={1160}
        fill="#15367E"
        opacity={dim}
        stroke="none"
      />
      <Chip
        x={1560}
        y={150}
        t="5 HOURS"
        p={pop(now, T.five) * (1 - smooth(ramp(now, T.so, T.so + 0.3)))}
        size={60}
        color={PAL.paper}
        fill={PAL.coral}
      />
      <rect
        x={1500}
        y={1006}
        width={360}
        height={42}
        rx={10}
        fill={INK}
        opacity={0.55}
        stroke="none"
      />
      <Txt
        x={1840}
        y={1036}
        t="Illustration · AI image"
        size={24}
        color={PAL.paper}
        anchor="end"
      />
    </g>
  );
};

// Round 3: one slow shooting star at a time — lamp in the opening shot, TV bezel around the slides, globe ring, lamp again.
export const HOOK_STARS = sparkPlan([
  [0, T.columnist - 0.3, "lamp"],
  [T.columnist + 0.8, INTO_TV.at, "tv"],
  [OUT_OF_TV.at + OUT_OF_TV.dur, T.around - 0.3, "tv"],
  [T.around + 0.9, T.weLike - 0.3, "globe"],
  [T.weLike + 1.2, HOOK_END, "lamp"],
]);

const HookScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const tvIn = rectOnScreen(CAM_KEYS, INTO_TV.at, TV, 1920);
  const tvOut = rectOnScreen(CAM_KEYS, OUT_OF_TV.at + OUT_OF_TV.dur, TV, 1920);
  const qa = T.so + 0.05;
  const qd = T.q - T.so;
  const cap = (k: number) => qa + qd * k;
  const capHide = OUT_OF_TV.at + 0.15;
  const inPhoto = now >= INTO_TV.at + INTO_TV.dur && now < OUT_OF_TV.at;
  return (
    <AbsoluteFill style={{ background: "#101A2F" }}>
      <SparkPlan now={now} wins={HOOK_STARS}>
        <Svg>
          {now < OUT_OF_TV.at ? (
            inPhoto ? (
              <PhotoFull now={now} />
            ) : (
              <ScreenThrough
                now={now}
                start={INTO_TV.at}
                dur={INTO_TV.dur}
                rect={tvIn}
                outer={<FlatView now={now} />}
                inner={<PhotoFull now={now} />}
              />
            )
          ) : (
            <ScreenThrough
              now={now}
              start={OUT_OF_TV.at}
              dur={OUT_OF_TV.dur}
              rect={tvOut}
              outer={<FlatView now={now} />}
              inner={<PhotoFull now={now} />}
              reverse
            />
          )}
          <HandCaption
            now={now}
            text="How do scammers"
            start={cap(0.1)}
            end={cap(0.45)}
            hide={capHide}
            x={90}
            y={250}
            size={74}
            anchor="start"
          />
          <HandCaption
            now={now}
            text="steal your money?"
            start={cap(0.45)}
            end={cap(1)}
            hide={capHide}
            x={90}
            y={350}
            size={74}
            anchor="start"
          />
        </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

export const HOOK_SCENES: SceneDef[] = [
  { from: HOOK_START, to: HOOK_END, C: HookScene },
];

// Light cues on on-screen events (names = family originals; rotate11 spreads them over their variants).
export const HOOK_SFX: SfxCue[] = [
  { at: Math.max(0, T.never - 0.2), name: "phone-buzz" },
  { at: T.fifty, name: "pop" },
  { at: T.columnist, name: "click" },
  { at: T.columnist + 0.2, name: "whoosh-soft" },
  { at: INTO_TV.at, name: "whoosh" },
  { at: T.five, name: "pop-small" },
  { at: T.so + 0.1, name: "marker" },
  { at: OUT_OF_TV.at, name: "whoosh-soft" },
  { at: OUT_OF_TV.at + OUT_OF_TV.dur * 0.5, name: "ding" },
  { at: T.advice, name: "pop-small" },
  { at: T.in2025 - 0.4, name: "swipe" },
  { at: T.twentyOne, name: "pop-small" },
  { at: T.record, name: "pop" },
  { at: T.around - 0.3, name: "swipe" },
  { at: T.fortyTwo, name: "ding" },
  { at: T.weLike - 0.3, name: "whoosh-soft" },
  { at: T.careless - 0.2, name: "pop" },
  { at: T.research + 0.3, name: "marker" },
];
