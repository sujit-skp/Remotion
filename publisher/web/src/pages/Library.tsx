import { useMemo, useState, type ReactNode } from 'react';
import { AlertTriangle, CalendarRange, CheckCircle2, Clapperboard, FileText, Film, FolderOpen, FolderPlus, Layers, MonitorPlay, Plus, Search, Smartphone, Timer, Upload, X } from 'lucide-react';
import type { SourceStatus, Story, Video, VideoKind } from '../../../shared/types.ts';
import { worstLevel } from '../../../shared/youtube.ts';
import { Badge, Button, Card, EmptyState, IconButton, IconTile, Input, Menu, Segmented, Spinner, Switch, Tooltip, cn, type Tone } from '../components/ui.tsx';
import { VideoRow } from '../components/VideoRow.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { YouTubePanel } from '../components/YouTubePanel.tsx';
import { AddVideoDialog } from '../components/AddVideoDialog.tsx';
import { AddFolderDialog } from '../components/AddFolderDialog.tsx';
import { api } from '../lib/api.ts';
import { channelName, fmtBytes, fmtDuration, sourceColor, storyName } from '../lib/format.ts';
import type { useLibrary } from '../lib/useLibrary.ts';
import { uploadKey, type Uploads } from '../lib/useUploads.ts';
import { InstagramPanel } from '../components/InstagramPanel.tsx';
import { ScheduleShortsDialog } from '../components/ScheduleShortsDialog.tsx';
import { FacebookPanel } from '../components/FacebookPanel.tsx';
import { TikTokPanel } from '../components/TikTokPanel.tsx';

type KindFilter = 'all' | 'main' | 'short' | 'other';
const isReady = (v: Video) => v.hasMetadata && worstLevel(v.checks) !== 'error';

