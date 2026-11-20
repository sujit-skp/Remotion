"""Fetch modern photos of places from Pixabay (Pixabay Content License: free for commercial use, no attribution
required — we still list each one in the story's credits.tsv). For archival material use commons_fetch.py.

Usage: python -I -X utf8 pixabay_fetch.py <list.tsv> <out_dir>
list.tsv: key<TAB>search words (one item per line, # comments). Writes <out_dir>/<key>.jpg (Pixabay's 1280 px
"large" size) and merges rows into <out_dir>/credits.tsv (key, file, licence, artist, page) like commons_fetch.py.
The key is read from Remotion/.env (PIXABAY_API_KEY) and never printed.
"""
import json, os, sys, time, urllib.error, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ENV = os.path.join(HERE, "..", "..", ".env")
UA = {"User-Agent": "QuillKingdomResearch/1.0"}


def key():
    for line in open(ENV, encoding="utf-8"):
        if line.startswith("PIXABAY_API_KEY="):
            return line.split("=", 1)[1].strip().strip('"')
    raise SystemExit("PIXABAY_API_KEY missing in Remotion/.env")


def get(url, waits=(0, 15, 45, 90)):
    """GET with back-off on 429 (Pixabay limits bursts of image downloads)."""
    for i, w in enumerate(waits):
        time.sleep(w)
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == len(waits) - 1:
                raise


def main():
    lst, out = sys.argv[1], sys.argv[2]
    os.makedirs(out, exist_ok=True)
    k = key()
    rows = []
    for line in open(lst, encoding="utf-8"):
        if not line.strip() or line.startswith("#"):
            continue
        name, q = line.rstrip("\n").split("\t", 1)
        dest = os.path.join(out, name + ".jpg")
        params = {"key": k, "q": q, "image_type": "photo", "orientation": "horizontal", "safesearch": "true", "per_page": 10, "min_width": 1200}
        try:
            hits = json.loads(get("https://pixabay.com/api/?" + urllib.parse.urlencode(params)))["hits"]
        except Exception as e:  # noqa: BLE001
            rows.append((name, "-", "FAILED", str(e)[:80].replace(k, "***"), q)); print(f"!! {name}: request failed"); continue
        if not hits:
            rows.append((name, "-", "REJECTED", "no result", q)); print(f"!! {name}: no result"); continue
        h = hits[0]
        if not os.path.exists(dest):
            try:
                open(dest, "wb").write(get(h["largeImageURL"]))
            except Exception as e:  # noqa: BLE001 — keep going, list it
                rows.append((name, "-", "FAILED", str(e)[:60], h["pageURL"])); print(f"!! {name}: download failed"); continue
        rows.append((name, f"Pixabay {h['id']}: {h['tags']}", "Pixabay Content License", h.get("user", ""), h["pageURL"]))
        print(f"ok {name}: {h['pageURL']} ({h['tags']})")
        time.sleep(4)
    cred = os.path.join(out, "credits.tsv")
    merged = {}
    if os.path.exists(cred):
        for line in open(cred, encoding="utf-8").read().splitlines()[1:]:
            if line.strip() and "\t" in line:
                merged[line.split("\t", 1)[0]] = line
    for r in rows:
        merged[r[0]] = "\t".join(str(x).replace("\n", " ").replace("\t", " ") for x in r)
    with open(cred, "w", encoding="utf-8") as f:
        f.write("key\tfile\tlicence\tartist\tpage\n")
        for kk in sorted(merged):
            f.write(merged[kk] + "\n")


if __name__ == "__main__":
    main()
