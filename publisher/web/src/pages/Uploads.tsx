import { UploadCloud } from 'lucide-react';
import { EmptyState } from '../components/ui.tsx';

export function UploadsPage() {
  return (
    <div className="mx-auto max-w-[920px] px-10 pb-24 pt-9">
      <div className="mb-1.5 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-coral-ink">
        <UploadCloud className="size-3.5" /> Activity
      </div>
      <h1 className="text-[28px] font-semibold tracking-tight">Uploads</h1>
      <p className="mt-1 text-[14px] text-muted">Running uploads with live progress, and the history of everything you’ve published.</p>
      <div className="mt-8">
        <EmptyState icon={<UploadCloud className="size-5" />} title="No uploads yet">
          Once a channel is connected, uploads show here with live progress, then their YouTube link and processing status.
        </EmptyState>
      </div>
    </div>
  );
}
