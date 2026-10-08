// S7 — Trick 3: Engineer your environment (370.867–472.200). ONE continuous GLIDE through the rearranged apartment:
// kitchen (cookie, visual cues) -> office (phone tractor beam, willpower battery, LAZIEST OPTION sign, friction see-saw,
// forgetful-toddler bonnet, the night before, document already open) -> GLIDE to the bedroom (book on the pillow) ->
// GLIDE back to hall/office (annoyance barrier, phone into the hall drawer, "Nah, never mind") -> push into the office
// monitor (blocker bricks, babysitter) -> GLIDE to the living room (+20 SEC, TV unplugged, remote hops into the bedroom
// drawer, the path-of-least-resistance slide) -> teaser: the sofa glows, the "?!" card floats in (HANDOFF.s7s8).
// Labels are screen-space (props-c/kit) and clamped >= 60 px inside the frame.
import React from "react";
import { ChapterTag, Sparkle, Stage } from "../ExtremeWealth/lib/draw";
import { Battery, StormCloud } from "../ExtremeWealth/lib/props2";
import { Stopwatch } from "../ExtremeWealth/lib/props5";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { FLOOR_Y, GOLD, GREEN, INK, RED, SceneProps, TITLE_FONT, WHITE, popAt, ramp, useNow } from "../ExtremeWealth/lib/theme";
import { CamKey, ease } from "../WhenYouDie/lib/camera";
import { Hero } from "../TrickBrain/lib/cast";
import { TinyTask } from "../TrickBrain/part2/props";
import { Cookie, EyeIcon, FigureBonnet, GymClothes, HardHat, PhoneOnDesk, Remote, SiteTile, BrickWall, SitterFace, TractorBeam, WaterBottle } from "../TrickBrain/part4/props";
import { Mark, Poster } from "../TrickBrain/part5/props";
import { TrickCard } from "./sets/HQ";
import { APT_W, Apartment, BEDROOM, HALL, KITCHEN, LIVING, OFFICE } from "./sets/Apartment";
import { HANDOFF, SEQS } from "./seqs";
import { SafeShot } from "./view";
import { at } from "./words";
import {
  Anchor,
  Book,
  Buzz,
  Coin,
  Gate,
  HandPhone,
  NightWindow,
  NightstandDrawer,
  Rattle,
  SStamp,
  STag,
  SThought,
  STitle,
  Seesaw,
  Slide,
  Sneakers,
  clamp01,
  life,
  slidePoint,
  toScreen,
  track,
} from "./props-c/kit";
import type { TrackKey } from "./props-c/kit";

const S = SEQS[6];
const H0 = HANDOFF.s6s7;
const H1 = HANDOFF.s7s8;
const HS = 1.7; // Hero scale
// focus y that keeps a standing Hero (feet 950, hair top ~399) >= 60 px inside at zoom z
const fyz = (z: number) => Math.max(540, Math.round(962 - 480 / z));

// ---------- beats (absolute voice seconds) ----------
const T = {
  chap: at("trick number three", S.from),
  engineer: at("engineer your environment", S.from),
  responsive: at("your brain is incredibly", S.from),
  cues: at("visual cues", S.from),
  cookie: at("see a cookie", S.from) + 0.61,
  want: at("you want a cookie", S.from),
  phone: at("if you see your phone", S.from),
  light: at("light up", 382),
  pull: at("supernatural pull", S.from),
  instead: at("so instead of relying", S.from),
  will: at("willpower", 386),
  laziest: at("laziest option", S.from),
  strategy: at("the strategy has two parts", S.from),
  incr: at("increase the friction", S.from),
  decr: at("decrease the friction for good", S.from),
  decr2: at("to decrease friction for the things", S.from),
  future: at("future self", S.from),
  toddler: at("forgetful toddler", S.from),
  night: at("prepare the night before", S.from),
  gym: at("gym clothes", S.from),
  shoes: at("shoes", 409),
  water: at("water bottle", S.from),
  prime: at("prime your workspace", S.from),
  open: at("open the document", S.from),
  walkAway: at("walk away", S.from),
  sit: at("when you sit down", S.from),
  step: at("step one is already done", S.from),
  keep: at("keep it visible", S.from),
  book: at("leave a book", S.from) + 0.33,
  move: at("physically move it", S.from),
  incr2: at("to increase friction for the things", S.from),
  barrier: at("annoyance barrier", S.from),
  put: at("put your phone in another room", S.from),
  famous: at("famous for a reason", S.from),
  hall: at("walk down the hall", S.from),
  social: at("social media", 437),
  effort: at("little bit of effort", S.from),
  nah: at("nah never mind", S.from),
  tech: at("use technology against itself", S.from),
  blocker: at("website blocker", S.from),
  freedom: at("freedom", S.from),
  cold: at("cold turkey", S.from),
  sitter: at("digital babysitter", S.from),
  pay: at("you pay for", S.from),
  rule: at("use the twenty second rule", S.from),
  twenty: at("at least twenty seconds", S.from),
  bad: at("your bad habit", S.from),
  unplug: at("unplug the tv", S.from),
  remote: at("put the remote", S.from) + 0.28,
  drawer: at("in a drawer", S.from),
  another: at("another room", 460),
  redesign: at("redesigning your surroundings", S.from),
  deflt: at("default choice", S.from),
  path: at("path of least resistance", S.from),
  now: at("and now the trick", S.from),
  wrong: at("completely wrong", S.from),
};

