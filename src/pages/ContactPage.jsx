import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, Mail, Send, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SERVICES } from '../data/siteData';
import { useSEO } from '../hooks/useSEO';

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Software Product Enquiry',
  'General / Other',
];

const INITIAL_STATE = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  service: SERVICE_OPTIONS[0],
  subject: '',
  message: '',
  website: '', // Honeypot field
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s().-]{7,20}$/;

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const isDetailed =
    searchParams.get('mode') === 'detailed' || Boolean(searchParams.get('service'));

  const [form, setForm] = useState(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  useSEO({
    title: isDetailed ? "Let's Talk" : 'Contact Us',
    description:
      'Get in touch with WeJAG Technologies to discuss your website, mobile app, custom software, AI automation, or IT infrastructure project.',
    path: '/contact',
  });

  useEffect(() => {
    const preselected = searchParams.get('service');
    if (preselected) {
      setForm((prev) => ({ ...prev, service: preselected.slice(0, 120) }));
    }
  }, [searchParams]);

  const validateClient = () => {
    const errs = {};
    if (form.fullName.trim().length < 2 || form.fullName.trim().length > 100) {
      errs.fullName = 'Please enter your full name (2–100 characters).';
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (isDetailed) {
      if (form.phone.trim() && !PHONE_REGEX.test(form.phone.trim())) {
        errs.phone = 'Please enter a valid phone number.';
      }
      if (form.company.trim().length > 120) {
        errs.company = 'Company name must be 120 characters or fewer.';
      }
      if (!form.service.trim()) {
        errs.service = 'Please select a service.';
      }
      if (form.subject.trim().length < 3 || form.subject.trim().length > 160) {
        errs.subject = 'Subject must be between 3 and 160 characters.';
      }
    }
    if (form.message.trim().length < 10 || form.message.trim().length > 3000) {
      errs.message = 'Message must be between 10 and 3000 characters.';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'idle', message: '' });

    const errs = validateClient();
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setStatus({ type: 'error', message: 'Please correct the highlighted fields.' });
      return;
    }

    setStatus({ type: 'loading', message: '' });

    const payload = isDetailed
      ? { ...form, mode: 'detailed' }
      : {
          fullName: form.fullName,
          email: form.email,
          message: form.message,
          website: form.website,
          mode: 'quick',
        };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus({
          type: 'error',
          message: data.error || 'Unable to submit your enquiry. Please try again.',
        });
        return;
      }

      setStatus({
        type: 'success',
        message:
          'Thank you for contacting WeJAG Technologies. Your enquiry has been sent and a confirmation email has been dispatched to your inbox.',
      });
      setForm(INITIAL_STATE);
      setFieldErrors({});
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error while submitting the form. Please try again.',
      });
    }
  };

  return (
    <>
      <PageHeader
        badge={isDetailed ? "Let's Talk" : 'Contact Us'}
        title={
          isDetailed
            ? "Let's Talk About Your Next Digital Solution."
            : 'Get in Touch With Us.'
        }
        description={
          isDetailed
            ? 'Share your project requirements, preferred service, and contact details so our team can review your enquiry.'
            : 'Send us a quick message with your name, email, and enquiry details.'
        }
        breadcrumb={isDetailed ? "Let's Talk" : 'Contact'}
      />

      <section className="section-padding bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-bold text-[#163A50]">Start a Conversation</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#53758A]">
              Share what you are looking to build, automate, or improve. Whether it is a new
              website, custom software, mobile application, or network setup, we are ready to listen.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-[#163A50]/10 bg-[#EAF1F5]/55 p-5">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-[#FFA51F]" aria-hidden="true" />
                  <h3 className="font-bold text-[#163A50]">Direct Enquiry</h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#53758A]">
                  Submissions from this form are sent directly to our team and trigger an automatic
                  acknowledgement email to your address.
                </p>
              </div>

              <div className="rounded-2xl border border-[#163A50]/10 bg-[#EAF1F5]/55 p-5">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-[#163A50]" aria-hidden="true" />
                  <h3 className="font-bold text-[#163A50]">Privacy &amp; Security</h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#53758A]">
                  Your enquiry details are transmitted securely to handle your request and are not
                  stored in a public database.
                </p>
              </div>

              {!isDetailed ? (
                <p className="pt-2 text-xs text-[#53758A]">
                  Have a detailed project brief?{' '}
                  <Link
                    to="/contact?mode=detailed"
                    className="font-semibold text-[#163A50] underline decoration-[#FFA51F] underline-offset-4 hover:text-[#FFA51F]"
                  >
                    Open full Let&apos;s Talk form
                  </Link>
                </p>
              ) : (
                <p className="pt-2 text-xs text-[#53758A]">
                  Prefer a quick message?{' '}
                  <Link
                    to="/contact"
                    className="font-semibold text-[#163A50] underline decoration-[#FFA51F] underline-offset-4 hover:text-[#FFA51F]"
                  >
                    Switch to quick Contact form
                  </Link>
                </p>
              )}
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-[#163A50]/10 bg-white p-6 shadow-card sm:p-8"
            >
              {/* Honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold text-[#163A50]">
                    Full Name <span className="text-[#FFA51F]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    maxLength={100}
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-[#163A50]/20 bg-white px-4 py-2.5 text-sm text-[#111820] focus:border-[#FFA51F] focus:outline-none"
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-[#163A50]">
                    Email Address <span className="text-[#FFA51F]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-[#163A50]/20 bg-white px-4 py-2.5 text-sm text-[#111820] focus:border-[#FFA51F] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
                  )}
                </div>

                {isDetailed && (
                  <>
                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-[#163A50]">
                        Phone Number{' '}
                        <span className="font-normal text-[#53758A]">(optional)</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        maxLength={20}
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 234 567 8900"
                        className="mt-1.5 w-full rounded-xl border border-[#163A50]/20 bg-white px-4 py-2.5 text-sm text-[#111820] focus:border-[#FFA51F] focus:outline-none"
                      />
                      {fieldErrors.phone && (
                        <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block text-xs font-semibold text-[#163A50]"
                      >
                        Company Name{' '}
                        <span className="font-normal text-[#53758A]">(optional)</span>
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        maxLength={120}
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Your organization"
                        className="mt-1.5 w-full rounded-xl border border-[#163A50]/20 bg-white px-4 py-2.5 text-sm text-[#111820] focus:border-[#FFA51F] focus:outline-none"
                      />
                      {fieldErrors.company && (
                        <p className="mt-1 text-xs text-red-600">{fieldErrors.company}</p>
                      )}
                    </div>
                  </>
                )}
              </div>

              {isDetailed && (
                <>
                  <div className="mt-5">
                    <label htmlFor="service" className="block text-xs font-semibold text-[#163A50]">
                      Service Interested In <span className="text-[#FFA51F]">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-xl border border-[#163A50]/20 bg-white px-4 py-2.5 text-sm text-[#111820] focus:border-[#FFA51F] focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                      {!SERVICE_OPTIONS.includes(form.service) && form.service && (
                        <option value={form.service}>{form.service}</option>
                      )}
                    </select>
                    {fieldErrors.service && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.service}</p>
                    )}
                  </div>

                  <div className="mt-5">
                    <label htmlFor="subject" className="block text-xs font-semibold text-[#163A50]">
                      Subject <span className="text-[#FFA51F]">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      maxLength={160}
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Brief summary of your enquiry"
                      className="mt-1.5 w-full rounded-xl border border-[#163A50]/20 bg-white px-4 py-2.5 text-sm text-[#111820] focus:border-[#FFA51F] focus:outline-none"
                    />
                    {fieldErrors.subject && (
                      <p className="mt-1 text-xs text-red-600">{fieldErrors.subject}</p>
                    )}
                  </div>
                </>
              )}

              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <label htmlFor="message" className="block text-xs font-semibold text-[#163A50]">
                    Message <span className="text-[#FFA51F]">*</span>
                  </label>
                  <span className="text-[11px] text-[#53758A]">
                    {form.message.length} / 3000
                  </span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  maxLength={3000}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your project, goals, or questions..."
                  className="mt-1.5 w-full rounded-xl border border-[#163A50]/20 bg-white px-4 py-2.5 text-sm text-[#111820] focus:border-[#FFA51F] focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1 text-xs text-red-600">{fieldErrors.message}</p>
                )}
              </div>

              {status.type === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <p>{status.message}</p>
                </div>
              )}

              {status.type === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
                  <p>{status.message}</p>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="btn-primary w-full justify-center"
                >
                  {status.type === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending Enquiry...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
