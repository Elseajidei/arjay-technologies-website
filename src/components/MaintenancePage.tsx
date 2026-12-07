import React from 'react';
import { CheckCircle2, ClipboardCheck, Phone, ShieldCheck, Wrench } from 'lucide-react';
import {
  buildQuotationWhatsAppUrl,
  buildWhatsAppUrl,
  CLINICAL_IMAGES,
  MAINTENANCE_CAPABILITIES,
  MAINTENANCE_SUPPORTED_DEVICES,
  PHONE_TEL_URL,
  SERVICE_DELIVERY_MODELS,
} from '../data/kenyanCatalogueSeed';
import { IMAGE_INVENTORY } from '../data/imageInventory';
import { WebsiteSettings } from '../types';
import { PageHero } from './PageHero';
import { RevealSection } from './RevealSection';
import { BrandGlyph, DirectContactPanel } from './SocialLinksBar';

interface MaintenancePageProps {
  settings: WebsiteSettings;
}

export const MaintenancePage: React.FC<MaintenancePageProps> = ({ settings }) => {
  return (
    <div className="relative z-10">
      <PageHero
        compact
        kicker="ARJAY TECHNOLOGIES · First Priority Service"
        title="MEDICAL EQUIPMENT MAINTENANCE"
        subtitle="Preventive maintenance, corrective repairs, routine equipment servicing, calibration, safety assessments, and hospital maintenance contracts across Africa."
        imageUrl={settings.maintenanceHeroImage || CLINICAL_IMAGES.maintenanceCalibration}
        imageAlt="Biomedical engineer calibrating and testing an ICU patient monitor"
        imagePosition="object-center sm:object-[center_30%]"
        primaryActionLabel="REQUEST QUOTATION"
        onPrimaryAction={() =>
          window.open(
            buildQuotationWhatsAppUrl('Medical Equipment Maintenance & Hospital Contracts'),
            '_blank',
            'noopener,noreferrer'
          )
        }
        secondaryActionLabel="REQUEST REPAIR"
        onSecondaryAction={() =>
          window.open(
            buildWhatsAppUrl(
              'Hello ARJAY TECHNOLOGIES. I would like to REQUEST REPAIR for faulty medical equipment. Please assist me.'
            ),
            '_blank',
            'noopener,noreferrer'
          )
        }
      />

      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Core Maintenance Pillars */}
        <RevealSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#073B4C]/12 rounded-xl p-6 space-y-3 hover:shadow-md transition-shadow">
              <Wrench className="w-6 h-6 text-[#087E8B]" />
              <h2 className="font-display text-lg font-bold text-[#073B4C]">
                01. Preventive &amp; Corrective Maintenance
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Structured scheduled servicing, electrical and electronic troubleshooting, mechanical repairs, and component replacement across critical clinical devices.
              </p>
            </div>

            <div className="bg-white border border-[#073B4C]/12 rounded-xl p-6 space-y-3 hover:shadow-md transition-shadow">
              <ClipboardCheck className="w-6 h-6 text-[#087E8B]" />
              <h2 className="font-display text-lg font-bold text-[#073B4C]">
                02. Calibration &amp; Performance Testing
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Quantitative parameter checks, pressure/flow/temperature verification, electrical safety assessments, and detailed equipment condition reports.
              </p>
            </div>

            <div className="bg-white border border-[#073B4C]/12 rounded-xl p-6 space-y-3 hover:shadow-md transition-shadow">
              <ShieldCheck className="w-6 h-6 text-[#087E8B]" />
              <h2 className="font-display text-lg font-bold text-[#073B4C]">
                03. Pan-African &amp; International Support
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                On-site biomedical engineering visits arranged subject to technician availability and travel, alongside remote technical consultancy where appropriate.
              </p>
            </div>
          </div>
        </RevealSection>

        {/* Full 14 Maintenance Capabilities & Supported Devices */}
        <RevealSection>
          <div className="group bg-[#073B4C] text-white rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-2xl font-bold text-white">
                Confirmed Maintenance &amp; Biomedical Capabilities
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#E9F5F7]/90">
                {MAINTENANCE_CAPABILITIES.map((cap, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#35B6C8] shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildQuotationWhatsAppUrl('Medical Equipment Maintenance & Servicing')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#128C7E] hover:bg-[#075E54] text-white text-sm font-bold transition-colors"
                >
                  <BrandGlyph name="whatsapp" className="w-4 h-4" />
                  <span>REQUEST QUOTATION</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello ARJAY TECHNOLOGIES. I would like to REQUEST MAINTENANCE for our hospital equipment. Please assist me.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#35B6C8] hover:bg-[#087E8B] text-[#073B4C] hover:text-white text-sm font-bold transition-colors"
                >
                  <Wrench className="w-4 h-4" />
                  <span>REQUEST MAINTENANCE</span>
                </a>
                <a
                  href={PHONE_TEL_URL}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-bold transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#35B6C8]" />
                  <span>CONTACT OUR ENGINEER</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#B9975B]/45">
                <img
                  src={IMAGE_INVENTORY.sections.maintenanceField}
                  alt="Preventive maintenance, electrical safety testing, and calibration capabilities overview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute bottom-2.5 right-3 px-2 py-0.5 rounded bg-white/85 backdrop-blur-[2px] text-[10px] font-display font-bold tracking-[0.14em] text-[#000080] whitespace-nowrap"
                >
                  ARJAY TECHNOLOGIES
                </div>
              </div>
              <div className="bg-white/8 border border-white/15 rounded-xl p-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#B9975B]">
                  Hospital Equipment Covered
                </p>
                <p className="text-xs text-[#E9F5F7]/85 leading-relaxed">
                  {MAINTENANCE_SUPPORTED_DEVICES.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* Service Delivery Transparency */}
        <RevealSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICE_DELIVERY_MODELS.map((m, i) => (
              <div
                key={i}
                className="bg-[#E9F5F7]/70 border border-[#073B4C]/12 rounded-xl p-5 space-y-2"
              >
                <p className="text-[11px] font-semibold uppercase text-[#087E8B]">{m.scope}</p>
                <h3 className="font-display text-base font-bold text-[#073B4C]">{m.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>
        </RevealSection>

        <RevealSection>
          <DirectContactPanel
            email={settings.email}
            whatsapp={settings.whatsappNumber}
            facebookUrl={settings.facebookUrl}
            contextLabel="Medical Equipment Maintenance, Repair & Hospital Contracts"
          />
        </RevealSection>
      </section>
    </div>
  );
};
