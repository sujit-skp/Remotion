// Story 16 Flow media (Google Flow stills + Veo clips; user, 2026-12-02). Paths under public/ (hard links of
// Stories/16NeverSleepInABedAgain/media/images/flow/*-CLEAN.png and media/videos/flow/*.mp4). null = not made yet:
// the scene then shows its 2D drawing instead (so the film always renders).
export const FLOW = {
  bed: "flow/bd/scene001.png", // Scene 1 still
  bedClip: "flow/bd/scene001-clip.mp4", // Scene 1 Veo clip
  cloudSleeper: "flow/bd/scene002.png", // Scene 2
  matNight: "flow/bd/scene003.png", // Scene 3 still
  matClip: "flow/bd/scene003-clip.mp4", // Scene 3 Veo clip
  out1: "flow/bd/scene004.png", // Scene 4 (crippled by morning)
  out2: "flow/bd/scene005.png", // Scene 5 (warrior sleep)
  bareFloor: "flow/bd/scene006.png", // Scene 6
  campPad: "flow/bd/scene007.png", // Scene 7
  hotel: null, // Scene 8 still — NOT USED (2026-12-02: bare shoulders + sheet held at the chest reads as undressed; re-generate in a t-shirt)
  hotelClip: null, // Scene 8 Veo clip — not used (made from the rejected still)
  // whole-film batch (prompts.txt / flow-plan.md): sNN = still, sNNc = Veo clip of scene NN
  s8: null, s8c: null, // Part 1 hotel redo (t-shirt)
  s9: "flow/bd/scene009.png", s9c: null, s10: "flow/bd/scene010.png", s11: "flow/bd/scene011.png", s12: "flow/bd/scene012.png", s12c: null, // Part 2
  s13: "flow/bd/scene013.png", s14: "flow/bd/scene014.png", s15: "flow/bd/scene015.png", s16: "flow/bd/scene016.png", // Part 3
  s17: "flow/bd/scene017.png", s18: "flow/bd/scene018.png", s19: "flow/bd/scene019.png", // Part 4
  s20: "flow/bd/scene020.png", s21: "flow/bd/scene021.png", s22: "flow/bd/scene022.png", // Part 5
  s23: "flow/bd/scene023.png", s24: "flow/bd/scene024.png", s25: "flow/bd/scene025.png", s26: "flow/bd/scene026.png", // Part 6
  s27: "flow/bd/scene027.png", s28: "flow/bd/scene028.png", s29: "flow/bd/scene029.png", // Part 7
  s30: "flow/bd/scene030.png", s31: "flow/bd/scene031.png", s32: "flow/bd/scene032.png", // Part 8
  s33: "flow/bd/scene033.png", s34: "flow/bd/scene034.png", s35: "flow/bd/scene035.png", // Part 9
  s36: "flow/bd/scene036.png", s37: "flow/bd/scene037.png", s38: "flow/bd/scene038.png", // Part 10
  s39: "flow/bd/scene039.png", s40: "flow/bd/scene040.png", s41: "flow/bd/scene041.png", // Part 11
  s42: "flow/bd/scene042.png", s43: "flow/bd/scene043.png", s44: "flow/bd/scene044.png", // Part 12
  s45: "flow/bd/scene045.png", s46: "flow/bd/scene046.png", s47: "flow/bd/scene047.png", // Part 13
  s48: "flow/bd/scene048.png", s49: "flow/bd/scene049.png", s50: "flow/bd/scene050.png", // Part 14
  s51: "flow/bd/scene051.png", s52: "flow/bd/scene052.png", s53: "flow/bd/scene053.png", s54: "flow/bd/scene054.png", // Part 15
  s55: "flow/bd/scene055.png", s56: "flow/bd/scene056.png", s57: "flow/bd/scene057.png", // Part 16
  s58: "flow/bd/scene058.png", s59: "flow/bd/scene059.png", s60: "flow/bd/scene060.png", s61: "flow/bd/scene061.png", // Part 17
} as Record<string, string | null>;
/** The clip if it exists, else the still, else null. */
export const flowMedia = (clip: string, still: string) => FLOW[clip] ?? FLOW[still] ?? null;
