// PART 6, sequences E–H (10:37.9 – 11:32.9): what science can't yet explain, comfort & challenge, the finale, the ask
import React from "react";
import { Floor, Gradient, Sunburst, Suburb } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Bubble, HandText, Sparkle, Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Everyman, Figure, Scientist } from "../../ExtremeWealth/lib/Figure";
import { Microscope, Tag } from "../../ExtremeWealth/lib/props";
import { Gates } from "../../ExtremeWealth/lib/props4";
import { PuzzlePiece } from "../../ExtremeWealth/lib/props7";
import { LikeButton, PictureFrame, SubscribeButton } from "../../ExtremeWealth/lib/props8";
import { FLOOR_Y, GOLD, RED, SceneProps, W, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { ease } from "../lib/camera";
import { TennisShoe } from "../lib/props";
import { HeartChest, Mountain } from "../lib/props6";
import { Glow, GlowDoor, LightRealm, StarSky } from "../lib/spirit";

const HEART = "M 0 12 C -34 -10 -20 -36 0 -20 C 20 -36 34 -10 0 12 Z";

// E — "While science continues to explore the biology of a brain in crisis, it has yet to fully explain the verifiable
// and life altering nature of these events. The compelling reports and profound transformation suggest we deal with a
// phenomenon that touches the very essence of consciousness."
export const E_Science: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const essence = ramp(now, 649.8, 650.8);
  return (
    <Stage>
      <Gradient id="p6e-bg" top="#dfe8ff" bottom="#b9c9f0" />
      {essence > 0 && (
        <g opacity={essence}>
          <StarSky now={now} id="p6e-sky" top="#141a46" bottom="#3b2a70" />
        </g>
      )}
      <Floor color={essence > 0.5 ? "#231c52" : "#8e9ab8"} />
      <g opacity={1 - essence}>
        <Scientist x={320} y={FLOOR_Y} scale={1.7} expression={now > 642.3 ? "worried" : "happy"} rightArm={now < 641.5 ? 100 : 40} />
        <Microscope x={620} scale={1.3 * popAt(now, 638.4)} />
        <Brain x={880} y={FLOOR_Y - 20} scale={0.9 * popAt(now, 640.6)} mood="worried" />
        <Tag x={620} y={320} text="a brain in crisis" size={48} color="#1f63c6" scale={popAt(now, 640.8)} rotate={-3} />
        {/* A puzzle with a missing piece */}
        <g opacity={popAt(now, 642.2)}>
          <PuzzlePiece x={1300} y={400} s={0.9} color="#6fd3ff" />
          <PuzzlePiece x={1480} y={400} s={0.9} color={GOLD} />
          <PuzzlePiece x={1300} y={580} s={0.9} color="#ff8fb1" />
          <rect x={1400} y={500} width={170} height={170} rx={10} fill="none" stroke={RED} strokeWidth={6} strokeDasharray="14 12" />
          <Title x={1485} y={585} text="?" size={110} color={RED} />
        </g>
        <Tag x={1400} y={200} text="yet to fully explain" size={50} color={RED} scale={popAt(now, 642.4)} rotate={3} />
        <TennisShoe x={1250} y={880} s={0.7 * popAt(now, 643.4)} />
        <HandText x={1250} y={940} text="verifiable" size={42} color="#1f63c6" scale={popAt(now, 643.5)} />
        <path d={HEART} transform={`translate(1600 820) scale(${2.4 * popAt(now, 645.1)})`} fill={RED} strokeWidth={4} />
        <HandText x={1600} y={940} text="life-altering" size={42} color={RED} scale={popAt(now, 645.2)} />
      </g>
      {/* The essence of consciousness */}
      {essence > 0 && (
        <g opacity={essence}>
          <Glow id="p6e-core" x={960} y={480} r={420 + Math.sin(now * 2) * 30} color="#c9b3ff" />
          <Glow id="p6e-core2" x={960} y={480} r={180} color="#ffffff" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <Sparkle key={i} x={960 + Math.cos(i * 0.8 + now) * 300} y={480 + Math.sin(i * 0.8 + now) * 200} size={24} now={now} phase={i} color={GOLD} />
          ))}
          <Title x={W / 2} y={850} text="CONSCIOUSNESS" size={110} color={WHITE} scale={popAt(now, 650.5, 10)} />
        </g>
      )}
      <Tag x={W / 2} y={120} text="compelling reports & transformations" size={50} color="#7b4bd6" scale={popAt(now, 646.6) * ramp(now, 649.6, 649.9, 1, 0)} rotate={-2} />
    </Stage>
  );
};

