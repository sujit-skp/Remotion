# Stamp the Cucu Adventures logo on 4K thumbnails: white rounded badge (gold edge, soft shadow) in the top-left corner
# (user, 2026-11-23: every thumbnail carries our branding). Overwrites each file in place; run once per thumbnail.
#   python -X utf8 tools/brand-thumbs.py CucuAdventures/Stories/cucu-logo-watermark.png <thumb.png> [<thumb.png> ...]
import sys
from PIL import Image, ImageDraw, ImageFilter

logo_path, thumbs = sys.argv[1], sys.argv[2:]
logo = Image.open(logo_path).convert('RGBA')
for p in thumbs:
    im = Image.open(p).convert('RGBA'); W, H = im.size
    s = W / 3840
    bw, bh, m, r = int(640 * s), int(420 * s), int(56 * s), int(70 * s)
    lw = int(580 * s); lh = int(lw * logo.height / logo.width)
    lg = logo.resize((lw, lh), Image.LANCZOS)
    shadow = Image.new('RGBA', im.size, (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle([m + int(10 * s), m + int(16 * s), m + bw + int(10 * s), m + bh + int(16 * s)], r, fill=(40, 25, 15, 110))
    im = Image.alpha_composite(im, shadow.filter(ImageFilter.GaussianBlur(int(18 * s))))
    badge = Image.new('RGBA', im.size, (0, 0, 0, 0))
    ImageDraw.Draw(badge).rounded_rectangle([m, m, m + bw, m + bh], r, fill=(255, 253, 247, 242), outline=(255, 200, 40, 255), width=int(12 * s))
    im = Image.alpha_composite(im, badge)
    im.alpha_composite(lg, (m + (bw - lw) // 2, m + (bh - lh) // 2))
    im.convert('RGB').save(p, optimize=True)
    print('branded', p, im.size)
