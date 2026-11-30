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
  'Live walkthrough of Guard Gate Security App, Resident App & Committee Dashboard',
  'Demo of automated monthly maintenance billing, late fees & online payment receipts',
  'Review SLA complaint helpdesk, facility booking & audit-ready society accounting',
  'Custom onboarding scope and rollout timeline tailored to your flat count',
];

const flatOptions = [
  'Single Society (Up to 100 Flats)',
  'Single Society (100+ Flats / Multi-Wing)',
  'Builder / FM Company (Multi-Society)',
];

const SocietyContact = () => {
  const [searchParams] = useSearchParams();
  const initialPlan = searchParams.get('plan') || '';

  const [fullName, setFullName] = useState('');
  const [societyName, setSocietyName] = useState('');
  const [city, setCity] = useState('');
  const [totalFlats, setTotalFlats] = useState(
    initialPlan === 'builder-fm' ? flatOptions[2] : flatOptions[0]
  );
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [fallbackUrl, setFallbackUrl] = useState('');

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Please enter your name.';
    if (!societyName.trim()) next.societyName = 'Please enter your society or apartment name.';
    if (!city.trim()) next.city = 'Please enter your city.';
    if (phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
    }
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
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Society Management Demo Request from ${societyName} (${fullName})`,
          product: 'Society Management Solution',
          fullName,
          societyName,
          city,
          totalFlats,
          phone,
          email,
          message: message || 'Requested a live Society Management Solution demo.',
          _honey: '',
          _captcha: 'false',
        }),
      });
      if (!res.ok) throw new Error(`Submission failed: ${res.status}`);
      setStatus('sent');
    } catch {
      const subject = encodeURIComponent(
        `Society Management Demo Request from ${societyName} (${fullName})`
      );
      const body = encodeURIComponent(
        `Name: ${fullName}\nSociety / Apartment: ${societyName}\nCity: ${city}\nTotal Flats / Units: ${totalFlats}\nPhone/WhatsApp: ${phone}\nEmail: ${email}\n\n${message}`
      );
      setFallbackUrl(`mailto:hello@foremark.in?subject=${subject}&body=${body}`);
      setStatus('error');
    }
  };

  const resetForm = () => {
    setFullName('');
    setSocietyName('');
    setCity('');
    setPhone('');
    setEmail('');
    setMessage('');
    setErrors({});
    setStatus('idle');
  };

  return (
    <>
      <SEO
        title="Book Demo & Contact | Society Management Solution"
        description="Book a live demo of Foremark Technologies' Society Management Solution for your RWA, apartment complex, or township."
        canonicalUrl="https://foremark.in/products/society-management/contact"
      />

      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pt-12 sm:pt-16 pb-20 sm:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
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
              Book a walkthrough for your RWA or township
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-base text-[#5c544d] leading-relaxed mb-8"
            >
              Built for society secretaries, treasurers, facility managers, and builders looking for
              transparent billing and gate security.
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

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-portfolio-gold/35 bg-white p-6 sm:p-10 shadow-[0_8px_35px_rgba(234,112,8,0.08)]">
              <span className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-2">
                RWA &amp; Builder Inquiry
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#121110] mb-6">
                Request Society Demo &amp; Quote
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
                    <span className="font-mono">{email}</span> to schedule a walkthrough for{' '}
                    <strong className="text-[#121110]">{societyName}</strong>.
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
                      <label htmlFor="soc-name" className="block text-xs font-semibold text-[#121110] mb-2">
                        Name *
                      </label>
                      <input
                        id="soc-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Suresh Kulkarni"
                        className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-[#ea7008] mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="soc-apt" className="block text-xs font-semibold text-[#121110] mb-2">
                        Society / Apartment Name *
                      </label>
                      <input
                        id="soc-apt"
                        type="text"
                        value={societyName}
                        onChange={(e) => setSocietyName(e.target.value)}
                        placeholder="e.g. GreenPark Co-op Housing Society"
                        className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors"
                      />
                      {errors.societyName && (
                        <p className="text-xs text-[#ea7008] mt-1">{errors.societyName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="soc-city" className="block text-xs font-semibold text-[#121110] mb-2">
                        City *
                      </label>
                      <input
                        id="soc-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Mumbai / Pune / Noida"
                        className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors"
                      />
                      {errors.city && <p className="text-xs text-[#ea7008] mt-1">{errors.city}</p>}
                    </div>

                    <div>
                      <label htmlFor="soc-flats" className="block text-xs font-semibold text-[#121110] mb-2">
                        Total Flats / Units
                      </label>
                      <select
                        id="soc-flats"
                        value={totalFlats}
                        onChange={(e) => setTotalFlats(e.target.value)}
                        className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors"
                      >
                        {flatOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="soc-phone" className="block text-xs font-semibold text-[#121110] mb-2">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="soc-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXXXXXXX"
                        className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors"
                      />
                      {errors.phone && <p className="text-xs text-[#ea7008] mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="soc-email" className="block text-xs font-semibold text-[#121110] mb-2">
                        Email *
                      </label>
                      <input
                        id="soc-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="secretary@society.org"
                        className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors"
                      />
                      {errors.email && <p className="text-xs text-[#ea7008] mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="soc-message" className="block text-xs font-semibold text-[#121110] mb-2">
                      Message
                    </label>
                    <textarea
                      id="soc-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your number of entry gates, billing frequency, or committee requirements..."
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

export default SocietyContact;
