"""Cut the user's script by whole paragraphs/sentences only (wording untouched).
usage: python -I -X utf8 cut.py list            -> numbered paragraphs
       python -I -X utf8 cut.py apply cuts.txt  -> v2/script-cut.txt + counts
cuts.txt lines: P12            drop paragraph 12
                S12:substring  drop the sentence of paragraph 12 that contains substring
                F12:old|new    fact fix (minimal wording change, listed for the user)
"""
import re, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent.parent
SRC = HERE / 'If You Never Sleep in a Bed Again.md'
def paras():
    out = []; sec = None
    for l in SRC.read_text(encoding='utf8').splitlines():
        s = l.strip()
        if not s or s == '---': continue
        if s.startswith('## '): sec = s[3:]; continue
        if s.startswith('**Target') or s.startswith('**Format') or s.startswith('# '): continue
        out.append((sec, s))
    return out
def plain(s):  # markdown emphasis off; spoken text
    return s.replace('***', '').replace('**', '').replace('*', '')
def words(s): return len(re.findall(r"[A-Za-z0-9’'\-]+", s))
def sents(s): return re.split(r'(?<=[.!?…])\s+(?=[A-Z“"*])', s)
P = paras()
if sys.argv[1] == 'list':
    cur = None
    for i, (sec, s) in enumerate(P):
        if sec != cur: print('##', sec); cur = sec
        t = plain(s); print(f'P{i} [{words(t)}] {t[:110]}')
    print('TOTAL', sum(words(plain(s)) for _, s in P))
else:
    drop, sdrop, fix = set(), {}, {}
    for l in pathlib.Path(sys.argv[2]).read_text(encoding='utf8').splitlines():
        l = l.split('#')[0].strip()
        if not l: continue
        m = re.match(r'([PSF])(\d+)(?::(.*))?$', l)
        k, i, rest = m.group(1), int(m.group(2)), m.group(3)
        if k == 'P': drop.add(i)
        elif k == 'S': sdrop.setdefault(i, []).append(rest)
        else: fix.setdefault(i, []).append(rest.split('|'))
    out, cur, used = [], None, set()
    for i, (sec, s) in enumerate(P):
        if i in drop: continue
        ss = sents(s)
        for sub in sdrop.get(i, []):
            hit = [x for x in ss if sub in x]
            assert len(hit) == 1, (i, sub, hit)
            ss.remove(hit[0])
        t = ' '.join(ss)
        for old, new in fix.get(i, []):
            assert old in t, (i, old); t = t.replace(old, new)
        if sec != cur: out.append(f'## {sec}'); cur = sec
        out.append(f'P{i}\t{t}')
    (HERE / 'v2' / 'script-cut.txt').write_text('\n'.join(out) + '\n', encoding='utf8')
    body = [plain(x.split('\t', 1)[1]) for x in out if '\t' in x]
    w = sum(words(b) for b in body); print('kept words', w, '≈ min @152:', round(w / 152, 1))
    # per section
    cur = None; acc = {}
    for x in out:
        if x.startswith('## '): cur = x[3:]; acc[cur] = 0
        else: acc[cur] += words(plain(x.split('\t', 1)[1]))
    for k, v in acc.items(): print(f'  {v:5d}  {k}')
