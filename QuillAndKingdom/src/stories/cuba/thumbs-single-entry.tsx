// Entry for the single-idea Cuba thumbnails only (keeps them out of Root.tsx):
// npx remotion still src/stories/cuba/thumbs-single-entry.tsx CU-S1 "<out.png>" --scale=2 --gl=angle
import { Composition, registerRoot } from "remotion";
import { CuS1, CuS2, CuS3, CuS4, CuS5 } from "./thumbs-single";
registerRoot(() => <>{[CuS1, CuS2, CuS3, CuS4, CuS5].map((C, i) => <Composition key={i} id={`CU-S${i + 1}`} component={C} durationInFrames={1} fps={30} width={1920} height={1080} />)}</>);
