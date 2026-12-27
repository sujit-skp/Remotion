"""Search Commons for free images: python -I -X utf8 commons_search.py <queries.txt>  (one query per line; prints title | licence | size).
Says FAILED when Commons refused the request, so an empty answer really means nothing free was found."""
import json,sys,time,urllib.parse,urllib.request,re
UA={"User-Agent":"QuillKingdomResearch/1.0 (educational documentary research)"}
FREE=re.compile(r"^(public domain|pd|cc0|cc[ -]by(-sa)?([ -]\d\.\d)?)",re.I)
qs=[l.strip() for l in open(sys.argv[1],encoding='utf-8') if l.strip()]
for q in qs:
    p={"action":"query","generator":"search","gsrsearch":q+" filetype:bitmap","gsrnamespace":6,"gsrlimit":12,"prop":"imageinfo","iiprop":"size|extmetadata","iiextmetadatafilter":"LicenseShortName|Artist","format":"json"}
    for w in (0,30,60,120):
        time.sleep(w)
        try:
            d=json.load(urllib.request.urlopen(urllib.request.Request("https://commons.wikimedia.org/w/api.php?"+urllib.parse.urlencode(p),headers=UA),timeout=60)); break
        except Exception as e: d=None
    print("##",q,"" if d and "error" not in d else "FAILED (throttled): run this query again",flush=True)
    for x in sorted(((d or {}).get("query",{}).get("pages",{}) or {}).values(),key=lambda x:x.get("index",0)):
        ii=x["imageinfo"][0]; lic=ii.get("extmetadata",{}).get("LicenseShortName",{}).get("value","?")
        if FREE.match(lic) and min(ii["width"],ii["height"])>=300: print("  ",x["title"],"|",lic,"|",ii["width"],"x",ii["height"],flush=True)
    time.sleep(3)
