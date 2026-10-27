import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AlertTriangle, CalendarClock, Check, Copy, FolderOpen, Globe, Image as ImageIcon, ImagePlus, LayoutGrid, Link2, RotateCcw, Send, Type, Users, X } from 'lucide-react';
import type { Account, FileRef, Story, UploadJob, Video } from '../../../shared/types.ts';
import { IG_LIMITS, instagramCaptionChecks, reelChecks } from '../../../shared/instagram.ts';
import { chars } from '../../../shared/youtube.ts';
import { Badge, Button, CheckList, Field, IconButton, IconTile, Input, Segmented, Switch, Textarea, Tooltip, cn } from './ui.tsx';
import { FacebookIcon, InstagramIcon } from './brand.tsx';
import { KIND } from './VideoRow.tsx';
import { InstagramScheduleGuide } from './InstagramScheduleGuide.tsx';
import { api, fileUrl, previewUrl, posterUrl } from '../lib/api.ts';
import { copyText, toast } from '../lib/toast.tsx';
import { fmtBytes, fmtDuration, fmtResolution, storyName } from '../lib/format.ts';

const IG_GRADIENT = 'bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af]';

const localInput = (ms: number) => {
  const d = new Date(ms);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

/** Caption from the package's "### Instagram caption"; otherwise the YouTube description as a starting point. */
const startingCaption = (v: Video) => v.instagram?.caption ?? v.youtube?.description ?? '';

export function InstagramPanel({ video, story, previous, onClose }: { video: Video; story: Story; previous?: UploadJob; onClose: () => void }) {
  const original = startingCaption(video);
  const [caption, setCaption] = useState(original);
  const [shareToFeed, setShareToFeed] = useState(true);
  const [coverSec, setCoverSec] = useState<number | null>(null);
  const [extraCovers, setExtraCovers] = useState<FileRef[]>([]);
  const covers = [...(video.youtube?.thumbnails ?? []), ...extraCovers];
  const [coverToken, setCoverToken] = useState<string | null>(video.youtube?.thumbnail?.token ?? covers[0]?.token ?? null);
  const [coverMode, setCoverMode] = useState<'image' | 'frame'>(coverToken ? 'image' : 'frame');
  const [pickingCover, setPickingCover] = useState(false);
  const selectedCover = covers.find((c) => c.token === coverToken) ?? null;
  const pickCover = async () => {
    setPickingCover(true);
    try {
      const [img] = await api.pickFiles('image');
      if (!img) return;
      const { token } = await api.addThumbnail(story.id, img.path);
      setExtraCovers((x) => [...x, { token, name: img.name, rel: `thumbnails/${img.name}`, path: img.path, size: img.size }]);
      setCoverToken(token);
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setPickingCover(false);
    }
  };
  const [mode, setMode] = useState<'now' | 'scheduled'>('now');
  const [publishAt, setPublishAt] = useState('');
  const [accounts, setAccounts] = useState<Account[] | null>(null);
  const [accountId, setAccountId] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const [guide, setGuide] = useState(false);
  // "Post now" can also post the same Reel to the connected Facebook Page.
  const [fbPages, setFbPages] = useState<Account[]>([]);
  const [alsoFb, setAlsoFb] = useState(true);
  useEffect(() => {
    api.accounts().then((list) => setFbPages(list.filter((a) => a.platform === 'facebook' && a.status === 'ok')), () => {});
  }, []);
  const player = useRef<HTMLVideoElement>(null);
  const duration = video.probe?.duration ?? 0;
  const kind = KIND[video.kind];

  useEffect(() => {
    api.accounts().then(
      (list) => {
        const ig = list.filter((a) => a.platform === 'instagram');
        setAccounts(ig);
        if (ig.length === 1) setAccountId(ig[0].id);
      },
      () => setAccounts([]),
    );
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => (removeEventListener('keydown', onKey), void (document.body.style.overflow = ''));
  }, [onClose]);

  const account = accounts?.find((a) => a.id === accountId) ?? null;
  const checks = {
    caption: instagramCaptionChecks(caption),
    video: reelChecks(video.probe),
    schedule:
      mode !== 'scheduled'
        ? []
        : !publishAt
          ? [{ level: 'error' as const, field: 'channel' as const, text: 'Choose when to post it' }]
          : new Date(publishAt).getTime() < Date.now() + 15 * 60_000 || new Date(publishAt).getTime() > Date.now() + 75 * 86400_000
            ? [{ level: 'error' as const, field: 'channel' as const, text: 'Instagram schedules between 15 minutes and 75 days ahead' }]
            : [{ level: 'ok' as const, field: 'channel' as const, text: `Instagram posts it ${new Date(publishAt).toLocaleString([], { dateStyle: 'full', timeStyle: 'short' })}. Publisher and your PC can be off.` }],
  };
  const errors = Object.values(checks).flat().filter((c) => c.level === 'error');
  const ready = !!account && account.status === 'ok' && errors.length === 0;
  const alreadyUp = !!previous && ['scheduled', 'queued', 'uploading', 'finishing', 'processing', 'done'].includes(previous.status) && previous.accountId === accountId;

  const seek = (s: number) => {
    setCoverSec(s);
    if (player.current) {
      player.current.pause();
      player.current.currentTime = s;
    }
  };

  const start = async () => {
    if (!account || !ready) return;
    if (mode === 'scheduled') return setGuide(true); // scheduled on instagram.com by the person, guided
    if (!confirm(`${alreadyUp ? 'This video is already on Instagram. ' : ''}Instagram has no private posts: this Reel will be PUBLIC on ${account.handle}${alsoFb && fbPages[0] ? ` and on the Facebook Page ${fbPages[0].title}` : ''} right away. Continue?`)) return;
    setStarting(true);
    try {
      await api.startInstagram({
        platform: 'instagram',
        accountId: account.id,
        videoId: video.id,
        storyId: story.id,
        caption,
        shareToFeed,
        coverToken: coverMode === 'image' ? coverToken : null,
        thumbOffsetMs: coverMode === 'frame' && coverSec != null ? Math.round(coverSec * 1000) : null,
        publishAt: null,
      });
      if (alsoFb && fbPages[0]) {
        const p = video.probe;
        const reel = !!p && p.height > p.width && p.duration >= 3 && p.duration <= 90;
        await api
          .startFacebook({
            platform: 'facebook',
            accountId: fbPages[0].id,
            videoId: video.id,
            storyId: story.id,
            kind: reel ? 'reel' : 'video',
            title: reel ? '' : video.youtube?.title ?? video.title,
            description: caption,
            thumbnailToken: coverMode === 'image' ? coverToken : null,
            mode: 'publish',
            publishAt: null,
          })
          .catch((e) => toast(`Facebook: ${(e as Error).message}`, 'error'));
      }
      toast(alsoFb && fbPages[0] ? `Posting to ${account.handle} and ${fbPages[0].title}. Follow them on the Uploads page.` : `Posting to ${account.handle}. Follow it on the Uploads page.`);
      onClose();
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setStarting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="animate-fade-in absolute inset-0 bg-navy/55 backdrop-blur-[3px] dark:bg-black/60" onClick={onClose} />
      <div className="animate-slide-in relative flex h-full overflow-hidden rounded-l-[32px] w-[min(1100px,100vw)] flex-col bg-canvas shadow-drawer">
        <div className={cn('flex items-center gap-4 px-7 py-4 text-white', IG_GRADIENT)}>
          <span className="grid size-10 place-items-center rounded-xl bg-white/20 ring-1 ring-white/30">
            <InstagramIcon className="size-6" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[17px] font-semibold tracking-tight">Post to Instagram</div>
            <div className="flex items-center gap-2 truncate text-[13px] text-white/85">
              {storyName(story.name)} <span className="text-white/40">•</span> <kind.icon className="size-3.5" /> {kind.label} as a Reel
            </div>
          </div>
          <button onClick={onClose} className="grid size-9 place-items-center rounded-lg text-white/80 hover:bg-white/15 hover:text-white" aria-label="Close">
            <X className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-[380px_1fr] gap-6 px-7 py-6">
            {/* Left: the Reel and its cover */}
            <div className="space-y-5">
              <Section>
                <video ref={player} src={fileUrl(video.id)} poster={posterUrl(video.id)} controls preload="metadata" className="mx-auto aspect-[9/16] max-h-[460px] w-auto rounded-xl bg-black ring-1 ring-line" />
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {video.probe && (
                    <>
                      <Badge tone="navy">{fmtResolution(video.probe)}</Badge>
                      <Badge>
                        {video.probe.width}×{video.probe.height}
                      </Badge>
                      <Badge>{fmtDuration(video.probe.duration)}</Badge>
                    </>
                  )}
                  <Badge>{fmtBytes(video.file.size)}</Badge>
                  <IconButton label="Show in Explorer" className="ml-auto size-7" onClick={() => api.reveal(video.id)}>
                    <FolderOpen className="size-4" />
                  </IconButton>
                </div>
                <CheckList className="mt-2" checks={checks.video.length ? checks.video : [{ level: 'ok', field: 'format', text: 'Fits Instagram Reels' }]} />
              </Section>

              <Section
                title="Cover"
                icon={<ImageIcon className="size-4" />}
                aside={
                  <Segmented
                    size="sm"
                    value={coverMode}
                    onChange={setCoverMode}
                    options={[
                      { value: 'image', label: 'Thumbnail' },
                      { value: 'frame', label: 'Video frame' },
                    ]}
                  />
                }
              >
                {coverMode === 'image' ? (
                  <>
                    <div className="flex gap-3">
                      <div className="relative aspect-[9/16] w-28 shrink-0 overflow-hidden rounded-lg bg-navy-soft ring-1 ring-line">
                        {selectedCover ? <img src={previewUrl(selectedCover.token)} alt="" className="size-full object-cover" /> : <div className="grid size-full place-items-center p-2 text-center text-[11.5px] text-muted">No image chosen</div>}
                      </div>
                      <div className="min-w-0 flex-1 text-[12.5px] leading-snug text-muted">
                        {selectedCover ? (
                          <>
                            <div className="truncate font-semibold text-fg">{selectedCover.name}</div>
                            <div className="mt-0.5">{video.youtube?.thumbnail?.token === selectedCover.token ? 'The cover this Short’s package names.' : 'Chosen by you.'}</div>
                          </>
                        ) : (
                          'Pick an image below, or switch to Video frame.'
                        )}
                        <div className="mt-2">Fitted to 1080×1920 and sent to Instagram through a temporary link that closes once Instagram has it.</div>
                      </div>
                    </div>
                    {covers.length > 0 && (
                      <div className="mt-3 grid grid-cols-6 gap-1.5">
                        {covers.map((c) => (
                          <Tooltip key={c.token} text={c.name}>
                            <button onClick={() => setCoverToken(c.token)} className={cn('relative w-full overflow-hidden rounded-md ring-2 transition-all', coverToken === c.token ? 'ring-[#dd2a7b]' : 'ring-transparent opacity-75 hover:opacity-100')}>
                              <img src={previewUrl(c.token)} alt="" loading="lazy" className="aspect-[9/16] w-full bg-navy-soft object-cover" />
                            </button>
                          </Tooltip>
                        ))}
                      </div>
                    )}
                    <Button size="sm" className="mt-3" onClick={pickCover} loading={pickingCover}>
                      <ImagePlus className="size-4" /> Choose from computer…
                    </Button>
                  </>
                ) : (
                  <>
                    <p className="mb-3 text-[12.5px] leading-snug text-muted">Drag to choose the frame shown as the Reel’s cover; the preview jumps to it.</p>
                    <input type="range" min={0} max={Math.max(0, duration - 0.1)} step={0.1} value={coverSec ?? 0} onChange={(e) => seek(Number(e.target.value))} className="w-full accent-[#dd2a7b]" />
                    <div className="mt-1 flex justify-between text-[11.5px] tabular-nums text-faint">
                      <span>{coverSec == null ? 'Instagram picks a frame' : `Frame at ${coverSec.toFixed(1)} s`}</span>
                      <span>{fmtDuration(duration)}</span>
                    </div>
                  </>
                )}
              </Section>
            </div>

            {/* Right: account, caption, posting */}
            <div className="space-y-5">
              <Section title="Account" icon={<Users className="size-4" />}>
                {accounts === null ? (
                  <div className="h-14 animate-pulse rounded-xl bg-sunken" />
                ) : accounts.length === 0 ? (
                  <div className="flex items-center gap-4">
                    <IconTile tone="slate" size="lg">
                      <Users className="size-5" />
                    </IconTile>
                    <div className="min-w-0 flex-1">
                      <div className="text-[14.5px] font-semibold">No Instagram account connected</div>
                      <div className="text-[13px] text-muted">Connect a professional Instagram account once on the Connections page.</div>
                    </div>
                    <Button onClick={() => (location.hash = '#/connections')} className={cn('border-0 text-white', IG_GRADIENT)}>
                      <Link2 className="size-4" /> Connect Instagram
                    </Button>
                  </div>
                ) : (
                  <div className="grid gap-2">
                    {accounts.map((a) => (
                      <button
                        key={a.id}
                        onClick={() => setAccountId(a.id)}
                        className={cn('flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all', accountId === a.id ? 'border-[#dd2a7b] bg-[#dd2a7b]/5 shadow-card' : 'border-line bg-surface hover:border-line-strong')}
                      >
                        {a.avatar ? <img src={a.avatar} alt="" referrerPolicy="no-referrer" className="size-9 rounded-full" /> : <InstagramIcon className="size-9 rounded-full bg-sunken p-2 text-slate" />}
                        <span className="min-w-0 flex-1">
                          <span className="block text-[14px] font-semibold">{a.handle}</span>
                          <span className="block text-[12.5px] text-muted">
                            {a.title}
                            {a.status === 'reconnect' && <span className="font-semibold text-bad"> · needs to sign in again</span>}
                          </span>
                        </span>
                        <span className={cn('grid size-5 place-items-center rounded-full', accountId === a.id ? 'bg-[#dd2a7b] text-white' : 'ring-1 ring-line-strong')}>{accountId === a.id && <Check className="size-3" strokeWidth={3} />}</span>
                      </button>
                    ))}
                  </div>
                )}
              </Section>

              <Section title="Caption" icon={<Type className="size-4" />} aside={video.instagram ? <Badge tone="ok">From Package.md</Badge> : <Badge tone="warn">No Instagram caption in the package; started from the YouTube text</Badge>}>
                <Field
                  label="Caption"
                  counter={{ value: chars(caption), max: IG_LIMITS.caption }}
                  checks={checks.caption}
                  hint="Hashtags and @mentions go in the caption (up to 30 hashtags and 20 mentions)."
                  actions={
                    <>
                      {caption !== original && (
                        <IconButton label="Back to the package text" className="size-7 text-coral-ink" onClick={() => setCaption(original)}>
                          <RotateCcw className="size-3.5" />
                        </IconButton>
                      )}
                      <IconButton label="Copy caption" className="size-7" onClick={() => copyText(caption, 'Caption')}>
                        <Copy className="size-3.5" />
                      </IconButton>
                    </>
                  }
                >
                  <Textarea value={caption} onChange={(e) => setCaption(e.target.value)} rows={Math.min(14, Math.max(5, caption.split('\n').length + 2))} />
                </Field>
                <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-xl border border-line px-4 py-3">
                  <IconTile tone="coral" size="sm">
                    <LayoutGrid className="size-4" />
                  </IconTile>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13.5px] font-semibold">Also show in the main feed</span>
                    <span className="block text-[12.5px] text-muted">Otherwise it only appears in the Reels tab of the profile.</span>
                  </span>
                  <Switch checked={shareToFeed} onChange={setShareToFeed} label="Also show in the main feed" />
                </label>
              </Section>

              <Section title="Posting" icon={<Globe className="size-4" />}>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { v: 'now', icon: Send, label: 'Post now', text: 'Uploads, waits for Instagram to process it, then posts.' },
                      { v: 'scheduled', icon: CalendarClock, label: 'Schedule on Instagram', text: 'You schedule it on instagram.com in about a minute; Publisher prepares everything. Instagram posts it.' },
                    ] as const
                  ).map((o) => (
                    <button key={o.v} onClick={() => setMode(o.v)} className={cn('rounded-xl border p-3 text-left transition-all', mode === o.v ? 'border-[#dd2a7b] bg-[#dd2a7b]/5 shadow-card' : 'border-line bg-surface hover:border-line-strong')}>
                      <o.icon className={cn('size-4', mode === o.v ? 'text-[#dd2a7b]' : 'text-slate')} />
                      <div className="mt-2 text-[13.5px] font-semibold">{o.label}</div>
                      <div className="text-[12px] text-muted">{o.text}</div>
                    </button>
                  ))}
                </div>
                {mode === 'scheduled' && (
                  <div className="mt-4">
                    <Field label="Post at" icon={<CalendarClock className="size-3.5" />} checks={checks.schedule}>
                      <Input type="datetime-local" value={publishAt} min={localInput(Date.now() + 16 * 60_000)} onChange={(e) => setPublishAt(e.target.value)} className="w-64" />
                    </Field>
                  </div>
                )}
                {mode === 'now' && fbPages[0] && (
                  <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-xl border border-[#1877F2]/30 bg-[#1877F2]/5 px-4 py-3">
                    <FacebookIcon className="size-5 text-[#1877F2]" />
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13.5px] font-semibold">Also post to the Facebook Page {fbPages[0].title}</span>
                      <span className="block text-[12.5px] text-muted">Same video, caption and cover, as a Facebook Reel.</span>
                    </span>
                    <Switch checked={alsoFb} onChange={setAlsoFb} label="Also post to Facebook" />
                  </label>
                )}
                {mode === 'scheduled' && fbPages[0] && (
                  <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#1877F2]/5 px-3.5 py-3 text-[12.5px] leading-snug text-muted ring-1 ring-[#1877F2]/20">
                    <FacebookIcon className="mt-px size-3.5 shrink-0 text-[#1877F2]" />
                    <span>The guide reminds you to switch on Instagram’s <b>Share to {fbPages[0].title}</b>, so Instagram posts it to the Page too.</span>
                  </div>
                )}
                <div className="mt-4 flex gap-2 rounded-xl bg-warn-soft px-3.5 py-3 text-[12.5px] leading-snug text-warn ring-1 ring-warn/25">
                  <AlertTriangle className="mt-px size-3.5 shrink-0" />
                  <span>
                    <span className="font-semibold">Instagram has no private posts.</span> When the Reel is published it is public on the account. Publisher asks you to confirm first.
                  </span>
                </div>
              </Section>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 border-t border-line bg-surface px-7 py-4">
          <div className="min-w-0 flex-1 text-[13.5px]">
            {account?.status === 'reconnect' ? (
              <span className="font-semibold text-bad">{account.title} needs to sign in again: click Test on the Connections page</span>
            ) : errors.length ? (
              <span className="font-semibold text-bad">{errors[0].text}</span>
            ) : alreadyUp ? (
              <span className="font-semibold text-warn">Already posted or queued on {previous!.channelTitle}. You can post it again; that makes a second Reel.</span>
            ) : (
              <span className="flex items-center gap-2 font-semibold text-ok">
                <Check className="size-4" strokeWidth={3} /> Everything checks out
              </span>
            )}
          </div>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Tooltip text={!account ? 'Choose a connected Instagram account first' : !ready ? 'Fix the problems first' : `Public on ${account.handle}`}>
            <span>
              <Button size="lg" disabled={!ready} loading={starting} onClick={start} className={cn('border-0 text-white hover:brightness-110', IG_GRADIENT)}>
                <InstagramIcon className="size-4" /> {mode === 'scheduled' ? 'Schedule on Instagram…' : alreadyUp ? 'Post again' : 'Post Reel now'}
              </Button>
            </span>
          </Tooltip>
        </div>
      </div>
      {guide && account && (
        <InstagramScheduleGuide
          items={[{ video, story, caption, cover: coverMode === 'image' ? coverToken : null, at: publishAt }]}
          account={account}
          onClose={() => (setGuide(false), onClose())}
        />
      )}
    </div>
  );
}

const Section = ({ title, icon, aside, children }: { title?: string; icon?: ReactNode; aside?: ReactNode; children: ReactNode }) => (
  <section className="rounded-2xl border border-line bg-surface p-5 shadow-card">
    {title && (
      <div className="mb-4 flex items-center gap-2">
        {icon && <span className="text-[#dd2a7b]">{icon}</span>}
        <h3 className="flex-1 text-[15px] font-semibold tracking-tight">{title}</h3>
        {aside}
      </div>
    )}
    {children}
  </section>
);
