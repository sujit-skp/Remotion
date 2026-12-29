// Story 18.1: transcribe every voiceover segment with Azure speech-to-text and list where it differs from the script.
//   node scripts/stt-check.mjs [seg07 seg12 …]     (from the story folder; no names = all)
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process";
const story = path.resolve(import.meta.dirname, ".."), root = path.resolve(story, "../../..");
process.loadEnvFile(path.join(root, ".env"));
const key = process.env.AZURE_SPEECH_KEY, region = process.env.AZURE_SPEECH_REGION;
const dir = path.join(story, "media/audio/vo-parts");
const only = process.argv.slice(2);
const segs = fs.readdirSync(dir).filter((f) => /^seg\d+\.wav$/.test(f) && (!only.length || only.includes(f.slice(0, 5)))).sort();
const words = (s) => s.toLowerCase().replace(/[’]/g, "'").match(/[\p{L}\p{N}]+(?:'[\p{L}]+)*/gu) ?? [];
const diff = (a, b) => { // LCS diff
  const L = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0, x = [], y = [];
  const flush = () => { if (x.length || y.length) out.push(`${x.join(" ") || "∅"} → ${y.join(" ") || "∅"}`); x = []; y = []; };
  while (i < a.length || j < b.length) { if (i < a.length && j < b.length && a[i] === b[j]) { flush(); i++; j++; } else if (j >= b.length || (i < a.length && L[i + 1][j] >= L[i][j + 1])) x.push(a[i++]); else y.push(b[j++]); }
  flush(); return out;
};
const one = async (f) => {
  const pcm = execFileSync("ffmpeg", ["-v", "error", "-i", path.join(dir, f), "-ar", "16000", "-ac", "1", "-f", "wav", "-"], { maxBuffer: 1 << 28 });
  for (let t = 0; t < 4; t++) {
    const r = await fetch(`https://${region}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=en-US&format=detailed`, { method: "POST", headers: { "Ocp-Apim-Subscription-Key": key, "Content-Type": "audio/wav; codecs=audio/pcm; samplerate=16000" }, body: pcm });
    if (r.ok) { const j = await r.json(); return j.NBest?.[0]?.Lexical ?? `(${j.RecognitionStatus})`; }
    if (r.status !== 429) return `(HTTP ${r.status})`;
    await new Promise((s) => setTimeout(s, 3000 * (t + 1)));
  }
  return "(429)";
};
const res = {}; const q = [...segs];
await Promise.all(Array.from({ length: 5 }, async () => { while (q.length) { const f = q.shift(); res[f] = await one(f); } }));
for (const f of segs) {
  const script = fs.readFileSync(path.join(dir, f.replace(".wav", ".txt")), "utf8").replace(/\[[^\]]+\]/g, " ");
  console.log(f.slice(0, 5), diff(words(script), words(res[f])).join(" | ") || "identical");
}
