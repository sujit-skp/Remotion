// Story 17 · ACT 13 = PART 13 ("Can you show me where you were standing?" → "I couldn't see his hands." + the fade).
// Claude, 2026-12-09.
//  join  Part 12 ends on the street (Vic's voice note card) → the same street continues:
//  A  STREET: SHOW ME WHERE YOU STOOD · Vic back to the bus stop (Flow s46) · Bea behind the counter · the bread stack
//     covers half the window · a photo from each position (Flow s47) · reflections change, photos keep the angles · may
//     still talk / influence / be wrong · tomorrow: ADDED + · GONE − · STABLE = · the follow-up: "You described a
//     reflection yesterday. What helped you identify it?" · either answer → somewhere to go → DIVE into Ruth's photo →
//  B  LIVING ROOM (Part 3's): the family argument (Flow s48 clip on the TV) · tell it separately · SAW vs HEARD LATER ·
//     something harmless: the cake (Flow s49) · the wrong train (Flow s50) · the sandwich (the VCR) · a magnificent
//     liar aged six · something lovely left out → DIVE into the TV →
//  C  THE MASTER (a still frame from it, untouched): you could see the umbrella · the bicycle · the yellow light (dark)
//     · the detail that mattered sat below the edge of a window (the cab window: hands never shown) · half an hour of
//     material · the best answer is five words long → I COULDN'T SEE HIS HANDS. · bare paper · the REPLAY button · fade.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT12_END } from "./act12";
import { Pill } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue } from "./lib/cards";
import { Bea, HOST_S, INK, O, PAL, PENCIL, Ruth, Toon, Vic } from "./lib/cast";
import { T } from "./lib/common";
import { MaskedClip } from "./lib/clip";
import { flowMedia } from "./lib/flow";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { NeonGroup } from "./lib/neon";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { ReplayButton } from "./lib/sets1";
import { PIC, ROOM_HOST, ROOM_W, Room, TV, VCR } from "./lib/sets3";
import { AFTER, BAKERY, CAR, MASTER, PEOPLE_S, STOP, STREET_SIGNS, STREET_W, ShoppingBag, Street, Y, streetNeon, vanFront } from "./lib/street";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

const a0 = ACT12_END;
export const T13 = {
  show: at("Can you show me where you were standing", a0),
  vicBack: at("Vic walks back to the bus stop", a0),
  beeCounter: at("Bee goes behind the counter", a0),
  bread: at("the stack of bread covers", a0),
  photo: at("She takes a photograph from each position", a0),
  reflChange: at("The reflections will change with the light", a0),
  check: at("a way to check the angles later", a0),
  mayTalk: at("the witnesses may still talk afterwards", a0),
  influence: at("They may still influence each other", a0),
  wrong: at("Somebody might still be wrong", a0),
  tomorrow: at("But when tomorrow's accounts arrive", a0),
  added: at("what was added", a0),
  disappeared: at("what disappeared", a0),
  stable: at("what stayed remarkably stable", a0),
  modest: at("a modest improvement", a0),
  screen: at("he definitely saw a screen", a0),
  q1: at("You described a reflection yesterday", a0),
  q2: at("What helped you identify it", a0),
  maybe1: at("Maybe he'll remember something important", a0),
  maybe2: at("Maybe he'll point straight at Bee", a0),
  either: at("Either answer gives us somewhere to go", a0),
  family: at("the next time your family gets into an argument", a0),
  uncle: at("Before the loudest uncle", a0),
  separately: at("tell the story separately", a0),
  seeing: at("which bit they remember seeing", a0),
  heard: at("which bit they heard later", a0),
  harmless: at("Try it with something harmless", a0),
  cake: at("The missing birthday cake", a0),
  train: at("everybody got on the wrong train", a0),
  sandwich: at("fed a sandwich to the video player", a0),
  agrees: at("a detail everybody agrees on", a0),
  liar: at("one magnificent liar aged six", a0),
  lovely: at("recover something lovely", a0),
  oneLast: at("One last thing about that perfect view", a0),
  umbrella: at("You could see the umbrella", a0),
  bicycle: at("You could see the bicycle", a0),
  yellow: at("a tiny yellow light on a cartoon van", a0),
  mattered: at("the one detail that mattered most to Neil", a0),
  below: at("a few inches below the edge of a window", a0),
  asks: at("If somebody asks you tomorrow", a0),
  material: at("half an hour's worth of material", a0),
  five: at("The best answer is five words long", a0),
  hands: at("I couldn't see his hands", a0),
};
const HANDS_END = endOf("I couldn't see his hands", a0);
/** The film ends 2.6 s after the last word: the last part's 2-second fade starts after "…his hands." */
export const ACT13_END = HANDS_END + 2.6;

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const RED = "#e0402f";
const GRAPHITE = "#4f5563";

