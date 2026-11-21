"""Move every media file of a story into its media/ folder (the layout CucuAdventures stories 2-3 use) and fix
the paths that point at them.

    python -X utf8 tools/organize-media.py "BazingaReality/Stories/04 WhyIgnoringWorks" [more story folders] [--dry]

Layout
    media/videos/            films           media/videos/parts/   part renders     media/videos/shorts/   Shorts
    media/images/thumbnails/ community-post/ preview/ shorts/ pinterest-pin/ ...   (other folders keep their name)
    media/audio/             voiceovers, full mixes, music     media/audio/parts/   part audio
    media/audio/shorts/<short>/   a Short's voiceover files
Not moved: vo-cache/ (the voice tool's per-line cache, read by tools/cast.mjs) and anything already in media/.
Hard links (public/audio/...) survive the move. Text files in the story folder (.md .sh .txt .json .mjs) and the
project/root CLAUDE.md files get every old relative / "Stories/<story>/old" path replaced by the new one.
Empty folders left behind are removed.
"""

import os
import re
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VIDEO = {".mp4", ".mov", ".webm"}
IMAGE = {".png", ".jpg", ".jpeg", ".webp", ".gif"}
AUDIO = {".wav", ".mp3", ".m4a", ".aac", ".ogg"}
SKIP_DIRS = {"media", "vo-cache", "node_modules", ".git"}
TEXT = {".md", ".sh", ".txt", ".mjs", ".js", ".ts", ".tsx", ".json"}


def dest_for(rel):
    """rel: path relative to the story folder, '/' separated. Returns the new relative path."""
    parts = rel.split("/")
    name = parts[-1]
    dirs = parts[:-1]
    ext = os.path.splitext(name)[1].lower()
    d = [x for x in dirs if x != "renders"]  # renders/ is only a container
    if ext in VIDEO:
        if "parts" in d:
            return "media/videos/parts/" + name
        if "shorts" in d:
            return "media/videos/shorts/" + name
        return "/".join(["media", "videos", *d, name])
    if ext in IMAGE:
        if "shorts" in d:
            return "media/images/shorts/" + name
        if d and d[0] in ("pins", "pinterest", "pinterest-pins"):
            d = ["pinterest-pin", *d[1:]]
        return "/".join(["media", "images", *d, name])
    if ext in AUDIO:
        if "parts" in d:
            return "media/audio/parts/" + name
        if "shorts" in d:
            sub = [x for x in d if x != "shorts"]
            return "/".join(["media", "audio", "shorts", *sub, name])
        return "/".join(["media", "audio", *d, name])
    return None


def organise(story, dry):
    story = os.path.abspath(story)
    moves = []
    for root, dirnames, files in os.walk(story):
        dirnames[:] = [x for x in dirnames if x not in SKIP_DIRS]
        for f in files:
            src = os.path.join(root, f)
            rel = os.path.relpath(src, story).replace("\\", "/")
            dst = dest_for(rel)
            if dst and dst != rel:
                moves.append((rel, dst))
    # resolve name clashes (two files landing on the same path)
    seen = {}
    final = []
    for rel, dst in moves:
        base, ext = os.path.splitext(dst)
        k = 1
        while dst in seen or (os.path.exists(os.path.join(story, dst)) and not dry):
            k += 1
            dst = f"{base}-{k}{ext}"
        seen[dst] = rel
        final.append((rel, dst))
    for rel, dst in final:
        print(f"  {rel}  ->  {dst}")
        if not dry:
            os.makedirs(os.path.dirname(os.path.join(story, dst)), exist_ok=True)
            shutil.move(os.path.join(story, rel), os.path.join(story, dst))
    if dry or not final:
        return final
    # rewrite references (longest paths first so a folder rename never eats a file path)
    story_rel = os.path.relpath(story, ROOT).replace("\\", "/")
    project = story_rel.split("/")[0]
    reps = []
    for rel, dst in sorted(final, key=lambda m: -len(m[0])):
        reps.append((f"{story_rel}/{rel}", f"{story_rel}/{dst}"))
        if "/" in rel:  # bare file names are too ambiguous; folder/file paths are safe
            reps.append((rel, dst))
    texts = []
    for root, dirnames, files in os.walk(story):
        dirnames[:] = [x for x in dirnames if x not in SKIP_DIRS]
        texts += [os.path.join(root, f) for f in files if os.path.splitext(f)[1].lower() in TEXT and not f.startswith("voiceover")]
    texts += [os.path.join(ROOT, "CLAUDE.md"), os.path.join(ROOT, project, "CLAUDE.md")]
    for p in texts:
        if not os.path.exists(p):
            continue
        try:
            s = open(p, encoding="utf8").read()
        except UnicodeDecodeError:
            continue
        t = s
        for a, b in reps:
            if p.startswith(story) or a.startswith(story_rel):
                # whole-path matches only: not preceded by a path character (so media/... is never prefixed twice)
                t = re.sub(r"(?<![\w/.-])" + re.escape(a), lambda m: b, t)
        if t != s:
            open(p, "w", encoding="utf8").write(t)
            print(f"  updated paths in {os.path.relpath(p, ROOT)}")
    # remove empty folders
    for root, dirnames, files in os.walk(story, topdown=False):
        if root != story and not os.listdir(root):
            os.rmdir(root)
    return final


def main():
    dry = "--dry" in sys.argv
    for s in [a for a in sys.argv[1:] if a != "--dry"]:
        print(f"== {s}")
        n = organise(s, dry)
        print(f"   {len(n)} files {'would move' if dry else 'moved'}")


if __name__ == "__main__":
    main()
