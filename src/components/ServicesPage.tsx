import React from 'react';
import { CheckCircle2, Globe2, Mail, Phone } from 'lucide-react';
import {
  AFRICAN_COUNTRIES,
  buildMailtoUrl,
  buildQuotationWhatsAppUrl,
  CLINICAL_IMAGES,
  PHONE_TEL_URL,
  SERVICE_DELIVERY_MODELS,
} from '../data/kenyanCatalogueSeed';
import { resolveUniqueServiceImage } from '../data/imageInventory';
import { BiomedicalService, PageRoute, WebsiteSettings } from '../types';
import { PageHero } from './PageHero';
import { RevealSection } from './RevealSection';
import { BrandGlyph, DirectContactPanel } from './SocialLinksBar';

interface ServicesPageProps {
  mode: 'repair' | 'supply' | 'calibration' | 'consultancy' | 'services';
  services: BiomedicalService[];
  settings: WebsiteSettings;
  onNavigateEquipment?: () => void;
  onNavigatePage?: (page: PageRoute) => void;
}

const MODE_CONFIG: Record<
  ServicesPageProps['mode'],
  {
    kicker: string;
    title: string;
    subtitle: string;
    heroImage: (s: WebsiteSettings) => string;
    heroAlt: string;
    prioritySlugs: string[];
  }
> = {
  repair: {
    kicker: 'ARJAY TECHNOLOGIES · Repair & Servicing',
    title: 'Repair & Servicing',
    subtitle:
      'Corrective repairs, routine equipment servicing, electrical and electronic fault troubleshooting, mechanical restoration, and component replacement across Africa.',
    heroImage: () => CLINICAL_IMAGES.repairDiagnostics,
    heroAlt: 'Biomedical electronics engineer diagnosing infusion pump circuitry with oscilloscope',
    prioritySlugs: [
      'medical-equipment-repair',
      'technical-support-troubleshooting',
      'hospital-equipment-inspection',
      'medical-equipment-assessment',
    ],
  },
  supply: {
    kicker: 'ARJAY TECHNOLOGIES · Verified Equipment Supply',
    title: 'Medical Equipment Supply',
    subtitle:
      'Manufacturer-verified medical devices for hospitals, clinics, operating theatres, and laboratories across Africa, subject to product availability, shipping, and import requirements.',
    heroImage: (s) => s.imagingHeroImage || CLINICAL_IMAGES.imagingUltrasound,
    heroAlt: 'Diagnostic medical ultrasound and hospital imaging equipment suite',
    prioritySlugs: ['medical-equipment-supply', 'medical-equipment-installation'],
  },
  calibration: {
    kicker: 'ARJAY TECHNOLOGIES · Installation & Calibration',
    title: 'Installation & Calibration',
    subtitle:
      'Commissioning, acceptance performance testing, traceable parameter calibration, and electrical safety verification for clinical accuracy across hospital departments.',
    heroImage: (s) => s.laboratoryHeroImage || CLINICAL_IMAGES.clinicalLaboratory,
    heroAlt: 'Clinical laboratory and medical equipment calibration',
    prioritySlugs: [
      'medical-equipment-installation',
      'medical-equipment-calibration',
      'hospital-equipment-inspection',
    ],
  },
  consultancy: {
    kicker: 'ARJAY TECHNOLOGIES · Biomedical Consultancy',
    title: 'Biomedical Consultancy',
    subtitle:
      'Biomedical engineering consultancy, hospital equipment inspections, remote technical advisory, maintenance contract structuring, and asset condition assessments across Africa.',
    heroImage: () => CLINICAL_IMAGES.consultancyBriefing,
    heroAlt: 'Biomedical engineering consultancy briefing and hospital equipment advisory',
    prioritySlugs: [
      'biomedical-engineering-consultancy',
      'medical-equipment-assessment',
      'hospital-equipment-inspection',
      'technical-support-troubleshooting',
    ],
  },
  services: {
    kicker: 'ARJAY TECHNOLOGIES · Biomedical Engineering Portfolio',
    title: 'Biomedical Engineering Services',
    subtitle:
      'Medical equipment supply, installation, calibration, repair, consultancy, hospital inspection, troubleshooting, and equipment condition assessment across Africa.',
    heroImage: (s) => s.servicesHeroImage || CLINICAL_IMAGES.biomedicalService,
    heroAlt: 'Biomedical engineer servicing medical equipment',
    prioritySlugs: [],
  },
};

