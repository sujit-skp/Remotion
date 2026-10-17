// Story .txt -> one expressive Azure voiceover, saved next to the story.
//
//   node ../tools/voiceover.mjs "Stories/story1/  (run from CucuAdventures)  01 जब दो महा-देवता युद्ध में उतर गए.txt"
//
// Writes into the story's folder:
//   voiceover.wav   48 kHz 16-bit PCM (uncompressed)
//   voiceover.json  paragraphs (section, start, end, text) + word timings, for animation sync
//   voiceover.srt   sentence subtitles
//
// Story format: first line = title, lines starting with "(" = section headings (not spoken),
// other lines = paragraphs. Section mood is picked from the heading text (see MOODS).

import fs from "node:fs";
import path from "node:path";
import { mediaFile } from "./media-path.mjs"; // voiceover.wav -> <story>/media/audio/
import sdk from "microsoft-cognitiveservices-speech-sdk";

const root = path.resolve(import.meta.dirname, ".."); // the Remotion repo
// keys live in Remotion/.env (git-ignored); CucuAdventures/.env is the old location
const envFile = [path.join(root, ".env"), path.join(root, "CucuAdventures", ".env")].find((f) => fs.existsSync(f));
if (envFile) process.loadEnvFile(envFile);

const VOICE = "hi-IN-MadhurNeural";
const BASE = { rate: -8, pitch: -4 }; // the "madhur-deep" narrator

// Per-section delivery, as offsets on top of BASE (percent)
const MOODS = [
  { match: /प्रस्तावना|हुक/, rate: -4, pitch: 0, volume: 0 }, // hook: measured, mysterious
  { match: /प्रेम|सपना/, rate: -6, pitch: 1, volume: -8 }, // romance: softer, slower
  { match: /महायुद्ध|टकराव|अस्त्र/, rate: 5, pitch: -1, volume: 10 }, // battle: driving, forceful
  { match: /कॉल/, rate: 3, pitch: 2, volume: 0 }, // call to action: warm, direct
  { match: /निष्कर्ष|एकता/, rate: -6, pitch: 0, volume: -4 }, // conclusion: calm, reflective
];

// Spoken lines (quotes longer than this many chars), styled by speaker in order of appearance
const DIALOGUE_MIN = 25;
const SPEAKERS = [
  { who: "बाणासुर", rate: 0, pitch: -6, volume: 12 }, // arrogant, heavy
  { who: "शिव", rate: -10, pitch: -4, volume: -4 }, // knowing, unhurried
  { who: "उषा", rate: -8, pitch: 4, volume: -12 }, // shy, hushed
  { who: "शिव (विनती)", rate: -10, pitch: -2, volume: 0 }, // pleading
  { who: "कृष्ण", rate: -8, pitch: 0, volume: 0 }, // gentle, smiling
];

const FIXES = { vieillesse: "बुढ़ापे" };
const DRAMATIC = /(पाशुपतास्त्र|सुदर्शन चक्र|माहेश्वर-ज्वर|नारायणास्त्र)/g; // short pause before these

const GAP = { title: 1.3, paragraph: 0.75, section: 1.5, lead: 0.5, tail: 1.5 };

const storyPath = path.resolve(process.argv[2] ?? "");
if (!fs.existsSync(storyPath)) throw new Error(`story not found: ${storyPath}`);
const outDir = path.dirname(storyPath);

// ---------- parse ----------

const lines = fs.readFileSync(storyPath, "utf8").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
const paras = [];
let section = "शीर्षक";
lines.forEach((l, i) => {
  if (l.startsWith("(")) {
    section = l.replace(/[()]/g, "").trim();
    paras.push({ heading: true, section });
    return;
  }
  let text = l;
  for (const [a, b] of Object.entries(FIXES)) text = text.replaceAll(a, b);
  paras.push({ section, text, title: i === 0 });
});

// ---------- SSML ----------

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pct = (n) => `${n >= 0 ? "+" : ""}${n}%`;
const prosody = (txt, p) =>
  `<prosody rate="${pct(BASE.rate + (p.rate ?? 0))}" pitch="${pct(BASE.pitch + (p.pitch ?? 0))}" volume="${pct(p.volume ?? 0)}">${txt}</prosody>`;

