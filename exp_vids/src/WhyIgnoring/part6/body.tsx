// Part 6 (9:28.8 – end): if you're the quiet one ("a pause with a promise") → if you're on the receiving end
// (name it calmly, then go back to your tribe) → payoff callback to "Seen 3:14 PM" → the tribe welcomes
// Stone-Age Maya at dawn → everyone together on the street → channel outro (logo + subscribe), held 3 s.
import React from "react";
import { Img, staticFile } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Dog, Ethan, Maya, Priya, Sam, TribeMan, TribeMan2, TribeWoman } from "../lib/cast";
import { PAL } from "../lib/palette";
import { Cam04, FIRE_SPOT, LivingRoom, SAVANNA_W, STREET_W, Savanna, Stage04, Street } from "../lib/places";
import { WORDS, at } from "../lib/words";
import { Cure } from "../part5/body";

export const PART6_START = at("And if you're the");
export const FILM_END = WORDS[WORDS.length - 1].end + 3;

const T = {
  space: at("Needing space"),
  angry: at("too angry"),
  sentence: at("one sentence"),
  hour: at("I need an hour"),
  talk1: at("let's talk"),
  pause: at("a pause with a promise"),
  knows: at("brain knows"),
  silentT: at("The silent treatment gives"),
  noEnd: at("no end"),
  weapon: at("into a weapon"),
  receiving: at("receiving end"),
  name: at("name it"),
  noticed: at("I've noticed"),
  ready: at("ready to talk"),
  phoneDown: at("put the phone down"),
  tribe: at("back to your tribe"),
  nextTime: at("So the next time"),
  seen: at("says Seen"),
  remember: at("remember what's"),
  hurts: at("It hurts because"),
  savanna: at("on the savanna"),
  beg: at("don't beg"),
  connect: at("Go connect"),
  verdict: at("never a verdict"),
  oldAlarm: at("an old alarm"),
  helped: at("If this helped"),
  subscribe: at("subscribe to"),
  bazinga: at("Bazinga Reality"),
};

const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const Txt: React.FC<{ readonly x?: number; readonly y: number; readonly t: string; readonly size?: number; readonly c?: string; readonly hand?: boolean }> = ({ x = 0, y, t, size = 30, c = PAL.navy, hand }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={hand ? HAND_FONT : TITLE_FONT} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);

const Card: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly s: number; readonly fill?: string; readonly children?: React.ReactNode }> = ({ x, y, w, h, s, fill = PAL.paper, children }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={PAL.ink} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={fill} />
      {children}
    </g>
  );

const HeldPhone: React.FC = () => (
  <g stroke={PAL.ink} strokeWidth={1.6}>
    <rect x={-17} y={-38} width={34} height={56} rx={7} fill={PAL.navy} />
    <rect x={-12} y={-32} width={24} height={42} rx={3} fill={PAL.skyLight} />
  </g>
);

const Clock: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly t: number }> = ({ x, y, r = 30, t }) => (
  <g transform={`translate(${x} ${y})`} stroke={PAL.ink} strokeWidth={2.2}>
    <circle r={r} fill={PAL.paper} />
    <path d={`M 0 0 L 0 ${-r * 0.7}`} strokeWidth={3} />
    <path d={`M 0 0 L ${Math.sin(t) * r * 0.55} ${-Math.cos(t) * r * 0.55}`} strokeWidth={3} />
  </g>
);

