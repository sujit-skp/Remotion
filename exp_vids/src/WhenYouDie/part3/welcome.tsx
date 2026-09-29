// PART 3, sequences A–C (3:50.5 – 4:33.2): 4. THE WELCOME
import React from "react";
import { Bubble, ChapterTag, Draw, Sparkle, Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Tag } from "../../ExtremeWealth/lib/props";
import { Confetti } from "../../ExtremeWealth/lib/props2";
import { GOLD, RED, SceneProps, W, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../lib/camera";
import { HeartMonitor, HospitalBed, HospitalRoom, Patient } from "../lib/hospital";
import { Banner, LovedOne } from "../lib/props3";
import { BeingOfLight, Glow, LightRealm, Soul } from "../lib/spirit";

const HEART = "M 0 12 C -34 -10 -20 -36 0 -20 C 20 -36 34 -10 0 12 Z";

const FAMILY = [
  { x: 1080, shirt: "#ff8fb1", hair: "bun" as const, hairColor: "#d9d9d9", glasses: false },
  { x: 1300, shirt: "#4aa3a0", hair: "short" as const, hairColor: "#d9d9d9", glasses: true },
  { x: 1520, shirt: "#9b59d0", hair: "long" as const, hairColor: "#3b2a20", glasses: false },
  { x: 1740, shirt: "#ff8a3d", hair: "short" as const, hairColor: "#6d4c2f", glasses: false },
];

// A — "As they approach this light, many report another profound encounter. They are greeted by beings, sometimes
// beings made of pure light, but very often recognized as deceased relatives and friends, grandparents, parents,
// spouses. All appearing vibrant, healthy and overjoyed to see them. It's described as a joyful, welcoming committee,
// not a sorrowful reunion."
export const A_Welcome: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const arrive = ease(ramp(now, 230.8, 232.6));
  const become = ramp(now, 239.0, 239.8);
  const joy = now > 244.6;
  return (
    <Stage>
      <LightRealm now={now} />
      {FAMILY.map((f, i) => (
        <BeingOfLight key={f.x} id={`p3a-b${i}`} x={f.x} y={900} s={1.1} now={now} opacity={ramp(now, 234.8 + i * 0.2, 235.3 + i * 0.2) * (1 - become)} arm={40} />
      ))}
      {FAMILY.map((f, i) => {
        const hop = joy ? Math.max(0, Math.sin((now - 244.6) * 7 + i)) * 40 : 0;
        return (
          <LovedOne
            key={f.x}
            id={`p3a-f${i}`}
            x={f.x}
            y={900 - hop}
            shirt={f.shirt}
            hair={f.hair}
            hairColor={f.hairColor}
            glasses={f.glasses}
            facing={-1}
            expression={joy ? "grin" : "happy"}
            leftArm={now > 248.6 && (i === 0 || i === 3) ? 160 : joy ? 140 : 40}
            rightArm={now > 248.6 && (i === 0 || i === 3) ? 160 : joy ? 140 : 40}
            opacity={become}
          />
        );
      })}
      <Banner x={1410} y={330} w={760} text="WELCOME!" s={popAt(now, 248.7)} />
      {now > 249.0 && <Confetti now={now} start={249.0} count={50} />}
      <Soul id="p3a-soul" x={-200 + 760 * arrive} y={900 + Math.sin(now * 2) * 10} scale={1.4} expression={now > 239.5 ? "grin" : "happy"} rightArm={now > 240 ? 120 : 40} leftArm={now > 244.6 ? 140 : 30} />
      <Tag x={1190} y={250} text="GRANDPARENTS" size={50} color="#b0413e" scale={popAt(now, 242.0) * ramp(now, 244.3, 244.6, 1, 0)} rotate={-3} />
      <Tag x={1520} y={250} text="PARENTS" size={50} color="#7b4bd6" scale={popAt(now, 242.8) * ramp(now, 244.3, 244.6, 1, 0)} rotate={2} />
      <Tag x={1740} y={160} text="SPOUSES" size={50} color="#ff8a3d" scale={popAt(now, 243.4) * ramp(now, 244.3, 244.6, 1, 0)} rotate={-2} />
      {joy && now < 248 && [0, 1, 2, 3, 4, 5].map((i) => <Sparkle key={i} x={1080 + i * 130} y={340 + (i % 2) * 60} size={26} now={now} phase={i} color={GOLD} />)}
      <Tag x={560} y={200} text="sorrowful reunion" size={46} color="#6a5a8a" scale={popAt(now, 250.4)} rotate={3} />
      <Draw d="M 380 170 L 740 230 M 380 230 L 740 170" progress={ramp(now, 250.7, 251.0)} stroke={RED} strokeWidth={12} />
      <ChapterTag now={now} at={230.8} label="4. THE WELCOME" color="#ff6fa1" hold={3.2} />
    </Stage>
  );
};

