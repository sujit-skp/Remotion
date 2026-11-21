// PART 6, sequences A–D (9:47.5 – 10:37.9): 11. THE MESSAGE
import React from "react";
import { Floor, Gradient, Sunburst } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { ChapterTag, Draw, HandText, Sparkle, Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Everyman, Figure } from "../../ExtremeWealth/lib/Figure";
import { Globe, Tag } from "../../ExtremeWealth/lib/props";
import { MonsterShadow } from "../../ExtremeWealth/lib/props8";
import { FLOOR_Y, GOLD, RED, SceneProps, W, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../lib/camera";
import { STAGES, StageIcon } from "../lib/icons";
import { Envelope } from "../lib/props3";
import { Flower } from "../lib/props5";
import { Book, Void } from "../lib/props6";
import { Glow, GlowDoor, LightRealm, Soul, StarSky } from "../lib/spirit";

const HEART = "M 0 12 C -34 -10 -20 -36 0 -20 C 20 -36 34 -10 0 12 Z";
const FRIENDS = [
  { x: 360, shirt: "#ff8a3d", hair: "none" as const },
  { x: 620, shirt: "#9b59d0", hair: "long" as const },
  { x: 1300, shirt: "#2f9e44", hair: "short" as const },
  { x: 1560, shirt: "#ff6fa1", hair: "bun" as const },
];

// A — "The message they bring back is strikingly consistent. We are more than physical bodies. We are all interconnected.
// The purpose of life is to learn, to grow, and most importantly, to love one another."
export const A_Message: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const env = popAt(now, 588.2) * ramp(now, 590.6, 591.0, 1, 0);
  const more = ramp(now, 591.1, 591.7);
  const friends = ease(ramp(now, 592.9, 593.8));
  const threads = ramp(now, 593.3, 593.9);
  const love = ramp(now, 599.3, 599.9);
  return (
    <Stage>
      <LightRealm now={now} clouds={false} />
      <Floor color="#ffd9a8" />
      <Envelope id="p6a-env" x={W / 2} y={400} s={1.6 * env} />
      <Tag x={W / 2} y={640} text="STRIKINGLY CONSISTENT" size={56} color="#b8860b" scale={popAt(now, 589.3) * ramp(now, 590.6, 591.0, 1, 0)} rotate={-2} />
      {/* More than a body: a glowing soul outline around Everyman */}
      {more > 0 && <Soul id="p6a-soul" x={960} y={FLOOR_Y + 10} scale={2.0 * more} opacity={0.45 * more} expression="blissful" />}
      <Everyman x={960} y={FLOOR_Y} scale={1.6} expression={now > 599.3 ? "grin" : "happy"} opacity={ramp(now, 590.8, 591.2)} heart={love} leftArm={love > 0 ? 100 : 30} rightArm={love > 0 ? 100 : 30} />
      <Tag x={W / 2} y={130} text="MORE THAN A BODY" size={56} color="#1f63c6" scale={popAt(now, 591.4) * ramp(now, 592.7, 593.0, 1, 0)} rotate={-2} />
      {FRIENDS.map((f, i) => (
        <Figure
          key={f.x}
          x={f.x + (f.x < 960 ? -1100 : 1100) * (1 - friends)}
          y={FLOOR_Y}
          scale={1.4}
          shirt={f.shirt}
          hair={f.hair}
          hairColor="#3b2a20"
          facing={f.x < 960 ? 1 : -1}
          expression="happy"
          walkPhase={now > 592.9 && now < 593.8 ? now * 9 + i : undefined}
          heart={love}
          leftArm={love > 0 ? 90 : 30}
          rightArm={love > 0 ? 90 : 30}
        />
      ))}
      {threads > 0 &&
        [360, 620, 1300, 1560].map((x) => <path key={x} d={`M ${x} 700 Q ${(x + 960) / 2} ${560} 960 700`} stroke={GOLD} strokeWidth={7} opacity={threads} />)}
      <Tag x={W / 2} y={130} text="ALL INTERCONNECTED" size={56} color="#b8860b" scale={popAt(now, 593.0) * ramp(now, 594.4, 594.7, 1, 0)} rotate={2} />
      <Book x={560} y={260} s={0.9 * popAt(now, 595.3)} />
      <HandText x={560} y={370} text="learn" size={50} color="#7b4bd6" scale={popAt(now, 595.4)} />
      <Flower x={1360} y={420} s={0.9} grow={ramp(now, 596.1, 596.9)} />
      <HandText x={1360} y={460} text="grow" size={50} color="#2f9e44" scale={popAt(now, 596.3)} />
      <path d={HEART} transform={`translate(960 260) scale(${5 * popAt(now, 599.4)})`} fill={RED} strokeWidth={4} />
      <Title x={W / 2} y={110} text="LOVE ONE ANOTHER" size={90} color={RED} scale={popAt(now, 599.6, 10)} />
      <ChapterTag now={now} at={587.9} label="11. THE MESSAGE" color="#ff6fa1" hold={2.8} />
    </Stage>
  );
};

