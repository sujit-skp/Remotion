"""Story 09: download the archive photos from Wikimedia Commons and record each file's licence/author from its own
Commons page (API extmetadata) in media/archival-credits.json.

    python -I -X utf8 scripts/fetch-archival.py "<story folder>"
"""
import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

STORY = Path(sys.argv[1])
OUT = STORY / "media" / "images" / "archival"
OUT.mkdir(parents=True, exist_ok=True)
UA = {"User-Agent": "BazingaRealityStory09/1.0 (educational video; contact via channel)"}

FILES = {
    "siffre-portrait": "Michel_SiffreP1010680mod.jpg",
    "lilly-portrait": "Johnlilly4.jpg",
    "byrd-portrait": "Richard_E._Byrd_cph.3b17378.jpg",
    "shackleton-1915": "Ernest_Shackleton_during_the_Imperial_Trans-Antarctic_Expedition,_1914_to_1917.jpg",
    "neumayer-station": "Neumayer_Station_Antarctica_2009-12_2.jpg",
    "biosphere-2": "Exterior_of_Biosphere_2.jpg",
    "flotation-tank": "Isolation_tank_helsinki.jpg",
    "anechoic-chamber": "FDA_Bldg_62_-_Anechoic_Chamber_(5160771795).jpg",
}


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read()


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
    dest.write_bytes(get(src))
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
