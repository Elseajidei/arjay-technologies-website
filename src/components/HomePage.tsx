import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FolderKanban,
  Phone,
  PhoneCall,
  Search,
  Stethoscope,
  Users,
  Wrench,
} from 'lucide-react';
import {
  buildQuotationWhatsAppUrl,
  buildWhatsAppUrl,
  CLINICAL_IMAGES,
  DEFAULT_EMAIL,
  MAINTENANCE_CAPABILITIES,
  MAINTENANCE_SUPPORTED_DEVICES,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
} from '../data/kenyanCatalogueSeed';
import {
  EquipmentCategory,
  PageRoute,
  WebsiteSettings,
} from '../types';
import { RevealSection } from './RevealSection';
import { BrandGlyph, DirectContactPanel } from './SocialLinksBar';

interface DailyHeroResponse {
  current: {
    dateKey: string;
    subjectId: string;
    subjectTitle: string;
    imageUrl: string;
    altText: string;
    source: 'ai_generated' | 'backup_pool';
  };
  aiConfigured: boolean;
}

interface HomePageProps {
  categories: EquipmentCategory[];
  settings: WebsiteSettings;
  onNavigate: (page: PageRoute) => void;
  onSelectCategory: (categoryId: string) => void;
  onSearchProducts: (term: string, categoryId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  categories,
  settings,
  onNavigate,
  onSelectCategory,
  onSearchProducts,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchCategory, setSearchCategory] = useState('all');

