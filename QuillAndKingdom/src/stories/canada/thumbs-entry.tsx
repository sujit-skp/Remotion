// npx remotion still src/stories/canada/thumbs-entry.tsx CA-T1 "<out.png>" --scale=2 --gl=angle
import { Composition, registerRoot } from "remotion";
import { CaT1, CaT2, CaT3, CaT4, CaT5, CaT6 } from "./thumbs";
registerRoot(() => <>{[CaT1, CaT2, CaT3, CaT4, CaT5, CaT6].map((C, i) => <Composition key={i} id={`CA-T${i + 1}`} component={C} durationInFrames={1} fps={30} width={1920} height={1080} />)}</>);
