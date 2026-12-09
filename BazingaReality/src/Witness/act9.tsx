// Story 17 · ACT 9 = PART 9 ("That's a remarkable direction for information to travel." → "Their journeys were very
// different.") Claude, 2026-12-09.
//  join  Part 8 ends in the recognition room (CERTAINTY / VIEW / ATTENTION ↑) → the same frame continues:
//  A  RECOGNITION ROOM: AFTER → BEFORE (an arrow running backwards in time) · the bakery is an object + an action:
//     LINEUP RESULT ⇏ BEA → DIVE into that caution card →
//  B  NINA'S OFFICE: the call: Bea "Oh, I was looking straight through the window. I'm pretty sure." · Nina writes
//     PRETTY SURE · 5 s before her opening: ? · ONE TAKE ONLY · don't swing to IGNORE ALL CONFIDENCE (useful info
//     lost) · FIRST · FAIR · IMMEDIATE · OWN WORDS → informative, a history you can inspect → DIVE into that card →
//  C  RECOGNITION ROOM (the lineup): six photos, five clean-shaven + a walrus (Flow s34) · even somebody who missed it
//     could pick · FAIR: all plausible · a blind presenter (Flow s35) · MIGHT NOT BE HERE · RECORD THE FIRST ANSWER ·
//     vs three conversations, a group-chat photo (Flow s36), "everybody agrees" · "I'm sure" ≈ "I'm sure" · two
//     journeys.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT8_END, Handset, RECOG_KEYS, RecogScene } from "./act8";
import { Pill } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue, mid } from "./lib/cards";
import { HOST_S, INK, Nina, O, PAL } from "./lib/cast";
import { T } from "./lib/common";
import { MaskedClip } from "./lib/clip";
import { flowMedia } from "./lib/flow";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { CLASS, CORK, FLOOR8, LINEUP, NINA8_X, OFLOW, Office, RECOG_HOST, Recog, Silhouette, W8 } from "./lib/sets8";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT8_END;
export const T9 = {
  remarkable: at("That's a remarkable direction", a0),
  comment: at("A comment made after a decision", a0),
  bakeryCase: at("The bakery case involves", a0),
  transfer: at("transfer a lineup result to Bee", a0),
  opening: at("Nina's opening makes the next answer", a0),
  straight: at("I was looking straight through the window", a0),
  pretty: at("I'm pretty sure", a0),
  writes: at("Nina writes down pretty sure", a0),
  fiveSec: at("five seconds before Nina opened her mouth", a0),
  never: at("She can never make that exact call again", a0),
  temptation: at("There's a temptation here", a0),
  ignore: at("ignore confident witnesses", a0),
  throws: at("That throws away useful information", a0),
  research: at("In research on eyewitness identification", a0),
  informative: at("can be quite informative", a0),
  statement: at("A confidence statement collected immediately", a0),
  history: at("has a history you can inspect", a0),
  nice: at("There's a nice way to understand", a0),
  moustache: at("a spectacular moustache", a0),
  six: at("shows you six photographs", a0),
  five: at("Five people are clean shaven", a0),
  walrus: at("looks like a walrus", a0),
  missed: at("Even somebody who missed the whole event", a0),
  plausible: at("a plausible resemblance", a0),
  presenter: at("the person presenting the pictures doesn't know", a0),
  missing: at("the person might be missing altogether", a0),
  record: at("Record the first answer", a0),
  bad: at("a very bad reason", a0),
  compare: at("Compare that with a statement", a0),
  groupChat: at("a photograph in a group chat", a0),
  agrees: at("everybody agrees", a0),
  sure: at("The words I'm sure", a0),
  journeys: at("Their journeys were very different", a0),
};
export const ACT9_END = mid("journeys were very different", "Which brings us back", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const RED = "#e0402f";
const GRAPHITE = "#4f5563";

const V1 = { from: T9.opening - 0.45, to: T9.opening + 0.45 }; // into the caution card → the office
const V2 = { from: T9.nice - 0.4, to: T9.nice + 0.5 }; // into the informative card → the lineup room

// ================================================================== A · RECOGNITION ROOM (continued)
const CAUTION = { x: 1430, y: 560, w: 640, h: 230 } as const; // centre, over the lineup wall

const Backwards: React.FC<{ readonly now: number }> = ({ now }) => {
  const arrow = box(now, T9.remarkable, V1.from + 0.2);
  const caution = box(now, T9.bakeryCase, 1e9);
  return (
    <>
      <RecogScene now={now} />
      <SafeShot now={now} keys={RECOG_KEYS} worldW={W8} shot="tw-backwards">
        {arrow > 0.01 && (
          <L kind="overlay">
            <g opacity={Math.min(1, arrow * 1.6)}>
              <rect x={1000} y={90} width={860} height={200} rx={18} fill="#ffffff" {...O} strokeWidth={3} />
              <T x={1130} y={170} t="BEFORE" size={36} c={PAL.navy} />
              <T x={1130} y={220} t="(conditions)" size={26} c={GRAPHITE} />
              <T x={1730} y={170} t="AFTER" size={36} c={PAL.navy} />
              <T x={1730} y={220} t="(the comment)" size={26} c={GRAPHITE} />
              <path d={`M 1640 190 L ${1640 - 400 * ease(now, T9.remarkable + 0.2, T9.remarkable + 1.2)} 190`} stroke={RED} strokeWidth={8} strokeLinecap="round" />
              {now > T9.remarkable + 1.1 && <path d="M 1262 168 L 1236 190 L 1262 212" fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" />}
            </g>
          </L>
        )}
        {caution > 0.01 && (
          <L kind="overlay">
            <g transform={`translate(${CAUTION.x} ${CAUTION.y}) scale(${Math.min(1.04, caution)})`} opacity={Math.min(1, caution * 1.6)}>
              <rect x={-CAUTION.w / 2} y={-CAUTION.h / 2} width={CAUTION.w} height={CAUTION.h} rx={18} fill="#fff8c9" stroke="#e0601f" strokeWidth={4} />
              <T x={0} y={-50} t="THE BAKERY: AN OBJECT + AN ACTION" size={30} c={PAL.navy} />
              <T x={-150} y={30} t="LINEUP RESULT" size={34} c={PAL.navy} />
              <T x={60} y={32} t="⇏" size={56} c={RED} o={ease(now, T9.transfer, T9.transfer + 0.3)} />
              <T x={190} y={30} t="BEA" size={40} c="#a8432f" />
              <T x={0} y={90} t="no simple transfer" size={28} c={GRAPHITE} o={ease(now, T9.transfer, T9.transfer + 0.3)} />
            </g>
          </L>
        )}
      </SafeShot>
      <Pill x={960} y={1000} t="AFTER CAN REWRITE BEFORE" p={box(now, T9.comment + 0.4, T9.bakeryCase)} fill="#ffe1dc" />
    </>
  );
};

// ================================================================== B · NINA'S OFFICE (the call)
const OFFICE9_KEYS: readonly CamKey[] = [[V1.to, 1.0, 960, 540]];
const INFO = { x: CORK.x + 30, y: CORK.y + 330, w: 940, h: 200 } as const; // "informative" card (top-left) — gateway

const Office9: React.FC<{ readonly now: number }> = ({ now }) => {
  const pretty = box(now, T9.writes, 1e9);
  const before = box(now, T9.fiveSec, 1e9);
  const tape = box(now, T9.never, T9.temptation + 0.4);
  const seesaw = box(now, T9.temptation, T9.research - 0.2);
  const info = box(now, T9.research, 1e9);
  const harder = box(now, V1.to - 0.1, T9.writes - 0.3);
  const board = (
    <L kind="overlay">
      <g>
        {/* the board isn't empty on arrival: the beat's headline is pinned in the middle */}
        {harder > 0.01 && (
          <g transform={`translate(${CORK.x + CORK.w / 2} ${CORK.y + CORK.h / 2}) rotate(-2)`} opacity={Math.min(1, harder * 1.6)}>
            <rect x={-340} y={-100} width={680} height={200} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={2.4} />
            <circle cx={0} cy={-100} r={11} fill="#e0402f" stroke={INK} strokeWidth={1.6} />
            <T x={0} y={-14} t="AN ANSWER THAT'S" size={46} c={PAL.navy} />
            <T x={0} y={52} t="HARDER TO READ" size={46} c="#c0501a" />
          </g>
        )}
        {pretty > 0.01 && (
          <g opacity={Math.min(1, pretty * 1.6)} transform={`translate(${CORK.x + 250} ${CORK.y + 120}) rotate(-3)`}>
            <rect x={-200} y={-70} width={400} height={140} rx={8} fill="#ffffff" stroke={INK} strokeWidth={2} />
            <circle cx={0} cy={-70} r={9} fill="#e0402f" stroke={INK} strokeWidth={1.6} />
            <T x={0} y={-20} t="BEA:" size={28} c={GRAPHITE} />
            <T x={0} y={36} t="“PRETTY SURE”" size={44} c="#a8432f" hand />
          </g>
        )}
        {before > 0.01 && (
          <g opacity={Math.min(1, before * 1.6)} transform={`translate(${CORK.x + 720} ${CORK.y + 120}) rotate(2)`}>
            <rect x={-220} y={-70} width={440} height={140} rx={8} fill="#ffffff" stroke={INK} strokeWidth={2} />
            <circle cx={0} cy={-70} r={9} fill="#e0402f" stroke={INK} strokeWidth={1.6} />
            <T x={0} y={-16} t="5 S BEFORE NINA SPOKE:" size={28} c={GRAPHITE} />
            <T x={0} y={46} t="?" size={64} c={RED} />
          </g>
        )}
        {tape > 0.01 && (
          <g opacity={Math.min(1, tape * 1.6)} transform={`translate(${CORK.x + 500} ${CORK.y + 330})`}>
            <rect x={-160} y={-60} width={320} height={120} rx={14} fill="#2b2d33" stroke={INK} strokeWidth={2} />
            <circle cx={-70} cy={-6} r={30} fill="#fffaf0" stroke={INK} strokeWidth={2} />
            <circle cx={70} cy={-6} r={30} fill="#fffaf0" stroke={INK} strokeWidth={2} />
            <T x={0} y={50} t="ONE TAKE ONLY" size={26} c="#fffaf0" />
          </g>
        )}
        {seesaw > 0.01 && (
          <g opacity={Math.min(1, seesaw * 1.6)} transform={`translate(${CORK.x + 500} ${CORK.y + 400})`}>
            <path d={`M -360 ${-40 + 80 * ease(now, T9.ignore, T9.ignore + 0.8)} L 360 ${40 - 80 * ease(now, T9.ignore, T9.ignore + 0.8)}`} stroke="#7a4e2d" strokeWidth={14} strokeLinecap="round" />
            <path d="M -30 60 L 0 0 L 30 60 Z" fill="#5b5f6b" stroke={INK} strokeWidth={2} />
            <rect x={-440} y={-130} width={300} height={64} rx={12} fill="#ffe1dc" stroke={RED} strokeWidth={3} />
            <T x={-290} y={-88} t="IGNORE ALL CONFIDENCE?" size={24} c="#c0392b" />
            {now > T9.throws - 0.1 && (
              <g opacity={ease(now, T9.throws - 0.1, T9.throws + 0.3)}>
                <rect x={150} y={-130} width={300} height={64} rx={12} fill="#ffffff" stroke={INK} strokeWidth={2} />
                <T x={300} y={-88} t="USEFUL INFO, LOST" size={26} c={PAL.navy} />
              </g>
            )}
          </g>
        )}
        {info > 0.01 && (
          <g opacity={Math.min(1, info * 1.6)}>
            <rect x={INFO.x} y={INFO.y} width={INFO.w} height={INFO.h} rx={12} fill="#eef7ee" stroke="#3f8f4f" strokeWidth={4} />
            <T x={INFO.x + INFO.w / 2} y={INFO.y + 56} t="FIRST · FAIR · HIGH CONFIDENCE → INFORMATIVE" size={30} c="#2f6f3f" />
            {now > T9.statement - 0.1 && <T x={INFO.x + INFO.w / 2} y={INFO.y + 116} t="RIGHT AWAY · OWN WORDS · BEFORE ANY HINT" size={30} c={PAL.navy} o={ease(now, T9.statement - 0.1, T9.statement + 0.3)} />}
            {now > T9.history - 0.1 && <T x={INFO.x + INFO.w / 2} y={INFO.y + 170} t="A HISTORY YOU CAN INSPECT" size={30} c="#2f5bb5" o={ease(now, T9.history - 0.1, T9.history + 0.3)} />}
          </g>
        )}
      </g>
    </L>
  );
  return (
    <>
      <SafeShot now={now} keys={OFFICE9_KEYS} worldW={W8} shot="tw-office9">
        <Office board={board}>
          <Nina x={NINA8_X} y={FLOOR8} scale={1.4} facing={-1} expression="neutral" hold={now < T9.temptation ? <Handset /> : undefined} holdSpan={18} />
          <Speech x={OFLOW.x} y={OFLOW.y} lines={["“Oh, I was looking straight", "through the window.", "I'm pretty sure.”"]} tx={NINA8_X - 20} ty={FLOOR8 - 1.4 * 330} p={box(now, T9.straight, T9.writes + 0.6)} size={32} />
        </Office>
      </SafeShot>
      <Pill x={960} y={1000} t="SHE CAN'T MAKE THAT CALL AGAIN" p={box(now, T9.never + 0.2, T9.temptation)} fill="#ffe1dc" />
    </>
  );
};

// ================================================================== C · THE LINEUP (recognition room)
const LINE9_KEYS: readonly CamKey[] = [[V2.to, 1.0, 960, 540]];
const FLOW_WALRUS = flowMedia(34);
const FLOW_BLIND = flowMedia(35);
const FLOW_CHAT = flowMedia(36);

/** A lineup photo card (centre x, y): a head; `tache` 0 none, 1 a modest moustache, 2 the walrus. */
const Mug: React.FC<{ readonly x: number; readonly y: number; readonly tache: number; readonly n: number; readonly skin: string; readonly hair: string }> = ({ x, y, tache, n, skin, hair }) => (
  <g>
    <rect x={x - 62} y={y - 84} width={124} height={168} rx={8} fill="#f6f7f9" stroke={INK} strokeWidth={2} />
    <rect x={x - 46} y={y + 30} width={92} height={54} rx={20} fill="#8d96a8" stroke="none" />
    <circle cx={x} cy={y - 10} r={40} fill={skin} stroke={INK} strokeWidth={2} />
    <path d={`M ${x - 38} ${y - 22} Q ${x} ${y - 66} ${x + 38} ${y - 22}`} fill={hair} stroke="none" />
    <circle cx={x - 13} cy={y - 12} r={3.4} fill={INK} />
    <circle cx={x + 13} cy={y - 12} r={3.4} fill={INK} />
    {tache === 1 && <path d={`M ${x - 16} ${y + 6} Q ${x} ${y} ${x + 16} ${y + 6} Q ${x} ${y + 14} ${x - 16} ${y + 6} Z`} fill={hair} stroke="none" />}
    {tache === 2 && <path d={`M ${x - 40} ${y + 24} Q ${x - 30} ${y - 6} ${x} ${y + 2} Q ${x + 30} ${y - 6} ${x + 40} ${y + 24} Q ${x + 20} ${y + 10} ${x} ${y + 16} Q ${x - 20} ${y + 10} ${x - 40} ${y + 24} Z`} fill="#d9d4cc" stroke={INK} strokeWidth={1.6} />}
    {tache === 0 && <path d={`M ${x - 10} ${y + 12} Q ${x} ${y + 18} ${x + 10} ${y + 12}`} fill="none" stroke={INK} strokeWidth={2} />}
    <T x={x} y={y + 76} t={String(n)} size={22} c={PAL.navy} />
  </g>
);
const LOOKS = [
  { skin: "#f2c9a5", hair: "#3a2418" },
  { skin: "#d9a77c", hair: "#1f1a17" },
  { skin: "#f5d5b8", hair: "#7a4e2d" },
  { skin: "#c68c5e", hair: "#1f1a17" },
  { skin: "#e8b893", hair: "#3b2a20" },
  { skin: "#f2c9a5", hair: "#9a9590" },
] as const;

export const Lineup9: React.FC<{ readonly now: number }> = ({ now }) => {
  const mugs = box(now, T9.six, 1e9);
  const fair = ease(now, T9.plausible, T9.plausible + 0.6);
  const missing = box(now, T9.missing, T9.compare);
  const record = box(now, T9.record, T9.compare);
  const comp = box(now, T9.compare, 1e9);
  const fr = { kind: "rect" as const, x: CLASS.x + CLASS.w / 2, y: CLASS.y + CLASS.h / 2, w: CLASS.w, h: CLASS.h, rx: 2 };
  // the frame is never empty: description card → walrus (s34) → presenter (s35) → group chat (s36); each new one
  // pops in over the one before (which stays until it is covered)
  const desc = (
    <g>
      <rect x={CLASS.x} y={CLASS.y} width={CLASS.w} height={CLASS.h} fill="#fffaf0" stroke="none" />
      <T x={CLASS.x + CLASS.w / 2} y={CLASS.y + 120} t="YOUR DESCRIPTION:" size={34} c={GRAPHITE} />
      <T x={CLASS.x + CLASS.w / 2} y={CLASS.y + 210} t="“A SPECTACULAR" size={44} c={PAL.navy} hand o={ease(now, T9.moustache - 0.1, T9.moustache + 0.3)} />
      <T x={CLASS.x + CLASS.w / 2} y={CLASS.y + 270} t="MOUSTACHE”" size={44} c={PAL.navy} hand o={ease(now, T9.moustache + 0.3, T9.moustache + 0.7)} />
    </g>
  );
  const segs: { t: number; node: (k: number) => React.ReactNode }[] = [{ t: V2.to - 0.4, node: () => desc }];
  if (FLOW_WALRUS) segs.push({ t: T9.walrus - 0.2, node: (k) => <MaskedClip now={now} at={T9.walrus} src={FLOW_WALRUS} shape={fr} rim="#f2c14e" capScale={1.4} p={k} /> });
  if (FLOW_BLIND) segs.push({ t: T9.presenter - 0.2, node: (k) => <MaskedClip now={now} at={T9.presenter} src={FLOW_BLIND} shape={fr} rim="#f2c14e" capScale={1.4} p={k} /> });
  if (FLOW_CHAT) segs.push({ t: T9.groupChat - 0.2, node: (k) => <MaskedClip now={now} at={T9.groupChat} src={FLOW_CHAT} shape={fr} rim="#f2c14e" capScale={1.4} p={k} /> });
  let si = 0;
  segs.forEach((g, i) => {
    if (now >= g.t) si = i;
  });
  const photo = (
    <g>
      {si > 0 && now < segs[si].t + 0.6 && segs[si - 1].node(1)}
      {segs[si].node(si === 0 ? 1 : pop(now, segs[si].t))}
    </g>
  );
  const sil = 1 - ease(now, T9.six - 0.2, T9.six + 0.3);
  const lineup0 =
    sil > 0.01 ? (
      <g opacity={sil}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Silhouette key={i} x={LINEUP.x + 90 + i * 136} y={LINEUP.y + LINEUP.h - 12} n={i + 1} />
        ))}
      </g>
    ) : null;
  const lineup1 =
    mugs > 0.01 ? (
      <g opacity={Math.min(1, mugs * 1.6)}>
        {LOOKS.map((l, i) => {
          const tache = i === 5 ? (fair > 0.5 ? 1 : 2) : fair > 0.5 ? 1 : 0;
          return <Mug key={i} x={LINEUP.x + 80 + i * 140} y={LINEUP.y + 200} tache={tache} n={i + 1} skin={l.skin} hair={l.hair} />;
        })}
        {now > T9.missed - 0.1 && now < T9.plausible && (
          <g opacity={ease(now, T9.missed - 0.1, T9.missed + 0.3)}>
            <circle cx={LINEUP.x + 80 + 5 * 140} cy={LINEUP.y + 190} r={96} fill="none" stroke={RED} strokeWidth={6} />
            <T x={LINEUP.x + 80 + 5 * 140} y={LINEUP.y + 340} t="TOO EASY" size={32} c="#c0392b" />
          </g>
        )}
        {missing > 0.01 && (
          <g opacity={Math.min(1, missing * 1.6)}>
            <rect x={LINEUP.x + 230} y={LINEUP.y + 312} width={400} height={64} rx={12} fill="#fff8c9" stroke={INK} strokeWidth={2} />
            <T x={LINEUP.x + 430} y={LINEUP.y + 354} t="MIGHT NOT BE HERE" size={32} c={PAL.navy} />
          </g>
        )}
      </g>
    ) : null;
  return (
    <>
      <SafeShot now={now} keys={LINE9_KEYS} worldW={W8} shot="tw-lineup9">
        <Recog photo={photo} lineup={<g>{lineup0}{lineup1}</g>}>
          {record > 0.01 && (
            <L kind="overlay">
              <g transform={`translate(${LINEUP.x + LINEUP.w / 2} ${LINEUP.y - 90}) scale(${Math.min(1.04, record)})`} opacity={Math.min(1, record * 1.6)}>
                <rect x={-330} y={-50} width={660} height={100} rx={16} fill="#eef7ee" stroke="#3f8f4f" strokeWidth={4} />
                <circle cx={-270} cy={0} r={18} fill={RED} stroke={INK} strokeWidth={2} />
                <T x={20} y={14} t="RECORD: FIRST ANSWER + CONFIDENCE" size={30} c="#2f6f3f" />
              </g>
            </L>
          )}
          {/* two journeys to the same words */}
          {comp > 0.01 && (
            <L kind="overlay">
              <g opacity={Math.min(1, comp * 1.6)}>
                <rect x={LINEUP.x - 10} y={LINEUP.y - 10} width={LINEUP.w + 20} height={LINEUP.h + 20} rx={10} fill="#ffffff" {...O} strokeWidth={3} />
                <T x={LINEUP.x + 40} y={LINEUP.y + 60} t="FAIR LINEUP, FIRST ANSWER" size={30} c="#2f6f3f" anchor="start" />
                <path d={`M ${LINEUP.x + 40} ${LINEUP.y + 110} L ${LINEUP.x + 600} ${LINEUP.y + 110}`} stroke="#3f8f4f" strokeWidth={6} strokeLinecap="round" />
                <T x={LINEUP.x + 40} y={LINEUP.y + 230} t="3 CHATS · A GROUP-CHAT PHOTO · “EVERYBODY AGREES”" size={24} c="#c0392b" anchor="start" o={ease(now, T9.agrees - 0.1, T9.agrees + 0.3)} />
                <path d={`M ${LINEUP.x + 40} ${LINEUP.y + 290} C ${LINEUP.x + 140} ${LINEUP.y + 200} ${LINEUP.x + 200} ${LINEUP.y + 380} ${LINEUP.x + 300} ${LINEUP.y + 280} S ${LINEUP.x + 460} ${LINEUP.y + 360} ${LINEUP.x + 600} ${LINEUP.y + 290}`} fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" />
                {now > T9.sure - 0.1 &&
                  [110, 290].map((y) => (
                    <g key={y} opacity={ease(now, T9.sure - 0.1, T9.sure + 0.3)}>
                      <rect x={LINEUP.x + 630} y={LINEUP.y + y - 34} width={200} height={68} rx={34} fill="#fffaf0" stroke={INK} strokeWidth={2} />
                      <T x={LINEUP.x + 730} y={LINEUP.y + y + 12} t="“I'M SURE”" size={30} c={PAL.navy} />
                    </g>
                  ))}
              </g>
            </L>
          )}
          <HostLive now={now} x={RECOG_HOST.x} y={RECOG_HOST.y} scale={HOST_S} facing={1} pose="free" leftArm={20} rightArm={112} pointer="point" mood={now > T9.walrus && now < T9.plausible ? "surprised" : "happy"} />
        </Recog>
      </SafeShot>
      <Pill x={960} y={96} t="A FAIR LINEUP" p={box(now, V2.to, T9.moustache)} fill="#eef7ee" />
      <Pill x={960} y={96} t="FIVE CLEAN-SHAVEN · ONE WALRUS" p={box(now, T9.five + 0.3, T9.missed)} fill="#fff1d6" />
      <Pill x={960} y={96} t="EVERYONE PLAUSIBLE" p={box(now, T9.plausible + 0.3, T9.presenter)} fill="#eef7ee" />
      <Pill x={960} y={96} t="THE PRESENTER DOESN'T KNOW" p={box(now, T9.presenter + 0.2, T9.missing)} fill="#dde8f7" />
      <Pill x={960} y={96} t="FEWER BAD REASONS TO BE SURE" p={box(now, T9.bad, T9.compare)} fill="#fff8c9" />
      <Pill x={960} y={96} t="SAME WORDS · DIFFERENT JOURNEYS" p={box(now, T9.journeys, 1e9)} fill="#ffe1dc" />
    </>
  );
};

