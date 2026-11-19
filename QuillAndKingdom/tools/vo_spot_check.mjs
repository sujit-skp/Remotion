// Speech-to-text spot check for a single-narrator voiceover (tools/tts.mjs output).
//   node QuillAndKingdom/tools/vo_spot_check.mjs "<story folder>" <spots.json>
// spots.json: [{start, end, text}] (seconds in media/audio/voiceover.wav). Prints what Azure heard in each window
// and which script words were not heard, so "zero-length" timing words can be proven present (or missing).
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import sdk from "microsoft-cognitiveservices-speech-sdk";

const root = path.resolve(import.meta.dirname, "..", "..");
process.loadEnvFile(path.join(root, ".env"));
const dir = path.resolve(process.argv[2]);
const spots = JSON.parse(fs.readFileSync(path.resolve(process.argv[3]), "utf8"));
const wav = path.join(dir, "media", "audio", "voiceover.wav");
const config = sdk.SpeechConfig.fromSubscription(process.env.AZURE_SPEECH_KEY, process.env.AZURE_SPEECH_REGION);
config.speechRecognitionLanguage = "en-US";
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(Boolean);
let bad = 0;
for (const s of spots) {
  const r = spawnSync("ffmpeg", ["-loglevel", "error", "-ss", String(Math.max(0, s.start - 0.1)), "-to", String(s.end + 0.6), "-i", wav, "-ac", "1", "-ar", "16000", "-f", "wav", "-"], { maxBuffer: 1 << 26 });
  const rec = new sdk.SpeechRecognizer(config, sdk.AudioConfig.fromWavFileInput(r.stdout));
  const heard = await new Promise((res) => {
    let txt = "";
    rec.recognized = (_, e) => {
      if (e.result.reason === sdk.ResultReason.RecognizedSpeech) txt += " " + e.result.text;
    };
    rec.sessionStopped = () => res(txt.trim());
    rec.canceled = () => res(txt.trim());
    rec.startContinuousRecognitionAsync();
  });
  rec.close();
  const h = new Set(norm(heard));
  const want = norm(s.zero ?? s.text);
  const missing = want.filter((w) => !h.has(w) && !/^\d/.test(w));
  if (missing.length) bad++;
  console.log(`${s.start.toFixed(1)}s ${missing.length ? "MISSING " + missing.join(",") : "ok"} | heard: ${heard}`);
}
console.log(bad ? `${bad} spot(s) with missing words` : "all spots ok");
