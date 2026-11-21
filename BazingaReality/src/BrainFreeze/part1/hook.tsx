// Part 1 · Hook + the deflection glitch (0:00 → "His boss blinks", ~0:38), one continuous office sequence:
// Rachel hands Ethan a GREAT JOB! trophy → he freezes, three ✗ mistake cards fly out → "1992 · TEXAS LAB" →
// push into his forehead → the control room: the Brain slams the button, ducks behind "IT'S A TRAP!", COST? →
// back out: "Picture Ethan" (3 weeks on the calendar) → Rachel: "AMAZING JOB!" → thought "THANK YOU ✓" cracks →
// blush, sweat, weird laugh, waving hands → three deflection bubbles knock the trophy out of her hands.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, PAL, Rachel, toonHand } from "../lib/cast";
import { Cam04, CONSOLE, ControlRoom, Label, O, Office, SelfMap, Shield, Stage04, Trophy } from "../lib/places";
import { Bubble, EyeView, Note, Tag, Thought, XCard } from "../lib/props";
import { at, endOf } from "../lib/words";

export const HOOK_START = 0;
export const HOOK_END = at("His boss blinks");

const T = {
  compliment: at("compliment"),
  freeze: at("freeze"),
  three: at("three of your"),
  mistakes: at("own mistakes"),
  even: at("even stop"),
  y1992: at("1992"),
  lab: at("Texas lab"),
  found: at("finally found out"),
  and: at("and the cost"),
  cost: at("cost might"),
  surprise: at("surprise you"),
  picture: at("Picture Ethan"),
  weeks: at("three weeks"),
  presentation: at("presentation"),
  boss: at("his boss stops"),
  amazing: at("amazing job"),
  logically: at("Logically"),
  win: at("a win"),
  two: at("two words"),
  thank: at("Thank you", at("two words")),
  instead: at("Instead"),
  hot: at("face gets hot"),
  tight: at("chest tightens"),
  laugh: at("weird little laugh"),
  waves: at("waves both hands"),
  nothing: at("Oh, honestly"),
  team: at("The whole team"),
  slide: at("And I totally"),
  nine: endOf("slide nine"),
};
const FLY = at("slide nine");
const HIT = FLY + 0.35;
const LAND = HIT + 0.4;

const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const EX = 990; // Ethan's feet
const FEET = 905;
const SC = 1.45;
const HEAD = { x: EX + 6, y: FEET - 318 * SC }; // ≈ (1066, 444)
const MOUTH = { x: EX + 10, y: HEAD.y + 26 * SC };
const RX = 1580; // Rachel's spot

// Rachel walks from off-screen right to RX between t and t + dur.
const rachelAt = (now: number, t: number, dur: number) => {
  const k = ramp(now, t, t + dur);
  return { x: lerp(2150, RX, ease(k)), walking: k > 0 && k < 1 };
};

const Snow: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly rot: number }> = ({ x, y, s, rot }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinecap="round">
      {[0, 60, 120].map((a) => (
        <path key={a} d="M -22 0 L 22 0" transform={`rotate(${a})`} stroke={PAL.blue} strokeWidth={10} />
      ))}
      {[0, 60, 120].map((a) => (
        <path key={`w${a}`} d="M -22 0 L 22 0" transform={`rotate(${a})`} stroke={PAL.paper} strokeWidth={4.5} />
      ))}
    </g>
  );

