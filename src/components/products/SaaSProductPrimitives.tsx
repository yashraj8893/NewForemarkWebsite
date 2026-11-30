import { Fragment, useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Minus,
  type LucideIcon,
} from 'lucide-react';

export const saasFadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] },
  }),
};

interface ProductSubLayoutProps {
  productName: string;
  productTag: string;
  basePath: string;
}

/** Shared sticky product sub-navbar and Outlet wrapper for multi-page SaaS products. */
export const ProductSubLayout = ({
  productName,
  productTag,
  basePath,
}: ProductSubLayoutProps) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  const subNavItems = [
    { label: 'Overview', to: basePath, end: true },
    { label: 'Features', to: `${basePath}/features`, end: false },
    { label: 'Pricing', to: `${basePath}/pricing`, end: false },
    { label: 'Book Demo / Contact', to: `${basePath}/contact`, end: false },
  ];

  return (
    <div className="relative w-full bg-white text-[#1a1816] overflow-x-hidden selection:bg-[#ea7008] selection:text-white">
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-y border-[#ebe5df]">
        <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <Link
                to="/products"
                className="text-xs font-medium text-[#8a8077] hover:text-[#121110] inline-flex items-center gap-1 transition-colors cursor-target shrink-0"
              >
                <ArrowLeft size={13} />
                <span>Products</span>
              </Link>
              <span className="text-[#d4cfc9]">/</span>
              <Link
                to={basePath}
                className="text-sm font-bold font-display text-[#121110] tracking-tight hover:text-[#ea7008] transition-colors cursor-target truncate"
              >
                {productName}
              </Link>
              <span className="hidden xl:inline-block text-[11px] font-mono text-[#8a8077] border-l border-[#ebe5df] pl-3 shrink-0">
                {productTag}
              </span>
            </div>

            <Link
              to={`${basePath}/contact`}
              className="md:hidden inline-flex items-center gap-1 text-xs font-semibold text-[#ea7008] cursor-target shrink-0"
            >
              Book Demo <ArrowRight size={12} />
            </Link>
          </div>

          <nav
            aria-label={`${productName} sections`}
            className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-1 md:pb-0 no-scrollbar"
          >
            {subNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap transition-all cursor-target ${
                    isActive
                      ? 'bg-[#121110] text-white font-semibold'
                      : 'text-[#5c544d] hover:text-[#ea7008] hover:bg-[#faf8f5]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      <Outlet />
    </div>
  );
};

export interface SaaSFAQItem {
  q: string;
  a: string;
}

export const SaaSFAQSection = ({
  eyebrow = 'Inquiries & FAQ',
  headingAccent = 'questions',
  subtitle,
  faqs,
}: {
  eyebrow?: string;
  headingAccent?: string;
  subtitle: string;
  faqs: SaaSFAQItem[];
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="py-14 sm:py-20 max-w-7xl mx-auto px-6 relative z-10">
      <div className="faq-card bg-[#121110] border border-portfolio-gold/35 hover:border-portfolio-gold/60 shadow-[0_4px_30px_rgba(234,112,8,0.12)] rounded-3xl md:rounded-4xl p-6 sm:p-8 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 transition-all duration-500 relative before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#ea7008]/40 before:to-transparent">
        <div className="faq-heading lg:col-span-4 flex flex-col justify-start pt-2">
          <span className="text-portfolio-gold text-xs font-semibold uppercase tracking-widest block mb-3">
            {eyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white mb-4 leading-tight">
            Frequently asked <br />
            <span className="text-portfolio-gold">{headingAccent}</span>
          </h2>
          <p className="text-[#a89f91] text-sm leading-relaxed max-w-xs font-normal">{subtitle}</p>
        </div>

        <div className="faq-items lg:col-span-8 flex flex-col gap-3 sm:gap-4">
          {faqs.map((faq, i) => (
            <div
              key={faq.q}
              className={`faq-item transition-all duration-300 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-7 border ${
                openFaq === i
                  ? 'bg-portfolio-gold/[0.08] border-portfolio-gold/50 shadow-[0_4px_20px_rgba(234,112,8,0.12)]'
                  : 'bg-white/[0.03] border-white/10 hover:border-portfolio-gold/45 hover:bg-white/[0.06]'
              }`}
            >
              <button
                type="button"
                aria-expanded={openFaq === i}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 sm:gap-6 text-left group cursor-target"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <span className="text-xs text-portfolio-gold/80 shrink-0 font-semibold font-mono">
                    0{i + 1}
                  </span>
                  <span
                    className={`text-sm md:text-base font-semibold leading-snug transition-colors duration-300 ${
                      openFaq === i
                        ? 'text-portfolio-gold'
                        : 'text-white group-hover:text-portfolio-gold'
                    }`}
                  >
                    {faq.q}
                  </span>
                </div>
                <div
                  className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                    openFaq === i
                      ? 'border-portfolio-gold bg-portfolio-gold/20 rotate-45'
                      : 'border-white/20 group-hover:border-portfolio-gold'
                  }`}
                >
                  <span
                    className={`text-lg leading-none font-light transition-colors duration-300 ${
                      openFaq === i
                        ? 'text-portfolio-gold'
                        : 'text-[#a89f91] group-hover:text-portfolio-gold'
                    }`}
                  >
                    +
                  </span>
                </div>
              </button>

              <div
                className={`faq-answer overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.21,0.45,0.32,0.9)] ${
                  openFaq === i ? 'max-h-[500px] opacity-100 mt-3 sm:mt-4' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="text-[#a89f91] text-xs sm:text-sm leading-relaxed pr-4 sm:pr-12 pl-7 sm:pl-8">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const SaaSBottomCTA = ({
  title,
  description,
  demoHref,
  pricingHref,
  badges,
}: {
  title: string;
  description: string;
  demoHref: string;
  pricingHref: string;
  badges?: { icon: LucideIcon; label: string }[];
}) => (
  <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pb-20 sm:pb-32 pt-4">
    <div className="bg-[#121110] border border-portfolio-gold/35 hover:border-portfolio-gold/60 shadow-[0_4px_30px_rgba(234,112,8,0.12)] rounded-3xl md:rounded-4xl p-8 sm:p-12 md:p-24 text-white relative overflow-hidden flex flex-col items-center text-center transition-all duration-500 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#ea7008]/40 before:to-transparent">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-portfolio-gold/[0.08] blur-[120px] rounded-full pointer-events-none" />
      <div className="relative z-10 max-w-3xl">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold font-display tracking-tight mb-5 md:mb-8 text-white leading-tight">
          {title}
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-[#a89f91] mb-8 md:mb-12 leading-relaxed">
          {description}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            to={demoHref}
            className="inline-flex items-center gap-2 px-9 py-4 uppercase tracking-[0.16em] text-xs sm:text-sm cursor-target rounded-full font-bold text-[#121110] bg-white hover:bg-[#f7f5f2] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_4px_25px_rgba(255,255,255,0.12)] border border-white group"
          >
            Book a Free Demo{' '}
            <ArrowUpRight
              size={18}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </Link>
          <Link
            to={pricingHref}
            className="inline-flex items-center gap-2 px-8 py-4 uppercase tracking-[0.14em] text-xs sm:text-sm cursor-target rounded-full font-semibold text-white border border-white/25 hover:border-portfolio-gold hover:text-portfolio-gold transition-all"
          >
            View Pricing
          </Link>
        </div>
        {badges && badges.length > 0 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-[#a89f91]">
            {badges.map((b) => {
              const Icon = b.icon;
              return (
                <span key={b.label} className="inline-flex items-center gap-1.5">
                  <Icon size={13} className="text-portfolio-gold" /> {b.label}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </div>
  </section>
);

export interface AlternatingFeatureItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  points: string[];
  icon: LucideIcon;
  previewTitle: string;
  previewBadge: string;
  previewRows: { label: string; value: string; note?: string }[];
  previewFooter: string;
  previewFooterBrand: string;
}

export const SaaSAlternatingFeatures = ({ items }: { items: AlternatingFeatureItem[] }) => (
  <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 py-16 sm:py-24">
    <div className="flex flex-col gap-16 sm:gap-24">
      {items.map((feat, i) => {
        const Icon = feat.icon;
        const reverse = i % 2 === 1;
        return (
          <motion.div
            key={feat.id}
            variants={saasFadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            custom={i % 2}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            <div className={`lg:col-span-6 flex flex-col ${reverse ? 'lg:order-2' : ''}`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#faf8f5] border border-[#ebe5df] flex items-center justify-center text-[#ea7008]">
                  <Icon size={18} />
                </div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#ea7008] font-semibold">
                  {feat.tag}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#121110] tracking-tight mb-4">
                {feat.title}
              </h2>

              <p className="text-[#5c544d] text-base leading-relaxed mb-6">{feat.description}</p>

              <ul className="space-y-2.5">
                {feat.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-[#3d3832]">
                    <CheckCircle2 size={16} className="text-[#ea7008] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
              <div className="rounded-2xl bg-[#faf8f5] border border-[#ebe5df] p-5 sm:p-7">
                <div className="rounded-xl bg-white border border-[#ebe5df] shadow-sm overflow-hidden">
                  <div className="px-4 py-3 bg-[#f8f6f3] border-b border-[#ebe5df] flex items-center justify-between">
                    <span className="text-xs font-bold text-[#121110]">{feat.previewTitle}</span>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#ea7008]">
                      {feat.previewBadge}
                    </span>
                  </div>
                  <div className="divide-y divide-[#f0ece7]">
                    {feat.previewRows.map((row) => (
                      <div
                        key={row.label}
                        className="px-4 py-3 flex items-center justify-between gap-4 text-xs sm:text-sm"
                      >
                        <span className="text-[#5c544d]">{row.label}</span>
                        <div className="text-right">
                          <span className="font-mono font-semibold text-[#121110] block">
                            {row.value}
                          </span>
                          {row.note && (
                            <span className="text-[10px] font-mono text-[#8a8077]">{row.note}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-2.5 bg-[#121110] text-white text-[11px] font-mono flex items-center justify-between">
                    <span className="text-[#a89f91]">{feat.previewFooter}</span>
                    <span className="text-[#ea7008]">{feat.previewFooterBrand}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  </section>
);

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  monthlyPrice: string;
  yearlyPrice: string;
  popular: boolean;
  ctaLabel: string;
  features: string[];
}

export type ComparisonCell = boolean | string;

export interface ComparisonGroup {
  category: string;
  items: { feature: string; tier1: ComparisonCell; tier2: ComparisonCell; tier3: ComparisonCell }[];
}

const renderCell = (value: ComparisonCell): ReactNode => {
  if (value === true) return <Check size={16} className="text-[#ea7008] mx-auto" aria-label="Included" />;
  if (value === false) return <Minus size={15} className="text-[#c9c2b9] mx-auto" aria-label="Not included" />;
  return <span className="text-xs font-mono font-semibold text-[#121110]">{value}</span>;
};

export const SaaSPricingTemplate = ({
  eyebrow,
  title,
  subtitle,
  plans,
  comparisonGroups,
  comparisonColumns,
  contactBasePath,
  faqs,
  faqSubtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  plans: PricingTier[];
  comparisonGroups: ComparisonGroup[];
  comparisonColumns: [string, string, string];
  contactBasePath: string;
  faqs: SaaSFAQItem[];
  faqSubtitle: string;
}) => {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('yearly');

  return (
    <>
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pt-12 sm:pt-16 pb-12">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-3"
          >
            {eyebrow}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[#121110] leading-tight mb-5"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-base text-[#5c544d] leading-relaxed mb-8"
          >
            {subtitle}
          </motion.p>

          <div className="inline-flex items-center gap-2 p-1.5 rounded-full bg-[#faf8f5] border border-[#ebe5df]">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-target ${
                billing === 'monthly'
                  ? 'bg-[#121110] text-white shadow-sm'
                  : 'text-[#5c544d] hover:text-[#121110]'
              }`}
            >
              Monthly Billing
            </button>
            <button
              type="button"
              onClick={() => setBilling('yearly')}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-target inline-flex items-center gap-2 ${
                billing === 'yearly'
                  ? 'bg-[#121110] text-white shadow-sm'
                  : 'text-[#5c544d] hover:text-[#121110]'
              }`}
            >
              <span>Yearly Billing</span>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#ea7008]">
                Save 20%
              </span>
            </button>
          </div>
          <p className="text-xs font-mono text-[#ea7008] mt-3">Save 20% on Annual Billing</p>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pb-20 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan, i) => {
            const displayPrice = billing === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;
            return (
              <motion.div
                key={plan.id}
                variants={saasFadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className={`rounded-3xl p-7 sm:p-9 border flex flex-col justify-between transition-all duration-300 ${
                  plan.popular
                    ? 'bg-[#faf8f5] border-portfolio-gold/65 shadow-[0_12px_40px_rgba(234,112,8,0.1)]'
                    : 'bg-white border-[#ebe5df] hover:border-portfolio-gold/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h2 className="text-xl sm:text-2xl font-bold font-display text-[#121110]">
                      {plan.name}
                    </h2>
                    {plan.popular && (
                      <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-[#ea7008] text-white font-bold shrink-0">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#5c544d] mb-6">{plan.subtitle}</p>

                  <div className="pb-6 mb-6 border-b border-[#ebe5df]">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-bold font-display text-[#121110]">
                        {displayPrice}
                      </span>
                      <span className="text-xs font-mono text-[#8a8077]">/ month</span>
                    </div>
                    <p className="text-[11px] font-mono text-[#8a8077] mt-1">
                      {billing === 'yearly' ? 'Billed annually (Save 20%)' : 'Billed monthly'} · GST
                      extra
                    </p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#3d3832]">
                        <Check size={16} className="text-[#ea7008] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`${contactBasePath}?plan=${plan.id}&billing=${billing}`}
                  className={`${
                    plan.popular ? 'btn-primary' : 'btn-ghost'
                  } w-full inline-flex items-center justify-center gap-2 text-center cursor-target`}
                >
                  {plan.ctaLabel} <ArrowRight size={15} />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="py-20 sm:py-24 border-t border-[#ebe5df]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16">
          <div className="max-w-2xl mb-12">
            <span className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-3">
              Plan Comparison
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#121110] tracking-tight">
              Compare every plan side by side
            </h2>
          </div>

          <div className="rounded-2xl border border-[#ebe5df] bg-white overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="bg-[#faf8f5] border-b border-[#ebe5df]">
                  <th className="py-4 px-6 text-xs font-mono uppercase tracking-wider text-[#8a8077]">
                    Capability
                  </th>
                  <th className="py-4 px-5 text-sm font-bold text-[#121110] text-center">
                    {comparisonColumns[0]}
                  </th>
                  <th className="py-4 px-5 text-sm font-bold text-[#ea7008] text-center">
                    {comparisonColumns[1]}
                  </th>
                  <th className="py-4 px-5 text-sm font-bold text-[#121110] text-center">
                    {comparisonColumns[2]}
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonGroups.map((group) => (
                  <Fragment key={group.category}>
                    <tr className="bg-[#faf8f5]/50 border-y border-[#ebe5df]">
                      <td
                        colSpan={4}
                        className="py-3 px-6 text-[11px] font-mono uppercase tracking-widest text-[#ea7008] font-bold"
                      >
                        {group.category}
                      </td>
                    </tr>
                    {group.items.map((item) => (
                      <tr key={item.feature} className="border-b border-[#f0ece7] last:border-b-0">
                        <td className="py-3.5 px-6 text-sm text-[#3d3832]">{item.feature}</td>
                        <td className="py-3.5 px-5 text-center">{renderCell(item.tier1)}</td>
                        <td className="py-3.5 px-5 text-center bg-[#faf8f5]/40">
                          {renderCell(item.tier2)}
                        </td>
                        <td className="py-3.5 px-5 text-center">{renderCell(item.tier3)}</td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="pb-12 sm:pb-16">
        <SaaSFAQSection
          eyebrow="Pricing FAQ"
          headingAccent="questions"
          subtitle={faqSubtitle}
          faqs={faqs}
        />
      </div>
    </>
  );
};
