"""Turn Google Flow downloads into numbered, watermark-free scene images.

    py -3.11 DevKathaHQ/tools/prep_images.py "DevKathaHQ/Stories/01 Banasura Katha"            number + clean everything in media/images/inbox/
    py -3.11 DevKathaHQ/tools/prep_images.py "DevKathaHQ/Stories/01 Banasura Katha" --dry-run  show the order, change nothing
    py -3.11 DevKathaHQ/tools/prep_images.py "DevKathaHQ/Stories/01 Banasura Katha" --as 12    a regenerated image replaces scene12
    py -3.11 DevKathaHQ/tools/prep_images.py <story> --start 41                                 number from scene41 (default: after the last sceneN)

1. Order: files named by the Flow extension (scene007__….jpg) use that scene number (newest take wins). Other files
   in media/images/inbox/ are numbered by arrival (file modified time = when Flow's download landed),
   ties broken by the timestamp in Flow's file name (…_2K_202609062005.jpeg), then by name.
2. Watermark: Gemini puts its sparkle in a fixed square at the bottom-right corner (96 px logo, 64 px margin when both
   sides are over 1024 px, else 48 px / 32 px). Only the sparkle's own shape (gemini-sparkle-96.png, measured from real
   Flow images) is inpainted with LaMa (iopaint, GPU) and pasted back, so everything else stays exactly as Flow made it.
   Flat areas (plain sky) get a smooth OpenCV fill instead, because LaMa leaves specks there.
   --square inpaints the whole square instead. --opencv uses OpenCV instead
   (no iopaint needed, softer result).
3. Output: media/images/sceneN.png. The originals move to media/images/originals/, and media/images/order.csv records
   scene, original name, arrival time, so nothing is lost and the order can be checked.
"""
import argparse
import csv
import os
import re
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime
from pathlib import Path

import cv2
import numpy as np

EXTS = {".png", ".jpg", ".jpeg", ".webp"}
FLAT = 1.0  # mean Laplacian around the sparkle below this = flat area (measured: sky 0.4, clouds 1.4, detail 4–11)
PAD = 10  # extra pixels around the logo square (fallback mask)
SPARKLE = Path(__file__).with_name("gemini-sparkle-96.png")  # the sparkle's shape, slightly grown, in its 96-px square


def read(p: Path):
    # cv2.imread can't open non-ASCII paths on Windows (Flow names files with "…")
    return cv2.imdecode(np.fromfile(str(p), np.uint8), cv2.IMREAD_COLOR)


def write_png(p: Path, img):
    ok, buf = cv2.imencode(".png", img)
    if not ok:
        raise RuntimeError(f"cannot encode {p}")
    buf.tofile(str(p))


def logo_box(w: int, h: int):
    size, margin = (96, 64) if w > 1024 and h > 1024 else (48, 32)
    x0, y0 = w - margin - size, h - margin - size
    return max(0, x0 - PAD), max(0, y0 - PAD), min(w, x0 + size + PAD), min(h, y0 + size + PAD)


def logo_mask(w: int, h: int, square: bool):
    """Full-size mask: the sparkle's own shape (default) or the whole padded square."""
    m = np.zeros((h, w), np.uint8)
    size, margin = (96, 64) if w > 1024 and h > 1024 else (48, 32)
    if square or not SPARKLE.exists():
        x0, y0, x1, y1 = logo_box(w, h)
        m[y0:y1, x0:x1] = 255
        return m
    shape = cv2.imdecode(np.fromfile(str(SPARKLE), np.uint8), cv2.IMREAD_GRAYSCALE)
    if size != shape.shape[0]:
        shape = cv2.resize(shape, (size, size), interpolation=cv2.INTER_AREA)
    x0, y0 = w - margin - size, h - margin - size
    m[y0:y0 + size, x0:x0 + size] = np.where(shape > 127, 255, 0)
    return m


def flow_stamp(name: str) -> str:
    m = re.search(r"_(\d{12,14})(?:\D|$)", name)
    return m.group(1) if m else ""


def next_scene(images: Path) -> int:
    nums = [int(m.group(1)) for p in images.glob("scene*.png") if (m := re.fullmatch(r"scene(\d+)", p.stem))]
    return max(nums, default=0) + 1


def is_flat(img, m) -> bool:
    """Plain sky/wall around the sparkle: LaMa leaves specks there, a smooth OpenCV fill is cleaner."""
    k = lambda r: cv2.dilate(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (r, r)))
    ring = (k(31) > 0) & ~(k(7) > 0)
    g = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY).astype(np.float32)
    return float(np.abs(cv2.Laplacian(g, cv2.CV_32F))[ring].mean()) < FLAT


def clean_lama(jobs, cpu: bool):
    """jobs: list of (img, mask). Returns the inpainted images."""
    with tempfile.TemporaryDirectory() as t:
        src, msk, out = Path(t, "src"), Path(t, "mask"), Path(t, "out")
        for d in (src, msk, out):
            d.mkdir()
        for i, (img, m) in enumerate(jobs):
            write_png(src / f"{i}.png", img)
            write_png(msk / f"{i}.png", m)
        cmd = [sys.executable, "-m", "iopaint", "run", "--model=lama", f"--device={'cpu' if cpu else 'cuda'}",
               f"--image={src}", f"--mask={msk}", f"--output={out}"]
        subprocess.run(cmd, check=True)
        return [read(out / f"{i}.png") for i in range(len(jobs))]


