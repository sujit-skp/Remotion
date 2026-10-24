// ElevenLabs voiceover tool for DevKathaHQ stories.
// Runs multi-voice synthesis using ElevenLabs API (with-timestamps, pcm_48000), caches per-line in vo-cache/.
// Usage: node DevKathaHQ/tools/cast_eleven.mjs "DevKathaHQ/Stories/<story>/script.txt"

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { mediaFile } from "../../tools/media-path.mjs";

const root = path.resolve(import.meta.dirname, "../..");
const envFile = [path.join(root, ".env"), path.join(root, "CucuAdventures", ".env")].find((f) => fs.existsSync(f));
if (envFile) process.loadEnvFile(envFile);

const scriptPath = path.resolve(process.argv[2] ?? "");
if (!fs.existsSync(scriptPath)) throw new Error(`script not found: ${scriptPath}`);
const dir = path.dirname(scriptPath);
const cast = JSON.parse(fs.readFileSync(path.join(dir, "cast.json"), "utf8"));
const GAP = { line: 0.30, sameSpeaker: 0.22, section: 0.45, lead: 0.8, tail: 3.0, ...cast.gaps };
const cacheDir = path.join(dir, "vo-cache");
fs.mkdirSync(cacheDir, { recursive: true });

const apiKey = process.env[cast.key_var ?? "ELEVENLABS_API_KEY2"] || process.env.ELEVENLABS_API_KEY2 || process.env.ELEVENLABS_API_KEY;
if (!apiKey) throw new Error("ElevenLabs API key missing in .env");

// ---------- parse script ----------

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
  const m = l.match(/^([A-Z][A-Z_]*?)\s*(?:\(([^)]+)\))?\s*:\s*(.+)$/);
  if (!m || !sectionNo) continue;
  const speaker = m[1].trim();
  if (!cast.voices[speaker]) throw new Error(`no voice for ${speaker} in cast.json`);
  lines.push({ section, sectionNo, speaker, style: m[2]?.trim(), text: m[3].trim() });
}

// ---------- audio helpers ----------

const SR = 48000;

const pcmOf = (buf) => buf;

// Trim silence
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
  const trimmedPcm = pcm.subarray(a * 2, (b + 1) * 2);
  const trimmedWords = words
    .map((w) => ({ ...w, start: Math.max(0, w.start - off), end: Math.max(0, w.end - off) }))
    .filter((w) => w.end > 0);
  return { pcm: trimmedPcm, words: trimmedWords };
};

const toFloat = (pcm) => {
  const f = new Float32Array(pcm.length / 2);
  for (let i = 0; i < f.length; i++) f[i] = pcm.readInt16LE(i * 2) / 32768;
  return f;
};

const peakOf = (f) => f.reduce((m, x) => Math.max(m, Math.abs(x)), 1e-6);

// ---------- synthesis (cached) ----------

let synthCount = 0;

