import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarClock,
  CheckCircle2,
  FileLock2,
  Scale,
} from 'lucide-react';
import { SEO } from '../../components/SEO';
import { SaaSFAQSection } from '../../components/products/SaaSProductPrimitives';

type CourtBucket = 'All' | 'High Court' | 'District & NCLT';

const causeListData: {
  court: string;
  bucket: Exclude<CourtBucket, 'All'>;
  matter: string;
  stage: string;
  advocate: string;
}[] = [
  {
    court: 'Delhi High Court · Court 12',
    bucket: 'High Court',
    matter: 'ABC Pvt Ltd v. XYZ',
    stage: 'Arguments',
    advocate: 'Senior advocate + junior',
  },
  {
    court: 'Saket District Court',
    bucket: 'District & NCLT',
    matter: 'Property dispute — Mehta',
    stage: 'Evidence',
    advocate: 'Associate',
  },
  {
    court: 'NCLT Delhi',
    bucket: 'District & NCLT',
    matter: 'Insolvency — client company',
    stage: 'Admission',
    advocate: 'Partner',
  },
];

const matterLifecycle = [
  {
    step: '01',
    title: 'Intake',
    summary: 'Client & matter opened',
    description:
      'Client details, opposite party, court, case type, and fee terms recorded with a conflict check against existing clients.',
  },
  {
    step: '02',
    title: 'Filing',
    summary: 'Documents organised',
    description:
      'Petitions, annexures, vakalatnama, and court orders stored under the matter, searchable by name and date.',
  },
  {
    step: '03',
    title: 'Each Hearing',
    summary: 'Next date entered',
    description:
      'After the hearing, update the next date and short proceedings from your phone right after court. Clients can be informed automatically.',
  },
  {
    step: '04',
    title: 'Day-Before Reminder',
    summary: 'Automated alerts',
    description:
      'The assigned advocate and junior receive a reminder with court, item number, and attached file notes.',
  },
  {
    step: '05',
    title: 'Billing',
    summary: 'Fees & expenses',
    description:
      'Appearance fees, retainers, and court expenses tracked per matter with GST invoices.',
  },
];

const accessRoles = [
  {
    role: 'Partners',
    description: 'All matters, firm-wide billing, retainers, and team workload.',
  },
  {
    role: 'Associates / Juniors',
    description: 'Assigned matters, drafting tasks, and hearing reminders.',
  },
  {
    role: 'Clerks',
    description: 'Next dates, filing status, certified copies, and court listings.',
  },
  {
    role: 'Client Portal (Optional)',
    description: 'Clients check their own case status, hearing dates, and invoices securely.',
  },
];

