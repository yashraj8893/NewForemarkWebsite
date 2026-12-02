import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, Loader2, Mail, MapPin, Phone } from 'lucide-react';
import { SEO } from '../../components/SEO';

const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ size = 16 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const WhatsappIcon = ({ size = 16 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9l-5.05.9" />
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
  </svg>
);

const socialLinks = [
  { icon: LinkedinIcon, href: 'https://www.linkedin.com/company/foremark-technologies/', label: 'LinkedIn' },
  { icon: InstagramIcon, href: 'https://www.instagram.com/foremarktechnologies.official/', label: 'Instagram' },
  { icon: WhatsappIcon, href: 'https://wa.me/917666809812', label: 'WhatsApp' },
];

const bedCapacityOptions = [
  'Single PG Property (1 Building)',
  '2–5 PG Buildings',
  '5+ Hostel Chain / Multi-Branch',
];

const StayEaseContact = () => {
  const [searchParams] = useSearchParams();
  const initialPlan = searchParams.get('plan') || '';

  const [fullName, setFullName] = useState('');
  const [pgName, setPgName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [bedCount, setBedCount] = useState(
    initialPlan === 'multi-pg' ? bedCapacityOptions[1] : bedCapacityOptions[0]
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [fallbackUrl, setFallbackUrl] = useState('');

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!pgName.trim()) next.pgName = 'Please enter your PG or hostel name.';
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) next.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending' || !validate()) return;

    setStatus('sending');
    try {
      const res = await fetch('https://formsubmit.co/ajax/hello@foremark.in', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `StayEase Demo Request from ${pgName} (${fullName})`,
          product: 'StayEase PG & Co-Living SaaS',
          fullName,
          pgName,
          phone,
          email,
          bedCount,
          message: message || 'Requested a 1-on-1 StayEase live demo.',
          _honey: '',
          _captcha: 'false',
        }),
      });
      if (!res.ok) throw new Error(`Submission failed: ${res.status}`);
      setStatus('sent');
    } catch {
      const subject = encodeURIComponent(`StayEase Demo Request from ${pgName} (${fullName})`);
      const body = encodeURIComponent(
        `Full Name: ${fullName}\nPG / Hostel Name: ${pgName}\nPhone/WhatsApp: ${phone}\nEmail: ${email}\nBeds / Properties: ${bedCount}\n\n${message}`
      );
      setFallbackUrl(`mailto:hello@foremark.in?subject=${subject}&body=${body}`);
      setStatus('error');
    }
  };

  const resetForm = () => {
    setFullName('');
    setPgName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setErrors({});
    setStatus('idle');
  };

  const inputClassName =
    'bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 w-full focus:outline-none focus:border-orange-500 transition-colors';
  const labelClassName =
    'block text-[11px] font-semibold tracking-[0.1em] uppercase text-slate-700 mb-1.5';

  return (
    <div className="bg-[#FAF9F6] text-slate-900">
      <SEO
        title="Book Demo & Contact | StayEase by Foremark Technologies"
        description="Book a live 1-on-1 StayEase demo for your PG, hostel, or co-living property with Foremark Technologies."
        canonicalUrl="https://foremark.in/products/stayease/contact"
      />

      {/* ─── 1. Top Editorial Header ─────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-10">
        <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-orange-600">
          BOOK A DEMO
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold font-display tracking-[-0.025em] leading-[1.08] text-slate-900 mt-2 max-w-2xl">
          See StayEase running for your PG property
        </h1>
        <p className="text-base text-slate-600 mt-4 max-w-xl leading-relaxed">
          Schedule a 1-on-1 live walkthrough of the StayEase Owner Web Panel and Tenant Mobile App
          with Foremark Technologies.
        </p>
      </section>

      {/* ─── 2. Main Dark Rounded Split Container ────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="bg-[#121110] rounded-3xl p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 text-white pt-2">
            <div className="pb-7 border-b border-white/10 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/25 text-orange-500 flex items-center justify-center shrink-0">
                <Mail size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-orange-500">
                  MAIL US
                </p>
                <a
                  href="mailto:hello@foremark.in"
                  className="text-base font-bold text-white mt-1 block hover:text-orange-400 transition-colors break-all"
                >
                  hello@foremark.in
                </a>
                <a
                  href="mailto:careers@foremark.in"
                  className="text-xs text-slate-400 mt-0.5 block hover:text-slate-300 transition-colors break-all"
                >
                  careers@foremark.in
                </a>
              </div>
            </div>

            <div className="py-7 border-b border-white/10 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/25 text-orange-500 flex items-center justify-center shrink-0">
                <Phone size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-orange-500">
                  CALL US
                </p>
                <a
                  href="tel:+917666809812"
                  className="text-base font-bold text-white mt-1 inline-block hover:text-orange-400 transition-colors"
                >
                  +91 7666809812
                </a>
              </div>
            </div>

            <div className="py-7 border-b border-white/10 flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-orange-500/10 border border-orange-500/25 text-orange-500 flex items-center justify-center shrink-0">
                <MapPin size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-orange-500">
                  LOCATION
                </p>
                <p className="text-base font-bold text-white mt-1">
                  Innov8 Times Square, Andheri East
                </p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Unit No. 2, 4th Floor, A-Wing, Times Square Building, Marol, Andheri (E), Mumbai -
                  400059
                </p>
                <a
                  href="https://maps.app.goo.gl/KruJhjPSm2YM46zp8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs font-medium text-orange-500 hover:text-orange-400 mt-2.5 cursor-target"
                >
                  View on Google Maps →
                </a>
              </div>
            </div>

            <div className="pt-7 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full border border-white/15 hover:border-orange-500/50 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-target"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column: Inset Off-White Form Card */}
          <div className="lg:col-span-7 bg-[#FAF9F6] rounded-2xl p-6 sm:p-8 lg:p-10">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-orange-600">
              REQUEST DEMO / QUOTE
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-slate-900 mt-1 mb-6">
              Book a StayEase Demo
            </h2>

            {status === 'sent' ? (
              <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
                <div className="w-12 h-12 rounded-full bg-orange-500/10 text-orange-600 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 size={24} />
                </div>
                <h3 className="text-xl font-bold font-display text-slate-900 mb-2">
                  Demo Request Received
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
                  Thank you, <strong className="text-slate-900">{fullName}</strong>. Our team will
                  reach out on <span className="font-mono">{phone}</span> or{' '}
                  <span className="font-mono">{email}</span> within one business day to schedule
                  your StayEase walkthrough for <strong className="text-slate-900">{pgName}</strong>.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="py-2.5 px-5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-xs font-semibold uppercase tracking-wider transition-colors cursor-target"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="se-name" className={labelClassName}>
                      NAME *
                    </label>
                    <input
                      id="se-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Rajesh Kumar"
                      className={inputClassName}
                    />
                    {errors.fullName && (
                      <p className="text-xs text-orange-600 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="se-pg" className={labelClassName}>
                      PG / HOSTEL NAME *
                    </label>
                    <input
                      id="se-pg"
                      type="text"
                      value={pgName}
                      onChange={(e) => setPgName(e.target.value)}
                      placeholder="e.g. Sunshine PG & Co-Living"
                      className={inputClassName}
                    />
                    {errors.pgName && (
                      <p className="text-xs text-orange-600 mt-1">{errors.pgName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label htmlFor="se-phone" className={labelClassName}>
                      PHONE / WHATSAPP *
                    </label>
                    <input
                      id="se-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className={inputClassName}
                    />
                    {errors.phone && (
                      <p className="text-xs text-orange-600 mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="se-email" className={labelClassName}>
                      EMAIL *
                    </label>
                    <input
                      id="se-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="owner@pgproperty.com"
                      className={inputClassName}
                    />
                    {errors.email && (
                      <p className="text-xs text-orange-600 mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="se-beds" className={labelClassName}>
                    TOTAL NUMBER OF BEDS / PROPERTIES
                  </label>
                  <select
                    id="se-beds"
                    value={bedCount}
                    onChange={(e) => setBedCount(e.target.value)}
                    className={inputClassName}
                  >
                    {bedCapacityOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-4">
                  <label htmlFor="se-message" className={labelClassName}>
                    MESSAGE
                  </label>
                  <textarea
                    id="se-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share how many floors/properties you manage, Razorpay requirements, or preferred demo timing..."
                    className={`${inputClassName} resize-none`}
                  />
                </div>

                {status === 'error' && (
                  <div className="mt-4 rounded-lg border border-orange-500/40 bg-white p-4 flex items-start gap-3 text-xs text-slate-600">
                    <AlertTriangle size={16} className="text-orange-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900 mb-1">
                        Could not send automatically.
                      </p>
                      <a href={fallbackUrl} className="text-orange-600 font-semibold underline">
                        Click here to open your pre-filled email to hello@foremark.in
                      </a>
                    </div>
                  </div>
                )}

                <div className="mt-6">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-3.5 px-6 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold tracking-[0.12em] uppercase transition-colors inline-flex items-center justify-center gap-2 cursor-target disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> SENDING REQUEST...
                      </>
                    ) : (
                      'BOOK A FREE DEMO'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default StayEaseContact;
