import { ArrowRight, Cog, Package, Droplets, MapPin } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { VERIFIED_COMPANY } from '../../utils/constants';

const SUPPLY_DIVISIONS = [
  {
    icon: Cog,
    count: '7 Categories',
    title: 'Textile Machinery Spare Parts',
    items: 'Blow Room · Carding · Drawing · Comber · Simplex · Ring Frames · Winding',
  },
  {
    icon: Package,
    count: '2 Categories',
    title: 'Industrial Packaging Supplies',
    items: 'Polythene Covers · HDPE/PP Sacks',
  },
  {
    icon: Droplets,
    count: '1 Category',
    title: 'Adhesive Products',
    items: 'Polygrip Adhesives',
  },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="hero-grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 top-0 h-full w-1/2 bg-gradient-to-l from-steel/30 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Primary Value Proposition */}
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200">
              <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              Mahe, Kerala, India · B2B Industrial Supply
            </p>

            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Textile Machinery Spares &amp; Industrial Supplies
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {VERIFIED_COMPANY.name} supplies textile machinery spare parts, industrial
              packaging, and adhesive products. Browse our listed items and contact us directly
              for enquiries.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button to="/products" variant="accent" size="lg">
                View Available Items
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="outline-light" size="lg">
                Contact Details
              </Button>
            </div>
          </div>

          {/* Right Column: Factual Supply Scope Panel (SRS Section 3.1) */}
          <div className="lg:col-span-5">
            <div className="rounded-lg border border-white/15 bg-navy-dark/70 p-6 backdrop-blur-sm sm:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                  Initial Catalogue Scope
                </h2>
                <span className="text-xs font-medium text-slate-300">10 Categories</span>
              </div>

              <div className="mt-5 space-y-4">
                {SUPPLY_DIVISIONS.map((div) => {
                  const Icon = div.icon;
                  return (
                    <div
                      key={div.title}
                      className="flex items-start gap-3.5 rounded-md border border-white/10 bg-white/[0.03] p-3.5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-steel/40 text-gold">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h3 className="text-sm font-semibold text-white">{div.title}</h3>
                          <span className="text-[11px] font-medium text-gold">{div.count}</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">{div.items}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-4 text-[11px] text-slate-400">
                For further details on any item, please reach us using our contact details.
              </p>
            </div>
          </div>
        </div>
      </Container>

      <div className="h-1 w-full bg-gradient-to-r from-gold via-gold/70 to-steel" aria-hidden="true" />
    </section>
  );
}
