"""Remove the small grey "AI" pill that some Flow 2K stills carry in the extreme bottom-right corner (seen 2026-12-02 on
scenes 19, 22, 23; ~50x35 px centred ~57 px from the right and ~50 px from the bottom of a 2752x1536 image). OpenCV inpaint
over a fixed rounded box; a no-op-looking repaint of a tiny corner patch where there is no badge. Writes IN PLACE (the
file keeps its inode, so the hard link in public/ stays the same file).
    python -X utf8 scripts/ai_badge.py <png> [<png> ...]
"""
import sys
import numpy as np, cv2
for f in sys.argv[1:]:
    im = cv2.imread(f)
    h, w = im.shape[:2]
    cx, cy = w - 57, h - 50
    m = np.zeros((h, w), np.uint8)
    cv2.rectangle(m, (cx - 36, cy - 24), (cx + 36, cy + 24), 255, -1)
    out = cv2.inpaint(im, m, 7, cv2.INPAINT_TELEA)
    ok, buf = cv2.imencode('.png', out)
    with open(f, 'r+b') as fh:  # same inode: truncate + write in place
        fh.seek(0); fh.write(buf.tobytes()); fh.truncate()
    print('badge-cleaned', f.split('/')[-1])
