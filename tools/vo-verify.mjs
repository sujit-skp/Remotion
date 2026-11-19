// Check that every word of chosen voiceover lines is really in the audio (Azure speech-to-text on each line's slice).
//   node tools/vo-verify.mjs "<story folder>" 0 90 148      (line ids; "all" = every line)
// Prints the script text, what was heard, and the words missing from what was heard.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import sdk from "microsoft-cognitiveservices-speech-sdk";

const root = path.resolve(import.meta.dirname, "..");
const envFile = [path.join(root, ".env"), path.join(root, "CucuAdventures", ".env")].find((f) => fs.existsSync(f));
if (envFile) process.loadEnvFile(envFile);
const dir = path.resolve(process.argv[2]);
const vo = JSON.parse(fs.readFileSync(path.join(dir, "voiceover.json"), "utf8"));
const wav = path.join(dir, "media", "audio", "voiceover.wav");
const ids = process.argv[3] === "all" ? vo.lines.map((l) => l.id) : process.argv.slice(3).map(Number);
const config = sdk.SpeechConfig.fromSubscription(process.env.AZURE_SPEECH_KEY, process.env.AZURE_SPEECH_REGION);
config.speechRecognitionLanguage = "en-US";
const norm = (s) => s.toLowerCase().replace(/[^a-z' ]/g, " ").split(/\s+/).filter(Boolean);
let bad = 0;
for (const id of ids) {
  const l = vo.lines[id];
  const r = spawnSync("ffmpeg", ["-loglevel", "error", "-ss", String(Math.max(0, l.start - 0.05)), "-to", String(l.end + 0.15), "-i", wav, "-ac", "1", "-ar", "16000", "-f", "wav", "-"], { maxBuffer: 1 << 26 });
  const audio = sdk.AudioConfig.fromWavFileInput(r.stdout);
  const rec = new sdk.SpeechRecognizer(config, audio);
  const heard = await new Promise((res) => {
    let txt = "";
    rec.recognized = (_, e) => { if (e.result.reason === sdk.ResultReason.RecognizedSpeech) txt += " " + e.result.text; };
    rec.sessionStopped = () => res(txt.trim());
    rec.canceled = () => res(txt.trim());
    rec.startContinuousRecognitionAsync();
  });
  rec.close();
  const want = norm(l.text);
  const got = new Set(norm(heard));
  const missing = want.filter((w) => !got.has(w));
  const tail = want.slice(-2).filter((w) => !got.has(w));
  if (tail.length) bad++;
  console.log(`[${id}] ${l.speaker} ${(l.end - l.start).toFixed(2)}s\n  script: ${l.text}\n  heard:  ${heard}\n  missing: ${missing.join(", ") || "-"}${tail.length ? "   <-- LINE END MISSING" : ""}`);
}
console.log(`\n${ids.length} lines checked, ${bad} with the last words missing`);
