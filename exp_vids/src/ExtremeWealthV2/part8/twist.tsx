// PART 8, sequences R–T (13:17.7 – 13:51.7): the weirdest twist. One long strip of "your day" that the camera travels
// along, ending in the airport where the warmth builds; then the billionaire's receipt.
import React from "react";
import { Gradient, Floor } from "../../ExtremeWealth/lib/backgrounds";
import { Bubble, HandText, Sparkle, Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Billionaire, Everyman, Figure } from "../../ExtremeWealth/lib/Figure";
import { Car, Tag } from "../../ExtremeWealth/lib/props";
import { WallClock } from "../../ExtremeWealth/lib/props2";
import { DepartureBoard, Queue, Suitcase } from "../../ExtremeWealth/lib/props4";
import { Receipt } from "../../ExtremeWealth/lib/props8";
import { FLOOR_Y, GOLD, GREEN, PURPLE, RED, SUIT_GREY, SceneProps, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { Glow } from "../../WhenYouDie/lib/spirit";
import { AirportHall, ClerkWindow, Crossing, SeatRow, ShopFront, Wash8 } from "../lib/p8-props";

const out = (now: number, at: number) => ramp(now, at, at + 0.3, 1, 0);

// The day strip: four screens side by side
const V2 = 1920;
const V3 = 3840;
const V4 = 5760;
// Everyman stays at this screen x while the strip whips past
const YOU_X = 1100;
const SEAT_X = [740, 930, 1120, 1310];

const StripSky: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="ew2p8-strip" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#ffe3a8" />
        <stop offset="100%" stopColor="#ffb98a" />
      </linearGradient>
      <linearGradient id="ew2p8-hall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#dfe9f5" />
        <stop offset="100%" stopColor="#c3d3e6" />
      </linearGradient>
    </defs>
    <rect x={-80} y={-80} width={V4 + 80} height={1240} fill="url(#ew2p8-strip)" stroke="none" />
    <rect x={V4} y={-80} width={2000} height={1240} fill="url(#ew2p8-hall)" stroke="none" />
    {new Array(10).fill(0).map((_, i) => (
      <rect key={i} x={120 + i * 560} y={FLOOR_Y - 300 - (i % 3) * 90} width={200} height={300 + (i % 3) * 90} fill="#ffcf9e" stroke="none" />
    ))}
    <rect x={-80} y={FLOOR_Y} width={V4 + 80} height={210} fill="#e7c3a1" stroke="none" />
    <rect x={V4} y={FLOOR_Y} width={2000} height={210} fill="#b8a58f" stroke="none" />
    <path d={`M -80 ${FLOOR_Y} L ${V4 + 2000} ${FLOOR_Y}`} strokeWidth={6} />
    <path d={`M ${V2 - 200} ${FLOOR_Y + 20} L ${V3 - 400} ${FLOOR_Y + 20} L ${V3 - 400} ${FLOOR_Y + 200} L ${V2 - 200} ${FLOOR_Y + 200} Z`} fill="#7a7f8a" stroke="none" />
  </g>
);

// The airport corner (strip coordinates), shared by R and S so the hand-over is seamless
const Airport: React.FC<{ readonly now: number; readonly happy: number; readonly board?: number; readonly children?: React.ReactNode }> = ({ now, happy, board = 1, children }) => (
  <g>
    <AirportHall x={V4 + 960} now={now} />
    <g opacity={board}>
      <DepartureBoard x={V4 + 700} y={330} now={now} cancelled s={0.8} />
    </g>
    <SeatRow x={V4 + SEAT_X[0]} n={4} />
    <Suitcase x={V4 + 470} color={GOLD} s={1.1} />
    {[0, 1, 3].map((k, i) => (
      <Figure
        key={k}
        x={V4 + SEAT_X[k]}
        y={FLOOR_Y}
        scale={1.45}
        sitting
        shirt={[RED, GREEN, PURPLE][i]}
        hair={i === 1 ? "long" : "short"}
        hairColor={["#3b2a20", "#b0703a", "#222"][i]}
        facing={k < 2 ? 1 : -1}
        expression={happy > 0.5 ? "happy" : "sad"}
        blinkOffset={i * 30}
      />
    ))}
    {children}
  </g>
);