// ---------------------------------------------------------------- office (both visits)
const OfficeShot: React.FC<{ readonly now: number; readonly second: boolean }> = ({ now, second }) => {
  // --- Rachel + the trophy
  const r = second ? rachelAt(now, T.boss, 1.1) : rachelAt(now, -0.2, 1.0);
  const wp = r.walking ? now * 9 : undefined;
  const armAng = 60 - (wp !== undefined ? Math.sin(wp) * 14 : 0);
  const hand = toonHand(r.x, FEET, SC, -1, armAng, true);
  const hitK = second ? ease(ramp(now, HIT, LAND)) : 0;
  const trophyX = lerp(hand.x - 6, 1290, hitK);
  const trophyY = lerp(hand.y + 6, FEET - 45, hitK) - Math.sin(hitK * Math.PI) * 120;
  const rachelExpr = second && now > HIT ? "shock" : "happy";

  // --- Ethan
  const frozen = !second && now > T.freeze;
  const waving = second && now > T.waves && now < HIT + 0.4;
  const wave = Math.sin(now * 11);
  const blush = second ? ramp(now, T.hot, T.hot + 0.7) : ramp(now, T.three, T.three + 0.8);
  const sweat = second ? (now > T.tight + 0.3 ? 2 : now > T.tight ? 1 : 0) : now > T.mistakes ? 1 : 0;
  const shake = frozen && now < T.freeze + 0.5 ? Math.sin(now * 80) * 4 * (1 - (now - T.freeze) / 0.5) : 0;
  const ethanExpr = second
    ? now < T.amazing
      ? "happy"
      : now < T.logically
        ? "shock"
        : now < T.instead
          ? "neutral"
          : "worried"
    : frozen
      ? now < T.three
        ? "shock"
        : "worried"
      : "neutral";

  // --- camera
  const keys: [number, number, number, number][] = second
    ? [
        [T.picture, 1.3, 1000, 470],
        [T.picture + 0.9, 1.0, 960, 540],
        [T.boss, 1.0, 960, 540],
        [T.amazing, 1.08, 1200, 540],
        [T.instead, 1.08, 1200, 540],
        [T.hot + 0.2, 1.3, 1120, 500],
        [T.laugh + 0.8, 1.3, 1120, 500],
        [T.nothing, 1.0, 960, 540],
        [HOOK_END, 1.0, 960, 540],
      ]
    : [
        [0, 1.0, 960, 540],
        [T.freeze, 1.12, 1150, 560],
        [T.y1992, 1.12, 1150, 560],
        [T.and, 3.4, HEAD.x, HEAD.y - 20],
        [T.and + 1, 3.4, HEAD.x, HEAD.y - 20],
      ];

  // mistake cards (first visit) fly out of Ethan's mouth to the left
  const xCards: [number, number, number, string, number][] = [
    [T.three, 600, 200, "SLIDE 9", -4],
    [T.mistakes, 560, 300, "A TYPO", 3],
    [T.even, 620, 400, "TOO LONG", -2],
  ];
  const cardsOut = 1 - ramp(now, T.lab, T.lab + 0.5);

  // thought "THANK YOU ✓" (second visit): appears on "two words", cracks + falls on "Instead"
  const th = popAt(now, T.two);
  const fall = ease(ramp(now, T.instead, T.instead + 0.7));
  // deflection bubbles (second visit), then they fly at the trophy
  const flyK = ease(ramp(now, FLY, HIT));
  const bubbles: [number, number, string][] = [
    [T.nothing, 200, "IT WAS NOTHING"],
    [T.team, 300, "THE TEAM DID IT"],
    [T.slide, 400, "SLIDE 9 WAS BAD"],
  ];
  const ticks = second ? Math.floor(ramp(now, T.weeks, T.weeks + 0.8) * 12) : 0;
  const weeksNote = second ? popAt(now, T.weeks) * (1 - ramp(now, T.boss - 0.3, T.boss)) : 0;

  return (
    <Cam04 now={now} keys={keys}>
      <Office slide="Q3 PLAN">
        {/* calendar ticks: three weeks of work */}
        {Array.from({ length: ticks }, (_, i) => {
          const cx = 1615 + (i % 4) * 43 + 16;
          const cy = 265 + Math.floor(i / 4) * 45 + 16;
          return <path key={i} d={`M ${cx - 9} ${cy} L ${cx - 2} ${cy + 8} L ${cx + 10} ${cy - 9}`} stroke={PAL.blue} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
        })}
        {weeksNote > 0.01 && <Note x={1695} y={470} text="3 WEEKS" s={weeksNote} />}
        {r.x < 2140 && <Rachel x={r.x} y={FEET} scale={SC} facing={-1} expression={rachelExpr} walkPhase={wp} leftArm={hitK > 0 ? 40 : armAng} rightArm={15} />}
        {r.x < 2140 && <Trophy x={trophyX} y={trophyY} s={1.0} rot={hitK * 100} shine={1 - hitK} />}
        <Ethan
          x={EX + shake}
          y={FEET}
          scale={SC}
          expression={ethanExpr}
          blush={blush}
          sweat={sweat}
          leftArm={waving ? 140 + wave * 16 : frozen ? 6 : 12}
          rightArm={waving ? 140 - wave * 16 : frozen ? 6 : 12}
        />
        {/* freeze: ice crystals pop around his head */}
        {!second &&
          [
            [-120, -40, 0],
            [125, -70, 0.12],
            [-95, 70, 0.24],
          ].map(([dx, dy, d], i) => {
            const s = popAt(now, T.freeze + d) * (1 - ramp(now, T.three + 0.4, T.three + 0.9));
            return <Snow key={i} x={HEAD.x + dx} y={HEAD.y + dy} s={s} rot={now * 30 + i * 20} />;
          })}
        {!second &&
          cardsOut > 0 &&
          xCards.map(([t, x, y, text, rot]) => {
            const k = ease(ramp(now, t, t + 0.35));
            if (now < t) return null;
            return (
              <g key={text} opacity={cardsOut}>
                <XCard x={lerp(MOUTH.x, x, k)} y={lerp(MOUTH.y, y, k)} text={text} s={0.3 + 0.7 * popAt(now, t)} rot={rot * k} />
              </g>
            );
          })}
        {second && (
          <>
            <Bubble x={1400} y={210} text="AMAZING JOB!" tx={1540} ty={370} s={popAt(now, T.amazing)} opacity={1 - ramp(now, T.instead, T.instead + 0.4)} />
            {now > T.win && now < T.instead + 0.4 && <Note x={1240} y={120} text="LOGICALLY: A WIN ✓" s={popAt(now, T.win)} color={PAL.blue} />}
            {th > 0.01 && fall < 1 && (
              <g transform={`translate(0 ${fall * 520}) rotate(${fall * 25} 820 230)`} opacity={1 - fall}>
                <Thought x={820} y={230} tx={HEAD.x - 50} ty={HEAD.y - 50} w={330} s={th}>
                  <Label x={820} y={244} text={now < T.thank ? "2 WORDS" : "THANK YOU ✓"} size={40} color={PAL.blue} />
                  {now > T.instead && <path d="M 790 180 L 815 225 L 800 250 L 830 290" stroke={PAL.ink} strokeWidth={3} fill="none" />}
                </Thought>
              </g>
            )}
            {now > T.laugh && now < T.nothing && (
              <g transform={`translate(1270 300) scale(${popAt(now, T.laugh)})`}>
                <Label x={0} y={0} text="heh... heh..." size={40} color={PAL.coral} font={HAND_FONT} />
              </g>
            )}
            {bubbles.map(([t, y, text]) => {
              if (now < t || now > HIT + 0.05) return null;
              const bx = lerp(700, trophyX, flyK);
              const by = lerp(y, trophyY - 80, flyK) - Math.sin(flyK * Math.PI) * 240;
              // tail: short, toward Ethan's head (gone once the bubbles fly)
              const tx = flyK > 0 ? bx : lerp(bx, HEAD.x - 40, 0.55);
              const ty = flyK > 0 ? by : lerp(by, HEAD.y - 10, 0.55) + 30;
              return <Bubble key={text} x={bx} y={by} text={text} tx={tx} ty={ty} s={popAt(now, t) * (1 - 0.6 * flyK)} />;
            })}
          </>
        )}
      </Office>
    </Cam04>
  );
};