// B — "And maybe that's the shocking truth here. It's not just about a tunnel and a light. It's about what the experience
// does to a person. It can rewire their entire being, turning ultimate human fear into peace and purpose."
export const B_Truth: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const rewire = ramp(now, 608.0, 609.0);
  const fear = popAt(now, 609.0) * ramp(now, 609.6, 610.2, 1, 0);
  const peace = ramp(now, 609.7, 610.4);
  return (
    <Stage>
      <Gradient id="p6b-bg" top="#2b2f6e" bottom="#15173a" />
      {peace > 0 && (
        <g opacity={peace}>
          <Sunburst now={now} c1="#ffb86b" c2="#ffd27a" cy={420} speed={5} />
        </g>
      )}
      <Floor color={peace > 0.5 ? "#e08a4a" : "#23265a"} />
      <Title x={W / 2} y={140} text="THE REAL TRUTH" size={100} color={GOLD} scale={popAt(now, 601.8, 10) * ramp(now, 603.3, 603.6, 1, 0)} />
      <g opacity={ramp(now, 605.6, 605.9, 1, 0)}>
        <StageIcon stage="tunnel" x={640} y={360} s={1.3 * popAt(now, 604.3)} />
        <StageIcon stage="light" x={1280} y={360} s={1.3 * popAt(now, 604.9)} />
        <Tag x={W / 2} y={560} text="not just a tunnel & a light" size={52} color="#6a5a8a" scale={popAt(now, 604.0)} rotate={-2} />
      </g>
      <MonsterShadow x={1450} s={1.3 * fear} opacity={0.95} />
      <Everyman x={800} y={FLOOR_Y} scale={1.8} expression={peace > 0 ? "blissful" : now > 606 ? "shock" : "neutral"} opacity={ramp(now, 605.9, 606.3)} heart={peace} leftArm={peace > 0 ? 150 : 30} rightArm={peace > 0 ? 150 : 30} />
      <Brain x={1060} y={470} scale={0.55 * popAt(now, 606.4) * ramp(now, 609.7, 610.0, 1, 0)} mood={rewire > 0.5 ? "happy" : "neutral"} />
      {rewire > 0 &&
        rewire < 1 &&
        [0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M ${960 + i * 50} 330 Q ${980 + i * 40} ${230 + Math.sin(now * 12 + i) * 30} ${1020 + i * 30} 270`} stroke={["#6fd3ff", GOLD, RED, "#51cf66", "#c9b3ff"][i]} strokeWidth={8} />
        ))}
      <Tag x={1060} y={160} text="REWIRED" size={56} color="#1f63c6" scale={popAt(now, 608.3) * ramp(now, 609.6, 609.9, 1, 0)} rotate={-3} />
      <Tag x={1450} y={300} text="FEAR" size={60} color={RED} scale={fear} rotate={3} />
      <Tag x={1350} y={260} text="PEACE" size={60} color="#2f9e44" scale={popAt(now, 609.8)} rotate={-3} />
      <Tag x={1350} y={380} text="PURPOSE" size={60} color="#1f63c6" scale={popAt(now, 610.3)} rotate={3} />
    </Stage>
  );
};

// C — "It suggests death isn't a void to be terrified of, but a doorway to a state so loving that those who glimpsed it
// spend the rest of their lives trying to bring a small piece of that heaven back down to earth."
export const C_Doorway: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const door = ease(ramp(now, 614.4, 615.2));
  const carry = ease(ramp(now, 618.9, 621.2));
  const share = ramp(now, 621.0, 621.6);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [611.0, 1, 960, 540],
          [618.6, 1, 960, 540],
          [619.6, 1, 960, 540],
        ]}
      >
        <StarSky now={now} id="p6c-sky" top="#141a46" bottom="#3b2a70" />
        <Floor color="#231c52" />
        <g opacity={1 - door}>
          <Void x={1200} y={FLOOR_Y - 20} s={popAt(now, 612.4)} now={now} />
        </g>
        {door > 0 && (
          <g opacity={door * ramp(now, 618.6, 619.0, 1, 0.35)}>
            <GlowDoor id="p6c-door" x={1200} y={FLOOR_Y} s={1.3} open={door} />
          </g>
        )}
        {now > 615.7 && now < 618.8 &&
          [0, 1, 2, 3].map((i) => {
            const k = (((now - 615.7) * 0.7 + i / 4) % 1 + 1) % 1;
            return <path key={i} d={HEART} transform={`translate(${1200 + Math.sin(i * 2) * 120} ${700 - k * 360}) scale(${1.8 * Math.sin(k * Math.PI)})`} fill={RED} strokeWidth={3} />;
          })}
        {/* Carrying a piece of heaven down to earth */}
        <Globe x={1500} y={880} scale={0.7 * popAt(now, 619.0)} now={now} id="p6c-globe" />
        <Everyman
          x={700 + 560 * carry}
          y={FLOOR_Y - 60 * Math.sin(carry * Math.PI)}
          scale={1.7}
          expression={now < 614.4 ? "worried" : "happy"}
          walkPhase={now > 618.9 && now < 621.2 ? now * 9 : undefined}
          leftArm={now > 617 ? 160 : 30}
          rightArm={now > 617 ? 160 : 30}
        />
        {now > 617 && (
          <g transform={`translate(${700 + 560 * carry} ${FLOOR_Y - 600 - 60 * Math.sin(carry * Math.PI)})`}>
            <Glow id="p6c-piece" x={0} y={0} r={160 + 100 * share} color="#fff1a8" />
            <path d="M 0 -50 L 14 -16 L 50 -16 L 22 6 L 32 42 L 0 20 L -32 42 L -22 6 L -50 -16 L -14 -16 Z" fill={GOLD} strokeWidth={5} />
          </g>
        )}
        {share > 0 && [0, 1, 2, 3, 4].map((i) => <Sparkle key={i} x={1320 + i * 80} y={620 + (i % 2) * 60} size={24 * share} now={now} phase={i} color={GOLD} />)}
      </Shot>
      <Tag x={1200} y={200} text="NOT A VOID" size={56} color="#6a5a8a" scale={popAt(now, 612.6) * ramp(now, 614.2, 614.5, 1, 0)} rotate={-3} />
      <Tag x={1200} y={200} text="A DOORWAY" size={56} color="#b8860b" scale={popAt(now, 614.7) * ramp(now, 618.4, 618.7, 1, 0)} rotate={3} />
      <Tag x={W / 2} y={120} text="a piece of heaven, back to earth" size={52} color="#b8860b" scale={popAt(now, 620.9)} rotate={-2} />
    </Stage>
  );
};

// D — "The journey takes them to the very edge of what we know. They return with a common pattern that suggests not
// annihilation, but continuation. From calm observation of the out of body state to loving embrace of the light, it is a
// powerful look at the threshold of death."
export const D_Recap: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const roadmap = ramp(now, 625.2, 625.6) * ramp(now, 633.9, 634.4, 1, 0.3);
  const endOut = ramp(now, 629.6, 629.9, 1, 0);
  return (
    <Stage>
      <Gradient id="p6d-bg" top="#3a2f7a" bottom="#1d1646" />
      <Floor color="#231c52" />
      <Title x={W / 2} y={170} text="THE EDGE OF WHAT WE KNOW" size={80} color={WHITE} scale={popAt(now, 622.5, 10) * ramp(now, 625.0, 625.3, 1, 0)} />
      <Soul id="p6d-soul" x={960} y={700} scale={1.1} opacity={ramp(now, 622.3, 622.8) * ramp(now, 625.0, 625.3, 1, 0)} expression="neutral" />
      {/* The common pattern */}
      {STAGES.map((st, i) => {
        const x = 330 + i * 252;
        const lit = (i === 0 && now > 630.2) || (i === 2 && now > 632.8);
        return (
          <g key={st.key} opacity={roadmap}>
            {lit && <Glow id={`p6d-l${i}`} x={x} y={420} r={170} color="#fff1a8" />}
            <StageIcon stage={st.key} x={x} y={420} s={(lit ? 1.15 : 0.85) * popAt(now, 625.4 + i * 0.2)} />
            <HandText x={x} y={560} text={st.label.replace(" ", "\n")} size={38} color={WHITE} scale={popAt(now, 625.5 + i * 0.2)} />
          </g>
        );
      })}
      <g opacity={endOut}>
        <HandText x={W / 2} y={800} text="THE END" size={110} color="#c9c1e6" scale={popAt(now, 627.3)} />
        <Draw d="M 700 790 L 1220 810" progress={ramp(now, 627.6, 627.9)} stroke={RED} strokeWidth={14} />
        <Title x={W / 2} y={940} text="TO BE CONTINUED..." size={80} color={GOLD} scale={popAt(now, 628.6, 10)} />
      </g>
      <Tag x={330} y={250} text="calm observation" size={46} color="#6fd3ff" scale={popAt(now, 630.3)} rotate={-3} />
      <Tag x={834} y={250} text="loving embrace" size={46} color={GOLD} scale={popAt(now, 632.9)} rotate={3} />
      {now > 634.0 && (
        <g opacity={ramp(now, 634.0, 634.5)}>
          <GlowDoor id="p6d-door" x={W / 2} y={FLOOR_Y} s={0.8} open={ramp(now, 634.2, 636.8)} />
        </g>
      )}
      <Tag x={W / 2} y={1010} text="THE THRESHOLD OF DEATH" size={48} color="#b8860b" scale={popAt(now, 636.9)} rotate={-2} />
    </Stage>
  );
};
