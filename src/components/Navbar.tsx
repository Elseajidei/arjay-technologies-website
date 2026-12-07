import React, { useState } from 'react';
import {
  Activity,
  Building2,
  FolderKanban,
  Home,
  Layers,
  Menu,
  Phone,
  PhoneCall,
  Stethoscope,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import {
  buildQuotationWhatsAppUrl,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
} from '../data/kenyanCatalogueSeed';
import { PageRoute } from '../types';
import { BrandGlyph } from './SocialLinksBar';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const SERVICE_SUBROUTES: PageRoute[] = ['repair', 'supply', 'calibration', 'consultancy'];

const NAV_ITEMS: {
  id: PageRoute;
  label: string;
  prominent?: boolean;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'home', label: 'Home', icon: Home },
  {
    id: 'maintenance',
    label: 'Medical Equipment Maintenance',
    prominent: true,
    icon: Wrench,
  },
  { id: 'about', label: 'About Us', icon: Building2 },
  { id: 'services', label: 'Services', icon: Layers },
  { id: 'equipment', label: 'Products', icon: Stethoscope },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'team', label: 'Our Team', icon: Users },
  { id: 'contact', label: 'Contact Us', icon: PhoneCall },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isNavItemActive = (id: PageRoute) =>
    currentPage === id || (id === 'services' && SERVICE_SUBROUTES.includes(currentPage));

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#073B4C]/12 shadow-xs">
      {/* Row 1: Brand Wordmark + Direct Request Quotation (WhatsApp) & Phone */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-[60px] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#35B6C8] rounded-md py-1"
        >
          <span className="w-8 h-8 rounded-md bg-[#001F3F] text-white flex items-center justify-center border border-[#B9975B]/60 shrink-0">
            <Activity className="w-4 h-4 text-[#35B6C8]" />
          </span>
          <span className="font-display text-base sm:text-lg font-bold tracking-tight text-[#001F3F] whitespace-nowrap">
            ARJAY TECHNOLOGIES
          </span>
        </button>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={PHONE_TEL_URL}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#073B4C]/15 text-[#073B4C] hover:bg-[#E9F5F7] text-xs font-semibold transition-colors whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#087E8B]" />
            <span>{PHONE_DISPLAY}</span>
          </a>

          <a
            href={buildQuotationWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#128C7E] hover:bg-[#075E54] text-white text-xs font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 shadow-xs"
          >
            <BrandGlyph name="whatsapp" className="w-3.5 h-3.5 shrink-0" />
            <span>REQUEST QUOTATION</span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#073B4C]/15 text-[#073B4C] hover:bg-[#E9F5F7] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Row 2 (Desktop & Tablet Landscape): Dedicated Multi-Page Navigation Bar */}
      <div className="hidden lg:block bg-[#E9F5F7]/75 border-t border-[#073B4C]/10">
        <nav
          aria-label="Primary Navigation"
          className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-[46px] flex items-center justify-between gap-1.5 text-[12px] xl:text-[13px] font-medium text-[#073B4C]/85 overflow-x-auto no-scrollbar"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isNavItemActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleNav(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#073B4C] text-white font-semibold'
                    : item.prominent
                      ? 'bg-[#087E8B]/12 text-[#001F3F] font-bold border border-[#087E8B]/30 hover:bg-[#087E8B] hover:text-white'
                      : 'hover:text-[#087E8B] hover:bg-white/80'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 shrink-0 ${
                    active ? 'text-[#35B6C8]' : 'text-[#087E8B]'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile & Portrait Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#073B4C]/10 px-4 py-4 space-y-1.5 shadow-xl max-h-[80vh] overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isNavItemActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? 'page' : undefined}
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#073B4C] text-white font-semibold'
                    : item.prominent
                      ? 'bg-[#E9F5F7] text-[#001F3F] font-bold border border-[#087E8B]/30'
                      : 'text-[#073B4C]/85 font-medium hover:bg-[#E9F5F7]/60'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    active ? 'text-[#35B6C8]' : 'text-[#087E8B]'
                  }`}
                />
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-2 grid grid-cols-2 gap-2">
            <a
              href={buildQuotationWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#128C7E] text-white text-xs font-bold"
            >
              <BrandGlyph name="whatsapp" className="w-4 h-4" />
              <span>Request Quotation</span>
            </a>
            <a
              href={PHONE_TEL_URL}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#087E8B] text-white text-xs font-semibold"
            >
              <Phone className="w-4 h-4" />
              <span>Call {PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
