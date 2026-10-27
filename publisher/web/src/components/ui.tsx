// The app's component kit. Everything visual is built from these, so the look stays consistent.
import {
  cloneElement,
  forwardRef,
  isValidElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactElement,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { createPortal } from 'react-dom';
import clsx, { type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { AlertTriangle, CheckCircle2, Info, Loader2, X, XCircle } from 'lucide-react';
import type { Check } from '../../../shared/types.ts';

/** Joins class names; when two classes set the same thing (w-full vs w-60), the later one wins. */
export const cn = (...classes: ClassValue[]) => twMerge(clsx(classes));

// ---------- Buttons ----------
type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'ghost' | 'youtube' | 'danger';
const BUTTON: Record<ButtonVariant, string> = {
  primary: 'bg-navy text-white hover:bg-navy-2 shadow-clay-btn dark:bg-coral dark:text-navy dark:hover:bg-coral-2',
  accent: 'bg-coral text-navy hover:bg-coral-2 shadow-clay-btn font-semibold',
  secondary: 'bg-surface text-fg hover:bg-raised shadow-clay-sm',
  ghost: 'text-muted hover:text-fg hover:bg-sunken/70 active:shadow-clay-press',
  youtube: 'bg-youtube text-white hover:brightness-110 shadow-clay-btn',
  danger: 'text-bad hover:bg-bad-soft active:shadow-clay-press',
};

export const Button = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: 'xs' | 'sm' | 'md' | 'lg'; loading?: boolean }>(
  ({ variant = 'secondary', size = 'md', loading, className, children, disabled, ...rest }, ref) => (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cn(
        'inline-flex shrink-0 select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-xl font-semibold transition-all duration-150 hover:-translate-y-px active:translate-y-px active:shadow-clay-press disabled:pointer-events-none disabled:opacity-45',
        size === 'xs' && 'h-6 rounded-lg px-2 text-[12px]',
        size === 'sm' && 'h-8 px-3.5 text-[13px]',
        size === 'md' && 'h-10 px-4 text-[13.5px]',
        size === 'lg' && 'h-11 px-5 text-[14px]',
        BUTTON[variant],
        className,
      )}
      {...rest}
    >
      {loading && <Loader2 className="size-3.5 animate-spin" />}
      {children}
    </button>
  ),
);

