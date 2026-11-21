// Story 08 · Part 1 after the hook: Ch 1 "The Open Gate" up to "…as if they were brand new." (64.50 → 174.36 s).
// Master script: Stories/08 WhyBeingToAwareHurts/script-beats.md (Ch 1, lines 54–88). Story 03-style continuous scenes:
//  A  PARTY (wide 4400 set, one SafeShot camera): EyeOut from the hook's RADAR dial into the doorway → glide across the
//     eight guests → ✓ NO YELLING / NO ARGUING / NO DANGER + the INSIDE panel → push to Ethan: radar sweep + the masked
//     LENS (Flow S1 clip slot; 2D eye until the clip exists) → dotted scan lines at 2 / 5 / 8 s → the needle jumps while
//     he smiles → "Hey everyone…" → Mark arrives behind him and sees only the guacamole. MatchFill out of Ethan's head.
//  B  2003 · HARVARD board: Carson + Higgins as name-tagged figures (no free photo exists), Peterson's real photo (CC BY-SA,
//     credited), Bazi presenting; "latent inhibition" typed on its words.
//  C  FIREHOSE: back at the party (MatchFill reveal), the room dims, dots pour into Ethan's head; ≈ 11,000,000 bits/s.
//  D  MAIL ROOM (HeadHQ, after a HeadDive): < 50 bits/s reach the desk; the FILTER gate; fridge / shoes / clock stamped
//     KNOWN and shredded (IGNORE); then the gate swings open and the old things land on the desk as NEW.
// Facts (review.md): 11 million in / < 50 bits conscious = "one rough estimate" (Britannica); Carson, Peterson & Higgins
// 2003 (JPSP 85(3)). No invented numbers on screen (the INSIDE panel is a needle).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HAND_FONT } from "../../ExtremeWealth/lib/theme";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { HOOK_DIAL_SCREEN, HOOK_END, HookHeadEnd } from "../hook";
import { Brain, DrMan, DrWoman, Ethan, Guest, Kevin, Mark, PAL, Sarah } from "../lib/cast";
import { MaskedClip } from "../lib/clip";
import { HostLive } from "../lib/host";
import { InsidePanel } from "../lib/panels";
import { Bowl, FEET, PARTY, PARTY_W, Party } from "../lib/places";
import { EyeOut, HeadDive, MatchFill } from "../lib/transitions";
import { EraBadge, HandCaption, PersonCard, Txt } from "../lib/ui";
import { Chip, DataBubble, NameTagPop, Speech, Svg, ThoughtCloud, win } from "../lib/bits";
import { CamKey, SafeShot, circleOnScreen, walk } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const smooth = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const frac = (v: number) => v - Math.floor(v);

/** Flow batch 2 · Scene 1 still (eyes at a party; cleaned, hard-linked). null = the 2D eye inside the lens instead. */
const S1_CLIP: string | null = "aware/flow/flow2-s1-party-eyes-CLEAN.png";

const T = {
  meet: at("Meet Ethan"),
  friday: at("It's Friday night"),
  eight: at("eight people"),
  likes: endOf("he actually likes"),
  yelling: at("Nobody is yelling"),
  arguing: at("Nobody is arguing"),
  danger: at("There is nothing dangerous"),
  before: at("But before Ethan"),
  jacket: at("unzipped his jacket"),
  swept: at("has already swept"),
  two: at("At two seconds"),
  smile: at("the host's smile"),
  eyes: at("but not his eyes"),
  five: at("At five seconds"),
  couple: at("a couple by the window"),
  apart: at("farther apart"),
  bulb: at("A bulb in the hallway"),
  flicker: at("flickering"),
  eight8: at("At eight seconds"),
  snacks: at("by the snacks"),
  pauses: at("pauses for just a beat"),
  yeah: at("Yeah, work's going great"),
  chest: at("And Ethan's chest tightens"),
  outside: at("On the outside, he smiles"),
  hey: at("Hey everyone"),
  coat: endOf("put my coat"),
  inside: at("On the inside, his heart"),
  pounding: at("already pounding"),
  why: at("Why does Ethan's brain"),
  mark: at("his friend Mark"),
  guac: at("noticed the guacamole"),
  guacEnd: endOf("noticed the guacamole"),
  y2003: at("In 2003, at Harvard"),
  carson: at("Shelley Carson"),
  peterson: at("Jordan Peterson"),
  higgins: at("Daniel Higgins"),
  latent: at("latent inhibition", at("tested something called")),
  latentEnd: endOf("latent inhibition", at("tested something called")),
  idea: at("Here's the idea"),
  stream: at("a huge stream"),
  eleven: at("eleven million bits"),
  tiny: at("What you can consciously handle"),
  fifty: at("fifty bits a second"),
  filter: at("your brain has a filter"),
  anything: at("Anything you've met before"),
  known: at("already known, ignore"),
  ignore: at("ignore", at("already known")),
  thats: at("That's latent inhibition"),
  thatsEnd: endOf("That's latent inhibition"),
  fridge: at("The fridge hum"),
  shoes: at("The feel of your shoes"),
  clock: at("The ticking clock"),
  familiar: at("Familiar, so filtered"),
  weaker: at("that filter is weaker"),
  old: at("Old, familiar things"),
  brandNew: endOf("as if they were brand new"),
  lab: at("Here's how you test it in a lab"),
};
export const PART1_END = (T.brandNew + T.lab) / 2;

// Scene windows (each boundary in a pause)
const C0 = T.guacEnd + 0.55; // board (after the MatchFill out of Ethan's head)
const C1 = T.idea - 0.35; // firehose
const C2 = T.tiny - 0.3; // HeadDive → mail room

// ================================================================ shared bits
// ================================================================ A · the party
const ETHAN_X = 800;
const S_ETHAN = 1.4;
const S_GUEST = 1.3;
const headY = (s: number) => FEET - 318 * s;
const EYE = { x: ETHAN_X + 14, y: headY(S_ETHAN) };
const MARK_X = 420;
const KEVIN_X = 1930;
const COUPLE = [2100, 2330] as const;
const SNACK_X = 2540;
const SARAH_X = 1200;
const GAP_Y = 392; // dimension line just above the couple's heads
const LENS = { x: 1085, y: 380, r: 120 };