export const ServicesPage: React.FC<ServicesPageProps> = ({
  mode,
  services,
  settings,
  onNavigateEquipment,
  onNavigatePage,
}) => {
  const cfg = MODE_CONFIG[mode];

  const orderedServices = React.useMemo(() => {
    if (cfg.prioritySlugs.length === 0) return services;
    const prioritized = services.filter((s) => cfg.prioritySlugs.includes(s.slug));
    const remaining = services.filter((s) => !cfg.prioritySlugs.includes(s.slug));
    return [...prioritized, ...remaining];
  }, [services, cfg.prioritySlugs]);

  const serviceTabs: { id: PageRoute; label: string }[] = [
    { id: 'services', label: 'All 8 Biomedical Services' },
    { id: 'maintenance', label: 'Medical Equipment Maintenance' },
    { id: 'repair', label: 'Repair & Servicing' },
    { id: 'calibration', label: 'Installation & Calibration' },
    { id: 'consultancy', label: 'Biomedical Consultancy' },
    { id: 'supply', label: 'Medical Equipment Supply' },
  ];

  return (
    <div className="relative z-10">
      <PageHero
        compact
        kicker={cfg.kicker}
        title={cfg.title}
        subtitle={cfg.subtitle}
        imageUrl={cfg.heroImage(settings)}
        imageAlt={cfg.heroAlt}
        primaryActionLabel="REQUEST QUOTATION"
        onPrimaryAction={() =>
          window.open(
            buildQuotationWhatsAppUrl(cfg.title),
            '_blank',
            'noopener,noreferrer'
          )
        }
        secondaryActionLabel={
          mode === 'supply' && onNavigateEquipment ? 'Browse Equipment Catalogue' : undefined
        }
        onSecondaryAction={mode === 'supply' ? onNavigateEquipment : undefined}
      />

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {onNavigatePage && (
          <div className="flex flex-wrap gap-2">
            {serviceTabs.map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    onNavigatePage(tab.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#073B4C] text-white'
                      : 'bg-[#E9F5F7] text-[#073B4C] hover:bg-[#35B6C8]/25'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICE_DELIVERY_MODELS.map((m, i) => (
            <div
              key={i}
              className="bg-[#E9F5F7]/65 border border-[#073B4C]/12 rounded-xl p-4 space-y-1.5"
            >
              <p className="text-[11px] font-semibold uppercase text-[#087E8B]">{m.scope}</p>
              <h2 className="font-display text-sm font-bold text-[#073B4C]">{m.title}</h2>
              <p className="text-xs text-slate-600 leading-relaxed">{m.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white border border-[#073B4C]/12 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
              <Globe2 className="w-4 h-4" />
              <span>Kenya &amp; Pan-African Biomedical Service Reach</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Welcoming service enquiries across{' '}
              {AFRICAN_COUNTRIES.filter((c) => c !== 'International (Outside Africa)').join(' · ')}
              , plus international facilities where services can be arranged.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {orderedServices.map((srv, index) => (
            <RevealSection key={srv.id} delayMs={Math.min(index * 45, 180)}>
              <article className="group bg-white border border-[#073B4C]/12 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-sm hover:shadow-md transition-shadow">
                <div className="relative lg:col-span-5 aspect-[16/10] lg:aspect-auto bg-[#E9F5F7] overflow-hidden">
                  <img
                    src={resolveUniqueServiceImage(srv.id, srv.imageUrl)}
                    alt={srv.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute bottom-2.5 right-3 px-2 py-0.5 rounded bg-white/80 backdrop-blur-[2px] text-[10px] font-display font-bold tracking-[0.14em] text-[#000080]/85 whitespace-nowrap"
                  >
                    ARJAY TECHNOLOGIES
                  </div>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-[#087E8B]">
                      {String(index + 1).padStart(2, '0')}. {srv.categoryTag}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#073B4C]">
                      {srv.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {srv.description}
                    </p>

                    {srv.deliverables.length > 0 && (
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                        {srv.deliverables.map((d, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#073B4C]/85 bg-[#E9F5F7]/60 rounded-lg px-3 py-2"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#087E8B] shrink-0 mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-2.5">
                    <a
                      href={buildQuotationWhatsAppUrl(srv.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#128C7E] hover:bg-[#075E54] text-white text-xs sm:text-sm font-bold tracking-wide transition-colors"
                    >
                      <BrandGlyph name="whatsapp" className="w-4 h-4" />
                      <span>REQUEST QUOTATION</span>
                    </a>
                    <a
                      href={PHONE_TEL_URL}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#073B4C] text-white text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call Engineer</span>
                    </a>
                    <a
                      href={buildMailtoUrl(
                        `Quotation Request: ${srv.title} — ARJAY TECHNOLOGIES`,
                        `Hello ARJAY TECHNOLOGIES,\n\nI would like to request a quotation for ${srv.title}. Please assist me.`
                      )}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#073B4C]/20 text-[#073B4C] hover:bg-[#E9F5F7] text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <Mail className="w-4 h-4 text-[#087E8B]" />
                      <span>Email Enquiry</span>
                    </a>
                  </div>
                </div>
              </article>
            </RevealSection>
          ))}
        </div>

        <DirectContactPanel
          email={settings.email}
          whatsapp={settings.whatsappNumber}
          facebookUrl={settings.facebookUrl}
          contextLabel={cfg.title}
        />
      </section>
    </div>
  );
};
