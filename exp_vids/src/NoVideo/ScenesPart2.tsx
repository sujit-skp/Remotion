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

// 7. "The tiny reminder that the world does not revolve around you."
const CONTINENTS = [
  "M 760 380 Q 820 300 910 340 Q 960 420 900 500 Q 820 540 780 470 Z",
  "M 1030 290 Q 1120 260 1170 330 Q 1150 400 1080 390 Q 1020 360 1030 290 Z",
  "M 1120 520 Q 1220 480 1280 560 Q 1260 660 1170 650 Q 1100 600 1120 520 Z",
  "M 1320 320 Q 1420 290 1460 380 Q 1430 460 1350 440 Q 1300 390 1320 320 Z",
  "M 880 600 Q 950 580 990 640 Q 970 710 910 700 Q 860 660 880 600 Z",
];

export const SceneWorld: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const globe = pop(frame, fps, 0);
  const spin = (frame * 3) % 800;

  return (
    <Scene
      duration={duration}
    >
      <defs>
        <clipPath id="globe-clip">
          <circle cx={960} cy={520} r={250} />
        </clipPath>
      </defs>
      <g transform={`translate(960 520) scale(${globe}) translate(-960 -520)`}>
        <circle cx={960} cy={520} r={250} fill="#bfe0ff" stroke="none" />
        <g clipPath="url(#globe-clip)">
          {[-800, 0].map((offset) => (
            <g key={offset} transform={`translate(${spin + offset} 0)`}>
              {CONTINENTS.map((d) => (
                <path key={d} d={d} fill={GREEN} strokeWidth={5} />
              ))}
            </g>
          ))}
        </g>
        <circle cx={960} cy={520} r={250} />
      </g>
      <ellipse
        cx={960}
        cy={520}
        rx={390}
        ry={110}
        stroke={GREY}
        strokeWidth={4}
        strokeDasharray="18 18"
        strokeDashoffset={-frame * 2}
        opacity={ramp(frame, 15, 25)}
      />
      <StickFigure x={960} y={272} scale={0.33 * pop(frame, fps, 30)} shirt={RED} expression="happy" />

      <HandText x={1340} y={150} text="you" size={72} color={RED} scale={pop(frame, fps, 50)} />
      <Draw d="M 1290 170 Q 1130 140 1010 195" progress={ramp(frame, 55, 72)} stroke={RED} />
      <path d="M 1035 172 L 1010 195 L 1042 205" stroke={RED} opacity={ramp(frame, 70, 74)} />

      <HandText x={470} y={330} text="the world" size={60} scale={pop(frame, fps, 20)} />
      <Draw d="M 540 365 Q 630 420 705 430" progress={ramp(frame, 25, 40)} />
    </Scene>
  );
};

// 8. "Now here's the thing nobody tells you about being rich:"
const MoneyBag: React.FC<{ readonly x: number; readonly y: number; readonly scale: number }> = ({
  x,
  y,
  scale,
}) =>
  scale < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M -60 0 Q -85 -90 -25 -112 L -38 -142 L 38 -142 L 25 -112 Q 85 -90 60 0 Z"
        fill="#d9b27a"
      />
      <path d="M -30 -114 L 30 -114" />
      <HandText x={0} y={-50} text="$" size={72} color={INK} />
    </g>
  );

