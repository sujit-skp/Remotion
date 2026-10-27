# Publisher

A local video publishing platform. It lists every rendered video in your library folders, matches each one with the metadata in its story's `Package.md`, and (from phase 2) uploads it to YouTube in one click after sign-in. Instagram and TikTok follow.

## Run
- `npm run publisher` from the Remotion folder, or double-click `Start Publisher.cmd`. It builds the UI, starts the server and opens http://localhost:4000 (reachable only from this PC).
- Every start scans the library folders (videos, ffprobe facts, poster frames, packages). While it runs it watches those folders, so new renders and package edits appear within a few seconds. The sidebar shows scan status and has a Rescan button.
- Development: `npm run dev:server -w publisher` and `npm run dev:web -w publisher` (UI with hot reload on http://localhost:5173). `npm run typecheck -w publisher` checks everything.

## Status
| Phase | What | State |
|---|---|---|
| 1 | Foundation, design system (coral / navy / slate, IBM Plex; claymorphism look since 2026-10-27), library scan + watch, YouTube review panel, "+ Add" (video with metadata from anywhere, library folders anywhere), settings | built; user wants more changes before phase 2 |
| 2 | Google sign-in, connect several channels, encrypted token storage (DPAPI master key + AES-GCM) | done; Cucu Adventures connected 2026-10-04 |
| 3 | Upload engine (`server/uploads/engine.ts`): queue in SQLite, resumable 8 MB chunks with retry and auto-resume after restart; always private (optional publishAt schedule); thumbnail, captions, playlist; processing status; quota estimate; Uploads page | built and tested against a fake YouTube (drop + resume); first real upload pending |
| 4 | Visibility and scheduling, upload history, processing status | |
| 5 | Batch uploads (all Shorts of a story) | |
| IG | Instagram Reels (`server/auth/instagram.ts`, `server/uploads/instagram.ts`): Instagram Login, resumable upload to rupload.facebook.com, cover frame, share to feed, post now or scheduled by Publisher (Instagram has no private posts; always confirm) | built and tested against a fake Instagram; needs the Meta app keys |
| FB | Facebook Pages (`server/auth/facebook.ts`, `server/uploads/facebook.ts`): Reels draft / publish / scheduled by Facebook, Page videos | real draft Reel posted |
| TT | TikTok (`server/auth/tiktok.ts`, `server/uploads/tiktok.ts`): Login Kit Desktop (PKCE, hex challenge, auto-refresh), Content Posting API FILE_UPLOAD in 10 MB chunks; send to the TikTok app inbox (default) or post directly (SELF_ONLY until audit), cover frame, comments/duet/stitch, AI label | built and tested against a fake TikTok (refresh, 3-part upload, direct + draft); needs the TikTok app keys |
| later | Pinterest, Reddit; packaging for clients | |

YouTube rules to keep in mind: an API project that hasn't passed YouTube's API audit can only upload **private** videos; the default quota (10,000 units/day) allows about 6 uploads a day; custom thumbnails need a phone-verified channel; community posts and pinned comments have no API.

## Layout
- `server/` (TypeScript, run directly by Node 24): `index.ts` routes, `library/` scan, watch, ffprobe + posters, package parser; `settings.ts`, `files.ts` (file tokens, streaming with range requests, Explorer, folder picker), `db.ts` (SQLite via `node:sqlite`).
- `shared/`: types and YouTube rules, used by both server and UI, so checks always match.
- `web/`: React + Tailwind UI. `components/ui.tsx` is the component kit and `styles.css` holds the design tokens (light and dark), including the clay shadows (`shadow-card`, `shadow-clay-sm`, `shadow-clay-btn`, `shadow-clay-press`, `shadow-clay-inset`); `bg-sunken` wells get the pressed-in shadow automatically.
- `server/importer.ts`: "Add a video" — files a video from anywhere into a library folder as `<story>/renders/(shorts/)<file>` (hard link on the same drive, else copy), writes or copies its Package.md and copies thumbnails.
- `data/` (git-ignored): `settings.json` (library folders anywhere on the computer, their defaults, and `inbox` = where new videos go), `publisher.db` (probe cache), `posters/`.
- `PACKAGE-FORMAT.md`: the headings `Package.md` must use.
- `docs/CONNECTING-ACCOUNTS.md`: step-by-step setup for YouTube, Instagram, Facebook and TikTok (keys, redirect addresses, troubleshooting).

Files are addressed in URLs by tokens and only files inside the library folders are ever served.

## Where we are (2026-10-04)
- Done and working for real: library, YouTube uploads (private / scheduled), Instagram Reels (post now), Instagram covers from thumbnails, Shorts thumbnails.
- Just built, not yet tried by the user: **Schedule on Instagram** (guided: Publisher prepares caption + folder with video and cover.jpg, the user flips Instagram's own "Schedule content" switch, then clicks Done) — from the Instagram panel and from **Schedule Shorts**.
- Built and tested against a fake Facebook only: **Facebook Pages** (Reels: draft / publish / scheduled by Facebook; Page videos). Next step: Meta setup — confirm a Facebook Page exists, add the Pages use case to the Publisher-IG app, keys `PUBLISHER_FACEBOOK_APP_ID` / `_SECRET` (+ `_CONFIG_ID` for Login for Business), redirect `https://localhost:4443/api/auth/facebook/callback`.
- One old Publisher-side Instagram schedule (Oct 5, 8 pm) is still queued; it needs Publisher running, so cancel it on the Uploads page and use Schedule on Instagram instead.
- TikTok (2026-10-04): sandbox app Publisher-cucu set up and connected (cucuadventures); "Send to the TikTok app" works for real (draft arrives in the phone app Inbox after ~12 min of TikTok processing). Direct post is blocked until TikTok reviews the app (unaudited_client_can_only_post_to_private_accounts). Direct-post panel now follows TikTok Content Sharing Guidelines (creator_info, no preselected privacy, switches off by default, commercial disclosure, Music Usage consent). Next: user records the 3-clip demo video (Cucu set to Private briefly for the direct-post clip), Claude joins/trims it under 50 MB, user mirrors Sandbox settings into Production (remove Display API scopes) and submits for review.
- Nothing is committed since the first push; commit when the user asks.
