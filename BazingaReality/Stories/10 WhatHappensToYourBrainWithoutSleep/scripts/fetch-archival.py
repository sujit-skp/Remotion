"""Story 10 (copied from Story 09): download the archive photos from Wikimedia Commons and record each file's licence/author from its own
Commons page (API extmetadata) in media/archival-credits.json.

    python -I -X utf8 scripts/fetch-archival.py "<story folder>"
"""
import json
import time
import urllib.error
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

STORY = Path(sys.argv[1])
OUT = STORY / "media" / "images" / "archival"
OUT.mkdir(parents=True, exist_ok=True)
UA = {"User-Agent": "BazingaRealityStory10/1.0 (educational video; contact via channel)"}

FILES = {
    "times-square-1953": "New_York_City_views._LOC_gsc.5a22644.jpg",
    "times-square-1952": "(Times_Square_street_scene)_(LOC).jpg",
    "gardner-tuning-fork": "Classmate_tests_reaction_to_tuning_fork_on_Randy_Garner.jpg",
    "gardner-sleeping": "Randy_Gardner_sleeping.jpg",
    "gardner-exam": "Technologist_prepares_Randy_Gardner_for_final_examination.jpg",
    "walker-portrait": "Matt_Scientist_Headshot.jpg",
    "loftus-portrait": "Elizabeth_Loftus-TAM_9-July_2011.JPG",
    "tononi-portrait": "Giulio_Tononi_at_NIH_PioneerAwardg_2005.jpg",
    "chernobyl-1986": "IAEA_02790015_(5613115146).jpg",
    "tmi-1979": "Three_Mile_Island_(color).jpg",
    "exxon-valdez-1989": "Exxon_Valdez_Cleanup.jpg",
    "glymphatic-schematic": "Glymphatic_system_schematic.jpg",
    "brain-slice": "Human_brain_frontal_(coronal)_section_description_2.JPG",
}


def get(url):
    for k in range(6):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or k == 5:
                raise
            time.sleep(15 * (k + 1))


strip = lambda h: re.sub(r"<[^>]+>", "", h or "").strip()
credits = {}
for key, name in FILES.items():
    q = urllib.parse.urlencode({"action": "query", "titles": f"File:{name}", "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": 2400, "format": "json"})
    page = next(iter(json.loads(get(f"https://commons.wikimedia.org/w/api.php?{q}"))["query"]["pages"].values()))
    ii = page["imageinfo"][0]
    md = ii["extmetadata"]
    src = ii.get("thumburl") or ii["url"]
    ext = Path(urllib.parse.urlparse(src).path).suffix.lower() or ".jpg"
    dest = OUT / f"{key}{ext}"
    if not dest.exists():
        dest.write_bytes(get(src))
        time.sleep(4)
    credits[key] = {
        "file": f"media/images/archival/{dest.name}",
        "commons": ii["descriptionurl"],
        "licence": strip(md.get("LicenseShortName", {}).get("value")),
        "licenceUrl": md.get("LicenseUrl", {}).get("value", ""),
        "author": strip(md.get("Artist", {}).get("value"))[:200],
        "credit": strip(md.get("Credit", {}).get("value"))[:200],
        "date": strip(md.get("DateTimeOriginal", {}).get("value"))[:60],
        "size": f'{ii.get("thumbwidth", ii["width"])}x{ii.get("thumbheight", ii["height"])}',
    }
    print(f"{key}: {credits[key]['licence']} · {credits[key]['author'][:60]} · {credits[key]['size']}")
(STORY / "media" / "archival-credits.json").write_text(json.dumps(credits, indent=2, ensure_ascii=False), encoding="utf8")
