import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { SEO } from '../../components/SEO';

import addTenantImg from '../../assets/stayease/add-tenant.png';
import rentTrackingImg from '../../assets/stayease/rent-tracking.png';
import roomManagementImg from '../../assets/stayease/room-management.png';
import tenantDocsImg from '../../assets/stayease/tenant-docs.png';
import tenantIssuesImg from '../../assets/stayease/tenant-issues.png';
import tenantPayRentImg from '../../assets/stayease/tenant-pay-rent.png';

interface FeatureItem {
  id: string;
  windowLabel: string;
  eyebrow: string;
  title: string;
  copy: string;
  bullets: string[];
  src: string;
  alt: string;
  compactPortrait?: boolean;
}

const featureModules: FeatureItem[] = [
  {
    id: 'room-bed-mapping',
    windowLabel: 'Room & Bed Mapping',
    eyebrow: '01 · OCCUPANCY',
    title: 'Floor-by-floor bed visibility across sharing types',
    copy: 'Track Ground, 1st, and 2nd floor rooms across Single, 2-Sharing, and 3-Sharing beds. Filter vacant beds immediately and assign incoming residents in one click.',
    bullets: [
      'Live vacant vs. occupied bed status per floor',
      'Room-wise monthly rent and sharing capacity tags',
      'One-tap bed assignment during resident check-in',
    ],
    src: roomManagementImg,
    alt: 'StayEase Room Management screen showing Ground, 1st, and 2nd floor rooms with vacant Assign buttons',
  },
  {
    id: 'rent-collections',
    windowLabel: 'Rent & Collections',
    eyebrow: '02 · COLLECTIONS',
    title: 'Razorpay online rent and cash ledger in one place',
    copy: 'View expected rent, collected totals, and overdue balances for the month. Log cash or direct UPI transfers alongside automated Razorpay payments.',
    bullets: [
      'Separate tracking for Razorpay online and cash receipts',
      'Overdue status flags with one-click due reminders',
      'Monthly rent collection totals and resident ledger',
    ],
    src: rentTrackingImg,
    alt: 'StayEase Rent Tracking ledger with expected vs. collected totals, monthly bar chart, and payment mode split',
  },
  {
    id: 'tenant-onboarding',
    windowLabel: 'Tenant Onboarding',
    eyebrow: '03 · ONBOARDING',
    title: 'Assign beds, rent terms, and app logins in one form',
    copy: "Keep property access strictly controlled. Set each resident's room, monthly rent, security deposit, due date, and login credentials directly from the owner panel.",
    bullets: [
      'Owner-issued username and password per tenant',
      'Custom monthly rent, security deposit, and due day',
      'Live resident card preview before saving',
    ],
    src: addTenantImg,
    alt: 'StayEase Add New Tenant form with room assignment, rent terms, login credentials, and Tenant Preview card',
  },
  {
    id: 'resident-mobile-app',
    windowLabel: 'Tenant Mobile App',
    eyebrow: '04 · RESIDENT APP',
    title: 'One-tap rent payments and PG notices on mobile',
    copy: 'Residents check their monthly rent due date, pay via Razorpay UPI/cards or record cash payments, and read PG announcements without calling the warden.',
    bullets: [
      'Itemized monthly rent summary with due date status',
      'Choice of Razorpay checkout or Cash / Offline logging',
      'Instant receipt confirmation updated for the owner',
    ],
    src: tenantPayRentImg,
    alt: 'StayEase Pay Rent mobile screen showing Razorpay UPI/cards and Cash / Offline payment options',
    compactPortrait: true,
  },
  {
    id: 'maintenance-repairs',
    windowLabel: 'Maintenance & Repairs',
    eyebrow: '05 · REPAIRS',
    title: 'Photo-backed maintenance tickets from open to resolved',
    copy: 'Tenants report plumbing, electrical, or cleaning issues with priority tags and photos, while owners update repair status in real time.',
    bullets: [
      'Categorized requests for Electrical, Plumbing, and Furniture',
      'Priority labels (High, Medium, Low) with photo upload',
      'Clear status progression visible to tenant and owner',
    ],
    src: tenantIssuesImg,
    alt: 'StayEase Issues mobile screen showing Raise New Issue form, photo upload, and active repair tickets',
    compactPortrait: true,
  },
  {
    id: 'kyc-access-control',
    windowLabel: 'KYC & Access Control',
    eyebrow: '06 · VERIFICATION',
    title: 'Digital 5-document KYC vault and instant checkout revoke',
    copy: 'Collect Aadhaar, Police NOC, Passport Photo, ID card, and Rent Agreement inside the app—and revoke app login immediately when a tenant vacates.',
    bullets: [
      '5-document KYC checklist (PDF, JPG, PNG up to 5 MB)',
      'Owner verification badges for every uploaded document',
      'Instant access revoke with 30-day record retention',
    ],
    src: tenantDocsImg,
    alt: 'StayEase My Documents screens with 5-document KYC upload checklist and verification progress',
  },
];

