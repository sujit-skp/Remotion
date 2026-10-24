"""Make a story's media available to Remotion (hard links into DevKathaHQ/public/<slug>/) and list what exists.

    py -3.11 DevKathaHQ/tools/link_story.py "DevKathaHQ/Stories/<story>" <slug>

- voiceover.wav, music.mp3 → public/<slug>/
- images/sceneN.png (2752×1536 from Flow, after prep_images.py) → images/4k/sceneN.jpg (Lanczos upscale + light sharpen,
  centre-cropped to 3840×2160, made once, redone when the PNG is newer) → public/<slug>/img/sceneN.jpg
- namecards/<key>.png (gold card on black from Flow) → public/<slug>/cards/<key>.png
- writes <story>/assets.json: which scenes have images, which cards exist, music yes/no, the SFX library names
  (the composition imports it, so missing files never break a render)
Everything stays in the story folder; public/ only holds hard links.
Media layout (all projects, 2026-10-17): media/audio/ (voiceover.wav, music.mp3), media/images/ (sceneN.png, 4k/, inbox/,
originals/, namecards/). Older stories with the files at the root / images/ / namecards/ still work.
"""
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def link(src: Path, dst: Path):
    dst.parent.mkdir(parents=True, exist_ok=True)
    if dst.exists():
        if os.path.samefile(src, dst):
            return
        dst.unlink()
    os.link(src, dst)


def main():
    story, slug = Path(sys.argv[1]).resolve(), sys.argv[2]
    pub = ROOT / "public" / slug
    assets = {"images": [], "videos": [], "cards": [], "music": False, "voiceover": False}

    for name, key in (("voiceover.wav", "voiceover"), ("music.mp3", "music")):
        src = next((p for p in (story / "media" / "audio" / name, story / name) if p.exists()), None)
        if src:
            link(src, pub / name)
            assets[key] = True

    imgs = story / "media" / "images" if (story / "media" / "images").is_dir() or not (story / "images").is_dir() else story / "images"
    k4 = imgs / "4k"
    
    # Collect all 2D vector (SVG) and 3D/2D raster (PNG/JPG/WEBP) images
    img_candidates = []
    for ext in ("*.png", "*.jpg", "*.jpeg", "*.webp", "*.svg"):
        img_candidates.extend(imgs.glob(ext))

    seen_scenes = set()
    for p in sorted(img_candidates, key=lambda p: int(re.sub(r"\D", "", p.stem) or 0)):
        m = re.fullmatch(r"scene(\d+)", p.stem)
        if not m:
            continue
        n = int(m[1])
        if n in seen_scenes:
            continue
        seen_scenes.add(n)
        
        out = k4 / f"scene{n}.jpg"
        if not out.exists() or out.stat().st_mtime < p.stat().st_mtime:
            k4.mkdir(exist_ok=True)
            vf = ("scale=3840:2160:force_original_aspect_ratio=increase:flags=lanczos,crop=3840:2160,"
                  "unsharp=5:5:0.45:5:5:0.0")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(p), "-vf", vf, "-q:v", "2", str(out)], check=True)
            print(f"  4K  scene{n} (from {p.suffix})")
        link(out, pub / "img" / f"scene{n}.jpg")
        assets["images"].append(n)

    # Also include existing 4K images if intermediate PNGs were cleaned up
    if k4.is_dir():
        for p in sorted(k4.glob("scene*.jpg"), key=lambda p: int(re.sub(r"\D", "", p.stem) or 0)):
            m = re.fullmatch(r"scene(\d+)", p.stem)
            if not m:
                continue
            n = int(m[1])
            if n in seen_scenes:
                continue
            seen_scenes.add(n)
            link(p, pub / "img" / f"scene{n}.jpg")
            assets["images"].append(n)

    # Collect all 3D CGI and 2D vector animated videos (MP4, WebM, MOV)
    vids = story / "media" / "videos" / "scenes" if (story / "media" / "videos" / "scenes").is_dir() else (story / "media" / "videos" if (story / "media" / "videos").is_dir() else story / "videos")
    if vids.is_dir():
        vid_candidates = []
        for ext in ("*.mp4", "*.webm", "*.mov"):
            vid_candidates.extend(vids.glob(ext))
            
        seen_vid_scenes = set()
        for p in sorted(vid_candidates, key=lambda p: int(re.sub(r"\D", "", p.stem) or 0)):
            m = re.fullmatch(r"scene(\d+)", p.stem)
            if not m:
                continue
            n = int(m[1])
            if n in seen_vid_scenes:
                continue
            seen_vid_scenes.add(n)
            
            # If webm or mov, convert to standard H.264 mp4
            target_mp4 = vids / f"scene{n}.mp4"
            if p.suffix.lower() != ".mp4":
                if not target_mp4.exists() or target_mp4.stat().st_mtime < p.stat().st_mtime:
                    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(p), "-c:v", "libx264", "-pix_fmt", "yuv420p", str(target_mp4)], check=True)
                p = target_mp4
                
            link(p, pub / "video" / f"scene{n}.mp4")
            assets["videos"].append(n)
            # clip length, so Katha can slow a short clip to fill its scene and then fade into the still
            r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
                               capture_output=True, text=True)
            try:
                assets.setdefault("videoDur", {})[str(n)] = round(float(r.stdout.strip()), 3)
            except ValueError:
                pass

    cards = next((d for d in (story / "media" / "images" / "namecards", story / "namecards") if d.is_dir()), None)
    for p in sorted(cards.glob("*.png")) if cards else []:
        link(p, pub / "cards" / p.name)
        assets["cards"].append(p.stem)

    assets["sfx"] = sorted(p.stem for p in (ROOT / "public" / "sfx").glob("*.mp3"))
    (story / "assets.json").write_text(json.dumps(assets, indent=1), encoding="utf-8")
    print(f"{slug}: {len(assets['images'])} images, {len(assets['cards'])} cards, music {assets['music']}, voiceover {assets['voiceover']}")


if __name__ == "__main__":
    main()
