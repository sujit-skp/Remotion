import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { AlignLeft, FilePlus2, FileText, FolderTree, ImagePlus, Link2, MonitorPlay, Plus, Smartphone, Tag, Trash2, Type, Upload, X } from 'lucide-react';
import type { Library, PickedFile, Story } from '../../../shared/types.ts';
import { LIMITS, chars, descriptionChecks, tagChecks, tagsLength, titleChecks } from '../../../shared/youtube.ts';
import { Badge, Button, Dialog, Field, IconTile, Input, Segmented, Select, Switch, Textarea, cn } from './ui.tsx';
import { TagInput } from './TagInput.tsx';
import { api, pickedUrl } from '../lib/api.ts';
import { toast } from '../lib/toast.tsx';
import { fmtBytes, fmtDuration, fmtResolution, storyName } from '../lib/format.ts';

export function AddVideoDialog({ library, story, onClose }: { library: Library; story?: Story; onClose: () => void }) {
  const sources = library.sources.filter((s) => s.exists);
  const [video, setVideo] = useState<PickedFile | null>(null);
  const [sourceId, setSourceId] = useState(story?.sourceId ?? sources[0]?.id ?? '');
  const [mode, setMode] = useState<'new' | 'existing'>(story ? 'existing' : 'new');
  const [name, setName] = useState('');
  const [existingId, setExistingId] = useState(story?.id ?? '');
  const [kind, setKind] = useState<'main' | 'short'>('main');
  const [metaMode, setMetaMode] = useState<'form' | 'file'>('form');
  const [pkgFile, setPkgFile] = useState<PickedFile | null>(null);
  const [channel, setChannel] = useState('');
  const [titles, setTitles] = useState<string[]>(['']);
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [madeForKids, setMadeForKids] = useState(false);
  const [thumbs, setThumbs] = useState<PickedFile[]>([]);
  const [busy, setBusy] = useState<string | null>(null);

  // New videos go to the default folder from Settings unless a story was chosen.
  useEffect(() => {
    if (story) return;
    api.settings().then((s) => s.inbox && sources.some((x) => x.id === s.inbox) && setSourceId(s.inbox), () => {});
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const source = sources.find((s) => s.id === sourceId);
  useEffect(() => setMadeForKids(!!source?.madeForKids), [source?.madeForKids]);
  const storiesHere = useMemo(() => library.stories.filter((s) => s.sourceId === sourceId), [library, sourceId]);
  useEffect(() => {
    if (mode === 'existing' && !storiesHere.some((s) => s.id === existingId)) setExistingId(storiesHere[0]?.id ?? '');
  }, [mode, storiesHere, existingId]);

  const choose = async (kindOf: 'video' | 'image' | 'package') => {
    setBusy(`pick-${kindOf}`);
    try {
      const files = await api.pickFiles(kindOf, kindOf === 'image');
      if (!files.length) return;
      if (kindOf === 'video') {
        const v = files[0];
        setVideo(v);
        if (v.probe) setKind(v.probe.height > v.probe.width && v.probe.duration <= LIMITS.shortSeconds ? 'short' : 'main');
        if (!name) setName(v.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim());
      } else if (kindOf === 'image') setThumbs((t) => [...t, ...files.filter((f) => !t.some((x) => x.path === f.path))]);
      else setPkgFile(files[0]);
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setBusy(null);
    }
  };

  const target = mode === 'new' ? name.trim() || '…' : storyName(storiesHere.find((s) => s.id === existingId)?.name ?? '…');
  const destPath = `${source?.resolved ?? ''}\\${mode === 'new' ? name.trim() || '<story>' : storiesHere.find((s) => s.id === existingId)?.rel.replace(/\//g, '\\') ?? ''}\\renders\\${kind === 'short' ? 'shorts\\' : ''}${video?.name ?? '<video>'}`;
  const titleErrors = titles.flatMap((t) => (t.trim() ? titleChecks(t) : [])).filter((c) => c.level === 'error');
  const problems = [
    !video && 'Choose a video',
    !source && 'Choose a library folder',
    mode === 'new' && !name.trim() && 'Name the story',
    mode === 'existing' && !existingId && 'Choose a story',
    metaMode === 'file' && mode === 'new' && !pkgFile && 'Choose the Package.md file',
    titleErrors.length && 'Fix the title',
    descriptionChecks(description).some((c) => c.level === 'error') && 'Fix the description',
  ].filter(Boolean) as string[];

  const submit = async () => {
    if (problems.length || !video) return;
    setBusy('import');
    try {
      const res = await api.importVideo({
        video: video.path,
        sourceId,
        story: mode === 'new' ? { mode: 'new', name } : { mode: 'existing', id: existingId },
        kind,
        packageFile: metaMode === 'file' && mode === 'new' ? pkgFile?.path : undefined,
        meta: { channel, titles: titles.filter((t) => t.trim()), description, tags, madeForKids },
        thumbnails: thumbs.map((t) => t.path),
      });
      toast(res.method === 'link' ? 'Added to the library (linked, no extra disk space)' : 'Added to the library (copied)');
      onClose();
    } catch (e) {
      toast((e as Error).message, 'error');
    } finally {
      setBusy(null);
    }
  };

  return (
    <Dialog
      title={story ? `Add a video to “${storyName(story.name)}”` : 'Add a video'}
      subtitle="Bring in a video from anywhere on this computer, with its metadata and thumbnails."
      icon={
        <IconTile tone="coral">
          <Upload className="size-[18px]" />
        </IconTile>
      }
      width="max-w-[1080px]"
      onClose={onClose}
      footer={
        <>
          <p className="flex min-w-0 flex-1 items-center gap-1.5 text-[12.5px] text-muted">
            <Link2 className="size-3.5 shrink-0 text-slate" />
            {problems.length ? <span className="font-medium text-warn">{problems[0]}</span> : 'On the same drive the video is linked instantly with no extra space; on another drive it is copied.'}
          </p>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="accent" size="lg" disabled={problems.length > 0} loading={busy === 'import'} onClick={submit}>
            <Plus className="size-4" strokeWidth={2.5} /> Add to library
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-[380px_1fr] gap-5">
        {/* Left: video + thumbnails */}
        <div className="space-y-4">
          <Panel title="Video" step={1}>
            {video ? (
              <div className="space-y-3">
                <video src={pickedUrl(video.token)} controls preload="metadata" className={cn('w-full rounded-xl bg-black ring-1 ring-line', video.probe && video.probe.height > video.probe.width ? 'mx-auto aspect-[9/16] max-h-80 w-auto' : 'aspect-video')} />
                <div className="truncate font-mono text-[12px] text-muted" title={video.path}>
                  {video.path}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {video.probe ? (
                    <>
                      <Badge tone="navy">{fmtResolution(video.probe)}</Badge>
                      <Badge>
                        {video.probe.width}×{video.probe.height}
                      </Badge>
                      <Badge>{fmtDuration(video.probe.duration)}</Badge>
                    </>
                  ) : (
                    <Badge tone="bad">Could not read this video</Badge>
                  )}
                  <Badge>{fmtBytes(video.size)}</Badge>
                </div>
                <Button size="sm" onClick={() => choose('video')} loading={busy === 'pick-video'}>
                  Choose another video
                </Button>
              </div>
            ) : (
              <button
                onClick={() => choose('video')}
                className="group flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-line-strong bg-sunken/50 transition-colors hover:border-coral hover:bg-coral-soft"
              >
                <IconTile tone="coral" size="lg">
                  <Upload className="size-5" />
                </IconTile>
                <span className="text-[14px] font-semibold">{busy === 'pick-video' ? 'Choose the file in the Windows dialog…' : 'Choose a video'}</span>
                <span className="text-[12.5px] text-muted">MP4, MOV, WebM or MKV from any folder</span>
              </button>
            )}
          </Panel>

          <Panel title="Thumbnails" step={3} aside={<span className="text-[12px] text-faint">JPG or PNG, up to 50 MB</span>}>
            {thumbs.length > 0 && (
              <div className="mb-3 grid grid-cols-2 gap-2">
                {thumbs.map((t, i) => (
                  <div key={t.token} className="group relative overflow-hidden rounded-lg ring-1 ring-line">
                    <img src={pickedUrl(t.token)} alt="" className="aspect-video w-full object-cover" />
                    {i === 0 && <span className="absolute left-1.5 top-1.5 rounded bg-coral px-1.5 text-[10.5px] font-bold uppercase text-navy">Main</span>}
                    <button onClick={() => setThumbs((x) => x.filter((y) => y !== t))} className="absolute right-1.5 top-1.5 grid size-6 place-items-center rounded-md bg-navy/80 text-white opacity-0 transition-opacity group-hover:opacity-100" aria-label="Remove">
                      <X className="size-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <Button size="sm" onClick={() => choose('image')} loading={busy === 'pick-image'}>
              <ImagePlus className="size-4" /> {thumbs.length ? 'Add more images' : 'Choose images'}
            </Button>
            {kind === 'short' && <p className="mt-2 text-[12.5px] text-muted">For Shorts, a vertical (9:16) image works best; name it with -V (e.g. Cover-V.jpg) so it is picked first.</p>}
          </Panel>
        </div>

        {/* Right: destination + metadata */}
        <div className="space-y-4">
          <Panel title="Where it goes" step={2}>
            <div className="grid grid-cols-2 gap-3">
              <Field label="Library folder" icon={<FolderTree className="size-3.5" />}>
                <Select value={sourceId} onChange={(e) => setSourceId(e.target.value)}>
                  {sources.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Type of video">
                <Segmented
                  value={kind}
                  onChange={setKind}
                  options={[
                    { value: 'main', label: <><MonitorPlay className="size-3.5" /> Main video</> },
                    { value: 'short', label: <><Smartphone className="size-3.5" /> Short</> },
                  ]}
                />
              </Field>
            </div>
            <div className="mt-4 space-y-3">
              <Segmented
                value={mode}
                onChange={setMode}
                options={[
                  { value: 'new', label: <><FilePlus2 className="size-3.5" /> New story</> },
                  { value: 'existing', label: <><FileText className="size-3.5" /> Existing story</> },
                ]}
              />
              {mode === 'new' ? (
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Story name, e.g. The Clever Crow" />
              ) : (
                <Select value={existingId} onChange={(e) => setExistingId(e.target.value)}>
                  {storiesHere.length === 0 && <option value="">No stories in this folder yet</option>}
                  {storiesHere.map((s) => (
                    <option key={s.id} value={s.id}>
                      {storyName(s.name)}
                    </option>
                  ))}
                </Select>
              )}
              <div className="rounded-lg bg-sunken px-3 py-2 font-mono text-[11.5px] leading-relaxed text-muted" title={destPath}>
                <span className="font-sans text-[11.5px] font-semibold uppercase tracking-wide text-faint">Saved as </span>
                <span className="break-all">{destPath}</span>
              </div>
            </div>
          </Panel>

          <Panel
            title="Metadata"
            step={4}
            aside={
              mode === 'new' ? (
                <Segmented
                  size="sm"
                  value={metaMode}
                  onChange={setMetaMode}
                  options={[
                    { value: 'form', label: 'Fill in here' },
                    { value: 'file', label: 'Use a Package.md' },
                  ]}
                />
              ) : (
                <Badge tone="navy">Added to {target}’s Package.md</Badge>
              )
            }
          >
            {metaMode === 'file' && mode === 'new' ? (
              <div className="space-y-3">
                <p className="text-[13px] text-muted">The file is copied into the story as its Package.md, and its main video is pointed at this file.</p>
                {pkgFile ? (
                  <div className="flex items-center gap-3 rounded-xl bg-ok-soft px-4 py-3 ring-1 ring-ok/20">
                    <FileText className="size-5 text-ok" />
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-ok">{pkgFile.name}</div>
                      <div className="truncate font-mono text-[11.5px] text-muted">{pkgFile.path}</div>
                    </div>
                    <Button size="sm" variant="ghost" onClick={() => setPkgFile(null)}>
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                ) : (
                  <Button onClick={() => choose('package')} loading={busy === 'pick-package'}>
                    <FileText className="size-4" /> Choose Package.md
                  </Button>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {kind === 'main' ? (
                  <Field label="Titles" icon={<Type className="size-3.5" />} hint="Add up to 4 options; the first is used by default. You pick one when uploading.">
                    <div className="space-y-2">
                      {titles.map((t, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <span className={cn('grid size-6 shrink-0 place-items-center rounded-md text-[12px] font-semibold', i === 0 ? 'bg-coral text-navy' : 'bg-sunken text-muted')}>{i + 1}</span>
                          <Input value={t} onChange={(e) => setTitles(titles.map((x, j) => (j === i ? e.target.value : x)))} placeholder={i === 0 ? 'Main title' : 'Another option'} />
                          <span className={cn('w-14 text-right text-[12px] tabular-nums', chars(t) > LIMITS.title ? 'font-semibold text-bad' : 'text-faint')}>{chars(t)}/100</span>
                          {titles.length > 1 && (
                            <button onClick={() => setTitles(titles.filter((_, j) => j !== i))} className="grid size-7 place-items-center rounded-md text-faint hover:bg-sunken hover:text-bad" aria-label="Remove title">
                              <X className="size-3.5" />
                            </button>
                          )}
                        </div>
                      ))}
                      {titles.length < 4 && (
                        <Button size="xs" variant="ghost" onClick={() => setTitles([...titles, ''])}>
                          <Plus className="size-3.5" /> Add a title option
                        </Button>
                      )}
                    </div>
                  </Field>
                ) : (
                  <Field label="Short title" icon={<Type className="size-3.5" />} counter={{ value: chars(titles[0] ?? ''), max: LIMITS.title }} checks={titles[0]?.trim() ? titleChecks(titles[0]) : []}>
                    <Input value={titles[0] ?? ''} onChange={(e) => setTitles([e.target.value])} placeholder="e.g. Is it REAL gold?! #Shorts" />
                  </Field>
                )}
                <Field label="Description" icon={<AlignLeft className="size-3.5" />} counter={{ value: chars(description), max: LIMITS.description }} checks={descriptionChecks(description)}>
                  <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={kind === 'short' ? 3 : 6} placeholder="What the video is about, timestamps, links, hashtags…" />
                </Field>
                {(mode === 'new' || kind === 'main') && (
                  <Field label="Tags" icon={<Tag className="size-3.5" />} counter={{ value: tagsLength(tags), max: LIMITS.tags }} checks={tagChecks(tags)}>
                    <TagInput tags={tags} onChange={setTags} />
                  </Field>
                )}
                {mode === 'new' && (
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Channel" hint="Optional; shown on the story and used to pick the channel later.">
                      <Input value={channel} onChange={(e) => setChannel(e.target.value)} placeholder="e.g. Cucu Adventures" />
                    </Field>
                    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-surface p-3">
                      <span className="min-w-0 flex-1">
                        <span className="block text-[13px] font-semibold">Made for kids</span>
                        <span className="mt-0.5 block text-[12px] leading-snug text-muted">Required by law (COPPA) for content aimed at children.</span>
                      </span>
                      <Switch checked={madeForKids} onChange={setMadeForKids} label="Made for kids" />
                    </label>
                  </div>
                )}
              </div>
            )}
          </Panel>
        </div>
      </div>
    </Dialog>
  );
}

const Panel = ({ title, step, aside, children }: { title: string; step: number; aside?: ReactNode; children: ReactNode }) => (
  <section className="rounded-2xl border border-line bg-surface p-5 shadow-card">
    <div className="mb-4 flex items-center gap-2.5">
      <span className="grid size-6 place-items-center rounded-full bg-navy text-[12px] font-semibold text-white dark:bg-coral dark:text-navy">{step}</span>
      <h3 className="flex-1 text-[14.5px] font-semibold">{title}</h3>
      {aside}
    </div>
    {children}
  </section>
);
