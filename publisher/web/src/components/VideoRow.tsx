import { useState, type ComponentType } from 'react';
import { AlignLeft, Captions, Clock, Film, FolderOpen, HardDrive, ImageIcon, ImageOff, Layers, MonitorPlay, Smartphone, Tag, Type } from 'lucide-react';
import type { Check, Story, Video } from '../../../shared/types.ts';
import { Badge, Button, IconButton, Tooltip, cn, type Tone } from './ui.tsx';
import { InstagramIcon, TikTokIcon, YouTubeIcon } from './brand.tsx';
import { api, fileUrl, posterUrl } from '../lib/api.ts';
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
  const src = useThumb ? fileUrl(video.youtube!.thumbnail!.token) : posterUrl(video.id);
  const portrait = video.orientation === 'portrait' && !useThumb;
  return (
    <div className={cn('relative aspect-video shrink-0 overflow-hidden rounded-xl bg-sunken ring-1 ring-line', className)}>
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
      {video.probe && <span className="absolute bottom-1.5 right-1.5 rounded-md bg-navy/85 px-1.5 py-px text-[11.5px] font-semibold tabular-nums text-white backdrop-blur-sm">{fmtDuration(video.probe.duration)}</span>}
      {video.kind === 'short' && <span className="absolute left-1.5 top-1.5 rounded-md bg-coral px-1.5 py-px text-[10.5px] font-bold uppercase tracking-wide text-navy">Short</span>}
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
  if (video.kind !== 'short') items.push({ icon: ImageIcon, label: 'Thumbnail', lvl: level('thumbnail', !!yt?.thumbnail), detail: yt?.thumbnail?.name || 'No image in thumbnails/' });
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
            <span className={cn('grid size-[22px] place-items-center rounded-md ring-1 ring-inset', LEVEL_STYLE[it.lvl])}>
              <it.icon className="size-3" />
            </span>
          </Tooltip>
        );
      })}
    </div>
  );
}

function StatusPill({ video }: { video: Video }) {
  if (video.kind === 'part') return null;
  const errors = video.checks.filter((c) => c.level === 'error');
  if (errors.length) return <Badge tone="bad">{errors.length} to fix</Badge>;
  if (!video.hasMetadata) return <Badge tone="warn">No metadata</Badge>;
  return <Badge tone="ok">Ready</Badge>;
}

export function VideoRow({ video, onYouTube }: { video: Video; story: Story; onYouTube: () => void }) {
  const p = video.probe;
  const kind = KIND[video.kind];
  return (
    <div className={cn('group flex items-center gap-5 px-5 py-4 transition-colors hover:bg-sunken/40', video.kind === 'part' && 'opacity-70')}>
      <Poster video={video} className="w-40" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h4 className="truncate text-[15px] font-semibold tracking-tight" title={video.title}>
            {video.title}
          </h4>
          <StatusPill video={video} />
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
        {[
          { name: 'Instagram', Icon: InstagramIcon },
          { name: 'TikTok', Icon: TikTokIcon },
        ].map(({ name, Icon }) => (
          <Tooltip key={name} text={`${name} posting is coming soon`}>
            <span>
              <Button size="sm" disabled>
                <Icon className="size-3.5" /> {name}
                <span className="rounded bg-coral-soft px-1 text-[10px] font-bold uppercase tracking-wide text-coral-ink">Soon</span>
              </Button>
            </span>
          </Tooltip>
        ))}
      </div>
    </div>
  );
}
