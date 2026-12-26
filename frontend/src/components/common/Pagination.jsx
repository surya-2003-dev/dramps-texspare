import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Pagination({ page, pages, onPageChange }) {
  if (!pages || pages <= 1) return null;

  const pageNumbers = [];
  for (let i = 1; i <= pages; i += 1) {
    pageNumbers.push(i);
  }

  return (
    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        className="inline-flex min-h-[40px] items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-navy transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50"
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        <span className="hidden sm:inline">Previous</span>
      </button>

      <div className="flex items-center gap-1">
        {pageNumbers.map((num) => {
          const active = num === page;
          return (
            <button
              key={num}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => onPageChange(num)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-md border text-sm font-semibold transition-colors ${
                active
                  ? 'border-navy bg-navy text-white'
                  : 'border-slate-300 bg-white text-ink-secondary hover:border-steel hover:text-navy'
              }`}
            >
              {num}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= pages}
        className="inline-flex min-h-[40px] items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-navy transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
}
