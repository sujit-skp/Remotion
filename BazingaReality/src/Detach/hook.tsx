// Story 13 · HOOK (SEG 0), 0 → the end of "inside the wiring of your own brain".
//  A  KAI'S BEDROOM, 10:42 PM: the six-word text on the phone; two memory panels (coworker takes credit / partner's cold
//     tone); "what actually changed?" list; four seconds, chest, jaw; 2 AM replay, Jess asleep in a thought cloud.
//  B  (coral fill) PUPPET STAGE: the steering wheel floats from Kai up to Jess on the catwalk; strings to every remote;
//     one press and Kai jerks.
//  C  (teal fill) THE STREET: the rare calm person (Kai in his field); Rex's insult bounces off; a storm outside a glass
//     pane he never opens.
//  D  (sand fill) TRUMP'S STUDIO: the two wrong assumptions crossed out; the Stanford gauge; three ✗ rows; the 35-minute
//     roadmap; the camera glides to the brain model ("inside the wiring").
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { win } from "./lib/bits";
import { Chain, ListRows, Panel, TextPhone } from "./lib/beats";
import { Jess, Kai, Marco, PAL, PRESSERS, Rex } from "./lib/cast";
import { HostLive } from "./lib/host";
import { ClockBanner, Src, ease, lerp, pop } from "./lib/kit";
import { Jagged, Remote, Sparks, Strings, ricochet } from "./lib/props";
import { mkScene } from "./lib/scene";
import { BOARD, CAT_Y, CITY_W, CityStrip, Glow, HOME, HOME_W, Home, PuppetStage, STAGE, STAGE_W, STUDIO, STUDIO_W, Studio } from "./lib/sets";
import { Gauge } from "./lib/beats";
import { HandCaption, Txt } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const mid = (a: string, b: string, after = 0) => (endOf(a, after) + at(b, after)) / 2;
export const T0 = {
  six: at("It took six words"),
  text: at("Maybe it was a text"),
  coworker: at("Maybe it was a coworker"),
  partner: at("or a partner walking past"),
  colder: at("ten degrees colder"),
  nothing: at("Nothing physically touched you"),
  hand: at("Nobody raised a hand"),
  bills: at("Your bills did not change"),
  roof: at("The roof over your head"),
  yet: at("And yet, within four seconds"),
  chest: at("your chest tightened"),
  jaw: at("Your jaw locked"),
  awake: at("You lay awake at two"),
  replay: at("replaying a twelve-second"),
  tuesday: at("your entire Tuesday"),
  asleep: at("already fast asleep"),
  mood: at("You did not just have a bad mood"),
  wheel: at("You handed someone the steering wheel"),
  took: at("the most unsettling part is not"),
  effort: at("The most unsettling part is how effortlessly"),
  pressed: at("pressed one button"),
  rearr: at("rearranged your entire internal world"),
  sweat: at("without even breaking a sweat"),
  contrast: at("Now contrast that"),
  insulted: at("Someone gets insulted in public"),
  breathing: at("their breathing does not even speed up"),
  look: at("They just look back"),
  storm: at("as if a storm is raging"),
  assume: at("People look at a mind like that"),
  ice: at("born with ice in their veins"),
  stopped: at("stopped caring about everything"),
  wrong: at("Both of those assumptions"),
  advice: at("In fact, most of the advice"),
  stanford: at("There is a famous Stanford study"),
  bp: at("raises the blood pressure"),
  cold: at("Acting cold is not detachment"),
  shut: at("Shutting down is not power"),
  numb: at("Turning numb is just fear"),
  over: at("Over the next thirty-five minutes"),
  neuro: at("The actual neuroscience"),
  hooks: at("The four hidden hooks"),
  laws: at("The five evidence-backed laws"),
  deploy: at("How to deploy them"),
  price: at("the quiet social price"),
  start: at("Let's start where control"),
  wiring: at("inside the wiring of your own brain"),
};
const T = T0;
const CUT_B = mid("did not just have a bad mood.", "You handed someone");
const CUT_C = mid("without even breaking a sweat.", "Now contrast that");
const CUT_D = mid("never bothered to open.", "People look at a mind");
export const HOOK_END = endOf("inside the wiring of your own brain.") + 0.35;