// ================================================================== scenes + sound
const cautionPortal = gateRect(RECOG_KEYS, V1.from, W8, CAUTION.x - CAUTION.w / 2, CAUTION.y - CAUTION.h / 2, CAUTION.w, CAUTION.h, 18);
const infoPortal = gateRect(OFFICE9_KEYS, V2.from, W8, INFO.x, INFO.y, INFO.w, INFO.h, 12);

export const ACT9_SCENES = [
  mkScene("tw-backwards", ACT8_END, V1.from, Backwards),
  crossScene("tw-dive-caution", V1.from, V1.to, { outer: Backwards, inner: Office9, portal: cautionPortal }),
  mkScene("tw-office9", V1.to, V2.from, Office9),
  crossScene("tw-dive-info", V2.from, V2.to, { outer: Office9, inner: Lineup9, portal: infoPortal }),
  mkScene("tw-lineup9", V2.to, ACT9_END, Lineup9),
];

// bells/chimes ≥ 18 dB under the voice (ding 0.35, sparkle 0.5)
export const ACT9_SFX: SfxCue[] = [
  cue(T9.remarkable + 0.2, "swipe"),
  cue(T9.comment, "pop-small"),
  cue(T9.bakeryCase, "pop"),
  cue(T9.transfer, "pop-small"),
  cue(V1.from + 0.1, "whoosh"),
  cue(T9.straight, "notification", 0.6),
  cue(T9.writes, "marker"),
  cue(T9.fiveSec, "pop"),
  cue(T9.never, "click"),
  cue(T9.temptation, "swipe"),
  cue(T9.throws, "pop-small"),
  cue(T9.research, "pop"),
  cue(T9.statement, "marker"),
  cue(T9.history, "ding", 0.35),
  cue(V2.from + 0.1, "whoosh"),
  cue(T9.moustache, "pop-small"),
  cue(T9.six, "swipe"),
  cue(T9.walrus, "boing"),
  cue(T9.missed, "pop"),
  cue(T9.plausible, "swipe"),
  cue(T9.presenter, "click"),
  cue(T9.missing, "pop-small"),
  cue(T9.record, "marker"),
  cue(T9.compare, "whoosh-soft"),
  cue(T9.groupChat, "notification", 0.6),
  cue(T9.sure, "pop"),
  cue(T9.journeys, "ding", 0.35),
];
