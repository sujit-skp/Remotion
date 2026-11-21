import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { Wobble } from "./Doodle";
import {
  SceneBouncer,
  SceneDoor,
  SceneFrustration,
  SceneLine,
  ScenePoliteVsReal,
  SceneQuestion,
} from "./ScenesPart1";
import {
  SceneAlwaysYes,
  SceneBrain,
  ScenePerk,
  SceneRich,
  SceneWorld,
} from "./ScenesPart2";
import { PAPER, SceneProps } from "./theme";

// One scene per line of the script (durations in frames @ 30fps)
const SCENES: { Component: React.FC<SceneProps>; duration: number }[] = [
  { Component: SceneQuestion, duration: 150 },
  { Component: ScenePoliteVsReal, duration: 150 },
  { Component: SceneLine, duration: 120 },
  { Component: SceneDoor, duration: 120 },
  { Component: SceneBouncer, duration: 150 },
  { Component: SceneFrustration, duration: 150 },
  { Component: SceneWorld, duration: 150 },
  { Component: SceneRich, duration: 150 },
  { Component: SceneAlwaysYes, duration: 180 },
  { Component: ScenePerk, duration: 150 },
  { Component: SceneBrain, duration: 210 },
];

export const WHY_RICH_DURATION = SCENES.reduce((sum, s) => sum + s.duration, 0);

export const WhyRichNeverHearNo: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: PAPER }}>
    <Wobble>
      <Series>
        {SCENES.map(({ Component, duration }, i) => (
          <Series.Sequence key={i} durationInFrames={duration}>
            <Component duration={duration} />
          </Series.Sequence>
        ))}
      </Series>
    </Wobble>
  </AbsoluteFill>
);
