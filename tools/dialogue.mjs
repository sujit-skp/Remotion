// Multi-voice dialogue -> one WAV. Each line is voiced by tts.mjs (Azure) with its speaker's voice,
// then the clips are joined with short pauses. Writes <out>.wav + <out>.json (lines with speaker,
// start/end and word timings) + <out>.srt
//
//   node ../tools/dialogue.mjs --file Stories/story2/script.txt --out Stories/story2/voiceover
//
// Script format: cast lines first, then one spoken line per row; a blank row adds a longer pause.
//   @NARRATOR en-US-Andrew:DragonHDLatestNeural
//   @RIYA     en-US-AnaNeural pitch=+4% rate=+2%
//   NARRATOR: [calm wonder] One rainy evening...
//   RIYA: [excited] Look, Mum!
// Options: --gap ms between lines (350), --turn ms extra when the speaker changes (150), --para-gap ms (600)

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { mediaFile } from "./media-path.mjs"; // story WAV -> <story>/media/audio/
import { execFileSync } from "node:child_process";

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : def;
};
const file = opt("file");
const out = opt("out");
if (!file || !out) throw new Error("need --file and --out");

const cast = {};
const lines = [];
let pendingPara = false;
for (const raw of fs.readFileSync(path.resolve(file), "utf8").split(/\r?\n/)) {
  const l = raw.trim();
  if (!l) {
    if (lines.length) pendingPara = true;
    continue;
  }
  if (l.startsWith("@")) {
    const [name, voice, ...rest] = l.slice(1).split(/\s+/);
    cast[name.toUpperCase()] = { voice, ...Object.fromEntries(rest.map((kv) => kv.split("="))) };
    continue;
  }
  const m = l.match(/^([A-Za-z0-9_ ]+):\s*(.+)$/);
  if (!m) throw new Error(`no speaker on line: ${l}`);
  const speaker = m[1].trim().toUpperCase();
  if (!cast[speaker]) throw new Error(`speaker ${speaker} has no @cast line`);
  lines.push({ speaker, text: m[2], para: pendingPara });
  pendingPara = false;
}

const SR = 48000;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "dialogue-"));
const tts = path.join(import.meta.dirname, "tts.mjs");
const pcmOf = (wav) => {
  let o = 12;
  while (o < wav.length) {
    const id = wav.toString("ascii", o, o + 4);
    const size = wav.readUInt32LE(o + 4);
    if (id === "data") return wav.subarray(o + 8, o + 8 + size);
    o += 8 + size;
  }
  throw new Error("no data chunk");
};
const silence = (ms) => Buffer.alloc(Math.round((ms / 1000) * SR) * 2);

const parts = [];
const result = [];
let clock = 0;
lines.forEach((ln, i) => {
  if (i > 0) {
    const ms = ln.para ? Number(opt("para-gap", 600)) : Number(opt("gap", 350)) + (ln.speaker !== lines[i - 1].speaker ? Number(opt("turn", 150)) : 0);
    parts.push(silence(ms));
    clock += ms / 1000;
  }
  const c = cast[ln.speaker];
  const base = path.join(tmp, String(i).padStart(2, "0"));
  const extra = [...(c.pitch ? ["--pitch", c.pitch] : []), ...(c.rate ? ["--rate", c.rate] : []), ...(c.style ? ["--style", c.style] : [])];
  process.stdout.write(`[${i + 1}/${lines.length}] ${ln.speaker} `);
  execFileSync(process.execPath, [tts, "--text", ln.text, "--voice", c.voice, "--wav", "--out", base, ...extra], { stdio: "ignore" });
  const pcm = pcmOf(fs.readFileSync(`${base}.wav`));
  const { words } = JSON.parse(fs.readFileSync(`${base}.json`, "utf8"));
  const dur = pcm.length / 2 / SR;
  result.push({
    speaker: ln.speaker,
    text: ln.text.replace(/^\[[^\]]+\]\s*/, ""),
    start: +clock.toFixed(3),
    end: +(clock + dur).toFixed(3),
    words: words.map((w) => ({ ...w, start: +(w.start + clock).toFixed(3), end: +(w.end + clock).toFixed(3) })),
  });
  parts.push(pcm);
  clock += dur;
});
console.log();

const pcm = Buffer.concat(parts);
const h = Buffer.alloc(44);
h.write("RIFF", 0);
h.writeUInt32LE(36 + pcm.length, 4);
h.write("WAVEfmt ", 8);
h.writeUInt32LE(16, 16);
h.writeUInt16LE(1, 20);
h.writeUInt16LE(1, 22);
h.writeUInt32LE(SR, 24);
h.writeUInt32LE(SR * 2, 28);
h.writeUInt16LE(2, 32);
h.writeUInt16LE(16, 34);
h.write("data", 36);
h.writeUInt32LE(pcm.length, 40);

const outBase = path.resolve(out);
fs.mkdirSync(path.dirname(outBase), { recursive: true });
const wavFile = mediaFile(`${outBase}.wav`);
fs.writeFileSync(wavFile, Buffer.concat([h, pcm]));
fs.writeFileSync(`${outBase}.json`, JSON.stringify({ cast, duration: +clock.toFixed(3), lines: result }, null, 1));

const ts = (s) => {
  const ms = Math.round(s * 1000);
  const p = (n, w = 2) => String(n).padStart(w, "0");
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};
fs.writeFileSync(
  `${outBase}.srt`,
  result.map((r, i) => `${i + 1}\n${ts(r.start)} --> ${ts(r.end)}\n${r.speaker === "NARRATOR" ? "" : `${r.speaker}: `}${r.text}\n`).join("\n"),
);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`saved ${path.relative(process.cwd(), wavFile)} (${clock.toFixed(2)} s, ${result.length} lines) + .json + .srt`);
