# dive-strip.py <motion dir> <out.jpg> <from> <to> [<from> <to> …]: rows of the 0.1 s motion frames around each transition
import sys, os
from PIL import Image, ImageDraw
d, out, v = sys.argv[1], sys.argv[2], [float(a) for a in sys.argv[3:]]
rows = []
for a, b in zip(v[::2], v[1::2]):
    ts = [round(a + i * 0.1, 1) for i in range(int(round((b - a) * 10)) + 1)]
    rows += [ts[i:i + 8] for i in range(0, len(ts), 8)]
sh = Image.new("RGB", (8 * 244, len(rows) * 139), "black")
for r, ts in enumerate(rows):
    for c, t in enumerate(ts):
        f = f"{d}/m{t:06.1f}.jpg"
        if not os.path.exists(f):
            # start offset such as 148.27 → nearest name
            import glob
            f = min(glob.glob(d + "/m*.jpg"), key=lambda q: abs(float(os.path.basename(q)[1:-4]) - t))
        im = Image.open(f).convert("RGB").resize((242, 136)); q = ImageDraw.Draw(im); q.rectangle((0, 0, 36, 11), fill="black"); q.text((1, 0), f"{t:.1f}", fill="white")
        sh.paste(im, (c * 244, r * 139))
sh.save(out, quality=88)
