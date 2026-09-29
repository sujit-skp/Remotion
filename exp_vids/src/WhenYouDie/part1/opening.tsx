// PART 1, sequences A–F (0:00 – 0:54.2). Each sequence is one continuous set; the camera moves instead of cutting.
import React from "react";
import { interpolateColors, random } from "remotion";
import { Classroom, Floor, Gradient, Sunburst } from "../../ExtremeWealth/lib/backgrounds";
import { Arrow, Cloud, HandText, Sparkle, Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Everyman, Figure, Scientist } from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Chair } from "../../ExtremeWealth/lib/props5";
import { PictureFrame } from "../../ExtremeWealth/lib/props8";
import { MapPin } from "../../ExtremeWealth/lib/props7";
import { FLOOR_Y, GOLD, H, RED, SceneProps, W, WHITE, popAt, ramp, shakeAt, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../lib/camera";
import { HeartMonitor, HospitalBed, HospitalRoom, Medic, Paddle, Patient } from "../lib/hospital";
import { Stage as JourneyStage, StageIcon } from "../lib/icons";
import { GlassWall, HospitalExterior, LightSwitch, LondonPanel, Postcard, SciencePlaque, StoryCard, TennisShoe, TexasPanel } from "../lib/props";
import { BeingOfLight, Glow, GlowDoor, LightRealm, Soul, Tunnel } from "../lib/spirit";

// Full-frame colour wash (darkness, white flashes)
const FULL = (color: string, opacity: number) =>
  opacity <= 0 ? null : <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={color} stroke="none" opacity={opacity} />;

// ---------- The ER set (used at the start and again at the "moment of crisis") ----------
// Bed at x 820, scale 1.4: the patient's face is at about (1021, 585), his chest at (859, 600)
export const ERSet: React.FC<{
  readonly now: number;
  readonly alarm?: number;
  readonly flatAt?: number;
  readonly rate?: number;
  readonly expression?: "asleep" | "neutral" | "worried" | "shock";
  readonly jolt?: number;
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
}> = ({ now, alarm = 0, flatAt, rate, expression = "asleep", jolt = 0, behind, children }) => (
  <g>
    <HospitalRoom now={now} alarm={alarm} />
    <HeartMonitor x={1680} s={1.1} now={now} flatAt={flatAt} rate={rate} />
    {behind}
    <HospitalBed x={820} s={1.4}>
      <Patient expression={expression} jolt={jolt} />
    </HospitalBed>
    {children}
  </g>
);

// A — "You're dead. Your heart has stopped, your eyes are shut, yet you're hovering over your own body,
// watching doctors panic, more awake than ever. Why does everyone see the same tunnel, the same light,
// the same life review?"
const SEEN: readonly { readonly at: number; readonly stage: JourneyStage }[] = [
  { at: 9.44, stage: "tunnel" },
  { at: 10.32, stage: "light" },
  { at: 11.35, stage: "review" },
];
export const A_ER: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const zap = 5.75;
  const jolt = now < zap ? 0 : Math.max(0, Math.sin((now - zap) * 18)) * ramp(now, zap, zap + 0.35, 1, 0);
  const rise = ease(ramp(now, 3.25, 4.5));
  const soulX = 1000 + (330 - 1000) * rise;
  const soulY = 700 + (470 - 700) * rise;
  const awake = now >= 6.55;
  const labelsOut = ramp(now, 8.0, 8.3, 1, 0);
  const aX = ramp(now, 4.3, 5.3, -250, 600);
  const bX = ramp(now, 4.4, 5.4, 2250, 1130);
  const nX = ramp(now, 4.6, 5.6, 2300, 1440);
  const cpr = now > 5.3 ? Math.sin(now * 14) * 14 : 0;
  const seen = [...SEEN].reverse().find((v) => now >= v.at);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [0, 1.3, 1240, 540],
          [2.2, 1.3, 1240, 540],
          [2.9, 2.1, 1021, 585],
          [3.25, 2.1, 1021, 585],
          [4.5, 1, 960, 540],
          [8.4, 1, 960, 540],
          [9.4, 1.2, 720, 400],
        ]}
      >
        <ERSet
          now={now}
          alarm={ramp(now, 1.3, 1.7)}
          flatAt={1.25}
          expression={now < 2.45 ? "neutral" : "asleep"}
          jolt={jolt}
          behind={
            <>
              <Medic x={aX} y={FLOOR_Y} scale={1.9} expression="worried" walkPhase={now < 5.3 ? now * 9 : undefined} leftArm={now < 5.3 ? 30 : 110 + cpr} rightArm={now < 5.3 ? 30 : 120 - cpr} />
              <Medic
                x={bX}
                y={FLOOR_Y}
                scale={1.9}
                color="#2f6fbf"
                facing={-1}
                expression={now < zap ? "worried" : "shock"}
                walkPhase={now < 5.4 ? now * 9 : undefined}
                leftArm={now < 5.4 ? 30 : 90}
                rightArm={20}
                leftItem={<Paddle />}
              />
            </>
          }
        >
          {now >= zap && now < zap + 0.25 && <Glow id="a-zap" x={880} y={600} r={260} color="#ffffff" />}
          <Medic
            x={nX}
            y={FLOOR_Y}
            scale={1.8}
            color="#9b59d0"
            facing={-1}
            hair="bun"
            hairColor="#3b2a20"
            expression="worried"
            walkPhase={now < 5.6 ? now * 9 : undefined}
            leftArm={now < 5.6 ? 30 : 150 - cpr * 0.6}
            rightArm={now < 5.6 ? 30 : 150 + cpr * 0.6}
          />
          <Soul
            id="a-soul"
            x={soulX}
            y={soulY + Math.sin(now * 2) * 10 * rise}
            scale={1.2}
            opacity={ramp(now, 3.25, 3.6)}
            expression={awake && now < 8.3 ? "shock" : "neutral"}
            leftArm={awake && now < 8.3 ? 140 : 25}
            rightArm={awake && now < 8.3 ? 140 : 25}
          />
          {awake &&
            now < 8.3 &&
            [0, 1, 2, 3].map((i) => <Sparkle key={i} x={330 + Math.cos(i * 1.6) * 210} y={250 + Math.sin(i * 1.6) * 150} size={30} now={now} phase={i} color={GOLD} />)}
          <Tag x={580} y={110} text="YOU" size={50} color="#1f63c6" scale={popAt(now, 4.5) * labelsOut} rotate={-4} />
          <Tag x={260} y={780} text="your body" size={46} scale={popAt(now, 4.8) * labelsOut} rotate={3} />
          {labelsOut > 0 && <Arrow from={[380, 740]} to={[700, 630]} progress={ramp(now, 4.9, 5.2)} bend={0.2} />}
          <Title x={330} y={560} text="WIDE AWAKE" size={70} color={GOLD} scale={popAt(now, 6.6, 10) * labelsOut} rotate={-4} />
          {/* "Why does everyone see the same...?" — the soul's thought bubble */}
          <circle cx={470} cy={120} r={14} fill={WHITE} opacity={popAt(now, 8.4)} />
          <circle cx={530} cy={90} r={20} fill={WHITE} opacity={popAt(now, 8.5)} />
          <Cloud x={780} y={170} scale={0.95 * popAt(now, 8.6)} />
          {seen ? (
            <StageIcon key={seen.stage} stage={seen.stage} x={780} y={170} s={1.05 * popAt(now, seen.at)} />
          ) : (
            <HandText x={780} y={176} text="?" size={120} scale={popAt(now, 8.7)} />
          )}
          <Tag x={1160} y={170} text="EVERYONE?" size={44} color="#7b4bd6" scale={popAt(now, 8.8)} rotate={-3} />
        </ERSet>
      </Shot>
    </Stage>
  );
};

