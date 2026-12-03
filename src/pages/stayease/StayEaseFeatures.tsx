import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BedDouble,
  Camera,
  Check,
  CheckCircle2,
  KeyRound,
  ShieldCheck,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { SEO } from '../../components/SEO';

interface FeatureCardItem {
  id: string;
  eyebrow: string;
  title: string;
  copy: string;
  renderPreview: () => ReactNode;
}

const floorPlanColumns = [
  {
    floor: 'G-Floor',
    beds: ['occupied', 'occupied', 'vacant'] as const,
  },
  {
    floor: '1st Floor',
    beds: ['occupied', 'occupied', 'occupied'] as const,
  },
  {
    floor: '2nd Floor',
    beds: ['occupied', 'vacant', 'occupied'] as const,
  },
];

const OccupancyPreview = () => (
  <>
    <div className="flex items-center justify-between gap-2">
      <span className="text-[11px] font-medium text-slate-400">Floor Plan · 9 Sample Beds</span>
      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-[#F97316] text-white px-2.5 py-0.5 rounded-full transition-transform duration-300 group-hover:scale-105 group-hover:animate-pulse">
        2 Beds Vacant
      </span>
    </div>

    <div className="grid grid-cols-3 gap-2.5">
      {floorPlanColumns.map((col) => (
        <div
          key={col.floor}
          className="rounded-lg bg-[#1E2128] border border-slate-800 p-2.5 space-y-2"
        >
          <p className="text-[10px] font-semibold text-slate-300 text-center">{col.floor}</p>
          <div className="flex flex-col gap-1.5">
            {col.beds.map((status, idx) => (
              <div
                key={idx}
                className={`h-7 rounded-md border flex items-center justify-center transition-colors duration-300 ${
                  status === 'vacant'
                    ? 'bg-[#F97316]/15 border-[#F97316]/60 text-[#F97316] group-hover:bg-[#F97316]/25'
                    : 'bg-slate-800/80 border-slate-700/80 text-slate-500'
                }`}
              >
                <BedDouble size={13} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </>
);

const RentLedgerPreview = () => (
  <>
    <div className="flex items-start justify-between gap-2">
      <div>
        <p className="text-[11px] font-medium text-slate-400">Monthly Collection</p>
        <p className="text-xl font-bold text-white tracking-tight mt-0.5">₹1,42,500 Collected</p>
      </div>
      <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
        On Track
      </span>
    </div>

    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-slate-400">Collection Progress</span>
        <span className="font-semibold text-emerald-400">
          <span className="group-hover:hidden">78%</span>
          <span className="hidden group-hover:inline">92%</span>
        </span>
      </div>
      <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
        <div className="h-full w-[78%] group-hover:w-[92%] rounded-full bg-emerald-500 transition-all duration-500 ease-out" />
      </div>
    </div>

    <div className="grid grid-cols-2 gap-2">
      <div className="rounded-lg bg-[#1E2128] border border-slate-800 px-2.5 py-2 flex items-center justify-between">
        <span className="text-[11px] font-medium text-slate-200">Razorpay UPI</span>
        <Check size={13} className="text-emerald-400 shrink-0" />
      </div>
      <div className="rounded-lg bg-[#1E2128] border border-slate-800 px-2.5 py-2 flex items-center justify-between">
        <span className="text-[11px] font-medium text-slate-200">Cash Verified</span>
        <Check size={13} className="text-emerald-400 shrink-0" />
      </div>
    </div>
  </>
);

const OnboardingPreview = () => (
  <>
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-8 h-8 rounded-lg bg-[#F97316]/15 border border-[#F97316]/40 text-[#F97316] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
          <KeyRound size={15} />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-white truncate">Room 103 · Single</p>
          <p className="text-[11px] text-slate-400">₹11,000/mo</p>
        </div>
      </div>
      <UserCheck size={15} className="text-slate-400 shrink-0" />
    </div>

    <div className="rounded-lg bg-[#1E2128] border border-slate-800 px-3 py-2.5 flex items-center justify-between text-[11px]">
      <span className="text-slate-400">Security Deposit</span>
      <span className="font-semibold text-white">₹22,000 · Assigned</span>
    </div>

    <div className="flex items-center justify-between gap-2 pt-1">
      <span className="text-[11px] text-slate-400">Resident Credentials</span>
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1 rounded-md opacity-75 translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 group-hover:bg-emerald-500/20 transition-all duration-300">
        App Login Issued ✓
      </span>
    </div>
  </>
);

const ResidentRentPreview = () => (
  <div className="h-full flex items-center justify-center">
    <div className="w-full rounded-xl bg-[#0F1115] border border-slate-700/80 p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Tenant App
          </p>
          <p className="text-lg font-bold text-white tracking-tight mt-0.5">Rent Due: ₹8,500</p>
        </div>
        <span className="text-[10px] font-semibold text-amber-300 bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 rounded-full whitespace-nowrap">
          Due 5th
        </span>
      </div>

      <div className="w-full py-2.5 px-3 rounded-lg bg-[#F97316] group-hover:bg-orange-400 text-white text-xs font-semibold flex items-center justify-between transition-all duration-300 group-hover:-translate-y-0.5 shadow-sm">
        <span>Pay via Razorpay</span>
        <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
      </div>

      <p className="text-[10px] text-slate-400 text-center">
        Or log offline cash · View PG notices
      </p>
    </div>
  </div>
);

const RepairTicketPreview = () => (
  <>
    <div className="flex items-start justify-between gap-2">
      <div className="flex items-center gap-2 min-w-0">
        <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 flex items-center justify-center shrink-0">
          <Wrench size={13} />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-white truncate">#108 · Tap Leak</p>
          <p className="text-[10px] text-slate-400">Room 201 · 2nd Floor</p>
        </div>
      </div>
      <span className="text-[10px] font-semibold text-amber-300 bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 rounded-full shrink-0">
        High
      </span>
    </div>

    <div className="rounded-lg bg-[#1E2128] border border-slate-800 px-3 py-2 flex items-center justify-between">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-200">
        <Camera size={13} className="text-[#F97316]" />
        Photo Attached
      </span>
      <span className="text-[10px] text-slate-400">tap_leak.jpg</span>
    </div>

    <div className="flex items-center justify-between gap-2 pt-1">
      <span className="text-[11px] text-slate-400">Status</span>
      <div className="relative h-6 min-w-[96px]">
        <span className="absolute inset-0 inline-flex items-center justify-center text-[11px] font-semibold text-amber-300 bg-amber-500/15 border border-amber-500/30 px-2.5 rounded-md transition-opacity duration-300 group-hover:opacity-0 whitespace-nowrap">
          In Progress
        </span>
        <span className="absolute inset-0 inline-flex items-center justify-center text-[11px] font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2.5 rounded-md opacity-0 transition-opacity duration-300 group-hover:opacity-100 whitespace-nowrap">
          Resolved ✓
        </span>
      </div>
    </div>
  </>
);

const KycPreview = () => (
  <>
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs font-semibold text-white">5-Document KYC Vault</span>
      <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
        Verified
      </span>
    </div>

    <div className="grid grid-cols-2 gap-1.5">
      {['Aadhaar', 'Police NOC', 'Agreement', 'ID Card'].map((doc) => (
        <div
          key={doc}
          className="rounded-lg bg-[#1E2128] border border-slate-800 px-2.5 py-1.5 flex items-center justify-between gap-1.5"
        >
          <span className="text-[11px] font-medium text-slate-200 truncate">{doc}</span>
          <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
        </div>
      ))}
    </div>

    <div className="rounded-lg bg-slate-800/90 border border-slate-700 group-hover:border-[#F97316]/50 px-3 py-2 flex items-center justify-between transition-colors duration-300">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-200 group-hover:text-orange-400 transition-colors duration-300">
        <ShieldCheck size={14} className="text-[#F97316]" />
        Access Revoke Ready
      </span>
      <span className="text-[10px] text-slate-400">On Exit</span>
    </div>
  </>
);

const featureCards: FeatureCardItem[] = [
  {
    id: 'room-bed-mapping',
    eyebrow: '01 · OCCUPANCY',
    title: 'Room & Bed Mapping',
    copy: 'Track floor-wise rooms and spot vacant beds instantly.',
    renderPreview: () => <OccupancyPreview />,
  },
  {
    id: 'razorpay-cash-rent',
    eyebrow: '02 · COLLECTIONS',
    title: 'Razorpay & Cash Rent',
    copy: 'Reconcile Razorpay online and offline cash rent in one ledger.',
    renderPreview: () => <RentLedgerPreview />,
  },
  {
    id: 'tenant-onboarding',
    eyebrow: '03 · ONBOARDING',
    title: 'Tenant Onboarding',
    copy: 'Assign rooms, rent, deposit, and tenant logins in one form.',
    renderPreview: () => <OnboardingPreview />,
  },
  {
    id: 'resident-rent-app',
    eyebrow: '04 · RESIDENT APP',
    title: 'Resident Rent App',
    copy: 'Let tenants pay rent via Razorpay and view PG notices.',
    renderPreview: () => <ResidentRentPreview />,
  },
  {
    id: 'photo-repair-tickets',
    eyebrow: '05 · REPAIRS',
    title: 'Photo Repair Tickets',
    copy: 'Track photo-based maintenance complaints from open to resolved.',
    renderPreview: () => <RepairTicketPreview />,
  },
  {
    id: 'digital-kyc-revoke',
    eyebrow: '06 · VERIFICATION',
    title: 'Digital KYC & Revoke',
    copy: 'Verify 5 KYC documents online and revoke access on exit.',
    renderPreview: () => <KycPreview />,
  },
];

const StayEaseFeatures = () => {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [visibleCards, setVisibleCards] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      const allVisible: Record<string, boolean> = {};
      featureCards.forEach((card) => {
        allVisible[card.id] = true;
      });
      setVisibleCards(allVisible);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const cardId = entry.target.getAttribute('data-card-id');
          if (cardId) {
            setVisibleCards((prev) => (prev[cardId] ? prev : { ...prev, [cardId]: true }));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[#FAF9F6] text-slate-900">
      <SEO
        title="Features | StayEase PG & Hostel Management"
        description="Explore StayEase features: room and bed mapping, Razorpay and cash rent tracking, tenant onboarding, mobile payments, photo repair tickets, and digital KYC."
        canonicalUrl="https://foremark.in/products/stayease/features"
      />

      {/* ─── 1. Refined Editorial Header ─────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-orange-600">
          STAYEASE FEATURES
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold font-display tracking-[-0.025em] text-slate-900 mt-2">
          Features
        </h1>
        <p className="text-base text-slate-600 mt-3 max-w-2xl leading-relaxed">
          Everything needed to run your PG daily—from floor-wise bed tracking and Razorpay rent to
          repair tickets and tenant KYC.
        </p>
      </section>

      {/* ─── 2. Polished 3-Column Feature Grid ───────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {featureCards.map((card, idx) => {
            const isVisible = Boolean(visibleCards[card.id]);
            return (
              <div
                key={card.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-card-id={card.id}
                style={{ transitionDelay: `${(idx % 3) * 80}ms` }}
                className={`h-full transition-all duration-500 ease-out ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
              >
                <article
                  id={card.id}
                  className="group relative h-full bg-[#F3F2EE] hover:bg-white border border-slate-200/90 hover:border-orange-300 rounded-2xl p-6 flex flex-col justify-between overflow-hidden transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_14px_34px_rgba(15,23,42,0.08)] scroll-mt-20"
                >
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-slate-400 group-hover:text-orange-600 transition-colors">
                      {card.eyebrow}
                    </p>
                    <h2 className="text-xl font-bold font-display text-slate-900 tracking-tight mt-1">
                      {card.title}
                    </h2>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{card.copy}</p>
                  </div>

                  <div>
                    <div className="mt-5 h-[220px] rounded-xl bg-[#16181D] text-white border border-slate-800 p-4 flex flex-col justify-between transition-transform duration-300 ease-out group-hover:-translate-y-1 tabular-nums">
                      {card.renderPreview()}
                    </div>

                    <div className="opacity-0 translate-y-2 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:translate-y-0 group-hover:max-h-14 group-hover:mt-4 group-focus-within:opacity-100 group-focus-within:translate-y-0 group-focus-within:max-h-14 group-focus-within:mt-4 transition-all duration-300 ease-out">
                      <Link
                        to="/products/stayease/contact"
                        className="w-full py-2.5 px-4 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold text-center block transition-colors cursor-target"
                      >
                        Get Started
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── 3. Clean Bottom CTA Strip ──────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900 tracking-tight">
            Walk through StayEase live with our team
          </h2>
          <div className="flex items-center gap-6 shrink-0 flex-wrap">
            <Link
              to="/products/stayease/contact"
              className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap inline-flex items-center transition-colors cursor-target"
            >
              Book walkthrough ↗
            </Link>
            <Link
              to="/products/stayease/pricing"
              className="text-sm font-medium text-slate-800 hover:text-orange-600 whitespace-nowrap inline-flex items-center transition-colors cursor-target"
            >
              View pricing ↗
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StayEaseFeatures;
