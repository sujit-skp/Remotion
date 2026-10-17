// Story media layout (all projects, 2026-10-17): every media file of a story lives in <story>/media/
// (videos/, images/, audio/). Text files (scripts, voiceover.json/.srt, plan, Package.md) stay at the story root.
// mediaFile() redirects a media file that a tool would write at a story's root into media/<kind>/.
import fs from "node:fs";
import path from "node:path";

/** True when `dir` is a story folder: its parent folder is called "Stories". */
export const isStoryDir = (dir) => path.basename(path.dirname(path.resolve(dir))) === "Stories";

/** `file` written straight in a story folder → <story>/media/<kind>/<name> (folder created); anything else unchanged. */
export const mediaFile = (file, kind = "audio") => {
  const dir = path.dirname(path.resolve(file));
  if (!isStoryDir(dir)) return file;
  const target = path.join(dir, "media", kind);
  fs.mkdirSync(target, { recursive: true });
  return path.join(target, path.basename(file));
};
