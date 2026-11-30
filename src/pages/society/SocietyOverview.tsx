import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  ClipboardList,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { SEO } from '../../components/SEO';
import { SaaSFAQSection } from '../../components/products/SaaSProductPrimitives';

const wingsData = [
  {
    id: 'all',
    name: 'All Wings · GreenPark CHS',
    summary: '140 flats · 2 gates',
    collectionPct: '89.4%',
    collectedAmount: '₹4,47,000',
    expectedAmount: '₹5,00,000',
    visitorsToday: '14',
    openTickets: '4',
    entries: [
      { title: 'Gate 1 · Delivery Pass', detail: 'Pre-approved entry · Guard App synced', status: 'Verified' },
      { title: 'B-108 · Lobby Light', detail: 'Assigned to electrician · SLA 4h', status: 'In Progress' },
    ],
  },
  {
    id: 'wing-a',
    name: 'Wing A · 60 Flats',
    summary: '60 flats · Gate 1',
    collectionPct: '93.2%',
    collectedAmount: '₹1,68,000',
    expectedAmount: '₹1,80,000',
    visitorsToday: '6',
    openTickets: '1',
    entries: [
      { title: 'A-402 · Guest Pass', detail: 'QR code entry at Gate 1', status: 'Entered' },
      { title: 'A-204 · Balcony Drain', detail: 'Plumber scheduled today', status: 'Scheduled' },
    ],
  },
  {
    id: 'wing-b',
    name: 'Wing B · 80 Flats',
    summary: '80 flats · Gate 2',
    collectionPct: '86.5%',
    collectedAmount: '₹2,79,000',
    expectedAmount: '₹3,20,000',
    visitorsToday: '8',
    openTickets: '3',
    entries: [
      { title: 'Gate 2 · Daily Help', detail: 'Morning staff attendance logged', status: 'Checked In' },
      { title: 'B-401 · Intercom Check', detail: 'Technician assigned', status: 'Open' },
    ],
  },
];

const threeApps = [
  {
    icon: ShieldCheck,
    role: 'Security Gate',
    title: 'Guard App',
    points: [
      '3-tap visitor entry with photo capture built for gate tablets',
      'Pre-approved guest and delivery passes with instant resident alerts',
      'Works offline during network drops and syncs automatically later',
    ],
  },
  {
    icon: Smartphone,
    role: 'Flat Owners & Tenants',
    title: 'Resident App',
    points: [
      'Approve or deny gate visitors and track daily help attendance',
      'Pay maintenance via UPI/card with instant digital receipts',
      'Raise complaints with photos and book clubhouse or court slots',
    ],
  },
  {
    icon: ClipboardList,
    role: 'RWA & Facility Team',
    title: 'Committee / FM Dashboard',
    points: [
      'Automated monthly maintenance invoices with late-fee rules',
      'Complaint assignment with technician SLAs and resolution tracking',
      'Digital notices, AGM voting polls, and transparent expense reports',
    ],
  },
];

const beforeAfterRows = [
  {
    area: 'Notices & Updates',
    before: 'Notices taped to lift doors and missed on busy WhatsApp groups',
    after: 'Digital notices, polls, and meeting alerts delivered in every resident’s app',
  },
  {
    area: 'Maintenance Billing',
    before: 'Cheques and cash collected at the office with manual defaulter lists',
    after: 'In-app maintenance invoices, UPI/card payment with instant receipt, and automatic reminders',
  },
  {
    area: 'Gate Security',
    before: 'Paper visitor registers with unreadable phone numbers at the gate',
    after: '3-tap visitor photo entry, pre-approved guest passes, and offline guard sync',
  },
  {
    area: 'Complaints & Repairs',
    before: 'Verbal complaints forgotten with no clear accountability',
    after: 'Photo-attached tickets assigned to staff with SLAs and live closure status',
  },
  {
    area: 'Society Funds',
    before: 'Residents unsure what maintenance funds paid for each month',
    after: 'Society expenses, vouchers, and audit reports visible cleanly to residents',
  },
];