// ---------- camera ----------
const KEYS: CamKey[] = [
  [S.from, ...H0.cam],
  [S.from + 0.4, ...H0.cam],
  [374.6, 1.08, 4860, 540],
  [376.0, 1.3, 4850, fyz(1.3)],
  [380.9, 1.32, 4880, fyz(1.32)],
  [381.7, 1.32, 4870, fyz(1.32)],
  [383.8, 1.2, 4100, fyz(1.2)],
  [386.3, 1.24, 4080, fyz(1.24)],
  [388.6, 1.2, 4000, fyz(1.2)],
  [391.3, 1.08, 3330, fyz(1.08)],
  [392.6, 1.0, 3100, 540],
  [398.6, 1.03, 3120, 540],
  [399.9, 1.3, 3260, fyz(1.3)],
  [404.9, 1.34, 3240, fyz(1.34)],
  [406.8, 1.1, 3000, 545],
  [411.4, 1.12, 2990, 545],
  [413.0, 1.4, 3360, fyz(1.4)],
  [419.7, 1.42, 3340, fyz(1.42)],
  [421.3, 1.0, 5300, 540],
  [422.9, 1.5, 7240, 640],
  [426.9, 1.55, 7200, 650],
  [427.4, 1.55, 7200, 650],
  [428.9, 1.0, 5000, 540],
  [430.4, 1.0, 2950, 540],
  [436.0, 1.03, 2970, 540],
  [443.3, 1.05, 3000, 540],
  [444.9, 2.8, 3660, 450],
  [452.2, 2.9, 3660, 450],
  [453.6, 1.15, 3600, fyz(1.15)],
  [455.6, 1.1, 6150, 540],
  [458.6, 1.12, 6200, 540],
  [459.6, 1.1, 6300, 540],
  [461.8, 1.1, 6300, 540],
  [462.8, 1.05, 6150, 540],
  [468.3, 1.07, 6150, 540],
  [471.0, ...H1.cam],
  [S.to, ...H1.cam],
];

// ---------- Hero ----------
const HERO_TRACK: readonly TrackKey[] = [
  [S.from, H0.hero.x],
  [381.7, H0.hero.x],
  [383.4, 4250],
  [T.pull + 0.4, 4250],
  [T.pull + 1.3, 4140, "slide"],
  [388.7, 4140],
  [391.2, OFFICE.heroX],
  [405.3, OFFICE.heroX],
  [405.9, 3260],
  [412.0, 3260],
  [412.9, 3450],
  [416.1, 3450],
  [417.0, 3000],
  [417.15, 3000],
  [417.85, OFFICE.heroX],
  [432.5, OFFICE.heroX],
  [434.3, 2420],
  [435.0, 2420],
  [436.6, OFFICE.heroX],
  [458.6, OFFICE.heroX],
  [465.9, 4300],
  [466.0, 4300],
  [470.3, H1.hero.x],
];
// sitting windows
const SIT: readonly (readonly [number, number])[] = [
  [391.2, 405.3],
  [417.85, 432.5],
  [436.6, 458.6],
];
const sittingAt = (now: number) => SIT.some(([a, b]) => now >= a && now < b);
// typing at the desk
const TYPE: readonly (readonly [number, number])[] = [
  [418.6, 432.4],
  [436.7, 458.5],
];

// Flying-phone path from the desk to Hero's hand to the hall drawer
const PHONE_DESK = { x: 3790, y: 650 };
const DRAWER_IN = { x: HALL.drawersX - 90, y: HALL.drawersTop + 30 };

const SEESAW = { x: 2760, y: 820, s: 0.85 };
const SLIDE = { x: 6250, y: 520 };
const REMOTE0 = { x: 5960, y: 752 };
const NIGHTSTAND_X = BEDROOM.nightstandX - 40; // rearranged
const REMOTE1 = { x: NIGHTSTAND_X + 95, y: FLOOR_Y - 150 };

const docScreen = (now: number, done: number) => (
  <g>
    <rect x={-380} y={-245} width={760} height={440} rx={16} fill="#f4f7ff" stroke="none" />
    <rect x={-380} y={-245} width={760} height={56} fill="#1f63c6" stroke="none" />
    <text x={-350} y={-205} fontFamily={TITLE_FONT} fontSize={34} fill={WHITE} stroke="none">
      report.doc
    </text>
    <rect x={-280} y={-170} width={560} height={350} fill={WHITE} strokeWidth={5} />
    <text x={0} y={-112} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill={INK} stroke="none">
      REPORT
    </text>
    {[-60, -10, 40, 90].map((ly, i) => (
      <path key={ly} d={`M -230 ${ly} L ${i === 3 ? 60 : 230} ${ly}`} stroke="#b8c2d6" strokeWidth={12} />
    ))}
    {Math.floor(now * 2.2) % 2 === 0 && <path d="M 80 74 L 80 106" stroke={INK} strokeWidth={6} />}
    {done > 0.01 && <Mark x={210} y={110} s={0.75 * done} kind="check" />}
  </g>
);

