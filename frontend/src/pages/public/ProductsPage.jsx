import { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { Breadcrumbs } from '../../components/layout/Breadcrumbs';
import { SearchBar } from '../../components/products/SearchBar';
import { fetchCategories } from '../../services/categoryService';
import { SRS_CATEGORIES_FALLBACK } from '../../utils/constants';

/**
 * Simple, clean list of names (Blow Room, Carding, Drawing, Comber, Simplex, etc.)
 * sourced directly from the live Categories managed in /admin/categories.
 */
export function ProductsPage() {
  const [categories, setCategories] = useState(SRS_CATEGORIES_FALLBACK);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    let active = true;
    fetchCategories()
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setCategories(data);
        }
      })
      .catch(() => {
        // Fallback to SRS Section 3.1 list if API is unreachable.
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter((c) => (c.name || '').toLowerCase().includes(q));
  }, [categories, search]);

  return (
    <>
      <Helmet>
        <title>Products | Dramps Texspare Mfg Co.</title>
        <meta
          name="description"
          content="List of textile machinery spares, industrial packaging supplies, and adhesive products available at Dramps Texspare Mfg Co., Mahe, Kerala."
        />
      </Helmet>

      {/* Header Band */}
      <section className="border-b border-slate-200 bg-navy text-white">
        <Container className="py-10 sm:py-12">
          <div className="mb-4 [&_a]:text-slate-300 [&_a:hover]:text-white [&_li>span]:text-gold [&_svg]:text-slate-400">
            <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Products' }]} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            Products
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            Items available at Dramps Texspare Mfg Co. For further enquiries, please{' '}
            <Link
              to="/contact"
              className="font-semibold text-gold underline underline-offset-4 hover:text-white"
            >
              contact us directly
            </Link>
            .
          </p>
        </Container>
      </section>

      <section className="bg-surface-muted/40 py-10 lg:py-14">
        <Container className="max-w-4xl">
          <div className="mb-6">
            <SearchBar
              value={search}
              onChange={setSearch}
              onClear={() => setSearch('')}
              placeholder="Filter list by name..."
            />
          </div>

          <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-card">
            <div className="flex items-center justify-between border-b border-slate-200 bg-surface-muted px-6 py-3.5">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Available Items
              </h2>
              <span className="text-xs font-medium text-ink-muted">
                {loading ? 'Loading…' : `${filtered.length} listed`}
              </span>
            </div>

            {loading ? (
              <div className="space-y-2 p-6">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div key={idx} className="h-10 animate-pulse rounded bg-surface-muted" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="px-6 py-10 text-center text-sm text-ink-muted">
                No names match &ldquo;{search}&rdquo;.
              </div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {filtered.map((item, idx) => (
                  <li
                    key={item.slug || item.id}
                    className="flex items-center justify-between gap-4 px-6 py-4"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs font-semibold text-steel">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-base font-semibold text-navy">{item.name}</span>
                    </div>
                    {item.scope_group && (
                      <span className="hidden text-xs text-ink-muted sm:inline">
                        {item.scope_group}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-lg bg-navy px-6 py-5 text-white sm:flex-row sm:items-center">
            <p className="text-sm text-slate-200">
              For pricing, availability, or any further enquiry, please contact us directly.
            </p>
            <Button to="/contact" variant="accent" size="sm" className="shrink-0">
              Contact Us
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
