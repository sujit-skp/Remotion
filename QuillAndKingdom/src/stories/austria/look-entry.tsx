import { Composition, registerRoot } from "remotion";
import { LOOK_PAGES, Look } from "./look";
registerRoot(() => <Composition id="AT-Look" component={Look} durationInFrames={LOOK_PAGES} fps={30} width={1920} height={1080} />);