// B — "And how did Maria spot a shoe no living eye could see? That shoe breaks science."
export const B_Maria: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hit = 16.37;
  const fall = ramp(now, 15.8, hit);
  const shoeX = 1320 + (1260 - 1320) * fall;
  const shoeY = now < 15.8 ? 292 : now < hit ? 292 + fall * fall * 336 : 628 - Math.max(0, Math.sin((now - hit) * 9)) * ramp(now, hit, hit + 0.5, 50, 0);
  const zoomed = ramp(now, 13.4, 14.2) * ramp(now, 14.95, 15.3, 1, 0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [12.41, 1, 960, 540],
          [13.3, 1, 960, 540],
          [14.2, 2.1, 1320, 300],
          [14.9, 2.1, 1320, 300],
          [15.7, 1, 960, 540],
        ]}
        dx={shakeAt(now, hit, 14, 0.5)}
      >
        <HospitalExterior now={now} />
        <SciencePlaque x={1260} s={0.75} crack={ramp(now, hit, hit + 0.25)} />
        <TennisShoe x={shoeX} y={shoeY} s={0.42 + 0.2 * fall} rotate={now > 15.8 && now < hit ? now * 300 : 0} />
        <Soul
          id="b-maria"
          x={430}
          y={800 + Math.sin(now * 2) * 12}
          scale={1.45}
          cap={false}
          hair="long"
          hairColor="#6d4c2f"
          expression={now < 13.3 ? "neutral" : "shock"}
          rightArm={now > 13.2 ? 115 : 30}
        />
        <path d="M 540 390 Q 900 180 1250 270" stroke={WHITE} strokeWidth={6} strokeDasharray="16 16" opacity={ramp(now, 13.2, 13.5) * ramp(now, 13.9, 14.1, 1, 0)} />
        <Tag x={430} y={250} text="MARIA" size={52} color="#6d4c2f" scale={popAt(now, 12.6)} />
        <Scientist
          x={1730}
          y={FLOOR_Y}
          scale={1.6}
          facing={-1}
          expression={now < hit ? "neutral" : "shock"}
          leftArm={now < hit ? 30 : 165}
          rightArm={now < hit ? 30 : 165}
        />
        <Title x={1730} y={330} text="?!" size={130} color={RED} scale={popAt(now, hit + 0.1, 8)} rotate={8} />
      </Shot>
      {zoomed > 0 && (
        <g opacity={zoomed}>
          <circle cx={W / 2} cy={H / 2} r={250} stroke={GOLD} strokeWidth={10} strokeDasharray="30 18" />
          <g transform={`translate(420 830) scale(${popAt(now, 14.3)})`}>
            <path d="M -90 0 Q 0 -70 90 0 Q 0 70 -90 0 Z" fill={WHITE} strokeWidth={7} />
            <circle r={28} fill="#1f63c6" />
            <path d="M -100 60 L 100 -60" stroke={RED} strokeWidth={14} />
          </g>
          <Tag x={420} y={960} text="no living eye" size={44} scale={popAt(now, 14.4)} />
        </g>
      )}
    </Stage>
  );
};