const blockerScreen = (now: number) => {
  const wall = ramp(now, T.blocker + 0.3, T.cold + 0.5);
  const sitter = ramp(now, T.sitter - 0.25, T.sitter + 0.15);
  return (
    <g>
      <rect x={-380} y={-245} width={760} height={440} rx={16} fill="#e9f3ff" stroke="none" />
      <rect x={-380} y={-245} width={760} height={56} fill="#5b6472" stroke="none" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={-340 + i * 30} cy={-217} r={9} fill={[RED, GOLD, GREEN][i]} stroke="none" />
      ))}
      <rect x={-220} y={-232} width={440} height={30} rx={14} fill={WHITE} stroke="none" />
      {[0, 1, 2, 3].map((k) => (
        <SiteTile key={k} x={-270 + k * 180} y={-10} kind={k} s={0.85} />
      ))}
      <defs>
        <clipPath id="s7-blocker">
          <rect x={-380} y={-245} width={760} height={440} rx={16} />
        </clipPath>
      </defs>
      <g clipPath="url(#s7-blocker)">
        <BrickWall x={0} y={-22} w={760} h={434} progress={wall} />
      </g>
      {sitter > 0.01 && (
        <g opacity={sitter}>
          <SitterFace now={now} talk={false} />
        </g>
      )}
    </g>
  );
};

