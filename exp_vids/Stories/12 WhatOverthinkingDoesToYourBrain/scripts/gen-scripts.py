"""Generate the voiceover files from script-beats.md (the master).

  python -I -X utf8 scripts/gen-scripts.py "<story folder>"

Writes: voiceover script.txt (narrator, tagged, one paragraph per section, `# SKIT n` markers),
skits.txt (tools/dialogue.mjs format), Story Script.txt (plain). Prints word counts, a runtime
estimate, and any spoken word that is all-caps or letter-stretched (Azure mangles those).
"""
import re
import sys
from pathlib import Path

story = Path(sys.argv[1])
src = (story / "script-beats.md").read_text(encoding="utf-8").splitlines()

narr, skits, plain = [], [], []
para, skit_no, in_skit, started = [], 0, False, False


def flush():
    global para
    if para:
        narr.append("\n".join(para))
        plain.append(" ".join(re.sub(r"^\[[^\]]+\]\s*", "", l) for l in para))
        para = []


for line in src:
    s = line.strip()
    if s.startswith("## "):
        started = True
        flush()
        in_skit = False
        continue
    if not started:
        continue
    if s.startswith("# SKIT"):
        flush()
        skit_no += 1
        in_skit = True
        narr.append(f"# SKIT {skit_no} (separate dialogue clip, see skits.txt)")
        skits.append(f"\n# SKIT {skit_no}")
        continue
    if not s or s.startswith(">"):
        if not s and para:
            flush()
        continue
    m = re.match(r"^(NOAH|BRAIN):\s*(.+)$", s)
    if m:
        skits.append(f"{m.group(1)}: {m.group(2)}")
        plain.append(f"{m.group(1).title()}: " + re.sub(r"^\[[^\]]+\]\s*", "", m.group(2)))
        continue
    if s.startswith("["):
        in_skit = False
        para.append(s)
flush()

(story / "voiceover script.txt").write_text("\n\n".join(narr) + "\n", encoding="utf-8")
(story / "skits.txt").write_text(
    "# Story 12 skits for tools/dialogue.mjs (cast as in scripts/build-vo.py; gaps 80 ms)\n"
    "@NOAH en-US-Adam:DragonHDLatestNeural\n@BRAIN en-US-Tyler:DragonHDLatestNeural pitch=+6%\n" + "\n".join(skits) + "\n", encoding="utf-8")
(story / "Story Script.txt").write_text("\n\n".join(plain) + "\n", encoding="utf-8")

untag = lambda t: re.sub(r"\[[^\]]+\]", " ", t)
narr_words = len(untag(" ".join(n for n in narr if not n.startswith("#"))).split())
skit_words = len(" ".join(re.sub(r"^\w+:\s*\[[^\]]+\]", "", s) for s in skits if ":" in s).split())
lines = sum(1 for n in narr if not n.startswith("#") for _ in n.splitlines())
print(f"narrator: {lines} lines, {narr_words} words | skits: {skit_no}, {skit_words} words")
print(f"runtime ≈ {(narr_words / 155) + (skit_words / 170) + skit_no * 0.1 + lines * 0.33 / 60:.1f} min "
      f"(narrator 155 wpm, skits 170 wpm, 0.33 s pauses)")

spoken = untag(" ".join(n for n in narr if not n.startswith("#")) + " " + " ".join(s.split(":", 1)[1] for s in skits if ":" in s and not s.startswith("@")))
bad = sorted({w for w in re.findall(r"[A-Za-z]+", spoken)
              if (len(w) > 1 and w.isupper() and w not in {"PM", "AM", "UCLA", "TV", "OK", "NASA", "MIT", "BDNF", "EEG", "MRI", "DJ", "DJs", "REM", "NPR", "PNAS", "FBI", "FTC", "CIA", "UK", "US", "BBC", "IT", "AARP", "ACM", "OHCHR", "UNODC", "HK"})
              or re.search(r"([a-zA-Z])\1\1", w)})
print("caps/stretched spoken words:", bad or "none")
