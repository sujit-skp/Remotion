// Part 2 · Switch 1 — self-verification (~1:34 → before "But wait" ~3:47).
// S1 office: the grenade "?", the myth card OLD IDEA: WE CRAVE PRAISE (↑ ★★★).
// S2 Swann's lab (UT Austin, 1980s): name tag, study card SELF-VERIFICATION · being right > feeling good.
// S3 control room: the self-map is unrolled and inked (F, ☹, ✗), dial 5/10, "prediction machine", SAFE ✓;
//    the gold 10/10 meteor hits the dial → ERROR 10 ≠ 5; dissonance card (A vs B); two doors (REWRITE / DELETE).
// S4 Swann's lab: GLOWING vs CRITICAL cards, LESS ACCURATE stamp; crossfire card; two chairs; 1992 married couples.
// S5 control room: "slide nine was a mess" → the Brain swats the 10 down the trash chute, dial back to 5, ✓ switch 1.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, brainHand, DrOld, Ethan, NameTag, PAL } from "../lib/cast";
import { Banner, Cam04, ControlRoom, GOLD, Label, Meteor, O, Office, Racket, SelfMap, Stage04, StudyCard, SwannLab, SWANN_DESK } from "../lib/places";
import { Bubble, EyeView, Note, OfficeChair } from "../lib/props";
import { at, endOf } from "../lib/words";
import { PART1_END } from "../part1/body";

export const PART2_START = PART1_END;
export const PART2_END = (endOf("switch number one") + at("But wait")) / 2;

const T = {
  grenade: at("threw a grenade", PART2_START),
  myth: at("bust a myth", PART2_START),
  longTime: at("For a long time", PART2_START),
  feelGood: at("feel good about itself", PART2_START),
  praise: at("More praise", PART2_START),
  validation: at("more validation", PART2_START),
  scores: at("higher scores", PART2_START),
  then: at("Then, starting in the 1980s", PART2_START),
  swann: at("William Swann", PART2_START),
  texas: at("University of Texas", PART2_START),
  complicated: at("complicated that picture", PART2_START),
  called: at("He called it", PART2_START),
  rule: at("core rule", PART2_START),
  right: at("wants to be right", PART2_START),
  think: at("Think of your self-image", PART2_START),
  kid: at("since you were a kid", PART2_START),
  awkward: at("Every awkward mistake", PART2_START),
  grade: at("every bad grade", PART2_START),
  harsh: at("harsh self-talk", PART2_START),
  why: at("Why guard that map", PART2_START),
  prediction: at("prediction machine", PART2_START),
  matches: at("If the map matches", PART2_START),
  rooms: at("Which rooms", PART2_START),
  risk: at("How much risk", PART2_START),
  even: at("Even if your map", PART2_START),
  safe: at("feels safe", PART2_START),
  watch: at("Now watch what happens", PART2_START),
  brilliant: at("was brilliant", PART2_START),
  toBrain: at("To a brain running", PART2_START),
  error: at("system error", PART2_START),
  dissonance: at("cognitive dissonance", PART2_START),
  twoPictures: at("Two pictures", PART2_START),
  options: at("two options", PART2_START),
  rewrite: at("Rewrite twenty years", PART2_START),
  easy: at("easy way out", PART2_START),
  evidence: at("get rid of the evidence", PART2_START),
  studies: at("In Swann's studies", PART2_START),
  glowing: at("rated glowing feedback", PART2_START),
  less: at("less accurate", PART2_START),
  strange: at("here's the strange part", PART2_START),
  split: at("beliefs split", PART2_START),
  nice: at("did feel nice", PART2_START),
  gut: at("gut smiled", PART2_START),
  head: at("head called it wrong", PART2_START),
  further: at("It went further", PART2_START),
  choose: at("could choose", PART2_START),
  picked: at("many picked", PART2_START),
  y1992: at("In a 1992 study", PART2_START),
  committed: at("more committed", PART2_START),
  blurts: at("So when Ethan blurts", PART2_START),
  mess: at("slide nine was a mess", PART2_START),
  polite: at("isn't being polite", PART2_START),
  fighting: at("His brain is fighting", PART2_START),
  erase: at("Erase the ten", PART2_START),
  sense: at("makes sense again", PART2_START),
  beats: at("Predictability beats praise", PART2_START),
  one: at("switch number one", PART2_START),
};
const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const S2 = T.then; // cuts (each with a soft flash)
const S3 = T.think;
const S4 = T.studies;
const S5 = T.blurts;

