import React from 'react';
import { Mail, Phone } from 'lucide-react';
import {
  buildMailtoUrl,
  buildQuotationWhatsAppUrl,
  DEFAULT_EMAIL,
  DEFAULT_FACEBOOK_URL,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
} from '../data/kenyanCatalogueSeed';

export type SocialKey = 'facebook' | 'instagram';

export const BrandGlyph: React.FC<{
  name: SocialKey | 'whatsapp';
  className?: string;
}> = ({ name, className = 'w-4 h-4' }) => {
  switch (name) {
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.78 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.14.11-1.84-.11-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.59-1.2-3.04 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className={`${className} fill-current`} aria-hidden="true">
          <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          className={`${className} fill-none stroke-current`}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
  }
};

export interface SocialItemConfig {
  key: SocialKey;
  label: string;
  href: string;
  bgClass: string;
}

export function getSocialItems(facebookOverride?: string): SocialItemConfig[] {
  const trimmedFb = (facebookOverride || '').trim();
  const fb =
    trimmedFb &&
    /^https?:\/\/(www\.|m\.)?facebook\.com\/.+/i.test(trimmedFb) &&
    trimmedFb !== 'http://facebook.com/'
      ? trimmedFb
      : DEFAULT_FACEBOOK_URL;

  return [
    {
      key: 'instagram',
      label: 'Instagram',
      href: INSTAGRAM_URL,
      bgClass: 'bg-[#C13584] hover:bg-[#9E2469]',
    },
    {
      key: 'facebook',
      label: 'Facebook',
      href: fb,
      bgClass: 'bg-[#1877F2] hover:bg-[#0C5EC4]',
    },
  ];
}

interface DirectContactPanelProps {
  email?: string;
  whatsapp?: string;
  facebookUrl?: string;
  contextLabel?: string;
  darkSurface?: boolean;
}

export const DirectContactPanel: React.FC<DirectContactPanelProps> = ({
  email,
  whatsapp,
  facebookUrl,
  contextLabel = 'medical equipment maintenance/repair or product supply services',
  darkSurface = false,
}) => {
  const emailAddr = email || DEFAULT_EMAIL;
  const phoneDisplay = whatsapp || PHONE_DISPLAY;
  const socialItems = getSocialItems(facebookUrl);

  return (
    <div
      className={`rounded-2xl p-5 sm:p-6 space-y-5 border ${
        darkSurface
          ? 'bg-[#001F3F]/65 border-[#35B6C8]/30 text-white'
          : 'bg-[#E9F5F7]/75 border-[#073B4C]/12 text-[#073B4C]'
      }`}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <p
            className={`text-xs font-semibold uppercase tracking-wider ${
              darkSurface ? 'text-[#B9975B]' : 'text-[#087E8B]'
            }`}
          >
            Direct Quotation &amp; Contact Channels · ARJAY TECHNOLOGIES
          </p>
          <p className={`text-sm mt-1 ${darkSurface ? 'text-[#E9F5F7]/85' : 'text-slate-600'}`}>
            Quotations and technical discussions happen directly with ARJAY TECHNOLOGIES via WhatsApp, telephone call, or email — no forms or accounts required.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={buildQuotationWhatsAppUrl(contextLabel)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#128C7E] hover:bg-[#075E54] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
          >
            <BrandGlyph name="whatsapp" className="w-4 h-4 shrink-0" />
            <span>WhatsApp: {phoneDisplay}</span>
          </a>

          <a
            href={PHONE_TEL_URL}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#073B4C] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span>Call {phoneDisplay}</span>
          </a>

          <a
            href={buildMailtoUrl(
              `Quotation Request: ${contextLabel} — ARJAY TECHNOLOGIES`,
              `Hello ARJAY TECHNOLOGIES,\n\nI would like to request a quotation for ${contextLabel}. Please assist me.`
            )}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
              darkSurface
                ? 'bg-white/15 hover:bg-white/25 text-white border border-white/25'
                : 'bg-white hover:bg-[#073B4C] text-[#073B4C] hover:text-white border border-[#073B4C]/20'
            }`}
          >
            <Mail className="w-4 h-4 shrink-0" />
            <span>{emailAddr}</span>
          </a>
        </div>
      </div>

      {/* Approved Social Media Profiles Only (Instagram & Facebook) */}
      <div
        className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${
          darkSurface ? 'border-white/15' : 'border-[#073B4C]/10'
        }`}
      >
        <span
          className={`text-xs font-medium ${
            darkSurface ? 'text-[#E9F5F7]/75' : 'text-slate-600'
          }`}
        >
          Official ARJAY TECHNOLOGIES Social Profiles:
        </span>
        <div className="flex flex-wrap items-center gap-2">
          {socialItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`ARJAY TECHNOLOGIES on ${item.label}`}
              title={item.label}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-semibold transition-transform hover:-translate-y-0.5 whitespace-nowrap ${item.bgClass}`}
            >
              <BrandGlyph name={item.key} className="w-3.5 h-3.5 shrink-0" />
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