const W1 = { from: T13.family - 0.4, to: T13.family + 0.5 }; // into Ruth's photo → the living room
const W2 = { from: T13.oneLast - 0.4, to: T13.oneLast + 0.5 }; // into the TV → the master frame

// ================================================================== A · THE STREET (where were you standing?)
const STREET13_KEYS: readonly CamKey[] = [[a0, 1.0, 960, 540]];
const STREET13_NEON = streetNeon(STREET_SIGNS);
const FLOW_VICSTOP = flowMedia(46);
const FLOW_PHOTOS = flowMedia(47);
const PHOTO = { x: 1580, y: 175, w: 360, h: 203 } as const; // the photos (centre), sky band between the PHARMACY sign and the bus-stop sign — gateway to the living room

const Street13: React.FC<{ readonly now: number }> = ({ now }) => {
  const vw = walk(now, T13.vicBack, T13.vicBack + 1.2, 1800, STOP.vic); // back to where he stood
  const bw = walk(now, T13.beeCounter, T13.beeCounter + 2.4, 1290, BAKERY.door.x + BAKERY.door.w / 2);
  const beaO = 1 - ease(now, T13.beeCounter + 2.2, T13.beeCounter + 2.6); // in through the door…
  const bread = box(now, T13.bread, T13.photo);
  const flashes = [T13.photo + 0.4, T13.photo + 1.2];
  const ledger = box(now, T13.tomorrow, T13.screen - 0.2);
  const chipsO = box(now, T13.mayTalk, T13.tomorrow - 0.2);
  const qO = box(now, T13.q1, T13.either - 0.15);
  const photoO = box(now, T13.either, 1e9);
  const people = (
    <>
      <Ruth x={1150} y={Y.pave + 30} scale={PEOPLE_S} facing={1} expression="happy" />
      <Bea x={bw.x} y={Y.pave + 30} scale={PEOPLE_S} facing={-1} walkPhase={bw.walkPhase} expression="neutral" opacity={beaO} />
      <Vic x={vw.x} y={Y.pave + 30} scale={PEOPLE_S} facing={-1} walkPhase={vw.walkPhase} expression="neutral" leftItem={<ShoppingBag />} />
    </>
  );
  const flowCard =
    FLOW_VICSTOP && now > T13.vicBack - 0.3 && now < T13.bread ? (
      <MaskedClip now={now} at={T13.vicBack} src={FLOW_VICSTOP} shape={{ kind: "rect", ...PHOTO, rx: 10 }} rim="#ffffff" capScale={1.3} p={box(now, T13.vicBack - 0.2, T13.bread - 0.3)} />
    ) : FLOW_PHOTOS && now > T13.photo - 0.3 && now < T13.mayTalk ? (
      <MaskedClip now={now} at={T13.photo} src={FLOW_PHOTOS} shape={{ kind: "rect", ...PHOTO, rx: 10 }} rim="#ffffff" capScale={1.3} p={box(now, T13.photo - 0.2, T13.mayTalk - 0.3)} />
    ) : null;
  return (
    <>
      <SafeShot now={now} keys={STREET13_KEYS} worldW={STREET_W} shot="tw-street13">
        <Street s={AFTER} now={now} o={{ neon: false, bea: false, vic: null, pave: people, van: { driver: false } }} />
        <NeonGroup props={STREET13_NEON} />
        {flowCard}
        {/* the bread stack covers a surprising amount of the window */}
        {bread > 0.01 && (
          <L kind="overlay">
            <g transform="translate(370 112)" opacity={Math.min(1, bread * 1.6)}>
              <rect x={-230} y={-40} width={460} height={80} rx={14} fill="#ffe1dc" stroke={RED} strokeWidth={3} />
              <ellipse cx={-180} cy={4} rx={26} ry={16} fill="#e7b46a" stroke={INK} strokeWidth={2} />
              <ellipse cx={-172} cy={-10} rx={22} ry={13} fill="#f0c47e" stroke={INK} strokeWidth={2} />
              <T x={30} y={13} t="THE BREAD STACK" size={36} c="#c0392b" />
            </g>
          </L>
        )}
        {/* a photo from each position */}
        {flashes.map((f, i) =>
          now > f && now < f + 0.6 ? (
            <circle key={i} cx={i === 0 ? STOP.vic + 60 : BAKERY.win.x + BAKERY.win.w / 2} cy={i === 0 ? 470 : 520} r={70 + 120 * ((now - f) / 0.6)} fill="#ffffff" opacity={0.7 * (1 - (now - f) / 0.6)} stroke="none" />
          ) : null,
        )}
        {chipsO > 0.01 && (
          <L kind="overlay">
            <g opacity={Math.min(1, chipsO * 1.6)}>
              {[
                { t: "MAY STILL TALK", at: T13.mayTalk },
                { t: "MAY STILL INFLUENCE", at: T13.influence },
                { t: "MIGHT STILL BE WRONG", at: T13.wrong },
              ].map((c, i) => (
                <g key={c.t} transform={`translate(${440 + i * 520} 120)`} opacity={ease(now, c.at - 0.1, c.at + 0.3)}>
                  <rect x={-235} y={-36} width={470} height={72} rx={16} fill="#ffffff" {...O} strokeWidth={2.6} />
                  <T x={0} y={13} t={c.t} size={32} c={PAL.navy} />
                </g>
              ))}
            </g>
          </L>
        )}
        {ledger > 0.01 && (
          <L kind="overlay">
            <g opacity={Math.min(1, ledger * 1.6)}>
              <rect x={560} y={60} width={800} height={180} rx={18} fill="#ffffff" {...O} strokeWidth={3} />
              <T x={960} y={106} t="TOMORROW'S ACCOUNTS" size={30} c={GRAPHITE} />
              {[
                { t: "ADDED +", c: "#e0601f", at: T13.added },
                { t: "GONE −", c: "#3b6fd8", at: T13.disappeared },
                { t: "STABLE =", c: "#2f6f3f", at: T13.stable },
              ].map((r, i) => (
                <T key={r.t} x={700 + i * 260} y={190} t={r.t} size={40} c={r.c} o={ease(now, r.at - 0.1, r.at + 0.3)} />
              ))}
            </g>
          </L>
        )}
        <Speech x={1000} y={170} lines={["“You described a reflection yesterday.", "What helped you identify it?”"]} tx={1180} ty={Y.pave - 0.8 * 300} p={qO} size={32} />
        {photoO > 0.01 && (
          <L kind="overlay">
            <g transform={`translate(${PHOTO.x} ${PHOTO.y}) scale(${Math.min(1.04, photoO)})`} opacity={Math.min(1, photoO * 1.6)}>
              <rect x={-PHOTO.w / 2 - 14} y={-PHOTO.h / 2 - 14} width={PHOTO.w + 28} height={PHOTO.h + 60} rx={6} fill="#ffffff" {...O} strokeWidth={2.4} />
              <rect x={-PHOTO.w / 2} y={-PHOTO.h / 2} width={PHOTO.w} height={PHOTO.h} fill="#fbe7c6" stroke={INK} strokeWidth={2} />
              <T x={0} y={10} t="SOMEWHERE TO GO" size={40} c={PAL.navy} />
            </g>
          </L>
        )}
      </SafeShot>
      <Pill x={960} y={1000} t="SHOW ME WHERE YOU STOOD" p={box(now, T13.show, T13.bread)} fill="#e6f3ec" />
      <Pill x={960} y={1000} t="PHOTOS KEEP THE ANGLES" p={box(now, T13.check, T13.mayTalk)} fill="#dde8f7" />
      <Pill x={960} y={1000} t="A MODEST IMPROVEMENT" p={box(now, T13.modest, T13.screen)} fill="#eef7ee" />
      <Pill x={960} y={1000} t="“I DEFINITELY SAW A SCREEN”" p={box(now, T13.screen, T13.q1)} fill="#ffe1dc" />
      <Pill x={960} y={1000} t="MAYBE SOMETHING IMPORTANT · MAYBE BEA" p={box(now, T13.maybe1, T13.either)} fill="#fff8c9" />
    </>
  );
};

