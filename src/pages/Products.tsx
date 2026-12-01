import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { InteractiveGridPattern } from '../components/magicui/interactive-grid-pattern';
import { cn } from '../lib/utils';

import invoiceHubDashboardImg from '../assets/invoicehub/dashboard.png';
import stayEaseDashboardImg from '../assets/stayease/owner-dashboard.png';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const InvoiceHubPreviewVisual = () => (
  <div className="w-full rounded-xl border border-slate-200 bg-white overflow-hidden">
    <div className="px-3.5 py-2.5 bg-[#f8f6f3] border-b border-slate-200 flex items-center gap-1.5">
      <span className="w-2 h-2 rounded-full bg-slate-300" />
      <span className="w-2 h-2 rounded-full bg-slate-300" />
      <span className="w-2 h-2 rounded-full bg-slate-300" />
    </div>
    <img
      src={invoiceHubDashboardImg}
      alt="InvoiceHub multi-company GST invoicing dashboard showing total invoices, sales value, and invoice trends"
      className="w-full h-auto object-contain block"
    />
  </div>
);

const StayEasePreviewVisual = () => (
  <div className="w-full rounded-xl border border-slate-200/90 bg-[#0B0F19] shadow-[0_8px_24px_rgba(0,0,0,0.08)] overflow-hidden">
    <div className="px-3.5 py-2.5 bg-[#0F131E] border-b border-slate-800/80 flex items-center gap-1.5">
      <span className="w-2 h-2 rounded-full bg-slate-600" />
      <span className="w-2 h-2 rounded-full bg-slate-600" />
      <span className="w-2 h-2 rounded-full bg-slate-600" />
    </div>
    <img
      src={stayEaseDashboardImg}
      alt="StayEase Owner Dashboard showing active tenants, floor-wise room availability, rent collected, and open issues"
      className="w-full h-auto object-contain block"
    />
  </div>
);

/* Temporarily hidden for initial deployment — SocietyPreviewVisual & SovereignCounselPreviewVisual kept in git history
   (re-add Society Management & Lawyer Firm Management entries below when ready) */

const products: {
  slug: string;
  external?: boolean;
  tag: string;
  subtitle?: string;
  title: string;
  logoSrc: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  quoteHref: string;
  visual: typeof InvoiceHubPreviewVisual;
}[] = [
  {
    slug: 'https://invoicehub-website.vercel.app/',
    external: true,
    tag: 'FOR RETAILERS & WHOLESALERS',
    subtitle: 'GST Billing, Stock & Field Sales SaaS',
    title: 'InvoiceHub',
    logoSrc: '/images/invoicehub-brand.svg',
    description:
      'Complete GST billing, inventory, and field sales SaaS. Create GST invoices in seconds, track real-time stock, manage customer ledgers, and sync your on-ground sales team via mobile app.',
    highlights: [
      'GST-compliant B2B & B2C invoicing',
      'Field Salesman mobile app live sync',
      'Multi-warehouse stock & ledger control',
      'One-click GSTR-1 & GSTR-3B exports',
    ],
    ctaLabel: 'Explore InvoiceHub ↗',
    quoteHref: '/contact?service=invoice-hub',
    visual: InvoiceHubPreviewVisual,
  },
  {
    slug: '/products/stayease',
    tag: 'PG & CO-LIVING SAAS',
    title: 'StayEase',
    logoSrc: '/images/stayease-brand.svg',
    description:
      'Complete PG, hostel, and co-living management SaaS. Connect an Owner Web Panel and Tenant Mobile App for floor-by-floor bed allocation, Razorpay and offline rent tracking, photo issue tickets, and 5-document KYC.',
    highlights: [
      'Floor, room & bed occupancy tracking',
      'Razorpay online & offline rent receipts',
      'Photo-attached repair issue helpdesk',
      '5-document KYC & instant access control',
    ],
    ctaLabel: 'Explore StayEase',
    quoteHref: '/products/stayease/contact',
    visual: StayEasePreviewVisual,
  },
];

