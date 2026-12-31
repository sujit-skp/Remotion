// npx remotion still src/stories/finland/thumbs-entry.tsx FI-T1 "<out.png>" --scale=2 --gl=angle
import { Composition, registerRoot } from "remotion";
import { THUMBS } from "./thumbs";
registerRoot(() => <>{THUMBS.map((C, i) => <Composition key={i} id={`FI-T${i + 1}`} component={C} durationInFrames={1} fps={30} width={1920} height={1080} />)}</>);
