import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
  FileSpreadsheet,
  Receipt,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { SEO } from '../../components/SEO';
import {
  SaaSAlternatingFeatures,
  type AlternatingFeatureItem,
} from '../../components/products/SaaSProductPrimitives';

const societyFeatures: AlternatingFeatureItem[] = [
  {
    id: 'maintenance-billing',
    tag: '01 · Billing & Collections',
    title: 'Automated Maintenance & Utility Billing',
    description:
      'Stop chasing maintenance cheques manually. Schedule recurring monthly or quarterly bills, apply late-fee rules automatically, and let residents pay via UPI or cards with instant digital receipts.',
    points: [
      'Auto-generated monthly and quarterly maintenance invoices per flat',
      'Configurable late-fee penalties and water/utility charge splits',
      'Online payment gateway receipts and real-time defaulter reports',
      'Complete flat-wise ledger tracking with automated due reminders',
    ],
    icon: Receipt,
    previewTitle: 'Maintenance Billing · Monthly Cycle',
    previewBadge: 'Auto-Scheduled',
    previewRows: [
      { label: 'Billing Frequency', value: 'Monthly / Quarterly', note: 'Flat-wise rules' },
      { label: 'Collection Rate', value: '89.4% Paid', note: 'UPI / Cards / Net Banking' },
      { label: 'Late Fee Engine', value: 'Auto-Applied', note: 'Post due date' },
      { label: 'Instant Receipts', value: 'Digital PDF', note: 'Ledger updated' },
    ],
    previewFooter: 'Automated invoicing & defaulter tracking',
    previewFooterBrand: 'Society SaaS',
  },
  {
    id: 'gate-security',
    tag: '02 · Gate Operations',
    title: 'Visitor, Delivery & Gate Security App',
    description:
      'Equip security guards with a fast, offline-ready tablet interface. Visitors are logged with photo capture in seconds, triggering instant resident approval notifications alongside pre-approved passes.',
    points: [
      'Pre-approved guest passes and QR codes for rapid gate entry',
      'Delivery entry logs and frequent courier verification',
      'Domestic staff, maid, and driver daily attendance tracking',
      'Offline-capable guard interface that syncs automatically',
    ],
    icon: ShieldCheck,
    previewTitle: 'Guard Gate App · Main Gate 1',
    previewBadge: 'Offline-Ready',
    previewRows: [
      { label: 'Visitor Entry', value: 'Photo + Alert', note: '3-tap guard flow' },
      { label: 'Guest Passes', value: 'QR Pre-Approved', note: 'Resident issued' },
      { label: 'Deliveries', value: 'Logged & Tracked', note: 'Gate leave option' },
      { label: 'Domestic Staff', value: 'In / Out Attendance', note: 'Daily roster' },
    ],
    previewFooter: 'Fast gate operations with resident control',
    previewFooterBrand: 'Society SaaS',
  },
  {
    id: 'resident-directory',
    tag: '03 · Community Records',
    title: 'Resident & Flat Directory',
    description:
      'Maintain a single source of truth for owners, tenants, family members, assigned parking slots, and emergency contacts across every wing and tower.',
    points: [
      'Structured owner and tenant profiles linked to flat numbers',
      'Vehicle sticker, two-wheeler/four-wheeler, and parking slot mapping',
      'Move-in / move-out verification and tenancy document storage',
      'Emergency contacts and committee member directory',
    ],
    icon: Users,
    previewTitle: 'Flat & Resident Directory',
    previewBadge: 'Wing A–D',
    previewRows: [
      { label: 'Unit Profiles', value: 'Owners & Tenants', note: 'KYC linked' },
      { label: 'Parking Slots', value: 'Basement + Stilt', note: 'Vehicle mapped' },
      { label: 'Intercom & Contacts', value: 'Emergency Ready', note: 'Role protected' },
      { label: 'Committee Directory', value: 'RWA Office Bearers', note: 'Verified' },
    ],
    previewFooter: 'Zero scattered spreadsheets at the society office',
    previewFooterBrand: 'Society SaaS',
  },
  {
    id: 'complaint-helpdesk',
    tag: '04 · Maintenance SLA',
    title: 'Complaint & Maintenance Helpdesk',
    description:
      'Residents raise plumbing, electrical, lift, or housekeeping tickets with photos directly from the app. Assign technicians, monitor SLAs, and track resolution transparently.',
    points: [
      'Photo-attached complaint raising for personal flats or common areas',
      'Automated or manual technician assignment (plumber, electrician, vendor)',
      'SLA countdown tracking with escalation for overdue tickets',
      'Live status updates from Open to In Progress and Resolved',
    ],
    icon: Wrench,
    previewTitle: 'Helpdesk · SLA Tracker',
    previewBadge: '4 Open Tickets',
    previewRows: [
      { label: 'Ticket Capture', value: 'Category + Photo', note: 'Mobile & Web' },
      { label: 'Technician Routing', value: 'Assigned Staff', note: 'Staff alerts' },
      { label: 'SLA Target', value: 'Tracked by Priority', note: 'Escalation ready' },
      { label: 'Resident Updates', value: 'Live Status', note: 'Resolution sign-off' },
    ],
    previewFooter: 'Accountable maintenance from ticket to closure',
    previewFooterBrand: 'Society SaaS',
  },
  {
    id: 'notices-polls-facilities',
    tag: '05 · Engagement & Amenities',
    title: 'Notices, Polls & Facility Booking',
    description:
      'Replace paper notices in elevators with targeted digital broadcasts, run transparent AGM or committee voting polls, and manage clubhouse or sports court reservations smoothly.',
    points: [
      'Digital notice board with read receipts and document attachments',
      'AGM and managing committee voting polls per flat',
      'Clubhouse, banquet hall, tennis court, and guest-room slot booking',
      'Automated conflict checks and amenity booking fee integration',
    ],
    icon: CalendarCheck,
    previewTitle: 'Community & Amenities Hub',
    previewBadge: 'Active Polls',
    previewRows: [
      { label: 'Digital Notices', value: 'Instant Broadcast', note: 'Wing or All Flats' },
      { label: 'AGM & Polls', value: '1-Flat 1-Vote', note: 'Audit trail' },
      { label: 'Facility Slots', value: 'Clubhouse & Courts', note: 'No double booking' },
      { label: 'Booking Fees', value: 'Linked to Ledger', note: 'Auto receipt' },
    ],
    previewFooter: 'Structured community governance & bookings',
    previewFooterBrand: 'Society SaaS',
  },
  {
    id: 'society-accounting',
    tag: '06 · Finance & Audit',
    title: 'Society Accounting & Audit Reports',
    description:
      'Keep every society rupee accountable. Record income and expense vouchers, manage AMC vendor payouts, reconcile bank statements, and export audit-ready financial reports for annual AGMs.',
    points: [
      'Income, expense, and journal voucher recording for committee treasurers',
      'Vendor bill tracking for security, housekeeping, diesel, and lift AMCs',
      'Bank reconciliation and corpus / sinking fund balance sheets',
      'Audit-ready Income & Expenditure and Balance Sheet exports',
    ],
    icon: FileSpreadsheet,
    previewTitle: 'Society Accounting · FY Audit',
    previewBadge: 'Audit Ready',
    previewRows: [
      { label: 'Corpus & Sinking Fund', value: '₹28,45,000', note: 'Tracked separately' },
      { label: 'Vendor Payouts', value: 'AMC & Utilities', note: 'Voucher logged' },
      { label: 'Bank Reconciliation', value: 'Matched Entries', note: 'Monthly close' },
      { label: 'AGM Statements', value: 'PDF / CSV Export', note: 'CA audit ready' },
    ],
    previewFooter: 'Transparent finances every resident can trust',
    previewFooterBrand: 'Society SaaS',
  },
];

