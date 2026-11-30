import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BedDouble,
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  Smartphone,
  UserPlus,
  Wallet,
} from 'lucide-react';
import { SEO } from '../../components/SEO';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] },
  }),
};

interface FeatureSection {
  id: string;
  tag: string;
  title: string;
  description: string;
  points: string[];
  icon: typeof BedDouble;
  previewTitle: string;
  previewRows: { label: string; value: string; note?: string }[];
  previewFooter: string;
}

const featureSections: FeatureSection[] = [
  {
    id: 'room-bed-management',
    tag: '01 · Occupancy & Rooms',
    title: 'Floor, Room & Bed Management',
    description:
      'Track occupancy floor by floor and bed by bed across Ground, 1st, and 2nd floors. Vacant beds and rooms are flagged immediately with a one-tap Assign shortcut and per-bed rent visibility.',
    points: [
      'Floor-by-floor view across Single, 2-Sharing, and 3-Sharing rooms',
      'Live occupancy stats (Total Rooms, Occupied, Vacant, Partial Occupancy)',
      'Vacant rooms flagged with a one-tap Assign action for quick onboarding',
      'Room side-panel listing current tenants, sharing type, and rent per bed',
    ],
    icon: BedDouble,
    previewTitle: 'Room Management · 3 Floors',
    previewRows: [
      { label: 'Room A-101', value: 'Occupied (2/2)', note: '2-Sharing · ₹6,000/bed' },
      { label: 'Room A-102', value: 'Vacant · Assign', note: 'Single · ₹9,500/mo' },
      { label: 'Room B-203', value: 'Partial (1/2)', note: '1 free bed' },
      { label: 'Overall Occupancy', value: '71% (18/23 beds)', note: '10/14 rooms filled' },
    ],
    previewFooter: 'Live bed availability across every floor',
  },
  {
    id: 'tenant-onboarding-access',
    tag: '02 · Onboarding & Access Control',
    title: 'Digital Tenant Onboarding & Access Control',
    description:
      'Capture personal info, room assignment, rent terms, security deposit, and tenant login credentials in a single form with a live Tenant Preview. Revoke access anytime with 30-day data safety retention.',
    points: [
      'All-in-one Add Tenant form with live Tenant Preview & Vacant Rooms picker',
      'Owner sets tenant username & password; separate role sign-in toggle in app',
      'Immediate Access Revoked screen when a resident is removed by the owner',
      '30-day data retention after removal plus one-tap Contact PG Owner support',
    ],
    icon: UserPlus,
    previewTitle: 'Add Tenant & Role Sign-In',
    previewRows: [
      { label: 'Sign-In Toggle', value: 'Tenant / PG Owner', note: 'Role-isolated' },
      { label: 'Room & Terms', value: 'A-102 · ₹8,000/mo', note: 'Due 5th of month' },
      { label: 'Security Deposit', value: '₹12,000', note: 'Recorded at move-in' },
      { label: 'Revoked Access', value: '30-Day Retention', note: 'Instant lock' },
    ],
    previewFooter: 'Owners retain full control over every login',
  },
  {
    id: 'rent-billing-tracking',
    tag: '03 · Rent & Utility Billing',
    title: 'Automated Rent Tracking, Razorpay & Offline Cash',
    description:
      'See who has paid, who is pending or overdue, and how every rupee arrived. Track Razorpay online payments and owner-confirmed offline cash separately with one-click payment reminders.',
    points: [
      'Dual payment modes: Razorpay (UPI, cards, net banking, wallets) & Cash / Offline',
      'Expected vs. Collected vs. Pending vs. Overdue KPI cards & monthly trend bars',
      'Itemized Payment Summary (Monthly Rent, Processing Fee, Late Fee, Total)',
      'One-click Remind button for pending and overdue tenants plus utility tracking',
    ],
    icon: Wallet,
    previewTitle: 'Rent Tracking · Monthly View',
    previewRows: [
      { label: 'Total Expected', value: '₹63,000', note: '18 active tenants' },
      { label: 'Razorpay Collected', value: '₹35,100', note: 'UPI / Cards / Net Banking' },
      { label: 'Offline Confirmed', value: '₹18,900', note: 'Owner verified cash' },
      { label: 'Pending / Overdue', value: '₹9,000', note: 'Remind action ready' },
    ],
    previewFooter: 'Zero confusion between online and cash collections',
  },
  {
    id: 'tenant-app-helpdesk',
    tag: '04 · Tenant Mobile App',
    title: 'Tenant Home, Notices & Issue Helpdesk',
    description:
      'Give residents everything they need on their phone: rent due shortcut, PG notices, payment history, profile & room details, and photo-attached maintenance complaints synced to your dashboard.',
    points: [
      'Tenant Home with Rent Due card, Quick Actions, PG Notices & Recent Payments',
      'Raise Issue form with Category, Priority (High/Medium/Low) & optional photo',
      'Live status progression across Open, In Progress, and Resolved under My Issues',
      'One-tap call or chat with the PG owner directly from My Profile',
    ],
    icon: Smartphone,
    previewTitle: 'Tenant App · Issues & Notices',
    previewRows: [
      { label: 'Quick Actions', value: 'Pay · Issue · Docs', note: '1-tap shortcuts' },
      { label: 'PG Notices', value: 'Broadcast Alerts', note: 'Water / Rent notices' },
      { label: 'Issue Priority', value: 'High / Medium / Low', note: 'Photo attached' },
      { label: 'Ticket Status', value: 'Open → Resolved', note: 'Synced to Owner' },
    ],
    previewFooter: 'Fewer calls and faster maintenance turnaround',
  },
  {
    id: 'kyc-documents',
    tag: '05 · Compliance & KYC',
    title: 'Digital Tenant KYC & Document Verification',
    description:
      'Eliminate missing paper files and manual WhatsApp document chases. Tenants upload verification papers from web or mobile against a 5-document checklist while owners verify status at a glance.',
    points: [
      'Built-in 5-item checklist: Aadhaar Card, Police NOC, Photo, ID & Rent Agreement',
      'Progress tracker (e.g., 3 of 5 verified) with Verified and Pending badges',
      'Supports PDF, JPG, or PNG uploads up to 5 MB on both mobile app and web',
      'Encrypted storage synced directly to the Owner Panel Documents view',
    ],
    icon: FileCheck2,
    previewTitle: 'My Documents · KYC Checklist',
    previewRows: [
      { label: 'Aadhaar Card', value: 'Verified', note: 'ID Proof' },
      { label: 'Police NOC', value: 'Verified', note: 'Verification' },
      { label: 'Passport Photo', value: 'Verified', note: 'Profile KYC' },
      { label: 'College/Office ID & Agreement', value: 'Pending Upload', note: 'Max 5 MB PDF/IMG' },
    ],
    previewFooter: 'Complete tenant compliance without paper binders',
  },
  {
    id: 'owner-financial-reports',
    tag: '06 · Operations & Reports',
    title: 'Owner Dashboard, Attendance/Meals & Financial Reports',
    description:
      'Start every morning with one unified check-in screen covering tenants, room availability, rent collections, open issues, and document verification—ready to export for accounting.',
    points: [
      'Morning check-in Owner Dashboard with live occupancy & pending rent bars',
      '6-month collection chart and Razorpay vs. Offline payment breakdown',
      'Multi-property support, notice broadcasts, and attendance/meal tracking workflows',
      'Exportable rent records for monthly PG accounting and tax review',
    ],
    icon: BarChart3,
    previewTitle: 'Owner Dashboard · Reports',
    previewRows: [
      { label: 'Collection Rate', value: '85.7% Collected', note: '6-month history' },
      { label: 'Mode Split', value: '65% Online / 35% Cash', note: 'Tracked separately' },
      { label: 'Open High Priority', value: '2 Issues', note: 'Dashboard alerts' },
      { label: 'Rent Register', value: 'Export Ready', note: 'Monthly records' },
    ],
    previewFooter: 'Full operational clarity across properties',
  },
];

