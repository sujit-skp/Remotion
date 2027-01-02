"""Fast version of commons_fetch.py for long lists of exact names: details for 50 files per request, then direct downloads.

Usage: python -I -X utf8 commons_fetch_fast.py <list.tsv> <out_dir> [min_side=400]
list.tsv: key<TAB>File:Exact name.jpg. Resumes (files already there are kept). One request at a time; waits as long as
Commons asks (Retry-After). Only PD / CC0 / CC BY / CC BY-SA are kept. Writes credits.tsv
(key, file, licence, artist, page, date, description) and prints one line per problem.
"""
import json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
API = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "QuillKingdomResearch/1.0 (educational documentary research)"}
FREE = re.compile(r"^(public domain|pd|cc0|cc[ -]by(-sa)?([ -]\d\.\d)?|no restrictions)", re.I)  # "No restrictions" = Flickr Commons "no known copyright restrictions" (Norwegian National Archives)


def get(url, tries=5):
    for t in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429 and e.code < 500:
                raise
            w = int(e.headers.get("Retry-After") or 60) + 2; print(f"   (asked to wait {w} s)", flush=True); time.sleep(w)
        except (urllib.error.URLError, TimeoutError, ConnectionError):
            time.sleep(5)
    raise RuntimeError("gave up")


clean = lambda s: re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", s or "")).strip()


def main():
    lst, out = sys.argv[1], sys.argv[2]; least = int(sys.argv[3]) if len(sys.argv) > 3 else 400
    os.makedirs(out, exist_ok=True)
    rows = [l.rstrip("\n").split("\t") for l in open(lst, encoding="utf-8") if l.strip() and l[0] != "#"]
    titles, meta = list(dict.fromkeys(r[1] for r in rows)), {}
    for i in range(0, len(titles), 50):
        p, cont = {"action": "query", "titles": "|".join(titles[i:i + 50]), "prop": "imageinfo", "iiprop": "url|extmetadata|size|mime",
                   "iiurlwidth": 1920, "iiextmetadatafilter": "LicenseShortName|Artist|DateTimeOriginal|ImageDescription", "format": "json"}, {}
        for _ in range(20):
            d = json.loads(get(API + "?" + urllib.parse.urlencode({**p, **cont})))
            q = d.get("query", {}); back = {n["to"]: n["from"] for n in q.get("normalized", [])}
            for x in q.get("pages", {}).values():
                if "imageinfo" in x: meta[back.get(x["title"], x["title"])] = x["imageinfo"][0]
            cont = d.get("continue") or {}
            if not cont: break
            time.sleep(1)
        time.sleep(1)
    print(f"details for {len(meta)} of {len(titles)} files", flush=True)
    n = 0
    with open(os.path.join(out, "credits.tsv"), "w", encoding="utf-8") as cr:
        cr.write("key\tfile\tlicence\tartist\tpage\tdate\tdescription\n")
        for key, t in rows:
            ii = meta.get(t)
            if not ii: print(f"!! {key}: no details: {t}", flush=True); continue
            f = lambda k: clean(ii.get("extmetadata", {}).get(k, {}).get("value"))
            if not FREE.match(f("LicenseShortName")): print(f"!! {key}: not free ({f('LicenseShortName')}): {t}", flush=True); continue
            if min(ii["width"], ii["height"]) < least: print(f"!! {key}: too small {ii['width']}x{ii['height']}: {t}", flush=True); continue
            url = (ii.get("thumburl") or ii["url"]).split("?")[0]; dest = os.path.join(out, key + (".png" if url.lower().endswith(".png") else ".jpg"))
            if not os.path.exists(dest):
                try: data = get(url)
                except Exception as e: print(f"!! {key}: {e}: {url}", flush=True); continue
                with open(dest + ".part", "wb") as fh: fh.write(data)
                os.replace(dest + ".part", dest); time.sleep(5)
            n += 1; cr.write("\t".join([key, t, f("LicenseShortName"), f("Artist")[:120], ii.get("descriptionurl", ""), f("DateTimeOriginal")[:60], f("ImageDescription")[:400]]) + "\n"); cr.flush()
    print(f"DONE {n} of {len(rows)}", flush=True)


main()
