// Story 17 · ACT 2 = PART 2 (rest of "The first ninety seconds": "Over at the bus stop…" → "Where did you get the material?")
// Claude, 2026-12-09. Story 16 pattern: every line its own picture on its words; places change through gateways.
//  join  Part 1 ends on Bea's pencil sketch (voice-message card) → PULL BACK: it is the left sheet on the accounts wall →
//        zoom in on the right (blue) sheet → DIVE →
//  A  VIC'S ACCOUNT (blue pencil, mirrored — his side of the road): VIC'S ACCOUNT · the van drives left, the cyclist in
//     the far lane goes behind it · freeze on "one horrible second": thought cloud (bike under the van?) · the cyclist
//     comes out, looks back, pedals off · breath · picks up the shopping · egg carton (ONLY SERIOUS INJURY) · TEXT TO
//     WIFE card on its words · blank paper "?" where he can't see what made the van stop → PULL BACK to the wall →
//  B  WALL (host): FIRST TWO ACCOUNTS · ORDINARY · SEQUENCE / SPEED / HANDS ? under each sheet · +20 MIN → HANDS ! →
//     DIVE into the street polaroid →
//  C  STREET (colour, after): Ruth out of the pharmacy, looks at the dent, at the driver · bubble "…phone AGAIN?" ·
//     the CRIMINAL BIOGRAPHY scroll (price: 1 SYLLABLE) · cloud: the imagined previous incident (no phone drawn) →
//     OTHER COMPANY · LAST WEEK → only the COLOUR ✓ · NEIL tag · phone IN POCKET · lunch going cold on the seat ·
//     SUPERVISOR: PHONE RULES · FREEZE → rewind to the impact, cover all but the cab window → reveal the solid DOOR
//     (roof out of frame) · BEST SEAT, STILL CAN'T TELL · a pencil starts drawing on the door · WHERE FROM?
//     Part 3 builds the cutaway van from there.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT1_END, BeaSketch } from "./act1";
import { Pill } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue, mid } from "./lib/cards";
import { Bea, Cyclist, HOST_S, INK, NameTag, Neil, O, PAL, PENCIL, Ruth, Vic } from "./lib/cast";
import { Cloud, DayChip, T } from "./lib/common";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { Phone } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { AccountFrame, Paper } from "./lib/sets1";
import { AccountsWall, CarMirror, EggCarton, POLA, RowChip, SHEET_B, SHEET_V, VIC, VIC_CAR_REAR, VanMirror, VicGround, WALL_HOST_X, WALL_W } from "./lib/sets2";
import { AFTER, CAR, M, MASTER, PEOPLE_S, PHARM, STREET_SIGNS, STREET_W, ShoppingBag, Street, Y, streetNeon } from "./lib/street";
import { NeonGroup } from "./lib/neon";
import { MaskedClip } from "./lib/clip";
import { flowMedia } from "./lib/flow";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot, screenPos, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

const a0 = ACT1_END;
export const T2 = {
  over: at("Over at the bus stop", a0),
  emergency: at("completely different emergency", a0),
  cyclist: at("A cyclist just disappeared", a0),
  horrible: at("For one horrible second", a0),
  underneath: at("went underneath it", a0),
  comes: at("Then the cyclist comes out", a0),
  looks: at("looks back", a0),
  pedalling: at("carries on pedalling", a0),
  breath: at("Vic lets out a breath", a0),
  picks: at("He picks up his shopping", a0),
  eggs: at("A carton of eggs", a0),
  injury: at("only serious injury", a0),
  sends: at("He sends his wife", a0),
  m1: at("Going to be late", a0),
  m2: at("Van hit a parked car", a0),
  m3: at("Thought it got a bike", a0),
  m4: at("Didn't see what made him stop", a0),
  accounts: at("There are our first two accounts", a0),
  ordinary: at("how ordinary they sound", a0),
  sequence: at("exact sequence of events", a0),
  speed: at("Neither volunteers a speed", a0),
  hands: at("what the driver was doing with his hands", a0),
  twenty: at("Within twenty minutes", a0),
  opinion: at("an opinion about those hands", a0),
  ruth: at("First Ruth arrives", a0),
  dent: at("looks at the dent", a0),
  driver: at("looks at the driver", a0),
  depot: at("back to the depot", a0),
  q: at("Was he looking down", a0),
  little: at("That little word", a0),
  bio: at("criminal biography", a0),
  syllable: at("one syllable", a0),
  previous: at("see the previous incident", a0),
  sameVan: at("Same van same distracted", a0),
  scrolling: at("probably scrolling", a0),
  except: at("Except Ruth had a near miss", a0),
  company: at("completely different delivery company", a0),
  colour: at("recognises the colour", a0),
  far: at("as far as her information goes", a0),
  neil: at("his name is Neil", a0),
  pocket: at("a phone in his pocket", a0),
  lunch: at("lunch order going cold", a0),
  supervisor: at("a supervisor who takes", a0),
  stop: at("Let's stop everybody", a0),
  see: at("Could you see Neil's hands", a0),
  door: at("The door was in the way", a0),
  best: at("the best seat", a0),
  draw: at("draw what happened inside", a0),
  material: at("Where did you get the material", a0),
};
const AGAIN = at("Again", endOf("phone again", a0));
const NO = at("No", T2.see + 0.5);
export const ACT2_END = mid("get the material", "Think about everything", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const keyLerp = (now: number, ks: readonly (readonly [number, number])[]) => {
  if (now <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) {
    if (now <= ks[i][0]) {
      const k = (now - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]);
      const e = k * k * (3 - 2 * k);
      return lerp(ks[i - 1][1], ks[i][1], e);
    }
  }
  return ks[ks.length - 1][1];
};

