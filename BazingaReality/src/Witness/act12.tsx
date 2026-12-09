// Story 17 · ACT 12 = PART 12 ("Here's what Nina does." → "…too boring to bother with the first time around.")
// Claude, 2026-12-09.
//  join  Part 11 ends in Nina's office on two blank forms (WHAT WOULD YOU WRITE?) → the same frame continues:
//  A  OFFICE: the forms fill in — TO THE CAR'S OWNER: the van hit the parked car ✓ · damage process started; NEIL'S
//     RECORD: phone use — not established by the available accounts · original statements kept + a note on when the
//     witnesses spoke · Neil wants PROVED RIGHT, Ruth wants CAUGHT (Flow s44) · both unsatisfied · the host: I'm with
//     them — three sealed ENDINGS (a phone? a receipt? a tomato rescue?) that stay sealed · a DIFFERENT ENDING → DIVE
//     into the rewind button →
//  B  THE STREET, the same morning: same views · same reflections · same bicycle · same dad with the tray · Ruth's idea:
//     separate VOICE NOTES before anyone talks (Flow s45) · the prompt · Bea starts inside the shop (her dad → a lead on
//     the noise) · Vic starts with the cyclist, then the reflection: a SHAPE he couldn't identify.
// Story rules: the endings are never opened (no phone in Neil's hand); the street is the untouched after-frame.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT11_END } from "./act11";
import { Pill } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { Bea, HOST_S, INK, Nina, O, PAL, PENCIL, Ruth, Vic } from "./lib/cast";
import { T } from "./lib/common";
import { MaskedClip } from "./lib/clip";
import { flowMedia } from "./lib/flow";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { NeonGroup } from "./lib/neon";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { CORK, FLOOR8, NINA8_X, OFLOW, Office, W8 } from "./lib/sets8";
import { AFTER, PEOPLE_S, STREET_SIGNS, STREET_W, ShoppingBag, Street, Y, streetNeon } from "./lib/street";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT11_END;
export const T12 = {
  nina: at("Here's what Nina does", a0),
  accepts: at("She accepts that the van hit the parked car", a0),
  damage: at("She gets the damage process moving", a0),
  complaint: at("Under the complaint about phone use", a0),
  establish: at("don't establish it", a0),
  keeps: at("She keeps the original statements", a0),
  note: at("adds a note explaining when the witnesses spoke", a0),
  provedRight: at("he's been proved right", a0),
  caught: at("he's been caught", a0),
  agree: at("these two people agree on something", a0),
  unsatisfying: at("deeply unsatisfying", a0),
  withThem: at("I'm with them", a0),
  wrote: at("I wrote this accident", a0),
  camera: at("a camera inside that van", a0),
  phone: at("I could zoom in on a phone", a0),
  receipt: at("a greasy receipt", a0),
  tomato: at("rescuing a slice of tomato", a0),
  feeling: at("the wonderful feeling", a0),
  different: at("So here's a different ending", a0),
  lastTime: at("run the morning one last time", a0),
  keepView: at("Everybody gets to keep their original view", a0),
  reflections: at("Same lousy reflections", a0),
  bicycle: at("Same bicycle", a0),
  dadTray: at("Same dad with the tray", a0),
  ruthIdea: at("Ruth arrives with a different idea", a0),
  notes: at("a separate voice note", a0),
  prompt: at("She gives them one prompt", a0),
  tell: at("Tell me what you noticed", a0),
  fine: at("It's fine to leave bits out", a0),
  beeInside: at("Bee starts inside the shop", a0),
  dad: at("She mentions her dad", a0),
  lead: at("we have a lead on the noise", a0),
  vicCyclist: at("Vic starts with the cyclist", a0),
  halfway: at("he remembers the reflection", a0),
  shape: at("He describes the shape", a0),
  followUp: at("Now Ruth can ask a follow-up", a0),
};
export const ACT12_END = mid("the first time around", "Can you show me where you were standing", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const GRAPHITE = "#4f5563";

const Z1 = { from: T12.lastTime - 0.4, to: T12.lastTime + 0.5 }; // into the rewind button → the street, same morning
const REWIND = { x: 610, y: 700, r: 80 } as const; // the rewind button (on the floor in front of the cork board)

// ================================================================== A · NINA'S OFFICE (the decision)
const OFFICE12_KEYS: readonly CamKey[] = [[a0, 1.0, 960, 540]];
const FLOW_UNSATISFIED = flowMedia(44);
const FORM_X = [360, 860] as const;

const Office12: React.FC<{ readonly now: number }> = ({ now }) => {
  const formsO = 1 - ease(now, T12.camera - 0.3, T12.camera + 0.1); // stay until the sealed endings replace them (no empty board)
  const endings = box(now, T12.camera, Z1.from + 0.2);
  const rewind = box(now, T12.different, 1e9);
  const line = (x: number, y: number, t: string, at: number, c: string = PAL.navy, size = 30) =>
    now > at - 0.1 ? <T x={x} y={y} t={t} size={size} c={c} anchor="start" hand o={ease(now, at - 0.1, at + 0.4)} /> : null;
  const board = (
    <L kind="overlay">
      <g>
        {formsO > 0.01 && (
          <g opacity={formsO}>
            {FORM_X.map((fx, i) => (
              <g key={fx} transform={`translate(${fx} 390)`}>
                <rect x={-220} y={-250} width={440} height={500} rx={10} fill="#ffffff" stroke={INK} strokeWidth={2} />
                <T x={0} y={-196} t={i === 0 ? "TO THE CAR'S OWNER" : "NEIL'S RECORD"} size={30} c={PAL.navy} />
                {[0, 1, 2, 3, 4].map((k) => (
                  <path key={k} d={`M -180 ${-120 + k * 70} L 180 ${-120 + k * 70}`} stroke="#d6dde6" strokeWidth={3} />
                ))}
              </g>
            ))}
            {/* carried over from Part 11's last frame, gone as Nina starts writing */}
            {now < T12.accepts + 0.4 && (
              <g opacity={1 - ease(now, T12.nina, T12.nina + 0.4)}>
                {FORM_X.map((fx) => (
                  <T key={fx} x={fx} y={580} t="?" size={60} c="#c0501a" />
                ))}
                <T x={610} y={400} t="≠" size={90} c="#e0601f" />
              </g>
            )}
            {line(FORM_X[0] - 190, 290, "The van hit the", T12.accepts)}
            {line(FORM_X[0] - 190, 340, "parked car. ✓", T12.accepts + 0.6)}
            {line(FORM_X[0] - 190, 430, "Damage: in process.", T12.damage)}
            {line(FORM_X[1] - 190, 290, "Phone use: not", T12.complaint + 0.6, "#a8432f")}
            {line(FORM_X[1] - 190, 340, "established by the", T12.establish - 0.6, "#a8432f")}
            {line(FORM_X[1] - 190, 390, "available accounts.", T12.establish, "#a8432f")}
            {now > T12.keeps - 0.1 && (
              <g transform={`translate(${FORM_X[1] + 120} 560) rotate(4)`} opacity={ease(now, T12.keeps - 0.1, T12.keeps + 0.3)}>
                <rect x={-150} y={-60} width={300} height={120} rx={6} fill="#fff8c9" stroke={INK} strokeWidth={2} />
                <T x={0} y={-18} t="+ original statements" size={24} c={PAL.navy} />
                <T x={0} y={18} t="+ note: when the" size={24} c={PAL.navy} o={ease(now, T12.note, T12.note + 0.3)} />
                <T x={0} y={46} t="witnesses spoke" size={24} c={PAL.navy} o={ease(now, T12.note, T12.note + 0.3)} />
              </g>
            )}
          </g>
        )}
        {/* three sealed endings — never opened */}
        {endings > 0.01 &&
          [
            { t: "A PHONE?", at: T12.phone },
            { t: "A RECEIPT?", at: T12.receipt },
            { t: "A TOMATO RESCUE?", at: T12.tomato },
          ].map((e, i) => (
            <g key={e.t} transform={`translate(${CORK.x + 170 + i * 330} ${CORK.y + 220})`} opacity={Math.min(1, endings * 1.6) * ease(now, e.at - 0.1, e.at + 0.3)}>
              <rect x={-140} y={-150} width={280} height={300} rx={14} fill="#3d405b" {...O} strokeWidth={3} />
              <rect x={-120} y={-130} width={240} height={200} rx={10} fill="#5b5f6b" stroke={INK} strokeWidth={2} />
              <T x={0} y={-10} t="?" size={90} c="#ffd166" />
              <T x={0} y={116} t={e.t} size={e.t.length > 10 ? 24 : 30} c="#ffffff" />
            </g>
          ))}
        {now > T12.feeling - 0.1 && now < Z1.from + 0.2 && (
          <g transform={`translate(${CORK.x + 500} ${CORK.y + 470})`} opacity={ease(now, T12.feeling - 0.1, T12.feeling + 0.3) * endings}>
            <rect x={-300} y={-40} width={600} height={80} rx={14} fill="#ffe1dc" stroke="#e0402f" strokeWidth={4} />
            <T x={0} y={14} t="THE ‘ALL CLUES POINTED HERE’ FEELING" size={26} c="#c0392b" />
          </g>
        )}
        {rewind > 0.01 && (
          <g transform={`translate(${REWIND.x} ${REWIND.y}) scale(${Math.min(1.05, rewind)})`} opacity={Math.min(1, rewind * 1.6)}>
            <circle r={REWIND.r} fill="#e0402f" {...O} strokeWidth={3} />
            <path d="M 8 -34 L -34 0 L 8 34 Z M 42 -34 L 0 0 L 42 34 Z" fill="#ffffff" />
          </g>
        )}
      </g>
    </L>
  );
  const flow =
    FLOW_UNSATISFIED && now > T12.provedRight - 0.3 && now < T12.withThem + 0.2 ? (
      <MaskedClip now={now} at={T12.provedRight} src={FLOW_UNSATISFIED} shape={{ kind: "rect", x: OFLOW.x, y: OFLOW.y, w: OFLOW.w, h: OFLOW.h, rx: 4 }} rim="#5b5f6b" capScale={1.3} p={box(now, T12.provedRight - 0.2, T12.withThem - 0.1)} />
    ) : undefined;
  return (
    <>
      <SafeShot now={now} keys={OFFICE12_KEYS} worldW={W8} shot="tw-office12">
        <Office board={board} flow={flow}>
          <Nina x={NINA8_X} y={FLOOR8} scale={1.4} facing={-1} expression={now > T12.unsatisfying && now < T12.withThem ? "worried" : "neutral"} />
          <HostLive now={now} x={1200} y={905} scale={HOST_S} facing={-1} pose="free" leftArm={20} rightArm={112} pointer="point" mood="happy" opacity={ease(now, T12.withThem - 0.2, T12.withThem + 0.3)} />
        </Office>
      </SafeShot>
      <Pill x={960} y={1000} t="WHAT WOULD YOU WRITE?" p={box(now, a0 - 1, T12.nina)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="HERE'S WHAT NINA DOES" p={box(now, T12.nina + 0.3, T12.accepts)} fill="#e9def5" />
      <Pill x={960} y={1000} t="NEIL: “PROVED RIGHT”" p={box(now, T12.provedRight, T12.caught)} fill="#eef7ee" c={PENCIL.neil} />
      <Pill x={960} y={1000} t="RUTH: “CAUGHT”" p={box(now, T12.caught, T12.agree)} fill="#ffe1dc" />
      <Pill x={960} y={1000} t="BOTH: DEEPLY UNSATISFYING" p={box(now, T12.unsatisfying, T12.withThem)} fill="#fff8c9" />
      <Pill x={960} y={1000} t="I WROTE THIS ACCIDENT" p={box(now, T12.wrote, T12.camera)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="A DIFFERENT ENDING" p={box(now, T12.different, Z1.from)} size={46} fill="#eef7ee" />
    </>
  );
};

// ================================================================== B · THE SAME MORNING, ONE CHANGE (street)
const STREET12_KEYS: readonly CamKey[] = [[Z1.to, 1.0, 960, 540]];
const STREET12_NEON = streetNeon(STREET_SIGNS);
const FLOW_NOTES = flowMedia(45);
const NOTE = { x: 960, y: 220, w: 900, h: 300 } as const; // voice-note card (centre) in the sky band

const Street12: React.FC<{ readonly now: number }> = ({ now }) => {
  const same = [
    { t: "SAME VIEWS", at: T12.keepView },
    { t: "SAME REFLECTIONS", at: T12.reflections },
    { t: "SAME BICYCLE", at: T12.bicycle },
    { t: "SAME DAD + TRAY", at: T12.dadTray },
  ];
  const sameO = box(now, T12.keepView, T12.ruthIdea);
  const promptO = box(now, T12.prompt, T12.beeInside - 0.2);
  const beaNote = box(now, T12.beeInside, T12.vicCyclist - 0.2);
  const vicNote = box(now, T12.vicCyclist, ACT12_END - 0.45); // gone before Part 13 (it opens without it)
  const people = (
    <>
      <Ruth x={1150} y={Y.pave + 30} scale={PEOPLE_S} facing={1} expression="happy" />
      <Bea x={1290} y={Y.pave + 30} scale={PEOPLE_S} facing={-1} expression="neutral" />
      <Vic x={1800} y={Y.pave + 30} scale={PEOPLE_S} facing={-1} expression="neutral" leftItem={<ShoppingBag />} />
    </>
  );
  const noteCard = (title: string, c: string, lines: readonly { t: string; at: number }[], o: number) =>
    o > 0.01 ? (
      <L kind="overlay">
        <g opacity={Math.min(1, o * 1.6)}>
          <rect x={NOTE.x - NOTE.w / 2} y={NOTE.y - NOTE.h / 2} width={NOTE.w} height={NOTE.h} rx={18} fill="#ffffff" {...O} strokeWidth={3} />
          <circle cx={NOTE.x - NOTE.w / 2 + 50} cy={NOTE.y - NOTE.h / 2 + 50} r={24} fill={c} stroke={INK} strokeWidth={2} />
          <T x={NOTE.x - NOTE.w / 2 + 90} y={NOTE.y - NOTE.h / 2 + 62} t={title} size={32} c={INK} anchor="start" />
          {lines.map((l, i) =>
            now > l.at - 0.1 ? <T key={l.t} x={NOTE.x - NOTE.w / 2 + 40} y={NOTE.y - NOTE.h / 2 + 130 + i * 52} t={l.t} size={34} c={INK} anchor="start" hand o={ease(now, l.at - 0.1, l.at + 0.3)} /> : null,
          )}
        </g>
      </L>
    ) : null;
  return (
    <>
      <SafeShot now={now} keys={STREET12_KEYS} worldW={STREET_W} shot="tw-street12">
        <Street
          s={AFTER}
          now={now}
          o={{
            neon: false,
            bea: false,
            vic: null,
            pave: people,
            van: { driver: false },
            pharmWin:
              FLOW_NOTES && now > T12.notes - 0.3 && now < T12.prompt + 0.2 ? (
                <MaskedClip now={now} at={T12.notes} src={FLOW_NOTES} shape={{ kind: "rect", x: 960, y: 490, w: 300, h: 220, rx: 8 }} rim="#fbf4e2" caption={false} p={box(now, T12.notes - 0.2, T12.prompt - 0.1)} />
              ) : null,
          }}
        />
        <NeonGroup props={STREET12_NEON} />
        {sameO > 0.01 && (
          <L kind="overlay">
            <g opacity={Math.min(1, sameO * 1.6)}>
              {same.map((s, i) => (
                <g key={s.t} transform={`translate(${330 + i * 420} 110)`} opacity={ease(now, s.at - 0.1, s.at + 0.3)}>
                  <rect x={-190} y={-36} width={380} height={72} rx={16} fill="#ffffff" {...O} strokeWidth={2.6} />
                  <T x={0} y={13} t={s.t} size={32} c={PAL.navy} />
                </g>
              ))}
            </g>
          </L>
        )}
        {now > T12.notes - 0.1 && now < T12.prompt + 0.2 && (
          <g opacity={ease(now, T12.notes - 0.1, T12.notes + 0.3) * (1 - ease(now, T12.prompt - 0.2, T12.prompt + 0.2))}>
            <rect x={820} y={556} width={280} height={36} rx={8} fill="#1d1d1f" opacity={0.75} stroke="none" />
            <T x={960} y={582} t="Illustration · AI image" size={20} c="#ffffff" />
          </g>
        )}
        {promptO > 0.01 && (
          <L kind="overlay">
            <g opacity={Math.min(1, promptO * 1.6)}>
              <rect x={NOTE.x - NOTE.w / 2} y={NOTE.y - NOTE.h / 2} width={NOTE.w} height={NOTE.h} rx={18} fill="#fff8c9" {...O} strokeWidth={3} />
              <T x={NOTE.x} y={NOTE.y - 80} t="RUTH'S ONE PROMPT" size={30} c={GRAPHITE} />
              <T x={NOTE.x} y={NOTE.y - 10} t="“Tell me what you noticed," size={38} c={PAL.navy} hand o={ease(now, T12.tell - 0.1, T12.tell + 0.3)} />
              <T x={NOTE.x} y={NOTE.y + 40} t="starting wherever you like." size={38} c={PAL.navy} hand o={ease(now, T12.tell + 0.8, T12.tell + 1.1)} />
              <T x={NOTE.x} y={NOTE.y + 100} t="It's fine to leave bits out.”" size={38} c={PAL.navy} hand o={ease(now, T12.fine - 0.1, T12.fine + 0.3)} />
            </g>
          </L>
        )}
        {noteCard("BEA'S VOICE NOTE", PAL.coral, [
          { t: "“I was inside the shop…", at: T12.beeInside + 0.4 },
          { t: "my dad was up the ladder…”", at: T12.dad + 0.4 },
          { t: "→ a lead on the noise", at: T12.lead },
        ], beaNote)}
        {noteCard("VIC'S VOICE NOTE", "#5b8fd6", [
          { t: "“A cyclist went behind the van…", at: T12.vicCyclist + 0.4 },
          { t: "…a pale reflection, low down —", at: T12.halfway },
          { t: "some shape. Couldn't tell what.”", at: T12.shape },
        ], vicNote)}
      </SafeShot>
      <Pill x={960} y={1000} t="THE SAME MORNING · ONE CHANGE" p={box(now, Z1.to, T12.keepView)} fill="#eef7ee" />
      <Pill x={960} y={1000} t="RUTH'S DIFFERENT IDEA" p={box(now, T12.ruthIdea, T12.notes)} fill="#e6f3ec" />
      <Pill x={960} y={1000} t="SEPARATE VOICE NOTES · BEFORE ANYONE TALKS" p={box(now, T12.notes + 0.2, T12.prompt)} fill="#fff8c9" />
      <Pill x={960} y={1000} t="A FOLLOW-UP QUESTION" p={box(now, T12.followUp, ACT12_END - 0.45)} fill="#dde8f7" />
    </>
  );
};

// ================================================================== scenes + sound
const rewindPortal = gateCircle(OFFICE12_KEYS, Z1.from, W8, REWIND.x, REWIND.y, REWIND.r);

export const ACT12_SCENES = [
  mkScene("tw-office12", ACT11_END, Z1.from, Office12),
  crossScene("tw-dive-rewind", Z1.from, Z1.to, { outer: Office12, inner: Street12, portal: rewindPortal, innerBg: "#8fd0f2" }),
  mkScene("tw-street12", Z1.to, ACT12_END, Street12),
];

// bells/chimes ≥ 18 dB under the voice (ding 0.35, sparkle 0.5)
export const ACT12_SFX: SfxCue[] = [
  cue(T12.accepts, "marker"),
  cue(T12.damage, "marker"),
  cue(T12.complaint + 0.6, "marker"),
  cue(T12.keeps, "click"),
  cue(T12.provedRight, "pop"),
  cue(T12.caught, "pop"),
  cue(T12.unsatisfying, "pop-small"),
  cue(T12.withThem, "whoosh-soft"),
  cue(T12.phone, "pop-small"),
  cue(T12.receipt, "pop-small"),
  cue(T12.tomato, "pop-small"),
  cue(T12.feeling, "sparkle-twinkle", 0.5),
  cue(T12.different, "pop"),
  cue(Z1.from + 0.1, "whoosh"),
  cue(T12.keepView, "pop-small"),
  cue(T12.reflections, "pop-small"),
  cue(T12.bicycle, "pop-small"),
  cue(T12.dadTray, "pop-small"),
  cue(T12.ruthIdea, "swipe"),
  cue(T12.notes, "notification", 0.25), // measured 12.8 dB under at 0.6 (this variant is loud) → ≈ 20
  cue(T12.prompt, "pop"),
  cue(T12.beeInside, "click"),
  cue(T12.lead, "ding", 0.35),
  cue(T12.vicCyclist, "click"),
  cue(T12.shape, "marker"),
  cue(T12.followUp, "swipe"),
];
