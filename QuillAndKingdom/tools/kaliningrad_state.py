"""004 Kaliningrad: keep the part table in plan.md up to date.  python tools/kaliningrad_state.py "<part or range>" "<state>" [next row] ["state"]"""
import sys, re
p = "Stories/004_KaliningradWhereDidEveryoneGo/plan.md"; s = open(p, encoding="utf8").read()
mm = lambda t: f"{t // 60}:{t % 60:02d}"
a = sys.argv[1:]
for k, st in zip(a[::2], a[1::2]):
    n = int(k); row = f"| {n} | {mm((n - 1) * 150)}-{mm(min(n * 150, 2409))} | {st} |"
    m = re.search(rf"^\| {n} \|.*$", s, re.M)
    if m: s = s[:m.start()] + row + s[m.end():]
    else:
        m = re.search(rf"^\| {n - 1} \|.*$", s, re.M); s = s[:m.end()] + "\n" + row + s[m.end():]
    m = re.search(r"^\| (\d+)-17 \|.*$", s, re.M)
    if m and int(m.group(1)) <= n: s = s[:m.start()] + (f"| {n + 1}-17 | | to write; see `NEXT_BEAT` in shots/index.ts |" if n < 17 else "") + s[m.end():]
open(p, "w", encoding="utf8", newline="\n").write(s)
