import { useEffect, useState } from 'react';
import { CheckCircle2, AlertCircle, Send, Loader2 } from 'lucide-react';
import { Button } from '../common/Button';
import { FormField } from '../common/FormField';
import { fetchProducts } from '../../services/productService';
import { submitEnquiry } from '../../services/enquiryService';
import { validateEnquiryForm } from '../../utils/validation';

const INITIAL_VALUES = {
  customer_name: '',
  email: '',
  phone: '',
  product_id: '',
  subject: '',
  message: '',
  website: '', // honeypot field
};

function inputClass(hasError) {
  return `w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-navy placeholder:text-ink-muted transition-colors focus:outline-none focus:ring-2 focus:ring-gold/50 ${
    hasError
      ? 'border-red-500 focus:border-red-500'
      : 'border-slate-300 focus:border-steel'
  }`;
}

export function EnquiryForm({ preselectedProductSlug = '', initialSubject = '' }) {
  const [values, setValues] = useState({
    ...INITIAL_VALUES,
    subject: initialSubject,
  });
  const [products, setProducts] = useState([]);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);

  useEffect(() => {
    let active = true;
    fetchProducts({ perPage: 50 })
      .then((data) => {
        if (!active) return;
        const list = Array.isArray(data?.products) ? data.products : [];
        setProducts(list);
        if (preselectedProductSlug) {
          const match = list.find((p) => p.slug === preselectedProductSlug);
          if (match) {
            setValues((prev) => ({
              ...prev,
              product_id: String(match.id),
              subject: prev.subject || `Enquiry: ${match.name}`,
            }));
          }
        }
      })
      .catch(() => {
        // Optional dropdown — form still works without product list.
      });
    return () => {
      active = false;
    };
  }, [preselectedProductSlug]);

  function handleChange(field) {
    return (event) => {
      const nextValue = event.target.value;
      setValues((prev) => ({ ...prev, [field]: nextValue }));
      if (errors[field]) {
        setErrors((prev) => {
          const copy = { ...prev };
          delete copy[field];
          return copy;
        });
      }
      if (submitError) setSubmitError('');
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitError('');

    const clientErrors = validateEnquiryForm(values);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        customer_name: values.customer_name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        product_id: values.product_id || null,
        subject: values.subject.trim(),
        message: values.message.trim(),
        website: values.website,
      };
      const result = await submitEnquiry(payload);
      setSubmittedRecord(result?.enquiry || { id: null, status: 'New' });
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch (err) {
      if (err?.data?.errors && typeof err.data.errors === 'object') {
        setErrors(err.data.errors);
      }
      setSubmitError(err?.message || 'Unable to submit your enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedRecord) {
    return (
      <div
        role="status"
        className="rounded-lg border border-emerald-200 bg-emerald-50 p-6 text-center sm:p-8"
      >
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" aria-hidden="true" />
        <h3 className="mt-3 text-lg font-bold text-navy">Enquiry Submitted</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-secondary">
          Thank you for contacting Dramps Texspare Mfg Co. Your enquiry has been saved and will
          be reviewed by our team.
        </p>
        {submittedRecord.id && (
          <p className="mt-3 inline-block rounded-md border border-emerald-200 bg-white px-3 py-1 font-mono text-xs font-semibold text-navy">
            Reference ID: ENQ-{String(submittedRecord.id).padStart(4, '0')}
          </p>
        )}
        <div className="mt-6">
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => setSubmittedRecord(null)}
          >
            Submit Another Enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Hidden honeypot field against automated spam bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange('website')}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          id="enquiry-name"
          label="Customer Name"
          required
          error={errors.customer_name}
        >
          <input
            id="enquiry-name"
            name="customer_name"
            type="text"
            required
            autoComplete="name"
            value={values.customer_name}
            onChange={handleChange('customer_name')}
            aria-invalid={Boolean(errors.customer_name)}
            aria-describedby={errors.customer_name ? 'enquiry-name-error' : undefined}
            placeholder="Your full name or company contact"
            className={inputClass(Boolean(errors.customer_name))}
          />
        </FormField>

        <FormField id="enquiry-phone" label="Phone Number" required error={errors.phone}>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
            placeholder="e.g. +91 ..."
            className={inputClass(Boolean(errors.phone))}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="enquiry-email" label="Email Address" required error={errors.email}>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={handleChange('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
            placeholder="name@company.com"
            className={inputClass(Boolean(errors.email))}
          />
        </FormField>

        <FormField
          id="enquiry-product"
          label="Product of Interest"
          error={errors.product_id}
          hint={
            products.length === 0
              ? 'Optional — mention the product or category in your subject/message.'
              : 'Optional — select a listed product if applicable.'
          }
        >
          <select
            id="enquiry-product"
            name="product_id"
            value={values.product_id}
            onChange={handleChange('product_id')}
            disabled={products.length === 0}
            aria-invalid={Boolean(errors.product_id)}
            className={`${inputClass(Boolean(errors.product_id))} disabled:bg-surface-muted disabled:text-ink-muted`}
          >
            <option value="">
              {products.length === 0 ? 'General enquiry (no listed products yet)' : 'Select a product (optional)'}
            </option>
            {products.map((product) => (
              <option key={product.id} value={String(product.id)}>
                {product.name}
                {product.category_name ? ` — ${product.category_name}` : ''}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField id="enquiry-subject" label="Subject" required error={errors.subject}>
        <input
          id="enquiry-subject"
          name="subject"
          type="text"
          required
          value={values.subject}
          onChange={handleChange('subject')}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'enquiry-subject-error' : undefined}
          placeholder="Quotation request or product enquiry"
          className={inputClass(Boolean(errors.subject))}
        />
      </FormField>

      <FormField id="enquiry-message" label="Message" required error={errors.message}>
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={handleChange('message')}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
          placeholder="Include product details, required quantity, and any specific requirements."
          className={inputClass(Boolean(errors.message))}
        />
      </FormField>

      <div className="pt-1">
        <Button type="submit" variant="accent" size="lg" disabled={submitting} className="w-full sm:w-auto">
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit Enquiry
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
