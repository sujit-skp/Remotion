import { useEffect, useRef, useState, type ReactNode } from 'react';
import { BadgeDollarSign, Check, Copy, FolderOpen, Globe, Image as ImageIcon, Inbox, Link2, Lock, RotateCcw, Send, Type, Users, X } from 'lucide-react';
import type { Account, Story, TikTokCreatorInfo, TikTokUploadRequest, UploadJob, Video } from '../../../shared/types.ts';
import { chars } from '../../../shared/youtube.ts';
import { Badge, Button, CheckList, Field, IconButton, IconTile, Select, Switch, Textarea, Tooltip, cn } from './ui.tsx';
import { TikTokIcon } from './brand.tsx';
import { api, fileUrl, posterUrl } from '../lib/api.ts';
import { copyText, toast } from '../lib/toast.tsx';
import { fmtBytes, fmtDuration, fmtResolution, storyName } from '../lib/format.ts';

const TT_BG = 'bg-[#111827]';
const TT_BTN = 'bg-[#111827] hover:bg-[#1f2937] hover:text-white shadow-sm dark:ring-1 dark:ring-white/30';
const PRIVACY: { v: TikTokUploadRequest['privacy']; label: string }[] = [
  { v: 'PUBLIC_TO_EVERYONE', label: 'Everyone' },
  { v: 'FOLLOWER_OF_CREATOR', label: 'Followers' },
  { v: 'MUTUAL_FOLLOW_FRIENDS', label: 'Friends' },
  { v: 'SELF_ONLY', label: 'Only me' },
];

/** Caption from the package: TikTok caption, else Instagram caption, else the YouTube description. */
const startingCaption = (v: Video) => v.tiktok?.caption || v.instagram?.caption || v.youtube?.description || '';

