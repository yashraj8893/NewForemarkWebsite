import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { SEO } from '../../components/SEO';

const setupTiers = [
  {
    id: 'single-pg',
    title: 'Single PG Property',
    subtitle: 'For owners running one PG or hostel building',
    description:
      'Complete web owner panel and tenant mobile app for one property, covering room and bed allocation, monthly rent tracking, repair tickets, and KYC verification.',
    features: [
      'Floor-by-floor room and bed occupancy tracking',
      'Tenant onboarding with owner-managed login credentials',
      'Razorpay online payments and owner-confirmed offline cash',
      'Photo-based maintenance issue tracking and PG notices',
      '5-document KYC checklist and instant access revocation',
    ],
  },
  {
    id: 'multi-pg',
    title: 'Multi-PG / Hostel Chain',
    subtitle: 'For operators managing multiple PG buildings or branches',
    description:
      'Run multiple PG properties from a centralized owner dashboard with separate room layouts, staff roles, and consolidated monthly rent collection reporting.',
    features: [
      'Multi-property switcher and consolidated occupancy view',
      'Monthly expected vs. collected rent across every building',
      'Role access for managers, wardens, and accountants',
      'Pending and overdue rent reminders plus exportable logs',
      'Guided onboarding for existing rooms, beds, and tenants',
    ],
  },
];

const StayEasePricing = () => (
  <>
    <SEO
      title="Pricing | StayEase PG Management"
      description="StayEase setup and pricing tiers for Single PG Property and Multi-PG / Hostel Chain operators by Foremark Technologies."
      canonicalUrl="https://foremark.in/products/stayease/pricing"
    />

    <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pt-12 sm:pt-16 pb-12">
      <div className="max-w-2xl">
        <span className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-3">
          Setup &amp; Pricing
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[#121110] leading-tight mb-5">
          Pricing tailored to your PG properties
        </h1>
        <p className="text-base text-[#5c544d] leading-relaxed">
          Whether you manage one building or a multi-property hostel chain, reach out with your
          room and bed count for an exact quote.
        </p>
      </div>
    </section>

    <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pb-24 sm:pb-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {setupTiers.map((tier, idx) => (
          <div
            key={tier.id}
            className={`p-7 sm:p-10 rounded-2xl border flex flex-col justify-between ${
              idx === 1 ? 'border-portfolio-gold/50 bg-[#faf8f5]' : 'border-[#ebe5df] bg-white'
            }`}
          >
            <div>
              <h2 className="text-2xl font-bold font-display text-[#121110] mb-2">
                {tier.title}
              </h2>
              <p className="text-sm font-medium text-[#ea7008] mb-4">{tier.subtitle}</p>
              <p className="text-sm text-[#5c544d] leading-relaxed mb-6">{tier.description}</p>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-[#3d3832]">
                    <CheckCircle2 size={16} className="text-[#ea7008] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              to={`/products/stayease/contact?plan=${tier.id}`}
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
  </>
);

export default StayEasePricing;
