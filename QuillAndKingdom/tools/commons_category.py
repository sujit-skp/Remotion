"""Harvest candidate archive images from Wikimedia Commons categories (free licences only) for a story, plus
contact sheets to pick from by eye.

Usage: python -I -X utf8 commons_category.py <out_dir> "<Category A>" ["<Category B>" ...] [--depth 1] [--max 400] [--per-cat N]
Writes <out_dir>/cand/<nnn>.jpg (640 px thumbs), <out_dir>/cand.tsv (nnn, file, licence, artist, width, height, page)
and <out_dir>/sheet-<k>.jpg (5×4 numbered thumbnails per sheet). Then fetch the picks at full size with
commons_fetch.py ("key<TAB>File:Exact name.jpg").
"""
import json, os, re, sys, time, urllib.error, urllib.parse, urllib.request

API = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "QuillKingdomResearch/1.0 (educational documentary research)"}
FREE = re.compile(r"^(public domain|pd|cc0|cc[ -]by(-sa)?([ -]\d\.\d)?)", re.I)


def get(url, timeout=120):
    for wait in (0, 10, 30, 60, 120):
        time.sleep(wait)
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429 and e.code < 500:
                raise
        except urllib.error.URLError:
            pass
    raise RuntimeError(f"gave up: {url}")


def api(params):
    params = {**params, "format": "json"}
    for wait in (0, 30, 60, 120):
        time.sleep(wait)
        d = json.loads(get(API + "?" + urllib.parse.urlencode(params), 60))
        if "error" not in d:
            return d
    raise RuntimeError("api error")


def members(cat, depth, seen):
    if cat in seen:
        return []
    seen.add(cat)
    files, cont = [], {}
    while True:
        time.sleep(1.5)  # Commons throttles bursts (HTTP 429)
        d = api({"action": "query", "list": "categorymembers", "cmtitle": cat, "cmlimit": 500, "cmtype": "file|subcat", **cont})
        for m in d["query"]["categorymembers"]:
            if m["ns"] == 6:
                files.append(m["title"])
            elif m["ns"] == 14 and depth > 0:
                files += members(m["title"], depth - 1, seen)
        if "continue" not in d:
            break
        cont = d["continue"]
    return files


def info(titles):
    out = {}
    # batches by encoded length (≤ 40 titles, ≤ 4,000 characters): Japanese / Cyrillic names made the URL too long (HTTP 414)
    batches, cur, size = [], [], 0
    for t in titles:
        n = len(urllib.parse.quote_plus(t + "|"))
        if cur and (len(cur) >= 40 or size + n > 4000):
            batches.append(cur)
            cur, size = [], 0
        cur.append(t)
        size += n
    if cur:
        batches.append(cur)
    for batch in batches:
        d = api({"action": "query", "titles": "|".join(batch), "prop": "imageinfo", "iiprop": "url|size|extmetadata|mime", "iiurlwidth": 640})
        for p in d["query"]["pages"].values():
            ii = (p.get("imageinfo") or [{}])[0]
            md = ii.get("extmetadata", {})
            lic = re.sub("<[^>]+>", "", md.get("LicenseShortName", {}).get("value", ""))
            art = re.sub("<[^>]+>", "", md.get("Artist", {}).get("value", ""))[:80]
            out[p["title"]] = dict(lic=lic, art=art, w=ii.get("width", 0), h=ii.get("height", 0), thumb=ii.get("thumburl"), page=ii.get("descriptionurl", ""), mime=ii.get("mime", ""))
        time.sleep(1)
    return out


def main():
    a = sys.argv[1:]
    depth = int(a[a.index("--depth") + 1]) if "--depth" in a else 1
    mx = int(a[a.index("--max") + 1]) if "--max" in a else 400
    per_cat = int(a[a.index("--per-cat") + 1]) if "--per-cat" in a else 10**6  # so one huge category can't crowd out the rest
    a = [x for i, x in enumerate(a) if not (x.startswith("--") or (i and a[i - 1] in ("--depth", "--max", "--per-cat")))]
    out, cats = a[0], a[1:]
    os.makedirs(os.path.join(out, "cand"), exist_ok=True)
    seen, files = set(), []
    for c in cats:
        got = 0
        for f in members(c if c.startswith("Category:") else "Category:" + c, depth, seen):
            if f not in files and got < per_cat and re.search(r"\.(jpe?g|png|tif?f|gif)$", f, re.I):
                files.append(f)
                got += 1
        print(f"  {got:4d}  {c}", flush=True)
    files = [f for f in files if re.search(r"\.(jpe?g|png|tif?f|gif)$", f, re.I)][:mx]
    print(f"{len(files)} files in {len(seen)} categories", flush=True)
    meta = info(files)
    with open(os.path.join(out, "cand-names.tsv"), "w", encoding="utf-8") as fh:  # every free file, before any thumb
        for f in files:
            m = meta.get(f)
            if m and FREE.match(m["lic"]) and min(m["w"], m["h"]) >= 300:
                fh.write("\t".join(map(str, (f, m["lic"], m["art"], m["w"], m["h"], m["page"]))) + "\n")
    if "--names-only" in sys.argv:
        print("names written: cand-names.tsv", flush=True)
        return
    for old in os.listdir(os.path.join(out, "cand")):  # stale thumbs from an earlier run (only once the new list is ready)
        os.remove(os.path.join(out, "cand", old))
    rows = []
    tsv = open(os.path.join(out, "cand.tsv"), "w", encoding="utf-8")  # written row by row, so picks can start early
    for f in files:
        m = meta.get(f)
        if not m or not m["thumb"] or not FREE.match(m["lic"]) or min(m["w"], m["h"]) < 300:
            continue
        n = f"{len(rows):03d}"
        dst = os.path.join(out, "cand", n + ".jpg")
        # never reuse an old thumb: Commons may list the files in another order on a new run (numbers would mismatch)
        try:
            open(dst, "wb").write(get(m["thumb"]))
        except Exception as e:  # noqa: BLE001
            print("!!", f, e, flush=True)
            continue
        time.sleep(0.5)
        rows.append((n, f, m["lic"], m["art"], m["w"], m["h"], m["page"]))
        tsv.write("\t".join(map(str, rows[-1])) + "\n")
        tsv.flush()
    tsv.close()
    print(f"{len(rows)} free images saved", flush=True)
    try:
        import PIL  # noqa: F401
    except ImportError:
        print("no PIL here: make the sheets with tools/cand_sheets.sh")
        return
    # contact sheets
    from PIL import Image, ImageDraw, ImageFont
    try:
        font = ImageFont.truetype("arial.ttf", 28)
    except OSError:
        font = ImageFont.load_default()
    per, cw, ch = 20, 384, 300
    for k in range(0, len(rows), per):
        sheet = Image.new("RGB", (cw * 5, ch * 4), "white")
        d = ImageDraw.Draw(sheet)
        for j, r in enumerate(rows[k:k + per]):
            im = Image.open(os.path.join(out, "cand", r[0] + ".jpg")).convert("RGB")
            im.thumbnail((cw - 8, ch - 40))
            x, y = (j % 5) * cw, (j // 5) * ch
            sheet.paste(im, (x + 4, y + 36))
            d.rectangle([x, y, x + 70, y + 34], fill="black")
            d.text((x + 6, y + 2), r[0], fill="yellow", font=font)
        sheet.save(os.path.join(out, f"sheet-{k // per}.jpg"), quality=85)
    print("sheets:", (len(rows) + per - 1) // per)


if __name__ == "__main__":
    main()
