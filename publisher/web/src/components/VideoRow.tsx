import { useState, type ComponentType } from 'react';
import { AlignLeft, Captions, CheckCircle2, Clock, Film, FolderOpen, HardDrive, ImageIcon, ImageOff, Layers, MonitorPlay, Smartphone, Tag, Type } from 'lucide-react';
import type { Check, Story, UploadJob, Video } from '../../../shared/types.ts';
import { Badge, Button, IconButton, Tooltip, cn, type Tone } from './ui.tsx';
import { FacebookIcon, InstagramIcon, TikTokIcon, YouTubeIcon } from './brand.tsx';
import { api, posterUrl, previewUrl } from '../lib/api.ts';
import { fmtBytes, fmtDuration, fmtResolution } from '../lib/format.ts';

export const KIND: Record<Video['kind'], { label: string; tone: Tone; icon: ComponentType<{ className?: string }> }> = {
  main: { label: 'Main video', tone: 'navy', icon: MonitorPlay },
  short: { label: 'Short', tone: 'coral', icon: Smartphone },
  other: { label: 'Other', tone: 'slate', icon: Film },
  part: { label: 'Render part', tone: 'neutral', icon: Layers },
};

/** Poster: the package thumbnail for a main video, else a frame from the video. Vertical videos sit on a blurred copy. */
export function Poster({ video, className }: { video: Video; className?: string }) {
  const [failed, setFailed] = useState(false);
  const useThumb = video.kind === 'main' && !!video.youtube?.thumbnail;
  const src = useThumb ? previewUrl(video.youtube!.thumbnail!.token) : posterUrl(video.id);
  const portrait = video.orientation === 'portrait' && !useThumb;
  return (
    <div className={cn('relative aspect-video shrink-0 overflow-hidden rounded-2xl bg-sunken shadow-clay-sm', className)}>
      {failed ? (
        <div className="grid h-full place-items-center text-faint">
          <ImageOff className="size-5" />
        </div>
      ) : (
        <>
          {portrait && <img src={src} alt="" className="absolute inset-0 size-full scale-125 object-cover opacity-70 blur-xl" />}
          <img src={src} alt="" loading="lazy" onError={() => setFailed(true)} className={cn('relative size-full', portrait ? 'object-contain' : 'object-cover')} />
        </>
      )}
      {video.probe && <span className="absolute bottom-1.5 right-1.5 rounded-full bg-navy/85 px-2 py-px text-[11.5px] font-semibold tabular-nums text-white backdrop-blur-sm">{fmtDuration(video.probe.duration)}</span>}
      {video.kind === 'short' && <span className="absolute left-1.5 top-1.5 rounded-full bg-coral px-2 py-px text-[10.5px] font-bold uppercase tracking-wide text-navy shadow-clay-btn">Short</span>}
    </div>
  );
}

type Level = 'ok' | 'warn' | 'error' | 'none';
const LEVEL_STYLE: Record<Level, string> = {
  ok: 'bg-ok-soft text-ok ring-ok/20',
  warn: 'bg-warn-soft text-warn ring-warn/25',
  error: 'bg-bad-soft text-bad ring-bad/25',
  none: 'bg-sunken text-faint ring-line',
};