// R — "So here's the weirdest twist of all. That thing you did today — waiting in line, getting cut off in traffic, being told
// no, sitting through an airport delay — felt like an insult to your dignity."
const PANS: readonly [number, number, number][] = [
  [802.2, 802.6, V2],
  [803.45, 803.85, V3],
  [804.45, 804.9, V4],
];
export const R_Day: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  let pan = 0;
  let walking = false;
  for (const [a, b, to] of PANS) {
    if (now >= a) {
      const k = ease(ramp(now, a, b));
      pan = pan + (to - pan) * k;
      walking = walking || now < b;
    }
  }
  const carX = ramp(now, 802.55, 803.3, V2 - 400, V3 + 400);
  const cutOff = now > 802.7 && now < 803.5;
  const toSeat = ease(ramp(now, 804.9, 805.3));
  const youX = pan + YOU_X + (SEAT_X[2] - YOU_X) * toSeat;
  const sitting = now > 805.3;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [797.7, 1.25, 960, 520],
          [800.3, 1, 960, 540],
        ]}
      >
        <g transform={`translate(${-pan} 0)`}>
          <StripSky />
          {/* 1. waiting in line */}
          <ShopFront x={330} />
          <Queue x={560} count={3} gap={180} s={1.45} />
          <WallClock x={330} y={260} hour={2} minute={now * 40} r={60} />
          {/* 2. cut off in traffic */}
          <Crossing x={V2 + 700} />
          {/* 3. told no */}
          <ClerkWindow x={V3 + 560} />
          <Figure x={V3 + 560} y={FLOOR_Y} scale={1.6} shirt={SUIT_GREY} outfit="suit" tie="#2b2b2b" glasses crossedArms expression="neutral" />
          {/* 4. the airport */}
          <Airport now={now} happy={0} />
          <Everyman
            x={youX}
            y={FLOOR_Y}
            scale={1.7}
            sitting={sitting}
            facing={walking || now > 804.9 ? 1 : -1}
            walkPhase={walking || (now > 804.9 && now < 805.3) ? now * 12 : undefined}
            expression={cutOff ? "shock" : now > 801.5 ? "angry" : "neutral"}
            crossedArms={now > 801.5 && now < 802.2}
            leftArm={cutOff ? 140 : 30}
            rightArm={cutOff ? 140 : 30}
          />
          {now > 802.5 && now < 803.35 && <Car x={carX} y={FLOOR_Y + 120} scale={0.95} color={GOLD} wheelSpin={now * 1300} />}
          {now > 802.55 && now < 803.3 &&
            [0, 1, 2].map((i) => <path key={i} d={`M ${carX + 250 + i * 30} ${FLOOR_Y + 60 - i * 40} L ${carX + 520 + i * 30} ${FLOOR_Y + 60 - i * 40}`} strokeWidth={7} opacity={0.5} />)}
        </g>
      </Shot>
      <Wash8 color="#2b1a3a" opacity={0.35 * ramp(now, 797.8, 798.2) * out(now, 800.2)} />
      <Title x={960} y={200} text={"THE WEIRDEST\nTWIST OF ALL"} size={120} color={GOLD} scale={popAt(now, 798.3, 9) * out(now, 800.2)} rotate={-3} />
      <Tag x={700} y={200} text="waiting in line" size={54} scale={popAt(now, 801.65) * out(now, 802.2)} rotate={-3} />
      <Tag x={960} y={200} text="cut off in traffic" size={54} scale={popAt(now, 802.6) * out(now, 803.45)} rotate={2} />
      <Bubble x={560} y={260} w={300} h={150} tx={720} ty={420} text="NO." size={80} bold color={RED} scale={popAt(now, 803.95) * out(now, 804.45)} />
      <Tag x={960} y={120} text="an airport delay" size={54} scale={popAt(now, 805.5) * out(now, 806.7)} rotate={-2} />
      <Title x={960} y={120} text="AN INSULT TO YOUR DIGNITY" size={76} color={RED} scale={popAt(now, 806.9, 10)} />
    </Stage>
  );
};