const pricingPlans = [
  {
    id: 'single-society',
    title: 'Single Society',
    subtitle: 'For an independent RWA or apartment complex',
    points: [
      'Resident App + Guard Gate App + Committee Dashboard',
      'Visitor photo entry, pre-approved passes & offline guard mode',
      'Monthly maintenance billing, UPI/card receipts & defaulter tracking',
      'Photo-based complaint helpdesk, notices, polls & clubhouse booking',
      'Income, expense, and transparent audit reports',
    ],
  },
  {
    id: 'builder-fm',
    title: 'Builder / FM Company',
    subtitle: 'For builders and facility management firms running multiple societies',
    points: [
      'Multi-society control center with separate rules per society',
      'Custom maintenance billing schedules and late-fee policies per wing',
      'Centralized guard, housekeeping, and technician attendance logs',
      'Cross-society collection, defaulter, and expense reporting',
      'Guided onboarding and data import for flats and opening balances',
    ],
  },
];

const societyFaqs = [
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

const SocietyOverview = () => {
  const [selectedWing, setSelectedWing] = useState(wingsData[0].id);
  const wing = wingsData.find((w) => w.id === selectedWing) || wingsData[0];

  return (
    <>
      <SEO
        title="Society Management App Your RWA Owns | Foremark Technologies"
        description="Handle gate entries, monthly maintenance billing, and resident complaints with full data control. Built for Indian RWAs, housing societies, and facility managers."
        canonicalUrl="https://foremark.in/products/society-management"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'Society Management Solution',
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
              Society Management · Foremark Technologies
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-bold font-display tracking-tight leading-[1.06] text-slate-900 mb-6">
              Society Management App Your RWA Owns
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-8 max-w-xl">
              Manage gate entries, maintenance billing, and resident complaints with full data
              control and zero third-party ads.
            </p>

            <div className="flex items-center gap-3 flex-wrap">
              <Link
                to="/products/society-management/contact"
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
                <div className="px-4 sm:px-5 py-3 bg-[#f8f6f3] border-b border-[#ebe5df] flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-2">
                    <Building2 size={14} className="text-[#ea7008]" />
                    <label htmlFor="society-wing-switcher" className="sr-only">
                      Select wing
                    </label>
                    <select
                      id="society-wing-switcher"
                      value={selectedWing}
                      onChange={(e) => setSelectedWing(e.target.value)}
                      className="text-xs font-bold text-[#121110] bg-white border border-[#ebe5df] rounded-lg px-2.5 py-1 focus:outline-none focus:border-[#ea7008] cursor-target"
                    >
                      {wingsData.map((w) => (
                        <option key={w.id} value={w.id}>
                          {w.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <span className="text-[11px] font-mono text-[#8a8077]">{wing.summary}</span>
                </div>

                <div className="p-4 sm:p-5 space-y-4">
                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                    <div className="rounded-xl bg-[#faf8f5] border border-[#ebe5df] p-3">
                      <p className="text-[11px] text-[#8a8077]">Maintenance</p>
                      <p className="text-base sm:text-lg font-bold font-mono text-[#ea7008] mt-0.5">
                        {wing.collectionPct}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#faf8f5] border border-[#ebe5df] p-3">
                      <p className="text-[11px] text-[#8a8077]">Visitors Today</p>
                      <p className="text-base sm:text-lg font-bold font-mono text-[#121110] mt-0.5">
                        {wing.visitorsToday}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#faf8f5] border border-[#ebe5df] p-3">
                      <p className="text-[11px] text-[#8a8077]">Open Tickets</p>
                      <p className="text-base sm:text-lg font-bold font-mono text-[#121110] mt-0.5">
                        {wing.openTickets}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="rounded-xl border border-[#ebe5df] p-3">
                      <span className="text-[11px] text-[#8a8077] block">Collected This Month</span>
                      <span className="font-mono font-bold text-[#121110] text-sm mt-0.5 block">
                        {wing.collectedAmount}
                      </span>
                    </div>
                    <div className="rounded-xl border border-[#ebe5df] p-3">
                      <span className="text-[11px] text-[#8a8077] block">Expected Total</span>
                      <span className="font-mono font-bold text-[#5c544d] text-sm mt-0.5 block">
                        {wing.expectedAmount}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#ebe5df] overflow-hidden">
                    <div className="px-3.5 py-2 bg-[#faf8f5] border-b border-[#ebe5df] flex items-center justify-between">
                      <span className="text-xs font-bold text-[#121110]">Gate &amp; Helpdesk</span>
                      <span className="text-[11px] font-mono text-[#8a8077]">RWA Control</span>
                    </div>
                    <div className="divide-y divide-[#f0ece7]">
                      {wing.entries.map((entry) => (
                        <div
                          key={entry.title}
                          className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
                        >
                          <div className="min-w-0">
                            <p className="font-semibold text-[#121110] truncate">{entry.title}</p>
                            <p className="text-[11px] font-mono text-[#8a8077] truncate">
                              {entry.detail}
                            </p>
                          </div>
                          <span className="text-[11px] font-mono font-semibold text-[#ea7008] shrink-0">
                            {entry.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Three User Apps Section ───────────────────────────── */}
      <section className="py-14 sm:py-20 border-t border-[#ebe5df]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-2.5">
                Three User Apps
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight mb-3">
                Three apps built for three different roles
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Security guards, flat residents, and committee members each get a clear view for
                their daily tasks.
              </p>
            </div>
            <Link
              to="/products/society-management/features"
              className="text-sm font-semibold text-slate-900 hover:text-[#ea7008] transition-colors whitespace-nowrap shrink-0 cursor-target"
            >
              Explore all 6 modules →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {threeApps.map((app) => {
              const Icon = app.icon;
              return (
                <div
                  key={app.title}
                  className="p-6 sm:p-7 rounded-2xl border border-[#ebe5df] hover:border-[#ea7008]/35 transition-colors bg-white flex flex-col"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#faf8f5] border border-[#ebe5df] flex items-center justify-center text-[#ea7008]">
                      <Icon size={18} />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#8a8077] block">
                        {app.role}
                      </span>
                      <h3 className="text-lg font-semibold text-slate-900">{app.title}</h3>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {app.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-[#3d3832] leading-relaxed"
                      >
                        <CheckCircle2 size={15} className="text-[#ea7008] shrink-0 mt-1" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Before vs After Comparison Table ──────────────────── */}
      <section className="py-14 sm:py-20 border-t border-[#ebe5df]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-2.5">
              Before vs After
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight mb-3">
              How monthly society operations change
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Replace lift-door notices, manual defaulter lists, and cheque confusion with a single
              record.
            </p>
          </div>

          <div className="rounded-2xl border border-[#ebe5df] bg-white overflow-x-auto">
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr className="bg-[#faf8f5] border-b border-[#ebe5df]">
                  <th className="py-4 px-6 text-xs font-mono uppercase tracking-wider text-[#8a8077]">
                    Area
                  </th>
                  <th className="py-4 px-6 text-xs font-mono uppercase tracking-wider text-[#8a8077]">
                    Before
                  </th>
                  <th className="py-4 px-6 text-xs font-mono uppercase tracking-wider text-[#ea7008]">
                    After (With Your RWA App)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0ece7]">
                {beforeAfterRows.map((row) => (
                  <tr key={row.area}>
                    <td className="py-4 px-6 text-sm font-bold text-[#121110] align-top whitespace-nowrap">
                      {row.area}
                    </td>
                    <td className="py-4 px-6 text-sm text-[#5c544d] align-top leading-relaxed">
                      {row.before}
                    </td>
                    <td className="py-4 px-6 text-sm text-[#121110] font-medium align-top leading-relaxed bg-[#faf8f5]/40">
                      {row.after}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── Pricing Plans ─────────────────────────────────────── */}
      <section id="pricing" className="py-14 sm:py-20 border-t border-[#ebe5df]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-2.5">
              Setup &amp; Pricing
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight mb-3">
              Setup plans for RWAs and builders
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Share your flat count and gate count for a clear quotation tailored to your society.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pricingPlans.map((plan, idx) => (
              <div
                key={plan.id}
                className={`p-7 sm:p-8 rounded-2xl border flex flex-col justify-between ${
                  idx === 1
                    ? 'border-portfolio-gold/50 bg-[#faf8f5]'
                    : 'border-[#ebe5df] bg-white'
                }`}
              >
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2 tracking-tight">
                    {plan.title}
                  </h3>
                  <p className="text-sm text-[#5c544d] mb-6">{plan.subtitle}</p>

                  <ul className="space-y-3 mb-8">
                    {plan.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-[#3d3832]">
                        <CheckCircle2 size={16} className="text-[#ea7008] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/products/society-management/contact?plan=${plan.id}`}
                  className={`${
                    idx === 1 ? 'btn-primary' : 'btn-ghost'
                  } w-full sm:w-max inline-flex items-center justify-center whitespace-nowrap cursor-target`}
                >
                  Contact for Pricing
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3 Short FAQs ──────────────────────────────────────── */}
      <div className="pb-14 sm:pb-20">
        <SaaSFAQSection
          subtitle="Answers on RWA data ownership, offline gate operation, and boom barrier add-ons."
          faqs={societyFaqs}
        />
      </div>
    </>
  );
};

export default SocietyOverview;