/** One small icon per piece of YouTube metadata: green = ready, amber = check it, red = must fix, grey = missing. */
function MetaIndicators({ video }: { video: Video }) {
  const yt = video.youtube;
  const of = (field: Check['field']) => video.checks.filter((c) => c.field === field);
  const level = (field: Check['field'], present: boolean): Level => {
    const c = of(field);
    if (c.some((x) => x.level === 'error')) return 'error';
    if (!present) return 'none';
    return c.some((x) => x.level === 'warn') ? 'warn' : 'ok';
  };
  const meta = video.hasMetadata;
  const items: { icon: ComponentType<{ className?: string }>; label: string; lvl: Level; detail: string }[] = [
    { icon: Type, label: 'Title', lvl: meta ? level('title', !!yt?.title) : 'none', detail: meta ? yt?.title || 'Missing' : 'No package text' },
    { icon: AlignLeft, label: 'Description', lvl: meta ? level('description', !!yt?.description.trim()) : 'none', detail: yt?.description ? `${[...yt.description].length.toLocaleString()} characters` : 'Missing' },
    { icon: Tag, label: 'Tags', lvl: meta ? level('tags', !!yt?.tags.length) : 'none', detail: yt?.tags.length ? `${yt.tags.length} tags` : 'Missing' },
  ];
  items.push({ icon: ImageIcon, label: 'Thumbnail', lvl: level('thumbnail', !!yt?.thumbnail), detail: yt?.thumbnail?.name || 'No image in thumbnails/' });
  if (video.kind === 'main') items.push({ icon: Captions, label: 'Captions', lvl: yt?.captions ? 'ok' : 'none', detail: yt?.captions?.name || 'No voiceover.srt' });

  const done = items.filter((i) => i.lvl === 'ok').length;
  return (
    <div className="flex items-center gap-1">
      <span className={cn('mr-1 text-[12px] font-semibold tabular-nums', done === items.length ? 'text-ok' : 'text-faint')}>
        {done}/{items.length}
      </span>
      {items.map((it) => {
        const problems = video.checks.filter((c) => c.field === it.label.toLowerCase() && c.level !== 'ok');
        return (
          <Tooltip
            key={it.label}
            text={
              <span>
                <span className="font-semibold">{it.label}:</span> {problems.length ? problems.map((p) => p.text).join(' · ') : it.detail}
              </span>
            }
          >
            <span className={cn('grid size-6 place-items-center rounded-lg ring-1 ring-inset', LEVEL_STYLE[it.lvl])}>
              <it.icon className="size-3" />
            </span>
          </Tooltip>
        );
      })}
    </div>
  );
}

