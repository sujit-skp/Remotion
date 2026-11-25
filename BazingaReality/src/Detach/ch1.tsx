// Story 13 · ACT I — THE WIRING (SEG 1–3), HOOK_END → "…the space right after the ping."
//  A  TRUMP'S STUDIO (continues from the hook on the brain model): "the lie" on the board (smarter / tougher / more mature
//     ✗) → Cyberball on the big screen (2003 · Science; Lieberman's real photo first, Eisenberger + Williams name chips): the
//     ball passes to everyone, then never to the participant; "no screaming · no insults · no stakes" → the dACC lights on
//     the brain model → the one inbox: every social hurt lands in the PAIN ALARM.
//  B  (dive into the brain model) THE BRAIN MAP: LeDoux (name tag; no free photo) → a trigger enters the thalamus → the
//     LOW ROAD flashes red to Amy in milliseconds (fight / defend / freeze; adrenaline + cortisol) → the HIGH ROAD climbs
//     slowly to Pat (sensory + prefrontal cortex: weigh evidence, spot manipulation, bigger picture) → the body is already
//     primed (stomach, vision, mouth) before Pat finishes.
//  C  (coral fill) THE PUPPET STAGE: the universal remote (buttons light on their words), a copy into every presser's hand;
//     Gary sighs → GUILT, Jess goes cold → ABANDONMENT, Rex types → STATUS; no logic needed; the calm Kai still gets the
//     ping, and the gap after it opens.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { HOOK_END } from "./hook";
import { win } from "./lib/bits";
import { Chain, ListRows } from "./lib/beats";
import { Amy, Kai, NameTag, PAL, PRESSERS, Pat, Scientist } from "./lib/cast";
import { HostLive } from "./lib/host";
import { Src, clamp01, ease, lerp, pop } from "./lib/kit";
import { BigRemote, Jagged, Remote, Sparks, Strings } from "./lib/props";
import { mkScene } from "./lib/scene";
import { BOARD, BrainMap, CAT_Y, Glow, HIGH_ROAD, MAP, MAP_W, PuppetStage, SCREEN, STAGE, STAGE_W, STUDIO, STUDIO_W, Studio } from "./lib/sets";
import { HeadDive } from "./lib/transitions";
import { HandCaption, LabCard, PersonIntro, Txt } from "./lib/ui";
import { CamKey, SafeShot, circleOnScreen } from "./lib/view";
import { at, endOf } from "./lib/words";

const A0 = HOOK_END - 1;
const mid = (a: string, b: string) => (endOf(a, A0) + at(b, A0)) / 2;
export const T1 = {
  before: at("Before you can detach", A0),
  lie: at("The lie is that", A0),
  smarter: at("smarter, tougher", A0),
  hardware: at("That is not how human hardware works", A0),
  y2003: at("In 2003, neuroscientists", A0),
  lieb: at("Matthew Lieberman", A0),
  science: at("in the journal Science", A0),
  scanner: at("They placed participants", A0),
  cyber: at("called Cyberball", A0),
  first: at("For the first few rounds", A0),
  then: at("Then, without warning", A0),
  tossed: at("They just tossed it", A0),
  noScream: at("No screaming", A0),
  noInsult: at("No insults", A0),
  noStakes: at("No real-world stakes", A0),
  yet: at("Yet when the researchers looked", A0),
  excluded: at("The moment participants were excluded", A0),
  dacc: at("dorsal anterior cingulate", A0),
  fired: at("fired sharply", A0),
  inbox: at("did not evolve a separate", A0),
  onRead: at("leaves you on read", A0),
  snaps: at("snaps at you in a meeting", A0),
  withdraws: at("withdraws affection", A0),
  valid: at("statistically valid", A0),
  pain: at("It fires the pain circuit first", A0),
  faster: at("And it gets even faster", A0),
  y1996: at("In 1996, neuroscientist", A0),
  ledoux: at("Joseph LeDoux", A0),
  trigger: at("When an emotional trigger hits", A0),
  thal: at("called the thalamus", A0),
  split: at("it splits into two tracks", A0),
  low: at("The Low Road is a dirty", A0),
  amyg: at("straight to the amygdala", A0),
  ms: at("It takes milliseconds", A0),
  flood: at("Its only job is to flood", A0),
  fight: at("so you fight back", A0),
  defend: at("defend yourself", A0),
  freeze: at("or freeze", A0),
  high: at("Meanwhile, the High Road", A0),
  pfc: at("your prefrontal cortex", A0),
  weigh: at("It can weigh evidence", A0),
  spot: at("spot manipulation", A0),
  bigger: at("see the bigger picture", A0),
  slower: at("The problem is that the High Road is slower", A0),
  byTime: at("By the time your rational mind", A0),
  stomach: at("tightened your stomach", A0),
  vision: at("narrowed your vision", A0),
  mouth: at("primed your mouth", A0),
  regret: at("twenty minutes later", A0),
  plain: at("Now think about what that means", A0),
  remote: at("like a universal remote control", A0),
  insec: at("Every unexamined insecurity", A0),
  liked: at("need to be liked", A0),
  foolish: at("fear of looking foolish", A0),
  fair: at("wound around fairness", A0),
  copy: at("you hand a copy of that remote", A0),
  boss: at("Your boss wants you", A0),
  guilt: at("press the Guilt button", A0),
  partner: at("A toxic partner wants", A0),
  aband: at("press the Abandonment button", A0),
  troll: at("An internet troll wants", A0),
  status: at("press the Status button", A0),
  tragedy: at("And here is the quiet tragedy", A0),
  logic: at("they do not need logic", A0),
  right: at("They do not even need to be right", A0),
  press: at("All they have to do is press", A0),
  removed: at("The unbothered mind is not a brain", A0),
  ping: at("micro-second ping", A0),
  space: at("the space right after the ping", A0),
};
const T = T1;
const DIVE = { start: endOf("It fires the pain circuit first and asks questions later.", A0) + 0.1, dur: 1.2 };
const CUT_C = mid("something you will regret twenty minutes later.", "Now think about what that means");
export const CH1_END = endOf("the space right after the ping.", A0) + 0.3;

