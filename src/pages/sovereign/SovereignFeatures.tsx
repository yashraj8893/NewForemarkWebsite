import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  Building2,
  FileLock2,
  History,
  Receipt,
  Users,
} from 'lucide-react';
import { SEO } from '../../components/SEO';
import {
  SaaSAlternatingFeatures,
  type AlternatingFeatureItem,
} from '../../components/products/SaaSProductPrimitives';

const sovereignFeatures: AlternatingFeatureItem[] = [
  {
    id: 'hearing-reminders',
    tag: '01 · Hearing Schedule',
    title: 'Automated Hearing Reminders & Cause List',
    description:
      'Turn scattered physical diaries into a live morning cause list. Advocates and juniors receive day-before alerts with court hall, item number, and attached file notes.',
    points: [
      'Morning cause list sorted by court, bench, and appearing advocate',
      'Day-before automated reminders to assigned partners and juniors',
      'CNR / case number tracking with High Court, District & Tribunal details',
      'Instant next-date and brief proceedings updates right from court',
    ],
    icon: BellRing,
    previewTitle: 'Morning Cause List · Today',
    previewBadge: 'Day-Before Alerts',
    previewRows: [
      { label: 'Delhi High Court · Court 12', value: 'Arguments', note: 'Item No. 14' },
      { label: 'Saket District Court', value: 'Evidence', note: 'Next Date: 28 Nov' },
      { label: 'NCLT Bench II', value: 'Admission', note: 'Partner appearing' },
      { label: 'Reminders', value: 'Sent 24h Prior', note: 'With file notes' },
    ],
    previewFooter: 'Zero missed hearings across every bench',
    previewFooterBrand: 'Sovereign Counsel',
  },
  {
    id: 'case-history',
    tag: '02 · Matter Timeline',
    title: 'Complete Case History & Conflict Checks',
    description:
      'Open matters cleanly with client details, opposite party, court, case type, and fee terms—running an instant conflict check against existing clients while preserving full hearing history.',
    points: [
      'Structured intake with opposing party, court, case type & fee terms',
      'Automated conflict-of-interest check across existing client records',
      'Chronological timeline of every hearing, order, and filing event',
      'Instant search by client name, matter title, CNR, or date range',
    ],
    icon: History,
    previewTitle: 'Matter Board · Case History',
    previewBadge: 'Searchable',
    previewRows: [
      { label: 'Conflict Check', value: 'Cleared at Intake', note: 'Opposing party checked' },
      { label: 'Proceeding Logs', value: '18 Hearings Recorded', note: 'Chronological' },
      { label: 'Current Stage', value: 'Arguments', note: 'Assigned to Senior' },
      { label: 'Search Index', value: 'Client / Court / CNR', note: 'Sub-second lookup' },
    ],
    previewFooter: 'Every matter note preserved in context',
    previewFooterBrand: 'Sovereign Counsel',
  },
  {
    id: 'document-vault',
    tag: '03 · Encrypted Vault',
    title: 'Encrypted Client & Document Vault',
    description:
      'Store petitions, annexures, evidence, vakalatnama, and court orders under each matter with version control and logged access across your chamber.',
    points: [
      'Organized matter folders for petitions, annexures, orders & vakalatnama',
      'Version history so drafts never overwrite filed pleadings',
      'Encrypted storage with audited view and download activity logs',
      'Searchable by document name, upload date, and matter tag',
    ],
    icon: FileLock2,
    previewTitle: 'Document Vault · ABC Pvt Ltd',
    previewBadge: 'Encrypted',
    previewRows: [
      { label: 'Written Statement', value: 'v3 · Filed.pdf', note: 'Version controlled' },
      { label: 'Vakalatnama', value: 'Signed Copy', note: 'Verified' },
      { label: 'Court Orders', value: '6 Orders Archived', note: 'Date indexed' },
      { label: 'Access Audit', value: 'Every View Logged', note: 'Role protected' },
    ],
    previewFooter: 'Instant courtroom access to every annexure',
    previewFooterBrand: 'Sovereign Counsel',
  },
  {
    id: 'fee-expense-tracking',
    tag: '04 · Legal Billing',
    title: 'Fee, Retainer & Expense Tracking',
    description:
      'Track appearance fees, retainers, milestone billing, and court out-of-pocket expenses per matter, and generate clean GST-compliant legal invoices.',
    points: [
      'Appearance fee, milestone retainer, and hourly time logging per matter',
      'Court fee, stamping, clerkage, and travel expense disbursements',
      'GST-compliant legal invoices with client ledger & payment status',
      'Partner-level visibility into pending retainers and overdue bills',
    ],
    icon: Receipt,
    previewTitle: 'Billing & Expenses · Matter Ledger',
    previewBadge: 'GST Ready',
    previewRows: [
      { label: 'Retainer Balance', value: '₹1,20,000', note: 'Milestone active' },
      { label: 'Appearance Fees', value: '6 Hearings Billed', note: 'Auto-itemized' },
      { label: 'Court Disbursements', value: '₹8,450', note: 'Receipt attached' },
      { label: 'Tax Invoice', value: 'GST Compliant', note: 'PDF download' },
    ],
    previewFooter: 'Capture every appearance and expense accurately',
    previewFooterBrand: 'Sovereign Counsel',
  },
  {
    id: 'client-portal',
    tag: '05 · Client Portal',
    title: 'Secure Client Portal & Automated Updates',
    description:
      'Keep clients informed without daily status phone calls. Clients can sign into a secure portal to check confirmed hearing dates, case milestones, and fee invoices.',
    points: [
      'Optional automated updates when next hearing dates are logged',
      'Clients view their own case status and invoices through a secure portal',
      'Internal chamber drafts and advocate notes remain strictly private',
      'Integrated client consultation and appointment scheduling',
    ],
    icon: Users,
    previewTitle: 'Client Portal · Shared View',
    previewBadge: 'Client Safe',
    previewRows: [
      { label: 'Case Status', value: 'Shared Milestones', note: 'Chamber notes hidden' },
      { label: 'Hearing Alerts', value: 'Auto-Notified', note: 'Next date confirmed' },
      { label: 'Invoices & Receipts', value: 'Portal Download', note: 'Self-service PDF' },
      { label: 'Appointments', value: 'Slot Workflow', note: 'Calendar synced' },
    ],
    previewFooter: 'Transparent client service with chamber privacy',
    previewFooterBrand: 'Sovereign Counsel',
  },
  {
    id: 'multi-office-roles',
    tag: '06 · Multi-Office & RBAC',
    title: 'Role-Based Access & Multi-Office Support',
    description:
      'Scale from a solo chamber to multi-city law offices. Define clear boundaries for Partners, Associates & Juniors, Clerks, and Clients with practice analytics.',
    points: [
      'Partners: full matters, firm billing, and team workload analytics',
      'Associates & Juniors: assigned matters, drafting tasks & hearing alerts',
      'Clerks: next dates, filing statuses, and court listing coordination',
      'Multi-office branches, custom workflows, and practice-area reporting',
    ],
    icon: Building2,
    previewTitle: 'Multi-Office · Role Matrix',
    previewBadge: 'RBAC Active',
    previewRows: [
      { label: 'Partners', value: 'All Matters & Billing', note: 'Workload view' },
      { label: 'Associates / Juniors', value: 'Assigned Matters', note: 'Tasks & reminders' },
      { label: 'Clerks', value: 'Dates & Filings', note: 'Court listings' },
      { label: 'Offices', value: 'Delhi · Mumbai', note: 'Unified dashboard' },
    ],
    previewFooter: 'Built to grow from solo chambers to multi-office firms',
    previewFooterBrand: 'Sovereign Counsel',
  },
];