const PHONE_ICON = <rect x={-14} y={-24} width={28} height={48} rx={5} fill={PAL.navy} stroke={PAL.ink} strokeWidth={1.4} />;

// ================================================================= A · the bedroom, 10:42 PM
const BED_KEYS: readonly CamKey[] = [
  [0, 1.3, 1150, 560],
  [T.yet - 0.3, 1.3, 1150, 560],
  [T.yet + 0.8, 1.55, 1000, 560],
  [T.awake - 0.4, 1.55, 1000, 560],
  [T.awake + 0.6, 1.2, 1200, 540],
];
const Bedroom: React.FC<{ readonly now: number }> = ({ now }) => {
  const late = ease(now, T.awake - 0.2, T.awake + 0.6);
  const tense = now > T.yet && now < CUT_B;
  const expr = now < T.yet ? "worried" : now < T.jaw ? "shock" : now < T.awake ? "angry" : "worried";
  const pulse = win(now, T.chest - 0.1, T.awake - 0.3, 0.2, 0.4);
  return (
    <SafeShot now={now} keys={BED_KEYS} worldW={HOME_W}>
      <Home clock={late > 0.5 ? "2:00" : "10:42"} lamp={1 - 0.6 * late}>
        {pulse > 0.01 && (
          <g opacity={pulse}>
            <circle cx={HOME.bedSit + 8} cy={905 - 1.5 * 230} r={40 + 12 * Math.abs(Math.sin(now * 6))} fill="none" stroke={PAL.bad} strokeWidth={6} opacity={0.75} />
          </g>
        )}
        <Kai x={HOME.bedSit} y={905} scale={1.5} sitting hold={PHONE_ICON} expression={expr} sweat={tense ? 2 : 0} />
      </Home>
    </SafeShot>
  );
};

/** Mini scene: Marco takes the credit at the whiteboard; Kai small and stunned. (1920×1080 viewBox) */
const CreditScene: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <rect x={-200} y={780} width={2400} height={500} fill="#c9c3b8" stroke="none" />
    <rect x={260} y={140} width={700} height={420} rx={14} fill="#fffaf0" />
    <path d="M 330 240 L 800 240 M 330 320 L 700 320 M 330 400 L 860 400" stroke="#7fb3d5" strokeWidth={12} />
    <Marco x={1150} y={1000} scale={2.1} expression="smug" leftArm={140} rightArm={16} />
    <Kai x={1650} y={1000} scale={1.9} expression="shock" />
    {now > T.coworker + 0.6 && (
      <g>
        <rect x={1050} y={60} width={420} height={120} rx={40} fill="#fffaf0" />
        <Txt x={1260} y={140} t="MY idea!" size={64} color={PAL.coral} />
      </g>
    )}
  </g>
);
/** Mini scene: Jess walks past in the hallway, a frost chip "−10°". */
const ColdScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const u = now - T.partner;
  return (
    <g>
      <rect x={-200} y={780} width={2400} height={500} fill="#c79f78" stroke="none" />
      <rect x={-200} y={-200} width={2400} height={980} fill="#c9bfe6" stroke="none" />
      <Jess x={lerp(1500, 700, Math.min(1, Math.max(0, u / 3)))} y={1000} scale={2.1} expression="angry" facing={-1} walkPhase={u * 7} />
      <Kai x={380} y={1000} scale={1.9} expression="sad" />
      {now > T.colder && (
        <g>
          <rect x={1320} y={100} width={360} height={150} rx={40} fill="#d7eef0" />
          <Txt x={1500} y={205} t="-10°" size={96} color="#2a5a9a" />
        </g>
      )}
    </g>
  );
};

const BedOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const phone = win(now, 0.15, T.coworker - 0.2, 0.4, 0.4) + win(now, T.awake + 0.4, T.tuesday - 0.2, 0.4, 0.3);
  const panels = win(now, T.coworker - 0.1, T.nothing - 0.3, 0.3, 0.4);
  const q = win(now, T.nothing - 0.1, T.yet - 0.2, 0.3, 0.4);
  const four = win(now, T.yet + 0.4, T.awake - 0.3, 0.3, 0.3);
  const replay = win(now, T.replay - 0.1, CUT_B - 0.4, 0.3, 0.3);
  const cloud = win(now, T.tuesday + 0.2, CUT_B - 0.4, 0.3, 0.3);
  return (
    <g>
      <ClockBanner now={now} at={T.text - 0.1} out={T.coworker - 0.4} time="10:42 PM" title="SIX WORDS" h={10} m={42} side="right" />
      {phone > 0.01 && (
        <g transform={`translate(${(1 - Math.min(1, phone)) * 300} 0)`}>
          <TextPhone x={1450} y={560} s={1.0} p={ease(now, 0.4, 1.9)} o={Math.min(1, phone)} from="Jess" msg="Fine. Do whatever you want then." time={now > T.awake ? "2:00" : "10:42"} rot={4} />
        </g>
      )}
      <Panel x={1020} y={70} w={820} h={440} p={panels * pop(now, T.coworker)} title="THE MEETING">
        <CreditScene now={now} />
      </Panel>
      <Panel x={1020} y={560} w={820} h={440} p={panels * pop(now, T.partner)} title="THE HALLWAY" rot={1.5}>
        <ColdScene now={now} />
      </Panel>
      {q > 0.01 && (
        <g opacity={q}>
          <rect x={1060} y={150} width={780} height={560} rx={26} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <Txt x={1450} y={230} t="WHAT ACTUALLY CHANGED?" size={46} color={PAL.navy} />
          <ListRows
            now={now}
            x={1180}
            y={340}
            gap={96}
            size={44}
            color={PAL.ink}
            rows={[
              { t: "touched you: nothing", at: T.nothing, mark: "cross" },
              { t: "hands raised: none", at: T.hand, mark: "cross" },
              { t: "your bills: same", at: T.bills, mark: "cross" },
              { t: "your roof: same", at: T.roof, mark: "cross" },
            ]}
          />
        </g>
      )}
      {four > 0.01 && (
        <g opacity={four} transform={`translate(1480 300) scale(${0.8 + 0.2 * four})`}>
          <circle r={130} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <path d={`M 0 0 L ${Math.sin(Math.min(1, (now - T.yet) / 3) * Math.PI * 2) * 95} ${-Math.cos(Math.min(1, (now - T.yet) / 3) * Math.PI * 2) * 95}`} stroke={PAL.bad} strokeWidth={8} strokeLinecap="round" />
          <circle r={12} fill={PAL.ink} />
          <rect x={-22} y={-160} width={44} height={30} rx={6} fill={PAL.navy} />
          <Txt x={0} y={200} t="4 SECONDS" size={52} color={PAL.navy} />
        </g>
      )}
      {replay > 0.01 && (
        <g opacity={replay}>
          <rect x={1180} y={150} width={560} height={110} rx={55} fill={PAL.navy} stroke={PAL.ink} strokeWidth={3} />
          <path d="M 1240 175 L 1300 205 L 1240 235 Z" fill={PAL.paper} />
          <Txt x={1500} y={225} t="REPLAY · 12 s" size={50} color={PAL.paper} />
          <path d={`M 1700 205 m -26 0 a 26 26 0 1 1 26 26`} stroke={PAL.mustard} strokeWidth={6} fill="none" transform={`rotate(${now * 220} 1700 205)`} />
        </g>
      )}
      {cloud > 0.01 && (
        <g opacity={cloud}>
          {[
            [1060, 640, 18],
            [1110, 580, 26],
          ].map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.6} />
          ))}
          <ellipse cx={1480} cy={480} rx={330} ry={190} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <Jess x={1480} y={560} scale={0.95} expression="asleep" />
          {now > T.asleep && <Txt x={1660} y={390} t="z z z" size={46} color={PAL.blue} />}
        </g>
      )}
      <HandCaption now={now} text="not just a bad mood" start={T.mood} end={T.mood + 1.4} hide={CUT_B - 0.3} x={1420} y={760} size={64} />
    </g>
  );
};
const viewBed = (now: number) => (
  <g>
    <Bedroom now={now} />
    <BedOverlay now={now} />
  </g>
);

