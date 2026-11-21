"""Story 12 voiceover: narrator segments (Andrew HD, natural speed) + 7 skits (NOAH = Adam HD, BRAIN = Tyler HD +6 %) -> one WAV + merged timings. Copied from Story 11.

    py -3.11 -X utf8 scripts/build-vo.py            (from the story folder; re-uses parts that already exist)
    py -3.11 -X utf8 scripts/build-vo.py --redo seg3 skit2   (re-voice just those parts)

`voiceover script.txt` is split at its `# SKIT n` markers into seg0..seg8; `skits.txt` into skit1..skit8.
Parts go to media/audio/vo-parts/ (WAV + JSON). Pauses stay natural (user, 2026-10-23: natural speaking,
add pause only if needed): tts.mjs defaults (350 ms lines / 600 ms paragraphs); cap-pauses.py only trims silences
longer than PAUSE_CAP (Azure's occasional overlong gaps). Then everything is joined
with SKIT_GAP of silence around each skit -> media/audio/voiceover.wav + voiceover.json (words with `speaker`,
plus `lines` and `skits` with start/end) + voiceover.srt.
"""
import json, re, subprocess, sys, wave
from pathlib import Path

STORY = Path(__file__).resolve().parents[1]
REPO = STORY.parents[2]
PARTS = STORY / "media" / "audio" / "vo-parts"
NARRATOR = "en-US-Andrew:DragonHDLatestNeural"
PAUSE_CAP = "0.6"   # only trims Azure's overlong gaps; normal pauses are kept as they are
CAST = ["@NOAH en-US-Adam:DragonHDLatestNeural", "@BRAIN en-US-Tyler:DragonHDLatestNeural pitch=+6%"]
SKIT_GAP = 0.45   # silence before and after each skit
redo = set(sys.argv[sys.argv.index("--redo") + 1:]) if "--redo" in sys.argv else set()
PARTS.mkdir(parents=True, exist_ok=True)

def run(cmd):
    print(" ".join(str(c) for c in cmd[:3]), "…", flush=True)
    subprocess.run([str(c) for c in cmd], check=True, cwd=REPO)

# 1. split the scripts
segs = re.split(r"^# SKIT \d+.*$", (STORY / "voiceover script.txt").read_text(encoding="utf8"), flags=re.M)
segs = [s.strip() + "\n" for s in segs]
skits = re.split(r"^# SKIT \d+\s*$", (STORY / "skits.txt").read_text(encoding="utf8"), flags=re.M)[1:]
skits = ["\n".join(CAST) + "\n" + s.strip() + "\n" for s in skits]
NSK = len(skits)
assert len(segs) == NSK + 1 == 8, (len(segs), len(skits))

# 2. voice them — every take is checked for DROPOUTS (Azure sometimes skips words: a zero-length word followed by
#    digital silence, e.g. "…before they've had ___." in Story 07) and re-recorded automatically, up to 3 tries.
TRIES = 3

def dropouts(wav_path, words):
    """Words Azure reported (zero length) but never spoke: silence (< -45 dBFS) in the 0.35 s after them."""
    with wave.open(str(wav_path), "rb") as w:
        sr = w.getframerate()
        x = w.readframes(w.getnframes())
    import array
    a = array.array("h", x)
    bad = []
    for wd in words:
        if wd["end"] - wd["start"] >= 0.03:
            continue
        i0 = int(wd["start"] * sr); i1 = min(len(a), i0 + int(0.35 * sr))
        seg = a[i0:i1]
        rms = (sum(v * v for v in seg) / max(1, len(seg))) ** 0.5 / 32768
        if rms < 10 ** (-45 / 20):
            bad.append(f'{wd["word"]}@{wd["start"]:.2f}')
    return bad

def voice_seg(i, text):
    name = f"seg{i}"; base = PARTS / name
    for attempt in range(1, TRIES + 1):
        for f in PARTS.glob(f"{name}*"): f.unlink()
        base.with_suffix(".txt").write_text(text, encoding="utf8")
        run(["node", "tools/tts.mjs", "--file", base.with_suffix(".txt"), "--voice", NARRATOR, "--wav", "--out", base])
        bad = dropouts(base.with_suffix(".wav"), json.loads(base.with_suffix(".json").read_text(encoding="utf8"))["words"])
        if not bad:
            break
        print(f"  {name}: DROPOUT {bad} (try {attempt}/{TRIES})", flush=True)
    else:
        raise SystemExit(f"{name}: words still missing after {TRIES} tries: {bad} — rephrase that line")
    cap = ["--cap", PAUSE_CAP]
    run(["python", "-I", "-X", "utf8", "BazingaReality/scripts/cap-pauses.py", base, *cap])