const setupTiers = [
  {
    id: 'solo-chambers',
    title: 'Solo / Small Chambers',
    subtitle: 'For independent advocates and small practices',
    points: [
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
    points: [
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
    points: [
      'Multiple office branches under unified oversight',
      'Custom matter workflows and approval rules',
      'Practice-area revenue and workload reporting',
      'Guided Excel case migration and team onboarding',
    ],
  },
];

const lawyerFaqs = [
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

const SovereignOverview = () => {
  const [courtFilter, setCourtFilter] = useState<CourtBucket>('All');
  const visibleCauseList =
    courtFilter === 'All'
      ? causeListData
      : causeListData.filter((row) => row.bucket === courtFilter);

  return (
    <>
      <SEO
        title="Lawyer Firm Management Solution — A Digital Case Diary for Advocates & Law Firms"
        description="Track hearing dates, case files, morning cause lists, and client billing in one searchable board. Built for Indian advocates and law chambers by Foremark Technologies."
        canonicalUrl="https://foremark.in/products/lawyer-firm-management"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'Lawyer Firm Management Solution',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web, Android, iOS',
          provider: {
            '@type': 'Organization',
            name: 'Foremark Technologies',
            url: 'https://foremark.in',
          },
        }}
      />

      {/* ─── Hero Section ──────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col">
            <span className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest mb-4">
              Lawyer Firm Management · Foremark Technologies
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-bold font-display tracking-tight leading-[1.06] text-slate-900 mb-6">
              A Digital Case Diary for Advocates &amp; Law Firms
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              Keep hearing dates, case files, morning cause lists, and client billing in one
              searchable board so no date or file note slips through.
            </p>

            <div className="flex items-center gap-3 flex-wrap">
              <Link
                to="/products/lawyer-firm-management/contact"
                className="btn-primary inline-flex items-center gap-2 px-7 py-3.5 font-bold whitespace-nowrap cursor-target"
              >
                Request Demo
              </Link>
              <a
                href="#pricing"
                className="btn-ghost inline-flex items-center gap-2 px-7 py-3.5 font-medium whitespace-nowrap cursor-target"
              >
                View Pricing
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#faf8f5] border border-[#ebe5df] p-4 sm:p-6">
              <div className="rounded-2xl bg-white border border-[#ebe5df] shadow-sm overflow-hidden">
                <div className="px-4 sm:px-5 py-3 bg-[#f8f6f3] border-b border-[#ebe5df] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Scale size={14} className="text-[#ea7008]" />
                    <span className="text-xs font-bold text-[#121110]">Chamber Snapshot</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#8a8077]">Shared Board</span>
                </div>

                <div className="p-4 sm:p-5 space-y-4">
                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                    <div className="rounded-xl bg-[#faf8f5] border border-[#ebe5df] p-3">
                      <p className="text-[11px] text-[#8a8077]">Today&apos;s List</p>
                      <p className="text-base sm:text-lg font-bold font-mono text-[#ea7008] mt-0.5">
                        3 Matters
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#faf8f5] border border-[#ebe5df] p-3">
                      <p className="text-[11px] text-[#8a8077]">Active Cases</p>
                      <p className="text-base sm:text-lg font-bold font-mono text-[#121110] mt-0.5">
                        64 Open
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#faf8f5] border border-[#ebe5df] p-3">
                      <p className="text-[11px] text-[#8a8077]">Reminders</p>
                      <p className="text-base sm:text-lg font-bold font-mono text-[#121110] mt-0.5">
                        Day Prior
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl border border-[#ebe5df] p-3 flex items-start gap-2.5">
                      <CalendarClock size={15} className="text-[#ea7008] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-[#121110] block">Next-Date Alerts</span>
                        <span className="text-[11px] text-[#5c544d]">Court &amp; item notes</span>
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#ebe5df] p-3 flex items-start gap-2.5">
                      <FileLock2 size={15} className="text-[#ea7008] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-[#121110] block">Document Vault</span>
                        <span className="text-[11px] text-[#5c544d]">Petitions &amp; orders</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5-Step Matter Lifecycle ───────────────────────────── */}
      <section className="py-14 sm:py-20 border-t border-[#ebe5df]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-2.5">
                Matter Lifecycle
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight mb-3">
                Five steps from intake to billing
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Keep every hearing update, pleading, reminder, and appearance fee tied to the
                matter.
              </p>
            </div>
            <Link
              to="/products/lawyer-firm-management/features"
              className="text-sm font-semibold text-slate-900 hover:text-[#ea7008] transition-colors whitespace-nowrap shrink-0 cursor-target"
            >
              Explore all 6 modules →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {matterLifecycle.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-2xl border border-[#ebe5df] hover:border-[#ea7008]/35 transition-colors bg-[#faf8f5]/40 flex flex-col"
              >
                <span className="text-[#ea7008] text-xl font-bold font-mono mb-3">
                  {item.step}
                </span>
                <h3 className="text-lg font-semibold text-slate-900 mb-1 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs font-mono text-[#8a8077] mb-3">{item.summary}</p>
                <p className="text-xs sm:text-sm text-[#5c544d] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Morning Cause List Preview Table ──────────────────── */}
      <section className="py-14 sm:py-20 border-t border-[#ebe5df]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-2.5">
                Morning Cause List
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight mb-3">
                The morning cause list, from your own data
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Every morning the board lists today&apos;s matters across courts, benches, and
                appearing advocates.
              </p>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              {(['All', 'High Court', 'District & NCLT'] as CourtBucket[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCourtFilter(tab)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold border whitespace-nowrap transition-colors cursor-target ${
                    courtFilter === tab
                      ? 'bg-[#121110] text-white border-[#121110]'
                      : 'bg-white text-[#5c544d] border-[#ebe5df] hover:border-[#ea7008]/40'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#ebe5df] bg-white overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="bg-[#faf8f5] border-b border-[#ebe5df]">
                  <th className="py-4 px-6 text-xs font-mono uppercase tracking-wider text-[#8a8077]">
                    Court
                  </th>
                  <th className="py-4 px-6 text-xs font-mono uppercase tracking-wider text-[#8a8077]">
                    Matter
                  </th>
                  <th className="py-4 px-6 text-xs font-mono uppercase tracking-wider text-[#8a8077]">
                    Stage
                  </th>
                  <th className="py-4 px-6 text-xs font-mono uppercase tracking-wider text-[#8a8077]">
                    Appearing Advocate
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0ece7]">
                {visibleCauseList.map((row) => (
                  <tr key={row.matter}>
                    <td className="py-4 px-6 text-sm font-mono text-[#5c544d]">{row.court}</td>
                    <td className="py-4 px-6 text-sm font-bold text-[#121110]">{row.matter}</td>
                    <td className="py-4 px-6 text-sm font-mono font-semibold text-[#ea7008]">
                      {row.stage}
                    </td>
                    <td className="py-4 px-6 text-sm text-[#3d3832]">{row.advocate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-6 py-3 bg-[#faf8f5] border-t border-[#ebe5df] text-xs font-mono text-[#8a8077]">
              Sample data for illustration
            </div>
          </div>
        </div>
      </section>

      {/* ─── Role-Based Access ─────────────────────────────────── */}
      <section className="py-14 sm:py-20 border-t border-[#ebe5df]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-2.5">
              Access by Role
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight mb-3">
              Clear access for every role in the chamber
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Give juniors and clerks what they need in court while keeping partner billing and
              internal notes protected.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {accessRoles.map((item) => (
              <div
                key={item.role}
                className="p-6 sm:p-7 rounded-2xl border border-[#ebe5df] hover:border-[#ea7008]/35 transition-colors bg-[#faf8f5]/40"
              >
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.role}</h3>
                <p className="text-sm text-[#5c544d] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Setup Tiers ───────────────────────────────────────── */}
      <section id="pricing" className="py-14 sm:py-20 border-t border-[#ebe5df]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-2.5">
              Setup &amp; Pricing
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight mb-3">
              Three setup options for chambers and law firms
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Share your advocate and office count for a tailored quotation and live walkthrough.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {setupTiers.map((tier, idx) => (
              <div
                key={tier.id}
                className={`p-7 sm:p-8 rounded-2xl border flex flex-col justify-between ${
                  idx === 1
                    ? 'border-portfolio-gold/50 bg-[#faf8f5]'
                    : 'border-[#ebe5df] bg-white'
                }`}
              >
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{tier.title}</h3>
                  <p className="text-sm text-[#5c544d] mb-6">{tier.subtitle}</p>
                  <ul className="space-y-3 mb-8">
                    {tier.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-[#3d3832]">
                        <CheckCircle2 size={16} className="text-[#ea7008] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/products/lawyer-firm-management/contact?plan=${tier.id}`}
                  className={`${
                    idx === 1 ? 'btn-primary' : 'btn-ghost'
                  } w-full text-center inline-flex items-center justify-center whitespace-nowrap cursor-target`}
                >
                  Contact for Pricing
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQs ──────────────────────────────────────────────── */}
      <div className="pb-14 sm:pb-20">
        <SaaSFAQSection
          subtitle="Common questions from advocates and managing partners about security, court updates, and public case lookups."
          faqs={lawyerFaqs}
        />
      </div>
    </>
  );
};

export default SovereignOverview;