export const SceneRich: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dollarsOn = ramp(frame, 40, 50);

  return (
    <Scene
      duration={duration}
    >
      <Ground />
      <HandText x={960} y={140} text="BEING RICH" size={120} color={GOLD} outline scale={pop(frame, fps, 0)} />
      <Draw d="M 700 215 Q 960 200 1220 220" progress={ramp(frame, 15, 35)} stroke={RED} strokeWidth={8} />

      {[260, 400, 540, 1380, 1520, 1660].map((x, i) => {
        const travel = (frame * 3 + i * 97) % 560;
        return (
          <HandText
            key={x}
            x={x}
            y={800 - travel}
            text="$"
            size={60}
            color={GREEN}
            opacity={dollarsOn * ramp(travel, 380, 560, 1, 0)}
          />
        );
      })}

      <MoneyBag x={620} y={822} scale={1.1 * pop(frame, fps, 30)} />
      <MoneyBag x={1300} y={822} scale={1.1 * pop(frame, fps, 40)} />
      <StickFigure
        x={960}
        y={800}
        scale={1.35 * pop(frame, fps, 10)}
        shirt={GOLD}
        hat="tophat"
        monocle
        expression="smug"
        leftArm={35}
        rightArm={35}
      />
    </Scene>
  );
};

// 9. "the wealthiest people on the planet almost never feel that anymore."
const YES_MEN = [
  { x: 300, shirt: BLUE, text: "YES!" },
  { x: 580, shirt: GREEN, text: "Of course!" },
  { x: 1340, shirt: PURPLE, text: "Absolutely!" },
  { x: 1620, shirt: RED, text: "Great idea,\nboss!" },
];

export const SceneAlwaysYes: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const noBubble = pop(frame, fps, 100) * (1 - ramp(frame, 118, 128));

  return (
    <Scene
      duration={duration}
    >
      <Ground />
      <StickFigure x={960} y={800} scale={1.15} shirt={GOLD} hat="tophat" monocle expression="smug" />

      {YES_MEN.map((man, i) => {
        const facing = man.x < 960 ? 1 : -1;
        const hop = -Math.abs(Math.sin(frame * 0.2 + i)) * 15;
        const twoLines = man.text.includes("\n");
        return (
          <React.Fragment key={man.x}>
            <StickFigure
              x={man.x}
              y={800 + hop}
              scale={0.95 * pop(frame, fps, i * 6)}
              shirt={man.shirt}
              hat="cap"
              hatColor={man.shirt}
              facing={facing}
              expression="happy"
              blinkOffset={i * 23}
              leftArm={140 + Math.sin(frame * 0.3 + i) * 12}
              rightArm={140 - Math.sin(frame * 0.3 + i) * 12}
            />
            <Bubble
              x={man.x}
              y={330}
              w={260}
              h={twoLines ? 150 : 110}
              tx={man.x + facing * 20}
              ty={440}
              text={man.text}
              size={48}
              scale={pop(frame, fps, 15 + i * 14)}
            />
          </React.Fragment>
        );
      })}

      <Bubble x={960} y={250} w={170} h={100} tx={1000} ty={325} text="no?" size={50} color={RED} scale={noBubble} />
      <HandText x={960} y={250} text="*poof*" size={48} color={GREY} opacity={ramp(frame, 124, 128) * ramp(frame, 140, 150, 1, 0)} />
      <HandText x={960} y={100} text={'times heard "NO" this year: 0'} size={56} scale={pop(frame, fps, 135)} />
    </Scene>
  );
};

