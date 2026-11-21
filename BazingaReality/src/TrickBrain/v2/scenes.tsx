// v2 scenes for the NEW stretches of the story-review rewrite. Times are v2 seconds (the new voiceover's
// word times), so these scenes read the film's own clock, not the v1 time map.
import React from "react";
import { Floor, Gradient, Sunburst } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Bubble, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Tag } from "../../ExtremeWealth/lib/props";
import { StormCloud } from "../../ExtremeWealth/lib/props2";
import { Phone } from "../../ExtremeWealth/lib/props4";
import { Stopwatch } from "../../ExtremeWealth/lib/props5";
import { FLOOR_Y, GOLD, GREEN, INK, PURPLE, RED, SceneProps, TITLE_FONT, WHITE, popAt, ramp, shakeAt } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { Hero } from "../lib/cast";
import { DESK_TOP, HomeOffice } from "../lib/sets";
import { Check, WideBg, WideFloor } from "../part1/props";
import { SpeedBump, TaskCard, TinyTask } from "../part2/props";
import { DopamineOrb } from "../part3/props";
import { Sofa } from "../part4/props";
import { Pillow } from "../part5/props";
import { useV2Now } from "./clock";


// 1 — COLD OPEN (0 – 6.40) "Why do you lose 60 minutes before every 2-minute task, but never before
// TikTok? Your brain thinks work could kill you."  Same office as the v1 desk scene that follows.
export const V2_ColdOpen: React.FC<SceneProps> = ({ t0 }) => {
  const now = useV2Now(t0);
  const clock = 9 + ease(ramp(now, 0.92, 1.75));
  const phoneUp = ease(ramp(now, 3.0, 3.3)) * ramp(now, 6.05, 6.3, 1, 0);
  const danger = now >= 4.53;
  const flash = danger ? 0.18 + 0.12 * Math.sin(now * 14) : 0;
  const brainIn = popAt(now, 4.6) * ramp(now, 6.1, 6.35, 1, 0);
  const card = popAt(now, 2.13) * ramp(now, 6.1, 6.35, 1, 0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [0, 1.05, 960, 540],
          [0.8, 1.25, 1050, 430],
          [1.9, 1.25, 1050, 430],
          [2.4, 1.25, 1150, 500],
          [2.75, 1.25, 1150, 500],
          [3.1, 1.35, 900, 520],
          [4.4, 1.35, 900, 520],
          [4.9, 1.15, 1000, 520],
          [6.4, 1.05, 960, 540],
        ]}
      >
        <HomeOffice clock={clock} lamp={false} iconsOrder={0}>
          <TaskCard x={1510} y={DESK_TOP - 110 + shakeAt(now, 5.72, 14, 0.6)} s={0.9 * card} rot={-4} label="2 MIN" />
          <Hero
            x={800}
            y={FLOOR_Y}
            scale={1.6}
            sitting
            facing={1}
            expression={danger ? "shock" : now >= 3.0 ? "happy" : now >= 1.3 ? "worried" : "neutral"}
            leftArm={-80}
            rightArm={phoneUp > 0 ? 105 + 45 * phoneUp : 105}
            rightItem={phoneUp > 0 ? <Phone s={0.7} /> : undefined}
          />
          <g opacity={ramp(now, 2.8, 3.0, 1, 0)}>
            <Stamp now={now} at={1.31} x={1050} y={250} text="60 MIN GONE" size={52} rotate={-6} />
          </g>
          <Tag x={1510} y={300} text="2-MINUTE TASK" size={38} color={RED} scale={popAt(now, 2.2) * ramp(now, 2.9, 3.1, 1, 0)} rotate={-3} />
          <Tag x={1010} y={300} text="TIKTOK: 0 SECONDS" size={40} color={PURPLE} scale={popAt(now, 3.33) * ramp(now, 4.4, 4.6, 1, 0)} rotate={4} />
          <rect x={-200} y={-200} width={2400} height={1500} fill={RED} opacity={flash} stroke="none" />
          <Brain x={1180} y={560 + Math.sin(now * 9) * 6} scale={0.7 * brainIn} mood="scared" lookX={1} leftArm={-150} rightArm={150} />
          <Bubble x={1300} y={170} w={360} h={120} tx={1240} ty={330} text="IT'S A TRAP!" size={52} color={RED} bold scale={popAt(now, 5.25) * ramp(now, 6.1, 6.3, 1, 0)} />
        </HomeOffice>
      </Shot>
    </Stage>
  );
};