export const IconButton = ({ label, children, className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) => (
  <Tooltip text={label}>
    <button aria-label={label} className={cn('grid size-8 place-items-center rounded-xl text-faint transition-all hover:bg-surface hover:text-fg hover:shadow-clay-sm active:shadow-clay-press disabled:opacity-40', className)} {...rest}>
      {children}
    </button>
  </Tooltip>
);

// ---------- Badges and icon tiles ----------
export type Tone = 'neutral' | 'navy' | 'coral' | 'slate' | 'ok' | 'warn' | 'bad' | 'youtube';
export const TONE_SOFT: Record<Tone, string> = {
  neutral: 'bg-sunken text-muted ring-line',
  navy: 'bg-navy-soft text-navy-ink ring-navy/10 dark:ring-white/5',
  coral: 'bg-coral-soft text-coral-ink ring-coral/25',
  slate: 'bg-slate-soft text-slate-ink ring-slate/25',
  ok: 'bg-ok-soft text-ok ring-ok/20',
  warn: 'bg-warn-soft text-warn ring-warn/25',
  bad: 'bg-bad-soft text-bad ring-bad/20',
  youtube: 'bg-youtube/10 text-youtube ring-youtube/20',
};

export const Badge = ({ tone = 'neutral', className, children }: { tone?: Tone; className?: string; children: ReactNode }) => (
  <span className={cn('inline-flex h-[22px] shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 text-[12px] font-semibold ring-1 ring-inset shadow-[inset_0_1px_2px_rgb(255_255_255/0.55)] dark:shadow-none', TONE_SOFT[tone], className)}>{children}</span>
);

const TILE: Record<Tone, string> = {
  neutral: 'bg-sunken text-muted',
  navy: 'bg-navy text-white dark:bg-navy-soft dark:text-navy-ink',
  coral: 'bg-coral text-navy',
  slate: 'bg-slate text-white dark:bg-slate-soft dark:text-slate-ink',
  ok: 'bg-ok text-white dark:bg-ok-soft dark:text-ok',
  warn: 'bg-warn text-white dark:bg-warn-soft dark:text-warn',
  bad: 'bg-bad text-white dark:bg-bad-soft dark:text-bad',
  youtube: 'bg-youtube text-white',
};
export const IconTile = ({ tone = 'navy', size = 'md', children }: { tone?: Tone; size?: 'sm' | 'md' | 'lg'; children: ReactNode }) => (
  <span className={cn('grid shrink-0 place-items-center rounded-xl shadow-clay-btn', size === 'sm' ? 'size-8 rounded-lg' : size === 'md' ? 'size-10' : 'size-12 rounded-2xl', TILE[tone])}>{children}</span>
);

// ---------- Form controls ----------
const control =
  'w-full rounded-xl border border-transparent bg-field px-3.5 text-[14px] text-fg shadow-clay-inset placeholder:text-faint transition-colors hover:border-line focus:border-coral/60 focus:bg-raised focus:outline-none focus:ring-3 focus:ring-coral/20';

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(({ className, ...rest }, ref) => <input ref={ref} className={cn(control, 'h-10', className)} {...rest} />);

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...rest }, ref) => (
  <textarea ref={ref} className={cn(control, 'resize-y py-2.5 leading-relaxed', className)} {...rest} />
));

export const Select = ({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) => (
  <select
    className={cn(control, 'h-10 cursor-pointer appearance-none bg-[length:16px] bg-[right_10px_center] bg-no-repeat pr-9', className)}
    style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238fa1b1' stroke-width='2.2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}
    {...rest}
  >
    {children}
  </select>
);

export const Switch = ({ checked, onChange, disabled, label }: { checked: boolean; onChange: (v: boolean) => void; disabled?: boolean; label?: string }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    disabled={disabled}
    onClick={(e) => (e.preventDefault(), onChange(!checked))}
    className={cn('relative inline-flex h-6 w-11 shrink-0 items-center rounded-full shadow-clay-inset transition-colors disabled:opacity-45', checked ? 'bg-coral' : 'bg-line-strong/70')}
  >
    <span className={cn('inline-block size-[18px] rounded-full bg-white shadow-clay-sm transition-transform', checked ? 'translate-x-[23px]' : 'translate-x-[3px]')} />
  </button>
);

export function Segmented<T extends string>({ value, onChange, options, size = 'md' }: { value: T; onChange: (v: T) => void; options: { value: T; label: ReactNode; count?: number }[]; size?: 'sm' | 'md' }) {
  return (
    <div className="inline-flex rounded-xl bg-sunken p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg font-semibold transition-all',
            size === 'sm' ? 'h-7 px-2.5 text-[12.5px]' : 'h-8 px-3 text-[13px]',
            value === o.value ? 'bg-surface text-fg shadow-clay-sm' : 'text-muted hover:text-fg',
          )}
        >
          {o.label}
          {o.count != null && <span className={cn('rounded-full px-1.5 text-[11.5px] tabular-nums', value === o.value ? 'bg-coral-soft text-coral-ink' : 'text-faint')}>{o.count}</span>}
        </button>
      ))}
    </div>
  );
}

// ---------- Checks and fields ----------
const CHECK_ICON = { ok: CheckCircle2, warn: AlertTriangle, error: XCircle };
const CHECK_TONE = { ok: 'text-ok', warn: 'text-warn', error: 'text-bad' };

