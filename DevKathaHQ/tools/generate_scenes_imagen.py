"""Generate DevKathaHQ scene images using Google Imagen 3 (via google-genai SDK).

Usage:
    py -3.11 DevKathaHQ/tools/generate_scenes_imagen.py "DevKathaHQ/Stories/02 Shiv Ne Zahar Kyon Piya" --scene 1
    py -3.11 DevKathaHQ/tools/generate_scenes_imagen.py "DevKathaHQ/Stories/02 Shiv Ne Zahar Kyon Piya" --all
    py -3.11 DevKathaHQ/tools/generate_scenes_imagen.py "DevKathaHQ/Stories/02 Shiv Ne Zahar Kyon Piya" --from 1 --to 10
"""
import argparse
import os
import re
import sys
import time
from pathlib import Path
from google import genai
from google.genai import types

def parse_prompts(prompts_file: Path) -> dict[int, str]:
    content = prompts_file.read_text(encoding="utf-8")
    # Matches: Scene <N>\nImage: <prompt until next Scene or COMMUNITY or end>
    pattern = r"Scene\s+(\d+)\s*\nImage:\s*(.*?)(?=(?:\nScene\s+\d+\s*\nImage:)|\nCOMMUNITY|\Z)"
    matches = re.findall(pattern, content, re.DOTALL)
    prompts = {}
    for num_str, prompt_text in matches:
        clean_prompt = " ".join(prompt_text.strip().split())
        prompts[int(num_str)] = clean_prompt
    return prompts

def main():
    parser = argparse.ArgumentParser(description="Generate scene images using Imagen 3")
    parser.add_argument("story_dir", help="Path to the story folder")
    parser.add_argument("--scene", type=int, help="Single scene number to generate")
    parser.add_argument("--from-scene", dest="from_s", type=int, default=1, help="Start scene number")
    parser.add_argument("--to-scene", dest="to_s", type=int, default=999, help="End scene number")
    parser.add_argument("--all", action="store_true", help="Generate all scenes")
    args = parser.parse_args()

    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        print("ERROR: GEMINI_API_KEY environment variable is not set.", file=sys.stderr)
        print("Set it using: $env:GEMINI_API_KEY = 'your_key'", file=sys.stderr)
        sys.exit(1)

    story_path = Path(args.story_dir).resolve()
    prompts_file = story_path / "prompts.txt"
    if not prompts_file.exists():
        print(f"ERROR: {prompts_file} not found.", file=sys.stderr)
        sys.exit(1)

    inbox_dir = story_path / "images" / "inbox"
    inbox_dir.mkdir(parents=True, exist_ok=True)

    scenes = parse_prompts(prompts_file)
    print(f"Loaded {len(scenes)} scene prompts from {prompts_file.name}")

    if args.scene:
        target_scenes = [args.scene]
    else:
        target_scenes = [n for n in sorted(scenes.keys()) if args.from_s <= n <= args.to_s]

    client = genai.Client(api_key=api_key)

    for n in target_scenes:
        if n not in scenes:
            print(f"Skipping scene {n}: prompt not found")
            continue

        prompt = scenes[n]
        out_file = inbox_dir / f"scene{n}.png"
        if out_file.exists():
            print(f"Scene {n} already exists at {out_file.name}, skipping (delete it to regenerate)")
            continue

        print(f"\n[Scene {n}/{len(scenes)}] Generating...")
        print(f"Prompt preview: {prompt[:100]}...")

        try:
            result = client.models.generate_images(
                model="imagen-3.0-generate-002",
                prompt=prompt,
                config=types.GenerateImagesConfig(
                    number_of_images=1,
                    aspect_ratio="16:9",
                    output_mime_type="image/png",
                    person_generation="ALLOW_ADULT",
                )
            )

            if result.generated_images:
                generated_image = result.generated_images[0]
                image_bytes = generated_image.image.image_bytes
                out_file.write_bytes(image_bytes)
                print(f"--> Saved: {out_file.name} ({len(image_bytes) // 1024} KB)")
            else:
                print(f"WARNING: No image returned for Scene {n}")

        except Exception as e:
            print(f"ERROR generating Scene {n}: {e}")

        time.sleep(1)

if __name__ == "__main__":
    main()
