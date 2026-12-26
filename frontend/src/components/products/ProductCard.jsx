import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Badge } from '../common/Badge';
import { PlaceholderFrame } from '../common/PlaceholderFrame';

/**
 * Reusable B2B product card (SRS FR-03).
 * Explicitly omits pricing — customers request quotations.
 */
export function ProductCard({ product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-card transition-all duration-150 hover:-translate-y-0.5 hover:border-steel/40 hover:shadow-card-hover">
      <Link to={`/products/${product.slug}`} className="block bg-surface-muted p-3">
        {product.image_path ? (
          <img
            src={product.image_path}
            alt={product.name}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-md object-cover"
          />
        ) : (
          <PlaceholderFrame label="Product photo pending" compact />
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        {product.category_name && (
          <div className="mb-2">
            <Badge variant="steel">{product.category_name}</Badge>
          </div>
        )}
        <h3 className="text-base font-semibold text-navy group-hover:text-steel">
          <Link to={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        {(product.short_description || product.description) && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
            {product.short_description || product.description}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-steel"
          >
            View Details
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to={`/contact?product=${encodeURIComponent(product.slug)}`}
            className="text-xs font-semibold uppercase tracking-wide text-steel hover:text-navy"
          >
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );
}