const P_KEYS: CamKey[] = [
  [HOOK_END, 1.15, 760, 560],
  [T.friday + 0.3, 1.15, 760, 560],
  [T.likes - 0.2, 1.0, 3400, 540],
  [T.yelling + 0.2, 1.0, 3400, 540],
  [T.danger + 0.3, 1.0, 2250, 540],
  [T.before + 0.1, 1.0, 2250, 540],
  [T.swept - 0.1, 1.55, 880, 470],
  [T.two - 0.05, 1.55, 880, 470],
  [T.two + 1.0, 1.0, 1540, 540],
  [T.eight8 - 0.05, 1.0, 1540, 540],
  [T.eight8 + 1.0, 1.12, 2520, 540],
  [T.chest - 0.1, 1.12, 2520, 540],
  [T.chest + 1.0, 1.3, 1000, 520],
  [T.why - 0.1, 1.3, 1000, 520],
  [T.why + 0.9, 1.15, 760, 540],
  [C0 + 1, 1.15, 760, 540],
];

/** Kevin's face, magnified: the smile is there, the eyes stay flat (behind his glasses). Centre (x, y), radius r. */
const SmileCallout: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly p: number }> = ({ x, y, r, p }) => {
  if (p <= 0.01) return null;
  const k = r / 100;
  return (
    <g transform={`translate(${x} ${y}) scale(${(0.7 + 0.3 * p) * k})`} opacity={Math.min(1, p * 1.4)}>
      <circle cx={0} cy={0} r={108} fill={PAL.navy} {...O} strokeWidth={2.4 / k} />
      <circle cx={0} cy={0} r={100} fill="#fde9d6" {...O} strokeWidth={2.2 / k} />
      {/* sandy hair cap */}
      <path d="M -100 -20 Q -96 -100 0 -100 Q 96 -100 100 -20 Q 60 -60 0 -62 Q -60 -60 -100 -20 Z" fill="#c9a46a" {...O} strokeWidth={2.2 / k} />
      {/* glasses with flat, level eyes */}
      <g fill="none" {...O} strokeWidth={3 / k}>
        <circle cx={-38} cy={-4} r={26} />
        <circle cx={38} cy={-4} r={26} />
        <path d="M -12 -6 L 12 -6" />
      </g>
      <path d="M -50 -4 L -26 -4 M 26 -4 L 50 -4" stroke={INK} strokeWidth={5 / k} strokeLinecap="round" />
      {/* the big smile */}
      <path d="M -44 40 Q 0 82 44 40" fill="#fff" {...O} strokeWidth={3 / k} />
    </g>
  );
};
/** Dashed look-line from Ethan's eye to a target, drawn on by `p`, faded by `fade`; `lift` arcs it over the heads in
 *  between; `stop` ends it short of the target (never a dot on a face). */
