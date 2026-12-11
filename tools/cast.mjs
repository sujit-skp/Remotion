// Multi-voice story voiceover (Azure): one voice per character, saved next to the script.
//
//   node ../tools/cast.mjs "Stories/1 THE LITTLE RED HEN/Story Script.txt"      (run from CucuAdventures)
//
// Script format:  ## Section title  ·  SPEAKER (style): line  ·  [[1.2]] = pause in seconds  ·  "> note" and other lines are ignored.
// cast.json (same folder) maps each SPEAKER to { voice, styles, style, rate, pitch }; "groups" lists speakers
// who say a line together (their takes are mixed).
// A speaker can be a sound instead of a voice (an animal): { "sfx": { "<style>": "<library name>", ... }, "default": "<style>",
// "variants": 3, "gain": 0.6 } plays one library sound (sfx/<name>.mp3 at the repo root, <name>1, <name>2 …, rotated) for every
// word of the line, e.g.  GOLDIE (sad): Honk... Honk...  → two "honk-sad" sounds, each timed as a word for lip sync.
//
// Writes into the script's folder:
//   voiceover.wav   48 kHz 16-bit mono
//   voiceover.json  { duration, sections[], lines[] (id, section, speaker, style, text, start, end, words[]) } for animation sync
//   voiceover.srt   one cue per line
//   vo-cache/       one WAV per line, keyed by its SSML, so re-runs only synthesise lines that changed

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { mediaFile } from "./media-path.mjs"; // voiceover.wav -> <story>/media/audio/
import { spawnSync } from "node:child_process";
import sdk from "microsoft-cognitiveservices-speech-sdk";

const root = path.resolve(import.meta.dirname, "..");
const envFile = [path.join(root, ".env"), path.join(root, "CucuAdventures", ".env")].find((f) => fs.existsSync(f));
if (envFile) process.loadEnvFile(envFile);

const scriptPath = path.resolve(process.argv[2] ?? "");
if (!fs.existsSync(scriptPath)) throw new Error(`script not found: ${scriptPath}`);
const dir = path.dirname(scriptPath);
const cast = JSON.parse(fs.readFileSync(path.join(dir, "cast.json"), "utf8"));
const GAP = { line: 0.38, sameSpeaker: 0.28, section: 1.1, lead: 0.6, tail: 2.0, ...cast.gaps };
const cacheDir = path.join(dir, "vo-cache");
fs.mkdirSync(cacheDir, { recursive: true });

// ---------- parse ----------

const lines = [];
let section = "";
let sectionNo = 0;
for (const raw of fs.readFileSync(scriptPath, "utf8").split(/\r?\n/)) {
  const l = raw.trim();
  const h = l.match(/^##\s+(.*)$/);
  if (h) {
    section = h[1].trim();
    sectionNo++;
    continue;
  }
  const m = l.match(/^([A-Z][A-Z &]*?)\s*(?:\(([^)]+)\))?\s*:\s*(.+)$/);
  if (!m || !sectionNo) continue;
  const speaker = m[1].trim();
  if (!cast.voices[speaker] && !cast.groups?.[speaker]) throw new Error(`no voice for ${speaker} in cast.json`);
  lines.push({ section, sectionNo, speaker, style: m[2]?.trim(), text: m[3].trim() });
}

// ---------- spoken-text check ----------
// Azure spells out or mangles letter-stretched and all-caps words ("EEEEK", "A-CHOO", "GLOOOOW", "PUSH!"), so the
// voiceover refuses to run until they are written as plain words ("eek", "ah... ah... achoo", "glow", "push!").
// (Learned on The Last Drop's "Shhhhhh" and the Pumpkin story's "EEEEK"; override only on purpose with --allow-sound-words.)
const ALLOWED_CAPS = new Set(["I", "OK", "TV", "UK", "USA"]);
const badWords = (text) =>
  text
    .replace(/\[\[[\d.]+\]\]/g, " ")
    .split(/\s+/)
    .map((w) => w.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, ""))
    .filter((w) => w && (/([A-Za-z])\1\1/.test(w) || (/^[A-Z][A-Z-]+$/.test(w) && !ALLOWED_CAPS.has(w))));
