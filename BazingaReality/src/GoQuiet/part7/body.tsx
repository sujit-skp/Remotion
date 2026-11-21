// Part 7 (~11:39 → end): fix 3 (side by side), back to 3:34, the outro and the end card.
// A (apartment): plan card, slot 3 lit; eye-contact card: DIRECT GAZE → amygdala up, LOOKING AWAY → calmer; "if anxious".
// B (kitchen table): eye to eye under the lamp like an interrogation; Ethan freezes.
// C: SIDE BY SIDE ✓ → a walk with Biscuit → the couch → a car ride; words drift up, rings calm.
// D (Ethan's bedroom, 3:34): heart 70; the Brain flips WORDS back on; Ethan's message types and sends; Maya smiles (split).
// E (park): not broken, not heartless; Young Ethan glows inside him; the wall turns see-through, a brick drops; he steps out to Maya.
// F (end card): Bazinga Reality logo, SIDE A tile, SUBSCRIBE; last 2 s fade to black (FILM_END = last word + 3 s).
import React from "react";
import { Img, staticFile } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { LivingRoom } from "../../WhyIgnoring/lib/places";
import { Brain, Dog, Ethan, Maya, PAL, YoungEthan } from "../lib/cast";
import { APT_W, Apartment, BED_EDGE, Cam04, CarRide, COUCH, EthanBedroom, PARK_W, ParkPath, ScanBrain, Stage04, TABLE } from "../lib/places";
import { BrickWall, HeartBadge, HeldPhone, IconCard, IconStopwatch, IconSwitch, Mark, O, RED, Tag, ease } from "../lib/props";
import { WORDS, at, endOf } from "../lib/words";
import { PART6_END } from "../part6/body";

export const PART7_START = PART6_END;
export const FILM_END = WORDS[WORDS.length - 1].end + 3;

const T = {
  third: at("And third, when"),
  shape: at("change the shape of the room"),
  eye: at("Eye contact is powerful"),
  direct: at("a direct gaze"),
  away: at("a face that's looking away"),
  anxious: at("already anxious"),
  B: at("So sitting across a kitchen table"),
  interrogation: at("like an interrogation"),
  freeze: at("freeze all over again"),
  C: at("Instead, try what"),
  sideBySide: at("side-by-side talk"),
  walk: at("Go for a walk together"),
  couch: at("Sit next to each other"),
  car: at("Talk during a car ride"),
  staring: at("When you aren't staring"),
  opponent: at("as an opponent"),
  wordsBack: at("the words often come back"),
  D: at("So picture that afternoon"),
  t334: at("Three thirty-four"),
  twentyLater: at("Twenty minutes later"),
  lightsUp: at("The phone lights up"),
  thatHurt: at("That hurt earlier"),
  walkQ: at("let's go for a walk"),
  E: at("Going quiet when you're hurt doesn't mean"),
  broken: at("you're broken"),
  dontCare: at("you don't care"),
  oldPart: at("very old part of your brain"),
  disappearing: at("disappearing was the safest"),
  armor: at("tear that armor off"),
  overnight: at("off overnight"),
  letPeople: at("let the people who love you"),
  inside: at("still inside it"),
  comingOut: at("coming back out"),
  F: at("Part one, on what"),
  screen: at("right there on your screen"),
  subscribe: at("subscribe to Bazinga Reality"),
  last: endOf("subscribe to Bazinga Reality"),
};
const CUTS = [T.B, T.C, T.walk, T.couch, T.car, T.D, T.E, T.F];
const SC = 1.4;