// 10. "And that's not the perk you think it is."
export const ScenePerk: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lid = ramp(frame, 80, 92);
  const opened = frame >= 85;

  return (
    <Scene duration={duration}>
      <Ground />
      <StickFigure
        x={520}
        y={800}
        scale={1.15}
        shirt={GOLD}
        hat="tophat"
        monocle
        expression={opened ? "shock" : "happy"}
        rightArm={opened ? 150 : 80}
        leftArm={opened ? 150 : 30}
      />

      <Cloud x={1150} y={460} scale={ramp(frame, 85, 110, 0, 1.1)} fill="#4a4a4a" />
      <HandText x={1150} y={470} text="uh oh" size={70} color="#ffffff" opacity={ramp(frame, 100, 108)} />

      <g transform={`translate(1150 822) scale(${pop(frame, fps, 0)}) translate(-1150 -822)`}>
        <rect x={1000} y={600} width={300} height={222} fill={RED} />
        <rect x={1135} y={600} width={30} height={222} fill={GOLD} />
        <g transform={`translate(${lid * 260} ${-lid * 300}) rotate(${lid * 35} 1150 580)`}>
          <rect x={980} y={550} width={340} height={60} fill={RED} />
          <rect x={1135} y={550} width={30} height={60} fill={GOLD} />
          <path d="M 1150 550 Q 1100 490 1080 540 Q 1110 560 1150 550 Z" fill={GOLD} />
          <path d="M 1150 550 Q 1200 490 1220 540 Q 1190 560 1150 550 Z" fill={GOLD} />
        </g>
      </g>

      <g opacity={1 - lid}>
        <g transform={`translate(1330 640) scale(${pop(frame, fps, 20)})`}>
          <path d="M -30 -40 L -60 -70" strokeWidth={4} />
          <rect x={-75} y={-35} width={150} height={70} rx={8} fill="#fff" />
          <HandText x={0} y={3} text="PERK" size={48} />
        </g>
        <HandText x={1420} y={530} text="?" size={110} color={RED} rotate={12} scale={pop(frame, fps, 50, 8)} />
      </g>
    </Scene>
  );
};

// 11. "It might be the exact thing that quietly destroys their brains."
const BRAIN_OUTLINE =
  "M -170 30 Q -200 -40 -140 -80 Q -130 -140 -60 -130 Q -20 -170 40 -140 Q 100 -165 140 -110 Q 200 -90 185 -20 Q 210 40 160 80 Q 150 130 80 120 Q 30 150 -30 120 Q -90 140 -130 100 Q -190 90 -170 30 Z";
const BRAIN_FOLDS = [
  "M -120 -30 Q -80 -60 -40 -30 Q 0 0 -30 40",
  "M 0 -100 Q 20 -60 60 -70 Q 100 -60 90 -20",
  "M 40 20 Q 80 0 110 40 Q 130 70 100 90",
  "M -100 60 Q -60 40 -20 80",
  "M 5 -130 Q -10 0 10 120",
];
const CRACKS = [
  "M -60 -130 L -40 -80 L -70 -40 L -45 0",
  "M 150 -100 L 110 -60 L 130 -20 L 90 10",
  "M -150 60 L -100 40 L -90 90",
  "M 60 120 L 50 70 L 80 40",
];

export const SceneBrain: React.FC<SceneProps> = ({ duration }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const brainColor = interpolateColors(frame, [90, 170], ["#f7a8c4", "#b9b9b9"]);
  const shrink = 1 - ramp(frame, 100, 180, 0, 0.15);
  const sag = ramp(frame, 100, 180, 0, -6);

  return (
    <Scene
      duration={duration}
    >
      <Ground />
      <StickFigure
        x={620}
        y={800}
        scale={1.3}
        shirt={GOLD}
        hat="tophat"
        monocle
        expression={frame < 130 ? "neutral" : "sad"}
      />

      <g transform={`translate(1220 400) rotate(${sag}) scale(${shrink})`}>
        <Draw d={BRAIN_OUTLINE} progress={ramp(frame, 0, 35)} fill={brainColor} />
        {BRAIN_FOLDS.map((d) => (
          <Draw key={d} d={d} progress={ramp(frame, 25, 50)} strokeWidth={5} />
        ))}
        {CRACKS.map((d, i) => (
          <Draw key={d} d={d} progress={ramp(frame, 80 + i * 15, 95 + i * 15)} strokeWidth={9} />
        ))}
      </g>

      <HandText x={1220} y={150} text="their brain" size={62} scale={pop(frame, fps, 45)} />
      <Draw d="M 720 330 Q 850 220 990 330" progress={ramp(frame, 35, 55)} />
      <path d="M 962 318 L 992 332 L 988 300" opacity={ramp(frame, 53, 57)} />
      <HandText x={1220} y={640} text="...quietly." size={72} color={RED} rotate={-4} scale={pop(frame, fps, 150)} />
    </Scene>
  );
};
