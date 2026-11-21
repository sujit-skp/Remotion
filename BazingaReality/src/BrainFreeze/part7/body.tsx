// Part 7 · Payoff + close (~11:11 → last word + 3 s, the last 2 s fade to black).
// B  blueprint: "So why does a compliment make you freeze?" — the four switches light one by one on map / contract /
//    spotlight / but; "none of that means you're broken" → they flip from red to blue.
// O  office callback: Rachel hands Ethan the GREAT JOB! trophy; he pauses, smiles and takes it; inside, the Brain lowers
//    the shield, puts on sunglasses and gives a thumbs up; one new line on the map.
// F  end card: the Story 05 tile ("WHY SOME PEOPLE GO QUIET"), the channel logo, SUBSCRIBE.
import React from "react";
import { Img, staticFile } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, PAL, Rachel, toonHand } from "../lib/cast";
import { Blueprint, BrainShades, Cam04, ControlRoom, Label, O, Office, SelfMap, Shield, Stage04, SwitchPanel, Trophy } from "../lib/places";
import { EyeView, IconFile, IconScroll, IconSpot, IconTrapGift, Note, Stopwatch } from "../lib/props";
import { WORDS, at } from "../lib/words";
import { PART6_END } from "../part6/body";

export const PART7_START = PART6_END;
export const FILM_END = WORDS[WORDS.length - 1].end + 3;

const A = (p: string) => at(p, PART7_START);
const T = {
  why: A("So why does a compliment"),
  because: A("Because your brain"),
  map: A("guarding its map"),
  contract: A("dodging a contract"),
  spot: A("hiding from a spotlight"),
  but: A("bracing for a but"),
  none: A("None of that means"),
  safe: A("learned to keep you safe"),
  every: A("Every time you pause"),
  land: A("let kind words land"),
  line: A("one tiny new line"),
  teach: A("teach your nervous system"),
  seen: A("being seen isn't an emergency"),
  silent: A("And if you're the one"),
  different: A("different alarm"),
  video: A("This video explains it"),
  subscribe: A("Subscribe for more"),
};
const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const O1 = T.every; // blueprint → office callback
const F1 = T.silent; // → end card
const RED = "#e8372c";

const ICONS = [IconFile, IconScroll, IconSpot, IconTrapGift];
const BlueprintShot: React.FC<{ readonly now: number }> = ({ now }) => {
  const lit = [T.map, T.contract, T.spot, T.but];
  const flip = [0, 1, 2, 3].map((i) => ramp(now, T.none + 0.3 + i * 0.35, T.none + 0.6 + i * 0.35));
  const states = lit.map((t, i) => (flip[i] > 0.5 ? 1 : now > t ? 0 : 0.5));
  return (
    <Cam04
      now={now}
      keys={[
        [PART7_START, 1.0, 960, 540],
        [O1, 1.0, 960, 540],
      ]}
    >
      <Blueprint unroll={1}>
        <Label x={960} y={190} text={now < T.none ? "WHY YOUR BRAIN FREEZES" : "NOT BROKEN · PROTECTING YOU"} size={56} color={now < T.none ? PAL.paper : PAL.mustard} />
        <SwitchPanel x={960} y={300} states={states} />
        {ICONS.map((Ic, i) => (
          <Ic key={i} x={390 + i * 380} y={845} s={popAt(now, lit[i]) * 1.1} />
        ))}
      </Blueprint>
    </Cam04>
  );
};

