import React from 'react';
import { ArrowRight, Award, Building2, Clock, Globe2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import {
  AFRICAN_COUNTRIES,
  buildMailtoUrl,
  buildQuotationWhatsAppUrl,
  CLINICAL_IMAGES,
  DEFAULT_EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
  SERVICE_DELIVERY_MODELS,
} from '../data/kenyanCatalogueSeed';
import { PageRoute, WebsiteSettings } from '../types';
import { PageHero } from './PageHero';
import { RevealSection } from './RevealSection';
import { BrandGlyph, DirectContactPanel, getSocialItems } from './SocialLinksBar';

export const AboutPage: React.FC<{
  settings: WebsiteSettings;
  onNavigate?: (page: PageRoute) => void;
}> = ({ settings, onNavigate }) => (
  <div className="relative z-10">
    <PageHero
      compact
      kicker="About ARJAY TECHNOLOGIES"
      title="Medical Equipment Maintenance, Servicing, Repair & Biomedical Engineering Across Africa"
      subtitle="Supporting hospitals, clinics, laboratories, and healthcare suppliers across Kenya, Africa, and internationally where services can be arranged, with engineering leadership by Engineer Wekesa."
      imageUrl={CLINICAL_IMAGES.aboutEngineering}
      imageAlt="Modern East African hospital biomedical diagnostic center"
      primaryActionLabel="REQUEST QUOTATION"
      onPrimaryAction={() =>
        window.open(
          buildQuotationWhatsAppUrl('biomedical engineering and maintenance services'),
          '_blank',
          'noopener,noreferrer'
        )
      }
    />

    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#073B4C]">
            Who We Serve Across Kenya, Africa &amp; Internationally
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">{settings.aboutSummary}</p>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Our biomedical practice leads with medical equipment maintenance, preventive servicing, and corrective repairs, supported by installation, calibration, technical consultancy, and verified medical equipment supply. On-site mobilization, remote guidance, and cross-border equipment supply are confirmed transparently according to location and availability.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 gap-4">
          <div className="bg-[#E9F5F7] border border-[#073B4C]/12 rounded-xl p-5 flex items-start gap-3.5">
            <Building2 className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-bold text-sm text-[#073B4C]">
                Public, Mission &amp; Private Hospitals
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Preventive maintenance, repairs, and ICU, theatre, and maternity engineering support.
              </p>
            </div>
          </div>
          <div className="bg-[#E9F5F7] border border-[#073B4C]/12 rounded-xl p-5 flex items-start gap-3.5">
            <ShieldCheck className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-bold text-sm text-[#073B4C]">
                Laboratories, Clinics &amp; Medical Suppliers
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Haematology, biochemistry, imaging, oxygen, and sterilization servicing plus technical assessment reports.
              </p>
            </div>
          </div>
          <div className="bg-[#E9F5F7] border border-[#073B4C]/12 rounded-xl p-5 flex items-start gap-3.5">
            <Award className="w-5 h-5 text-[#B9975B] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-bold text-sm text-[#073B4C]">
                Accountable Engineering Leadership
              </h3>
              <p className="text-xs text-slate-600 mt-1">
                Direct communication with ARJAY TECHNOLOGIES and biomedical engineer Wekesa from fault diagnostics to commissioning.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Geographical Coverage & Service Delivery Terms */}
      <RevealSection>
        <div className="bg-[#E9F5F7]/65 border border-[#073B4C]/12 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
              <Globe2 className="w-4 h-4" />
              <span>Africa-Wide Reach &amp; Transparent Service Delivery</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              Countries welcoming enquiries include{' '}
              {AFRICAN_COUNTRIES.filter((c) => c !== 'International (Outside Africa)').join(', ')}, and
              international facilities where services can be arranged.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICE_DELIVERY_MODELS.map((m, idx) => (
              <div key={idx} className="bg-white border border-[#073B4C]/10 rounded-xl p-4 space-y-1.5">
                <p className="text-[11px] font-semibold uppercase text-[#B9975B]">{m.scope}</p>
                <h3 className="font-display text-sm font-bold text-[#073B4C]">{m.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {onNavigate && (
        <RevealSection>
          <div className="bg-white border border-[#073B4C]/12 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm font-medium text-[#073B4C]">
              Explore our dedicated pages for engineering leadership, projects, services, and medical products.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {([
                { id: 'team', label: 'Our Team' },
                { id: 'projects', label: 'Projects' },
                { id: 'services', label: 'Services' },
                { id: 'equipment', label: 'Products' },
                { id: 'contact', label: 'Contact Us' },
              ] as { id: PageRoute; label: string }[]).map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    onNavigate(link.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E9F5F7] hover:bg-[#073B4C] text-[#073B4C] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>
        </RevealSection>
      )}

      <RevealSection>
        <DirectContactPanel
          email={settings.email}
          whatsapp={settings.whatsappNumber}
          facebookUrl={settings.facebookUrl}
          contextLabel="Biomedical Engineering & Maintenance Services"
        />
      </RevealSection>
    </section>
  </div>
);

export const QuotationPage: React.FC<{
  settings: WebsiteSettings;
}> = ({ settings }) => (
  <div className="relative z-10">
    <PageHero
      compact
      kicker="Direct Quotation Desk — No Online Forms"
      title="Request a Quotation"
      subtitle="All quotations are prepared directly by ARJAY TECHNOLOGIES. Contact us immediately on WhatsApp, telephone, or email with no account registration or online forms."
      imageUrl={CLINICAL_IMAGES.quotationDesk}
      imageAlt="ARJAY TECHNOLOGIES direct biomedical quotation engineering desk"
      primaryActionLabel="REQUEST QUOTATION ON WHATSAPP"
      onPrimaryAction={() =>
        window.open(buildQuotationWhatsAppUrl(), '_blank', 'noopener,noreferrer')
      }
    />

    <section className="py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <DirectContactPanel
        email={settings.email}
        whatsapp={settings.whatsappNumber}
        facebookUrl={settings.facebookUrl}
        contextLabel="Medical Equipment Maintenance, Repair & Supply Quotations"
      />
    </section>
  </div>
);

export const ContactPage: React.FC<{
  settings: WebsiteSettings;
  onNavigate?: (page: PageRoute) => void;
}> = ({ settings, onNavigate }) => {
  const emailAddr = settings.email || DEFAULT_EMAIL;
  const phoneDisplay = settings.whatsappNumber || PHONE_DISPLAY;
  const socialItems = getSocialItems(settings.facebookUrl);

  return (
    <div className="relative z-10">
      <PageHero
        compact
        kicker="Kenya, Africa & International Biomedical Support"
        title="Contact ARJAY TECHNOLOGIES"
        subtitle="Reach ARJAY TECHNOLOGIES directly through our approved WhatsApp, telephone, email, Instagram, and Facebook channels for maintenance, repairs, consultancy, and equipment quotations."
        imageUrl={settings.contactHeroImage || CLINICAL_IMAGES.contactSupport}
        imageAlt="ARJAY TECHNOLOGIES biomedical coordination desk and support centre"
        primaryActionLabel="REQUEST QUOTATION"
        onPrimaryAction={() =>
          window.open(buildQuotationWhatsAppUrl(), '_blank', 'noopener,noreferrer')
        }
      />

      <section className="py-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white border border-[#073B4C]/12 rounded-2xl p-6 sm:p-8 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B9975B]">
              Approved Channels · ARJAY TECHNOLOGIES
            </p>
            <h2 className="font-display text-2xl font-bold text-[#073B4C] mt-1">
              Direct Quotation &amp; Engineering Contacts
            </h2>
          </div>

          <div className="space-y-3 text-sm text-[#073B4C]">
            <a
              href={buildQuotationWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#128C7E] hover:bg-[#075E54] text-white transition-colors"
            >
              <span className="flex items-center gap-3">
                <BrandGlyph name="whatsapp" className="w-5 h-5 shrink-0" />
                <span>
                  <span className="block font-bold">WhatsApp (Primary Quotation Channel)</span>
                  <span className="text-xs text-white/90">{phoneDisplay}</span>
                </span>
              </span>
              <span className="text-xs font-bold uppercase tracking-wide">Open Chat</span>
            </a>

            <a
              href={PHONE_TEL_URL}
              className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#E9F5F7] hover:bg-[#35B6C8]/20 transition-colors"
            >
              <span className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#087E8B] shrink-0" />
                <span>
                  <span className="block font-bold">Telephone (Secondary Channel)</span>
                  <span className="text-xs text-slate-600">{phoneDisplay}</span>
                </span>
              </span>
              <span className="text-xs font-semibold text-[#087E8B]">Call Now</span>
            </a>

            <a
              href={buildMailtoUrl(
                'Quotation Request — ARJAY TECHNOLOGIES',
                'Hello ARJAY TECHNOLOGIES,\n\nI would like to request a quotation for your medical equipment maintenance/repair or product supply services. Please assist me.'
              )}
              className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#E9F5F7] hover:bg-[#35B6C8]/20 transition-colors"
            >
              <span className="flex items-center gap-3 min-w-0">
                <Mail className="w-5 h-5 text-[#087E8B] shrink-0" />
                <span className="min-w-0">
                  <span className="block font-bold">Email (Third Channel)</span>
                  <span className="text-xs text-slate-600 truncate block">{emailAddr}</span>
                </span>
              </span>
              <span className="text-xs font-semibold text-[#087E8B] shrink-0">Send Email</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-[#073B4C]/12 rounded-2xl p-6 sm:p-8 space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#073B4C]">
              Coverage, Hours &amp; Official Social Profiles
            </h2>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-[#E9F5F7]/70">
              <MapPin className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm text-[#073B4C]">Service Coverage</p>
                <p className="text-xs text-slate-600 mt-0.5">{settings.location}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-[#E9F5F7]/70">
              <Clock className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm text-[#073B4C]">Engineering Hours</p>
                <p className="text-xs text-slate-600 mt-0.5">{settings.workingHours}</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#073B4C]/10 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087E8B]">
              Official ARJAY TECHNOLOGIES Social Media
            </p>
            <div className="flex flex-wrap gap-3">
              {socialItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`ARJAY TECHNOLOGIES on ${item.label}`}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-semibold transition-transform hover:-translate-y-0.5 ${item.bgClass}`}
                >
                  <BrandGlyph name={item.key} className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {onNavigate && (
        <section className="pb-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection>
            <div className="bg-[#E9F5F7]/70 border border-[#073B4C]/12 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm font-medium text-[#073B4C]">
                Need to review specific biomedical capabilities or products first?
              </p>
              <div className="flex flex-wrap gap-2.5">
                {([
                  { id: 'maintenance', label: 'Maintenance' },
                  { id: 'services', label: 'Services' },
                  { id: 'equipment', label: 'Products' },
                  { id: 'projects', label: 'Projects' },
                  { id: 'team', label: 'Our Team' },
                  { id: 'about', label: 'About Us' },
                ] as { id: PageRoute; label: string }[]).map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => {
                      onNavigate(link.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#073B4C]/15 hover:bg-[#073B4C] text-[#073B4C] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </div>
          </RevealSection>
        </section>
      )}
    </div>
  );
};

export const PrivacyPolicyPage: React.FC<{ settings: WebsiteSettings }> = ({ settings }) => (
  <div className="relative z-10">
    <PageHero
      compact
      kicker="Legal & Data Governance"
      title="Privacy Policy"
      subtitle="How ARJAY TECHNOLOGIES handles direct enquiries conducted via WhatsApp, telephone, and email."
      imageUrl={CLINICAL_IMAGES.nairobiSkyline}
      imageAlt="Nairobi institutional skyline — ARJAY TECHNOLOGIES headquarters and privacy governance"
    />
    <section className="py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm text-slate-700 leading-relaxed">
      <div className="bg-white border border-[#073B4C]/12 rounded-2xl p-6 sm:p-8 space-y-4">
        <h2 className="font-display text-xl font-bold text-[#073B4C]">
          1. Direct Communication Without Online Forms
        </h2>
        <p>
          ARJAY TECHNOLOGIES does not require customer accounts, logins, or website quotation questionnaires. Enquiries are initiated directly by the visitor through WhatsApp, telephone call, or email.
        </p>
        <h2 className="font-display text-xl font-bold text-[#073B4C]">
          2. Use of Enquiry Information
        </h2>
        <p>
          Institutional and technical details shared with ARJAY TECHNOLOGIES via WhatsApp or email are used strictly to prepare direct quotations, confirm availability, and arrange biomedical engineering services.
        </p>
        <h2 className="font-display text-xl font-bold text-[#073B4C]">
          3. Approved Contact Channels
        </h2>
        <p>
          Email{' '}
          <a href={`mailto:${settings.email || DEFAULT_EMAIL}`} className="text-[#087E8B] underline">
            {settings.email || DEFAULT_EMAIL}
          </a>{' '}
          or call/WhatsApp {settings.whatsappNumber || PHONE_DISPLAY}.
        </p>
      </div>
    </section>
  </div>
);

export const TermsConditionsPage: React.FC<{ settings: WebsiteSettings }> = ({ settings }) => (
  <div className="relative z-10">
    <PageHero
      compact
      kicker="Service Delivery & Engineering Governance"
      title="Terms and Conditions"
      subtitle="Standard terms governing medical equipment maintenance, repairs, consultancy, and equipment supply across Africa."
      imageUrl={CLINICAL_IMAGES.healthcareStandards}
      imageAlt="Sterile hospital instrumentation, autoclave, and quality assurance standards"
    />
    <section className="py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-sm text-slate-700 leading-relaxed">
      <div className="bg-white border border-[#073B4C]/12 rounded-2xl p-6 sm:p-8 space-y-4">
        <h2 className="font-display text-xl font-bold text-[#073B4C]">
          1. Quotations Handled Directly by ARJAY TECHNOLOGIES
        </h2>
        <p>
          This website serves as an equipment showcase and direct enquiry platform. No automatic prices, shopping carts, or online checkouts are provided. Quotations and service arrangements are prepared individually through direct communication with ARJAY TECHNOLOGIES.
        </p>
        <h2 className="font-display text-xl font-bold text-[#073B4C]">
          2. On-Site Services &amp; Remote Consultancy
        </h2>
        <p>
          On-site installation, preventive maintenance, calibration, and repair services across Africa and internationally are arranged subject to technician availability, facility location, travel logistics, and equipment service capability. Remote consultancy is provided where technically appropriate.
        </p>
        <h2 className="font-display text-xl font-bold text-[#073B4C]">
          3. Equipment Supply &amp; Regulatory Compliance
        </h2>
        <p>
          Medical equipment supply is arranged subject to product availability, shipping, and destination country import requirements.
        </p>
      </div>
    </section>
  </div>
);
