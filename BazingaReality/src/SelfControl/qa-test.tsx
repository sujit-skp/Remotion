// Validation of tools/layout-qa.mjs (Story 14 step 4): a 4-second test scene with deliberate mistakes — a card on
// Lena's face, a prop half off the right edge, two overlapping cards, a caption touching the bottom edge, and one clean
// card in free space. The tool must flag R1-head, R2, R4 and R5 and nothing for the clean card. Not part of the film.
//   node ../tools/layout-qa.mjs src/SelfControl/qa-test.tsx SC-QA-Test "<tmp>/qa-test"
import React from "react";
import { Composition, registerRoot } from "remotion";
import { CAST_S, Lena } from "./lib/cast";
import { Chip } from "./lib/bits";
import { GiantPhone } from "./lib/props";
import { mkScene } from "./lib/scene";
import { WORK_W, Workshop } from "./lib/sets";
import { HandCaption } from "./lib/ui";
import { SafeShot } from "./lib/view";
import { QA_STEP, QaProps, makeQa } from "./qa-comp";

const Body: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <SafeShot now={now} keys={[[0, 1, 1700, 540]]} worldW={WORK_W}>
      <Workshop>
        <Lena x={1500} y={905} scale={CAST_S} expression="neutral" />
        <GiantPhone x={2650} y={905} h={600} now={now} />
      </Workshop>
    </SafeShot>
    {/* mistake 1: card on her face (screen x ≈ 760, head y ≈ 300) */}
    <Chip x={770} y={300} t="ON HER FACE" p={1} />
    {/* mistake 2: two cards overlapping */}
    <Chip x={1300} y={160} t="CARD ONE" p={1} />
    <Chip x={1420} y={190} t="CARD TWO" p={1} />
    {/* mistake 3: caption touching the bottom edge */}
    <HandCaption now={now} text="too low" start={0} end={0.3} x={1250} y={1075} size={60} />
    {/* clean: a card in free space */}
    <Chip x={300} y={160} t="CLEAN CARD" p={1} />
  </g>
);
const SCENES = [mkScene("QA-Test", 0, 4, Body)];
const QA = makeQa(SCENES);

const Root: React.FC = () => (
  <Composition id="SC-QA-Test" component={QA} durationInFrames={Math.ceil(4 / QA_STEP)} fps={30} width={1920} height={1080} defaultProps={{ qaLayer: "all", start: 0, step: QA_STEP } satisfies QaProps} />
);
registerRoot(Root);