// ------------------------------------------------------------------ travel windows
const J1 = { from: ACT1_END, to: ACT1_END + 1.0 }; // pull back out of Bea's sheet
const J2 = { from: ACT1_END + 1.9, to: ACT1_END + 2.8 }; // dive into Vic's sheet
const J3 = { from: T2.accounts - 0.45, to: T2.accounts + 0.55 }; // pull back out of Vic's sheet
const J4 = { from: T2.ruth - 0.3, to: T2.ruth + 0.65 }; // dive into the polaroid
const RW = { from: T2.see - 0.15, to: T2.see + 0.55 }; // rewind crossfade to the impact

// ================================================================== A · VIC'S ACCOUNT (blue pencil)
/** Flow s5 (the egg carton in the bag) in the egg card; s6 (Vic texting at the stop) beside the TEXT → WIFE card. */
const FLOW_EGGS = flowMedia(5);
const FLOW_TEXT = flowMedia(6);
const EGG_CARD = { x: 1010, y: 200, w: 400, h: 225 } as const; // centre, above the van (clear of its roof + beacon)
const TEXT_PHOTO = { x: 1200, y: 215, w: 400, h: 225 } as const; // centre (right of the screen-space text card)
// whole sheet throughout: the zooms cut Vic at the knees and the fear cloud at the top edge (stills, 2026-12-09)
const VIC_KEYS: readonly CamKey[] = [[J2.to, 1.0, 960, 540]];
// the moment stretches: van + cyclist stop from FREEZE0 to FREEZE1 ("for one horrible second")
const FREEZE0 = T2.cyclist + 1.0;
const FREEZE1 = T2.comes;
const vanX = (t: number) => keyLerp(t, [[J2.to, 1500], [FREEZE0, 950], [FREEZE1, 950], [FREEZE1 + 1.4, VIC_CAR_REAR + 2]]);
// he comes out past the van's right end and looks back in the gap between the van and Vic (not behind Vic's head)
const riderX = (t: number) => keyLerp(t, [[J2.to, 900], [FREEZE0, 1250], [FREEZE1, 1250], [T2.looks - 0.3, 1370], [T2.pedalling, 1410], [T2.pedalling + 1.8, 2200]]);

