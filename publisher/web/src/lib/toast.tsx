import { useEffect, useState } from 'react';
import { CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';

type Kind = 'ok' | 'warn' | 'error';
interface Toast { id: number; text: string; kind: Kind }

let listeners: ((t: Toast[]) => void)[] = [];
let toasts: Toast[] = [];
let nextId = 1;

export function toast(text: string, kind: Kind = 'ok') {
  const t = { id: nextId++, text, kind };
  toasts = [...toasts, t];
  listeners.forEach((l) => l(toasts));
  setTimeout(() => {
    toasts = toasts.filter((x) => x.id !== t.id);
    listeners.forEach((l) => l(toasts));
  }, 2600);
}

export async function copyText(text: string, label: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast(`${label} copied`);
  } catch {
    toast('Could not copy to the clipboard', 'error');
  }
}

const ICON = { ok: CheckCircle2, warn: AlertTriangle, error: XCircle };
const TONE = { ok: 'text-ok', warn: 'text-warn', error: 'text-bad' };

export function Toaster() {
  const [list, setList] = useState<Toast[]>([]);
  useEffect(() => {
    listeners.push(setList);
    return () => void (listeners = listeners.filter((l) => l !== setList));
  }, []);
  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-[100] flex -translate-x-1/2 flex-col items-center gap-2">
      {list.map((t) => {
        const Icon = ICON[t.kind];
        return (
          <div key={t.id} className="animate-toast flex items-center gap-2 rounded-xl border border-line bg-raised px-4 py-2.5 text-[13px] font-medium shadow-pop">
            <Icon className={`size-4 ${TONE[t.kind]}`} />
            {t.text}
          </div>
        );
      })}
    </div>
  );
}
