import React, { useEffect, useRef, useState } from 'react';
import { Receipt, Wallet } from 'lucide-react';
import invoiceHubDashboardImg from '../assets/invoicehub/dashboard.png';

const SAWTOOTH_POINTS =
  '0,0 160,0 160,1.5 156,7 152,1.5 148,7 144,1.5 140,7 136,1.5 132,7 128,1.5 124,7 120,1.5 116,7 112,1.5 108,7 104,1.5 100,7 96,1.5 92,7 88,1.5 84,7 80,1.5 76,7 72,1.5 68,7 64,1.5 60,7 56,1.5 52,7 48,1.5 44,7 40,1.5 36,7 32,1.5 28,7 24,1.5 20,7 16,1.5 12,7 8,1.5 4,7 0,1.5';

/**
 * Rich burgundy showcase for InvoiceHub with sequential 3-step scroll entrance:
 * Step 1 (0ms): Real tilted InvoiceHub dashboard screenshot
 * Step 2 (700ms): Floating white "Invoice 104" paper receipt card
 * Step 3 (1500ms): Floating dark "Payment recorded" card with animated 75% progress bar
 */
export const InvoiceHubPreviewVisual: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });
  const [isVisible, setIsVisible] = useState<boolean>(prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="w-full max-w-full rounded-2xl bg-gradient-to-br from-[#8C1D38] via-[#661226] to-[#3E0916] relative overflow-hidden shadow-[0_16px_38px_rgba(62,9,22,0.3)]"
      aria-label="InvoiceHub delivery round showcase: dashboard overview, Invoice 104 receipt for ₹2,400, and payment recorded ₹1,800 with ₹600 balance due"
    >
      {/* Subtle diagonal stripe texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 14px)',
        }}
      />

      {/* Inner Showcase Stage */}
      <div className="relative z-10 p-4 sm:p-6 pb-5 sm:pb-6">
        {/* ─── Step 1 (0ms): Real High-Res Tilted Dashboard Screenshot ─── */}
        <div
          className={`relative z-10 -rotate-1 sm:-rotate-2 rounded-xl shadow-2xl border border-white/15 bg-white overflow-hidden transition-all duration-500 ease-out origin-center ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-[0.97]'
          }`}
        >
          <img
            src={invoiceHubDashboardImg}
            alt="InvoiceHub multi-company GST invoicing dashboard showing Demo Company sales, 233 invoices, ₹5,79,493 revenue, and invoice status breakdown"
            className="w-full h-auto block object-cover"
          />
        </div>

        {/* ─── Overlapping Floating Cards Row (Steps 2 & 3) ─────────── */}
        <div className="relative z-20 grid grid-cols-2 gap-2.5 -mt-5 sm:-mt-14 sm:flex sm:items-end sm:justify-between sm:gap-4 sm:px-2">
          {/* Step 2 (700ms delay): Left White Receipt Card */}
          <div
            className={`min-w-0 sm:w-[198px] transition-all duration-[450ms] ease-out ${
              isVisible
                ? 'opacity-100 translate-y-0 delay-[700ms]'
                : 'opacity-0 translate-y-5 delay-0'
            }`}
          >
            <div className="-rotate-2 hover:-translate-y-1 transition-transform duration-300 ease-out drop-shadow-[0_20px_30px_rgba(0,0,0,0.34)]">
              <div className="bg-white text-slate-900 rounded-t-lg border-t-[3px] border-[#8C1D38] px-3 sm:px-4 pt-3 pb-2.5 text-left">
                <div className="flex items-center gap-1.5 text-[9.5px] sm:text-[10.5px] font-semibold text-[#8C1D38] leading-tight">
                  <Receipt size={11} className="shrink-0" aria-hidden="true" />
                  <span className="truncate">Invoice 104</span>
                </div>

                <p className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight mt-1 truncate">
                  Sample Shop
                </p>
                <p className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5 truncate">
                  Tea · 2 cases
                </p>

                <div className="mt-2.5 pt-2 border-t border-dashed border-slate-200 flex items-center justify-between gap-2 text-[10px] sm:text-xs">
                  <span className="text-slate-500 truncate">Invoice total</span>
                  <strong className="font-bold text-slate-900 tabular-nums shrink-0">
                    ₹2,400
                  </strong>
                </div>
              </div>

              {/* Fine serrated receipt bottom edge */}
              <svg
                viewBox="0 0 160 7"
                preserveAspectRatio="none"
                className="w-full h-[7px] block text-white fill-current -mt-px"
                aria-hidden="true"
              >
                <polygon points={SAWTOOTH_POINTS} />
              </svg>
            </div>
          </div>

          {/* Step 3 (1500ms delay): Right Dark Payment Card with 75% Gold Progress Bar */}
          <div
            className={`min-w-0 sm:w-[206px] transition-all duration-[450ms] ease-out ${
              isVisible
                ? 'opacity-100 translate-y-0 delay-[1500ms]'
                : 'opacity-0 translate-y-5 delay-0'
            }`}
          >
            <div className="hover:-translate-y-1 transition-transform duration-300 ease-out">
              <div className="bg-[#1A1F29] text-white rounded-xl shadow-2xl border border-white/10 p-3 sm:p-4 text-left">
                <div className="flex items-center gap-1.5 text-[9.5px] sm:text-[10.5px] font-medium text-slate-400">
                  <Wallet size={12} className="text-[#E8B87D] shrink-0" aria-hidden="true" />
                  <span className="truncate">Payment recorded</span>
                </div>

                <p className="text-base sm:text-xl font-bold text-white tabular-nums tracking-tight mt-1">
                  ₹1,800
                </p>

                {/* 75% Gold Progress Bar */}
                <div
                  className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden mt-2.5"
                  aria-hidden="true"
                >
                  <div
                    className={`h-full w-[75%] rounded-full bg-[#E8B87D] origin-left transition-transform duration-500 ease-out ${
                      isVisible ? 'scale-x-100 delay-[1750ms]' : 'scale-x-0 delay-0'
                    }`}
                  />
                </div>

                <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between gap-2 text-[10px] sm:text-xs">
                  <span className="text-slate-400 truncate">Balance due</span>
                  <strong className="font-bold text-white tabular-nums shrink-0">
                    ₹600
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Darker Bottom Footer Bar */}
      <div className="relative z-20 bg-[#3A0814]/90 border-t border-white/10 px-5 py-2.5 text-left">
        <span className="text-xs font-medium text-white/90">
          Sample delivery round
        </span>
      </div>
    </div>
  );
};
