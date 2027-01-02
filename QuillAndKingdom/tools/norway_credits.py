"""1.1 Norway: photo credits from what is really in the film (shots/c*.tsx) + media/images/archive/credits.tsv.
Writes credits-full.md (every photo: what, author, licence, link) and prints the short version for the YouTube description.
Usage (from QuillAndKingdom/): python -X utf8 tools/norway_credits.py"""
import csv, glob, re
S = "Stories/1.1NaziOccupiedNorway/"
code = "".join(open(f, encoding="utf-8").read() for f in glob.glob("src/stories/norway/shots/c*.tsx"))
used = list(dict.fromkeys(re.findall(r'"([a-z0-9_]+)\.(?:jpg|png)"', code)))
rows = {r["key"]: r for r in csv.DictReader(open(S + "media/images/archive/credits.tsv", encoding="utf-8"), delimiter="\t", quoting=csv.QUOTE_NONE)}
miss = [k for k in used if k not in rows]
def who(r):
    a = re.sub(r"\s+", " ", r["artist"]).strip()
    f = re.search(r"ID (\d+) : Adományozó/Donor: ([^.]+)", a)
    if f: return f"Fortepan/{f[2].strip()}"
    a = re.sub(r"(Unknown author|Unknown photographer|Unknown|Fotograf im Auftrag der).*", lambda m: "" if m[1].startswith("Unknown") else "US Information Services", a)
    a = re.sub(r"^en:User:|^user:|^Foto: |\(talk\).*| archive copy.*|Metzger, Jack ETH.*", "", a).strip(" .")
    return a or ("Bundesarchiv" if "Bundesarchiv" in r["file"] else "unknown author")
with open(S + "credits-full.md", "w", encoding="utf-8", newline="\n") as f:
    f.write("# Photos in the film 1.1 Norway\n\n| Photo | Author | Licence | Link |\n|---|---|---|---|\n")
    for k in used:
        if k in rows: r = rows[k]; f.write(f"| {r['file'][5:]} | {who(r)} | {r['licence']} | {r['page']} |\n")
cc = {}
for k in used:
    if k in rows and rows[k]["licence"].startswith("CC BY"): cc.setdefault(rows[k]["licence"], []).append(who(rows[k]) if "Bundesarchiv" not in rows[k]["file"] else "Bundesarchiv")
free = [who(rows[k]) for k in used if k in rows and not rows[k]["licence"].startswith("CC BY")]
print(len(used), "photos used; without a credits line:", miss)
for l in sorted(cc): print(f"{l}: " + ", ".join(dict.fromkeys(cc[l])) + ".")
print("Public domain / CC0: " + ", ".join(dict.fromkeys(x for x in free if x != "unknown author")) + ".")