const Callback: React.FC<{ readonly now: number }> = ({ now }) => {
  const rWalk = ease(ramp(now, O1 - 0.2, O1 + 1.0));
  const rx = lerp(2100, 1580, rWalk);
  const takeK = ease(ramp(now, T.land + 0.6, T.line));
  const rHand = toonHand(rx, 905, 1.45, -1, 60, true);
  const eHand = toonHand(990, 905, 1.45, 1, 60);
  const tx = lerp(rHand.x - 6, eHand.x + 6, takeK);
  const ty = lerp(rHand.y + 6, eHand.y + 6, takeK);
  return (
    <Cam04
      now={now}
      keys={[
        [O1, 1.0, 960, 540],
        [T.line, 1.1, 1150, 540],
        [F1, 1.1, 1150, 540],
      ]}
    >
      <Office slide="Q3 PLAN" ticks={12}>
        <Rachel x={rx} y={905} scale={1.45} facing={-1} expression="happy" walkPhase={rWalk > 0 && rWalk < 1 ? now * 8 : undefined} leftArm={takeK < 1 ? 60 : 20} rightArm={15} />
        <Ethan x={990} y={905} scale={1.45} expression={now > T.land ? "happy" : "neutral"} rightArm={takeK > 0 ? lerp(12, 60, takeK) : 12} />
        <Trophy x={tx} y={ty} s={1} />
        {now > T.every && now < T.land + 0.6 && <Stopwatch x={1000} y={200} s={popAt(now, T.every)} k={ramp(now, T.every, T.land + 0.6)} text="2 s" />}
        {now > T.land + 0.7 && <Note x={1250} y={190} text={`"THANK YOU, THAT MEANS A LOT"`} s={popAt(now, T.land + 0.7)} color={PAL.blue} />}
        {now > T.seen && <Note x={1250} y={290} text="BEING SEEN ≠ EMERGENCY" s={popAt(now, T.seen)} color={PAL.navy} />}
      </Office>
    </Cam04>
  );
};

// The Brain's inset (top left) in the callback: shield down, sunglasses, thumbs up, one new ink line on the map.
const CalmInset: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = popAt(now, T.land) * (1 - ramp(now, F1 - 0.3, F1));
  if (s < 0.01) return null;
  const lower = ease(ramp(now, T.land + 0.3, T.land + 1.0));
  const shades = popAt(now, T.line - 0.3);
  return (
    <g transform={`translate(430 340) scale(${s * 0.32})`}>
      <clipPath id="bf7-inset">
        <rect x={0} y={0} width={1920} height={1080} rx={60} />
      </clipPath>
      <g clipPath="url(#bf7-inset)" transform="translate(-960 -540)">
        <ControlRoom view={<EyeView />} map={<SelfMap x={1240} y={450} value={5} ink={ramp(now, T.line, T.line + 0.8)} />}>
          <Brain x={860} y={905} scale={1.15} mood="happy" leftArm={20} rightArm={now > T.line ? 150 : 25} />
          <g transform={`translate(${860 - 110} ${905 + 10 + lower * 120}) rotate(${lower * 70})`} opacity={1 - lower * 0.6}>
            <Shield s={1.25} text="IT'S A TRAP!" />
          </g>
          {shades > 0.01 && (
            <g transform={`translate(860 ${905 - (1 - shades) * 120}) scale(1.15)`} opacity={Math.min(1, shades * 2)}>
              <BrainShades />
            </g>
          )}
          {now > T.line && <Note x={1080} y={430} text="CALM ✓" s={popAt(now, T.line)} size={60} color={PAL.blue} />}
        </ControlRoom>
      </g>
      <rect x={-960} y={-540} width={1920} height={1080} rx={60} fill="none" stroke={PAL.ink} strokeWidth={8} />
    </g>
  );
};

