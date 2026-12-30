"""Story 18.2 voiceover (copied from Story 18.1; adds per-segment THINK gaps `# SEG n gap=3.0` and say.json aliases): narrator only (Andrew HD, natural speed), one Azure call per `# SEG n` of `voiceover script.txt`
-> one WAV + merged word timings + SRT. Pattern: Story 12 scripts/build-vo.py (no skits here).

    python -I -X utf8 scripts/build-vo.py              (from the story folder; re-uses segments that already exist)
    python -I -X utf8 scripts/build-vo.py --redo seg03 seg07   (re-voice just those)

Every take is checked for DROPOUTS (Azure HD sometimes never speaks a word: zero-length word + digital silence after it)
and re-recorded automatically, up to 3 tries. cap-pauses.py only trims Azure's overlong gaps (> PAUSE_CAP).
Segments are joined with SEG_GAP of silence (a paragraph pause) -> media/audio/voiceover.wav, voiceover.json, voiceover.srt.
"""
import array, json, re, subprocess, sys, wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
REPO = STORY.parents[2]
PARTS = STORY / "media" / "audio" / "vo-parts"
NARRATOR = "en-US-Andrew:DragonHDLatestNeural"
PAUSE_CAP = "0.45"
SEG_GAP = 0.55
TRIES = 8
redo = set(sys.argv[sys.argv.index("--redo") + 1:]) if "--redo" in sys.argv else set()
PARTS.mkdir(parents=True, exist_ok=True)


def run(cmd):
    print(" ".join(str(c) for c in cmd[:3]), "…", flush=True)
    subprocess.run([str(c) for c in cmd], check=True, cwd=REPO)


_vo = (STORY / "voiceover script.txt").read_text(encoding="utf8")
segs = [s.strip() + "\n" for s in re.split(r"^# SEG \d+.*$", _vo, flags=re.M)[1:]]
GAPS = [float(g) if g else SEG_GAP for g in re.findall(r"^# SEG \d+(?: gap=([\d.]+))?\s*$", _vo, flags=re.M)]
assert len(GAPS) == len(segs), (len(GAPS), len(segs))


def pcm(path):
    with wave.open(str(path), "rb") as w:
        assert w.getframerate() == 48000 and w.getnchannels() == 1 and w.getsampwidth() == 2, path
        return w.readframes(w.getnframes())


def dropouts(wav_path, words):
    a = array.array("h", pcm(wav_path))
    sr, bad = 48000, []
    for k, wd in enumerate(words):
        d = wd["end"] - wd["start"]
        # Story 17: 2+ zero-length words in a row = lost words even when speech follows ("and ticked the box." seg18)
        nxt = words[k + 1] if k + 1 < len(words) else None
        if d < 0.03 and nxt is not None and nxt["end"] - nxt["start"] < 0.03:
            bad.append(f'{wd["word"]}@{wd["start"]:.2f}(run)')
            continue
        if d >= 0.03:
            # Story 13: a sentence-final word squeezed under 80 ms right after digital silence was never spoken
            # ("…music behind it." came out as 41 ms after a silent gap) — check the 0.25 s before it.
            if d < 0.08 and re.search(r"[.?!]$", wd["word"]):
                p0 = int(max(0, wd["start"] - 0.25) * sr)
                pre = a[p0:int(wd["start"] * sr)]
                if pre and (sum(v * v for v in pre) / len(pre)) ** 0.5 / 32768 < 10 ** (-60 / 20):
                    bad.append(f'{wd["word"]}@{wd["start"]:.2f}(short)')
            continue
        i0 = int(wd["start"] * sr)
        seg = a[i0:min(len(a), i0 + int(0.35 * sr))]
        rms = (sum(v * v for v in seg) / max(1, len(seg))) ** 0.5 / 32768
        if rms < 10 ** (-45 / 20):
            bad.append(f'{wd["word"]}@{wd["start"]:.2f}')
    return bad