// ================================================================= B · the puppet stage (the steering wheel)
const STAGE_KEYS: readonly CamKey[] = [
  [CUT_B, 1.08, 1200, 560],
  [T.took - 0.2, 1.0, 1200, 540],
  [T.pressed, 1.0, 1200, 540],
  [T.rearr + 0.5, 1.15, 1200, 600],
];
const KAI_CHEST = { x: STAGE.kai, y: 905 - 1.6 * 230 };
const JESS_HAND = { x: STAGE.cat[1] + 62, y: CAT_Y - 150 };
const Wheel: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <circle r={62} fill="none" stroke={PAL.ink} strokeWidth={18} />
    <circle r={62} fill="none" stroke="#5c6672" strokeWidth={12} />
    {[90, 210, 330].map((a) => (
      <path key={a} d={`M 0 0 L ${Math.cos((a * Math.PI) / 180) * 58} ${Math.sin((a * Math.PI) / 180) * 58}`} stroke="#5c6672" strokeWidth={10} strokeLinecap="round" />
    ))}
    <circle r={18} fill={PAL.mustard} stroke={PAL.ink} strokeWidth={2.4} />
  </g>
);
const StageView: React.FC<{ readonly now: number }> = ({ now }) => {
  const fly = ease(now, T.wheel + 1.2, T.wheel + 2.6);
  const strings = ease(now, T.took, T.took + 1.4);
  const press = win(now, T.pressed + 0.1, T.pressed + 0.9, 0.08, 0.3);
  const flick = now > T.rearr && now < T.sweat;
  const expr = flick ? (["shock", "angry", "sad", "worried"] as const)[Math.floor((now - T.rearr) / 0.45) % 4] : now > T.pressed ? "shock" : "worried";
  const wx = lerp(KAI_CHEST.x, JESS_HAND.x + 40, fly);
  const wy = lerp(KAI_CHEST.y + 60, JESS_HAND.y + 10, fly) - Math.sin(fly * Math.PI) * 120;
  return (
    <SafeShot now={now} keys={STAGE_KEYS} worldW={STAGE_W}>
      <PuppetStage spot={1}>
        {PRESSERS.map((P, i) => (
          <P key={i} x={STAGE.cat[i]} y={CAT_Y} scale={0.85} expression={i === 1 && now > T.sweat ? "grin" : "smug"} rightArm={i === 1 ? 50 + 18 * press : 50} rightItem={<Remote s={0.45} lit={i === 1 && now > T.pressed ? 1 : -1} />} opacity={pop(now, CUT_B + 0.2 + i * 0.12) > 0 ? 1 : 0} />
        ))}
        <Strings now={now} p={strings} from={{ x: STAGE.kai, y: 905 - 1.6 * 380 }} to={STAGE.cat.map((x) => ({ x: x + 40, y: CAT_Y - 150 }))} />
        <Kai x={STAGE.kai} y={905} scale={1.6} expression={expr} leftArm={now > T.pressed ? 40 + 80 * press : 30} rightArm={now > T.pressed ? 40 + 80 * press : 30} sweat={now > T.pressed && now < T.sweat ? 2 : 0} />
        {now > T.wheel - 0.1 && <Wheel x={wx} y={wy} s={1 - 0.35 * fly} rot={fly * 200} />}
        {now > T.wheel + 0.2 && fly < 0.4 && (
          <g opacity={1 - fly * 2.5}>
            <rect x={STAGE.kai + 90} y={KAI_CHEST.y - 120} width={420} height={64} rx={20} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.4} />
            <Txt x={STAGE.kai + 300} y={KAI_CHEST.y - 76} t="YOUR NERVOUS SYSTEM" size={30} color={PAL.navy} />
          </g>
        )}
        {press > 0.05 && <Sparks now={now} t={T.pressed + 0.15} x={JESS_HAND.x - 22} y={JESS_HAND.y + 6} c={PAL.bad} />}
      </PuppetStage>
    </SafeShot>
  );
};
const viewStage = (now: number) => (
  <g>
    <StageView now={now} />
    <HandCaption now={now} text="one button" start={T.pressed} end={T.pressed + 0.8} hide={CUT_C - 0.3} x={1500} y={1010} size={60} />
  </g>
);

