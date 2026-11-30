import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { SEO } from '../../components/SEO';

const walkthroughBenefits = [
  'Live tour of the Owner Web Panel: floor-by-floor occupancy, vacant rooms & Add Tenant',
  'Walkthrough of Razorpay online rent, offline cash confirmation & automated reminders',
  'See the Tenant Mobile App: Rent Due, Raise Issue with photos, and 5-doc KYC upload',
  'Tailored rollout plan based on your bed count, PG buildings, and warden access needs',
];

const bedCapacityOptions = [
  'Single PG Property (1 Building)',
  'Multi-PG / Hostel Chain (2–5 Properties)',
  'Multi-PG / Hostel Chain (6+ Properties)',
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

  return (
    <>
      <SEO
        title="Book Demo & Contact | StayEase by Foremark Technologies"
        description="Book a live 1-on-1 StayEase demo for your PG, hostel, or co-living property with Foremark Technologies."
        canonicalUrl="https://foremark.in/products/stayease/contact"
      />

      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pt-12 sm:pt-16 pb-20 sm:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-3"
            >
              Book a Demo
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[#121110] leading-tight mb-5"
            >
              See StayEase running for your PG property
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-base text-[#5c544d] leading-relaxed mb-8"
            >
              Schedule a 1-on-1 live walkthrough of the StayEase Owner Web Panel and Tenant Mobile
              App with Foremark Technologies.
            </motion.p>

            <div className="space-y-3.5 mb-10">
              {walkthroughBenefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-2.5 text-sm text-[#3d3832]">
                  <CheckCircle2 size={16} className="text-[#ea7008] shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-[#ebe5df] bg-[#faf8f5] p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Mail size={16} className="text-[#ea7008] shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#8a8077]">
                    Email
                  </p>
                  <a
                    href="mailto:hello@foremark.in"
                    className="text-sm font-semibold text-[#121110] hover:text-[#ea7008] transition-colors"
                  >
                    hello@foremark.in
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={16} className="text-[#ea7008] shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#8a8077]">
                    Phone / WhatsApp
                  </p>
                  <a
                    href="tel:+918605671941"
                    className="text-sm font-semibold text-[#121110] hover:text-[#ea7008] transition-colors"
                  >
                    +91 8605671941
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-[#ea7008] shrink-0 mt-1" />
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#8a8077]">
                    Mumbai Office
                  </p>
                  <p className="text-xs sm:text-sm text-[#5c544d] leading-relaxed">
                    Innov8 Times Square, Unit No. 2, 4th Floor, A-Wing, Times Square Building, Marol,
                    Andheri (E), Mumbai – 400059
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2 border-t border-[#ebe5df]">
                <Clock size={16} className="text-[#ea7008] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#8a8077]">
                    Support Hours
                  </p>
                  <p className="text-xs sm:text-sm text-[#5c544d]">
                    Monday – Saturday · 10:00 AM – 7:00 PM IST
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-portfolio-gold/35 bg-white p-6 sm:p-10 shadow-[0_8px_35px_rgba(234,112,8,0.08)]">
              <span className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-2">
                Request Demo / Quote
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#121110] mb-6">
                Book a StayEase Demo
              </h2>

              {status === 'sent' ? (
                <div className="rounded-2xl border border-[#ebe5df] bg-[#faf8f5] p-8 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#ea7008]/10 text-[#ea7008] flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-[#121110] mb-2">Demo Request Received</h3>
                  <p className="text-sm text-[#5c544d] max-w-md mx-auto mb-6 leading-relaxed">
                    Thank you, <strong className="text-[#121110]">{fullName}</strong>. Our team will
                    reach out on <span className="font-mono">{phone}</span> or{' '}
                    <span className="font-mono">{email}</span> within one business day to schedule
                    your StayEase walkthrough for <strong className="text-[#121110]">{pgName}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="btn-ghost text-xs uppercase tracking-wider cursor-target"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="se-name" className="block text-xs font-semibold text-[#121110] mb-2">
                        Name *
                      </label>
                      <input
                        id="se-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Rajesh Kumar"
                        className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-[#ea7008] mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="se-pg" className="block text-xs font-semibold text-[#121110] mb-2">
                        PG / Hostel Name *
                      </label>
                      <input
                        id="se-pg"
                        type="text"
                        value={pgName}
                        onChange={(e) => setPgName(e.target.value)}
                        placeholder="e.g. Sunshine PG & Co-Living"
                        className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors"
                      />
                      {errors.pgName && (
                        <p className="text-xs text-[#ea7008] mt-1">{errors.pgName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="se-phone" className="block text-xs font-semibold text-[#121110] mb-2">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="se-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors"
                      />
                      {errors.phone && (
                        <p className="text-xs text-[#ea7008] mt-1">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="se-email" className="block text-xs font-semibold text-[#121110] mb-2">
                        Email *
                      </label>
                      <input
                        id="se-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="owner@pgproperty.com"
                        className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors"
                      />
                      {errors.email && (
                        <p className="text-xs text-[#ea7008] mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="se-beds" className="block text-xs font-semibold text-[#121110] mb-2">
                      Total Number of Beds / Properties
                    </label>
                    <select
                      id="se-beds"
                      value={bedCount}
                      onChange={(e) => setBedCount(e.target.value)}
                      className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors"
                    >
                      {bedCapacityOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="se-message" className="block text-xs font-semibold text-[#121110] mb-2">
                      Message
                    </label>
                    <textarea
                      id="se-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share how many floors/properties you manage, Razorpay requirements, or preferred demo timing..."
                      className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="rounded-xl border border-[#ea7008]/40 bg-[#faf8f5] p-4 flex items-start gap-3 text-xs text-[#5c544d]">
                      <AlertTriangle size={16} className="text-[#ea7008] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-[#121110] mb-1">
                          Could not send automatically.
                        </p>
                        <a href={fallbackUrl} className="text-[#ea7008] font-semibold underline">
                          Click here to open your pre-filled email to hello@foremark.in
                        </a>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary w-full inline-flex items-center justify-center gap-2 cursor-target disabled:opacity-60"
                  >
                    {status === 'sending' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> Sending Request...
                      </>
                    ) : (
                      <>
                        Book a Free Demo <Send size={15} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default StayEaseContact;
