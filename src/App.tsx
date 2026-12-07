import { Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Footer from './components/Footer';
import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SmoothScrollProvider, useLenis } from './components/SmoothScroll';

const TargetCursor = lazy(() => import('./components/TargetCursor'));

// Route-level code splitting: visitors only download the page they open
const Home = lazy(() => import('./pages/Home'));
const ProjectsPage = lazy(() => import('./pages/Projects'));
const ServicesPage = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const CareersPage = lazy(() => import('./pages/Careers'));
const JobDetail = lazy(() => import('./pages/JobDetail'));
const ContactPage = lazy(() => import('./pages/Contact'));
const ProductsPage = lazy(() => import('./pages/Products'));
const StayEaseLayout = lazy(() => import('./pages/stayease/StayEaseLayout'));
const StayEaseOverview = lazy(() => import('./pages/stayease/StayEaseOverview'));
const StayEaseFeatures = lazy(() => import('./pages/stayease/StayEaseFeatures'));
const StayEasePricing = lazy(() => import('./pages/stayease/StayEasePricing'));
const StayEaseContact = lazy(() => import('./pages/stayease/StayEaseContact'));
/* Temporarily disabled for deployment — re-enable when launching Society & Lawyer Firm products
const ProductSubLayout = lazy(() =>
  import('./components/products/SaaSProductPrimitives').then((m) => ({
    default: m.ProductSubLayout,
  }))
);
const SocietyOverview = lazy(() => import('./pages/society/SocietyOverview'));
const SocietyFeatures = lazy(() => import('./pages/society/SocietyFeatures'));
const SocietyPricing = lazy(() => import('./pages/society/SocietyPricing'));
const SocietyContact = lazy(() => import('./pages/society/SocietyContact'));
const SovereignOverview = lazy(() => import('./pages/sovereign/SovereignOverview'));
const SovereignFeatures = lazy(() => import('./pages/sovereign/SovereignFeatures'));
const SovereignPricing = lazy(() => import('./pages/sovereign/SovereignPricing'));
const SovereignContact = lazy(() => import('./pages/sovereign/SovereignContact'));
*/
const AboutPage = lazy(() => import('./pages/About'));
const AssociateProgramPage = lazy(() => import('./pages/AssociateProgram'));
const BlogPage = lazy(() => import('./pages/Blog'));
const NotFound = lazy(() => import('./pages/NotFound'));

const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center" role="status" aria-label="Loading page">
    <div className="flex flex-col items-center gap-4">
      <div className="h-10 w-10 rounded-full border-2 border-[#ea7008]/20 border-t-[#ea7008] animate-spin" />
      <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-portfolio-muted">Loading</span>
    </div>
  </div>
);

const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Careers', href: '/careers' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

