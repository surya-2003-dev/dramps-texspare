import { ArrowRight, MapPin } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { VERIFIED_COMPANY } from '../../utils/constants';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="hero-grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 top-0 h-full w-1/2 bg-gradient-to-l from-steel/30 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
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
      </Container>

      <div className="h-1 w-full bg-gradient-to-r from-gold via-gold/70 to-steel" aria-hidden="true" />
    </section>
  );
}
