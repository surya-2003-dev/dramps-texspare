import { Layers, PhoneCall, Target, ShieldCheck } from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';

const HIGHLIGHTS = [
  {
    icon: Layers,
    title: 'Clear Category Organization',
    description:
      'Ten categories covering spinning preparatory spares, ring frames, winding, industrial packaging, and adhesives.',
  },
  {
    icon: PhoneCall,
    title: 'Direct Contact',
    description:
      'No forms or complicated steps — reach out directly using our listed phone, email, or WhatsApp details.',
  },
  {
    icon: Target,
    title: 'Dedicated Industrial Focus',
    description:
      'Serving textile mills, manufacturers, and industrial buyers from Mahe, Kerala.',
  },
  {
    icon: ShieldCheck,
    title: 'Verified Details Only',
    description:
      'We publish only verified contact information and the items actually supplied by the business.',
  },
];

export function WhyChooseUs() {
  return (
    <section className="border-t border-slate-200 bg-surface-muted py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Simple, Clear & Direct"
          subtitle="Know what we supply and contact us directly for further enquiries."
          align="center"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-lg border border-slate-200 bg-white p-6 shadow-card"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-navy text-gold">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
