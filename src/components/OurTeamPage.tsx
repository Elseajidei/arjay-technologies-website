import React from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  CheckCircle2,
  Gauge,
  Mail,
  PackageCheck,
  Phone,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {
  buildMailtoUrl,
  buildQuotationWhatsAppUrl,
  CLINICAL_IMAGES,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
} from '../data/kenyanCatalogueSeed';
import { IMAGE_INVENTORY } from '../data/imageInventory';
import { PageRoute, WebsiteSettings } from '../types';
import { PageHero } from './PageHero';
import { RevealSection } from './RevealSection';
import { BrandGlyph, DirectContactPanel } from './SocialLinksBar';

interface OurTeamPageProps {
  settings: WebsiteSettings;
  onNavigate: (page: PageRoute) => void;
}

const ENGINEERING_UNITS = [
  {
    code: 'UNIT 01',
    title: 'Preventive Maintenance & Field Servicing Unit',
    icon: Wrench,
    summary:
      'Executes scheduled hospital equipment maintenance contracts, safety checks, cleaning, and functional verification across ICU, theatre, maternity, and ward devices.',
    focus: [
      'Scheduled preventive maintenance visits',
      'Patient monitors, infusion pumps & oxygen concentrators',
      'Detailed equipment condition & maintenance reports',
    ],
  },
  {
    code: 'UNIT 02',
    title: 'Diagnostics, Electronics & Corrective Repair Unit',
    icon: Activity,
    summary:
      'Diagnoses electrical, electronic, pneumatic, and mechanical faults across hospital and laboratory instruments, sourcing compatible replacement components.',
    focus: [
      'Component-level electronic & power supply troubleshooting',
      'Autoclave, suction machine & ECG corrective repairs',
      'Post-repair functional & safety verification',
    ],
  },
  {
    code: 'UNIT 03',
    title: 'Installation, Commissioning & Calibration Unit',
    icon: Gauge,
    summary:
      'Oversees pre-installation site readiness, physical installation, traceable parameter calibration, and user orientation for new clinical systems.',
    focus: [
      'Operating theatre & anaesthesia commissioning',
      'Laboratory analyser & centrifuge verification',
      'Acceptance performance testing documentation',
    ],
  },
  {
    code: 'UNIT 04',
    title: 'Equipment Supply & Pan-African Coordination Desk',
    icon: PackageCheck,
    summary:
      'Coordinates technical specification matching, manufacturer sourcing, cross-border shipping arrangements, and remote technical support across Africa.',
    focus: [
      'Direct quotation preparation via WhatsApp, phone & email',
      'Regional mobilization & logistics planning',
      'Technical advisory for hospitals, clinics & suppliers',
    ],
  },
];