// ================================================================= C · the street: the rare calm person
const STREET_FX = 2700;
const STREET_KEYS: readonly CamKey[] = [
  [CUT_C, 1.0, 2650, 540],
  [T.insulted - 0.2, 1.12, STREET_FX, 540],
  [T.storm, 1.12, STREET_FX, 540],
];
const REX_X = 2250;
const KAI_X = 3000;
const KAI_HEAD = { x: KAI_X, y: 905 - 1.5 * 318 };
const JAB1 = { start: T.insulted + 0.6, hit: T.insulted + 1.4 };
const JAB2 = { start: T.look + 0.3, hit: T.look + 1.1 };
const StreetView: React.FC<{ readonly now: number }> = ({ now }) => {
  const storm = ease(now, T.storm - 0.2, T.storm + 0.8);
  const jab = (j: { start: number; hit: number }, text: string, spin: number) => {
    const r = ricochet(now, j.start, j.hit, REX_X + 90, 905 - 1.5 * 340, KAI_HEAD.x, KAI_HEAD.y + 40, 280, spin);
    return r && r.o > 0.01 ? <Jagged x={r.x} y={r.y} t={text} rot={r.rot} o={r.o} s={r.s * 0.95} size={32} /> : null;
  };
  return (
    <SafeShot now={now} keys={STREET_KEYS} worldW={CITY_W}>
      <CityStrip>
        {storm > 0.01 && (
          <g opacity={storm}>
            <rect x={1800} y={-80} width={KAI_X - 300 - 1800} height={860} fill="#5d6fae" opacity={0.35} stroke="none" />
            <g stroke={PAL.ink} strokeWidth={2.2}>
              <path d="M 1950 230 Q 1950 140 2060 150 Q 2120 70 2240 110 Q 2340 60 2420 140 Q 2520 140 2510 230 Z" fill="#7d8597" />
            </g>
            <path d={`M 2250 240 L 2210 330 L 2260 330 L 2220 430`} stroke={PAL.mustard} strokeWidth={8} fill="none" opacity={0.5 + 0.5 * Math.abs(Math.sin(now * 9))} strokeLinejoin="round" />
            {Array.from({ length: 26 }, (_, i) => {
              const x = 1880 + ((i * 53) % (KAI_X - 330 - 1880));
              const y = 240 + ((i * 97 + now * 700) % 640);
              return <path key={i} d={`M ${x} ${y} l -10 40`} stroke="#d7eef0" strokeWidth={4} strokeLinecap="round" />;
            })}
            {/* the glass pane he never opens */}
            <rect x={KAI_X - 330} y={200} width={34} height={705} rx={10} fill="#d7eef0" opacity={0.75} stroke={PAL.ink} strokeWidth={2.2} />
            <path d={`M ${KAI_X - 322} 240 L ${KAI_X - 306} 420`} stroke="#fff" strokeWidth={5} opacity={0.8} />
          </g>
        )}
        <Rex x={REX_X} y={905} scale={1.5} expression="angry" leftArm={now > T.insulted ? 120 : 20} rightArm={20} facing={1} />
        <Kai x={KAI_X} y={905} scale={1.5} expression={now > T.look ? "neutral" : "happy"} field={ease(now, CUT_C + 0.3, CUT_C + 1.2)} fieldPulse={now} />
        {jab(JAB1, "You're a joke!", 1)}
        {jab(JAB2, "Pathetic.", -1)}
        <Sparks now={now} t={JAB1.hit} x={KAI_X - 250} y={KAI_HEAD.y + 20} />
        <Sparks now={now} t={JAB2.hit} x={KAI_X - 250} y={KAI_HEAD.y + 20} />
      </CityStrip>
    </SafeShot>
  );
};
const StreetOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const br = win(now, T.breathing, CUT_D - 0.5, 0.3, 0.4);
  return (
    <g>
      <HandCaption now={now} text="the rarest person in the room" start={T.contrast + 0.6} end={T.contrast + 2.4} hide={T.insulted + 0.4} x={960} y={140} size={64} />
      {br > 0.01 && (
        <g opacity={br}>
          <rect x={1250} y={70} width={560} height={130} rx={26} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <Txt x={1530} y={120} t="BREATHING: STEADY" size={36} color={PAL.navy} />
          <path d={Array.from({ length: 40 }, (_, i) => `${i ? "L" : "M"} ${1300 + i * 12} ${165 + Math.sin(i * 0.5 + now * 2) * 10}`).join(" ")} stroke={PAL.teal} strokeWidth={5} fill="none" />
        </g>
      )}
    </g>
  );
};
const viewStreet = (now: number) => (
  <g>
    <StreetView now={now} />
    <StreetOverlay now={now} />
  </g>
);

