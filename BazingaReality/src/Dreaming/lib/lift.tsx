// Story 18.1 · the dream lift: Ethan + the host ride it up the shaft, so a travelling shaft shot is never empty.
// Its floor follows the camera (safeCam), so on screen the riders stand still while the storeys go by.
import React from "react";
import { FEET } from "./base";
import { Ethan, HOST_S, O } from "./cast";
import { HostLive } from "./host";
import { SHAFT } from "./places";
import { L } from "./qa";
import { CamKey, safeCam } from "./view";

export const Lift: React.FC<{ readonly now: number; readonly keys: readonly CamKey[]; readonly until: number; readonly arm?: number; readonly expression?: "happy" | "neutral" }> = ({ now, keys, until, arm = 14, expression = "happy" }) => {
  const y = safeCam(Math.min(now, until), keys, SHAFT.w, SHAFT.h).fy + (FEET - 540);
  return (
    <>
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          <rect x={960} y={y} width={860} height={34} rx={8} fill="#7a6cf0" />
          {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={1010 + i * 108} cy={y + 17} r={6} fill="#ffd23f" strokeWidth={2} />)}
        </g>
      </L>
      <Ethan x={1080} y={y} scale={1.4} facing={1} expression={expression} rightArm={arm} />
      <HostLive now={now} x={1700} y={y} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" />
    </>
  );
};
