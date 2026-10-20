"""Build a Dev Katha HQ story's text files from its two source files.

    py -3.11 DevKathaHQ/tools/build_story.py "DevKathaHQ/Stories/<story>"

Reads (story folder):
  characters.txt   one block per character:   ## <Hindi name>  /  key:  /  role:  /  card: <title> | <subtitle>  /  lock: <lock string>
  scenes.txt       the story as scenes:
                     @title <working title>
                     @register <emotional register line>
                     @palette Primary: … (one line each, any number)
                     # <section name> | mood=<music mood>
                     == <n> | <A|B> | <locked angle> | fx=a,b | sfx=a,b | card=<key>[@slot][,…] | title
                                   slot = left-low, right-low, left-high, right-high, top, bottom (auto until images are checked)
                     NARRATOR: <exact narration>          (any SPEAKER: line, one or more)
                     IMG: <scene description>             {key} = full lock string, [key] = Hindi name only
                     VID: <gentle motion>                 optional: this scene is animated (Veo 3.1 Lite, 8 s) after its
                                                          image; give 50–60 % of the scenes a VID line (see docs/WORKFLOW.md)
Writes (story folder):
  story-refined.txt   the narration, section by section
  script.txt          voiceover script for tools/cast.mjs (## Scene N + SPEAKER: lines)
  prompts.txt         everything for Google Flow
  scenes.json         scene data for the video (mode, fx, sfx, cards, moods, text)
"""
import json
import re
import sys
from pathlib import Path

OPEN = ("3D animated cinematic CGI still, stylized feature-animation look, not photoreal, not live-action, "
        "full-bleed 16:9, {angle}, no zoom.")
MODE_B = ("3D animated cinematic CGI, multi-plane fade, sharp opaque foreground hero, swirling white-gold sky vortex, "
          "background presence sharp but faded and semi-transparent, no blur.")
MODE_A = "Single-plane scene, one hero plane only, no giant duplicate emanations."
SUFFIX = ("high-quality stylized 3D cinematic CGI, clearly computer-generated, not photorealistic, not live-action, "
          "ultra-detailed stylized textures, strong volumetric god rays and sacred atmosphere, epic mythological film quality. "
          "Exact correct number of arms as stated, anatomically perfect symmetrical hands. No text, lettering, captions or "
          "watermarks of any kind. No border, no black bars, no frame, pure full-bleed edge-to-edge. A single full-bleed frame, "
          "not a grid or multi-panel layout. {aspect} composition. No zoom. Still image only.")
# The Video: prompt the Flow extension sends right after attaching the scene's image (8 s, Veo 3.1 Lite).
# Motion stays minimal so the clip matches the still and the film's calm katha pace.
VIDEO = ("Animate the attached image (the scene image you just created) into one 8-second video with the Google Veo 3.1 Lite "
         "model, 16:9 widescreen. Keep the exact same frame, characters, faces, costumes, colours, lighting and composition "
         "as the image; locked camera, no zoom, no pan, no cuts, no new characters or objects. Very minimal, gentle motion "
         "only, no fast or hard action: {motion}. Slow, smooth, natural movement throughout. No text or captions, no speech.")
def parse_characters(path: Path):
    chars = {}
    for block in re.split(r"^## ", path.read_text(encoding="utf-8"), flags=re.M)[1:]:
        lines = block.strip().splitlines()
        c = {"name": lines[0].strip()}
        for l in lines[1:]:
            if ":" in l:
                k, v = l.split(":", 1)
                c[k.strip()] = v.strip()
        if "card" in c:
            t, _, s = c["card"].partition("|")
            c["card_title"], c["card_sub"] = t.strip(), s.strip()
        chars[c["key"]] = c
    return chars