// =====================================================================
// A. Living room: the quiet one + the receiving end
// =====================================================================
const PausePromise: React.FC<{ readonly now: number }> = ({ now }) => {
  const steam = ramp(now, T.space, T.angry + 0.6) * (1 - ramp(now, T.sentence, T.sentence + 0.5));
  const oneSentence = popAt(now, T.sentence) * (1 - ramp(now, T.hour - 0.3, T.hour));
  const bubble = popAt(now, T.hour) * (1 - ramp(now, T.silentT - 0.4, T.silentT));
  const pauseCard = popAt(now, T.pause) * (1 - ramp(now, T.silentT - 0.4, T.silentT));
  const split = popAt(now, T.silentT) * (1 - ramp(now, T.receiving - 0.4, T.receiving));
  const dots = ramp(now, T.noEnd - 0.6, T.noEnd + 1.2);
  const weapon = popAt(now, T.weapon);
  const herTurn = now > T.receiving - 0.2;
  const typing = now > T.name && now < T.phoneDown;
  const msg = popAt(now, T.noticed) * (1 - ramp(now, T.nextTime - 0.5, T.nextTime));
  const down = now > T.phoneDown + 0.2;
  const wave = now > T.tribe;
  const ethanOut = ease(ramp(now, T.receiving - 0.6, T.receiving + 0.8));
  const priyaWin = popAt(now, T.tribe - 0.2);
  return (
    <LivingRoom>
      {/* Priya waves through the window when Maya goes back to her tribe */}
      {priyaWin > 0.01 && (
        <g transform={`translate(500 590) scale(${priyaWin * 0.55})`} opacity={Math.min(1, priyaWin)}>
          <Priya x={0} y={0} scale={1} facing={1} expression="grin" rightArm={150} />
        </g>
      )}
      <Maya
        x={760}
        y={920}
        scale={1.3}
        facing={1}
        expression={herTurn ? (wave ? "happy" : "neutral") : now > T.knows ? "happy" : "worried"}
        hold={herTurn && !down ? <HeldPhone /> : undefined}
        leftArm={wave ? 150 : 14}
      />
      {ethanOut < 1 && (
        <Ethan
          x={lerp(1200, 2150, ethanOut)}
          y={920}
          scale={1.3}
          facing={ethanOut > 0 ? 1 : -1}
          walkPhase={ethanOut > 0 && ethanOut < 1 ? now * 7 : undefined}
          expression={now > T.hour ? "neutral" : now > T.angry ? "angry" : "neutral"}
          crossedArms={now < T.hour && ethanOut === 0}
        />
      )}
      {steam > 0.01 &&
        [0, 1].map((i) => (
          <path
            key={i}
            d={`M ${1180 + i * 40} ${470 - ((now * 60 + i * 30) % 60)} q 10 -16 0 -32 q -10 -16 0 -32`}
            fill="none"
            stroke="#c9d3dc"
            strokeWidth={6}
            strokeLinecap="round"
            opacity={steam}
          />
        ))}
      <Card x={1000} y={170} w={420} h={90} s={oneSentence}>
        <Txt y={15} t="ONE SENTENCE" size={44} />
      </Card>
      {/* Ethan's sentence (no mouth movement: a speech card) */}
      {bubble > 0.01 && (
        <g transform={`translate(1220 300) scale(${bubble})`} stroke={PAL.ink} strokeWidth={2.2}>
          <rect x={-330} y={-80} width={660} height={160} rx={30} fill={PAL.paper} />
          <path d="M -40 80 L 0 120 L 10 80 Z" fill={PAL.paper} />
          <Txt x={-40} y={-12} t={'"I need an hour to cool down.'} size={38} hand />
          <Txt x={-40} y={40} t={'Then let\'s talk."'} size={38} hand />
          <Clock x={260} y={0} r={44} t={now * 2} />
        </g>
      )}
      <Card x={600} y={150} w={460} h={90} s={pauseCard}>
        <Txt y={15} t="PAUSE + PROMISE ✓" size={40} c={PAL.good} />
      </Card>
      {/* split: pause vs endless silence */}
      {split > 0.01 && (
        <g transform={`translate(1000 250) scale(${split * 0.88})`} stroke={PAL.ink} strokeWidth={2.2}>
          <rect x={-560} y={-150} width={1120} height={300} rx={30} fill={PAL.paper} />
          <path d="M 0 -130 L 0 130" strokeDasharray="10 8" strokeWidth={2} />
          <Txt x={-280} y={-90} t="PAUSE" size={40} c={PAL.good} />
          <rect x={-420} y={-50} width={220} height={80} rx={26} fill={PAL.sky} />
          <Clock x={-130} y={-10} r={36} t={now * 2} />
          <path d="M -320 90 L -298 112 L -258 66" stroke={PAL.good} strokeWidth={9} fill="none" />
          <Txt x={280} y={-90} t={weapon > 0.5 ? "WEAPON" : "SILENT TREATMENT"} size={weapon > 0.5 ? 46 : 34} c={PAL.bad} />
          <path d={`M 80 0 L ${80 + 400 * dots} 0`} strokeDasharray="14 12" strokeWidth={6} stroke={PAL.navy} />
          <path d="M 250 70 L 310 120 M 310 70 L 250 120" stroke={PAL.bad} strokeWidth={9} />
        </g>
      )}
      {/* Maya's calm message */}
      {typing && (
        <g transform="translate(900 420)">
          <rect x={-50} y={-24} width={100} height={48} rx={22} fill="#e6e8ee" stroke={PAL.ink} strokeWidth={2} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-22 + i * 22} cy={0} r={7} fill={Math.floor(now * 4) % 3 === i ? PAL.navy : "#9aa3b2"} />
          ))}
        </g>
      )}
      {msg > 0.01 && (
        <g transform={`translate(1240 300) scale(${msg})`} stroke={PAL.ink} strokeWidth={2.2}>
          <rect x={-340} y={-90} width={680} height={180} rx={34} fill={PAL.coral} />
          <Txt y={-20} t={'"I\'ve noticed you\'ve gone quiet.'} size={36} c={PAL.paper} hand />
          <Txt y={32} t={"I'm here when you're ready to talk.\""} size={36} c={PAL.paper} hand />
          <path transform="translate(300 -64) scale(0.8)" d="M 0 14 C -36 -10 -22 -38 0 -20 C 22 -38 36 -10 0 14 Z" fill={PAL.paper} />
        </g>
      )}
    </LivingRoom>
  );
};

