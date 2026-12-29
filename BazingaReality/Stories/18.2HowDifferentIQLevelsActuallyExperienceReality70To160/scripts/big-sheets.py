# big-sheets.py <stills dir> <out prefix>: every still of a part, 3 per row, large enough to judge (12 per sheet, labelled with film time)
import sys, glob, os
from PIL import Image, ImageDraw, ImageFont
d, o = sys.argv[1:3]; fs = sorted(glob.glob(d + "/t0*.jpg") + glob.glob(d + "/t1*.jpg")); f = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 22)
for k in range(0, len(fs), 12):
    g = fs[k:k + 12]; s = Image.new("RGB", (3 * 804, ((len(g) + 2) // 3) * 454))
    for i, n in enumerate(g):
        m = Image.open(n).convert("RGB").resize((800, 450)); q = ImageDraw.Draw(m); q.rectangle((0, 0, 92, 26), fill="black"); q.text((4, 1), os.path.basename(n)[1:-4], font=f, fill="white"); s.paste(m, ((i % 3) * 804, (i // 3) * 454))
    s.save(f"{o}{k // 12}.jpg", quality=86)
print((len(fs) + 11) // 12, "sheets")
