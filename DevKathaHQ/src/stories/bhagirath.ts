// Story 02 — भगीरथ और गंगा अवतरण का रहस्य (Stories/02 BhagiRathGanga/)
import scenes from "../../Stories/02 BhagiRathGanga/scenes.json";
import vo from "../../Stories/02 BhagiRathGanga/voiceover.json";
import assets from "../../Stories/02 BhagiRathGanga/assets.json";
import type { AssetsFile, ScenesFile, StoryConfig, VoiceoverFile } from "../Katha/types";

export const bhagirathGanga: StoryConfig = {
  id: "Katha-BhagirathGanga",
  slug: "bhagirath",
  title: "भगीरथ और गंगा अवतरण",
  subtitle: "अलौकिक वेग पर महादेव की करुणा",
  scenes: scenes as ScenesFile,
  vo: vo as VoiceoverFile,
  assets: assets as AssetsFile,
};
