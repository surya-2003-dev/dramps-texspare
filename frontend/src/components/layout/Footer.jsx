import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import { Container } from '../common/Container';
import { BrandLogo } from './BrandLogo';
import { NAV_LINKS, VERIFIED_COMPANY } from '../../utils/constants';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export function Footer({ settings }) {
  const year = new Date().getFullYear();
  const phone = settings?.phone;
  const email = settings?.email;
  const whatsapp = settings?.whatsapp_number;
  const whatsappUrl = buildWhatsAppUrl(whatsapp, settings?.whatsapp_default_message?.value);

  return (
    <footer className="bg-navy-dark text-slate-200">
      <Container className="py-12 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Verified Location */}
          <div className="lg:col-span-1">
            <BrandLogo inverted showSubnote />
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {VERIFIED_COMPANY.businessType}. Serving textile mills, manufacturers and
              industrial buyers. Contact us directly for any item details.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Scope */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              Catalogue Scope
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/products?category=blow-room"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Blow Room &amp; Preparatory Spares
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=ring-frames"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Ring Frames &amp; Winding
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=polythene-covers"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Polythene Covers
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=hdpe-pp-sacks"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  HDPE/PP Sacks
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=polygrip-adhesives"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Polygrip Adhesives
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information (Verified vs Placeholders per FR-09 / Section 15) */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="text-slate-200">{VERIFIED_COMPANY.address}</span>
              </li>

              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {phone?.is_verified && phone.value ? (
                  <span className="flex flex-wrap gap-x-1.5 text-slate-200">
                    {phone.value.split('/').map((num, idx, arr) => {
                      const trimmed = num.trim();
                      const dial = trimmed.replace(/[^+\d]/g, '');
                      return (
                        <span key={trimmed} className="inline-flex items-center gap-1.5">
                          <a href={`tel:${dial}`} className="hover:text-white">
                            {trimmed}
                          </a>
                          {idx < arr.length - 1 && <span aria-hidden="true">/</span>}
                        </span>
                      );
                    })}
                  </span>
                ) : (
                  <span className="text-slate-400">
                    Telephone: <em className="not-italic text-xs">[Pending verification]</em>
                  </span>
                )}
              </li>

              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {email?.is_verified && email.value ? (
                  <a href={`mailto:${email.value}`} className="text-slate-200 hover:text-white">
                    {email.value}
                  </a>
                ) : (
                  <span className="text-slate-400">
                    Email: <em className="not-italic text-xs">[Pending verification]</em>
                  </span>
                )}
              </li>

              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-200 hover:text-white"
                  >
                    WhatsApp Business
                  </a>
                ) : (
                  <span className="text-slate-400">
                    WhatsApp: <em className="not-italic text-xs">[Pending verification]</em>
                  </span>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {year} {VERIFIED_COMPANY.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              B2B Industrial Supplies
            </span>
            <Link to="/admin" className="text-slate-400 transition-colors hover:text-white">
              Admin
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
