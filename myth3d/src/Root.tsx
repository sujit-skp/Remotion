import { Composition } from "remotion";
import { GANESH_RACE_DURATION, GaneshRace } from "./GaneshRace/GaneshRace";
import { GANESH_RACE_V2_DURATION, GaneshRaceV2 } from "./GaneshRaceV2/GaneshRace";
import { MEEKU_DURATION, Meeku } from "./Meeku/Meeku";
import { RED_HEN_DURATION, RedHen } from "./RedHen/RedHen";
import { SHORTS, Short, shortFrames } from "./RedHen/Shorts";

export const RemotionRoot: React.FC = () => (
  <>
    {/* Sample: Mahadev meditating on Kailash — render with --scale=2 for 4K */}
    {/* s7: Hanuman jaap — image + song + smoke + Kalam subtitles, native 4K */}
    {/* Sample: 30 s pure-SVG 2D vector scene — render with --scale=2 for 4K */}
    {/* Still: Mahadev in pale line-art style */}

    {/* s8: Ganesh ji ki daud — 30 s 2D kids story, the house style for 2D stories. Script: Stories/s8-ganesh-race/ */}
    <Composition id="Ganesh-Race" component={GaneshRace} durationInFrames={GANESH_RACE_DURATION} fps={30} width={1920} height={1080} />
    {/* s8 V2: same film with self-coloured outlines (each shape outlined in a deeper shade of its own colour) */}
    <Composition id="Ganesh-Race-V2" component={GaneshRaceV2} durationInFrames={GANESH_RACE_V2_DURATION} fps={30} width={1920} height={1080} />
    {/* s9: Gyan ka phal — the same story retold for adults. Script: Stories/s9-gyan-ka-phal/ */}
    {/* s10: Neelkanth — one adult script, five looks. Script: Stories/s10-neelkanth/ */}
    {/* Sample: English kids story, flat 2D vector, three-voice dialogue (Stories/story2) */}
    <Composition id="Meeku-Kitten" component={Meeku} durationInFrames={MEEKU_DURATION} fps={30} width={1920} height={1080} />

    {/* 1: The Little Red Hen and the Golden Wheat — 10 min English kids story, multi-voice. Story + media: Stories/1 THE LITTLE RED HEN/ */}
    <Composition id="Little-Red-Hen" component={RedHen} durationInFrames={RED_HEN_DURATION} fps={30} width={1920} height={1080} />
    {/* Same film, characters drawn without outlines / with thin self-coloured outlines */}
    <Composition id="Little-Red-Hen-NoOutline" component={RedHen} durationInFrames={RED_HEN_DURATION} fps={30} width={1920} height={1080} defaultProps={{ line: "none" as const }} />
    <Composition id="Little-Red-Hen-SelfOutline" component={RedHen} durationInFrames={RED_HEN_DURATION} fps={30} width={1920} height={1080} defaultProps={{ line: "self" as const }} />
    {/* Red Hen shorts — 9:16, 30–40 s each, for YouTube Shorts / Reels / TikTok */}
    {SHORTS.map((d, n) => (
      <Composition key={d.id} id={`Red-Hen-${d.id}`} component={Short} durationInFrames={shortFrames(d)} fps={30} width={1080} height={1920} defaultProps={{ n }} />
    ))}
  </>
);
