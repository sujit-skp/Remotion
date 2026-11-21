import React from "react";
import { interpolateColors, useCurrentFrame, useVideoConfig } from "remotion";
import { Bubble, Cloud, Draw, Ground, HandText, Scene } from "./Doodle";
import { StickFigure } from "./StickFigure";
import {
  BLUE,
  GOLD,
  GREEN,
  GREY,
  INK,
  PURPLE,
  RED,
  SceneProps,
  pop,
  ramp,
} from "./theme";

// 1. "When was the last time someone told you no?"
export const SceneQuestion: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dots = [0, 1, 2].map((i) => pop(frame, fps, 22 + i * 6));

  return (
    <Scene
      duration={duration}
    >
      <Ground progress={ramp(frame, 0, 20)} />
      <StickFigure
        x={820}
        y={800}
        scale={1.3 * pop(frame, fps, 0)}
        shirt={BLUE}
        hat="cap"
        hatColor={BLUE}
        rightArm={158 + Math.sin(frame * 0.5) * 6}
        leftArm={25}
      />
      <HandText x={690} y={360} text="?" size={90} rotate={-15} scale={pop(frame, fps, 30)} />
      <circle cx={935} cy={400} r={10 * dots[0]} fill="#fff" />
      <circle cx={985} cy={345} r={15 * dots[1]} fill="#fff" />
      <circle cx={1045} cy={285} r={20 * dots[2]} fill="#fff" />
      <Cloud x={1290} y={220} scale={pop(frame, fps, 42)} />
      <HandText
        x={1290}
        y={225}
        text="NO"
        size={150}
        color={RED}
        rotate={-6}
        scale={pop(frame, fps, 55, 8)}
      />
    </Scene>
  );
};

// 2. "Not a polite no — a real one."
export const ScenePoliteVsReal: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = frame < 80 ? 0 : 2.4 - 1.4 * pop(frame, fps, 80, 14);
  const shake = Math.sin(frame * 3) * ramp(frame, 80, 95, 10, 0);

  return (
    <Scene duration={duration}>
      <g transform={`translate(${frame >= 80 ? shake : 0} 0)`}>
        <Ground />
        {/* Polite no */}
        <HandText x={480} y={120} text="polite no" size={56} color={GREY} scale={pop(frame, fps, 0)} />
        <StickFigure x={480} y={800} scale={1.1 * pop(frame, fps, 0)} shirt={GREEN} hat="cap" hatColor={GREEN} expression="happy" />
        <Bubble
          x={480}
          y={300}
          w={440}
          h={170}
          tx={500}
          ty={440}
          text={"Hmm... maybe\nnext time? :)"}
          scale={pop(frame, fps, 12)}
        />
        <Draw d="M 250 230 L 710 370" progress={ramp(frame, 55, 66)} stroke={RED} strokeWidth={12} />
        <Draw d="M 250 370 L 710 230" progress={ramp(frame, 64, 75)} stroke={RED} strokeWidth={12} />

        {/* Real no */}
        <HandText x={1400} y={120} text="real no" size={56} color={RED} scale={pop(frame, fps, 60)} />
        <StickFigure
          x={1400}
          y={800}
          scale={1.25 * pop(frame, fps, 60)}
          shirt={RED}
          hat="cap"
          hatColor={RED}
          facing={-1}
          expression="angry"
          crossedArms
        />
        <Bubble x={1400} y={290} w={300} h={180} tx={1380} ty={420} text="NO." size={120} color={RED} scale={slam} />
      </g>
    </Scene>
  );
};

// 3. "A line you couldn't cross,"
export const SceneLine: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const stopped = frame >= 55;
  const x = stopped
    ? 1010 - ramp(frame, 55, 62, 0, 40) + ramp(frame, 62, 75, 0, 10)
    : ramp(frame, 0, 55, 150, 1010);

  return (
    <Scene duration={duration}>
      <Ground />
      <Draw d="M 1150 250 L 1150 822" progress={ramp(frame, 0, 20)} stroke={RED} strokeWidth={14} />
      <g transform={`translate(1150 190) scale(${pop(frame, fps, 15)})`}>
        <rect x={-140} y={-50} width={280} height={100} rx={10} fill="#fff" />
        <HandText x={0} y={4} text="THE LINE" size={60} color={RED} />
      </g>
      <StickFigure
        x={x}
        y={800}
        scale={1.2}
        shirt={PURPLE}
        hat="cap"
        hatColor={PURPLE}
        walkPhase={stopped ? undefined : frame * 0.45}
        expression={stopped ? "shock" : "happy"}
        leftArm={stopped ? 140 : 30}
        rightArm={stopped ? 140 : 30}
      />
      <HandText x={1060} y={360} text="BONK!" size={72} color={RED} rotate={12} scale={pop(frame, fps, 56, 8)} />
    </Scene>
  );
};

