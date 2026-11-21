// PART 3, sequences D–F (4:33.2 – 5:34.5): 5. THE LIFE REVIEW
import React from "react";
import { interpolateColors } from "remotion";
import { CityStreet, Gradient, Theatre } from "../../ExtremeWealth/lib/backgrounds";
import { Bubble, ChapterTag, Cloud, Draw, HandText, Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Everyman, Figure } from "../../ExtremeWealth/lib/Figure";
import { Bench, Tag } from "../../ExtremeWealth/lib/props";
import { CashStack, Trophy } from "../../ExtremeWealth/lib/props2";
import { Crown } from "../../ExtremeWealth/lib/props5";
import { FLOOR_Y, GOLD, H, RED, SceneProps, W, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../lib/camera";
import { FilmFrame, Gavel, GradCap } from "../lib/props3";
import { BeingOfLight, Glow, LightRealm, Soul } from "../lib/spirit";

const INK_SCREEN = "#1b1b1b";
const HEART = "M 0 12 C -34 -10 -20 -36 0 -20 C 20 -36 34 -10 0 12 Z";
const Wash: React.FC<{ readonly color: string; readonly o: number }> = ({ color, o }) =>
  o <= 0 ? null : <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={color} stroke="none" opacity={o} />;

// Six moments of a life, for the 360° ring
const MOMENTS = [
  { label: "baby", bg: "#ffd6e6", s: 0.16, hair: "none" as const },
  { label: "school", bg: "#bfe6ff", s: 0.22, hair: "short" as const },
  { label: "first job", bg: "#dff5c9", s: 0.28, hair: "short" as const },
  { label: "wedding", bg: "#fff1c2", s: 0.28, hair: "short" as const },
  { label: "family", bg: "#ffe0bd", s: 0.28, hair: "short" as const },
  { label: "old age", bg: "#e6dcff", s: 0.26, hair: "short" as const },
];

// D — "After this welcome, another core component often unfolds, the life review. It's consistently described not as
// judgment, but as an immersive 360 degree panoramic review of your entire life. But here's the twist. You not only
// relive your own actions, you also report feeling the consequences from the perspective of everyone you interacted
// with. You feel the joy you brought, and you feel the pain you caused."
export const D_Review: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const ring = popAt(now, 277.0, 14);
  const spin = now * 0.35;
  const pov = now > 290.3;
  const joy = ramp(now, 293.6, 294.2) * ramp(now, 295.0, 295.4, 1, 0);
  const pain = ramp(now, 295.5, 296.1);
  const inScreen = now > 284.6;
  return (
    <Stage>
      {!inScreen && (
        <Shot
          now={now}
          keys={[
            [273.21, 1, 960, 540],
            [283.8, 1, 960, 540],
            [284.8, 2.6, 960, 300],
          ]}
        >
          <Gradient id="p3d-bg" top="#4a1a5a" bottom="#1c0a2a" />
          <Glow id="p3d-core" x={960} y={560} r={500} color="#ff8fd0" opacity={0.35} />
          {/* The ring: frames orbit the soul, the back half drawn first */}
          {[...MOMENTS.keys()]
            .map((i) => {
              const a = spin + (i / MOMENTS.length) * Math.PI * 2;
              return { i, a, z: Math.sin(a) };
            })
            .sort((p, q) => p.z - q.z)
            .map(({ i, a, z }) => {
              const m = MOMENTS[i];
              const fx = 960 + Math.cos(a) * 680 * ring;
              const fy = 480 + z * 170 * ring;
              const sc = (1.0 + 0.4 * (z + 1) * 0.5) * ring;
              return (
                <g key={m.label} opacity={0.55 + 0.45 * (z + 1) * 0.5}>
                  <FilmFrame x={fx} y={fy} s={sc} bg={m.bg} label={m.label} glow={ramp(now, 282.6, 283.0)}>
                    <Figure x={0} y={85} scale={m.s * 1.6} hair={m.hair} hairColor={i === 5 ? "#d9d9d9" : "#5a3a22"} shirt="#1f63c6" expression="happy" />
                  </FilmFrame>
                </g>
              );
            })}
          <Soul id="p3d-soul" x={960} y={930} scale={1.3} expression={now > 280.4 ? "shock" : "neutral"} leftArm={now > 280.4 ? 120 : 30} rightArm={now > 280.4 ? 120 : 30} />
          <Title x={W / 2} y={120} text="THE LIFE REVIEW" size={110} color={GOLD} scale={popAt(now, 276.8, 10) * ramp(now, 279.0, 279.3, 1, 0)} />
          <Gavel x={330} y={260} s={popAt(now, 279.2)} />
          <Draw d="M 230 170 L 450 360 M 450 170 L 230 360" progress={ramp(now, 279.4, 279.8)} stroke={RED} strokeWidth={14} />
          <Tag x={330} y={430} text="not judgment" size={46} color={RED} scale={popAt(now, 279.5)} rotate={-3} />
          <Title x={1600} y={260} text="360°" size={120} color={WHITE} scale={popAt(now, 280.8, 10)} rotate={6} />
        </Shot>
      )}
      {inScreen && (
        <>
          <Theatre now={now} />
          {/* The big screen shows a moment from your life */}
          <rect x={560} y={150} width={1180} height={600} rx={12} fill={INK_SCREEN} strokeWidth={8} />
          <g>
            <rect x={580} y={170} width={1140} height={560} rx={6} fill={interpolateColors(pain, [0, 1], ["#ffe9b8", "#8a8fa8"])} stroke="none" />
            <Everyman x={880} y={700} scale={1.1} expression={pain > 0 ? "angry" : "happy"} rightArm={joy > 0 ? 80 : pain > 0 ? 120 : 30} talking={pain > 0 && now < 296.6} />
            <Figure x={1400} y={700} scale={1.1} shirt="#2f9e44" facing={-1} expression={pain > 0 ? "sad" : joy > 0 ? "grin" : "neutral"} heart={joy + pain} heartDrain={pain} />
            {joy > 0 && <path d={HEART} transform={`translate(1140 420) scale(${2.6 * joy})`} fill={RED} strokeWidth={4} />}
            {/* Point of view: "YOU" → "THEM" */}
            <Tag x={pov ? 1400 : 880} y={250} text={pov ? "THEIR VIEW" : "YOU"} size={46} color={pov ? "#2f9e44" : "#1f63c6"} scale={popAt(now, pov ? 290.3 : 285.4)} rotate={-3} />
          </g>
          <Soul
            id="p3d-soul2"
            x={300}
            y={960}
            scale={1.35}
            expression={pain > 0.5 ? "sad" : joy > 0 ? "blissful" : "neutral"}
            heart={joy + pain}
            heartDrain={pain}
          />
          {joy > 0 && [0, 1, 2].map((i) => <Sparkle key={i} x={240 + i * 70} y={480} size={26} now={now} phase={i} color={GOLD} />)}
          <Tag x={300} y={330} text="you feel it" size={48} color={pain > 0 ? RED : "#b8860b"} scale={popAt(now, 293.6)} rotate={4} />
        </>
      )}
      <Wash color={WHITE} o={ramp(now, 284.4, 284.6) * ramp(now, 284.6, 285.1, 1, 0)} />
      <ChapterTag now={now} at={273.3} label="5. THE LIFE REVIEW" color="#ff8a3d" hold={3.2} />
    </Stage>
  );
};

