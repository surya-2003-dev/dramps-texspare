/**
 * Build a WhatsApp deep link strictly from a verified business number (FR-07).
 * Returns null if the number is missing or unverified so placeholder numbers
 * are never published as real contact links.
 */
export function buildWhatsAppUrl(whatsappSetting, message) {
  if (!whatsappSetting?.is_verified || !whatsappSetting?.value) {
    return null;
  }
  const digits = String(whatsappSetting.value).replace(/\D/g, '');
  if (digits.length < 10) {
    return null;
  }
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${text}`;
}
