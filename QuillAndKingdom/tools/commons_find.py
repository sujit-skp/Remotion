"""Search free Wikimedia Commons photos: prints HTTP problems and the raw number of hits (commons_scan.py hides "search too busy" as 0 hits).
Short queries of 1-3 words work best. Run one Commons script at a time.
Usage: python -I -X utf8 tools/commons_find.py "Wotrubakirche" "Oberes Belvedere Wien" """
import json,re,sys,time,urllib.error,urllib.parse,urllib.request
U={'User-Agent':'QuillKingdomResearch/1.0 (educational documentary research)'}
def q(s,n=14):
    p={'action':'query','format':'json','generator':'search','gsrsearch':s,'gsrnamespace':6,'gsrlimit':n,'prop':'imageinfo','iiprop':'size|mime|extmetadata','iiextmetadatafilter':'LicenseShortName|DateTimeOriginal'}
    for t in range(5):
        try:
            d=json.loads(urllib.request.urlopen(urllib.request.Request('https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(p),headers=U),timeout=20).read())
            if 'busy' in str(d.get('error')): time.sleep(12); continue
            return d
        except urllib.error.HTTPError as e:
            w=int(e.headers.get('Retry-After') or 10); print('  HTTP',e.code,'wait',w,flush=True)
            if w>60: sys.exit('blocked, stop')
            time.sleep(w+1)
        except Exception as e: print('  ERR',repr(e)[:100]); time.sleep(3)
    return {}
for s in sys.argv[1:]:
    d=q(s); P=list((d.get('query') or {}).get('pages',{}).values()); print('##',s,len(P),d.get('error') or '',flush=True)
    for x in sorted(P,key=lambda x:x.get('index',0)):
        i=(x.get('imageinfo') or [{}])[0]; m=i.get('extmetadata',{}); l=m.get('LicenseShortName',{}).get('value','?')
        if 'image' in i.get('mime','') and re.match(r'(?i)(public domain|pd|cc0|cc[ -]by)',l) and min(i['width'],i['height'])>=400: print('  ',x['title'][5:],'|',l,'|',re.sub('<[^>]+>','',m.get('DateTimeOriginal',{}).get('value',''))[:12],'|',f"{i['width']}x{i['height']}",flush=True)
    time.sleep(2)
