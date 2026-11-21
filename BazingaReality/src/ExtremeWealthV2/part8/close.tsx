// PART 8, sequences U–V (13:51.7 – 14:16.0): 14. CLOSE + CTA. One sunset sea set (thermostat → islands drifting → the
// bill), then the traffic jam outro.
import React from "react";
import { CityStreet } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Bubble, HandText, Sparkle, Stage, Stamp } from "../../ExtremeWealth/lib/draw";
import { Billionaire, Everyman, Figure } from "../../ExtremeWealth/lib/Figure";
import { Car, Tag } from "../../ExtremeWealth/lib/props";
import { Bill } from "../../ExtremeWealth/lib/props2";
import { Thermostat } from "../../ExtremeWealth/lib/props3";
import { Island, LikeButton, SubscribeButton } from "../../ExtremeWealth/lib/props8";
import { BLUE, FLOOR_Y, GOLD, GREEN, RED, SceneProps, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { RopeBridge, SunsetSea, Wash8 } from "../lib/p8-props";

const out = (now: number, at: number) => ramp(now, at, at + 0.3, 1, 0);

// U — "Money can buy happiness — but only until the thermostat resets. After that, it buys something quieter: the removal of
// everything that kept you connected to the rest of us. And the bill for that one doesn't come in dollars."
const FOLK = [
  { dx: -180, shirt: RED },
  { dx: 0, shirt: GREEN },
  { dx: 180, shirt: BLUE },
];
export const U_Close: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const up = ease(ramp(now, 832.5, 833.2));
  const reset = ease(ramp(now, 834.4, 835.0));
  const needle = 0.5 + 0.45 * up - 0.45 * reset;
  const thermo = popAt(now, 832.2) * ramp(now, 835.3, 835.7, 1, 0);
  const snap = ramp(now, 837.3, 837.6);
  const split = ease(ramp(now, 837.4, 840.4));
  const lx = 620 - 300 * split;
  const rx = 1400 + 150 * split;
  const billY = ramp(now, 841.8, 842.3, -300, 470);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [831.7, 1.15, 960, 480],
          [832.8, 1, 960, 540],
          [841.2, 1, 960, 540],
          [842.1, 1.4, 1314, 560],
        ]}
      >
        <SunsetSea now={now} />
        <RopeBridge x1={lx + 330} x2={rx - 220} y={705} snap={snap} />
        <Island x={lx} y={800} s={1.4} color="#8fd97a" />
        {FOLK.map((f, i) => (
          <Figure
            key={f.dx}
            x={lx + f.dx}
            y={705}
            scale={0.95}
            shirt={f.shirt}
            hair={i === 1 ? "long" : "none"}
            expression={split > 0.3 ? "sad" : "happy"}
            leftArm={split > 0.2 ? 30 : 90}
            rightArm={split > 0.2 ? (i === 2 ? 120 + Math.sin(now * 6) * 12 : 30) : 90}
            blinkOffset={i * 25}
          />
        ))}
        <Island x={rx} y={815} s={1.0} color="#c9b36a" />
        <Billionaire x={rx} y={740} scale={1.05} heart={0} expression="neutral" />
        {thermo > 0.01 && <Thermostat x={1000} y={290} value={needle} setpoint={0.5} s={0.68 * thermo} />}
        {up > 0.5 && reset < 0.5 && [0, 1, 2].map((i) => <Sparkle key={i} x={860 + i * 140} y={120 + (i % 2) * 40} size={28} now={now} phase={i} color={GOLD} />)}
      </Shot>
      <Tag x={1000} y={90} text="money can buy happiness" size={50} scale={popAt(now, 832.4) * out(now, 834.2)} rotate={-2} />
      <Tag x={1000} y={90} text="…until the thermostat resets" size={50} color={RED} scale={popAt(now, 834.3) * out(now, 835.4)} rotate={2} />
      <Tag x={960} y={110} text="connected to the rest of us" size={52} scale={popAt(now, 839.2) * out(now, 841.1)} rotate={-2} />
      {now > 841.8 && <Bill x={800} y={billY} s={2.2} rotate={-4 + Math.sin(now * 4) * 3 * ramp(now, 842.3, 842.6, 1, 0)} label="THE BILL" />}
      <Stamp now={now} at={843.2} x={800} y={470} text="PAID IN: ❤" size={80} rotate={-10} />
      <HandText x={800} y={820} text="…not in dollars" size={64} color={WHITE} outline="#1b1b1b" opacity={ramp(now, 843.4, 843.7)} />
    </Stage>
  );
};

// V — "If this made you think even a little differently about the next time you're stuck in traffic, do me a favor — drop a
// like, and subscribe if you want more of the unsettling stuff. Your brain will thank you. Probably."
export const V_Outro: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const buttons = now > 849.8;
  const probably = now > 855.2;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [844.0, 1.25, 960, 600],
          [846.2, 1, 960, 540],
        ]}
      >
        <CityStreet now={now} />
        <Wash8 color="#ff7a3d" opacity={0.15} />
        <Car x={300} y={FLOOR_Y + 40} scale={0.85} color={GOLD} />
        <Car x={1680} y={FLOOR_Y + 40} scale={0.85} color={GREEN} flip />
        <Everyman x={960} y={FLOOR_Y} scale={1.7} expression="happy" heart={1} leftArm={now > 847.6 && now < 849.6 ? 60 : 30} rightArm={now > 847.6 && now < 849.6 ? 60 : 30} />
        <Brain
          x={1300}
          y={FLOOR_Y}
          scale={1.15 * popAt(now, 853.6)}
          mood={probably ? "neutral" : "happy"}
          leftArm={probably ? 120 : 40}
          rightArm={probably ? 120 : 150}
        />
      </Shot>
      <Tag x={960} y={250} text="stuck in traffic… and that's okay" size={48} scale={popAt(now, 847.7) * out(now, 849.6)} rotate={-2} />
      {buttons && (
        <g>
          <LikeButton x={560} y={330} s={popAt(now, 849.9)} pressed={ramp(now, 850.25, 850.4)} />
          <SubscribeButton x={1320} y={330} s={popAt(now, 850.6)} pressed={ramp(now, 851.0, 851.15)} />
        </g>
      )}
      <Bubble x={1480} y={500} w={340} h={110} tx={1340} ty={600} text={probably ? "…probably." : "thank you!"} size={48} scale={popAt(now, 853.9)} />
    </Stage>
  );
};
