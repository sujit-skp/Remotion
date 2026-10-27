import type { ReactNode } from 'react';

/** A clay sphere: radial gradient lit from the top left, with its own soft drop shadow. */
const Blob = ({ className, from, to }: { className: string; from: string; to: string }) => (
  <span
    aria-hidden
    className={`pointer-events-none absolute rounded-full ${className}`}
    style={{ background: `radial-gradient(circle at 32% 28%, ${from}, ${to} 70%)`, boxShadow: 'inset -8px -10px 18px rgb(0 0 0 / 0.22), inset 6px 8px 14px rgb(255 255 255 / 0.35), 0 18px 30px -12px rgb(0 0 0 / 0.45)' }}
  />
);

/** The clay banner at the top of every page: a puffy navy slab with coral and slate spheres. */
export function PageHeader({ eyebrow, icon, title, subtitle, actions, children }: { eyebrow: string; icon: ReactNode; title: string; subtitle: string; actions?: ReactNode; children?: ReactNode }) {
  return (
    <header className="relative z-30 mb-8 rounded-[32px] bg-gradient-to-br from-navy-2 to-navy px-8 py-7 text-white shadow-[0_26px_50px_-22px_rgb(35_49_74/0.7),inset_0_-8px_18px_rgb(0_0_0/0.25),inset_0_6px_14px_rgb(255_255_255/0.12)] dark:from-[#1f2d47] dark:to-[#172238]">
      {/* decorations clip to the banner; the header itself doesn't, so menus in `actions` can open below it */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[32px]">
        <div className="absolute -right-24 -top-28 size-80 rounded-full bg-coral/30 blur-3xl" />
        <Blob className="-top-12 right-40 size-28" from="#f3b9bb" to="#d46f74" />
        <Blob className="-bottom-10 right-[340px] size-20" from="#c9d5e0" to="#7f93a6" />
        <Blob className="right-[300px] top-6 size-7" from="#f6c9cb" to="#db8084" />
      </div>
      <div className="relative flex items-end justify-between gap-6">
        <div className="min-w-0">
          <div className="mb-2.5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-coral shadow-[inset_0_2px_5px_rgb(0_0_0/0.25),inset_0_-1px_2px_rgb(255_255_255/0.1)]">
            {icon} {eyebrow}
          </div>
          <h1 className="text-[30px] font-bold leading-tight tracking-tight">{title}</h1>
          <p className="mt-1.5 max-w-2xl text-[14.5px] text-[#c4cfdb]">{subtitle}</p>
        </div>
        {actions && <div className="relative shrink-0">{actions}</div>}
      </div>
      {children && <div className="relative mt-6">{children}</div>}
    </header>
  );
}