// C — "We're taught that death is a final, absolute end, a light that just switches off.
// But what if that moment isn't an ending at all? What if it's a different kind of experience altogether?"
export const C_TheEnd: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const off = 21.1;
  const dark = ramp(now, off, off + 0.35, 0, 0.94);
  const toSwitch = ease(ramp(now, 20.3, 20.8));
  const teacherWalk = now > 20.3 && now < 20.8;
  const stand = now >= 25.3;
  const walk = ease(ramp(now, 25.6, 27.3));
  const lit = ramp(now, 25.0, 25.6);
  const chalkGlow = ramp(now, 22.4, 22.8) * ramp(now, 24.9, 25.3, 1, 0);
  const student = (opacity: number) => (
    <Everyman
      x={stand ? 230 + 800 * walk : 230}
      y={stand ? FLOOR_Y : 856}
      scale={1.5}
      sitting={!stand}
      walkPhase={now > 25.6 && now < 27.3 ? now * 9 : undefined}
      expression={stand ? "shock" : now > 19.8 ? "sad" : "neutral"}
      opacity={opacity}
    />
  );
  return (
    <Stage>
      <Classroom>
        <HandText x={960} y={300} text="DEATH" size={150} color={WHITE} scale={popAt(now, 18.35)} />
        <HandText x={960} y={430} text="=" size={130} color={WHITE} scale={popAt(now, 18.8)} />
        <HandText x={960} y={570} text="THE END." size={150} color="#ffd6d6" scale={popAt(now, 19.68, 10)} />
        <path d="M 700 650 L 1220 650" stroke={WHITE} strokeWidth={8} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - ramp(now, 19.9, 20.2)} />
      </Classroom>
      <LightSwitch x={1830} y={470} s={0.7} on={now < off} />
      <Figure
        x={1500 + 160 * toSwitch}
        y={FLOOR_Y}
        scale={1.7}
        shirt="#5b6472"
        outfit="suit"
        tie={RED}
        glasses
        facing={toSwitch > 0.5 ? 1 : -1}
        walkPhase={teacherWalk ? now * 9 : undefined}
        talking={now > 17.5 && now < 20.2}
        leftArm={now > 18.3 && now < 20.3 ? 120 : 30}
        rightArm={now > 20.8 ? 137 : 30}
      />
      <Chair x={230} s={0.9} flip />
      {student(1)}
      {FULL("#05030c", dark)}
      {chalkGlow > 0 && (
        <g opacity={chalkGlow}>
          <HandText x={960} y={570} text="THE END." size={150} color={WHITE} />
          <Title x={1330} y={560} text="?" size={190} color={GOLD} scale={popAt(now, 23.8, 9)} rotate={10} />
        </g>
      )}
      {now > 24.95 && (
        <g opacity={ramp(now, 24.95, 25.3)}>
          <GlowDoor id="c-door" x={1450} y={FLOOR_Y} s={1.2} open={ramp(now, 25.0, 26.6)} />
        </g>
      )}
      {lit > 0 && student(lit)}
    </Stage>
  );
};

