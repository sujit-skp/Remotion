// Data shapes produced by tools/build_story.py (scenes.json), tools/cast.mjs (voiceover.json) and tools/link_story.py (assets.json).

export type SceneData = {
  n: number;
  mode: "A" | "B";
  fx: string[];
  sfx: string[];
  cards: string[];
  title: boolean;
  section: number;
  text: string;
};

export type ScenesFile = {
  title: string;
  sections: { name: string; mood: string }[];
  cards: Record<string, { title: string; sub: string; scene: number; slot: string }>;
  scenes: SceneData[];
};

export type VoiceoverFile = {
  duration: number;
  sections: { n: number; title: string; start: number; end: number }[];
  lines: { id: number; section: number; speaker: string; text: string; start: number; end: number }[];
};

export type AssetsFile = {
  images: number[];
  videos?: number[]; // scenes animated in Flow (Veo, 8 s): played over their still
  videoDur?: Record<string, number>; // clip length in seconds, by scene number
  cards: string[];
  music: boolean;
  voiceover: boolean;
  sfx?: string[];
};

export type CardStyle = "ink" | "sweep" | "unfold" | "dust";

export type StoryConfig = {
  id: string; // composition id, e.g. "Katha-ShivVish"
  slug: string; // public/<slug>/
  title: string; // shown on the title card
  subtitle?: string;
  scenes: ScenesFile;
  vo: VoiceoverFile;
  assets: AssetsFile;
  cardStyle?: Record<string, CardStyle>; // default "ink" (handwritten name, bottom centre)
};