const SovereignFeatures = () => (
  <>
    <SEO
      title="Features | Lawyer Firm Management Solution by Foremark"
      description="Explore Lawyer Firm Management features: automated hearing reminders, complete case history, encrypted document vault, fee and expense tracking, client portal, and multi-office support."
      canonicalUrl="https://foremark.in/products/lawyer-firm-management/features"
    />

    <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pt-12 sm:pt-16 pb-12 sm:pb-16 border-b border-[#ebe5df]">
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-3"
      >
        Lawyer Firm Management Modules
      </motion.span>
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[#121110] leading-tight mb-5 max-w-3xl"
      >
        Built around how advocates, juniors, clerks, and law firms work
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-base sm:text-lg text-[#5c544d] max-w-2xl leading-relaxed"
      >
        Unite court hearing reminders, searchable case history, encrypted documents, matter billing,
        and secure client visibility in one platform.
      </motion.p>
    </section>

    <SaaSAlternatingFeatures items={sovereignFeatures} />

    <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pb-20 sm:pb-32">
      <div className="bg-[#121110] border border-portfolio-gold/35 rounded-3xl md:rounded-4xl p-8 sm:p-12 md:p-20 text-white relative overflow-hidden flex flex-col items-center text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-portfolio-gold/[0.08] blur-[120px] rounded-full pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display tracking-tight mb-5 text-white">
            Ready to move your case diary online?
          </h2>
          <p className="text-sm sm:text-base text-[#a89f91] mb-8 leading-relaxed">
            Book a 1-on-1 walkthrough with sample matters or compare Solo, Law Firm, and
            Multi-Office plans.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/products/lawyer-firm-management/contact"
              className="inline-flex items-center gap-2 px-8 py-4 uppercase tracking-[0.15em] text-xs sm:text-sm cursor-target rounded-full font-bold text-[#121110] bg-white hover:bg-[#f7f5f2] transition-all"
            >
              Request Demo <ArrowUpRight size={16} />
            </Link>
            <Link
              to="/products/lawyer-firm-management/pricing"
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

export default SovereignFeatures;
