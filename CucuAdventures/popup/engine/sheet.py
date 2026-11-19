# Contact sheet: python -X utf8 sheet.py <dir of t_*.jpg> <out.jpg> [cols] [width]
import sys, glob, os
from PIL import Image, ImageDraw
d, out = sys.argv[1], sys.argv[2]; cols = int(sys.argv[3]) if len(sys.argv) > 3 else 6; w = int(sys.argv[4]) if len(sys.argv) > 4 else 480
fs = sorted(glob.glob(os.path.join(d, 't_*.jpg'))); h = w * 9 // 16; rows = (len(fs) + cols - 1) // cols
S = Image.new('RGB', (cols * w, rows * h), 'black'); D = ImageDraw.Draw(S)
for i, f in enumerate(fs):
    im = Image.open(f).convert('RGB').resize((w, h), Image.LANCZOS); x, y = (i % cols) * w, (i // cols) * h; S.paste(im, (x, y))
    D.rectangle([x, y, x + 74, y + 20], fill='black'); D.text((x + 4, y + 4), os.path.basename(f)[2:-4].lstrip('0') + 's', fill='white')
S.save(out, quality=90); print(out, len(fs))
