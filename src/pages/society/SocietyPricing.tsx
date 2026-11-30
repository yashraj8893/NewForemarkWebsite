import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { SEO } from '../../components/SEO';
import { SaaSFAQSection } from '../../components/products/SaaSProductPrimitives';

const setupPlans = [
  {
    id: 'single-society',
    title: 'Single Society',
    subtitle: 'For an independent RWA or apartment complex',
    description:
      'Complete Resident App, Guard Gate App, and Committee Dashboard for one society with your own data under your RWA’s control.',
    features: [
      'Resident App + Guard Gate App + Committee Dashboard',
      '3-tap visitor photo entry, pre-approved passes & offline guard mode',
      'Monthly maintenance billing, UPI/card receipts & automated reminders',
      'Photo complaint helpdesk with technician SLAs, notices & polls',
      'Clubhouse booking and audit-ready income & expense reports',
    ],
  },
  {
    id: 'builder-fm',
    title: 'Builder / FM Company',
    subtitle: 'For builders and facility management firms running multiple societies',
    description:
      'Manage multiple housing societies and towers from one platform with per-society billing policies, staff attendance, and consolidated financial reporting.',
    features: [
      'Multi-society dashboard with separate rules per RWA or township',
      'Custom billing schedules, late-fee rules & defaulter tracking',
      'Centralized guard, housekeeping, and maintenance staff attendance',
      'Cross-society collection, expense, and vendor payout reports',
      'Guided onboarding and data migration for flats and corpus balances',
    ],
  },
];

const pricingFaqs = [
  {
    q: 'Why use an independent system instead of a shared ad-supported app?',
    a: 'Your RWA owns all resident records, financial ledgers, and society branding directly—with zero third-party ads or external control over your community data.',
  },
  {
    q: 'Does the Guard App work when gate internet goes down?',
    a: 'Yes. Visitor and delivery entries are stored offline on the guard device and synced automatically once connectivity returns, while visitor approvals fall back to phone calls.',
  },
  {
    q: 'Can it connect with our society boom barriers?',
    a: 'Yes. Boom barrier integration can be added using RFID tags or number-plate recognition cameras alongside the Guard App.',
  },
];

const SocietyPricing = () => (
  <>
    <SEO
      title="Pricing | Society Management Solution by Foremark"
      description="Society Management pricing for Single Society RWAs and Builder / FM Companies by Foremark Technologies."
      canonicalUrl="https://foremark.in/products/society-management/pricing"
    />

    <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pt-12 sm:pt-16 pb-12">
      <div className="max-w-2xl">
        <span className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-3">
          Setup &amp; Pricing
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[#121110] leading-tight mb-5">
          Plans built for RWAs and multi-society operators
        </h1>
        <p className="text-base text-[#5c544d] leading-relaxed">
          Share your number of wings, flats, and entry gates to get a custom quotation with setup
          scope and timeline.
        </p>
      </div>
    </section>

    <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pb-16 sm:pb-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {setupPlans.map((plan, idx) => (
          <div
            key={plan.id}
            className={`p-7 sm:p-10 rounded-2xl border flex flex-col justify-between ${
              idx === 1 ? 'border-portfolio-gold/50 bg-[#faf8f5]' : 'border-[#ebe5df] bg-white'
            }`}
          >
            <div>
              <h2 className="text-2xl font-bold font-display text-[#121110] mb-2">{plan.title}</h2>
              <p className="text-sm font-medium text-[#ea7008] mb-4">{plan.subtitle}</p>
              <p className="text-sm text-[#5c544d] leading-relaxed mb-6">{plan.description}</p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-[#3d3832]">
                    <CheckCircle2 size={16} className="text-[#ea7008] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to={`/products/society-management/contact?plan=${plan.id}`}
              className={`${
                idx === 1 ? 'btn-primary' : 'btn-ghost'
              } w-full sm:w-max inline-flex items-center justify-center cursor-target`}
            >
              Contact for Pricing
            </Link>
          </div>
        ))}
      </div>
    </section>

    <div className="pb-16 sm:pb-24">
      <SaaSFAQSection
        eyebrow="FAQ"
        headingAccent="questions"
        subtitle="Common questions from RWA secretaries, treasurers, and facility teams."
        faqs={pricingFaqs}
      />
    </div>
  </>
);

export default SocietyPricing;
