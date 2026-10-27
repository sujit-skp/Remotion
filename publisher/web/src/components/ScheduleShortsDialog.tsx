import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, CalendarClock, CalendarRange, Check, ChevronDown, ChevronUp, Image as ImageIcon, Wand2 } from 'lucide-react';
import type { Account, Story, UploadJob, Video } from '../../../shared/types.ts';
import { instagramCaptionChecks, reelChecks } from '../../../shared/instagram.ts';
import { Badge, Button, CheckList, Dialog, Field, Input, Select, Textarea, cn } from './ui.tsx';
import { InstagramIcon } from './brand.tsx';
import { Poster } from './VideoRow.tsx';
import { InstagramScheduleGuide } from './InstagramScheduleGuide.tsx';
import { api, previewUrl } from '../lib/api.ts';
import { storyName } from '../lib/format.ts';

const IG_GRADIENT = 'bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af]';

/** datetime-local value for a time (local, minutes). */
const localInput = (ms: number) => {
  const d = new Date(ms);
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
};

/** Tomorrow at 18:00 local time. */
const defaultStart = () => {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  d.setHours(18, 0, 0, 0);
  return localInput(d.getTime());
};

interface Row {
  video: Video;
  include: boolean;
  caption: string;
  cover: string | null;
  at: string;
  open: boolean;
}

