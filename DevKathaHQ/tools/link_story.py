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
    assets = {"images": [], "cards": [], "music": False, "voiceover": False}

    for name, key in (("voiceover.wav", "voiceover"), ("music.mp3", "music")):
        src = next((p for p in (story / "media" / "audio" / name, story / name) if p.exists()), None)
        if src:
            link(src, pub / name)
            assets[key] = True

    imgs = story / "media" / "images" if (story / "media" / "images").is_dir() or not (story / "images").is_dir() else story / "images"
    k4 = imgs / "4k"
    for p in sorted(imgs.glob("scene*.png"), key=lambda p: int(re.sub(r"\D", "", p.stem) or 0)):
        m = re.fullmatch(r"scene(\d+)", p.stem)
        if not m:
            continue
        n = int(m[1])
        out = k4 / f"scene{n}.jpg"
        if not out.exists() or out.stat().st_mtime < p.stat().st_mtime:
            k4.mkdir(exist_ok=True)
            vf = ("scale=3840:2160:force_original_aspect_ratio=increase:flags=lanczos,crop=3840:2160,"
                  "unsharp=5:5:0.45:5:5:0.0")
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(p), "-vf", vf, "-q:v", "2", str(out)], check=True)
            print(f"  4K  scene{n}")
        link(out, pub / "img" / f"scene{n}.jpg")
        assets["images"].append(n)

    cards = next((d for d in (story / "media" / "images" / "namecards", story / "namecards") if d.is_dir()), None)
    for p in sorted(cards.glob("*.png")) if cards else []:
        link(p, pub / "cards" / p.name)
        assets["cards"].append(p.stem)

    assets["sfx"] = sorted(p.stem for p in (ROOT / "public" / "sfx").glob("*.mp3"))
    (story / "assets.json").write_text(json.dumps(assets, indent=1), encoding="utf-8")
    print(f"{slug}: {len(assets['images'])} images, {len(assets['cards'])} cards, music {assets['music']}, voiceover {assets['voiceover']}")


if __name__ == "__main__":
    main()
