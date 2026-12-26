import { ArrowRight, ListChecks } from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';

/**
 * Displays ONLY listed item names (no images, descriptions, specs, or prices).
 */
export function FeaturedProducts({ products = [], loading = false }) {
  return (
    <section className="bg-white py-16 lg:py-20">
      <Container>
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Items We Supply"
            title="Selected Items List"
            subtitle="For availability, specifications, or pricing on any item, please contact us directly."
          />
          <Button to="/products" variant="outline" size="sm" className="shrink-0">
            View Full Item List
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>

        {loading ? (
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="h-12 animate-pulse rounded-md border border-slate-200 bg-surface-muted"
              />
            ))}
          </div>
        ) : products.length > 0 ? (
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <li
                key={product.id}
                className="flex items-center gap-2.5 rounded-md border border-slate-200 bg-surface-muted/50 px-4 py-3 text-sm font-medium text-navy"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                <span>{product.name}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 rounded-lg border border-dashed border-slate-300 bg-surface-muted/60 px-6 py-10 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white text-steel shadow-sm">
              <ListChecks className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-base font-semibold text-navy">
              Item List Coming Soon
            </h3>
            <p className="mx-auto mt-1.5 max-w-lg text-sm text-ink-secondary">
              Items will appear here as soon as they are added from the Admin Dashboard.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
