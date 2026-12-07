import React from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  Globe2,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Wrench,
} from 'lucide-react';
import {
  AFRICAN_COUNTRIES,
  buildQuotationWhatsAppUrl,
  CLINICAL_IMAGES,
  SERVICE_DELIVERY_MODELS,
} from '../data/kenyanCatalogueSeed';
import { IMAGE_INVENTORY } from '../data/imageInventory';
import { PageRoute, WebsiteSettings } from '../types';
import { PageHero } from './PageHero';
import { RevealSection } from './RevealSection';
import { BrandGlyph, DirectContactPanel } from './SocialLinksBar';

interface ProjectsPageProps {
  settings: WebsiteSettings;
  onNavigate: (page: PageRoute) => void;
}

interface ProjectScope {
  code: string;
  department: string;
  title: string;
  summary: string;
  imageUrl: string;
  deliverables: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const PROJECT_SCOPES: ProjectScope[] = [
  {
    code: 'PRJ-01',
    department: 'ICU, Wards & Critical Care',
    title: 'Hospital Preventive Maintenance Contract Deployments',
    summary:
      'Structured annual and quarterly biomedical maintenance programmes covering multiparameter patient monitors, infusion pumps, suction machines, and oxygen concentrators across public, mission, and private hospitals.',
    imageUrl: IMAGE_INVENTORY.projects.prj_01,
    icon: HeartPulse,
    deliverables: [
      'Scheduled preventive maintenance and routine equipment servicing',
      'Electrical safety assessments and performance verification',
      'Written equipment condition assessment and maintenance reports',
    ],
  },
  {
    code: 'PRJ-02',
    department: 'Surgical Suites & Anaesthesia',
    title: 'Operating Theatre & Anaesthesia Commissioning',
    summary:
      'Turnkey installation, mechanical verification, and functional commissioning of anaesthesia workstations, LED surgical lighting, electro-hydraulic operating tables, and electrosurgical units.',
    imageUrl: IMAGE_INVENTORY.projects.prj_02,
    icon: Activity,
    deliverables: [
      'Site readiness verification and pre-installation setup',
      'Gas flow, vaporizer, and electrical safety acceptance checks',
      'Clinical user orientation and ongoing corrective repair coverage',
    ],
  },
  {
    code: 'PRJ-03',
    department: 'Diagnostics & Pathology',
    title: 'Clinical Laboratory Analyser Setup & Calibration',
    summary:
      'Installation, troubleshooting, and calibration of automated haematology analysers, semi-auto biochemistry analysers, centrifuges, and clinical laboratory microscopes.',
    imageUrl: IMAGE_INVENTORY.projects.prj_03,
    icon: FlaskConical,
    deliverables: [
      'Traceable calibration and optical/fluidics troubleshooting',
      'Routine cleaning, component replacement, and preventive servicing',
      'Technical fault resolution for consistent laboratory output',
    ],
  },
  {
    code: 'PRJ-04',
    department: 'Radiology & Ultrasound',
    title: 'Diagnostic Imaging & Ultrasound Servicing Programmes',
    summary:
      'Preventive inspection, electronic fault diagnostics, probe assessment, and maintenance support for digital/portable ultrasound systems and diagnostic X-ray installations.',
    imageUrl: IMAGE_INVENTORY.projects.prj_04,
    icon: Stethoscope,
    deliverables: [
      'System diagnostics, power supply checks, and electronic repairs',
      'Transducer, monitor, and peripheral assessment',
      'Preventive service logs supporting clinical uptime',
    ],
  },
  {
    code: 'PRJ-05',
    department: 'CSSD & Infection Control',
    title: 'Hospital Sterilization & Oxygen Delivery Support',
    summary:
      'Servicing, gasket and valve replacement, pressure calibration, and safety checks for Class B tabletop and vertical steam autoclaves alongside medical oxygen concentrators.',
    imageUrl: IMAGE_INVENTORY.projects.prj_05,
    icon: Wrench,
    deliverables: [
      'Pressure, temperature, and seal integrity performance testing',
      'Sieve bed, compressor, and flowmeter servicing on oxygen units',
      'Rapid breakdown troubleshooting and component replacement',
    ],
  },
  {
    code: 'PRJ-06',
    department: 'Facility Management & Procurement',
    title: 'Biomedical Equipment Audits & Technical Consultancy',
    summary:
      'Independent facility-wide medical equipment condition surveys, technical specification advisory, and multi-department maintenance planning for healthcare institutions across Africa.',
    imageUrl: IMAGE_INVENTORY.projects.prj_06,
    icon: ClipboardCheck,
    deliverables: [
      'Department-by-department equipment inventory & condition grading',
      'Repair-versus-replace recommendations and spare-parts planning',
      'On-site facility visits or remote technical consultancy',
    ],
  },
];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ settings, onNavigate }) => {
  const go = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative z-10">
      <PageHero
        compact
        kicker="ARJAY TECHNOLOGIES · Pan-African Biomedical Deployments"
        title="Projects & Clinical Engineering Scope"
        subtitle="Biomedical maintenance programmes, theatre and laboratory installations, diagnostic equipment servicing, and technical assessments delivered across Kenya, Africa, and international facilities."
        imageUrl={CLINICAL_IMAGES.operatingTheatre}
        imageAlt="Operating theatre and biomedical engineering deployment"
        primaryActionLabel="REQUEST QUOTATION"
        onPrimaryAction={() =>
          window.open(
            buildQuotationWhatsAppUrl('hospital biomedical projects and maintenance contracts'),
            '_blank',
            'noopener,noreferrer'
          )
        }
        secondaryActionLabel="Explore Services"
        onSecondaryAction={() => go('services')}
      />

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#087E8B]">
            Clinical &amp; Engineering Project Areas
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#073B4C]">
            Hospital, Clinic &amp; Laboratory Engineering Programmes
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Every engagement is scoped directly with your clinical and administrative team—whether on-site equipment commissioning, scheduled preventive maintenance contracts, corrective troubleshooting, or facility-wide biomedical equipment audits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECT_SCOPES.map((prj, idx) => {
            const Icon = prj.icon;
            return (
              <RevealSection key={prj.code} delayMs={(idx % 3) * 60}>
                <article className="group h-full bg-white border border-[#073B4C]/12 rounded-2xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
                  <div>
                    <div className="relative aspect-[16/10] bg-[#E9F5F7] overflow-hidden border-b border-[#073B4C]/10">
                      <img
                        src={prj.imageUrl}
                        alt={prj.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute bottom-2 right-2 px-2 py-0.5 rounded bg-white/85 backdrop-blur-[2px] text-[9px] font-display font-bold tracking-[0.14em] text-[#000080] whitespace-nowrap"
                      >
                        ARJAY TECHNOLOGIES
                      </div>
                    </div>

                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#087E8B]">
                        <span className="inline-flex items-center gap-1.5">
                          <Icon className="w-4 h-4 shrink-0" />
                          <span>{prj.department}</span>
                        </span>
                        <span className="font-mono text-[#B9975B]">{prj.code}</span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-[#073B4C] leading-snug">
                        {prj.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {prj.summary}
                      </p>

                      <ul className="space-y-1.5 pt-1">
                        {prj.deliverables.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs text-[#073B4C]/85"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#087E8B] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-[#073B4C]/10">
                    <a
                      href={buildQuotationWhatsAppUrl(prj.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#128C7E] hover:bg-[#075E54] text-white text-xs font-bold tracking-wide transition-colors"
                    >
                      <BrandGlyph name="whatsapp" className="w-3.5 h-3.5 shrink-0" />
                      <span>REQUEST QUOTATION</span>
                    </a>
                  </div>
                </article>
              </RevealSection>
            );
          })}
        </div>

        {/* Regional Reach & Delivery Transparency */}
        <RevealSection>
          <div className="bg-[#E9F5F7]/65 border border-[#073B4C]/12 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
                <Globe2 className="w-4 h-4" />
                <span>Africa-Wide Project Execution &amp; Delivery Terms</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                ARJAY TECHNOLOGIES supports healthcare projects across{' '}
                {AFRICAN_COUNTRIES.filter((c) => c !== 'International (Outside Africa)').join(', ')},
                as well as international facilities where technical consultancy, equipment supply, or scheduled mobilization can be arranged.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {SERVICE_DELIVERY_MODELS.map((m, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-[#073B4C]/10 rounded-xl p-4 space-y-1.5"
                >
                  <p className="text-[11px] font-semibold uppercase text-[#B9975B]">{m.scope}</p>
                  <h3 className="font-display text-sm font-bold text-[#073B4C]">{m.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{m.description}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* Cross-Page Navigation Strip */}
        <RevealSection>
          <div className="bg-white border border-[#073B4C]/12 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#087E8B]">
                <ShieldCheck className="w-4 h-4" />
                <span>Continue Exploring ARJAY TECHNOLOGIES</span>
              </div>
              <p className="text-sm text-slate-600">
                Review our engineering leadership team, explore our medical equipment catalogue, or contact us directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => go('team')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#073B4C] hover:bg-[#087E8B] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Meet Our Team</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => go('equipment')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#073B4C]/20 hover:bg-[#E9F5F7] text-[#073B4C] text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Browse Products</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </RevealSection>

        <DirectContactPanel
          email={settings.email}
          whatsapp={settings.whatsappNumber}
          facebookUrl={settings.facebookUrl}
          contextLabel="Hospital Projects, Commissioning & Maintenance Contracts"
        />
      </section>
    </div>
  );
};
