"""08 China: china.md (user's script, NOT edited) -> 'Story Script.txt' (spoken words only) + visuals.md (the notes).

Keeps every spoken word exactly as written. Drops only the production notes ([VISUAL: ...], [SFX: ...], [MUSIC: ...])
and the markdown (** bold, * italics, list bullets). Each ACT heading becomes a '## N. Title' chapter.

Usage: python -I -X utf8 prep_script.py   (run inside the story folder)
"""
import re

src = open("china.md", encoding="utf-8").read()
body = src.split("## Part 3", 1)[1].split("## Part 4", 1)[0]
body = body.split("\n", 1)[1]  # drop the 'Part 3' heading line

out, notes, n = [], [], 0
act = None
for raw in body.splitlines():
    line = raw.strip()
    if not line or line == "---":
        continue
    m = re.match(r"^### ACT ([IVX]+): (.*?)\s*\((.*)\)$", line)
    if m:
        n += 1
        title = m.group(2).strip().capitalize().replace(" & ", " and ")
        act = f"{n}. {title}"
        out.append(f"## {act}")
        notes.append(f"\n## {act}  (original plan {m.group(3)})")
        continue
    if re.match(r"^\*\*\[(VISUAL|SFX|MUSIC)", line):
        notes.append(line.strip("*"))
        continue
    line = re.sub(r"^\*\s+", "", line)          # list bullet
    line = line.replace("**", "")               # bold
    line = re.sub(r"(?<!\w)\*(?!\s)|(?<!\s)\*(?!\w)", "", line)  # italics
    assert "*" not in line and "[" not in line, line
    out.append(line)

text = "\n\n".join(out) + "\n"
open("Story Script.txt", "w", encoding="utf-8").write(text)
open("visuals.md", "w", encoding="utf-8").write(
    "# 08 China — the script's own visual / SFX / music notes, per chapter (from china.md)\n" + "\n".join(notes) + "\n")
words = sum(len(l.split()) for l in out if not l.startswith("## "))
print(f"Story Script.txt: {n} chapters, {sum(1 for l in out if not l.startswith('## '))} paragraphs, {words} words")
