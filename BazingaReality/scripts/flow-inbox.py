"""Move Google Flow downloads for an BazingaReality story straight into the story folder (no DevKathaHQ code involved).

  py -3.11 -X utf8 BazingaReality/scripts/flow-inbox.py "<story folder name>" <subfolder> [--expect N] [--minutes M]

The Flow auto-pilot extension saves files as Downloads/DevKathaHQ/<story>/sceneNNN__<name>.jpg. This watches that folder and
moves each finished file to BazingaReality/Stories/<story>/media/images/originals/<subfolder>/sceneN.<ext> (an older file of the
same scene goes to a replaced/ subfolder). Stops after N files or M minutes.
"""
import os
import re
import sys
import time
from pathlib import Path

args = sys.argv[1:]
if len(args) < 2:
    raise SystemExit(__doc__)
story, sub = args[0], args[1]
expect = int(args[args.index("--expect") + 1]) if "--expect" in args else 999
minutes = float(args[args.index("--minutes") + 1]) if "--minutes" in args else 60

src = Path(os.environ["USERPROFILE"]) / "Downloads" / "DevKathaHQ" / story
dst = Path(__file__).resolve().parents[1] / "Stories" / story / "media" / "images" / "originals" / sub
dst.mkdir(parents=True, exist_ok=True)
end = time.time() + minutes * 60
moved = 0
print(f"watching {src} -> {dst}", flush=True)
while time.time() < end and moved < expect:
    if src.exists():
        for f in sorted(src.iterdir()):
            m = re.match(r"scene(\d+)__", f.name)
            if not m or f.suffix.lower() in (".crdownload", ".tmp") or not f.is_file():
                continue
            size = f.stat().st_size
            time.sleep(1.5)
            if not f.exists() or f.stat().st_size != size:  # still being written
                continue
            n = int(m.group(1))
            out = dst / f"scene{n}{f.suffix.lower()}"
            if out.exists():
                (dst / "replaced").mkdir(exist_ok=True)
                out.rename(dst / "replaced" / f"scene{n}__{int(time.time())}{out.suffix}")
            f.rename(out)
            moved += 1
            print(f"{time.strftime('%H:%M:%S')}  {f.name} -> {out.name}", flush=True)
    time.sleep(3)
if src.exists() and not any(src.iterdir()):
    src.rmdir()
print(f"done: {moved} file(s)", flush=True)
