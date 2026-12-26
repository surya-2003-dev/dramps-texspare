import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

/**
 * FR-07 WhatsApp Integration:
 * Opens WhatsApp ONLY when a verified business number is configured.
 * Never publishes a placeholder phone number as a real contact link.
 */
export function WhatsAppButton({
  whatsappSetting,
  message,
  label = 'Chat on WhatsApp',
  variant = 'button',
  className = '',
}) {
  const href = buildWhatsAppUrl(whatsappSetting, message);

  if (variant === 'floating') {
    if (!href) {
      return null; // Never show a dead/fake floating WhatsApp link.
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className={`fixed bottom-5 right-5 z-30 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#15803D] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-[1.02] hover:bg-[#166534] ${className}`}
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">{label}</span>
      </a>
    );
  }

  if (!href) {
    return (
      <div
        className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/25 bg-white/10 px-4 py-2.5 text-sm text-slate-200 ${className}`}
        role="note"
      >
        <MessageCircle className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
        <span>WhatsApp contact — pending verified number</span>
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/35 bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/20 ${className}`}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}
