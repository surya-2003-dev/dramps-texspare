import { useMemo, useState } from 'react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { SCOPE_GROUPS } from '../../utils/constants';

/**
 * Clean, listed-like view of category names (Blow Room, Carding, Simplex, etc.)
 * with no Explore links or sub-pages.
 */
export function CategoryGrid({ categories = [], loading = false }) {
  const [selectedScope, setSelectedScope] = useState('All Categories');

  const filtered = useMemo(() => {
    if (selectedScope === 'All Categories') return categories;
    return categories.filter(
      (cat) => (cat.scope_group || '').toLowerCase() === selectedScope.toLowerCase()
    );
  }, [categories, selectedScope]);

  return (
    <section id="categories" className="border-y border-slate-200 bg-surface-muted py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Items We Supply"
          title="Our Product List"
          subtitle="For pricing, availability, or further details on any of these items, please contact us directly."
        />

        {/* Scope Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter items by supply group"
          className="mt-8 flex flex-wrap gap-2"
        >
          {SCOPE_GROUPS.map((scope) => {
            const active = selectedScope === scope;
            return (
              <button
                key={scope}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedScope(scope)}
                className={`min-h-[40px] rounded-md border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  active
                    ? 'border-navy bg-navy text-white'
                    : 'border-slate-300 bg-white text-ink-secondary hover:border-steel hover:text-navy'
                }`}
              >
                {scope}
              </button>
            );
          })}
        </div>

        {/* Clean Listed Form */}
        {loading ? (
          <div className="mt-8 space-y-2 rounded-lg border border-slate-200 bg-white p-4">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div key={idx} className="h-11 animate-pulse rounded bg-surface-muted" />
            ))}
          </div>
        ) : (
          <div className="mt-8 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-card">
            <ul className="divide-y divide-slate-100 sm:grid sm:grid-cols-2 sm:divide-y-0">
              {filtered.map((category, index) => (
                <li
                  key={category.slug}
                  className="flex items-center justify-between gap-4 border-slate-100 px-6 py-4 sm:border-b sm:even:border-l"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-xs font-semibold text-steel">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-base font-semibold text-navy">{category.name}</span>
                  </div>
                  {category.scope_group && (
                    <span className="hidden text-xs text-ink-muted md:inline">
                      {category.scope_group}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Container>
    </section>
  );
}