let speakerIdx = 0;
const toSsml = (p) => {
  const mood = MOODS.find((m) => m.match.test(p.section)) ?? {};
  const parts = p.text.split(/("[^"]+")/).filter(Boolean);
  const body = parts
    .map((part) => {
      const isLine = part.startsWith('"') && part.length > DIALOGUE_MIN;
      let txt = esc(part).replace(DRAMATIC, '<break time="350ms"/>$1');
      if (!isLine) return prosody(txt, mood);
      const sp = SPEAKERS[speakerIdx++] ?? {};
      txt = txt.replace(/^"|"$/g, "");
      return `<break time="250ms"/>${prosody(txt, sp)}<break time="250ms"/>`;
    })
    .join("");
  const title = p.title ? prosody(esc(p.text), { rate: -6, pitch: -2 }) : null;
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="hi-IN"><voice name="${VOICE}">${title ?? body}</voice></speak>`;
};

// ---------- synthesis ----------

const config = sdk.SpeechConfig.fromSubscription(process.env.AZURE_SPEECH_KEY, process.env.AZURE_SPEECH_REGION);
config.speechSynthesisOutputFormat = sdk.SpeechSynthesisOutputFormat.Riff48Khz16BitMonoPcm;

const pcmOf = (wav) => {
  // walk RIFF chunks to the "data" chunk
  let o = 12;
  while (o < wav.length) {
    const id = wav.toString("ascii", o, o + 4);
    const size = wav.readUInt32LE(o + 4);
    if (id === "data") return wav.subarray(o + 8, o + 8 + size);
    o += 8 + size + (size % 2);
  }
  throw new Error("no data chunk");
};

const speak = async (ssml) => {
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
    if (result.reason === sdk.ResultReason.SynthesizingAudioCompleted) return { pcm: pcmOf(Buffer.from(result.audioData)), words };
    const err = sdk.CancellationDetails.fromResult(result).errorDetails;
    if (attempt >= 4) throw new Error(`Azure: ${err}`);
    console.log(`  retry ${attempt} (${err.slice(0, 80)})`);
    await new Promise((r) => setTimeout(r, 4000 * attempt));
  }
};

const SR = 48000;
const silence = (sec) => Buffer.alloc(Math.round(sec * SR) * 2);

const chunks = [silence(GAP.lead)];
let clock = GAP.lead;
const outParas = [];
const allWords = [];
let pendingGap = 0;

const spoken = paras.filter((p) => !p.heading).length;
let n = 0;
for (const p of paras) {
  if (p.heading) {
    pendingGap = GAP.section;
    continue;
  }
  if (pendingGap) {
    chunks.push(silence(pendingGap));
    clock += pendingGap;
  }
  n++;
  process.stdout.write(`[${n}/${spoken}] ${p.section.slice(0, 30)} ... `);
  const { pcm, words } = await speak(toSsml(p));
  const dur = pcm.length / 2 / SR;
  chunks.push(pcm);
  outParas.push({ section: p.section, start: +clock.toFixed(3), end: +(clock + dur).toFixed(3), text: p.text });
  for (const w of words) allWords.push({ word: w.word, start: +(clock + w.start).toFixed(3), end: +(clock + w.end).toFixed(3) });
  console.log(`${dur.toFixed(1)}s`);
  clock += dur;
  pendingGap = p.title ? GAP.title : GAP.paragraph;
}
chunks.push(silence(GAP.tail));
clock += GAP.tail;

// ---------- write ----------

const pcm = Buffer.concat(chunks);
// normalise to -1 dBFS peak so the louder battle sections never clip
let peak = 1;
for (let i = 0; i < pcm.length; i += 2) peak = Math.max(peak, Math.abs(pcm.readInt16LE(i)));
const gain = (32767 * 10 ** (-1 / 20)) / peak;
for (let i = 0; i < pcm.length; i += 2) pcm.writeInt16LE(Math.max(-32768, Math.min(32767, Math.round(pcm.readInt16LE(i) * gain))), i);
const header = Buffer.alloc(44);
header.write("RIFF", 0);
header.writeUInt32LE(36 + pcm.length, 4);
header.write("WAVE", 8);
header.write("fmt ", 12);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20); // PCM
header.writeUInt16LE(1, 22); // mono
header.writeUInt32LE(SR, 24);
header.writeUInt32LE(SR * 2, 28);
header.writeUInt16LE(2, 32);
header.writeUInt16LE(16, 34);
header.write("data", 36);
header.writeUInt32LE(pcm.length, 40);
const wavFile = mediaFile(path.join(outDir, "voiceover.wav"));
fs.writeFileSync(wavFile, Buffer.concat([header, pcm]));

fs.writeFileSync(
  path.join(outDir, "voiceover.json"),
  JSON.stringify({ voice: VOICE, base: BASE, duration: +clock.toFixed(3), paragraphs: outParas, words: allWords }, null, 1),
);

const ts = (s) => {
  const ms = Math.round(s * 1000);
  const q = (v, w = 2) => String(v).padStart(w, "0");
  return `${q(Math.floor(ms / 3600000))}:${q(Math.floor(ms / 60000) % 60)}:${q(Math.floor(ms / 1000) % 60)},${q(ms % 1000, 3)}`;
};
const cues = [];
let g = [];
for (const w of allWords) {
  g.push(w);
  const gapNext = allWords[allWords.indexOf(w) + 1]?.start - w.end > 0.6;
  if (/[।.!?,;]$/.test(w.word) && g.length >= 4 || /[।.!?]$/.test(w.word) || g.length >= 9 || gapNext) {
    cues.push(g);
    g = [];
  }
}
if (g.length) cues.push(g);
fs.writeFileSync(
  path.join(outDir, "voiceover.srt"),
  cues.map((c, i) => `${i + 1}\n${ts(c[0].start)} --> ${ts(c.at(-1).end)}\n${c.map((w) => w.word).join(" ")}\n`).join("\n"),
);

const m = Math.floor(clock / 60);
console.log(`\nsaved ${path.relative(process.cwd(), wavFile)} ${m}:${String(Math.round(clock % 60)).padStart(2, "0")}  (${allWords.length} words, ${cues.length} subtitles)`);
