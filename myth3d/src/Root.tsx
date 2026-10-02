import { Composition, Still } from "remotion";
import { ShivaLineart } from "./VectorSample/ShivaLineart";
import { KAILASH_DURATION, KailashScene } from "./Shiva/KailashScene";
import { MEEKU_DURATION, Meeku } from "./Meeku/Meeku";
import { VECTOR_SAMPLE_DURATION, VectorSample } from "./VectorSample/VectorSample";

export const RemotionRoot: React.FC = () => (
  <>
    {/* Sample: Mahadev meditating on Kailash — render with --scale=2 for 4K */}
    <Composition id="Shiva-Kailash-Sample" component={KailashScene} durationInFrames={KAILASH_DURATION} fps={30} width={1920} height={1080} />
    {/* s7: Hanuman jaap — image + song + smoke + Kalam subtitles, native 4K */}
    {/* Sample: 30 s pure-SVG 2D vector scene — render with --scale=2 for 4K */}
    <Composition id="Vector-Sample" component={VectorSample} durationInFrames={VECTOR_SAMPLE_DURATION} fps={30} width={1920} height={1080} />
    {/* Still: Mahadev in pale line-art style */}
    <Still id="Shiva-Lineart" component={ShivaLineart} width={1080} height={1080} />
    {/* Sample: English kids story, flat 2D vector, three-voice dialogue (Stories/story2) */}
    <Composition id="Meeku-Kitten" component={Meeku} durationInFrames={MEEKU_DURATION} fps={30} width={1920} height={1080} />
  </>
);
