import { useEffect, useState, type ComponentType } from 'react';
import { Clapperboard, Monitor, Moon, Plug, RefreshCw, Settings2, Sun, UploadCloud } from 'lucide-react';
import { Logo } from './components/brand.tsx';
import { cn, Tooltip } from './components/ui.tsx';
import { Toaster } from './lib/toast.tsx';
import { useLibrary, type ScanState } from './lib/useLibrary.ts';
import { useUploads } from './lib/useUploads.ts';
import { useTheme, type Theme } from './lib/theme.ts';
import { fmtAgo } from './lib/format.ts';
import { LibraryPage } from './pages/Library.tsx';
import { SettingsPage } from './pages/Settings.tsx';
import { ConnectionsPage } from './pages/Connections.tsx';
import { UploadsPage } from './pages/Uploads.tsx';

type Page = 'library' | 'uploads' | 'connections' | 'settings';
const NAV: { id: Page; label: string; icon: ComponentType<{ className?: string }>; soon?: boolean }[] = [
  { id: 'library', label: 'Library', icon: Clapperboard },
  { id: 'uploads', label: 'Uploads', icon: UploadCloud },
  { id: 'connections', label: 'Connections', icon: Plug },
  { id: 'settings', label: 'Settings', icon: Settings2 },
];

const pageFromHash = (): Page => {
  const p = location.hash.replace(/^#\/?/, '').split(/[/?]/)[0] as Page;
  return NAV.some((n) => n.id === p) ? p : 'library';
};

export function App() {
  const [page, setPage] = useState<Page>(pageFromHash);
  const lib = useLibrary();
  const ups = useUploads();
  const [theme, setTheme] = useTheme();

  useEffect(() => {
    const on = () => setPage(pageFromHash());
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);

  const videoCount = lib.library?.stories.reduce((n, s) => n + s.videos.filter((v) => v.kind !== 'part').length, 0);

  return (
    <div className="flex h-full">
      <aside className="m-3 mr-0 flex w-[248px] shrink-0 flex-col rounded-[28px] bg-side text-white shadow-clay-side">
        <div className="flex items-center gap-3 px-5 pb-7 pt-6">
          <Logo className="size-10 rounded-[12px] shadow-clay-btn" />
          <div className="leading-tight">
            <div className="text-[16px] font-semibold tracking-tight">Publisher</div>
            <div className="text-[12px] text-slate">Video publishing studio</div>
          </div>
        </div>

        <div className="px-5 pb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-slate/80">Workspace</div>
        <nav className="flex flex-col gap-0.5 px-3">
          {NAV.map((n) => {
            const active = page === n.id;
            return (
              <a
                key={n.id}
                href={`#/${n.id}`}
                className={cn(
                  'relative flex h-11 items-center gap-3 rounded-2xl px-3.5 text-[14px] font-semibold transition-all',
                  active ? 'bg-coral text-navy shadow-clay-btn' : 'text-slate hover:bg-white/[0.06] hover:text-white',
                )}
              >
                <n.icon className={cn('size-[18px]', active ? 'text-navy' : 'text-slate')} />
                {n.label}
                {n.id === 'library' && videoCount != null && <span className={cn('ml-auto rounded-full px-2 text-[11.5px] tabular-nums', active ? 'bg-navy/15 text-navy' : 'bg-white/10 text-white/80')}>{videoCount}</span>}
                {n.id === 'uploads' && ups.active > 0 && (
                  <span className={cn('ml-auto flex items-center gap-1 rounded-full px-2 text-[11.5px] font-semibold tabular-nums', active ? 'bg-navy text-coral' : 'bg-coral text-navy')}>
                    <span className="size-1.5 animate-pulse rounded-full bg-navy" />
                    {ups.active}
                  </span>
                )}
                {n.soon && <span className="ml-auto rounded-md border border-white/10 px-1.5 text-[10.5px] font-semibold uppercase tracking-wide text-slate">Soon</span>}
              </a>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3 p-3">
          <ScanCard scan={lib.scan} scannedAt={lib.library?.scannedAt ?? null} onRescan={lib.rescan} />
          <ThemeSwitch theme={theme} onChange={setTheme} />
        </div>
      </aside>

      <main className="min-w-0 flex-1 overflow-y-auto">
        {page === 'library' && <LibraryPage lib={lib} uploads={ups} />}
        {page === 'uploads' && <UploadsPage uploads={ups} />}
        {page === 'connections' && <ConnectionsPage />}
        {page === 'settings' && <SettingsPage onSaved={lib.reload} />}
      </main>
      <Toaster />
    </div>
  );
}

function ScanCard({ scan, scannedAt, onRescan }: { scan: ScanState; scannedAt: string | null; onRescan: () => void }) {
  const [, tick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => tick((n) => n + 1), 30_000);
    return () => clearInterval(t);
  }, []);
  const pct = scan.total ? Math.round((scan.done / scan.total) * 100) : 0;
  return (
    <div className="rounded-2xl bg-side-2 p-3.5 shadow-[inset_0_3px_8px_rgb(0_0_0/0.3),inset_0_-1px_2px_rgb(255_255_255/0.06)]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-[13px] font-medium">
          <span className="relative flex size-2.5">
            {scan.scanning && <span className="absolute inline-flex size-full animate-ping rounded-full bg-coral opacity-60" />}
            <span className={cn('relative inline-flex size-2.5 rounded-full', scan.scanning ? 'bg-coral' : scan.error ? 'bg-bad' : 'bg-[#4cc795]')} />
          </span>
          {scan.scanning ? 'Scanning library…' : scan.error ? 'Scan failed' : 'Library up to date'}
        </div>
        <Tooltip text="Scan the library folders again">
          <button onClick={onRescan} disabled={scan.scanning} className="grid size-7 place-items-center rounded-md text-slate hover:bg-white/10 hover:text-white disabled:opacity-40" aria-label="Rescan">
            <RefreshCw className={cn('size-3.5', scan.scanning && 'animate-spin')} />
          </button>
        </Tooltip>
      </div>
      {scan.scanning ? (
        <div className="mt-3">
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-coral transition-all duration-300" style={{ width: `${scan.total ? pct : 12}%` }} />
          </div>
          <div className="mt-1.5 text-[12px] tabular-nums text-slate">{scan.total ? `${scan.done} of ${scan.total} videos` : 'Finding videos…'}</div>
        </div>
      ) : (
        <div className="mt-1 text-[12px] leading-snug text-slate">{scan.error || `Scanned ${fmtAgo(scannedAt)} · watching for new files`}</div>
      )}
    </div>
  );
}

function ThemeSwitch({ theme, onChange }: { theme: Theme; onChange: (t: Theme) => void }) {
  const opts: { v: Theme; icon: typeof Sun; label: string }[] = [
    { v: 'light', icon: Sun, label: 'Light' },
    { v: 'system', icon: Monitor, label: 'System' },
    { v: 'dark', icon: Moon, label: 'Dark' },
  ];
  return (
    <div className="flex rounded-2xl bg-side-2 p-1 shadow-[inset_0_3px_8px_rgb(0_0_0/0.3),inset_0_-1px_2px_rgb(255_255_255/0.06)]">
      {opts.map((o) => (
        <button
          key={o.v}
          onClick={() => onChange(o.v)}
          aria-label={`${o.label} theme`}
          className={cn('flex h-8 flex-1 items-center justify-center gap-1.5 rounded-xl text-[12px] font-semibold transition-all', theme === o.v ? 'bg-navy-2 text-white shadow-[0_4px_10px_-4px_rgb(0_0_0/0.6),inset_0_1px_2px_rgb(255_255_255/0.14)]' : 'text-slate hover:text-white')}
        >
          <o.icon className="size-3.5" />
          {o.label}
        </button>
      ))}
    </div>
  );
}
