import React from 'react';
import { Activity, Lock, Mail, MapPin, Phone } from 'lucide-react';
import {
  buildQuotationWhatsAppUrl,
  DEFAULT_EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
} from '../data/kenyanCatalogueSeed';
import { EquipmentCategory, PageRoute, WebsiteSettings } from '../types';
import { BrandGlyph, getSocialItems } from './SocialLinksBar';

interface FooterProps {
  categories: EquipmentCategory[];
  settings: WebsiteSettings;
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (categoryId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  categories,
  settings,
  onNavigate,
  onSelectCategory,
}) => {
  const emailAddr = settings.email || DEFAULT_EMAIL;
  const phoneDisplay = settings.whatsappNumber || PHONE_DISPLAY;
  const socialItems = getSocialItems(settings.facebookUrl);

  const go = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#073B4C] text-[#E9F5F7] border-t-2 border-[#B9975B]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Company Positioning */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-md bg-[#001F3F] flex items-center justify-center border border-[#B9975B]/60">
                <Activity className="w-4 h-4 text-[#35B6C8]" />
              </span>
              <span className="font-display text-base font-bold text-white">
                ARJAY TECHNOLOGIES
              </span>
            </div>
            <p className="text-xs font-semibold tracking-wide text-[#B9975B]">
              Medical Equipment Maintenance, Servicing, Repair &amp; Biomedical Engineering Solutions Across Africa
            </p>
            <p className="text-sm text-[#E9F5F7]/80 leading-relaxed">
              {settings.aboutSummary}
            </p>
            <div className="space-y-1.5 text-xs text-[#E9F5F7]/75 pt-1">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#35B6C8] shrink-0" />
                <span>{settings.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#35B6C8] shrink-0" />
                <a href={PHONE_TEL_URL} className="hover:text-[#35B6C8] hover:underline">
                  {phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#35B6C8] shrink-0" />
                <a href={`mailto:${emailAddr}`} className="hover:text-[#35B6C8] hover:underline">
                  {emailAddr}
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Pages & Biomedical Engineering Services */}
          <div className="space-y-3.5">
            <h3 className="font-display text-sm font-bold text-white border-b border-white/10 pb-2">
              Pages &amp; Services
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2 text-xs text-[#E9F5F7]/80">
              <li>
                <button
                  type="button"
                  onClick={() => go('home')}
                  className="hover:text-[#35B6C8] transition-colors cursor-pointer text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('maintenance')}
                  className="font-semibold text-[#35B6C8] hover:text-white transition-colors cursor-pointer text-left"
                >
                  Medical Equipment Maintenance
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('about')}
                  className="hover:text-[#35B6C8] transition-colors cursor-pointer text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('services')}
                  className="hover:text-[#35B6C8] transition-colors cursor-pointer text-left"
                >
                  Services Overview
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('repair')}
                  className="hover:text-[#35B6C8] transition-colors cursor-pointer text-left"
                >
                  Repair &amp; Servicing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('calibration')}
                  className="hover:text-[#35B6C8] transition-colors cursor-pointer text-left"
                >
                  Installation &amp; Calibration
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('consultancy')}
                  className="hover:text-[#35B6C8] transition-colors cursor-pointer text-left"
                >
                  Biomedical Consultancy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('projects')}
                  className="hover:text-[#35B6C8] transition-colors cursor-pointer text-left"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('team')}
                  className="hover:text-[#35B6C8] transition-colors cursor-pointer text-left"
                >
                  Our Team
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => go('contact')}
                  className="hover:text-[#35B6C8] transition-colors cursor-pointer text-left"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Equipment Catalogue Categories */}
          <div className="space-y-3.5">
            <h3 className="font-display text-sm font-bold text-white border-b border-white/10 pb-2">
              Medical Equipment Catalogue
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-1.5 text-xs text-[#E9F5F7]/80">
              {categories.slice(0, 9).map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      go('equipment');
                    }}
                    className="hover:text-[#35B6C8] transition-colors text-left cursor-pointer"
                  >
                    {cat.code}. {cat.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('all');
                    go('equipment');
                  }}
                  className="text-[#B9975B] hover:text-white font-semibold transition-colors cursor-pointer pt-1"
                >
                  Browse Full Equipment Catalogue
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Strictly Approved Contact & Social Channels Only */}
          <div className="space-y-4">
            <h3 className="font-display text-sm font-bold text-white border-b border-white/10 pb-2">
              Approved Contact Channels
            </h3>
            <div className="bg-white/5 border border-[#B9975B]/40 rounded-xl p-4 space-y-3">
              <p className="font-display text-sm font-bold tracking-wide text-[#B9975B]">
                ARJAY TECHNOLOGIES
              </p>
              <div className="space-y-2 text-xs text-[#E9F5F7]/90">
                <a
                  href={buildQuotationWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#35B6C8] transition-colors font-semibold"
                >
                  <BrandGlyph name="whatsapp" className="w-3.5 h-3.5 text-[#35B6C8] shrink-0" />
                  <span>WhatsApp: {phoneDisplay}</span>
                </a>
                <a
                  href={PHONE_TEL_URL}
                  className="flex items-center gap-2 hover:text-[#35B6C8] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#35B6C8] shrink-0" />
                  <span>Call: {phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${emailAddr}`}
                  className="flex items-center gap-2 hover:text-[#35B6C8] transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-[#35B6C8] shrink-0" />
                  <span>{emailAddr}</span>
                </a>
              </div>

              <div className="pt-2 border-t border-white/10 flex flex-wrap gap-2">
                {socialItems.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`ARJAY TECHNOLOGIES on ${item.label}`}
                    title={item.label}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-white text-xs font-medium transition-transform hover:-translate-y-0.5 ${item.bgClass}`}
                  >
                    <BrandGlyph name={item.key} className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Admin Row */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E9F5F7]/70">
          <p>
            © {new Date().getFullYear()} ARJAY TECHNOLOGIES — Biomedical Engineering Solutions Across Africa. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => go('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => go('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms and Conditions
            </button>
            <button
              type="button"
              onClick={() => go('admin')}
              className="inline-flex items-center gap-1.5 text-[#B9975B] hover:text-white transition-colors cursor-pointer"
            >
              <Lock className="w-3 h-3" />
              <span>Administrator Portal</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
