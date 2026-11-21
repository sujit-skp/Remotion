// PART 3, sequences G–H (5:34.5 – 6:00.0): 6. THE BORDER, and the return
import React from "react";
import { Bubble, ChapterTag, Cloud, Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Tag } from "../../ExtremeWealth/lib/props";
import { FLOOR_Y, GOLD, H, RED, SceneProps, W, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../lib/camera";
import { HospitalBed, Medic, Patient } from "../lib/hospital";
import { Envelope, LovedOne, Signpost, TwilightRiver } from "../lib/props3";
import { BeingOfLight, Glow, Soul, Tunnel } from "../lib/spirit";
import { ERSet } from "../part1/opening";

const Wash: React.FC<{ readonly color: string; readonly o: number }> = ({ color, o }) =>
  o <= 0 ? null : <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={color} stroke="none" opacity={o} />;

// G — "At some point, many say they reach a boundary, a border, a river, or a point of no return. Here they are often
// given a choice or told it's not yet time. This is frequently the hardest part. After such peace, returning to a broken,
// pained body can be agonizing. But they are told they have purpose left to fulfill."
export const G_River: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walk = ease(ramp(now, 334.6, 336.2));
  const words = ramp(now, 340.2, 340.5, 1, 0);
  const pained = ramp(now, 346.3, 346.8) * ramp(now, 350.3, 350.6, 1, 0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [334.49, 1, 960, 540],
          [343.9, 1, 960, 540],
          [345.2, 1.2, 760, 500],
          [350.4, 1.2, 760, 500],
          [351.4, 1, 960, 540],
        ]}
      >
        <TwilightRiver now={now} />
        <BeingOfLight id="p3g-being" x={1560} y={800} s={1.25} now={now} arm={now > 342.3 && now < 344 ? 160 : now > 351.4 ? 70 : 35} />
        <LovedOne id="p3g-gran" x={1800} y={800} s={1.1} shirt="#ff8fb1" hair="bun" hairColor="#d9d9d9" facing={-1} expression="happy" rightArm={50} />
        <Signpost x={820} y={810} s={0.8 * popAt(now, 341.6)} left="BACK" right="STAY" />
        <Soul
          id="p3g-soul"
          x={200 + 380 * walk}
          y={800 + Math.sin(now * 2) * 8}
          scale={1.35}
          expression={now > 344 && now < 351.5 ? "sad" : now > 351.5 ? "happy" : "neutral"}
          rightArm={now > 351.8 ? 110 : 30}
        />
        <Tag x={1060} y={200} text="A BORDER" size={52} color="#5b4aa8" scale={popAt(now, 336.7) * words} rotate={-3} />
        <Tag x={1060} y={300} text="A RIVER" size={52} color="#1f63c6" scale={popAt(now, 337.6) * words} rotate={2} />
        <Tag x={1060} y={400} text="POINT OF NO RETURN" size={52} color={RED} scale={popAt(now, 339.0) * words} rotate={-2} />
        <Bubble x={1560} y={220} w={300} h={130} tx={1560} ty={400} text="Not yet." size={64} scale={popAt(now, 342.9) * ramp(now, 345.8, 346.1, 1, 0)} />
        {/* The broken body waiting back home */}
        {pained > 0 && (
          <g opacity={pained}>
            <circle cx={500} cy={380} r={14} fill={WHITE} />
            <circle cx={530} cy={330} r={20} fill={WHITE} />
            <Cloud x={700} y={200} scale={1.0} />
            <g transform="translate(700 300) scale(0.45)">
              <HospitalBed x={0} y={0} s={1}>
                <Patient expression="worried" />
              </HospitalBed>
            </g>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M ${600 + i * 90} ${150 + (i % 2) * 20} l 16 -20 l 12 20 l 16 -20`} stroke={RED} strokeWidth={7} />
            ))}
          </g>
        )}
        <Tag x={700} y={470} text="agonizing" size={50} color={RED} scale={popAt(now, 349.4) * ramp(now, 350.3, 350.6, 1, 0)} rotate={3} />
        <Glow id="p3g-purpose" x={1180} y={520} r={180 * ramp(now, 351.5, 352)} color="#fff1a8" />
        <Tag x={1180} y={520} text="PURPOSE" size={60} color="#b8860b" scale={popAt(now, 351.6)} rotate={-3} />
      </Shot>
      <ChapterTag now={now} at={334.6} label="6. THE BORDER" color="#2f9e44" hold={3.0} />
    </Stage>
  );
};

// H — "With that, the journey reverses and they slam back into the body with a jolt. They come back with pain, noise
// and a message."
export const H_Return: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const inER = now >= 355.0;
  const drop = ease(ramp(now, 355.0, 355.35));
  const slam = 355.35;
  const jolt = now < slam ? 0 : Math.max(0, Math.sin((now - slam) * 18)) * ramp(now, slam, slam + 0.45, 1.3, 0);
  return (
    <Stage>
      {!inER && (
        <>
          <Tunnel now={now} speed={-2.6} light={ramp(now, 353.2, 354.8, 1, 0.2)} />
          <Soul id="p3h-soul" x={960} y={560 + 400 * ramp(now, 353.3, 354.9)} scale={0.4 + 1.2 * ramp(now, 353.3, 354.9)} expression="shock" leftArm={170} rightArm={170} />
          <Tag x={W / 2} y={150} text="REVERSE" size={60} color="#7b4bd6" scale={popAt(now, 354.0)} />
        </>
      )}
      {inER && (
        <Shot
          now={now}
          keys={[
            [355.0, 1.1, 960, 520],
            [355.4, 1.25, 960, 560],
            [356.4, 1.05, 960, 540],
          ]}
          dx={now > slam ? Math.sin(now * 80) * ramp(now, slam, slam + 0.4, 14, 0) : 0}
        >
          <ERSet
            now={now}
            alarm={0.6}
            rate={now > slam ? 1.6 : 1}
            flatAt={now > slam ? Infinity : 0}
            expression={now > 356.3 ? "shock" : "asleep"}
            jolt={jolt}
            behind={
              <>
                <Medic x={600} y={FLOOR_Y} scale={1.9} expression={now > 358.6 ? "grin" : "worried"} leftArm={now > 358.6 ? 150 : 110} rightArm={now > 358.6 ? 150 : 120} />
                <Medic x={1130} y={FLOOR_Y} scale={1.9} color="#2f6fbf" facing={-1} expression={now > 358.6 ? "grin" : "shock"} leftArm={now > 358.6 ? 150 : 90} rightArm={now > 358.6 ? 150 : 20} />
              </>
            }
          >
            {now < slam + 0.1 && <Soul id="p3h-drop" x={1000} y={-200 + 900 * drop} scale={1.2} expression="shock" leftArm={170} rightArm={170} />}
            {now > slam && now < slam + 0.25 && <Glow id="p3h-flash" x={900} y={600} r={320} color="#ffffff" />}
            {now > 358.3 &&
              [0, 1, 2, 3, 4].map((i) => (
                <path key={i} d={`M ${760 + i * 70} ${470 + (i % 2) * 30} l 16 -22 l 12 22 l 16 -22`} stroke={RED} strokeWidth={8} opacity={ramp(now, 358.3, 358.6)} />
              ))}
            <Tag x={300} y={460} text="PAIN" size={52} color={RED} scale={popAt(now, 358.4)} rotate={-4} />
            <Tag x={1450} y={200} text="NOISE" size={52} color="#5b6472" scale={popAt(now, 358.6)} rotate={3} />
            <Envelope id="p3h-msg" x={1020} y={250} s={popAt(now, 359.2)} />
          </ERSet>
        </Shot>
      )}
      <Title x={W / 2} y={540} text="JOLT!" size={170} color={GOLD} scale={popAt(now, slam, 9) * ramp(now, slam + 0.8, slam + 1.1, 1, 0)} rotate={-6} />
      {inER && now < slam + 0.35 && <Wash color={WHITE} o={ramp(now, 355.0, 355.1) * ramp(now, 355.1, 355.5, 0.8, 0)} />}
    </Stage>
  );
};
