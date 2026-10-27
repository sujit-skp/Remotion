import { useEffect, useState, type ReactNode } from 'react';
import { CalendarClock, Check, Copy, FileClock, FolderOpen, Globe, Image as ImageIcon, ImagePlus, Link2, MonitorPlay, RotateCcw, Send, Smartphone, Type, Users, X } from 'lucide-react';
import type { Account, FileRef, Story, UploadJob, Video } from '../../../shared/types.ts';
import { chars } from '../../../shared/youtube.ts';
import { Badge, Button, CheckList, Field, IconButton, IconTile, Input, Segmented, Textarea, Tooltip, cn } from './ui.tsx';
import { FacebookIcon } from './brand.tsx';
import { api, fileUrl, previewUrl, posterUrl } from '../lib/api.ts';
import { copyText, toast } from '../lib/toast.tsx';
import { fmtBytes, fmtDuration, fmtResolution, storyName } from '../lib/format.ts';

const FB = '#1877F2';

const localInput = (ms: number) => {
  const d = new Date(ms);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

/** Text from the package: the Facebook caption, else the Instagram caption, else the YouTube description. */
const startingText = (v: Video) => v.facebook?.caption ?? v.instagram?.caption ?? v.youtube?.description ?? '';

export function FacebookPanel({ video, story, previous, onClose }: { video: Video; story: Story; previous?: UploadJob; onClose: () => void }) {
  const p = video.probe;
  const reelOk = !!p && p.height > p.width && p.duration >= 3 && p.duration <= 90;
  const [kind, setKind] = useState<'reel' | 'video'>(reelOk ? 'reel' : 'video');
  const original = startingText(video);
  const [description, setDescription] = useState(original);
  const [title, setTitle] = useState(video.youtube?.title ?? video.title);
  const [mode, setMode] = useState<'draft' | 'publish' | 'schedule'>('draft');
  const [publishAt, setPublishAt] = useState('');
  const [extraThumbs, setExtraThumbs] = useState<FileRef[]>([]);
  const thumbs = [...(video.youtube?.thumbnails ?? []), ...extraThumbs];
  const [thumb, setThumb] = useState<string | null>(video.youtube?.thumbnail?.token ?? null);
  const [picking, setPicking] = useState(false);
  const [accounts, setAccounts] = useState<Account[] | null>(null);
  const [accountId, setAccountId] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    api.accounts().then(
      (list) => {
        const pages = list.filter((a) => a.platform === 'facebook');
        setAccounts(pages);
        if (pages.length === 1) setAccountId(pages[0].id);
      },
      () => setAccounts([]),
    );
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => (removeEventListener('keydown', onKey), void (document.body.style.overflow = ''));
  }, [onClose]);

  const page = accounts?.find((a) => a.id === accountId) ?? null;
  const checks = {
    video:
      kind === 'reel'
        ? reelOk
          ? [{ level: 'ok' as const, field: 'format' as const, text: 'Vertical and 3–90 seconds: fits a Facebook Reel' }]
          : [{ level: 'error' as const, field: 'format' as const, text: 'Reels must be vertical and 3–90 seconds long; post it as a video' }]
        : [{ level: 'ok' as const, field: 'format' as const, text: 'Posted as a regular Page video' }],
    title: kind === 'video' && !title.trim() ? [{ level: 'error' as const, field: 'title' as const, text: 'Give the video a title' }] : [],
    schedule:
      mode !== 'schedule'
        ? []
        : !publishAt
          ? [{ level: 'error' as const, field: 'channel' as const, text: 'Choose when Facebook should publish it' }]
          : new Date(publishAt).getTime() < Date.now() + 10 * 60_000 || new Date(publishAt).getTime() > Date.now() + 29 * 86400_000
            ? [{ level: 'error' as const, field: 'channel' as const, text: 'Facebook schedules between 10 minutes and 29 days ahead' }]
            : [{ level: 'ok' as const, field: 'channel' as const, text: `Facebook publishes it ${new Date(publishAt).toLocaleString([], { dateStyle: 'full', timeStyle: 'short' })}. Publisher doesn’t need to be running.` }],
  };
  const errors = Object.values(checks).flat().filter((c) => c.level === 'error');
  const ready = !!page && page.status === 'ok' && errors.length === 0;
  const alreadyUp = !!previous && ['queued', 'uploading', 'finishing', 'processing', 'done'].includes(previous.status) && previous.accountId === accountId;

  const pickThumb = async () => {
    setPicking(true);
    try {
      const [img] = await api.pickFiles('image');
      if (!img) return;
      const { token } = await api.addThumbnail(story.id, img.path);
      setExtraThumbs((x) => [...x, { token, name: img.name, rel: `thumbnails/${img.name}`, path: img.path, size: img.size }]);
      setThumb(token);
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setPicking(false);
    }
  };

  const start = async () => {
    if (!page || !ready) return;
    if (alreadyUp && mode !== 'publish' && !confirm(`This video is already on ${page.title}. Upload a second copy?`)) return;
    if (mode === 'publish' && !confirm(`${alreadyUp ? 'This video is already on Facebook. ' : ''}Publish this ${kind === 'reel' ? 'Reel' : 'video'} on ${page.title} now? It will be public.`)) return;
    setStarting(true);
    try {
      await api.startFacebook({
        platform: 'facebook',
        accountId: page.id,
        videoId: video.id,
        storyId: story.id,
        kind,
        title: kind === 'video' ? title.trim() : '',
        description,
        thumbnailToken: thumb,
        mode,
        publishAt: mode === 'schedule' ? new Date(publishAt).toISOString() : null,
      });
      toast(mode === 'draft' ? `Uploading to ${page.title} as a draft` : mode === 'schedule' ? `Uploading; Facebook will publish it at the set time` : `Posting to ${page.title}`);
      onClose();
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setStarting(false);
    }
  };

  const selectedThumb = thumbs.find((t) => t.token === thumb) ?? null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="animate-fade-in absolute inset-0 bg-navy/55 backdrop-blur-[3px] dark:bg-black/60" onClick={onClose} />
      <div className="animate-slide-in relative flex h-full overflow-hidden rounded-l-[32px] w-[min(1100px,100vw)] flex-col bg-canvas shadow-drawer">
        <div className="flex items-center gap-4 px-7 py-4 text-white" style={{ background: FB }}>
          <span className="grid size-10 place-items-center rounded-xl bg-white">
            <FacebookIcon className="size-7 text-[#1877F2]" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[17px] font-semibold tracking-tight">Post to Facebook</div>
            <div className="truncate text-[13px] text-white/85">
              {storyName(story.name)} · {kind === 'reel' ? 'as a Reel' : 'as a Page video'}
            </div>
          </div>
          <button onClick={onClose} className="grid size-9 place-items-center rounded-lg text-white/80 hover:bg-white/15 hover:text-white" aria-label="Close">
            <X className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-[400px_1fr] gap-6 px-7 py-6">
            <div className="space-y-5">
              <Section>
                <video src={fileUrl(video.id)} poster={posterUrl(video.id)} controls preload="metadata" className={cn('rounded-xl bg-black ring-1 ring-line', video.orientation === 'portrait' ? 'mx-auto aspect-[9/16] max-h-[420px] w-auto' : 'aspect-video w-full')} />
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  {p && (
                    <>
                      <Badge tone="navy">{fmtResolution(p)}</Badge>
                      <Badge>
                        {p.width}×{p.height}
                      </Badge>
                      <Badge>{fmtDuration(p.duration)}</Badge>
                    </>
                  )}
                  <Badge>{fmtBytes(video.file.size)}</Badge>
                  <IconButton label="Show in Explorer" className="ml-auto size-7" onClick={() => api.reveal(video.id)}>
                    <FolderOpen className="size-4" />
                  </IconButton>
                </div>
                <div className="mt-3">
                  <Segmented
                    value={kind}
                    onChange={setKind}
                    options={[
                      { value: 'reel', label: <><Smartphone className="size-3.5" /> Reel</> },
                      { value: 'video', label: <><MonitorPlay className="size-3.5" /> Page video</> },
                    ]}
                  />
                </div>
                <CheckList className="mt-2" checks={checks.video} />
              </Section>

              <Section title="Thumbnail" icon={<ImageIcon className="size-4" />}>
                <div className="flex gap-3">
                  <div className={cn('relative shrink-0 overflow-hidden rounded-lg bg-navy-soft ring-1 ring-line', kind === 'reel' ? 'aspect-[9/16] w-24' : 'aspect-video w-40')}>
                    {selectedThumb ? <img src={previewUrl(selectedThumb.token)} alt="" className="size-full object-cover" /> : <div className="grid size-full place-items-center p-2 text-center text-[11.5px] text-muted">Facebook picks a frame</div>}
                  </div>
                  <p className="text-[12.5px] leading-snug text-muted">{selectedThumb ? <><span className="font-semibold text-fg">{selectedThumb.name}</span> is set as the thumbnail after the upload.</> : 'No thumbnail chosen; Facebook uses a frame from the video.'}</p>
                </div>
                {thumbs.length > 0 && (
                  <div className="mt-3 grid grid-cols-5 gap-1.5">
                    {thumbs.map((t) => (
                      <Tooltip key={t.token} text={t.name}>
                        <button onClick={() => setThumb(t.token)} className={cn('relative w-full overflow-hidden rounded-md ring-2', thumb === t.token ? 'ring-[#1877F2]' : 'ring-transparent opacity-75 hover:opacity-100')}>
                          <img src={previewUrl(t.token)} alt="" loading="lazy" className="aspect-square w-full bg-navy-soft object-cover" />
                        </button>
                      </Tooltip>
                    ))}
                  </div>
                )}
                <div className="mt-3 flex gap-2">
                  <Button size="sm" onClick={pickThumb} loading={picking}>
                    <ImagePlus className="size-4" /> Choose from computer…
                  </Button>
                  {thumb && (
                    <Button size="sm" variant="ghost" onClick={() => setThumb(null)}>
                      No thumbnail
                    </Button>
                  )}
                </div>
              </Section>
            </div>

            <div className="space-y-5">
              <Section title="Page" icon={<Users className="size-4" />}>
                {accounts === null ? (
                  <div className="h-14 animate-pulse rounded-xl bg-sunken" />
                ) : accounts.length === 0 ? (
                  <div className="flex items-center gap-4">
                    <IconTile tone="slate" size="lg">
                      <Users className="size-5" />
                    </IconTile>
                    <div className="min-w-0 flex-1">
                      <div className="text-[14.5px] font-semibold">No Facebook Page connected</div>
                      <div className="text-[13px] text-muted">Connect your Page once on the Connections page.</div>
                    </div>
                    <Button onClick={() => (location.hash = '#/connections')} className="border-0 text-white" style={{ background: FB }}>
                      <Link2 className="size-4" /> Connect Facebook
                    </Button>
                  </div>
                ) : (
                  <div className="grid gap-2">
                    {accounts.map((a) => (
                      <button key={a.id} onClick={() => setAccountId(a.id)} className={cn('flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all', accountId === a.id ? 'border-[#1877F2] bg-[#1877F2]/5 shadow-card' : 'border-line bg-surface hover:border-line-strong')}>
                        {a.avatar ? <img src={a.avatar} alt="" referrerPolicy="no-referrer" className="size-9 rounded-full" /> : <FacebookIcon className="size-9 text-[#1877F2]" />}
                        <span className="min-w-0 flex-1">
                          <span className="block text-[14px] font-semibold">{a.title}</span>
                          <span className="block text-[12.5px] text-muted">
                            {a.handle}
                            {a.status === 'reconnect' && <span className="font-semibold text-bad"> · needs to sign in again</span>}
                          </span>
                        </span>
                        <span className={cn('grid size-5 place-items-center rounded-full', accountId === a.id ? 'bg-[#1877F2] text-white' : 'ring-1 ring-line-strong')}>{accountId === a.id && <Check className="size-3" strokeWidth={3} />}</span>
                      </button>
                    ))}
                  </div>
                )}
              </Section>

              <Section title="Details" icon={<Type className="size-4" />} aside={video.facebook ? <Badge tone="ok">From Package.md</Badge> : video.instagram ? <Badge tone="slate">Started from the Instagram caption</Badge> : <Badge tone="slate">Started from the YouTube text</Badge>}>
                <div className="space-y-4">
                  {kind === 'video' && (
                    <Field label="Title" counter={{ value: chars(title), max: 255 }} checks={checks.title}>
                      <Input value={title} onChange={(e) => setTitle(e.target.value)} />
                    </Field>
                  )}
                  <Field
                    label={kind === 'reel' ? 'Caption' : 'Description'}
                    counter={{ value: chars(description) }}
                    actions={
                      <>
                        {description !== original && (
                          <IconButton label="Back to the package text" className="size-7 text-coral-ink" onClick={() => setDescription(original)}>
                            <RotateCcw className="size-3.5" />
                          </IconButton>
                        )}
                        <IconButton label="Copy" className="size-7" onClick={() => copyText(description, 'Text')}>
                          <Copy className="size-3.5" />
                        </IconButton>
                      </>
                    }
                  >
                    <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={Math.min(14, Math.max(5, description.split('\n').length + 2))} />
                  </Field>
                </div>
              </Section>

              <Section title="Publishing" icon={<Globe className="size-4" />}>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { v: 'draft', icon: FileClock, label: 'Save as draft', text: 'Uploaded but not public. Publish it from Facebook when ready.' },
                      { v: 'publish', icon: Send, label: 'Publish now', text: 'Public on the Page as soon as Facebook finishes processing.' },
                      { v: 'schedule', icon: CalendarClock, label: 'Schedule', text: 'Facebook publishes it at the time you set.' },
                    ] as const
                  ).map((o) => (
                    <button key={o.v} onClick={() => setMode(o.v)} className={cn('rounded-xl border p-3 text-left transition-all', mode === o.v ? 'border-[#1877F2] bg-[#1877F2]/5 shadow-card' : 'border-line bg-surface hover:border-line-strong')}>
                      <o.icon className={cn('size-4', mode === o.v ? 'text-[#1877F2]' : 'text-slate')} />
                      <div className="mt-2 text-[13.5px] font-semibold">{o.label}</div>
                      <div className="text-[12px] text-muted">{o.text}</div>
                    </button>
                  ))}
                </div>
                {mode === 'schedule' && (
                  <div className="mt-4">
                    <Field label="Publish at" icon={<CalendarClock className="size-3.5" />} checks={checks.schedule}>
                      <Input type="datetime-local" value={publishAt} min={localInput(Date.now() + 11 * 60_000)} onChange={(e) => setPublishAt(e.target.value)} className="w-64" />
                    </Field>
                  </div>
                )}
              </Section>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 border-t border-line bg-surface px-7 py-4">
          <div className="min-w-0 flex-1 text-[13.5px]">
            {page?.status === 'reconnect' ? (
              <span className="font-semibold text-bad">{page.title} needs to sign in again: click Test on the Connections page</span>
            ) : errors.length ? (
              <span className="font-semibold text-bad">{errors[0].text}</span>
            ) : alreadyUp ? (
              <span className="font-semibold text-warn">Already uploaded to {previous!.channelTitle}. You can upload it again; that makes a second copy.</span>
            ) : (
              <span className="flex items-center gap-2 font-semibold text-ok">
                <Check className="size-4" strokeWidth={3} /> Everything checks out
              </span>
            )}
          </div>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button size="lg" disabled={!ready} loading={starting} onClick={start} className="border-0 text-white hover:brightness-110" style={{ background: FB }}>
            <FacebookIcon className="size-4" /> {alreadyUp ? 'Upload again' : mode === 'draft' ? 'Upload as draft' : mode === 'schedule' ? 'Upload and schedule' : 'Publish now'}
          </Button>
        </div>
      </div>
    </div>
  );
}

const Section = ({ title, icon, aside, children }: { title?: string; icon?: ReactNode; aside?: ReactNode; children: ReactNode }) => (
  <section className="rounded-2xl border border-line bg-surface p-5 shadow-card">
    {title && (
      <div className="mb-4 flex items-center gap-2">
        {icon && <span className="text-[#1877F2]">{icon}</span>}
        <h3 className="flex-1 text-[15px] font-semibold tracking-tight">{title}</h3>
        {aside}
      </div>
    )}
    {children}
  </section>
);
