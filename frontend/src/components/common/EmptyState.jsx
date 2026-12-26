import { SearchX } from 'lucide-react';

export function EmptyState({
  icon: Icon = SearchX,
  title,
  description,
  actions,
  className = '',
}) {
  return (
    <div
      className={`rounded-lg border border-dashed border-slate-300 bg-surface-muted/60 px-6 py-12 text-center ${className}`}
    >
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-steel shadow-sm">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-base font-semibold text-navy">{title}</h3>
      {description && (
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-secondary">
          {description}
        </p>
      )}
      {actions && (
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">{actions}</div>
      )}
    </div>
  );
}