// F — "The stories offer profound comfort and powerful challenge. Comfort that death may not be the terrifying end we
// imagine. Challenge to live now in accordance with that wisdom: to act with love, to practice compassion, and to
// understand that connections are the most valuable things we will ever have."
export const F_Comfort: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const act = now > 660.8;
  const helpUp = now > 661.9;
  const chest = ramp(now, 664.8, 665.4);
  return (
    <Stage>
      <Suburb now={now} />
      {!act && (
        <>
          <Glow id="p6f-comfort" x={520} y={560} r={360 * ramp(now, 652.9, 653.5)} color="#ffd6e6" opacity={0.9} />
          <GlowDoor id="p6f-door" x={520} y={FLOOR_Y} s={0.8 * popAt(now, 655.2)} open={0.9} />
          <Tag x={520} y={200} text="COMFORT" size={60} color="#ff6fa1" scale={popAt(now, 653.0)} rotate={-3} />
          <Tag x={520} y={320} text="not a terrifying end" size={44} color="#b0413e" scale={popAt(now, 656.6)} rotate={2} />
          <Mountain x={1420} y={FLOOR_Y} s={1.1 * popAt(now, 653.6)} />
          <Tag x={1420} y={200} text="CHALLENGE" size={60} color="#1f63c6" scale={popAt(now, 653.8)} rotate={3} />
          <Tag x={1420} y={320} text="live now" size={48} color="#2f9e44" scale={popAt(now, 658.8)} rotate={-2} />
        </>
      )}
      <Everyman x={act ? 700 : 960} y={FLOOR_Y} scale={1.7} expression="happy" heart={act ? 1 : ramp(now, 653.0, 653.5)} rightArm={helpUp && now < 664.6 ? 70 : act ? 30 : 110} leftArm={now > 664.8 ? 140 : 30} />
      {act && (
        <>
          <Figure x={1200} y={FLOOR_Y} scale={1.6} shirt="#9b59d0" hair="long" hairColor="#3b2a20" facing={-1} sitting={!helpUp} expression={helpUp ? "grin" : "sad"} leftArm={helpUp && now < 664.6 ? 70 : 30} heart={helpUp ? 1 : 0} />
          <Tag x={700} y={240} text="act with love" size={52} color={RED} scale={popAt(now, 661.1)} rotate={-3} />
          <Tag x={1200} y={240} text="practice compassion" size={52} color="#2f9e44" scale={popAt(now, 661.9)} rotate={3} />
          <HeartChest x={1600} y={FLOOR_Y - 90} s={1.1 * popAt(now, 664.2)} open={chest} />
          <Tag x={1600} y={560} text="CONNECTIONS" size={52} color="#b8860b" scale={popAt(now, 664.3)} rotate={-2} />
          <Tag x={1600} y={660} text="most valuable" size={44} color="#8a5a3c" scale={popAt(now, 665.2)} rotate={2} />
        </>
      )}
    </Stage>
  );
};

// G — "Whether you see these accounts as glimpse of an afterlife or as the brain's final, beautiful masterpiece, their
// message remains the same. Live fully. Love deeply. And don't be afraid."
export const G_Finale: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const final = ramp(now, 674.1, 674.6);
  return (
    <Stage>
      <Gradient id="p6g-bg" top="#fff3c4" bottom="#ffd9b8" />
      {final > 0 && (
        <g opacity={final}>
          <Sunburst now={now} c1="#ffb86b" c2="#ffd27a" cy={540} speed={5} />
        </g>
      )}
      <g opacity={1 - final}>
        <g opacity={popAt(now, 667.6)}>
          <LightRealm now={now} />
        </g>
        <rect x={960} y={-80} width={1040} height={1240} fill="#2b2f6e" stroke="none" opacity={ramp(now, 669.9, 670.4)} />
        <Gates x={480} y={820} s={1.1 * popAt(now, 668.6)} />
        <Tag x={480} y={200} text="a glimpse of an afterlife?" size={50} color="#b8860b" scale={popAt(now, 670.1)} rotate={-3} />
        <Brain x={1440} y={FLOOR_Y} scale={1.2 * popAt(now, 670.8)} mood="happy" leftArm={130} />
        <PictureFrame x={1440} y={330} s={0.8 * popAt(now, 671.3)}>
          <rect x={-190} y={-140} width={380} height={280} fill="#ffe9b8" stroke="none" />
          <circle cx={-60} cy={-20} r={60} fill={GOLD} strokeWidth={5} />
          <path d="M -190 90 Q -40 20 60 70 T 190 50 L 190 140 L -190 140 Z" fill="#7cc36a" strokeWidth={5} />
        </PictureFrame>
        <Tag x={1440} y={110} text="the brain's final masterpiece?" size={46} color="#c9b3ff" scale={popAt(now, 671.5)} rotate={3} />
        <Tag x={W / 2} y={980} text="the message remains the same" size={52} color={RED} scale={popAt(now, 672.8)} rotate={-2} />
      </g>
      {final > 0 && (
        <g>
          <Title x={W / 2} y={260} text="LIVE FULLY." size={130} color={WHITE} scale={popAt(now, 674.4, 10)} rotate={-3} />
          <Title x={W / 2} y={470} text="LOVE DEEPLY." size={130} color={RED} scale={popAt(now, 675.3, 10)} rotate={2} />
          <Title x={W / 2} y={680} text="AND DON'T BE AFRAID." size={110} color={GOLD} scale={popAt(now, 676.3, 10)} rotate={-2} />
          <Everyman x={260} y={FLOOR_Y} scale={1.5} expression="grin" leftArm={160} rightArm={160} heart={1} />
          <Figure x={1680} y={FLOOR_Y} scale={1.5} shirt="#ff6fa1" hair="long" hairColor="#3b2a20" facing={-1} expression="grin" leftArm={160} rightArm={160} heart={1} />
        </g>
      )}
    </Stage>
  );
};

