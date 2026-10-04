import type { ReactNode } from 'react';

/** The coloured banner at the top of every page: navy with a coral and slate glow. */
export function PageHeader({ eyebrow, icon, title, subtitle, actions, children }: { eyebrow: string; icon: ReactNode; title: string; subtitle: string; actions?: ReactNode; children?: ReactNode }) {
  return (
    <header className="relative mb-7 overflow-hidden rounded-3xl bg-navy px-8 py-7 text-white shadow-pop dark:bg-[#18233a] dark:ring-1 dark:ring-line">
      {/* glow + pattern */}
      <div className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full bg-coral/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-1/3 size-80 rounded-full bg-slate/25 blur-3xl" />
      <svg className="pointer-events-none absolute inset-0 size-full opacity-[0.07]" aria-hidden>
        <defs>
          <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.3" fill="white" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>
      <div className="relative flex items-end justify-between gap-6">
        <div className="min-w-0">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-coral ring-1 ring-white/10">
            {icon} {eyebrow}
          </div>
          <h1 className="text-[30px] font-semibold leading-tight tracking-tight">{title}</h1>
          <p className="mt-1.5 max-w-2xl text-[14.5px] text-[#c4cfdb]">{subtitle}</p>
        </div>
        {actions && <div className="shrink-0">{actions}</div>}
      </div>
      {children && <div className="relative mt-6">{children}</div>}
    </header>
  );
}
