# Story 08 — hook sample plan (0:00–1:04.5, hook + turn; ends before "Meet Ethan")

Status: PREPARED, NOT BUILT, NOT RENDERED (user, 2026-10-24: "do not render just prepare … I will tell you when to render").
Build order once the user OKs the look sheet: code `src/Aware/hook.tsx` + `src/Aware/sample.tsx` (AW-Hook, 0–64.5 s) →
stills check → 720p sample (only when the user says render).
Times are exact voice seconds from `voiceover.json` (anchor every beat with `at("…")` from `src/Aware/lib/words.ts`).

| Time (s) | Spoken | Picture | Asset |
|---|---|---|---|
| 0.07–2.55 | You clock one fake smile before your coat is off. | Flow party POV still, slow push-in (1.0 → 1.08). Dashed TargetRing draws on the host's smile at "fake smile" (≈1.2), label MOUTH ONLY. | `[FLOW 1]` = `public/aware/flow/flow1-party-pov-CLEAN.png` (2752×1536, Gemini mark removed). Caption "Illustration · AI image". |
| 3.13–5.86 | Nobody else does. But it costs you. | Second ring on the couple (≈3.2), third on the bulb (≈4.0); edges dim at "costs you". | same still |
| 6.44–10.09 | Why can't your brain stop? Harvard measured it in 2003. | Rings collapse to one point, cut to dark slate with a radar sweep line; HandCaption "Why can't your brain stop?" typed on 6.44–8.07; small "HARVARD · 2003" stamp at 8.2. | 2D |
| 10.69–17.62 | During World War Two, British radar operators kept seeing ghost echoes… They called them angels. | Archive photo: WAAF operator at her CRT, Bawdsey 1945, Ken Burns 1.0 → 1.1; EraBadge "WWII · BRITISH COAST"; credit "RAF photo, 1945 · Imperial War Museums · public domain"; HandCaption "angels" at 16.9. Photo shot ≈ 7 s (allowed 3–6 s → split: 10.7–14.4 wide, 14.4–17.6 push to the screen). | `media/images/archival/hook-radar-operator-1945.jpg` (PD) |
| 18.22–25.14 | Many of the angels turned out to be birds. One of the first was a single gannet, flying off the coast near Dover. | 2D sea + cliffs (Dover) with a small radar mast; a 2D gannet glides across; TargetRing follows it; label "ANGEL = 1 BIRD" at "single gannet" (≈21.8). Era badge "1941 · DOVER". | 2D (new prop: Gannet, sea cliff backdrop — to be drawn at build) |
| 25.73–29.73 | A radar sensitive enough to catch a bomber catches everything else too. | Real PPI scope photo (D-Day, 6 June 1944), label "REAL RADAR SCREEN · 1944" (its dots are ships — never call them birds); at "everything else" ScreenThrough into the 2D HeadHQ radar, which fills with 2D blips tagged BIRD · RAIN · WAVES. | `hook-radar-ppi-1944.jpg` (PD) → `HeadHQ` radar |
| 30.33–34.41 | Some people walk around with a radar like that inside their heads. Maybe you're one of them. | Pull back out of the head radar to Ethan (Story 08 look) in a calm neutral space; RadarSweep circles his head, dots light up around him; he looks at us at "Maybe you're one of them". | `Ethan`, `RadarSweep` |
| 34.83–43.54 | In our video about why one ignored text feels like you're dying, Maya stared at a single message that said Seen at 3:14 PM. | Maya (Story 04 look, copied) slides in holding her phone; a big phone card "Seen 3:14 PM" pops at "Seen at 3:14" (≈42). | `Maya`, phone card |
| 44.14–47.05 | Today, the whole room is the message. | The phone card unfolds into the radar grid: ~40 small blinking bubbles around Ethan. | 2D |
| 47.65–57.65 | There are four reasons… An open gate. A mirror. An old alarm. And a bill that arrives three hours late. | Camera glides to the HeadHQ DOOR wall; each door lights on its word: OPEN GATE 51.1 · THE MIRROR 52.7 · OLD ALARM 53.9 · THE BILL 55.4 (receipt icon wiggles at "three hours late"). | `HeadHQ` + `FourDoors` |
| 58.25–63.92 | By the end, you'll know all four, and three ways to turn the radar down without losing what it gives you. | Glide to the RADAR dial (padlock off): a hand turns it from MAX to the middle at "turn the radar down" (≈61.5); doors stay small, lit. | `HeadHQ` dial |
| 64.5 | (handoff) | Boundary to Part 1 proper: HeadHQ → EyeOut transition into the party doorway at "Meet Ethan". | — |

SFX (from `public/sfx`, light, variant families, measured below the voice before any render): soft ping on each ring,
whoosh-soft on the photo push, a soft sonar-ish ding on the radar, pop-small on each door, click on the dial.
Heavy cues: none in the hook. Music: `drone` zone (bgm-zones.txt), quiet, ducked.

FLOW 1 (received 2026-10-24, checked at full size: host, couple and bulb clear; hands natural; watermark removed with
`--up`, corner checked). Ring centres in the 1920×1080 frame with objectFit cover at zoom 1 (scale 0.703, 7 px cropped each
side) — recompute if the push-in moves them: host's MOUTH ≈ (797, 408) r ≈ 70 (face centre ≈ 809, 347) · COUPLE ≈ (1421, 574)
r ≈ 190 · BULB ≈ (1516, 166) r ≈ 70 (label below it, keep ≥ 60 px from the top) · guacamole bowl ≈ (1534, 967) (Mark callback).
Note: his smile is soft and closed-mouth; his eyes are only mildly flat, so "MOUTH ONLY" reads as a polite smile, not an
obvious fake — the ring + label carry the point. Regenerate only if the user wants a clearer fake smile.
Open items before building: draw Gannet + Dover cliff backdrop;
first-time names in the hook: none (Carson/Harvard is only "Harvard" here — her real-photo intro comes in Ch 1).