export const CheckList = ({ checks, className }: { checks: Check[]; className?: string }) =>
  checks.length ? (
    <ul className={cn('space-y-1', className)}>
      {checks.map((c, i) => {
        const Icon = CHECK_ICON[c.level];
        return (
          <li key={i} className={cn('flex items-start gap-1.5 text-[12.5px] font-medium leading-snug', CHECK_TONE[c.level])}>
            <Icon className="mt-px size-3.5 shrink-0" />
            {c.text}
          </li>
        );
      })}
    </ul>
  ) : null;

/** Label row (with optional counter and actions), the control, a hint and live checks. */
export const Field = ({ label, icon, counter, actions, hint, checks, children }: { label: ReactNode; icon?: ReactNode; counter?: { value: number; max?: number }; actions?: ReactNode; hint?: ReactNode; checks?: Check[]; children: ReactNode }) => {
  const over = counter?.max && counter.value > counter.max;
  const pct = counter?.max ? Math.min(100, (counter.value / counter.max) * 100) : 0;
  return (
    <div className="space-y-1.5">
      <div className="flex min-h-7 items-center justify-between gap-3">
        <label className="flex items-center gap-1.5 text-[13px] font-semibold text-fg">
          {icon && <span className="text-slate">{icon}</span>}
          {label}
        </label>
        <div className="flex items-center gap-1.5">
          {counter && (
            <span className="flex items-center gap-2">
              {counter.max && (
                <span className="h-1.5 w-14 overflow-hidden rounded-full bg-sunken">
                  <span className={cn('block h-full rounded-full', over ? 'bg-bad' : pct > 85 ? 'bg-warn' : 'bg-slate')} style={{ width: `${pct}%` }} />
                </span>
              )}
              <span className={cn('text-[12px] tabular-nums', over ? 'font-semibold text-bad' : 'text-faint')}>
                {counter.value.toLocaleString()}
                {counter.max ? ` / ${counter.max.toLocaleString()}` : ''}
              </span>
            </span>
          )}
          {actions}
        </div>
      </div>
      {children}
      {hint && (
        <p className="flex items-start gap-1.5 text-[12.5px] leading-snug text-muted">
          <Info className="mt-0.5 size-3.5 shrink-0 text-slate" />
          <span>{hint}</span>
        </p>
      )}
      {checks && <CheckList checks={checks} />}
    </div>
  );
};

export const Spinner = ({ className }: { className?: string }) => <Loader2 className={cn('size-4 animate-spin', className)} />;