// B. Payoff callback: the hook's chat card returns
const Callback: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = popAt(now, T.nextTime);
  const ring = ramp(now, T.seen, T.seen + 0.6);
  const remember = popAt(now, T.remember);
  return (
    <g>
      <rect width={1920} height={1080} fill="#f6dcc3" />
      <g transform={`translate(960 470) scale(${s * 1.4})`} stroke={PAL.ink} strokeWidth={2.2}>
        <rect x={-230} y={-150} width={460} height={300} rx={26} fill={PAL.paper} />
        <circle cx={-180} cy={-104} r={20} fill={PAL.blue} />
        <Txt x={-110} y={-94} t="Ethan" size={30} />
        <path d="M -230 -62 L 230 -62" strokeWidth={1.6} />
        <rect x={-40} y={-36} width={240} height={64} rx={22} fill={PAL.blue} />
        <Txt x={80} y={6} t="Hey, can we talk?" size={32} c={PAL.paper} hand />
        <Txt x={110} y={74} t="Seen 3:14 PM" size={30} hand />
        <ellipse cx={110} cy={64} rx={92 * ring} ry={30 * ring} fill="none" stroke={PAL.bad} strokeWidth={4} opacity={ring > 0 ? 1 : 0} />
      </g>
      <Card x={960} y={900} w={680} h={100} s={remember}>
        <Txt y={16} t="REMEMBER WHAT'S HAPPENING" size={40} />
      </Card>
    </g>
  );
};

// C. Dawn on the savanna: the tribe welcomes Stone-Age Maya
const Dawn: React.FC<{ readonly now: number }> = ({ now }) => {
  const back = ease(ramp(now, T.hurts + 0.4, T.beg + 0.6));
  const mx = lerp(1980, 1420, back);
  const welcome = now > T.beg + 0.4;
  const wave = now > T.connect;
  const verdict = popAt(now, T.verdict);
  return (
    <Savanna night={0} mammoth={false}>
      <TribeMan x={FIRE_SPOT.x - 220} y={905} scale={1.25} facing={1} expression={welcome ? "grin" : "happy"} rightArm={wave ? 150 : 20} />
      <TribeWoman x={FIRE_SPOT.x + 220} y={905} scale={1.25} facing={1} expression={welcome ? "grin" : "happy"} rightArm={wave ? 150 : welcome ? 70 : 20} />
      <TribeMan2 x={FIRE_SPOT.x + 640} y={905} scale={1.25} facing={-1} expression={welcome ? "grin" : "happy"} leftArm={wave ? 150 : 20} />
      <Maya x={mx} y={905} scale={1.25} stoneAge facing={-1} walkPhase={back > 0 && back < 1 ? now * 7 : undefined} expression={welcome ? "happy" : "neutral"} leftArm={wave ? 150 : 14} />
      <Card x={1250} y={240} w={720} h={110} s={verdict}>
        <Txt y={16} t="NOT A VERDICT ON YOUR WORTH" size={40} />
      </Card>
    </Savanna>
  );
};

