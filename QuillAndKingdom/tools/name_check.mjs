// Check how the narrator says foreign names BEFORE a voiceover.
//   node QuillAndKingdom/tools/name_check.mjs <candidates.json> <out folder> [locale=nb-NO] [native voice=nb-NO-FinnNeural]
// candidates.json: { "Sønsteby": ["Sunstebee", "Sern steh bee"], ... }; the plain spelling is always tried too.
// Every version is spoken by Andrew HD and by a native Azure voice, then Azure's pronunciation assessment for that language
// compares it with the real name. Prints, per name, the versions from closest to furthest (100 = native) and what a native
// listener would write down. A guide only: listen to the winner inside a sentence before the whole voiceover.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import sdk from "microsoft-cognitiveservices-speech-sdk";
process.loadEnvFile(path.resolve(import.meta.dirname, "..", "..", ".env"));
const [cand, out, locale = "nb-NO", native = "nb-NO-FinnNeural"] = process.argv.slice(2);
const list = JSON.parse(fs.readFileSync(cand, "utf8"));
fs.mkdirSync(out, { recursive: true });
const cfg = () => sdk.SpeechConfig.fromSubscription(process.env.AZURE_SPEECH_KEY, process.env.AZURE_SPEECH_REGION);
const esc = (s) => s.replace(/&/g, "&amp;");
const again = async (fn) => { for (let i = 0; ; i++) try { return await fn(); } catch (e) { if (i > 5) throw e; await new Promise((r) => setTimeout(r, 4000 * (i + 1))); } };
const speak = (...a) => again(() => speak1(...a));
const speak1 = async (voice, text, file) => {
  if (fs.existsSync(file)) return fs.readFileSync(file);
  const c = cfg(); c.speechSynthesisOutputFormat = sdk.SpeechSynthesisOutputFormat.Riff48Khz16BitMonoPcm;
  const s = new sdk.SpeechSynthesizer(c, null);
  const r = await new Promise((a, b) => s.speakSsmlAsync(`<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${voice.slice(0, 5)}"><voice name="${voice}">${esc(text)}.</voice></speak>`, a, b));
  s.close();
  if (!r.audioData?.byteLength) throw new Error(r.errorDetails);
  fs.writeFileSync(file, Buffer.from(r.audioData));
  return fs.readFileSync(file);
};
const hear = async (file, ref) => {
  const wav = spawnSync("ffmpeg", ["-loglevel", "error", "-i", file, "-af", "apad=pad_dur=0.6", "-ac", "1", "-ar", "16000", "-f", "wav", "-"], { maxBuffer: 1 << 26 }).stdout;
  const once = (assess) => again(async () => {
    const c = cfg(); c.speechRecognitionLanguage = locale;
    const rec = new sdk.SpeechRecognizer(c, sdk.AudioConfig.fromWavFileInput(wav));
    if (assess) new sdk.PronunciationAssessmentConfig(ref, sdk.PronunciationAssessmentGradingSystem.HundredMark, sdk.PronunciationAssessmentGranularity.Phoneme, false).applyTo(rec);
    const r = await new Promise((a, b) => rec.recognizeOnceAsync(a, b)); rec.close();
    if (r.reason === sdk.ResultReason.Canceled) throw new Error("canceled " + r.errorDetails);
    await new Promise((x) => setTimeout(x, 300));
    return r;
  });
  const free = await once(false), a = await once(true);
  let acc = NaN; try { acc = sdk.PronunciationAssessmentResult.fromResult(a).accuracyScore; } catch {}
  return { acc, free: free.text ?? "-" };
};
const slug = (s) => s.replace(/[^\p{L}\p{N}]+/gu, "_");
for (const [name, tries] of Object.entries(list)) {
  const rows = [];
  const nf = path.join(out, `${slug(name)}__native.wav`);
  await speak(native, name, nf);
  const n = await hear(nf, name);
  for (const t of [...new Set([name, ...tries])]) {
    const f = path.join(out, `${slug(name)}__${slug(t)}.wav`);
    try { await speak("en-US-Andrew:DragonHDLatestNeural", t, f); rows.push({ t, ...(await hear(f, name)) }); } catch (e) { rows.push({ t, acc: NaN, free: "ERR " + String(e).slice(0, 80) }); }
  }
  rows.sort((a, b) => (b.acc || 0) - (a.acc || 0));
  console.log(`${name}  [native ${n.acc} "${n.free}"]  ` + rows.map((r) => `${r.t} = ${r.acc} "${r.free}"`).join("  |  "));
}