export const S7: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const A: Anchor = { keys: KEYS, now, worldW: APT_W };

  // ---- Hero state ----
  const tr = track(now, HERO_TRACK, 15);
  const sitting = sittingAt(now);
  // the phone pull: lean towards the phone while being dragged (track key "slide")
  const pullK = ease(clamp01((now - T.pull) / 0.9)) * (1 - ease(clamp01((now - T.instead) / 0.5)));
  const hx = tr.x;
  const lean = -9 * pullK;
  const facing: 1 | -1 =
    tr.dir !== 0 ? (tr.dir as 1 | -1) : now < 381.7 ? 1 : now < 399.4 ? -1 : now < 405.3 ? 1 : now < 412 ? -1 : now < 438.3 ? 1 : now < 441.9 ? -1 : 1;
  const expression =
    now >= T.wrong
      ? "shock"
      : now < T.engineer
        ? "neutral"
        : now < T.want
          ? "happy"
          : now < T.phone
            ? "grin"
            : now < T.light + 0.2
              ? "neutral"
              : now < T.instead
                ? "shock"
                : now < T.will + 0.6
                  ? "neutral"
                  : now < 389.0
                    ? "worried"
                    : now < 438.3
                      ? "happy"
                      : now < T.nah + 0.4
                        ? "neutral"
                        : now < 458.6
                          ? "happy"
                          : "neutral";
  // arms
  let rightArm = 30;
  let leftArm = 30;
  if (now > T.engineer && now < T.engineer + 1.5) {
    rightArm = 30 + 135 * Math.sin(Math.PI * clamp01((now - T.engineer) / 1.5));
  }
  if (now > T.want - 0.2 && now < T.phone) {
    rightArm = 30 + 65 * ease(clamp01((now - T.want + 0.2) / 0.4));
  }
  if (pullK > 0.01) {
    leftArm = 30 + 70 * pullK;
    rightArm = 30 + 40 * pullK;
  }
  if (now > 391.2 && now < 392.4) {
    // plops into the chair, arms up: "ahh, lazy"
    rightArm = 30 + 130 * Math.sin(Math.PI * clamp01((now - 391.2) / 1.2));
    leftArm = rightArm;
  }
  const gesture = (t: number) => Math.sin(Math.PI * clamp01((now - t + 0.15) / 0.8));
  if (now > 408 && now < 411.4) {
    leftArm = 30 + 60 * Math.max(gesture(T.gym), gesture(T.shoes), gesture(T.water));
  }
  if (now > T.open - 0.2 && now < T.walkAway) {
    rightArm = 30 + 55 * ease(clamp01((now - T.open + 0.2) / 0.3));
  }
  if (TYPE.some(([a, b]) => now >= a && now < b)) {
    rightArm = 75 + 6 * Math.sin(now * 16);
    leftArm = 70 + 6 * Math.sin(now * 16 + 1.3);
  }
  if (now > T.nah - 0.1 && now < T.nah + 1.2) {
    leftArm = 30 + 110 * Math.sin(Math.PI * clamp01((now - T.nah + 0.1) / 1.3));
  }
  // carrying the phone to the hall
  const phoneInHand = now >= T.put + 0.55 && now < 434.45;
  if (phoneInHand) {
    leftArm = 60;
  }
  const holdRattle = now > T.toddler && now < T.night;
  if (holdRattle) {
    rightArm = 120;
  }
  const bob = sitting ? 42 : tr.phase !== undefined ? -Math.abs(Math.sin(tr.phase)) * 6 : 0;
  const hardHat = life(now, T.engineer, 381.2);
  const bonnet = life(now, T.toddler, T.night - 0.2);

  const hero = (
    <g transform={`rotate(${lean} ${hx} ${FLOOR_Y})`}>
      <Hero
        x={hx}
        y={FLOOR_Y}
        scale={HS}
        facing={facing}
        expression={expression}
        sitting={sitting}
        walkPhase={sitting ? undefined : tr.phase}
        leftArm={leftArm}
        rightArm={rightArm}
        leftItem={phoneInHand ? <HandPhone /> : undefined}
        rightItem={holdRattle ? <Rattle now={now} /> : undefined}
      />
      <HardHat x={hx} y={FLOOR_Y} s={HS} bob={bob} pop={hardHat} />
      {bonnet > 0.01 && (
        <g transform={`translate(${hx} ${FLOOR_Y - 300 * HS}) scale(${bonnet}) translate(${-hx} ${-(FLOOR_Y - 300 * HS)})`}>
          <FigureBonnet x={hx} y={FLOOR_Y} s={HS} bob={bob} />
        </g>
      )}
    </g>
  );

  // ---- props timeline ----
  const cloudK = 1 - ease(clamp01((now - S.from - 0.4) / 1.4));
  const cookieOut = ease(clamp01((now - T.cookie + 0.1) / 0.45)) * (1 - ease(clamp01((now - 381.9) / 0.4)));
  const jarOpen = ease(clamp01((now - T.cookie + 0.35) / 0.3)) * (1 - ease(clamp01((now - 382.2) / 0.3)));
  const eye = life(now, T.responsive + 0.4, T.cookie - 0.2);
  const phoneLit = now >= T.light && now < T.instead + 0.3 ? 1 : 0;
  const beam = ramp(now, T.pull - 0.1, T.pull + 0.25) * (1 - ramp(now, T.instead - 0.1, T.instead + 0.3));
  const battery = life(now, T.will - 0.1, 389.9);
  const batLevel = 1 - 0.96 * ease(clamp01((now - T.will - 0.3) / 0.8));
  const lazySign = life(now, T.laziest, 393.4);
  const seesawS = life(now, T.strategy + 0.12, 398.9);
  const tilt = 9 * ease(clamp01((now - T.incr) / 0.5)) + 9 * ease(clamp01((now - T.decr) / 0.5));
  const night = ramp(now, T.night, T.night + 0.7) * (1 - ramp(now, T.prime, T.prime + 0.6));
  const itemPop = (t: number) => (now < t ? 0 : popAt(now, t));
  const docOn = now >= T.open && now < T.tech + 0.9;
  const stepDone = ease(clamp01((now - T.step) / 0.3));
  const bookDrop = clamp01((now - T.book) / 0.45);
  const bookY = now < T.book ? -1 : 735 - 260 * (1 - bookDrop) * (1 - bookDrop) - (now > T.move && now < T.move + 1 ? 8 * Math.abs(Math.sin((now - T.move) * 12)) : 0);
  const sign = life(now, T.barrier, 443.0);
  const gateS = life(now, T.barrier + 0.2, 443.0);
  const gateDown = ease(clamp01((now - 435.9) / 0.5));
  // phone flight
  const phoneFly1 = clamp01((now - T.put - 0.15) / 0.4); // desk -> hand
  const phoneFly2 = clamp01((now - 434.45) / 0.3); // hand -> drawer
  const hallDrawer = ease(clamp01((now - 433.9) / 0.35)) * (1 - ease(clamp01((now - 434.9) / 0.35)));
  const handPos = { x: hx - 122 * HS, y: FLOOR_Y - 148 * HS };
  const buzz = ramp(now, T.social - 0.1, T.social + 0.2) * (1 - ramp(now, T.nah + 0.4, T.nah + 0.8));
  const pathK = ease(clamp01((now - T.effort + 0.2) / 0.7)) * (1 - ease(clamp01((now - 443.0) / 0.4)));
  const tvOn = now > 444 && now < T.unplug + 0.35 ? 1 - ramp(now, T.unplug + 0.15, T.unplug + 0.35) : 0;
  const unplug = ease(clamp01((now - T.unplug) / 0.35));
  const watch = life(now, T.twenty, 461.6);
  const ndOpen = ease(clamp01((now - T.remote + 0.2) / 0.3)) * (1 - ease(clamp01((now - T.remote - 0.95) / 0.3)));
  const rk = clamp01((now - T.remote) / 0.85);
  const remoteFlying = now >= T.remote && rk < 1;
  const slideS = life(now, T.path - 0.15, 468.5);
  const taskK = clamp01((now - T.path - 0.3) / 1.1);
  const glow = ramp(now, T.now + 0.6, T.now + 1.4);
  const cardIn = ease(clamp01((now - (T.now + 0.6)) / 1.3));
  const cardY = H1.card.y - 520 * (1 - cardIn) + 10 * Math.sin(Math.PI * clamp01((now - T.now - 1.9) / 1.0)) * (now < 471.6 ? 1 : 0);
  const sparkleK = ramp(now, T.redesign, T.redesign + 0.3) * (1 - ramp(now, 464.6, 465.0));

  const officeScreen = docOn ? docScreen(now, stepDone) : now >= T.tech + 0.9 && now < 452.6 ? blockerScreen(now) : now >= 452.6 ? docScreen(now, 1) : undefined;

  const world = (
    <Apartment
      now={now}
      rearrange={1}
      cookieJarOpen={jarOpen}
      officeScreen={officeScreen}
      hallDrawer={hallDrawer}
      hallDrawerChildren={phoneFly2 >= 1 ? <HandPhone /> : undefined}
      tvOn={tvOn}
      unplug={unplug}
      sofaGlow={glow}
      back={
        <g>
          <NightWindow x={OFFICE.window.x - 210} y={140} w={420} h={340} k={night} />
        </g>
      }
    >
      {/* night wash (characters stay bright: drawn after) */}
      {night > 0.01 && <rect x={1640} y={-200} width={2800} height={1500} fill="#22287a" opacity={0.26 * night} stroke="none" />}
      {/* kitchen: cookie floats out of the jar */}
      {cookieOut > 0.01 && (
        <g>
          <circle cx={KITCHEN.cookieJarX} cy={KITCHEN.counterTop - 150 - 150 * cookieOut} r={120 * cookieOut} fill="#fff1a8" opacity={0.6} stroke="none" />
          <Cookie x={KITCHEN.cookieJarX} y={KITCHEN.counterTop - 140 - 150 * cookieOut + 8 * Math.sin(now * 5)} s={0.55 * cookieOut} />
        </g>
      )}
      <EyeIcon x={4840} y={330} s={0.8 * eye} look={now > T.cookie - 0.6 ? 1 : Math.sin(now * 2.5)} />
      {cloudK > 0.01 && (
        <g opacity={cloudK} transform={`translate(${500 * (1 - cloudK)} ${-120 * (1 - cloudK)})`}>
          <StormCloud x={H0.cloud.x} y={H0.cloud.y} s={H0.cloud.s} now={now} label={H0.cloud.label} />
        </g>
      )}
      {/* office: phone on the desk (until it is carried off) */}
      {now < T.put + 0.15 && <PhoneOnDesk id="s7phone" x={PHONE_DESK.x} y={PHONE_DESK.y} s={1} lit={phoneLit} now={now} />}
      <TractorBeam x1={PHONE_DESK.x} y1={PHONE_DESK.y - 70} x2={hx - 20} y2={FLOOR_Y - 270 * HS} w={95} now={now} opacity={beam} />
      <Battery x={3800} y={250} level={batLevel} s={0.75 * battery} label="WILLPOWER" />
      {battery > 0.01 && now > T.will + 1.0 && now < 389.6 && (
        <g opacity={1 - ramp(now, 389.1, 389.6)}>
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={3800 + (i - 1) * 50} cy={190 - ((now * 60 + i * 25) % 70)} r={16 + i * 4} fill="#c9c9d6" strokeWidth={4} />
          ))}
        </g>
      )}
      {lazySign > 0.01 && (
        <g transform={`translate(3640 230) scale(${lazySign}) translate(-3640 -230)`}>
          <path d="M 3500 60 L 3500 170 M 3780 60 L 3780 170" strokeWidth={6} />
          <Poster x={3640} y={230} text="LAZIEST OPTION" color={GREEN} w={420} s={0.9} />
          <path d={`M 3470 270 Q 3300 300 ${OFFICE.heroX + 40} 470`} stroke={GOLD} strokeWidth={14} strokeDasharray="26 18" />
          <path d={`M ${OFFICE.heroX + 10} 430 L ${OFFICE.heroX + 36} 478 L ${OFFICE.heroX + 88} 462`} stroke={GOLD} strokeWidth={14} />
        </g>
      )}
      <Seesaw x={SEESAW.x} y={SEESAW.y} s={SEESAW.s * seesawS} tilt={tilt} bad={ease(clamp01((now - T.incr) / 0.5))} good={ease(clamp01((now - T.decr) / 0.5))} ball={clamp01((now - T.decr - 0.3) / 1.2)} />
      {/* the night before: gym clothes, sneakers, water bottle laid out by the window */}
      {now > T.night && (
        <g>
          <g transform={`translate(2620 ${FLOOR_Y}) scale(${itemPop(T.gym)}) translate(-2620 ${-FLOOR_Y})`}>
            <GymClothes x={2620} y={FLOOR_Y} s={0.9} />
          </g>
          <g transform={`translate(2800 ${FLOOR_Y}) scale(${itemPop(T.shoes)}) translate(-2800 ${-FLOOR_Y})`}>
            <Sneakers x={2800} y={FLOOR_Y} s={1} />
          </g>
          <g transform={`translate(2960 ${FLOOR_Y}) scale(${itemPop(T.water)}) translate(-2960 ${-FLOOR_Y})`}>
            <WaterBottle x={2960} y={FLOOR_Y} s={0.85} />
          </g>
          {[T.gym, T.shoes, T.water].map((t, i) => (
            <Sparkle key={t} x={2620 + i * 170 + 70} y={FLOOR_Y - 150} size={30 * ramp(now, t, t + 0.2) * (1 - ramp(now, t + 0.9, t + 1.3))} now={now} color={GOLD} />
          ))}
        </g>
      )}
      {/* bedroom: a book on the pillow */}
      {bookY > 0 && <Book x={BEDROOM.pillow.x} y={bookY} s={0.8} rot={-4} color="#7b4bd6" />}
      {/* hall: annoyance barrier sign + gate in the doorway */}
      {sign > 0.01 && (
        <g transform={`translate(2400 230) scale(${sign}) translate(-2400 -230)`}>
          <Poster x={2400} y={230} text="ANNOYANCE BARRIER" color={RED} w={540} />
        </g>
      )}
      <Gate x={2385} s={gateS} down={gateDown} len={260} />
      <Buzz x={HALL.drawersX} y={HALL.drawersTop + 20} now={now} k={buzz} />
      {pathK > 0.01 && (
        <g opacity={pathK}>
          <path d={`M ${OFFICE.heroX - 60} ${FLOOR_Y + 30} L ${OFFICE.heroX - 60 - (OFFICE.heroX - 60 - HALL.drawersX) * pathK} ${FLOOR_Y + 30}`} stroke={GOLD} strokeWidth={12} strokeDasharray="10 40" />
          {new Array(6).fill(true).map((_, i) => {
            const fx = OFFICE.heroX - 140 - i * 150;
            return fx > OFFICE.heroX - 60 - (OFFICE.heroX - 60 - HALL.drawersX) * pathK ? <ellipse key={i} cx={fx} cy={FLOOR_Y + 30 + (i % 2) * 22} rx={24} ry={12} fill={INK} opacity={0.5} stroke="none" /> : null;
          })}
        </g>
      )}
      {/* phone flying desk -> hand, hand -> drawer */}
      {now >= T.put + 0.15 && phoneFly1 < 1 && (
        <g transform={`translate(${PHONE_DESK.x + (handPos.x - PHONE_DESK.x) * ease(phoneFly1)} ${PHONE_DESK.y - 60 + (handPos.y - PHONE_DESK.y + 60) * ease(phoneFly1) - 160 * Math.sin(Math.PI * phoneFly1)}) scale(${HS})`}>
          <HandPhone />
        </g>
      )}
      {now >= 434.45 && phoneFly2 < 1 && (
        <g transform={`translate(${handPos.x + (DRAWER_IN.x - handPos.x) * phoneFly2} ${handPos.y + (DRAWER_IN.y - handPos.y) * phoneFly2 - 60 * Math.sin(Math.PI * phoneFly2)}) scale(${HS})`}>
          <HandPhone />
        </g>
      )}
      {/* living room: +20 SEC stopwatch, remote hops into the bedroom drawer */}
      <Stopwatch x={6120} y={430} s={0.42 * watch} t={(now - T.twenty) / 20} />
      {now < T.remote && (
        <g transform={`translate(${REMOTE0.x} ${REMOTE0.y}) rotate(-80)`}>
          <Remote s={0.9} />
        </g>
      )}
      <NightstandDrawer x={NIGHTSTAND_X} open={ndOpen}>
        {rk >= 1 && (
          <g transform="translate(0 -10) rotate(-80)">
            <Remote s={0.7} />
          </g>
        )}
      </NightstandDrawer>
      {remoteFlying && (
        <g transform={`translate(${REMOTE0.x + (REMOTE1.x - REMOTE0.x) * rk} ${REMOTE0.y + (REMOTE1.y - REMOTE0.y) * rk - 330 * Math.sin(Math.PI * rk)}) rotate(${-80 + 400 * rk})`}>
          <Remote s={0.9} />
        </g>
      )}
      {/* path of least resistance: the slide, a 2-MIN task slides down */}
      <Slide x={SLIDE.x} y={SLIDE.y} s={slideS} />
      {slideS > 0.5 && taskK > 0 && taskK < 1 && (() => {
        const p = slidePoint(SLIDE.x, SLIDE.y, taskK);
        return <TinyTask x={p.x} y={p.y - 10} s={0.7} />;
      })()}
      {slideS > 0.5 && taskK >= 1 && <TinyTask x={SLIDE.x - 520} y={FLOOR_Y} s={0.7} />}
      {sparkleK > 0.01 &&
        [5560 + 300, LIVING.sofaX - 160, LIVING.tvX, NIGHTSTAND_X].map((sx, i) => (
          <Sparkle key={sx} x={sx} y={420 + (i % 2) * 120} size={40 * sparkleK} now={now} phase={i} color={GOLD} />
        ))}
      {hero}
      {/* the "?!" card floats in over the glowing sofa */}
      {cardIn > 0.001 && <TrickCard x={H1.card.x} y={cardY} i={3} s={H1.card.s} rot={H1.card.rot} faceUp={0} />}
    </Apartment>
  );

  // ---- screen-space labels ----
  const head = toScreen(A, hx, FLOOR_Y - 270 * HS);
  const mon = toScreen(A, OFFICE.monitor.x, OFFICE.monitor.y);
  const labels = (
    <g>
      <STag x={1300} y={200} text="VISUAL CUES" s={life(now, T.cues, T.cookie - 0.2)} color="#1f63c6" />
      <STag x={head.x - 230} y={head.y - 150} text="WANT!" s={life(now, T.want + 0.1, T.phone + 0.3)} color={RED} size={60} />
      {(() => {
        const p = toScreen(A, 3960, 330);
        return <STag x={p.x} y={p.y} text="SUPERNATURAL PULL" s={life(now, T.pull, T.instead + 0.2)} color="#2f9e44" />;
      })()}
      {(() => {
        const p = toScreen(A, SEESAW.x - 190, SEESAW.y - 290);
        const q = toScreen(A, SEESAW.x + 190, SEESAW.y - 190);
        return (
          <g>
            <STag x={p.x} y={p.y} text="+ FRICTION" s={life(now, T.incr + 0.6, 398.8)} color={RED} />
            <STag x={q.x} y={q.y - 40} text="− FRICTION" s={life(now, T.decr + 0.6, 398.8)} color={GREEN} />
          </g>
        );
      })()}
      <STag x={head.x - 430} y={210} text="FUTURE YOU" s={life(now, T.future, T.night - 0.3)} color="#7b4bd6" />
      <STag x={head.x - 400} y={340} text="FORGETFUL TODDLER" s={life(now, T.toddler + 0.3, T.night - 0.3)} color="#ff4d8d" />
      <STag x={1330} y={150} text="THE NIGHT BEFORE" s={life(now, T.night + 0.3, T.prime)} color="#1d2a6e" bg="#fff6c2" />
      <SStamp now={now} at={T.step} until={T.keep + 0.2} x={mon.x} y={130} text="STEP 1: DONE" size={60} color={GREEN} />
      {(() => {
        const p = toScreen(A, BEDROOM.pillow.x, 560);
        return <STag x={p.x} y={p.y} text="MOVE IT TO SLEEP" s={life(now, T.move, T.incr2 + 0.2)} color="#7b4bd6" />;
      })()}
      <STag x={960} y={150} text="FAMOUS TRICK ★" s={life(now, T.famous, T.hall)} color="#e8590c" />
      {(() => {
        const p = toScreen(A, (OFFICE.heroX + HALL.drawersX) / 2, FLOOR_Y - 80);
        return <STag x={p.x} y={p.y} text="EFFORT" s={life(now, T.effort + 0.4, T.nah)} color="#e8590c" size={48} />;
      })()}
      <SThought x={head.x - 330} y={head.y - 250} tx={head.x - 60} ty={head.y - 90} text="Nah, never mind." s={life(now, T.nah, T.tech - 0.3)} size={54} />
      {/* monitor close-up */}
      <STag x={mon.x - 520} y={mon.y - 60} text="FREEDOM" s={life(now, T.freedom, T.sitter - 0.3)} color="#1f63c6" />
      <STag x={mon.x + 520} y={mon.y + 60} text="COLD TURKEY" s={life(now, T.cold, T.sitter - 0.3)} color="#e8590c" />
      <STag x={mon.x} y={130} text="DIGITAL BABYSITTER" s={life(now, T.sitter + 0.35, T.rule)} color={RED} size={56} />
      {now > T.pay && now < T.rule + 0.2 && (
        <g transform={`translate(${Math.min(1700, mon.x + 560)} ${Math.min(900, mon.y + 260)}) scale(${life(now, T.pay, T.rule - 0.1) * 2.2})`}>
          <Coin x={0} y={0} />
        </g>
      )}
      {/* living room */}
      {(() => {
        const p = toScreen(A, 6120, 290);
        return <STitle x={p.x} y={p.y} text="+20 SEC" s={life(now, T.twenty + 0.3, 461.6)} size={80} color={GOLD} />;
      })()}
      {(() => {
        const p = toScreen(A, LIVING.tvX, 470);
        return <STag x={p.x + 40} y={p.y} text="BAD HABIT" s={life(now, T.bad, T.unplug + 0.2)} color={RED} />;
      })()}
      {(() => {
        const p = toScreen(A, REMOTE1.x - 40, 600);
        return <STag x={p.x} y={p.y} text="ANOTHER ROOM" s={life(now, T.another, 462.4)} color="#7b4bd6" />;
      })()}
      <STag x={760} y={180} text="DEFAULT: WORK ✓" s={life(now, T.deflt - 0.4, T.path - 0.35)} color={GREEN} />
      <STitle x={1250} y={150} text="PATH OF LEAST RESISTANCE" s={life(now, T.path, 468.5)} size={64} color="#ffd43b" />
    </g>
  );

  return (
    <Stage>
      <SafeShot now={now} keys={KEYS} worldW={APT_W}>
        {world}
      </SafeShot>
      {labels}
      <ChapterTag now={now} at={T.chap} label="TRICK #3: ENGINEER YOUR ENVIRONMENT" color="#1f63c6" hold={3.1} />
    </Stage>
  );
};

