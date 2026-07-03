import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { submitForm, validatePropertyInquiry } from '../lib/submissions';

interface Props {
  propertyId: number;
  propertyTitle: string;
}

export default function PropertyEnquiryForm({ propertyId, propertyTitle }: Props) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validatePropertyInquiry(form);
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitError('');
    setLoading(true);
    try {
      await submitForm('property_inquiry', {
        ...form,
        propertyId,
        propertyTitle,
      });
      setSubmitted(true);
    } catch {
      setSubmitError('Unable to send your enquiry. Please call or WhatsApp us directly.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-8 bg-emerald-50 rounded-xl border border-emerald-100">
        <CheckCircle size={32} className="text-emerald-500 mx-auto mb-3" />
        <p className="font-semibold text-[#0A2342] mb-1">Enquiry Sent!</p>
        <p className="text-gray-500 text-sm mb-4">We will contact you about {propertyTitle} shortly.</p>
        <button
          type="button"
          className="text-sm font-semibold text-[#D4AF37] hover:text-[#0A2342]"
          onClick={() => {
            setSubmitted(false);
            setForm({ name: '', phone: '', email: '', message: '' });
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <h3 className="font-poppins font-bold text-[#0A2342] text-base">Send an Enquiry</h3>
      {submitError && (
        <p className="text-red-500 text-sm bg-red-50 p-3 rounded-lg" role="alert">{submitError}</p>
      )}
      <div>
        <label htmlFor="enquiry-name" className="block text-sm font-semibold text-[#0A2342] mb-1">
          Full Name <span className="text-red-400">*</span>
        </label>
        <input
          id="enquiry-name"
          className="input-field"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          aria-invalid={!!errors.name}
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="enquiry-phone" className="block text-sm font-semibold text-[#0A2342] mb-1">
          Phone <span className="text-red-400">*</span>
        </label>
        <input
          id="enquiry-phone"
          type="tel"
          className="input-field"
          value={form.phone}
          onChange={e => setForm({ ...form, phone: e.target.value })}
          aria-invalid={!!errors.phone}
        />
        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
      </div>
      <div>
        <label htmlFor="enquiry-email" className="block text-sm font-semibold text-[#0A2342] mb-1">Email</label>
        <input
          id="enquiry-email"
          type="email"
          className="input-field"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
          aria-invalid={!!errors.email}
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="enquiry-message" className="block text-sm font-semibold text-[#0A2342] mb-1">
          Message <span className="text-red-400">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={4}
          className="input-field resize-none"
          placeholder={`I'm interested in ${propertyTitle}...`}
          value={form.message}
          onChange={e => setForm({ ...form, message: e.target.value })}
          aria-invalid={!!errors.message}
        />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
      </div>
      <button type="submit" className="btn-gold w-full justify-center" disabled={loading}>
        {loading ? 'Sending...' : (
          <>
            <Send size={16} />
            Send Enquiry
          </>
        )}
      </button>
    </form>
  );
}
