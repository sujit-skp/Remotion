// Story 09 · Ch 3 "Your edges": "In May 1916…" → "At the end of May, he collapsed." (≈ 752.6 → 980.33 s = the end of
// Part 6; Part 7 continues in Byrd's hut). Script: script-beats.md Ch 3.
//  P  RIDGE, SOUTH GEORGIA 1916: three roped men walk the moonlit ridge (the Endurance crushed · the route to the whaling
//     station), Shackleton's real photo (Frank Hurley, PD), ≈ 36 HOURS → they stop; a fourth, dotted figure walks with
//     them: "we were four, not three" (Shackleton, South) → THE THIRD MAN FACTOR (Geiger, 2009); climber · sail · sled
//  Q  1895 · Joshua Slocum alone at sea: sick in his cabin, a see-through man at the wheel — "the pilot of the Pinta"
//  R  2006 · GENEVA: the patient (22, no mental illness) on a stool, the doctors' brain map; the probe reaches the left
//     temporoparietal junction → a grey copy of her sits behind her, copies her posture, hugs her → it was her own body
//  S  BODY MAP (HeadDive): SIGHT + TOUCH + BALANCE stitch into one "you"; a dotted copy slides behind you, beside you
//  T  2014 · LAUSANNE: Olaf Blanke's robot — a blindfolded volunteer, a front arm, a back arm; add a DELAY → a visitor
//     appears behind him ("2? 3? 4?") → POSSIBLE LINK · NOT PROVEN
//  U  1934 · ROSS ICE SHELF: Byrd's real photo (Underwood & Underwood, PD), alone from late March, peace · quiet ·
//     solitude (paraphrase), ≈ −60 °F, stove · bunk · lamp, the fumes, MAY 31 he collapses
// Facts: review.md (South; Geiger 2009; Slocum 1900; Arzy et al. 2006; Blanke et al. 2014; Byrd, Alone 1938).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { CH2B_END } from "../part4/ch2b";
import { Chip, NameTagPop, Svg, ThoughtCloud } from "../lib/bits";
import { Brain, DrWoman, Ethan, NameTag, PAL, Parka, Toon } from "../lib/cast";
import { HostLive } from "../lib/host";
import { FEET, HEAD, HEAD_W, HUT, HUT_W, HeadRoom, Hut, O, RIDGE_W, Ridge } from "../lib/places";
import { HeadDive } from "../lib/transitions";
import { EraBadge, HandCaption, LabCard, PersonIntro, Txt } from "../lib/ui";
import { CamKey, SafeShot } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const A0 = CH2B_END;
const T = {
  may: at("In May 1916", A0),
  ship: at("Their ship, the Endurance", A0),
  hope: at("Their only hope of rescue", A0),
  shackleton: at("Ernest Shackleton", A0),
  hours36: at("about thirty-six hours", A0),
  later: at("Later, Shackleton wrote", A0),
  racking: at("long and racking march", A0),
  four: at("they were four, not three", A0),
  fourEnd: endOf("they were four, not three", A0),
  worsley: at("And Worsley and Crean said", A0),
  reported: at("People alone in extreme places", A0),
  factor: at("The third man factor", A0),
  mountaineers: at("Mountaineers", A0),
  sailors: at("sailors", A0),
  polar: at("polar explorers", A0),
  aloneEx: at("Alone, exhausted, cold", A0),
  slocum: at("Joshua Slocum", A0),
  azores: at("Off the Azores", A0),
  sawMan: at("saw a man at the wheel", A0),
  pinta: at("the pilot of the Pinta", A0),
  pintaEnd: endOf("one of Columbus's ships", A0),
  book: at("Slocum wrote it all down", A0),
  explain: at("For a long time, nobody could explain", A0),
  y2006: at("Then, in 2006", A0),
  woman: at("A twenty-two-year-old woman", A0),
  doctors: at("Doctors were gently stimulating", A0),
  oneSpot: at("When they stimulated one spot", A0),
  behind: at("someone was standing behind her", A0),
  young: at("A young person, she said", A0),
  copied: at("The figure copied her posture", A0),
  hugged: at("hugged her knees", A0),
  didntLike: at("She didn't like it", A0),
  wasHer: at("The shadow person was her", A0),
  wrongPlace: at("felt in the wrong place", A0),
  spotDo: at("Here's what that spot seems to do", A0),
  stitch: at("It helps stitch together", A0),
  disturb: at("Disturb it", A0),
  behindYou: at("Behind you", A0),
  besideYou: at("Beside you", A0),
  y2014: at("In 2014, Olaf Blanke's team", A0),
  blindfolded: at("Blindfolded volunteers moved", A0),
  delay: at("added a small delay", A0),
  suddenly: at("Suddenly, many felt", A0),
  upToFour: at("Some even counted up to four", A0),
  mismatch: at("A tiny mismatch", A0),
  proven: at("No one has proven", A0),
  strain: at("But extreme cold, exhaustion", A0),
  without: at("Even without a ghost", A0),
  byrd: at("Admiral Richard Byrd", A0),
  y1934: at("In 1934, Admiral", A0),
  lateMarch: at("He was alone from late March", A0),
  reason: at("He later wrote that part of the reason", A0),
  peace: at("how good peace, quiet and solitude", A0),
  peaceEnd: endOf("plenty of them", A0),
  outside: at("Outside it was often", A0),
  inside: at("Inside, he had a stove", A0),
  stove: at("a stove", A0),
  bunk: at("a bunk", A0),
  lamp: at("and a lamp", A0),
  leaking: at("were leaking carbon monoxide", A0),
  poisoning: at("the air in the hut was poisoning", A0),
  collapsed: at("he collapsed", A0),
  diary: at("He wrote in his diary", A0),
  diaryText: at("To cut the poison", A0),
  diaryEnd: endOf("endure the freezing cold", A0),
  team: at("His team finally reached him", A0),
  aug10: at("August tenth", A0),
  survived: at("He survived", A0),
  aloneBook: at("He called it Alone", A0),
  skit3: at("Is someone behind me", A0),
};
export const PART6_END = 980.33;
export const CH3_END = T.skit3 - 0.25; // Skit 3 (part7/ch4.tsx) starts here
const B = {
  slocum: T.slocum - 0.6,
  geneva: T.explain - 0.3,
  body: T.spotDo - 0.3,
  blanke: T.y2014 - 0.3,
  byrd: T.without - 0.3,
};