// D. Everyone together + outro
const Finale: React.FC<{ readonly now: number }> = ({ now }) => {
  const logo = popAt(now, T.helped);
  const sub = popAt(now, T.subscribe);
  const wave = 120 + Math.sin(now * 6) * 25;
  return (
    <Street>
      <Priya x={700} y={905} scale={1.2} facing={1} expression="grin" rightArm={wave} />
      <Maya x={900} y={905} scale={1.25} facing={1} expression="happy" rightArm={wave} />
      <Ethan x={1100} y={905} scale={1.2} facing={-1} expression="happy" leftArm={wave} />
      <Sam x={1300} y={905} scale={1.2} facing={-1} expression="happy" leftArm={wave} />
      <Dog x={1490} y={930} scale={0.85} facing={-1} wag={Math.sin(now * 14)} />
      <g transform="translate(560 925)">
        <Brain x={0} y={0} scale={0.6} mood="happy" rightArm={wave} leftArm={20} />
      </g>
      {logo > 0.01 && (
        <g transform={`translate(1000 210) scale(${logo})`} stroke={PAL.ink} strokeWidth={2.2}>
          <rect x={-330} y={-110} width={660} height={220} rx={34} fill={PAL.paper} />
          <foreignObject x={-310} y={-90} width={180} height={180}>
            <Img src={staticFile("branding/br-logo-transparent.png")} style={{ width: 180, height: 180 }} />
          </foreignObject>
          <Txt x={90} y={-14} t="BAZINGA REALITY" size={46} />
          <Txt x={90} y={40} t="Real science. Ridiculous drawings." size={30} hand />
        </g>
      )}
      {sub > 0.01 && (
        <g transform={`translate(1000 400) scale(${sub})`} stroke={PAL.ink} strokeWidth={2.2}>
          <rect x={-170} y={-40} width={340} height={80} rx={40} fill={PAL.bad} />
          <Txt y={14} t="SUBSCRIBE" size={42} c={PAL.paper} />
        </g>
      )}
    </Street>
  );
};

// =====================================================================
// Body
// =====================================================================
export const Body6: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const fromP5 = 1 - ramp(now, PART6_START, PART6_START + 0.6);
  const toCall = ramp(now, T.nextTime - 0.5, T.nextTime);
  const toDawn = ramp(now, T.hurts - 0.4, T.hurts + 0.3);
  const toFinale = ramp(now, T.oldAlarm - 0.5, T.oldAlarm + 0.2);
  return (
    <Stage04>
      {toCall < 1 && (
        <g>
          <Cam04 now={now} keys={[[PART6_START, 1.0, 960, 540], [T.hour, 1.05, 1050, 520], [T.silentT, 1.0, 960, 540], [T.noticed, 1.05, 1020, 520], [T.tribe, 1.0, 900, 540]]}>
            <PausePromise now={now} />
          </Cam04>
          {fromP5 > 0 && (
            <g opacity={fromP5}>
              <Cam04 now={now} worldW={STREET_W} keys={[[0, 1.0, 1150, 540]]}>
                <Cure now={now} />
              </Cam04>
            </g>
          )}
        </g>
      )}
      {toCall > 0 && toDawn < 1 && (
        <g opacity={toCall}>
          <Callback now={now} />
        </g>
      )}
      {toDawn > 0 && toFinale < 1 && (
        <g opacity={toDawn}>
          <Cam04 now={now} worldW={SAVANNA_W} keys={[[T.hurts, 1.0, 1150, 540], [T.beg, 1.03, 1150, 560], [T.connect, 1.0, 1150, 540]]}>
            <Dawn now={now} />
          </Cam04>
        </g>
      )}
      {toFinale > 0 && (
        <g opacity={toFinale}>
          <Cam04 now={now} worldW={STREET_W} keys={[[T.oldAlarm, 1.06, 1000, 560], [T.helped, 1.0, 1000, 540]]}>
            <Finale now={now} />
          </Cam04>
        </g>
      )}
      {/* the film ends by fading to black over its last 2 seconds */}
      <rect width={1920} height={1080} fill="#000" opacity={ramp(now, FILM_END - 2.3, FILM_END - 0.4)} />
    </Stage04>
  );
};

export const BODY6_SFX: SfxCue[] = [
  { at: PART6_START + 0.1, name: "whoosh-soft" },
  { at: T.angry, name: "pop-small" },
  { at: T.sentence, name: "pop" },
  { at: T.hour, name: "pop" },
  { at: T.talk1, name: "click" },
  { at: T.pause, name: "ding" },
  { at: T.silentT, name: "pop" },
  { at: T.noEnd, name: "click" },
  { at: T.weapon, name: "pop-small" },
  { at: T.receiving - 0.6, name: "whoosh-soft" },
  { at: T.name, name: "typing" },
  { at: T.noticed, name: "notification" },
  { at: T.phoneDown, name: "click" },
  { at: T.tribe, name: "pop" },
  { at: T.nextTime - 0.5, name: "whoosh" },
  { at: T.seen, name: "notification" },
  { at: T.remember, name: "pop-small" },
  { at: T.hurts - 0.4, name: "whoosh" },
  { at: T.beg + 0.4, name: "pop-small" },
  { at: T.connect, name: "heavenly-shimmer" },
  { at: T.verdict, name: "pop" },
  { at: T.oldAlarm - 0.5, name: "whoosh" },
  { at: T.helped, name: "ding" },
  { at: T.subscribe, name: "pop" },
  { at: T.bazinga, name: "heavenly-shimmer" },
];
