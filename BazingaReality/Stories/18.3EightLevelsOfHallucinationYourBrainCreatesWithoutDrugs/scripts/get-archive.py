"""Story 18.3: real photos from Wikimedia Commons -> media/images/archive/ + media/images/archival-credits.json.
Licence and author are read from each file's own Commons page data. Existing files are kept, so it can be re-run after a 429.
    python -I -X utf8 scripts/get-archive.py
"""
import html, json, re, time, urllib.parse, urllib.request
from datetime import date
from pathlib import Path
IMG = Path(__file__).resolve().parents[1] / "media" / "images"
(IMG / "archive").mkdir(parents=True, exist_ok=True)
UA = {"User-Agent": "media-research-script/1.0"}
FILES = {  # local name: (Commons title, where it is used)
    "mars-face-1976.png": ("Viking 1 F035A72-cropped-enhanced.png", "Level 1: the 'Face on Mars', Viking 1, 1976 (enhanced crop)"),
    "mars-face-1976-frame.png": ("Viking 1 F035A72.png", "Level 1: the whole original Viking frame 035A72"),
    "mars-face-perspective.jpg": ("'Face on Mars' in Cydonia region, perspective ESA215131.jpg", "Level 1: the same hill from the side (ESA)"),
    "mars-face-wide.jpg": ("Martian face viking.jpg", "Level 1: the whole Viking frame"),
    "mars-face-inset.jpg": ("Face on Mars with Inset.jpg", "Level 1: the later higher-resolution view with the Viking inset"),
    "mars-face-later.png": ("Mars face.png", "Level 1: later view (check which orbiter)"),
    "cydonia-colour.jpg": ("Cydonia region, colour image ESA235868.jpg", "Level 1: Cydonia region in colour (ESA)"),
    "basalt-face.jpg": ("Basalt-Face.JPG", "Level 1: a face in rock"),
    "gozo-rock-face.jpg": ("Felsengesicht von Dwejra (Gozo, Malta).jpg", "Level 1: a face in rock (alternative)"),
    "meg-scanner.jpg": ("NIMH MEG.jpg", "Level 1: a magnetoencephalography scanner (NIMH, not the study's)"),
    "fuseli-nightmare.jpg": ("John Henry Fuseli - The Nightmare.JPG", "Level 2: The Nightmare, Fuseli, 1781"),
    "albtraum-19c.jpg": ("Der Albtraum (Anonym 19 Jh).jpg", "Level 2: 19th-century nightmare picture"),
    # Donald Hebb: no free photo on Commons (Wikipedia's "Donald Hebb.gif" is not there) -> plain figure
    "ganzfeld.jpg": ("Ganzfeld.jpg", "hook + Level 3: a real Ganzfeld session"),
    "mcgill.jpg": ("20161005 31 McGill University (38812657260).jpg", "Level 4: McGill University (modern photo)"),
    "float-tank.jpg": ("Flotation tank SMC.jpg", "Level 4: flotation tank (modern, not the McGill cubicle)"),
    "shackleton.jpg": ("Ernest Shackleton before 1909.jpg", "Level 5: Ernest Shackleton, first mention"),
    "shackleton-expedition.jpg": ("Ernest Shackleton c1914-1917.jpg", "Level 5: Shackleton during the expedition"),
    "endurance-night.jpg": ("Endurance night 1915 SLNSW.jpg", "Level 5: the Endurance in the ice, 1915"),
    "james-caird.jpg": ("LaunchingTheJamesCaird2.jpg", "Level 5: launching the James Caird, 1916"),
    "worsley.jpg": ("Worsley, 1917.jpg", "Level 5: Frank Worsley, crossed South Georgia with Shackleton"),
    "crean.jpg": ("Tom Crean.jpg", "Level 5: Tom Crean, crossed South Georgia with Shackleton"),
    "south-georgia-glacier.jpg": ("Bertrab Glacier (15522847293).jpg", "Level 5: South Georgia ice (modern photo)"),
    "blanke.jpg": ("EPFL 2021 Olaf Blanke Portrait.jpg", "Level 5: Olaf Blanke, first mention"),
    "tpj.png": ("Brain - Lobes - Temporoparietal junction.png", "Level 5: where the temporoparietal junction is"),
    "epfl.jpg": ("Rolex Learning Center.jpg", "Level 5: EPFL, Lausanne"),
    "bonnet.jpg": ("Juel Jens, Portrait of Charles Bonnet Oil. 1777.jpg", "Level 6: Charles Bonnet, first mention"),
    "bonnet-print.jpg": ("Portrait of Charles Bonnet MET DP805369.jpg", "Level 6: Charles Bonnet (alternative)"),
    "sacks.jpg": ("9.13.09OliverSacksByLuigiNovi.jpg", "Level 6: Oliver Sacks, first mention"),
    "sacks-ted.jpg": ("Oliver Sacks at TED 2009.jpg", "Level 6: Oliver Sacks (alternative)"),
    "llanidloes.jpg": ("Llanidloes Great Oak Street.jpg", "Level 7: Llanidloes, mid-Wales (check that Rees's study was here)"),
    "llanidloes-hall.jpg": ("Llanidloes hall.JPG", "Level 7: Llanidloes (alternative)"),
    "seth.jpg": ("NEXT23 Conference - 099 (53221867030).jpg", "Level 8: Anil Seth, first mention"),
    "seth-2019.jpg": ("Congreso Futuro - 2019-01-14 - 09.jpg", "Level 8: Anil Seth (alternative)"),
}
def get(u):
    for n in range(3):
        try:
            return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=30).read()
        except Exception as e:
            err = e; time.sleep(8 * (n + 1))
    print("FAILED", u[:110], err, flush=True); return None
q = urllib.parse.urlencode(dict(action="query", format="json", prop="imageinfo", iiprop="url|size|extmetadata", iiurlwidth=1920,
                                titles="|".join("File:" + t for t, _ in FILES.values())))
r = json.loads(get("https://commons.wikimedia.org/w/api.php?" + q))["query"]
back = {n["to"]: n["from"] for n in r.get("normalized", [])}
info = {back.get(p["title"], p["title"]).removeprefix("File:"): p for p in r["pages"].values()}
credits = {}
for name, (title, use) in FILES.items():
    p = info.get(title, {})
    if "imageinfo" not in p:
        print("NOT ON COMMONS:", title, flush=True); continue
    i = p["imageinfo"][0]; m = i["extmetadata"]
    g = lambda k: html.unescape(re.sub(r"\s+", " ", re.sub("<[^>]+>", "", m.get(k, {}).get("value", "")))).strip()
    dst = IMG / "archive" / name
    if not dst.exists():
        convert = title.lower().endswith(".svg") or i["width"] > 1920
        data = get(i["thumburl"] if convert else i["url"]); time.sleep(1.5)
        if data is None:
            continue
        dst.write_bytes(data)
    credits[name] = {"title": title.rsplit(".", 1)[0], "author": g("Artist").replace("Unknown authorUnknown author", "Unknown author") or g("Credit"),
                     "license": g("LicenseShortName"), "source": i["descriptionurl"], "use": use,
                     "note": f"licence read from its Commons page data on {date.today()}"}
    print("ok", name, dst.stat().st_size // 1024, "KB |", credits[name]["license"], "|", credits[name]["author"][:70], flush=True)
(IMG / "archival-credits.json").write_text(json.dumps(credits, ensure_ascii=False, indent=1), encoding="utf8")
print(len(credits), "of", len(FILES), "photos")