// E — "Imagine saying a kind word to a stranger in the review. You don't just remember it. You might feel the ripple
// effect of that kindness, the moment of relief it sparked in that person's heart. Conversely, if you cause someone
// pain, you feel that pain as if it were your own."
export const E_Ripple: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const ripple = ramp(now, 303.0, 305.2);
  const relief = ramp(now, 305.6, 306.3);
  const dark = ramp(now, 308.1, 308.8);
  const hurt = ramp(now, 309.6, 310.2);
  const echo = ramp(now, 310.6, 311.8);
  const mine = ramp(now, 311.2, 311.8);
  const strangerUp = now > 305.6 && now < 308.2;
  return (
    <Stage>
      <CityStreet now={now} />
      <Wash color="#1c1433" o={0.55 * dark} />
      <Bench x={1260} />
      <Everyman
        x={700}
        y={FLOOR_Y}
        scale={1.6}
        expression={now > 309 ? "angry" : now > 306.4 ? "grin" : "happy"}
        rightArm={now > 298 && now < 300 ? 70 : now > 309 && now < 310.5 ? 120 : 30}
        talking={(now > 298 && now < 299.4) || (now > 309 && now < 310.4)}
        heart={ramp(now, 306.6, 307.0)}
        heartDrain={mine}
      />
      <Figure
        x={1260}
        y={FLOOR_Y}
        scale={1.6}
        shirt="#2f9e44"
        facing={-1}
        sitting={!strangerUp}
        expression={now > 309.6 ? "sad" : now > 305.6 ? "grin" : "sad"}
        heart={relief + hurt}
        heartDrain={hurt}
        leftArm={strangerUp ? 150 : 30}
        rightArm={strangerUp ? 150 : 30}
      />
      <Bubble x={900} y={330} w={420} h={150} tx={760} ty={440} text="You've got this!" size={56} scale={popAt(now, 298.2) * ramp(now, 302.3, 302.6, 1, 0)} />
      {/* Kindness ripples out... */}
      {ripple > 0 &&
        ripple < 1 &&
        [0, 1, 2].map((i) => {
          const k = Math.max(0, ripple * 1.4 - i * 0.2);
          return <circle key={i} cx={980} cy={520} r={60 + k * 520} stroke={GOLD} strokeWidth={10} opacity={Math.max(0, 1 - k)} />;
        })}
      {relief > 0 && now < 308 && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={1260 + Math.cos(i * 1.6) * 180} y={560 + Math.sin(i * 1.6) * 120} size={28} now={now} phase={i} color={GOLD} />)}
      <Tag x={1260} y={250} text="relief" size={52} color="#2f9e44" scale={popAt(now, 305.8) * ramp(now, 307.9, 308.1, 1, 0)} rotate={3} />
      {/* ...and so does pain */}
      <Bubble x={900} y={320} w={220} h={150} tx={760} ty={440} text="!!" size={90} color={RED} bold scale={popAt(now, 309.1) * ramp(now, 310.6, 310.8, 1, 0)} />
      {echo > 0 &&
        echo < 1 &&
        [0, 1, 2].map((i) => {
          const k = Math.max(0, echo * 1.4 - i * 0.2);
          return <circle key={i} cx={1260} cy={560} r={60 + k * 520} stroke={RED} strokeWidth={10} opacity={Math.max(0, 1 - k)} />;
        })}
      <Tag x={700} y={240} text="as if your own" size={50} color={RED} scale={popAt(now, 311.4)} rotate={-3} />
    </Stage>
  );
};

