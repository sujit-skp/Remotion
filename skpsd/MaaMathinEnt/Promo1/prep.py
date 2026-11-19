"""Prepare Promo1's public/ folder and src/assets.json.

  python -X utf8 prep.py

- Flow stills: media/images/inbox/scene007__*.jpg (newest per scene) -> Gemini/Flow sparkle removed
  (tools/gemini-dewm.py --flow) -> media/images/scenes/s7.jpg, hard-linked to public/img/s7.jpg.
  The inbox originals are NOT deleted here (delete them after the cleaned copies are checked).
- Free stock media/stock/p-*.jpg, v-*.mp4 (Pixabay, 1080x1920) hard-linked into public/stock/.
- The shop's posters/clips in MaaMathinEnt/ are NOT used (they are for the user's status posts, user 2026-11-13).
- Any scene without a Flow still yet gets a stock photo as a stand-in (assets.json), so the film always builds.
"""
import glob, json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SHOP = os.path.dirname(HERE)
TOOLS = os.path.join(HERE, "..", "..", "..", "tools")
pub = lambda *p: os.path.join(HERE, "public", *p)
for d in ("img", "stock"): os.makedirs(pub(d), exist_ok=True)
os.makedirs(os.path.join(HERE, "media", "images", "scenes"), exist_ok=True)

def link(src, dst):
    if os.path.exists(dst):
        if os.path.samefile(src, dst): return
        os.remove(dst)
    os.link(src, dst)

assets = {}
# free stock (Pixabay, see media/stock/SOURCES.txt), already cropped to 1080x1920 in media/stock/
os.makedirs(pub("stock"), exist_ok=True)
for p in sorted(glob.glob(os.path.join(HERE, "media", "stock", "[pv]-*.*"))):
    name = os.path.splitext(os.path.basename(p))[0]
    link(p, pub("stock", os.path.basename(p))); assets[name] = f"stock/{os.path.basename(p)}"
# Flow stills
newest = {}
for p in glob.glob(os.path.join(HERE, "media", "images", "inbox", "scene*__*.*")):
    m = re.match(r"scene0*(\d+)__", os.path.basename(p))
    if m and (int(m.group(1)) not in newest or os.path.getmtime(p) > os.path.getmtime(newest[int(m.group(1))])):
        newest[int(m.group(1))] = p
for n, p in sorted(newest.items()):
    out = os.path.join(HERE, "media", "images", "scenes", f"s{n}.jpg")
    if not os.path.exists(out) or os.path.getmtime(out) < os.path.getmtime(p):
        tmp = os.path.join(HERE, "media", "images", "scenes", "_tmp")
        os.makedirs(tmp, exist_ok=True)
        subprocess.run([sys.executable, "-X", "utf8", os.path.join(TOOLS, "gemini-dewm.py"), p, "--flow", "--out", tmp], check=True, capture_output=True)
        os.replace(os.path.join(tmp, os.path.basename(p)), out); os.rmdir(tmp)
        print("cleaned", os.path.basename(p), "->", f"s{n}.jpg")
    link(out, pub("img", f"s{n}.jpg")); assets[f"s{n}"] = f"img/s{n}.jpg"
# stand-ins for scenes not made yet
STAND_IN = {1: "p-garland", 2: "p-bedroom", 3: "p-sofa", 4: "p-sofa", 5: "p-bedroom", 6: "p-sofa", 7: "p-wardrobe", 8: "p-sofa",
            9: "p-bedroom", 10: "p-wardrobe", 11: "p-sofa", 12: "p-diyas", 13: "p-tvwall", 14: "p-fridgekitchen", 15: "p-fridgekitchen",
            16: "p-washer", 17: "p-tvwall", 18: "p-fridgekitchen", 19: "p-sofa", 20: "p-garland"}
missing = [n for n in range(1, 21) if f"s{n}" not in assets]
for n in missing: assets[f"s{n}"] = assets[STAND_IN[n]]
json.dump(assets, open(os.path.join(HERE, "src", "assets.json"), "w", encoding="utf8"), indent=1)
print(f"{20 - len(missing)}/20 Flow stills ready" + (f"; stock stand-ins for scenes {missing}" if missing else ""))