const ProductsPage = () => {
  return (
    <main className="relative w-full overflow-clip bg-white text-[#1a1816]">
      <SEO
        title="Products"
        description="Explore SaaS products engineered by Foremark Technologies, including InvoiceHub and StayEase."
        canonicalUrl="https://foremark.in/products"
      />

      {/* ─── Hero ─────────────────────────────────────────────── */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pt-12 sm:pt-16 pb-16 sm:pb-24">
        <div className="flex flex-col mb-8">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-3"
          >
            Foremark Products
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-6xl font-bold font-display tracking-tight mb-4 sm:mb-6 text-[#121110] leading-tight"
          >
            SaaS platforms engineered <br /> for real operations
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base sm:text-lg text-[#5c544d] max-w-xl leading-relaxed"
          >
            Dedicated software products built from the ground up for multi-company distribution
            billing, field sales coordination, and specialized professional practices.
          </motion.p>
        </div>
      </section>

      {/* ─── Product Showcase Cards (Matches Services.tsx) ─────── */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pb-24 sm:pb-32 relative z-10">
        <div className="flex flex-col gap-10 max-w-[1150px] mx-auto">
          {products.map((product, i) => {
            const isEven = i % 2 === 0;
            const Visual = product.visual;
            return (
              <motion.div
                key={product.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                custom={i}
                className="group relative bg-white border border-portfolio-gold/35 hover:border-portfolio-gold/65 rounded-[2.5rem] overflow-hidden shadow-[0_4px_30px_rgba(234,112,8,0.08)] hover:shadow-[0_4px_45px_rgba(234,112,8,0.18)] cursor-target transition-all duration-500"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-portfolio-gold/5 via-transparent to-transparent pointer-events-none" />

                <div className={`flex flex-col lg:flex-row items-stretch ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                  <div className="flex-1 lg:flex-[1.15] p-8 sm:p-12 md:p-14 flex flex-col justify-center">
                    {product.external ? (
                      <>
                        <div className="flex flex-wrap items-center gap-4 mb-5">
                          <img
                            src={product.logoSrc}
                            alt={product.title}
                            className="h-9 w-auto object-contain"
                          />
                          <div>
                            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-slate-500">
                              {product.tag}
                            </p>
                            {product.subtitle && (
                              <p className="text-sm font-medium text-slate-800 mt-0.5">
                                {product.subtitle}
                              </p>
                            )}
                          </div>
                        </div>

                        <h2 className="text-3xl sm:text-4xl font-bold text-[#121110] mb-5 tracking-tight">
                          <a
                            href={product.slug}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#881337] transition-colors"
                          >
                            {product.title}
                          </a>
                        </h2>
                      </>
                    ) : (
                      <>
                        <div className="flex flex-wrap items-center gap-4 mb-6">
                          <img
                            src={product.logoSrc}
                            alt={product.title}
                            className="h-8 w-auto object-contain"
                          />
                          <span className="text-[10px] font-bold uppercase tracking-widest text-portfolio-gold">
                            {product.tag}
                          </span>
                        </div>

                        <h2 className="text-3xl sm:text-4xl font-bold text-[#121110] mb-5 tracking-tight">
                          <Link to={product.slug} className="hover:text-portfolio-gold transition-colors">
                            {product.title}
                          </Link>
                        </h2>
                      </>
                    )}

                    <p className="text-[#5c544d] text-base leading-relaxed mb-6 max-w-xl">
                      {product.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-9">
                      {product.highlights.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-sm text-[#3d3832]">
                          <CheckCircle2 size={15} className="text-[#ea7008] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 flex-wrap">
                      {product.external ? (
                        <a
                          href={product.slug}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-lg px-5 py-2.5 text-sm font-medium whitespace-nowrap bg-[#881337] hover:bg-[#70102e] text-white inline-flex items-center transition-colors cursor-target"
                        >
                          {product.ctaLabel}
                        </a>
                      ) : (
                        <Link
                          to={product.slug}
                          className="btn-primary inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest rounded-full px-8 py-4 w-max cursor-target"
                        >
                          {product.ctaLabel} <ArrowRight size={16} />
                        </Link>
                      )}
                      <Link
                        to={product.quoteHref}
                        className="btn-ghost inline-flex items-center gap-2 text-[#121110] text-sm font-bold uppercase tracking-widest rounded-full px-8 py-4 w-max cursor-target"
                      >
                        Request Demo
                      </Link>
                    </div>
                  </div>

                  {product.external ? (
                    <a
                      href={product.slug}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Explore ${product.title}`}
                      className={cn(
                        'flex-1 lg:flex-[0.95] bg-[#faf8f5] border-t lg:border-t-0 border-[#ebe5df] relative flex items-center justify-center p-5 sm:p-7 min-h-[280px] md:min-h-[360px] overflow-hidden cursor-target',
                        isEven ? 'lg:border-l' : 'lg:border-r'
                      )}
                    >
                      <InteractiveGridPattern
                        className={cn(
                          '[mask-image:radial-gradient(320px_circle_at_center,white,transparent)]',
                          'inset-x-0 inset-y-[-30%] h-[160%] skew-y-12 opacity-30 text-[#ea7008]/20'
                        )}
                      />
                      <div className="relative z-10 w-full flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.02]">
                        <Visual />
                      </div>
                    </a>
                  ) : (
                    <Link
                      to={product.slug}
                      aria-label={`Explore ${product.title}`}
                      className={cn(
                        'flex-1 lg:flex-[0.95] bg-[#faf8f5] border-t lg:border-t-0 border-[#ebe5df] relative flex items-center justify-center p-5 sm:p-7 min-h-[280px] md:min-h-[360px] overflow-hidden cursor-target',
                        isEven ? 'lg:border-l' : 'lg:border-r'
                      )}
                    >
                      <InteractiveGridPattern
                        className={cn(
                          '[mask-image:radial-gradient(320px_circle_at_center,white,transparent)]',
                          'inset-x-0 inset-y-[-30%] h-[160%] skew-y-12 opacity-30 text-[#ea7008]/20'
                        )}
                      />
                      <div className="relative z-10 w-full flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.02]">
                        <Visual />
                      </div>
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </main>
  );
};

export default ProductsPage;
