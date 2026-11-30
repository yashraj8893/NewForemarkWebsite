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
  'Live walkthrough of the morning cause list, intake conflict checks & hearing alerts',
  'Demo of the encrypted Document Vault, versioned pleadings & associate task delegation',
  'Review appearance fees, retainers, court expense tracking & the secure Client Portal',
  'Receive a tailored quotation and case-migration plan for your chamber size',
];

const practiceAreaOptions = [
  'Civil & Commercial Litigation',
  'Corporate, NCLT & Insolvency',
  'Criminal & Family Law',
  'Arbitration & Real Estate',
  'Full-Service Law Firm',
];

const advocateCountOptions = [
  'Solo / Small Chambers (1–2 Users)',
  'Law Firm (3–10 Advocates)',
  'Mid-Size Practice (11–30 Advocates)',
  'Custom / Multi-Office (30+ Advocates)',
];

const SovereignContact = () => {
  const [searchParams] = useSearchParams();
  const initialPlan = searchParams.get('plan') || '';

  const [fullName, setFullName] = useState('');
  const [firmName, setFirmName] = useState('');
  const [practiceArea, setPracticeArea] = useState(practiceAreaOptions[0]);
  const [advocateCount, setAdvocateCount] = useState(
    initialPlan === 'custom-multi-office'
      ? advocateCountOptions[3]
      : initialPlan === 'law-firm'
      ? advocateCountOptions[1]
      : advocateCountOptions[0]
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
    if (!firmName.trim()) next.firmName = 'Please enter your law firm or chambers name.';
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
          _subject: `Sovereign Counsel Demo & Quote Request from ${firmName} (${fullName})`,
          product: 'Sovereign Counsel',
          fullName,
          firmName,
          practiceArea,
          advocateCount,
          phone,
          email,
          message: message || 'Requested a live Sovereign Counsel demo & quotation.',
          _honey: '',
          _captcha: 'false',
        }),
      });
      if (!res.ok) throw new Error(`Submission failed: ${res.status}`);
      setStatus('sent');
    } catch {
      const subject = encodeURIComponent(
        `Sovereign Counsel Demo Request from ${firmName} (${fullName})`
      );
      const body = encodeURIComponent(
        `Name: ${fullName}\nLaw Firm / Chambers: ${firmName}\nPractice Area: ${practiceArea}\nTeam Size: ${advocateCount}\nPhone/WhatsApp: ${phone}\nEmail: ${email}\n\n${message}`
      );
      setFallbackUrl(`mailto:hello@foremark.in?subject=${subject}&body=${body}`);
      setStatus('error');
    }
  };

  const resetForm = () => {
    setFullName('');
    setFirmName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setErrors({});
    setStatus('idle');
  };

  return (
    <>
      <SEO
        title="Book Demo & Get Quotation | Lawyer Firm Management Solution"
        description="Book a live Lawyer Firm Management Solution demo or request a custom quotation for your legal chamber or law firm from Foremark Technologies."
        canonicalUrl="https://foremark.in/products/lawyer-firm-management/contact"
      />

      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pt-12 sm:pt-16 pb-20 sm:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 flex flex-col">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-3"
            >
              Book Demo / Get Quotation
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[#121110] leading-tight mb-5"
            >
              Set up a live demo for your chambers
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-base text-[#5c544d] leading-relaxed mb-8"
            >
              Tell us your practice areas and chamber team size. We will walk you through the
              platform using realistic sample matters and share a tailored quote.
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
                Sovereign Counsel Inquiry
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#121110] mb-6">
                Book Demo / Get Quotation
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
                    your Sovereign Counsel walkthrough for{' '}
                    <strong className="text-[#121110]">{firmName}</strong>.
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
                      <label htmlFor="sc-name" className="block text-xs font-semibold text-[#121110] mb-2">
                        Name *
                      </label>
                      <input
                        id="sc-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Adv. Rohan Sharma"
                        className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-[#ea7008] mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="sc-firm" className="block text-xs font-semibold text-[#121110] mb-2">
                        Law Firm / Chambers Name *
                      </label>
                      <input
                        id="sc-firm"
                        type="text"
                        value={firmName}
                        onChange={(e) => setFirmName(e.target.value)}
                        placeholder="e.g. Sharma & Associates"
                        className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors"
                      />
                      {errors.firmName && (
                        <p className="text-xs text-[#ea7008] mt-1">{errors.firmName}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="sc-practice" className="block text-xs font-semibold text-[#121110] mb-2">
                        Practice Area
                      </label>
                      <select
                        id="sc-practice"
                        value={practiceArea}
                        onChange={(e) => setPracticeArea(e.target.value)}
                        className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors"
                      >
                        {practiceAreaOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="sc-advocates" className="block text-xs font-semibold text-[#121110] mb-2">
                        Number of Advocates
                      </label>
                      <select
                        id="sc-advocates"
                        value={advocateCount}
                        onChange={(e) => setAdvocateCount(e.target.value)}
                        className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors"
                      >
                        {advocateCountOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="sc-phone" className="block text-xs font-semibold text-[#121110] mb-2">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="sc-phone"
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
                      <label htmlFor="sc-email" className="block text-xs font-semibold text-[#121110] mb-2">
                        Email *
                      </label>
                      <input
                        id="sc-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="chambers@lawfirm.in"
                        className="w-full rounded-xl border border-[#ebe5df] bg-[#faf8f5] px-4 py-3 text-sm text-[#121110] focus:outline-none focus:border-[#ea7008] transition-colors"
                      />
                      {errors.email && (
                        <p className="text-xs text-[#ea7008] mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="sc-message" className="block text-xs font-semibold text-[#121110] mb-2">
                      Message
                    </label>
                    <textarea
                      id="sc-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your courts of appearance, case migration needs, or preferred demo timing..."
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
                        Book a Live Demo <Send size={15} />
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

export default SovereignContact;
