import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { VERIFIED_COMPANY } from '../../utils/constants';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export function ContactInfoCard({ settings }) {
  const phone = settings?.phone;
  const email = settings?.email;
  const whatsapp = settings?.whatsapp_number;
  const whatsappUrl = buildWhatsAppUrl(whatsapp, settings?.whatsapp_default_message?.value);

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-card">
      <h2 className="text-lg font-bold text-navy">{VERIFIED_COMPANY.name}</h2>
      <p className="mt-1 text-sm text-ink-secondary">{VERIFIED_COMPANY.businessType}</p>

      <dl className="mt-6 space-y-5 text-sm">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-navy/5 text-navy">
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-steel">Address</dt>
            <dd className="mt-0.5 font-medium text-navy">{VERIFIED_COMPANY.address}</dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-navy/5 text-navy">
            <Phone className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-steel">Telephone</dt>
            <dd className="mt-0.5">
              {phone?.is_verified && phone.value ? (
                <span className="flex flex-wrap gap-x-1.5 font-medium text-navy">
                  {phone.value.split('/').map((num, idx, arr) => {
                    const trimmed = num.trim();
                    const dial = trimmed.replace(/[^+\d]/g, '');
                    return (
                      <span key={trimmed} className="inline-flex items-center gap-1.5">
                        <a href={`tel:${dial}`} className="hover:text-steel">
                          {trimmed}
                        </a>
                        {idx < arr.length - 1 && <span aria-hidden="true">/</span>}
                      </span>
                    );
                  })}
                </span>
              ) : (
                <span className="text-ink-muted">[Configuration placeholder — pending verification]</span>
              )}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-navy/5 text-navy">
            <Mail className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-steel">Email</dt>
            <dd className="mt-0.5">
              {email?.is_verified && email.value ? (
                <a href={`mailto:${email.value}`} className="font-medium text-navy hover:text-steel">
                  {email.value}
                </a>
              ) : (
                <span className="text-ink-muted">[Configuration placeholder — pending verification]</span>
              )}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-navy/5 text-navy">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-steel">WhatsApp</dt>
            <dd className="mt-0.5">
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:text-emerald-800"
                >
                  Open WhatsApp Business Chat
                </a>
              ) : (
                <span className="text-ink-muted">
                  [Pending verified WhatsApp number — no placeholder link published]
                </span>
              )}
            </dd>
          </div>
        </div>
      </dl>
    </div>
  );
}