// ---------------------------------------------------------------- the control room inside Ethan's head
const BX = 900;
const ControlShot: React.FC<{ readonly now: number }> = ({ now }) => {
  const press = ease(ramp(now, T.cost - 0.25, T.cost));
  const pressed = ramp(now, T.cost - 0.05, T.cost + 0.05);
  const shield = popAt(now, T.cost + 0.35);
  return (
    <Cam04
      now={now}
      keys={[
        [T.and, 1.35, 860, 600],
        [T.surprise, 1.05, 920, 560],
        [T.picture, 1.05, 920, 560],
      ]}
    >
      <ControlRoom view={<EyeView />} alarm={now > T.cost ? 1 : 0} pressed={pressed} map={<SelfMap x={1240} y={420} value={5} />}>
        <Brain x={BX} y={FEET} scale={1.15} mood={now > T.cost ? "scared" : "worried"} leftArm={lerp(165, 128, press)} rightArm={now > T.cost + 0.3 ? 20 : 30} />
        {shield > 0.01 && (
          <g transform={`translate(${BX - 110} ${FEET + 10}) scale(${shield})`}>
            <Shield s={1.25} text="IT'S A TRAP!" />
          </g>
        )}
        <Label x={CONSOLE.x + 190} y={CONSOLE.top - 90} text="PANIC" size={30} color={PAL.bad} />
      </ControlRoom>
    </Cam04>
  );
};

