import { Composition, registerRoot } from "remotion";
import { THUMBS } from "./painted-thumbs";
registerRoot(() => <>{Object.entries(THUMBS).map(([id, C]) => <Composition key={id} id={id} component={C} durationInFrames={1} fps={30} width={1920} height={1080} />)}</>);