if (!process.argv.includes("--allow-sound-words")) {
  const hits = lines.map((l, i) => ({ i, l, bad: badWords(l.text) })).filter((h) => h.bad.length);
  if (hits.length) {
    console.error("Spoken lines with words Azure will mispronounce (write them as plain words):");
    for (const h of hits) console.error(`  line ${h.i} ${h.l.speaker}: ${h.bad.join(", ")}   | ${h.l.text.slice(0, 90)}`);
    process.exit(1);
  }
}

// ---------- SSML ----------

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pct = (n) => `${n >= 0 ? "+" : ""}${n}%`;
// Pronunciations: words Azure says wrong, spoken as an alias while the subtitles keep the real spelling.
// Built-in defaults (Azure says "Cucu" as "chuchu"), plus a story's own in cast.json: "say": { "Word": "how to say it" }.
const SAY = { Cucu: "Koo koo", ...(cast.say ?? {}) };
// Whole-word match that works for Devanagari too: JS `\b` only knows ASCII letters, so `\bपार्वती\b` never matched.
// A word edge = not next to a letter, combining mark (matras, virama, nukta) or digit.
const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const sayAs = (text) =>
  Object.entries(SAY).reduce(
    (t, [word, alias]) => t.replace(new RegExp(`(?<![\\p{L}\\p{M}\\p{N}])${reEsc(word)}(?![\\p{L}\\p{M}\\p{N}])`, "gu"), `<sub alias="${alias}">${word}</sub>`),
    text,
  );
