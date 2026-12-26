import { ImageIcon } from 'lucide-react';

/**
 * Dignified placeholder frame used when authentic product/brand photography
 * has not yet been supplied (SRS Section 9.4 & Section 15).
 */
export function PlaceholderFrame({ label = 'Verified photo pending', compact = false }) {
  return (
    <div
      className={`flex w-full flex-col items-center justify-center rounded-md border border-dashed border-slate-300 bg-surface-muted text-ink-muted ${
        compact ? 'aspect-[4/3] px-3 py-4' : 'aspect-[16/10] px-4 py-8'
      }`}
    >
      <ImageIcon className="mb-2 h-6 w-6 text-steel/60" aria-hidden="true" />
      <span className="text-center text-xs font-medium text-ink-muted">{label}</span>
    </div>
  );
}