export const VicSketch: React.FC<{ readonly now: number; readonly camT?: number }> = ({ now, camT }) => {
  const moving = (now > J2.to && now < FREEZE0) || now > FREEZE1;
  const breath = now > T2.breath + 0.3 && now < T2.breath + 1.6 ? Math.sin(((now - T2.breath - 0.3) / 1.3) * Math.PI) : 0;
  const lift = ease(now, T2.picks + 0.2, T2.picks + 0.9);
  const holdPhone = now > T2.sends + 0.4;
  const shock = now > T2.horrible - 0.2 && now < T2.comes + 1.0;
  const cloudP = box(now, T2.horrible + 0.2, T2.comes + 0.8);
  return (
    <>
      <SafeShot now={camT ?? now} keys={VIC_KEYS} worldW={1920} shot="tw-vic">
        <g>
          <Paper w={1920} who="vic" />
          <VicGround />
          {/* the far lane: the cyclist (behind the van from Vic's side) */}
          <Cyclist x={riderX(now)} y={VIC.far} s={0.6} facing={1} spin={moving ? now * 600 : 0} look={now > T2.looks - 0.1 && now < T2.pedalling} />
          <CarMirror x={VIC.car.front} y={VIC.lane} s={AFTER} />
          <VanMirror x={vanX(now)} y={VIC.lane} spin={-vanX(now) / 42} />
          {/* what made him stop: he never saw it → blank paper */}
          {now > T2.m4 - 0.1 && (
            <g opacity={ease(now, T2.m4 - 0.1, T2.m4 + 0.3)}>
              <rect x={VIC.car.front - 60} y={VIC.lane - 200} width={300} height={160} rx={12} fill={PENCIL.paper} stroke={INK} strokeWidth={3} strokeDasharray="12 9" />
              <T x={VIC.car.front + 90} y={VIC.lane - 100} t="?" size={80} c={INK} />
            </g>
          )}
          {/* Vic in the foreground, shopping bag */}
          {lift < 0.99 && <ShoppingBag x={VIC.vic + 110 - 60 * lift} y={VIC.feet - 70 - 300 * lift} />}
          <Vic x={VIC.vic} y={VIC.feet} scale={1.45} facing={-1} expression={shock ? "shock" : now > T2.breath ? "happy" : "worried"} leftItem={lift >= 0.99 && !holdPhone ? <ShoppingBag /> : undefined} hold={holdPhone ? <Phone x={0} y={0} s={0.9} glow={false} /> : undefined} />
          {breath > 0.01 && <path d={`M ${VIC.vic - 70} ${VIC.feet - 1.45 * 262} q -40 -10 -70 4 q -30 12 -60 0`} fill="none" stroke={INK} strokeWidth={4} opacity={breath} />}
          {/* one horrible second: what he fears */}
          <Cloud x={1180} y={230} w={420} h={230} p={cloudP} from={{ x: VIC.vic - 60, y: VIC.feet - 1.45 * 330 }}>
            <g transform="translate(1040 280) scale(0.32)">
              <VanMirror x={0} y={0} />
            </g>
            <circle cx={1250} cy={270} r={26} fill="none" stroke={INK} strokeWidth={6} />
            <T x={1300} y={200} t="!?" size={60} c={INK} />
          </Cloud>
          {now > T2.eggs - 0.2 && now < T2.sends + 0.2 && (
            <g opacity={ease(now, T2.eggs - 0.2, T2.eggs + 0.2) * (1 - ease(now, T2.sends - 0.2, T2.sends + 0.2))}>
              <MaskedClip
                now={now}
                at={T2.eggs}
                src={FLOW_EGGS}
                shape={{ kind: "rect", ...EGG_CARD, rx: 12 }}
                rim="#ffffff"
                capScale={1.4}
                fallback={<EggCarton x={EGG_CARD.x} y={EGG_CARD.y + 5} crack={ease(now, T2.eggs + 0.6, T2.eggs + 1.2)} />}
              />
            </g>
          )}
          {/* gone before the pull-back, so the sheet on the wall (VIC_END) has no photo */}
          <MaskedClip now={now} at={T2.sends} src={FLOW_TEXT} shape={{ kind: "rect", ...TEXT_PHOTO, rx: 12 }} rim="#ffffff" capScale={1.4} p={box(now, T2.sends + 0.4, T2.m4 + 0.6)} />
        </g>
      </SafeShot>
      {/* the text to his wife (his original record), screen space, blue pencil */}
      {now > T2.sends && (
        <g>
          <L kind="overlay">
            <g transform="translate(70 50)" opacity={ease(now, T2.sends, T2.sends + 0.4)}>
              <rect x={0} y={0} width={820} height={330} rx={18} fill="#ffffff" {...O} strokeWidth={3} />
              <T x={40} y={62} t="TEXT → WIFE" size={36} c={INK} anchor="start" />
              {[
                { t: "“Going to be late.", at: T2.m1 },
                { t: "Van hit a parked car.", at: T2.m2 },
                { t: "Thought it got a bike.", at: T2.m3 },
                { t: "Didn't see what made him stop.”", at: T2.m4 },
              ].map((l, i) => (
                <T key={i} x={40} y={124 + i * 50} t={l.t} size={38} c={INK} anchor="start" hand o={ease(now, l.at - 0.05, l.at + 0.25)} />
              ))}
            </g>
          </L>
        </g>
      )}
      <AccountFrame who="vic" />
      <Pill x={1460} y={96} t="VIC'S ACCOUNT" p={box(now, J2.to - 0.1, T2.horrible)} fill="#dde8f7" c={PENCIL.vic} />
      <Pill x={960} y={1000} t="ONE HORRIBLE SECOND" p={box(now, T2.horrible + 0.2, T2.comes)} fill="#dde8f7" c={PENCIL.vic} />
      <Pill x={960} y={1000} t="THE ONLY SERIOUS INJURY" p={box(now, T2.injury, T2.sends)} fill="#dde8f7" c={PENCIL.vic} />
    </>
  );
};

