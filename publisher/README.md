# Publisher

A local video publishing platform. It lists every rendered video in your library folders, matches each one with the metadata in its story's `Package.md`, and (from phase 2) uploads it to YouTube in one click after sign-in. Instagram and TikTok follow.

## Run
- `npm run publisher` from the Remotion folder, or double-click `Start Publisher.cmd`. It builds the UI, starts the server and opens http://localhost:4000 (reachable only from this PC).
- Every start scans the library folders (videos, ffprobe facts, poster frames, packages). While it runs it watches those folders, so new renders and package edits appear within a few seconds. The sidebar shows scan status and has a Rescan button.
- Development: `npm run dev:server -w publisher` and `npm run dev:web -w publisher` (UI with hot reload on http://localhost:5173). `npm run typecheck -w publisher` checks everything.

## Status
| Phase | What | State |
|---|---|---|
| 1 | Foundation, design system (coral / navy / slate, IBM Plex), library scan + watch, YouTube review panel, "+ Add" (video with metadata from anywhere, library folders anywhere), settings | built; user wants more changes before phase 2 |
| 2 | Google sign-in, connect several channels, encrypted token storage | after phase 1 is signed off |
| 3 | Upload engine: resumable upload with progress and retry; metadata, thumbnail, captions, playlist, made for kids, AI label | |
| 4 | Visibility and scheduling, upload history, processing status | |
| 5 | Batch uploads (all Shorts of a story) | |
| later | Instagram, TikTok, Pinterest, Facebook, Reddit; packaging for clients | |

YouTube rules to keep in mind: an API project that hasn't passed YouTube's API audit can only upload **private** videos; the default quota (10,000 units/day) allows about 6 uploads a day; custom thumbnails need a phone-verified channel; community posts and pinned comments have no API.

## Layout
- `server/` (TypeScript, run directly by Node 24): `index.ts` routes, `library/` scan, watch, ffprobe + posters, package parser; `settings.ts`, `files.ts` (file tokens, streaming with range requests, Explorer, folder picker), `db.ts` (SQLite via `node:sqlite`).
- `shared/`: types and YouTube rules, used by both server and UI, so checks always match.
- `web/`: React + Tailwind UI. `components/ui.tsx` is the component kit and `styles.css` holds the design tokens (light and dark).
- `server/importer.ts`: "Add a video" — files a video from anywhere into a library folder as `<story>/renders/(shorts/)<file>` (hard link on the same drive, else copy), writes or copies its Package.md and copies thumbnails.
- `data/` (git-ignored): `settings.json` (library folders anywhere on the computer, their defaults, and `inbox` = where new videos go), `publisher.db` (probe cache), `posters/`.
- `PACKAGE-FORMAT.md`: the headings `Package.md` must use.

Files are addressed in URLs by tokens and only files inside the library folders are ever served.
