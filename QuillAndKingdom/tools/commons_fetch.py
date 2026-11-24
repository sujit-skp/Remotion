"""Fetch archival images from Wikimedia Commons for a story, keeping only free licences.

Usage: python -I -X utf8 commons_fetch.py <list.tsv> <out_dir>
list.tsv: one item per line:  key<TAB>search query (or "File:Exact name.jpg")
Writes <out_dir>/<key>.<ext> (1920 px wide thumbnails) and <out_dir>/credits.tsv (key, file, licence, artist, url).
Only public domain, CC0, CC BY and CC BY-SA files are kept; anything else is listed as REJECTED for the user.
"""
import json, os, re, sys, time, urllib.error, urllib.parse, urllib.request

API = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "QuillKingdomResearch/1.0 (educational documentary research)"}
FREE = re.compile(r"^(public domain|pd|cc0|cc[ -]by(-sa)?([ -]\d\.\d)?)", re.I)


def get(url, timeout=120, waits=(0, 10, 30, 60, 120)):
    """GET with polite retries: Commons answers 429 when hit too fast."""
    for wait in waits:
        time.sleep(wait)
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429 and e.code < 500:
                raise
    raise RuntimeError(f"gave up after retries: {url}")


def api(params):
    """Commons sometimes answers with an {"error": …} body (rate limit) instead of a 429: wait and retry."""
    params = {**params, "format": "json"}
    for wait in (0, 30, 60, 120):
        time.sleep(wait)
        d = json.loads(get(API + "?" + urllib.parse.urlencode(params), 60))
        if "error" not in d:
            return d
    raise RuntimeError(f"api error: {d.get('error', {}).get('info', '')[:80]}")


def candidates(q):
    if q.startswith("File:"):
        return [q]
    d = api({"action": "query", "list": "search", "srsearch": q + " filetype:bitmap", "srnamespace": 6, "srlimit": 8})
    return [s["title"] for s in d["query"]["search"]]


def info(title):
    d = api({"action": "query", "titles": title, "prop": "imageinfo", "iiprop": "url|extmetadata|size|mime",
             "iiurlwidth": 1920})
    page = next(iter(d["query"]["pages"].values()))
    if "imageinfo" not in page:
        return None
    ii = page["imageinfo"][0]
    md = ii.get("extmetadata", {})
    strip = lambda s: re.sub(r"<[^>]+>", "", s or "").strip()
    return {
        "title": title, "mime": ii.get("mime", ""), "w": ii.get("width", 0), "h": ii.get("height", 0),
        "url": (ii.get("thumburl") or ii["url"]).split("?")[0], "page": ii.get("descriptionurl", ""),
        "licence": strip(md.get("LicenseShortName", {}).get("value")),
        "artist": strip(md.get("Artist", {}).get("value"))[:120],
    }


def fetch_image(url):
    """The 1920 px thumbnail, else smaller standard thumbnail widths (big originals often time out or get throttled)."""
    tries = [url] + [url.replace("/1920px-", f"/{w}px-") for w in (1280, 960) if "/1920px-" in url]
    err = None
    for u in tries:
        try:
            return get(u, timeout=60, waits=(0, 20, 60))  # back-off: a stuck size falls through to the next
        except Exception as e:
            err = e
            print(f"   .. {u.rsplit('/', 1)[-1][:60]}: {str(e)[:60]} — trying a smaller size")
    raise err


def main():
    lst, out = sys.argv[1], sys.argv[2]
    os.makedirs(out, exist_ok=True)
    rows = []
    for line in open(lst, encoding="utf-8"):
        if not line.strip() or line.startswith("#"):
            continue
        key, q = line.rstrip("\n").split("\t", 1)
        have = any(os.path.exists(os.path.join(out, key + e)) for e in (".jpg", ".png"))
        if have and key in done_keys(out):
            print(f"-- {key}: already there (kept)")  # resume: its credits row is already in credits.tsv
            continue
        chosen, why = None, "no result"
        try:
            cands = candidates(q)
        except Exception as e:  # keep going; the item is listed for the user
            rows.append((key, "-", "FAILED", str(e)[:80], q)); print(f"!! {key}: {e}"); continue
        for t in cands:
            try:
                i = info(t)
            except Exception as e:
                why = f"info failed: {str(e)[:60]}"
                continue
            if not i or not i["mime"].startswith("image/") or i["mime"] == "image/svg+xml":
                continue
            if min(i["w"], i["h"]) < 500:
                why = f"too small: {t}"
                continue
            if not FREE.search(i["licence"]):
                why = f"not free ({i['licence']}): {t}"
                continue
            chosen = i
            break
        if not chosen:
            rows.append((key, "-", "REJECTED", why, q))
            print(f"!! {key}: {why}")
            continue
        ext = ".png" if "png" in chosen["mime"] else ".jpg"
        dest = os.path.join(out, key + ext)
        if have or os.path.exists(dest):
            print(f"-- {key}: already there (credits row rebuilt)"); rows.append((key, chosen["title"], chosen["licence"], chosen["artist"], chosen["page"])); write_credits(out, rows); continue
        try:
            data = fetch_image(chosen["url"])
        except Exception as e:  # keep going; the item is listed for the user
            rows.append((key, chosen["title"], "FAILED", str(e)[:80], chosen["page"])); print(f"!! {key}: {e}"); continue
        open(dest, "wb").write(data)
        rows.append((key, chosen["title"], chosen["licence"], chosen["artist"], chosen["page"]))
        print(f"ok {key}: {chosen['title']} [{chosen['licence']}]", flush=True)
        write_credits(out, rows)
        time.sleep(6)
    write_credits(out, rows)


def done_keys(out):
    cred = os.path.join(out, "credits.tsv")
    if not os.path.exists(cred):
        return set()
    return {l.split("	", 1)[0] for l in open(cred, encoding="utf-8").read().splitlines()[1:] if "	" in l and "	REJECTED	" not in l and "	FAILED	" not in l}


def write_credits(out, rows):
    # merge with earlier runs: a key's newest row wins, keys not in this run are kept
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
        for k in sorted(merged):
            f.write(merged[k] + "\n")


if __name__ == "__main__":
    main()
