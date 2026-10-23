"""Cap the silences between words in a tts.mjs voiceover (WAV + word JSON + SRT), in place.

    python -I -X utf8 scripts/cap-pauses.py <voiceover-base> [--cap 0.15] [--first-cap 0.15 --first-secs 60]

<voiceover-base> is the path without extension (voiceover.wav/.json/.srt). The originals are kept as
<base>-original.* the first time. Gaps longer than the cap are cut to the cap (half kept after the
previous word, half before the next); word times and SRT cues are remapped to the new timeline.
"""
import argparse, json, os, re, shutil, wave

ap = argparse.ArgumentParser()
ap.add_argument("base")
ap.add_argument("--cap", type=float, default=0.15)
ap.add_argument("--first-cap", type=float, default=None)
ap.add_argument("--first-secs", type=float, default=0)
ap.add_argument("--tail", type=float, default=0.5)
a = ap.parse_args()

orig = a.base + "-original"
# a story's WAVs live in <story>/media/audio/ (json/srt at the story root): use that when the WAV isn't next to the base
_d, _n = os.path.split(os.path.abspath(a.base))
WAV = a.base + ".wav" if os.path.exists(a.base + ".wav") or not os.path.exists(os.path.join(_d, "media", "audio", _n + ".wav")) else os.path.join(_d, "media", "audio", _n + ".wav")
WAV_ORIG = WAV[:-4] + "-original.wav"
for ext in (".wav", ".json", ".srt"):
    src_f, dst_f = (WAV, WAV_ORIG) if ext == ".wav" else (a.base + ext, orig + ext)
    if os.path.exists(src_f) and not os.path.exists(dst_f):
        shutil.copy2(src_f, dst_f)

src = json.load(open(orig + ".json", encoding="utf-8"))
w = src["words"]
fr = wave.open(WAV_ORIG, "rb")
sr, ch, sw = fr.getframerate(), fr.getnchannels(), fr.getsampwidth()
pcm = fr.readframes(fr.getnframes())
total = fr.getnframes() / sr
fr.close()
bpf = ch * sw

segs, new_words, t = [], [], 0.0
def add(x, y):
    global t
    if y > x:
        segs.append((x, y)); t += y - x
# Azure sometimes reports a word (often the last of a sentence) with zero length; its sound then sits in the "gap"
# after it and would be cut. Give such words their real end: where the audio actually falls silent (RMS < -42 dBFS
# for 80 ms), never past the next word. (Story 07: "since", "thought", "prisons", "wrong", "eyes" were clipped.)
import array
_s = array.array("h", pcm[: len(pcm) - len(pcm) % 2]) if sw == 2 else None
def _rms(t0, dur):
    if _s is None: return 1.0
    i0 = int(t0 * sr) * ch; i1 = min(len(_s), int((t0 + dur) * sr) * ch)
    if i1 <= i0: return 0.0
    seg = _s[i0:i1]
    return (sum(v * v for v in seg) / len(seg)) ** 0.5 / 32768
w = [dict(x) for x in w]
for i, x in enumerate(w):
    # only when the next word starts later: words sharing one start time ("a single thought") are left alone,
    # the last of the run gets the real end (repairing the others would duplicate ~20 ms of audio)
    nxt = w[i + 1]["start"] if i + 1 < len(w) else total
    if x["end"] - x["start"] < 0.03 and nxt - x["start"] > 0.05:
        limit = nxt - 0.02
        t_ = x["start"] + 0.12
        quiet = 10 ** (-42 / 20)
        while t_ < limit and not (_rms(t_, 0.08) < quiet):
            t_ += 0.01
        x["end"] = round(min(limit, t_ + 0.03), 3)
add(0.0, w[0]["start"])
for i, x in enumerate(w):
    st = t
    add(x["start"], x["end"])
    nx = dict(x); d = st - x["start"]; nx["start"] = round(x["start"] + d, 3); nx["end"] = round(x["end"] + d, 3)
    new_words.append(nx)
    if i + 1 < len(w):
        g = w[i + 1]["start"] - x["end"]
        cap = a.first_cap if (a.first_cap is not None and t < a.first_secs) else a.cap
        if g <= cap + 1e-6:
            add(x["end"], w[i + 1]["start"])
        else:
            add(x["end"], x["end"] + cap / 2); add(w[i + 1]["start"] - cap / 2, w[i + 1]["start"])
add(w[-1]["end"], min(w[-1]["end"] + a.tail, total))

out = bytearray()
for x, y in segs:
    out += pcm[int(round(x * sr)) * bpf:int(round(y * sr)) * bpf]
fw = wave.open(WAV, "wb"); fw.setnchannels(ch); fw.setsampwidth(sw); fw.setframerate(sr); fw.writeframes(bytes(out)); fw.close()
src["words"] = new_words
json.dump(src, open(a.base + ".json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)

cum, tt = [], 0.0
for x, y in segs:
    cum.append((x, y, tt)); tt += y - x
def mp(v):
    for x, y, t0 in cum:
        if v <= y: return t0 + max(0.0, v - x)
    return tt
def p(z):
    h, m, r = z.split(":"); s, ms = r.split(","); return int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000
def f(s):
    return "%02d:%02d:%02d,%03d" % (s // 3600, s % 3600 // 60, int(s % 60), round((s % 1) * 1000) % 1000)
if os.path.exists(orig + ".srt"):
    srt = open(orig + ".srt", encoding="utf-8").read()
    srt = re.sub(r"(\d+:\d+:\d+,\d+) --> (\d+:\d+:\d+,\d+)", lambda m: f(mp(p(m.group(1)))) + " --> " + f(mp(p(m.group(2)))), srt)
    open(a.base + ".srt", "w", encoding="utf-8").write(srt)
print("%.2f s -> %.2f s (last word %.2f)" % (total, len(out) / bpf / sr, new_words[-1]["end"]))
