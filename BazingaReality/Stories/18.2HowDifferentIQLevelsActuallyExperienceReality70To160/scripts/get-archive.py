"""Story 18.2: real photos from Wikimedia Commons -> media/images/archive/ + media/images/archival-credits.json.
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
    "binet.jpg": ("Alfred Binet.jpg", "1905: Alfred Binet, first mention"),
    "binet-photogravure.jpg": ("Alfred Binet. Photogravure by Synnberg Photo-gravure Co., 18 Wellcome L0023083.jpg", "1905: Alfred Binet (alternative)"),
    "simon.jpg": ("Théodore Simon with a child.jpg", "1905: Théodore Simon, first mention"),
    "binet-simon-test.jpg": ("Binet-Simon Intelligence Test 'What is missing in this picture?'.jpg", "1905: a real Binet-Simon test picture"),
    "old-classroom.jpg": ("Ancienne salle de classe - Musée éclaté (Cardaillac) - 01.jpg", "1905: old French classroom (museum, NOT a Paris class of 1905)"),
    "sorbonne.jpg": ("Cour de la Sorbonne.jpg", "1905: the Sorbonne in Paris (modern photo)"),
    "recruit-test.jpg": ("A Recruit Joins the British Army H17184.jpg", "tests over the century: British Army recruit, Second World War"),
    "wechsler.jpg": ("Dr. David Wechsler.jpg", "the Wechsler scale: David Wechsler"),
    "raven.jpg": ("John C. Raven.jpg", "IQ 130: John C. Raven"),
    "raven-example.png": ("Raven Matrix.svg", "IQ 130: matrix-style example (reference; draw our own puzzle in the film)"),
    "stanford.jpg": ("An exterior corridor at Stanford University, Palo Alto, California, ca.1900 (CHS-2819).jpg", "1990 tapping study / 1977 Ross: Stanford (campus about 1900, not the lab)"),
    "morse-keys.jpg": ("Case of Morse code keys, Leasowe Lighthouse.jpg", "IQ 130: 'random Morse code'"),
    "von-neumann.jpg": ("John von Neumann Los Alamos identity badge photo.jpg", "IQ 160: John von Neumann, first mention"),
    "von-neumann-oppenheimer.jpg": ("Oppenheimer & Neumann.jpg", "IQ 160: von Neumann with Oppenheimer"),
    "von-neumann-committee.png": ("Ballistic Research Lab Advisory Committee First Meeting.gif", "IQ 160: von Neumann among colleagues"),
    "ias-machine.jpg": ("James Pomerene IAS machine.jpg", "IQ 160: the IAS machine"),
    "eniac.jpg": ("Classic shot of the ENIAC (full resolution).jpg", "IQ 160: early computer"),
    "eniac-2.png": ("ARL ENIAC 01.png", "IQ 160: early computer (alternative)"),
    "kahan.jpg": ("CSICON 2012-179-Science & Public Policy 4-Daniel Kahan.JPG", "identity-protective cognition: Dan Kahan"),
    "yale-law.jpg": ("Sterling Law Building, Yale Law School.jpg", "Yale Law School"),
    "ross.jpg": ("Lee Ross, 2014.jpg", "False Consensus Effect: Lee Ross"),
    "dunning.jpg": ("David Dunning at LiliCon 2026.jpg", "Dunning-Kruger: David Dunning"),
    "cornell-uris.jpg": ("Uris Hall, Cornell University.jpg", "Dunning-Kruger: Cornell University (campus only)"),
    "flynn.jpg": ("Professor Jim Flynn 01.jpg", "Flynn Effect: James Flynn, first mention"),
    "flynn-2001.jpg": ("Professor Jim Flynn 2001 MS-5249-1012.jpg", "Flynn Effect: James Flynn (alternative)"),
    "flynn-gains-chart.png": ("Ourworldindata wisc-iq-gains-over-time-flynn-2007.png", "Flynn Effect: real data (reference for our own chart)"),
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
        convert = title.lower().endswith((".svg", ".gif")) or i["width"] > 1920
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