// ================================================================= A · the studio: the lie, Cyberball, the dACC
const STUDIO_KEYS: readonly CamKey[] = [
  [A0, 1.35, 1960, 560],
  [T.before + 1.2, 1.35, 1960, 560],
  [T.lie, 1.0, 2720, 540],
  [T.hardware + 0.6, 1.0, 2720, 540],
  [T.y2003 - 0.2, 1.0, 960, 540],
  [T.yet - 0.3, 1.0, 960, 540],
  [T.dacc - 0.2, 1.4, 1880, 560],
  [T.fired + 1.0, 1.4, 1880, 560],
  [T.inbox, 1.0, 2720, 540],
  [T.pain + 0.4, 1.0, 2720, 540],
  [DIVE.start, 1.5, 1910, 470],
];
const MODEL = { x: STUDIO.model, y: 905 - 440, r: 140 };
const DACC = { x: STUDIO.model + 10, y: 905 - 490 };

/** The Cyberball game on the big screen: three players; the ball goes round, then never to "you" (bottom). */
const Cyberball: React.FC<{ readonly now: number }> = ({ now }) => {
  const P = [
    { x: SCREEN.x + 300, y: SCREEN.y + 230, label: "PLAYER 1" },
    { x: SCREEN.x + 900, y: SCREEN.y + 230, label: "PLAYER 2" },
    { x: SCREEN.x + 600, y: SCREEN.y + 520, label: "YOU" },
  ];
  const excluded = now > T.then + 0.3;
  const seq = excluded ? [0, 1] : [0, 1, 2, 0, 2, 1, 2];
  const hop = 0.9;
  const t0 = excluded ? T.then + 0.3 : T.first - 0.3;
  const k = Math.max(0, now - t0) / hop;
  const i = Math.floor(k);
  const a = P[seq[i % seq.length]];
  const b = P[seq[(i + 1) % seq.length]];
  const f = k - i;
  const bx = lerp(a.x, b.x, f);
  const by = lerp(a.y, b.y, f) - Math.sin(f * Math.PI) * 90;
  const sad = excluded && now > T.tossed;
  const show = ease(now, T.scanner, T.cyber + 0.2);
  if (show <= 0.01) return null;
  return (
    <g opacity={show}>
      <Txt x={SCREEN.x + SCREEN.w / 2} y={SCREEN.y + 70} t="CYBERBALL" size={54} color={PAL.navy} />
      {P.map((p, j) => (
        <g key={p.label} stroke={PAL.ink} strokeWidth={2.4}>
          <circle cx={p.x} cy={p.y - 70} r={34} fill={j === 2 ? "#ffd75e" : "#d7eef0"} />
          <path d={`M ${p.x - 38} ${p.y + 40} L ${p.x - 30} ${p.y - 30} Q ${p.x} ${p.y - 44} ${p.x + 30} ${p.y - 30} L ${p.x + 38} ${p.y + 40} Z`} fill={j === 2 ? PAL.orange : PAL.sky} />
          {j === 2 && sad ? <path d={`M ${p.x - 12} ${p.y - 56} Q ${p.x} ${p.y - 66} ${p.x + 12} ${p.y - 56}`} fill="none" /> : <path d={`M ${p.x - 12} ${p.y - 62} Q ${p.x} ${p.y - 52} ${p.x + 12} ${p.y - 62}`} fill="none" />}
          <circle cx={p.x - 11} cy={p.y - 76} r={3.5} fill={PAL.ink} stroke="none" />
          <circle cx={p.x + 11} cy={p.y - 76} r={3.5} fill={PAL.ink} stroke="none" />
          <Txt x={p.x} y={p.y + 86} t={p.label} size={30} color={j === 2 ? PAL.coral : PAL.navy} />
        </g>
      ))}
      {now > t0 && <circle cx={bx} cy={by - 40} r={20} fill="#fffaf0" stroke={PAL.ink} strokeWidth={2.6} />}
    </g>
  );
};
const ScreenContent: React.FC<{ readonly now: number }> = ({ now }) => {
  const card = win(now, T.y2003 - 0.1, T.scanner, 0.3, 0.4);
  const stakes = win(now, T.noScream, T.yet + 0.4, 0.2, 0.4);
  return (
    <g>
      {card > 0.01 && (
        <g opacity={card}>
          <LabCard x={SCREEN.x + SCREEN.w / 2} y={SCREEN.y + 90} badge="2003 · THE JOURNAL SCIENCE" title="Eisenberger · Lieberman · Williams" line="an f-MRI study of being left out" w={1080} accent={PAL.teal} />
          <Src x={SCREEN.x + SCREEN.w / 2} y={SCREEN.y + 450} t="Eisenberger, Lieberman & Williams · Science · 2003" p={pop(now, T.science)} />
        </g>
      )}
      <Cyberball now={now} />
      {stakes > 0.01 && (
        <g opacity={stakes}>
          <rect x={SCREEN.x + 760} y={SCREEN.y + 380} width={420} height={250} rx={22} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.6} />
          <ListRows
            now={now}
            x={SCREEN.x + 850}
            y={SCREEN.y + 450}
            gap={74}
            size={36}
            color={PAL.ink}
            rows={[
              { t: "no screaming", at: T.noScream, mark: "cross" },
              { t: "no insults", at: T.noInsult, mark: "cross" },
              { t: "no stakes", at: T.noStakes, mark: "cross" },
            ]}
          />
        </g>
      )}
    </g>
  );
};
const BoardContent: React.FC<{ readonly now: number }> = ({ now }) => {
  const a = win(now, T.lie - 0.2, T.y2003 - 0.4, 0.3, 0.4);
  const b = ease(now, T.inbox - 0.2, T.inbox + 0.3);
  const x0 = BOARD.x + BOARD.w / 2;
  return (
    <g>
      {a > 0.01 && (
        <g opacity={a}>
          <Txt x={x0} y={BOARD.y + 90} t="THE LIE" size={58} color="#fdf6e3" />
          <ListRows
            now={now}
            x={BOARD.x + 200}
            y={BOARD.y + 210}
            gap={92}
            size={44}
            rows={[
              { t: "if I were smarter…", at: T.smarter, mark: "cross", markAt: T.hardware },
              { t: "if I were tougher…", at: T.smarter + 0.45, mark: "cross", markAt: T.hardware + 0.25 },
              { t: "if I were more mature…", at: T.smarter + 0.9, mark: "cross", markAt: T.hardware + 0.5 },
            ]}
          />
          {now > T.hardware && <Txt x={x0} y={BOARD.y + 520} t="NOT HOW HUMANS ARE BUILT" size={44} color="#ffd75e" />}
        </g>
      )}
      {b > 0.01 && (
        <g opacity={b}>
          <Txt x={x0} y={BOARD.y + 90} t="ONE INBOX" size={58} color="#fdf6e3" />
          {[
            { t: "left on read", at: T.onRead },
            { t: "snapped at", at: T.snaps },
            { t: "affection withdrawn", at: T.withdraws },
          ].map((r, i) => {
            const p = pop(now, r.at);
            const slide = ease(now, r.at + 0.5, r.at + 1.3);
            if (p <= 0.01) return null;
            const y = BOARD.y + 200 + i * 86;
            return (
              <g key={r.t} opacity={clamp01(p * 1.6) * (1 - 0.35 * slide)}>
                <rect x={BOARD.x + 60 + slide * 40} y={y - 40} width={420} height={62} rx={14} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.4} />
                <Txt x={BOARD.x + 270 + slide * 40} y={y + 4} t={r.t} size={34} color={PAL.navy} />
                <path d={`M ${BOARD.x + 500} ${y - 10} L ${BOARD.x + 640} ${BOARD.y + 330}`} stroke="#ffd75e" strokeWidth={5} opacity={slide} strokeDasharray="14 10" />
              </g>
            );
          })}
          <g opacity={pop(now, T.onRead + 0.6) > 0 ? 1 : 0}>
            <rect x={BOARD.x + 650} y={BOARD.y + 240} width={380} height={180} rx={22} fill={PAL.bad} stroke={PAL.ink} strokeWidth={3} />
            <Txt x={BOARD.x + 840} y={BOARD.y + 320} t="PAIN" size={56} color={PAL.paper} />
            <Txt x={BOARD.x + 840} y={BOARD.y + 380} t="ALARM" size={56} color={PAL.paper} />
          </g>
          {now > T.valid && <Txt x={x0} y={BOARD.y + 530} t="no 'is this statistically valid?'" size={36} color="#ffd75e" />}
        </g>
      )}
    </g>
  );
};
const StudioView: React.FC<{ readonly now: number }> = ({ now }) => {
  const dacc = ease(now, T.dacc, T.fired + 0.3) * (1 - ease(now, T.inbox - 0.6, T.inbox - 0.1));
  const glow = 1 - ease(now, T.before + 1, T.before + 2);
  return (
    <SafeShot now={now} keys={STUDIO_KEYS} worldW={STUDIO_W}>
      <Studio>
        <ScreenContent now={now} />
        <BoardContent now={now} />
        {glow > 0.01 && <Glow x={MODEL.x} y={MODEL.y} r={260} o={0.6 * glow} c="#ffd1dc" />}
        {dacc > 0.01 && (
          <g opacity={dacc}>
            <Glow x={DACC.x} y={DACC.y} r={90} o={0.9} c="#ff5a3c" />
            <circle cx={DACC.x} cy={DACC.y} r={22 + 4 * Math.sin(now * 10)} fill="#ff5a3c" stroke={PAL.ink} strokeWidth={2.2} />
            <rect x={DACC.x - 220} y={DACC.y - 170} width={190} height={60} rx={16} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.4} />
            <Txt x={DACC.x - 125} y={DACC.y - 128} t="dACC" size={40} color={PAL.bad} />
            <path d={`M ${DACC.x - 60} ${DACC.y - 110} L ${DACC.x - 16} ${DACC.y - 20}`} stroke={PAL.ink} strokeWidth={3} />
          </g>
        )}
        <Kai x={STUDIO.model + 350} y={905} scale={1.5} expression={now > T.excluded && now < T.inbox ? "worried" : "neutral"} />
        <HostLive now={now} x={now < T.y2003 - 0.3 || now > T.inbox - 0.3 ? STUDIO.hostR : STUDIO.hostL} y={905} scale={0.68} pose="free" leftArm={20} rightArm={115} pointer="point" facing={now < T.y2003 - 0.3 || now > T.inbox - 0.3 ? -1 : -1} mood={now > T.excluded && now < T.inbox ? "worried" : "happy"} />
      </Studio>
    </SafeShot>
  );
};
const StudioOverlay: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <HandCaption now={now} text="the lie that keeps you blaming yourself" start={T.before + 0.6} end={T.before + 3} hide={T.lie - 0.1} x={960} y={110} size={58} />
    <PersonIntro now={now} at={T.lieb - 0.1} dur={2.8} src="detach/lieberman.jpg" name="MATTHEW LIEBERMAN" sub="neuroscientist, UCLA" credit="Photo: TEDx StLouis, CC BY 2.0, via Wikimedia Commons" />
    <HandCaption now={now} text="pain circuit first, questions later" start={T.pain} end={T.pain + 1.6} hide={DIVE.start + 0.2} x={960} y={1010} size={56} light={false} />
  </g>
);
const viewStudio = (now: number) => (
  <g>
    <StudioView now={now} />
    <StudioOverlay now={now} />
  </g>
);