// B — "Anita Moorjani, who was in a coma from end stage cancer, described being aware of her late father, who
// communicated that it wasn't her time and she had to go back. Her subsequent recovery is a story that has
// fascinated millions."
export const B_Anita: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const rise = ease(ramp(now, 255.4, 256.6));
  const back = ease(ramp(now, 260.3, 261.2));
  const soulY = 700 - 260 * rise + 260 * back;
  const well = now > 261.5;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [252.0, 1, 960, 540],
          [255.2, 1, 960, 540],
          [256.8, 1.15, 820, 440],
          [260.2, 1.15, 820, 440],
          [261.4, 1, 960, 540],
        ]}
      >
        <HospitalRoom now={now} />
        <HeartMonitor x={1680} s={1.1} now={now} rate={well ? 1 : 0.7} />
        <HospitalBed x={820} s={1.4}>
          <Patient cap={false} shirt="#ff8fb1" outfit="gown" hair="long" hairColor="#2b1d14" expression={well ? "happy" : "asleep"} />
        </HospitalBed>
        {well && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={900 + Math.cos(i * 1.6) * 220} y={560 + Math.sin(i * 1.6) * 120} size={28} now={now} phase={i} color={GOLD} />)}
        <Soul
          id="p3b-anita"
          x={1000 - 360 * rise + 360 * back}
          y={soulY}
          scale={1.2}
          cap={false}
          hair="long"
          hairColor="#2b1d14"
          opacity={ramp(now, 255.4, 255.8) * ramp(now, 261.0, 261.3, 1, 0)}
          expression={now > 258.9 ? "neutral" : "shock"}
        />
        <LovedOne id="p3b-dad" x={1180} y={480 + Math.sin(now * 2) * 8} s={1.1} shirt="#4aa3a0" hair="short" hairColor="#d9d9d9" glasses facing={-1} expression="happy" leftArm={now > 258.8 && now < 260.4 ? 150 : 40} opacity={ramp(now, 256.7, 257.3) * ramp(now, 261.0, 261.4, 1, 0)} />
        <Bubble x={1420} y={110} w={300} h={130} tx={1230} ty={140} text="Not yet." size={64} scale={popAt(now, 259.0) * ramp(now, 260.8, 261.0, 1, 0)} />
        <Tag x={820} y={400} text="ANITA MOORJANI" size={54} color="#b0413e" scale={popAt(now, 252.2) * ramp(now, 255.1, 255.4, 1, 0)} rotate={-3} />
        <Tag x={1400} y={120} text="COMA" size={52} color="#5b6472" scale={popAt(now, 253.6) * ramp(now, 255.1, 255.4, 1, 0)} rotate={3} />
        <Tag x={1400} y={220} text="END-STAGE CANCER" size={46} color={RED} scale={popAt(now, 254.1) * ramp(now, 255.1, 255.4, 1, 0)} rotate={-2} />
        <Tag x={1450} y={400} text="her late father" size={44} color="#4aa3a0" scale={popAt(now, 257.0) * ramp(now, 258.6, 258.9, 1, 0)} rotate={2} />
      </Shot>
      <Title x={W / 2} y={160} text="RECOVERED" size={110} color="#2f9e44" scale={popAt(now, 262.2, 10)} />
      {now > 263.4 &&
        new Array(14).fill(true).map((_, i) => (
          <path
            key={i}
            d={HEART}
            transform={`translate(${220 + ((i * 131) % 1500)} ${880 - ((i * 73) % 260) - ramp(now, 263.6 + i * 0.05, 265.2) * 120}) scale(${1.3 * popAt(now, 263.6 + i * 0.05)})`}
            fill={RED}
            strokeWidth={3}
          />
        ))}
      <Tag x={W / 2} y={320} text="fascinated MILLIONS" size={52} color="#b0413e" scale={popAt(now, 264.1)} rotate={-2} />
    </Stage>
  );
};

// C — "For many, seeing loved ones again is the most emotionally powerful part, suggesting that death may be reunion,
// not separation."
export const C_Reunion: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const close = ease(ramp(now, 265.4, 266.8));
  const pulse = 1 + 0.1 * Math.sin(now * 5) + 0.3 * ramp(now, 267.9, 268.9);
  return (
    <Stage>
      <LightRealm now={now} clouds />
      <Glow id="p3c-glow" x={960} y={560} r={520} color="#ffd6e6" opacity={0.7} />
      <Soul id="p3c-soul" x={620 + 200 * close} y={900} scale={1.5} expression="blissful" leftArm={30} rightArm={30 + 70 * close} />
      <LovedOne id="p3c-mom" x={1300 - 200 * close} y={900} s={1.5} shirt="#9b59d0" hair="long" hairColor="#3b2a20" facing={-1} expression="blissful" leftArm={30 + 70 * close} rightArm={30} />
      <path d={HEART} transform={`translate(960 330) scale(${3.4 * pulse * popAt(now, 266.9)})`} fill={RED} strokeWidth={4} />
      <Title x={W / 2} y={140} text="REUNION" size={130} color={GOLD} scale={popAt(now, 271.0, 10)} />
      <Tag x={W / 2} y={1000} text="SEPARATION" size={50} color="#6a5a8a" scale={popAt(now, 271.7)} />
      <Draw d="M 790 970 L 1130 1030 M 790 1030 L 1130 970" progress={ramp(now, 271.9, 272.3)} stroke={RED} strokeWidth={12} />
    </Stage>
  );
};