// ================================================================== B · THE LIVING ROOM (your family's version)
const ROOM13_KEYS: readonly CamKey[] = [[W1.to, 1.0, 960, 540]];
const FLOW_UNCLE = flowMedia(48);
const FLOW_CAKE = flowMedia(49);
const FLOW_TRAIN = flowMedia(50);

const Room13: React.FC<{ readonly now: number }> = ({ now }) => {
  const sawHeard = box(now, T13.seeing, T13.harmless);
  const liar = box(now, T13.liar, 1e9);
  const lovely = box(now, T13.lovely, 1e9);
  const uncleHide = Math.min(T13.harmless - 0.2, W1.to - 0.2 + 7.4);
  const screen = FLOW_UNCLE && now < uncleHide + 0.4 ? <MaskedClip now={now} at={W1.to - 0.2} src={FLOW_UNCLE} shape={{ kind: "rect", x: TV.x + TV.w / 2, y: TV.y + TV.h / 2, w: TV.w, h: TV.h, rx: 14 }} rim="#3d405b" capScale={1.3} captionAt="above" p={box(now, W1.from, uncleHide)} /> : undefined;
  const picFr = { kind: "rect" as const, x: PIC.x + PIC.w / 2, y: PIC.y + PIC.h / 2, w: PIC.w, h: PIC.h, rx: 4 };
  const pic =
    FLOW_TRAIN && now > T13.train - 0.3 ? (
      <MaskedClip now={now} at={T13.train} src={FLOW_TRAIN} shape={picFr} rim="#8d5a3b" capScale={1.3} p={pop(now, T13.train - 0.2)} />
    ) : FLOW_CAKE && now > T13.cake - 0.3 ? (
      <MaskedClip now={now} at={T13.cake} src={FLOW_CAKE} shape={picFr} rim="#8d5a3b" capScale={1.3} p={pop(now, T13.cake - 0.2)} />
    ) : undefined;
  const wall = (
    <L kind="overlay">
      <g>
        {sawHeard > 0.01 && (
          <g opacity={Math.min(1, sawHeard * 1.6)}>
            {[
              { t: "I SAW IT", c: "#2f6f3f", at: T13.seeing, x: 850 },
              { t: "I HEARD IT LATER", c: "#c0501a", at: T13.heard, x: 1120 },
            ].map((r) => (
              <g key={r.t} transform={`translate(${r.x} 300)`} opacity={ease(now, r.at - 0.1, r.at + 0.3)}>
                <rect x={-150} y={-60} width={300} height={120} rx={18} fill="#ffffff" stroke={r.c} strokeWidth={4} />
                <T x={0} y={14} t={r.t} size={r.t.length > 10 ? 28 : 36} c={r.c} />
              </g>
            ))}
          </g>
        )}
        {now > T13.harmless - 0.1 && (
          <g transform="translate(990 270)" opacity={ease(now, T13.harmless - 0.1, T13.harmless + 0.3) * (1 - lovely * 0.0)}>
            {[
              { t: "THE CAKE", at: T13.cake },
              { t: "THE WRONG TRAIN", at: T13.train },
              { t: "THE SANDWICH", at: T13.sandwich },
            ].map((r, i) => (
              <g key={r.t} transform={`translate(0 ${-80 + i * 90})`} opacity={ease(now, r.at - 0.1, r.at + 0.3)}>
                <rect x={-220} y={-34} width={440} height={68} rx={14} fill="#fffaf0" {...O} strokeWidth={2.4} />
                <T x={0} y={12} t={r.t} size={32} c={PAL.navy} />
              </g>
            ))}
          </g>
        )}
        {liar > 0.01 && (
          <g transform="translate(990 520)" opacity={Math.min(1, liar * 1.6)}>
            <rect x={-260} y={-40} width={520} height={80} rx={16} fill="#ffe1dc" stroke={RED} strokeWidth={3} />
            <T x={0} y={14} t="A MAGNIFICENT LIAR, AGED SIX" size={32} c="#c0392b" />
          </g>
        )}
        {lovely > 0.01 && (
          <g transform="translate(990 620)" opacity={Math.min(1, lovely * 1.6)}>
            <path d="M 0 30 C -60 -10 -40 -60 0 -30 C 40 -60 60 -10 0 30 Z" fill="#e76f51" stroke={INK} strokeWidth={2} />
          </g>
        )}
      </g>
    </L>
  );
  return (
    <>
      <SafeShot now={now} keys={ROOM13_KEYS} worldW={ROOM_W} shot="tw-room13">
        <Room now={now} pic={pic} screen={screen} wall={wall} />
        {/* the sandwich is still in the video player */}
        <rect x={VCR.x + 46} y={VCR.y + 2} width={76} height={24} rx={6} fill="#f1d9a8" stroke="#b98a3a" strokeWidth={4} transform={`rotate(-8 ${VCR.x + 84} ${VCR.y + 14})`} />
        {liar > 0.01 && <Toon x={560} y={905} scale={0.7} body="shirt" color="#ffd166" trousers="#3d405b" hair="spiky" hairColor="#7a4e2d" facing={1} expression="happy" opacity={Math.min(1, liar * 1.6)} />}
        <HostLive now={now} x={ROOM_HOST.x} y={ROOM_HOST.y} scale={HOST_S} facing={-1} pose="free" leftArm={20} rightArm={112} pointer="point" mood="happy" />
      </SafeShot>
      <Pill x={960} y={96} t="BEFORE THE LOUDEST UNCLE TAKES OVER" p={box(now, T13.uncle, T13.separately)} fill="#fff1d6" />
      <Pill x={960} y={96} t="TWO TELLINGS · SEPARATELY" p={box(now, T13.separately + 0.2, T13.harmless)} fill="#eef7ee" />
      <Pill x={960} y={96} t="TRY IT WITH SOMETHING HARMLESS" p={box(now, T13.harmless, T13.liar)} fill="#dde8f7" />
      <Pill x={960} y={96} t="AND SOMETHING LOVELY" p={box(now, T13.lovely + 0.3, W2.from)} fill="#ffe1dc" />
    </>
  );
};

