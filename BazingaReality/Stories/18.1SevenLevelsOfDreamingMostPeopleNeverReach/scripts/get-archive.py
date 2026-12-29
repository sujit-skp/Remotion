"""Story 18.1: real photos from Wikimedia Commons -> media/images/archive/ + media/images/archival-credits.json.
Licence and author are read from each file's own Commons page data. Existing files are kept.
    python -I -X utf8 scripts/get-archive.py
"""
import html, json, re, time, urllib.parse, urllib.request
from datetime import date
from pathlib import Path
IMG = Path(__file__).resolve().parents[1] / "media" / "images"
UA = {"User-Agent": "media-research-script/1.0"}
FILES = {  # local name: (Commons title, where it is used)
    "stickgold.jpg": ("STICKGOLD.JPG", "Level 2: Robert Stickgold"),
    "walker.jpg": ("Matt Scientist Headshot.jpg", "Level 4: Matthew Walker"),
    "loewi-portrait.jpg": ("Otto Loewi.jpg", "Level 5: Otto Loewi, first mention"),
    "loewi-lab-graz.jpg": ("Otto Loewi in the Institute of Pharmacology in Graz, Austria, with equipment.jpg", "Level 5: Loewi with his equipment"),
    "loewi-dale-1936.jpg": ("Henry Hallett Dale and Otto Loewi 1936.jpg", "Level 5: shared Nobel Prize"),
    "nobel-1936.jpg": ("Nobel Laureates 1936.jpg", "Level 5: Nobel ceremony (alternative)"),
    "llinas.png": ("Rodolfo Llinás in 2010.png", "Level 7: Rodolfo Llinas"),
    "uchicago-eckhart.jpg": ("Eckhart Hall, University of Chicago, University Avenue, Hyde Park, Chicago, IL (54516029154).jpg", "Level 1: University of Chicago (campus only, not the 1953 lab)"),
    "eeg-machine-1970s.jpg": ("Elektroenzephalograf, ALVAR, Montreuil, Frankreich. 1970er Jahre.jpg", "EEG machine, 1970s (never as Hearne's or Kleitman's own machine)"),
    "sleep-study-1.jpg": ("Wired up for a sleep study 02A.jpg", "a person wired for a sleep study"),
    "sleep-study-2.jpg": ("Polysomnography model on his side.jpg", "a person wired for a sleep study"),
    "rem-recording.png": ("Sleep Stage REM.png", "real REM recording"),
    "nightmare-painting.jpg": ("John Henry Fuseli - The Nightmare.JPG", "Level 3: nightmares in art"),
    "hull-venn.jpg": ("Venn Building, University of Hull.jpg", "Level 6: University of Hull"),
}
q = urllib.parse.urlencode(dict(action="query", format="json", prop="imageinfo", iiprop="url|size|extmetadata", iiurlwidth=1920,
                                titles="|".join("File:" + t for t, _ in FILES.values())))
def get(u):
    for n in range(4):
        try:
            return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30).read()
        except Exception as e:
            err = e; time.sleep(6 * (n + 1))
    print("FAILED", u[:110], err); return None
r = json.loads(get("https://commons.wikimedia.org/w/api.php?" + q))["query"]
back = {n["to"]: n["from"] for n in r.get("normalized", [])}
info = {back.get(p["title"], p["title"]).removeprefix("File:"): p for p in r["pages"].values()}
credits = {}
for name, (title, use) in FILES.items():
    p = info.get(title, {})
    if "imageinfo" not in p:
        print("NOT ON COMMONS:", title); continue
    i = p["imageinfo"][0]; m = i["extmetadata"]
    g = lambda k: html.unescape(re.sub(r"\s+", " ", re.sub("<[^>]+>", "", m.get(k, {}).get("value", "")))).strip()
    dst = IMG / "archive" / name
    if not dst.exists():
        data = get(i["thumburl"] if i["width"] > 1920 else i["url"]); time.sleep(4)
        if data is None:
            continue
        dst.write_bytes(data)
    credits[name] = {"title": title.rsplit(".", 1)[0], "author": g("Artist").replace("Unknown authorUnknown author", "Unknown author") or g("Credit"),
                     "license": g("LicenseShortName"), "source": i["descriptionurl"], "use": use,
                     "note": f"licence read from its Commons page data on {date.today()}"}
    print("ok", name, dst.stat().st_size // 1024, "KB |", credits[name]["license"], "|", credits[name]["author"][:60])
(IMG / "archival-credits.json").write_text(json.dumps(credits, ensure_ascii=False, indent=1), encoding="utf8")
