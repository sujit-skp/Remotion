// Walks the library folders, groups videos into stories and joins them with each story's Package.md.
import fs from 'node:fs';
import path from 'node:path';
import type { FileRef, Library, Orientation, Probe, SourceStatus, Story, Video, VideoKind, YouTubeMeta } from '../../shared/types.ts';
import { categoryId, videoChecks } from '../../shared/youtube.ts';
import { fileRef, tokenOf } from '../files.ts';
import { isInside } from '../paths.ts';
import { parsePackage, yes, type ParsedPackage, type VideoProps } from './package.ts';
import { probe } from './probe.ts';

export const VIDEO_RE = /\.(mp4|m4v|mov|webm|mkv)$/i;
const IMAGE_RE = /\.(png|jpe?g|webp)$/i;
export const PACKAGE_FILE = 'Package.md';
/** Folders never searched for videos: code, caches and Remotion's public/ (hard links to story media). */
export const SKIP_DIRS = new Set(['node_modules', '.git', 'public', 'src', 'vo-cache', 'sfx', 'dist', 'build', '.remotion', '.cache', 'data']);
const MAX_DEPTH = 7;

interface Found {
  abs: string;
  size: number;
  modified: number;
}

function walk(root: string): Found[] {
  const out: Found[] = [];
  const visit = (dir: string, depth: number) => {
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      const abs = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (depth < MAX_DEPTH && !SKIP_DIRS.has(e.name.toLowerCase()) && !e.name.startsWith('.')) visit(abs, depth + 1);
      } else if (e.isFile() && VIDEO_RE.test(e.name)) {
        try {
          const st = fs.statSync(abs);
          if (st.size > 0) out.push({ abs, size: st.size, modified: Math.round(st.mtimeMs) });
        } catch {}
      }
    }
  };
  visit(root, 0);
  return out;
}

/** The story a video belongs to: the nearest folder up with a Package.md, else the folder holding media/ (or the older renders/), else its own folder. */
function storyDirOf(file: string, root: string): string {
  const dir = path.dirname(file);
  for (let cur = dir; isInside(root, cur); cur = path.dirname(cur)) {
    if (fs.existsSync(path.join(cur, PACKAGE_FILE))) return cur;
    if (cur === root) break;
  }
  const segs = path.relative(root, dir).split(path.sep);
  const i = segs.findIndex((s) => s.toLowerCase() === 'media' || s.toLowerCase() === 'renders');
  return i >= 0 ? path.join(root, ...segs.slice(0, i)) : dir;
}

const isPart = (abs: string) => /[\\/]parts[\\/]/i.test(abs) || /[-_ ]part[-_ ]?\d+/i.test(path.basename(abs)) || /-\d{2}\.\w+$/.test(path.basename(abs));

const orientationOf = (p: Probe | null): Orientation | null => (!p ? null : p.width > p.height ? 'landscape' : p.width < p.height ? 'portrait' : 'square');