// ---------------- F: end card ----------------
const EndCard: React.FC<{ readonly now: number }> = ({ now }) => {
  const tile = popAt(now, F1 + 0.3);
  const logo = popAt(now, F1 + 0.7);
  const sub = popAt(now, T.subscribe);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={PAL.skyLight} stroke="none" />
      <circle cx={1480} cy={300} r={420} fill={PAL.sky} opacity={0.5} stroke="none" />
      {/* Story 05 tile */}
      <g transform={`translate(560 470) scale(${tile})`}>
        <rect x={-380} y={-230} width={760} height={460} rx={30} fill={PAL.paper} {...O} strokeWidth={3} />
        <rect x={-350} y={-200} width={700} height={320} rx={18} fill="#d9e6ef" {...O} />
        <Ethan x={-130} y={110} scale={0.75} badge={false} expression="neutral" crossedArms />
        <circle cx={150} cy={-40} r={62} fill={PAL.coral} {...O} />
        <path d="M 128 -74 L 128 -6 L 186 -40 Z" fill={PAL.paper} />
        <text x={0} y={180} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={38} fill={PAL.navy} stroke="none">
          WHY SOME PEOPLE GO QUIET
        </text>
      </g>
      {now > T.different && (
        <g transform={`translate(560 160) scale(${popAt(now, T.different)})`} {...O}>
          <rect x={-250} y={-40} width={500} height={80} rx={20} fill={PAL.paper} />
          <Label x={0} y={14} text="A DIFFERENT ALARM ➜" size={38} color={PAL.coral} />
        </g>
      )}
      {logo > 0.01 && (
        <g transform={`translate(1430 330) scale(${logo})`}>
          <foreignObject x={-120} y={-120} width={240} height={240}>
            <Img src={staticFile("branding/br-logo-transparent.png")} style={{ width: 240, height: 240 }} />
          </foreignObject>
          <text x={0} y={190} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill={PAL.navy} stroke="none">
            BAZINGA REALITY
          </text>
        </g>
      )}
      {sub > 0.01 && (
        <g transform={`translate(1430 720) scale(${sub * (1 + 0.04 * Math.sin(now * 6))})`}>
          <rect x={-200} y={-50} width={400} height={100} rx={50} fill={RED} {...O} strokeWidth={3} />
          <text x={0} y={16} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill={PAL.paper} stroke="none">
            SUBSCRIBE
          </text>
        </g>
      )}
      {now > T.subscribe + 0.6 && <Note x={1430} y={860} text="real science · ridiculous drawings" s={popAt(now, T.subscribe + 0.6)} size={30} font={HAND_FONT} />}
    </g>
  );
};

export const Body7: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const flash = Math.max(0, ...[O1, F1].map((c) => 1 - Math.abs(now - c) / 0.2)) * 0.8;
  const black = ramp(now, FILM_END - 2, FILM_END - 0.05);
  return (
    <Stage04>
      {now < O1 ? (
        <BlueprintShot now={now} />
      ) : now < F1 ? (
        <>
          <Callback now={now} />
          <CalmInset now={now} />
        </>
      ) : (
        <EndCard now={now} />
      )}
      {flash > 0 && <rect width={1920} height={1080} fill={PAL.paper} opacity={flash} stroke="none" />}
      {black > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#000" opacity={black} stroke="none" />}
    </Stage04>
  );
};

export const BODY7_SFX: SfxCue[] = [
  { at: PART7_START + 0.05, name: "whoosh-soft" },
  { at: T.map, name: "click" },
  { at: T.contract, name: "click" },
  { at: T.spot, name: "click" },
  { at: T.but, name: "click" },
  { at: T.none + 0.3, name: "pop-small" },
  { at: T.none + 0.65, name: "pop-small" },
  { at: T.none + 1.0, name: "pop-small" },
  { at: T.none + 1.35, name: "pop-small" },
  { at: T.safe, name: "heavenly-shimmer" },
  { at: O1, name: "whoosh" },
  { at: O1 + 0.1, name: "footsteps", len: 1.0 },
  { at: T.every + 0.2, name: "clock-tick", len: 1.6 },
  { at: T.land, name: "pop" },
  { at: T.land + 0.7, name: "ding" },
  { at: T.line - 0.3, name: "pop" },
  { at: T.line, name: "marker", len: 0.7 },
  { at: T.seen, name: "heavenly-shimmer" },
  { at: F1, name: "whoosh" },
  { at: F1 + 0.3, name: "pop" },
  { at: T.different, name: "pop-small" },
  { at: T.video, name: "ding" },
  { at: T.subscribe, name: "pop" },
];
