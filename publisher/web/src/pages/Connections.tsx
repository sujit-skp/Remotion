import type { ReactNode } from 'react';
import { Link2, Plug, ShieldCheck } from 'lucide-react';
import { Badge, Button, Card } from '../components/ui.tsx';
import { InstagramIcon, TikTokIcon, YouTubeIcon } from '../components/brand.tsx';

const PLATFORMS: { name: string; icon: ReactNode; tile: string; text: string; status: 'next' | 'soon' }[] = [
  { name: 'YouTube', icon: <YouTubeIcon className="size-6" />, tile: 'bg-youtube/10 text-youtube', text: 'Sign in with Google, choose a channel, and upload videos and Shorts with their package metadata.', status: 'next' },
  { name: 'Instagram', icon: <InstagramIcon className="size-6" />, tile: 'bg-coral-soft text-coral-ink', text: 'Publish Reels from 9:16 videos with their package captions.', status: 'soon' },
  { name: 'TikTok', icon: <TikTokIcon className="size-6" />, tile: 'bg-navy text-white dark:bg-navy-soft', text: 'Post vertical videos with their TikTok captions.', status: 'soon' },
];

export function ConnectionsPage() {
  return (
    <div className="mx-auto max-w-[920px] px-10 pb-24 pt-9">
      <div className="mb-1.5 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-coral-ink">
        <Plug className="size-3.5" /> Accounts
      </div>
      <h1 className="text-[28px] font-semibold tracking-tight">Connections</h1>
      <p className="mt-1 text-[14px] text-muted">The accounts Publisher posts to. Each channel is connected once and stays signed in on this computer.</p>
      <div className="mt-8 space-y-4">
        {PLATFORMS.map((p) => (
          <Card key={p.name} className="flex items-center gap-5 p-5">
            <div className={`grid size-14 shrink-0 place-items-center rounded-2xl ${p.tile}`}>{p.icon}</div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[16px] font-semibold">{p.name}</span>
                {p.status === 'next' ? <Badge tone="coral">Next build</Badge> : <Badge tone="slate">Coming soon</Badge>}
              </div>
              <p className="mt-0.5 text-[13.5px] text-muted">{p.text}</p>
            </div>
            <Button disabled>
              <Link2 className="size-4" /> Connect
            </Button>
          </Card>
        ))}
      </div>
      <div className="mt-6 flex items-start gap-3 rounded-2xl bg-navy-soft px-5 py-4 text-[13px] text-navy-ink">
        <ShieldCheck className="mt-0.5 size-4 shrink-0" />
        Sign-in tokens are stored encrypted on this computer only. Publisher never sees your password; you sign in on Google’s own page.
      </div>
    </div>
  );
}
