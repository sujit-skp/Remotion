"""script-tagged.txt -> Story Script.txt + voiceover script.txt (same words). Usage: python -I -X utf8 make_scripts.py"""
import re,json
f='script-tagged.txt'; T=open(f,encoding='utf-8').read()
TAG={'quiet':'dramatic','tense':'tense curiosity','wry':'wry humor','think':'thoughtful reflection'}
story=[];vo=[];lines=0
for p in T.strip().split('\n\n'):
    if p.startswith('## '): story.append(p); continue
    story.append(re.sub(r'\{\w+\}','',p))
    parts=re.split(r'\{(\w+)\}',p); segs=[('confident',parts[0])]+[(TAG[parts[i]],parts[i+1]) for i in range(1,len(parts),2)]
    out=[]
    for tag,tx in segs:
        cur=''
        # sentence end, optional closing quote
        for x in re.split(r'(?<=[.?!])\s+|(?<=[.?!]")\s+',tx.strip()):
            if not x: continue
            cur=(cur+' '+x).strip()
            if len(cur.split())>=9: out.append((tag,cur)); cur=''
        if cur:
            if out and out[-1][0]==tag and len(cur.split())<4: out[-1]=(tag,out[-1][1]+' '+cur)
            else: out.append((tag,cur))
    vo.append('\n'.join(f'[{a}] {b}' for a,b in out)); lines+=len(out)
open('Story Script.txt','w',encoding='utf-8',newline='\n').write('\n\n'.join(story)+'\n')
open('voiceover script.txt','w',encoding='utf-8',newline='\n').write('\n\n'.join(vo)+'\n')
w=lambda t:len(re.sub(r'^\[[^\]]*\]\s*|^## .*$','',t,flags=re.M).split())
print(w('\n\n'.join(vo)),w('\n\n'.join(story)),lines)
a=re.sub(r'^\[[^\]]*\]\s*','','\n'.join(vo),flags=re.M).split(); b=re.sub(r'^## .*$','','\n'.join(story),flags=re.M).split(); print('identical words',a==b)
print([x for x in set(re.findall(r'\b[A-Z]{2,}\b',T))])