// ---------------- S1 · office ----------------
const Grenade: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
      <ellipse cx={0} cy={10} rx={34} ry={42} fill="#6f8f5a" />
      <path d="M -30 0 L 30 0 M -32 22 L 32 22 M 0 -30 L 0 52" strokeWidth={2} />
      <rect x={-14} y={-46} width={28} height={16} rx={4} fill="#8d99ae" />
      <circle cx={24} cy={-44} r={10} fill="none" strokeWidth={3} />
      <Label x={70} y={0} text="?" size={80} color={PAL.coral} />
    </g>
  );

const OfficeS1: React.FC<{ readonly now: number }> = ({ now }) => {
  const card = popAt(now, T.longTime + 0.3);
  const stars = [T.praise, T.validation, T.scores].map((t) => popAt(now, t));
  return (
    <Cam04
      now={now}
      keys={[
        [PART2_START, 1.2, 960, 560],
        [T.longTime, 1.0, 960, 540],
        [S2, 1.08, 1250, 470],
      ]}
    >
      <Office slide="Q3 PLAN" ticks={12}>
        <OfficeChair x={990} back={1} />
        <Ethan x={990} y={905} scale={1.45} sitting facing={-1} expression={now < T.myth ? "sad" : "neutral"} />
        <Grenade x={930} y={330} s={popAt(now, T.grenade) * (1 - ramp(now, T.longTime, T.longTime + 0.4))} />
        {now > T.myth && now < T.longTime + 0.4 && <Note x={960} y={150} text="BUST A MYTH" s={popAt(now, T.myth)} />}
        {card > 0.01 && (
          <g transform={`translate(1290 330) scale(${card})`} {...O}>
            <rect x={-260} y={-150} width={520} height={300} rx={22} fill={PAL.paper} strokeWidth={3} />
            <Label x={0} y={-90} text="OLD IDEA" size={34} color={PAL.coral} />
            <Label x={0} y={-36} text="WE CRAVE PRAISE" size={46} color={PAL.navy} />
            <path d="M -170 110 L -170 10 M -200 40 L -170 10 L -140 40" stroke={PAL.blue} strokeWidth={10} fill="none" />
            {stars.map((s, i) => (
              <g key={i} transform={`translate(${-40 + i * 90} 70) scale(${s})`}>
                <path d="M 0 -34 L 10 -10 L 34 -10 L 15 6 L 22 30 L 0 16 L -22 30 L -15 6 L -34 -10 L -10 -10 Z" fill={GOLD} />
              </g>
            ))}
          </g>
        )}
      </Office>
    </Cam04>
  );
};

