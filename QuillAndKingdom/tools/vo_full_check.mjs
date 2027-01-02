// Speech-to-text check of the WHOLE single-narrator voiceover, in n pieces at the same time (cut in pauses).
//   node QuillAndKingdom/tools/vo_full_check.mjs "<story folder>" [pieces=12]
// Prints every script word (or run of words) that was not heard, with its time. Names, numbers and sound-alikes show up too: read the list, don't count it.
import fs from "node:fs"; import path from "node:path"; import { spawnSync } from "node:child_process"; import sdk from "microsoft-cognitiveservices-speech-sdk";
process.loadEnvFile(path.resolve(import.meta.dirname, "..", "..", ".env"));
const dir = path.resolve(process.argv[2]), n = Number(process.argv[3] ?? 12), W = JSON.parse(fs.readFileSync(path.join(dir, "voiceover.json"), "utf8")).words, wav = path.join(dir, "media/audio/voiceover.raw.wav"), src = fs.existsSync(wav) ? wav : path.join(dir, "media/audio/voiceover.wav");
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[^a-z0-9' ]/g, "").trim();
const cuts = [0]; for (let k = 1; k < n; k++) { const t = (W.at(-1).end * k) / n; let b = 1; for (let i = 1; i < W.length; i++) if (Math.abs(W[i].start - t) < 20 && W[i].start - W[i - 1].end > W[b].start - W[b - 1].end - (Math.abs(W[b].start - t) < 20 ? 0 : 99)) b = i; cuts.push(b); } cuts.push(W.length);
const part = async (a, b) => {
  const r = spawnSync("ffmpeg", ["-loglevel", "error", "-ss", String(Math.max(0, W[a].start - 0.2)), "-to", String(W[b - 1].end + 0.3), "-i", src, "-ac", "1", "-ar", "16000", "-f", "wav", "-"], { maxBuffer: 1 << 28 });
  const c = sdk.SpeechConfig.fromSubscription(process.env.AZURE_SPEECH_KEY, process.env.AZURE_SPEECH_REGION); c.speechRecognitionLanguage = "en-US";
  const rec = new sdk.SpeechRecognizer(c, sdk.AudioConfig.fromWavFileInput(r.stdout)); let txt = "";
  const why = await new Promise((res) => { rec.recognized = (_, e) => { if (e.result.reason === sdk.ResultReason.RecognizedSpeech) txt += " " + e.result.text; }; rec.sessionStopped = () => res(""); rec.canceled = (_, e) => res(e.errorDetails ?? ""); rec.startContinuousRecognitionAsync(); });
  rec.close(); const H = txt.split(/\s+/).map(norm).filter(Boolean), A = []; for (let i = a; i < b; i++) for (const w of W[i].word.split(/\s+/)) if (norm(w)) A.push({ w, k: norm(w), t: W[i].start });
  const m = A.length, q = H.length, L = Array.from({ length: m + 1 }, () => new Uint16Array(q + 1)); for (let i = m - 1; i >= 0; i--) for (let j = q - 1; j >= 0; j--) L[i][j] = A[i].k === H[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0, cur = null; while (i < m || j < q) { if (i < m && j < q && A[i].k === H[j]) { if (cur) out.push(cur); cur = null; i++; j++; } else { cur ??= { t: i < m ? A[i].t : A[m - 1].t, a: [], h: [] }; if (j >= q || (i < m && L[i + 1][j] >= L[i][j + 1])) cur.a.push(A[i++].w); else cur.h.push(H[j++]); } } if (cur) out.push(cur);
  return { out, m, same: L[0][0], why };
};
const all = await Promise.all(cuts.slice(0, -1).map((a, i) => part(a, cuts[i + 1]))); let m = 0, s = 0;
for (const r of all) { m += r.m; s += r.same; if (r.why) console.log("!! " + r.why); for (const o of r.out) console.log(`${Math.floor(o.t / 60)}:${String(Math.floor(o.t % 60)).padStart(2, "0")}  [${o.a.join(" ")}] heard [${o.h.join(" ")}]`); }
console.log(`${s} of ${m} words heard exactly`); process.exit(0);