// ---------------- A: plan card + the eye-contact card ----------------
const Eyes: React.FC<{ readonly look: number }> = ({ look }) => (
  <g>
    {[-40, 40].map((ex) => (
      <g key={ex}>
        <ellipse cx={ex} cy={0} rx={30} ry={20} fill={PAL.paper} {...O} />
        <circle cx={ex + look * 16} cy={0} r={11} fill={PAL.ink} />
      </g>
    ))}
  </g>
);
const SceneA: React.FC<{ readonly now: number }> = ({ now }) => {
  const plan = popAt(now, PART7_START + 0.1) * (1 - ramp(now, T.eye - 0.3, T.eye));
  const card = popAt(now, T.eye) * (1 - ramp(now, T.B - 0.5, T.B - 0.1));
  return (
    <Cam04 now={now} keys={[[PART7_START, 1.0, 960, 540]]} worldW={1920}>
      <Apartment>
        <Maya x={600} y={905} scale={SC} facing={1} expression="neutral" />
        <Ethan x={1250} y={905} scale={SC} facing={-1} expression="neutral" />
        {plan > 0.01 && (
          <g transform={`translate(960 200) scale(${plan})`}>
            <rect x={-520} y={-150} width={1040} height={300} rx={30} fill={PAL.cream} {...O} strokeWidth={3} />
            <text x={0} y={-100} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={PAL.navy} stroke="none">
              HOW TO COME BACK ONLINE
            </text>
            {[0, 1, 2].map((i) => (
              <g key={i} opacity={i === 2 ? 1 : 0.45}>
                <IconCard x={-340 + i * 340} y={40} s={i === 2 ? popAt(now, T.third) * 0.15 + 0.92 : 1} title={["1 · TWENTY|MINUTES", "2 · NAME|IT", "3 · SIDE BY|SIDE"][i]} color={[PAL.sky, PAL.mustard, PAL.sage][i]} w={310}>
                  {i === 0 ? <IconStopwatch k={0.3} /> : <text x={0} y={14} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={PAL.ink} stroke="none">{i === 1 ? "Aa" : "↔"}</text>}
                </IconCard>
              </g>
            ))}
          </g>
        )}
        {card > 0.01 && (
          <g transform={`translate(960 190) scale(${card * 0.7})`}>
            <rect x={-480} y={-210} width={960} height={420} rx={30} fill={PAL.paper} {...O} strokeWidth={3} />
            <g transform={`translate(-240 0) scale(${popAt(now, T.direct)})`}>
              <Eyes look={0} />
              <ScanBrain x={0} y={110} s={0.5} amygdala={1} />
              <text x={0} y={-60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={RED} stroke="none">
                DIRECT GAZE
              </text>
            </g>
            <g transform={`translate(240 0) scale(${popAt(now, T.away)})`}>
              <Eyes look={1} />
              <ScanBrain x={0} y={110} s={0.5} amygdala={0.2} />
              <text x={0} y={-60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={PAL.blue} stroke="none">
                LOOKING AWAY
              </text>
            </g>
            <text x={0} y={-160} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={PAL.navy} stroke="none">
              EYE CONTACT
            </text>
            <g opacity={ramp(now, T.anxious, T.anxious + 0.4)}>
              <rect x={-190} y={160} width={380} height={44} rx={14} fill={PAL.mustard} {...O} />
              <text x={0} y={192} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={26} fill={PAL.ink} stroke="none">
                ESPECIALLY IF ANXIOUS
              </text>
            </g>
          </g>
        )}
      </Apartment>
    </Cam04>
  );
};

// ---------------- B: the interrogation table ----------------
const SceneB: React.FC<{ readonly now: number }> = ({ now }) => {
  const mx = TABLE.x - 390;
  const ex = TABLE.x + 390;
  const headY = 905 - (318 - 70) * SC;
  const frozen = now > T.freeze;
  return (
    <Cam04 now={now} worldW={APT_W} keys={[[T.B, 1.0, TABLE.x, 540]]}>
      <Apartment lamp={1}>
        <Maya x={mx} y={905} scale={SC} sitting facing={1} expression="worried" />
        <Ethan x={ex} y={905} scale={SC} sitting facing={-1} expression={frozen ? "sad" : "neutral"} crossedArms={frozen} />
        {/* locked eye to eye */}
        <path d={`M ${mx + 40} ${headY} L ${ex - 40} ${headY}`} stroke={RED} strokeWidth={4} strokeDasharray="14 10" opacity={popAt(now, T.B + 0.6)} />
        <Tag x={TABLE.x} y={180} text="INTERROGATION?" s={popAt(now, T.interrogation)} color={PAL.navy} size={36} />
        {frozen && <circle cx={ex} cy={headY + 80} r={150} fill="none" stroke={PAL.blue} strokeWidth={14} strokeDasharray="22 10" opacity={popAt(now, T.freeze)} />}
        <Tag x={ex} y={360} text="FREEZE" s={popAt(now, T.freeze + 0.2)} color={PAL.blue} size={34} />
      </Apartment>
    </Cam04>
  );
};

// ---------------- C: side by side ----------------
const Drift: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly t0: number }> = ({ x, y, now, t0 }) => (
  <>
    {[0, 1, 2].map((i) => {
      const k = ((now - t0) * 0.5 + i / 3) % 1;
      if (now < t0) return null;
      return (
        <g key={i} transform={`translate(${x + (i - 1) * 50} ${y - k * 140})`} opacity={1 - k}>
          <rect x={-34} y={-18} width={68} height={36} rx={10} fill={PAL.paper} {...O} />
          <text x={0} y={8} textAnchor="middle" fontFamily={HAND_FONT} fontSize={20} fill={PAL.ink} stroke="none">
            words
          </text>
        </g>
      );
    })}
  </>
);
const SceneC0: React.FC<{ readonly now: number }> = ({ now }) => (
  <Cam04 now={now} keys={[[T.C, 1.0, 960, 540]]} worldW={1920}>
    <Apartment>
      <Maya x={760} y={905} scale={SC} facing={1} expression="happy" />
      <Ethan x={1060} y={905} scale={SC} facing={1} expression="neutral" />
      <Tag x={910} y={220} text="SIDE BY SIDE" s={popAt(now, T.sideBySide)} color={PAL.teal} size={56} />
      <Mark x={1150} y={190} ok s={popAt(now, T.sideBySide + 0.4)} />
    </Apartment>
  </Cam04>
);
const SceneCWalk: React.FC<{ readonly now: number }> = ({ now }) => {
  const k = ramp(now, T.walk, T.couch);
  const x = 900 + 600 * k;
  return (
    <Cam04 now={now} worldW={PARK_W} keys={[[T.walk, 1.0, 1100, 540], [T.couch, 1.0, 1600, 540]]}>
      <ParkPath>
        <Maya x={x} y={905} scale={1.35} facing={1} expression="happy" walkPhase={now * 7} />
        <Ethan x={x + 240} y={905} scale={1.35} facing={1} expression="happy" walkPhase={now * 7 + 1} />
        <Dog x={x + 470} y={905} scale={1.2} facing={1} wag={Math.sin(now * 12)} />
      </ParkPath>
    </Cam04>
  );
};
const SceneCCouch: React.FC<{ readonly now: number }> = ({ now }) => (
  <Cam04 now={now} keys={[[T.couch, 1.0, 960, 540]]} worldW={1920}>
    <Apartment>
      <Maya x={COUCH.x - 160} y={905} scale={SC} sitting facing={1} expression="happy" />
      <Ethan x={COUCH.x + 140} y={905} scale={SC} sitting facing={1} expression="neutral" />
    </Apartment>
  </Cam04>
);
const SceneCCar: React.FC<{ readonly now: number }> = ({ now }) => {
  const calm = ramp(now, T.opponent, T.opponent + 1);
  return (
    <Cam04 now={now} keys={[[T.car, 1.0, 960, 540]]}>
      <CarRide>
        <Maya x={650} y={730} scale={1.0} sitting facing={1} expression="happy" />
        <Ethan x={1250} y={730} scale={1.0} sitting facing={1} expression={now > T.wordsBack ? "happy" : "neutral"} />
        <Drift x={660} y={300} now={now} t0={T.staring} />
        <Drift x={1260} y={300} now={now} t0={T.wordsBack - 0.4} />
        <Tag x={960} y={150} text="NOT AN OPPONENT" s={popAt(now, T.opponent) * (1 - calm * 0)} color={PAL.blue} size={36} />
        <Tag x={960} y={240} text="WORDS COME BACK" s={popAt(now, T.wordsBack)} color={PAL.teal} size={36} />
      </CarRide>
    </Cam04>
  );
};

// ---------------- D: back to 3:34 ----------------
const MSG = "That hurt earlier, and my brain froze. Give me 10 minutes, and let's go for a walk?";
const SceneD: React.FC<{ readonly now: number }> = ({ now }) => {
  const split = ease(ramp(now, T.thatHurt + 1.6, T.thatHurt + 2.3));
  const typed = Math.floor(MSG.length * ramp(now, T.thatHurt, T.walkQ + 0.6));
  const lines = MSG.slice(0, typed).match(/.{1,30}(\s|$)/g) ?? [];
  const switchOn = now > T.lightsUp - 0.2;
  const shift = 640 * split;
  return (
    <g>
      <g transform={`translate(${shift} 0)`}>
        <Cam04 now={now} keys={[[T.D, 1.0, 960, 540], [T.lightsUp, 1.1, 900, 560]]}>
          <EthanBedroom time={now > T.t334 - 0.4 ? "3:34" : "3:14"} win={1 - ramp(now, T.lightsUp - 0.6, T.lightsUp)}>
            <Ethan x={BED_EDGE.x} y={BED_EDGE.y} scale={1.35} sitting expression={now > T.thatHurt ? "happy" : "neutral"} hold={<HeldPhone />} />
            <HeartBadge x={1180} y={560} s={popAt(now, T.twentyLater) * (1 - split)} text="70" />
            <Tag x={960} y={360} text="20 MIN LATER" s={popAt(now, T.twentyLater) * (1 - ramp(now, T.lightsUp, T.lightsUp + 0.4))} color={PAL.blue} size={34} />
            {/* the Brain flips WORDS back on */}
            {now > T.lightsUp - 0.6 && (
              <g opacity={1 - ramp(now, T.thatHurt + 0.6, T.thatHurt + 1)}>
                <Brain x={455} y={905} scale={0.7} mood="happy" leftArm={20} rightArm={150} />
                <g transform="translate(560 640) scale(1.4)">
                  <rect x={-44} y={-60} width={88} height={120} rx={12} fill="#8d99ae" {...O} />
                  <IconSwitch on={switchOn} />
                </g>
                <text x={560} y={530} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={PAL.navy} stroke="none">
                  WORDS: ON
                </text>
              </g>
            )}
          </EthanBedroom>
        </Cam04>
      </g>
      {/* Maya receives it (split screen, her old living room) */}
      {split > 0.001 && (
        <g transform={`translate(${-960 + 960 * split} 0)`}>
          <defs>
            <clipPath id="gq-left7">
              <rect x={0} y={0} width={960} height={1080} />
            </clipPath>
          </defs>
          <g clipPath="url(#gq-left7)">
            <g transform="translate(-520 0)">
              <LivingRoom>
                <circle cx={1000} cy={690} r={150} fill="none" stroke={PAL.orange} strokeWidth={14} opacity={1 - ramp(now, T.walkQ - 0.6, T.walkQ + 0.4)} />
                <Maya x={1000} y={905} scale={1.3} sitting facing={1} expression={now > T.walkQ - 0.2 ? "happy" : "neutral"} hold={<HeldPhone />} />
                <g transform={`translate(1000 400) scale(${popAt(now, T.walkQ + 0.1)})`}>
                  <rect x={-130} y={-40} width={260} height={80} rx={22} fill={PAL.paper} {...O} />
                  <text x={0} y={12} textAnchor="middle" fontFamily={HAND_FONT} fontSize={34} fill={PAL.navy} stroke="none">
                    {"Yes ♥ 10 min"}
                  </text>
                </g>
              </LivingRoom>
            </g>
          </g>
          <path d="M 960 0 L 960 1080" stroke={PAL.paper} strokeWidth={14} />
        </g>
      )}
      {/* Ethan's message (screen coords, so the split never pushes it off-frame) */}
      {now > T.thatHurt - 0.3 && (
        <g transform={`translate(${1420 - 130 * split} ${250 - 40 * split}) scale(${popAt(now, T.thatHurt - 0.3) * (1 - split * 0.2)})`}>
          <rect x={-290} y={-110} width={580} height={220} rx={34} fill={PAL.blue} {...O} strokeWidth={3} />
          {lines.map((l, i) => (
            <text key={i} x={-260} y={-54 + i * 42} fontFamily={HAND_FONT} fontSize={34} fill={PAL.paper} stroke="none">
              {l}
            </text>
          ))}
        </g>
      )}
    </g>
  );
};

// ---------------- E: the park, together ----------------
const SceneE: React.FC<{ readonly now: number }> = ({ now }) => {
  const ex = 2300;
  const step = ease(ramp(now, T.letPeople, T.inside + 0.6));
  const wallOp = 1 - 0.6 * ramp(now, T.armor, T.overnight + 0.5) - 0.4 * step;
  const glow = ramp(now, T.oldPart, T.oldPart + 0.8) * (1 - ramp(now, T.armor, T.armor + 0.6));
  const brick = ease(ramp(now, T.overnight, T.overnight + 0.8));
  const reach = now > T.comingOut - 0.4;
  return (
    <Cam04 now={now} worldW={PARK_W} keys={[[T.E, 1.05, 2050, 560]]}>
      <ParkPath>
        <Maya x={1930} y={905} scale={1.35} facing={1} expression="happy" rightArm={reach ? 45 : 14} />
        <Dog x={1680} y={905} scale={1.2} facing={1} wag={Math.sin(now * 10)} />
        <Ethan x={ex - 150 * step} y={905} scale={1.35} facing={-1} expression={now > T.letPeople ? "happy" : "neutral"} leftArm={reach ? 45 : 14} walkPhase={step > 0 && step < 1 ? now * 6 : undefined} />
        {glow > 0 && (
          <g opacity={0.55 * glow}>
            <circle cx={ex} cy={700} r={120} fill={PAL.mustard} opacity={0.4} stroke="none" />
            <YoungEthan x={ex} y={890} scale={0.85} expression="sad" />
          </g>
        )}
        <BrickWall x0={ex - 175} x1={ex + 175} y0={440} y1={905} build={1} opacity={Math.max(0, wallOp)} />
        {brick > 0 && brick < 1 && <rect x={ex + 80} y={460 + brick * 420} width={88} height={42} rx={5} fill="#9aa3ad" {...O} />}
        <Tag x={2050} y={230} text="NOT BROKEN" s={popAt(now, T.broken) * (1 - ramp(now, T.oldPart - 0.3, T.oldPart))} color={PAL.blue} size={38} />
        <Tag x={2050} y={320} text="NOT HEARTLESS" s={popAt(now, T.dontCare) * (1 - ramp(now, T.oldPart - 0.3, T.oldPart))} color={PAL.coral} size={38} />
        <Tag x={2050} y={250} text="OLD ARMOR" s={popAt(now, T.disappearing) * (1 - ramp(now, T.letPeople - 0.3, T.letPeople))} color={PAL.navy} size={40} />
        <Tag x={2050} y={250} text="SAY WHEN YOU'LL BE BACK" s={popAt(now, T.comingOut)} color={PAL.teal} size={38} />
      </ParkPath>
    </Cam04>
  );
};

// ---------------- F: end card ----------------
const SceneF: React.FC<{ readonly now: number }> = ({ now }) => {
  const logo = popAt(now, T.F + 0.2);
  const tile = popAt(now, T.F + 0.6);
  const sub = popAt(now, T.subscribe);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={PAL.skyLight} stroke="none" />
      <circle cx={1480} cy={300} r={420} fill={PAL.sky} opacity={0.5} stroke="none" />
      {/* SIDE A tile (Part 1) */}
      <g transform={`translate(560 470) scale(${tile})`}>
        <rect x={-380} y={-230} width={760} height={460} rx={30} fill={PAL.paper} {...O} strokeWidth={3} />
        <rect x={-350} y={-200} width={700} height={320} rx={18} fill="#f6dcc3" {...O} />
        <Maya x={-120} y={110} scale={0.8} sitting facing={1} expression="worried" hold={<HeldPhone />} />
        <circle cx={150} cy={-40} r={62} fill={PAL.coral} {...O} />
        <path d="M 128 -74 L 128 -6 L 186 -40 Z" fill={PAL.paper} />
        <text x={0} y={180} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={PAL.navy} stroke="none">
          SIDE A · THE ONE WAITING
        </text>
      </g>
      {/* channel logo + subscribe */}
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
      <Tag x={1430} y={860} text="real science · ridiculous drawings" s={popAt(now, T.subscribe + 0.6)} color={PAL.navy} size={30} font={HAND_FONT} />
    </g>
  );
};

