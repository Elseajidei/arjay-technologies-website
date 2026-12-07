import React, { useCallback, useEffect, useState } from 'react';
import { Activity, ArrowRight } from 'lucide-react';

interface IntroSplashProps {
  onComplete: () => void;
}

export const IntroSplash: React.FC<IntroSplashProps> = ({ onComplete }) => {
  const [exiting, setExiting] = useState(false);

  const dismiss = useCallback(() => {
    setExiting((prev) => {
      if (prev) return prev;
      return true;
    });
  }, []);

  // Trigger parent unmount right after fade-out transition completes
  useEffect(() => {
    if (!exiting) return;
    const timer = window.setTimeout(() => {
      onComplete();
    }, 420);
    return () => window.clearTimeout(timer);
  }, [exiting, onComplete]);

  // Auto-advance after short branded intro
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onComplete();
      return;
    }

    const autoTimer = window.setTimeout(() => {
      dismiss();
    }, 1850);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      window.clearTimeout(autoTimer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [dismiss, onComplete]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ARJAY TECHNOLOGIES welcome animation"
      className={`fixed inset-0 z-[100] bg-[#073B4C] text-white flex flex-col items-center justify-center px-6 transition-all duration-500 ease-out overflow-hidden ${
        exiting ? 'opacity-0 scale-[1.04] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Subtle radial biomedical depth glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(53,182,200,0.20)_0%,rgba(0,31,63,0.5)_55%,rgba(7,59,76,1)_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#087E8B] via-[#B9975B] to-[#35B6C8]"
      />

      {/* Centered Branded Emblem & Wordmark matching existing logo */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-xl">
        <div className="relative mb-6 intro-logo-enter">
          <span
            aria-hidden="true"
            className="intro-pulse-ring absolute -inset-2 rounded-2xl border border-[#35B6C8]/45"
          />
          <span className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#001F3F] text-white flex items-center justify-center border-2 border-[#B9975B]/80 shadow-2xl">
            <Activity className="w-8 h-8 sm:w-10 sm:h-10 text-[#35B6C8]" />
          </span>
        </div>

        <h1 className="intro-wordmark-enter font-display text-2xl sm:text-4xl md:text-[42px] font-extrabold text-white tracking-[0.12em] leading-tight">
          ARJAY TECHNOLOGIES
        </h1>

        <div
          aria-hidden="true"
          className="intro-line-enter w-40 sm:w-56 h-[2px] my-4 bg-gradient-to-r from-transparent via-[#B9975B] to-transparent"
        />

        <p className="intro-sub-enter text-xs sm:text-sm font-medium text-[#E9F5F7]/85 tracking-wide leading-relaxed max-w-md">
          Medical Equipment Maintenance, Servicing, Repair &amp; Biomedical Engineering Solutions Across Africa
        </p>
      </div>

      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={dismiss}
        className="relative z-10 mt-10 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-xs sm:text-sm font-semibold text-[#E9F5F7] hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#35B6C8]"
      >
        <span>Skip Intro</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
