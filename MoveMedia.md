# Move Story Media to `D:\Youtube`

Use this prompt whenever you want to archive completed story media from Remotion to `D:\Youtube`:

```text
Move story media files from C:\Users\Sujit Prasad\Documents\Remotion to D:\Youtube across all projects (BazingaReality, CucuAdventures, DevKathaHQ, QuillAndKingdom) using these exact rules:

1. Scope:
   - Only check inside each project's `Stories\<Story>\media\` folder.
   - Only move media files (video, audio, and images: .mp4, .mov, .mkv, .webm, .wav, .mp3, .m4a, .png, .jpg, .jpeg, .webp).
   - Skip files smaller than [5 MB / 0 MB — adjust if you only want large files] or optionally target only finished stories: [ALL / list story names].

2. What to keep untouched in Remotion:
   - Do NOT move logos, banners, watermarks, or anything inside `branding/` folders.
   - Do NOT move non-media files inside `media/` (keep .json, .srt, .txt, .tsv, .md, etc.).
   - Leave everything outside `<Story>\media\` untouched (scripts, code, prompts, `Scenes/`, `public/`, etc.).

3. Destination & Naming:
   - Mirror the exact Remotion project and story folder names under `D:\Youtube\<Project>\<Story>\media\...`, preserving subfolder structure (`audio/`, `images/`, `videos/`, etc.).
   - If the folder does not exist in `D:\Youtube`, create it.
   - If the same media file already exists at the destination, replace it with the Remotion copy (or ask me first if there is a size/timestamp conflict).

4. Safety & Reporting:
   - First analyze and show me a per-project/story summary (file count, GB to move, any conflicts or skipped branding files) and wait for my confirmation before moving anything.
   - Copy each file, verify destination file size matches the source before deleting the source file, and remove any empty subfolders left inside `media/`.
   - Afterward, report total files/GB moved, any errors, and before/after free space on C:\ and D:\.
```