// ================================================================== B · THE ACCOUNTS WALL
const WALL_KEYS: readonly CamKey[] = [
  [J1.to, 1.0, 960, 540],
  [J1.to + 0.15, 1.0, 960, 540],
  [J2.from, 2.5, SHEET_V.x + SHEET_V.w / 2, SHEET_V.y + SHEET_V.h / 2],
  [J3.from, 1.0, 960, 540],
  [J4.from - 0.75, 1.0, 960, 540],
  [J4.from, 1.7, 1500, 300],
];
const VIC_END = J3.from;
const StreetPhoto: React.FC = () => <Street s={AFTER} now={0} o={{ vic: null, bea: false }} />;

const Wall: React.FC<{ readonly now: number }> = ({ now }) => {
  const opinion = now > T2.opinion;
  const rows = [
    { t: "SEQUENCE", at: T2.sequence },
    { t: "SPEED", at: T2.speed },
    { t: "HANDS", at: T2.hands },
  ];
  return (
    <>
      <SafeShot now={now} keys={WALL_KEYS} worldW={WALL_W} shot="tw-wall">
        <AccountsWall bea={<BeaSketch now={ACT1_END} />} vic={<VicSketch now={now < J3.from ? J2.to : VIC_END} />} photo={<StreetPhoto />}>
          {rows.map((r, i) => (
            <g key={r.t}>
              <RowChip x={SHEET_B.x + SHEET_B.w / 2} y={600 + i * 84} t={r.t} c={PENCIL.bea} p={pop(now, r.at)} mark={opinion && i === 2 ? "!" : "x"} hi={i === 2 ? ease(now, T2.hands, T2.hands + 0.4) : 0} />
              <RowChip x={SHEET_V.x + SHEET_V.w / 2} y={600 + i * 84} t={r.t} c={PENCIL.vic} p={pop(now, r.at + 0.15)} mark={opinion && i === 2 ? "!" : "x"} hi={i === 2 ? ease(now, T2.hands, T2.hands + 0.4) : 0} />
            </g>
          ))}
          {now > T2.twenty - 0.1 && (
            <L kind="overlay">
              <g transform={`translate(840 ${852})`} opacity={ease(now, T2.twenty - 0.1, T2.twenty + 0.3)}>
                <rect x={-120} y={-34} width={240} height={68} rx={18} fill="#fff1d6" {...O} strokeWidth={2.6} />
                <circle cx={-78} cy={0} r={22} fill="#ffffff" stroke={INK} strokeWidth={3} />
                <path d={`M -78 0 L -78 -14 M -78 0 L ${-78 + 12 * Math.cos(now * 3)} ${12 * Math.sin(now * 3)}`} stroke={INK} strokeWidth={3} strokeLinecap="round" />
                <T x={22} y={14} t="+20 MIN" size={38} c={PAL.navy} />
              </g>
            </L>
          )}
          <HostLive now={now} x={WALL_HOST_X} y={905} scale={HOST_S} facing={-1} pose="free" leftArm={20} rightArm={112} pointer="point" mood={opinion ? "surprised" : "happy"} opacity={ease(now, J3.to, J3.to + 0.4) * (1 - ease(now, J4.from - 0.8, J4.from - 0.5))} />
        </AccountsWall>
      </SafeShot>
      <Pill x={960} y={96} t="THE FIRST TWO ACCOUNTS" p={box(now, T2.accounts + 0.3, T2.ordinary)} />
      <Pill x={960} y={90} t="ORDINARY" p={box(now, T2.ordinary + 0.4, T2.sequence)} fill="#fff1d6" />
    </>
  );
};

// ================================================================== C · STREET (colour, after) → FREEZE → the cab
export const CAB = { x: CAR.rear - 175, top: Y.lane - 340 }; // van front = CAR.rear in AFTER
export const WIN = { x: CAB.x + 18, y: CAB.top + 64, w: 112, h: 102 };
export const DOOR = { x: CAB.x + 6, y: CAB.top + 52, w: 140, h: 244 };
const ST2_KEYS: readonly CamKey[] = [
  [J4.to, 1.0, 960, 540],
  [T2.dent - 0.4, 1.0, 960, 540],
  [T2.dent + 0.4, 1.15, 880, 600], // bakery sign + clock whole, Neil's feet in, Vic out
  [T2.q - 0.6, 1.15, 880, 600],
  [T2.q + 0.2, 1.0, 960, 540], // bubble, RECORD scroll and the imagined-incident cloud: whole street
  [T2.neil - 0.3, 1.0, 960, 540],
  [T2.neil + 0.5, 1.5, 760, 715], // Neil + the cab; the clock and both signs out of frame
  [T2.supervisor - 0.3, 1.5, 760, 715],
  [T2.supervisor + 0.5, 1.0, 960, 540], // room above the van for Neil's supervisor thought, Neil whole
  [RW.from, 1.0, 960, 540],
  [RW.to + 0.3, 2.6, DOOR.x + DOOR.w / 2, 720],
];
// Ruth steps just out of her door (clear of the pharmacy window, where the Flow s7 clip plays); Bea beside her; Vic back
// at his bus stop (out of frame in every zoomed framing — no edge slivers)
const RUTH = { x0: 1205, x1: 1150 };
const BEA_X = 1290;
const VIC_X = 1800;
const NEIL_X = 540; // left of the fallen umbrella (AFTER: x ≈ 705 on the near lane)
const POCKET_Y = Y.near + 30 - 0.9 * 92; // front trouser pocket
const FLOW_RUTH = flowMedia(7);
const RUTH_CLIP_OUT = Math.min(T2.q - 0.4, J4.from + 7.3); // the clip is 7.8 s long: gone before it ends
const FLOW_BOSS = flowMedia(8);
const STREET2_NEON = streetNeon(STREET_SIGNS);

