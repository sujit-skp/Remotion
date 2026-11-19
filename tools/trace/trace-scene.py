"""Vectorise a full scene image (downscaled to 1920 wide) to an SVG file with vtracer."""
import sys
import cv2
import vtracer

src, out = sys.argv[1], sys.argv[2]
img = cv2.imread(src, cv2.IMREAD_COLOR)
h, w = img.shape[:2]
W = 1920
H = round(h * W / w)
img = cv2.resize(img, (W, H), interpolation=cv2.INTER_AREA)
rgba = cv2.cvtColor(img, cv2.COLOR_BGR2RGBA)
pixels = [tuple(int(v) for v in p) for p in rgba.reshape(-1, 4)]
svg = vtracer.convert_pixels_to_svg(pixels, size=(W, H), colormode="color", hierarchical="stacked", mode="spline",
                                    filter_speckle=8, color_precision=6, layer_difference=20, corner_threshold=60,
                                    length_threshold=4.0, splice_threshold=45, path_precision=1)
svg = svg.replace("<svg ", f'<svg viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice" ', 1)
open(out, "w", encoding="utf8").write(svg)
print(out, W, H, "paths", svg.count("<path"), "KB", len(svg) // 1024)