def voice_skit(i, text):
    name = f"skit{i}"; base = PARTS / name
    for attempt in range(1, TRIES + 1):
        base.with_suffix(".txt").write_text(text, encoding="utf8")
        run(["node", "tools/dialogue.mjs", "--file", base.with_suffix(".txt"), "--out", base, "--gap", "80", "--turn", "0"])
        data = json.loads(base.with_suffix(".json").read_text(encoding="utf8"))
        bad = dropouts(base.with_suffix(".wav"), [w for ln in data["lines"] for w in ln["words"]])
        if not bad:
            return
        print(f"  {name}: DROPOUT {bad} (try {attempt}/{TRIES})", flush=True)
    raise SystemExit(f"{name}: words still missing after {TRIES} tries: {bad} — rephrase that line")

for i, text in enumerate(segs):
    if (PARTS / f"seg{i}.json").exists() and f"seg{i}" not in redo:
        continue
    voice_seg(i, text)
for i, text in enumerate(skits, start=1):
    if (PARTS / f"skit{i}.json").exists() and f"skit{i}" not in redo:
        continue
    voice_skit(i, text)

# every part, including ones voiced earlier, must be dropout-free before the join
for i in range(len(segs)):
    b = PARTS / f"seg{i}"
    bad = dropouts(Path(str(b) + "-original.wav") if Path(str(b) + "-original.wav").exists() else b.with_suffix(".wav"),
                   json.loads((Path(str(b) + "-original.json") if Path(str(b) + "-original.json").exists() else b.with_suffix(".json")).read_text(encoding="utf8"))["words"])
    if bad: raise SystemExit(f"seg{i} has dropouts {bad}: run with --redo seg{i}")
for i in range(1, len(skits) + 1):
    b = PARTS / f"skit{i}"
    d = json.loads(b.with_suffix(".json").read_text(encoding="utf8"))
    bad = dropouts(b.with_suffix(".wav"), [w for ln in d["lines"] for w in ln["words"]])
    if bad: raise SystemExit(f"skit{i} has dropouts {bad}: run with --redo skit{i}")
print("dropout check: all parts clean", flush=True)

# 3. join
def pcm(path):
    with wave.open(str(path), "rb") as w:
        assert w.getframerate() == 48000 and w.getnchannels() == 1 and w.getsampwidth() == 2, path
        return w.readframes(w.getnframes())
SR = 48000
silence = lambda s: b"\0\0" * round(s * SR)
audio, words, lines, skit_spans, t = [], [], [], [], 0.0
order = [x for i in range(NSK + 1) for x in ([f"seg{i}"] + ([f"skit{i + 1}"] if i < NSK else []))]
for name in order:
    data = json.loads((PARTS / f"{name}.json").read_text(encoding="utf8"))
    if name.startswith("skit"):
        audio.append(silence(SKIT_GAP)); t += SKIT_GAP
        a = pcm(PARTS / f"{name}.wav")
        for ln in data["lines"]:
            lines.append({"speaker": ln["speaker"], "text": ln["text"], "start": round(ln["start"] + t, 3), "end": round(ln["end"] + t, 3)})
            words += [{**w, "start": round(w["start"] + t, 3), "end": round(w["end"] + t, 3), "speaker": ln["speaker"]} for w in ln["words"]]
        dur = len(a) / 2 / SR
        skit_spans.append({"skit": int(name[4:]), "start": round(t, 3), "end": round(t + dur, 3)})
        audio.append(a); t += dur
        audio.append(silence(SKIT_GAP)); t += SKIT_GAP
    else:
        a = pcm(PARTS / f"{name}.wav")
        words += [{**w, "start": round(w["start"] + t, 3), "end": round(w["end"] + t, 3), "speaker": "NARRATOR"} for w in data["words"]]
        audio.append(a); t += len(a) / 2 / SR

out_wav = STORY / "media" / "audio" / "voiceover.wav"
with wave.open(str(out_wav), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(b"".join(audio))
(STORY / "voiceover.json").write_text(json.dumps({"engine": "azure", "duration": round(t, 3), "narrator": NARRATOR,
    "cast": CAST, "skits": skit_spans, "skitLines": lines, "words": words}, ensure_ascii=False), encoding="utf8")

# SRT: one cue per sentence-ish run of words (≤ 12 words, split at . ? !)
def ts(s):
    ms = round(s * 1000); return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}"
cues, cur = [], []
for w in words:
    cur.append(w)
    if re.search(r"[.?!]$", w["word"]) or len(cur) >= 12 or (cur and cur[0]["speaker"] != w["speaker"]):
        cues.append(cur); cur = []
if cur: cues.append(cur)
(STORY / "voiceover.srt").write_text("\n".join(f"{i}\n{ts(c[0]['start'])} --> {ts(c[-1]['end'])}\n{' '.join(x['word'] for x in c)}\n"
                                              for i, c in enumerate(cues, 1)), encoding="utf8")
nar = [w for w in words if w["speaker"] == "NARRATOR"]
print(f"voiceover.wav {t/60:.2f} min · {len(words)} words · narrator {len(nar)/((t - sum(s['end']-s['start'] for s in skit_spans))/60):.0f} wpm")
