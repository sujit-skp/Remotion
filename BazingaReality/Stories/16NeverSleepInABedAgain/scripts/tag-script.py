"""v2/script-cut.txt (the user's wording, cut) -> `story script.txt` (one paragraph per line with a delivery [tag]).
Markdown emphasis is removed; section headings stay as `## ` banner lines (not spoken).
    python -I -X utf8 scripts/tag-script.py
"""
from pathlib import Path
STORY = Path(__file__).resolve().parents[1]
T = {}
def tag(name, *ids):
    for i in ids: T[i] = name
tag("calm wonder", 0, 1, 2); tag("wry humor", 3); tag("tense curiosity", 4); tag("warm encouragement", 5)
tag("quiet intensity", 6, 7, 8); tag("calm wonder", *range(9, 16)); tag("tense curiosity", 16)
tag("calm wonder", *range(17, 23)); tag("quiet intensity", *range(23, 29)); tag("tense curiosity", 29)
tag("wry humor", 30, 31, 32); tag("calm wonder", *range(33, 40)); tag("tense curiosity", 40, 41, 42)
tag("wry humor", *range(43, 48)); tag("calm wonder", *range(48, 55)); tag("conspiratorial", 55)
tag("calm wonder", *range(56, 64)); tag("tense curiosity", 64)
tag("calm wonder", *range(65, 70)); tag("quiet intensity", *range(70, 76)); tag("confident", *range(76, 80))
tag("calm wonder", *range(80, 83)); tag("conspiratorial", 83); tag("wry humor", 84, 85); tag("warm encouragement", 86); tag("tense curiosity", 87)
tag("calm wonder", *range(88, 104)); tag("confident", *range(104, 111)); tag("warm encouragement", 111)
tag("wry humor", 112); tag("tense curiosity", 113)
tag("wry humor", 114); tag("confident", *range(115, 124)); tag("calm wonder", 124, 125, 126)
tag("quiet intensity", *range(127, 131)); tag("thoughtful reflection", 131); tag("tense curiosity", 132)
tag("thoughtful reflection", *range(133, 137)); tag("warm encouragement", 137, 138, 139); tag("thoughtful reflection", 140, 141)
out = []
for ln in (STORY / "v2" / "script-cut.txt").read_text(encoding="utf8").splitlines():
    if ln.startswith("## "):
        out.append(ln); continue
    pid, text = ln.split("\t", 1)
    text = text.replace("***", "").replace("**", "").replace("*", "")
    out.append(f"[{T[int(pid[1:])]}] {text}")
(STORY / "story script.txt").write_text("\n".join(out) + "\n", encoding="utf8")
print(len(out), "lines")
