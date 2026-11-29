# Mongol (kit3d) part checker: every cue("...") and shot `at:` phrase must exist in the VO timings (hyphen/dash-joined
# words are ONE token there); prints the part's frame range and the mid-frame of each shot (for the stills check).
#   python -X utf8 QuillAndKingdom/tools/mn_shotmids.py <part.tsx> "<first shot phrase>" "<next part's first phrase>"
import json, re, sys, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
vo = json.load(open(os.path.join(ROOT, "Stories/06_MongolEmpire/voiceover.json"), encoding="utf8"))
W = [(re.sub(r"[^a-z0-9']", "", w["w"].lower()), w["s"]) for l in vo["lines"] for w in l["words"]]


def cue(p, after=0):
    ps = [x for x in (re.sub(r"[^a-z0-9']", "", y.lower()) for y in p.split()) if x]
    for i, (n, s) in enumerate(W):
        if s < after - 0.01:
            continue
        if all(i + j < len(W) and W[i + j][0] == ps[j] for j in range(len(ps))):
            return s
    return None


f, first, endp = sys.argv[1:4]
src = open(f, encoding="utf8").read()
bad = [p for p in sorted(set(re.findall(r'cue\("([^"]+)"', src))) if cue(p) is None]
# skit helpers (`...woolSkit(),` inside the shot list, `function woolSkit()` below it): splice their shots in place
funcs = {}
for m in re.finditer(r"\nfunction (\w+)\(\)[^\n]*\{", src):
    body_end = src.find("\n}\n", m.end())
    funcs[m.group(1)] = src[m.start(): body_end + 3]
for name, body in funcs.items():
    src = src.replace(body, "")
    src = src.replace(f"...{name}(),", "\n".join(f"at: {a}," for a in re.findall(r'\bat: ("[^"]+"),', body)))
ats = re.findall(r'\bat: ("[^"]+")\s*[,}]', src)
prev = cue(first) - 1
starts = []
for a in ats:
    c = cue(a.strip('"'), prev)
    if c is None:
        bad.append("AT " + a)
        continue
    s = max(prev + 0.4, c - 0.12)
    starts.append(s)
    prev = s
end = cue(endp) - 0.3
starts.append(end)
short = [(ats[i], round(b - a, 2)) for i, (a, b) in enumerate(zip(starts, starts[1:])) if b - a < 1.2]
print("BAD", bad, "| shots", len(ats), "| frames", round(starts[0] * 30), round(end * 30) - 1, f"| {end - starts[0]:.1f} s")
print("SHORT (<1.2 s)", short)
print(" ".join(str(round((a + b) / 2 * 30)) for a, b in zip(starts, starts[1:])))
