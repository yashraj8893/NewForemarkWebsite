import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const subNavItems = [
  { label: 'Overview', to: '/products/stayease', end: true },
  { label: 'Features', to: '/products/stayease/features', end: false },
  { label: 'Pricing', to: '/products/stayease/pricing', end: false },
  { label: 'Book Demo / Contact', to: '/products/stayease/contact', end: false },
];

const StayEaseLayout = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="stayease-theme relative w-full min-h-screen bg-[#FAF9F6] text-[#111827] antialiased overflow-x-hidden selection:bg-orange-600 selection:text-white">
      {/* Sticky StayEase Product Sub-Navbar */}
      <div className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm">
              <Link
                to="/products"
                className="text-xs font-medium text-slate-500 hover:text-slate-900 inline-flex items-center gap-1 transition-colors cursor-target"
              >
                <ArrowLeft size={13} />
                <span>Products</span>
              </Link>
              <span className="text-slate-300">/</span>
              <Link
                to="/products/stayease"
                className="font-bold font-display text-slate-900 tracking-tight hover:text-orange-600 transition-colors cursor-target"
              >
                StayEase
              </Link>
              <span className="hidden lg:inline-block text-xs text-slate-400 border-l border-slate-200 pl-2.5">
                PG Management App
              </span>
            </div>

            <Link
              to="/products/stayease/contact"
              className="md:hidden text-xs font-semibold text-orange-600 hover:text-orange-700 cursor-target"
            >
              Book Demo
            </Link>
          </div>

          <nav
            aria-label="StayEase sections"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
          >
            {subNavItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-lg text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors cursor-target ${
                    isActive
                      ? 'bg-slate-900 text-white font-semibold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      <Outlet />
    </div>
  );
};

export default StayEaseLayout;