// D — "From a car crash victim in Texas to a patient in a London hospital,
// the stories of those who return follow a startlingly similar pattern."
const EXTRA = [
  { x: 330, y: 760, r: 5, at: 32.6, title: "heart attack" },
  { x: 1580, y: 770, r: -6, at: 33.0, title: "drowning" },
  { x: 960, y: 190, r: 3, at: 33.4, title: "surgery" },
];
export const D_Stories: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const crash = ramp(now, 28.05, 28.4);
  const soulA = ramp(now, 28.7, 29.8);
  const soulB = ramp(now, 30.9, 31.6);
  const shrink = ease(ramp(now, 31.7, 32.4));
  const gather = ease(ramp(now, 34.14, 34.8));
  const cardAt = (x: number, y: number, i: number) => [x + (960 - x) * gather + i * 6 * gather, y + (560 - y) * gather - i * 6 * gather] as const;
  const tx = cardAt(380 + (500 - 380) * (1 - shrink), 300 + (470 - 300) * (1 - shrink), 0);
  const lx = cardAt(1540 + (1420 - 1540) * (1 - shrink), 290 + (470 - 290) * (1 - shrink), 1);
  return (
    <Stage>
      <Gradient id="d-bg" top="#3a2f7a" bottom="#231c52" />
      {new Array(18).fill(true).map((_, i) => (
        <Sparkle key={i} x={random(`dx${i}`) * W} y={random(`dy${i}`) * H} size={6 + random(`ds${i}`) * 8} now={now} phase={i} />
      ))}
      <Glow id="d-glow" x={960} y={560} r={520 * gather} color="#fff1a8" opacity={0.7} />
      {EXTRA.map((c, i) => {
        const fly = popAt(now, c.at, 14);
        const sx = c.x < 960 ? -500 : c.x > 960 ? W + 500 : 960;
        const sy = c.x === 960 ? -300 : c.y;
        const [x, y] = cardAt(sx + (c.x - sx) * fly, sy + (c.y - sy) * fly, i + 2);
        return <StoryCard key={c.title} x={x} y={y} s={1 + 0.25 * gather} rotate={c.r * (1 - gather)} title={c.title} glow={gather} />;
      })}
      {/* The two postcards shrink into story cards */}
      <g opacity={ramp(shrink, 0.5, 1)}>
        <StoryCard x={tx[0]} y={tx[1]} s={1 + 0.25 * gather} rotate={-8 * (1 - gather)} title="car crash, Texas" glow={gather} />
        <StoryCard x={lx[0]} y={lx[1]} s={1 + 0.25 * gather} rotate={6 * (1 - gather)} title="hospital, London" glow={gather} />
      </g>
      <Postcard id="d-tx" x={tx[0]} y={tx[1]} s={(1.25 - 0.45 * shrink) * popAt(now, 27.85, 14)} rotate={-3 - 5 * shrink} opacity={1 - ramp(shrink, 0.5, 1)}>
        <TexasPanel crash={crash} />
        <Soul id="d-soulA" x={600} y={760 - 220 * soulA} scale={0.9} opacity={soulA > 0 ? ramp(soulA, 0, 0.3) : 0} expression="neutral" cap={false} hair="short" hairColor="#3b2a20" />
      </Postcard>
      <Postcard id="d-ldn" x={lx[0]} y={lx[1]} s={(1.25 - 0.45 * shrink) * popAt(now, 30.2, 14)} rotate={3 + 3 * shrink} opacity={1 - ramp(shrink, 0.5, 1)}>
        <LondonPanel now={now} />
        <Soul id="d-soulB" x={500} y={700 - 180 * soulB} scale={0.8} opacity={soulB > 0 ? ramp(soulB, 0, 0.3) : 0} expression="neutral" cap={false} hair="long" hairColor="#b0703a" />
      </Postcard>
      <g opacity={1 - shrink}>
        <MapPin x={300} y={260} s={1.2 * popAt(now, 29.18)} />
        <Tag x={500} y={800} text="TEXAS" size={56} scale={popAt(now, 29.18)} rotate={-3} />
        <MapPin x={1620} y={260} s={1.2 * popAt(now, 30.43)} />
        <Tag x={1420} y={800} text="LONDON" size={56} scale={popAt(now, 30.43)} rotate={3} />
      </g>
      <Title x={W / 2} y={880} text="SAME PATTERN" size={100} color={GOLD} scale={popAt(now, 34.6, 10)} />
    </Stage>
  );
};