// Azure reports an alias as its spoken words plus a stray '">Word' token; merge them back into the real word for the timings
const unAlias = (words) => {
  const out = [];
  for (const w of words) {
    const m = /">([^<]*)$/.exec(w.word);
    if (m) {
      const alias = Object.entries(SAY).find(([word]) => m[1].startsWith(word));
      const n = alias ? alias[1].split(/\s+/).length : 0;
      const first = n ? out.splice(out.length - n, n)[0] : null;
      out.push({ word: m[1], start: first ? first.start : w.start, end: w.end });
    } else out.push(w);
  }
  return out;
};
const ssmlFor = (who, line) => {
  const v = cast.voices[who];
  const lang = v.voice.split("-").slice(0, 2).join("-");
  const body = sayAs(esc(line.text)).replace(/\[\[([\d.]+)\]\]/g, (_, s) => `<break time="${Math.round(Number(s) * 1000)}ms"/>`);
  let inner = `<prosody rate="${pct(v.rate ?? 0)}" pitch="${pct(v.pitch ?? 0)}">${body}</prosody>`;
  // styleMap: voice one script style as another (e.g. { "sad": "friendly" }): the script keeps "sad" so the
  // characters still act sad, but the voice stays natural — a "sad" Azure style sounds slow and robotic
  const style = v.styleMap?.[line.style ?? ""] ?? line.style ?? v.style;
  // styledegrees: per-style strength, e.g. { "sad": 0.6 } — a strong "sad" makes some voices slow and robotic
  if (v.styles && style) inner = `<mstts:express-as style="${style}" styledegree="${v.styledegrees?.[style] ?? v.styledegree ?? 1.3}">${inner}</mstts:express-as>`;
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="${lang}"><voice name="${v.voice}">${inner}</voice></speak>`;
};

// ---------- synthesis (cached) ----------

const SR = 48000;
const config = sdk.SpeechConfig.fromSubscription(process.env.AZURE_SPEECH_KEY, process.env.AZURE_SPEECH_REGION);
config.speechSynthesisOutputFormat = sdk.SpeechSynthesisOutputFormat.Riff48Khz16BitMonoPcm;

const pcmOf = (wav) => {
  let o = 12;
  while (o < wav.length) {
    const id = wav.toString("ascii", o, o + 4);
    const size = wav.readUInt32LE(o + 4);
    if (id === "data") return wav.subarray(o + 8, o + 8 + size);
    o += 8 + size + (size % 2);
  }
  throw new Error("no data chunk");
};

// Trim leading/trailing near-silence so the gaps between lines are ours, not Azure's
const trim = (pcm, words) => {
  const n = pcm.length / 2;
  const loud = (i) => Math.abs(pcm.readInt16LE(i * 2)) > 300;
  let a = 0;
  while (a < n && !loud(a)) a++;
  let b = n - 1;
  while (b > a && !loud(b)) b--;
  a = Math.max(0, a - Math.round(0.03 * SR));
  b = Math.min(n - 1, b + Math.round(0.08 * SR));
  const off = a / SR;
  return { pcm: pcm.subarray(a * 2, (b + 1) * 2), words: words.map((w) => ({ ...w, start: Math.max(0, w.start - off), end: Math.max(0, w.end - off) })) };
};

let synthCount = 0;
const speak = async (ssml) => {
  const key = crypto.createHash("sha1").update(ssml).digest("hex").slice(0, 16);
  const wavFile = path.join(cacheDir, `${key}.wav`);
  const jsonFile = path.join(cacheDir, `${key}.json`);
  if (fs.existsSync(wavFile) && fs.existsSync(jsonFile)) return { pcm: fs.readFileSync(wavFile), words: unAlias(JSON.parse(fs.readFileSync(jsonFile, "utf8"))) };
  for (let attempt = 1; ; attempt++) {
    const synth = new sdk.SpeechSynthesizer(config, null);
    const words = [];
    synth.wordBoundary = (_, e) => {
      const start = e.audioOffset / 1e7;
      if (e.boundaryType === sdk.SpeechSynthesisBoundaryType.Punctuation) {
        if (words.length) words.at(-1).word += e.text;
      } else if (e.boundaryType === sdk.SpeechSynthesisBoundaryType.Word) {
        words.push({ word: e.text, start, end: start + e.duration / 1e7 });
      }
    };
    const result = await new Promise((res, rej) => synth.speakSsmlAsync(ssml, res, rej));
    synth.close();
    if (result.reason === sdk.ResultReason.SynthesizingAudioCompleted) {
      const out = trim(pcmOf(Buffer.from(result.audioData)), words);
      fs.writeFileSync(wavFile, out.pcm);
      fs.writeFileSync(jsonFile, JSON.stringify(out.words));
      synthCount++;
      return { ...out, words: unAlias(out.words) };
    }
    const err = sdk.CancellationDetails.fromResult(result).errorDetails;
    if (attempt >= 4) throw new Error(`Azure: ${err}`);
    console.log(`  retry ${attempt} (${err.slice(0, 80)})`);
    await new Promise((r) => setTimeout(r, 4000 * attempt));
  }
};

const toFloat = (pcm) => {
  const f = new Float32Array(pcm.length / 2);
  for (let i = 0; i < f.length; i++) f[i] = pcm.readInt16LE(i * 2) / 32768;
  return f;
};
const peakOf = (f) => f.reduce((m, x) => Math.max(m, Math.abs(x)), 1e-6);

// An animal line: one library sound per word, rotating through the variants
const SFX_DIR = path.join(root, "sfx"); // the shared library (every project's public/sfx is a junction to it)
const sfxTurn = {};
const decode = (file) => {
  const r = spawnSync("ffmpeg", ["-loglevel", "error", "-i", file, "-f", "s16le", "-ac", "1", "-ar", String(SR), "-"], { maxBuffer: 1 << 28 });
  if (r.status !== 0) throw new Error(`ffmpeg could not read ${file}: ${r.stderr}`);
  return toFloat(r.stdout);
};
const renderSfx = (line, v) => {
  const style = line.style ?? v.default ?? Object.keys(v.sfx)[0];
  const base = v.sfx[style];
  if (!base) throw new Error(`${line.speaker}: no sound for style "${style}"`);
  const n = Math.max(1, (line.text.replace(/\[\[[\d.]+\]\]/g, "").match(/[A-Za-z']+/g) ?? []).length);
  const tokens = line.text.replace(/\[\[[\d.]+\]\]/g, "").match(/[A-Za-z']+[^A-Za-z']*/g) ?? ["Honk"];
  const chunks = [];
  const words = [];
  let at = 0;
  for (let i = 0; i < n; i++) {
    const k = (sfxTurn[base] = (sfxTurn[base] ?? -1) + 1) % (v.variants ?? 1);
    const f = decode(path.join(SFX_DIR, `${base}${k ? k : ""}.mp3`));
    words.push({ word: tokens[i]?.trim() ?? "Honk", start: at, end: at + f.length / SR });
    chunks.push(f);
    at += f.length / SR;
    if (i < n - 1) {
      const gap = new Float32Array(Math.round((v.gap ?? 0.1) * SR));
      chunks.push(gap);
      at += gap.length / SR;
    }
  }
  const out = new Float32Array(chunks.reduce((a, c) => a + c.length, 0));
  let o = 0;
  for (const c of chunks) {
    out.set(c, o);
    o += c.length;
  }
  const g = (0.7 * (v.gain ?? 1)) / peakOf(out);
  return { samples: out.map((x) => x * g), words };
};

// One line → float samples (groups: each member's take, slightly staggered, mixed)
const render = async (line) => {
  if (cast.voices[line.speaker]?.sfx) return renderSfx(line, cast.voices[line.speaker]);
  const members = cast.groups?.[line.speaker];
  if (!members) {
    const { pcm, words } = await speak(ssmlFor(line.speaker, line));
    const f = toFloat(pcm);
    const g = 0.7 / peakOf(f); // every character at the same peak level
    return { samples: f.map((x) => x * g), words };
  }
  const takes = [];
  for (const who of members) takes.push(await speak(ssmlFor(who, { ...line, style: cast.voices[who].styles ? line.style : undefined })));
  const offs = takes.map((_, i) => Math.round((i * 0.025 + (i % 2) * 0.015) * SR));
  const len = Math.max(...takes.map((tk, i) => tk.pcm.length / 2 + offs[i]));
  const mix = new Float32Array(len);
  takes.forEach((tk, i) => {
    const f = toFloat(tk.pcm);
    const g = 1 / peakOf(f);
    for (let j = 0; j < f.length; j++) mix[j + offs[i]] += f[j] * g;
  });
  const g = 0.7 / peakOf(mix);
  return { samples: mix.map((x) => x * g), words: takes[0].words };
};

// ---------- assemble ----------

const parts = [];
let clock = GAP.lead;
parts.push(new Float32Array(Math.round(GAP.lead * SR)));
const outLines = [];
const sections = [];
let prev = null;
for (const [i, line] of lines.entries()) {
  if (prev) {
    // A pause at the very END of a line ("Your turn! [[2.0]]") is trimmed away with Azure's trailing silence,
    // so it is added to the gap after the line instead (kids' join-in pauses; lost in Story 7 before this fix).
    const tailPause = Number(prev.text.match(/\[\[([\d.]+)\]\]\s*$/)?.[1] ?? 0);
    const gap = tailPause + (line.sectionNo !== prev.sectionNo ? GAP.section : line.speaker === prev.speaker ? GAP.sameSpeaker : GAP.line);
    parts.push(new Float32Array(Math.round(gap * SR)));
    clock += gap;
  }
  if (!prev || line.sectionNo !== prev.sectionNo) {
    if (sections.length) sections.at(-1).end = +(clock - GAP.section / 2).toFixed(3);
    sections.push({ n: line.sectionNo, title: line.section, start: +(prev ? clock - GAP.section / 2 : 0).toFixed(3) });
  }
  process.stdout.write(`[${i + 1}/${lines.length}] ${line.speaker.padEnd(11)} ${line.text.slice(0, 48)} ... `);
  const { samples, words: rawWords } = await render(line);
  const dur = samples.length / SR;
  // Azure's HD voices sometimes report the last word(s) of a line with zero length or starting after the audio
  // ends (the words ARE spoken; checked with tools/vo-verify.mjs, Story 10). Spread those words over the time
  // between the last good word and the end of the line so captions and lip sync stay right.
  const words = rawWords.map((w) => ({ ...w, end: Math.min(w.end, dur - 0.01) }));
  let firstBad = words.findIndex((w, k) => w.end - w.start <= 0.001 || w.start >= dur - 0.02 || (k > 0 && w.start < words[k - 1].start));
  if (firstBad >= 0) {
    const from = firstBad > 0 ? Math.min(words[firstBad - 1].end, dur - 0.05 * (words.length - firstBad)) : 0;
    if (firstBad > 0) words[firstBad - 1].end = Math.min(words[firstBad - 1].end, from);
    const step = Math.max(0.05, (dur - 0.06 - from) / (words.length - firstBad));
    for (let k = firstBad; k < words.length; k++) {
      words[k].start = from + (k - firstBad) * step;
      words[k].end = words[k].start + step * 0.9;
    }
  }
  parts.push(samples);
  outLines.push({
    id: i,
    section: line.sectionNo,
    speaker: line.speaker,
    style: line.style ?? null,
    text: line.text.replace(/\[\[[\d.]+\]\]\s*/g, ""),
    start: +clock.toFixed(3),
    end: +(clock + dur).toFixed(3),
    words: words.map((w) => ({ w: w.word, s: +(clock + w.start).toFixed(3), e: +(clock + w.end).toFixed(3) })),
  });
  console.log(`${dur.toFixed(1)}s`);
  clock += dur;
  prev = line;
}
parts.push(new Float32Array(Math.round(GAP.tail * SR)));
clock += GAP.tail;
sections.at(-1).end = +clock.toFixed(3);

const total = parts.reduce((a, p) => a + p.length, 0);
const pcm = Buffer.alloc(total * 2);
let o = 0;
for (const p of parts) for (const x of p) pcm.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(x * 32767))), (o++) * 2);

const header = Buffer.alloc(44);
header.write("RIFF", 0);
header.writeUInt32LE(36 + pcm.length, 4);
header.write("WAVEfmt ", 8);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20);
header.writeUInt16LE(1, 22);
header.writeUInt32LE(SR, 24);
header.writeUInt32LE(SR * 2, 28);
header.writeUInt16LE(2, 32);
header.writeUInt16LE(16, 34);
header.write("data", 36);
header.writeUInt32LE(pcm.length, 40);
const wavFile = mediaFile(path.join(dir, "voiceover.wav"));
fs.writeFileSync(wavFile, Buffer.concat([header, pcm]));
fs.writeFileSync(path.join(dir, "voiceover.json"), JSON.stringify({ duration: +clock.toFixed(3), sections, lines: outLines }, null, 1));

const ts = (s) => {
  const ms = Math.round(s * 1000);
  const q = (v, w = 2) => String(v).padStart(w, "0");
  return `${q(Math.floor(ms / 3600000))}:${q(Math.floor(ms / 60000) % 60)}:${q(Math.floor(ms / 1000) % 60)},${q(ms % 1000, 3)}`;
};
const label = (sp) => (sp === "NARRATOR" ? "" : `${sp[0]}${sp.slice(1).toLowerCase()}: `);
fs.writeFileSync(path.join(dir, "voiceover.srt"), outLines.map((l, i) => `${i + 1}\n${ts(l.start)} --> ${ts(l.end)}\n${label(l.speaker)}${l.text}\n`).join("\n"));

console.log(`\nsaved ${path.relative(process.cwd(), wavFile)} ${Math.floor(Math.round(clock) / 60)}:${String(Math.round(clock) % 60).padStart(2, "0")}  (${outLines.length} lines, ${synthCount} newly synthesised)`);