// ================================================================= D · Trump's studio: board + roadmap, then the brain model
const HOST_X = STUDIO.hostR;
const STUDIO_KEYS: readonly CamKey[] = [
  [CUT_D, 1.0, 2720, 540],
  [T.start - 0.1, 1.0, 2720, 540],
  [T.wiring, 1.35, 1960, 560],
];
const BX = BOARD.x + 70;
const BoardContent: React.FC<{ readonly now: number }> = ({ now }) => {
  const a = 1 - ease(now, T.advice - 0.3, T.advice + 0.1);
  const b = win(now, T.advice, T.over - 0.3, 0.3, 0.3);
  const c = ease(now, T.over - 0.1, T.over + 0.4) * (1 - ease(now, T.start - 0.3, T.start + 0.2));
  return (
    <g>
      {a > 0.01 && (
        <g opacity={a}>
          <Txt x={BOARD.x + BOARD.w / 2} y={BOARD.y + 90} t="WHAT PEOPLE ASSUME" size={54} color="#fdf6e3" />
          <ListRows
            now={now}
            x={BX + 50}
            y={BOARD.y + 230}
            gap={120}
            size={46}
            rows={[
              { t: "born with ice in their veins", at: T.ice, mark: "cross", markAt: T.wrong + 0.3 },
              { t: "stopped caring about anyone", at: T.stopped, mark: "cross", markAt: T.wrong + 0.6 },
            ]}
          />
          {now > T.wrong && <Txt x={BOARD.x + BOARD.w / 2} y={BOARD.y + 500} t="BOTH WRONG" size={64} color="#ffd75e" />}
        </g>
      )}
      {b > 0.01 && (
        <g opacity={b}>
          <Txt x={BOARD.x + BOARD.w / 2} y={BOARD.y + 90} t="'UNBOTHERED' ADVICE" size={54} color="#fdf6e3" />
          <Src x={BOARD.x + 300} y={BOARD.y + 175} t="STANFORD STUDY" p={pop(now, T.stanford)} />
          <Gauge x={BOARD.x + 300} y={BOARD.y + 380} r={110} v={0.25 + 0.6 * ease(now, T.bp, T.bp + 1.4)} label="their blood pressure" p={pop(now, T.stanford + 0.6)} />
          <ListRows
            now={now}
            x={BOARD.x + 600}
            y={BOARD.y + 220}
            gap={110}
            size={40}
            rows={[
              { t: "acting cold", at: T.cold, mark: "cross" },
              { t: "shutting down", at: T.shut, mark: "cross" },
              { t: "going numb", at: T.numb, mark: "cross" },
            ]}
          />
          {now > T.numb + 0.8 && <Txt x={BOARD.x + 790} y={BOARD.y + 540} t="= fear in darker clothes" size={36} color="#ffd75e" />}
        </g>
      )}
      {c > 0.01 && (
        <g opacity={c}>
          <Txt x={BOARD.x + BOARD.w / 2} y={BOARD.y + 90} t="THE NEXT 35 MINUTES" size={54} color="#fdf6e3" />
          <ListRows
            now={now}
            x={BX + 40}
            y={BOARD.y + 190}
            gap={84}
            size={44}
            rows={[
              { t: "1 · the neuroscience", at: T.neuro },
              { t: "2 · four hidden hooks", at: T.hooks },
              { t: "3 · five laws", at: T.laws },
              { t: "4 · real-world conflicts", at: T.deploy },
              { t: "5 · the quiet price", at: T.price },
            ]}
          />
        </g>
      )}
    </g>
  );
};
const StudioView: React.FC<{ readonly now: number }> = ({ now }) => {
  const glow = ease(now, T.start, T.wiring + 0.4);
  return (
    <SafeShot now={now} keys={STUDIO_KEYS} worldW={STUDIO_W}>
      <Studio>
        <BoardContent now={now} />
        {glow > 0.01 && <Glow x={STUDIO.model} y={905 - 440} r={260} o={0.6 * glow} c="#ffd1dc" />}
        <Kai x={STUDIO.model + 350} y={905} scale={1.5} expression={now > T.cold && now < T.over ? "worried" : "neutral"} field={0.5 * ease(now, CUT_D, CUT_D + 0.6) * (1 - ease(now, T.advice, T.advice + 0.6))} fieldPulse={now} />
        <HostLive now={now} x={HOST_X} y={905} scale={0.68} pose="free" leftArm={20} rightArm={115} pointer="point" facing={-1} mood={now > T.wrong && now < T.advice ? "surprised" : "happy"} />
      </Studio>
    </SafeShot>
  );
};
const viewStudio = (now: number) => <StudioView now={now} />;

