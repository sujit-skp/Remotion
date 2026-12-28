"""Before every stills pass or render (run from QuillAndKingdom/): shot starts must rise strictly (planShots throws
otherwise) and every wf() cue word must exist in its beat. Knows `w:` offsets and `at: wf(b,"word",n) - 0.3`."""
import json,re,glob
D='Stories/16_BalticFleet1904/'
N=len(glob.glob("src/stories/baltic/shots/p[0-9]*.tsx"))
bb=json.load(open(D+'beats.json',encoding='utf-8')); w=json.load(open(D+'words.json',encoding='utf-8'))
nw=lambda x: re.sub(r"[^a-z0-9']","",str(x).lower())
def cue(b,word,n):
    end=bb[b+1]['w0'] if b+1<len(bb) else len(w)
    hits=[k for k in range(bb[b]['w0'],end) if nw(w[k][2]).startswith(nw(word))]
    return w[hits[n]][0] if len(hits)>n else None
bad=0; prev=-1; starts=[]
for n in range(1,N+1):
    src=open(f'src/stories/baltic/shots/p{n}.tsx',encoding='utf-8').read()
    for b,word,k in sorted(set(re.findall(r'wf\((\d+), "([^"]+)"(?:, (\d+))?\)',src))):
        if cue(int(b),word,int(k or 0)) is None: print('MISSING CUE',n,b,word,k,'| beat:',' '.join(str(x[2]) for x in w[bb[int(b)]['w0']:(bb[int(b)+1]['w0'] if int(b)+1<len(bb) else len(w))])); bad+=1
    lst=src[src.index(f'export const p{n}'):]
    for m in re.finditer(r'\{\s*b: (\d+),(?:\s*w: (\d+),)?(?:\s*at: wf\((\d+), "([^"]+)"(?:, (\d+))?\)\s*([-+] [\d.]+)?)?',lst):
        b=int(m.group(1)); t=w[bb[b]['w0']+int(m.group(2) or 0)][0] if m.group(2) else bb[b]['start']
        if m.group(3): t=(cue(int(m.group(3)),m.group(4),int(m.group(5) or 0)) or 0)+float((m.group(6) or '0').replace(' ',''))
        if t<=prev: print('ORDER',n,b,round(t,2),round(prev,2)); bad+=1
        if starts and t-prev>14: print('LONG SHOT',f'{t-prev:.1f}s before p{n} b{b}')
        prev=t; starts.append(t)
print(f'{len(starts)} shots, {bad} faults')
