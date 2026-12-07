import React from 'react';
import { Mail, Phone } from 'lucide-react';
import {
  buildQuotationWhatsAppUrl,
  DEFAULT_EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
} from '../data/kenyanCatalogueSeed';
import { WebsiteSettings } from '../types';
import { BrandGlyph, getSocialItems } from './SocialLinksBar';

interface FloatingContactsProps {
  settings: WebsiteSettings;
}

export const FloatingContacts: React.FC<FloatingContactsProps> = ({ settings }) => {
  const emailAddress = settings.email || DEFAULT_EMAIL;
  const phoneDisplay = settings.whatsappNumber || PHONE_DISPLAY;
  const whatsappUrl = buildQuotationWhatsAppUrl();
  const socialItems = getSocialItems(settings.facebookUrl);

  return (
    <div
      aria-label="Floating Approved Contact and Social Buttons"
      className="fixed bottom-4 right-3 sm:bottom-6 sm:right-5 z-40 flex flex-col items-center gap-2"
    >
      {/* 1. WhatsApp (Primary Channel) */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Request Quotation via WhatsApp (${phoneDisplay})`}
        title={`WhatsApp ${phoneDisplay}`}
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#128C7E] hover:bg-[#075E54] text-white shadow-lg border border-white/30 flex items-center justify-center transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#35B6C8]"
      >
        <BrandGlyph name="whatsapp" className="w-5 h-5" />
      </a>

      {/* 2. Phone Call (Secondary Channel) */}
      <a
        href={PHONE_TEL_URL}
        aria-label={`Call ARJAY TECHNOLOGIES (${phoneDisplay})`}
        title={`Call ${phoneDisplay}`}
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#087E8B] hover:bg-[#073B4C] text-white shadow-lg border border-white/30 flex items-center justify-center transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#35B6C8]"
      >
        <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
      </a>

      {/* 3. Email (Third Channel) */}
      <a
        href={`mailto:${emailAddress}`}
        aria-label={`Email ${emailAddress}`}
        title={`Email ${emailAddress}`}
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#001F3F] hover:bg-[#073B4C] text-white shadow-lg border border-[#B9975B]/60 flex items-center justify-center transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#35B6C8]"
      >
        <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
      </a>

      {/* 4. Approved Social Media (Instagram & Facebook Only) */}
      {socialItems.map((item) => (
        <a
          key={item.key}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`ARJAY TECHNOLOGIES on ${item.label}`}
          title={item.label}
          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full text-white shadow-lg border border-white/30 flex items-center justify-center transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#35B6C8] ${item.bgClass}`}
        >
          <BrandGlyph name={item.key} className="w-4 h-4 sm:w-5 sm:h-5" />
        </a>
      ))}
    </div>
  );
};