// ================================================================== C · THE PERFECT VIEW (a still from the master) → five words
const FINAL_KEYS: readonly CamKey[] = [
  [W2.to, 1.0, 960, 540],
  [T13.mattered - 0.2, 1.0, 960, 540],
  [T13.below + 0.6, 2.4, 0, 0],
];
const TF = 4.0; // master time: umbrella rolling, the cyclist in the near lane, beacon dark (it always is)
const VF = vanFront(TF);
const CABX = VF - 175;
const WIN_BOTTOM = Y.lane - 340 + 64 + 102; // the cab window's lower edge
const FINAL_KEYS2: readonly CamKey[] = [FINAL_KEYS[0], FINAL_KEYS[1], [T13.below + 0.6, 1.45, CABX + 220, WIN_BOTTOM + 25]]; // wider: the cyclist (next to the van in this master frame) stays whole, Bea inside the top
const WORDS5 = ["I", "COULDN'T", "SEE", "HIS", "HANDS."] as const;
const W5 = WORDS5.map((w) => w.length * 46 + 56); // box widths (72 px letters ≈ 42–46 px each)
const W5_GAP = 30;
const W5_X = (() => {
  const total = W5.reduce((a, b) => a + b, 0) + W5_GAP * (W5.length - 1);
  let x = 960 - total / 2;
  return W5.map((w) => {
    const c = x + w / 2;
    x += w + W5_GAP;
    return c;
  });
})();