// ================================================================= B · the brain map: low road / high road
const MAP_KEYS: readonly CamKey[] = [[DIVE.start, 1.0, 960, 540]];
const lowP = (now: number) => ease(now, T.low + 0.6, T.low + 1.0);
const highP = (now: number) => ease(now, T.high + 0.3, T.byTime + 1.5);
/** a point along the high road path (approximate polyline of HIGH_ROAD's control points, for the slow car) */
const HIGH_PTS = [
  [360, 755],
  [700, 640],
  [1080, 505],
  [1300, 420],
  [1380, 365],
  [1460, 330],
  [1480, 340],
] as const;
const along = (k: number) => {
  const n = HIGH_PTS.length - 1;
  const f = Math.min(n - 1e-6, Math.max(0, k * n));
  const i = Math.floor(f);
  const u = f - i;
  return { x: lerp(HIGH_PTS[i][0], HIGH_PTS[i + 1][0], u), y: lerp(HIGH_PTS[i][1], HIGH_PTS[i + 1][1], u) };
};
const MapView: React.FC<{ readonly now: number }> = ({ now }) => {
  const low = lowP(now);
  const high = highP(now);
  const alarm = now > T.amyg;
  const trig = ease(now, T.trigger + 0.3, T.thal + 0.3);
  const ledoux = win(now, T.ledoux - 0.3, T.trigger + 0.2, 0.3, 0.4);
  const body = [
    { t: "stomach: tight", at: T.stomach },
    { t: "vision: narrow", at: T.vision },
    { t: "mouth: loaded", at: T.mouth },
  ];
  const car = along(high);
  return (
    <SafeShot now={now} keys={MAP_KEYS} worldW={MAP_W}>
      <BrainMap low={low} high={high}>
        {now > T.split && now < T.low + 0.6 && (
          <g opacity={0.5 + 0.5 * Math.abs(Math.sin(now * 8))}>
            <path d={HIGH_ROAD} fill="none" stroke="#ffd75e" strokeWidth={8} strokeDasharray="20 16" />
            <path d={`M 380 ${905 - 60} L 740 ${905 - 60}`} stroke="#ffd75e" strokeWidth={8} strokeDasharray="20 16" />
          </g>
        )}
        {trig > 0.01 && trig < 0.99 && <Jagged x={lerp(-60, MAP.thal, trig)} y={lerp(300, 905 - 160, trig)} t="!" s={0.7} size={40} />}
        {now > T.thal && <Glow x={MAP.thal} y={905 - 160} r={180} o={0.6 * win(now, T.thal, T.high, 0.2, 0.6)} c="#ffd75e" />}
        <Amy x={MAP.amyStand} y={905} s={1.1} mood={alarm ? "alarm" : "calm"} light={alarm ? 0.6 + 0.4 * Math.abs(Math.sin(now * 7)) : 0} arms={alarm ? 70 : 20} />
        <Pat x={MAP.pat + 230} y={MAP.patY + 4} s={0.9} mood={now > T.weigh && now < T.slower ? "busy" : "calm"} />
        {/* the slow car on the high road */}
        {high > 0.01 && high < 0.999 && (
          <g transform={`translate(${car.x} ${car.y - 34})`}>
            <rect x={-34} y={-20} width={68} height={34} rx={10} fill={PAL.blue} stroke={PAL.ink} strokeWidth={2.2} />
            <circle cx={-18} cy={16} r={9} fill={PAL.ink} />
            <circle cx={18} cy={16} r={9} fill={PAL.ink} />
          </g>
        )}
        {ledoux > 0.01 && (
          <g opacity={ledoux}>
            <Scientist who="ledoux" x={1250} y={905} scale={1.3} expression="happy" leftArm={20} rightArm={60} />
            <NameTag x={1250} y={905 - 1.3 * 470} name="JOSEPH LEDOUX" sub="neuroscientist · 1996" />
          </g>
        )}
        {/* fight / defend / freeze around Amy */}
        {[
          { t: "FIGHT", at: T.fight, dx: -230, dy: -330 },
          { t: "DEFEND", at: T.defend, dx: 0, dy: -400 },
          { t: "FREEZE", at: T.freeze, dx: 230, dy: -330 },
        ].map((c) =>
          pop(now, c.at) > 0.01 && now < T.high + 0.5 ? (
            <g key={c.t} opacity={clamp01(pop(now, c.at) * 1.6) * (1 - ease(now, T.high, T.high + 0.5))}>
              <rect x={MAP.amyStand + c.dx - 100} y={905 + c.dy - 40} width={200} height={62} rx={18} fill={PAL.bad} stroke={PAL.ink} strokeWidth={2.4} />
              <Txt x={MAP.amyStand + c.dx} y={905 + c.dy + 4} t={c.t} size={36} color={PAL.paper} />
            </g>
          ) : null,
        )}
        {/* the body is primed before Pat finishes */}
        {body.map((c, i) =>
          pop(now, c.at) > 0.01 ? (
            <g key={c.t} opacity={clamp01(pop(now, c.at) * 1.6) * (1 - ease(now, CUT_C - 0.6, CUT_C - 0.2))}>
              <rect x={60} y={120 + i * 84} width={360} height={64} rx={18} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.4} />
              <Txt x={240} y={164 + i * 84} t={c.t} size={34} color={PAL.bad} />
            </g>
          ) : null,
        )}
      </BrainMap>
    </SafeShot>
  );
};
const MapOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const ms = win(now, T.ms, T.flood + 1.5, 0.2, 0.4);
  const chem = win(now, T.flood + 0.4, T.high, 0.3, 0.4);
  const traits = [
    { t: "weighs evidence", at: T.weigh },
    { t: "spots manipulation", at: T.spot },
    { t: "sees the big picture", at: T.bigger },
  ];
  return (
    <g>
      {ms > 0.01 && (
        <g opacity={ms}>
          <rect x={430} y={500} width={330} height={70} rx={20} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.4} />
          <Txt x={595} y={548} t="milliseconds" size={40} color={PAL.bad} />
        </g>
      )}
      {chem > 0.01 && (
        <g opacity={chem}>
          {["adrenaline", "cortisol"].map((c, i) => (
            <g key={c}>
              <path d={`M ${1150 + i * 260} ${880} q -22 -40 0 -70 q 22 30 0 70 Z`} fill="#e63c2a" stroke={PAL.ink} strokeWidth={2.2} />
              <Txt x={1150 + i * 260} y={960} t={c} size={34} color={PAL.bad} />
            </g>
          ))}
        </g>
      )}
      {traits.map((c, i) =>
        pop(now, c.at) > 0.01 ? (
          <g key={c.t} opacity={clamp01(pop(now, c.at) * 1.6) * (1 - ease(now, T.byTime, T.byTime + 0.5))}>
            <rect x={1080} y={510 + i * 80} width={400} height={60} rx={18} fill="#d7eef0" stroke={PAL.ink} strokeWidth={2.4} />
            <Txt x={1280} y={552 + i * 80} t={c.t} size={34} color="#2a5a9a" />
          </g>
        ) : null,
      )}
      {now > T.slower && now < T.byTime + 0.6 && <HandCaption now={now} text="slower" start={T.slower + 0.8} end={T.slower + 1.4} hide={T.byTime + 0.4} x={1150} y={330} size={64} light={false} />}
      <HandCaption now={now} text="…regret it twenty minutes later" start={T.regret - 0.6} end={T.regret + 0.6} hide={CUT_C - 0.3} x={1300} y={1010} size={52} light={false} />
    </g>
  );
};
const viewMap = (now: number) => (
  <g>
    <MapView now={now} />
    <MapOverlay now={now} />
  </g>
);
const viewDive = (now: number) => {
  if (now < DIVE.start) return viewStudio(now);
  const head = circleOnScreen(STUDIO_KEYS, now, MODEL, STUDIO_W);
  return <HeadDive now={now} start={DIVE.start} dur={DIVE.dur} head={head} outside={<StudioView now={now} />} inside={<MapView now={now} />} />;
};
const viewMapAfter = (now: number) => (now < DIVE.start + DIVE.dur ? viewDive(now) : viewMap(now));

