// Sound-cue helpers (shared with the Goose film). Every sound is a level-matched copy of the shared library:
// public/sfx/norm/<name>.mp3 (all at -14 dB peak, built by tools/sfxnorm.py), so `vol` means the same for every sound.
export type { Cue } from "../GoldenGoose/cues";
export { c, each, v } from "../GoldenGoose/cues";
