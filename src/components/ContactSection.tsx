import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { EXECUTIVE_PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  prefilledSubject?: string;
}

interface FormState {
  fullName: string;
  organization: string;
  email: string;
  scope: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  organization: '',
  email: '',
  scope: 'Operational Turnaround & P&L Optimization',
  message: '',
};

const SCOPES = [
  'Operational Turnaround & P&L Optimization',
  'Custom ERP & POS Implementation',
  'Internal Audit & Financial Governance',
  'Cross-Border Logistics & East Africa Operations',
  'Executive Advisory / Managing Mandate',
  'EU & GCC Food, FMCG, Confectionery & Retail Operations',
  'Accounting & Finance',
  'Administrator / Head of Department',
  'Project Manager',
];

const SCRIPT_WEB_APP_URL =
  'https://script.google.com/macros/s/AKfycbxDNVt15HcHjck-VWEc6XwDdHpxUv-mKLha545-Fw-9clIlluYrJXBhYmuroNPSOipV/exec';

export function ContactSection({ prefilledSubject }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    if (prefilledSubject) {
      setSubmitted(false);
      setForm((prev) => ({
        ...prev,
        message: `Regarding: ${prefilledSubject}\n\n`,
      }));
    }
  }, [prefilledSubject]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your business email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!form.message.trim()) {
      nextErrors.message = 'Please enter your operational brief or objectives.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    const recipientEmail = EXECUTIVE_PROFILE.email || 'waqas.akash@gmail.com';

    try {
      await fetch(SCRIPT_WEB_APP_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          name: form.fullName,
          organization: form.organization,
          email: form.email,
          scope: form.scope,
          message: form.message,
        }),
      });

      setSubmitted(true);
    } catch {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${form.fullName}`);
      const body = encodeURIComponent(
        `Name: ${form.fullName}\nOrganization: ${form.organization || 'N/A'}\nEmail: ${form.email}\nFocus Area: ${form.scope}\n\n${form.message}`
      );
      window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section id="contact" className="border-t border-slate-200 bg-[#0F172A] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Coordinates */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium tracking-wider text-amber-400">
              Executive Consultation &amp; Direct Contact
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance">
              Partner on Operational Turnarounds, ERP &amp; Governance
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Available for senior executive leadership mandates, operational turnaround advisory,
              ERP architecture oversight, and cross-border commercial governance across Pakistan
              and East Africa.
            </p>

            <div className="mt-10 space-y-5 border-t border-slate-800 pt-8">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <div>
                  <div className="text-xs font-medium text-slate-400">Base &amp; Regional Footprint</div>
                  <div className="mt-0.5 text-sm font-semibold text-white">
                    {EXECUTIVE_PROFILE.location}
                  </div>
                  <div className="text-xs text-slate-400">
                    Serving mandates across Pakistan, Uganda &amp; Kenya (East Africa)
                  </div>
                </div>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                  <div>
                    <div className="text-xs font-medium text-slate-400">Direct Email</div>
                    <a
                      href={`mailto:${EXECUTIVE_PROFILE.email}`}
                      className="mt-0.5 block text-sm font-semibold text-white transition-colors hover:text-amber-300"
                    >
                      {EXECUTIVE_PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(EXECUTIVE_PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/70 px-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-amber-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                  <div>
                    <div className="text-xs font-medium text-slate-400">Executive Line</div>
                    <a
                      href={`tel:${EXECUTIVE_PROFILE.phone.replace(/[^+\d]/g, '')}`}
                      className="mt-0.5 block font-mono text-sm font-semibold text-white tabular-nums transition-colors hover:text-amber-300"
                    >
                      {EXECUTIVE_PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(EXECUTIVE_PROFILE.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-700 bg-slate-800/70 px-2.5 text-xs font-medium text-slate-200 transition-colors hover:bg-slate-800 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-amber-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-2">
                <a
                  href={EXECUTIVE_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-md border border-slate-700 bg-slate-800/80 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-amber-500/60 hover:bg-slate-800 whitespace-nowrap"
                >
                  <img
                    src={EXECUTIVE_PROFILE.heroImage}
                    alt="Muhammad Waqas"
                    className="h-6 w-6 rounded-full object-cover object-top ring-1 ring-amber-400/60"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-amber-400 shrink-0"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <span>Connect on LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Executive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center sm:px-6">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D97706]/20 text-amber-400">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-white">
                    Consultation Inquiry Recorded
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-300">
                    Thank you, <span className="font-semibold text-white">{form.fullName}</span>. Your
                    inquiry regarding <span className="text-amber-300">{form.scope}</span> has been
                    prepared. For immediate executive scheduling, you may also send directly via your
                    mail client below.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${EXECUTIVE_PROFILE.email}?subject=${encodeURIComponent(
                        `Executive Consultation: ${form.scope}`
                      )}&body=${encodeURIComponent(
                        `Name: ${form.fullName}\nOrganization: ${form.organization || 'N/A'}\nEmail: ${form.email}\n\n${form.message}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-md bg-[#D97706] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-600 whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-md border border-slate-700 bg-transparent px-4 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="text-lg font-semibold text-white">Executive Inquiry Form</h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Direct correspondence to Muhammad Waqas · Typical response within 1 business day.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-medium text-slate-300">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, fullName: e.target.value }));
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="e.g., Tariq Mahmood"
                        className="mt-1.5 w-full rounded-md border border-slate-700 bg-[#0F172A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#D97706] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-amber-400">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="organization" className="block text-xs font-medium text-slate-300">
                        Organization / Role
                      </label>
                      <input
                        id="organization"
                        name="organization"
                        type="text"
                        value={form.organization}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, organization: e.target.value }))
                        }
                        placeholder="e.g., Director, Agro Commodities"
                        className="mt-1.5 w-full rounded-md border border-slate-700 bg-[#0F172A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#D97706] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="block text-xs font-medium text-slate-300">
                        Business Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="name@company.com"
                        className="mt-1.5 w-full rounded-md border border-slate-700 bg-[#0F172A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#D97706] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-amber-400">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="scope" className="block text-xs font-medium text-slate-300">
                        Mandate / Focus Area
                      </label>
                      <select
                        id="scope"
                        name="scope"
                        value={form.scope}
                        onChange={(e) => setForm((prev) => ({ ...prev, scope: e.target.value }))}
                        className="mt-1.5 w-full rounded-md border border-slate-700 bg-[#0F172A] px-3.5 py-2.5 text-sm text-white focus:border-[#D97706] focus:outline-none"
                      >
                        {SCOPES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-medium text-slate-300">
                      Operational Brief &amp; Objectives *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Outline your operational challenge, geography, or leadership timeline..."
                      className="mt-1.5 w-full rounded-md border border-slate-700 bg-[#0F172A] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#D97706] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-amber-400">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-slate-400">
                      All executive inquiries are treated in strict confidence.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-md bg-[#D97706] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-amber-600 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>Submit Consultation Request</span>
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