export const EmptyState = ({ icon, title, children, action }: { icon: ReactNode; title: string; children?: ReactNode; action?: ReactNode }) => (
  <div className="flex flex-col items-center justify-center rounded-3xl bg-surface/70 px-6 py-16 text-center shadow-card">
    <IconTile tone="coral" size="lg">
      {icon}
    </IconTile>
    <h3 className="mt-4 text-[16px] font-semibold">{title}</h3>
    {children && <p className="mt-1.5 max-w-md text-[13.5px] leading-relaxed text-muted">{children}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export const Card = ({ className, children }: { className?: string; children: ReactNode }) => <div className={cn('rounded-3xl border border-white/70 bg-surface shadow-card dark:border-white/[0.04]', className)}>{children}</div>;

// ---------- Tooltip (portal, kept inside the window) ----------
export function Tooltip({ text, children, side = 'top' }: { text: ReactNode; children: ReactElement; side?: 'top' | 'bottom' }) {
  const ref = useRef<HTMLSpanElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ left: number; top: number; below: boolean } | null>(null);
  const timer = useRef<number>(0);

  useLayoutEffect(() => {
    if (!open || !ref.current || !tip.current) return;
    const r = ref.current.getBoundingClientRect();
    const t = tip.current.getBoundingClientRect();
    const below = side === 'bottom' || r.top - t.height - 8 < 4;
    const left = Math.max(8, Math.min(window.innerWidth - t.width - 8, r.left + r.width / 2 - t.width / 2));
    setPos({ left, top: below ? r.bottom + 8 : r.top - t.height - 8, below });
  }, [open, side, text]);

  if (!text) return children;
  return (
    <span
      ref={ref}
      className="inline-flex"
      onMouseEnter={() => (timer.current = window.setTimeout(() => setOpen(true), 250))}
      onMouseLeave={() => (clearTimeout(timer.current), setOpen(false), setPos(null))}
      onFocus={() => setOpen(true)}
      onBlur={() => (setOpen(false), setPos(null))}
    >
      {children}
      {open &&
        createPortal(
          <div
            ref={tip}
            role="tooltip"
            style={{ left: pos?.left ?? -9999, top: pos?.top ?? -9999 }}
            className="animate-fade-in pointer-events-none fixed z-[200] max-w-72 rounded-xl bg-navy px-3 py-2 text-[12.5px] font-medium leading-snug text-white shadow-clay-btn dark:bg-raised dark:ring-1 dark:ring-line"
          >
            {text}
          </div>,
          document.body,
        )}
    </span>
  );
}

// ---------- Dropdown menu ----------
export function Menu({ trigger, items, align = 'end' }: { trigger: ReactElement<{ onClick?: () => void }>; items: { icon: ReactNode; label: string; description?: string; onSelect: () => void; tone?: Tone }[]; align?: 'start' | 'end' }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    addEventListener('mousedown', close);
    addEventListener('keydown', esc);
    return () => (removeEventListener('mousedown', close), removeEventListener('keydown', esc));
  }, [open]);
  return (
    <div ref={box} className="relative">
      {isValidElement(trigger) && cloneElement(trigger, { onClick: () => setOpen((o) => !o) })}
      {open && (
        <div className={cn('animate-pop-in absolute top-full z-40 mt-2 w-80 overflow-hidden rounded-2xl bg-raised p-2 shadow-pop', align === 'end' ? 'right-0' : 'left-0')}>
          {items.map((it) => (
            <button
              key={it.label}
              onClick={() => (setOpen(false), it.onSelect())}
              className="flex w-full items-start gap-3 rounded-xl px-2.5 py-2.5 text-left transition-all hover:bg-surface hover:shadow-clay-sm"
            >
              <IconTile tone={it.tone ?? 'navy'} size="sm">
                {it.icon}
              </IconTile>
              <span className="min-w-0">
                <span className="block text-[13.5px] font-semibold">{it.label}</span>
                {it.description && <span className="mt-0.5 block text-[12.5px] leading-snug text-muted">{it.description}</span>}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------- Dialog ----------
export function Dialog({ title, subtitle, icon, onClose, footer, width = 'max-w-3xl', children }: { title: string; subtitle?: string; icon?: ReactNode; onClose: () => void; footer?: ReactNode; width?: string; children: ReactNode }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => (removeEventListener('keydown', esc), void (document.body.style.overflow = ''));
  }, [onClose]);
  return createPortal(
    <div className="fixed inset-0 z-50 grid place-items-center p-6">
      <div className="animate-fade-in absolute inset-0 bg-navy/55 backdrop-blur-[3px] dark:bg-black/60" onClick={onClose} />
      <div className={cn('animate-pop-in relative flex max-h-full w-full flex-col overflow-hidden rounded-3xl bg-canvas shadow-pop', width)}>
        <div className="relative z-10 flex items-center gap-3 bg-surface px-6 py-4 shadow-[0_6px_14px_-10px_rgb(35_49_74/0.35)]">
          {icon}
          <div className="min-w-0 flex-1">
            <h2 className="text-[16px] font-semibold tracking-tight">{title}</h2>
            {subtitle && <p className="text-[13px] text-muted">{subtitle}</p>}
          </div>
          <IconButton label="Close" onClick={onClose}>
            <X className="size-4" />
          </IconButton>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer && <div className="relative z-10 flex items-center gap-3 bg-surface px-6 py-4 shadow-[0_-6px_14px_-10px_rgb(35_49_74/0.35)]">{footer}</div>}
      </div>
    </div>,
    document.body,
  );
}
