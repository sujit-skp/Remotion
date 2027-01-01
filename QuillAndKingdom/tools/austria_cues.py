# 005 Austria: every wf(beat,"word"[,n]) in shots/p*.tsx must exist in the voiceover, and lie inside its shot. Also prints a time range's lines (--lines from to).
import json,re,sys,glob
B=json.load(open('Stories/005_RedArmyLeavesAustria/beats.json',encoding='utf-8')); W=json.load(open('Stories/005_RedArmyLeavesAustria/words.json',encoding='utf-8'))
nw=lambda s: re.sub(r"[^\w]","",str(s).lower().replace("’","'")).replace("_","")
def wf(b,w,n=0):
    e=B[b+1]['w0'] if b+1<len(B) else len(W)
    h=[W[i][0] for i in range(B[b]['w0'],e) if nw(W[i][2]).startswith(nw(w))]
    return h[n] if len(h)>n else None
if len(sys.argv)>1 and sys.argv[1]=='--lines':
    a,z=float(sys.argv[2]),float(sys.argv[3])
    for i,b in enumerate(B):
        t=W[b['w0']][0]; e=W[B[i+1]['w0']][0] if i+1<len(B) else 1e9
        if e>a and t<z: print(f"b{i} {t:.2f}", ' '.join(str(W[j][2]) for j in range(b['w0'],B[i+1]['w0'] if i+1<len(B) else len(W))))
elif len(sys.argv)>1 and sys.argv[1]=='--covers':
    m=re.search(r'NEXT_BEAT = (\d+)',open('src/stories/austria/shots/index.ts',encoding='utf-8').read()); end=int(sys.argv[2])*150+1
    if m and int(m[1])<len(B) and B[int(m[1])]['start']<end: sys.exit(f"part {sys.argv[2]} is not covered: shots end at {B[int(m[1])]['start']:.1f} s, needed {end} s")
    # the shot that crosses the part's end needs a shot AFTER it, or its length (and its camera move) is wrong: Part 3 -> 4, 1 Jan 2027
    last=max(int(x) for f in glob.glob('src/stories/austria/shots/c*.tsx') for x in re.findall(r'(?m)^  (?:d|mp|card|close)\((\d+), ',open(f,encoding='utf-8').read()))
    if m and int(m[1])<len(B) and W[B[last]['w0']][0]<end-1: sys.exit(f"part {sys.argv[2]}: the last shot b{last} starts at {W[B[last]['w0']][0]:.1f} s, before the part's end: write one more shot after it")
    print('shot list covers part',sys.argv[2])
else:
    n=bad=0
    for f in sorted(glob.glob('src/stories/austria/shots/c*.tsx')):
        for m in re.finditer(r'wf\((\d+), "([^"]+)"(?:, (\d+))?\)',open(f,encoding='utf-8').read()):
            n+=1
            if wf(int(m[1]),m[2],int(m[3] or 0)) is None: bad+=1; print('MISSING',f,m[0])
    print(n,'cues,',bad,'missing')