export const Hook: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const inHead = now >= T.and + 0.12 && now < T.picture + 0.12;
  const flash = Math.max(0, 1 - Math.abs(now - (T.and + 0.12)) / 0.22, 1 - Math.abs(now - (T.picture + 0.12)) / 0.22);
  const banner = popAt(now, T.y1992);
  const bannerOut = 1 - ramp(now, T.found + 0.3, T.and);
  const cost = popAt(now, T.cost + 0.1) * (1 - ramp(now, T.picture - 0.2, T.picture + 0.1));
  return (
    <Stage04>
      {inHead ? <ControlShot now={now} /> : <OfficeShot now={now} second={now >= T.picture} />}
      {/* screen-space overlays */}
      {banner > 0.01 && bannerOut > 0 && (
        <g transform={`translate(960 110) scale(${banner})`} opacity={bannerOut} {...O}>
          <rect x={-250} y={-44} width={500} height={88} rx={20} fill={PAL.paper} strokeWidth={3} />
          <Label x={0} y={16} text="1992 · TEXAS LAB" size={46} color={PAL.navy} font={TITLE_FONT} />
        </g>
      )}
      {inHead && cost > 0.01 && <Tag x={1500} y={960} text="COST?" s={cost} />}
      {flash > 0 && <rect x={0} y={0} width={1920} height={1080} fill={PAL.paper} opacity={flash} stroke="none" />}
    </Stage04>
  );
};

export const HOOK_SFX: SfxCue[] = [
  { at: 0.15, name: "footsteps", len: 0.8 },
  { at: T.compliment, name: "heavenly-shimmer" },
  { at: T.freeze, name: "glitch", gain: 0.12, len: 0.7 },
  { at: T.three, name: "pop" },
  { at: T.mistakes, name: "pop-small" },
  { at: T.even, name: "pop" },
  { at: T.y1992, name: "swipe" },
  { at: T.lab + 0.1, name: "whoosh" },
  { at: T.and + 0.05, name: "whoosh-soft" },
  { at: T.cost - 0.05, name: "click" },
  { at: T.cost, name: "siren-synth", gain: 0.35, len: 1.1 },
  { at: T.cost + 0.35, name: "pop" },
  { at: T.surprise, name: "pop-small" },
  { at: T.picture, name: "whoosh" },
  { at: T.weeks, name: "marker", len: 0.9 },
  { at: T.presentation, name: "click" },
  { at: T.boss, name: "footsteps", len: 1.1 },
  { at: T.amazing, name: "pop" },
  { at: T.amazing + 0.4, name: "heavenly-shimmer" },
  { at: T.win, name: "ding" },
  { at: T.two, name: "pop-small" },
  { at: T.thank, name: "ding" },
  { at: T.instead, name: "crunch-synth" },
  { at: T.hot, name: "boil", len: 1.2 },
  { at: T.tight, name: "squeak" },
  { at: T.laugh + 0.2, name: "squeak" },
  { at: T.waves, name: "whoosh-soft" },
  { at: T.nothing, name: "pop" },
  { at: T.team, name: "pop-small" },
  { at: T.slide, name: "pop" },
  { at: FLY, name: "whoosh" },
  { at: HIT, name: "bonk" },
  { at: LAND, name: "clank" },
];