/** Where this video stands on YouTube: progress while uploading, then a link to it in Studio. */
export function UploadPill({ job }: { job: UploadJob }) {
  const pct = job.totalBytes ? Math.floor((job.bytesSent / job.totalBytes) * 100) : 0;
  if (job.status === 'cancelled') return null;
  const ig = job.platform === 'instagram';
  const fb = job.platform === 'facebook';
  const tt = job.platform === 'tiktok';
  const where = ig ? 'Instagram' : fb ? 'Facebook' : tt ? 'TikTok' : 'YouTube';
  if (job.status === 'queued') return <Badge tone="navy">Queued for {where}</Badge>;
  if (job.status === 'scheduled') return <Badge tone="navy">{where} · posts {new Date(job.publishAt!).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</Badge>;
  if (job.status === 'uploading')
    return (
      <span className="inline-flex h-[22px] shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-coral-soft px-2 text-[12px] font-semibold text-coral-ink ring-1 ring-inset ring-coral/25">
        {ig ? 'Instagram' : fb ? 'Facebook' : tt ? 'TikTok' : 'Uploading'} {pct}%
        <span className="h-1 w-14 overflow-hidden rounded-full bg-coral/20">
          <span className="block h-full rounded-full bg-coral transition-all" style={{ width: `${pct}%` }} />
        </span>
      </span>
    );
  if (job.status === 'finishing') return <Badge tone="coral">{ig ? 'Publishing on Instagram…' : 'Adding thumbnail and extras…'}</Badge>;
  if ((ig || fb || tt) && job.status === 'processing') return <Badge tone="slate">{where} is processing</Badge>;
  if (job.status === 'failed' && /deleted on YouTube/i.test(job.error || '')) return <Badge tone="neutral">Deleted on YouTube</Badge>;
  if (job.status === 'failed') return (
    <Tooltip text={`${job.error || 'Something went wrong'} · ${new Date(job.finishedAt || job.updatedAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })} · Retry it on the Uploads page`}>
      <Badge tone="bad">Last {where} {ig ? 'post' : 'upload'} failed</Badge>
    </Tooltip>
  );
  if (tt) {
    const step = job.steps.find((s) => s.name === 'publish')?.detail || '';
    const label = /inbox/i.test(step) ? 'In TikTok app inbox' : /private/i.test(step) ? 'On TikTok · only me' : 'On TikTok';
    return (
      <Tooltip text={`${job.channelTitle} · ${step || 'TikTok'}`}>
        <a href={job.link ?? 'https://www.tiktok.com/'} target="_blank" rel="noreferrer" className="inline-flex h-[22px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-fg/10 px-1.5 text-[12px] font-semibold text-fg ring-1 ring-inset ring-fg/20 hover:bg-fg/15">
          <TikTokIcon className="size-3.5" /> {label}
        </a>
      </Tooltip>
    );
  }
  if (fb) {
    const step = job.steps.find((s) => s.name === 'publish')?.detail || '';
    const label = /draft/i.test(step) ? 'Facebook draft' : /schedul/i.test(step) ? 'Scheduled on Facebook' : 'On Facebook';
    return (
      <Tooltip text={`${job.channelTitle} · ${step || 'open on Facebook'}`}>
        <a href={label === 'Facebook draft' ? 'https://business.facebook.com/latest/content_management' : job.link ?? 'https://www.facebook.com/'} target="_blank" rel="noreferrer" className="inline-flex h-[22px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-[#1877F2]/10 px-1.5 text-[12px] font-semibold text-[#1877F2] ring-1 ring-inset ring-[#1877F2]/25 hover:bg-[#1877F2]/15 dark:text-[#6aa8ff]">
          <FacebookIcon className="size-3.5" /> {label}
        </a>
      </Tooltip>
    );
  }
  if (ig && job.publishAt && job.steps.some((s) => /by you/i.test(s.detail || '')))
    return (
      <Tooltip text={`${job.channelTitle} · you scheduled it on Instagram`}>
        <span className="inline-flex h-[22px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-[#dd2a7b]/10 px-1.5 text-[12px] font-semibold text-[#c1307a] ring-1 ring-inset ring-[#dd2a7b]/25 dark:text-[#f07ab4]">
          <InstagramIcon className="size-3.5" /> Scheduled on Instagram · {new Date(job.publishAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
        </span>
      </Tooltip>
    );
  if (ig)
    return (
      <Tooltip text={`${job.channelTitle} · open the post`}>
        <a href={job.link ?? 'https://www.instagram.com/'} target="_blank" rel="noreferrer" className="inline-flex h-[22px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-[#dd2a7b]/10 px-1.5 text-[12px] font-semibold text-[#c1307a] ring-1 ring-inset ring-[#dd2a7b]/25 hover:bg-[#dd2a7b]/15 dark:text-[#f07ab4]">
          <InstagramIcon className="size-3.5" /> On Instagram
        </a>
      </Tooltip>
    );
  const label = job.publishAt ? `Scheduled ${new Date(job.publishAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}` : 'Private';
  return (
    <Tooltip text={`${job.channelTitle} · ${job.status === 'processing' ? 'YouTube is processing it' : 'Open in YouTube Studio'}`}>
      <a href={`https://studio.youtube.com/video/${job.youtubeId}/edit`} target="_blank" rel="noreferrer" className="inline-flex h-[22px] shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-youtube/10 px-1.5 text-[12px] font-semibold text-youtube ring-1 ring-inset ring-youtube/20 hover:bg-youtube/15">
        <YouTubeIcon className="size-3.5" /> On YouTube · {job.status === 'processing' ? 'processing' : label}
      </a>
    </Tooltip>
  );
}

function StatusPill({ video }: { video: Video }) {
  if (video.kind === 'part') return null;
  const errors = video.checks.filter((c) => c.level === 'error');
  if (errors.length) return <Badge tone="bad">{errors.length} to fix</Badge>;
  if (!video.hasMetadata) return <Badge tone="warn">No metadata</Badge>;
  return (
    <span className="inline-flex h-[22px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-ok px-2 text-[12px] font-semibold text-white shadow-clay-btn dark:text-[#0f1624]">
      <CheckCircle2 className="size-3.5" /> Ready to upload
    </span>
  );
}

/** Ready = can go to YouTube as it is: package metadata found and no blocking problems. */
const isReady = (v: Video) => v.kind !== 'part' && v.hasMetadata && !v.checks.some((c) => c.level === 'error');

export function VideoRow({ video, upload, igUpload, fbUpload, ttUpload, onYouTube, onInstagram, onFacebook, onTikTok }: { video: Video; story: Story; upload?: UploadJob; igUpload?: UploadJob; fbUpload?: UploadJob; ttUpload?: UploadJob; onYouTube: () => void; onInstagram: () => void; onFacebook: () => void; onTikTok: () => void }) {
  const p = video.probe;
  const kind = KIND[video.kind];
  return (
    <div
      className={cn(
        'group flex items-center gap-5 px-6 py-4 transition-colors [contain-intrinsic-size:auto_140px] [content-visibility:auto]',
        isReady(video) ? 'bg-gradient-to-r from-ok-soft via-ok-soft/60 to-ok-soft/10 shadow-[inset_5px_0_0_var(--ok)] hover:via-ok-soft/90' : 'hover:bg-raised/70',
        video.kind === 'part' && 'opacity-70',
      )}
    >
      <Poster video={video} className="w-40" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h4 className="truncate text-[15px] font-semibold tracking-tight" title={video.title}>
            {video.title}
          </h4>
          <StatusPill video={video} />
          {upload && <UploadPill job={upload} />}
          {igUpload && <UploadPill job={igUpload} />}
          {fbUpload && <UploadPill job={fbUpload} />}
          {ttUpload && <UploadPill job={ttUpload} />}
        </div>
        <div className="mt-0.5 truncate font-mono text-[12px] text-faint" title={video.file.path}>
          {video.file.rel}
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Badge tone={kind.tone}>
            <kind.icon className="size-3.5" /> {kind.label}
          </Badge>
          <div className="flex items-center gap-3 text-[12.5px] text-muted">
            {p ? (
              <>
                <span className="font-semibold text-fg">{fmtResolution(p)}</span>
                <span className="tabular-nums">
                  {p.width}×{p.height}
                </span>
                <span className="flex items-center gap-1 tabular-nums">
                  <Clock className="size-3.5 text-slate" />
                  {fmtDuration(p.duration)}
                </span>
                {p.fps > 0 && <span className="tabular-nums">{Math.round(p.fps)} fps</span>}
              </>
            ) : (
              <span className="font-medium text-bad">Unreadable file</span>
            )}
            <span className="flex items-center gap-1 tabular-nums">
              <HardDrive className="size-3.5 text-slate" />
              {fmtBytes(video.file.size)}
            </span>
          </div>
          {video.kind !== 'part' && <MetaIndicators video={video} />}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <IconButton label="Show in Explorer" className="opacity-0 group-hover:opacity-100" onClick={() => api.reveal(video.id)}>
          <FolderOpen className="size-4" />
        </IconButton>
        <Button variant="youtube" size="sm" onClick={onYouTube} disabled={!p}>
          <YouTubeIcon className="size-4 [&>path:first-child]:fill-white [&>path:last-child]:fill-youtube" /> YouTube
        </Button>
        <Button size="sm" onClick={onInstagram} disabled={!p} className="border-0 bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white shadow-sm hover:brightness-110 hover:bg-transparent">
          <InstagramIcon className="size-3.5" /> Instagram
        </Button>
        <Button size="sm" onClick={onFacebook} disabled={!p} className="border-0 bg-[#1877F2] text-white shadow-sm hover:bg-[#1877F2] hover:brightness-110">
          <FacebookIcon className="size-3.5" /> Facebook
        </Button>
        <Button size="sm" onClick={onTikTok} disabled={!p} className="border-0 bg-[#111827] text-white shadow-sm hover:bg-[#111827] hover:brightness-150 dark:ring-1 dark:ring-white/20">
          <TikTokIcon className="size-3.5" /> TikTok
        </Button>
      </div>
    </div>
  );
}
