// Look-sheet entry for Story 18.2: one still comp per set + the cast.
import React from "react";
import { Composition, registerRoot } from "remotion";
import { useNow } from "../ExtremeWealth/lib/theme";
import { Svg } from "./lib/bits";
import { LOOKS } from "./lib/look";
import { NeonClock } from "./lib/neon";
import { Body } from "./lib/scene";
import { SafeShot } from "./lib/view";

const wrap = (id: string, B: Body): React.FC => {
  const C: React.FC = () => {
    const now = useNow(0);
    return (
      <Svg>
        <NeonClock now={now}>
          <SafeShot now={now} keys={[[0, 1, 960, 540], [9, 1, 960, 540]]} worldW={1920} shot={`look-${id}`}>
            <B now={now} />
          </SafeShot>
        </NeonClock>
      </Svg>
    );
  };
  C.displayName = `Look${id}`;
  return C;
};
const Root: React.FC = () => (
  <>
    {LOOKS.map(([id, B]) => (
      <Composition key={id} id={`IQ-Look-${id}`} component={wrap(id, B)} durationInFrames={270} fps={30} width={1920} height={1080} />
    ))}
  </>
);
registerRoot(Root);