const StayEaseFeatures = () => {
  return (
    <div className="text-slate-900">
      <SEO
        title="Features | StayEase PG & Hostel Management"
        description="Explore StayEase features for PG owners and tenants: floor-wise bed mapping, Razorpay and cash rent ledger, controlled tenant logins, photo repairs, and 5-document KYC verification."
        canonicalUrl="https://foremark.in/products/stayease/features"
      />

      {/* ─── 1. Clean Editorial Page Header ─────────────────────────────────── */}
      <section className="bg-[#FAF9F6] border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-14">
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-orange-600">
            STAYEASE FEATURES
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold font-display tracking-[-0.025em] text-slate-900 mt-2.5 max-w-3xl leading-[1.1]">
            Built for daily PG &amp; hostel operations.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 mt-4 max-w-2xl leading-relaxed">
            Every tool your warden, owner, and tenants need—from floor-wise bed mapping to Razorpay
            rent reconciliation and KYC verification.
          </p>
        </div>
      </section>

      {/* ─── 2. Alternating 2-Column Feature Showcase ────────────────────────── */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-6 divide-y divide-slate-200/80">
          {featureModules.map((mod, idx) => {
            const swapColumns = idx % 2 === 1;
            return (
              <div
                key={mod.id}
                id={mod.id}
                className="py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center scroll-mt-20"
              >
                {/* Text Column */}
                <div className={`lg:col-span-5 ${swapColumns ? 'lg:order-2' : ''}`}>
                  <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-orange-600 mb-3">
                    {mod.eyebrow}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 tracking-tight leading-snug mb-4">
                    {mod.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                    {mod.copy}
                  </p>

                  <ul className="space-y-2.5">
                    {mod.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                      >
                        <Check size={16} className="text-orange-600 shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Screenshot Column */}
                <div className={`lg:col-span-7 ${swapColumns ? 'lg:order-1' : ''}`}>
                  <div className="rounded-xl border border-slate-200/90 shadow-[0_8px_24px_rgba(0,0,0,0.05)] overflow-hidden bg-[#0B0F19]">
                    <div className="bg-[#0F131E] px-4 py-2.5 flex items-center justify-between text-xs text-slate-400">
                      <span className="font-medium text-slate-200">{mod.windowLabel}</span>
                      <span>StayEase</span>
                    </div>
                    <img
                      src={mod.src}
                      alt={mod.alt}
                      loading="eager"
                      decoding="sync"
                      className={`w-full h-auto object-contain bg-[#0B0F19] block ${
                        mod.compactPortrait ? 'max-h-[480px] py-3' : ''
                      }`}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── 3. Minimalist Bottom CTA Section ────────────────────────────────── */}
      <section className="bg-[#FAF9F6] border-t border-slate-200/80 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 tracking-tight">
                See every screen in a live walkthrough
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5">
                Walk through the PG Owner Panel and Tenant App with our team.
              </p>
            </div>
            <div className="flex items-center gap-6 shrink-0 flex-wrap">
              <Link
                to="/products/stayease/contact"
                className="bg-orange-600 hover:bg-orange-700 text-white font-medium text-sm px-5 py-2.5 rounded-lg inline-flex items-center whitespace-nowrap transition-colors cursor-target"
              >
                Book walkthrough ↗
              </Link>
              <Link
                to="/products/stayease/pricing"
                className="text-sm font-medium text-slate-800 hover:text-orange-600 inline-flex items-center whitespace-nowrap transition-colors cursor-target"
              >
                View pricing ↗
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StayEaseFeatures;