// S — "It felt like life wasting your time. But it was doing something to you. It was reminding you, thousands of times a day,
// in ways so small you never noticed, that other people exist, and that their time matters as much as yours. It was keeping
// you human."
export const S_Human: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const heart = popAt(now, 811.4);
  const count = Math.round(ramp(now, 813.5, 816.5, 1, 1000));
  const warm = ramp(now, 821.2, 822.0);
  const happy = ramp(now, 817.9, 818.2);
  const youX = V4 + SEAT_X[2];
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [808.6, 1, 960, 540],
          [811.0, 1, 960, 540],
          [812.0, 1.4, 1110, 620],
          [817.3, 1.4, 1110, 620],
          [818.2, 1, 960, 540],
        ]}
      >
        <g transform={`translate(${-V4} 0)`}>
          <StripSky />
          <Airport now={now} happy={happy} board={ramp(now, 810.8, 811.3, 1, 0.25)}>
            <g opacity={out(now, 817.3)}>
              <WallClock x={V4 + 1560} y={640} hour={now > 809.3 ? now * 8 : 4} minute={now > 809.3 ? now * 96 : 50} r={110} />
            </g>
            <Everyman x={youX} y={FLOOR_Y} scale={1.7} sitting expression={now < 811.3 ? "angry" : "happy"} heart={heart} />
            {now > 812.6 &&
              now < 817.4 &&
              new Array(8).fill(0).map((_, i) => {
                const k = ((((now - 812.6) * 0.9 + i / 8) % 1) + 1) % 1;
                return (
                  <g key={i} transform={`translate(${youX - 210 + (i % 4) * 140} ${420 - k * 110 - Math.floor(i / 4) * 30})`} opacity={ramp(k, 0, 0.15) * ramp(k, 0.6, 1, 1, 0)}>
                    <path d="M 0 14 C -36 -10 -22 -38 0 -22 C 22 -38 36 -10 0 14 Z" fill={RED} strokeWidth={4} />
                    <HandText x={46} y={-8} text="+1" size={40} color={RED} />
                  </g>
                );
              })}
            {happy > 0 &&
              [0, 1, 3].map((k) => (
                <path
                  key={k}
                  d={`M ${youX} 430 Q ${(youX + V4 + SEAT_X[k]) / 2} 340 ${V4 + SEAT_X[k]} 520`}
                  stroke={RED}
                  strokeWidth={6}
                  strokeDasharray="14 12"
                  opacity={happy * out(now, 821.2)}
                />
              ))}
          </Airport>
        </g>
      </Shot>
      {warm > 0 && (
        <g opacity={warm}>
          <Wash8 color="#ffcf7a" opacity={0.35} />
          <Glow id="ew2p8-human" x={1120} y={640} r={620} color="#fff1b8" opacity={0.8} />
          {new Array(8).fill(0).map((_, i) => (
            <Sparkle key={i} x={400 + i * 160} y={420 + (i % 3) * 120} size={30} now={now} phase={i} color={WHITE} />
          ))}
        </g>
      )}
      <Tag x={1560} y={460} text="wasting your time?" size={46} scale={popAt(now, 809.6) * out(now, 810.9)} rotate={3} />
      <Tag x={1500} y={1010} text="…but it was doing something" size={44} color={GREEN} scale={popAt(now, 811.35) * out(now, 812.6)} rotate={-2} />
      <Title x={430} y={250} text={`× ${count.toLocaleString("en-US")}
a day`} size={80} color={RED} scale={popAt(now, 813.5) * out(now, 817.3)} />
      <Tag x={1520} y={1010} text="so small you never noticed" size={44} scale={popAt(now, 815.9) * out(now, 817.3)} />
      <Tag x={830} y={180} text="other people exist" size={50} scale={popAt(now, 818.05) * out(now, 821.1)} rotate={-3} />
      <Tag x={1000} y={290} text="their time matters as much as yours" size={44} scale={popAt(now, 819.4) * out(now, 821.1)} rotate={2} />
      <Title x={960} y={170} text={"IT WAS KEEPING\nYOU HUMAN"} size={96} color={WHITE} scale={popAt(now, 821.6, 10)} />
    </Stage>
  );
};

// T — "Extreme wealth buys you out of every one of those reminders. And the price, quietly deducted over decades, is the part
// of you that never needed to buy anything."
export const T_Receipt: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const drain = ramp(now, 827.0, 830.9);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [822.6, 1.2, 700, 580],
          [825.9, 1, 960, 540],
          [829.2, 1, 960, 540],
          [830.4, 1.2, 800, 580],
        ]}
      >
        <Gradient id="ew2p8-receipt" top="#3b2a6b" bottom="#1c1236" />
        <Floor color="#2a1f4a" />
        <Billionaire x={560} y={FLOOR_Y} scale={1.75} heart={1 - drain * 0.95} heartDrain={drain} expression={now < 829.5 ? "smug" : "neutral"} rightArm={now > 823.4 && now < 826.2 ? 100 : 40} />
        <Receipt x={1300} y={170} progress={ramp(now, 826.6, 830.4)} s={1.0} />
        {now > 823.4 &&
          now < 826.4 &&
          ["line", "traffic", "no", "wait"].map((w, i) => {
            const k = ramp(now, 823.6 + i * 0.35, 825.0 + i * 0.35);
            return <HandText key={w} x={800 + k * 700} y={560 - i * 70 - k * 260} text={`✕ ${w}`} size={46} color={GOLD} opacity={ramp(k, 0, 0.1) * ramp(k, 0.8, 1, 1, 0)} />;
          })}
      </Shot>
      <Tag x={560} y={150} text="buys you out of every reminder" size={46} scale={popAt(now, 823.6) * out(now, 827.6)} rotate={-2} />
      <Tag x={560} y={150} text="quietly deducted over decades" size={46} scale={popAt(now, 827.95)} rotate={2} />
      <Tag x={1180} y={1000} text="the part of you that never needed to buy anything" size={38} color={RED} scale={popAt(now, 830.3)} />
    </Stage>
  );
};
