"""Recolour Story 11 v1 scene code (copied into src/ScamV2) into the Cybercrime Neon palette.
Usage: python -I -X utf8 recolor-v2.py <ScamV2 dir> [files relative to it …]  (prints the mapping it applied).
With no file list it does hook + part1 + lib (the first run). Later parts: pass ONLY the new part's files, e.g.
`recolor-v2.py src/ScamV2 part2/ch1b.tsx` — lib is already neon and must not be remapped twice."""
import colorsys, re, sys, pathlib

root = pathlib.Path(sys.argv[1])
files = [root / f for f in sys.argv[2:]] if len(sys.argv) > 2 else [root / "hook.tsx", root / "part1" / "ch1.tsx"] + [p for p in (root / "lib").glob("*.tsx") if p.name not in ("cast.tsx", "PinkBrain.tsx", "host.tsx", "view.tsx")]

NEON = {"cyan": (0x00, 0xE5, 0xFF), "blue": (0x24, 0x6B, 0xFD), "purple": (0xA8, 0x55, 0xF7), "pink": (0xFF, 0x2E, 0x88), "red": (0xFF, 0x3B, 0x3B), "green": (0x00, 0xFF, 0xA3)}

def hx(rgb):
    return "#%02X%02X%02X" % tuple(max(0, min(255, round(c))) for c in rgb)

def hsl(h, s, l):
    r, g, b = colorsys.hls_to_rgb(h / 360, l, s)
    return hx((r * 255, g * 255, b * 255))

def mix(a, b, k):
    return tuple(a[i] + (b[i] - a[i]) * k for i in range(3))

BG = (0x08, 0x0B, 0x16)

def neon_for(h):
    if h < 12 or h >= 345:
        return "red"
    if h < 40:
        return "pink"  # orange / coral → pink alert
    if h < 70:
        return "green"  # gold / mustard → money green
    if h < 170:
        return "green"
    if h < 200:
        return "cyan"
    if h < 235:
        return "blue"
    if h < 300:
        return "purple"
    return "pink"

def remap(c):
    c = c.lower()
    if len(c) == 4:
        c = "#" + "".join(ch * 2 for ch in c[1:])
    r, g, b = (int(c[i : i + 2], 16) for i in (1, 3, 5))
    h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
    h *= 360
    # skin tones stay (warm, light, moderately saturated)
    if 12 <= h <= 35 and 0.78 <= l <= 0.93 and 0.55 <= s:
        return None
    if l >= 0.7:  # whites, creams, pastels → dark panels with a hint of the old hue
        if s <= 0.25:
            hue = 228
        elif h < 70 or h >= 330:
            hue = 255  # warm pastels (cream, peach, butter) -> indigo night
        elif h < 170:
            hue = 196  # greens -> teal navy
        else:
            hue = h
        return hsl(hue, 0.5 if s > 0.25 else 0.45, 0.075 + (1 - l) * 0.35)
    if s < 0.18:  # greys / inks
        if l < 0.3:
            return hsl(228, 0.35, 0.16 + l * 0.35)  # dark objects (TV frame, phone) → slate, visible on #080B16
        return hsl(225, 0.22, 0.25 + (l - 0.3) * 0.9)
    if 15 <= h <= 50 and l < 0.5:  # browns (wood, hair-ish props) → dark indigo furniture
        return hsl(232, 0.42, 0.14 + l * 0.35)
    n = NEON[neon_for(h)]
    if l < 0.35:
        return hx(mix(BG, n, 0.45))
    return hx(n)

pat = re.compile(r"#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b(?![0-9a-fA-F])")
seen = {}
for f in files:
    src = f.read_text(encoding="utf8")
    def sub(m):
        new = remap(m.group(0))
        if new is None:
            return m.group(0)
        seen[m.group(0).lower()] = new
        return new
    out = pat.sub(sub, src)
    # palette: neon PAL instead of the core one
    out = re.sub(r'import \{ PAL \} from "\.\./\.\./core";', 'import { PAL } from "./neon";', out)
    f.write_text(out, encoding="utf8")
for k, v in sorted(seen.items()):
    print(k, "->", v)