// E — "They talk about leaving their bodies, traveling through darkness toward a loving light,
// and sometimes even meeting beings made of that light."
export const E_Journey: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const rise = ease(ramp(now, 36.2, 37.4));
  const flash1 = ramp(now, 37.2, 37.7) * ramp(now, 37.9, 38.3, 1, 0);
  const fly = ramp(now, 37.9, 40.2);
  const light = ramp(now, 38.9, 40.1, 0.25, 1);
  const flash2 = ramp(now, 39.7, 40.27) * ramp(now, 40.27, 40.8, 1, 0);
  const inRoom = now < 37.9;
  const inTunnel = now >= 37.9 && now < 40.27;
  return (
    <Stage>
      {inRoom && (
        <Shot
          now={now}
          keys={[
            [35.66, 1, 960, 540],
            [37.2, 1, 960, 540],
            [37.9, 2.2, 960, 200],
          ]}
        >
          <HospitalRoom now={now} />
          {FULL("#141a3d", 0.55)}
          <HospitalBed x={960} s={1.4}>
            <Patient />
          </HospitalBed>
          <Soul id="e-soul1" x={1120 - 160 * rise} y={700 - 220 * rise} scale={1.25} opacity={ramp(now, 36.2, 36.6)} expression="blissful" leftArm={30 + 120 * rise} rightArm={30 + 120 * rise} />
        </Shot>
      )}
      {inTunnel && (
        <>
          <Tunnel now={now} speed={1.6} light={light} />
          <Soul
            id="e-soul2"
            x={960 + 280 * (1 - fly)}
            y={920 - 300 * fly}
            scale={1.55 - 1.1 * fly}
            expression={now > 39.14 ? "blissful" : "neutral"}
            leftArm={150}
            rightArm={150}
            glow={0.6}
          />
        </>
      )}
      {now >= 40.27 && (
        <>
          <LightRealm now={now} />
          {[
            { x: 1170, at: 41.3 },
            { x: 1490, at: 41.6 },
            { x: 1780, at: 41.9 },
          ].map((b, i) => (
            <BeingOfLight key={b.x} id={`e-b${i}`} x={b.x} y={900} s={1.3 - i * 0.12} now={now} opacity={ramp(now, b.at, b.at + 0.5)} arm={i === 0 ? 60 + Math.sin(now * 5) * 15 : 35} />
          ))}
          <Soul id="e-soul3" x={560} y={890 + Math.sin(now * 2) * 10} scale={1.4} expression="happy" rightArm={now > 42.2 ? 120 + Math.sin(now * 8) * 15 : 40} />
        </>
      )}
      {FULL("#fffbe8", Math.max(flash1, flash2))}
    </Stage>
  );
};