export function TikTokPanel({ video, story, previous, onClose }: { video: Video; story: Story; previous?: UploadJob; onClose: () => void }) {
  const original = startingCaption(video);
  const [caption, setCaption] = useState(original);
  const [mode, setMode] = useState<TikTokUploadRequest['mode']>('draft');
  // TikTok's posting rules: no privacy picked in advance, interaction switches off until the person turns them on.
  const [privacy, setPrivacy] = useState<TikTokUploadRequest['privacy'] | ''>('');
  const [allowComments, setAllowComments] = useState(false);
  const [allowDuet, setAllowDuet] = useState(false);
  const [allowStitch, setAllowStitch] = useState(false);
  const [disclose, setDisclose] = useState(false);
  const [brandOrganic, setBrandOrganic] = useState(false);
  const [brandedContent, setBrandedContent] = useState(false);
  const [creator, setCreator] = useState<TikTokCreatorInfo | null>(null);
  const [creatorError, setCreatorError] = useState<string | null>(null);
  const [aiGenerated, setAiGenerated] = useState(false);
  const [coverSec, setCoverSec] = useState<number | null>(null);
  const [accounts, setAccounts] = useState<Account[] | null>(null);
  const [accountId, setAccountId] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const player = useRef<HTMLVideoElement>(null);
  const p = video.probe;
  const duration = p?.duration ?? 0;

  useEffect(() => {
    api.accounts().then(
      (list) => {
        const tt = list.filter((a) => a.platform === 'tiktok');
        setAccounts(tt);
        if (tt.length === 1) setAccountId(tt[0].id);
      },
      () => setAccounts([]),
    );
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => (removeEventListener('keydown', onKey), void (document.body.style.overflow = ''));
  }, [onClose]);

  const account = accounts?.find((a) => a.id === accountId) ?? null;

  // Direct posts: ask TikTok what this account may post right now (privacy options, switches, longest video).
  useEffect(() => {
    setCreator(null);
    setCreatorError(null);
    if (mode !== 'direct' || !account || account.status !== 'ok') return;
    let live = true;
    api.tiktokCreator(account.id).then(
      (c) => {
        if (!live) return;
        setCreator(c);
        setPrivacy((v) => (v && c.privacy_level_options.includes(v) ? v : ''));
        if (c.comment_disabled) setAllowComments(false);
        if (c.duet_disabled) setAllowDuet(false);
        if (c.stitch_disabled) setAllowStitch(false);
      },
      (e) => live && setCreatorError((e as Error).message),
    );
    return () => void (live = false);
  }, [mode, account?.id, account?.status]);

  const direct = mode === 'direct';
  const tooLong = direct && !!creator && duration > creator.max_video_post_duration_sec;
  const directProblem = !direct
    ? null
    : creatorError
      ? creatorError
      : !creator
        ? 'Checking what this TikTok account can post…'
        : tooLong
          ? `This account can post videos up to ${fmtDuration(creator.max_video_post_duration_sec)}`
          : !privacy
            ? 'Choose who can watch this video'
            : disclose && !brandOrganic && !brandedContent
              ? 'Choose Your brand or Branded content, or turn disclosure off'
              : null;
  const checks = {
    video: [
      !p ? { level: 'error' as const, field: 'file' as const, text: 'Could not read the video' } : null,
      p && (duration < 3 || duration > 600) ? { level: 'error' as const, field: 'format' as const, text: 'TikTok videos must be 3 seconds to 10 minutes long' } : null,
      p && p.width >= p.height ? { level: 'warn' as const, field: 'format' as const, text: 'Not vertical: TikTok shows videos at 9:16' } : null,
    ].filter((c) => c !== null),
    caption: chars(caption) > 2200 ? [{ level: 'error' as const, field: 'description' as const, text: `${chars(caption)} characters; TikTok allows 2,200` }] : [],
  };
  const errors = [...checks.video, ...checks.caption].filter((c) => c.level === 'error');
  const ready = !!account && account.status === 'ok' && errors.length === 0 && !directProblem;
  const alreadyUp = !!previous && ['queued', 'uploading', 'finishing', 'processing', 'done'].includes(previous.status) && previous.accountId === accountId;

  const seek = (s: number) => {
    setCoverSec(s);
    if (player.current) {
      player.current.pause();
      player.current.currentTime = s;
    }
  };

  const start = async () => {
    if (!account || !ready) return;
    if (alreadyUp && !confirm(`This video was already sent to ${account.title} on TikTok. Send a second copy?`)) return;
    if (direct && !privacy) return;
    if (direct && privacy !== 'SELF_ONLY' && !confirm(`Post this video on TikTok now, visible to ${PRIVACY.find((x) => x.v === privacy)?.label.toLowerCase()}?`)) return;
    setStarting(true);
    try {
      await api.startTikTok({
        platform: 'tiktok',
        accountId: account.id,
        videoId: video.id,
        storyId: story.id,
        mode,
        caption,
        privacy: privacy || 'SELF_ONLY',
        allowComments,
        allowDuet,
        allowStitch,
        coverMs: coverSec == null ? null : Math.round(coverSec * 1000),
        aiGenerated,
        brandOrganic: disclose && brandOrganic,
        brandedContent: disclose && brandedContent,
      });
      toast(mode === 'draft' ? 'Sending to the TikTok app. When it is ready, a notification appears in the app’s Inbox.' : 'Posted to TikTok. It can take a few minutes for TikTok to process it and show it on your profile.');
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
      <div className="animate-slide-in relative flex h-full overflow-hidden rounded-l-[32px] w-[min(1080px,100vw)] flex-col bg-canvas shadow-drawer">
        <div className={cn('flex items-center gap-4 px-7 py-4 text-white', TT_BG)}>
          <span className="grid size-10 place-items-center rounded-xl bg-white text-[#111827]">
            <TikTokIcon className="size-6" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="text-[17px] font-semibold tracking-tight">Post to TikTok</div>
            <div className="truncate text-[13px] text-white/75">{storyName(story.name)} · {video.title}</div>
          </div>
          <button onClick={onClose} className="grid size-9 place-items-center rounded-lg text-white/80 hover:bg-white/15 hover:text-white" aria-label="Close">
            <X className="size-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-[380px_1fr] gap-6 px-7 py-6">
            <div className="space-y-5">
              <Section>
                <video ref={player} src={fileUrl(video.id)} poster={posterUrl(video.id)} controls preload="metadata" className={cn('rounded-xl bg-black ring-1 ring-line', video.orientation === 'portrait' ? 'mx-auto aspect-[9/16] max-h-[440px] w-auto' : 'aspect-video w-full')} />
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
                <CheckList className="mt-2" checks={checks.video.length ? checks.video : [{ level: 'ok', field: 'format', text: 'Fits TikTok' }]} />
              </Section>

              {mode === 'direct' && (
                <Section title="Cover frame" icon={<ImageIcon className="size-4" />} aside={<Badge>{coverSec == null ? 'TikTok picks' : `${coverSec.toFixed(1)} s`}</Badge>}>
                  <p className="mb-3 text-[12.5px] leading-snug text-muted">Drag to choose the frame TikTok uses as the cover.</p>
                  <input type="range" min={0} max={Math.max(0, duration - 0.1)} step={0.1} value={coverSec ?? 0} onChange={(e) => seek(Number(e.target.value))} className="w-full accent-[#111827] dark:accent-white" />
                </Section>
              )}
            </div>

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
                      <div className="text-[14.5px] font-semibold">No TikTok account connected</div>
                      <div className="text-[13px] text-muted">Connect your TikTok account once on the Connections page.</div>
                    </div>
                    <Button onClick={() => (location.hash = '#/connections')} className={cn('border-0 text-white', TT_BTN)}>
                      <Link2 className="size-4" /> Connect TikTok
                    </Button>
                  </div>
                ) : (
                  <div className="grid gap-2">
                    {accounts.map((a) => (
                      <button key={a.id} onClick={() => setAccountId(a.id)} className={cn('flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all', accountId === a.id ? 'border-fg bg-sunken shadow-card' : 'border-line bg-surface hover:border-line-strong')}>
                        {a.avatar ? <img src={a.avatar} alt="" referrerPolicy="no-referrer" className="size-9 rounded-full" /> : <TikTokIcon className="size-9 rounded-full bg-sunken p-2" />}
                        <span className="min-w-0 flex-1">
                          <span className="block text-[14px] font-semibold">{a.title}</span>
                          <span className="block text-[12.5px] text-muted">TikTok{a.status === 'reconnect' && <span className="font-semibold text-bad"> · needs to sign in again</span>}</span>
                        </span>
                        <span className={cn('grid size-5 place-items-center rounded-full', accountId === a.id ? 'bg-fg text-canvas' : 'ring-1 ring-line-strong')}>{accountId === a.id && <Check className="size-3" strokeWidth={3} />}</span>
                      </button>
                    ))}
                  </div>
                )}
              </Section>

              <Section title="Caption" icon={<Type className="size-4" />}>
                <Field
                  label="Caption"
                  counter={{ value: chars(caption), max: 2200 }}
                  checks={checks.caption}
                  hint={mode === 'draft' ? 'TikTok fills this in when you open the video in the app; you can still edit it there.' : 'Hashtags and @mentions go in the caption.'}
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
                  <Textarea value={caption} onChange={(e) => setCaption(e.target.value)} rows={Math.min(12, Math.max(5, caption.split('\n').length + 2))} />
                </Field>
              </Section>

              <Section title="Posting" icon={<Globe className="size-4" />}>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { v: 'draft', icon: Inbox, label: 'Send to the TikTok app', text: 'Arrives as a notification in the TikTok phone app’s Inbox (not in TikTok Studio drafts). Tap it to edit, then post, schedule or save it.' },
                      { v: 'direct', icon: Send, label: 'Post directly', text: 'Posts right away. Until TikTok reviews the app, this only works if your TikTok account is set to Private.' },
                    ] as const
                  ).map((o) => (
                    <button key={o.v} onClick={() => setMode(o.v)} className={cn('rounded-xl border p-3 text-left transition-all', mode === o.v ? 'border-fg bg-sunken shadow-card' : 'border-line bg-surface hover:border-line-strong')}>
                      <o.icon className={cn('size-4', mode === o.v ? 'text-fg' : 'text-slate')} />
                      <div className="mt-2 text-[13.5px] font-semibold">{o.label}</div>
                      <div className="text-[12px] text-muted">{o.text}</div>
                    </button>
                  ))}
                </div>
                {direct && (
                  <div className="mt-4 space-y-4">
                    {creatorError ? (
                      <div className="rounded-xl bg-bad-soft px-4 py-3 text-[13px] font-medium text-bad ring-1 ring-bad/25">{creatorError}</div>
                    ) : !creator ? (
                      <div className="h-14 animate-pulse rounded-xl bg-sunken" />
                    ) : (
                      <div className="flex items-center gap-3 rounded-xl border border-line px-3.5 py-2.5">
                        {creator.creator_avatar_url ? <img src={creator.creator_avatar_url} alt="" referrerPolicy="no-referrer" className="size-9 rounded-full" /> : <TikTokIcon className="size-9 rounded-full bg-sunken p-2" />}
                        <span className="min-w-0 flex-1">
                          <span className="block text-[12px] text-muted">Posting to TikTok as</span>
                          <span className="block text-[14px] font-semibold">
                            {creator.creator_nickname} <span className="font-normal text-muted">@{creator.creator_username}</span>
                          </span>
                        </span>
                        <Badge>Up to {fmtDuration(creator.max_video_post_duration_sec)}</Badge>
                      </div>
                    )}
                    {creator && (
                      <>
                        <Field
                          label="Who can watch this video"
                          icon={<Lock className="size-3.5" />}
                          hint={creator.privacy_level_options.length === 1 && creator.privacy_level_options[0] === 'SELF_ONLY' ? 'TikTok only offers “Only me” for this account until the app is reviewed.' : 'The options TikTok allows for this account.'}
                        >
                          <div className="w-60">
                            <Select value={privacy} onChange={(e) => setPrivacy(e.target.value as TikTokUploadRequest['privacy'])}>
                              <option value="" disabled>
                                Choose…
                              </option>
                              {creator.privacy_level_options.map((v) => (
                                <option key={v} value={v} disabled={v === 'SELF_ONLY' && disclose && brandedContent}>
                                  {(PRIVACY.find((x) => x.v === v)?.label ?? v) + (v === 'SELF_ONLY' && disclose && brandedContent ? ' (not for branded content)' : '')}
                                </option>
                              ))}
                            </Select>
                          </div>
                        </Field>
                        <div>
                          <div className="mb-2 text-[13px] font-semibold">Allow viewers to</div>
                          <div className="grid grid-cols-3 gap-2">
                            <Toggle label="Comment" checked={allowComments} onChange={setAllowComments} disabled={creator.comment_disabled} />
                            <Toggle label="Duet" checked={allowDuet} onChange={setAllowDuet} disabled={creator.duet_disabled} />
                            <Toggle label="Stitch" checked={allowStitch} onChange={setAllowStitch} disabled={creator.stitch_disabled} />
                          </div>
                          {(creator.comment_disabled || creator.duet_disabled || creator.stitch_disabled) && <p className="mt-1.5 text-[12px] text-muted">Greyed-out options are turned off in this account’s TikTok privacy settings.</p>}
                        </div>
                        <Toggle label="Label as AI-generated content" checked={aiGenerated} onChange={setAiGenerated} />

                        <div className="rounded-xl border border-line p-3.5">
                          <div className="flex items-start justify-between gap-3">
                            <span>
                              <span className="flex items-center gap-1.5 text-[13.5px] font-semibold">
                                <BadgeDollarSign className="size-4" /> Disclose video content
                              </span>
                              <span className="block text-[12px] text-muted">Turn on if this video promotes yourself, a third party, or both.</span>
                            </span>
                            <Switch
                              checked={disclose}
                              onChange={(v) => {
                                setDisclose(v);
                                if (!v) {
                                  setBrandOrganic(false);
                                  setBrandedContent(false);
                                }
                              }}
                              label="Disclose video content"
                            />
                          </div>
                          {disclose && (
                            <div className="mt-3 space-y-1">
                              <Check2 checked={brandOrganic} onChange={setBrandOrganic} title="Your brand" text="You are promoting yourself or your own business. The video will be labeled “Promotional content”." />
                              <Check2
                                checked={brandedContent}
                                onChange={setBrandedContent}
                                disabled={privacy === 'SELF_ONLY'}
                                title="Branded content"
                                text={privacy === 'SELF_ONLY' ? 'Branded content can’t be private: choose another “Who can watch” option first.' : 'You are promoting another brand or a third party. The video will be labeled “Paid partnership”.'}
                              />
                              {(brandOrganic || brandedContent) && (
                                <p className="px-2.5 pt-1 text-[12px] font-medium text-muted">Your video will be labeled “{brandedContent ? 'Paid partnership' : 'Promotional content'}”. This cannot be changed once the video is posted.</p>
                              )}
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                )}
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
            ) : directProblem ? (
              <span className="font-semibold text-warn">{directProblem}</span>
            ) : alreadyUp ? (
              <span className="font-semibold text-warn">Already sent to {previous!.channelTitle}. You can send it again; that makes a second copy.</span>
            ) : (
              <span className="flex items-center gap-2 font-semibold text-ok">
                <Check className="size-4" strokeWidth={3} /> Everything checks out
              </span>
            )}
          </div>
          {direct && (
            <p className="max-w-[300px] text-right text-[12px] leading-snug text-muted">
              By posting, you agree to TikTok’s{' '}
              {disclose && brandedContent && (
                <>
                  <a className="font-semibold text-fg underline" href="https://www.tiktok.com/legal/page/global/bc-policy/en" target="_blank" rel="noreferrer">
                    Branded Content Policy
                  </a>{' '}
                  and{' '}
                </>
              )}
              <a className="font-semibold text-fg underline" href="https://www.tiktok.com/legal/page/global/music-usage-confirmation/en" target="_blank" rel="noreferrer">
                Music Usage Confirmation
              </a>
              .
            </p>
          )}
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Tooltip text={!account ? 'Connect a TikTok account first' : directProblem && !errors.length ? directProblem : !ready ? 'Fix the problems first' : mode === 'draft' ? 'Sends it to the TikTok phone app’s Inbox' : 'Posts it now'}>
            <span>
              <Button size="lg" disabled={!ready} loading={starting} onClick={start} className={cn('border-0 text-white', TT_BTN)}>
                <TikTokIcon className="size-4" /> {alreadyUp ? (mode === 'draft' ? 'Send again' : 'Post again') : mode === 'draft' ? 'Send to TikTok app' : 'Post to TikTok'}
              </Button>
            </span>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}

const Toggle = ({ label, checked, onChange, disabled }: { label: string; checked: boolean; onChange: (v: boolean) => void; disabled?: boolean }) => (
  <label className={cn('flex items-center justify-between gap-3 rounded-xl border border-line px-3.5 py-2.5 text-[13px] font-medium', disabled ? 'cursor-not-allowed bg-sunken text-faint' : 'cursor-pointer')}>
    {label}
    <Switch checked={checked} onChange={onChange} label={label} disabled={disabled} />
  </label>
);

const Section = ({ title, icon, aside, children }: { title?: string; icon?: ReactNode; aside?: ReactNode; children: ReactNode }) => (
  <section className="rounded-2xl border border-line bg-surface p-5 shadow-card">
    {title && (
      <div className="mb-4 flex items-center gap-2">
        {icon && <span className="text-fg">{icon}</span>}
        <h3 className="flex-1 text-[15px] font-semibold tracking-tight">{title}</h3>
        {aside}
      </div>
    )}
    {children}
  </section>
);

const Check2 = ({ checked, onChange, disabled, title, text }: { checked: boolean; onChange: (v: boolean) => void; disabled?: boolean; title: string; text: string }) => (
  <button type="button" disabled={disabled} onClick={() => onChange(!checked)} className={cn('flex w-full items-start gap-3 rounded-lg px-2.5 py-2 text-left transition-colors', disabled ? 'cursor-not-allowed opacity-50' : 'hover:bg-sunken')}>
    <span className={cn('mt-0.5 grid size-4 shrink-0 place-items-center rounded border', checked ? 'border-fg bg-fg text-canvas' : 'border-line-strong')}>{checked && <Check className="size-3" strokeWidth={3} />}</span>
    <span>
      <span className="block text-[13px] font-semibold">{title}</span>
      <span className="block text-[12px] text-muted">{text}</span>
    </span>
  </button>
);