// F — "Many report the experience is guided by the Being of Light, who gently asks, what have you done with your life?
// How have you learned to love? The purpose... isn't to punish, but to educate. Every action, word, and even thought
// matters. Material wealth and status fade into irrelevance. All that seems to remain is how you treated other people."
export const F_Questions: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const glide = ease(ramp(now, 314.4, 315.6));
  const fade = ramp(now, 330.0, 330.9);
  const remain = ramp(now, 331.6, 332.3);
  return (
    <Stage>
      <LightRealm now={now} />
      <BeingOfLight id="p3f-being" x={2200 - 750 * glide} y={900} s={1.6} now={now} opacity={ramp(now, 314.4, 314.9)} arm={now > 318.6 && now < 322 ? 70 : 35} />
      <Soul id="p3f-soul" x={460} y={900 + Math.sin(now * 2) * 8} scale={1.4} expression={now > 322 ? "happy" : "neutral"} />
      <Bubble x={1150} y={220} w={620} h={190} tx={1350} ty={420} text={"What have you done\nwith your life?"} size={54} scale={popAt(now, 318.7) * ramp(now, 320.3, 320.5, 1, 0)} />
      <Bubble x={1150} y={220} w={620} h={150} tx={1350} ty={420} text="How have you learned to love?" size={50} scale={popAt(now, 320.6) * ramp(now, 322.0, 322.2, 1, 0)} />
      {/* Not to punish, but to educate */}
      <g opacity={ramp(now, 327.4, 327.8, 1, 0)}>
        <Gavel x={800} y={330} s={popAt(now, 324.4)} />
        <Draw d="M 700 240 L 920 430 M 920 240 L 700 430" progress={ramp(now, 324.6, 325.0)} stroke={RED} strokeWidth={14} />
        <GradCap x={1150} y={330} s={1.2 * popAt(now, 325.5)} />
        <HandText x={800} y={520} text="punish" size={50} color={RED} scale={popAt(now, 324.5)} />
        <HandText x={1150} y={520} text="educate" size={50} color="#2f9e44" scale={popAt(now, 325.6)} />
      </g>
      {/* Every action, word and thought */}
      <g opacity={ramp(now, 328.4, 328.8, 1, 0)}>
        <Tag x={700} y={220} text="action" size={50} scale={popAt(now, 326.0)} rotate={-4} />
        <Tag x={960} y={170} text="word" size={50} scale={popAt(now, 326.3)} rotate={3} />
        <Cloud x={1220} y={230} scale={0.45 * popAt(now, 327.2)} />
        <HandText x={1220} y={236} text="thought" size={44} scale={popAt(now, 327.3)} />
        <Stamp now={now} at={327.7} x={960} y={420} text="MATTERS" size={90} />
      </g>
      {/* Wealth and status fade away */}
      <g opacity={1 - fade} transform={`translate(0 ${-200 * fade})`}>
        <g opacity={popAt(now, 328.7)}>
          <CashStack x={700} y={FLOOR_Y - 60} rows={3} cols={3} s={0.8} />
          <Trophy x={920} y={FLOOR_Y - 60} s={0.9} label="STATUS" />
          <Crown x={1070} y={640} s={1.3} />
        </g>
      </g>
      {/* What remains: how you treated people */}
      {remain > 0 && (
        <g opacity={remain}>
          {[760, 960, 1160].map((x, i) => (
            <Figure key={x} x={x} y={FLOOR_Y - 40} scale={0.8} shirt={["#ff8fb1", "#2f9e44", "#ff8a3d"][i]} expression="happy" leftArm={i > 0 ? 80 : 30} rightArm={i < 2 ? 80 : 30} />
          ))}
          <path d={HEART} transform={`translate(960 380) scale(${3.2 * popAt(now, 332.0)})`} fill={RED} strokeWidth={4} />
          <Tag x={960} y={200} text="how you treated people" size={52} color={RED} scale={popAt(now, 332.8)} rotate={-2} />
        </g>
      )}
    </Stage>
  );
};
