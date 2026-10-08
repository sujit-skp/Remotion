"""Thumbnail Scoring Skill: Evaluates thumbnail images on CTR, glancability, typography, and pairing synergy.
"""
import argparse, sys, os, io, json
from pathlib import Path
from PIL import Image
from google import genai
from google.genai import types

def score_thumbnail(client, image_path: Path, title: str) -> dict:
    # Resize down to 1280x720 for fast vision analysis
    img = Image.open(image_path)
    img.thumbnail((1280, 720))
    buf = io.BytesIO()
    img.save(buf, format="JPEG", quality=85)
    jpeg_bytes = buf.getvalue()

    prompt = f"""You are a world-class YouTube CTR optimization specialist and thumbnail designer.
Evaluate this YouTube thumbnail image for a video titled: "{title}".

Score the thumbnail strictly from 0 to 100 based on these 5 dimensions:
1. Glancability & Mobile Contrast (0-20): Can a user instantly decipher the subject at 1.5-inch smartphone feed size? Strong contrast, clean focal point.
2. Emotional Charge & Focal Pull (0-20): Facial expression intensity, curiosity trigger, high emotional contrast.
3. Typography & Text Rule (0-20): 0 to 3 words max. High-contrast, bold, easily readable. Deduct points if >3 words or hard to read.
4. Curiosity Gap & Visual Story (0-20): Does the visual setup pose an intriguing unanswered question without giving everything away?
5. Title-Thumbnail Pairing Synergy (0-20): Does the thumbnail complement the title WITHOUT repeating identical words?

Output your response strictly as valid JSON with this schema:
{{
  "overall_score": <int 0-100>,
  "detected_text": "<text found on thumbnail or 'None'>",
  "word_count": <int>,
  "breakdown": {{
    "glancability_contrast": <int 0-20>,
    "emotional_pull": <int 0-20>,
    "typography": <int 0-20>,
    "curiosity_gap": <int 0-20>,
    "pairing_synergy": <int 0-20>
  }},
  "strengths": ["<strength 1>", "<strength 2>"],
  "weaknesses": ["<weakness 1>"],
  "actionable_recommendation": "<one specific sentence to maximize CTR>"
}}
Only return the JSON object, nothing else.
"""

    response = client.models.generate_content(
        model="gemini-3.8-flash",
        contents=[
            types.Part.from_bytes(data=jpeg_bytes, mime_type="image/jpeg"),
            prompt
        ]
    )

    raw_text = response.text.strip()
    if raw_text.startswith("```json"):
        raw_text = raw_text[7:]
    if raw_text.startswith("```"):
        raw_text = raw_text[3:]
    if raw_text.endswith("```"):
        raw_text = raw_text[:-3]

    return json.loads(raw_text.strip())

def main():
    parser = argparse.ArgumentParser(description="Score YouTube thumbnails")
    parser.add_argument("folder_or_file", help="Path to thumbnail file or folder")
    parser.add_argument("--title", default="You're Not Lazy: 4 Ways to Trick Your Brain Into Working", help="Target YouTube Title")
    args = parser.parse_args()

    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        print("ERROR: GEMINI_API_KEY is required", file=sys.stderr)
        sys.exit(1)

    client = genai.Client(api_key=api_key)
    p = Path(args.folder_or_file).resolve()

    if p.is_file():
        files = [p]
    else:
        files = sorted(p.glob("*.png")) + sorted(p.glob("*.jpg"))

    results = []
    print(f"Scoring {len(files)} thumbnails against title: '{args.title}'\n")

    for f in files:
        print(f"Analyzing {f.name}...")
        try:
            res = score_thumbnail(client, f, args.title)
            res["filename"] = f.name
            results.append(res)
            print(f"  -> Score: {res['overall_score']}/100 | Text: '{res['detected_text']}'")
        except Exception as e:
            print(f"  -> Failed: {e}")

    results.sort(key=lambda x: x["overall_score"], reverse=True)
    out_json = p if p.is_dir() else p.parent
    (out_json / "thumbnail_scores.json").write_text(json.dumps(results, indent=2), encoding="utf-8")
    print(f"\nSaved full rankings to {out_json / 'thumbnail_scores.json'}")

if __name__ == "__main__":
    main()
