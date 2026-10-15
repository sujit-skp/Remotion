// Colours for "Boo, the Little Ghost Who Was Afraid of the Dark" (Halloween series, episode 2).
// The returning cast (Toby, Flicker, Bella, Roundy, the Mayor, Tickles, Hiccup, Goldie) keeps its episode-1 colours (../Pumpkin/theme).
// The world is new: a cobalt-to-cyan moonlit night with pink moon haze (episode 1 was violet), so the sequel looks fresh but stays bright.
export * from "../Pumpkin/theme";

export const B = {
  // Boo
  ghost: "#ffffff",
  ghostShade: "#e6eeff",
  ghostLine: "#a9b6ea",
  icy: "#d6f0ff",
  icyShade: "#b7e2ff",
  blush: "#ff6fae",
  pearl: "#e9fbff",
  pearlGlow: "#9ff3ff",
  pearlWarm: "#fff3c4",
  // the attic ghosts: white with a breath of colour each
  ghostMint: "#effff7",
  ghostLilac: "#f6f0ff",
  ghostPeach: "#fff3ea",
  // props
  witch: "#8b4ff0",
  witchBand: "#ffcf2e",
  cape: "#ff3b4f",
  capeLining: "#ffd23f",
  pirate: "#3b3567",
  pirateTrim: "#ffcf2e",
  feather: "#ff5c9a",
  kettle: "#ffc21a",
  kettleDark: "#e89a12",
  shadow: "#1c1a5c",
  // the night world
  moon: "#fff6d8",
  moonHaze: "#ffc3e6",
  cloudNight: "#8fa8ff",
  water: "#4fd6ff",
  stone: "#9fb0f8",
};

// Sky palettes: [top, middle, horizon]
export const BSKY = {
  sunset: ["#ff7a8a", "#ffad6b", "#ffe28a"], // Halloween afternoon, before the wind
  twilight: ["#2f55d6", "#a86ff0", "#ffa6c8"], // the ghosts' loop-de-loops, the evening practice
  moonlit: ["#163a9e", "#2f6ad0", "#5fc4e8"], // the village and the square at night
  deep: ["#10287a", "#1f4fb0", "#3f8fd8"], // the forest and the dark top of the windmill (still saturated)
  bedtime: ["#1b3fa8", "#4a6fe0", "#8fb8ff"],
} as const;
export type BSkyName = keyof typeof BSKY;

export const BGROUND: Record<BSkyName, { grass: string; grassFar: string; hill1: string; hill2: string; path: string }> = {
  sunset: { grass: "#7fd35a", grassFar: "#a8e070", hill1: "#ff9ab8", hill2: "#ffb88a", path: "#ffd59a" },
  twilight: { grass: "#3fc29a", grassFar: "#4fc7a6", hill1: "#7a6fe8", hill2: "#b27ae8", path: "#c8b8ff" },
  moonlit: { grass: "#2fb59a", grassFar: "#3cb8a2", hill1: "#3a62d0", hill2: "#5a82e8", path: "#a8c0ff" },
  deep: { grass: "#27a08f", grassFar: "#2fae9c", hill1: "#2c4fc0", hill2: "#456ad8", path: "#94b0f0" },
  bedtime: { grass: "#34b8a0", grassFar: "#46c0aa", hill1: "#4466d8", hill2: "#6a8aee", path: "#b0c6ff" },
};