export const OurTeamPage: React.FC<OurTeamPageProps> = ({ settings, onNavigate }) => {
  const go = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative z-10">
      <PageHero
        compact
        kicker="ARJAY TECHNOLOGIES · Engineering Leadership & Specialists"
        title="Our Biomedical Engineering Team"
        subtitle="Accountable biomedical engineering leadership led by Engineer Wekesa alongside dedicated maintenance, repair, calibration, and hospital supply coordination units across Africa."
        imageUrl={CLINICAL_IMAGES.teamCollaboration}
        imageAlt="ARJAY TECHNOLOGIES engineering leadership and biomedical team collaborating"
        imagePosition="object-top sm:object-[center_22%]"
        primaryActionLabel="CONTACT OUR ENGINEER"
        onPrimaryAction={() => {
          window.location.href = PHONE_TEL_URL;
        }}
        secondaryActionLabel="REQUEST QUOTATION"
        onSecondaryAction={() =>
          window.open(
            buildQuotationWhatsAppUrl('biomedical engineering consultation'),
            '_blank',
            'noopener,noreferrer'
          )
        }
      />

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Principal Biomedical Engineering Leadership */}
        <RevealSection>
          <div className="group bg-white border border-[#073B4C]/12 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm">
            <div className="relative lg:col-span-5 min-h-[260px] bg-[#073B4C] overflow-hidden">
              <img
                src={IMAGE_INVENTORY.sections.engineerWekesa}
                alt="Engineer Wekesa — Lead Biomedical Engineer at ARJAY TECHNOLOGIES"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute bottom-3 right-3 px-2.5 py-1 rounded bg-white/85 backdrop-blur-[2px] text-[10px] font-display font-bold tracking-[0.14em] text-[#000080] whitespace-nowrap"
              >
                ARJAY TECHNOLOGIES
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B9975B]">
                  <Award className="w-4 h-4" />
                  <span>Biomedical Engineering Leadership</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#073B4C]">
                  Engineer Wekesa — Lead Biomedical Engineer
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Operating under <strong>ARJAY TECHNOLOGIES</strong>, Engineer Wekesa leads clinical equipment diagnostics, preventive maintenance execution, corrective troubleshooting, calibration, and hospital biomedical consultancy for healthcare institutions across Kenya, Africa, and international partner facilities.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs sm:text-sm text-[#073B4C]/85">
                  {[
                    'Direct fault diagnostics & repair supervision',
                    'Hospital preventive maintenance contract planning',
                    'Equipment installation, commissioning & safety checks',
                    'Remote technical consultancy & asset assessments',
                  ].map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#087E8B] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#073B4C]/10">
                <a
                  href={buildQuotationWhatsAppUrl('speaking with Engineer Wekesa at ARJAY TECHNOLOGIES')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#128C7E] hover:bg-[#075E54] text-white text-xs sm:text-sm font-bold tracking-wide transition-colors"
                >
                  <BrandGlyph name="whatsapp" className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Engineer</span>
                </a>
                <a
                  href={PHONE_TEL_URL}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#073B4C] text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <a
                  href={buildMailtoUrl(
                    'Technical Enquiry for Engineer Wekesa — ARJAY TECHNOLOGIES',
                    'Hello ARJAY TECHNOLOGIES,\n\nI would like to consult with Engineer Wekesa regarding biomedical engineering support. Please assist me.'
                  )}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#073B4C]/20 text-[#073B4C] hover:bg-[#E9F5F7] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#087E8B]" />
                  <span>Email Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* Core Engineering Divisions */}
        <div className="space-y-6">
          <RevealSection className="max-w-2xl space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
              Specialist Functional Units
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#073B4C]">
              How Our Biomedical Team Supports Your Facility
            </h2>
          </RevealSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ENGINEERING_UNITS.map((unit, idx) => {
              const Icon = unit.icon;
              return (
                <RevealSection key={unit.code} delayMs={(idx % 2) * 70}>
                  <article className="h-full bg-white border border-[#073B4C]/12 rounded-2xl p-6 space-y-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between gap-3">
                      <span className="w-10 h-10 rounded-xl bg-[#E9F5F7] text-[#087E8B] flex items-center justify-center border border-[#073B4C]/10">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-xs font-bold text-[#B9975B]">{unit.code}</span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-display text-lg font-bold text-[#073B4C]">{unit.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{unit.summary}</p>
                    </div>

                    <ul className="space-y-1.5 pt-2 border-t border-[#073B4C]/10">
                      {unit.focus.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#073B4C]/85"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#087E8B] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </RevealSection>
              );
            })}
          </div>
        </div>

        {/* Cross-Page Navigation Strip */}
        <div className="bg-[#E9F5F7]/70 border border-[#073B4C]/12 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087E8B]">
              <ShieldCheck className="w-4 h-4" />
              <span>Explore More at ARJAY TECHNOLOGIES</span>
            </div>
            <p className="text-sm text-slate-600">
              See our project deployment scope, full biomedical services, or company background.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => go('projects')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#073B4C] hover:bg-[#087E8B] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>View Projects</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => go('services')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#073B4C]/20 bg-white hover:bg-[#E9F5F7] text-[#073B4C] text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>View Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => go('about')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#073B4C]/20 bg-white hover:bg-[#E9F5F7] text-[#073B4C] text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>About Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <DirectContactPanel
          email={settings.email}
          whatsapp={settings.whatsappNumber}
          facebookUrl={settings.facebookUrl}
          contextLabel="Biomedical Engineering Team & Technical Support"
        />
      </section>
    </div>
  );
};
