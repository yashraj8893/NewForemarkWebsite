import { submitContactEnquiry } from '../lib/submitContactEnquiry';
import { useState, useEffect, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, ChevronDown, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import { SEO } from '../components/SEO';
import './ContactPerf.css';

const LinkedinIcon = ({ size = 18 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = ({ size = 18 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const WhatsappIcon = ({ size = 18 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9l-5.05.9" />
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
  </svg>
);

const serviceOptions = [
  { value: 'invoice-hub', label: 'InvoiceHub SaaS Demo & Licensing' },
  { value: 'website-software-development', label: 'Website & Software Development' },
  { value: 'cloud-hosting', label: 'Web Servers & Hosting' },
  { value: 'business-automation', label: 'Business Automation' },
  { value: 'other', label: 'Other / General Inquiry' },
];

const normalizeServiceParam = (param: string) => {
  if (param === 'website-development' || param === 'software-development' || param === 'web-app-development' || param === 'web-software-development') {
    return 'website-software-development';
  }
  if (param === 'web-servers-hosting') return 'cloud-hosting';
  return serviceOptions.some(option => option.value === param) ? param : '';
};

const ContactPage = () => {
  const [searchParams] = useSearchParams();
  const rawServiceParam = searchParams.get('service') || '';
  const serviceParam = normalizeServiceParam(rawServiceParam);
  const [selectedService, setSelectedService] = useState(serviceParam);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [fallbackUrl, setFallbackUrl] = useState('');

  useEffect(() => {
    setSelectedService(serviceParam);
  }, [serviceParam]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;

    const form = e.currentTarget;
    const data = new FormData(form);
    const serviceLabel =
      serviceOptions.find((o) => o.value === data.get('service'))?.label ||
      'General inquiry';

    setStatus('sending');
    try {
      await submitContactEnquiry({
        subject: `New contact enquiry from ${data.get('name')} — foremark.in`,
        name: data.get('name'),
        email: data.get('email'),
        service: serviceLabel,
        message: data.get('message'),
      });
      setStatus('sent');
      form.reset();
      setSelectedService('');
    } catch {
      // Provider outage / network failure — offer a prefilled email fallback
      // so the visitor never has to retype their message
      const subject = encodeURIComponent(`Contact enquiry from ${data.get('name')} — foremark.in`);
      const body = encodeURIComponent(
        `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nService: ${serviceLabel}\n\n${data.get('message')}`
      );
      setFallbackUrl(`mailto:hello@foremark.in?subject=${subject}&body=${body}`);
      setStatus('error');
    }
  };

  return (
    <>
      <SEO title="Contact Us" description="Have a question or want to work together? Leave us a message and we'll get back to you as soon as possible." canonicalUrl="https://foremark.in/contact" />
      <section className="contact-sheet mx-auto w-full max-w-[1280px] px-4 sm:px-8 md:px-16 pt-8 lg:pt-16 pb-16 lg:pb-32" aria-labelledby="contact-title">
        <header className="contact-intro mb-8 lg:mb-16">
          <span className="contact-kicker">Contact</span>
          <h1 id="contact-title" className="font-display text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight mb-6">Let's talk about<br />your project</h1>
          <p className="max-w-xl text-base leading-relaxed text-portfolio-muted">Have a question or want to work together? Leave us a message below and we'll get back to you as soon as possible.</p>
        </header>

        <div className="contact-board">
          <aside className="contact-directory" aria-label="Contact details">
            <div className="contact-entry">
              <Mail aria-hidden="true" />
              <div><h2>Mail us</h2>
                <a className="contact-value" href="mailto:hello@foremark.in">hello@foremark.in</a>
                <a className="contact-secondary" href="mailto:careers@foremark.in">careers@foremark.in</a>
              </div>
            </div>
            <div className="contact-entry">
              <Phone aria-hidden="true" />
              <div><h2>Call us</h2><a className="contact-value" href="tel:+917666809812">+91 7666809812</a></div>
            </div>
            <div className="contact-entry">
              <MapPin aria-hidden="true" />
              <div><h2>Location</h2>
                <strong className="contact-value">Innov8 Times Square, Andheri East</strong>
                <address className="contact-secondary">Unit No. 2, 4th Floor, A Wing, Times Square Building, Andheri - Kurla Rd, Gamdevi, Marol, Andheri East, Mumbai, Maharashtra 400059</address>
                <a className="contact-map" href="https://maps.app.goo.gl/SthKjpqWzcERwLsE9" target="_blank" rel="noreferrer">View on Google Maps →</a>
              </div>
            </div>
            <nav className="contact-social" aria-label="Social links">
              <a href="https://www.linkedin.com/company/foremark-technologies/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon size={14} /></a>
              <a href="https://www.instagram.com/foremarktechnologies.official/" target="_blank" rel="noreferrer" aria-label="Instagram"><InstagramIcon size={14} /></a>
              <a href="https://wa.me/917666809812" target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsappIcon size={14} /></a>
            </nav>
          </aside>

          <div className="contact-paper">
            <span className="contact-kicker">Direct line</span>
            <h2 className="font-display text-xl sm:text-2xl md:text-3xl tracking-tight font-bold">Contact form</h2>
            <form onSubmit={handleSubmit} onChange={() => {
                if (status === 'error' || status === 'sent') setStatus('idle');
              }} className="space-y-4 sm:space-y-6">
                  <div className="space-y-1.5 sm:space-y-2">
                    <label htmlFor="contact-name" className="text-sm uppercase tracking-wide font-semibold text-portfolio-gold block ml-0.5">NAME *</label>
                    <input
                      disabled={status === 'sending'}
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={120}
                      autoComplete="name"
                      placeholder="Your full name"
                      className="w-full bg-[#201d19] border border-white/10 focus:border-portfolio-gold rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 text-white text-base focus:outline-none focus:ring-1 focus:ring-portfolio-gold/50 transition-all placeholder:text-[#a89f91]/60 cursor-target shadow-inner"
                    />
                  </div>
                  <div className="space-y-1.5 sm:space-y-2">
                    <label htmlFor="contact-email" className="text-sm uppercase tracking-wide font-semibold text-portfolio-gold block ml-0.5">EMAIL *</label>
                    <input
                      disabled={status === 'sending'}
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      placeholder="Your email address"
                      className="w-full bg-[#201d19] border border-white/10 focus:border-portfolio-gold rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 text-white text-base focus:outline-none focus:ring-1 focus:ring-portfolio-gold/50 transition-all placeholder:text-[#a89f91]/60 cursor-target shadow-inner"
                    />
                  </div>
                  <div className="space-y-1.5 sm:space-y-2">
                    <label htmlFor="contact-service" className="text-sm uppercase tracking-wide font-semibold text-portfolio-gold block ml-0.5">
                      SERVICE OF INTEREST <span className="text-xs font-medium text-[#8a8077]">(OPTIONAL)</span>
                    </label>
                    <div className="relative">
                      <select
                        disabled={status === 'sending'}
                        id="contact-service"
                        name="service"
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        style={{ colorScheme: 'light' }}
                        className="w-full appearance-none bg-[#201d19] border border-white/10 focus:border-portfolio-gold rounded-xl sm:rounded-2xl px-4 py-3 pr-10 sm:px-6 sm:pr-12 text-white text-sm sm:text-base leading-normal min-h-12 flex items-center whitespace-nowrap truncate focus:outline-none focus:ring-1 focus:ring-portfolio-gold/50 transition-all cursor-pointer [&>option]:bg-[#181512] [&>option]:text-white"
                      >
                        <option value="">Select a service</option>
                        {serviceOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-portfolio-gold/80 flex items-center justify-center">
                        <ChevronDown size={18} strokeWidth={2} />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1.5 sm:space-y-2">
                    <label htmlFor="contact-message" className="text-sm uppercase tracking-wide font-semibold text-portfolio-gold block ml-0.5">MESSAGE *</label>
                    <textarea
                      disabled={status === 'sending'}
                      id="contact-message"
                      name="message"
                      required
                      minLength={10}
                      maxLength={5000}
                      placeholder="How can we help you?"
                      rows={4}
                      className="w-full bg-[#201d19] border border-white/10 focus:border-portfolio-gold rounded-xl sm:rounded-2xl px-4 sm:px-6 py-3 sm:py-4 text-white text-base focus:outline-none focus:ring-1 focus:ring-portfolio-gold/50 transition-all placeholder:text-[#a89f91]/60 resize-none cursor-target shadow-inner"
                    />
                  </div>

                  {/* Submission feedback */}
                  <AnimatePresence>
                    {status === 'sent' && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        role="status"
                        className="flex items-start gap-3 rounded-xl border border-[#16a34a]/40 bg-[#16a34a]/10 px-4 py-3 text-sm text-[#86efac]"
                      >
                        <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                        <span>
                          <strong className="block text-white font-semibold">Message sent!</strong>
                          Thanks for reaching out — we'll get back to you within one business day.
                        </span>
                      </motion.div>
                    )}
                    {status === 'error' && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        role="alert"
                        className="flex items-start gap-3 rounded-xl border border-[#ea7008]/40 bg-[#ea7008]/10 px-4 py-3 text-sm text-[#fdba74]"
                      >
                        <AlertTriangle size={18} className="shrink-0 mt-0.5" />
                        <span>
                          <strong className="block text-white font-semibold">Couldn't send your message.</strong>
                          Our form service is temporarily unavailable — your text is safe below. Either try again
                          in a minute, or open your email app (everything you typed is already filled in):
                          <a
                            href={fallbackUrl || 'mailto:hello@foremark.in'}
                            className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#ea7008] px-4 py-2 text-sm font-bold uppercase tracking-wider text-white hover:bg-[#ff7e15] transition-colors"
                          >
                            <Mail size={14} /> Open email instead
                          </a>
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.button
                    whileHover={status === 'sending' ? undefined : { scale: 1.01 }}
                    whileTap={status === 'sending' ? undefined : { scale: 0.98 }}
                    type="submit"
                    disabled={status === 'sending' || status === 'sent'}
                    className="w-full bg-[#ea7008] text-white font-bold py-3.5 sm:py-4 rounded-xl sm:rounded-2xl mt-4 sm:mt-6 hover:bg-[#ff7e15] transition-all text-sm sm:text-base cursor-target shadow-[0_4px_20px_rgba(234,112,8,0.28)] border border-[#ea7008] tracking-wider disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {status === 'sending' && <Loader2 size={16} className="animate-spin" />}
                    {status === 'sending' ? 'SENDING…' : status === 'sent' ? 'MESSAGE SENT ✓' : 'SEND MESSAGE'}
                  </motion.button>
                </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactPage;

