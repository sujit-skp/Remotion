// Story 01 — शिव ने ज़हर क्यों पिया और साँप को गले क्यों लगाया (Stories/01 Shiv Ne Zahar Kyon Piya/)
import scenes from "../../Stories/01 Shiv Ne Zahar Kyon Piya/scenes.json";
import vo from "../../Stories/01 Shiv Ne Zahar Kyon Piya/voiceover.json";
import assets from "../../Stories/01 Shiv Ne Zahar Kyon Piya/assets.json";
import type { AssetsFile, ScenesFile, StoryConfig, VoiceoverFile } from "../Katha/types";

export const shivVish: StoryConfig = {
  id: "Katha-ShivVish",
  slug: "shivvish",
  title: "शिव ने ज़हर क्यों पिया?",
  subtitle: "नीलकंठ और वासुकी की कथा",
  scenes: scenes as ScenesFile,
  vo: vo as VoiceoverFile,
  assets: assets as AssetsFile,
};