// 4. "a door that stayed shut,"
export const SceneDoor: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const knocking = frame >= 30 && frame < 82;
  const rightArm = frame < 82 ? 95 + (knocking ? Math.sin((frame - 30) * 0.9) * 18 : 0) : 25;
  const doorFill = ramp(frame, 15, 25);

  return (
    <Scene duration={duration}>
      <Ground />
      <rect x={1030} y={360} width={260} height={462} fill="#c98a4b" stroke="none" opacity={doorFill} />
      <g opacity={doorFill}>
        <rect x={1065} y={400} width={190} height={170} rx={6} />
        <rect x={1065} y={610} width={190} height={170} rx={6} />
        <circle cx={1262} cy={600} r={12} fill={INK} />
      </g>
      <Draw d="M 1030 822 L 1030 360 L 1290 360 L 1290 822" progress={ramp(frame, 0, 20)} strokeWidth={7} />

      {/* Swinging CLOSED sign */}
      <g
        transform={`rotate(${Math.sin(frame * 0.15) * 4} 1160 390) translate(1160 390) scale(${pop(
          frame,
          fps,
          22,
        )}) translate(-1160 -390)`}
      >
        <path d="M 1110 425 L 1160 390 L 1210 425" strokeWidth={4} />
        <rect x={1080} y={425} width={160} height={70} rx={8} fill="#fff" />
        <HandText x={1160} y={462} text="CLOSED" size={46} color={RED} />
      </g>

      <StickFigure
        x={840}
        y={800}
        scale={1.2}
        shirt={GREEN}
        hat="cap"
        hatColor={GREEN}
        rightArm={rightArm}
        expression={frame < 85 ? "neutral" : "sad"}
      />
      <HandText x={900} y={330} text="KNOCK" size={56} rotate={-10} scale={pop(frame, fps, 34)} />
      <HandText x={950} y={255} text="KNOCK" size={56} rotate={8} scale={pop(frame, fps, 52)} />
      <HandText x={1160} y={300} text="...nothing." size={54} color={GREY} scale={pop(frame, fps, 88)} />
    </Scene>
  );
};

// 5. "a person who genuinely did not care who you were."
export const SceneBouncer: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shocked = frame >= 105;

  return (
    <Scene
      duration={duration}
    >
      <Ground />
      <g transform={`translate(1250 200) scale(${pop(frame, fps, 0)})`}>
        <rect x={-120} y={-50} width={240} height={100} rx={10} fill={INK} />
        <HandText x={0} y={4} text="VIP" size={80} color={GOLD} />
      </g>
      <path d="M 1000 822 L 1000 650" strokeWidth={10} />
      <circle cx={1000} cy={640} r={14} fill={GOLD} />
      <path d="M 1000 655 Q 1070 710 1140 660" stroke={RED} strokeWidth={10} />

      <StickFigure x={1260} y={800} scale={1.55} shirt={INK} shades crossedArms facing={-1} />
      <StickFigure
        x={640}
        y={800}
        scale={1.15}
        shirt={RED}
        hat="cap"
        hatColor={RED}
        expression={shocked ? "shock" : "smug"}
        leftArm={shocked ? 150 : 30}
        rightArm={shocked ? 150 : 45}
      />
      <Bubble x={560} y={320} w={420} h={170} tx={620} ty={430} text={"Do you know\nwho I am?"} scale={pop(frame, fps, 12)} />
      <Bubble x={1500} y={270} w={240} h={120} tx={1345} ty={390} text="Nope." size={64} scale={pop(frame, fps, 72)} />
      {/* Sweat drop */}
      <path
        d="M 725 440 Q 745 470 735 485 Q 720 495 713 480 Q 710 465 725 440 Z"
        fill="#8fd3ff"
        strokeWidth={4}
        opacity={ramp(frame, 108, 114)}
      />
    </Scene>
  );
};

// 6. "Think about how that felt. The flash of frustration."
const VEIN = [
  "M -30 -10 Q -10 -10 -10 -30",
  "M 10 -30 Q 10 -10 30 -10",
  "M 30 10 Q 10 10 10 30",
  "M -10 30 Q -10 10 -30 10",
];

export const SceneFrustration: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const shake = Math.sin(frame * 2.2) * ramp(frame, 40, 80, 0, 7);
  const face = interpolateColors(frame, [15, 90], ["#ffffff", "#ff8a7a"]);
  const steamOn = ramp(frame, 45, 55);

  return (
    <Scene
      duration={duration}
    >
      <Ground />
      {steamOn > 0 &&
        [-1, 1].flatMap((side) =>
          [0, 1, 2].map((k) => {
            const t = (((frame - 45 + k * 10) % 30) + 30) % 30 / 30;
            return (
              <circle
                key={`${side}-${k}`}
                cx={960 + side * (85 + t * 45)}
                cy={380 - t * 110}
                r={14 + t * 20}
                fill="#e6e6e6"
                strokeWidth={4}
                opacity={(1 - t) * steamOn}
              />
            );
          }),
        )}
      <StickFigure
        x={960 + shake}
        y={820}
        scale={1.55}
        face={face}
        shirt={BLUE}
        expression={frame < 20 ? "neutral" : "angry"}
        leftArm={15}
        rightArm={15}
      />
      <g transform={`translate(1110 460) scale(${1.4 * pop(frame, fps, 50, 8)})`} stroke={RED} strokeWidth={6}>
        {VEIN.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <Draw
        d="M 860 210 L 900 150 L 930 215 L 970 140 L 1000 210 L 1040 150 L 1065 205"
        progress={ramp(frame, 70, 95)}
        stroke={RED}
        strokeWidth={7}
      />
      <HandText x={700} y={250} text="GRRR!" size={84} color={RED} rotate={-12} scale={pop(frame, fps, 60, 8)} />
    </Scene>
  );
};