/** Schedules every Short of a story as Instagram Reels, one per slot. Publisher posts each at its time. */
export function ScheduleShortsDialog({ story, previous, onClose }: { story: Story; previous: (v: Video) => UploadJob | undefined; onClose: () => void }) {
  const shorts = story.videos.filter((v) => v.kind === 'short');
  const [accounts, setAccounts] = useState<Account[] | null>(null);
  const [accountId, setAccountId] = useState('');
  const [start, setStart] = useState(defaultStart);
  const [every, setEvery] = useState(1);
  const [unit, setUnit] = useState<'days' | 'hours'>('days');
  const [rows, setRows] = useState<Row[]>(() =>
    shorts.map((v) => {
      const prev = previous(v);
      const already = !!prev && ['scheduled', 'queued', 'uploading', 'finishing', 'processing', 'done'].includes(prev.status);
      return { video: v, include: !already, caption: v.instagram?.caption ?? v.youtube?.description ?? '', cover: v.youtube?.thumbnail?.token ?? null, at: '', open: false };
    }),
  );

  useEffect(() => {
    api.accounts().then(
      (list) => {
        const ig = list.filter((a) => a.platform === 'instagram');
        setAccounts(ig);
        if (ig[0]) setAccountId(ig[0].id);
      },
      () => setAccounts([]),
    );
  }, []);

  // Fill the times: first included Short at the start time, then one every N days/hours.
  const fill = () => {
    const step = every * (unit === 'days' ? 86400_000 : 3600_000);
    let i = 0;
    setRows((rs) => rs.map((r) => (r.include ? { ...r, at: localInput(new Date(start).getTime() + step * i++) } : r)));
  };
  useEffect(fill, [start, every, unit]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = (i: number, patch: Partial<Row>) => setRows((rs) => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const chosen = rows.filter((r) => r.include);
  const rowProblems = (r: Row) => [
    ...reelChecks(r.video.probe).filter((c) => c.level === 'error'),
    ...instagramCaptionChecks(r.caption).filter((c) => c.level === 'error'),
    ...(!r.at ? [{ level: 'error' as const, field: 'channel' as const, text: 'Choose a time' }] : new Date(r.at).getTime() < Date.now() + 15 * 60_000 ? [{ level: 'error' as const, field: 'channel' as const, text: 'At least 15 minutes from now' }] : new Date(r.at).getTime() > Date.now() + 75 * 86400_000 ? [{ level: 'error' as const, field: 'channel' as const, text: 'Instagram schedules up to 75 days ahead' }] : []),
  ];
  const problems = chosen.flatMap(rowProblems);
  const account = accounts?.find((a) => a.id === accountId) ?? null;
  const span = useMemo(() => {
    const times = chosen.map((r) => new Date(r.at).getTime()).filter((n) => !Number.isNaN(n)).sort((a, b) => a - b);
    if (!times.length) return '';
    const f = (n: number) => new Date(n).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
    return times.length === 1 ? f(times[0]) : `${f(times[0])} → ${f(times[times.length - 1])}`;
  }, [chosen]);

  const [guide, setGuide] = useState(false);
  // Each Reel is scheduled on instagram.com, guided one by one (Instagram doesn't let apps schedule).
  const schedule = () => {
    if (account && !problems.length && chosen.length) setGuide(true);
  };

  return (
    <Dialog
      title={`Schedule Shorts as Reels · ${storyName(story.name)}`}
      subtitle="Each Short gets its own slot. Captions and covers come from the package; change any row before scheduling."
      icon={
        <span className={cn('grid size-9 place-items-center rounded-xl text-white', IG_GRADIENT)}>
          <CalendarRange className="size-[18px]" />
        </span>
      }
      width="max-w-[1100px]"
      onClose={onClose}
      footer={
        <>
          <div className="min-w-0 flex-1 text-[13px]">
            {problems.length ? (
              <span className="font-semibold text-bad">{problems[0].text}</span>
            ) : chosen.length ? (
              <span className="text-muted">
                <span className="font-semibold text-fg">{chosen.length} Reels</span> · {span} · Instagram posts them
              </span>
            ) : (
              <span className="text-muted">Tick the Shorts to schedule</span>
            )}
          </div>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button size="lg" disabled={!account || !chosen.length || problems.length > 0} onClick={schedule} className={cn('border-0 text-white hover:brightness-110', IG_GRADIENT)}>
            <CalendarClock className="size-4" /> Schedule {chosen.length || ''} on Instagram…
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {/* Plan */}
        <section className="grid grid-cols-[1.2fr_1.3fr_1fr] gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
          <Field label="Instagram account">
            {accounts && accounts.length === 0 ? (
              <Button onClick={() => (location.hash = '#/connections')} className={cn('w-full border-0 text-white', IG_GRADIENT)}>
                Connect Instagram first
              </Button>
            ) : (
              <Select value={accountId} onChange={(e) => setAccountId(e.target.value)}>
                {(accounts ?? []).map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.handle}
                  </option>
                ))}
              </Select>
            )}
          </Field>
          <Field label="First post" icon={<CalendarClock className="size-3.5" />}>
            <Input type="datetime-local" value={start} min={localInput(Date.now() + 6 * 60_000)} onChange={(e) => setStart(e.target.value)} />
          </Field>
          <Field label="Then one every">
            <div className="flex gap-2">
              <Input type="number" min={1} max={30} value={every} onChange={(e) => setEvery(Math.max(1, Number(e.target.value) || 1))} className="w-20" />
              <Select value={unit} onChange={(e) => setUnit(e.target.value as 'days' | 'hours')}>
                <option value="days">days</option>
                <option value="hours">hours</option>
              </Select>
            </div>
          </Field>
          <Button variant="ghost" onClick={fill} className="col-span-3 justify-self-end">
            <Wand2 className="size-4" /> Fill the times again
          </Button>
        </section>

        <div className="flex gap-2 rounded-xl bg-warn-soft px-4 py-3 text-[12.5px] leading-snug text-warn ring-1 ring-warn/25">
          <AlertTriangle className="mt-px size-3.5 shrink-0" />
          <span>
            <span className="font-semibold">You’ll schedule each Reel on instagram.com, guided.</span> Instagram doesn’t let apps use its Schedule switch, so Publisher copies the caption, opens the video and cover, and shows the time for each one; it takes about a minute per Reel. Afterwards Instagram posts them, even with Publisher and your PC off.
          </span>
        </div>

        {/* One row per Short */}
        <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
          {rows.map((r, i) => {
            const prev = previous(r.video);
            const errs = r.include ? rowProblems(r) : [];
            const covers = r.video.youtube?.thumbnails ?? [];
            return (
              <div key={r.video.id} className={cn('px-5 py-4 transition-colors', !r.include && 'bg-sunken/40')}>
                <div className="flex items-center gap-4">
                  <input type="checkbox" checked={r.include} onChange={(e) => set(i, { include: e.target.checked })} className="size-4 accent-[#dd2a7b]" aria-label="Include" />
                  <Poster video={r.video} className="w-24" />
                  <div className="aspect-[9/16] w-11 shrink-0 overflow-hidden rounded-md bg-navy-soft ring-1 ring-line" title="Cover">
                    {r.cover ? <img src={previewUrl(r.cover)} alt="" className="size-full object-cover" /> : <ImageIcon className="m-auto mt-4 size-4 text-slate" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-[14px] font-semibold">{r.video.title}</span>
                      {prev && prev.status !== 'cancelled' && prev.status !== 'failed' && <Badge tone="coral">{prev.status === 'done' ? 'Already on Instagram' : prev.status === 'scheduled' ? 'Already scheduled' : 'In progress'}</Badge>}
                    </div>
                    <div className="mt-0.5 line-clamp-1 text-[12.5px] text-muted">{r.caption || <span className="text-warn">No caption</span>}</div>
                  </div>
                  <Input type="datetime-local" value={r.at} disabled={!r.include} onChange={(e) => set(i, { at: e.target.value })} className="w-56" />
                  <button onClick={() => set(i, { open: !r.open })} className="grid size-8 place-items-center rounded-lg text-faint hover:bg-sunken hover:text-fg" aria-label="Edit caption and cover">
                    {r.open ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                  </button>
                </div>
                {r.include && errs.length > 0 && <CheckList className="ml-8 mt-2" checks={errs} />}
                {r.open && (
                  <div className="ml-8 mt-3 grid grid-cols-[1fr_260px] gap-4">
                    <Field label="Caption" counter={{ value: [...r.caption].length, max: 2200 }}>
                      <Textarea value={r.caption} onChange={(e) => set(i, { caption: e.target.value })} rows={4} />
                    </Field>
                    <Field label="Cover">
                      <div className="grid grid-cols-6 gap-1">
                        {covers.map((c) => (
                          <button key={c.token} title={c.name} onClick={() => set(i, { cover: c.token })} className={cn('relative overflow-hidden rounded ring-2', r.cover === c.token ? 'ring-[#dd2a7b]' : 'ring-transparent opacity-70 hover:opacity-100')}>
                            <img src={previewUrl(c.token)} alt="" loading="lazy" className="aspect-[9/16] w-full object-cover" />
                            {r.cover === c.token && <Check className="absolute right-0.5 top-0.5 size-3 rounded-full bg-[#dd2a7b] text-white" strokeWidth={3} />}
                          </button>
                        ))}
                      </div>
                      <button onClick={() => set(i, { cover: null })} className={cn('mt-1.5 text-[12px] font-medium', r.cover ? 'text-muted hover:text-fg' : 'text-[#dd2a7b]')}>
                        {r.cover ? 'Use a video frame instead' : 'Using a frame Instagram picks'}
                      </button>
                    </Field>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-2 text-[12.5px] text-muted">
          <InstagramIcon className="size-3.5 text-[#dd2a7b]" /> Each Reel you schedule is recorded on the Uploads page as “Scheduled on Instagram”.
        </div>
      </div>
      {guide && account && (
        <InstagramScheduleGuide items={chosen.map((r) => ({ video: r.video, story, caption: r.caption, cover: r.cover, at: r.at }))} account={account} onClose={() => (setGuide(false), onClose())} />
      )}
    </Dialog>
  );
}
