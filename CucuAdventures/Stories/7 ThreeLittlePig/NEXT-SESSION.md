Continue Cucu Adventures story 7, "The Three Little Pigs and the Big Sneezy Wolf" (CucuAdventures/Stories/7 ThreeLittlePig/).

Read first: CucuAdventures/CLAUDE.md (especially "Continuous scenes": the camera = film editing rules) and Stories/7 ThreeLittlePig/plan.md (status, the user's rules, what was rejected, open items).

Where we are: the story review, the voiceover (16:21, all voices at 1× speed), the cast (approved) and the look sheet are done. We are tuning the editing style on a 40 s motion sample (media/videos/sample-straw-to-woods-720p.mp4, code src/Pigs/Sample.tsx). Its rules:
- inside a place, still shots joined by cuts: a wide shot of everyone, cut to whoever talks or acts, back to the wide for the narrator;
- never pan or follow; zoom only when the story needs it;
- a place change is a 0.9 s zoom-through via soft white.
The user's last verdict was "slightly good, we need to fix this tomorrow".

Next step: ask me what still isn't right in the sample (plan.md lists ideas to offer), fix it, re-render the sample at 720p, check one frame per shot, and only build the full film after I OK it. Don't commit until I ask.

USER OVERRIDE (2026-10-27): Do NOT render in 4K. Render all parts and full film in 720p (`--scale=0.6667` or `--720` flag).
