import { useEffect, useRef, useState } from 'react';
import { usePauseOffscreenAnimations } from '../../hooks/usePauseOffscreenAnimations';
import { Link } from 'react-router-dom';
import {
  Banknote,
  BedDouble,
  Bell,
  Camera,
  Check,
  ChevronDown,
  CreditCard,
  FileCheck2,
  ShieldOff,
  UserPlus,
  Wallet,
  Wrench,
} from 'lucide-react';
import { SEO } from '../../components/SEO';

import addTenantImg from '../../assets/stayease/add-tenant.png';
import loginScreensImg from '../../assets/stayease/login-screens.png';
import ownerDashboardHeroImg from '../../assets/stayease/owner-dashboard-hero.png';
import ownerDashboardImg from '../../assets/stayease/owner-dashboard.png';
import rentTrackingImg from '../../assets/stayease/rent-tracking.png';
import roomManagementImg from '../../assets/stayease/room-management.png';
import tenantHomeImg from '../../assets/stayease/tenant-home.png';
import tenantIssuesImg from '../../assets/stayease/tenant-issues.png';
import tenantPayRentImg from '../../assets/stayease/tenant-pay-rent.png';

import addTenantMobile from '../../assets/stayease/add-tenant-mobile.webp';
import loginScreensMobile from '../../assets/stayease/login-screens-mobile.webp';
import ownerDashboardMobile from '../../assets/stayease/owner-dashboard-mobile.webp';
import ownerDashboardHeroMobile from '../../assets/stayease/owner-dashboard-hero-mobile.webp';
import rentTrackingMobile from '../../assets/stayease/rent-tracking-mobile.webp';
import roomManagementMobile from '../../assets/stayease/room-management-mobile.webp';
import tenantHomeMobile from '../../assets/stayease/tenant-home-mobile.webp';
import tenantIssuesMobile from '../../assets/stayease/tenant-issues-mobile.webp';
import tenantPayRentMobile from '../../assets/stayease/tenant-pay-rent-mobile.webp';

const mobileScreens: Record<string, string> = {
  [addTenantImg]: addTenantMobile, [loginScreensImg]: loginScreensMobile,
  [ownerDashboardImg]: ownerDashboardMobile, [rentTrackingImg]: rentTrackingMobile,
  [roomManagementImg]: roomManagementMobile, [tenantHomeImg]: tenantHomeMobile,
  [tenantIssuesImg]: tenantIssuesMobile, [tenantPayRentImg]: tenantPayRentMobile,
};

type RoleTab = 'owner' | 'tenant';

interface WorkflowStep {
  title: string;
  subtitle: string;
  src: string;
  alt: string;
}

const ownerSteps: WorkflowStep[] = [
  {
    title: 'Monitor daily occupancy',
    subtitle: 'See active tenants, vacant beds & due totals.',
    src: ownerDashboardImg,
    alt: 'StayEase Owner Dashboard screen showing 18 total tenants, 4 rooms available, ₹54,000 collected, room availability, and recent issues',
  },
  {
    title: 'Assign rooms & beds',
    subtitle: 'View floor-wise beds with one-tap assignment.',
    src: roomManagementImg,
    alt: 'StayEase Room Management screen displaying Ground, 1st, and 2nd floor rooms with vacant Assign buttons',
  },
  {
    title: 'Track Razorpay & cash rent',
    subtitle: 'Reconcile Razorpay & cash rent with reminders.',
    src: rentTrackingImg,
    alt: 'StayEase Rent Tracking ledger with expected vs collected totals, monthly bar chart, payment split, and Remind buttons',
  },
  {
    title: 'Onboard tenants & logins',
    subtitle: 'Set rent, deposit & login credentials together.',
    src: addTenantImg,
    alt: 'StayEase Add New Tenant form showing personal details, room rent setup, login credentials, and vacant room preview',
  },
];