def clean_opencv(jobs):
    res = []
    for img, m in jobs:
        res.append(cv2.inpaint(img, m, 7, cv2.INPAINT_TELEA))
    return res


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("story", help="story folder (uses media/images/inbox) or any folder of images with --inbox")
    ap.add_argument("--inbox", help="folder with the Flow downloads (default: <story>/media/images/inbox)")
    ap.add_argument("--start", type=int, help="first scene number (default: after the last sceneN.png)")
    ap.add_argument("--as", dest="as_", type=int, help="one image only: save it as this scene number (replaces it)")
    ap.add_argument("--dry-run", action="store_true", help="print the order, change nothing")
    ap.add_argument("--keep-logo", action="store_true", help="only number the files, don't remove the watermark")
    ap.add_argument("--square", action="store_true", help="inpaint the whole logo square instead of the sparkle shape")
    ap.add_argument("--opencv", action="store_true", help="OpenCV inpaint instead of LaMa")
    ap.add_argument("--cpu", action="store_true", help="run LaMa on the CPU")
    a = ap.parse_args()

    story = Path(a.story).resolve()
    # story images live in media/images/ (all projects, 2026-10-17); older stories may still use images/
    images = (story / "media" / "images" if (story / "media" / "images").is_dir() or not (story / "images").is_dir() else story / "images") if not a.inbox or (story / "media" / "images").is_dir() or (story / "images").is_dir() else story
    inbox = Path(a.inbox).resolve() if a.inbox else images / "inbox"
    if not inbox.is_dir():
        sys.exit(f"no inbox folder: {inbox}  (put the Flow downloads there)")

    files = [p for p in inbox.iterdir() if p.is_file() and p.suffix.lower() in EXTS]
    if not files:
        sys.exit(f"no images in {inbox}")
    files.sort(key=lambda p: (p.stat().st_mtime, flow_stamp(p.name), p.name))

    # Files named by the Flow extension (scene007__….jpg) carry their scene number: use it, not the arrival
    # order. A scene made twice: the newest take wins, older takes go to originals/older/ untouched.
    prefixed = {p: int(m[1]) for p in files if (m := re.match(r"scene(\d+)__", p.name, re.I))}
    older = []
    if prefixed and a.as_ is None:
        newest = {}
        for p in files:  # arrival order, so later takes overwrite earlier ones
            if p in prefixed:
                if prefixed[p] in newest:
                    older.append(newest[prefixed[p]])
                newest[prefixed[p]] = p
        loose = [p for p in files if p not in prefixed]
        if loose:
            sys.exit(f"the inbox mixes extension-named files (sceneNNN__…) with {len(loose)} other file(s), e.g. {loose[0].name}; "
                     f"move those out or rename them sceneNNN__<name>")
        files = [newest[n] for n in sorted(newest)]
        numbers = sorted(newest)
        if older:
            print(f"{len(older)} older take(s) of the same scenes -> originals/older/: " + ", ".join(p.name for p in older))
    elif a.as_ is not None:
        if len(files) != 1:
            sys.exit(f"--as needs exactly one image in the inbox, found {len(files)}")
        numbers = [a.as_]
    else:
        first = a.start or next_scene(images)
        numbers = list(range(first, first + len(files)))

    print(f"{len(files)} image(s), {'by their scene prefix' if prefixed and a.as_ is None else 'in arrival order'}:")
    for n, p in zip(numbers, files):
        t = datetime.fromtimestamp(p.stat().st_mtime).strftime("%Y-%m-%d %H:%M:%S")
        flag = "  (replaces existing)" if (images / f"scene{n}.png").exists() else ""
        print(f"  scene{n}.png  <-  {p.name}   [{t}]{flag}")
    if a.dry_run:
        return

    imgs = [read(p) for p in files]
    for p, img in zip(files, imgs):
        if img is None:
            sys.exit(f"cannot read {p}")
    if not a.keep_logo:
        masks = [logo_mask(img.shape[1], img.shape[0], a.square) for img in imgs]
        jobs = list(zip(imgs, masks))
        flat = [a.opencv or is_flat(img, m) for img, m in jobs]
        filled = clean_opencv(jobs)
        detailed = [i for i, f in enumerate(flat) if not f]
        if detailed:
            for i, f in zip(detailed, clean_lama([jobs[i] for i in detailed], a.cpu)):
                filled[i] = f
        print("  watermark: " + ", ".join(f"scene{n} {'smooth' if f else 'LaMa'}" for n, f in zip(numbers, flat)))
        for img, f, m in zip(imgs, filled, masks):
            # paste back only the masked pixels (feathered by a pixel), so the rest stays exactly as Flow made it
            k = cv2.GaussianBlur(m.astype(np.float32) / 255, (0, 0), 1.0)[..., None]
            img[:] = (f * k + img * (1 - k)).round().clip(0, 255).astype(np.uint8)

    originals = images / "originals"
    originals.mkdir(parents=True, exist_ok=True)
    for p in older:
        (originals / "older").mkdir(exist_ok=True)
        shutil.move(str(p), originals / "older" / p.name)
    log = images / "order.csv"
    new_log = not log.exists()
    with open(log, "a", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        if new_log:
            w.writerow(["scene", "original", "arrived", "processed"])
        for n, p, img in zip(numbers, files, imgs):
            write_png(images / f"scene{n}.png", img)
            arrived = datetime.fromtimestamp(p.stat().st_mtime).strftime("%Y-%m-%d %H:%M:%S")
            dest = originals / (p.name if re.match(r"scene\d+__", p.name, re.I) else f"scene{n}__{p.name}")
            if dest.exists():
                dest = originals / f"scene{n}__{datetime.now():%Y%m%d%H%M%S}__{p.name}"
            shutil.move(str(p), dest)
            w.writerow([f"scene{n}", p.name, arrived, datetime.now().strftime("%Y-%m-%d %H:%M:%S")])
            print(f"  saved scene{n}.png")
    print(f"done: {len(files)} image(s) -> {images}")


if __name__ == "__main__":
    main()