def parse_scenes(path: Path):
    meta = {"palette": []}
    sections, scenes = [], []
    cur = None
    for raw in path.read_text(encoding="utf-8").splitlines():
        l = raw.strip()
        if not l or l.startswith("//"):
            continue
        if l.startswith("@"):
            k, _, v = l[1:].partition(" ")
            if k == "palette":
                meta["palette"].append(v.strip())
            else:
                meta[k] = v.strip()
        elif l.startswith("# "):
            name, *attrs = [x.strip() for x in l[2:].split("|")]
            a = dict(x.split("=", 1) for x in attrs if "=" in x)
            sections.append({"name": name, "mood": a.get("mood", "calm")})
        elif l.startswith("=="):
            parts = [x.strip() for x in l[2:].split("|")]
            cur = {"n": int(parts[0]), "mode": parts[1], "angle": parts[2], "lines": [], "img": "", "vid": "",
                   "fx": [], "sfx": [], "cards": [], "title": False, "section": len(sections) - 1}
            for x in parts[3:]:
                if x == "title":
                    cur["title"] = True
                elif "=" in x:
                    k, v = x.split("=", 1)
                    cur[{"card": "cards"}.get(k, k)] = [y.strip() for y in v.split(",") if y.strip()]
            scenes.append(cur)
        elif l.startswith("IMG:"):
            cur["img"] = l[4:].strip()
        elif l.startswith("VID:"):
            cur["vid"] = l[4:].strip().rstrip(".")
        else:
            m = re.match(r"^([A-Z][A-Z_]*)\s*(?:\(([^)]+)\))?\s*:\s*(.+)$", l)
            if not m:
                sys.exit(f"cannot parse line: {l}")
            cur["lines"].append({"speaker": m[1], "style": m[2], "text": m[3].strip()})
    for i, s in enumerate(scenes, 1):
        if s["n"] != i:
            sys.exit(f"scene numbers must run 1,2,3… — found {s['n']} at position {i}")
    return meta, sections, scenes


def beat_text(s):
    return " ".join(x["text"] if x["speaker"] == "NARRATOR" else f"“{x['text']}”" for x in s["lines"])


def expand(text, chars):
    def full(m):
        c = chars[m[1]]
        return f"{c['name']}: {c['lock']}"
    text = re.sub(r"\{(\w+)\}", full, text)
    return re.sub(r"\[(\w+)\]", lambda m: chars[m[1]]["name"], text)


def image_prompt(s, chars, aspect="16:9 widescreen"):
    body = expand(s["img"], chars)
    angle = s["angle"] if s["angle"].startswith("locked") else f"locked {s['angle']}"
    mode = MODE_B if s["mode"] == "B" else MODE_A
    opening = OPEN.format(angle=angle)
    if aspect != "16:9 widescreen":
        opening = opening.replace("full-bleed 16:9", "full-bleed 1:1 square")
    # a name is written at the bottom centre in these scenes: keep that strip free of faces and hands
    calm = (" Keep the bottom fifth of the frame calm and uncluttered (ground, floor, water or soft mist) with no faces or hands there."
            if s.get("cards") else "")
    return f"{opening} {mode} {body}{calm} {SUFFIX.format(aspect=aspect)}"