export const S7_SFX: SfxCue[] = [
  { at: T.chap, name: "whoosh" },
  { at: S.from + 0.6, name: "whoosh-soft" },
  { at: T.engineer, name: "pop" },
  { at: T.responsive + 0.4, name: "pop-small" },
  { at: T.cues, name: "ding" },
  { at: T.cookie - 0.35, name: "clink" },
  { at: T.cookie, name: "pop" },
  { at: T.want + 0.1, name: "pop-small" },
  { at: 381.7, name: "whoosh" },
  { at: 382.2, name: "clink1" },
  { at: T.light, name: "notification" },
  { at: T.pull, name: "tension-riser", len: 1.6 },
  { at: T.pull + 0.5, name: "swipe" },
  { at: T.instead, name: "click" },
  { at: T.will - 0.1, name: "pop" },
  { at: T.will + 0.3, name: "power-down" },
  { at: 389.25, name: "footsteps", len: 1.3 },
  { at: T.laziest, name: "ding" },
  { at: 391.9, name: "whoosh-soft" },
  { at: T.strategy + 0.12, name: "pop" },
  { at: T.incr, name: "slam" },
  { at: T.incr + 0.6, name: "pop-small" },
  { at: T.decr, name: "swipe" },
  { at: T.decr + 0.6, name: "pop-small" },
  { at: T.decr + 1.4, name: "ding" },
  { at: T.decr2 + 0.1, name: "whoosh-soft" },
  { at: T.future, name: "pop" },
  { at: T.toddler, name: "pop" },
  { at: T.toddler + 0.35, name: "clink" },
  { at: T.night, name: "whoosh" },
  { at: T.night + 0.3, name: "heavenly-shimmer" },
  { at: 405.5, name: "footsteps", len: 1.3 },
  { at: T.gym, name: "pop" },
  { at: T.shoes, name: "pop" },
  { at: T.water, name: "pop" },
  { at: T.prime, name: "whoosh-soft" },
  { at: 412.1, name: "footsteps", len: 0.8 },
  { at: T.open, name: "click" },
  { at: T.walkAway, name: "footsteps", len: 1.6 },
  { at: 417.85, name: "thud-synth" },
  { at: T.step, name: "slam" },
  { at: 419.8, name: "whoosh" },
  { at: 422.4, name: "whoosh-soft" },
  { at: T.book + 0.42, name: "thud-synth" },
  { at: T.move, name: "pop-small" },
  { at: 427.4, name: "whoosh" },
  { at: T.barrier, name: "pop" },
  { at: T.barrier + 0.3, name: "clank" },
  { at: T.put + 0.15, name: "swipe" },
  { at: 432.8, name: "footsteps", len: 1.5 },
  { at: 433.9, name: "click" },
  { at: T.famous, name: "ding" },
  { at: 434.5, name: "swipe" },
  { at: 434.95, name: "thud-synth" },
  { at: 435.2, name: "footsteps", len: 1.4 },
  { at: 435.9, name: "clank1" },
  { at: T.social, name: "phone-buzz" },
  { at: T.effort + 0.4, name: "pop-small" },
  { at: T.nah, name: "pop" },
  { at: T.tech, name: "whoosh" },
  { at: 444.9, name: "click" },
  { at: T.blocker + 0.3, name: "typing", len: 1.0 },
  { at: T.freedom, name: "slam" },
  { at: T.cold, name: "slam" },
  { at: T.sitter - 0.25, name: "glitch" },
  { at: T.sitter + 0.35, name: "pop" },
  { at: T.pay, name: "cash-register" },
  { at: 452.4, name: "whoosh" },
  { at: T.twenty, name: "clock-tick", len: 2 },
  { at: T.twenty + 0.3, name: "pop" },
  { at: T.bad, name: "pop-small" },
  { at: T.unplug, name: "power-down" },
  { at: T.remote - 0.2, name: "click" },
  { at: T.remote + 0.05, name: "whoosh-soft" },
  { at: T.remote + 1.0, name: "thud-synth" },
  { at: T.another, name: "pop-small" },
  { at: T.redesign, name: "sparkle-synth" },
  { at: T.deflt - 0.4, name: "ding" },
  { at: T.path - 0.15, name: "pop" },
  { at: T.path + 0.35, name: "whoosh-soft" },
  { at: T.path + 1.4, name: "pop-small" },
  { at: T.now + 0.6, name: "heavenly-shimmer" },
  { at: T.now + 1.3, name: "whoosh-soft" },
  { at: T.wrong, name: "gasp" },
];