const EyeLine: React.FC<{ readonly to: { readonly x: number; readonly y: number }; readonly p: number; readonly fade?: number; readonly stop?: number; readonly lift?: number }> = ({
  to,
  p,
  fade = 1,
  stop = 0,
  lift = 0,
}) => {
  if (p <= 0.01 || fade <= 0.01) return null;
  const c = { x: (EYE.x + to.x) / 2, y: Math.min(EYE.y, to.y) - lift };
  const at = (k: number) => ({
    x: (1 - k) * (1 - k) * EYE.x + 2 * k * (1 - k) * c.x + k * k * to.x,
    y: (1 - k) * (1 - k) * EYE.y + 2 * k * (1 - k) * c.y + k * k * to.y,
  });
  const d = Math.hypot(to.x - EYE.x, to.y - EYE.y) || 1;
  const kEnd = p * (1 - stop / d);
  const pts = Array.from({ length: 41 }, (_, i) => at((i / 40) * kEnd));
  const end = pts[pts.length - 1];
  return (
    <g opacity={fade}>
      <path d={`M ${pts.map((q) => `${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(" L ")}`} stroke={PAL.teal} strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" fill="none" />
      <circle cx={end.x} cy={end.y} r={9} fill={PAL.teal} stroke={INK} strokeWidth={2} />
    </g>
  );
};
/** Small stopwatch chip: "2 s", "5 s", "8 s" (screen space). */
const Stopwatch: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number }> = ({ x, y, t, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.1, p)})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-92} y={-36} width={184} height={72} rx={36} fill={PAL.paper} {...O} strokeWidth={2.6} />
      <g {...O}>
        <rect x={-62} y={-30} width={14} height={8} rx={2} fill={PAL.mustard} />
        <circle cx={-55} cy={4} r={22} fill={PAL.mustard} />
        <circle cx={-55} cy={4} r={15} fill={PAL.paper} />
        <path d="M -55 4 L -55 -7 M -55 4 L -47 9" strokeWidth={2.6} />
      </g>
      <Txt x={22} y={14} t={t} size={40} color={PAL.navy} />
    </g>
  ) : null;
const ETHAN_BUBBLES = (
  [
    [800, 172], [910, 190], [1015, 232], [1100, 308], [770, 300], [870, 288],
    [975, 318], [1060, 392], [1125, 488], [990, 444], [1032, 548],
  ] as const
).map(([x, y], i) => ({ x, y, kind: i % 4, delay: i * 0.06 }));

/** The 2D stand-in for the Flow eyes clip: one eye darting left, right, up, with a blink; party bokeh behind. */
const EyeFallback: React.FC<{ readonly now: number; readonly x: number; readonly y: number; readonly r: number }> = ({ now, x, y, r }) => {
  const k = r / 120;
  const u = now - T.swept;
  // darts: hold, then snap to the next target (left, right, up, centre…)
  const TARGETS: readonly (readonly [number, number])[] = [[0, 0], [-26, 2], [26, 0], [6, -16], [-20, 4], [22, -6]];
  const idx = Math.max(0, Math.floor(u / 0.55)) % TARGETS.length;
  const prev = TARGETS[(idx + TARGETS.length - 1) % TARGETS.length];
  const cur = TARGETS[idx];
  const m = smooth(Math.min(1, frac(Math.max(0, u) / 0.55) / 0.25));
  const px = lerp(prev[0], cur[0], m);
  const py = lerp(prev[1], cur[1], m);
  const blink = u > 1.6 && u < 1.75 ? 1 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <rect x={-140} y={-140} width={280} height={280} fill="#3b2a35" stroke="none" />
      {[[-80, -70, 26, "#f2c14e"], [70, -84, 20, "#f4a261"], [-96, 60, 18, "#f4a261"], [90, 70, 28, "#f2c14e"], [10, -100, 14, "#ffe58a"], [-30, 96, 16, "#ffe58a"]].map(([bx, by, br, c], i) => (
        <circle key={i} cx={bx as number} cy={by as number} r={br as number} fill={c as string} opacity={0.45 + 0.2 * Math.sin(now * 3 + i)} stroke="none" />
      ))}
      {/* skin around the eye + brow */}
      <ellipse cx={0} cy={6} rx={128} ry={76} fill="#e9b48f" stroke="none" />
      <path d="M -86 -54 Q 0 -86 86 -50" stroke="#6b3e22" strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M -96 6 Q 0 -66 96 6 Q 0 70 -96 6 Z" fill="#fffaf0" {...O} strokeWidth={2.6} />
      <g>
        <circle cx={px} cy={py + 4} r={34} fill="#7a4a2a" {...O} strokeWidth={2} />
        <circle cx={px} cy={py + 4} r={15} fill={INK} stroke="none" />
        <circle cx={px + 10} cy={py - 6} r={6} fill="#fffaf0" stroke="none" />
      </g>
      {blink > 0 && <path d="M -96 6 Q 0 -66 96 6 Q 0 30 -96 6 Z" fill="#e0a882" {...O} strokeWidth={2.6} />}
    </g>
  );
};

/** The party with everyone in it. `dim` 0–1 darkens the room behind Ethan (firehose); `ethanOn` draws him. */
const PartyWorld: React.FC<{ readonly now: number; readonly dim?: number; readonly over?: React.ReactNode }> = ({ now, dim = 0, over }) => {
  const f = useCurrentFrame();
  const ew = walk(now, HOOK_END + 0.25, HOOK_END + 1.9, 360, ETHAN_X);
  const mw = walk(now, T.friday - 0.1, T.friday + 0.9, 330, MARK_X);
  const markIn = smooth(ramp(now, T.friday - 0.3, T.friday + 0.1));
  const wave = now >= T.hey && now < T.coat + 0.6;
  const scanning = now >= T.pauses - 0.1 && now < T.yeah;
  const ethanMood = now >= T.why + 0.2 && now < C0 ? "worried" : now >= T.before && now < T.two + 0.5 ? "neutral" : "happy";
  return (
    <Party steam={0.6 + 0.3 * Math.sin(f / 9)} doorOpen={ramp(now, HOOK_END, HOOK_END + 0.5)} flicker>
      {/* guests: couch corner, the host, the couple at the window, the snack-table guest, two in the kitchen */}
      <Sarah x={SARAH_X} y={FEET} scale={S_GUEST} sitting expression="neutral" leftArm={12} rightArm={wave ? 150 : 14} />
      <Guest n={2} x={1490} y={FEET} scale={S_GUEST} sitting expression="happy" facing={-1} leftArm={wave ? 150 : 14} rightArm={14} />
      <Kevin x={KEVIN_X} y={FEET} scale={S_GUEST} expression="happy" facing={-1} leftArm={16} rightArm={wave ? 150 : 16} />
      <Guest n={4} x={COUPLE[0]} y={FEET} scale={S_GUEST} expression="neutral" facing={-1} leftArm={10} rightArm={10} />
      <Guest n={1} x={COUPLE[1]} y={FEET} scale={S_GUEST} expression="neutral" facing={1} crossedArms />
      <Guest n={3} x={SNACK_X} y={FEET} scale={S_GUEST} expression={scanning ? "worried" : "happy"} facing={1} leftArm={14} rightArm={40} />
      <Guest n={0} x={3540} y={FEET} scale={S_GUEST} expression="happy" facing={1} leftArm={14} rightArm={30} />
      <Guest n={5} x={3790} y={FEET} scale={S_GUEST} expression="happy" facing={-1} leftArm={20} rightArm={14} />
      {/* Mark steps in behind Ethan */}
      <Mark x={mw.x} y={FEET} scale={S_GUEST} walkPhase={mw.walkPhase} opacity={markIn} expression={now >= T.guac ? "grin" : "happy"} leftArm={14} rightArm={14} />
      {dim > 0.01 && <rect x={-200} y={-200} width={PARTY_W + 400} height={1500} fill="#2b3157" opacity={0.5 * dim} stroke="none" />}
      <Ethan
        coat
        x={ew.x}
        y={FEET}
        scale={S_ETHAN}
        walkPhase={ew.walkPhase}
        expression={dim > 0.05 ? "neutral" : ethanMood}
        sweat={now >= T.why + 0.8 && now < C0 ? 0.7 : 0}
        leftArm={14}
        rightArm={14}
      />
      {over}
    </Party>
  );
};

const PartyOverlays: React.FC<{ readonly now: number }> = ({ now }) => {
  const coupleMid = { x: (COUPLE[0] + COUPLE[1]) / 2, y: headY(S_GUEST) + 40 };
  const bulb = { x: PARTY.bulb, y: 262 };
  const snack = { x: SNACK_X, y: headY(S_GUEST) };
  return (
    <g>
      {/* name tags as the camera glides past */}
      <g opacity={1 - smooth(ramp(now, T.yelling - 0.3, T.yelling + 0.1))}>
        <NameTagPop now={now} at={T.friday + 0.6} x={MARK_X} y={355} name="Mark" sub="his friend" />
        <NameTagPop now={now} at={T.friday + 1.3} x={SARAH_X} y={440} name="Sarah" />
        <NameTagPop now={now} at={T.friday + 2.0} x={KEVIN_X} y={355} name="Kevin" sub="the host" />
      </g>
      {/* the sweep + the lens */}
      <g opacity={win(now, T.jacket - 0.2, T.two + 0.2, 0.5, 0.5)}>
        <circle cx={ETHAN_X} cy={headY(S_ETHAN) - 4} r={175} fill="none" stroke={PAL.teal} strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" />
        <circle
          cx={ETHAN_X + Math.sin(frac((now - T.jacket) * 0.8) * Math.PI * 2) * 175}
          cy={headY(S_ETHAN) - 4 - Math.cos(frac((now - T.jacket) * 0.8) * Math.PI * 2) * 175}
          r={11}
          fill="#7fe0b0"
          stroke={INK}
          strokeWidth={2}
        />
      </g>
      <MaskedClip
        now={now}
        at={T.swept - 0.2}
        shape={{ kind: "circle", ...LENS }}
        src={S1_CLIP}
        captionAt="above"
        p={win(now, T.swept - 0.25, T.two - 0.1, 0.45, 0.45)}
        fallback={<EyeFallback now={now} {...LENS} />}
      />
      {/* 2 s · the host's smile */}
      <EyeLine to={{ x: KEVIN_X - 14, y: headY(S_GUEST) - 92 }} stop={10} lift={160} p={smooth(ramp(now, T.smile - 0.3, T.smile + 0.3))} fade={1 - smooth(ramp(now, T.five + 1.0, T.five + 1.4))} />
      <path
        d={`M ${KEVIN_X - 40} ${330} L ${KEVIN_X - 10} ${headY(S_GUEST) - 64}`}
        stroke={PAL.navy}
        strokeWidth={3}
        strokeDasharray="8 8"
        fill="none"
        opacity={win(now, T.smile + 0.3, T.five + 1.0)}
      />
      <SmileCallout x={KEVIN_X - 60} y={222} r={100} p={win(now, T.smile + 0.25, T.five + 1.0, 0.4, 0.4)} />
      <Chip x={KEVIN_X - 330} y={222} t="MOUTH ONLY" p={popAt(now, T.eyes) * (1 - smooth(ramp(now, T.five + 1.0, T.five + 1.4)))} size={30} />
      {/* 5 s · the couple + the bulb */}
      <EyeLine to={{ x: coupleMid.x - 60, y: GAP_Y + 4 }} stop={20} lift={120} p={smooth(ramp(now, T.couple - 0.2, T.couple + 0.4))} fade={1 - smooth(ramp(now, T.eight8 + 0.3, T.eight8 + 0.7))} />
      <g opacity={win(now, T.apart, T.eight8 + 0.3)}>
        <path d={`M ${COUPLE[0]} ${GAP_Y} L ${COUPLE[1]} ${GAP_Y} M ${COUPLE[0]} ${GAP_Y - 18} L ${COUPLE[0]} ${GAP_Y + 18} M ${COUPLE[1]} ${GAP_Y - 18} L ${COUPLE[1]} ${GAP_Y + 18}`} stroke={PAL.orange} strokeWidth={7} strokeLinecap="round" />
        <path
          d={`M ${COUPLE[0] + 22} ${GAP_Y - 14} L ${COUPLE[0] + 6} ${GAP_Y} L ${COUPLE[0] + 22} ${GAP_Y + 14} M ${COUPLE[1] - 22} ${GAP_Y - 14} L ${COUPLE[1] - 6} ${GAP_Y} L ${COUPLE[1] - 22} ${GAP_Y + 14}`}
          stroke={PAL.orange}
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <Chip x={coupleMid.x} y={GAP_Y - 66} t="GAP" p={popAt(now, T.apart + 0.2) * (1 - smooth(ramp(now, T.eight8 + 0.3, T.eight8 + 0.7)))} size={30} />
      <EyeLine to={bulb} stop={40} p={smooth(ramp(now, T.bulb - 0.2, T.bulb + 0.4))} fade={1 - smooth(ramp(now, T.eight8 + 0.3, T.eight8 + 0.7))} />
      <Chip x={bulb.x + 180} y={200} t="FLICKER" p={popAt(now, T.flicker) * (1 - smooth(ramp(now, T.eight8 + 0.3, T.eight8 + 0.7)))} size={30} />
      {/* 8 s · the pause by the snacks (the look-line comes in from Ethan, off to the left) */}
      <EyeLine to={snack} stop={66} lift={420} p={smooth(ramp(now, T.snacks - 0.2, T.snacks + 0.4))} fade={1 - smooth(ramp(now, T.chest + 0.2, T.chest + 0.6))} />
      <Chip x={SNACK_X + 170} y={350} t="pause…" p={win(now, T.pauses, T.yeah - 0.05, 0.3, 0.25)} size={30} color={PAL.blue} />
      <Speech
        x={SNACK_X + 150}
        y={290}
        lines={["Yeah, work's going great."]}
        tx={SNACK_X + 40}
        ty={headY(S_GUEST) - 70}
        p={popAt(now, T.yeah) * (1 - smooth(ramp(now, T.chest + 0.2, T.chest + 0.6)))}
        size={30}
      />
      {/* "Hey everyone, where should I put my coat?" */}
      <Speech
        x={1060}
        y={290}
        lines={["Hey everyone,", "where should I put my coat?"]}
        tx={ETHAN_X + 70}
        ty={headY(S_ETHAN) - 40}
        p={popAt(now, T.hey) * (1 - smooth(ramp(now, T.inside + 1.2, T.inside + 1.6)))}
        size={28}
      />
      {/* Ethan's head full of room data vs Mark's single bubble: the guacamole */}
      {ETHAN_BUBBLES.map((b, i) => {
        const p = smooth(ramp(now, T.why + 0.2 + b.delay, T.why + 0.6 + b.delay));
        return p > 0.01 ? <DataBubble key={i} x={b.x} y={b.y} kind={b.kind} s={1.2 * p * (0.92 + 0.08 * Math.sin(now * 4 + i))} /> : null;
      })}
      <ThoughtCloud x={MARK_X - 10} y={210} from={{ x: MARK_X + 10, y: headY(S_GUEST) - 70 }} p={popAt(now, T.mark + 0.5)}>
        <Bowl x={MARK_X - 10} y={232} food="#8bbf5a" />
      </ThoughtCloud>
    </g>
  );
};
const PartyScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const shot = (
    <SafeShot now={now} keys={P_KEYS} worldW={PARTY_W}>
      <PartyWorld now={now} over={<PartyOverlays now={now} />} />
    </SafeShot>
  );
  // screen-space: era badge, ✓ stamps, stopwatch, INSIDE panel
  const panelK = Math.max(win(now, T.danger + 0.2, T.before, 0.5, 0.4), win(now, T.chest - 0.1, T.why, 0.45, 0.4));
  const needle = now < T.chest ? 0.12 : now < T.inside ? lerp(0.12, 0.72, smooth(ramp(now, T.chest + 0.2, T.chest + 0.9))) : lerp(0.72, 0.9, smooth(ramp(now, T.pounding - 0.2, T.pounding + 0.4)));
  const bpm = now >= T.pounding - 0.2 ? 2.6 : 1.6;
  const beat = now >= T.chest + 0.2 ? Math.pow(Math.abs(Math.sin((now - T.chest) * Math.PI * bpm)), 6) : 0;
  const head = circleOnScreen(P_KEYS, T.guacEnd, { x: ETHAN_X, y: headY(S_ETHAN) - 8, r: 70 }, PARTY_W);
  const watch = now < T.five ? "2 s" : now < T.eight8 ? "5 s" : "8 s";
  const stamps = 1 - smooth(ramp(now, T.before - 0.2, T.before + 0.2));
  const screen = (
    <g>
      {shot}
      <EraBadge text="FRIDAY · 7:30 PM" pop={win(now, T.friday - 0.1, T.yelling - 0.2, 0.5, 0.4)} />
      <Chip x={560} y={1000} t="NO YELLING" p={popAt(now, T.yelling) * stamps} size={32} tick />
      <Chip x={960} y={1000} t="NO ARGUING" p={popAt(now, T.arguing) * stamps} size={32} tick />
      <Chip x={1360} y={1000} t="NO DANGER" p={popAt(now, T.danger) * stamps} size={32} tick />
      <Stopwatch x={960} y={1000} t={watch} p={popAt(now, T.two) * (1 - smooth(ramp(now, T.chest - 0.2, T.chest + 0.2)))} />
      {panelK > 0.01 && (
        <g opacity={panelK}>
          <InsidePanel x={1420 + (1 - panelK) * 560} y={60} inside={needle} beat={beat} />
        </g>
      )}
    </g>
  );
  return (
    <AbsoluteFill>
      <Svg>
        {now < T.guacEnd ? (
          <EyeOut now={now} start={HOOK_END} dur={1.25} eye={HOOK_DIAL_SCREEN} inside={<HookHeadEnd now={HOOK_END} />} outside={screen} />
        ) : (
          <MatchFill now={now} start={T.guacEnd + 0.03} dur={0.5} x={head.x} y={head.y} r0={head.r} color={BOARD_BG} from={screen} />
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ B · 2003 · Harvard
export const BOARD_BG = "#e8eefb";
const BoardScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const pc = popAt(now, T.carson);
  const pp = popAt(now, T.peterson);
  const ph = popAt(now, T.higgins);
  const host = smooth(ramp(now, t0 + 0.2, t0 + 0.8));
  const pointing = now >= T.carson - 0.2;
  const grow = (x: number, p: number, node: React.ReactNode) =>
    p > 0.01 ? (
      <g transform={`translate(${x} ${FEET}) scale(${Math.min(1.06, 0.6 + 0.4 * p)}) translate(${-x} ${-FEET})`} opacity={Math.min(1, p * 1.5)}>
        {node}
      </g>
    ) : null;
  return (
    <AbsoluteFill style={{ background: BOARD_BG }}>
      <Svg>
        <rect x={-20} y={FEET + 20} width={1960} height={200} fill="#cfd9ec" stroke="none" />
        <path d={`M -20 ${FEET + 20} L 1940 ${FEET + 20}`} {...O} />
        <EraBadge text="2003 · HARVARD" pop={popAt(now, T.y2003)} />
        {grow(330, pc, <DrWoman x={330} y={FEET} scale={1.15} expression="happy" leftArm={14} rightArm={14} />)}
        {pc > 0.01 && <NameTagPop now={now} at={T.carson + 0.15} x={330} y={980} name="Shelley Carson" sub="psychologist · lead author" />}
        {pp > 0.01 && (
          <g opacity={Math.min(1, pp * 1.5)}>
            <PersonCard x={860} y={500} src="aware/people/peterson-2018-skidmore.jpg" name="Jordan Peterson" sub="co-author" s={0.8 * Math.min(1.05, 0.7 + 0.3 * pp)} />
            <Txt x={860} y={745} t="Photo: Gage Skidmore, 2018 · CC BY-SA 3.0" size={20} color="#5c6672" />
          </g>
        )}
        {grow(1290, ph, <DrMan x={1290} y={FEET} scale={1.15} expression="happy" leftArm={14} rightArm={14} />)}
        {ph > 0.01 && <NameTagPop now={now} at={T.higgins + 0.15} x={1290} y={980} name="Daniel Higgins" sub="co-author" />}
        <HandCaption now={now} text="latent inhibition" start={T.latent} end={T.latentEnd} x={860} y={215} size={66} light={false} />
        <HostLive
          now={now}
          x={lerp(2150, 1770, host)}
          y={1010}
          scale={0.68}
          facing={-1}
          pose={pointing ? "free" : "hips"}
          rightArm={pointing ? 118 : 28}
          leftArm={30}
          pointer={pointing ? "point" : "none"}
          mood={now >= T.latent ? "thinking" : "happy"}
        />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ C · the firehose (back at the party)
const F_KEYS: CamKey[] = [
  [C1, 1.25, 900, 500],
  [C2, 1.4, 860, 490],
  [C2 + 5, 1.4, 860, 490],
];
const HEAD_IN = { x: ETHAN_X + 2, y: headY(S_ETHAN) - 74 };
const SOURCES = [
  { x: 1270, y: 330, c: PAL.skyLight, label: "SIGHT", lx: 1290, ly: 262 },
  { x: 440, y: 250, c: "#ffd27a", label: "SOUND", lx: 440, ly: 196 },
  { x: 590, y: 470, c: "#ffb7a0", label: "TOUCH", lx: 600, ly: 600 },
] as const;
/** Dots pouring from the three senses into Ethan's head. `amount` 0–1. */
const Firehose: React.FC<{ readonly now: number; readonly amount: number }> = ({ now, amount }) => {
  const n = Math.round(90 * amount);
  return (
    <g>
      {Array.from({ length: n }, (_, k) => {
        const s = SOURCES[k % 3];
        const u = frac(now * 0.85 + k * 0.1373);
        const jx = ((k * 53) % 50) - 25;
        const jy = ((k * 31) % 40) - 20;
        const e = u * u;
        const bend = Math.sin(u * Math.PI) * (k % 2 ? 18 : -18);
        const x = lerp(s.x + jx, HEAD_IN.x, e) + bend * 0.4;
        const y = lerp(s.y + jy, HEAD_IN.y, e) + bend;
        const o = Math.min(1, u * 5) * (1 - smooth(ramp(u, 0.8, 0.94)));
        return <circle key={k} cx={x} cy={y} r={9} fill={s.c} opacity={o} stroke={INK} strokeWidth={1.4} />;
      })}
    </g>
  );
};
const FirehoseView: React.FC<{ readonly now: number }> = ({ now }) => {
  const amount = smooth(ramp(now, T.stream - 0.3, T.stream + 0.6)) * lerp(0.55, 1, smooth(ramp(now, T.eleven - 0.2, T.eleven + 0.6)));
  return (
    <g>
      <SafeShot now={now} keys={F_KEYS} worldW={PARTY_W}>
        <PartyWorld
          now={now}
          dim={0.24 * smooth(ramp(now, C1 + 0.3, T.stream))}
          over={
            <g>
              <Firehose now={now} amount={amount} />
              {SOURCES.map((s, i) => (
                <Chip key={s.label} x={s.lx} y={s.ly} t={s.label} p={popAt(now, T.stream + 0.15 * i)} size={28} />
              ))}
            </g>
          }
        />
      </SafeShot>
      <Chip x={960} y={110} t="≈ 11,000,000 bits a second" p={popAt(now, T.eleven)} size={40} color={PAL.navy} />
      {now >= T.eleven + 0.3 && (
        <g opacity={smooth(ramp(now, T.eleven + 0.3, T.eleven + 0.7))}>
          <rect x={790} y={160} width={340} height={56} rx={28} fill={PAL.paper} opacity={0.92} stroke={INK} strokeWidth={2} />
          <text x={960} y={199} textAnchor="middle" fontFamily={HAND_FONT} fontSize={38} fill={PAL.navy} stroke="none">
            one rough estimate
          </text>
        </g>
      )}
    </g>
  );
};
const FirehoseScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const head = circleOnScreen(F_KEYS, C1, { x: ETHAN_X, y: headY(S_ETHAN) - 8, r: 70 }, PARTY_W);
  return (
    <AbsoluteFill>
      <Svg>
        <MatchFill now={now} start={C1} dur={0.6} x={head.x} y={head.y} r0={head.r} color={BOARD_BG} mode="reveal" to={<FirehoseView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ D · inside: the mail room (own full-frame set)
// HeadHQ's mail room is only 1200 wide, so every frame showed a half-cut radar; this beat gets its own 1920 room in the
// HQ pinks: SENSES pipe → FILTER gate → chute + belt into the IGNORE bin · a slide past the gate to the "YOU, AWARE" desk.
const MAIL_W = 1920;
const M_KEYS: CamKey[] = [
  [C2, 1.0, 960, 540],
  [T.fifty - 0.5, 1.0, 960, 540],
  [T.fifty + 0.6, 1.12, 1100, 540],
  [T.filter - 0.2, 1.12, 1100, 540],
  [T.filter + 0.9, 1.0, 960, 540],
  [T.weaker - 0.1, 1.0, 960, 540],
  [PART1_END + 2, 1.0, 960, 540],
];
const PIPE = { x: 300, mouth: 330 };
const GATE = { x: 384, top: 372, len: 150 };
const BELT = { x0: 230, x1: 900, y: 650 };
const BIN = { x: 1000, top: 690 };
const SLIDE = { x0: 404, y0: 452, x1: 1196, y1: 628 };
const DESK = { x: 1320, top: 640, w: 300 };
const BRAIN_X = 1592;
/** "Ignored" route: pipe → down the chute → along the belt → into the bin (u 0–1). */
const downAt = (u: number) => {
  if (u < 0.35) return { x: PIPE.x, y: lerp(PIPE.mouth, BELT.y - 12, u / 0.35) };
  if (u < 0.9) return { x: lerp(PIPE.x, BIN.x - 20, (u - 0.35) / 0.55), y: BELT.y - 12 };
  return { x: BIN.x - 20, y: lerp(BELT.y - 12, BIN.top + 30, (u - 0.9) / 0.1) };
};
/** "Aware" route: pipe → past the gate → down the slide onto the desk (u 0–1). */
const deskAt = (u: number) => {
  if (u < 0.2) return { x: PIPE.x, y: lerp(PIPE.mouth, SLIDE.y0 - 26, u / 0.2) };
  if (u < 0.3) return { x: lerp(PIPE.x, SLIDE.x0, (u - 0.2) / 0.1), y: SLIDE.y0 - 26 };
  const k = (u - 0.3) / 0.7;
  return { x: lerp(SLIDE.x0, SLIDE.x1, k), y: lerp(SLIDE.y0, SLIDE.y1, k) - 14 };
};
type Item = "fridge" | "shoe" | "clock";
const ItemIcon: React.FC<{ readonly kind: Item; readonly x: number; readonly y: number; readonly s?: number }> = ({ kind, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    {kind === "fridge" && (
      <g>
        <rect x={-26} y={-42} width={52} height={84} rx={8} fill="#e6eefb" />
        <path d="M -26 -8 L 26 -8" />
        <path d="M 16 -30 L 16 -18 M 16 2 L 16 22" strokeWidth={4} />
      </g>
    )}
    {kind === "shoe" && <path d="M -40 14 L -36 -18 L -12 -18 Q -4 0 18 2 Q 40 4 42 14 Z" fill={PAL.coral} />}
    {kind === "clock" && (
      <g>
        <circle cx={0} cy={0} r={32} fill={PAL.paper} />
        <path d="M 0 0 L 0 -20 M 0 0 L 13 8" strokeWidth={4} />
      </g>
    )}
  </g>
);
const ITEMS: readonly { readonly kind: Item; readonly t: number }[] = [
  { kind: "fridge", t: T.fridge },
  { kind: "shoe", t: T.shoes },
  { kind: "clock", t: T.clock },
];
const DOT_C = ["#ffd27a", PAL.skyLight, "#ffb7a0"] as const;
const MailSet: React.FC<{ readonly open: number }> = ({ open }) => (
  <g>
    <rect x={-80} y={-80} width={MAIL_W + 160} height={1240} fill="#ffe1ef" stroke="none" />
    <path d={`M -80 0 Q ${MAIL_W / 2} 120 ${MAIL_W + 80} 0 L ${MAIL_W + 80} -80 L -80 -80 Z`} fill="#f7c4dc" stroke="none" />
    <rect x={-80} y={FEET} width={MAIL_W + 160} height={260} fill="#f2b5d1" stroke="none" />
    <path d={`M -80 ${FEET} L ${MAIL_W + 80} ${FEET}`} {...O} />
    {/* SENSES pipe + funnel, the chute guides */}
    <g {...O}>
      <rect x={PIPE.x - 48} y={-90} width={96} height={PIPE.mouth + 60} fill="#9aa3ad" />
      <path d={`M ${PIPE.x - 76} ${PIPE.mouth - 34} L ${PIPE.x + 76} ${PIPE.mouth - 34} L ${PIPE.x + 48} ${PIPE.mouth} L ${PIPE.x - 48} ${PIPE.mouth} Z`} fill="#8d949c" />
      <path d={`M ${PIPE.x - 40} ${PIPE.mouth + 40} L ${PIPE.x - 40} ${BELT.y - 40} M ${PIPE.x + 40} ${GATE.top + GATE.len + 20} L ${PIPE.x + 40} ${BELT.y - 40}`} stroke="#d9a3bd" strokeWidth={4} fill="none" />
    </g>
    {/* the belt into the IGNORE bin */}
    <g {...O}>
      <rect x={BELT.x0 + 30} y={BELT.y + 14} width={14} height={FEET - BELT.y - 14} fill="#8d949c" />
      <rect x={BELT.x1 - 50} y={BELT.y + 14} width={14} height={FEET - BELT.y - 14} fill="#8d949c" />
      <rect x={BELT.x0} y={BELT.y} width={BELT.x1 - BELT.x0} height={28} rx={14} fill="#9aa3ad" />
      {Array.from({ length: 6 }, (_, k) => (
        <circle key={k} cx={BELT.x0 + 26 + k * ((BELT.x1 - BELT.x0 - 52) / 5)} cy={BELT.y + 14} r={9} fill="#5c6672" />
      ))}
      <path d={`M ${BIN.x - 100} ${BIN.top} L ${BIN.x + 100} ${BIN.top} L ${BIN.x + 84} ${FEET} L ${BIN.x - 84} ${FEET} Z`} fill="#9aa3ad" />
      <rect x={BIN.x - 112} y={BIN.top - 22} width={224} height={26} rx={8} fill="#7d8796" />
    </g>
    <Txt x={BIN.x} y={BIN.top + 120} t="IGNORE" size={34} color={PAL.paper} />
    {/* the slide past the gate to the desk */}
    <g {...O}>
      <path d={`M ${SLIDE.x0} ${SLIDE.y0} L ${SLIDE.x1} ${SLIDE.y1} L ${SLIDE.x1} ${SLIDE.y1 + 16} L ${SLIDE.x0} ${SLIDE.y0 + 16} Z`} fill="#e59bbd" />
      <rect x={1129} y={614} width={12} height={FEET - 614} fill="#d27aa3" />
    </g>
    {/* the FILTER gate: a post + a swing door across the way to the slide */}
    <g {...O}>
      <rect x={GATE.x - 4} y={GATE.top - 24} width={18} height={GATE.len + 40} rx={4} fill={PAL.woodDark} />
      <g transform={`rotate(${-78 * open} ${GATE.x + 12} ${GATE.top})`}>
        <rect x={GATE.x + 12} y={GATE.top} width={16} height={GATE.len} rx={4} fill={PAL.mustard} />
        <path d={`M ${GATE.x + 12} ${GATE.top + 40} L ${GATE.x + 28} ${GATE.top + 40} M ${GATE.x + 12} ${GATE.top + 90} L ${GATE.x + 28} ${GATE.top + 90}`} />
      </g>
    </g>
    {/* the desk where awareness happens: a lamp */}
    <g {...O}>
      <rect x={DESK.x - DESK.w / 2 + 20} y={DESK.top + 22} width={18} height={FEET - DESK.top - 22} fill={PAL.woodDark} />
      <rect x={DESK.x + DESK.w / 2 - 38} y={DESK.top + 22} width={18} height={FEET - DESK.top - 22} fill={PAL.woodDark} />
      <rect x={DESK.x - DESK.w / 2} y={DESK.top} width={DESK.w} height={24} rx={6} fill={PAL.wood} />
      <path d={`M ${DESK.x + 110} ${DESK.top} L ${DESK.x + 110} ${DESK.top - 90} L ${DESK.x + 70} ${DESK.top - 130}`} strokeWidth={5} fill="none" />
      <path d={`M ${DESK.x + 40} ${DESK.top - 118} L ${DESK.x + 100} ${DESK.top - 150} L ${DESK.x + 84} ${DESK.top - 104} Z`} fill={PAL.mustard} />
    </g>
    <circle cx={DESK.x + 66} cy={DESK.top - 92} r={34} fill="#fff3b0" opacity={0.6} stroke="none" />
  </g>
);
const MailRoom: React.FC<{ readonly now: number }> = ({ now }) => {
  const f = useCurrentFrame();
  const open = smooth(ramp(now, T.weaker + 0.2, T.weaker + 1.0));
  const deskShare = open > 0.3 ? 3 : 24; // every n-th dot gets past the gate
  const n = 60;
  const pile = Math.min(12, Math.max(0, Math.floor((now - T.old - 0.6) * 4)));
  const brainBusy = now >= T.old + 0.8;
  return (
    <g>
      <MailSet open={open} />
      {/* the stream: most dots go to the bin; a trickle (later a flood) slides to the desk */}
      {Array.from({ length: n }, (_, k) => {
        const toDesk = k % deskShare === 0;
        const u = frac((f / 30) * 0.42 + k / n);
        const p = toDesk ? deskAt(u) : downAt(u);
        const o = Math.min(1, u * 10) * (toDesk ? 1 - smooth(ramp(u, 0.95, 1)) : 1 - smooth(ramp(u, 0.96, 1)));
        const jx = toDesk || u > 0.35 ? 0 : ((k * 13) % 44) - 22;
        return <circle key={k} cx={p.x + jx} cy={p.y} r={9} fill={DOT_C[k % 3]} opacity={o} stroke={INK} strokeWidth={1.4} />;
      })}
      <Chip x={DESK.x - 110} y={DESK.top - 112} t="NEW?!" p={popAt(now, T.old + 2.7)} size={26} fill={PAL.mustard} />
      {Array.from({ length: pile }, (_, k) => (
        <circle key={k} cx={DESK.x - 120 + (k % 6) * 22} cy={DESK.top - 10 - Math.floor(k / 6) * 18} r={9} fill={DOT_C[k % 3]} stroke={INK} strokeWidth={1.4} />
      ))}
      {/* fridge, shoes, clock: KNOWN → down to the bin. Once the gate is weak they come back up the slide as NEW */}
      {ITEMS.map((it, i) => {
        const u = ramp(now, it.t + 0.25, it.t + 2.9, 0.06, 1);
        const back = ramp(now, T.old + i * 0.45, T.old + 1.7 + i * 0.45);
        if (now >= it.t && u < 1) {
          const p = downAt(u);
          return (
            <g key={it.kind}>
              <ItemIcon kind={it.kind} x={p.x} y={p.y - 30} s={Math.min(1, ramp(now, it.t, it.t + 0.25) * 1.1)} />
              <Chip x={p.x - 112} y={p.y - 36} t="KNOWN" p={popAt(now, it.t + 0.4) * (1 - smooth(ramp(u, 0.86, 0.95)))} size={24} fill="#d9dde3" color="#5c6672" />
            </g>
          );
        }
        if (back > 0) {
          const land = { x: DESK.x - 80 + i * 66, y: DESK.top - 36 };
          const q = back >= 1 ? land : deskAt(back);
          return (
            <g key={it.kind}>
              <ItemIcon kind={it.kind} x={q.x} y={q.y} s={0.8} />
            </g>
          );
        }
        return null;
      })}
      <Brain x={BRAIN_X} y={FEET} scale={0.64} mood={brainBusy ? "worried" : "happy"} leftArm={brainBusy ? 112 : 30} rightArm={brainBusy ? 70 : 20} />
      {/* labels in the set */}
      <Chip x={PIPE.x + 190} y={170} t="SENSES" p={popAt(now, C2 + 1.2)} size={30} />
      <Chip x={DESK.x} y={372} t="YOU, AWARE" p={popAt(now, T.tiny + 0.6)} size={32} fill={PAL.mustard} />
      <Chip x={DESK.x} y={458} t="< 50 bits a second" p={popAt(now, T.fifty)} size={28} color={PAL.navy} />
      <Chip x={GATE.x + 150} y={296} t="FILTER" p={popAt(now, T.filter + 0.2)} size={30} fill={PAL.mustard} />
      <HostLive
        now={now}
        x={1790}
        y={FEET}
        scale={0.68}
        facing={1}
        pose={now >= T.filter && now < T.weaker ? "free" : "hips"}
        leftArm={now >= T.filter ? 74 : 30}
        rightArm={28}
        pointer="up"
        mood={now >= T.weaker ? "surprised" : "happy"}
      />
    </g>
  );
};
const MailScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const head = circleOnScreen(F_KEYS, C2, { x: ETHAN_X, y: headY(S_ETHAN) - 8, r: 70 }, PARTY_W);
  const inside = (
    <SafeShot now={now} keys={M_KEYS} worldW={MAIL_W}>
      <MailRoom now={now} />
    </SafeShot>
  );
  return (
    <AbsoluteFill>
      <Svg>
        <HeadDive now={now} start={C2} dur={1.3} head={head} outside={<FirehoseView now={C2} />} inside={inside} />
        <HandCaption now={now} text="latent inhibition" start={T.thats} end={T.thatsEnd} hide={T.weaker - 0.2} x={700} y={1030} size={60} light={false} />
        <Chip x={700} y={1010} t="LOW LATENT INHIBITION" p={popAt(now, T.weaker + 0.6)} size={34} fill={PAL.mustard} color={PAL.navy} />
      </Svg>
    </AbsoluteFill>
  );
};

/** The mail room through Part 1's camera at `now` (Part 2 opens on Part 1's last frame of it). */
export const MailRoomView: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={M_KEYS} worldW={MAIL_W}>
    <MailRoom now={now} />
  </SafeShot>
);

export const CH1_SCENES: SceneDef[] = [
  { from: HOOK_END, to: C0, C: PartyScene },
  { from: C0, to: C1, C: BoardScene },
  { from: C1, to: C2, C: FirehoseScene },
  { from: C2, to: PART1_END + 1.5, C: MailScene },
];

// Light cues on on-screen events (rotate08 spreads each over its variant family). One heavy cue: the heartbeat.
export const CH1_SFX: SfxCue[] = [
  { at: HOOK_END + 0.02, name: "whoosh" },
  { at: HOOK_END + 0.15, name: "click" },
  { at: T.friday + 0.4, name: "whoosh-soft" },
  { at: T.friday + 1.0, name: "pop-small" },
  { at: T.friday + 2.2, name: "pop-small" },
  { at: T.eight - 0.1, name: "pop-small" },
  { at: T.yelling, name: "pop" },
  { at: T.arguing, name: "pop" },
  { at: T.danger, name: "pop" },
  { at: T.danger + 0.25, name: "swipe" },
  { at: T.before + 0.15, name: "whoosh-soft" },
  { at: T.swept - 0.2, name: "ding" },
  { at: T.two, name: "clock-tick" },
  { at: T.smile, name: "click" },
  { at: T.eyes, name: "pop-small" },
  { at: T.five, name: "clock-tick" },
  { at: T.couple, name: "click" },
  { at: T.apart + 0.2, name: "pop-small" },
  { at: T.bulb, name: "click" },
  { at: T.flicker, name: "pop-small" },
  { at: T.eight8, name: "clock-tick" },
  { at: T.eight8 + 0.2, name: "whoosh-soft" },
  { at: T.yeah, name: "pop" },
  { at: T.chest - 0.05, name: "swipe" },
  { at: T.chest + 0.3, name: "ding" },
  { at: T.hey, name: "pop" },
  { at: T.pounding - 0.1, name: "heartbeat", len: 2.6 },
  { at: T.why + 0.25, name: "pop-small" },
  { at: T.why + 0.8, name: "pop-small" },
  { at: T.guac, name: "ding" },
  { at: T.guacEnd + 0.05, name: "whoosh" },
  { at: T.y2003, name: "swipe" },
  { at: T.carson, name: "pop" },
  { at: T.peterson, name: "camera-shutter" },
  { at: T.higgins, name: "pop" },
  { at: T.latent, name: "marker" },
  { at: C1, name: "whoosh-soft" },
  { at: T.stream, name: "sparkle-twinkle" },
  { at: T.stream + 0.3, name: "pop-small" },
  { at: T.eleven, name: "ding" },
  { at: C2 + 0.05, name: "whoosh" },
  { at: T.fifty, name: "pop-small" },
  { at: T.filter + 0.2, name: "click" },
  { at: T.ignore, name: "swipe" },
  { at: T.thats, name: "marker" },
  { at: T.fridge + 0.45, name: "pop-small" },
  { at: T.shoes + 0.45, name: "pop-small" },
  { at: T.clock, name: "clock-tick" },
  { at: T.familiar, name: "swipe" },
  { at: T.weaker + 0.2, name: "click" },
  { at: T.weaker + 0.6, name: "pop" },
  { at: T.old + 0.3, name: "sparkle-twinkle" },
];
