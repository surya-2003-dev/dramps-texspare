import { RotateCcw } from 'lucide-react';

export function CategoryFilterBar({
  categories = [],
  selectedSlug = '',
  onSelect,
  hasActiveFilters = false,
  onClearFilters,
}) {
  return (
    <div className="space-y-3">
      {/* Compact select on mobile */}
      <div className="sm:hidden">
        <label htmlFor="category-filter-select" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-steel">
          Category
        </label>
        <select
          id="category-filter-select"
          value={selectedSlug}
          onChange={(e) => onSelect(e.target.value)}
          className="min-h-[44px] w-full rounded-md border border-slate-300 bg-white px-3 text-sm text-navy focus:border-steel focus:outline-none focus:ring-2 focus:ring-gold/50"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {cat.name}
              {typeof cat.product_count === 'number' && cat.product_count > 0
                ? ` (${cat.product_count})`
                : ''}
            </option>
          ))}
        </select>
      </div>

      {/* Filter pills on tablet & desktop */}
      <div className="hidden flex-wrap items-center gap-2 sm:flex" role="group" aria-label="Filter by product category">
        <button
          type="button"
          aria-pressed={selectedSlug === ''}
          onClick={() => onSelect('')}
          className={`min-h-[38px] rounded-md border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            selectedSlug === ''
              ? 'border-navy bg-navy text-white'
              : 'border-slate-300 bg-white text-ink-secondary hover:border-steel hover:text-navy'
          }`}
        >
          All Categories
        </button>

        {categories.map((cat) => {
          const active = selectedSlug === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(cat.slug)}
              className={`min-h-[38px] rounded-md border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? 'border-navy bg-navy text-white'
                  : 'border-slate-300 bg-white text-ink-secondary hover:border-steel hover:text-navy'
              }`}
            >
              {cat.name}
              {typeof cat.product_count === 'number' && cat.product_count > 0 && (
                <span className={`ml-1.5 text-[11px] ${active ? 'text-gold' : 'text-ink-muted'}`}>
                  ({cat.product_count})
                </span>
              )}
            </button>
          );
        })}
      </div>

      {hasActiveFilters && (
        <div>
          <button
            type="button"
            onClick={onClearFilters}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold text-steel transition-colors hover:bg-surface-muted hover:text-navy"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