// ================================================================ P · the ridge
const RIDGE_KEYS: readonly CamKey[] = [
  [A0, 1, 960, 540],
  [T.later, 1, 1700, 540],
  [T.racking, 1.12, 1680, 590],
];
const WALK = { t0: A0 + 0.4, t1: T.later, x0: 640, x1: 1880, gap: 230 };
const walkK = (now: number) => clamp01((now - WALK.t0) / (WALK.t1 - WALK.t0));
const MEN = [
  { name: "Ernest Shackleton", coat: "#a9744f", hair: "swoop" as const, tone: "#5a4030", face: "square" as const },
  { name: "Frank Worsley", coat: "#8d949c", hair: "bald" as const, tone: "#b3b3b3", face: "wide" as const },
  { name: "Tom Crean", coat: "#7a5236", hair: "messy" as const, tone: "#3a2a1e", face: "oval" as const },
];
const RidgeScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const k = walkK(now);
  const lead = lerp(WALK.x0, WALK.x1, k);
  const walking = k > 0 && k < 1;
  const fourth = smooth(ramp(now, T.racking + 1.2, T.four + 0.6));
  const glance = now > T.worsley;
  const camX = (x: number) => {
    // screen x at this moment (only for the overlays that sit next to the men)
    const kk = clamp01((now - A0) / (T.later - A0));
    return x - lerp(960, 1700, smooth(kk)) + 960;
  };
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, A0, A0 + 0.4))}>
          <SafeShot now={now} keys={RIDGE_KEYS} worldW={RIDGE_W}>
            <Ridge>
              {/* the rope between them */}
              <path d={`M ${lead - 2 * WALK.gap} ${FEET - 190} Q ${lead - 1.5 * WALK.gap} ${FEET - 150} ${lead - WALK.gap} ${FEET - 190} Q ${lead - 0.5 * WALK.gap} ${FEET - 150} ${lead} ${FEET - 190}`} fill="none" stroke="#c9a46a" strokeWidth={5} />
              {MEN.map((m, i) => (
                <Parka
                  key={m.name}
                  x={lead - i * WALK.gap}
                  y={FEET}
                  scale={1.1}
                  coat={m.coat}
                  beanie={false}
                  hairStyle={m.hair}
                  hairTone={m.tone}
                  face={m.face}
                  facing={glance && i > 0 ? 1 : 1}
                  walkPhase={walking ? (now - WALK.t0) * 8 + i * 1.3 : undefined}
                  expression={now > T.four ? "worried" : "neutral"}
                  leftArm={14}
                  rightArm={glance && i > 0 ? 40 : 14}
                />
              ))}
              {/* the fourth one: dotted, see-through, beside them */}
              {fourth > 0 && (
                <g opacity={0.45 * fourth}>
                  <Parka x={lead + WALK.gap} y={FEET} scale={1.1} coat="#cfd6e8" beanie={false} hairStyle="short" hairTone="#cfd6e8" expression="neutral" leftArm={14} rightArm={14} />
                </g>
              )}
              <HostLive now={now} x={2460} y={FEET} scale={0.66} mood={now > T.four ? "surprised" : "thinking"} />
            </Ridge>
          </SafeShot>
        </g>
        <EraBadge text="1916 · SOUTH GEORGIA" pop={smooth(ramp(now, T.may + 0.3, T.may + 0.7))} />
        {/* the Endurance crushed in the ice; the route across the island */}
        {now > T.ship - 0.1 && now < T.shackleton && (
          <g transform={`translate(470 290) scale(${Math.min(1.06, popAt(now, T.ship))})`} opacity={1 - smooth(ramp(now, T.shackleton - 0.4, T.shackleton))} {...O}>
            <rect x={-260} y={-160} width={520} height={320} rx={18} fill={PAL.paper} strokeWidth={3} />
            {now < T.hope ? (
              <g>
                <rect x={-240} y={20} width={480} height={120} fill="#dff4ff" />
                <path d="M -120 40 L 120 40 L 90 90 L -90 90 Z" fill="#7a5236" />
                <path d="M -10 40 L -10 -90 M 40 40 L 40 -60" strokeWidth={6} />
                <path d="M -40 50 L 0 100 L 30 60" stroke={PAL.coral} strokeWidth={6} fill="none" />
                <Txt x={0} y={-120} t="ENDURANCE · CRUSHED" size={28} color={PAL.navy} />
              </g>
            ) : (
              <g>
                <path d="M -200 40 Q -160 -60 -40 -50 Q 60 -100 160 -40 Q 220 20 140 70 Q 20 110 -100 90 Q -210 100 -200 40 Z" fill="#e9f3fa" />
                <path d={`M -170 50 Q -60 ${-10} 40 0 T 150 -20`} fill="none" stroke={PAL.coral} strokeWidth={6} strokeDasharray="14 10" pathLength={1} strokeDashoffset={0} />
                <circle cx={150} cy={-20} r={12} fill={PAL.coral} />
                <Txt x={0} y={-120} t="→ WHALING STATION" size={28} color={PAL.navy} />
              </g>
            )}
          </g>
        )}
        <PersonIntro now={now} at={T.shackleton} dur={3.4} src="isolation/archival/shackleton-1915.jpg" name="Ernest Shackleton" sub="c. 1915" credit="Photo: Frank Hurley, c. 1915 · public domain" />
        {now > T.shackleton + 3.4 && now < T.later &&
          MEN.map((m, i) => (
            <NameTagPop key={m.name} now={now} at={T.shackleton + 3.4 + i * 0.25} x={camX(lead - i * WALK.gap)} y={330 - (i % 2) * 90} name={m.name} />
          ))}
        <Chip x={1500} y={180} t="≈ 36 HOURS" p={popAt(now, T.hours36 + 0.3) * (1 - smooth(ramp(now, T.later - 0.3, T.later)))} size={36} />
        <HandCaption now={now} text="“we were four, not three”" start={T.four} end={T.fourEnd} hide={T.reported} x={960} y={200} size={64} />
        <Chip x={960} y={300} t="SHACKLETON, SOUTH (1919)" p={popAt(now, T.fourEnd) * (1 - smooth(ramp(now, T.reported - 0.3, T.reported)))} size={26} />
        <g opacity={1 - smooth(ramp(now, B.slocum - 0.4, B.slocum))}>
          <Chip x={960} y={170} t="THE THIRD MAN FACTOR" p={popAt(now, T.factor)} size={46} color={PAL.paper} fill={PAL.navy} />
          <Chip x={960} y={250} t="(JOHN GEIGER'S BOOK, 2009)" p={popAt(now, T.factor + 0.6)} size={24} />
          {[
            { at: T.mountaineers, x: 640, kind: 0 },
            { at: T.sailors, x: 960, kind: 1 },
            { at: T.polar, x: 1280, kind: 2 },
          ].map((ic) => {
            const p = popAt(now, ic.at);
            return p > 0.01 ? (
              <g key={ic.kind} transform={`translate(${ic.x} 330) scale(${Math.min(1.06, p) * (1 - smooth(ramp(now, T.aloneEx - 0.3, T.aloneEx)))})`} {...O}>
                <circle cx={0} cy={0} r={62} fill={PAL.paper} strokeWidth={3} />
                {ic.kind === 0 && <path d="M -40 30 L -6 -30 L 10 -6 L 22 -24 L 44 30 Z" fill="#b9c3ee" />}
                {ic.kind === 1 && (
                  <g>
                    <path d="M -36 18 L 36 18 L 24 34 L -24 34 Z" fill="#7a5236" />
                    <path d="M 0 16 L 0 -40 L 30 10 Z" fill={PAL.paper} />
                  </g>
                )}
                {ic.kind === 2 && (
                  <g>
                    <path d="M -40 20 L 40 20 L 46 10" fill="none" strokeWidth={5} />
                    <rect x={-30} y={-10} width={56} height={26} rx={4} fill={PAL.coral} />
                  </g>
                )}
              </g>
            ) : null;
          })}
          {["ALONE", "EXHAUSTED", "COLD"].map((t, i) => (
            <Chip key={t} x={640 + i * 320} y={330} t={t} p={popAt(now, T.aloneEx + i * 0.55)} size={30} color={PAL.paper} fill={[PAL.navy, PAL.orange, PAL.blue][i]} />
          ))}
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ Q · Slocum, 1895
const SlocumScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const rock = Math.sin(frame / 18) * 2.5;
  const pilot = smooth(ramp(now, T.sawMan, T.sawMan + 0.8));
  const cabin = smooth(ramp(now, T.azores, T.azores + 0.5));
  return (
    <AbsoluteFill style={{ background: "#9fd0ea" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.slocum, B.slocum + 0.35))}>
          {/* storm sky + waves */}
          <rect x={-20} y={-20} width={1960} height={560} fill="#6f8fb8" stroke="none" />
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M -40 ${600 + k * 120} ${Array.from({ length: 12 }, (_, i) => `Q ${-40 + i * 180 + 90} ${600 + k * 120 + (i % 2 ? 40 : -40) * Math.sin(frame / 20 + k + i)} ${-40 + (i + 1) * 180} ${600 + k * 120}`).join(" ")} L 1980 1120 L -40 1120 Z`} fill={["#3f6fa0", "#36608f", "#2d527d"][k]} {...O} />
          ))}
          {/* the boat, cut away: Slocum lying in his cabin, the wheel on deck */}
          <g transform={`rotate(${rock} 900 640)`}>
            <path d="M 380 560 L 1420 560 L 1320 760 L 480 760 Z" fill="#7a5236" {...O} strokeWidth={3} />
            <path d="M 900 560 L 900 120" {...O} strokeWidth={10} />
            <path d="M 905 140 L 1240 520 L 905 520 Z" fill={PAL.paper} {...O} />
            <path d="M 895 170 L 600 520 L 895 520 Z" fill="#f2e6cf" {...O} />
            <g opacity={cabin}>
              <rect x={500} y={580} width={340} height={150} rx={10} fill="#f2dfb4" {...O} />
              <circle cx={540} cy={612} r={14} fill="#ffe58a" {...O} />
              <g transform="rotate(-90 760 700)">
                <Toon x={760} y={700} scale={0.62} body="shirt" color={PAL.sky} trousers={PAL.navy} hair="bald" hairColor="#b3b3b3" headShape="square" expression="worried" leftArm={8} rightArm={8} />
              </g>
            </g>
            <g {...O}>
              <circle cx={1210} cy={470} r={44} fill="none" stroke="#5a4030" strokeWidth={8} />
              {[0, 1, 2, 3].map((k) => (
                <path key={k} d={`M ${1210 + Math.cos((k * Math.PI) / 4) * 56} ${470 + Math.sin((k * Math.PI) / 4) * 56} L ${1210 - Math.cos((k * Math.PI) / 4) * 56} ${470 - Math.sin((k * Math.PI) / 4) * 56}`} stroke="#5a4030" strokeWidth={5} />
              ))}
            </g>
            {pilot > 0 && (
              <g opacity={0.5 * pilot}>
                <Toon x={1260} y={560} scale={0.75} body="shirt" color="#cfd6e8" trousers="#cfd6e8" hair="short" hairColor="#cfd6e8" expression="neutral" leftArm={60} rightArm={70} cap="#cfd6e8" />
              </g>
            )}
          </g>
          {/* a little wooden jetty for Trump */}
          <g {...O}>
            <rect x={1600} y={1000} width={260} height={30} fill={PAL.wood} />
            <rect x={1620} y={1030} width={20} height={70} fill={PAL.woodDark} />
            <rect x={1820} y={1030} width={20} height={70} fill={PAL.woodDark} />
          </g>
          <HostLive now={now} x={1720} y={1000} scale={0.58} mood={pilot > 0.5 ? "surprised" : "thinking"} />
        </g>
        <EraBadge text="1895 · SAILING ALONE" pop={smooth(ramp(now, B.slocum + 0.3, B.slocum + 0.7))} />
        <NameTagPop now={now} at={T.slocum + 0.3} x={620} y={300} name="Joshua Slocum" sub="sailor" />
        <HandCaption now={now} text="“the pilot of the Pinta”" start={T.pinta} end={T.pinta + 1.6} hide={B.geneva} x={1300} y={200} size={58} />
        <Chip x={1300} y={290} t="SAILING ALONE AROUND THE WORLD (1900)" p={popAt(now, T.book)} size={24} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ R · Geneva 2006
const PATIENT = { x: 820 };
const BRAIN_PANEL = { x: 1430, y: 330 };
const TPJ = { x: BRAIN_PANEL.x + 70, y: BRAIN_PANEL.y - 30 };
const GenevaScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const shadow = smooth(ramp(now, T.behind, T.behind + 0.8));
  const hug = smooth(ramp(now, T.hugged - 0.2, T.hugged + 0.4));
  const merge = smooth(ramp(now, T.wasHer, T.wasHer + 1.2));
  const probe = smooth(ramp(now, T.doctors, T.oneSpot + 1.0));
  const shadowX = lerp(PATIENT.x - 170, PATIENT.x, merge);
  const intro = smooth(ramp(now, T.y2006 - 0.2, T.y2006 + 0.3));
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        {/* "For a long time, nobody could explain it." */}
        <g opacity={smooth(ramp(now, B.geneva, B.geneva + 0.35)) * (1 - intro)}>
          <Txt x={960} y={600} t="?" size={300} color={PAL.coral} />
          <HostLive now={now} x={1500} y={FEET} scale={0.66} mood="thinking" />
        </g>
        <g opacity={intro}>
          <rect x={-20} y={-20} width={1960} height={1120} fill="#e4f1f4" stroke="none" />
          <rect x={-20} y={FEET} width={1960} height={200} fill="#c4d3d9" {...O} />
          {/* the brain map on the wall: a probe dot travels to the left temporoparietal junction */}
          <g {...O}>
            <rect x={BRAIN_PANEL.x - 270} y={BRAIN_PANEL.y - 200} width={540} height={360} rx={18} fill="#2d2f45" strokeWidth={4} />
            <path d={`M ${BRAIN_PANEL.x - 170} ${BRAIN_PANEL.y + 40} Q ${BRAIN_PANEL.x - 200} ${BRAIN_PANEL.y - 120} ${BRAIN_PANEL.x - 20} ${BRAIN_PANEL.y - 140} Q ${BRAIN_PANEL.x + 170} ${BRAIN_PANEL.y - 150} ${BRAIN_PANEL.x + 190} ${BRAIN_PANEL.y - 10} Q ${BRAIN_PANEL.x + 180} ${BRAIN_PANEL.y + 80} ${BRAIN_PANEL.x + 60} ${BRAIN_PANEL.y + 80} L ${BRAIN_PANEL.x + 40} ${BRAIN_PANEL.y + 120} L ${BRAIN_PANEL.x} ${BRAIN_PANEL.y + 80} Q ${BRAIN_PANEL.x - 140} ${BRAIN_PANEL.y + 90} ${BRAIN_PANEL.x - 170} ${BRAIN_PANEL.y + 40} Z`} fill="#f4a7b9" />
            <path d={`M ${BRAIN_PANEL.x - 120} ${BRAIN_PANEL.y - 60} Q ${BRAIN_PANEL.x - 40} ${BRAIN_PANEL.y - 100} ${BRAIN_PANEL.x + 40} ${BRAIN_PANEL.y - 60} M ${BRAIN_PANEL.x - 100} ${BRAIN_PANEL.y + 10} Q ${BRAIN_PANEL.x} ${BRAIN_PANEL.y - 20} ${BRAIN_PANEL.x + 120} ${BRAIN_PANEL.y + 20}`} fill="none" stroke="#c8708a" strokeWidth={4} />
          </g>
          {probe > 0 && <circle cx={lerp(BRAIN_PANEL.x - 120, TPJ.x, probe)} cy={lerp(BRAIN_PANEL.y - 90, TPJ.y, probe)} r={14} fill="#ffe58a" stroke={INK} strokeWidth={2} opacity={0.6 + 0.4 * Math.sin(frame / 4)} />}
          {/* the stool + the patient; her grey copy behind her */}
          <g {...O}>
            <rect x={PATIENT.x - 70} y={FEET - 170} width={140} height={24} rx={8} fill={PAL.wood} />
            <path d={`M ${PATIENT.x - 60} ${FEET - 146} L ${PATIENT.x - 70} ${FEET} M ${PATIENT.x + 60} ${FEET - 146} L ${PATIENT.x + 70} ${FEET}`} strokeWidth={8} stroke={PAL.woodDark} />
          </g>
          {shadow > 0 && merge < 1 && (
            <g opacity={0.4 * shadow * (1 - merge)}>
              <Toon x={shadowX} y={FEET - 90} scale={1.25} body="dress" color="#8d949c" hair="bob" hairColor="#8d949c" sitting expression="neutral" leftArm={20} rightArm={lerp(20, 80, hug)} />
            </g>
          )}
          <Toon x={PATIENT.x} y={FEET - 90} scale={1.25} body="dress" color={PAL.lavender} hair="bob" hairColor="#24170f" headShape="oval" sitting crossedArms={hug > 0.5} expression={now > T.didntLike ? "worried" : now > T.behind ? "shock" : "neutral"} leftArm={20} rightArm={20} />
          <DrWoman x={1180} y={FEET} scale={1.25} facing={-1} expression="neutral" leftArm={14} rightArm={now > T.doctors && now < T.behind ? 60 : 20} />
          <HostLive now={now} x={1780} y={FEET} scale={0.62} mood={shadow > 0.5 ? "surprised" : "thinking"} />
        </g>
        <EraBadge text="2006 · GENEVA" pop={intro} />
        <Chip x={560} y={180} t="AGE 22 · NO MENTAL ILLNESS" p={popAt(now, T.woman + 0.6) * (1 - smooth(ramp(now, T.oneSpot - 0.3, T.oneSpot)))} size={30} />
        <Chip x={BRAIN_PANEL.x} y={BRAIN_PANEL.y + 240} t="MAPPING HER BRAIN BEFORE SURGERY" p={popAt(now, T.doctors + 0.4) * (1 - smooth(ramp(now, T.oneSpot - 0.3, T.oneSpot)))} size={26} />
        <Chip x={BRAIN_PANEL.x} y={BRAIN_PANEL.y + 240} t="LEFT TEMPOROPARIETAL JUNCTION" p={popAt(now, T.oneSpot + 1.4) * (1 - smooth(ramp(now, T.copied - 0.3, T.copied)))} size={26} color={PAL.paper} fill={PAL.navy} />
        <Chip x={560} y={180} t="SOMEONE BEHIND HER?" p={popAt(now, T.behind + 0.6) * (1 - smooth(ramp(now, T.wasHer - 0.3, T.wasHer)))} size={32} color={PAL.paper} fill={PAL.coral} />
        <Chip x={560} y={180} t="HER OWN BODY, FELT BEHIND HER" p={popAt(now, T.wasHer + 1.0)} size={30} tick />
        {now > T.wrongPlace - 0.3 && <LabCard x={BRAIN_PANEL.x} y={600} badge="Nature · 2006" title="Arzy, Blanke et al." line="a sensed person = her own body" accent={PAL.teal} w={520} />}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ S · the body map
const BODY_KEYS: readonly CamKey[] = [[0, 1, 2640, 540]];
const BodyView: React.FC<{ readonly now: number }> = ({ now }) => {
  const frame = useCurrentFrame();
  const threads = smooth(ramp(now, T.stitch, T.stitch + 1.6));
  const flicker = now > T.disturb ? (frame % 10 < 5 ? 0.55 : 1) : 1;
  const behind = smooth(ramp(now, T.behindYou - 0.2, T.behindYou + 0.4));
  const beside = smooth(ramp(now, T.besideYou - 0.2, T.besideYou + 0.4));
  const C = { x: HEAD.body, y: 330 };
  const srcs = [
    { x: HEAD.amp - 160, y: 470, c: PAL.mustard, t: "SIGHT" },
    { x: HEAD.amp + 160, y: 470, c: PAL.coral, t: "TOUCH" },
    { x: HEAD.amp + 300, y: 760, c: PAL.teal, t: "BALANCE" },
  ];
  return (
    <SafeShot now={now} keys={BODY_KEYS} worldW={HEAD_W}>
      <HeadRoom body={flicker}>
        {srcs.map((s, i) => {
          const k = clamp01(threads * 1.4 - i * 0.2);
          return k > 0 ? <path key={s.t} d={`M ${s.x} ${s.y} Q ${(s.x + C.x) / 2} ${Math.min(s.y, C.y) - 120} ${lerp(s.x, C.x, k)} ${lerp(s.y, C.y, k)}`} fill="none" stroke={s.c} strokeWidth={9} strokeLinecap="round" /> : null;
        })}
        {threads > 0.9 && <rect x={HEAD.amp + 240} y={740} width={140} height={40} rx={10} fill={PAL.paper} {...O} />}
        {threads > 0.9 && <Txt x={HEAD.amp + 310} y={768} t="BALANCE" size={22} />}
        {/* the dotted copy slides behind, then beside */}
        {(behind > 0 || beside > 0) && (
          <g stroke="#ffd166" strokeWidth={4} fill="none" strokeDasharray="10 8" transform={`translate(${-110 * behind + 220 * beside} ${-10 * behind})`} opacity={0.9}>
            <circle cx={C.x} cy={250} r={34} />
            <path d={`M ${C.x} 284 L ${C.x} 420 M ${C.x} 310 L ${C.x - 80} 380 M ${C.x} 310 L ${C.x + 80} 380 M ${C.x} 420 L ${C.x - 50} 510 M ${C.x} 420 L ${C.x + 50} 510`} />
          </g>
        )}
        <Brain x={2560} y={FEET} scale={1.0} mood={now > T.disturb ? "shock" : "neutral"} leftArm={25} rightArm={now > T.stitch ? 90 : 25} />
        <HostLive now={now} x={1900} y={FEET} scale={0.62} mood={now > T.disturb ? "surprised" : "thinking"} />
      </HeadRoom>
    </SafeShot>
  );
};
const BodyScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const head = { x: PATIENT.x, y: FEET - 90 + 1.25 * (-318 + 70), r: 70 };
  const genevaStill = (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill="#e4f1f4" stroke="none" />
      <rect x={-20} y={FEET} width={1960} height={200} fill="#c4d3d9" {...O} />
      <Toon x={PATIENT.x} y={FEET - 90} scale={1.25} body="dress" color={PAL.lavender} hair="bob" hairColor="#24170f" headShape="oval" sitting crossedArms expression="neutral" leftArm={20} rightArm={20} />
      <DrWoman x={1180} y={FEET} scale={1.25} facing={-1} expression="neutral" leftArm={14} rightArm={20} />
    </g>
  );
  return (
    <AbsoluteFill>
      <Svg>
        <HeadDive now={now} start={B.body} dur={1.0} head={head} outside={genevaStill} inside={<BodyView now={now} />} />
        <Chip x={1400} y={110} t="ONE SENSE OF YOU, RIGHT HERE" p={popAt(now, T.stitch + 1.8) * (1 - smooth(ramp(now, T.disturb - 0.3, T.disturb)))} size={30} />
        <Chip x={1250} y={110} t="BEHIND YOU" p={popAt(now, T.behindYou) * (1 - smooth(ramp(now, B.blanke - 0.3, B.blanke)))} size={30} color={PAL.paper} fill={PAL.coral} />
        <Chip x={1500} y={190} t="BESIDE YOU" p={popAt(now, T.besideYou) * (1 - smooth(ramp(now, B.blanke - 0.3, B.blanke)))} size={30} color={PAL.paper} fill={PAL.orange} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ T · Blanke's robot, 2014
const VOL = { x: 900 };
const BlankeScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const moving = now > T.blindfolded;
  const lag = smooth(ramp(now, T.delay, T.delay + 0.6)) * (1 - smooth(ramp(now, T.mismatch + 1.0, T.mismatch + 2.0)));
  const ph = moving ? (now - T.blindfolded) * 2.4 : 0;
  const front = Math.sin(ph) * 30;
  const back = Math.sin(ph - lag * 1.6) * 30;
  const visitor = smooth(ramp(now, T.suddenly, T.suddenly + 0.8)) * (1 - smooth(ramp(now, T.mismatch + 1.0, T.mismatch + 2.0)));
  const headY = FEET + 1.3 * -318;
  return (
    <AbsoluteFill style={{ background: "#eef1f5" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.blanke, B.blanke + 0.35))}>
          <rect x={-20} y={FEET} width={1960} height={200} fill="#cfd6df" {...O} />
          {visitor > 0 && (
            <g opacity={0.4 * visitor}>
              <Toon x={VOL.x - 230} y={FEET} scale={1.3} body="shirt" color="#8d949c" trousers="#8d949c" hair="short" hairColor="#8d949c" expression="neutral" leftArm={14} rightArm={14} />
            </g>
          )}
          <Ethan x={VOL.x} y={FEET} scale={1.3} outfit="shirt" facing={1} expression={visitor > 0.5 ? "shock" : "neutral"} leftArm={14} rightArm={50 + front * 0.5} />
          {/* blindfold */}
          <rect x={VOL.x - 48} y={headY - 22} width={96} height={26} rx={8} fill={INK} />
          {/* front robot arm (he moves it) + back robot arm (it touches his back) */}
          <g {...O}>
            <rect x={1220} y={FEET - 60} width={120} height={60} fill="#8d949c" />
            <path d={`M 1280 ${FEET - 60} L 1280 ${FEET - 300} L ${1100 + front} ${FEET - 420}`} fill="none" strokeWidth={22} stroke="#5c6672" />
            <circle cx={1100 + front} cy={FEET - 420} r={16} fill={PAL.orange} />
            <rect x={460} y={FEET - 60} width={120} height={60} fill="#8d949c" />
            <path d={`M 520 ${FEET - 60} L 520 ${FEET - 360} L ${VOL.x - 70 + back * 0.4} ${FEET - 390 + back}`} fill="none" strokeWidth={22} stroke="#5c6672" />
            <circle cx={VOL.x - 70 + back * 0.4} cy={FEET - 390 + back} r={16} fill={PAL.coral} />
          </g>
          {moving && Math.abs(Math.sin(ph - lag * 1.6)) > 0.95 && <Txt x={VOL.x - 120} y={FEET - 420} t="tap" size={30} color={PAL.coral} />}
          <ThoughtCloud x={1240} y={240} from={{ x: VOL.x + 30, y: headY - 60 }} p={popAt(now, T.upToFour) * (1 - smooth(ramp(now, T.mismatch + 1.0, T.mismatch + 1.4)))}>
            <Txt x={1240} y={258} t="2? 3? 4?" size={40} color={PAL.navy} />
          </ThoughtCloud>
          <HostLive now={now} x={1720} y={FEET} scale={0.64} mood={visitor > 0.5 ? "surprised" : "thinking"} />
        </g>
        <EraBadge text="2014 · LAUSANNE" pop={smooth(ramp(now, B.blanke + 0.3, B.blanke + 0.7))} />
        <NameTagPop now={now} at={T.y2014 + 0.8} x={560} y={200} name="Olaf Blanke" sub="EPFL" />
        <Chip x={560} y={300} t="BLINDFOLDED · ROBOT ARMS" p={popAt(now, T.blindfolded + 0.5) * (1 - smooth(ramp(now, T.delay - 0.3, T.delay)))} size={28} />
        <Chip x={560} y={300} t="+ A SMALL DELAY" p={popAt(now, T.delay + 0.4) * (1 - smooth(ramp(now, T.mismatch + 1.0, T.mismatch + 1.4)))} size={32} color={PAL.paper} fill={PAL.coral} />
        {now > T.mismatch + 1.2 && <LabCard x={1220} y={150} badge="Current Biology · 2014" title="Blanke et al." line="a delay invents a visitor" accent={PAL.teal} w={520} />}
        <Chip x={560} y={300} t="POSSIBLE LINK · NOT PROVEN" p={popAt(now, T.proven + 0.4)} size={30} color={PAL.paper} fill={PAL.navy} />
        {["COLD", "EXHAUSTION", "ISOLATION"].map((t, i) => (
          <Chip key={t} x={420 + i * 300} y={1000} t={t} p={popAt(now, T.strain + 0.3 + i * 0.5) * (1 - smooth(ramp(now, B.byrd - 0.3, B.byrd)))} size={28} color={PAL.paper} fill={[PAL.blue, PAL.orange, PAL.navy][i]} />
        ))}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ U · Byrd's hut, 1934 (continues in Part 7)
const HUT_KEYS: readonly CamKey[] = [[0, 1, 1300, 540]];
const hx = (x: number) => x - 1300 + 960;
export const BYRD = { x: HUT.table - 120 };
const ByrdScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const sitUp = smooth(ramp(now, T.diary - 0.2, T.diary + 0.4));
  const fumes = smooth(ramp(now, T.leaking, T.leaking + 1.5)) * (1 - smooth(ramp(now, T.diaryText, T.diaryText + 1.5)));
  const frost = smooth(ramp(now, T.diaryText + 0.5, T.diaryEnd + 0.5));
  const rescuer = clamp01((now - T.team - 1.6) / 3);
  const light = smooth(ramp(now, T.team, T.team + 1.8));
  const fall = smooth(ramp(now, T.collapsed, T.collapsed + 0.8));
  const ringAt = (t: number) => smooth(ramp(now, t, t + 0.4)) * (1 - smooth(ramp(now, T.leaking - 0.3, T.leaking)));
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.byrd, B.byrd + 0.4))}>
          <SafeShot now={now} keys={HUT_KEYS} worldW={HUT_W}>
            <Hut fumes={fumes}>
              {/* Byrd writing at the table → rubs his head → collapses by the bunk */}
              {fall < 1 && (
                <g opacity={1 - fall}>
                  <Parka x={BYRD.x} y={FEET} scale={1.15} coat={PAL.navy} beanie={false} hairStyle="swoop" hairTone="#8a8a8a" face="oval" sitting expression={now > T.poisoning ? "worried" : "neutral"} leftArm={20} rightArm={now > T.poisoning ? 150 : 60} />
                </g>
              )}
              {fall > 0 && sitUp < 1 && (
                <g opacity={fall * (1 - sitUp)} transform={`rotate(-82 ${HUT.bunk - 260} ${FEET})`}>
                  <Parka x={HUT.bunk - 260} y={FEET} scale={1.15} coat={PAL.navy} beanie={false} hairStyle="swoop" hairTone="#8a8a8a" face="oval" expression="asleep" leftArm={20} rightArm={30} />
                </g>
              )}
              {[
                { t: T.stove, x: HUT.stove, y: FEET - 110, r: 130 },
                { t: T.bunk, x: HUT.bunk, y: FEET - 300, r: 150 },
                { t: T.lamp, x: HUT.table, y: FEET - 300, r: 70 },
              ].map((r) => (
                <circle key={r.t} cx={r.x} cy={r.y} r={r.r} fill="none" stroke={PAL.orange} strokeWidth={6} strokeDasharray="14 10" opacity={ringAt(r.t)} />
              ))}
              {/* after the collapse: he sits by the stove, turned down; frost creeps over the walls */}
              {sitUp > 0 && (
                <g opacity={sitUp}>
                  <Parka x={HUT.stove + 190} y={FEET} scale={1.15} coat={PAL.navy} beanie={false} hairStyle="swoop" hairTone="#8a8a8a" face="oval" sitting expression={now > T.team + 3 ? "neutral" : "worried"} leftArm={20} rightArm={50} />
                  <rect x={HUT.stove - 50} y={FEET - 150} width={100} height={60} rx={6} fill="#5c6672" {...O} />
                </g>
              )}
              {frost > 0 && (
                <g opacity={0.75 * frost} stroke="none">
                  <rect x={HUT.hutL + 30} y={330} width={70} height={FEET - 330} fill="#ffffff" />
                  <rect x={HUT.hutR - 100} y={330} width={70} height={FEET - 330} fill="#ffffff" />
                  <rect x={HUT.hutL + 30} y={330} width={HUT.hutR - HUT.hutL - 60} height={50} fill="#ffffff" />
                </g>
              )}
              {/* August 10: a tractor's headlight on the snow, then a rescuer climbs down the hatch */}
              {light > 0 && now < T.survived + 1 && <circle cx={lerp(2500, 1450, light)} cy={HUT.surface - 30} r={70} fill="#fff3b0" opacity={0.6 * (1 - smooth(ramp(now, T.survived, T.survived + 1)))} stroke="none" />}
              {rescuer > 0 && (
                <Parka x={1250} y={lerp(HUT.surface + 40, FEET, smooth(rescuer))} scale={1.0} coat="#d9534f" beanie={PAL.mustard} expression="worried" leftArm={rescuer < 1 ? 160 : 14} rightArm={rescuer < 1 ? 160 : 60} opacity={smooth(ramp(rescuer, 0, 0.2))} />
              )}
              <HostLive now={now} x={HUT.hutL + 90} y={FEET} scale={0.55} mood={now > T.leaking ? "worried" : "thinking"} />
            </Hut>
          </SafeShot>
        </g>
        <EraBadge text="1934 · ROSS ICE SHELF" pop={smooth(ramp(now, T.y1934 + 0.2, T.y1934 + 0.6))} />
        <PersonIntro now={now} at={T.byrd} dur={3.4} src="isolation/archival/byrd-portrait.jpg" name="Richard E. Byrd" sub="photo: 1928" credit="Photo: Underwood & Underwood, 1928 · public domain" />
        {now > T.byrd + 3.4 && now < T.collapsed && (
          <g transform={`translate(${hx(BYRD.x)} 420) scale(${Math.min(1.06, popAt(now, T.byrd + 3.4))}) translate(${-hx(BYRD.x)} -420)`}>
            <NameTag x={hx(BYRD.x)} y={420} name="Richard Byrd" sub="alone in the hut" />
          </g>
        )}
        <Chip x={1500} y={170} t="ALONE FROM LATE MARCH" p={popAt(now, T.lateMarch) * (1 - smooth(ramp(now, T.reason - 0.3, T.reason)))} size={30} />
        <HandCaption now={now} text="peace · quiet · solitude" start={T.peace} end={T.peaceEnd} hide={T.outside} x={960} y={160} size={60} />
        <Chip x={1500} y={170} t="≈ −60 °F OUTSIDE" p={popAt(now, T.outside + 0.3) * (1 - smooth(ramp(now, T.leaking - 0.3, T.leaking)))} size={34} color={PAL.paper} fill={PAL.blue} />
        <Chip x={1500} y={170} t="CARBON MONOXIDE" p={popAt(now, T.leaking + 0.4) * (1 - smooth(ramp(now, T.diary - 0.3, T.diary)))} size={34} color={PAL.paper} fill={PAL.coral} />
        <Chip x={1500} y={260} t="MAY 31" p={popAt(now, T.collapsed + 0.3) * (1 - smooth(ramp(now, T.diary - 0.3, T.diary)))} size={34} />
        <Chip x={960} y={250} t="HIS DIARY" p={popAt(now, T.diaryText) * (1 - smooth(ramp(now, T.team - 0.4, T.team)))} size={26} />
        <HandCaption now={now} text="To cut the poison, I must endure the freezing cold." start={T.diaryText} end={T.diaryEnd} hide={T.team - 0.2} x={960} y={170} size={50} />
        <Chip x={1500} y={170} t="AUG 10" p={popAt(now, T.aug10) * (1 - smooth(ramp(now, T.survived - 0.3, T.survived)))} size={36} />
        <Chip x={1500} y={260} t="≈ 4½ MONTHS ALONE" p={popAt(now, T.aug10 + 1.2) * (1 - smooth(ramp(now, T.survived - 0.3, T.survived)))} size={32} color={PAL.paper} fill={PAL.navy} />
        {now > T.survived && (
          <g transform={`translate(1480 330) scale(${Math.min(1.06, popAt(now, T.survived + 0.2))})`} {...O}>
            <rect x={-120} y={-170} width={240} height={330} rx={8} fill="#1f3a5f" strokeWidth={4} />
            <rect x={-100} y={-150} width={200} height={290} rx={4} fill="none" stroke="#c9a46a" strokeWidth={3} />
            <Txt x={0} y={-40} t="ALONE" size={54} color="#f2d14b" />
            <Txt x={0} y={40} t="R. E. BYRD" size={26} color={PAL.paper} />
            <Txt x={0} y={200} t="his book (1938)" size={22} color={PAL.navy} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

export const CH3_SCENES: SceneDef[] = [
  { from: A0, to: B.slocum, C: RidgeScene },
  { from: B.slocum, to: B.geneva, C: SlocumScene },
  { from: B.geneva, to: B.body, C: GenevaScene },
  { from: B.body, to: B.blanke, C: BodyScene },
  { from: B.blanke, to: B.byrd, C: BlankeScene },
  { from: B.byrd, to: CH3_END, C: ByrdScene },
];

export const CH3_SFX: SfxCue[] = [
  { at: A0 + 0.1, name: "rumble-low", len: 2.5, gain: 0.3 },
  { at: T.may + 0.3, name: "swipe" },
  { at: T.ship, name: "pop" },
  { at: T.hope, name: "whoosh-soft" },
  { at: T.shackleton, name: "camera-shutter" },
  { at: T.hours36 + 0.3, name: "pop-small" },
  { at: T.racking, name: "whoosh-soft" },
  { at: T.racking + 1.2, name: "sparkle-twinkle" },
  { at: T.four, name: "marker" },
  { at: T.factor, name: "pop" },
  { at: T.mountaineers, name: "pop-small" },
  { at: T.sailors, name: "pop-small" },
  { at: T.polar, name: "pop-small" },
  { at: T.aloneEx, name: "click" },
  { at: B.slocum, name: "swipe" },
  { at: T.sawMan, name: "sparkle-twinkle" },
  { at: T.pinta, name: "marker" },
  { at: T.book, name: "pop-small" },
  { at: B.geneva, name: "whoosh-soft" },
  { at: T.y2006, name: "swipe" },
  { at: T.oneSpot, name: "neuron-zap", len: 1.0, gain: 0.2 },
  { at: T.behind, name: "whoosh-soft" },
  { at: T.hugged, name: "pop-small" },
  { at: T.wasHer, name: "ding", gain: 0.7 },
  { at: B.body, name: "whoosh" },
  { at: T.stitch, name: "click" },
  { at: T.disturb, name: "neuron-zap", len: 0.8, gain: 0.2 },
  { at: T.behindYou, name: "pop" },
  { at: T.besideYou, name: "pop" },
  { at: B.blanke, name: "swipe" },
  { at: T.blindfolded, name: "click" },
  { at: T.delay, name: "click" },
  { at: T.suddenly, name: "whoosh-soft" },
  { at: T.upToFour, name: "pop-small" },
  { at: T.proven, name: "marker" },
  { at: B.byrd, name: "whoosh" },
  { at: T.byrd, name: "camera-shutter" },
  { at: T.lateMarch, name: "pop-small" },
  { at: T.stove, name: "pop" },
  { at: T.bunk, name: "pop" },
  { at: T.lamp, name: "pop" },
  { at: T.leaking, name: "hiss", len: 1.6, gain: 0.3 },
  { at: T.collapsed, name: "bonk", len: 0.8, gain: 0.35 },
];