const Street2: React.FC<{ readonly now: number }> = ({ now }) => {
  const rewind = ease(now, RW.from, RW.to);
  const rw = walk(now, T2.ruth + 0.1, T2.ruth + 0.9, RUTH.x0, RUTH.x1);
  const boss = box(now, T2.supervisor + 0.55, T2.stop); // after the camera has widened (no crop while it grows)
  const cloud = box(now, T2.previous, T2.neil - 0.2);
  const other = ease(now, T2.except + 0.3, T2.except + 0.9);
  const blankRest = ease(now, T2.far, T2.far + 0.5);
  const scroll = ease(now, T2.bio, T2.bio + 1.4);
  const coverP = ease(now, T2.see + 0.2, T2.see + 0.7);
  const doorP = ease(now, T2.door, T2.door + 0.6);
  const people = (
    <>
      <Bea x={BEA_X} y={Y.pave + 30} scale={PEOPLE_S} facing={-1} expression="worried" opacity={1 - rewind} />
      <Ruth x={rw.x} y={Y.pave + 30} scale={PEOPLE_S} facing={-1} walkPhase={rw.walkPhase} expression={now > T2.q ? "angry" : "worried"} opacity={(now > T2.ruth ? 1 : 0) * (1 - rewind)} />
      <Vic x={VIC_X} y={Y.pave + 30} scale={PEOPLE_S} facing={-1} expression="worried" leftItem={<ShoppingBag />} opacity={1 - rewind} />
    </>
  );
  const after = (
    <Street
      s={AFTER}
      now={now}
      o={{
        neon: false,
        bea: false,
        vic: null,
        pharmWin:
          FLOW_RUTH && now < RUTH_CLIP_OUT + 0.4 ? (
            <MaskedClip now={now} at={J4.from} src={FLOW_RUTH} p={box(now, J4.from, RUTH_CLIP_OUT)} shape={{ kind: "rect", x: PHARM.win.x + PHARM.win.w / 2, y: PHARM.win.y + PHARM.win.h / 2, w: PHARM.win.w, h: PHARM.win.h, rx: 8 }} rim={PAL.paper} caption={false} />
          ) : null,
        pave: people,
        van: { driver: false },
        front: (
          <>
            <Neil x={NEIL_X} y={Y.near + 30} scale={0.9} facing={1} expression={now > T2.q ? "shock" : "worried"} />
            {/* lunch going cold on the passenger seat (seen through the cab window) */}
            {now > T2.lunch - 0.1 && (
              <g opacity={ease(now, T2.lunch - 0.1, T2.lunch + 0.3)}>
                <rect x={WIN.x + 40} y={WIN.y + 50} width={46} height={40} rx={6} fill="#e8c89a" stroke={INK} strokeWidth={2} />
                {[0, 1, 2].map((k) => (
                  <path key={k} d={`M ${WIN.x + 52 + k * 12} ${WIN.y + 44} q 6 -12 0 -24`} fill="none" stroke={now > T2.lunch + 1.2 ? "#5aa9e6" : "#9aa3ad"} strokeWidth={3} opacity={1 - 0.7 * ease(now, T2.lunch + 0.6, T2.lunch + 1.6)} />
                ))}
              </g>
            )}
            {now > T2.pocket - 0.1 && now < T2.stop && (
              <g opacity={ease(now, T2.pocket - 0.1, T2.pocket + 0.3)}>
                <rect x={NEIL_X - 15} y={POCKET_Y - 22} width={18} height={30} rx={4} fill="#1d1d1f" stroke={INK} strokeWidth={2} />
                <rect x={NEIL_X - 20} y={POCKET_Y - 6} width={28} height={26} rx={4} fill="#3d405b" stroke={INK} strokeWidth={2} />
                <circle cx={NEIL_X - 6} cy={POCKET_Y} r={30} fill="none" stroke="#e0601f" strokeWidth={4} strokeDasharray="8 6" />
              </g>
            )}
          </>
        ),
      }}
    />
  );
  return (
    <>
      <SafeShot now={now} keys={ST2_KEYS} worldW={STREET_W} shot="tw-street2">
        <g opacity={1 - rewind}>
          {after}
          <NeonGroup props={STREET2_NEON} />
        </g>
        {rewind > 0.01 && <g opacity={rewind}>{<Street s={MASTER(M.impact)} now={now} />}</g>}
        {/* cover everything but the cab window, then reveal the solid door below it */}
        {coverP > 0.01 && (
          <path
            d={`M -200 -200 H ${STREET_W + 200} V 1300 H -200 Z M ${WIN.x} ${WIN.y} h ${WIN.w} v ${lerp(WIN.h, DOOR.y + DOOR.h - WIN.y, doorP)} h ${-WIN.w} Z`}
            fill={PENCIL.paper}
            fillRule="evenodd"
            opacity={0.88 * coverP}
            stroke="none"
          />
        )}
        {/* a pencil starts drawing what's behind the door */}
        {now > T2.draw && (
          <g opacity={ease(now, T2.draw, T2.draw + 0.3)}>
            <path d={`M ${DOOR.x + 30} ${DOOR.y + 190} a 34 34 0 1 1 68 0`} fill="none" stroke="#fdf8ee" strokeWidth={6} strokeLinecap="round" strokeDasharray={`${220 * ease(now, T2.draw + 0.2, T2.draw + 2)} 999`} />
            <path d={`M ${DOOR.x + 104 - 30 * ease(now, T2.draw + 0.2, T2.draw + 2)} ${DOOR.y + 120} l 26 -60 l 12 6 l -26 60 Z`} fill={PAL.mustard} stroke={INK} strokeWidth={2} />
          </g>
        )}
        {/* the speech bubble, the biography scroll, the imagined previous incident */}
        <Speech x={1320} y={180} lines={["Was he looking down", "at his phone AGAIN?"]} tx={RUTH.x1 + 25} ty={Y.pave - 0.8 * 300} p={box(now, T2.q - 0.1, T2.previous - 0.2)} size={34} />
        {now > AGAIN - 0.1 && now < T2.previous && <rect x={1384} y={222} width={104} height={7} rx={3.5} fill="#e0402f" stroke="none" opacity={ease(now, AGAIN - 0.1, AGAIN + 0.2)} />}
        {scroll > 0.01 && now < T2.previous + 0.2 && (
          <L kind="overlay">
            <g opacity={1 - ease(now, T2.previous - 0.3, T2.previous + 0.1)}>
              <rect x={1370} y={410} width={190} height={40 + 420 * scroll} rx={8} fill={PAL.paper} {...O} strokeWidth={2.6} />
              <T x={1465} y={446} t="RECORD" size={30} c="#c0392b" />
              {Array.from({ length: Math.floor(9 * scroll) }, (_, i) => (
                <path key={i} d={`M 1392 ${478 + i * 42} L ${1538 - (i % 3) * 30} ${478 + i * 42}`} stroke="#9aa3ad" strokeWidth={5} />
              ))}
              {now > T2.syllable && (
                <g transform="translate(1340 820) rotate(-8)" opacity={ease(now, T2.syllable, T2.syllable + 0.3)}>
                  <rect x={-20} y={-36} width={250} height={60} rx={12} fill="#ffe1dc" {...O} strokeWidth={2.4} />
                  <T x={105} y={4} t="1 SYLLABLE" size={32} c="#c0392b" />
                </g>
              )}
            </g>
          </L>
        )}
        <Cloud x={1150} y={280} w={460} h={250} p={cloud} from={{ x: RUTH.x1 + 10, y: Y.pave - 0.8 * 300 }}>
          <g opacity={1 - blankRest}>
            <g transform="translate(1276 330) scale(0.42)">
              <g transform={other > 0.5 ? "translate(0 0)" : undefined}>
                <rect x={-600} y={-340} width={425} height={300} rx={16} fill={other > 0.5 ? "#f4a261" : "#3b6fd8"} {...O} strokeWidth={4} />
                <path d="M -175 -40 L -175 -280 L -70 -280 L -6 -150 L 0 -40 Z" fill={other > 0.5 ? "#f4a261" : "#3b6fd8"} {...O} strokeWidth={4} />
                <circle cx={-490} cy={-36} r={42} fill="#2b2d33" />
                <circle cx={-110} cy={-36} r={42} fill="#2b2d33" />
                <circle cx={-125} cy={-215} r={30} fill="#33415c" opacity={0.6} />
              </g>
            </g>
            <T x={1150} y={378} t={other > 0.5 ? "OTHER COMPANY" : "SCROLLING…?"} size={30} c={PAL.navy} />
          </g>
          {blankRest > 0.01 && (
            <g opacity={blankRest}>
              <rect x={960} y={230} width={380} height={150} rx={14} fill={PENCIL.paper} stroke={INK} strokeWidth={3} strokeDasharray="12 9" />
              <rect x={1100} y={260} width={100} height={60} rx={10} fill="#3b6fd8" stroke={INK} strokeWidth={2.4} />
              <T x={1150} y={360} t="COLOUR ✓" size={30} c={PAL.navy} />
            </g>
          )}
        </Cloud>
        {now > T2.neil - 0.1 && now < T2.stop && <NameTag x={NEIL_X - 170} y={Y.near - 260} name="NEIL" />}
        <Cloud x={420} y={300} w={520} h={290} p={boss} from={{ x: NEIL_X + 20, y: Y.near + 30 - 0.9 * 330 }}>
          <MaskedClip now={now} at={T2.supervisor} src={FLOW_BOSS} shape={{ kind: "rect", x: 420, y: 282, w: 300, h: 169, rx: 10 }} rim="#ffffff" caption={false} />
        </Cloud>
      </SafeShot>
      {FLOW_RUTH && now > J4.to && now < RUTH_CLIP_OUT + 0.3 && (() => {
        const c = screenPos(ST2_KEYS, now, PHARM.win.x + PHARM.win.w / 2, PHARM.win.y, STREET_W);
        return (
          <g opacity={1 - ease(now, RUTH_CLIP_OUT - 0.1, RUTH_CLIP_OUT + 0.3)}>
            <rect x={c.x - 150} y={c.y + 8} width={300} height={40} rx={10} fill="#1d1d1f" opacity={0.75} stroke="none" />
            <T x={c.x} y={c.y + 36} t={FLOW_RUTH.endsWith(".png") ? "Illustration · AI image" : "Illustration · AI video"} size={22} c="#ffffff" />
          </g>
        );
      })()}
      {FLOW_BOSS && boss > 0.01 && (() => {
        const c = screenPos(ST2_KEYS, now, 420, 282 + 169 / 2 + 8, STREET_W);
        return (
          <g opacity={Math.min(1, boss * 1.4)}>
            <rect x={c.x - 135} y={c.y + 4} width={270} height={36} rx={10} fill="#1d1d1f" opacity={0.75} stroke="none" />
            <T x={c.x} y={c.y + 30} t="Illustration · AI image" size={22} c="#ffffff" />
          </g>
        );
      })()}
      <Pill x={760} y={84} t="RUTH · PHARMACY" p={box(now, T2.ruth + 0.4, T2.q)} fill="#e6f3ec" />
      <Pill x={960} y={1000} t="THE DENT" p={box(now, T2.dent, T2.driver)} />
      <Pill x={960} y={1000} t="THE DRIVER" p={box(now, T2.driver, T2.q)} />
      <Pill x={560} y={96} t="SAME VAN · SAME DRIVER?" p={box(now, T2.sameVan, T2.except)} fill="#fff1d6" />
      <Pill x={560} y={96} t="LAST WEEK · OTHER COMPANY" p={box(now, T2.except + 0.4, T2.colour)} fill="#ffe1dc" />
      <Pill x={560} y={96} t="ALL SHE KNOWS: THE COLOUR" p={box(now, T2.colour + 0.3, T2.neil)} fill="#eef7ee" />
      <Pill x={1500} y={1000} t="PHONE IN HIS POCKET" p={box(now, T2.pocket, T2.lunch)} />
      <Pill x={1500} y={1000} t="LUNCH GOING COLD" p={box(now, T2.lunch, T2.supervisor)} fill="#dde8f7" />
      <Pill x={1500} y={1000} t="SUPERVISOR: PHONE RULES" p={box(now, T2.supervisor, T2.stop)} fill="#ffe1dc" />
      <Pill x={960} y={96} t="FREEZE" p={box(now, T2.stop, T2.see)} size={50} fill="#d7eef0" />
      <Pill x={960} y={96} t="COULD YOU SEE HIS HANDS?" p={box(now, T2.see + 0.6, T2.door)} />
      <Pill x={960} y={96} t="NO · THE DOOR" p={box(now, T2.door + 0.3, T2.best)} fill="#ffe1dc" />
      <Pill x={960} y={96} t="BEST SEAT · STILL CAN'T TELL" p={box(now, T2.best, T2.draw)} fill="#fff1d6" />
      <Pill x={960} y={96} t="WHERE DID THE MATERIAL COME FROM?" p={box(now, T2.material, 1e9)} fill="#fff8c9" />
      {now > T2.stop && now < RW.from + 0.2 && <rect x={0} y={0} width={1920} height={1080} fill="#8a8f99" opacity={0.28 * ease(now, T2.stop, T2.stop + 0.3)} stroke="none" />}
      <DayChip t="⏪ THE IMPACT" p={box(now, RW.to, T2.door)} />
    </>
  );
};

