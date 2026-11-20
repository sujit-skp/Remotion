"""Story 12 voiceover gate + beats table.

    python -X utf8 scripts/vo-check.py          (from the story folder)

Checks (STRICT quality gate §2): zero-length words; a skit line whose LAST word is zero-length or starts at the very end
of its line (Azure HD drops line-final words and the next speaker hides it from build-vo's dropout check — Story 12 lost
"schedule." twice); each part clip's tail is silent (no cut word); pauses > 0.9 s; narrator wpm.
Writes beats.tsv (chapter, start, end, speaker, text) from script-beats.md matched to voiceover.json word times.
"""
import array, glob, json, math, os, re, wave
from pathlib import Path

S = Path(__file__).resolve().parents[1]
d = json.loads((S / "voiceover.json").read_text(encoding="utf8"))
W = d["words"]
bad = []
zero = [(w["word"], w["start"]) for w in W if w["end"] - w["start"] < 0.03]
if zero: bad.append(f"zero-length words: {zero}")
for ln in d["skitLines"]:
    ws = [w for w in W if w.get("speaker") == ln["speaker"] and ln["start"] - 0.01 <= w["start"] <= ln["end"] + 0.3]
    if ws and (ws[-1]["end"] - ws[-1]["start"] < 0.05): bad.append(f"skit line-final word dropped? {ln['speaker']}: …{ln['text'][-30:]}")
for f in sorted(glob.glob(str(S / "media/audio/vo-parts/*.wav"))):
    if "original" in f: continue
    with wave.open(f) as w:
        sr = w.getframerate(); a = array.array("h", w.readframes(w.getnframes()))
    tail = a[-int(0.03 * sr):]
    lvl = 20 * math.log10((sum(v * v for v in tail) / max(1, len(tail))) ** 0.5 / 32768 + 1e-9)
    if lvl > -50: bad.append(f"{os.path.basename(f)} ends loud ({lvl:.0f} dB): cut word?")
gaps = [(round(b["start"] - a["end"], 2), a["word"], b["word"]) for a, b in zip(W, W[1:]) if b["start"] - a["end"] > 0.9]
skit_t = sum(s["end"] - s["start"] for s in d["skits"])
nar = [w for w in W if w.get("speaker", "NARRATOR") == "NARRATOR"]
print(f"duration {d['duration']:.2f} s · words {len(W)} · narrator {len(nar) / ((d['duration'] - skit_t) / 60):.0f} wpm · pauses > 0.9 s: {gaps}")
print("VO GATE:", "PASS" if not bad else "FAIL")
for b in bad: print("  -", b)

# ---- beats.tsv: every spoken line of script-beats.md with its time window
norm = lambda s: re.sub(r"[^a-z0-9]+", " ", s.lower().replace("’", "'").replace("'", "")).split()
toks = [(t, i) for i, w in enumerate(W) for t in norm(w["word"])]
rows, ch, k = [], "HOOK", 0
for line in (S / "script-beats.md").read_text(encoding="utf8").splitlines():
    s = line.strip()
    if s.startswith("## "): ch = s[3:].split(" (")[0]; continue
    m = re.match(r"^(?:(NOAH|BRAIN):\s*)?\[[^\]]+\]\s*(.+)$", s)
    if not m: continue
    want = norm(m.group(2))
    if not want: continue
    while k < len(toks) and toks[k][0] != want[0]: k += 1
    i0 = toks[k][1]; k2 = min(len(toks) - 1, k + len(want) - 1); i1 = toks[k2][1]; k = k2 + 1
    rows.append(f"{ch}\t{W[i0]['start']:.2f}\t{W[i1]['end']:.2f}\t{m.group(1) or 'NARRATOR'}\t{m.group(2)}")
(S / "beats.tsv").write_text("chapter\tstart\tend\tspeaker\ttext\n" + "\n".join(rows) + "\n", encoding="utf8")
print(f"beats.tsv: {len(rows)} lines")
