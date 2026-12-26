import { ArrowRight } from 'lucide-react';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { WhatsAppButton } from '../layout/WhatsAppButton';

export function EnquiryCTA({ settings }) {
  return (
    <section className="bg-navy text-white">
      <div className="h-1 w-full bg-gold" aria-hidden="true" />
      <Container className="py-14 lg:py-16">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              Further Enquiries
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Interested in Any of Our Listed Items?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200">
              Please reach out directly to Dramps Texspare Mfg Co. using our contact details for
              availability and further enquiry.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Button to="/contact" variant="accent" size="lg">
              View Contact Details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <WhatsAppButton
              whatsappSetting={settings?.whatsapp_number}
              message={settings?.whatsapp_default_message?.value}
              label="WhatsApp"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