// ================================================================== scenes + sound
const beaPortal = gateRect(WALL_KEYS, J1.to, WALL_W, SHEET_B.x, SHEET_B.y, SHEET_B.w, SHEET_B.h);
const vicInPortal = gateRect(WALL_KEYS, J2.from, WALL_W, SHEET_V.x, SHEET_V.y, SHEET_V.w, SHEET_V.h);
const vicOutPortal = gateRect(WALL_KEYS, J3.to, WALL_W, SHEET_V.x, SHEET_V.y, SHEET_V.w, SHEET_V.h);
const polaPortal = gateRect(WALL_KEYS, J4.from, WALL_W, POLA.x, POLA.y, POLA.w, POLA.h);
const BeaEnd: React.FC<{ readonly now: number }> = () => <BeaSketch now={ACT1_END} />;

export const ACT2_SCENES = [
  crossScene("tw-pull-bea", J1.from, J1.to, { outer: Wall, inner: BeaEnd, portal: beaPortal, reverse: true }),
  mkScene("tw-wall1", J1.to, J2.from, Wall),
  crossScene("tw-dive-vic", J2.from, J2.to, { outer: Wall, inner: VicSketch, portal: vicInPortal, innerBg: PENCIL.paper }),
  mkScene("tw-vic", J2.to, J3.from, VicSketch),
  crossScene("tw-pull-vic", J3.from, J3.to, { outer: Wall, inner: VicSketch, portal: vicOutPortal, reverse: true }),
  mkScene("tw-wall2", J3.to, J4.from, Wall),
  crossScene("tw-dive-photo", J4.from, J4.to, { outer: Wall, inner: Street2, portal: polaPortal }),
  mkScene("tw-street2", J4.to, ACT2_END, Street2),
];