def main():
    story = Path(sys.argv[1]).resolve()
    chars = parse_characters(story / "characters.txt")
    meta, sections, scenes = parse_scenes(story / "scenes.txt")
    used = set()
    for s in scenes:
        for k in re.findall(r"[\{\[](\w+)[\}\]]", s["img"]) + [c.split("@")[0] for c in s["cards"]]:
            if k not in chars:
                sys.exit(f"scene {s['n']}: unknown character key '{k}'")
            used.add(k)
        if not s["img"]:
            sys.exit(f"scene {s['n']}: no IMG line")

    # story-refined.txt
    out = [meta.get("title", ""), "---", ""]
    for si, sec in enumerate(sections):
        out += [f"({sec['name']})", ""]
        out.append(" ".join(beat_text(s) for s in scenes if s["section"] == si))
        out.append("")
    (story / "story-refined.txt").write_text("\n".join(out), encoding="utf-8")

    # script.txt
    out = [f"> {meta.get('title', '')}", "> Generated by DevKathaHQ/tools/build_story.py from scenes.txt — edit scenes.txt, not this file.", ""]
    for s in scenes:
        out.append(f"## Scene {s['n']}")
        for x in s["lines"]:
            style = f" ({x['style']})" if x["style"] else ""
            out.append(f"{x['speaker']}{style}: {x['text']}")
    (story / "script.txt").write_text("\n".join(out) + "\n", encoding="utf-8")

    # prompts.txt
    words = [len(beat_text(s).split()) for s in scenes]
    nb = sum(s["mode"] == "B" for s in scenes)
    P = []
    P += ["TITLE", meta.get("title", ""), "", ""]
    P += ["MICRO-BEATS", f"Title working: {meta.get('title', '')}", ""]
    for s in scenes:
        P.append(f"Scene {s['n']}: {beat_text(s)}")
    P += ["", f"Total micro-beats: {len(scenes)}", f"Longest scene word-count: {max(words)}", "", ""]
    P += ["CHARACTERS"]
    order = [k for k in chars if k in used]
    for i, k in enumerate(order, 1):
        P.append(f"{i}. {chars[k]['name']} | {chars[k].get('role', '')}")
    P += ["", ""]
    P += ["STYLE + REGISTER", "Style locked: High-quality stylized 3D cinematic CGI | Epic Mythological Film Style.",
          f"Emotional register: {meta.get('register', '')}", "", ""]
    P += ["LOCK STRINGS", ""]
    for k in order:
        if chars[k].get("lock"):
            P += [f"{chars[k]['name']}: {chars[k]['lock']}", ""]
    P += ["", "COLOUR PALETTE"] + meta["palette"] + ["", ""]
    P += ["MODE MAP"]
    for s in scenes:
        P.append(f"Scene {s['n']}: {s['mode']}")
    P += ["", f"Mode B count: {nb} / {len(scenes)}", f"Mode A count: {len(scenes) - nb} / {len(scenes)}", "", ""]
    P += ["CHARACTER PROMPTS", "(Make these first in Flow and use them as ingredients, so faces stay the same in every scene.)", ""]
    for k in order:
        c = chars[k]
        if not c.get("lock") or c.get("ref") == "no":
            continue
        P += [f"Character: {c['name']}",
              "Image: Character reference sheet, 3D animated cinematic CGI still, stylized feature-animation look, not photoreal, "
              f"not live-action, full-bleed 16:9, locked eye-level front three-quarter angle, no zoom. Full body, standing, centred, "
              f"whole figure visible head to toe with margin. {c['name']}: {c['lock']}. Plain neutral soft-grey studio backdrop, "
              f"soft even lighting with a gentle rim light, no props other than those in the description, no other characters. "
              + SUFFIX.format(aspect="16:9 widescreen"), ""]
    P += ["", "SCENE PROMPTS", ""]
    nv = sum(bool(s["vid"]) for s in scenes)
    P += [f"Animated scenes (Video: prompt, 8 s Veo 3.1 Lite): {nv} / {len(scenes)} ({round(100 * nv / len(scenes))} %), "
          f"about {nv * 10} Flow credits", ""]
    if not 0.5 <= nv / len(scenes) <= 0.6:
        print(f"note: {nv}/{len(scenes)} scenes animated ({round(100 * nv / len(scenes))} %); the target is 50–60 %")
    for s in scenes:
        P += [f"Scene {s['n']}", f"Image: {image_prompt(s, chars)}"]
        if s["vid"]:
            P.append(f"Video: {VIDEO.format(motion=expand(s['vid'], chars))}")
        P.append("")
    P += ["", "COMMUNITY POST PROMPTS (1:1)", ""]
    for i, c in enumerate(meta.get("community", "").split(" || "), 1):
        if c.strip():
            fake = {"img": c.strip(), "angle": "locked low three-quarter monumental angle", "mode": "B"}
            P += [f"Post {i}", f"Image: {image_prompt(fake, chars, aspect='1:1 square')}", ""]
    # The THUMBNAIL PROMPTS section is written by Claude at package time (user, 2026-10-20: thumbnail prompts go at
    # the end of prompts.txt, no separate file). It is not generated here, so keep it across rebuilds.
    old = story / "prompts.txt"
    if old.exists():
        prev = old.read_text(encoding="utf-8").split("\n")
        at = next((i for i, l in enumerate(prev) if l.startswith("THUMBNAIL PROMPTS")), None)
        if at is not None:
            P += [""] + prev[at:]
    (story / "prompts.txt").write_text("\n".join(P), encoding="utf-8")

    # scenes.json
    first_card, slot = {}, {}
    for s in scenes:
        for c in s["cards"]:
            k, _, at = c.partition("@")
            first_card.setdefault(k, s["n"])
            slot.setdefault(k, at or "auto")
    data = {
        "title": meta.get("title", ""),
        "sections": sections,
        "cards": {k: {"title": chars[k]["card_title"], "sub": chars[k]["card_sub"], "scene": n, "slot": slot[k]} for k, n in first_card.items()},
        "scenes": [{k: s[k] for k in ("n", "mode", "fx", "sfx", "cards", "title", "section")} | {"text": beat_text(s), "cards": [c.split("@")[0] for c in s["cards"]]} for s in scenes],
    }
    (story / "scenes.json").write_text(json.dumps(data, ensure_ascii=False, indent=1), encoding="utf-8")

    print(f"{len(scenes)} scenes · B {nb} ({nb * 100 // len(scenes)}%) · A {len(scenes) - nb} · words/beat {min(words)}–{max(words)} "
          f"(avg {sum(words) / len(words):.1f}) · total words {sum(words)} · cards {len(first_card)}")


if __name__ == "__main__":
    main()