const tenantSteps: WorkflowStep[] = [
  {
    title: 'Role-based sign-in',
    subtitle: 'Switch between tenant and owner sign-in roles.',
    src: loginScreensImg,
    alt: 'StayEase Tenant and PG Owner mobile sign-in screens side by side',
  },
  {
    title: 'Check dues & notices',
    subtitle: 'View monthly rent, room info & PG notices.',
    src: tenantHomeImg,
    alt: 'StayEase Tenant Home mobile screens showing June rent due, Pay via Razorpay, Mark as Paid Offline, quick actions, and PG notices',
  },
  {
    title: 'Pay rent online or offline',
    subtitle: 'Pay via Razorpay or log offline cash payment.',
    src: tenantPayRentImg,
    alt: 'StayEase Pay Rent mobile screen showing Razorpay UPI/cards and Cash Offline options with itemized summary',
  },
  {
    title: 'Raise issues & upload KYC',
    subtitle: 'Send repair photos and track KYC status.',
    src: tenantIssuesImg,
    alt: 'StayEase Issues mobile screen showing Raise New Issue form with photo attach and active repair tickets',
  },
];

const coreModules = [
  {
    icon: BedDouble,
    title: 'Floor & Bed Inventory',
    description:
      'Organize every floor, room number, and bed slot across Single, 2-Sharing, and 3-Sharing rooms so staff see exact availability before taking a token.',
  },
  {
    icon: Wallet,
    title: 'Dual Rent Ledger',
    description:
      'Track Razorpay online receipts alongside manual offline cash entries in one monthly table, and send reminders for pending or overdue dues.',
  },
  {
    icon: Wrench,
    title: 'Maintenance Board',
    description:
      'Tenants report issues with category, priority, and photos from their phone. Owners move each ticket cleanly from Open to In Progress to Resolved.',
  },
  {
    icon: FileCheck2,
    title: 'KYC & Access Control',
    description:
      'Keep Aadhaar, Police NOC, photo, college/office ID, and agreement files in one checklist, and revoke vacated tenant logins in one click.',
  },
];

const deploymentPlans = [
  {
    id: 'single-pg',
    badge: '1 Property',
    title: 'Single PG / Hostel',
    subtitle: 'For owners running one PG building or hostel.',
    highlight: false,
    points: [
      'Floor-by-floor room and bed occupancy tracking',
      'Owner-created tenant logins with instant revocation',
      'Razorpay online collection + offline cash ledger',
      'Photo repair tickets and PG notice board',
      '5-document KYC verification and 30-day archive',
    ],
  },
  {
    id: 'multi-pg',
    badge: '2+ Buildings',
    title: 'Multi-PG / Hostel Chain',
    subtitle: 'For operators managing multiple buildings, wardens, and managers.',
    highlight: true,
    points: [
      'Switch between all PG buildings from one owner login',
      'Consolidated collected vs. pending rent across branches',
      'Separate role access for wardens and accountants',
      'Onboarding support for existing rooms and active tenants',
      'Monthly rent exports and direct support',
    ],
  },
];

const stayEaseFaqs = [
  {
    q: 'How is offline cash rent recorded in StayEase?',
    a: 'When a tenant pays cash directly at the desk, they can mark Cash / Offline in the mobile app or the owner can mark the month paid from the Rent Tracking screen. No online gateway fee applies.',
  },
  {
    q: 'Do tenants create their own accounts?',
    a: 'No. The PG owner creates every tenant login inside the Add New Tenant form and shares the username and password directly. When someone moves out, you revoke access in one click while keeping rent and KYC history for 30 days.',
  },
  {
    q: 'Which document formats are supported for KYC uploads?',
    a: 'Tenants and owners can upload PDF, JPG, or PNG files up to 5 MB per document across Aadhaar / ID Proof, Police NOC, Passport Photo, College/Office ID, and Rent Agreement.',
  },
];