const HookBody: React.FC<{ readonly now: number }> = ({ now }) => (
  <Chain
    now={now}
    steps={[
      { until: CUT_B, view: viewBed, fill: { color: "#d1495b", x: 760, y: 560 } },
      { until: CUT_C, view: viewStage, fill: { color: PAL.teal, x: 960, y: 520 } },
      { until: CUT_D, view: viewStreet, fill: { color: PAL.sand, x: 960, y: 160 } },
      { until: HOOK_END + 999, view: viewStudio },
    ]}
  />
);
export const HOOK_SCENES = [mkScene("Hook", 0, HOOK_END, HookBody)];

const t = (a: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at: a, name, ...(gain !== undefined ? { gain } : {}) });
export const HOOK_SFX: SfxCue[] = [
  t(0.1, "phone-buzz"),
  t(0.45, "whoosh-soft"),
  t(T.text - 0.1, "clock-tick"),
  t(T.coworker, "swipe"),
  t(T.coworker + 0.6, "pop"),
  t(T.partner, "swipe"),
  t(T.colder, "pop-small"),
  t(T.nothing - 0.1, "whoosh-soft"),
  t(T.nothing + 0.2, "click"),
  t(T.hand + 0.1, "click"),
  t(T.bills + 0.1, "click"),
  t(T.roof + 0.1, "click"),
  t(T.yet + 0.4, "clock-tick"),
  t(T.chest, "heartbeat"),
  t(T.awake + 0.3, "whoosh-soft"),
  t(T.replay, "pop-small"),
  t(T.tuesday + 0.2, "pop"),
  t(T.mood, "marker"),
  t(CUT_B - 0.6, "whoosh"),
  t(T.wheel + 1.2, "whoosh-soft"),
  t(T.took, "swipe"),
  t(T.pressed + 0.15, "click"),
  t(T.rearr, "boing"),
  t(CUT_C - 0.6, "whoosh"),
  t(JAB1.start, "whoosh-soft"),
  t(JAB1.hit, "pop"),
  t(T.breathing, "ding"),
  t(JAB2.hit, "pop-small"),
  t(T.storm, "sparkle-twinkle"),
  t(CUT_D - 0.6, "whoosh"),
  t(T.ice, "marker"),
  t(T.stopped, "marker"),
  t(T.wrong + 0.3, "pop"),
  t(T.wrong + 0.6, "pop"),
  t(T.stanford, "swipe"),
  t(T.bp, "squeak"),
  t(T.cold, "pop-small"),
  t(T.shut, "pop-small"),
  t(T.numb, "pop-small"),
  t(T.over, "swipe"),
  t(T.neuro, "click"),
  t(T.hooks, "click"),
  t(T.laws, "click"),
  t(T.deploy, "click"),
  t(T.price, "click"),
  t(T.start + 0.2, "whoosh-soft"),
  t(T.wiring, "heavenly-shimmer"),
];