def voice_seg(i, text):
    name = f"seg{i:02}"
    base = PARTS / name
    for attempt in range(1, TRIES + 1):
        for f in PARTS.glob(f"{name}.*"):
            f.unlink()
        for f in PARTS.glob(f"{name}-original.*"):
            f.unlink()
        base.with_suffix(".txt").write_text(text, encoding="utf8")
        run(["node", "tools/tts.mjs", "--file", base.with_suffix(".txt"), "--voice", NARRATOR, "--wav", "--say", STORY / "say.json", "--out", base])
        bad = dropouts(base.with_suffix(".wav"), json.loads(base.with_suffix(".json").read_text(encoding="utf8"))["words"])
        if not bad:
            break
        print(f"  {name}: DROPOUT {bad} (try {attempt}/{TRIES})", flush=True)
    else:
        raise SystemExit(f"{name}: words still missing after {TRIES} tries: {bad}")
    run(["python", "-I", "-X", "utf8", "BazingaReality/scripts/cap-pauses.py", base, "--cap", PAUSE_CAP])


unknown = redo - {f"seg{i:02}" for i in range(len(segs))}
if unknown:
    raise SystemExit(f"--redo: no such segment {sorted(unknown)} (names are seg00, seg01 …)")
todo = [(i, t) for i, t in enumerate(segs) if f"seg{i:02}" in redo or not (PARTS / f"seg{i:02}.json").exists()]
with ThreadPoolExecutor(3) as ex:  # 3 Azure calls at a time (each segment writes only its own files)
    list(ex.map(lambda a: voice_seg(*a), todo))

for i in range(len(segs)):
    b = PARTS / f"seg{i:02}"
    o = Path(str(b) + "-original")
    src = o if o.with_suffix(".wav").exists() else b
    bad = dropouts(src.with_suffix(".wav"), json.loads(src.with_suffix(".json").read_text(encoding="utf8"))["words"])
    if bad:
        raise SystemExit(f"seg{i:02} has dropouts {bad}: run with --redo seg{i:02}")
print("dropout check: all segments clean", flush=True)

SR = 48000
audio, words, seg_spans, t = [], [], [], 0.0
for i in range(len(segs)):
    if i:
        audio.append(b"\0\0" * round(GAPS[i] * SR))
        t += GAPS[i]
    data = json.loads((PARTS / f"seg{i:02}.json").read_text(encoding="utf8"))
    a = pcm(PARTS / f"seg{i:02}.wav")
    words += [{**w, "start": round(w["start"] + t, 3), "end": round(w["end"] + t, 3)} for w in data["words"]]
    dur = len(a) / 2 / SR
    seg_spans.append({"seg": i, "start": round(t, 3), "end": round(t + dur, 3)})
    audio.append(a)
    t += dur

out_wav = STORY / "media" / "audio" / "voiceover.wav"
with wave.open(str(out_wav), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(b"".join(audio))
(STORY / "voiceover.json").write_text(json.dumps({"engine": "azure", "duration": round(t, 3), "narrator": NARRATOR,
                                                  "segments": seg_spans, "words": words}, ensure_ascii=False), encoding="utf8")


def ts(s):
    ms = round(s * 1000)
    return f"{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}"


cues, cur = [], []
for w in words:
    cur.append(w)
    if re.search(r"[.?!]\"?$", w["word"]) or len(cur) >= 12:
        cues.append(cur); cur = []
if cur:
    cues.append(cur)
(STORY / "voiceover.srt").write_text("\n".join(f"{i}\n{ts(c[0]['start'])} --> {ts(c[-1]['end'])}\n{' '.join(x['word'] for x in c)}\n"
                                             for i, c in enumerate(cues, 1)), encoding="utf8")
print(f"voiceover.wav {t / 60:.2f} min · {len(words)} words · {len(words) / (t / 60):.0f} wpm")
