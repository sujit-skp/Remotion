import { Composition } from "remotion";
import { KAILASH_DURATION, KailashScene } from "./Shiva/KailashScene";
import { FPS, HANUMAN_JAAP_DURATION, HanumanJaap } from "./HanumanJaap/HanumanJaap";

export const RemotionRoot: React.FC = () => (
  <>
    {/* Sample: Mahadev meditating on Kailash — render with --scale=2 for 4K */}
    <Composition id="Shiva-Kailash-Sample" component={KailashScene} durationInFrames={KAILASH_DURATION} fps={30} width={1920} height={1080} />
    {/* s7: Hanuman jaap — image + song + smoke + Kalam subtitles, native 4K */}
    <Composition id="Hanuman-Jaap" component={HanumanJaap} durationInFrames={HANUMAN_JAAP_DURATION} fps={FPS} width={3840} height={2160} />
  </>
);
