import React, { useState } from 'react';
import { CheckCircle2, Globe, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Button } from '../components/Button';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { COMPANY_INFO } from '../data/enterpriseData';

interface FormState {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
}

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [activeOffice, setActiveOffice] = useState<'sl' | 'usa'>('sl');

  const officeMapUrl =
    activeOffice === 'sl'
      ? 'https://maps.google.com/maps?q=One+Galle+Face+Tower+Colombo+Sri+Lanka&t=&z=15&ie=UTF8&iwloc=&output=embed'
      : 'https://maps.google.com/maps?q=595+Pacific+Ave+San+Francisco+CA+94133&t=&z=15&ie=UTF8&iwloc=&output=embed';

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid work email address.';
    }
    if (!form.company.trim()) next.company = 'Please enter your company or plant name.';
    if (form.message.trim().length < 10) {
      next.message = 'Please share a brief note (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-alabaster-100">
      <Container>
        <SectionHeading
          eyebrow="Get in Touch"
          title="Book a Walkthrough with Our Reliability Team."
          description="Reach our Sri Lanka or USA offices, or send an inquiry for a tailored walkthrough of Vantira."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-stone-200/90 p-6 sm:p-8 shadow-glass">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-limevolt-400 text-ink-900">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-ink-900">
                    Demo Request Received
                  </h3>
                  <p className="text-sm text-ink-600 max-w-md mx-auto">
                    Thank you, <span className="font-semibold text-ink-900">{form.name}</span>. Our
                    team has logged your inquiry for{' '}
                    <span className="font-semibold text-ink-900">{form.company}</span> (front-end
                    preview mode—no backend submission was made).
                  </p>
                  <Button
                    type="button"
                    variant="primary"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', company: '', phone: '', message: '' });
                    }}
                  >
                    Send Another Inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-ink-600 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Alex Morgan"
                        className="w-full rounded-xl border border-stone-300 bg-alabaster-50 px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-500 focus:border-ink-900 focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-ink-600 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="alex.morgan@company.com"
                        className="w-full rounded-xl border border-stone-300 bg-alabaster-50 px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-500 focus:border-ink-900 focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-company" className="block text-xs font-medium text-ink-600 mb-1.5">
                        Company / Facility *
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Apex Industrial Manufacturing"
                        className="w-full rounded-xl border border-stone-300 bg-alabaster-50 px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-500 focus:border-ink-900 focus:outline-none"
                      />
                      {errors.company && (
                        <p className="mt-1 text-xs text-red-600">{errors.company}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-medium text-ink-600 mb-1.5">
                        Phone Number (Optional)
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 415-684-7471"
                        className="w-full rounded-xl border border-stone-300 bg-alabaster-50 px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-500 focus:border-ink-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-ink-600 mb-1.5">
                      How can Vantira help your team? *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your approximate asset count, number of sites, and key maintenance goals..."
                      className="w-full rounded-xl border border-stone-300 bg-alabaster-50 px-4 py-2.5 text-sm text-ink-900 placeholder:text-ink-500 focus:border-ink-900 focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  <Button type="submit" size="lg" variant="secondary" className="w-full sm:w-auto">
                    <Send className="h-4 w-4" />
                    Request Demo
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Global Offices: Sri Lanka + USA */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="rounded-3xl bg-white border border-stone-200/90 p-6 sm:p-7 h-full flex flex-col justify-between space-y-5">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-limevolt-600">
                  Sri Lanka Office
                </span>
                <h3 className="font-display text-base font-bold text-ink-900 mt-0.5">
                  {COMPANY_INFO.slEntity}
                </h3>
                <div className="mt-2 space-y-2 text-xs text-ink-600">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-limevolt-600 shrink-0 mt-0.5" />
                    <span>{COMPANY_INFO.slAddress}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-limevolt-600 shrink-0" />
                    <span>{COMPANY_INFO.slPhone}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-200">
                <span className="font-mono text-[10px] uppercase tracking-wider text-limevolt-600">
                  USA Office
                </span>
                <h3 className="font-display text-base font-bold text-ink-900 mt-0.5">
                  {COMPANY_INFO.usaEntity}
                </h3>
                <div className="mt-2 space-y-2 text-xs text-ink-600">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-limevolt-600 shrink-0 mt-0.5" />
                    <span>{COMPANY_INFO.usaAddress}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-limevolt-600 shrink-0" />
                    <span>{COMPANY_INFO.usaPhone}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-600">
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4 text-limevolt-600" />
                  {COMPANY_INFO.email}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                  <Globe className="h-3.5 w-3.5 text-limevolt-600" />
                  vantira.net
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Interactive Office Map Below Contact Grid */}
        <div className="mt-8 rounded-3xl bg-white border border-stone-200/80 shadow-glass overflow-hidden">
          <div className="px-5 py-3.5 border-b border-stone-200 flex flex-wrap items-center justify-between gap-3 bg-alabaster-50">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-limevolt-600" />
              <span className="font-mono text-[11px] uppercase tracking-wider text-ink-900 font-semibold">
                {activeOffice === 'sl' ? 'Colombo Office' : 'San Francisco Office'}
              </span>
              <span className="hidden sm:inline text-xs text-ink-500">
                &bull; {activeOffice === 'sl' ? COMPANY_INFO.slAddress : COMPANY_INFO.usaAddress}
              </span>
            </div>
            <div className="inline-flex rounded-full bg-alabaster-200 p-0.5">
              <button
                type="button"
                onClick={() => setActiveOffice('sl')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  activeOffice === 'sl'
                    ? 'bg-ink-900 text-limevolt-400'
                    : 'text-ink-600 hover:text-ink-900'
                }`}
              >
                Colombo
              </button>
              <button
                type="button"
                onClick={() => setActiveOffice('usa')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  activeOffice === 'usa'
                    ? 'bg-ink-900 text-limevolt-400'
                    : 'text-ink-600 hover:text-ink-900'
                }`}
              >
                San Francisco
              </button>
            </div>
          </div>
          <div className="relative h-[300px] sm:h-[360px] bg-alabaster-100">
            <iframe
              title={
                activeOffice === 'sl'
                  ? 'Vantira Colombo Office Map'
                  : 'Vantira San Francisco Office Map'
              }
              src={officeMapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </Container>
    </section>
  );
};
