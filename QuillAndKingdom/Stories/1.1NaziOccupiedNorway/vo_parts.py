"""Voice 'voiceover script.txt' in 3 parts at the same time and join them at paragraph breaks.
Usage (story folder): python -I -X utf8 vo_parts.py   -> media/audio/voiceover.wav, voiceover.json, voiceover.srt"""
import json, os, re, subprocess, wave

N, SR, GAP = 3, 48000, 0.6
pars = [p for p in re.split(r"\n\s*\n", open("voiceover script.txt", encoding="utf8").read().strip()) if p.strip()]
total = sum(len(p.split()) for p in pars)
groups, cur, seen = [], [], 0
for p in pars:
    cur.append(p); seen += len(p.split())
    if len(groups) < N - 1 and seen >= total * (len(groups) + 1) / N:
        groups.append(cur); cur = []
groups.append(cur)
os.makedirs("vo-parts", exist_ok=True)
jobs, keys = [], []
say = open("say.json", encoding="utf8").read()
for k, g in enumerate(groups):
    txt = "\n\n".join(g) + "\n"; key = say + txt; kf = f"vo-parts/p{k}.key"
    if os.path.exists(kf) and os.path.exists(f"vo-parts/p{k}.wav") and open(kf, encoding="utf8").read() == key: continue  # unchanged: keep the finished part
    if os.path.exists(kf): os.remove(kf)
    open(f"vo-parts/p{k}.txt", "w", encoding="utf8", newline="\n").write(txt); keys.append((kf, key))
    jobs.append(subprocess.Popen(["node", "../../../tools/tts.mjs", "--file", f"vo-parts/p{k}.txt", "--out", f"vo-parts/p{k}", "--voice",
                "en-US-Andrew:DragonHDLatestNeural", "--wav", "--say", "say.json"], stdout=open(f"vo-parts/p{k}.log", "w"), stderr=subprocess.STDOUT))
assert not any(j.wait() for j in jobs), "a part failed: see vo-parts/*.log"
for kf, key in keys: open(kf, "w", encoding="utf8", newline="\n").write(key)
sec = lambda s: sum(float(x) * m for x, m in zip(s.replace(",", ".").split(":"), (3600, 60, 1)))
def stamp(t):
    ms = round(t * 1000)
    return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"
words, srt, clock, meta = [], [], 0.0, None
with wave.open("media/audio/voiceover.wav", "wb") as out:
    out.setnchannels(1); out.setsampwidth(2); out.setframerate(SR)
    for k in range(N):
        with wave.open(f"vo-parts/p{k}.wav") as w:
            assert (w.getframerate(), w.getnchannels(), w.getsampwidth()) == (SR, 1, 2)
            pcm = w.readframes(w.getnframes())
        d = json.load(open(f"vo-parts/p{k}.json", encoding="utf8")); meta = meta or d
        words += [{**x, "start": x["start"] + clock, "end": x["end"] + clock} for x in d["words"]]
        for b in re.split(r"\n\s*\n", open(f"vo-parts/p{k}.srt", encoding="utf8").read().strip()):
            _, t, *txt = b.split("\n"); a, z = t.split(" --> ")
            srt.append(f"{len(srt) + 1}\n{stamp(sec(a) + clock)} --> {stamp(sec(z) + clock)}\n" + "\n".join(txt))
        length = len(pcm) / 2 / SR
        pad = max(0, round((GAP - (length - d["words"][-1]["end"])) * SR)) if k < N - 1 else 0
        out.writeframes(pcm + b"\0\0" * pad)
        clock += length + pad / SR
json.dump({**meta, "words": words}, open("voiceover.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
open("voiceover.srt", "w", encoding="utf8", newline="\n").write("\n\n".join(srt) + "\n")
print(f"joined {N} parts: {clock:.1f} s = {int(clock // 60)}:{int(clock % 60):02d}, {len(words)} timed words")