export const Body7: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const dip = Math.max(...CUTS.map((c) => ramp(now, c - 0.35, c - 0.1) * (1 - ramp(now, c - 0.1, c + 0.25))));
  const black = ramp(now, FILM_END - 2, FILM_END - 0.05);
  const S =
    now < T.B - 0.1
      ? SceneA
      : now < T.C - 0.1
        ? SceneB
        : now < T.walk - 0.1
          ? SceneC0
          : now < T.couch - 0.1
            ? SceneCWalk
            : now < T.car - 0.1
              ? SceneCCouch
              : now < T.D - 0.1
                ? SceneCCar
                : now < T.E - 0.1
                  ? SceneD
                  : now < T.F - 0.1
                    ? SceneE
                    : SceneF;
  return (
    <Stage04>
      <S now={now} />
      {dip > 0 && <rect x={0} y={0} width={1920} height={1080} fill={PAL.cream} opacity={dip} stroke="none" />}
      {black > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#000" opacity={black} stroke="none" />}
    </Stage04>
  );
};

export const BODY7_SFX: SfxCue[] = [
  { at: PART7_START + 0.1, name: "pop" },
  { at: T.third, name: "ding" },
  { at: T.eye, name: "pop" },
  { at: T.direct, name: "pop-small" },
  { at: T.away, name: "pop-small" },
  { at: T.anxious, name: "click" },
  { at: T.B - 0.3, name: "whoosh" },
  { at: T.B + 0.6, name: "click" },
  { at: T.interrogation, name: "pop" },
  { at: T.freeze, name: "whoosh-soft" },
  { at: T.C - 0.3, name: "whoosh-soft" },
  { at: T.sideBySide, name: "pop" },
  { at: T.sideBySide + 0.4, name: "ding" },
  { at: T.walk - 0.2, name: "swipe" },
  { at: T.walk, name: "footsteps", len: 1.6 },
  { at: T.couch - 0.2, name: "swipe" },
  { at: T.car - 0.2, name: "swipe" },
  { at: T.car, name: "car-zoom", len: 1.4, gain: 0.5 },
  { at: T.opponent, name: "pop" },
  { at: T.wordsBack, name: "heavenly-shimmer" },
  { at: T.D - 0.3, name: "whoosh" },
  { at: T.t334, name: "clock-tick", len: 1 },
  { at: T.twentyLater, name: "pop" },
  { at: T.lightsUp - 0.2, name: "click" },
  { at: T.lightsUp, name: "notification" },
  { at: T.thatHurt, name: "typing", len: 3.5 },
  { at: T.thatHurt + 1.6, name: "swipe" },
  { at: T.walkQ + 0.1, name: "notification1" },
  { at: T.E - 0.3, name: "whoosh-soft" },
  { at: T.broken, name: "pop" },
  { at: T.dontCare, name: "pop" },
  { at: T.oldPart, name: "sparkle-synth", len: 1.2 },
  { at: T.disappearing, name: "pop-small" },
  { at: T.overnight, name: "thud-synth" },
  { at: T.letPeople, name: "footsteps", len: 1.4 },
  { at: T.comingOut, name: "heavenly-shimmer" },
  { at: T.F - 0.3, name: "whoosh" },
  { at: T.F + 0.6, name: "pop" },
  { at: T.subscribe, name: "ding" },
];
