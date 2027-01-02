// How a native listener hears each name INSIDE a voiced line (companion of name_check.mjs, which tests names alone).
//   node QuillAndKingdom/tools/name_check_line.mjs <line.wav> <line.json from tts.mjs> "Name one,Name two" [locale=nb-NO]
// Cuts every name out by its word timings, runs Azure's pronunciation assessment (100 = native) and prints what was heard. A guide only.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import sdk from "microsoft-cognitiveservices-speech-sdk";
process.loadEnvFile(path.resolve(import.meta.dirname, "..", "..", ".env"));
const [wavFile, json, names, locale = "nb-NO"] = process.argv.slice(2);
const W = JSON.parse(fs.readFileSync(json, "utf8")).words.flatMap((w) => w.word.split(/\s+/).map(() => w).map((x, i) => ({ ...x, word: w.word.split(/\s+/)[i] })));
const norm = (s) => s.replace(/[^\p{L}\p{N}-]/gu, "");
const hear = async (a, b, ref) => {
  const wav = spawnSync("ffmpeg", ["-loglevel", "error", "-ss", String(Math.max(0, a - 0.05)), "-to", String(b + 0.08), "-i", wavFile, "-af", "adelay=300,apad=pad_dur=0.7", "-ac", "1", "-ar", "16000", "-f", "wav", "-"], { maxBuffer: 1 << 26 }).stdout;
  const once = async (assess) => {
    for (let i = 0; i < 3; i++) {
      const c = sdk.SpeechConfig.fromSubscription(process.env.AZURE_SPEECH_KEY, process.env.AZURE_SPEECH_REGION); c.speechRecognitionLanguage = locale;
      const rec = new sdk.SpeechRecognizer(c, sdk.AudioConfig.fromWavFileInput(wav));
      if (assess) new sdk.PronunciationAssessmentConfig(ref, sdk.PronunciationAssessmentGradingSystem.HundredMark, sdk.PronunciationAssessmentGranularity.Phoneme, false).applyTo(rec);
      const r = await Promise.race([new Promise((x, y) => rec.recognizeOnceAsync(x, y)), new Promise((x) => setTimeout(() => x(null), 12000))]).catch(() => null); try { rec.close(); } catch {}
      if (r && r.reason !== sdk.ResultReason.Canceled) return r;
      await new Promise((x) => setTimeout(x, 1500 * (i + 1)));
    }
    return {};
  };
  const [free, as] = [await once(false), await once(true)];
  let acc = NaN; try { acc = sdk.PronunciationAssessmentResult.fromResult(as).accuracyScore; } catch {}
  return { acc, free: free.text ?? "-" };
};
const jobs = names.split(",").map((x) => {
  const [n, ref = n] = x.split("="); // "spoken spelling=real name" compares a try-out spelling with the real name
  const k = n.trim().split(/\s+/).map(norm);
  const i = W.findIndex((_, q) => k.every((x, r) => norm(W[q + r]?.word ?? "") === x));
  return { n: n.trim(), ref: ref.trim(), i, k };
});
const out = [];
await Promise.all(Array.from({ length: 4 }, async () => {
  for (let j; (j = jobs.shift()); ) out.push(j.i < 0 ? { ...j, acc: -1, free: "NOT FOUND" } : { ...j, t: W[j.i].start, ...(await hear(W[j.i].start, W[j.i + j.k.length - 1].end, j.ref)) });
}));
for (const r of out.sort((a, b) => (a.acc || 0) - (b.acc || 0))) console.log(`${String(r.acc).padStart(4)}  ${r.n}  (${r.t?.toFixed(1)} s)  heard: ${r.free}`);
process.exit(0);