// F — "For the people who go through them, these experiences feel more real than reality itself.
// They are profound personal events that can shatter fear of death and radically transform how they live."
export const F_RealFear: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const grow = ease(ramp(now, 46.63, 47.3));
  const framesOut = ease(ramp(now, 48.66, 49.2));
  const gloom = ramp(now, 48.7, 49.3);
  const hit = 50.58;
  const warm = ramp(now, hit, hit + 0.8);
  const change = ramp(now, 52.18, 52.7);
  const back = ease(ramp(now, 48.8, 49.6));
  const forward = ease(ramp(now, 51.0, 52.1));
  const x = 960 - 440 * back + 630 * forward;
  const walking = (now > 48.8 && now < 49.6) || (now > 51.0 && now < 52.1);
  const fear = ramp(now, 49.3, 49.8) * (1 - change);
  const face = interpolateColors(fear, [0, 1], [WHITE, "#d9d9e0"]);
  const shirt = interpolateColors(fear, [0, 1], ["#1f63c6", "#8a8a96"]);
  const wallY = -400 + 880 * ease(ramp(now, 49.0, 49.5));
  const lookRight = now > 45.1;
  return (
    <Stage>
      <Gradient id="f-lilac" top="#e8defc" bottom="#c9b6f2" />
      {gloom > 0 && (
        <g opacity={gloom}>
          <Gradient id="f-gloom" top="#5a5670" bottom="#3b3850" />
        </g>
      )}
      {warm > 0 && (
        <g opacity={warm}>
          <Sunburst now={now} c1="#ffb86b" c2="#ffd27a" cy={420} speed={6} />
        </g>
      )}
      <Floor color={interpolateColors(gloom - warm * 0.5, [0, 0.5, 1], ["#b09ae0", "#e08a4a", "#2e2b40"])} />
      <g transform={`translate(0 ${-900 * framesOut})`}>
        <PictureFrame x={430} y={360} s={0.85 * popAt(now, 43.8)}>
          <rect x={-190} y={-140} width={380} height={280} fill="#c9c9c9" stroke="none" />
          <rect x={-80} y={-20} width={160} height={120} fill="#a5a5a5" strokeWidth={5} />
          <path d="M -100 -20 L 0 -100 L 100 -20 Z" fill="#8f8f8f" strokeWidth={5} />
          <circle cx={130} cy={-90} r={30} fill="#e0e0e0" strokeWidth={4} />
        </PictureFrame>
        <HandText x={430} y={120} text="normal life" size={56} color="#6f6f6f" scale={popAt(now, 44.2)} />
        <PictureFrame x={1490} y={360} s={(0.85 + 0.3 * grow) * popAt(now, 44.6)}>
          <rect x={-190} y={-140} width={380} height={280} fill="#fff3c4" stroke="none" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i / 8) * Math.PI * 2 + now * 0.5;
            return <path key={i} d={`M 0 -10 L ${Math.cos(a) * 240} ${-10 + Math.sin(a) * 240}`} stroke="#ffe08a" strokeWidth={22} />;
          })}
          <StageIcon stage="light" x={0} y={-10} s={0.9} />
          <Sparkle x={-130} y={-90} size={24} now={now} color={GOLD} />
          <Sparkle x={140} y={80} size={20} now={now} phase={2} color={GOLD} />
        </PictureFrame>
        <HandText x={1490} y={100 - 40 * grow} text="the experience" size={56} color="#b8860b" scale={popAt(now, 45.1)} />
        <Tag x={1490} y={690} text="MORE REAL!" size={56} color={RED} scale={popAt(now, 47.3)} rotate={-5} />
      </g>
      {now > 48.9 && <GlassWall x={1250} y={wallY} w={760} h={520} text={"FEAR OF\nDEATH"} now={now} shatterAt={hit} />}
      <Figure
        x={x}
        y={FLOOR_Y}
        scale={1.7}
        shirt={change > 0 ? interpolateColors(change, [0, 1], ["#8a8a96", "#1f63c6"]) : shirt}
        face={change > 0 ? WHITE : face}
        hat="cap"
        hatColor={change > 0 ? interpolateColors(change, [0, 1], ["#8a8a96", "#1f63c6"]) : shirt}
        facing={now > 48.8 && now < 49.6 ? -1 : now < 48.66 && !lookRight ? -1 : 1}
        expression={now < 46.6 ? "neutral" : now < 48.66 ? "shock" : now < hit ? "worried" : now < 52.18 ? "shock" : "happy"}
        walkPhase={walking ? now * 9 : undefined}
        leftArm={change > 0 ? 30 + 120 * change : 20}
        rightArm={change > 0 ? 30 + 120 * change : 20}
        heart={change}
      />
      {change > 0 &&
        [0, 1, 2, 3, 4, 5].map((i) => (
          <Sparkle key={i} x={1150 + Math.cos(i * 1.05) * 320} y={560 + Math.sin(i * 1.05) * 240} size={30 * change} now={now} phase={i} color={WHITE} />
        ))}
    </Stage>
  );
};
