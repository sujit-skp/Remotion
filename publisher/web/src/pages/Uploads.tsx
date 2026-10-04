import { useEffect, useState, type ComponentType } from 'react';
import { CalendarClock, Captions, Send, CheckCircle2, Circle, Clapperboard, ExternalLink, Gauge, ImageIcon, ListVideo, Loader2, Lock, MinusCircle, RotateCcw, Trash2, UploadCloud, X, XCircle } from 'lucide-react';
import type { QuotaInfo, StepName, UploadJob, UploadStep } from '../../../shared/types.ts';
import { Badge, Button, Card, EmptyState, IconButton, IconTile, Tooltip, cn, type Tone } from '../components/ui.tsx';
import { PageHeader } from '../components/PageHeader.tsx';
import { FacebookIcon, InstagramIcon, TikTokIcon, YouTubeIcon } from '../components/brand.tsx';
import { api, posterUrl } from '../lib/api.ts';
import { toast } from '../lib/toast.tsx';
import { fmtAgo, fmtBytes } from '../lib/format.ts';
import { ACTIVE, type Uploads } from '../lib/useUploads.ts';

/** Same id the server gives a video: the file path, base64url-encoded. */
const videoIdOf = (path: string) => {
  const bytes = new TextEncoder().encode(path);
  let s = '';
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const fmtEta = (s: number) => (s < 60 ? `${Math.max(1, Math.round(s))} s` : s < 3600 ? `${Math.round(s / 60)} min` : `${Math.floor(s / 3600)} h ${Math.round((s % 3600) / 60)} min`);

const STATUS: Record<UploadJob['status'], { label: string; tone: Tone }> = {
  scheduled: { label: 'Scheduled', tone: 'navy' },
  queued: { label: 'Queued', tone: 'navy' },
  uploading: { label: 'Uploading', tone: 'coral' },
  finishing: { label: 'Adding extras', tone: 'coral' },
  processing: { label: 'Processing on YouTube', tone: 'slate' },
  done: { label: 'On YouTube', tone: 'ok' },
  failed: { label: 'Failed', tone: 'bad' },
  cancelled: { label: 'Cancelled', tone: 'neutral' },
};

const STEP: Record<StepName, { label: string; icon: ComponentType<{ className?: string }> }> = {
  upload: { label: 'Upload', icon: UploadCloud },
  thumbnail: { label: 'Thumbnail', icon: ImageIcon },
  captions: { label: 'Captions', icon: Captions },
  playlist: { label: 'Playlist', icon: ListVideo },
  processing: { label: 'Processing', icon: Clapperboard },
  publish: { label: 'Publish', icon: Send },
};

export function UploadsPage({ uploads }: { uploads: Uploads }) {
  const [quota, setQuota] = useState<QuotaInfo | null>(null);
  useEffect(() => {
    const load = () => api.quota().then(setQuota, () => {});
    void load();
    const t = setInterval(load, 15_000);
    return () => clearInterval(t);
  }, [uploads.jobs.length]);

  const active = uploads.jobs.filter((j) => ACTIVE.includes(j.status) || j.status === 'scheduled');
  const processing = uploads.jobs.filter((j) => j.status === 'processing');
  const history = uploads.jobs.filter((j) => ['done', 'failed', 'cancelled'].includes(j.status));
  const done = uploads.jobs.filter((j) => j.status === 'done').length;

  return (
    <div className="mx-auto max-w-[1100px] px-10 pb-24 pt-9">
      <PageHeader eyebrow="Activity" icon={<UploadCloud className="size-3.5" />} title="Uploads" subtitle="Running uploads with live progress, and the history of everything you’ve posted. YouTube uploads always go up private.">
        <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
          <span className="rounded-full bg-coral/20 px-3 py-1 font-medium text-coral ring-1 ring-coral/30">{active.length} in progress</span>
          <span className="rounded-full bg-white/10 px-3 py-1 font-medium ring-1 ring-white/10">{processing.length} processing</span>
          <span className="rounded-full bg-[#4cc795]/20 px-3 py-1 font-medium text-[#7ee0b5] ring-1 ring-[#4cc795]/30">{done} published</span>
        </div>
      </PageHeader>

      {quota && <QuotaCard quota={quota} />}

      {uploads.jobs.length === 0 ? (
        <div className="mt-6">
          <EmptyState icon={<UploadCloud className="size-5" />} title="No uploads yet">
            Open a video in the Library, click YouTube, check the details and press Upload. Its progress shows here.
          </EmptyState>
        </div>
      ) : (
        <div className="mt-6 space-y-8">
          {active.length > 0 && <Group title="In progress" jobs={active} />}
          {processing.length > 0 && <Group title="Processing on YouTube" jobs={processing} />}
          {history.length > 0 && <Group title="History" jobs={history} />}
        </div>
      )}
    </div>
  );
}

function QuotaCard({ quota }: { quota: QuotaInfo }) {
  const pct = Math.min(100, (quota.used / quota.limit) * 100);
  const left = Math.max(0, Math.floor((quota.limit - quota.used) / quota.perUpload));
  return (
    <Card className="flex items-center gap-5 p-5">
      <IconTile tone={pct > 85 ? 'bad' : pct > 60 ? 'warn' : 'navy'} size="lg">
        <Gauge className="size-5" />
      </IconTile>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[14.5px] font-semibold">YouTube API quota today</span>
          <span className="text-[13px] tabular-nums text-muted">
            <span className="font-semibold text-fg">{quota.used.toLocaleString()}</span> / {quota.limit.toLocaleString()} units
          </span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-sunken">
          <div className={cn('h-full rounded-full transition-all', pct > 85 ? 'bg-bad' : pct > 60 ? 'bg-warn' : 'bg-navy dark:bg-coral')} style={{ width: `${Math.max(pct, 1)}%` }} />
        </div>
        <div className="mt-1.5 text-[12.5px] text-muted">
          Room for about <span className="font-semibold text-fg">{left}</span> more {left === 1 ? 'upload' : 'uploads'} today (about {quota.perUpload.toLocaleString()} units each). Resets at midnight Pacific time. This is an estimate kept by Publisher.
        </div>
      </div>
    </Card>
  );
}

const Group = ({ title, jobs }: { title: string; jobs: UploadJob[] }) => (
  <section>
    <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-faint">
      {title} <span className="ml-1 text-muted">{jobs.length}</span>
    </h2>
    <div className="space-y-3">
      {jobs.map((j) => (
        <UploadCard key={j.id} job={j} />
      ))}
    </div>
  </section>
);

function UploadCard({ job }: { job: UploadJob }) {
  const [busy, setBusy] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const ig = job.platform === 'instagram';
  const fb = job.platform === 'facebook';
  const tt = job.platform === 'tiktok';
  const where = ig ? 'Instagram' : fb ? 'Facebook' : tt ? 'TikTok' : 'YouTube';
  const byYou = ig && job.steps.some((x) => /by you/i.test(x.detail || ''));
  const s = job.status === 'done' && byYou ? { label: 'Scheduled on Instagram', tone: 'navy' as Tone } : job.status === 'done' ? { label: fb || tt ? job.steps.find((x) => x.name === 'publish')?.detail || `On ${where}` : `On ${where}`, tone: 'ok' as Tone } : job.status === 'processing' ? { label: `Processing on ${where}`, tone: 'slate' as Tone } : STATUS[job.status];
  const pct = job.totalBytes ? (job.bytesSent / job.totalBytes) * 100 : 0;
  const eta = job.speed > 0 ? (job.totalBytes - job.bytesSent) / job.speed : null;
  const act = async (fn: () => Promise<unknown>, ok: string) => {
    setBusy(true);
    try {
      await fn();
      toast(ok);
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className={cn('overflow-hidden', job.status === 'uploading' && 'ring-2 ring-coral/30')}>
      <div className="flex gap-5 p-5">
        <div className="relative aspect-video w-44 shrink-0 overflow-hidden rounded-xl bg-sunken ring-1 ring-line">
          {!posterFailed ? (
            <img src={posterUrl(videoIdOf(job.videoPath))} alt="" onError={() => setPosterFailed(true)} className="size-full object-cover" />
          ) : (
            <div className="grid size-full place-items-center text-slate">
              <Clapperboard className="size-6" />
            </div>
          )}
          {job.status === 'done' && !ig && !fb && !tt && (
            <span className="absolute bottom-1.5 left-1.5 flex items-center gap-1 rounded-md bg-navy/85 px-1.5 py-0.5 text-[11px] font-semibold text-white">
              {job.publishAt ? <CalendarClock className="size-3" /> : <Lock className="size-3" />} {job.publishAt ? 'Scheduled' : 'Private'}
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="truncate text-[15.5px] font-semibold tracking-tight">{job.title}</h3>
                <Badge tone={s.tone}>
                  {(job.status === 'uploading' || job.status === 'finishing') && <Loader2 className="size-3 animate-spin" />}
                  {s.label}
                </Badge>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-muted">
                <span className="flex items-center gap-1.5">
                  {ig ? <InstagramIcon className="size-4 text-[#dd2a7b]" /> : fb ? <FacebookIcon className="size-4 text-[#1877F2]" /> : tt ? <TikTokIcon className="size-4" /> : <YouTubeIcon className="size-4 text-youtube" />}
                  {job.channelAvatar && <img src={job.channelAvatar} alt="" referrerPolicy="no-referrer" className="size-4 rounded-full" />}
                  {job.channelTitle}
                </span>
                <span className="text-faint">•</span>
                <span className="truncate">{job.storyName}</span>
                <span className="text-faint">•</span>
                <span className="truncate font-mono text-[11.5px]">{job.videoName}</span>
                <span className="text-faint">•</span>
                <span>{fmtBytes(job.totalBytes)}</span>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              {job.link && (
                <Tooltip text={ig ? 'Open the post on Instagram' : fb ? 'Open it on Facebook' : tt ? 'Open it on TikTok' : 'Open in YouTube Studio'}>
                  <a href={job.link} target="_blank" rel="noreferrer">
                    <Button size="sm">
                      <ExternalLink className="size-3.5" /> {ig || fb || tt ? 'Open post' : 'Studio'}
                    </Button>
                  </a>
                </Tooltip>
              )}
              {['scheduled', 'queued', 'uploading'].includes(job.status) && (
                <Button size="sm" variant="danger" loading={busy} onClick={() => act(() => api.cancelUpload(job.id), 'Upload cancelled')}>
                  <X className="size-3.5" /> Cancel
                </Button>
              )}
              {['failed', 'cancelled'].includes(job.status) && (
                <Button size="sm" variant="primary" loading={busy} onClick={() => act(() => api.retryUpload(job.id), job.youtubeId ? 'Retrying the failed steps' : 'Upload queued again; it continues where it stopped')}>
                  <RotateCcw className="size-3.5" /> Retry
                </Button>
              )}
              {!['uploading', 'finishing'].includes(job.status) && (
                <IconButton label="Remove from this list (the video stays on YouTube)" onClick={() => act(() => api.removeUpload(job.id), 'Removed from the list')}>
                  <Trash2 className="size-4" />
                </IconButton>
              )}
            </div>
          </div>

          {(job.status === 'uploading' || job.status === 'queued') && (
            <div className="mt-3.5">
              <div className="h-2.5 overflow-hidden rounded-full bg-sunken">
                <div className="relative h-full rounded-full bg-gradient-to-r from-coral to-coral-2 transition-all duration-500" style={{ width: `${Math.max(pct, job.status === 'uploading' ? 1 : 0)}%` }}>
                  {job.status === 'uploading' && <div className="absolute inset-0 animate-pulse rounded-full bg-white/25" />}
                </div>
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 text-[12.5px] tabular-nums text-muted">
                <span className="font-semibold text-fg">{pct.toFixed(pct < 10 ? 1 : 0)}%</span>
                <span>
                  {fmtBytes(job.bytesSent)} of {fmtBytes(job.totalBytes)}
                </span>
                {job.status === 'uploading' && job.speed > 0 && <span>{fmtBytes(job.speed)}/s</span>}
                {job.status === 'uploading' && eta !== null && <span>about {fmtEta(eta)} left</span>}
                {job.status === 'queued' && <span>Waiting for the upload before it to finish</span>}
              </div>
            </div>
          )}

          <Steps steps={job.steps} />

          {job.error && (
            <div className={cn('mt-3 flex items-start gap-2 rounded-lg px-3 py-2 text-[12.5px] font-medium ring-1', job.status === 'failed' ? 'bg-bad-soft text-bad ring-bad/20' : 'bg-warn-soft text-warn ring-warn/25')}>
              <XCircle className="mt-px size-3.5 shrink-0" />
              {job.error}
            </div>
          )}

          <div className="mt-3 text-[12px] text-faint">
            Started {fmtAgo(job.createdAt)}
            {job.finishedAt && ` · finished ${fmtAgo(job.finishedAt)}`}
            {job.publishAt && ` · ${ig ? 'posts' : 'goes public'} ${new Date(job.publishAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}`}
          </div>
        </div>
      </div>
    </Card>
  );
}

const STATE_STYLE: Record<UploadStep['state'], { cls: string; icon: ComponentType<{ className?: string }> }> = {
  pending: { cls: 'bg-sunken text-faint ring-line', icon: Circle },
  running: { cls: 'bg-coral-soft text-coral-ink ring-coral/30', icon: Loader2 },
  done: { cls: 'bg-ok-soft text-ok ring-ok/20', icon: CheckCircle2 },
  failed: { cls: 'bg-bad-soft text-bad ring-bad/20', icon: XCircle },
  skipped: { cls: 'bg-sunken text-faint ring-line opacity-60', icon: MinusCircle },
};

function Steps({ steps }: { steps: UploadStep[] }) {
  return (
    <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
      {steps.map((st, i) => {
        const meta = STEP[st.name];
        const style = STATE_STYLE[st.state];
        const tip = `${meta.label}: ${st.state === 'skipped' ? 'not needed' : st.state}${st.detail ? ` · ${st.detail}` : ''}`;
        return (
          <span key={st.name} className="flex items-center gap-1.5">
            <Tooltip text={tip}>
              <span className={cn('inline-flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-[12.5px] font-medium ring-1 ring-inset', style.cls)}>
                <style.icon className={cn('size-3.5', st.state === 'running' && 'animate-spin')} />
                <meta.icon className="size-3.5 opacity-70" />
                {meta.label}
              </span>
            </Tooltip>
            {i < steps.length - 1 && <span className="h-px w-3 bg-line-strong" />}
          </span>
        );
      })}
    </div>
  );
}
