"""Before every render (run from QuillAndKingdom/): shot starts must rise strictly (planShots throws otherwise — Part 5's
audio pass failed on 2026-12-11 after an out-of-order insert) and every wf() cue word must exist in its beat."""
import json,re,glob
N=len(glob.glob("src/stories/ottoman/shots/p*.tsx"))
bb=json.load(open('Stories/14_OttomanEmpire/beats.json',encoding='utf-8'))
w=json.load(open('Stories/14_OttomanEmpire/words.json',encoding='utf-8'))
prev=-1;bad=0
for n in range(1,N+1):
    src=open(f'src/stories/ottoman/shots/p{n}.tsx',encoding='utf-8').read()
    lst=src[src.index(f'export const p{n}'):]
    for m in re.finditer(r'\{\s*b: (\d+),(?:\s*w: (\d+),)?',lst):
        b=int(m.group(1)); ww=int(m.group(2) or 0)
        t=w[bb[b]['w0']+ww][0] if ww else bb[b]['start']
        if t<=prev: print('ORDER',n,b,ww,t,prev); bad+=1
        prev=t
print('ok' if not bad else bad)

nw=lambda x: re.sub(r"[^a-z0-9']","",str(x).lower())
for n in range(1,N+1):
  src=open(f'src/stories/ottoman/shots/p{n}.tsx',encoding='utf-8').read()
  for m in sorted(set(re.findall(r'wf\((\d+), "([^"]+)"(?:, (\d+))?',src))):
    i=int(m[0]); end=bb[i+1]['w0'] if i+1<len(bb) else len(w)
    c=sum(nw(w[k][2]).startswith(nw(m[1])) for k in range(bb[i]['w0'],end))
    if c<=int(m[2] or 0): print("MISSING CUE",n,m)
print("cues checked")
