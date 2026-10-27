import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { AlertTriangle, BadgeCheck, CheckCircle2, ExternalLink, Film, KeyRound, Link2, Plug, Plus, RefreshCw, ShieldCheck, Unplug, Users } from 'lucide-react';
import type { Account, AuthStatus } from '../../../shared/types.ts';
import { Badge, Button, Card, Spinner, Tooltip } from '../components/ui.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { FacebookIcon, InstagramIcon, PinterestIcon, RedditIcon, TikTokIcon, YouTubeIcon } from '../components/brand.tsx';
import { api, connectFacebook, connectInstagram, connectTikTok, connectYouTube } from '../lib/api.ts';
import { toast } from '../lib/toast.tsx';
import { fmtAgo } from '../lib/format.ts';

interface Platform {
  name: string;
  icon: ReactNode;
  color: string;
  text: string;
  formats: string[];
}

const SOON: Platform[] = [
  { name: 'Pinterest', icon: <PinterestIcon className="size-7" />, color: '#E60023', text: 'Create video and image Pins on your boards, linked to the YouTube video.', formats: ['Video Pins', 'Image Pins'] },
  { name: 'Reddit', icon: <RedditIcon className="size-7" />, color: '#FF4500', text: 'Share videos to your profile or subreddits with a title and flair.', formats: ['Video posts'] },
];

const compact = (n: number) => Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(n);

