const EMAIL_REGEX = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/;
const PHONE_ALLOWED_REGEX = /^[+\d\s().-]+$/;

export function validateEnquiryForm(values) {
  const errors = {};
  const name = (values.customer_name || '').trim();
  const email = (values.email || '').trim();
  const phone = (values.phone || '').trim();
  const subject = (values.subject || '').trim();
  const message = (values.message || '').trim();

  if (name.length < 2) {
    errors.customer_name = 'Please enter your name (at least 2 characters).';
  }

  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const digits = phone.replace(/\D/g, '');
  if (!phone || !PHONE_ALLOWED_REGEX.test(phone) || digits.length < 7 || digits.length > 15) {
    errors.phone = 'Please enter a valid telephone number (7–15 digits).';
  }

  if (subject.length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  }

  if (message.length < 10) {
    errors.message = 'Please provide enquiry details (at least 10 characters).';
  }

  return errors;
}
