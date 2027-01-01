# Package.md format

Every story folder has one `Package.md`, and **every media file lives in the story's `media/` folder** (all projects):

```
<story>/Package.md, plan.md, scripts, voiceover.json/.srt     ← text at the story root
<story>/media/videos/          the film       media/videos/shorts/   Shorts      media/videos/parts/   render parts
<story>/media/images/thumbnails/  community-post/  shorts/ (vertical covers)  preview/  pinterest-pin/
<story>/media/audio/           voiceovers, full mix, music      media/audio/parts/   media/audio/shorts/<short>/
```
`tools/organize-media.py "<story folder>"` moves stray media into this layout and fixes the paths. Older `renders/` and `thumbnails/` folders are still read.

 The publisher reads it by its section headings, so the **headings below must be spelled exactly** (emojis and notes in brackets are fine, e.g. `## 📝 YOUTUBE · Description (about 3,600 characters)`). Anything else goes under `## EXTRAS · …`; the app keeps it with the story but never uploads it.

```markdown
# PACKAGE — The Goose With The Golden Eggs
channel: cucu-adventures                     ← which channel it's for (shown in the app, used to pre-select the channel)

## YOUTUBE · Video
file: media/videos/Golden-Goose-4K.mp4       ← optional; default = biggest landscape video in media/videos/
thumbnail: media/images/thumbnails/Thumb1-H.jpg ← optional; default = first *-H.jpg in media/images/thumbnails/
made-for-kids: yes                           ← optional; default comes from the library folder (Settings)
ai-content: no                               ← optional; YouTube's "altered or synthetic content" label
captions: voiceover.srt                      ← optional; default = voiceover.srt in the story folder
language: en                                 ← optional; default comes from the library folder
playlist: Bedtime Stories                    ← optional
category: Education                          ← optional; a YouTube category name (Film & Animation for kids folders, else Education)

## YOUTUBE · Titles
1. The title                                 ← exactly ONE title per film (user, 2027-01-01); older packages list several and still work
recommended: 1
T1 (upload): media/images/thumbnails/<Story>-T1-<Words>.jpg
T2 (for YouTube's thumbnail test): media/images/thumbnails/<Story>-T2-<Words>.jpg

## YOUTUBE · Description
(plain text, or inside a ```text fence)
#Hashtag #Hashtag #Hashtag
                                             ← blank line
▶ Watch next: <exact live title> https://youtu.be/<id>   ← REQUIRED on every channel (user, 2027-01-01): a public film of the same channel
                                             ← blank line
Hook paragraph, then the rest

## YOUTUBE · Tags
tag one, tag two, tag three

## YOUTUBE · Pinned Comment                   ← optional (skip for made-for-kids)
text

## YOUTUBE · Community Post
### Images
1. `post1.png` — what the card shows        ← files in media/images/community-post/, in upload order
### Caption
text
### Poll
text

## SHORT 1 · Golden-Goose-Short-1-Real-Gold   ← name = the file in media/videos/shorts/ (".mp4" optional)
file: media/videos/shorts/other-name.mp4     ← optional, only if the name differs
made-for-kids: yes                           ← optional per Short; otherwise the main video's settings apply
thumbnail: media/images/thumbnails/Thumb2-V.jpg ← optional; default = first vertical (*-V.jpg) image in media/images/thumbnails/ or media/images/shorts/
### YouTube title
### YouTube description
### Instagram caption                         ← the Reel caption: 1,900–2,100 characters (Instagram allows 2,200), see the rules below
### TikTok caption

## EXTRAS · Comments
## EXTRAS · Replies
## EXTRAS · Keyword Map
```

Rules of thumb:
- YouTube title ≤ 100 characters (aim for under 60), description ≤ 5,000 characters with no `<` or `>`, at most 15 hashtags, tags ≤ 500 characters as YouTube counts them, thumbnail ≤ 50 MB (JPG or PNG).
- Shorts: vertical (9:16), up to 3 minutes. The YouTube title can carry `#Shorts`.
- Never put story-specific text outside these sections if it's meant to be posted; the app won't find it.
- Every video in the story folders is listed in the app even without a package; it just has no metadata. Render parts (`parts/`, `*-Part3*`, `*-04.mp4`) are hidden unless you turn them on.
- **Instagram captions: 1,900–2,100 characters** each, so they use Instagram's 2,200 fully with a small margin. Build them as: a hook in the first line (only ~125 characters show before "more"); the moment from the Short and the story's lesson in 3–5 short paragraphs with a few emojis; a question or two for parents/kids to answer in the comments; a pointer to the full story ("Full story on our YouTube channel, link in bio"); then 20–30 relevant hashtags (never more than 30, and at most 20 @mentions). Count with JavaScript-style length (emojis count as 1–2); stay under 2,100.
- Shorts inherit the main video's tags. Shorts can have a custom thumbnail too; vertical (9:16) images named *-V are offered first.