export function ConnectionsPage() {
  const [accounts, setAccounts] = useState<Account[] | null>(null);
  const [auth, setAuth] = useState<AuthStatus | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const [a, s] = await Promise.all([api.accounts(), api.authStatus()]);
      setAccounts(a);
      setAuth(s);
    } catch (e) {
      toast((e as Error).message, 'error');
    }
  }, []);

  // Result of the Google sign-in comes back as #/connections?connected=… or ?error=…
  useEffect(() => {
    const q = new URLSearchParams(location.hash.split('?')[1] || '');
    if (q.get('connected')) toast(q.get('connected')!.startsWith('instagram:') ? 'Instagram account connected' : q.get('connected')!.startsWith('facebook:') ? 'Facebook Page connected' : q.get('connected')!.startsWith('tiktok:') ? 'TikTok account connected' : 'YouTube channel connected');
    if (q.get('error')) toast(q.get('error')!, 'error');
    if (q.size) history.replaceState(null, '', '#/connections');
    void load();
  }, [load]);

  const test = async (a: Account) => {
    setBusy(a.id);
    try {
      await api.refreshAccount(a.id);
      toast(`${a.title}: connection works`);
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setBusy(null);
      void load();
    }
  };

  const remove = async (a: Account) => {
    if (!confirm(a.platform === 'facebook' ? `Disconnect ${a.title}? Publisher forgets the Page. To revoke it fully, remove the app in Facebook: Settings → Business integrations.` : a.platform === 'instagram' ? `Disconnect ${a.handle}? Publisher forgets the sign-in. To revoke it fully, remove the app in Instagram: Settings → Website permissions → Apps and websites.` : `Disconnect ${a.title}? Publisher's access is revoked at Google. You can connect it again any time.`)) return;
    setBusy(a.id);
    try {
      await api.disconnect(a.id);
      toast(`${a.title} disconnected`);
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setBusy(null);
      void load();
    }
  };

  const yt = accounts?.filter((a) => a.platform === 'youtube') ?? [];
  const ig = accounts?.filter((a) => a.platform === 'instagram') ?? [];
  const fb = accounts?.filter((a) => a.platform === 'facebook') ?? [];
  const tt = accounts?.filter((a) => a.platform === 'tiktok') ?? [];
  const connectedPlatforms = (yt.length ? 1 : 0) + (ig.length ? 1 : 0) + (fb.length ? 1 : 0) + (tt.length ? 1 : 0);

  return (
    <div className="mx-auto max-w-[1100px] px-10 pb-24 pt-9">
      <PageHeader eyebrow="Accounts" icon={<Plug className="size-3.5" />} title="Connections" subtitle="The accounts Publisher posts to. Each channel is connected once and stays signed in on this computer.">
        <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
          <span className="rounded-full bg-white/10 px-3 py-1 font-medium ring-1 ring-white/10">
            {connectedPlatforms} of {SOON.length + 4} platforms connected
          </span>
          {accounts && accounts.length > 0 && (
            <span className="rounded-full bg-[#4cc795]/20 px-3 py-1 font-medium text-[#7ee0b5] ring-1 ring-[#4cc795]/30">
              {accounts.length} {accounts.length === 1 ? 'account' : 'accounts'} connected
            </span>
          )}
          <span className="rounded-full bg-white/10 px-3 py-1 font-medium text-[#c4cfdb] ring-1 ring-white/10">{SOON.length} more coming</span>
        </div>
      </PageHeader>

      {/* YouTube: the live one */}
      <Card className="relative mb-4 overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 opacity-[0.14] [mask-image:linear-gradient(to_bottom,black,transparent)] bg-youtube" />
        <div className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-youtube opacity-[0.07] blur-3xl" />
        <div className="relative flex items-start gap-4 p-6">
          <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white text-youtube shadow-sm ring-1 ring-line">
            <YouTubeIcon className="size-8" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[17px] font-semibold">YouTube</span>
              {yt.length ? <Badge tone="ok">Connected</Badge> : <Badge tone="coral">Ready to connect</Badge>}
            </div>
            <p className="mt-1 text-[13.5px] text-muted">Sign in with Google, choose a channel, and upload videos and Shorts with their package metadata. Connect each channel once; brand-account channels are picked on Google’s screen.</p>
          </div>
          {auth?.youtube.configured && (
            <Button variant="youtube" size="lg" onClick={connectYouTube}>
              <Plus className="size-4" strokeWidth={2.5} /> {yt.length ? 'Connect another channel' : 'Connect a channel'}
            </Button>
          )}
        </div>

        {auth && !auth.youtube.configured && (
          <div className="relative mx-6 mb-6 flex items-start gap-3 rounded-xl bg-warn-soft px-4 py-3 text-[13px] text-warn ring-1 ring-warn/25">
            <KeyRound className="mt-0.5 size-4 shrink-0" />
            <div>
              <div className="font-semibold">Google keys are missing</div>
              Add <code className="font-mono">PUBLISHER_GOOGLE_CLIENT_ID</code> and <code className="font-mono">PUBLISHER_GOOGLE_CLIENT_SECRET</code> to the <code className="font-mono">.env</code> file and restart Publisher. The redirect address
              registered in Google Cloud must be <code className="font-mono">{auth.youtube.redirectUri}</code>.
            </div>
          </div>
        )}

        {accounts === null ? (
          <div className="grid place-items-center pb-8">
            <Spinner className="text-coral" />
          </div>
        ) : yt.length > 0 ? (
          <div className="relative divide-y divide-line border-t border-line">
            {yt.map((a) => (
              <ChannelRow key={a.id} account={a} busy={busy === a.id} onTest={() => test(a)} onRemove={() => remove(a)} />
            ))}
          </div>
        ) : (
          auth?.youtube.configured && (
            <div className="relative mx-6 mb-6 flex items-center gap-3 rounded-xl border border-dashed border-line-strong px-4 py-4 text-[13px] text-muted">
              <Users className="size-4 shrink-0 text-slate" />
              <span>
                No channels yet. Click <span className="font-semibold text-fg">Connect a channel</span>, sign in with the Google account that owns the channel, and allow access.
              </span>
            </div>
          )
        )}
      </Card>

      {/* Instagram */}
      <Card className="relative mb-4 overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 opacity-[0.14] [mask-image:linear-gradient(to_bottom,black,transparent)] bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af]" />
        <div className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-[#dd2a7b] opacity-[0.08] blur-3xl" />
        <div className="relative flex items-start gap-4 p-6">
          <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white shadow-sm">
            <InstagramIcon className="size-7" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[17px] font-semibold">Instagram</span>
              {ig.length ? <Badge tone="ok">Connected</Badge> : <Badge tone="coral">Ready to connect</Badge>}
            </div>
            <p className="mt-1 text-[13.5px] text-muted">Post Reels with their package captions and a cover frame, now or on a schedule. Needs a professional (Creator or Business) account. Instagram has no private posts, so Publisher always asks before posting.</p>
          </div>
          {auth?.instagram.configured && (
            <Button size="lg" onClick={connectInstagram} className="border-0 bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white hover:brightness-110">
              <Plus className="size-4" strokeWidth={2.5} /> {ig.length ? 'Connect another account' : 'Connect Instagram'}
            </Button>
          )}
        </div>
        {auth && !auth.instagram.configured && (
          <div className="relative mx-6 mb-6 flex items-start gap-3 rounded-xl bg-warn-soft px-4 py-3 text-[13px] text-warn ring-1 ring-warn/25">
            <KeyRound className="mt-0.5 size-4 shrink-0" />
            <div>
              <div className="font-semibold">Instagram app keys are missing</div>
              Add <code className="font-mono">PUBLISHER_INSTAGRAM_APP_ID</code> and <code className="font-mono">PUBLISHER_INSTAGRAM_APP_SECRET</code> to the <code className="font-mono">.env</code> file and restart Publisher. The redirect address registered in the Meta app must be{' '}
              <code className="font-mono">{auth.instagram.redirectUri}</code>.
            </div>
          </div>
        )}
        {accounts && ig.length > 0 && (
          <div className="relative divide-y divide-line border-t border-line">
            {ig.map((a) => (
              <ChannelRow key={a.id} account={a} busy={busy === a.id} onTest={() => test(a)} onRemove={() => remove(a)} />
            ))}
          </div>
        )}
      </Card>

      {/* Facebook */}
      <Card className="relative mb-4 overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 opacity-[0.14] [mask-image:linear-gradient(to_bottom,black,transparent)] bg-[#1877F2]" />
        <div className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-[#1877F2] opacity-[0.08] blur-3xl" />
        <div className="relative flex items-start gap-4 p-6">
          <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#1877F2] text-white shadow-sm">
            <FacebookIcon className="size-7" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[17px] font-semibold">Facebook</span>
              {fb.length ? <Badge tone="ok">Connected</Badge> : <Badge tone="coral">Ready to connect</Badge>}
            </div>
            <p className="mt-1 text-[13.5px] text-muted">Post Reels and videos to your Facebook Pages: as a draft, now, or scheduled by Facebook itself (Publisher doesn’t need to be running). Facebook only allows posting to Pages, not personal profiles.</p>
          </div>
          {auth?.facebook.configured && (
            <Button size="lg" onClick={connectFacebook} className="border-0 bg-[#1877F2] text-white hover:bg-[#1877F2] hover:brightness-110">
              <Plus className="size-4" strokeWidth={2.5} /> {fb.length ? 'Add more Pages' : 'Connect Facebook'}
            </Button>
          )}
        </div>
        {auth && !auth.facebook.configured && (
          <div className="relative mx-6 mb-6 flex items-start gap-3 rounded-xl bg-warn-soft px-4 py-3 text-[13px] text-warn ring-1 ring-warn/25">
            <KeyRound className="mt-0.5 size-4 shrink-0" />
            <div>
              <div className="font-semibold">Facebook app keys are missing</div>
              Add <code className="font-mono">PUBLISHER_FACEBOOK_APP_ID</code> and <code className="font-mono">PUBLISHER_FACEBOOK_APP_SECRET</code> (and <code className="font-mono">PUBLISHER_FACEBOOK_CONFIG_ID</code> if your app uses Facebook Login for Business) to the <code className="font-mono">.env</code> file and restart Publisher. The redirect address registered in the Meta app must be{' '}
              <code className="font-mono">{auth.facebook.redirectUri}</code>.
            </div>
          </div>
        )}
        {accounts && fb.length > 0 && (
          <div className="relative divide-y divide-line border-t border-line">
            {fb.map((a) => (
              <ChannelRow key={a.id} account={a} busy={busy === a.id} onTest={() => test(a)} onRemove={() => remove(a)} />
            ))}
          </div>
        )}
      </Card>

      {/* TikTok */}
      <Card className="relative mb-4 overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 opacity-[0.14] [mask-image:linear-gradient(to_bottom,black,transparent)] bg-gradient-to-r from-[#25F4EE] via-[#111827] to-[#FE2C55]" />
        <div className="relative flex items-start gap-4 p-6">
          <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#111827] text-white shadow-sm">
            <TikTokIcon className="size-7" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[17px] font-semibold">TikTok</span>
              {tt.length ? <Badge tone="ok">Connected</Badge> : <Badge tone="coral">Ready to connect</Badge>}
            </div>
            <p className="mt-1 text-[13.5px] text-muted">Send videos to the TikTok phone app (they arrive in its Inbox, ready to edit and post), or post directly. Direct posts stay private until TikTok audits the app.</p>
          </div>
          {auth?.tiktok.configured && (
            <Button size="lg" onClick={connectTikTok} className="border-0 bg-[#111827] text-white hover:bg-[#111827] hover:brightness-150">
              <Plus className="size-4" strokeWidth={2.5} /> {tt.length ? 'Connect another account' : 'Connect TikTok'}
            </Button>
          )}
        </div>
        {auth && !auth.tiktok.configured && (
          <div className="relative mx-6 mb-6 flex items-start gap-3 rounded-xl bg-warn-soft px-4 py-3 text-[13px] text-warn ring-1 ring-warn/25">
            <KeyRound className="mt-0.5 size-4 shrink-0" />
            <div>
              <div className="font-semibold">TikTok app keys are missing</div>
              Add <code className="font-mono">PUBLISHER_TIKTOK_CLIENT_KEY</code> and <code className="font-mono">PUBLISHER_TIKTOK_CLIENT_SECRET</code> to the <code className="font-mono">.env</code> file and restart Publisher. The redirect address registered in the TikTok app must be{' '}
              <code className="font-mono">{auth.tiktok.redirectUri}</code>.
            </div>
          </div>
        )}
        {accounts && tt.length > 0 && (
          <div className="relative divide-y divide-line border-t border-line">
            {tt.map((a) => (
              <ChannelRow key={a.id} account={a} busy={busy === a.id} onTest={() => test(a)} onRemove={() => remove(a)} />
            ))}
          </div>
        )}
      </Card>

      <h2 className="mb-3 mt-8 text-[13px] font-semibold uppercase tracking-[0.08em] text-faint">Coming soon</h2>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {SOON.map((p) => (
          <Card key={p.name} className="relative overflow-hidden p-5">
            <div className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full opacity-[0.09] blur-2xl" style={{ background: p.color }} />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-28 opacity-[0.14] [mask-image:linear-gradient(to_bottom,black,transparent)]" style={{ background: p.color }} />
            <div className="relative flex items-start gap-4">
              <div className="grid size-14 shrink-0 place-items-center rounded-2xl text-white shadow-sm" style={{ background: p.color }}>
                {p.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[16.5px] font-semibold">{p.name}</span>
                  <Badge tone="slate">Coming soon</Badge>
                </div>
                <p className="mt-1 text-[13.5px] leading-snug text-muted">{p.text}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.formats.map((f) => (
                    <span key={f} className="rounded-md px-2 py-0.5 text-[12px] font-medium" style={{ background: `${p.color}14`, color: p.name === 'TikTok' ? undefined : p.color }}>
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="relative mt-4 flex items-center justify-between border-t border-line pt-4">
              <span className="flex items-center gap-1.5 text-[12.5px] text-faint">
                <span className="size-2 rounded-full bg-line-strong" /> Not connected
              </span>
              <Button size="sm" disabled>
                <Link2 className="size-4" /> Connect
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 flex items-start gap-3 rounded-2xl bg-navy-soft px-5 py-4 text-[13px] text-navy-ink ring-1 ring-navy/10">
        <ShieldCheck className="mt-0.5 size-4 shrink-0" />
        Sign-in keys are encrypted and locked to your Windows user on this computer. Publisher never sees your passwords; you sign in on each platform’s own page, and Disconnect revokes access at the platform.
      </div>
    </div>
  );
}

function ChannelRow({ account: a, busy, onTest, onRemove }: { account: Account; busy: boolean; onTest: () => void; onRemove: () => void }) {
  const isIg = a.platform === 'instagram';
  const isFb = a.platform === 'facebook';
  const isTt = a.platform === 'tiktok';
  const long = {
    allowed: { tone: 'ok' as const, icon: BadgeCheck, label: 'Long videos allowed', tip: 'This channel can upload videos longer than 15 minutes.' },
    eligible: { tone: 'warn' as const, icon: AlertTriangle, label: 'Long videos: verify', tip: 'Videos over 15 minutes need phone verification: youtube.com/verify' },
    disallowed: { tone: 'bad' as const, icon: AlertTriangle, label: 'Long videos blocked', tip: 'This channel cannot upload videos over 15 minutes right now.' },
    unknown: { tone: 'neutral' as const, icon: Film, label: 'Long videos: unknown', tip: 'YouTube did not report whether long uploads are allowed.' },
  }[a.longUploads];
  return (
    <div className="flex items-center gap-4 px-6 py-4">
      {a.avatar ? <img src={a.avatar} alt="" referrerPolicy="no-referrer" className="size-12 rounded-full ring-2 ring-white shadow-sm dark:ring-line" /> : <div className="grid size-12 place-items-center rounded-full bg-sunken"><Users className="size-5 text-slate" /></div>}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[15px] font-semibold">{a.title}</span>
          {a.handle && <span className="text-[13px] text-muted">{a.handle}</span>}
          {a.status === 'ok' ? (
            <Badge tone="ok">
              <CheckCircle2 className="size-3" /> Connected
            </Badge>
          ) : (
            <Badge tone="bad">
              <AlertTriangle className="size-3" /> Sign in again
            </Badge>
          )}
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-muted">
          {/* Brand-account channels report an internal …@pages.plusgoogle.com address; show a tag instead. */}
          {a.email && (/@pages\.plusgoogle\.com$/i.test(a.email) ? <Badge tone="navy">Brand account</Badge> : <span>{a.email}</span>)}
          <span>
            <span className="font-semibold text-fg">{a.subscribers == null ? 'Hidden' : compact(a.subscribers)}</span> {isIg || isFb ? 'followers' : 'subscribers'}
          </span>
          {!isFb && !isTt && (
            <span>
              <span className="font-semibold text-fg">{compact(a.videos)}</span> {isIg ? 'posts' : 'videos'}
            </span>
          )}
          <span className="text-faint">Checked {fmtAgo(a.checkedAt)}</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {isIg && a.accountType && <Badge tone="coral">{/creator/i.test(a.accountType) ? 'Creator account' : 'Business account'}</Badge>}
          {isFb && <Badge tone="navy">Facebook Page</Badge>}
          {isTt && <Badge tone="navy">TikTok account</Badge>}
          {!isIg && !isFb && !isTt && (
          <Tooltip text={long.tip}>
            <Badge tone={long.tone}>
              <long.icon className="size-3" /> {long.label}
            </Badge>
          </Tooltip>
          )}
          {a.madeForKids && <Badge tone="coral">Channel set as made for kids</Badge>}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Tooltip text={isIg ? 'Open the profile on Instagram' : isFb ? 'Open the Page on Facebook' : 'Open the channel in YouTube Studio'}>
          <a href={isIg ? `https://www.instagram.com/${a.handle.replace(/^@/, '')}/` : isFb ? `https://www.facebook.com/${a.channelId}` : `https://studio.youtube.com/channel/${a.channelId}`} target="_blank" rel="noreferrer" className="grid size-8 place-items-center rounded-lg text-faint hover:bg-sunken hover:text-fg">
            <ExternalLink className="size-4" />
          </a>
        </Tooltip>
        {a.status === 'reconnect' ? (
          <Button size="sm" variant="youtube" onClick={isIg ? connectInstagram : isFb ? connectFacebook : isTt ? connectTikTok : connectYouTube}>
            <RefreshCw className="size-3.5" /> Reconnect
          </Button>
        ) : (
          <Button size="sm" onClick={onTest} loading={busy}>
            {!busy && <RefreshCw className="size-3.5" />} Test
          </Button>
        )}
        <Button size="sm" variant="danger" onClick={onRemove} disabled={busy}>
          <Unplug className="size-3.5" /> Disconnect
        </Button>
      </div>
    </div>
  );
}