const Final: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = MASTER(TF);
  const ringU = box(now, T13.umbrella, T13.mattered);
  const ringB = box(now, T13.bicycle, T13.mattered);
  const ringY = box(now, T13.yellow, T13.mattered);
  const edge = box(now, T13.below, T13.five);
  const paper = ease(now, T13.five - 0.3, T13.five + 0.5);
  const wordAt = (i: number) => T13.hands + i * 0.22;
  return (
    <>
      <SafeShot now={now} keys={FINAL_KEYS2} worldW={STREET_W} shot="tw-final">
        <Street s={s} now={TF} />
        {ringU > 0.01 && s.umbrella && <circle cx={s.umbrella.x} cy={s.umbrella.y} r={70} fill="none" stroke={RED} strokeWidth={7} opacity={Math.min(1, ringU * 1.6)} />}
        {ringB > 0.01 && s.rider !== null && <circle cx={s.rider} cy={Y.near - 60} r={110} fill="none" stroke="#2a9d8f" strokeWidth={7} opacity={Math.min(1, ringB * 1.6)} />}
        {ringY > 0.01 && <circle cx={CABX + 88} cy={Y.lane - 340 + 22} r={50} fill="none" stroke="#e0a000" strokeWidth={7} opacity={Math.min(1, ringY * 1.6)} />}
        {/* the edge of the window: everything below it was never visible */}
        {edge > 0.01 && (
          <g opacity={Math.min(1, edge * 1.6)}>
            <path d={`M ${CABX + 10} ${WIN_BOTTOM} L ${CABX + 140} ${WIN_BOTTOM}`} stroke={RED} strokeWidth={5} strokeDasharray="10 7" />
            <rect x={CABX + 18} y={WIN_BOTTOM + 8} width={112} height={60} rx={6} fill="#3466c9" opacity={0.25} stroke="none" />
            <T x={CABX + 74} y={WIN_BOTTOM + 48} t="?" size={34} c="#ffffff" />
          </g>
        )}
      </SafeShot>
      {/* bare paper, five words, the REPLAY button */}
      {paper > 0.01 && (
        <g opacity={paper}>
          <rect x={0} y={0} width={1920} height={1080} fill={PENCIL.paper} stroke="none" />
          {WORDS5.map((w, i) => {
            const x = W5_X[i];
            const filled = ease(now, wordAt(i), wordAt(i) + 0.25);
            return (
              <g key={w}>
                <rect x={x - W5[i] / 2} y={380} width={W5[i]} height={130} rx={18} fill={filled > 0.5 ? "#ffffff" : "none"} stroke={INK} strokeWidth={3} strokeDasharray={filled > 0.5 ? undefined : "12 9"} />
                <T x={x} y={470} t={w} size={72} c={PAL.navy} o={filled} />
              </g>
            );
          })}
          <T x={960} y={300} t="THE BEST ANSWER" size={50} c={GRAPHITE} />
          <g opacity={ease(now, HANDS_END + 0.2, HANDS_END + 0.6)}>
            <ReplayButton x={960} y={760} glow={0.6} />
          </g>
        </g>
      )}
      <Pill x={960} y={96} t="THE PERFECT VIEW" p={box(now, W2.to, T13.umbrella)} fill="#fff1d6" />
      <Pill x={540} y={1000} t="THE DETAIL THAT MATTERED TO NEIL" p={box(now, T13.mattered + 0.3, T13.asks)} fill="#ffe1dc" />
      <Pill x={540} y={1000} t="HALF AN HOUR OF MATERIAL" p={box(now, T13.material, T13.five - 0.2)} fill="#fff8c9" />
    </>
  );
};