  const [dailyHero, setDailyHero] = useState<DailyHeroResponse['current']>({
    dateKey: new Date().toISOString().slice(0, 10),
    subjectId: 'hospital_monitoring',
    subjectTitle: 'Hospital Patient Monitoring Equipment',
    imageUrl: settings.homeHeroImage || CLINICAL_IMAGES.hospitalBiomedical,
    altText: 'Modern hospital intensive care monitoring and biomedical equipment bay',
    source: 'backup_pool',
  });
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/daily-hero-image')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: DailyHeroResponse | null) => {
        if (active && data?.current?.imageUrl && data.current.source === 'ai_generated') {
          setDailyHero(data.current);
          setHeroImgFailed(false);
        }
      })
      .catch(() => {
        // Keep HomePage's exclusive clinical hero image seamlessly
      });
    return () => {
      active = false;
    };
  }, []);

  const go = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const emailAddr = settings.email || DEFAULT_EMAIL;
  const phoneDisplay = settings.whatsappNumber || PHONE_DISPLAY;
  const resolvedHeroSrc = heroImgFailed
    ? CLINICAL_IMAGES.hospitalBiomedical
    : dailyHero.imageUrl || settings.homeHeroImage || CLINICAL_IMAGES.hospitalBiomedical;

  const pageDirectoryCards: {
    page: PageRoute;
    title: string;
    kicker: string;
    description: string;
    ctaLabel: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      page: 'services',
      title: 'Services',
      kicker: '8 Core Biomedical Disciplines',
      description:
        'Preventive & corrective repair, installation, calibration, hospital inspections, consultancy, troubleshooting, and equipment supply.',
      ctaLabel: 'Open Services Page',
      icon: Wrench,
    },
    {
      page: 'equipment',
      title: 'Products',
      kicker: '14 Categories (A – N)',
      description:
        'Browse authentic patient monitoring, cardiology, oxygen, theatre, anaesthesia, imaging, and clinical laboratory systems.',
      ctaLabel: 'Open Products Catalogue',
      icon: Stethoscope,
    },
    {
      page: 'projects',
      title: 'Projects',
      kicker: 'Pan-African Clinical Scope',
      description:
        'Hospital maintenance contracts, theatre & anaesthesia commissioning, laboratory setup, and biomedical condition audits.',
      ctaLabel: 'Open Projects Page',
      icon: FolderKanban,
    },
    {
      page: 'team',
      title: 'Our Team',
      kicker: 'Engineering Leadership',
      description:
        'Meet Engineer Wekesa and the ARJAY TECHNOLOGIES maintenance, diagnostics, calibration, and regional supply units.',
      ctaLabel: 'Open Our Team Page',
      icon: Users,
    },
    {
      page: 'about',
      title: 'About Us',
      kicker: 'Kenya, Africa & International',
      description:
        'Learn how ARJAY TECHNOLOGIES partners with public, mission, and private hospitals, clinics, and laboratories.',
      ctaLabel: 'Open About Us Page',
      icon: Building2,
    },
    {
      page: 'contact',
      title: 'Contact Us',
      kicker: 'Direct Quotation & Support',
      description:
        'Reach us directly via WhatsApp (+254728299654), telephone, email, Instagram, or Facebook with zero forms required.',
      ctaLabel: 'Open Contact Us Page',
      icon: PhoneCall,
    },
  ];

  return (
    <div className="relative z-10">
      {/* ========================================================================
          1. FIRST PRIORITY: MEDICAL EQUIPMENT MAINTENANCE, SERVICING & REPAIR
         ======================================================================== */}
      <section className="bg-[#073B4C] text-white border-b-4 border-[#B9975B]">
        {/* Full-Width Cinematic Biomedical Hero Banner with 24-Hour Rotated Image */}
        <div className="group relative w-full min-h-[500px] sm:min-h-[570px] lg:min-h-[640px] flex items-center overflow-hidden bg-[#001F3F]">
          <img
            src={resolvedHeroSrc}
            alt={dailyHero.altText}
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            onError={() => setHeroImgFailed(true)}
            className="hero-img-reveal absolute inset-0 w-full h-full object-cover object-center sm:object-[center_32%] transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
          />

          {/* Layered Contrast Scrims for Crisp Readability */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#073B4C]/95 via-[#073B4C]/80 to-[#073B4C]/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#073B4C] via-transparent to-[#073B4C]/35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none select-none hidden sm:block absolute bottom-5 right-6 z-10 px-3 py-1 rounded bg-white/85 backdrop-blur-[2px] text-[11px] font-display font-bold tracking-[0.16em] text-[#000080] whitespace-nowrap shadow-sm"
          >
            ARJAY TECHNOLOGIES
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
            <div className="max-w-3xl space-y-5">
              <p className="chapter-stagger-1 text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#B9975B] border-b border-[#B9975B]/50 pb-2 inline-block drop-shadow-sm">
                ARJAY TECHNOLOGIES · Medical Equipment Maintenance, Servicing &amp; Repair
              </p>

              <h1 className="chapter-stagger-2 font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.08] text-balance drop-shadow-sm">
                MEDICAL EQUIPMENT MAINTENANCE
              </h1>

              <p className="chapter-stagger-3 text-base sm:text-xl font-medium text-[#35B6C8] drop-shadow-sm max-w-2xl">
                Medical Equipment Maintenance, Servicing, Repair &amp; Biomedical Engineering Solutions Across Africa
              </p>

              <p className="chapter-stagger-3 text-sm sm:text-base text-[#E9F5F7]/95 leading-relaxed max-w-2xl drop-shadow-sm">
                {settings.aboutSummary}
              </p>

              {/* Prominent Direct Quotation, Maintenance, Repair & Engineer Contact CTAs */}
              <div className="chapter-stagger-4 flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={buildQuotationWhatsAppUrl('Medical Equipment Maintenance & Servicing')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#128C7E] hover:bg-[#075E54] text-white text-xs sm:text-sm font-bold tracking-wide transition-colors shadow-lg whitespace-nowrap"
                >
                  <BrandGlyph name="whatsapp" className="w-4 h-4 shrink-0" />
                  <span>REQUEST QUOTATION</span>
                </a>

                <a
                  href={buildWhatsAppUrl(
                    'Hello ARJAY TECHNOLOGIES. I would like to REQUEST MAINTENANCE for our medical equipment. Please assist me.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#35B6C8] hover:bg-[#087E8B] text-[#073B4C] hover:text-white text-xs sm:text-sm font-bold tracking-wide transition-colors shadow-lg whitespace-nowrap"
                >
                  <Wrench className="w-4 h-4 shrink-0" />
                  <span>REQUEST MAINTENANCE</span>
                </a>

                <a
                  href={buildWhatsAppUrl(
                    'Hello ARJAY TECHNOLOGIES. I would like to REQUEST REPAIR for faulty medical equipment. Please assist me.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#B9975B] hover:bg-[#a6854c] text-[#001F3F] text-xs sm:text-sm font-bold tracking-wide transition-colors shadow-lg whitespace-nowrap"
                >
                  <span>REQUEST REPAIR</span>
                </a>

                <a
                  href={PHONE_TEL_URL}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/12 hover:bg-white/22 border border-white/35 text-white text-xs sm:text-sm font-bold tracking-wide transition-colors backdrop-blur-sm whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#35B6C8] shrink-0" />
                  <span>CONTACT OUR ENGINEER</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14 space-y-10 border-t border-white/10">

          {/* Complete Maintenance Scope + Hospital Devices Covered */}
          <RevealSection>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white/8 border border-white/15 rounded-2xl p-6 space-y-4">
                <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                  Comprehensive Biomedical Maintenance &amp; Servicing Scope
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#E9F5F7]/90">
                  {MAINTENANCE_CAPABILITIES.map((cap, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#35B6C8] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 bg-white/8 border border-white/15 rounded-2xl p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                    Hospital &amp; Diagnostic Devices Serviced
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 text-xs sm:text-sm text-[#E9F5F7]/90">
                    {MAINTENANCE_SUPPORTED_DEVICES.map((dev, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B9975B] shrink-0" />
                        <span>{dev}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={buildQuotationWhatsAppUrl('Hospital Equipment Maintenance Contracts')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#B9975B] hover:text-white"
                  >
                    <span>REQUEST CONTRACT QUOTATION</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => go('maintenance')}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#35B6C8] hover:text-white cursor-pointer"
                  >
                    <span>Explore Maintenance</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </RevealSection>

          {/* Four Approved Contact Channels Clearly Visible Inside Maintenance Section */}
          <RevealSection delayMs={60}>
            <DirectContactPanel
              email={emailAddr}
              whatsapp={phoneDisplay}
              facebookUrl={settings.facebookUrl}
              contextLabel="Medical Equipment Maintenance, Servicing & Repair"
              darkSurface
            />
          </RevealSection>
        </div>
      </section>

      {/* ========================================================================
          2. QUICK PRODUCT SEARCH LAUNCHER (JUMPS TO DEDICATED PRODUCTS PAGE)
         ======================================================================== */}
      <section className="py-12 bg-[#E9F5F7]/70 border-b border-[#073B4C]/10">
        <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#087E8B]">
                Kenyan &amp; Pan-African Medical Equipment Finder
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#073B4C]">
                Search Equipment &amp; Open the Products Catalogue
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('all');
                go('equipment');
              }}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#087E8B] hover:text-[#073B4C] cursor-pointer self-start sm:self-auto"
            >
              <span>Browse All 14 Categories</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearchProducts(searchTerm, searchCategory);
            }}
            className="bg-white border border-[#073B4C]/15 rounded-xl p-3 sm:p-4 flex flex-col md:flex-row gap-3 shadow-xs"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#087E8B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search equipment name, manufacturer (Mindray, EDAN, Yuwell, Tuttnauer), or model number..."
                aria-label="Search medical equipment"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#073B4C]/15 bg-[#E9F5F7]/30 text-sm text-[#073B4C] focus:outline-none focus:border-[#087E8B]"
              />
            </div>

            <select
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
              aria-label="Filter equipment search by category"
              className="md:w-64 px-3.5 py-2.5 rounded-lg border border-[#073B4C]/15 bg-white text-sm text-[#073B4C] focus:outline-none focus:border-[#087E8B]"
            >
              <option value="all">All 14 Equipment Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.code}. {c.name}
                </option>
              ))}
            </select>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#073B4C] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              Search Products
            </button>
          </form>
        </RevealSection>
      </section>

      {/* ========================================================================
          3. MULTI-PAGE NAVIGATION DIRECTORY (DEDICATED PAGES)
         ======================================================================== */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <RevealSection className="max-w-2xl space-y-1.5">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#087E8B]">
              Navigate ARJAY TECHNOLOGIES
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#073B4C]">
              Explore Our Dedicated Pages
            </h2>
            <p className="text-sm text-slate-600">
              Select any section below to open its dedicated page for services, medical equipment products, Pan-African projects, engineering leadership, company background, or direct contact channels.
            </p>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pageDirectoryCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <RevealSection key={card.page} delayMs={(idx % 3) * 65}>
                  <button
                    type="button"
                    onClick={() => {
                      if (card.page === 'equipment') onSelectCategory('all');
                      go(card.page);
                    }}
                    className="group w-full h-full text-left bg-white hover:bg-[#E9F5F7]/55 border border-[#073B4C]/12 hover:border-[#087E8B]/50 rounded-2xl p-6 transition-all cursor-pointer flex flex-col justify-between gap-5 shadow-xs hover:shadow-md"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="w-10 h-10 rounded-xl bg-[#E9F5F7] text-[#087E8B] group-hover:bg-[#073B4C] group-hover:text-[#35B6C8] flex items-center justify-center transition-colors">
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B9975B]">
                          {card.kicker}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#073B4C]">{card.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{card.description}</p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#087E8B] group-hover:text-[#073B4C]">
                      <span>{card.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </button>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
