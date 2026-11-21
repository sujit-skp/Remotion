"""Level-matched copies of the shared SFX library: every sound at the same peak, so a cue's volume means the same thing
for every sound (the raw library peaks anywhere from -38 dB to -2 dB; a -32 dB bell got lost under the voice in the
Pumpkin film). The originals in BazingaReality/public/sfx stay as they are (BazingaReality mixes them as-is).

    python -X utf8 tools/sfxnorm.py                 # (re)build BazingaReality/public/sfx/norm/*.mp3 at -14 dB peak, skip up-to-date files
    python -X utf8 tools/sfxnorm.py --peak -12      # another target
    python -X utf8 tools/sfxnorm.py --link CucuAdventures   # also hard-link the norm folder into <project>/public/sfx/norm

Use in a film: staticFile(`sfx/norm/${name}.mp3`). Needs ffmpeg on PATH.
"""
import argparse
import os
import re
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "BazingaReality", "public", "sfx")
OUT = os.path.join(SRC, "norm")


def peak(path):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", "volumedetect", "-f", "null", "-"], capture_output=True, text=True)
    m = re.search(r"max_volume: (-?[\d.]+) dB", r.stderr)
    return float(m.group(1)) if m else None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--peak", type=float, default=-14.0)
    ap.add_argument("--link", action="append", default=[])
    a = ap.parse_args()
    os.makedirs(OUT, exist_ok=True)
    done = 0
    for f in sorted(os.listdir(SRC)):
        if not f.endswith(".mp3"):
            continue
        src, dst = os.path.join(SRC, f), os.path.join(OUT, f)
        if os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src):
            continue
        p = peak(src)
        if p is None:
            print("skip (no level):", f)
            continue
        gain = a.peak - p
        subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", src, "-af", f"volume={gain:.2f}dB,alimiter=limit=0.98", "-b:a", "192k", dst], check=True)
        print(f"{f:28s} {p:6.1f} dB -> {a.peak:.0f} dB")
        done += 1
    print(f"{done} files written to {OUT}")
    for proj in a.link:
        dst_dir = os.path.join(ROOT, proj, "public", "sfx", "norm")
        os.makedirs(dst_dir, exist_ok=True)
        n = 0
        for f in os.listdir(OUT):
            d = os.path.join(dst_dir, f)
            if os.path.exists(d):
                os.remove(d)
            os.link(os.path.join(OUT, f), d)
            n += 1
        print(f"linked {n} files into {dst_dir}")


if __name__ == "__main__":
    main()
