import { ArrowRight, Building2, MapPin, Users, ClipboardList } from 'lucide-react';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { VERIFIED_COMPANY } from '../../utils/constants';

const COMPANY_FACTS = [
  {
    icon: Building2,
    label: 'Business Focus',
    value: 'Textile machinery spares and industrial supplies',
  },
  {
    icon: Users,
    label: 'Customers Served',
    value: 'Textile mills, manufacturers and industrial buyers',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: VERIFIED_COMPANY.address,
  },
  {
    icon: ClipboardList,
    label: 'Further Enquiries',
    value: 'Contact us directly using the details on our Contact page',
  },
];

export function CompanyIntro() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Company Introduction"
              title="Textile Spares & Industrial Supplies in Mahe, Kerala"
              subtitle="Dramps Texspare Mfg Co. supplies core spinning machinery spare parts, industrial packaging supplies, and adhesive products to textile mills, manufacturers, and industrial buyers. Reach out directly via our contact details for any further enquiry."
            />
            <div className="mt-7">
              <Button to="/about" variant="outline">
                About Dramps Texspare
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <dl className="grid gap-4 sm:grid-cols-2">
              {COMPANY_FACTS.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className="rounded-lg border border-slate-200 bg-surface-muted/70 p-5"
                  >
                    <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-steel">
                      <Icon className="h-4 w-4 text-navy" aria-hidden="true" />
                      {fact.label}
                    </dt>
                    <dd className="mt-2 text-sm font-medium leading-relaxed text-navy">
                      {fact.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