const SocietyFeatures = () => (
  <>
    <SEO
      title="Features | Society Management Solution by Foremark"
      description="Explore housing society features: automated maintenance billing, visitor and gate security app, resident directory, SLA complaint helpdesk, facility booking, and audit-ready accounting."
      canonicalUrl="https://foremark.in/products/society-management/features"
    />

    <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pt-12 sm:pt-16 pb-12 sm:pb-16 border-b border-[#ebe5df]">
      <motion.span
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-[#ea7008] text-xs font-semibold uppercase tracking-widest block mb-3"
      >
        Society Management Modules
      </motion.span>
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="text-3xl sm:text-4xl md:text-5xl font-bold font-display tracking-tight text-[#121110] leading-tight mb-5 max-w-3xl"
      >
        Six connected modules for modern apartment complexes &amp; RWAs
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-base sm:text-lg text-[#5c544d] max-w-2xl leading-relaxed"
      >
        Unite maintenance billing, gate security, resident records, helpdesk tickets, amenity
        bookings, and society accounting under one roof.
      </motion.p>
    </section>

    <SaaSAlternatingFeatures items={societyFeatures} />

    <section className="max-w-[1280px] mx-auto px-4 sm:px-8 md:px-16 pb-20 sm:pb-32">
      <div className="bg-[#121110] border border-portfolio-gold/35 rounded-3xl md:rounded-4xl p-8 sm:p-12 md:p-20 text-white relative overflow-hidden flex flex-col items-center text-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-portfolio-gold/[0.08] blur-[120px] rounded-full pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display tracking-tight mb-5 text-white">
            Ready to modernize your housing society?
          </h2>
          <p className="text-sm sm:text-base text-[#a89f91] mb-8 leading-relaxed">
            Book a live demo for your managing committee or explore flat-count pricing tiers.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/products/society-management/contact"
              className="inline-flex items-center gap-2 px-8 py-4 uppercase tracking-[0.15em] text-xs sm:text-sm cursor-target rounded-full font-bold text-[#121110] bg-white hover:bg-[#f7f5f2] transition-all"
            >
              Book a Free Demo <ArrowUpRight size={16} />
            </Link>
            <Link
              to="/products/society-management/pricing"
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

export default SocietyFeatures;