// ================================================================= C · the puppet stage: the universal remote
const STAGE_KEYS: readonly CamKey[] = [
  [CUT_C, 1.0, 1200, 540],
  [T.boss - 0.2, 1.0, 1200, 540],
  [T.removed - 0.3, 1.0, 1200, 540],
  [T.removed + 0.8, 1.2, 1200, 600],
];
const LABELS = ["INSECURITY", "BE LIKED", "LOOK FOOLISH", "FAIRNESS", "GUILT", "ABANDONMENT", "STATUS"];
const litAt = (now: number) => {
  const marks = [T.insec, T.liked, T.foolish, T.fair, T.guilt, T.aband, T.status];
  let lit = -1;
  marks.forEach((m, i) => {
    if (now >= m && now < m + 1.6) lit = i;
  });
  return lit;
};
const PRESS = [
  { who: 0, at: T.guilt },
  { who: 1, at: T.aband },
  { who: 2, at: T.status },
];
const StageView: React.FC<{ readonly now: number }> = ({ now }) => {
  const copies = ease(now, T.copy + 0.3, T.copy + 1.2);
  const strings = ease(now, T.tragedy, T.tragedy + 1.2) * (1 - ease(now, T.removed, T.removed + 0.8));
  const jolt = Math.max(0, ...PRESS.map((p) => win(now, p.at + 0.1, p.at + 0.8, 0.08, 0.3)), win(now, T.press + 0.5, T.press + 1.3, 0.08, 0.3));
  const calm = ease(now, T.removed, T.removed + 0.8);
  const ping = win(now, T.ping, T.ping + 0.4, 0.05, 0.3);
  const gap = ease(now, T.space - 0.2, T.space + 0.8);
  return (
    <SafeShot now={now} keys={STAGE_KEYS} worldW={STAGE_W}>
      <PuppetStage spot={1}>
        {PRESSERS.map((P, i) => {
          const active = PRESS.find((p) => p.who === i);
          const pr = active ? win(now, active.at - 0.2, active.at + 0.9, 0.1, 0.3) : 0;
          const spot = active ? win(now, active.at - 2.4, active.at + 1.4, 0.3, 0.4) : 0;
          return (
            <g key={i} opacity={ease(now, T.copy, T.copy + 0.6)}>
              {spot > 0.01 && <Glow x={STAGE.cat[i]} y={CAT_Y - 160} r={200} o={0.7 * spot} c="#fff6d6" />}
              <P x={STAGE.cat[i]} y={CAT_Y} scale={0.85} expression={pr > 0.3 ? "grin" : "smug"} rightArm={50 + 25 * pr} leftArm={i === 0 && now > T.boss && now < T.guilt + 1 ? 60 : 14} rightItem={copies > 0.5 ? <Remote s={0.45} lit={pr > 0.3 ? 1 : -1} /> : undefined} />
            </g>
          );
        })}
        <Strings now={now} p={strings} from={{ x: STAGE.kai, y: 905 - 1.6 * 380 }} to={STAGE.cat.map((x) => ({ x: x + 40, y: CAT_Y - 150 }))} />
        <Kai x={STAGE.kai} y={905} scale={1.6} expression={calm > 0.5 ? (ping > 0.3 ? "shock" : "neutral") : jolt > 0.2 ? "shock" : "worried"} leftArm={30 + 70 * jolt} rightArm={30 + 70 * jolt} field={calm} fieldPulse={now} />
        {ping > 0.01 && <Sparks now={now} t={T.ping} x={STAGE.kai + 60} y={905 - 1.6 * 360} c={PAL.bad} />}
        {gap > 0.01 && (
          <g opacity={gap}>
            <path d={`M ${STAGE.kai + 330} ${905 - 640} L ${STAGE.kai + 330} ${905 - 600} L ${STAGE.kai + 330 + 260 * gap} ${905 - 600} L ${STAGE.kai + 330 + 260 * gap} ${905 - 640}`} stroke={PAL.teal} strokeWidth={8} fill="none" strokeLinejoin="round" />
            <Txt x={STAGE.kai + 330 + 130 * gap} y={905 - 540} t="THE SPACE" size={44} color={PAL.teal} />
            <Txt x={STAGE.kai + 330 + 130 * gap} y={905 - 490} t="after the ping" size={34} color={PAL.navy} />
          </g>
        )}
      </PuppetStage>
    </SafeShot>
  );
};
const StageOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const r = win(now, T.remote - 0.2, T.copy, 0.4, 0.4);
  const r2 = win(now, T.copy + 0.3, T.removed - 0.3, 0.4, 0.5);
  const marks = [T.insec, T.liked, T.foolish, T.fair, T.guilt, T.aband, T.status];
  const shown = LABELS.map((_, i) => ease(now, marks[i] - 0.1, marks[i] + 0.3));
  const lit = litAt(now);
  const noLogic = win(now, T.logic, T.removed - 0.3, 0.3, 0.3);
  return (
    <g>
      {r > 0.01 && (
        <g opacity={r} transform={`translate(${(1 - r) * 200} 0)`}>
          <BigRemote x={1640} y={560} s={0.88} labels={LABELS} lit={lit} shown={shown} rot={4} />
        </g>
      )}
      {r2 > 0.01 && (
        <g opacity={r2}>
          <BigRemote x={1640} y={690} s={0.95} labels={LABELS.slice(4)} lit={lit >= 4 ? lit - 4 : -1} shown={shown.slice(4)} rot={3} />
        </g>
      )}
      {noLogic > 0.01 && (
        <g opacity={noLogic}>
          <rect x={90} y={460} width={430} height={180} rx={24} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <ListRows
            now={now}
            x={150}
            y={530}
            gap={72}
            size={38}
            color={PAL.ink}
            rows={[
              { t: "logic needed", at: T.logic, mark: "cross" },
              { t: "being right", at: T.right, mark: "cross" },
            ]}
          />
        </g>
      )}
    </g>
  );
};
const viewStage = (now: number) => (
  <g>
    <StageView now={now} />
    <StageOverlay now={now} />
  </g>
);

