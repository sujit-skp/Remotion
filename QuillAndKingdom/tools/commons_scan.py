"""Lists free Commons photos (file | licence | date | size) for category names C and search words Q typed below. One request at a time, waits when Commons asks.
Run ONE Commons script at a time: two at once got us a 10-minute block (1 Jan 2027). Usage: python -I -X utf8 tools/commons_scan.py > found.txt"""
import json,urllib.error,urllib.request,urllib.parse,re,time
API='https://commons.wikimedia.org/w/api.php?'; UA={'User-Agent':'QuillKingdomResearch/1.0 (educational documentary research)'}
C=[]  # exact category names
Q=[]  # search words
def g(p):
    for t in range(8):
        try: return json.loads(urllib.request.urlopen(urllib.request.Request(API+urllib.parse.urlencode({**p,'format':'json','prop':'imageinfo','iiprop':'size|extmetadata','iiextmetadatafilter':'LicenseShortName|DateTimeOriginal'}),headers=UA),timeout=25).read())
        except urllib.error.HTTPError as e: w=int(e.headers.get('Retry-After') or 15)+2; time.sleep(w)
        except Exception: time.sleep(5)
    return {}
def show(h,d):
    print('##',h)
    for p in list((d.get('query',{}).get('pages') or {}).values())[:40]:
        i=p.get('imageinfo',[{}])[0]; m=i.get('extmetadata',{}); l=m.get('LicenseShortName',{}).get('value','?')
        if i and re.match(r'(?i)(public domain|pd|cc0|cc[ -]by)',l) and min(i['width'],i['height'])>=380: print(f"   {p['title'][5:]} | {l} | {re.sub('<[^>]+>','',m.get('DateTimeOriginal',{}).get('value',''))[:22]} | {i['width']}x{i['height']}",flush=True)
for c in C: show('CAT '+c,g({'action':'query','generator':'categorymembers','gcmtitle':'Category:'+c,'gcmtype':'file','gcmlimit':40})); time.sleep(2)
for q in Q: show('Q '+q,g({'action':'query','generator':'search','gsrsearch':q+' filetype:bitmap','gsrnamespace':6,'gsrlimit':12})); time.sleep(3)
print('DONE')