// ---------------- S2 / S4 · Swann's lab ----------------
const StampLess: React.FC<{ readonly s: number }> = ({ s }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${SWANN_DESK.x - 145} ${SWANN_DESK.top - 95}) rotate(-10) scale(${1 + 0.6 * Math.max(0, 1 - s * 4)})`} opacity={Math.min(1, s * 3)} {...O}>
      <rect x={-140} y={-30} width={280} height={60} rx={8} fill="none" stroke={PAL.bad} strokeWidth={5} />
      <Label x={0} y={12} text="LESS ACCURATE" size={34} color={PAL.bad} />
    </g>
  );

// Upper-left info card in the lab (S4): crossfire → two chairs → 1992 married couples.
const LabInfo: React.FC<{ readonly now: number }> = ({ now }) => {
  const which = now < T.further ? 0 : now < T.y1992 ? 1 : 2;
  const start = [T.strange, T.further, T.y1992][which];
  const s = popAt(now, start);
  if (now < T.strange || s < 0.01) return null;
  return (
    <g transform={`translate(620 270) scale(${s})`} {...O}>
      <rect x={-380} y={-170} width={760} height={340} rx={26} fill={PAL.paper} strokeWidth={3} />
      {which === 0 && (
        <>
          <Label x={0} y={-118} text="CROSSFIRE" size={40} color={PAL.navy} />
          <g transform="translate(-200 10)" opacity={ramp(now, T.nice, T.nice + 0.3)}>
            <path d="M 0 40 C -70 -10 -50 -70 0 -36 C 50 -70 70 -10 0 40 Z" fill={PAL.coral} />
            <path d="M -16 -10 Q 0 6 16 -10" fill="none" strokeWidth={3} />
            <Label x={0} y={100} text="FEELS NICE" size={34} color={PAL.blue} />
          </g>
          <path d="M -90 0 L -50 -20 L -20 20 L 20 -20 L 50 20 L 90 0" fill="none" stroke={PAL.mustard} strokeWidth={6} opacity={ramp(now, T.split, T.split + 0.3)} />
          <g transform="translate(200 10)" opacity={ramp(now, T.head, T.head + 0.3)}>
            <circle cx={0} cy={-10} r={50} fill={PAL.lavender} />
            <path d="M -16 14 Q 0 0 16 14" fill="none" strokeWidth={3} />
            <circle cx={-16} cy={-18} r={4} fill={PAL.ink} stroke="none" />
            <circle cx={16} cy={-18} r={4} fill={PAL.ink} stroke="none" />
            <Label x={0} y={100} text="NOT TRUE" size={34} color={PAL.coral} />
          </g>
        </>
      )}
      {which === 1 && (
        <>
          <Label x={0} y={-118} text="WHO DO YOU TALK TO NEXT?" size={36} color={PAL.navy} />
          {[-1, 1].map((side) => {
            const chosen = side === 1 && now > T.picked;
            return (
              <g key={side} transform={`translate(${side * 190} 40)`}>
                <rect x={-60} y={-70} width={24} height={110} rx={8} fill={PAL.woodDark} />
                <rect x={-70} y={10} width={140} height={24} rx={8} fill={chosen ? PAL.coral : PAL.wood} />
                <path d="M -60 34 L -60 80 M 60 34 L 60 80" strokeWidth={6} />
                <Label x={0} y={118} text={side < 0 ? "SEES YOU AS GREAT" : "SEES YOUR FLAWS"} size={28} color={PAL.navy} />
                {chosen && <Label x={70} y={-30} text="✓" size={60} color={PAL.blue} />}
              </g>
            );
          })}
        </>
      )}
      {which === 2 && (
        <>
          <Label x={0} y={-118} text="1992 · MARRIED COUPLES" size={38} color={PAL.navy} />
          <circle cx={-190} cy={20} r={46} fill="none" stroke={GOLD} strokeWidth={12} />
          <circle cx={-130} cy={20} r={46} fill="none" stroke={GOLD} strokeWidth={12} />
          <Label x={120} y={-20} text="COMMITMENT TO A" size={30} color={PAL.navy} />
          <Label x={120} y={20} text="CRITICAL SPOUSE" size={30} color={PAL.navy} />
          <rect x={20} y={50} width={200} height={34} rx={10} fill={PAL.cream} />
          <rect x={20} y={50} width={200 * ease(ramp(now, T.committed, T.committed + 0.8))} height={34} rx={10} fill={PAL.orange} />
          <path d="M 240 84 L 240 40 M 222 58 L 240 40 L 258 58" stroke={PAL.orange} strokeWidth={6} fill="none" />
        </>
      )}
    </g>
  );
};

const LabShot: React.FC<{ readonly now: number; readonly second: boolean }> = ({ now, second }) => {
  const dx = SWANN_DESK.x + 470;
  return (
    <Cam04
      now={now}
      keys={
        second
          ? [
              [S4, 1.1, 1180, 560],
              [T.less + 0.5, 1.0, 960, 540],
              [S5, 1.0, 960, 540],
            ]
          : [
              [S2, 1.15, 1300, 560],
              [T.called, 1.0, 960, 540],
              [S3, 1.0, 960, 540],
            ]
      }
    >
      <SwannLab cards={second ? 1 : 0}>
        <DrOld x={dx} y={905} scale={1.35} expression={second ? (now > T.less ? "smug" : "neutral") : "happy"} facing={-1} leftArm={second && now > T.glowing ? 60 : 15} rightArm={15} />
        <NameTag x={dx} y={330} name="WILLIAM SWANN" font={HAND_FONT} />
        {!second && (
          <>
            <g transform={`translate(620 170) scale(${popAt(now, T.texas)})`}>
              <Banner x={0} y={0} text="1980s · UT AUSTIN" />
            </g>
            <g transform={`translate(620 260) scale(${popAt(now, T.called)}) translate(-620 -260)`}>
              <StudyCard x={620} y={260} badge="UT AUSTIN · WILLIAM SWANN" title="SELF-VERIFICATION" line={now > T.right ? "being right > feeling good" : undefined} w={780} />
            </g>
          </>
        )}
        {second && (
          <>
            <StampLess s={ramp(now, T.less, T.less + 0.25)} />
            <LabInfo now={now} />
          </>
        )}
      </SwannLab>
    </Cam04>
  );
};

// ---------------- S3 / S5 · control room ----------------
const BX = 860;
const MAP = { x: 1130, y: 450 };
const DIAL = { x: MAP.x + 380, y: MAP.y + 270 };
const MapRoom: React.FC<{ readonly now: number; readonly second: boolean }> = ({ now, second }) => {
  const unroll = second ? 1 : popAt(now, T.think + 0.2);
  const marks = second ? 3 : ramp(now, T.awkward, T.awkward + 0.5) + ramp(now, T.grade, T.grade + 0.5) + ramp(now, T.harsh, T.harsh + 0.5);
  // meteor (S3): streaks in on "brilliant", hits the dial on "system error"
  const fly = ease(ramp(now, T.brilliant, T.error));
  const hit = !second && now >= T.error;
  const swat = second ? ease(ramp(now, T.polite - 0.2, T.polite + 0.15)) : 0;
  const ball = second ? ease(ramp(now, T.polite + 0.1, T.polite + 0.9)) : 0;
  let value = 5;
  if (!second) value = hit ? 10 : 5;
  else value = now < T.erase ? 10 : lerp(10, 5, ease(ramp(now, T.erase, T.erase + 0.6)));
  const errorOn = (!second && hit) || (second && now < T.erase + 0.4);
  const mood = second ? (now > T.sense ? "happy" : "worried") : hit ? "scared" : now > T.even ? "happy" : "neutral";
  const racketArm = second ? lerp(100, 40, swat) : 20;
  const rh = brainHand(BX, 905, 1.15, 1, racketArm);
  const ballX = lerp(DIAL.x + 40, 1780, ball);
  const ballY = lerp(DIAL.y - 40, 600, ball) - Math.sin(ball * Math.PI) * 220;
  return (
    <Cam04
      now={now}
      keys={
        second
          ? [
              [S5, 1.0, 960, 540],
              [T.beats, 1.0, 960, 540],
            ]
          : [
              [S3, 1.15, 1200, 620],
              [T.watch, 1.0, 960, 540],
              [S4, 1.0, 960, 540],
            ]
      }
    >
      <ControlRoom view={<EyeView glow={0} />} alarm={errorOn ? 0.6 : 0} chute={second ? 1 : 0} map={unroll > 0.01 ? <g transform={`translate(${MAP.x + 260} ${MAP.y + 210}) scale(${unroll}) translate(${-MAP.x - 260} ${-MAP.y - 210})`}><SelfMap x={MAP.x} y={MAP.y} value={value} marks={marks} error={errorOn ? 1 : 0} /></g> : undefined}>
        <Brain x={BX} y={905} scale={1.15} mood={mood} leftArm={now > T.even && now < T.watch ? 20 : 25} rightArm={second ? racketArm : now > T.even && now < T.watch ? 110 : 25} />
        {second && <g transform={`translate(${rh.x} ${rh.y})`}><Racket s={1.1} rot={lerp(30, 100, swat)} /></g>}
        {/* S3 meteor */}
        {!second && now > T.brilliant && !hit && <Meteor x={lerp(200, DIAL.x, fly)} y={lerp(60, DIAL.y, fly)} s={0.9} dir={25} />}
        {hit && now < T.dissonance + 0.5 && (
          <g opacity={1 - ramp(now, T.error + 1.0, T.error + 1.6)}>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = (i / 6) * Math.PI * 2;
              const r = 60 + 140 * ramp(now, T.error, T.error + 0.5);
              return <circle key={i} cx={DIAL.x + Math.cos(a) * r} cy={DIAL.y + Math.sin(a) * r} r={14} fill={GOLD} {...O} />;
            })}
          </g>
        )}
        {/* S5: the gold 10 ball sits by the dial, then gets swatted into the chute */}
        {second && now < T.polite + 1.0 && <circle cx={ballX} cy={ballY} r={44} fill={GOLD} {...O} />}
        {second && now < T.polite + 1.0 && <Label x={ballX} y={ballY + 12} text="10" size={36} color={PAL.navy} />}
        {/* notes */}
        {!second && now > T.prediction && now < T.watch && <Note x={560} y={470} text="PREDICTION MACHINE" s={popAt(now, T.prediction)} />}
        {!second && now > T.matches && now < T.watch && <Note x={560} y={555} text="KNOW WHAT TO EXPECT ✓" s={popAt(now, T.matches)} color={PAL.blue} />}
        {!second && now > T.safe && now < T.watch && <Note x={DIAL.x} y={940} text="SAFE ✓" s={popAt(now, T.safe)} color={PAL.blue} />}
        {second && now > T.sense && <Note x={DIAL.x - 60} y={940} text="MAKES SENSE ✓" s={popAt(now, T.sense)} color={PAL.blue} />}
      </ControlRoom>
    </Cam04>
  );
};

// Screen-space cards over the upper half (never over the Brain): ERROR · dissonance A vs B · two doors.
const RoomCards: React.FC<{ readonly now: number }> = ({ now }) => {
  const err = popAt(now, T.error) * (1 - ramp(now, T.dissonance - 0.3, T.dissonance));
  const dis = popAt(now, T.dissonance) * (1 - ramp(now, T.options - 0.3, T.options));
  const doors = popAt(now, T.options) * (1 - ramp(now, S4 - 0.4, S4));
  return (
    <>
      {err > 0.01 && (
        <g transform={`translate(960 140) scale(${err})`} {...O}>
          <rect x={-300} y={-60} width={600} height={120} rx={20} fill={PAL.paper} stroke={PAL.bad} strokeWidth={6} />
          <Label x={0} y={20} text="ERROR: 10 ≠ 5" size={60} color={PAL.bad} />
        </g>
      )}
      {dis > 0.01 && (
        <g transform={`translate(960 250) scale(${dis})`} {...O}>
          <rect x={-560} y={-190} width={1120} height={380} rx={26} fill={PAL.paper} strokeWidth={3} />
          <Label x={0} y={-130} text="COGNITIVE DISSONANCE" size={44} color={PAL.navy} />
          <Label x={-280} y={-40} text="A" size={50} color={PAL.blue} />
          <Label x={-280} y={30} text="I'M AVERAGE" size={40} color={PAL.navy} />
          <Label x={-280} y={90} text="5 / 10" size={36} color={PAL.blue} />
          <path d="M 0 -90 L -24 -30 L 20 10 L -20 60 L 10 160" stroke={PAL.mustard} strokeWidth={8} fill="none" opacity={ramp(now, T.twoPictures, T.twoPictures + 0.3)} />
          <Label x={280} y={-40} text="B" size={50} color={PAL.coral} />
          <Label x={280} y={30} text="SHE THINKS I'M BRILLIANT" size={36} color={PAL.navy} />
          <Label x={280} y={90} text="10 / 10" size={36} color={PAL.coral} />
        </g>
      )}
      {doors > 0.01 && (
        <g transform={`translate(960 260) scale(${doors})`} {...O}>
          <rect x={-560} y={-200} width={1120} height={400} rx={26} fill={PAL.paper} strokeWidth={3} />
          {/* big heavy door with chains */}
          <g opacity={ramp(now, T.rewrite, T.rewrite + 0.3)}>
            <rect x={-420} y={-150} width={240} height={300} rx={10} fill={PAL.woodDark} />
            <path d="M -420 -100 L -180 60 M -180 -100 L -420 60" stroke="#8d99ae" strokeWidth={10} />
            <Label x={-300} y={185} text="REWRITE THE MAP" size={32} color={PAL.navy} />
          </g>
          {/* small easy door, ajar */}
          <g opacity={ramp(now, T.easy, T.easy + 0.3)}>
            <rect x={240} y={-40} width={130} height={190} rx={8} fill={PAL.sky} />
            <path d="M 370 -40 L 410 -24 L 410 166 L 370 150 Z" fill={PAL.mustard} />
            <Label x={305} y={185} text="DELETE THE 10" size={32} color={PAL.coral} />
          </g>
          {now > T.evidence && <Label x={305} y={-90} text="➜" size={70} color={PAL.coral} />}
        </g>
      )}
    </>
  );
};

export const Body2: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cuts = [S2, S3, S4, S5];
  const flash = Math.max(0, ...cuts.map((c) => 1 - Math.abs(now - c) / 0.2)) * 0.8;
  const quote = now > T.watch && now < T.toBrain + 0.4;
  const mess = now > T.mess - 0.2 && now < T.fighting;
  return (
    <Stage04>
      {now < S2 ? (
        <OfficeS1 now={now} />
      ) : now < S3 ? (
        <LabShot now={now} second={false} />
      ) : now < S4 ? (
        <MapRoom now={now} second={false} />
      ) : now < S5 ? (
        <LabShot now={now} second />
      ) : (
        <MapRoom now={now} second />
      )}
      {now >= S3 && now < S4 && <RoomCards now={now} />}
      {/* quoted lines from outside, coming in through the eye windows */}
      {quote && <Bubble x={740} y={490} text={`"THAT PRESENTATION WAS BRILLIANT"`} tx={700} ty={420} s={popAt(now, T.brilliant - 0.3)} size={32} />}
      {mess && <Bubble x={720} y={500} text={`"OH, SLIDE NINE WAS A MESS"`} tx={700} ty={420} s={popAt(now, T.mess - 0.2)} size={32} />}
      {now > T.beats && (
        <g transform={`translate(960 110) scale(${popAt(now, T.beats)})`} {...O}>
          <rect x={-390} y={-56} width={780} height={112} rx={22} fill={PAL.paper} strokeWidth={3} />
          <Label x={0} y={18} text="PREDICTABILITY > PRAISE" size={56} color={PAL.navy} />
        </g>
      )}
      {now > T.one && (
        <g transform={`translate(960 280) scale(${popAt(now, T.one)})`} {...O}>
          <rect x={-200} y={-46} width={400} height={92} rx={20} fill={PAL.good} />
          <Label x={0} y={16} text="SWITCH 1 ✓" size={48} color={PAL.paper} />
        </g>
      )}
      {flash > 0 && <rect width={1920} height={1080} fill={PAL.paper} opacity={flash} stroke="none" />}
    </Stage04>
  );
};

export const BODY2_SFX: SfxCue[] = [
  { at: T.grenade, name: "pop" },
  { at: T.myth, name: "pop-small" },
  { at: T.longTime + 0.3, name: "swipe" },
  { at: T.praise, name: "ding" },
  { at: T.validation, name: "ding" },
  { at: T.scores, name: "ding" },
  { at: S2, name: "whoosh" },
  { at: T.texas, name: "pop" },
  { at: T.called, name: "swipe" },
  { at: T.right, name: "pop-small" },
  { at: S3, name: "whoosh-soft" },
  { at: T.think + 0.2, name: "swipe" },
  { at: T.awkward, name: "marker", len: 0.5 },
  { at: T.grade, name: "marker", len: 0.5 },
  { at: T.harsh, name: "marker", len: 0.5 },
  { at: T.prediction, name: "pop-small" },
  { at: T.matches, name: "ding" },
  { at: T.safe, name: "pop-small" },
  { at: T.brilliant - 0.3, name: "pop" },
  { at: T.brilliant, name: "whoosh" },
  { at: T.error, name: "buzzer-wrong", gain: 0.5, len: 0.8 },
  { at: T.dissonance, name: "swipe" },
  { at: T.twoPictures, name: "crunch-synth" },
  { at: T.options, name: "swipe" },
  { at: T.rewrite, name: "chains", len: 1.0 },
  { at: T.easy, name: "creak", len: 0.8 },
  { at: S4, name: "whoosh" },
  { at: T.less, name: "thud-synth" },
  { at: T.strange, name: "pop" },
  { at: T.nice, name: "pop-small" },
  { at: T.head, name: "pop-small" },
  { at: T.further, name: "swipe" },
  { at: T.picked, name: "ding" },
  { at: T.y1992, name: "swipe" },
  { at: T.committed, name: "ding" },
  { at: S5, name: "whoosh-soft" },
  { at: T.mess - 0.2, name: "pop" },
  { at: T.polite - 0.2, name: "whoosh" },
  { at: T.polite + 0.05, name: "bonk" },
  { at: T.polite + 0.9, name: "clank" },
  { at: T.erase, name: "click" },
  { at: T.sense, name: "ding" },
  { at: T.beats, name: "pop" },
  { at: T.one, name: "heavenly-shimmer" },
];
