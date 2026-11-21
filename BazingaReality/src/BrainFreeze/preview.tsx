// Story 06 check entry for a part that is not registered in Root.tsx yet (stills only), from BazingaReality/:
//   npx remotion bundle src/BrainFreeze/preview.tsx --out-dir=<tmp>  →  OFFSET=<start> node scripts/stills.cjs <tmp> BF-Preview <out> t1 t2 …
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { BODY7_SFX, Body7, FILM_END, PART7_START } from "./part7/body";
import { rotate06 } from "./sfx";
import { VOICE } from "./voice";

const S = PART7_START;
const E = FILM_END;
const P: React.FC = () => <Timeline scenes={[{ from: S, to: E, C: Body7 }]} sfx={rotate06(BODY7_SFX)} start={S} end={E} voice={VOICE} />;
registerRoot(() => <Composition id="BF-Preview" component={P} durationInFrames={framesFor(S, E)} fps={30} width={1920} height={1080} />);