const StayEaseFeatures = () => {
  return (
    <>
      <SEO
        title="Features | StayEase PG & Co-Living Management SaaS"
        description="Explore StayEase features: floor and bed occupancy management, digital tenant onboarding, Razorpay and offline rent tracking, photo issue helpdesk, and 5-document KYC verification."
        canonicalUrl="https://foremark.in/products/stayease/features"
      />

      {/* ─── Header ────────────────────────────────────────────── */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pt-12 sm:pt-16 pb-12 sm:pb-16 border-b border-[#ebe5df]">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-3"
        >
          StayEase Capabilities
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[#121110] leading-tight mb-5 max-w-3xl"
        >
          Every screen built for PG owners and residents
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-base sm:text-lg text-[#5c544d] max-w-2xl leading-relaxed"
        >
          From floor-by-floor bed allocation and tenant credential setup to Razorpay rent
          collection, issue photos, and Police NOC verification.
        </motion.p>
      </section>

      {/* ─── Alternating Feature Sections ──────────────────────── */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 py-16 sm:py-24">
        <div className="flex flex-col gap-16 sm:gap-24">
          {featureSections.map((feat, i) => {
            const Icon = feat.icon;
            const reverse = i % 2 === 1;
            return (
              <motion.div
                key={feat.id}
                variants={fadeUp}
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

                  <p className="text-[#5c544d] text-base leading-relaxed mb-6">
                    {feat.description}
                  </p>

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
                          StayEase Module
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
                                <span className="text-[10px] font-mono text-[#8a8077]">
                                  {row.note}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="px-4 py-2.5 bg-[#121110] text-white text-[11px] font-mono flex items-center justify-between">
                        <span className="text-[#a89f91]">{feat.previewFooter}</span>
                        <span className="text-[#ea7008]">StayEase</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ─── Bottom CTA ────────────────────────────────────────── */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pb-20 sm:pb-32">
        <div className="bg-[#121110] border border-portfolio-gold/35 rounded-3xl md:rounded-4xl p-8 sm:p-12 md:p-20 text-white relative overflow-hidden flex flex-col items-center text-center">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-portfolio-gold/[0.08] blur-[120px] rounded-full pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-portfolio-gold mb-4">
              <ShieldCheck size={14} /> Owner Panel + Tenant App
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display tracking-tight mb-5 text-white">
              See both the Owner Panel and Tenant App live
            </h2>
            <p className="text-sm sm:text-base text-[#a89f91] mb-8 leading-relaxed">
              Schedule a 1-on-1 demo with Foremark Technologies or review pricing based on your bed
              count and number of PG properties.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/products/stayease/contact"
                className="inline-flex items-center gap-2 px-8 py-4 uppercase tracking-[0.15em] text-xs sm:text-sm cursor-target rounded-full font-bold text-[#121110] bg-white hover:bg-[#f7f5f2] transition-all"
              >
                Book a Free Demo <ArrowUpRight size={16} />
              </Link>
              <Link
                to="/products/stayease/pricing"
                className="inline-flex items-center gap-2 px-8 py-4 uppercase tracking-[0.14em] text-xs sm:text-sm cursor-target rounded-full font-semibold text-white border border-white/25 hover:border-portfolio-gold hover:text-portfolio-gold transition-all"
              >
                View Pricing <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default StayEaseFeatures;