const Body: React.FC<{ readonly now: number }> = ({ now }) => (
  <Chain
    now={now}
    steps={[
      { until: CUT_C, view: viewMapAfter, fill: { color: "#d1495b", x: 960, y: 140 } },
      { until: CH1_END + 999, view: viewStage },
    ]}
  />
);
export const CH1_SCENES = [mkScene("Act1-Wiring", HOOK_END, CH1_END, Body)];

const t = (a: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at: a, name, ...(gain !== undefined ? { gain } : {}) });
export const CH1_SFX: SfxCue[] = [
  t(T.lie, "whoosh-soft"),
  t(T.smarter, "marker"),
  t(T.smarter + 0.45, "marker"),
  t(T.smarter + 0.9, "marker"),
  t(T.hardware, "pop"),
  t(T.y2003 - 0.2, "whoosh"),
  t(T.lieb - 0.1, "camera-shutter"),
  t(T.science, "pop-small"),
  t(T.cyber, "ding"),
  t(T.first - 0.3, "boing"),
  t(T.then + 0.3, "squeak"),
  t(T.noScream, "click"),
  t(T.noInsult, "click"),
  t(T.noStakes, "click"),
  t(T.dacc - 0.2, "whoosh-soft"),
  t(T.fired, "neuron-zap"),
  t(T.inbox, "swipe"),
  t(T.onRead, "notification"),
  t(T.snaps, "pop-small"),
  t(T.withdraws, "pop-small"),
  t(T.onRead + 0.6, "pop"),
  t(T.pain, "marker"),
  t(DIVE.start + 0.1, "whoosh"),
  t(T.ledoux, "pop-small"),
  t(T.trigger + 0.3, "whoosh-soft"),
  t(T.thal + 0.2, "ding"),
  t(T.split, "click"),
  t(T.low + 0.6, "whoosh"),
  t(T.amyg, "neuron-zap"),
  t(T.ms, "clock-tick"),
  t(T.fight, "pop-small"),
  t(T.defend, "pop-small"),
  t(T.freeze, "pop-small"),
  t(T.flood + 0.4, "drip"),
  t(T.high + 0.3, "whoosh-soft"),
  t(T.weigh, "click"),
  t(T.spot, "click"),
  t(T.bigger, "click"),
  t(T.slower + 0.8, "boing"),
  t(T.stomach, "pop-small"),
  t(T.vision, "pop-small"),
  t(T.mouth, "pop-small"),
  t(CUT_C - 0.6, "whoosh"),
  t(T.remote - 0.2, "swipe"),
  t(T.insec, "click"),
  t(T.liked, "click"),
  t(T.foolish, "click"),
  t(T.fair, "click"),
  t(T.copy + 0.4, "pop"),
  t(T.guilt + 0.1, "click"),
  t(T.aband + 0.1, "click"),
  t(T.status + 0.1, "click"),
  t(T.logic, "pop-small"),
  t(T.right, "pop-small"),
  t(T.removed, "sparkle-twinkle"),
  t(T.ping, "pop-small"),
  t(T.space, "ding"),
];