// H — "Have you or someone you know had an experience like this? What do you believe these accounts tell us about life
// and death? Share your perspective below. And if this exploration resonated with you, please subscribe for more deep
// dives into life's biggest questions. Thanks for watching."
export const H_Outro: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const wave = now > 691.5 ? Math.sin(now * 10) * 25 : 0;
  return (
    <Stage>
      <Gradient id="p6h-bg" top="#7cc8ff" bottom="#dff3ff" />
      <Floor color="#7cc36a" stripe="#6bb35a" />
      <Everyman x={560} y={FLOOR_Y} scale={1.8} expression={now > 691.5 ? "grin" : "happy"} talking={now > 677.8 && now < 690.9} rightArm={now > 691.5 ? 150 + wave : now > 684 && now < 685.2 ? 60 : 110} leftArm={30} />
      <Bubble x={1150} y={220} w={520} h={170} tx={720} ty={330} text={"Has this\nhappened to you?"} size={54} scale={popAt(now, 678.0) * ramp(now, 680.6, 680.9, 1, 0)} />
      <Bubble x={1150} y={220} w={560} h={170} tx={720} ty={330} text={"What do YOU\nbelieve?"} size={58} scale={popAt(now, 681.0) * ramp(now, 683.5, 683.8, 1, 0)} />
      {/* Comments below */}
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${1060 + i * 260} ${820 - i * 30}) scale(${popAt(now, 684.0 + i * 0.25) * ramp(now, 685.6, 685.9, 1, 0)})`}>
          <rect x={-110} y={-60} width={220} height={120} rx={20} fill={WHITE} strokeWidth={6} />
          <path d="M -40 60 L -60 100 L 0 60" fill={WHITE} strokeWidth={6} />
          <HandText x={0} y={4} text={["...", "me too!", "?"][i]} size={46} />
        </g>
      ))}
      <Tag x={1300} y={640} text="share below" size={52} color="#1f63c6" scale={popAt(now, 684.3) * ramp(now, 685.6, 685.9, 1, 0)} rotate={-3} />
      <SubscribeButton x={1300} y={520} s={1.5 * popAt(now, 687.9) * ramp(now, 691.3, 691.6, 1, 0)} pressed={ramp(now, 688.4, 688.6)} />
      <LikeButton x={1300} y={760} s={1.2 * popAt(now, 689.0) * ramp(now, 691.3, 691.6, 1, 0)} pressed={ramp(now, 689.3, 689.5)} />
      <Title x={1300} y={420} text="THANKS FOR WATCHING!" size={90} color={GOLD} scale={popAt(now, 691.7, 10)} />
      {now > 691.7 && [0, 1, 2, 3, 4].map((i) => <Sparkle key={i} x={900 + i * 200} y={560 + (i % 2) * 80} size={26} now={now} phase={i} color={WHITE} />)}
      <path d={HEART} transform={`translate(1300 650) scale(${3 * popAt(now, 692.0)})`} fill={RED} strokeWidth={4} opacity={ease(ramp(now, 692.0, 692.3))} />
    </Stage>
  );
};
