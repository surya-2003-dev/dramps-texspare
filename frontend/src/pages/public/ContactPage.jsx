import { Helmet } from 'react-helmet-async';
import { useOutletContext } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { Container } from '../../components/common/Container';
import { Breadcrumbs } from '../../components/layout/Breadcrumbs';
import { ContactInfoCard } from '../../components/enquiry/ContactInfoCard';
import { VERIFIED_COMPANY } from '../../utils/constants';

export function ContactPage() {
  const { settings } = useOutletContext() || {};
  const mapUrl = settings?.map_embed_url?.is_verified ? settings.map_embed_url.value : null;

  return (
    <>
      <Helmet>
        <title>Contact Us | Dramps Texspare Mfg Co.</title>
        <meta
          name="description"
          content="Contact Dramps Texspare Mfg Co., 771 Choodikotta, Mahe – 673310, Kerala, India for further enquiries about our textile machinery spares and industrial supplies."
        />
      </Helmet>

      {/* Header Band */}
      <section className="border-b border-slate-200 bg-navy text-white">
        <Container className="py-10 sm:py-12">
          <div className="mb-4 [&_a]:text-slate-300 [&_a:hover]:text-white [&_li>span]:text-gold [&_svg]:text-slate-400">
            <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            Contact Us
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            For availability, pricing, or any further enquiry regarding our listed items, please
            reach out directly using the contact details below.
          </p>
        </Container>
      </section>

      <section className="bg-surface-muted/40 py-12 lg:py-16">
        <Container className="max-w-5xl">
          <div className="grid gap-8 md:grid-cols-2 md:items-stretch">
            <ContactInfoCard settings={settings} />

            <div className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-card">
              <div className="border-b border-slate-200 bg-surface-muted px-5 py-3">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-navy">
                  Location Map
                </h2>
              </div>
              {mapUrl ? (
                <iframe
                  title="Dramps Texspare Mfg Co. location map"
                  src={mapUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="min-h-[260px] w-full flex-1 border-0"
                  allowFullScreen
                />
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface-muted text-steel">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="mt-3 text-sm font-semibold text-navy">{VERIFIED_COMPANY.address}</p>
                  <p className="mt-1.5 text-xs text-ink-muted">
                    Interactive map embed will be enabled once the exact map location pin is
                    confirmed.
                  </p>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
