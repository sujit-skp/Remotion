#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

// Known scene offsets for TrickBrain3
const SCENE_OFFSETS = {
  S1: 0,
  S2: 871 / 30, // 29.033
  S3: 2051 / 30, // 68.367
  S4: 3498 / 30, // 116.600
  S5: 5026 / 30, // 167.533
  S6: 8140 / 30, // 271.333
  S7: 11126 / 30, // 370.867
  S8: 14166 / 30, // 472.200
  S9: 17270 / 30, // 575.667
};

function parseArgs(args) {
  let voiceFile = "BazingaReality/src/TrickBrain3/voiceover.json";
  let after = 0;
  let afterLabel = "0s";
  let fps = 30;
  const phrases = [];

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === "-a" || arg === "--after") {
      const val = args[++i];
      if (val) {
        const upper = val.toUpperCase();
        if (SCENE_OFFSETS[upper] !== undefined) {
          after = SCENE_OFFSETS[upper];
          afterLabel = `${val.toUpperCase()} (${after.toFixed(3)}s)`;
        } else {
          after = parseFloat(val) || 0;
          afterLabel = `${after.toFixed(3)}s`;
        }
      }
    } else if (arg === "-f" || arg === "--file" || arg === "--voice") {
      voiceFile = args[++i];
    } else if (arg === "--fps") {
      fps = parseFloat(args[++i]) || 30;
    } else if (arg === "-h" || arg === "--help") {
      printHelp();
      process.exit(0);
    } else if (!arg.startsWith("-")) {
      // Check if argument is a standalone scene name like S9 or numeric timestamp
      const upper = arg.toUpperCase();
      if (phrases.length === 0 && SCENE_OFFSETS[upper] !== undefined) {
        after = SCENE_OFFSETS[upper];
        afterLabel = `${upper} (${after.toFixed(3)}s)`;
      } else if (phrases.length === 0 && !isNaN(parseFloat(arg)) && parseFloat(arg) > 0 && !arg.includes(" ")) {
        after = parseFloat(arg);
        afterLabel = `${after.toFixed(3)}s`;
      } else {
        phrases.push(arg);
      }
    }
  }

  return { voiceFile, after, afterLabel, fps, phrases };
}

function printHelp() {
  console.log(`
Usage:
  npm run cue -- [options] "<phrase 1>" ["<phrase 2>" ...]
  node tools/cue.mjs [options] "<phrase 1>" ["<phrase 2>" ...]

Options:
  -a, --after <seconds|scene>   Start searching at or after timestamp or scene (e.g. 575.667 or S9)
  -f, --file  <path>            Path to voiceover.json (default: BazingaReality/src/TrickBrain3/voiceover.json)
  --fps       <number>          Frames per second (default: 30)

Examples:
  npm run cue -- S9 "using rest as a weapon" "productivity isnt about forcing" "wiring"
  npm run cue -- --after 575.667 "productivity isnt about forcing"
  node tools/cue.mjs -a S5 "trick number one"
`);
}

const { voiceFile, after, afterLabel, fps, phrases } = parseArgs(process.argv.slice(2));

if (phrases.length === 0) {
  printHelp();
  process.exit(0);
}

const resolvedPath = path.resolve(voiceFile);
if (!fs.existsSync(resolvedPath)) {
  console.error(`Error: Voiceover file not found: ${resolvedPath}`);
  process.exit(1);
}

const rawData = JSON.parse(fs.readFileSync(resolvedPath, "utf-8"));
const words = rawData.words;
if (!Array.isArray(words)) {
  console.error(`Error: No valid words array found in ${resolvedPath}`);
  process.exit(1);
}

const norm = (s) =>
  s
    .toLowerCase()
    .replace(/['’`]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

const tokens = words.flatMap((w, i) => norm(w.word).map((t) => ({ t, i })));

function findCue(phrase, minTime) {
  const want = norm(phrase);
  if (want.length === 0) return null;

  for (let k = 0; k + want.length <= tokens.length; k++) {
    if (words[tokens[k].i].start < minTime - 1e-6) continue;
    let match = true;
    for (let j = 0; j < want.length; j++) {
      if (tokens[k + j].t !== want[j]) {
        match = false;
        break;
      }
    }
    if (match) {
      const start = words[tokens[k].i].start;
      const end = words[tokens[k + want.length - 1].i].end;
      const duration = end - start;
      const frameStart = Math.round(start * fps);
      const frameEnd = Math.round(end * fps);
      const frameDuration = frameEnd - frameStart;
      const relStart = start - minTime;
      const relFrame = Math.round(relStart * fps);
      return { start, end, duration, frameStart, frameEnd, frameDuration, relStart, relFrame };
    }
  }
  return null;
}

console.log(`\n=== Word Timing Lookup (Voiceover: ${path.relative(process.cwd(), resolvedPath)}) ===`);
console.log(`Search starts at: ${afterLabel} | FPS: ${fps}\n`);

for (const phrase of phrases) {
  const result = findCue(phrase, after);
  if (!result) {
    console.log(`✖ "${phrase}": NOT FOUND at/after ${afterLabel}`);
  } else {
    const relInfo =
      after > 0 ? ` | +${result.relStart.toFixed(3)}s in scene (+${result.relFrame} frames)` : "";
    console.log(`✔ "${phrase}"`);
    console.log(
      `   Start:    ${result.start.toFixed(3)}s  (Frame ${result.frameStart})${relInfo}`
    );
    console.log(
      `   End:      ${result.end.toFixed(3)}s  (Frame ${result.frameEnd})`
    );
    console.log(
      `   Duration: ${result.duration.toFixed(3)}s  (${result.frameDuration} frames)`
    );
  }
  console.log();
}