// ================================================================== scenes + sound
const photoPortal = gateRect(STREET13_KEYS, W1.from, STREET_W, PHOTO.x - PHOTO.w / 2, PHOTO.y - PHOTO.h / 2, PHOTO.w, PHOTO.h, 4);
const tvPortal13 = gateRect(ROOM13_KEYS, W2.from, ROOM_W, TV.x, TV.y, TV.w, TV.h, 14);

export const ACT13_SCENES = [
  mkScene("tw-street13", ACT12_END, W1.from, Street13),
  crossScene("tw-dive-photo13", W1.from, W1.to, { outer: Street13, inner: Room13, portal: photoPortal }),
  mkScene("tw-room13", W1.to, W2.from, Room13),
  crossScene("tw-dive-tv13", W2.from, W2.to, { outer: Room13, inner: Final, portal: tvPortal13 }),
  mkScene("tw-final", W2.to, ACT13_END, Final),
];

// bells/chimes ≥ 18 dB under the voice (ding 0.35, sparkle 0.5)
export const ACT13_SFX: SfxCue[] = [
  cue(T13.vicBack, "footsteps", 0.6),
  cue(T13.beeCounter, "swipe"),
  cue(T13.bread, "pop"),
  cue(T13.photo + 0.4, "click"),
  cue(T13.photo + 1.2, "click"),
  cue(T13.mayTalk, "pop-small"),
  cue(T13.influence, "pop-small"),
  cue(T13.wrong, "pop-small"),
  cue(T13.added, "marker"),
  cue(T13.disappeared, "marker"),
  cue(T13.stable, "marker"),
  cue(T13.q1, "pop"),
  cue(T13.either, "ding", 0.15), // measured 12.0 dB under at 0.35 → ≈ 19
  cue(W1.from + 0.1, "whoosh"),
  cue(T13.uncle, "pop"),
  cue(T13.seeing, "pop-small"),
  cue(T13.heard, "pop-small"),
  cue(T13.cake, "click"),
  cue(T13.train, "click"),
  cue(T13.sandwich, "click"),
  cue(T13.liar, "boing"),
  cue(T13.lovely, "sparkle-twinkle", 0.38), // measured 17.9 dB under at 0.5 → ≈ 20
  cue(W2.from + 0.1, "whoosh"),
  cue(T13.umbrella, "pop"),
  cue(T13.bicycle, "pop"),
  cue(T13.yellow, "pop"),
  cue(T13.below, "swipe"),
  cue(T13.five, "whoosh-soft"),
  ...WORDS5.map((_, i) => cue(T13.hands + i * 0.22, "pop-small")),
  cue(HANDS_END + 0.3, "ding", 0.35),
];
export { CAR, lerp };
