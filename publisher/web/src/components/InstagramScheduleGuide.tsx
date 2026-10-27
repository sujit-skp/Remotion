import { useEffect, useState } from 'react';
import { CalendarClock, Check, ClipboardCheck, Share2, Copy, ExternalLink, FolderOpen, Image as ImageIcon, MousePointerClick, SkipForward, Upload } from 'lucide-react';
import type { Account, Story, Video } from '../../../shared/types.ts';
import { Badge, Button, Dialog, cn } from './ui.tsx';
import { InstagramIcon } from './brand.tsx';
import { Poster } from './VideoRow.tsx';
import { api, previewUrl } from '../lib/api.ts';
import { copyText, toast } from '../lib/toast.tsx';

export interface GuideItem {
  video: Video;
  story: Story;
  caption: string;
  cover: string | null; // file token
  at: string; // datetime-local value
}

const IG_GRADIENT = 'bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af]';

/**
 * "Schedule on Instagram": Instagram's own Schedule switch isn't available to apps, so the person schedules each
 * Reel on instagram.com. For every Reel this copies the caption, opens a folder with the video and cover, opens
 * Instagram, shows the exact time to set, and records it when the person clicks Done.
 */
export function InstagramScheduleGuide({ items, account, onClose }: { items: GuideItem[]; account: Account; onClose: () => void }) {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));
  const [prepared, setPrepared] = useState<{ video: string; cover: string | null } | null>(null);
  const [saving, setSaving] = useState(false);
  // Instagram's own "Share to" switch can post the same Reel to the linked Facebook Page.
  const [fbPage, setFbPage] = useState<string | null>(null);
  const [shareFb, setShareFb] = useState(true);
  useEffect(() => {
    api.accounts().then((list) => setFbPage(list.find((a) => a.platform === 'facebook')?.title ?? null), () => {});
  }, []);
  const item = items[index];
  const when = new Date(item.at);
  const date = when.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const time = when.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

  // Each Reel: copy its caption and open its folder (video + cover) right away.
  useEffect(() => {
    setPrepared(null);
    void copyText(item.caption, 'Caption');
    api.prepareInstagram(item.story.id, item.video.id, item.cover).then(setPrepared, (e) => toast((e as Error).message, 'error'));
  }, [index]); // eslint-disable-line react-hooks/exhaustive-deps

  const next = () => (index < items.length - 1 ? setIndex(index + 1) : onClose());
  const markDone = async () => {
    setSaving(true);
    try {
      await api.recordInstagramScheduled({ storyId: item.story.id, videoId: item.video.id, accountId: account.id, caption: item.caption, publishAt: new Date(item.at).toISOString(), sharedToFacebook: !!fbPage && shareFb });
      setDone((d) => d.map((x, i) => (i === index ? true : x)));
      toast(`Recorded: scheduled on Instagram for ${date}, ${time}`);
      next();
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const steps = [
    {
      icon: ExternalLink,
      title: 'Open Instagram and start a new post',
      body: (
        <>
          Click <b>＋ Create</b> in Instagram’s left menu, then <b>Post</b>.{' '}
          <Button size="xs" onClick={() => window.open('https://www.instagram.com/', '_blank')} className={cn('ml-1 border-0 text-white', IG_GRADIENT)}>
            <InstagramIcon className="size-3.5" /> Open instagram.com
          </Button>
        </>
      ),
    },
    {
      icon: Upload,
      title: 'Drag in the video',
      body: (
        <>
          From the folder that just opened, drag <code className="rounded bg-sunken px-1 font-mono text-[12px]">{prepared?.video ?? item.video.file.name}</code> into Instagram, then click <b>Next</b> until you see the caption box.{' '}
          <Button size="xs" variant="ghost" onClick={() => api.prepareInstagram(item.story.id, item.video.id, item.cover).then(setPrepared)}>
            <FolderOpen className="size-3.5" /> Open the folder again
          </Button>
        </>
      ),
    },
    ...(item.cover
      ? [
          {
            icon: ImageIcon,
            title: 'Set the cover',
            body: (
              <>
                In the <b>Cover</b> step (or <b>Edit → Cover photo</b>), choose <b>Select from computer</b> and pick <code className="rounded bg-sunken px-1 font-mono text-[12px]">cover.jpg</code> from the same folder.
              </>
            ),
          },
        ]
      : []),
    {
      icon: ClipboardCheck,
      title: 'Paste the caption',
      body: (
        <>
          Click Instagram’s caption box and press <b>Ctrl + V</b>. It’s already copied.{' '}
          <Button size="xs" variant="ghost" onClick={() => copyText(item.caption, 'Caption')}>
            <Copy className="size-3.5" /> Copy again
          </Button>
        </>
      ),
    },
    ...(fbPage
      ? [
          {
            icon: Share2,
            title: `Share to Facebook: ${fbPage}`,
            body: (
              <>
                Under <b>Share to</b>, make sure <b>{fbPage}</b> (your Facebook Page) is switched on, so Instagram also posts it to the Page.{' '}
                <label className="ml-1 inline-flex cursor-pointer items-center gap-1.5 align-middle text-[12.5px] font-medium text-fg">
                  <input type="checkbox" checked={shareFb} onChange={(e) => setShareFb(e.target.checked)} className="size-3.5 accent-[#dd2a7b]" /> I’m sharing it to the Page
                </label>
              </>
            ),
          },
        ]
      : []),
    {
      icon: CalendarClock,
      title: 'Switch on “Schedule content” and set the time',
      body: (
        <>
          Set it to{' '}
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-coral-soft px-2 py-0.5 font-semibold text-coral-ink ring-1 ring-coral/25">
            {date} · {time}
          </span>
        </>
      ),
    },
    { icon: MousePointerClick, title: 'Click “Schedule” on Instagram', body: <>Then come back here and click <b>Done, it’s scheduled</b>.</> },
  ];

  return (
    <Dialog
      title="Schedule on Instagram"
      subtitle={items.length > 1 ? `Reel ${index + 1} of ${items.length} · Instagram posts it at the time you set, even with Publisher and your PC off.` : 'Instagram posts it at the time you set, even with Publisher and your PC off.'}
      icon={
        <span className={cn('grid size-9 place-items-center rounded-xl text-white', IG_GRADIENT)}>
          <InstagramIcon className="size-[18px]" />
        </span>
      }
      width="max-w-[980px]"
      onClose={onClose}
      footer={
        <>
          {items.length > 1 && (
            <div className="flex flex-1 items-center gap-1.5">
              {items.map((_, i) => (
                <button key={i} onClick={() => setIndex(i)} className={cn('h-2 rounded-full transition-all', i === index ? 'w-8 bg-[#dd2a7b]' : done[i] ? 'w-2 bg-ok' : 'w-2 bg-line-strong')} aria-label={`Reel ${i + 1}`} />
              ))}
              <span className="ml-2 text-[12.5px] text-muted">{done.filter(Boolean).length} of {items.length} scheduled</span>
            </div>
          )}
          {items.length === 1 && <span className="flex-1" />}
          <Button variant="ghost" onClick={next}>
            <SkipForward className="size-4" /> {index < items.length - 1 ? 'Skip this one' : 'Close'}
          </Button>
          <Button size="lg" loading={saving} onClick={markDone} className={cn('border-0 text-white hover:brightness-110', IG_GRADIENT)}>
            <Check className="size-4" strokeWidth={3} /> Done, it’s scheduled
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-[230px_1fr] gap-6">
        <div className="space-y-3">
          <Poster video={item.video} className="w-full" />
          {item.cover ? (
            <div className="flex items-center gap-2.5 rounded-xl border border-line bg-surface p-2">
              <img src={previewUrl(item.cover)} alt="" className="aspect-[9/16] w-12 rounded-md object-cover ring-1 ring-line" />
              <span className="text-[12.5px] leading-snug text-muted">
                <span className="font-semibold text-fg">cover.jpg</span>
                <br />
                ready in the folder
              </span>
            </div>
          ) : (
            <Badge>No cover chosen</Badge>
          )}
          <div className="rounded-xl bg-coral-soft p-3 text-center ring-1 ring-coral/25">
            <div className="text-[11.5px] font-semibold uppercase tracking-wide text-coral-ink">Schedule for</div>
            <div className="mt-0.5 text-[15px] font-semibold">{time}</div>
            <div className="text-[12.5px] text-muted">{date}</div>
          </div>
          <div className="text-[12px] text-muted">
            on <b className="text-fg">{account.handle}</b>
          </div>
        </div>
        <div>
          <h3 className="mb-1 text-[16px] font-semibold tracking-tight">{item.video.title}</h3>
          <p className="mb-4 line-clamp-2 text-[12.5px] text-muted">{item.caption}</p>
          <ol className="space-y-3">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-3 rounded-xl border border-line bg-surface p-3.5 shadow-card">
                <span className={cn('grid size-7 shrink-0 place-items-center rounded-full text-[12px] font-bold text-white', IG_GRADIENT)}>{i + 1}</span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[13.5px] font-semibold">
                    <s.icon className="size-4 text-[#dd2a7b]" /> {s.title}
                  </div>
                  <div className="mt-1 text-[13px] leading-relaxed text-muted">{s.body}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Dialog>
  );
}