const stayEaseTickerItems = [
  { icon: BedDouble, label: 'Floor & bed occupancy' },
  { icon: CreditCard, label: 'Razorpay online rent' },
  { icon: Banknote, label: 'Cash & offline ledger' },
  { icon: UserPlus, label: 'One-tap tenant onboarding' },
  { icon: Camera, label: 'Photo repair tickets' },
  { icon: FileCheck2, label: 'KYC document checklist' },
  { icon: Bell, label: 'PG notices & reminders' },
  { icon: ShieldOff, label: 'Instant access revoke' },
];

const StayEaseOverview = () => {
  const [activeRole, setActiveRole] = useState<RoleTab>('owner');
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [isSectionHovered, setIsSectionHovered] = useState<boolean>(false);
  const [openFaq, setOpenFaq] = useState<number>(0);
  const hoverTimerRef = useRef<number | null>(null);
  const screensRef = useRef<HTMLElement>(null);
  const tickerRef = usePauseOffscreenAnimations<HTMLDivElement>();
  const [screensVisible, setScreensVisible] = useState(false);

  const stepsList = activeRole === 'owner' ? ownerSteps : tenantSteps;

  const clearHoverIntent = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  useEffect(() => clearHoverIntent, []);
  useEffect(() => {
    const element = screensRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setScreensVisible(entry.isIntersecting), { rootMargin: '200px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Warm the first alternate tab shortly before the showcase enters view, without
  // competing with the initial hero download or changing desktop image quality.
  useEffect(() => {
    const element = screensRef.current;
    if (!element || !window.matchMedia('(max-width: 767px)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const image = new Image();
      image.decoding = 'async';
      image.src = loginScreensMobile;
      if (image.decode) image.decode().catch(() => {});
      observer.disconnect();
    }, { rootMargin: '1000px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isSectionHovered || !screensVisible) return;
    const timer = window.setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % stepsList.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isSectionHovered, screensVisible, stepsList.length]);

  const handleRoleChange = (role: RoleTab) => {
    clearHoverIntent();
    setActiveRole(role);
    setActiveStepIdx(0);
  };

  const scrollToScreens = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('product-screens')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#FAF9F6] text-[#111827] overflow-x-hidden">
      <SEO
        title="StayEase — PG Management App for Owners & Tenants | Foremark Technologies"
        description="Rooms, monthly rent, and tenant issues in one system. Track floor-by-floor bed availability, collect rent via Razorpay or offline cash, resolve photo repair tickets, and verify tenant KYC."
        canonicalUrl="https://foremark.in/products/stayease"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'StayEase',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web, Android, iOS',
          provider: {
            '@type': 'Organization',
            name: 'Foremark Technologies',
            url: 'https://foremark.in',
          },
        }}
      />

      {/* ─── 1. Hero Section ─────────────────────────────────────────────────── */}
      <section className="bg-[#FAF9F6]">
        {/* Top 2-Column Editorial Header */}
        <div className="max-w-7xl mx-auto px-6 pt-12 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column (lg:col-span-7) */}
            <div className="lg:col-span-7">
              <h1 className="text-4xl sm:text-5xl lg:text-[64px] font-bold font-display tracking-tight !leading-[1.06] text-[#1C1917]">
                Manage rooms.
                <br />
                Track rent.
                <br />
                Know what&apos;s due.
              </h1>
            </div>

            {/* Right Column (lg:col-span-5 lg:pt-2) */}
            <div className="lg:col-span-5 lg:pt-2">
              <p className="text-base sm:text-[18px] text-slate-600 leading-relaxed max-w-lg">
                From floor-wise bed occupancy to Razorpay &amp; cash rent, bring your PG operations
                into one clear workspace.
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-7">
                <a
                  href="#product-screens"
                  onClick={scrollToScreens}
                  className="bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm px-6 py-3.5 rounded-lg inline-flex items-center gap-2 whitespace-nowrap transition-colors cursor-target"
                >
                  Explore StayEase ↗
                </a>
                <a
                  href="#pricing"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-slate-900 hover:text-orange-600 font-semibold text-sm px-3 py-3.5 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-target"
                >
                  View pricing ↗
                </a>
              </div>

              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-slate-400 mt-5">
                PG MANAGEMENT SOFTWARE BY FOREMARK TECHNOLOGIES
              </p>
            </div>
          </div>
        </div>

        {/* Crisp Full-Aspect Browser Showcase Window */}
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-2xl bg-[#0F131E] border border-slate-200/90 shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-hidden">
            <div className="bg-[#F8FAFC] border-b border-slate-200/80 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              </div>
              <span className="text-xs font-medium text-slate-400">StayEase workspace</span>
              <span className="text-xs font-medium text-slate-400">Owner Dashboard</span>
            </div>
            <picture>
              <source media="(max-width: 767px)" srcSet={ownerDashboardHeroMobile} type="image/webp" />
              <img
                src={ownerDashboardHeroImg}
                alt="StayEase Owner Dashboard showing 18 total tenants, 4 rooms available out of 14, ₹54,000 collected, room availability, and recent issues"
                loading="eager"
                decoding="async"
                className="w-full h-auto object-contain block"
              />
            </picture>
          </div>
        </div>

        {/* Caption Row Below Browser Frame */}
        <div className="max-w-7xl mx-auto px-6 pt-3 pb-8 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-slate-400">
            THE COMPLETE PICTURE, IN ONE PLACE
          </span>
          <span className="text-xs text-slate-400">
            Explore an actual StayEase workspace
          </span>
        </div>
      </section>

      {/* ─── Horizontal Feature Ticker Strip ─────────────────────────────────── */}
      <div ref={tickerRef} className="stayease-marquee-wrap w-full bg-white border-y border-slate-200/80 py-4 overflow-hidden">
        <div className="stayease-marquee-track">
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex shrink-0 items-center"
            >
              {stayEaseTickerItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={`${dupIdx}-${item.label}`}
                    href="#product-screens"
                    tabIndex={dupIdx === 1 ? -1 : undefined}
                    onClick={scrollToScreens}
                    className="flex items-center gap-2.5 whitespace-nowrap px-8 border-r border-slate-200/80 group hover:bg-slate-50/70 transition-colors cursor-target"
                  >
                    <Icon size={16} className="text-orange-600 shrink-0" />
                    <span className="text-sm font-medium text-slate-800 whitespace-nowrap group-hover:text-orange-600 transition-colors">
                      {item.label}
                    </span>
                    <span
                      className="text-xs text-slate-400 group-hover:text-orange-600 transition-colors"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </a>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* ─── 2. Interactive 2-Column Numbered Workflow Showcase ──────────────── */}
      <section
        ref={screensRef}
        id="product-screens"
        onMouseEnter={() => setIsSectionHovered(true)}
        onMouseLeave={() => {
          setIsSectionHovered(false);
          clearHoverIntent();
        }}
        className="bg-[#FAF9F6] border-b border-slate-200 scroll-mt-16"
      >
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Switcher, Editorial Heading & 4 Numbered Steps */}
            <div className="lg:col-span-5">
              <div
                role="tablist"
                aria-label="Select StayEase role workflow"
                className="inline-flex p-1 rounded-xl bg-white border border-slate-200 shadow-xs mb-6"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeRole === 'owner'}
                  onClick={() => handleRoleChange('owner')}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-300 cursor-target ${activeRole === 'owner'
                      ? 'bg-orange-600 text-white font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                    }`}
                >
                  PG Owner Web Panel
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeRole === 'tenant'}
                  onClick={() => handleRoleChange('tenant')}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-300 cursor-target ${activeRole === 'tenant'
                      ? 'bg-orange-600 text-white font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                    }`}
                >
                  Tenant Mobile App
                </button>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-slate-900">
                {activeRole === 'owner' ? 'Run your PG daily.' : 'Everything in one app.'}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 mb-6">
                Hover over or select a step to preview the live screen.
              </p>

              <div className="border-t border-slate-200">
                {stepsList.map((step, idx) => {
                  const isActive = idx === activeStepIdx;
                  return (
                    <button
                      key={step.title}
                      type="button"
                      onClick={() => {
                        clearHoverIntent();
                        setActiveStepIdx(idx);
                      }}
                      onMouseEnter={() => {
                        clearHoverIntent();
                        hoverTimerRef.current = window.setTimeout(() => {
                          setActiveStepIdx(idx);
                        }, 160);
                      }}
                      onMouseLeave={clearHoverIntent}
                      className={`relative w-full text-left py-4 pl-3 pr-2 flex items-start gap-4 border-b border-slate-200 transition-all duration-500 ease-out cursor-target ${
                        isActive ? 'bg-white/75' : 'bg-transparent hover:bg-white/40'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-3 bottom-3 w-0.5 rounded-full bg-orange-600 transition-all duration-500 ease-out ${
                          isActive ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0'
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 -bottom-px h-0.5 bg-orange-600 origin-left transition-all duration-500 ease-out ${
                          isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                        }`}
                      />
                      <span
                        className={`text-lg font-bold leading-none pt-0.5 shrink-0 tabular-nums transition-colors duration-500 ease-out ${
                          isActive ? 'text-orange-600' : 'text-slate-400'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`text-base tracking-tight transition-colors duration-500 ease-out ${
                            isActive ? 'font-semibold text-slate-900' : 'font-medium text-slate-700'
                          }`}
                        >
                          {step.title}
                        </p>
                        <p className="text-sm text-slate-500 mt-0.5 transition-colors duration-500 ease-out">
                          {step.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Large Crisp Preview Card */}
            <div className="lg:col-span-7">
              <div className="max-w-[660px] w-full mx-auto rounded-2xl bg-white border border-slate-200/90 shadow-[0_12px_35px_rgba(0,0,0,0.06)] overflow-hidden">
                <div className="bg-[#0F131E] text-white px-5 py-3 flex items-center justify-between gap-4 text-xs font-medium">
                  <div className="relative h-4 flex-1 min-w-0">
                    {stepsList.map((step, idx) => (
                      <span
                        key={step.title}
                        aria-hidden={idx !== activeStepIdx}
                        className={`absolute inset-0 truncate transition-opacity duration-500 ease-out ${
                          idx === activeStepIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        }`}
                      >
                        {step.title}
                      </span>
                    ))}
                  </div>
                  <span className="text-slate-400 shrink-0">
                    {activeRole === 'owner' ? 'Owner Panel' : 'Tenant App'}
                  </span>
                </div>

                <div className="relative h-[300px] sm:h-[400px] lg:h-[460px] bg-[#0B0F19] overflow-hidden">
                  {stepsList.map((step, idx) => {
                    const isActive = idx === activeStepIdx;
                    return (
                      <picture key={step.src}>
                      <source media="(max-width: 767px)" srcSet={mobileScreens[step.src]} type="image/webp" />
                      <img
                        src={step.src}
                        alt={step.alt}
                        aria-hidden={!isActive}
                        loading="lazy"
                        decoding="async"
                        className={`absolute inset-0 w-full h-full object-contain bg-[#0B0F19] p-2 block transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isActive
                            ? 'opacity-100 pointer-events-auto z-10'
                            : 'opacity-0 pointer-events-none z-0'
                        }`}
                      />
                      </picture>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. Four Core Modules ────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-orange-600 mb-2">
                Core Modules
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 tracking-tight">
                What StayEase handles every day
              </h2>
            </div>
            <Link
              to="/products/stayease/features"
              className="text-sm font-medium text-slate-700 hover:text-orange-600 transition-colors whitespace-nowrap shrink-0 cursor-target"
            >
              View all features →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {coreModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/90 shadow-[0_6px_20px_-8px_rgba(15,23,42,0.07)] hover:shadow-[0_14px_30px_-10px_rgba(15,23,42,0.11)] hover:border-slate-300 transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-lg bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center mb-4">
                    <Icon size={19} />
                  </div>
                  <h3 className="text-lg font-semibold font-display text-slate-900 mb-2">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{mod.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── 4. Deployment Options & FAQs ────────────────────────────────────── */}
      <section
        id="pricing"
        className="py-14 sm:py-20 bg-[#FAF9F6] border-t border-slate-200 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-600 mb-2">
              Plans &amp; Setup
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900 tracking-tight mb-2">
              Setup for one building or multiple branches
            </h2>
            <p className="text-sm text-slate-600">
              Pricing scales by room count. We help import your active rooms and tenants.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {deploymentPlans.map((plan) => (
              <div
                key={plan.id}
                className={`p-7 sm:p-8 rounded-2xl border bg-white flex flex-col justify-between transition-shadow ${plan.highlight
                    ? 'border-orange-500/80 shadow-[0_16px_36px_-14px_rgba(234,88,12,0.15)]'
                    : 'border-slate-200/90 shadow-[0_6px_20px_-8px_rgba(15,23,42,0.06)]'
                  }`}
              >
                <div>
                  <span
                    className={`inline-block text-xs font-medium px-2.5 py-0.5 rounded-md mb-3 ${plan.highlight
                        ? 'bg-orange-50 text-orange-700 border border-orange-200'
                        : 'bg-slate-100 text-slate-600'
                      }`}
                  >
                    {plan.badge}
                  </span>
                  <h3 className="text-lg font-semibold font-display text-slate-900 mb-1.5">
                    {plan.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-6">{plan.subtitle}</p>

                  <ul className="space-y-2.5 mb-7">
                    {plan.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check size={15} className="text-orange-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  to={`/products/stayease/contact?plan=${plan.id}`}
                  className={`inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-semibold whitespace-nowrap shadow-xs transition-colors w-full sm:w-max cursor-target ${plan.highlight
                      ? 'bg-orange-600 hover:bg-orange-700 text-white'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                >
                  Request Pricing
                </Link>
              </div>
            ))}
          </div>

          {/* 3 Practical FAQs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 border-t border-slate-200">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-orange-600 mb-2">
                Common Questions
              </p>
              <h3 className="text-lg font-semibold font-display text-slate-900 mb-2">
                Answers for PG owners
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Quick details on offline cash logs, tenant logins, and KYC uploads.
              </p>
            </div>

            <div className="lg:col-span-8 rounded-2xl border border-slate-200 divide-y divide-slate-200 bg-white shadow-[0_6px_20px_-8px_rgba(15,23,42,0.06)] overflow-hidden">
              {stayEaseFaqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className={`w-full px-6 py-4 text-left flex items-center justify-between gap-4 transition-colors cursor-target ${isOpen ? 'bg-slate-50/70' : 'hover:bg-slate-50/50'
                        }`}
                    >
                      <span className="text-sm sm:text-base font-semibold text-slate-900">
                        {faq.q}
                      </span>
                      <ChevronDown
                        size={16}
                        className={`text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-orange-600' : ''
                          }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed bg-slate-50/35">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Closing Contact Strip */}
          <div className="mt-14 rounded-2xl bg-[#0F131E] text-white p-7 sm:p-9 shadow-[0_18px_40px_-16px_rgba(15,23,42,0.28)] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold font-display text-white">
                Want a live walkthrough for your PG?
              </h3>
              <p className="text-sm text-slate-300 mt-1.5">
                Book a 20-minute call and get setup pricing based on your room count.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0 flex-wrap">
              <Link
                to="/products/stayease/contact"
                className="px-5 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm whitespace-nowrap transition-colors cursor-target"
              >
                Book Walkthrough
              </Link>
              <Link
                to="/products/stayease/pricing"
                className="px-4 py-2.5 rounded-lg bg-[#171C2B] hover:bg-[#1E2538] border border-[#2C3550] text-slate-200 font-medium text-sm whitespace-nowrap transition-colors cursor-target"
              >
                Compare Plans
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StayEaseOverview;