const speakLine = async (line) => {
  const vConfig = cast.voices[line.speaker];
  const voiceId = vConfig.voice;
  const modelId = cast.model_id ?? "eleven_multilingual_v2";

  // clean text of pause tags for synthesis if any
  const cleanText = line.text.replace(/\[\[[\d.]+\]\]/g, " ").trim();
  const cacheKey = crypto
    .createHash("sha1")
    .update(`${voiceId}:${modelId}:${cleanText}:${JSON.stringify(vConfig)}`)
    .digest("hex")
    .slice(0, 16);

  const pcmFile = path.join(cacheDir, `${cacheKey}.pcm`);
  const jsonFile = path.join(cacheDir, `${cacheKey}.json`);

  if (fs.existsSync(pcmFile) && fs.existsSync(jsonFile)) {
    return {
      pcm: fs.readFileSync(pcmFile),
      words: JSON.parse(fs.readFileSync(jsonFile, "utf8")),
    };
  }

  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}/with-timestamps?output_format=pcm_48000`, {
        method: "POST",
        headers: {
          "xi-api-key": apiKey,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          text: cleanText,
          model_id: modelId,
          voice_settings: {
            stability: vConfig.stability ?? 0.5,
            similarity_boost: 0.8,
            style: vConfig.style ?? 0.25,
            use_speaker_boost: true,
            speed: vConfig.speed ?? 1.0,
          },
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(`HTTP ${res.status}: ${errText}`);
      }

      const data = await res.json();
      const rawPcm = Buffer.from(data.audio_base64, "base64");

      // Character alignment -> word timings
      const a = data.alignment;
      const words = [];
      let cur = null;
      a.characters.forEach((ch, idx) => {
        if (/\s/.test(ch)) {
          if (cur) words.push(cur);
          cur = null;
          return;
        }
        if (!cur) cur = { word: "", start: a.character_start_times_seconds[idx], end: 0 };
        cur.word += ch;
        cur.end = a.character_end_times_seconds[idx];
      });
      if (cur) words.push(cur);

      const trimmed = trim(rawPcm, words);
      fs.writeFileSync(pcmFile, trimmed.pcm);
      fs.writeFileSync(jsonFile, JSON.stringify(trimmed.words));
      synthCount++;

      // Small delay between API calls to avoid rate limits
      await new Promise((r) => setTimeout(r, 250));

      return trimmed;
    } catch (err) {
      if (attempt >= 4) throw err;
      console.log(`\n  retry ${attempt} (${err.message.slice(0, 100)})`);
      await new Promise((r) => setTimeout(r, 3000 * attempt));
    }
  }
};

const renderLine = async (line) => {
  const { pcm, words } = await speakLine(line);
  const f = toFloat(pcm);
  const g = 0.72 / peakOf(f); // Level matching
  return { samples: f.map((x) => x * g), words };
};

// ---------- assemble ----------

console.log(`\nSynthesising ${lines.length} lines with ElevenLabs...\n`);

const parts = [];
let clock = GAP.lead;
parts.push(new Float32Array(Math.round(GAP.lead * SR)));
const outLines = [];
const sections = [];
let prev = null;

for (const [i, line] of lines.entries()) {
  if (prev) {
    const gap = line.sectionNo !== prev.sectionNo ? GAP.section : line.speaker === prev.speaker ? GAP.sameSpeaker : GAP.line;
    parts.push(new Float32Array(Math.round(gap * SR)));
    clock += gap;
  }
  if (!prev || line.sectionNo !== prev.sectionNo) {
    if (sections.length) sections.at(-1).end = +(clock - GAP.section / 2).toFixed(3);
    sections.push({ n: line.sectionNo, title: line.section, start: +(prev ? clock - GAP.section / 2 : 0).toFixed(3) });
  }

  process.stdout.write(`[${i + 1}/${lines.length}] ${line.speaker.padEnd(11)} ${line.text.slice(0, 48)} ... `);
  const { samples, words } = await renderLine(line);
  const dur = samples.length / SR;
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
const pcmOut = Buffer.alloc(total * 2);
let o = 0;
for (const p of parts) {
  for (const x of p) {
    pcmOut.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(x * 32767))), (o++) * 2);
  }
}

const header = Buffer.alloc(44);
header.write("RIFF", 0);
header.writeUInt32LE(36 + pcmOut.length, 4);
header.write("WAVEfmt ", 8);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20);
header.writeUInt16LE(1, 22);
header.writeUInt32LE(SR, 24);
header.writeUInt32LE(SR * 2, 28);
header.writeUInt16LE(2, 32);
header.writeUInt16LE(16, 34);
header.write("data", 36);
header.writeUInt32LE(pcmOut.length, 40);

const wavFile = mediaFile(path.join(dir, "voiceover.wav"));
fs.writeFileSync(wavFile, Buffer.concat([header, pcmOut]));
fs.writeFileSync(path.join(dir, "voiceover.json"), JSON.stringify({ duration: +clock.toFixed(3), sections, lines: outLines }, null, 1));

const ts = (s) => {
  const ms = Math.round(s * 1000);
  const q = (v, w = 2) => String(v).padStart(w, "0");
  return `${q(Math.floor(ms / 3600000))}:${q(Math.floor(ms / 60000) % 60)}:${q(Math.floor(ms / 1000) % 60)},${q(ms % 1000, 3)}`;
};
const label = (sp) => (sp === "NARRATOR" ? "" : `${sp[0]}${sp.slice(1).toLowerCase()}: `);
fs.writeFileSync(path.join(dir, "voiceover.srt"), outLines.map((l, i) => `${i + 1}\n${ts(l.start)} --> ${ts(l.end)}\n${label(l.speaker)}${l.text}\n`).join("\n"));

console.log(`\nsaved ${path.relative(process.cwd(), wavFile)} ${Math.floor(Math.round(clock) / 60)}:${String(Math.round(clock) % 60).padStart(2, "0")}  (${outLines.length} lines, ${synthCount} newly synthesised)`);