export function LibraryPage({ lib, uploads }: { lib: ReturnType<typeof useLibrary>; uploads: Uploads }) {
  const { library, scan, loadError, reload } = lib;
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<KindFilter>('all');
  const [source, setSource] = useState('all');
  const [showParts, setShowParts] = useState(false);
  const [uploading, setUploading] = useState<{ video: Video; story: Story } | null>(null);
  const [instagramFor, setInstagramFor] = useState<{ video: Video; story: Story } | null>(null);
  const [scheduling, setScheduling] = useState<Story | null>(null);
  const [facebookFor, setFacebookFor] = useState<{ video: Video; story: Story } | null>(null);
  const [tiktokFor, setTikTokFor] = useState<{ video: Video; story: Story } | null>(null);
  const [adding, setAdding] = useState<{ story?: Story } | null>(null);
  const [addingFolder, setAddingFolder] = useState(false);

  const all = useMemo(() => library?.stories.flatMap((s) => s.videos.map((v) => ({ v, s }))) ?? [], [library]);
  const listable = all.filter(({ v }) => v.kind !== 'part');
  const partCount = all.length - listable.length;

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const match = (v: Video, s: Story) =>
      (showParts || v.kind !== 'part') &&
      (kind === 'all' || v.kind === kind || (kind === 'other' && v.kind === 'part')) &&
      (source === 'all' || s.sourceId === source) &&
      (!q || [v.title, v.file.name, s.name, s.packageTitle].some((t) => t.toLowerCase().includes(q)));
    return (library?.stories ?? []).map((s) => ({ story: s, videos: s.videos.filter((v) => match(v, s)) })).filter((g) => g.videos.length);
  }, [library, query, kind, source, showParts]);

  if (!library) {
    return <div className="grid h-full place-items-center text-muted">{loadError ? <p className="text-bad">{loadError}</p> : <Spinner className="size-6 text-coral" />}</div>;
  }

  const count = (k: VideoKind) => listable.filter(({ v }) => v.kind === k).length;
  const ready = listable.filter(({ v }) => isReady(v)).length;
  const attention = listable.length - ready;
  const totalBytes = listable.reduce((n, { v }) => n + v.file.size, 0);
  const totalSeconds = listable.reduce((n, { v }) => n + (v.probe?.duration ?? 0), 0);
  const readyPct = listable.length ? Math.round((ready / listable.length) * 100) : 0;
  const srcIndex = (id: string) => library.sources.findIndex((s) => s.id === id);

  const addMenu = (
    <Menu
      trigger={
        <Button variant="accent" size="lg">
          <Plus className="size-4" strokeWidth={2.5} /> Add
        </Button>
      }
      items={[
        { icon: <Upload className="size-4" />, tone: 'coral', label: 'Add a video', description: 'Pick a video from anywhere on this computer, with its Package.md or metadata and thumbnails.', onSelect: () => setAdding({}) },
        { icon: <FolderPlus className="size-4" />, tone: 'navy', label: 'Add a library folder', description: 'Link a folder of videos and packages. It is scanned at every start and watched for changes.', onSelect: () => setAddingFolder(true) },
      ]}
    />
  );

  return (
    <div className="mx-auto max-w-[1240px] px-10 pb-24 pt-9">
      <PageHeader
        eyebrow="Workspace"
        icon={<Clapperboard className="size-3.5" />}
        title="Library"
        subtitle="Every video in your library folders, matched with the metadata in its story’s Package.md."
        actions={library.sources.length > 0 ? addMenu : undefined}
      />

      {library.sources.length === 0 ? (
        <EmptyState
          icon={<FolderPlus className="size-5" />}
          title="Add your first library folder"
          action={
            <Button variant="accent" size="lg" onClick={() => setAddingFolder(true)}>
              <FolderPlus className="size-4" /> Add a library folder
            </Button>
          }
        >
          Choose the folder where you keep your rendered videos and their Package.md files. Publisher scans it every time it starts and watches it for new videos.
        </EmptyState>
      ) : (
        <>
          {/* Overview */}
          <div className="mb-7 grid grid-cols-2 gap-4 xl:grid-cols-4">
            <Stat tone="navy" icon={<Clapperboard className="size-[18px]" />} label="Videos" value={listable.length}>
              <span className="flex flex-wrap gap-1.5">
                <Badge tone="navy">
                  <MonitorPlay className="size-3" /> {count('main')} main
                </Badge>
                <Badge tone="coral">
                  <Smartphone className="size-3" /> {count('short')} Shorts
                </Badge>
                <Badge tone="slate">
                  <Film className="size-3" /> {count('other')} other
                </Badge>
              </span>
            </Stat>
            <Stat tone="ok" icon={<CheckCircle2 className="size-[18px]" />} label="Ready for YouTube" value={ready}>
              <div className="flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-sunken">
                  <div className="h-full rounded-full bg-ok" style={{ width: `${readyPct}%` }} />
                </div>
                <span className="text-[12px] font-semibold tabular-nums text-ok">{readyPct}%</span>
              </div>
            </Stat>
            <Stat tone={attention ? 'coral' : 'slate'} icon={<AlertTriangle className="size-[18px]" />} label="Need attention" value={attention}>
              <span className="text-[12.5px] text-muted">{attention ? 'Missing metadata or a problem to fix' : 'Nothing to fix'}</span>
            </Stat>
            <Stat tone="slate" icon={<Timer className="size-[18px]" />} label="Total runtime" value={fmtDuration(totalSeconds)}>
              <span className="text-[12.5px] text-muted">{fmtBytes(totalBytes)} on disk</span>
            </Stat>
          </div>

          {/* Library folders */}
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <FolderChip active={source === 'all'} color="" label="All folders" count={listable.length} onClick={() => setSource('all')} />
            {library.sources.map((s, i) => (
              <FolderChip key={s.id} active={source === s.id} color={sourceColor(i)} label={s.name} count={listable.filter(({ s: st }) => st.sourceId === s.id).length} onClick={() => setSource(s.id)} missing={!s.exists} title={s.resolved} />
            ))}
            <button onClick={() => setAddingFolder(true)} className="flex h-10 items-center gap-2 rounded-2xl border-2 border-dashed border-line-strong px-3.5 text-[13.5px] font-semibold text-muted transition-colors hover:border-coral hover:bg-coral-soft hover:text-coral-ink">
              <Plus className="size-4" /> Add folder
            </button>
          </div>

          {/* Toolbar */}
          <div className="sticky top-3 z-20 mb-7 flex flex-wrap items-center gap-3 rounded-3xl border border-white/70 bg-surface px-4 py-3 shadow-card dark:border-white/[0.04]">
            <div className="relative w-80">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate" />
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search videos, stories, files…" className="pl-9 pr-8" />
              {query && (
                <button onClick={() => setQuery('')} className="absolute right-2 top-1/2 grid size-5 -translate-y-1/2 place-items-center rounded text-faint hover:text-fg" aria-label="Clear search">
                  <X className="size-3.5" />
                </button>
              )}
            </div>
            <Segmented
              value={kind}
              onChange={setKind}
              options={[
                { value: 'all', label: 'All', count: listable.length },
                { value: 'main', label: <><MonitorPlay className="size-3.5" /> Main</>, count: count('main') },
                { value: 'short', label: <><Smartphone className="size-3.5" /> Shorts</>, count: count('short') },
                { value: 'other', label: <><Film className="size-3.5" /> Other</>, count: count('other') },
              ]}
            />
            {partCount > 0 && (
              <Tooltip text="Pieces of long renders (parts/ folders, -Part3, -04). Hidden because they are not uploaded.">
                <label className="ml-auto flex cursor-pointer items-center gap-2.5 text-[13px] font-medium text-muted">
                  <Layers className="size-4 text-slate" /> Render parts <span className="tabular-nums text-faint">{partCount}</span>
                  <Switch checked={showParts} onChange={setShowParts} label="Show render parts" />
                </label>
              </Tooltip>
            )}
          </div>

          {library.sources
            .filter((s) => !s.exists)
            .map((s) => (
              <div key={s.id} className="mb-4 flex items-center gap-2 rounded-2xl bg-warn-soft px-4 py-3 text-[13.5px] font-medium text-warn shadow-clay-sm">
                <AlertTriangle className="size-4" /> Library folder “{s.name}” was not found at {s.resolved}
              </div>
            ))}

          {visible.length === 0 ? (
            <EmptyState icon={<Search className="size-5" />} title={scan.scanning ? 'Scanning…' : 'No videos match'}>
              {scan.scanning ? 'Looking for videos in your library folders.' : 'Try another search or filter, or add a video with the Add button.'}
            </EmptyState>
          ) : (
            <div className="space-y-9">
              {library.sources.map((src, i) => {
                const groups = visible.filter((g) => g.story.sourceId === src.id);
                if (!groups.length) return null;
                return (
                  <section key={src.id}>
                    <SourceHeader source={src} color={sourceColor(i)} stories={groups.length} />
                    <div className="space-y-4">
                      {groups.map(({ story, videos }) => (
                        <StoryCard key={story.id} story={story} videos={videos} color={sourceColor(srcIndex(story.sourceId))} onYouTube={(video) => setUploading({ video, story })} onInstagram={(video) => setInstagramFor({ video, story })} onFacebook={(video) => setFacebookFor({ video, story })} onTikTok={(video) => setTikTokFor({ video, story })} onAdd={() => setAdding({ story })} onScheduleShorts={() => setScheduling(story)} uploads={uploads} />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </>
      )}

      {uploading && <YouTubePanel video={uploading.video} story={uploading.story} previous={uploads.byPath.get(uploadKey('youtube', uploading.video.file.path))} onClose={() => setUploading(null)} />}
      {instagramFor && <InstagramPanel video={instagramFor.video} story={instagramFor.story} previous={uploads.byPath.get(uploadKey('instagram', instagramFor.video.file.path))} onClose={() => setInstagramFor(null)} />}
      {tiktokFor && <TikTokPanel video={tiktokFor.video} story={tiktokFor.story} previous={uploads.byPath.get(uploadKey('tiktok', tiktokFor.video.file.path))} onClose={() => setTikTokFor(null)} />}
      {facebookFor && <FacebookPanel video={facebookFor.video} story={facebookFor.story} previous={uploads.byPath.get(uploadKey('facebook', facebookFor.video.file.path))} onClose={() => setFacebookFor(null)} />}
      {scheduling && <ScheduleShortsDialog story={scheduling} previous={(v) => uploads.byPath.get(uploadKey('instagram', v.file.path))} onClose={() => setScheduling(null)} />}
      {adding && <AddVideoDialog library={library} story={adding.story} onClose={() => setAdding(null)} />}
      {addingFolder && <AddFolderDialog onClose={() => setAddingFolder(false)} onSaved={reload} />}
    </div>
  );
}

const STAT_TINT: Partial<Record<Tone, string>> = {
  navy: 'from-navy-soft',
  ok: 'from-ok-soft',
  coral: 'from-coral-soft',
  slate: 'from-slate-soft',
};

function Stat({ icon, label, value, tone, children }: { icon: ReactNode; label: string; value: ReactNode; tone: Tone; children: ReactNode }) {
  return (
    <Card className={cn('bg-gradient-to-br to-surface to-75% p-5 transition-transform hover:-translate-y-0.5', STAT_TINT[tone])}>
      <div className="flex items-start justify-between">
        <div>
          <div className="text-[13px] font-medium text-muted">{label}</div>
          <div className="mt-1.5 text-[32px] font-bold leading-none tabular-nums tracking-tight">{value}</div>
        </div>
        <IconTile tone={tone}>{icon}</IconTile>
      </div>
      <div className="mt-4">{children}</div>
    </Card>
  );
}

function FolderChip({ active, color, label, count, onClick, missing, title }: { active: boolean; color: string; label: string; count: number; onClick: () => void; missing?: boolean; title?: string }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={cn(
        'flex h-10 items-center gap-2.5 rounded-2xl px-4 text-[13.5px] font-semibold transition-all hover:-translate-y-px',
        active ? 'bg-navy text-white shadow-clay-btn dark:bg-coral dark:text-navy' : 'bg-surface text-fg shadow-clay-sm',
      )}
    >
      {color ? <span className="size-2.5 rounded-full" style={{ background: color }} /> : <Layers className={cn('size-4', active ? 'text-coral dark:text-navy' : 'text-slate')} />}
      {label}
      {missing && <AlertTriangle className="size-3.5 text-warn" />}
      <span className={cn('rounded-full px-2 text-[12px] tabular-nums', active ? 'bg-white/15 text-white dark:bg-navy/20 dark:text-navy' : 'bg-sunken text-muted')}>{count}</span>
    </button>
  );
}

function SourceHeader({ source, color, stories }: { source: SourceStatus; color: string; stories: number }) {
  return (
    <div className="mb-3.5 flex items-center gap-3">
      <span className="size-3 rounded-full" style={{ background: color }} />
      <h2 className="text-[15px] font-semibold tracking-tight">{source.name}</h2>
      <span className="text-[12.5px] text-faint">
        {stories} {stories === 1 ? 'story' : 'stories'}
      </span>
      <span className="h-px flex-1 bg-line" />
      <span className="max-w-[45%] truncate font-mono text-[12px] text-faint" title={source.resolved}>
        {source.resolved}
      </span>
    </div>
  );
}

function StoryCard({ story, videos, color, onYouTube, onInstagram, onFacebook, onTikTok, onAdd, onScheduleShorts, uploads }: { story: Story; videos: Video[]; color: string; onYouTube: (v: Video) => void; onInstagram: (v: Video) => void; onFacebook: (v: Video) => void; onTikTok: (v: Video) => void; onAdd: () => void; onScheduleShorts: () => void; uploads: Uploads }) {
  const listed = videos.filter((v) => v.kind !== 'part');
  const allReady = listed.length > 0 && listed.every(isReady);
  return (
    <Card className="overflow-hidden">
      <div
        className={cn('flex items-center gap-4 border-b border-line px-6 py-4', allReady && 'bg-gradient-to-r from-ok-soft via-ok-soft/60 to-ok-soft/10 shadow-[inset_5px_0_0_var(--ok)]')}
        style={allReady ? undefined : { background: `linear-gradient(90deg, ${color}30, ${color}0c 45%, transparent 75%)` }}
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-[16px] font-bold tracking-tight">{storyName(story.name)}</h3>
            {story.channel && <Badge tone="coral">{channelName(story.channel)}</Badge>}
            {allReady && (
              <span className="inline-flex h-[22px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-ok px-2 text-[12px] font-semibold text-white shadow-clay-btn dark:text-[#0f1624]">
                <CheckCircle2 className="size-3.5" /> All ready
              </span>
            )}
            {story.packageFile ? (
              <Tooltip text="Titles, descriptions and tags come from this file">
                <Badge tone="ok">
                  <FileText className="size-3" /> Package.md
                </Badge>
              </Tooltip>
            ) : (
              <Tooltip text="No Package.md in this folder, so these videos have no metadata yet">
                <Badge tone="neutral">
                  <FileText className="size-3" /> No package
                </Badge>
              </Tooltip>
            )}
            {story.warnings.length > 0 && (
              <Tooltip text={story.warnings.join(' · ')}>
                <Badge tone="warn">
                  <AlertTriangle className="size-3" /> {story.warnings.length} {story.warnings.length === 1 ? 'warning' : 'warnings'}
                </Badge>
              </Tooltip>
            )}
          </div>
          <div className="mt-0.5 truncate font-mono text-[12px] text-faint">{story.rel}</div>
        </div>
        <span className="text-[12.5px] tabular-nums text-faint">
          {videos.length} {videos.length === 1 ? 'video' : 'videos'}
        </span>
        {story.videos.some((v) => v.kind === 'short') && (
          <Tooltip text="Schedule all of this story's Shorts as Instagram Reels">
            <Button size="sm" onClick={onScheduleShorts} className="border-0 bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white shadow-clay-btn hover:brightness-110">
              <CalendarRange className="size-4" /> Schedule Shorts
            </Button>
          </Tooltip>
        )}
        <Tooltip text="Add a video to this story">
          <Button size="sm" variant="ghost" onClick={onAdd}>
            <Plus className="size-4" /> Add video
          </Button>
        </Tooltip>
        <IconButton label="Open folder in Explorer" onClick={() => api.reveal(story.id)}>
          <FolderOpen className="size-4" />
        </IconButton>
      </div>
      <div className="divide-y divide-line">
        {videos.map((v) => (
          <VideoRow key={v.id} video={v} story={story} upload={uploads.byPath.get(uploadKey('youtube', v.file.path))} igUpload={uploads.byPath.get(uploadKey('instagram', v.file.path))} fbUpload={uploads.byPath.get(uploadKey('facebook', v.file.path))} ttUpload={uploads.byPath.get(uploadKey('tiktok', v.file.path))} onInstagram={() => onInstagram(v)} onFacebook={() => onFacebook(v)} onTikTok={() => onTikTok(v)} onYouTube={() => onYouTube(v)} />
        ))}
      </div>
    </Card>
  );
}
