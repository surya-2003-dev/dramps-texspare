import { Helmet } from 'react-helmet-async';
import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight, Cog, Package, Droplets, MapPin, Building2, Users, ClipboardList } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { SectionHeading } from '../../components/common/SectionHeading';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { Breadcrumbs } from '../../components/layout/Breadcrumbs';
import { WhyChooseUs } from '../../components/home/WhyChooseUs';
import { EnquiryCTA } from '../../components/home/EnquiryCTA';
import { VERIFIED_COMPANY } from '../../utils/constants';

// Strictly aligned with SRS Section 1.2 & Section 3.1 — zero invented history, years, certifications, or client claims.
const SUPPLY_GROUPS = [
  {
    icon: Cog,
    title: 'Textile Machinery Spare Parts',
    description:
      'Spare parts organized across core spinning preparatory, ring frame, and winding departments.',
    categories: [
      { code: 'CAT01', name: 'Blow Room', slug: 'blow-room' },
      { code: 'CAT02', name: 'Carding', slug: 'carding' },
      { code: 'CAT03', name: 'Drawing', slug: 'drawing' },
      { code: 'CAT04', name: 'Comber', slug: 'comber' },
      { code: 'CAT05', name: 'Simplex', slug: 'simplex' },
      { code: 'CAT06', name: 'Ring Frames', slug: 'ring-frames' },
      { code: 'CAT07', name: 'Winding', slug: 'winding' },
    ],
  },
  {
    icon: Package,
    title: 'Industrial Packaging Supplies',
    description:
      'Industrial packaging categories supporting textile and manufacturing operations.',
    categories: [
      { code: 'CAT08', name: 'Polythene Covers', slug: 'polythene-covers' },
      { code: 'CAT09', name: 'HDPE/PP Sacks', slug: 'hdpe-pp-sacks' },
    ],
  },
  {
    icon: Droplets,
    title: 'Adhesive Products',
    description: 'Adhesive supply category listed within our initial B2B catalogue scope.',
    categories: [{ code: 'CAT10', name: 'Polygrip Adhesives', slug: 'polygrip-adhesives' }],
  },
];

const PROFILE_ITEMS = [
  { icon: Building2, label: 'Business Name', value: VERIFIED_COMPANY.name },
  { icon: Cog, label: 'Business Type', value: VERIFIED_COMPANY.businessType },
  { icon: Users, label: 'Target Customers', value: VERIFIED_COMPANY.targetCustomers },
  { icon: MapPin, label: 'Location', value: VERIFIED_COMPANY.address },
  { icon: ClipboardList, label: 'Enquiries', value: 'Contact us directly using our contact details' },
];

export function AboutPage() {
  const { settings } = useOutletContext() || {};

  return (
    <>
      <Helmet>
        <title>About Us | Dramps Texspare Mfg Co.</title>
        <meta
          name="description"
          content="Learn about Dramps Texspare Mfg Co., based in Mahe, Kerala — B2B supplier of textile machinery spares, industrial packaging supplies, and Polygrip adhesives."
        />
      </Helmet>

      {/* Header Band */}
      <section className="border-b border-slate-200 bg-navy text-white">
        <Container className="py-10 sm:py-12">
          <div className="mb-4 [&_a]:text-slate-300 [&_a:hover]:text-white [&_li>span]:text-gold [&_svg]:text-slate-400">
            <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            About {VERIFIED_COMPANY.name}
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            B2B supplier of textile machinery spares and industrial supplies serving textile
            mills, manufacturers, and industrial buyers from Mahe, Kerala, India.
          </p>
        </Container>
      </section>

      {/* Company Overview & Profile */}
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Company Overview"
                title="Focused on Clear B2B Supply & Direct Contact"
              />
              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-secondary">
                <p>
                  {VERIFIED_COMPANY.name} operates as a business-to-business supplier specializing
                  in textile machinery spares and industrial supplies. Based in Mahe, Kerala, our
                  website gives textile mills, manufacturers, and industrial buyers a clear list of
                  the items we deal in.
                </p>
                <p>
                  For pricing, availability, or any further enquiry about our listed items, please
                  reach out directly using the contact details provided on our Contact Us page.
                </p>
              </div>

              <div className="mt-6 rounded-md border border-dashed border-slate-300 bg-surface-muted/60 px-4 py-3 text-xs leading-relaxed text-ink-muted">
                Additional company background, founding details, and approved business statements
                will be added here once supplied and verified by {VERIFIED_COMPANY.name}.
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button to="/products" variant="primary">
                  Explore Product Catalogue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/contact" variant="outline">
                  Contact Our Team
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg border border-slate-200 bg-surface-muted/70 p-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-steel">
                  Business Profile
                </h2>
                <dl className="mt-5 divide-y divide-slate-200">
                  {PROFILE_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-navy" aria-hidden="true" />
                        <div>
                          <dt className="text-xs font-semibold text-steel">{item.label}</dt>
                          <dd className="mt-0.5 text-sm font-medium text-navy">{item.value}</dd>
                        </div>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Product & Service Categories */}
      <section className="border-t border-slate-200 bg-surface-muted/50 py-14 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="Business Capabilities"
            title="Product & Supply Categories"
            subtitle="Our initial catalogue is organized into three primary supply groups covering ten product categories."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {SUPPLY_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="flex flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-card"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-md bg-navy text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-navy">{group.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {group.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
                    {group.categories.map((cat) => (
                      <li key={cat.code}>
                        <Link to={`/products?category=${encodeURIComponent(cat.slug)}`}>
                          <Badge
                            variant="steel"
                            className="transition-colors hover:bg-navy hover:text-white"
                          >
                            {cat.name}
                          </Badge>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <WhyChooseUs />
      <EnquiryCTA settings={settings} />
    </>
  );
}