// Four trick cards in a fan; #4 starts face down ("?!") and flips at `flipAt` to a pillow ("REST?!")
const CARD_W = 300;
const CARD_H = 400;
const TrickCard: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly rot: number; readonly n: number; readonly label: string; readonly color: string; readonly flip?: number; readonly done?: number }> = ({
  x,
  y,
  s,
  rot,
  n,
  label,
  color,
  flip,
  done = 0,
}) => {
  if (s < 0.01) {
    return null;
  }
  // flip: undefined = a normal card; 0 = face down "?!"; 1 = face up
  const sx = flip === undefined ? 1 : Math.max(0.02, Math.abs(Math.cos(flip * Math.PI)));
  const back = flip !== undefined && flip < 0.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * sx} ${s})`}>
      <rect x={-CARD_W / 2} y={-CARD_H / 2} width={CARD_W} height={CARD_H} rx={26} fill={back ? INK : WHITE} strokeWidth={8} />
      {back ? (
        <text x={0} y={60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={170} fill={GOLD} stroke="none">
          ?!
        </text>
      ) : (
        <g>
          <rect x={-CARD_W / 2 + 18} y={-CARD_H / 2 + 18} width={CARD_W - 36} height={90} rx={16} fill={color} strokeWidth={5} />
          <text x={0} y={-CARD_H / 2 + 82} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={58} fill={WHITE} stroke="none">
            #{n}
          </text>
          <text x={0} y={150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={color} stroke="none">
            {label}
          </text>
        </g>
      )}
      {done > 0.01 && <Check x={95} y={-60} s={0.7 * done} />}
    </g>
  );
};

// Card pictures (drawn on top of the face-up cards)
const CardArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly rot: number; readonly kind: number; readonly now: number }> = ({ x, y, s, rot, kind, now }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {kind === 0 && <Stopwatch x={0} y={0} s={0.5} t={now * 0.3} />}
      {kind === 1 && <DopamineOrb id="v2-card-orb" x={0} y={10} s={0.7} now={now} glow={1} />}
      {kind === 2 && (
        <g>
          <rect x={-80} y={-60} width={160} height={120} rx={10} fill="#ffe3b8" strokeWidth={6} />
          <path d="M -80 -60 L 0 -120 L 80 -60" fill="#e8590c" strokeWidth={6} />
          <rect x={-22} y={0} width={44} height={60} fill="#b06a3b" strokeWidth={5} />
        </g>
      )}
      {kind === 3 && <Pillow x={0} y={10} s={0.8} rotate={-8} />}
    </g>
  );

const FAN = [
  { x: 470, rot: -12, color: GREEN, label: "SHRINK IT" },
  { x: 800, rot: -4, color: PURPLE, label: "BRIBE IT" },
  { x: 1130, rot: 4, color: "#1f63c6", label: "RIG THE ROOM" },
  { x: 1460, rot: 12, color: RED, label: "REST?!" },
];

const TrickFan: React.FC<{ readonly now: number; readonly inAt: number; readonly flipAt: number; readonly growAt: number; readonly checks?: boolean; readonly bg: [string, string] }> = ({
  now,
  inAt,
  flipAt,
  growAt,
  checks = false,
  bg,
}) => {
  const flip = ease(ramp(now, flipAt, flipAt + 0.45));
  const grow = 1 + 0.22 * ease(ramp(now, growAt, growAt + 0.4));
  return (
    <g>
      <Sunburst now={now} c1={bg[0]} c2={bg[1]} cx={960} cy={480} speed={8} />
      {FAN.map((c, i) => {
        const s = popAt(now, inAt + i * 0.18) * (i === 3 ? grow : 1);
        const y = 560 + Math.abs(c.rot) * 4 - (i === 3 ? 40 * (grow - 1) / 0.22 : 0) + (i === 3 ? shakeAt(now, flipAt + 0.45, 10, 0.5) : 0);
        const faceUp = i < 3 || flip > 0.5;
        return (
          <g key={c.label}>
            <TrickCard x={c.x} y={y} s={s} rot={c.rot} n={i + 1} label={c.label} color={c.color} flip={i === 3 ? flip : undefined} done={checks && i < 3 ? popAt(now, inAt + 0.5 + i * 0.15) : 0} />
            {faceUp && <CardArt x={c.x} y={y + 10} s={s * (i === 3 ? Math.abs(Math.cos(flip * Math.PI)) : 1)} rot={c.rot} kind={i} now={now} />}
          </g>
        );
      })}
    </g>
  );
};

// 2 — TURN TEASE (56.97 – 60.19) "And the last one sounds completely wrong."
export const V2_TurnTease: React.FC<SceneProps> = ({ t0 }) => {
  const now = useV2Now(t0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [t0, 1.0, 960, 540],
          [60.2, 1.03, 960, 540],
        ]}
      >
        <TrickFan now={now} inAt={57.0} flipAt={99999} growAt={57.52} bg={["#7b4bd6", "#6a3fc4"]} />
        <Brain x={1790} y={840} scale={0.5 * popAt(now, 58.0)} mood={now > 59.18 ? "shock" : "neutral"} lookX={-1} />
        <Tag x={1460} y={170} text="SOUNDS WRONG" size={48} color={RED} scale={popAt(now, 59.18)} rotate={6} />
      </Shot>
    </Stage>
  );
};

// 5 — TEASER 3→4 (458.65 – 462.17) "And now, the trick that sounds completely wrong." The ?! card flips.
export const V2_WrongTrick: React.FC<SceneProps> = ({ t0 }) => {
  const now = useV2Now(t0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [t0, 1.0, 960, 540],
          [462.2, 1.03, 960, 540],
        ]}
      >
        <TrickFan now={now} inAt={t0 + 0.05} flipAt={461.1} growAt={460.6} checks bg={["#ff8a3d", "#f4772a"]} />
        <Brain x={1790} y={840} scale={0.5 * popAt(now, 459.3)} mood={now > 461.59 ? "shock" : "neutral"} lookX={-1} />
        <Title x={1160} y={160} text="REST?!" size={100} color={RED} scale={popAt(now, 461.59, 9)} rotate={-5} />
      </Shot>
    </Stage>
  );
};

// 3 — TEASER 1→2 (261.67 – 268.31) "But starting is only half the battle. The next trick makes your brain
// actually want to keep going."  Over the speed bump, a long road ahead; the Brain sits down, then a
// dopamine treat on a fishing line gets it walking.
const ROAD_X1 = 3600;
export const V2_HalfBattle: React.FC<SceneProps> = ({ t0 }) => {
  const now = useV2Now(t0);
  const heroX = 520 + 480 * ease(ramp(now, 262.3, 263.6)) + 900 * ease(ramp(now, 267.6, 268.3));
  const sit = now >= 265.6 && now < 267.6;
  const brainX = 1420 + 900 * ease(ramp(now, 267.6, 268.3));
  const lineY = -200 + 520 * ease(ramp(now, 266.3, 266.9));
  const bar = ease(ramp(now, 263.2, 263.9)) * 0.5;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [t0, 1.0, 960, 540],
          [263.2, 1.0, 1100, 540],
          [264.6, 1.0, 1100, 540],
          [265.6, 1.3, 1250, 560],
          [267.3, 1.3, 1250, 560],
          [268.3, 1.0, 1900, 540],
        ]}
      >
        <WideBg id="v2-road" top="#74c0fc" bottom="#d0ebff" x1={ROAD_X1} />
        <WideFloor color="#8ce99a" stripe="#69db7c" x1={ROAD_X1} />
        <rect x={0} y={FLOOR_Y - 26} width={ROAD_X1} height={52} fill="#868e96" stroke="none" />
        <SpeedBump x={380} s={0.8} />
        {/* finish flag far down the road */}
        <g transform={`translate(${ROAD_X1 - 500} ${FLOOR_Y})`}>
          <path d="M 0 0 L 0 -420" strokeWidth={10} />
          <path d="M 0 -420 L 170 -380 L 0 -330 Z" fill={GOLD} strokeWidth={6} />
        </g>
        <Hero x={heroX} y={FLOOR_Y} scale={1.4} walkPhase={now * 9} expression={now > 263.4 && now < 267.6 ? "worried" : "happy"} />
        <Brain
          x={brainX}
          y={sit ? FLOOR_Y - 130 : FLOOR_Y - 190}
          scale={0.7 * popAt(now, 264.9)}
          mood={now > 267.0 ? "happy" : sit ? "sad" : "neutral"}
          lookY={now > 266.4 && now < 267.6 ? -1 : 0}
          leftArm={sit ? 40 : -20}
          rightArm={sit ? -40 : 20}
          walkPhase={now > 267.6 ? now * 9 : undefined}
        />
        {/* fishing line with the dopamine treat */}
        {now > 266.2 && (
          <g>
            <path d={`M ${brainX + 60} -50 L ${brainX + 60} ${lineY}`} strokeWidth={4} />
            <DopamineOrb id="v2-bait" x={brainX + 60} y={lineY + 50} s={0.55} now={now} glow={1} />
          </g>
        )}
        {/* progress bar: half the battle */}
        <g transform="translate(960 150)" opacity={ramp(now, 263.0, 263.3) * ramp(now, 265.4, 265.7, 1, 0)}>
          <rect x={-330} y={-38} width={660} height={76} rx={38} fill={WHITE} strokeWidth={7} />
          <rect x={-318} y={-26} width={636 * bar} height={52} rx={26} fill={GREEN} stroke="none" />
          <text x={0} y={-60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill={INK} stroke="none">
            HALF THE BATTLE
          </text>
        </g>
        <Bubble x={1700} y={380} w={300} h={110} tx={1500} ty={600} text="NOPE." size={56} bold scale={popAt(now, 265.9) * ramp(now, 266.7, 266.9, 1, 0)} />
        <Tag x={1000} y={300} text="WANT TO KEEP GOING" size={40} color={PURPLE} scale={popAt(now, 266.86) * ramp(now, 267.9, 268.2, 1, 0)} rotate={-4} />
      </Shot>
    </Stage>
  );
};

// 4 — TEASER 2→3 (357.66 – 366.76) "Bribery works. But the next trick works even on days when you have
// zero motivation, because it changes your room, not your mind."
export const V2_RoomNotMind: React.FC<SceneProps> = ({ t0 }) => {
  const now = useV2Now(t0);
  const gloom = ramp(now, 361.4, 362.4);
  const pull = ease(ramp(now, 363.7, 364.6));
  const sofaX = 660 - 1100 * ease(ramp(now, 364.25, 364.9));
  const deskX = 2450 - 900 * ease(ramp(now, 364.4, 365.1));
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [t0, 1.35, 1020, 560],
          [361.0, 1.35, 1020, 560],
          [362.6, 1.3, 1050, 520],
          [363.7, 1.3, 1050, 520],
          [364.6, 1.0, 960, 540],
          [366.8, 1.0, 960, 540],
        ]}
      >
        <Gradient id="v2-room" top={gloom > 0.5 && pull < 0.5 ? "#adb5bd" : "#d0bfff"} bottom={gloom > 0.5 && pull < 0.5 ? "#868e96" : "#b197fc"} />
        <Floor color="#e8a87c" stripe="#d9935f" />
        {/* window */}
        <rect x={160} y={160} width={300} height={240} rx={10} fill="#a5d8ff" strokeWidth={7} />
        <path d="M 310 160 L 310 400 M 160 280 L 460 280" strokeWidth={6} />
        <Sofa x={sofaX} w={560} />
        {/* the work desk slides in */}
        <g transform={`translate(${deskX} 0)`}>
          <rect x={-220} y={FLOOR_Y - 330} width={440} height={30} rx={8} fill="#b06a3b" strokeWidth={7} />
          <path d={`M -190 ${FLOOR_Y - 300} L -190 ${FLOOR_Y} M 190 ${FLOOR_Y - 300} L 190 ${FLOOR_Y}`} strokeWidth={12} />
          <rect x={-120} y={FLOOR_Y - 520} width={240} height={180} rx={12} fill="#343a40" strokeWidth={6} />
          <rect x={-105} y={FLOOR_Y - 505} width={210} height={150} rx={6} fill={WHITE} strokeWidth={3} />
          <path d={`M -80 ${FLOOR_Y - 470} L 80 ${FLOOR_Y - 470} M -80 ${FLOOR_Y - 440} L 60 ${FLOOR_Y - 440} M -80 ${FLOOR_Y - 410} L 70 ${FLOOR_Y - 410}`} stroke="#bdbdbd" strokeWidth={6} />
        </g>
        <Brain x={1120} y={FLOOR_Y - 190} scale={0.75} mood={gloom > 0.5 ? "sad" : "happy"} lookX={pull > 0.5 ? 1 : 0} leftArm={gloom > 0.5 ? 20 : -120} rightArm={gloom > 0.5 ? -20 : 120} />
        {now < 361.6 && <DopamineOrb id="v2-bribe" x={1250} y={FLOOR_Y - 380 + 360 * ease(ramp(now, 360.6, 361.4))} s={0.5} now={now} glow={1} />}
        <Tag x={1100} y={260} text="BRIBERY" size={48} color={GREEN} scale={popAt(now, 358.33) * ramp(now, 359.6, 359.9, 1, 0)} rotate={-4} />
        <Check x={1300} y={250} s={0.8 * popAt(now, 358.8) * ramp(now, 359.6, 359.9, 1, 0)} />
        <StormCloud x={1120} y={-200 + 470 * ease(ramp(now, 361.3, 362.1))} s={0.75} now={now} rain={now > 361.9} label="0 MOTIVATION" />
        <Tag x={1450} y={180} text="ROOM: CHANGED" size={44} color={GREEN} scale={popAt(now, 364.89)} rotate={-4} />
        <Tag x={760} y={660} text="MIND: SAME" size={40} color={RED} scale={popAt(now, 366.04)} rotate={3} />
      </Shot>
    </Stage>
  );
};

// 6 — CALLBACK (536.49 – 539.67) "That's trick number one, sneaking back in." A masked 2-minute task
// tiptoes across while the Brain looks the other way.
export const V2_SneakBack: React.FC<SceneProps> = ({ t0 }) => {
  const now = useV2Now(t0);
  const x = -150 + 1250 * ramp(now, 536.5, 539.6);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [t0, 1.0, 960, 540],
          [537.6, 1.25, 900, 600],
          [539.7, 1.25, 1150, 600],
        ]}
      >
        <Gradient id="v2-sneak" top="#ffd8a8" bottom="#ffc078" />
        <Floor color="#b06a3b" stripe="#9c5a2e" />
        <Brain x={1450} y={FLOOR_Y - 200} scale={0.8} mood="neutral" lookX={1} lookY={-1} />
        <g transform={`translate(0 ${-Math.abs(Math.sin(now * 7)) * 18})`}>
          <TinyTask x={x} y={FLOOR_Y} s={1.4} walkPhase={now * 7} />
          {/* burglar mask over the card's eyes (TinyTask eyes at local y -90, x ±18; scale 1.4) */}
          <g transform={`translate(${x} ${FLOOR_Y - 126 - Math.abs(Math.sin(now * 7)) * 7})`}>
            <rect x={-64} y={-15} width={128} height={30} rx={14} fill={INK} stroke="none" />
            <circle cx={-25} cy={0} r={9} fill={WHITE} stroke="none" />
            <circle cx={25} cy={0} r={9} fill={WHITE} stroke="none" />
            <circle cx={-21} cy={0} r={4.5} fill={INK} stroke="none" />
            <circle cx={29} cy={0} r={4.5} fill={INK} stroke="none" />
          </g>
        </g>
        <Tag x={700} y={240} text="TRICK #1" size={56} color={GREEN} scale={popAt(now, 536.95)} rotate={-5} />
        <Stamp now={now} at={538.32} x={1000} y={420} text="SNEAKY!" size={60} rotate={-8} />
      </Shot>
    </Stage>
  );
};
