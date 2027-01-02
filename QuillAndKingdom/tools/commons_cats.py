"""List free photos in Wikimedia Commons CATEGORIES (works when Commons search answers "too busy").
  python -I -X utf8 tools/commons_cats.py "Norway in World War II" "VE Day in Norway" ...     files + subcategories of each
Prints: file | licence | date | size | short description. One Commons script at a time."""
import json, re, sys, time, urllib.error, urllib.parse, urllib.request

U = {'User-Agent': 'QuillKingdomResearch/1.0 (educational documentary research)'}
FREE = re.compile(r'(?i)^(public domain|pd|cc0|cc[ -]by(-sa)?([ -]\d|$)|no restrictions)')


def api(**p):
    p.update(format='json', action='query')
    for _ in range(3):
        try:
            d = json.loads(urllib.request.urlopen(urllib.request.Request('https://commons.wikimedia.org/w/api.php?' + urllib.parse.urlencode(p), headers=U), timeout=20).read())
            if 'error' not in d:
                return d
            print('  (', d['error'].get('code'), ')', flush=True)
        except urllib.error.HTTPError as e:
            w = int(e.headers.get('Retry-After') or 8)
            print('  HTTP', e.code, 'wait', w, flush=True)
            if w > 60:
                sys.exit('blocked, stop')
            time.sleep(w)
        except Exception as e:
            print('  ERR', repr(e)[:80], flush=True)
        time.sleep(3)
    return {}


txt = lambda s: re.sub(r'\s+', ' ', re.sub('<[^>]+>', '', s or '')).strip()
for c in sys.argv[1:]:
    subs = [x['title'][9:] for x in (api(list='categorymembers', cmtitle='Category:' + c, cmtype='subcat', cmlimit=100).get('query') or {}).get('categorymembers', [])]
    d = api(generator='categorymembers', gcmtitle='Category:' + c, gcmtype='file', gcmlimit=60, prop='imageinfo', iiprop='size|mime|extmetadata', iiextmetadatafilter='LicenseShortName|DateTimeOriginal|ImageDescription')
    P = list((d.get('query') or {}).get('pages', {}).values())
    print(f'## {c}: {len(P)} files | subcategories: ' + ' ; '.join(subs)[:900], flush=True)
    for x in P:
        i = (x.get('imageinfo') or [{}])[0]
        m = {k: txt(v.get('value')) for k, v in i.get('extmetadata', {}).items()}
        if 'image' in i.get('mime', '') and FREE.match(m.get('LicenseShortName', '')) and min(i['width'], i['height']) >= 400:
            print('  ', x['title'][5:], '|', m['LicenseShortName'], '|', m.get('DateTimeOriginal', '')[:16], '|', f"{i['width']}x{i['height']}", '|', m.get('ImageDescription', '')[:110], flush=True)
    time.sleep(1.5)
