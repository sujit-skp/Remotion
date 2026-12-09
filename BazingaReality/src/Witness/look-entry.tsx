// Story 17 look check (no voice needed): TW-LookMaster = the 11-s master (frame = master time × 30);
// TW-LookSets = frame 0 booth, frame 1 Bea's pencil world inside, frame 2 outside, frame 3 cast line-up.
import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { Bea, CAST_S, Cyclist, Dad, Neil, Nina, Ruth, Vic } from "./lib/cast";
import { Svg } from "./lib/bits";
import { BEA, BOARD, BTN, BeaWorld, BoothWorld, HoverHand, Ladder, PencilDefs, ReplayButton, Tray, pencilId } from "./lib/sets1";
import { AFTER, MASTER, Street, Van } from "./lib/street";
import { Host } from "../core";

const Master: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Svg>
        <Street s={MASTER(f / 30)} now={f / 30} />
      </Svg>
    </AbsoluteFill>
  );
};

const Sets: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Svg>
        <PencilDefs />
        {f === 0 && (
          <BoothWorld screen={<Street s={MASTER(3)} now={3} />}>
            <ReplayButton x={BTN.x} y={BTN.y} />
            <HoverHand x={BTN.x + 6} y={BTN.y - 112} />
            <Host x={1395} y={905} scale={0.5} facing={-1} />
            <rect x={BOARD.x} y={BOARD.y} width={10} height={10} fill="none" />
          </BoothWorld>
        )}
        {(f === 1 || f === 2) && (
          <g transform={f === 2 ? "translate(-1920 0)" : undefined} filter={`url(#${pencilId("bea")})`}>
            <BeaWorld s={{ ...AFTER, van: 960 }} shelfTilt={3}>
              <Ladder x={BEA.ladder} top={760} floor={BEA.floor} />
              <Dad x={BEA.ladder} y={754} scale={1.5} facing={-1} leftArm={165} rightArm={165} />
              <Tray x={BEA.ladder + 40} y={196} />
              <Bea x={1080} y={BEA.floor} scale={CAST_S} facing={1} />
              <Van fx={BEA.vanFront} y={865} blankCab doorOpen={1} driver={false} />
              <Neil x={2930} y={960} scale={1.6} leftArm={148} rightArm={148} expression="shock" />
              <Bea x={2400} y={960} scale={1.6} />
            </BeaWorld>
          </g>
        )}
        {f === 3 && (
          <g>
            <rect x={0} y={0} width={1920} height={1080} fill="#d7eef0" />
            <Bea x={160} y={900} scale={1.4} />
            <Dad x={400} y={900} scale={1.4} />
            <Vic x={640} y={900} scale={1.4} />
            <Neil x={880} y={900} scale={1.4} />
            <Ruth x={1120} y={900} scale={1.4} />
            <Nina x={1360} y={900} scale={1.4} />
            <Cyclist x={1680} y={900} s={1.3} />
            <Neil x={300} y={1060} scale={0.9} leftArm={185} rightArm={185} expression="shock" />
            <Neil x={600} y={1060} scale={0.9} leftArm={195} rightArm={195} expression="shock" />
            <Neil x={900} y={1060} scale={0.9} leftArm={205} rightArm={205} expression="shock" />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

const Root: React.FC = () => (
  <>
    <Composition id="TW-LookMaster" component={Master} durationInFrames={331} fps={30} width={1920} height={1080} />
    <Composition id="TW-LookSets" component={Sets} durationInFrames={4} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Root);
