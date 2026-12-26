import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useOutletContext, useParams } from 'react-router-dom';
import { ArrowLeft, FileText, PackageX } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { Badge } from '../../components/common/Badge';
import { Button } from '../../components/common/Button';
import { EmptyState } from '../../components/common/EmptyState';
import { PlaceholderFrame } from '../../components/common/PlaceholderFrame';
import { Breadcrumbs } from '../../components/layout/Breadcrumbs';
import { WhatsAppButton } from '../../components/layout/WhatsAppButton';
import { SpecificationsTable } from '../../components/products/SpecificationsTable';
import { fetchProductBySlug } from '../../services/productService';

export function ProductDetailPage() {
  const { slug } = useParams();
  const { settings } = useOutletContext() || {};
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setNotFound(false);

    fetchProductBySlug(slug)
      .then((data) => {
        if (!active) return;
        if (!data) {
          setNotFound(true);
          setProduct(null);
        } else {
          setProduct(data);
        }
      })
      .catch(() => {
        if (!active) return;
        setNotFound(true);
        setProduct(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <section className="bg-white py-12">
        <Container>
          <div className="h-5 w-48 animate-pulse rounded bg-surface-subtle" />
          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            <div className="aspect-[4/3] animate-pulse rounded-lg bg-surface-muted lg:col-span-6" />
            <div className="space-y-4 lg:col-span-6">
              <div className="h-6 w-28 animate-pulse rounded bg-surface-subtle" />
              <div className="h-10 w-3/4 animate-pulse rounded bg-surface-subtle" />
              <div className="h-24 w-full animate-pulse rounded bg-surface-muted" />
              <div className="h-12 w-44 animate-pulse rounded bg-surface-subtle" />
            </div>
          </div>
        </Container>
      </section>
    );
  }

  if (notFound || !product) {
    return (
      <>
        <Helmet>
          <title>Product Not Found | Dramps Texspare Mfg Co.</title>
        </Helmet>
        <section className="bg-surface-muted/40 py-20">
          <Container className="max-w-2xl">
            <EmptyState
              icon={PackageX}
              title="Product Not Found"
              description="The requested product is unavailable or has not been published yet. Browse all categories or submit a direct enquiry."
              actions={
                <>
                  <Button to="/products" variant="primary" size="sm">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Back to Catalogue
                  </Button>
                  <Button to="/contact" variant="outline" size="sm">
                    Contact Us
                  </Button>
                </>
              }
            />
          </Container>
        </section>
      </>
    );
  }

  const whatsappMessage = `Hello Dramps Texspare Mfg Co., I would like to enquire about "${product.name}".`;

  return (
    <>
      <Helmet>
        <title>{product.name} | Dramps Texspare Mfg Co.</title>
        <meta
          name="description"
          content={
            product.short_description ||
            `${product.name} — available for B2B quotation enquiry from Dramps Texspare Mfg Co.`
          }
        />
      </Helmet>

      {/* Top Breadcrumb Bar */}
      <div className="border-b border-slate-200 bg-surface-muted/60">
        <Container className="py-4">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Products', to: '/products' },
              ...(product.category_name && product.category_slug
                ? [
                    {
                      label: product.category_name,
                      to: `/products?category=${encodeURIComponent(product.category_slug)}`,
                    },
                  ]
                : []),
              { label: product.name },
            ]}
          />
        </Container>
      </div>

      {/* Main Product Content */}
      <section className="bg-white py-10 lg:py-14">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Image / Placeholder */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-lg border border-slate-200 bg-surface-muted p-4">
                {product.image_path ? (
                  <img
                    src={product.image_path}
                    alt={product.name}
                    className="aspect-[4/3] w-full rounded-md object-cover"
                  />
                ) : (
                  <PlaceholderFrame label="Authentic product photo pending verification" />
                )}
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-6">
              {product.category_name && (
                <Link
                  to={
                    product.category_slug
                      ? `/products?category=${encodeURIComponent(product.category_slug)}`
                      : '/products'
                  }
                  className="inline-block"
                >
                  <Badge variant="steel">{product.category_name}</Badge>
                </Link>
              )}

              <h1 className="mt-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                {product.name}
              </h1>

              {product.short_description && (
                <p className="mt-3 text-base font-medium leading-relaxed text-ink-secondary">
                  {product.short_description}
                </p>
              )}

              <div className="mt-5 whitespace-pre-line text-sm leading-relaxed text-ink-secondary sm:text-base">
                {product.description}
              </div>

              <div className="mt-6 rounded-md border border-slate-200 bg-surface-muted/70 px-4 py-3 text-xs leading-relaxed text-ink-secondary">
                <strong className="font-semibold text-navy">Quotation Model:</strong> Pricing is not
                displayed online. Submit an enquiry with your required quantity and delivery
                location for a direct B2B quote.
              </div>

              {/* Actions (FR-05 & FR-07) */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button
                  to={`/contact?product=${encodeURIComponent(product.slug)}`}
                  variant="accent"
                  size="lg"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Enquire Now
                </Button>

                {settings?.whatsapp_number?.is_verified && settings.whatsapp_number.value && (
                  <WhatsAppButton
                    whatsappSetting={settings.whatsapp_number}
                    message={whatsappMessage}
                    label="WhatsApp Enquiry"
                    className="!border-navy/25 !bg-navy !text-white hover:!bg-navy-light"
                  />
                )}
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-steel hover:text-navy"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back to all products
                </Link>
              </div>
            </div>
          </div>

          {/* Conditional Verified Technical Specifications (FR-05) */}
          <SpecificationsTable specifications={product.specifications} />
        </Container>
      </section>
    </>
  );
}
