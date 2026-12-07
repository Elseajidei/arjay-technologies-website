import React, { useState } from 'react';
import { Activity } from 'lucide-react';

interface PageHeroProps {
  title: string;
  subtitle: string;
  kicker?: string;
  imageUrl: string;
  imageAlt: string;
  imagePosition?: string;
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  compact?: boolean;
}

export const PageHero: React.FC<PageHeroProps> = ({
  title,
  subtitle,
  kicker,
  imageUrl,
  imageAlt,
  imagePosition = 'object-center sm:object-[center_35%]',
  primaryActionLabel,
  onPrimaryAction,
  secondaryActionLabel,
  onSecondaryAction,
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      className={`group relative w-full overflow-hidden bg-[#073B4C] ${
        compact
          ? 'min-h-[380px] sm:min-h-[450px] lg:min-h-[500px]'
          : 'min-h-[480px] sm:min-h-[560px] lg:min-h-[620px]'
      } flex items-center`}
    >
      {/* Full-width background photograph with eager loading, responsive framing & subtle cinematic zoom */}
      {!imgError && imageUrl ? (
        <img
          src={imageUrl}
          alt={imageAlt}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className={`hero-img-reveal absolute inset-0 w-full h-full object-cover ${imagePosition} transition-transform duration-1000 ease-out group-hover:scale-[1.03]`}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#073B4C] via-[#087E8B]/75 to-[#073B4C] flex items-center justify-end pr-16 opacity-90"
        >
          <Activity className="w-48 h-48 text-[#35B6C8]/20" />
        </div>
      )}

      {/* Multi-layered contrast scrims for legible typography while preserving crisp photo clarity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#073B4C]/95 via-[#073B4C]/75 to-[#073B4C]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#073B4C]/80 via-transparent to-[#073B4C]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-[#B9975B] via-[#35B6C8] to-[#087E8B]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none select-none hidden sm:block absolute bottom-4 right-6 z-10 px-3 py-1 rounded bg-white/85 backdrop-blur-[2px] text-[11px] font-display font-bold tracking-[0.16em] text-[#000080] whitespace-nowrap shadow-sm"
      >
        ARJAY TECHNOLOGIES
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-2xl space-y-5">
          {kicker && (
            <p className="chapter-stagger-1 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#B9975B] border-b border-[#B9975B]/50 pb-2 inline-block drop-shadow-sm">
              {kicker}
            </p>
          )}
          <h1 className="chapter-stagger-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1] text-balance drop-shadow-sm">
            {title}
          </h1>
          <p className="chapter-stagger-3 text-base sm:text-lg text-[#E9F5F7]/95 leading-relaxed max-w-xl drop-shadow-sm">
            {subtitle}
          </p>

          {(primaryActionLabel || secondaryActionLabel) && (
            <div className="chapter-stagger-4 flex flex-wrap items-center gap-3.5 pt-2">
              {primaryActionLabel && onPrimaryAction && (
                <button
                  type="button"
                  onClick={onPrimaryAction}
                  className="px-6 py-3 rounded-lg bg-[#35B6C8] hover:bg-[#087E8B] text-[#073B4C] hover:text-white font-bold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-lg"
                >
                  {primaryActionLabel}
                </button>
              )}
              {secondaryActionLabel && onSecondaryAction && (
                <button
                  type="button"
                  onClick={onSecondaryAction}
                  className="px-6 py-3 rounded-lg bg-white/12 hover:bg-white/22 text-white border border-white/35 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 backdrop-blur-sm shadow-sm"
                >
                  {secondaryActionLabel}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
