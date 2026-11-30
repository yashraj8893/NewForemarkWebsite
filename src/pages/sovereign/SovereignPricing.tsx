import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { SEO } from '../../components/SEO';
import { SaaSFAQSection } from '../../components/products/SaaSProductPrimitives';

const setupTiers = [
  {
    id: 'solo-chambers',
    title: 'Solo / Small Chambers',
    subtitle: 'For independent advocates and small practices',
    description:
      'Replace physical diaries with a searchable digital case board, day-before hearing reminders, client profiles, and encrypted document folders.',
    features: [
      'Digital case diary and morning cause list',
      'Automated day-before hearing reminders',
      'Client records and matter conflict checks',
      'Encrypted document vault for petitions and orders',
    ],
  },
  {
    id: 'law-firm',
    title: 'Law Firm',
    subtitle: 'For litigation chambers and multi-advocate firms',
    description:
      'Equip Partners, Associates, Juniors, and Clerks with role-based permissions, task assignments, matter billing, and an optional Client Portal.',
    features: [
      'Role-based access for Partners, Associates & Clerks',
      'Associate task delegation and filing deadlines',
      'Appearance fee, retainer & court expense tracking',
      'Optional Client Portal with automated date updates',
    ],
  },
  {
    id: 'custom-multi-office',
    title: 'Custom / Multi-Office',
    subtitle: 'For regional practices and multi-city chambers',
    description:
      'Custom-scoped deployment across multiple offices with tailored chamber workflows, integrations, and guided migration of existing Excel case lists.',
    features: [
      'Multiple office branches under unified oversight',
      'Custom matter workflows and approval rules',
      'Practice-area revenue and workload reporting',
      'Guided Excel case migration and team onboarding',
    ],
  },
];

const pricingFaqs = [
  {
    q: 'Are client case documents secure?',
    a: 'Yes. Documents are encrypted, access is strictly role-based across Partners, Associates, and Clerks, and every view or download is logged.',
  },
  {
    q: 'Can juniors update next hearing dates from court?',
    a: 'Yes. Juniors and clerks can log brief daily proceedings and update the next date directly from their phone right after the hearing.',
  },
  {
    q: 'Can it fetch case status from public court websites?',
    a: 'Where courts provide reliable public status feeds, lookup helpers can be enabled, while confirmed next dates are always verified and maintained by your team.',
  },
];

const SovereignPricing = () => (
  <>
    <SEO
      title="Pricing | Lawyer Firm Management Solution by Foremark"
      description="Setup plans for Solo / Small Chambers, Law Firms, and Custom / Multi-Office practices by Foremark Technologies."
      canonicalUrl="https://foremark.in/products/lawyer-firm-management/pricing"
    />

    <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pt-12 sm:pt-16 pb-12">
      <div className="max-w-2xl">
        <span className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-3">
          Setup &amp; Pricing
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[#121110] leading-tight mb-5">
          Plans built for solo chambers and multi-office law firms
        </h1>
        <p className="text-base text-[#5c544d] leading-relaxed">
          Share your number of advocates, practice areas, and offices for a clear quotation and demo
          with sample matters.
        </p>
      </div>
    </section>

    <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pb-16 sm:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {setupTiers.map((tier, idx) => (
          <div
            key={tier.id}
            className={`p-7 sm:p-9 rounded-2xl border flex flex-col justify-between ${
              idx === 1 ? 'border-portfolio-gold/50 bg-[#faf8f5]' : 'border-[#ebe5df] bg-white'
            }`}
          >
            <div>
              <h2 className="text-2xl font-bold font-display text-[#121110] mb-2">{tier.title}</h2>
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
              to={`/products/lawyer-firm-management/contact?plan=${tier.id}`}
              className={`${
                idx === 1 ? 'btn-primary' : 'btn-ghost'
              } w-full text-center inline-flex items-center justify-center cursor-target`}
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
        subtitle="Common questions from advocates and managing partners."
        faqs={pricingFaqs}
      />
    </div>
  </>
);

export default SovereignPricing;
