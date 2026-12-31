// npx remotion still src/stories/kaliningrad/community-entry.tsx KG-Post1 "<out.png>" --scale=2 --gl=angle
import { Composition, registerRoot } from "remotion";
import { POSTS } from "./community";
registerRoot(() => <>{POSTS.map((C, i) => <Composition key={i} id={`KG-Post${i + 1}`} component={C} durationInFrames={30} fps={30} width={1080} height={1080} />)}</>);