const prettyName = (file: string) =>
  path
    .basename(file)
    .replace(VIDEO_RE, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b(4k|8k|1080p|720p|480p|final)\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

const images = (dir: string, base: string): FileRef[] => {
  try {
    return fs
      .readdirSync(dir, { withFileTypes: true })
      .filter((e) => e.isFile() && IMAGE_RE.test(e.name))
      .map((e) => fileRef(path.join(dir, e.name), base))
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  } catch {
    return [];
  }
};

const existing = (dir: string, rel: string | undefined) => {
  if (!rel) return null;
  const abs = path.resolve(dir, rel);
  return fs.existsSync(abs) ? abs : null;
};

const samePath = (a: string | null | undefined, b: string) => !!a && path.resolve(a).toLowerCase() === path.resolve(b).toLowerCase();

export async function buildStory(dir: string, source: SourceStatus, files: Found[], probeAll: (f: Found[]) => Promise<(Probe | null)[]>): Promise<Story> {
  const pkgPath = path.join(dir, PACKAGE_FILE);
  let pkg: ParsedPackage | null = null;
  const warnings: string[] = [];
  if (fs.existsSync(pkgPath)) {
    try {
      pkg = parsePackage(fs.readFileSync(pkgPath, 'utf8'));
    } catch (e) {
      warnings.push(`Package.md could not be read: ${(e as Error).message}`);
    }
  }

  // Thumbnails live in media/images/thumbnails/ (+ media/images/shorts/ for the Shorts' vertical covers);
  // older stories may still use thumbnails/.
  const thumbnails = [
    ...images(path.join(dir, 'media', 'images', 'thumbnails'), dir),
    ...images(path.join(dir, 'media', 'images', 'shorts'), dir),
    ...images(path.join(dir, 'thumbnails'), dir),
  ];
  // "-V" / "-H" mark vertical and horizontal images: Thumb1-V.jpg, Thumb1-V-8K.png, cover_v.jpg…
  const vertical = (t: FileRef) => /[-_ ]v(?:[-_ .])/i.test(t.name);
  const horizontal = (t: FileRef) => /[-_ ]h(?:[-_ .])/i.test(t.name);
  const pickThumb = (rel?: string) =>
    (rel && thumbnails.find((t) => samePath(path.join(dir, t.rel), path.resolve(dir, rel)))) ||
    thumbnails.find((t) => horizontal(t) && /\.jpe?g$/i.test(t.name)) ||
    thumbnails.find(horizontal) ||
    thumbnails.find((t) => !vertical(t)) ||
    null;
  // Shorts: vertical images first; default = the Short's own "thumbnail:" or the first vertical image (JPG preferred).
  const shortThumbs = [...thumbnails].sort((a, b) => Number(vertical(b)) - Number(vertical(a)));
  const pickShortThumb = (rel?: string) =>
    (rel && thumbnails.find((t) => samePath(path.join(dir, t.rel), path.resolve(dir, rel)))) ||
    thumbnails.find((t) => vertical(t) && /\.jpe?g$/i.test(t.name)) ||
    thumbnails.find(vertical) ||
    null;

  // What the package says each file is.
  const mainFromPkg = pkg ? existing(dir, pkg.video.file) : null;
  if (pkg?.video.file && !mainFromPkg) warnings.push(`Main video "${pkg.video.file}" is not on this computer`);
  const shortFiles = (pkg?.shorts || []).map((s) => {
    const name = /\.\w{3,4}$/.test(s.name) ? s.name : `${s.name}.mp4`;
    const abs = s.props.file ? existing(dir, s.props.file) : existing(dir, `media/videos/shorts/${name}`) || existing(dir, `renders/shorts/${name}`);
    if (!abs) warnings.push(`Short "${s.name}" is not on this computer`);
    return { short: s, abs };
  });

  const probes = await probeAll(files);
  // Without a package entry, the biggest landscape video in media/videos/ (or the older renders/) is the main video.
  const autoMain = mainFromPkg
    ? null
    : files
        .map((f, i) => ({ f, p: probes[i] }))
        .filter(({ f, p }) => !isPart(f.abs) && /[\\/](?:renders|media[\\/]videos)[\\/][^\\/]+$/i.test(f.abs) && orientationOf(p) === 'landscape')
        .sort((a, b) => b.f.size - a.f.size)[0]?.f.abs;

  const base = (props: VideoProps): Omit<YouTubeMeta, 'titles' | 'title' | 'description' | 'tags' | 'thumbnail' | 'thumbnails' | 'captions'> => ({
    madeForKids: yes(props['made-for-kids'] ?? pkg?.video['made-for-kids'], source.madeForKids),
    syntheticMedia: yes(props['ai-content'] ?? pkg?.video['ai-content'], source.syntheticMedia),
    categoryId: categoryId(props.category ?? pkg?.video.category, source.madeForKids ? '1' : '27'),
    language: props.language ?? pkg?.video.language ?? source.language,
    playlist: props.playlist ?? pkg?.video.playlist ?? '',
  });

  const videos: Video[] = files.map((f, i) => {
    const p = probes[i];
    const short = shortFiles.find((s) => samePath(s.abs, f.abs));
    let kind: VideoKind;
    if (short) kind = 'short';
    else if (samePath(mainFromPkg, f.abs) || samePath(autoMain, f.abs)) kind = 'main';
    else if (isPart(f.abs)) kind = 'part';
    else if (orientationOf(p) === 'portrait' && (p?.duration ?? 0) <= 180) kind = 'short';
    else kind = 'other';

    let youtube: YouTubeMeta;
    let hasMetadata = false;
    if (kind === 'main' && pkg && samePath(mainFromPkg, f.abs)) {
      hasMetadata = true;
      const captions = existing(dir, pkg.video.captions || 'voiceover.srt');
      youtube = {
        ...base({}),
        titles: pkg.titles,
        title: pkg.titles[pkg.recommended] || pkg.title,
        description: pkg.description,
        tags: pkg.tags,
        thumbnail: pickThumb(pkg.video.thumbnail),
        thumbnails,
        captions: captions ? fileRef(captions, dir) : null,
      };
    } else if (short) {
      hasMetadata = !!short.short.youtube.title;
      youtube = {
        ...base(short.short.props),
        titles: short.short.youtube.title ? [short.short.youtube.title] : [],
        title: short.short.youtube.title || prettyName(f.abs),
        description: short.short.youtube.description,
        tags: pkg?.tags || [],
        thumbnail: pickShortThumb(short.short.props.thumbnail),
        thumbnails: shortThumbs,
        captions: null,
      };
    } else {
      youtube = { ...base({}), titles: [], title: prettyName(f.abs), description: '', tags: [], thumbnail: kind === 'main' ? pickThumb() : kind === 'short' ? pickShortThumb() : null, thumbnails: kind === 'main' ? thumbnails : kind === 'short' ? shortThumbs : [], captions: null };
    }

    return {
      id: tokenOf(f.abs),
      kind,
      file: fileRef(f.abs, dir, f.size),
      modified: f.modified,
      probe: p,
      orientation: orientationOf(p),
      title: youtube.title,
      hasMetadata,
      youtube,
      instagram: short?.short.instagram.caption ? { caption: short.short.instagram.caption } : null,
      facebook: short?.short.facebook.caption ? { caption: short.short.facebook.caption } : null,
      tiktok: short?.short.tiktok.caption ? { caption: short.short.tiktok.caption } : null,
      checks: kind === 'part' ? [] : videoChecks(hasMetadata ? youtube : null, p, kind === 'short'),
    };
  });

  const order: Record<VideoKind, number> = { main: 0, short: 1, other: 2, part: 3 };
  videos.sort((a, b) => order[a.kind] - order[b.kind] || a.file.name.localeCompare(b.file.name, undefined, { numeric: true }));

  return {
    id: tokenOf(dir),
    sourceId: source.id,
    name: path.basename(dir),
    rel: path.relative(source.resolved, dir).replace(/\\/g, '/') || '.',
    dir,
    packageFile: pkg ? fileRef(pkgPath, dir) : null,
    packageTitle: pkg?.title || '',
    channel: pkg?.meta.channel || '',
    extras: pkg?.extras || [],
    warnings,
    videos,
  };
}

/** Scans every library folder. `onProgress` gets (probed, total). */
export async function scanLibrary(sources: SourceStatus[], onProgress: (done: number, total: number) => void): Promise<Library> {
  const started = Date.now();
  const groups: { source: SourceStatus; dir: string; files: Found[] }[] = [];
  for (const source of sources.filter((s) => s.exists)) {
    const byDir = new Map<string, Found[]>();
    for (const f of walk(source.resolved)) {
      const dir = storyDirOf(f.abs, source.resolved);
      byDir.set(dir, [...(byDir.get(dir) || []), f]);
    }
    for (const [dir, files] of byDir) groups.push({ source, dir, files });
  }

  const total = groups.reduce((n, g) => n + g.files.length, 0);
  let done = 0;
  // Probe with a small pool so a big library doesn't start dozens of ffprobe processes at once.
  const probeAll = async (files: Found[]) => {
    const out: (Probe | null)[] = new Array(files.length).fill(null);
    let next = 0;
    const worker = async () => {
      while (next < files.length) {
        const i = next++;
        out[i] = await probe(files[i].abs, files[i].size, files[i].modified);
        onProgress(++done, total);
      }
    };
    await Promise.all(Array.from({ length: Math.min(4, files.length) }, worker));
    return out;
  };

  const stories: Story[] = [];
  for (const g of groups) stories.push(await buildStory(g.dir, g.source, g.files, probeAll));
  stories.sort((a, b) => sources.findIndex((s) => s.id === a.sourceId) - sources.findIndex((s) => s.id === b.sourceId) || a.rel.localeCompare(b.rel, undefined, { numeric: true }));

  return { scannedAt: new Date().toISOString(), scanMs: Date.now() - started, sources, stories };
}