export const ACT2_SFX: SfxCue[] = [
  cue(J1.from + 0.1, "whoosh-soft", 0.8), // 9.4 → ~11 dB under
  cue(J2.from + 0.1, "whoosh"),
  cue(J2.to, "pop-small"),
  cue(T2.cyclist + 0.4, "swipe"),
  cue(T2.horrible + 0.2, "heartbeat", 0.5),
  cue(T2.comes + 0.6, "whoosh-soft"),
  cue(T2.pedalling, "ding", 0.7), // 16.1 → ~19 dB under
  cue(T2.breath + 0.3, "whoosh-soft", 0.6),
  cue(T2.picks + 0.2, "swipe"),
  cue(T2.eggs + 0.6, "splat", 0.5),
  cue(T2.injury, "pop"),
  cue(T2.sends, "click"),
  cue(T2.m1, "notification"),
  cue(T2.m4, "pop-small"),
  cue(J3.from + 0.1, "whoosh-soft"),
  cue(T2.sequence, "marker"),
  cue(T2.speed, "marker"),
  cue(T2.hands, "marker"),
  cue(T2.twenty, "clock-tick", 0.7),
  cue(T2.opinion + 0.3, "pop"),
  cue(J4.from + 0.1, "whoosh", 0.8), // 9.6 → ~11.5 dB under
  cue(T2.ruth + 0.2, "footsteps", 0.6),
  cue(T2.dent, "pop-small"),
  cue(T2.q - 0.1, "pop"),
  cue(AGAIN, "ding", 0.8), // 16.9 → ~19 dB under
  cue(T2.bio, "swipe"),
  cue(T2.syllable, "pop-small"),
  cue(T2.previous, "sparkle-twinkle", 0.65), // 15.2 → ~19 dB under
  cue(T2.except + 0.3, "swipe"),
  cue(T2.colour + 0.3, "pop"),
  cue(T2.neil, "pop-small"),
  cue(T2.pocket, "click"),
  cue(T2.lunch, "pop-small"),
  cue(T2.supervisor, "deskbell", 0.35), // 13.8 → ~18.5 dB under
  cue(T2.stop, "power-down"),
  cue(RW.from, "whoosh"),
  cue(T2.see + 0.2, "click"),
  cue(NO, "pop"),
  cue(T2.best, "ding", 0.35), // 9.8 → ~19 dB under
  cue(T2.draw, "marker"),
  cue(T2.material, "pop"),
];
