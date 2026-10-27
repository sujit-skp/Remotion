import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { AlignLeft, Baby, CalendarClock, Captions, Check, Copy, FolderOpen, Globe, ImageIcon, ImagePlus, Languages, Link2, ListVideo, Lock, RotateCcw, Shapes, Sparkles, Tag, Type, Users, X } from 'lucide-react';
import type { Account, FileRef, Story, UploadJob, Video } from '../../../shared/types.ts';
import { CATEGORIES, LANGUAGES, LIMITS, chars, descriptionChecks, tagChecks, tagsLength, titleChecks } from '../../../shared/youtube.ts';
import { Badge, Button, CheckList, Field, IconButton, IconTile, Input, Select, Switch, Textarea, Tooltip, cn } from './ui.tsx';
import { YouTubeIcon } from './brand.tsx';
import { TagInput } from './TagInput.tsx';
import { KIND } from './VideoRow.tsx';
import { api, fileUrl, previewUrl, posterUrl } from '../lib/api.ts';
import { copyText, toast } from '../lib/toast.tsx';
import { channelName, fmtBytes, fmtDuration, fmtResolution, storyName } from '../lib/format.ts';

type Visibility = 'private' | 'scheduled';

/** A time as the value of an <input type="datetime-local"> (local time, minutes). */
const localInput = (ms: number) => {
  const d = new Date(ms);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

/** What will be sent to YouTube. Starts from the package every time the panel opens; edits are for this upload only. */
interface Draft {
  title: string;
  description: string;
  tags: string[];
  thumbnail: string | null;
  madeForKids: boolean;
  syntheticMedia: boolean;
  categoryId: string;
  language: string;
  playlist: string;
  captions: boolean;
  visibility: Visibility;
  publishAt: string;
}

const fromVideo = (v: Video): Draft => ({
  title: v.youtube?.title ?? v.title,
  description: v.youtube?.description ?? '',
  tags: v.youtube?.tags ?? [],
  thumbnail: v.youtube?.thumbnail?.token ?? null,
  madeForKids: v.youtube?.madeForKids ?? false,
  syntheticMedia: v.youtube?.syntheticMedia ?? false,
  categoryId: v.youtube?.categoryId ?? '27',
  language: v.youtube?.language ?? 'en',
  playlist: v.youtube?.playlist ?? '',
  captions: !!v.youtube?.captions,
  visibility: 'private',
  publishAt: '',
});

export function YouTubePanel({ video, story, previous, onClose }: { video: Video; story: Story; previous?: UploadJob; onClose: () => void }) {
  const [starting, setStarting] = useState(false);
  const original = useMemo(() => fromVideo(video), [video]);
  const [d, setD] = useState<Draft>(original);
  const [extraThumbs, setExtraThumbs] = useState<FileRef[]>([]);
  const [accounts, setAccounts] = useState<Account[] | null>(null);
  const [channelId, setChannelId] = useState<string | null>(null);

  // The package's "channel: cucu-adventures" picks the matching connected channel (by name or handle).
  const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const packageMatch = accounts?.find((a) => story.channel && [a.title, a.handle].some((n) => squash(n) === squash(story.channel))) ?? null;
  useEffect(() => {
    api.accounts().then(
      (list) => {
        list = list.filter((a) => a.platform === 'youtube');
        setAccounts(list);
        const match = list.find((a) => story.channel && [a.title, a.handle].some((n) => squash(n) === squash(story.channel)));
        setChannelId((match ?? (list.length === 1 ? list[0] : null))?.id ?? null);
      },
      () => setAccounts([]),
    );
  }, [story.channel]);
  const channel = accounts?.find((a) => a.id === channelId) ?? null;
  const [picking, setPicking] = useState(false);
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((x) => ({ ...x, [k]: v }));
  const yt = video.youtube;
  const isShort = video.kind === 'short';
  const kind = KIND[video.kind];
  const thumbnails = [...(yt?.thumbnails ?? []), ...extraThumbs.filter((t) => !yt?.thumbnails.some((x) => x.name === t.name))];
  const selectedThumb = thumbnails.find((t) => t.token === d.thumbnail) ?? null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const pickThumbnail = async () => {
    setPicking(true);
    try {
      const [img] = await api.pickFiles('image');
      if (!img) return;
      const { token } = await api.addThumbnail(story.id, img.path);
      const ref: FileRef = { token, name: img.name, rel: `thumbnails/${img.name}`, path: img.path, size: img.size };
      setExtraThumbs((t) => [...t, ref]);
      set('thumbnail', token);
      toast('Thumbnail added to the story’s thumbnails folder');
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setPicking(false);
    }
  };

  const checks = {
    title: titleChecks(d.title),
    description: descriptionChecks(d.description),
    tags: tagChecks(d.tags),
    file: video.checks.filter((c) => c.field === 'file' || c.field === 'format'),
    thumbnail: selectedThumb && selectedThumb.size > LIMITS.thumbnailBytes ? [{ level: 'error' as const, field: 'thumbnail' as const, text: 'Thumbnail is over 50 MB' }] : [],
    channel: [
      channel?.status === 'reconnect' ? { level: 'error' as const, field: 'channel' as const, text: `${channel.title} needs to sign in again (Connections page)` } : null,
      channel && (video.probe?.duration ?? 0) > 15 * 60 && channel.longUploads !== 'allowed'
        ? { level: 'error' as const, field: 'channel' as const, text: `This video is over 15 minutes; ${channel.title} must be phone-verified first (youtube.com/verify)` }
        : null,
    ].filter((c) => c !== null),
    schedule:
      d.visibility !== 'scheduled'
        ? []
        : !d.publishAt
          ? [{ level: 'error' as const, field: 'channel' as const, text: 'Choose when YouTube should publish it' }]
          : new Date(d.publishAt).getTime() < Date.now() + 15 * 60_000
            ? [{ level: 'error' as const, field: 'channel' as const, text: 'Pick a time at least 15 minutes from now' }]
            : [{ level: 'ok' as const, field: 'channel' as const, text: `Goes public ${new Date(d.publishAt).toLocaleString([], { dateStyle: 'full', timeStyle: 'short' })}` }],
  };
  const errors = Object.values(checks).flat().filter((c) => c.level === 'error');
  const ready = !!channel && channel.status === 'ok' && errors.length === 0;
  const alreadyUp = !!previous && ['queued', 'uploading', 'finishing', 'processing', 'done'].includes(previous.status) && previous.accountId === channelId;

  const start = async () => {
    if (!channel || !ready) return;
    if (alreadyUp && !confirm(`This video is already on ${channel.title}. Upload a second copy?`)) return;
    setStarting(true);
    try {
      await api.startUpload({
        accountId: channel.id,
        videoId: video.id,
        storyId: story.id,
        title: d.title.trim(),
        description: d.description,
        tags: d.tags,
        categoryId: d.categoryId,
        language: d.language,
        madeForKids: d.madeForKids,
        syntheticMedia: d.syntheticMedia,
        publishAt: d.visibility === 'scheduled' && d.publishAt ? new Date(d.publishAt).toISOString() : null,
        thumbnail: d.thumbnail,
        captions: d.captions && yt?.captions ? yt.captions.token : null,
        playlist: d.playlist.trim(),
      });
      toast(`Upload started to ${channel.title}. Follow it on the Uploads page.`);
      onClose();
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setStarting(false);
    }
  };
  const changed = (k: keyof Draft) => JSON.stringify(d[k]) !== JSON.stringify(original[k]);
  const reset = (k: keyof Draft) => (changed(k) ? <ResetButton onClick={() => set(k, original[k])} /> : null);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="animate-fade-in absolute inset-0 bg-navy/55 backdrop-blur-[3px] dark:bg-black/60" onClick={onClose} />
      <div className="animate-slide-in relative flex h-full overflow-hidden rounded-l-[32px] w-[min(1200px,100vw)] flex-col bg-canvas shadow-drawer">
        {/* Header */}
        <div className="flex items-center gap-4 bg-navy px-7 py-4 text-white dark:bg-side">
          <span className="grid size-10 place-items-center rounded-xl bg-white">
            <YouTubeIcon className="size-6 text-youtube" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[17px] font-semibold tracking-tight">Upload to YouTube</div>
            <div className="flex items-center gap-2 truncate text-[13px] text-slate">
              {storyName(story.name)}
              <span className="text-white/30">•</span>
              <kind.icon className="size-3.5" /> {kind.label}
              {story.channel && (
                <>
                  <span className="text-white/30">•</span>
                  <span className="text-coral">{channelName(story.channel)}</span>
                </>
              )}
            </div>
          </div>
          <button onClick={onClose} className="grid size-9 place-items-center rounded-lg text-slate hover:bg-white/10 hover:text-white" aria-label="Close">
            <X className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-[420px_1fr] gap-6 px-7 py-6">
            {/* Left column: media and settings */}
            <div className="space-y-5">
              <Section>
                <video
                  src={fileUrl(video.id)}
                  poster={posterUrl(video.id)}
                  controls
                  preload="none"
                  className={cn('w-full rounded-xl bg-black ring-1 ring-line', isShort ? 'mx-auto aspect-[9/16] max-h-[420px] w-auto' : 'aspect-video')}
                />
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {video.probe && (
                    <>
                      <Badge tone="navy">{fmtResolution(video.probe)}</Badge>
                      <Badge>
                        {video.probe.width}×{video.probe.height}
                      </Badge>
                      <Badge>{fmtDuration(video.probe.duration)}</Badge>
                      <Badge>{video.probe.videoCodec.toUpperCase()}</Badge>
                    </>
                  )}
                  <Badge>{fmtBytes(video.file.size)}</Badge>
                </div>
                <div className="mt-2.5 flex items-center gap-2">
                  <span className="min-w-0 flex-1 truncate font-mono text-[12px] text-faint" title={video.file.path}>
                    {video.file.rel}
                  </span>
                  <IconButton label="Show in Explorer" onClick={() => api.reveal(video.id)}>
                    <FolderOpen className="size-4" />
                  </IconButton>
                </div>
                <CheckList className="mt-2" checks={checks.file.length ? checks.file : [{ level: 'ok', field: 'file', text: isShort ? 'Vertical and under 3 minutes: YouTube makes it a Short' : 'Video file is readable' }]} />
              </Section>

              {/* Thumbnail */}
              <Section title="Thumbnail" icon={<ImageIcon className="size-4" />} aside={<span className="text-[12px] text-faint">{isShort ? 'Vertical images first · ' : ''}JPG or PNG</span>}>
                <>
                    <div className="relative overflow-hidden rounded-xl bg-sunken ring-1 ring-line">
                      {selectedThumb ? (
                        <div className="relative aspect-video w-full">
                          <img src={previewUrl(selectedThumb.token)} alt="" className="absolute inset-0 size-full scale-110 object-cover opacity-60 blur-xl" />
                          <img src={fileUrl(selectedThumb.token)} alt="" className="relative size-full object-contain" />
                        </div>
                      ) : (
                        <div className="grid aspect-video place-items-center text-center text-[13px] text-muted">
                          <div>
                            <ImageIcon className="mx-auto mb-2 size-6 text-slate" />
                            No thumbnail selected
                            <div className="text-[12px] text-faint">YouTube will offer frames from the video</div>
                          </div>
                        </div>
                      )}
                      {selectedThumb && (
                        <span className="absolute bottom-2 left-2 rounded-md bg-navy/85 px-2 py-0.5 text-[11.5px] font-medium text-white backdrop-blur-sm">
                          {selectedThumb.name} · {fmtBytes(selectedThumb.size)}
                        </span>
                      )}
                    </div>
                    {thumbnails.length > 0 && (
                      <div className="mt-3 grid grid-cols-4 gap-2">
                        {thumbnails.map((t) => (
                          <Tooltip key={t.token} text={`${t.name} · ${fmtBytes(t.size)}`}>
                            <button
                              onClick={() => set('thumbnail', t.token)}
                              className={cn('relative w-full overflow-hidden rounded-lg ring-2 transition-all', d.thumbnail === t.token ? 'ring-coral' : 'ring-transparent opacity-80 hover:opacity-100 hover:ring-line-strong')}
                            >
                              <img src={previewUrl(t.token)} alt="" loading="lazy" className="aspect-video w-full bg-navy-soft object-contain" />
                              {d.thumbnail === t.token && (
                                <span className="absolute right-1 top-1 grid size-4 place-items-center rounded-full bg-coral text-navy">
                                  <Check className="size-2.5" strokeWidth={3} />
                                </span>
                              )}
                            </button>
                          </Tooltip>
                        ))}
                      </div>
                    )}
                    <div className="mt-3 flex items-center gap-2">
                      <Button size="sm" onClick={pickThumbnail} loading={picking}>
                        <ImagePlus className="size-4" /> Choose from computer…
                      </Button>
                      {d.thumbnail && (
                        <Button size="sm" variant="ghost" onClick={() => set('thumbnail', null)}>
                          Use no thumbnail
                        </Button>
                      )}
                    </div>
                    <CheckList className="mt-2" checks={checks.thumbnail} />
                </>
              </Section>

              {/* Audience + settings */}
              <Section title="Audience and labels" icon={<Users className="size-4" />}>
                <div className="-mx-1 divide-y divide-line">
                  <ToggleRow icon={<Baby className="size-4" />} tone="coral" title="Made for kids" text="Required by law (COPPA) for content aimed at children. Turns off comments and personalised ads." checked={d.madeForKids} onChange={(v) => set('madeForKids', v)} />
                  <ToggleRow icon={<Sparkles className="size-4" />} tone="navy" title="Altered or synthetic content" text="YouTube’s label for realistic content made or changed with AI. Clearly animated videos don’t need it." checked={d.syntheticMedia} onChange={(v) => set('syntheticMedia', v)} />
                  {yt?.captions && <ToggleRow icon={<Captions className="size-4" />} tone="ok" title="Upload captions" text={`Adds ${yt.captions.name} as subtitles.`} checked={d.captions} onChange={(v) => set('captions', v)} />}
                </div>
              </Section>
            </div>

            {/* Right column: channel, details, publishing */}
            <div className="space-y-5">
              <Section title="Channel" icon={<Users className="size-4" />} aside={story.channel ? <Badge tone="coral">Package: {channelName(story.channel)}</Badge> : undefined}>
                {accounts === null ? (
                  <div className="h-14 animate-pulse rounded-xl bg-sunken" />
                ) : accounts.length === 0 ? (
                  <div className="flex items-center gap-4">
                    <IconTile tone="slate" size="lg">
                      <Users className="size-5" />
                    </IconTile>
                    <div className="min-w-0 flex-1">
                      <div className="text-[14.5px] font-semibold">No YouTube channel connected</div>
                      <div className="text-[13px] text-muted">Connect the channel once on the Connections page; it stays signed in.</div>
                    </div>
                    <Button variant="youtube" onClick={() => (location.hash = '#/connections')}>
                      <Link2 className="size-4" /> Connect a channel
                    </Button>
                  </div>
                ) : (
                  <div className="grid gap-2">
                    {accounts.map((a) => (
                      <button
                        key={a.id}
                        onClick={() => setChannelId(a.id)}
                        className={cn('flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all', channelId === a.id ? 'border-coral bg-coral-soft shadow-card' : 'border-line bg-surface hover:border-line-strong')}
                      >
                        {a.avatar ? <img src={a.avatar} alt="" referrerPolicy="no-referrer" className="size-9 rounded-full" /> : <Users className="size-9 rounded-full bg-sunken p-2 text-slate" />}
                        <span className="min-w-0 flex-1">
                          <span className="block text-[14px] font-semibold">{a.title}</span>
                          <span className="block text-[12.5px] text-muted">
                            {a.handle || (/@pages\.plusgoogle\.com$/i.test(a.email) ? 'Brand account' : a.email)}
                            {a.status === 'reconnect' && <span className="font-semibold text-bad"> · needs to sign in again</span>}
                          </span>
                        </span>
                        {packageMatch?.id === a.id && <Badge tone="ok">Matches package</Badge>}
                        <span className={cn('grid size-5 place-items-center rounded-full', channelId === a.id ? 'bg-coral text-navy' : 'ring-1 ring-line-strong')}>{channelId === a.id && <Check className="size-3" strokeWidth={3} />}</span>
                      </button>
                    ))}
                    {story.channel && !packageMatch && <p className="text-[12.5px] text-warn">The package is for {channelName(story.channel)}, which isn’t connected. Check the channel before uploading.</p>}
                    <CheckList checks={checks.channel} />
                  </div>
                )}
              </Section>

              <Section title="Details" icon={<Type className="size-4" />} aside={video.hasMetadata ? <Badge tone="ok">Filled from Package.md</Badge> : <Badge tone="warn">No package text for this video</Badge>}>
                {yt && yt.titles.length > 1 && (
                  <div className="mb-5">
                    <div className="mb-2 text-[12.5px] font-semibold uppercase tracking-wide text-faint">Title options from the package</div>
                    <div className="grid gap-2">
                      {yt.titles.map((t, i) => (
                        <button
                          key={i}
                          onClick={() => set('title', t)}
                          className={cn(
                            'flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-[14px] transition-all',
                            d.title === t ? 'border-coral bg-coral-soft font-medium shadow-card' : 'border-line bg-surface hover:border-line-strong',
                          )}
                        >
                          <span className={cn('grid size-6 shrink-0 place-items-center rounded-full text-[12px] font-semibold', d.title === t ? 'bg-coral text-navy' : 'bg-sunken text-muted')}>
                            {d.title === t ? <Check className="size-3.5" strokeWidth={3} /> : i + 1}
                          </span>
                          <span className="flex-1">{t}</span>
                          <span className="text-[12px] tabular-nums text-faint">{chars(t)}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div className="space-y-5">
                  <Field label="Title" icon={<Type className="size-3.5" />} counter={{ value: chars(d.title), max: LIMITS.title }} checks={checks.title} actions={<>{reset('title')}<CopyButton text={d.title} label="Title" /></>}>
                    <Input value={d.title} onChange={(e) => set('title', e.target.value)} className="h-10 text-[15px] font-medium" />
                  </Field>
                  <Field label="Description" icon={<AlignLeft className="size-3.5" />} counter={{ value: chars(d.description), max: LIMITS.description }} checks={checks.description} actions={<>{reset('description')}<CopyButton text={d.description} label="Description" /></>}>
                    <Textarea value={d.description} onChange={(e) => set('description', e.target.value)} rows={Math.min(16, Math.max(4, d.description.split('\n').length + 1))} />
                  </Field>
                  <Field
                    label="Tags"
                    icon={<Tag className="size-3.5" />}
                    counter={{ value: tagsLength(d.tags), max: LIMITS.tags }}
                    checks={checks.tags}
                    hint="Counted the way YouTube counts them: quotes around tags with spaces, plus the commas."
                    actions={<>{reset('tags')}<CopyButton text={d.tags.join(', ')} label="Tags" /></>}
                  >
                    <TagInput tags={d.tags} onChange={(t) => set('tags', t)} />
                  </Field>
                </div>
              </Section>

              <Section title="Publishing" icon={<Globe className="size-4" />}>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { v: 'private', icon: Lock, label: 'Private', text: 'Uploads private. You make it public in YouTube Studio when you’re ready.' },
                        { v: 'scheduled', icon: CalendarClock, label: 'Scheduled', text: 'Uploads private, and YouTube makes it public at the time you set.' },
                      ] as const
                    ).map((o) => (
                      <button
                        key={o.v}
                        onClick={() => set('visibility', o.v)}
                        className={cn('rounded-xl border p-3 text-left transition-all', d.visibility === o.v ? 'border-coral bg-coral-soft shadow-card' : 'border-line bg-surface hover:border-line-strong')}
                      >
                        <o.icon className={cn('size-4', d.visibility === o.v ? 'text-coral-ink' : 'text-slate')} />
                        <div className="mt-2 text-[13.5px] font-semibold">{o.label}</div>
                        <div className="text-[12px] text-muted">{o.text}</div>
                      </button>
                    ))}
                  </div>
                  {d.visibility === 'scheduled' && (
                    <Field label="Publish at" icon={<CalendarClock className="size-3.5" />} hint="Your computer’s time zone. At least 15 minutes from now." checks={checks.schedule}>
                      <Input type="datetime-local" value={d.publishAt} min={localInput(Date.now() + 16 * 60_000)} onChange={(e) => set('publishAt', e.target.value)} className="w-64" />
                    </Field>
                  )}
                  <div className="flex gap-2 rounded-xl bg-navy-soft px-3.5 py-3 text-[12.5px] leading-snug text-navy-ink ring-1 ring-navy/10">
                    <Lock className="mt-px size-3.5 shrink-0" />
                    <span>
                      Publisher never makes a video public by itself. Until the app passes YouTube’s API audit, YouTube also locks API uploads as private, and schedules wait for the audit.
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <Field label="Category" icon={<Shapes className="size-3.5" />}>
                      <Select value={d.categoryId} onChange={(e) => set('categoryId', e.target.value)}>
                        {Object.entries(CATEGORIES).map(([id, name]) => (
                          <option key={id} value={id}>
                            {name}
                          </option>
                        ))}
                      </Select>
                    </Field>
                    <Field label="Language" icon={<Languages className="size-3.5" />}>
                      <Select value={d.language} onChange={(e) => set('language', e.target.value)}>
                        {Object.entries(LANGUAGES).map(([id, name]) => (
                          <option key={id} value={id}>
                            {name}
                          </option>
                        ))}
                      </Select>
                    </Field>
                    <Field label="Playlist" icon={<ListVideo className="size-3.5" />}>
                      <Input value={d.playlist} onChange={(e) => set('playlist', e.target.value)} placeholder="None" />
                    </Field>
                  </div>
                </div>
              </Section>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 border-t border-line bg-surface px-7 py-4">
          <div className="min-w-0 flex-1 text-[13.5px]">
            {alreadyUp && !errors.length ? (
              <span className="flex items-center gap-2 font-semibold text-warn">
                <span className="grid size-5 place-items-center rounded-full bg-warn-soft">!</span>
                Already {previous!.status === 'done' || previous!.status === 'processing' ? 'uploaded' : 'in the queue'} for {previous!.channelTitle} ({new Date(previous!.createdAt).toLocaleDateString()}). Uploading again makes a second copy.
              </span>
            ) : errors.length ? (
              <span className="flex items-center gap-2 font-semibold text-bad">
                <span className="grid size-5 place-items-center rounded-full bg-bad-soft text-[11px]">{errors.length}</span>
                {errors.length === 1 ? 'problem' : 'problems'} to fix before uploading: {errors[0].text}
              </span>
            ) : (
              <span className="flex items-center gap-2 font-semibold text-ok">
                <span className="grid size-5 place-items-center rounded-full bg-ok-soft">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                Everything checks out
              </span>
            )}
          </div>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Tooltip text={!channel ? 'Choose a connected channel first' : !ready ? 'Fix the problems first' : `Uploads to ${channel.title} as ${d.visibility === 'scheduled' ? 'scheduled' : 'private'}`}>
            <span>
              <Button variant="youtube" size="lg" disabled={!ready} loading={starting} onClick={start}>
                <YouTubeIcon className="size-4 [&>path:first-child]:fill-white [&>path:last-child]:fill-youtube" /> {alreadyUp ? 'Upload again' : d.visibility === 'scheduled' ? 'Upload and schedule' : 'Upload as private'}
              </Button>
            </span>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}

const Section = ({ title, icon, aside, children }: { title?: string; icon?: ReactNode; aside?: ReactNode; children: ReactNode }) => (
  <section className="rounded-2xl border border-line bg-surface p-5 shadow-card">
    {title && (
      <div className="mb-4 flex items-center gap-2">
        {icon && <span className="text-coral">{icon}</span>}
        <h3 className="flex-1 text-[15px] font-semibold tracking-tight">{title}</h3>
        {aside}
      </div>
    )}
    {children}
  </section>
);

const ToggleRow = ({ icon, tone, title, text, checked, onChange }: { icon: ReactNode; tone: 'coral' | 'navy' | 'ok'; title: string; text: string; checked: boolean; onChange: (v: boolean) => void }) => (
  <label className="flex cursor-pointer items-center gap-3 px-1 py-3">
    <IconTile tone={tone} size="sm">
      {icon}
    </IconTile>
    <div className="min-w-0 flex-1">
      <div className="text-[13.5px] font-semibold">{title}</div>
      <div className="mt-0.5 text-[12.5px] leading-snug text-muted">{text}</div>
    </div>
    <Switch checked={checked} onChange={onChange} label={title} />
  </label>
);

const CopyButton = ({ text, label }: { text: string; label: string }) => (
  <IconButton label={`Copy ${label.toLowerCase()}`} className="size-7" onClick={() => copyText(text, label)}>
    <Copy className="size-3.5" />
  </IconButton>
);

const ResetButton = ({ onClick }: { onClick: () => void }) => (
  <IconButton label="Back to the package text" className="size-7 text-coral-ink" onClick={onClick}>
    <RotateCcw className="size-3.5" />
  </IconButton>
);