// Active SaaS products in the Products dropdown
const productMenuItems: {
  title: string;
  subtitle: string;
  href: string;
  external?: boolean;
}[] = [
  {
    title: 'InvoiceHub',
    subtitle: 'GST billing, inventory & field sales',
    href: 'https://invoicehub-website.vercel.app/',
    external: true,
  },
  {
    title: 'StayEase',
    subtitle: 'PG, hostel & co-living management',
    href: '/products/stayease',
  },
  /* Temporarily hidden for initial deployment
  {
    title: 'Society Management',
    subtitle: 'RWA billing, gate security & accounts',
    href: '/products/society-management',
  },
  {
    title: 'Lawyer Firm Management',
    subtitle: 'Case diary, cause lists & firm billing',
    href: '/products/lawyer-firm-management',
  },
  */
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const { lenis } = useLenis();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll and pause Lenis when mobile menu is open
  useEffect(() => {
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        document.querySelector<HTMLButtonElement>('button[aria-controls="mobile-navigation"]')?.focus();
      }
    };
    if (isMobileMenuOpen) {
      window.addEventListener('keydown', dismiss);
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', dismiss);
      lenis?.start();
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen, lenis]);

  return (
    <>
      <nav className={`relative ${isMobileMenuOpen ? "z-[70]" : "z-50"} flex items-center justify-between px-6 py-5 sm:py-6 pointer-events-auto max-w-7xl mx-auto w-full`}>
        <Link to="/" className="flex flex-col cursor-pointer cursor-target z-50 shrink-0">
          <img loading="eager" decoding="async" width="160" height="160" src="/foremark-header-logo.webp" alt="Foremark" className="h-10 md:h-11 w-auto object-contain" />
        </Link>

        {/* Desktop Nav */}
        <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-7 text-[#4b453f] text-[13px] font-medium w-max px-7 py-2.5 rounded-full border border-[#ebe5df] bg-white/95 backdrop-blur-xl shadow-lg shadow-black/[0.04]">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="hover:text-portfolio-gold transition-colors whitespace-nowrap cursor-target"
            >
              {link.label}
            </Link>
          ))}

          {/* Dropdown for Products */}
          <div className="relative group">
            <Link to="/products" className="flex items-center gap-1 hover:text-portfolio-gold transition-colors py-1 whitespace-nowrap cursor-target">
              Products <ChevronDown size={13} className="group-hover:rotate-180 transition-transform duration-300" />
            </Link>
            <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[360px] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50 pointer-events-none group-hover:pointer-events-auto">
              <div className="bg-white border border-portfolio-gold/35 rounded-2xl p-2.5 shadow-2xl backdrop-blur-xl relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-[#ea7008]/40 before:to-transparent flex flex-col gap-1 max-h-[75vh] overflow-y-auto">
                {productMenuItems.map((product) =>
                  product.external ? (
                    <a
                      key={product.href}
                      href={product.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col px-3.5 py-2.5 rounded-xl hover:bg-portfolio-gold/10 transition-colors group/item cursor-target"
                    >
                      <span className="text-[#121110] font-semibold text-sm mb-0.5 group-hover/item:text-portfolio-gold transition-colors font-display">
                        {product.title}
                      </span>
                      <span className="text-portfolio-muted text-xs leading-snug">
                        {product.subtitle}
                      </span>
                    </a>
                  ) : (
                    <Link
                      key={product.href}
                      to={product.href}
                      className="flex flex-col px-3.5 py-2.5 rounded-xl hover:bg-portfolio-gold/10 transition-colors group/item cursor-target"
                    >
                      <span className="text-[#121110] font-semibold text-sm mb-0.5 group-hover/item:text-portfolio-gold transition-colors font-display">
                        {product.title}
                      </span>
                      <span className="text-portfolio-muted text-xs leading-snug">
                        {product.subtitle}
                      </span>
                    </Link>
                  )
                )}
                <Link
                  to="/products"
                  className="px-3.5 py-2.5 mt-0.5 border-t border-[#ebe5df] text-xs font-semibold text-[#5c544d] hover:text-portfolio-gold transition-colors flex items-center justify-between whitespace-nowrap cursor-target"
                >
                  <span>View all products</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 z-50 shrink-0">
          <Link to="/contact" className="hidden md:inline-flex items-center justify-center whitespace-nowrap text-white bg-[#121110] hover:bg-[#252320] text-[11px] font-mono font-bold uppercase tracking-[0.16em] px-5 py-2.5 rounded-full transition-all cursor-target shadow-[0_4px_20px_rgba(0,0,0,0.18)] border border-[#121110] hover:scale-[1.02]">
            Contact us
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={isMobileMenuOpen}
            aria-controls={isMobileMenuOpen ? 'mobile-navigation' : undefined}
            className="md:hidden p-2 text-[#121110] cursor-target"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            id="mobile-navigation"
            className="fixed inset-0 z-[60] bg-white flex flex-col items-center justify-start overflow-y-auto pt-20 pb-12 px-8 text-[#121110]"
          >
            <div className="flex flex-col items-center gap-6 text-lg sm:text-xl font-bold tracking-tight text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="hover:text-portfolio-gold transition-colors cursor-target"
                >
                  {link.label}
                </Link>
              ))}
              <div className="w-12 h-px bg-black/10 my-2" />
              <span className="text-sm font-semibold text-portfolio-muted uppercase tracking-widest">Products</span>
              <Link
                to="/products"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-portfolio-gold transition-colors cursor-target"
              >
                All Products
              </Link>
              {productMenuItems.map((product) =>
                product.external ? (
                  <a
                    key={product.href}
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-portfolio-gold transition-colors cursor-target"
                  >
                    {product.title}
                  </a>
                ) : (
                  <Link
                    key={product.href}
                    to={product.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-portfolio-gold transition-colors cursor-target"
                  >
                    {product.title}
                  </Link>
                )
              )}
              <Link
                to="/associate-program"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-portfolio-gold transition-colors cursor-target"
              >
                Associate Program
              </Link>
              <div className="w-12 h-px bg-black/10 my-2" />
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 text-portfolio-gold uppercase tracking-widest text-sm hover:opacity-80 transition-opacity cursor-target"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

function App() {
  const location = useLocation();
  const isContactPage = location.pathname === '/contact';
  const [useDesktopCursor, setUseDesktopCursor] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setUseDesktopCursor(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return (
    <SmoothScrollProvider>
      <div
        className={`relative min-h-screen ${
          isContactPage ? 'bg-[#FAF9F6]' : 'bg-white'
        } text-[#1a1816] selection:bg-[#ea7008] selection:text-white font-sans overflow-x-clip`}
      >
        {useDesktopCursor && <Suspense fallback={null}><TargetCursor
          key={location.pathname}
          targetSelector=".cursor-target, a, button, input, textarea"
          spinDuration={2}
          hideDefaultCursor={true}
          parallaxOn={true}
          hoverDuration={0.5}
        /></Suspense>}
        <div className="grainy-overlay" />
        
        {/* Global Ambient Orange Light Spots */}
        <div className="hidden sm:block fixed -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[550px] bg-[#ea7008]/[0.06] blur-[160px] rounded-full pointer-events-none -z-10" />
        <div className="hidden sm:block fixed top-1/3 -left-48 w-[650px] h-[650px] bg-[#ea7008]/[0.04] blur-[160px] rounded-full pointer-events-none -z-10" />
        <div className="hidden sm:block fixed bottom-0 -right-48 w-[700px] h-[650px] bg-[#ea7008]/[0.04] blur-[170px] rounded-full pointer-events-none -z-10" />

        <Navbar />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/services/website-software-development" element={<ServiceDetail slug="website-software-development" />} />
            <Route path="/services/website-development" element={<ServiceDetail slug="website-software-development" />} />
            <Route path="/services/software-development" element={<ServiceDetail slug="website-software-development" />} />
            <Route path="/services/web-app-development" element={<ServiceDetail slug="website-software-development" />} />
            <Route path="/services/web-software-development" element={<ServiceDetail slug="website-software-development" />} />
            <Route path="/services/cloud-hosting" element={<ServiceDetail slug="cloud-hosting" />} />
            <Route path="/services/business-automation" element={<ServiceDetail slug="business-automation" />} />
            <Route path="/services/web-servers-hosting" element={<ServiceDetail slug="cloud-hosting" />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/careers/:slug" element={<JobDetail />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/stayease" element={<StayEaseLayout />}>
              <Route index element={<StayEaseOverview />} />
              <Route path="features" element={<StayEaseFeatures />} />
              <Route path="pricing" element={<StayEasePricing />} />
              <Route path="contact" element={<StayEaseContact />} />
              <Route path="*" element={<Navigate to="/products/stayease" replace />} />
            </Route>
            {/* Temporarily disabled for deployment — Society Management & Lawyer Firm Management
            <Route
              path="/products/society-management"
              element={
                <ProductSubLayout
                  productName="Society Management Solution"
                  productTag="Housing Society & RWA SaaS"
                  basePath="/products/society-management"
                />
              }
            >
              <Route index element={<SocietyOverview />} />
              <Route path="features" element={<SocietyFeatures />} />
              <Route path="pricing" element={<SocietyPricing />} />
              <Route path="contact" element={<SocietyContact />} />
              <Route path="*" element={<Navigate to="/products/society-management" replace />} />
            </Route>
            <Route
              path="/products/lawyer-firm-management"
              element={
                <ProductSubLayout
                  productName="Lawyer Firm Management Solution"
                  productTag="Digital Case Diary & Practice SaaS"
                  basePath="/products/lawyer-firm-management"
                />
              }
            >
              <Route index element={<SovereignOverview />} />
              <Route path="features" element={<SovereignFeatures />} />
              <Route path="pricing" element={<SovereignPricing />} />
              <Route path="contact" element={<SovereignContact />} />
              <Route path="*" element={<Navigate to="/products/lawyer-firm-management" replace />} />
            </Route>
            <Route path="/society-management" element={<Navigate to="/products/society-management" replace />} />
            <Route path="/lawyer-firm-management" element={<Navigate to="/products/lawyer-firm-management" replace />} />
            */}
            <Route path="/stayease" element={<Navigate to="/products/stayease" replace />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/associate-program" element={<AssociateProgramPage />} />
            <Route path="/blog" element={<BlogPage />} />
            {/* Catch-all 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}

export default App;
