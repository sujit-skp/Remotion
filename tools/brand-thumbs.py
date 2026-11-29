# Stamp the Cucu Adventures logo on 4K thumbnails: white rounded badge (gold edge, soft shadow) in the top-left corner
# (user, 2026-11-23: every thumbnail carries our branding). Overwrites each file in place; run once per thumbnail.
#   python -X utf8 tools/brand-thumbs.py CucuAdventures/Stories/cucu-logo-watermark.png <thumb.png> [<thumb.png> ...] [--scale 0.55]
# Default (user 2026-11-29: "small and transparent"): just the logo, 85% opaque with a soft shadow, no white box.
# --badge = the old white rounded badge. Size: --scale (default 0.55 = small; user 2026-11-29: "we need to have a small branding on the thumbnails"; 1.0 = the old 640 px badge).
import sys
from PIL import Image, ImageDraw, ImageFilter

args = sys.argv[1:]
K = 0.55
if '--scale' in args:
    i = args.index('--scale'); K = float(args[i + 1]); del args[i:i + 2]
BADGE = '--badge' in args
if BADGE: args.remove('--badge')
logo_path, thumbs = args[0], args[1:]
logo = Image.open(logo_path).convert('RGBA')
for p in thumbs:
    im = Image.open(p).convert('RGBA'); W, H = im.size
    s = W / 3840 * K
    bw, bh, m, r = int(640 * s), int(420 * s), int(56 * s), int(70 * s)
    lw = int(580 * s); lh = int(lw * logo.height / logo.width)
    lg = logo.resize((lw, lh), Image.LANCZOS)
    if not BADGE:
        a = lg.getchannel('A').point(lambda v: int(v * .85)); lg.putalpha(a)
        sh = Image.new('RGBA', im.size, (0, 0, 0, 0)); sl = Image.new('RGBA', lg.size, (30, 20, 10, 0)); sl.putalpha(a.point(lambda v: int(v * .45)))
        sh.alpha_composite(sl, (m + int(6 * s), m + int(10 * s)))
        im = Image.alpha_composite(im, sh.filter(ImageFilter.GaussianBlur(max(1, int(14 * s)))))
        im.alpha_composite(lg, (m, m))
        im.convert('RGB').save(p, optimize=True)
        print('branded (transparent)', p, im.size)
        continue
    shadow = Image.new('RGBA', im.size, (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle([m + int(10 * s), m + int(16 * s), m + bw + int(10 * s), m + bh + int(16 * s)], r, fill=(40, 25, 15, 110))
    im = Image.alpha_composite(im, shadow.filter(ImageFilter.GaussianBlur(int(18 * s))))
    badge = Image.new('RGBA', im.size, (0, 0, 0, 0))
    ImageDraw.Draw(badge).rounded_rectangle([m, m, m + bw, m + bh], r, fill=(255, 253, 247, 242), outline=(255, 200, 40, 255), width=int(12 * s))
    im = Image.alpha_composite(im, badge)
    im.alpha_composite(lg, (m + (bw - lw) // 2, m + (bh - lh) // 2))
    im.convert('RGB').save(p, optimize=True)
    print('branded', p, im.size)
